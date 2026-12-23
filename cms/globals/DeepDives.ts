import type { GlobalConfig } from "payload";
import { revalidatePath } from "next/cache.js";
import { anyone, approved } from "../access.ts";
import { DEEP_DIVES } from "../../app/(frontend)/data/deepDives.js";

const MEDIA_FIELD = "/cms/components/MediaField#MediaField";

// the card colour schemes the site's styles know (one per story)
const STYLES: [string, string][] = [
  ["he", "Helium (blue)"],
  ["px", "PlatinumRx"],
  ["st", "Stealth App"],
  ["ma", "Masai"],
  ["cu", "CuriousJr"],
  ["ap", "ApnaMart"],
  ["vy", "Vyapar"],
  ["gs", "GoodScore"],
  ["cl", "CuriousJr × Shailesh Lodha"],
  ["ao", "ApnaMart (Online + Offline)"],
  ["se", "Seekho"],
  ["ng", "VisualDub"],
];

type Dive = { kind: string; title: string; titleLines?: string[]; img: string; logo?: string; logoAlt?: string; logoFx?: string; name?: string; href?: string };

// the starting cards, in the shape the form stores
const startingCards = (DEEP_DIVES as Dive[]).map((d) => ({
  style: d.kind,
  brand: d.logoAlt || d.name || "",
  title: (d.titleLines || [d.title]).join("\n"),
  image: d.img,
  logo: d.logo || "",
  logoLook: d.logoFx === "dark" ? "dark" : d.logoFx === "none" ? "none" : "white",
  link: d.href || "",
}));

// "More deep dives" on every case study and "Deep Dives" on the home page:
// one list, so a card changed here changes everywhere it shows
export const DeepDives: GlobalConfig = {
  slug: "deep-dives",
  label: "Deep dive cards",
  admin: {
    group: "Pages",
    description:
      "The story cards on the home page and under \"More deep dives\" on every case study. A case study never shows its own card, so each one shows the others.",
  },
  access: { read: anyone, update: approved },
  hooks: {
    afterChange: [
      () => {
        try {
          revalidatePath("/");
          revalidatePath("/case-study/[slug]", "page");
        } catch {
          // outside a Next.js request
        }
      },
    ],
  },
  fields: [
    {
      name: "cards",
      label: "Cards",
      type: "array",
      labels: { singular: "Card", plural: "Cards" },
      defaultValue: startingCards,
      admin: { initCollapsed: true, components: { RowLabel: "/cms/components/RowLabels#ListRowLabel" } },
      fields: [
        { name: "brand", label: "Brand", type: "text", required: true, admin: { description: "Read out for the logo; shown as the name when there is no logo." } },
        { name: "title", label: "Title", type: "textarea", required: true, admin: { description: "Each line here is a line on the card (about 24 letters fit on one)." } },
        { name: "link", label: "Opens", type: "text", admin: { description: "The case study it opens, e.g. /case-study/helium." } },
        {
          type: "row",
          fields: [
            { name: "image", label: "Picture", type: "text", required: true, admin: { width: "50%", components: { Field: MEDIA_FIELD }, custom: { accept: "image" } } },
            { name: "logo", label: "Logo", type: "text", admin: { width: "50%", components: { Field: MEDIA_FIELD }, custom: { accept: "image" }, description: "Leave empty to show the brand name instead." } },
          ],
        },
        {
          type: "row",
          fields: [
            { name: "style", label: "Card colours", type: "select", required: true, defaultValue: "he", options: STYLES.map(([value, label]) => ({ value, label })), admin: { width: "50%" } },
            {
              name: "logoLook",
              label: "Logo colours",
              type: "select",
              defaultValue: "none",
              options: [
                { value: "none", label: "As uploaded" },
                { value: "white", label: "All white" },
                { value: "dark", label: "All dark" },
              ],
              admin: { width: "50%" },
            },
          ],
        },
      ],
    },
  ],
};
