export type BehanceMedia = {
  id: string;
  slug: string;
  behanceUrl: string;
  cover: string;
  images: string[];
  tags: string[];
};

export type LocalizedProjectCopy = {
  id: string;
  title: string;
  description: string;
};

export type ResolvedBehanceProject = BehanceMedia & {
  title: string;
  description: string;
};

const seq = (slug: string, count: number): string[] =>
  Array.from(
    { length: count },
    (_, idx) => `/behance/${slug}/${String(idx + 1).padStart(2, "0")}.webp`
  );

/**
 * Локальные медиафайлы всех 10 полноценных кейсов из public/behance/<slug>/.
 * Порядок кейсов и скриншотов 1-в-1 соответствует профилю Behance (behance.net/uiArchitect).
 */
export const BEHANCE_MEDIA: BehanceMedia[] = [
  {
    id: "255948161",
    slug: "amobank",
    behanceUrl:
      "https://www.behance.net/gallery/255948161/amobank-Identity-Design-System-Banking-App",
    cover: "/behance/amobank/cover.webp",
    tags: ["Fintech", "Mobile App", "Design System"],
    images: seq("amobank", 33),
  },
  {
    id: "204268519",
    slug: "apex-drift",
    behanceUrl: "https://www.behance.net/gallery/204268519/Apex-Drift-Game-UIUX",
    cover: "/behance/apex-drift/cover.webp",
    tags: ["Game UI/UX", "Mobile Game", "Figma"],
    images: seq("apex-drift", 15),
  },
  {
    id: "202834893",
    slug: "frontline",
    behanceUrl:
      "https://www.behance.net/gallery/202834893/Frontline-Global-Crisis-Game-UIUX",
    cover: "/behance/frontline/cover.webp",
    tags: ["Game UI/UX", "Strategy", "Mobile"],
    images: seq("frontline", 17),
  },
  {
    id: "183238899",
    slug: "nose-gun",
    behanceUrl:
      "https://www.behance.net/gallery/183238899/Game-UI-Kit-Nose-Gun-UIUX",
    cover: "/behance/nose-gun/cover.webp",
    tags: ["Game UI Kit", "Cartoon", "Figma"],
    images: seq("nose-gun", 40),
  },
  {
    id: "180070091",
    slug: "stone-age",
    behanceUrl:
      "https://www.behance.net/gallery/180070091/Game-UI-Kit-Stone-Age-UIUX-Design",
    cover: "/behance/stone-age/cover.webp",
    tags: ["Game UI Kit", "UI/UX", "Figma"],
    images: seq("stone-age", 20),
  },
  {
    id: "167327639",
    slug: "ne-banan",
    behanceUrl:
      "https://www.behance.net/gallery/167327639/Ne-Banan-Mobile-App-UIUX-Design",
    cover: "/behance/ne-banan/cover.webp",
    tags: ["E-commerce", "Mobile App", "iOS"],
    images: seq("ne-banan", 10),
  },
  {
    id: "138760503",
    slug: "il-molino",
    behanceUrl:
      "https://www.behance.net/gallery/138760503/il-Molino-Mobile-App-UIUX-Design",
    cover: "/behance/il-molino/cover.webp",
    tags: ["Food Delivery", "Mobile App", "UI/UX"],
    images: seq("il-molino", 12),
  },
  {
    id: "115953839",
    slug: "delonghi-shop",
    behanceUrl:
      "https://www.behance.net/gallery/115953839/Delonghi-Shop-Mobile-App-UIUX-Design",
    cover: "/behance/delonghi-shop/cover.webp",
    tags: ["E-commerce", "Mobile App", "UI/UX"],
    images: seq("delonghi-shop", 1),
  },
  {
    id: "163952255",
    slug: "donuts-club",
    behanceUrl: "https://www.behance.net/gallery/163952255/Donuts-Club-UIUX-Design",
    cover: "/behance/donuts-club/cover.webp",
    tags: ["E-commerce", "Web Redesign", "UI/UX"],
    images: seq("donuts-club", 6),
  },
  {
    id: "160859571",
    slug: "bimp",
    behanceUrl:
      "https://www.behance.net/gallery/160859571/BIMP-(CRMERP)-UIUX-Design",
    cover: "/behance/bimp/cover.webp",
    tags: ["CRM / ERP", "SaaS", "Design System"],
    images: seq("bimp", 12),
  },
];

export function resolveBehanceProjects(
  localizedItems?: LocalizedProjectCopy[]
): ResolvedBehanceProject[] {
  const copyById = new Map(
    (localizedItems ?? []).map((item) => [item.id, item])
  );

  return BEHANCE_MEDIA.map((media) => {
    const copy = copyById.get(media.id);
    return {
      ...media,
      title: copy?.title ?? media.slug,
      description: copy?.description ?? "",
    };
  });
}
