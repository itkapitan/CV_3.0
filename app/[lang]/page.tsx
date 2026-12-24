import cn from "classnames";
import s from "../page.module.css";

import {
  IconBrandAdobeAfterEffect,
  IconBrandAdobeIllustrator,
  IconBrandAdobePhotoshop,
  IconBrandAdobePremier,
  IconBrandBlender,
  IconBrandCss3,
  IconBrandFigma,
  IconBrandGithub,
  IconBrandHtml5,
  IconBrandMysql,
  IconBrandPlanetscale,
  IconBrandReact,
  IconBrandSupabase,
  IconBrandTypescript,
  IconBrandVue,
  IconFileTypeTsx,
  IconHttpQue,
} from "@tabler/icons-react";
import Navigation from "@/components/Navigation/Navigation";
import Photo from "@/components/Photo/Photo";
import Experience from "@/components/Experience/Experience";
import BehanceProjects from "@/components/BehanceProjects/BehanceProjects";
import Lang from "@/components/Lang/Lang";
import TrackedLink from "@/components/TrackedLink/TrackedLink";
import { getDictionary } from "@/localization/getDictionary";
import ScrollRestorer from "./pageLogic";

type PageProps = {
  params: Promise<{ lang: string }>;
};

function formatDescription(text: string) {
  if (!text.includes("**")) return text;
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={index} className={s.infoBold}>
          {part.slice(2, -2)}
        </strong>
      );
    }
    return part;
  });
}

export default async function Home({ params }: PageProps) {
  const { lang } = await params;
  const dict = await getDictionary(lang);

  return (
    <div className={s.container}>
      <ScrollRestorer />
      <Lang />
      <div className={s.starlink}>
        <img
          src="/starlink.png"
          alt="Starlink & Solar"
          className={s.starlinkImg}
        />
      </div>
      <Navigation />
      <div className={s.desktopPhotoWr}>
        <Photo profile={dict.profile} variant="desktop" />
      </div>
      <div id="content-scroll" className={s.content}>
        <div className={s.inlinePhotoWr}>
          <Photo profile={dict.profile} variant="inline" />
        </div>
        <h2 className={s.title} id="about">
          {dict.about.title}
        </h2>
        <div className={s.p}>
          <div className={s.infoMini}>
            <div className={s.infoMiniText}>{dict.about.age}</div>
            <div className={s.infoMiniDivider}>|</div>
            <div className={s.infoMiniText}>{dict.about.city}</div>
            <div className={s.infoMiniDivider}>|</div>
            <div className={cn(s.infoMiniText, s.infoMiniTextUnderline)}>
              <TrackedLink
                href="https://t.me/radcor"
                target="_blank"
                eventName="click_telegram"
              >
                Telegram
              </TrackedLink>
            </div>
            <div className={s.infoMiniDivider}>|</div>
            <div className={cn(s.infoMiniText, s.infoMiniTextUnderline)}>
              <TrackedLink
                href="tel:+380665515131"
                eventName="click_phone"
              >
                +38 (066) 551-51-31
              </TrackedLink>
            </div>
          </div>

          <div className={s.info}>{formatDescription(dict.about.description)}</div>
        </div>

        <h3 className={s.title} id="languages">
          {dict.languagesSkills.title}
        </h3>
        <div className={s.greed}>
          <div className={s.greedItem}>🇺🇸 {dict.languagesSkills.en}</div>
          <div className={s.greedItem}>🇪🇸 {dict.languagesSkills.es}</div>
          <div className={s.greedItem}>🇺🇦 {dict.languagesSkills.ua}</div>
          <div className={s.greedItem}>🇷🇺 {dict.languagesSkills.ru}</div>
        </div>

        <div className={s.p}>
          <div className={cn(s.info, s.pt16)}>
            {dict.languagesSkills.description}
          </div>
        </div>

        <h3 className={s.title} id="design">
          {dict.designSkills.title}
        </h3>

        <div className={s.greed}>
          <div className={s.greedItem}>
            <IconBrandFigma className={s.greedIcon} /> Figma 10/10
          </div>
          <div className={s.greedItem}>
            <IconBrandAdobePhotoshop className={s.greedIcon} /> Photoshop 10/10
          </div>
          <div className={s.greedItem}>
            <IconBrandAdobeIllustrator className={s.greedIcon} /> Illustrator
            10/10
          </div>
          <div className={s.greedItem}>
            <IconBrandAdobeAfterEffect className={s.greedIcon} /> After Effects
            8/10
          </div>
          <div className={s.greedItem}>
            <IconBrandAdobePremier className={s.greedIcon} /> Premier Pro 8/10
          </div>
          <div className={s.greedItem}>
            <IconBrandPlanetscale className={s.greedIcon} /> Spline 5/10
          </div>
          <div className={s.greedItem}>
            <IconBrandBlender className={s.greedIcon} /> Blender 5/10
          </div>
        </div>

        <div className={s.p}>
          <div className={cn(s.info, s.pt16)}>
            {dict.designSkills.description}
          </div>
        </div>

        <h3 className={s.title} id="dev">
          {dict.devSkills.title}
        </h3>

        <div className={s.greed}>
          <div className={s.greedItem}>
            <IconBrandHtml5 className={s.greedIcon} /> HTML 10/10
          </div>
          <div className={s.greedItem}>
            <IconBrandCss3 className={s.greedIcon} /> CSS 10/10
          </div>
          <div className={s.greedItem}>
            <IconFileTypeTsx className={s.greedIcon} /> JSX / TSX 10/10
          </div>
          <div className={s.greedItem}>
            <IconHttpQue className={s.greedIcon} /> jQuery 8/10
          </div>
          <div className={s.greedItem}>
            <IconBrandTypescript className={s.greedIcon} /> Java / Type Script
            10/10
          </div>
          <div className={s.greedItem}>
            <IconBrandReact className={s.greedIcon} /> React / Next JS 10/10
          </div>
          <div className={s.greedItem}>
            <IconBrandVue className={s.greedIcon} /> VUE 5/10
          </div>
          <div className={s.greedItem}>
            <IconBrandMysql className={s.greedIcon} /> MySQL 8/10
          </div>
          <div className={s.greedItem}>
            <IconBrandSupabase className={s.greedIcon} /> Supabase 8/10
          </div>
          <div className={s.greedItem}>
            <IconBrandGithub className={s.greedIcon} /> Github 8/10
          </div>
        </div>

        <div className={s.p}>
          <div className={cn(s.info, s.pt16)}>{dict.devSkills.description}</div>
        </div>

        <h3 className={s.title} id="exp">
          {dict.experience.title}
        </h3>

        <div className={s.experience}>
          {Array.isArray(dict.experienceCompany) ? (
            dict.experienceCompany.map((exp, idx) => (
              <Experience
                key={idx}
                item={exp}
                side={idx % 2 === 0 ? "left" : "right"}
                defaultExpanded={idx < 2}
              />
            ))
          ) : (
            <Experience
              item={dict.experienceCompany}
              side="left"
              defaultExpanded
            />
          )}
        </div>

        <h3 className={s.title} id="projects">
          {dict.projects.title}
        </h3>
        <BehanceProjects
          items={dict.projects.items}
          openOnBehanceLabel={dict.projects.openOnBehance}
          closeLabel={dict.projects.close}
          viewCaseLabel={dict.projects.viewCase}
        />

        <h3 className={cn(s.title, s.jcc)} id="end">
          {dict.end.title}
        </h3>
      </div>
    </div>
  );
}
