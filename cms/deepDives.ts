import { getPayload } from "payload";
import config from "@payload-config";
import { DEEP_DIVES } from "../app/(frontend)/data/deepDives.js";

type Card = { style?: string; brand?: string; title?: string; image?: string; logo?: string; logoLook?: string; link?: string };

// the deep dive cards as the site draws them: the CMS's list, or the
// starting cards when it has never been saved or can't be reached
export async function loadDeepDives() {
  try {
    const payload = await getPayload({ config });
    const g = (await payload.findGlobal({ slug: "deep-dives" as never, depth: 0 })) as { cards?: Card[] };
    const cards = (g?.cards || []).filter((c) => c.title && c.image);
    if (!cards.length) return DEEP_DIVES;
    return cards.map((c) => {
      const lines = String(c.title).split("\n").map((l) => l.trim()).filter(Boolean);
      return {
        kind: c.style || "he",
        title: lines.join(" "),
        titleLines: lines,
        img: c.image,
        logo: c.logo || undefined,
        logoAlt: c.logo ? c.brand : undefined,
        name: c.logo ? undefined : c.brand,
        logoFx: c.logoLook || "none",
        href: c.link || undefined,
      };
    });
  } catch {
    return DEEP_DIVES;
  }
}
