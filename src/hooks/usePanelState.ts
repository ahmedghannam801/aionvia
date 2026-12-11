import { useEffect, useState } from 'react';

/**
 * The state of a panel whose content comes from the server.
 *
 * A panel has four states, and they are not the same thing:
 *
 *   - loading — the records have not arrived yet;
 *   - error — the records could not be read;
 *   - empty — the records arrived and there are none;
 *   - populated — the records arrived and there are some.
 *
 * The interface used to collapse the first two into the third, so a reader was
 * told "you have no applications" while the request was still in flight, and
 * a failed request was reported as an empty list. This hook separates them.
 *
 * The loading window is BOUNDED. A request that never settles — a connection
 * that hangs rather than fails — must not leave the reader looking at a
 * skeleton forever, so after the timeout the panel falls back to rendering
 * whatever the interface holds, exactly as it did before. The skeleton is a
 * better first impression, not a hostage.
 */

interface PanelState {
  /** True while the records are still expected and have not arrived. */
  isLoading: boolean;
  /** True when the records could not be read. */
  hasError: boolean;
}

/** How long the loading state may last before the panel renders what it has. */
const DEFAULT_LOADING_TIMEOUT_MS = 15000;

export function usePanelState(
  isHydrated: boolean,
  hydrationError: boolean,
  timeoutMs: number = DEFAULT_LOADING_TIMEOUT_MS,
): PanelState {
  const [timedOut, setTimedOut] = useState(false);

  useEffect(() => {
    if (isHydrated || hydrationError) {
      setTimedOut(false);
      return;
    }
    const timer = setTimeout(() => setTimedOut(true), timeoutMs);
    return () => clearTimeout(timer);
  }, [isHydrated, hydrationError, timeoutMs]);

  return {
    isLoading: !isHydrated && !hydrationError && !timedOut,
    hasError: hydrationError,
  };
}

export default usePanelState;
