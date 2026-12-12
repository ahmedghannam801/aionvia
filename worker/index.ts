/**
 * Cloudflare Pages *advanced mode* entry point.
 *
 * Pages serves `dist/` as the build output. Because `dist/_worker.js` exists,
 * Pages routes every request through this module instead of the automatic
 * static handler, so this file has to do two jobs:
 *
 *   1. Forward `/api/*` to the Express application defined in `app.ts`. The
 *      Workers runtime implements `node:http` (including `http.createServer`)
 *      when the `nodejs_compat` flag is on, and `handleAsNodeRequest` bridges
 *      a Worker `Request` into that Node server. The Express app therefore runs
 *      exactly as it does under `npm run dev` / `npm start` / the test suite.
 *
 *      The public SEO pages (`/about`, `/careers`, `/learning`,
 *      `/opportunities`), the legal documents (`/privacy`, `/terms`), the
 *      sitemap and `robots.txt` are forwarded the same way: they are
 *      server-rendered from live catalogue data, so they must not be a
 *      build-time snapshot of the asset binding.
 *
 *   2. Serve everything else from the Pages static asset binding, falling back
 *      to `index.html` for client-side routes. The SPA uses hash routing
 *      (`/#/dashboard`), so this fallback is only a safety net for stray
 *      path-based links; real asset requests must still 404 rather than
 *      returning HTML.
 *
 *   3. Serve the IndexNow key file, which the protocol requires to be
 *      fetchable at `<host>/<key>.txt`.
 *
 * `dist/_worker.js` is produced by `scripts/build-worker.mjs`, which bundles
 * this file with esbuild and leaves `node:*` / `cloudflare:*` external so the
 * runtime's own implementations are used.
 */
import { handleAsNodeRequest } from 'cloudflare:node';
import { app } from '../app.ts';
import { indexNowKey, indexNowKeyPath } from '../server/seo/indexnow.ts';
import { isSpaShellAnswer, legacyPathRedirect } from '../src/lib/routing.ts';
import { VERIFICATION_PATH } from '../server/seo/verification.ts';
import { CloudflareQueueProducer, setJobQueueProducer } from '../server/jobs/queue.ts';
import { withRuntimeEnv } from '../server/runtimeEnv.ts';

/** Routing key for the Node HTTP server registered below (not a TCP port). */
const NODE_PORT = 3000;

/**
 * How many outbound requests one invocation has made.
 *
 * Workers cap subrequests per invocation, and every Supabase read and every
 * provider call is one. When a route runs out, the provider answers "Too many
 * subrequests by single Worker invocation", which says nothing about where
 * they went. This counter is reported on the response so the cost of a route
 * can be measured instead of guessed at.
 */
let subrequestCount = 0;

function countSubrequests(): void {
  const target = globalThis as unknown as { fetch: typeof fetch; __subrequestCounter?: boolean };
  if (target.__subrequestCounter) return;
  const original = target.fetch.bind(globalThis);
  target.fetch = ((input: RequestInfo | URL, init?: RequestInit) => {
    subrequestCount += 1;
    return original(input, init);
  }) as typeof fetch;
  target.__subrequestCounter = true;
}

// Register the Express application once per isolate. `listen` does not open a
// socket in Workers; it adds the server to the runtime's internal routing table
// so `handleAsNodeRequest` can dispatch to it.
app.listen(NODE_PORT);

interface AssetBinding {
  fetch(request: Request): Promise<Response>;
}

interface QueueBinding {
  send(body: unknown, options?: { delaySeconds?: number }): Promise<void>;
}

interface Env {
  ASSETS: AssetBinding;
  /**
   * The background-job queue.
   *
   * A Pages project can publish to a queue; it cannot consume one. The
   * consuming side is the background-job Worker, which is a separate
   * deployment. This binding is what the API hands a job to.
   */
  JOB_QUEUE?: QueueBinding;
  RESEND_API_KEY?: string;
  RESEND_TEST_RECIPIENT?: string;
  [key: string]: unknown;
}

function isApiPath(pathname: string): boolean {
  return pathname === '/api' || pathname.startsWith('/api/');
}

/**
 * The public pages, the sitemap and robots.txt.
 *
 * These are server-rendered by the shared Express application, so the local
 * server, the test suite and this worker answer identically. They are
 * forwarded here rather than served from the static asset binding, because
 * they are built from live catalogue data and must not be a build-time
 * snapshot.
 */
const PUBLIC_PAGE_PREFIXES = ['/careers', '/learning', '/opportunities'] as const;

function isSeoPath(pathname: string): boolean {
  if (pathname === '/sitemap.xml' || pathname === '/robots.txt') return true;
  // The legal and policy documents are server-rendered like every other
  // public page. The published Terms must be reachable at their own address:
  // a request that falls through to the asset binding would answer with the
  // SPA shell instead of the document.
  if (
    pathname === '/about' ||
    pathname === '/about/ar' ||
    pathname === '/privacy' ||
    pathname === '/privacy/ar' ||
    pathname === '/terms'
  ) {
    return true;
  }
  // The answers page is server-rendered for the same reason: its text is what
  // a crawler or an assistant reads, so it must not be the application shell.
  if (pathname === '/answers' || pathname === '/answers/ar') return true;
  // The FAQ page exists for the same reason as the answers page: its text is
  // what a crawler or an assistant quotes, and the landing copy is drawn in
  // the browser where they cannot read it.
  if (pathname === '/faq' || pathname === '/faq/ar') return true;
  // The Business Information / Contact Us page and the Refund Policy are
  // server-rendered for the same reason as the legal documents: they carry the
  // business details a payment provider verifies, and a request for one must
  // reach the document rather than the application shell. The Arabic variants
  // are documents too, not client-side routes.
  if (
    pathname === '/contact' ||
    pathname === '/contact/ar' ||
    pathname === '/business-information' ||
    pathname === '/business-information/ar' ||
    pathname === '/refund-policy' ||
    pathname === '/refund-policy/ar'
  ) {
    return true;
  }
  // The asset binding answers the `.html` path of the verification file with
  // a permanent redirect. Google asks for that exact path, so the request is
  // answered by the application instead.
  if (pathname === VERIFICATION_PATH) return true;
  return PUBLIC_PAGE_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
  );
}

/**
 * A request is treated as a navigation (and therefore eligible for the SPA
 * fallback) only when the browser explicitly asks for HTML and the path has no
 * file extension. This keeps missing assets, source maps and API paths honest.
 */
function isNavigationRequest(request: Request, pathname: string): boolean {
  if (request.method !== 'GET' && request.method !== 'HEAD') return false;
  if (/\.[a-z0-9]+$/i.test(pathname)) return false;
  const accept = request.headers.get('accept') ?? '';
  return accept.includes('text/html') || accept === '*/*';
}

function isHtmlResponse(response: Response): boolean {
  return (response.headers.get('content-type') ?? '').includes('text/html');
}

/**
 * Pages' local asset server can answer a missing file with the SPA shell and a
 * 200. Real static assets must not do that, so a request that clearly targets a
 * file (has an extension) and receives HTML is converted into a 404.
 */
function isAssetShapedPath(pathname: string): boolean {
  return /\.[a-z0-9]+$/i.test(pathname);
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    subrequestCount = 0;
    countSubrequests();
    if (env && typeof env === 'object') {
      for (const [key, value] of Object.entries(env)) {
        if (typeof value === 'string' && process.env[key] !== value) {
          process.env[key] = value;
        }
      }
    }

    // The queue this deployment publishes to. It is registered before the
    // request is handled, because the API asks for it when a job is started.
    // A deployment without the binding simply has no queue: the API then
    // refuses new background work with a reason instead of accepting a job
    // that nothing would ever carry out.
    setJobQueueProducer(env.JOB_QUEUE ? new CloudflareQueueProducer(env.JOB_QUEUE) : null);

    const url = new URL(request.url);

    // The IndexNow key file. The protocol requires it to be fetchable at
    // `<host>/<key>.txt` and to contain exactly the key, so it is served
    // here rather than from the asset binding.
    const keyPath = indexNowKeyPath();
    if (keyPath && url.pathname === keyPath) {
      return new Response(indexNowKey() ?? '', {
        headers: {
          'content-type': 'text/plain; charset=utf-8',
          'cache-control': 'public, max-age=3600',
        },
      });
    }

    if (isApiPath(url.pathname) || isSeoPath(url.pathname)) {
      const answer = await withRuntimeEnv(env, () => handleAsNodeRequest(NODE_PORT, request));
      const measured = new Response(answer.body, answer);
      measured.headers.set('x-subrequests', String(subrequestCount));
      return measured;
    }

    // A path-style address for an application view. The application routes by
    // hash, so these paths name nothing on their own; they are sent to the
    // view they were meant for instead of being answered with the landing page
    // and a 200 (audit ISS-06).
    const viewAddress = legacyPathRedirect(url.pathname);
    if (viewAddress && isNavigationRequest(request, url.pathname)) {
      return new Response(null, {
        status: 308,
        headers: {
          location: viewAddress,
          'cache-control': 'public, max-age=3600',
        },
      });
    }

    const response = await env.ASSETS.fetch(request);

    if (
      isAssetShapedPath(url.pathname) &&
      !isNavigationRequest(request, url.pathname) &&
      isHtmlResponse(response)
    ) {
      return new Response('Not found', {
        status: 404,
        headers: { 'content-type': 'text/plain; charset=utf-8' },
      });
    }

    // Pages answers a path it cannot resolve with the shell and a 200, so the
    // status alone does not say whether a page exists. Anything that is not the
    // home page and came back as HTML is the shell, and it is answered with the
    // application's 404 instead of being passed on as a real page (ISS-06).
    const answeredWithShell = isSpaShellAnswer({
      pathname: url.pathname,
      isNavigation: isNavigationRequest(request, url.pathname),
      status: response.status,
      isHtml: isHtmlResponse(response),
    });
    if (!answeredWithShell) return response;

    // An unknown path is not a page. Answering it with the landing shell and a
    // 200 made every mistyped address look real to a crawler and made the
    // catalogues' own 404 the only honest one in the product (audit ISS-06).
    // The application renders the not-found document, so the headers, the
    // policy and the design stay in one place.
    const notFoundUrl = new URL('/404', url);
    const notFoundRequest = new Request(notFoundUrl.toString(), {
      method: request.method,
      headers: request.headers,
    });
    return withRuntimeEnv(env, () => handleAsNodeRequest(NODE_PORT, notFoundRequest));
  },
};
