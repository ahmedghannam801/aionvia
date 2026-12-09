// Failover router for NON-PERSONAL AI tasks (course suggestions, project ideas,
// planning). Each provider is configuration, not code: base URL, model id, the
// name of the secret that holds its key, and the limits it is known to have.
//
// PRIVACY: some free tiers log prompts and outputs (NVIDIA does). CV parsing,
// CV writing and the interview feature must never use this router; they stay
// on Gemini via `generateContentUnified`.
//
// Behaviour: providers are tried in order. A provider with no key is skipped
// (inert). A provider that returns 429, a timeout, a 5xx, a network error or an
// empty/malformed answer is skipped and the next one is tried. A 429 also puts
// that provider in a cooldown so it is not hammered. Keys are never logged.

import { runtimeSecret } from '../runtimeEnv.ts';

export interface FreeProviderConfig {
  id: string;
  label: string;
  baseUrl: string;
  /** Default model id; override with the env var named by `modelEnv`. */
  model: string;
  modelEnv: string;
  /** Name of the secret holding the API key. */
  keyEnv: string;
  /** Known limits (informational, plus `rpm` is enforced locally). */
  limits: { rpm?: number; rpd?: number; tpm?: number; tpd?: number };
  timeoutMs: number;
  /** Extra static headers (never secrets). */
  headers?: Record<string, string>;
  /** `{NAME}` in baseUrl is replaced from the secret NAME; missing => provider inert. */
  /** Daily budget in Neurons (Cloudflare), reset at 00:00 UTC, with Neurons per million tokens. */
  neurons?: { dailyBudget: number; perMInput: number; perMOutput: number };
}

export const FREE_PROVIDERS: FreeProviderConfig[] = [
  {
    id: 'nvidia',
    label: 'NVIDIA NIM',
    baseUrl: 'https://integrate.api.nvidia.com/v1',
    model: 'nvidia/nemotron-3-ultra-550b-a55b',
    modelEnv: 'NVIDIA_MODEL',
    keyEnv: 'NVIDIA_API_KEY',
    limits: { rpm: 40 },
    timeoutMs: 20_000,
  },
  {
    id: 'groq',
    label: 'Groq',
    baseUrl: 'https://api.groq.com/openai/v1',
    model: 'openai/gpt-oss-120b',
    modelEnv: 'GROQ_MODEL',
    keyEnv: 'GROQ_API_KEY',
    limits: { rpm: 30, rpd: 1000, tpm: 8000, tpd: 200_000 },
    timeoutMs: 15_000,
  },
  {
    id: 'openrouter-free',
    label: 'OpenRouter (free model)',
    baseUrl: 'https://openrouter.ai/api/v1',
    model: 'nvidia/nemotron-3-ultra-550b-a55b:free',
    modelEnv: 'OPENROUTER_FREE_MODEL',
    keyEnv: 'OPENROUTER_API_KEY',
    limits: { rpm: 20, rpd: 50 },
    timeoutMs: 25_000,
    headers: { 'HTTP-Referer': 'https://aionvia.site', 'X-Title': 'Aionvia' },
  },
  {
    id: 'cloudflare',
    label: 'Cloudflare Workers AI',
    baseUrl: 'https://api.cloudflare.com/client/v4/accounts/{CLOUDFLARE_ACCOUNT_ID}/ai/v1',
    model: '@cf/meta/llama-3.1-8b-instruct',
    modelEnv: 'CLOUDFLARE_AI_MODEL',
    keyEnv: 'CLOUDFLARE_AI_TOKEN',
    limits: {},
    timeoutMs: 20_000,
    // Free allowance: 10,000 Neurons/day (resets 00:00 UTC); 25608 in / 75147 out Neurons per M tokens for
    // @cf/meta/llama-3.1-8b-instruct, per https://developers.cloudflare.com/workers-ai/platform/pricing/
    // (checked 2026-12-09). These are estimates and change if the model changes; a 5% margin is kept.
    // The real backstop is Cloudflare's own HTTP 429 (error 3036) once the allowance is spent.
    neurons: { dailyBudget: 9500, perMInput: 25608, perMOutput: 75147 },
  },
];

/** Optional comma-separated override of the order, e.g. "groq,nvidia". */
function orderedProviders(): FreeProviderConfig[] {
  const order = runtimeSecret('AI_FREE_PROVIDER_ORDER');
  if (!order) return FREE_PROVIDERS;
  const ids = order.split(',').map((s) => s.trim()).filter(Boolean);
  const byId = new Map(FREE_PROVIDERS.map((p) => [p.id, p]));
  return ids.map((id) => byId.get(id)).filter((p): p is FreeProviderConfig => Boolean(p));
}

export class FreeProviderError extends Error {
  readonly code: string;
  readonly status?: number;
  readonly retryAfterMs?: number;
  constructor(message: string, code: string, status?: number, retryAfterMs?: number) {
    super(message);
    this.name = 'FreeProviderError';
    this.code = code;
    this.status = status;
    this.retryAfterMs = retryAfterMs;
  }
}

// ---- local rate-limit awareness (per Worker isolate; best effort) ----
const callLog = new Map<string, number[]>();
const cooldownUntil = new Map<string, number>();

export function resetFreeProviderState(): void {
  neuronsUsed.clear();
  callLog.clear();
  cooldownUntil.clear();
}

function hasBudget(p: FreeProviderConfig, now: number): boolean {
  if ((cooldownUntil.get(p.id) ?? 0) > now) return false;
  const log = (callLog.get(p.id) ?? []).filter((t) => now - t < 86_400_000);
  callLog.set(p.id, log);
  if (p.limits.rpm && log.filter((t) => now - t < 60_000).length >= p.limits.rpm) return false;
  if (p.limits.rpd && log.length >= p.limits.rpd) return false;
  if (p.neurons && neuronsToday(p, now) >= p.neurons.dailyBudget) return false;
  return true;
}

export interface FreeChatRequest {
  system?: string;
  prompt: string;
  temperature?: number;
  maxTokens?: number;
  json?: boolean;
}

export interface FreeChatResult {
  text: string;
  provider: string;
  model: string;
  /** Providers that were tried and failed before this one answered. */
  skipped: string[];
}

function isMalformed(text: string, json: boolean): boolean {
  if (!text.trim()) return true;
  if (!json) return false;
  const t = text.trim().replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/, '');
  try {
    JSON.parse(t);
    return false;
  } catch {
    const a = t.indexOf('{');
    const b = t.lastIndexOf('}');
    if (a !== -1 && b > a) {
      try {
        JSON.parse(t.slice(a, b + 1));
        return false;
      } catch {
        return true;
      }
    }
    return true;
  }
}

function resolveBaseUrl(p: FreeProviderConfig): string | null {
  let missing = false;
  const url = p.baseUrl.replace(/\{([A-Z0-9_]+)\}/g, (_m, name: string) => {
    const v = runtimeSecret(name);
    if (!v) missing = true;
    return v ? encodeURIComponent(v) : '';
  });
  return missing ? null : url;
}

function nextUtcMidnight(now: number): number {
  const d = new Date(now);
  return Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate() + 1);
}

const neuronsUsed = new Map<string, { day: string; used: number }>();

function neuronsToday(p: FreeProviderConfig, now: number): number {
  const day = new Date(now).toISOString().slice(0, 10);
  const cur = neuronsUsed.get(p.id);
  if (!cur || cur.day !== day) {
    neuronsUsed.set(p.id, { day, used: 0 });
    return 0;
  }
  return cur.used;
}

async function callOne(p: FreeProviderConfig, key: string, req: FreeChatRequest, baseUrl: string): Promise<{ text: string; model: string; usage?: { prompt_tokens?: number; completion_tokens?: number } }> {
  const model = runtimeSecret(p.modelEnv) ?? p.model;
  const messages: Array<{ role: string; content: string }> = [];
  if (req.system) messages.push({ role: 'system', content: req.system });
  const wantsJson = Boolean(req.json);
  messages.push({
    role: 'user',
    content: wantsJson && !req.prompt.toLowerCase().includes('json') ? `${req.prompt}\n\nIMPORTANT: Respond with valid, parseable JSON only.` : req.prompt,
  });
  const payload: Record<string, unknown> = { model, messages, temperature: req.temperature ?? 0.2 };
  if (req.maxTokens) payload.max_tokens = req.maxTokens;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), p.timeoutMs);
  try {
    const response = await fetch(`${baseUrl}/chat/completions`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json', ...(p.headers ?? {}) },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
    if (!response.ok) {
      const ra = Number(response.headers.get('retry-after'));
      throw new FreeProviderError(
        `HTTP ${response.status}`,
        response.status === 429 ? 'rate_limited' : response.status >= 500 ? 'server_error' : 'http_error',
        response.status,
        Number.isFinite(ra) && ra > 0 ? ra * 1000 : undefined,
      );
    }
    let data: { model?: string; choices?: Array<{ message?: { content?: string | null } }>; usage?: { prompt_tokens?: number; completion_tokens?: number } };
    try {
      data = await response.json();
    } catch {
      throw new FreeProviderError('invalid JSON body', 'malformed');
    }
    const text = data.choices?.[0]?.message?.content ?? '';
    if (isMalformed(text, wantsJson)) throw new FreeProviderError('empty or malformed answer', 'malformed');
    return { text, model: data.model || model, usage: data.usage };
  } catch (err) {
    if (err instanceof FreeProviderError) throw err;
    if (controller.signal.aborted) throw new FreeProviderError('timeout', 'timeout');
    throw new FreeProviderError('network error', 'network');
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Tries each configured free provider in order. Returns null when none answered
 * (none configured, or all failed), so the caller can fall back to Gemini.
 */
export async function generateWithFreeProviders(
  req: FreeChatRequest,
  only?: string[],
): Promise<FreeChatResult | null> {
  const skipped: string[] = [];
  for (const p of orderedProviders()) {
    if (only && !only.includes(p.id)) continue;
    const key = runtimeSecret(p.keyEnv);
    const baseUrl = resolveBaseUrl(p);
    if (!key || !baseUrl) continue; // inert until its key (and account id, if any) exist
    const now = Date.now();
    if (!hasBudget(p, now)) {
      skipped.push(`${p.id}:budget`);
      continue;
    }
    const log = callLog.get(p.id) ?? [];
    log.push(now);
    callLog.set(p.id, log);
    const start = Date.now();
    try {
      const out = await callOne(p, key, req, baseUrl);
      if (p.neurons) {
        const u = out.usage;
        // No usage in the answer: assume a typical call costs about 150 Neurons.
        const cost = u ? ((u.prompt_tokens ?? 0) * p.neurons.perMInput + (u.completion_tokens ?? 0) * p.neurons.perMOutput) / 1e6 : 150;
        neuronsUsed.set(p.id, { day: new Date().toISOString().slice(0, 10), used: neuronsToday(p, Date.now()) + cost });
      }
      console.info(`[ai] provider=${p.id} model=${out.model} ms=${Date.now() - start} skipped=${skipped.join(',') || '-'}`);
      return { ...out, provider: p.id, skipped };
    } catch (err) {
      const e = err as FreeProviderError;
      if (e.code === 'rate_limited') {
        // A spent Neuron budget stays spent until 00:00 UTC; others cool down briefly.
        cooldownUntil.set(p.id, p.neurons ? nextUtcMidnight(Date.now()) : Date.now() + (e.retryAfterMs ?? 60_000));
      }
      console.warn(`[ai] provider=${p.id} failed code=${e.code ?? 'error'} status=${e.status ?? '-'}; trying next`);
      skipped.push(`${p.id}:${e.code ?? 'error'}`);
    }
  }
  return null;
}
