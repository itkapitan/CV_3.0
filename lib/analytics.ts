export const GA4_ID = "G-LHKB6J7T39";
export const CLARITY_ID = "umjul1ropk";
export const ANALYTICS_PROD_HOST = "cv.radcor.pro";
export const ANALYTICS_OPT_OUT_KEY = "clarity_opt_out";

export type AnalyticsEventName =
  | "click_telegram"
  | "click_phone"
  | "click_portfolio"
  | "open_project"
  | "switch_language"
  | "toggle_experience"
  | "view_contacts"
  | "view_languages"
  | "view_skills"
  | "view_design_skills"
  | "view_dev_skills"
  | "view_experience"
  | "view_projects"
  | "view_end";

type ClarityFn = {
  (...args: unknown[]): void;
  q?: unknown[][];
};

type GtagFn = (...args: unknown[]) => void;

declare global {
  interface Window {
    clarity?: ClarityFn;
    dataLayer?: unknown[];
    gtag?: GtagFn;
  }
}

/**
 * Синхронизирует флаг исключения самого владельца резюме из аналитики (GA4 + Clarity).
 * Открой один раз на телефоне и ноутбуке: https://cv.radcor.pro/en?clarity_opt_out=1
 * (также работает ?analytics_opt_out=1). Чтобы снова включить трекинг: =0
 */
export function syncAnalyticsOptOutFromUrl(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const params = new URLSearchParams(window.location.search);
    const flag =
      params.get("analytics_opt_out") ?? params.get("clarity_opt_out");
    if (flag === "1" || flag === "true") {
      localStorage.setItem(ANALYTICS_OPT_OUT_KEY, "1");
    } else if (flag === "0" || flag === "false") {
      localStorage.removeItem(ANALYTICS_OPT_OUT_KEY);
    }
    return localStorage.getItem(ANALYTICS_OPT_OUT_KEY) === "1";
  } catch {
    return false;
  }
}

export function shouldInitAnalytics(): boolean {
  if (typeof window === "undefined") return false;
  const isOptedOut = syncAnalyticsOptOutFromUrl();
  if (isOptedOut) return false;
  return window.location.hostname === ANALYTICS_PROD_HOST;
}

export function setClarityTag(key: string, value: string): void {
  if (typeof window === "undefined") return;
  try {
    window.clarity?.("set", key, value);
  } catch {}
}

/**
 * Отправляет событие сразу и в Microsoft Clarity, и в Google Analytics 4.
 */
export function trackEvent(
  eventName: AnalyticsEventName,
  params?: Record<string, string>
): void {
  if (typeof window === "undefined") return;
  try {
    if (params) {
      for (const [key, value] of Object.entries(params)) {
        window.clarity?.("set", key, value);
      }
    }
    window.clarity?.("event", eventName);
    window.gtag?.("event", eventName, params ?? {});
  } catch {}
}

const UTM_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
] as const;

export function captureUtmTags(): void {
  if (typeof window === "undefined") return;
  try {
    const params = new URLSearchParams(window.location.search);
    for (const key of UTM_KEYS) {
      const value = params.get(key);
      if (value) {
        setClarityTag(key, value);
      }
    }
  } catch {}
}
