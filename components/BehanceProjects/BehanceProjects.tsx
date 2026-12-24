"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  IconBrandBehance,
  IconExternalLink,
  IconPhoto,
  IconX,
} from "@tabler/icons-react";
import s from "./BehanceProjects.module.css";
import {
  resolveBehanceProjects,
  type LocalizedProjectCopy,
  type ResolvedBehanceProject,
} from "./BehanceProjectsLogic";
import { trackEvent } from "@/lib/analytics";

type BehanceProjectsProps = {
  items?: LocalizedProjectCopy[];
  openOnBehanceLabel?: string;
  closeLabel?: string;
  viewCaseLabel?: string;
};

/**
 * Галерея кейсов портфолио: плитки с превью проектов в стиле сайта.
 * По клику открывает кейс в модальном окне на полную ширину CV через портал —
 * все скрины идут один под другим бесшовным вертикальным лендингом.
 */
export default function BehanceProjects({
  items,
  openOnBehanceLabel = "Behance",
  closeLabel = "Close",
  viewCaseLabel = "View case",
}: BehanceProjectsProps) {
  const projects = resolveBehanceProjects(items);
  const [active, setActive] = useState<ResolvedBehanceProject | null>(null);
  const modalBodyRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!active) return;

    if (modalBodyRef.current) {
      modalBodyRef.current.scrollTop = 0;
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActive(null);
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [active]);

  if (projects.length === 0) return null;

  const handleOpenProject = (project: ResolvedBehanceProject) => {
    setActive(project);
    trackEvent("open_project", {
      project_id: project.id,
      project_title: project.title,
    });
  };

  return (
    <>
      <div className={s.grid}>
        {projects.map((project) => (
          <button
            key={project.id}
            type="button"
            className={s.tile}
            onClick={() => handleOpenProject(project)}
          >
            <div className={s.tileCoverWrap}>
              <img
                src={project.cover}
                alt={project.title}
                className={s.tileCover}
                loading="lazy"
                decoding="async"
              />
              {project.images.length > 1 && (
                <span className={s.tileBadge}>
                  <IconPhoto size={14} aria-hidden="true" />
                  {project.images.length}
                </span>
              )}
            </div>

            <div className={s.tileBody}>
              <div className={s.tileHeader}>
                <h4 className={s.tileTitle}>{project.title}</h4>
                <span className={s.tileAction}>{viewCaseLabel} →</span>
              </div>
              {project.description && (
                <p className={s.tileDesc}>{project.description}</p>
              )}
              {project.tags.length > 0 && (
                <div className={s.tags}>
                  {project.tags.map((tag) => (
                    <span key={tag} className={s.tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </button>
        ))}
      </div>

      {active &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className={s.overlay}
            role="dialog"
            aria-modal="true"
            aria-label={active.title}
            onClick={() => setActive(null)}
          >
            <div className={s.modal} onClick={(e) => e.stopPropagation()}>
              <div className={s.modalHeader}>
                <div className={s.modalHeaderInfo}>
                  <h3 className={s.modalTitle}>{active.title}</h3>
                  {active.tags.length > 0 && (
                    <div className={s.modalTags}>
                      {active.tags.map((tag) => (
                        <span key={tag} className={s.modalTag}>
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className={s.modalActions}>
                  <a
                    href={active.behanceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={s.modalBehanceLink}
                    onClick={() =>
                      trackEvent("click_portfolio", {
                        portfolio_target: `behance_case_${active.id}`,
                      })
                    }
                  >
                    <IconBrandBehance size={18} aria-hidden="true" />
                    <span>{openOnBehanceLabel}</span>
                    <IconExternalLink size={14} aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    className={s.modalClose}
                    aria-label={closeLabel}
                    onClick={() => setActive(null)}
                  >
                    <IconX size={20} aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div ref={modalBodyRef} className={s.modalBody}>
                {active.images.map((src, idx) => (
                  <img
                    key={`${active.id}-${idx}`}
                    src={src}
                    alt={`${active.title} — ${idx + 1}`}
                    className={s.modalImg}
                    loading={idx < 3 ? "eager" : "lazy"}
                    decoding="async"
                  />
                ))}
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
