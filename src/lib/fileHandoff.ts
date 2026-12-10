/**
 * Handing a finished file to the device.
 * ---------------------------------------------------------------------------
 * A file built in the page is useless until it leaves the page. The browser
 * gives two ways to do that, and they are not interchangeable:
 *
 *   * an `<a download>` pointing at a blob URL. This is the normal path, and
 *     it works in a desktop browser and in a normal mobile browser tab.
 *   * the share sheet (`navigator.share` with a file). This is the only way a
 *     file leaves an installed web app on iOS: an app launched from the home
 *     screen runs in `standalone` display mode, where the `download`
 *     attribute is not honoured. The anchor click then navigates to the blob
 *     instead of saving it — a PDF opens as an empty-looking page in the same
 *     tab, and a Word file, which the browser cannot display, appears to do
 *     nothing at all. That is exactly the pair of symptoms a candidate
 *     reported from a phone.
 *
 * So the handoff asks the platform what it can do rather than assuming: in a
 * standalone app that can share a file, the share sheet is used, and every
 * other case keeps the download it has always had. If the share sheet is
 * refused or dismissed, the download is still attempted, so a failure of the
 * newer path can never be worse than the old one.
 */

/** What the page can tell us about the platform it is running on. */
export interface HandoffEnvironment {
  /** True when the app was launched from the home screen / installed. */
  standalone: boolean;
  /** True when this browser can share a file through the share sheet. */
  canShareFile: boolean;
}

/**
 * Reads the environment from the running browser.
 *
 * `display-mode: standalone` is the standard signal; `navigator.standalone`
 * is the older iOS-only flag, which Safari still sets on an installed app.
 */
export function readHandoffEnvironment(): HandoffEnvironment {
  if (typeof window === 'undefined' || typeof navigator === 'undefined') {
    return { standalone: false, canShareFile: false };
  }

  const standalone =
    (typeof window.matchMedia === 'function' &&
      window.matchMedia('(display-mode: standalone)').matches) ||
    (navigator as Navigator & { standalone?: boolean }).standalone === true;

  const canShareFile =
    typeof navigator.canShare === 'function' &&
    typeof navigator.share === 'function' &&
    navigator.canShare({ files: [new File([new Uint8Array([0])], 'probe.txt', { type: 'text/plain' })] });

  return { standalone, canShareFile };
}

/**
 * Whether the share sheet should be used instead of a download.
 *
 * Pure, so the decision can be tested without a browser: the share sheet is
 * for an installed app only, and only when the platform says it can share
 * this file.
 */
export function shouldShareFile(environment: HandoffEnvironment): boolean {
  return environment.standalone && environment.canShareFile;
}

/**
 * Saves a blob with an `<a download>`, which is the normal browser path.
 *
 * The object URL is revoked after a moment rather than immediately: revoking
 * it in the same tick cancels the download in some browsers.
 */
export function downloadBlob(blob: Blob, fileName: string): void {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = fileName;
  link.target = '_self';
  link.rel = 'noopener';
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 4000);
}

/** The two routes a file can take, so a test can watch which one ran. */
export interface HandoffRoutes {
  share: (file: File) => Promise<void>;
  download: (blob: Blob, fileName: string) => void;
}

const defaultRoutes: HandoffRoutes = {
  share: async (file) => {
    await navigator.share({ files: [file], title: file.name });
  },
  download: downloadBlob,
};

/**
 * Hands a file to the device, by whichever route this platform honours.
 *
 * Returns which route was used, so a caller can tell the candidate what to
 * look for and a test can assert the decision.
 */
export async function handOffFile(
  blob: Blob,
  fileName: string,
  environment: HandoffEnvironment = readHandoffEnvironment(),
  routes: HandoffRoutes = defaultRoutes
): Promise<'shared' | 'downloaded'> {
  if (shouldShareFile(environment)) {
    const file = new File([blob], fileName, { type: blob.type || 'application/octet-stream' });
    try {
      await routes.share(file);
      return 'shared';
    } catch (error) {
      // A dismissed share sheet is a decision, not a fault: the candidate
      // closed it. Anything else is a platform refusing, and the download is
      // still worth trying.
      const name = error instanceof Error ? error.name : '';
      if (name === 'AbortError') throw error;
      routes.download(blob, fileName);
      return 'downloaded';
    }
  }

  routes.download(blob, fileName);
  return 'downloaded';
}
