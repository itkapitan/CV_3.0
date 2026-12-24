"use client";

import { useState } from "react";
import cn from "classnames";
import { IconChevronDown } from "@tabler/icons-react";
import s from "./Experience.module.css";
import { trackEvent } from "@/lib/analytics";

export type ExperienceItem = {
  title: string;
  position: string;
  period: string;
  description: string;
};

export default function Experience({
  item,
  side = "left",
  defaultExpanded = false,
}: {
  item: ExperienceItem;
  side?: "left" | "right";
  defaultExpanded?: boolean;
}) {
  const [expanded, setExpanded] = useState(defaultExpanded);

  const handleToggle = () => {
    setExpanded((prev) => {
      const next = !prev;
      if (next) {
        trackEvent("toggle_experience", { company: item.title });
      }
      return next;
    });
  };

  return (
    <div
      className={cn(
        s.expItem,
        side === "left" ? s.expLeft : s.expRight,
        expanded && s.expExpanded
      )}
    >
      <button
        type="button"
        className={s.expToggle}
        onClick={handleToggle}
        aria-expanded={expanded}
      >
        <div className={s.expHeaderRow}>
          <div className={s.expTitle}>{item.title}</div>
          <IconChevronDown
            className={cn(s.expChevron, expanded && s.expChevronOpen)}
            size={20}
            aria-hidden="true"
          />
        </div>
        <div className={s.expPosition}>{item.position}</div>
        <div className={s.expPeriod}>{item.period}</div>
      </button>
      <div className={cn(s.expDescWrap, expanded && s.expDescWrapOpen)}>
        <div className={s.expDescription}>{item.description}</div>
      </div>
    </div>
  );
}
