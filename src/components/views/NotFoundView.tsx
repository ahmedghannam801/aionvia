import React from 'react';
import { useCareer } from '../../context/CareerContext';
import { Reveal } from '../motion/Motion';
import { AlertCircle } from 'lucide-react';

/**
 * The client-side not-found state for unknown hash routes.
 *
 * A hash that names no recognised view — a typo, a stale bookmark, or a
 * link to a route that was removed — must not silently fall back to the
 * dashboard. A silent fallback hides the problem from the visitor and
 * from search engines, and it can land a signed-in user on a screen they
 * did not ask for. This view names what is missing and offers a way back.
 */

export const NotFoundView: React.FC = () => {
  const { t } = useCareer();

  return (
    <Reveal className="space-y-6">
      <div className="flex flex-col items-center gap-3 border-b border-[var(--border-subtle)] pb-4">
        <AlertCircle className="w-8 h-8 text-[var(--color-danger)]" aria-hidden="true" />
        <h1 className="mt-0.5 text-2xl font-bold tracking-tight text-[var(--text-primary)]">
          {t('Page not found')}
        </h1>
      </div>

      <p className="max-w-sm text-xs text-[var(--text-secondary)] text-center">
        {t(
          'The page you asked for does not exist. It may have moved, or the link may be wrong.',
        )}
      </p>

      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="px-4 py-2 rounded-lg bg-[var(--accent-primary)] hover:bg-[var(--accent-secondary)] text-[var(--color-on-primary)] font-semibold text-xs transition-colors shadow-xs"
        >
          {t('Reload')}
        </button>
      </div>
    </Reveal>
  );
};

export default NotFoundView;
