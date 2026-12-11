import React from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';

/**
 * Aionvia AI — shared error state.
 *
 * An error is not an empty state and it is not a loading state. It says what
 * went wrong, and it offers the one action that can change it. A panel that
 * renders its empty state after a failed load tells the reader that they have
 * no records, which is a different — and wrong — statement.
 *
 * The visual treatment is deliberately distinct from `EmptyState`: the border
 * is solid rather than dashed, the tint is the danger surface, and the icon
 * is the warning one.
 */

interface ErrorStateProps {
  /** A short, concrete title: what failed. */
  title: string;
  /** One sentence explaining what happened and what it means. */
  description?: string;
  /** The label of the retry action. */
  retryLabel?: string;
  /** Invoked when the retry action is chosen. */
  onRetry?: () => void;
}

export const ErrorState: React.FC<ErrorStateProps> = ({
  title,
  description,
  retryLabel,
  onRetry,
}) => (
  <div
    role="alert"
    className="flex flex-col items-center justify-center rounded-2xl border border-[var(--color-danger)]/30 bg-[var(--color-danger-surface)] px-6 py-10 text-center"
  >
    <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--surface-main)] text-[var(--color-danger)]">
      <AlertTriangle className="h-5 w-5" />
    </span>

    <p className="text-sm font-semibold text-[var(--text-primary)]">{title}</p>

    {description && (
      <p className="mt-1.5 max-w-sm text-xs leading-relaxed text-[var(--text-secondary)]">
        {description}
      </p>
    )}

    {retryLabel && onRetry && (
      <button
        type="button"
        onClick={onRetry}
        className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent-primary)] px-3.5 py-2 text-xs font-semibold text-[var(--color-on-primary)] transition-[background-color,box-shadow,transform] hover:bg-[var(--accent-secondary)] hover:shadow-sm active:scale-[0.98]"
      >
        <RefreshCw className="h-3.5 w-3.5" />
        {retryLabel}
      </button>
    )}
  </div>
);

export default ErrorState;
