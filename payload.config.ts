import path from "node:path";
import { fileURLToPath } from "node:url";
import { buildConfig } from "payload";
import { postgresAdapter } from "@payloadcms/db-postgres";
import sharp from "sharp";
import { Users } from "./cms/collections/Users.ts";
import { Campaigns } from "./cms/collections/Campaigns.ts";
import { migrations } from "./cms/migrations/index.ts";

const dirname = path.dirname(fileURLToPath(import.meta.url));

// the CMS behind /admin: every work card and the campaign page it opens,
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
      beforeDashboard: ["/cms/components/PendingApprovals#PendingApprovals"],
    },
  },
  collections: [Campaigns, Users],
  db: postgresAdapter({
    pool: { connectionString: process.env.DATABASE_URI || "" },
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
  sharp,
  typescript: { outputFile: path.resolve(dirname, "cms/payload-types.ts") },
  telemetry: false,
});
