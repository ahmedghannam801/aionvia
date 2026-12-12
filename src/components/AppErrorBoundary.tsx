import React from 'react';

/**
 * The last thing between a failure and a blank page.
 *
 * A visitor whose cached session had gone stale was left looking at an empty
 * document: the application never drew anything, said nothing, and looked
 * exactly like a site that was down. Whatever the cause of a boot failure, a
 * page that says so and offers a reload is recoverable; a blank one is not.
 *
 * The boundary sits above the provider tree, so it cannot use the translation
 * context. It picks its words from the browser's own language instead.
 */

interface Props {
  children: React.ReactNode;
}

interface State {
  failed: boolean;
}

const COPY = {
  en: {
    title: 'This page did not load',
    body: 'Something stopped the page from drawing. Reloading usually fixes it.',
    action: 'Reload the page',
  },
  ar: {
    title: 'لم يتم تحميل هذه الصفحة',
    body: 'حدث خطأ أثناء عرض الصفحة. إعادة التحميل عادةً تحل المشكلة.',
    action: 'إعادة تحميل الصفحة',
  },
} as const;

function copyFor(browserLanguage: string) {
  return browserLanguage.toLowerCase().startsWith('ar') ? COPY.ar : COPY.en;
}

export class AppErrorBoundary extends React.Component<Props, State> {
  state: State = { failed: false };

  static getDerivedStateFromError(): State {
    return { failed: true };
  }

  componentDidCatch(error: unknown, info: unknown): void {
    // The console is the only place a boot failure can be read from, so the
    // error is kept there rather than swallowed.
    console.error('The application could not be drawn:', error, info);
  }

  private reload = (): void => {
    window.location.reload();
  };

  render(): React.ReactNode {
    if (!this.state.failed) return this.props.children;

    const copy = copyFor(typeof navigator === 'undefined' ? 'en' : navigator.language || 'en');

    return (
      <div
        dir={copy === COPY.ar ? 'rtl' : 'ltr'}
        className="flex min-h-screen items-center justify-center bg-[var(--bg-main)] px-6 text-[var(--text-primary)]"
      >
        <div className="max-w-md text-center">
          <h1 className="text-lg font-semibold">{copy.title}</h1>
          <p className="mt-2 text-sm text-[var(--text-secondary)]">{copy.body}</p>
          <button
            type="button"
            onClick={this.reload}
            className="mt-5 inline-flex items-center rounded-xl bg-[var(--accent-primary)] px-4 py-2 text-sm font-semibold text-white"
          >
            {copy.action}
          </button>
        </div>
      </div>
    );
  }
}
