import { describe, expect, it, vi } from 'vitest';

/**
 * The tag queue has to exist in the browser even though the document no longer
 * carries an inline snippet: the deployed script-src blocks inline script, so
 * the analytics module is the only thing that can create `window.gtag`.
 */
describe('analytics tag bootstrap', () => {
  it('creates the tag function and the queue the official tag reads', async () => {
    vi.resetModules();
    delete (window as unknown as Record<string, unknown>).gtag;
    delete (window as unknown as Record<string, unknown>).dataLayer;

    const { initializeAnalytics } = await import('../../src/lib/analytics');
    initializeAnalytics();

    expect(typeof window.gtag).toBe('function');
    expect(Array.isArray(window.dataLayer)).toBe(true);
    expect(window.dataLayer!.length).toBeGreaterThan(0);
    expect((window.dataLayer as unknown[][])[0][0]).toBe('js');
  });

  it('keeps an existing queue instead of replacing it', async () => {
    vi.resetModules();
    const existingQueue: unknown[] = [];
    (window as unknown as Record<string, unknown>).dataLayer = existingQueue;
    delete (window as unknown as Record<string, unknown>).gtag;

    const { initializeAnalytics } = await import('../../src/lib/analytics');
    initializeAnalytics();

    expect(window.dataLayer).toBe(existingQueue);
    expect(existingQueue.length).toBeGreaterThan(0);
  });
});
