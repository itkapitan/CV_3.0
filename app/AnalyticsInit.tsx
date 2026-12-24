"use client";

import { useEffect } from "react";
import {
  CLARITY_ID,
  GA4_ID,
  captureUtmTags,
  shouldInitAnalytics,
} from "@/lib/analytics";

/**
 * Инициализирует Google Analytics 4 (G-LHKB6J7T39) и Microsoft Clarity (umjul1ropk)
 * строго на проде (cv.radcor.pro) с поддержкой флага самоисключения.
 */
export default function AnalyticsInit() {
  useEffect(() => {
    if (!shouldInitAnalytics()) return;

    const init = () => {
      try {
        // 1. Google Analytics 4 (G-LHKB6J7T39)
        if (!document.querySelector(`script[src*="${GA4_ID}"]`)) {
          const gaScript = document.createElement("script");
          gaScript.async = true;
          gaScript.src = `https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`;
          document.head.appendChild(gaScript);

          window.dataLayer = window.dataLayer || [];
          window.gtag =
            window.gtag ||
            function (...args: unknown[]) {
              window.dataLayer!.push(args);
            };
          window.gtag("js", new Date());
          window.gtag("config", GA4_ID);
        }

        // 2. Microsoft Clarity (umjul1ropk)
        if (!document.querySelector(`script[src*="${CLARITY_ID}"]`)) {
          const win = window;
          win.clarity =
            win.clarity ||
            function (...args: unknown[]) {
              (win.clarity!.q = win.clarity!.q || []).push(args);
            };

          const clarityScript = document.createElement("script");
          clarityScript.async = true;
          clarityScript.src = `https://www.clarity.ms/tag/${CLARITY_ID}`;
          const firstScript = document.getElementsByTagName("script")[0];
          firstScript?.parentNode?.insertBefore(clarityScript, firstScript);
        }

        captureUtmTags();
      } catch {}
    };

    if (
      document.readyState === "complete" ||
      document.readyState === "interactive"
    ) {
      init();
    } else {
      window.addEventListener("DOMContentLoaded", init, { once: true });
      return () => {
        window.removeEventListener("DOMContentLoaded", init);
      };
    }
  }, []);

  return null;
}
