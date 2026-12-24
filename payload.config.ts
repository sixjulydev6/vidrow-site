import path from "node:path";
import { fileURLToPath } from "node:url";
import { buildConfig } from "payload";
import { postgresAdapter } from "@payloadcms/db-postgres";
import { supabaseStorage } from "./cms/supabaseStorage.ts";
import sharp from "sharp";
import { Users } from "./cms/collections/Users.ts";
import { Campaigns } from "./cms/collections/Campaigns.ts";
import { CaseStudies } from "./cms/collections/CaseStudies.ts";
import { ServicePages } from "./cms/collections/ServicePages.ts";
import { Media } from "./cms/collections/Media.ts";
import { migrations } from "./cms/migrations/index.ts";
import { DeepDives } from "./cms/globals/DeepDives.ts";

const dirname = path.dirname(fileURLToPath(import.meta.url));


// the CMS behind /admin: every work card and the campaign page it opens, the
// case study and service pages (section by section), and uploaded media,
// stored in Postgres (Supabase on the live site, see DATABASE_URI)
export default buildConfig({
  serverURL: process.env.NEXT_PUBLIC_SITE_URL || "",
  secret: process.env.PAYLOAD_SECRET || "",
  admin: {
    user: Users.slug,
    meta: { titleSuffix: " | Vidrow CMS" },
    importMap: { baseDir: dirname },
    components: {
      afterLogin: ["/cms/components/SignupLink#SignupLink"],
      // a Back button at the start of the top bar on every screen
      providers: ["/cms/components/BackButton#BackButton"],
      // the CMS home (sign-ups waiting for approval, what to edit, recent edits)
      views: { dashboard: { Component: "/cms/components/Dashboard#Dashboard" } },
    },
    // case studies and service pages open beside a live copy of the page,
    // which refreshes as their draft saves
    livePreview: {
      collections: ["case-studies", "service-pages"],
      breakpoints: [
        { name: "laptop", label: "Laptop", width: 1440, height: 900 },
        { name: "tablet", label: "Tablet", width: 820, height: 1180 },
        { name: "phone", label: "Phone", width: 390, height: 844 },
      ],
    },
  },
  collections: [Campaigns, CaseStudies, ServicePages, Media, Users],
  globals: [DeepDives],
  // the site reads the CMS directly (app/(frontend)/lib), never over GraphQL
  graphQL: { disable: true },
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URI || "",
      // on Vercel every build worker and every server instance opens its own
      // pool, and Supabase's pooler caps the connections (15 in session mode),
      // so each keeps only a couple and lets idle ones go quickly
      max: Number(process.env.DATABASE_POOL_MAX) || (process.env.VERCEL ? 2 : 10),
      idleTimeoutMillis: 10_000,
    },
    // a page's sections live in one JSON column rather than a table per
    // kind of section (there are well over a hundred kinds)
    blocksAsJSON: true,
    // its own schema, apart from Supabase's public one (which Supabase's
    // Data API exposes), so the CMS tables and its accounts stay private
    schemaName: "payload",
    // tables change only through the migrations in cms/migrations (run
    // "npm run payload -- migrate"), the same way locally and live
    push: false,
    migrationDir: path.resolve(dirname, "cms/migrations"),
    // the live site runs any new migration when it starts
    prodMigrations: migrations,
  }),
  plugins: [
    // uploaded pictures and videos go to Supabase Storage (the CMS project's
    // public bucket) once its address, key and bucket are set; until then
    // they stay in cms/media on this machine
    supabaseStorage({
      url: process.env.SUPABASE_URL || "",
      key: process.env.SUPABASE_SERVICE_ROLE_KEY || "",
      bucket: process.env.CMS_MEDIA_BUCKET || "",
      collections: ["media"],
    }),
  ],
  sharp,
  typescript: { outputFile: path.resolve(dirname, "cms/payload-types.ts") },
  telemetry: false,
});
