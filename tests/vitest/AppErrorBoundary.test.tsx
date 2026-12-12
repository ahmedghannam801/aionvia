import { fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { AppErrorBoundary } from '../../src/components/AppErrorBoundary';

/**
 * A boot failure used to leave an empty document: no message, no way back, and
 * to a visitor it looked like the site was down. The boundary draws a page
 * that says so and offers the one action that recovers it.
 */

function Exploding(): never {
  throw new Error('the chunk did not load');
}

describe('the boot error boundary', () => {
  const originalLanguage = navigator.language;

  beforeEach(() => {
    // React logs the caught error; the test asserts the fallback, not the log.
    vi.spyOn(console, 'error').mockImplementation(() => undefined);
  });

  afterEach(() => {
    Object.defineProperty(navigator, 'language', { value: originalLanguage, configurable: true });
  });

  it('draws the children when nothing failed', () => {
    render(
      <AppErrorBoundary>
        <p>the application</p>
      </AppErrorBoundary>
    );
    expect(screen.getByText('the application')).toBeTruthy();
  });

  it('says the page did not load instead of leaving it blank', () => {
    render(
      <AppErrorBoundary>
        <Exploding />
      </AppErrorBoundary>
    );
    expect(screen.getByText('This page did not load')).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Reload the page' })).toBeTruthy();
  });

  it('offers the reload in Arabic to an Arabic browser', () => {
    Object.defineProperty(navigator, 'language', { value: 'ar-EG', configurable: true });
    render(
      <AppErrorBoundary>
        <Exploding />
      </AppErrorBoundary>
    );
    expect(screen.getByText('لم يتم تحميل هذه الصفحة')).toBeTruthy();
  });

  it('reloads the page when the button is pressed', () => {
    const reload = vi.fn();
    const original = window.location;
    Object.defineProperty(window, 'location', {
      configurable: true,
      value: { ...original, reload },
    });

    try {
      render(
        <AppErrorBoundary>
          <Exploding />
        </AppErrorBoundary>
      );
      fireEvent.click(screen.getByRole('button', { name: 'Reload the page' }));
      expect(reload).toHaveBeenCalledTimes(1);
    } finally {
      Object.defineProperty(window, 'location', { configurable: true, value: original });
    }
  });
});
