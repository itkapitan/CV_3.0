"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { trackEvent, type AnalyticsEventName } from "@/lib/analytics";

type TrackedLinkProps = {
  href: string;
  eventName: AnalyticsEventName;
  eventTags?: Record<string, string>;
  target?: string;
  rel?: string;
  className?: string;
  children: ReactNode;
};

export default function TrackedLink({
  href,
  eventName,
  eventTags,
  target,
  rel,
  className,
  children,
}: TrackedLinkProps) {
  const safeRel =
    rel ?? (target === "_blank" ? "noopener noreferrer" : undefined);

  return (
    <Link
      href={href}
      target={target}
      rel={safeRel}
      className={className}
      onClick={() => trackEvent(eventName, eventTags)}
    >
      {children}
    </Link>
  );
}
