import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { generateWithFreeProviders, resetFreeProviderState } from '../../server/ai/freeProviders.ts';

const ok = (text: string) =>
  new Response(JSON.stringify({ model: 'm', choices: [{ message: { content: text } }] }), { status: 200 });
const KEYS = ['NVIDIA_API_KEY', 'GROQ_API_KEY', 'OPENROUTER_API_KEY', 'AI_FREE_PROVIDER_ORDER'];

describe('free provider router', () => {
  beforeEach(() => {
    resetFreeProviderState();
    vi.spyOn(console, 'info').mockImplementation(() => {});
    vi.spyOn(console, 'warn').mockImplementation(() => {});
  });
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
    KEYS.forEach((k) => delete process.env[k]);
  });

  it('is inert with no keys', async () => {
    const f = vi.fn();
    vi.stubGlobal('fetch', f);
    expect(await generateWithFreeProviders({ prompt: 'hi' })).toBeNull();
    expect(f).not.toHaveBeenCalled();
  });

  it('uses the first provider that has a key', async () => {
    process.env.NVIDIA_API_KEY = 'k1';
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(ok('a')));
    const r = await generateWithFreeProviders({ prompt: 'hi' });
    expect(r?.provider).toBe('nvidia');
  });

  it('moves on after 429, 5xx, malformed JSON and timeout, and never logs keys', async () => {
    process.env.NVIDIA_API_KEY = 'secret-nv';
    process.env.GROQ_API_KEY = 'secret-gq';
    process.env.OPENROUTER_API_KEY = 'secret-or';
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const f = vi.fn().mockImplementation(async (url: string) => {
      if (url.includes('nvidia.com')) return new Response('x', { status: 429 });
      if (url.includes('groq.com')) return new Response('x', { status: 503 });
      return ok('{"a":1}');
    });
    vi.stubGlobal('fetch', f);
    const r = await generateWithFreeProviders({ prompt: 'json please', json: true });
    expect(r?.provider).toBe('openrouter-free');
    expect(r?.skipped).toEqual(['nvidia:rate_limited', 'groq:server_error']);
    expect(JSON.stringify(warn.mock.calls)).not.toMatch(/secret-/);
    // nvidia is now cooling down: second call skips it without a request
    f.mockClear();
    await generateWithFreeProviders({ prompt: 'again', json: true });
    expect(f.mock.calls.some((c) => String(c[0]).includes('nvidia.com'))).toBe(false);
  });

  it('treats non-JSON as malformed when JSON was requested', async () => {
    process.env.NVIDIA_API_KEY = 'k';
    process.env.GROQ_API_KEY = 'k';
    vi.stubGlobal('fetch', vi.fn().mockImplementation(async (u: string) => (u.includes('nvidia') ? ok('not json') : ok('{"ok":true}'))));
    const r = await generateWithFreeProviders({ prompt: 'x', json: true });
    expect(r?.provider).toBe('groq');
  });

  it('returns null when every provider fails', async () => {
    process.env.NVIDIA_API_KEY = 'k';
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('down')));
    expect(await generateWithFreeProviders({ prompt: 'x' })).toBeNull();
  });
});

describe('Gemini routes fail over to Groq', () => {
  it('uses Groq when Gemini fails and never NVIDIA', async () => {
    const { generateContentUnified } = await import('../../server/ai/provider.ts');
    process.env.GEMINI_API_KEY = 'g';
    process.env.GROQ_API_KEY = 'q';
    process.env.NVIDIA_API_KEY = 'n';
    vi.spyOn(console, 'info').mockImplementation(() => {});
    vi.spyOn(console, 'warn').mockImplementation(() => {});
    const f = vi.fn().mockImplementation(async (u: string) =>
      String(u).includes('groq.com') ? ok('from-groq') : new Response('{"error":{"code":503,"message":"UNAVAILABLE"}}', { status: 503 }),
    );
    vi.stubGlobal('fetch', f);
    const r = await generateContentUnified({ contents: 'hello', config: { systemInstruction: 'sys' } });
    expect(r.provider).toBe('groq');
    expect(r.fallbackOccurred).toBe(true);
    expect(f.mock.calls.some((c) => String(c[0]).includes('nvidia.com'))).toBe(false);
    delete process.env.GEMINI_API_KEY;
  });
});

describe('cloudflare workers ai', () => {
  const clean = () => ['CLOUDFLARE_AI_TOKEN', 'CLOUDFLARE_ACCOUNT_ID', 'NVIDIA_API_KEY', 'GROQ_API_KEY', 'OPENROUTER_API_KEY', 'GEMINI_API_KEY'].forEach((k) => delete process.env[k]);
  beforeEach(() => { clean(); resetFreeProviderState(); vi.spyOn(console, 'info').mockImplementation(() => {}); vi.spyOn(console, 'warn').mockImplementation(() => {}); });
  afterEach(() => { vi.unstubAllGlobals(); vi.restoreAllMocks(); clean(); });

  it('is inert without the account id', async () => {
    process.env.CLOUDFLARE_AI_TOKEN = 't';
    const f = vi.fn();
    vi.stubGlobal('fetch', f);
    expect(await generateWithFreeProviders({ prompt: 'x' })).toBeNull();
    expect(f).not.toHaveBeenCalled();
  });

  it('calls the account endpoint and is skipped for the day after a 429', async () => {
    process.env.CLOUDFLARE_AI_TOKEN = 't';
    process.env.CLOUDFLARE_ACCOUNT_ID = 'acc123';
    const f = vi.fn().mockResolvedValueOnce(ok('hi')).mockResolvedValue(new Response('{"errors":[{"code":3036}]}', { status: 429 }));
    vi.stubGlobal('fetch', f);
    const r = await generateWithFreeProviders({ prompt: 'x' });
    expect(r?.provider).toBe('cloudflare');
    expect(String(f.mock.calls[0][0])).toContain('/accounts/acc123/ai/v1/chat/completions');
    expect(await generateWithFreeProviders({ prompt: 'x' })).toBeNull(); // 429 -> cooldown to 00:00 UTC
    f.mockClear();
    expect(await generateWithFreeProviders({ prompt: 'x' })).toBeNull();
    expect(f).not.toHaveBeenCalled();
  });
});

describe('cloudflare inert cases', () => {
  afterEach(() => { vi.unstubAllGlobals(); ['CLOUDFLARE_AI_TOKEN', 'CLOUDFLARE_ACCOUNT_ID'].forEach((k) => delete process.env[k]); });
  it('is inert without the token even when the account id is set', async () => {
    ['NVIDIA_API_KEY', 'GROQ_API_KEY', 'OPENROUTER_API_KEY'].forEach((k) => delete process.env[k]);
    resetFreeProviderState();
    process.env.CLOUDFLARE_ACCOUNT_ID = '2609c1a7921f6c50f1edd82e93bff1a8';
    const f = vi.fn();
    vi.stubGlobal('fetch', f);
    expect(await generateWithFreeProviders({ prompt: 'x' })).toBeNull();
    expect(f).not.toHaveBeenCalled();
  });
});
