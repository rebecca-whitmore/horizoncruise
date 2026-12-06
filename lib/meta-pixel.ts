export const META_PIXEL_ID = "1127382490112946";
export const COOKIE_CONSENT_KEY = "horizon-cruise-cookie-consent-v1";
export const OPEN_COOKIE_SETTINGS_EVENT = "horizon-cruise:open-cookie-settings";

type MetaPixelFunction = ((...args: unknown[]) => void) & {
  callMethod?: (...args: unknown[]) => void;
  queue: unknown[][];
  loaded: boolean;
  version: string;
  push: (...args: unknown[]) => void;
};

declare global {
  interface Window {
    fbq?: MetaPixelFunction;
    _fbq?: MetaPixelFunction;
    __horizonMetaPixelLoaded?: boolean;
  }
}

export function hasAdvertisingConsent(): boolean {
  if (typeof window === "undefined") return false;
  return window.localStorage.getItem(COOKIE_CONSENT_KEY) === "accepted";
}

export function loadMetaPixel(): void {
  if (typeof window === "undefined" || !hasAdvertisingConsent()) return;
  if (window.__horizonMetaPixelLoaded) return;

  if (!window.fbq) {
    const fbq = function (...args: unknown[]) {
      if (fbq.callMethod) fbq.callMethod(...args);
      else fbq.queue.push(args);
    } as MetaPixelFunction;

    fbq.queue = [];
    fbq.loaded = true;
    fbq.version = "2.0";
    fbq.push = (...args: unknown[]) => fbq(...args);
    window.fbq = fbq;
    window._fbq = fbq;
  }

  const script = document.createElement("script");
  script.async = true;
  script.src = "https://connect.facebook.net/en_US/fbevents.js";
  document.head.appendChild(script);

  window.fbq("consent", "grant");
  window.fbq("init", META_PIXEL_ID);
  window.__horizonMetaPixelLoaded = true;
}

export function revokeMetaPixelConsent(): void {
  if (typeof window === "undefined") return;
  window.fbq?.("consent", "revoke");
  for (const cookieName of ["_fbp", "_fbc"]) {
    document.cookie = `${cookieName}=; Max-Age=0; path=/; SameSite=Lax`;
  }
}

export function trackMetaPageView(): void {
  if (!hasAdvertisingConsent()) return;
  loadMetaPixel();
  window.fbq?.("track", "PageView");
}

export function trackMetaLead(): void {
  if (!hasAdvertisingConsent()) return;
  loadMetaPixel();
  window.fbq?.("track", "Lead", { content_name: "Horizon Cruise waitlist" });
}
