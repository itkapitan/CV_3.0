"use client";

import { useEffect, useLayoutEffect } from "react";
import { trackEvent, type AnalyticsEventName } from "@/lib/analytics";
import {
  SCROLL_CONTAINER_ID,
  SCROLL_STORAGE_KEY,
} from "@/components/Lang/LangLogic";

const SECTION_EVENTS: ReadonlyArray<{
  id: string;
  events: AnalyticsEventName[];
}> = [
  { id: "about", events: ["view_contacts"] },
  { id: "languages", events: ["view_languages"] },
  { id: "design", events: ["view_skills", "view_design_skills"] },
  { id: "dev", events: ["view_skills", "view_dev_skills"] },
  { id: "exp", events: ["view_experience"] },
  { id: "projects", events: ["view_projects"] },
  { id: "end", events: ["view_end"] },
];

/**
 * 1. Восстанавливает положение скролла контентного контейнера ДО первого кадра,
 *    чтобы избежать визуального скачка при переключении языка.
 * 2. Отслеживает реальную глубину дочитывания внутри #content-scroll через
 *    IntersectionObserver и отправляет события в Microsoft Clarity.
 */
export default function ScrollRestorer() {
  useLayoutEffect(() => {
    const el = document.getElementById(SCROLL_CONTAINER_ID);
    if (!el) return;
    try {
      const saved = sessionStorage.getItem(SCROLL_STORAGE_KEY);
      if (saved) {
        const prevBehavior = el.style.scrollBehavior;
        el.style.scrollBehavior = "auto";
        el.scrollTop = parseInt(saved, 10) || 0;
        el.style.scrollBehavior = prevBehavior || "";
        sessionStorage.removeItem(SCROLL_STORAGE_KEY);
      }
    } catch {}
  }, []);

  useEffect(() => {
    const container = document.getElementById(SCROLL_CONTAINER_ID);
    if (!container || typeof IntersectionObserver === "undefined") return;

    const sent = new Set<AnalyticsEventName>();
    const mapById = new Map(SECTION_EVENTS.map((item) => [item.id, item.events]));

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const events = mapById.get(entry.target.id);
          if (!events) continue;

          for (const eventName of events) {
            if (!sent.has(eventName)) {
              sent.add(eventName);
              trackEvent(eventName);
            }
          }
          observer.unobserve(entry.target);
        }
      },
      {
        root: container,
        threshold: 0.25,
      }
    );

    for (const { id } of SECTION_EVENTS) {
      const target = document.getElementById(id);
      if (target) observer.observe(target);
    }

    return () => observer.disconnect();
  }, []);

  return null;
}
