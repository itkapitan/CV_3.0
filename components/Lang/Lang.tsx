"use client";

import cn from "classnames";
import s from "./Lang.module.css";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  buildLangHref,
  isActiveLang,
  saveContentScroll,
  supportedLangs,
  type Lang as LangCode,
} from "./LangLogic";
import { trackEvent } from "@/lib/analytics";

export default function Lang() {
  const pathname = usePathname();

  const handleLangClick = (target: LangCode) => {
    saveContentScroll();
    trackEvent("switch_language", { target_lang: target });
  };

  return (
    <div className={s.lang}>
      {supportedLangs.map((code) => (
        <Link
          key={code}
          href={buildLangHref(code, pathname)}
          scroll={false}
          onClick={() => handleLangClick(code)}
          className={cn(s.langLink, {
            [s.langLinkActive]: isActiveLang(code, pathname),
          })}
        >
          {code.toUpperCase()}
        </Link>
      ))}
    </div>
  );
}
