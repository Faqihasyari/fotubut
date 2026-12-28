import { useState } from 'react';

const IN_APP_UA_PATTERN =
  /Instagram|FBAN|FBAV|FB_IAB|TikTok|BytedanceWebview|ByteDanceWebview|musical_ly|Line\//i;

export function detectInAppBrowser(
  userAgent = typeof navigator !== 'undefined' ? navigator.userAgent : '',
): boolean {
  return IN_APP_UA_PATTERN.test(userAgent);
}

/**
 * Detects Instagram, TikTok, Facebook, and Line in-app browsers
 * so the Home screen can suggest opening in Chrome or Safari.
 */
export function useInAppBrowser() {
  const [isInAppBrowser] = useState<boolean>(() => detectInAppBrowser());
  const [dismissed, setDismissed] = useState(false);

  return {
    isInAppBrowser,
    visible: isInAppBrowser && !dismissed,
    dismiss: () => setDismissed(true),
  };
}
