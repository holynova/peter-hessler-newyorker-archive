export const PUBLIC_URL = 'https://peter-hessler-newyorker-archive.xiaosang.cc/';
export const REPO_URL = 'https://github.com/holynova/peter-hessler-newyorker-archive';
export const APP_VERSION_TAG = __APP_VERSION_TAG__;

declare global {
  const __APP_VERSION_TAG__: string;

  interface Window {
    umami?: {
      track?: (eventName: string, eventData?: Record<string, string | number | boolean>) => void;
    };
  }
}

export function trackEvent(
  eventName: string,
  eventData?: Record<string, string | number | boolean>
): void {
  try {
    window.umami?.track?.(eventName, eventData);
  } catch {
    // Ignore analytics errors when tracker script is unavailable or blocked.
  }
}
