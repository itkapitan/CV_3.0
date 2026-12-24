import { useEffect, useState, useRef } from "react";
import {
  SCROLL_CONTAINER_ID,
  SCROLL_STORAGE_KEY,
} from "@/components/Lang/LangLogic";

// Идентификаторы секций по умолчанию (соответствуют id заголовков в контенте)
export const SECTION_IDS = [
  "about",
  "languages",
  "design",
  "dev",
  "exp",
  "projects",
] as const;
export type SectionId = (typeof SECTION_IDS)[number];

// Опции для плавного скролла к целевой секции внутри контейнера
export type SmoothScrollOptions = {
  containerId?: string;
  updateHash?: boolean;
  offset?: number;
};

// Имя события для ручного выбора секции (чтобы избежать мерцания при скролле)
const NAV_MANUAL_SELECT_EVENT = "nav-manual-select";

// Плавно скроллит контейнер к секции и обновляет hash в адресной строке
export function handleNavClick(
  event: React.MouseEvent<HTMLAnchorElement, MouseEvent>,
  targetId: string,
  options?: SmoothScrollOptions
): void {
  if (typeof window === "undefined") return;
  event.preventDefault();

  const containerId = options?.containerId ?? "content-scroll";
  const updateHash = options?.updateHash ?? true;
  const offset = options?.offset ?? 0;

  const container = document.getElementById(containerId);
  const target = document.getElementById(targetId);
  if (!container || !target) return;

  const containerRect = container.getBoundingClientRect();
  const targetRect = target.getBoundingClientRect();
  const currentTop = container.scrollTop;

  const delta = targetRect.top - containerRect.top - offset;
  const nextTop = Math.max(0, currentTop + delta);

  // Оповещаем хуки, что мы начали ручной скролл к конкретной секции
  window.dispatchEvent(
    new CustomEvent(NAV_MANUAL_SELECT_EVENT, { detail: targetId })
  );

  container.scrollTo({ top: nextTop, behavior: "smooth" });

  if (updateHash) {
    const url = new URL(window.location.href);
    url.hash = `#${targetId}`;
    window.history.replaceState({}, "", url.toString());
  }
}

// Возвращает id секции из hash адресной строки, если он валиден
export function getInitialActiveFromHash(
  validSectionIds: readonly string[] = SECTION_IDS
): string | null {
  if (typeof window === "undefined") return null;
  const raw = window.location.hash.replace(/^#/, "");
  return validSectionIds.includes(raw) ? raw : null;
}

// Вычисляет активную секцию на основании текущей прокрутки контейнера
export function calculateActiveSection(
  container: HTMLElement,
  sectionIds: readonly string[] = SECTION_IDS,
  offset = 0
): string {
  const containerRect = container.getBoundingClientRect();
  let bestId = sectionIds[0] ?? "";
  let bestDistance = Number.POSITIVE_INFINITY;

  for (const id of sectionIds) {
    const el = document.getElementById(id);
    if (!el) continue;
    const rect = el.getBoundingClientRect();
    const distance = Math.abs(rect.top - containerRect.top - offset);
    if (distance < bestDistance) {
      bestDistance = distance;
      bestId = id;
    }
  }

  return bestId;
}

// Хук, который отслеживает активную секцию при прокрутке контейнера и на старте берёт значение из hash
export function useActiveSection(
  sectionIds: readonly string[] = SECTION_IDS,
  options?: { containerId?: string; offset?: number }
): string {
  const containerId = options?.containerId ?? SCROLL_CONTAINER_ID;
  const offset = options?.offset ?? 0;

  // На сервере возвращаем пустую строку, чтобы избежать несоответствия HTML при гидрации.
  // После маунта активная секция вычислится из hash или прокрутки контейнера.
  const [active, setActive] = useState<string>("");

  // Реф для хранения целевой секции при программном скролле.
  // Пока мы скроллим к ней, мы игнорируем промежуточные секции.
  const manualIdRef = useRef<string | null>(null);

  useEffect(() => {
    const container = document.getElementById(containerId);
    if (!container) return;

    let ticking = false;
    const update = () => {
      ticking = false;
      const current = calculateActiveSection(container, sectionIds, offset);

      // Если мы в режиме ручного скролла
      if (manualIdRef.current) {
        // Если мы достигли целевой секции (она стала ближайшей), выходим из режима
        if (current === manualIdRef.current) {
          manualIdRef.current = null;
        } else {
          // Иначе игнорируем обновление — оставляем активной ту, что выбрали в handleNavClick
          return;
        }
      }

      setActive((prev) => (prev === current ? prev : current));
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    const onResize = onScroll;
    const onHashChange = () => {
      const fromHash = getInitialActiveFromHash(sectionIds);
      if (fromHash) setActive(fromHash);
    };

    // Слушатель для ручного выбора секции из handleNavClick
    const onManualSelect = (e: Event) => {
      const id = (e as CustomEvent).detail;
      manualIdRef.current = id;
      setActive(id);
    };

    // Если пользователь сам начал скроллить, отменяем принудительную фиксацию
    const onUserScroll = () => {
      manualIdRef.current = null;
    };

    // Восстанавливаем позицию скролла (если сохранена) и планируем инициализацию активной секции
    let initialActive: string | null = null;
    try {
      const savedTop =
        localStorage.getItem(SCROLL_STORAGE_KEY) ??
        sessionStorage.getItem(SCROLL_STORAGE_KEY);
      if (savedTop) {
        container.scrollTop = parseInt(savedTop, 10) || 0;
      }
      const fromHash = getInitialActiveFromHash(sectionIds);
      if (fromHash) {
        initialActive = fromHash;
      } else {
        const savedActive = sessionStorage.getItem(ACTIVE_SECTION_STORAGE_KEY);
        if (savedActive && sectionIds.includes(savedActive)) {
          initialActive = savedActive;
        }
      }
    } catch {}

    container.addEventListener("scroll", onScroll, { passive: true });
    container.addEventListener("wheel", onUserScroll, { passive: true });
    container.addEventListener("touchstart", onUserScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    window.addEventListener("hashchange", onHashChange);
    window.addEventListener(NAV_MANUAL_SELECT_EVENT, onManualSelect);

    // Инициализация после одного кадра, чтобы учесть возможный рестор скролла и избежать синхронного setState в эффекте
    const initRaf = requestAnimationFrame(() => {
      if (initialActive) {
        setActive(initialActive);
      }
      update();
    });

    const onBeforeUnload = () => {
      try {
        sessionStorage.setItem(SCROLL_STORAGE_KEY, String(container.scrollTop));
        localStorage.setItem(SCROLL_STORAGE_KEY, String(container.scrollTop));
        const current = calculateActiveSection(container, sectionIds, offset);
        sessionStorage.setItem(ACTIVE_SECTION_STORAGE_KEY, current);
        localStorage.setItem(ACTIVE_SECTION_STORAGE_KEY, current);
      } catch {}
    };
    window.addEventListener("beforeunload", onBeforeUnload);
    window.addEventListener("pagehide", onBeforeUnload);

    return () => {
      cancelAnimationFrame(initRaf);
      container.removeEventListener("scroll", onScroll);
      container.removeEventListener("wheel", onUserScroll);
      container.removeEventListener("touchstart", onUserScroll);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("hashchange", onHashChange);
      window.removeEventListener(NAV_MANUAL_SELECT_EVENT, onManualSelect);
      window.removeEventListener("beforeunload", onBeforeUnload);
      window.removeEventListener("pagehide", onBeforeUnload);
    };
  }, [containerId, sectionIds, offset]);

  return active;
}

// Ключ для хранения активной секции в sessionStorage
export const ACTIVE_SECTION_STORAGE_KEY = "content-active-section";

// Сайд-эффект для синхронизации hash и sessionStorage при изменении активной секции
export function useSyncActiveSectionSideEffects(active: string) {
  useEffect(() => {
    if (!active) return;
    try {
      const url = new URL(window.location.href);
      const currentHash = url.hash.replace(/^#/, "");
      if (currentHash !== active) {
        url.hash = `#${active}`;
        window.history.replaceState({}, "", url.toString());
      }
      sessionStorage.setItem(ACTIVE_SECTION_STORAGE_KEY, active);
    } catch {}
  }, [active]);
}
