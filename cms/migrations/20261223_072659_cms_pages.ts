import { type MigrateUpArgs, type MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "payload"."enum_case_studies_design" AS ENUM('apnamart', 'apnamart-online-offline', 'curiousjr', 'curiousjr-shailesh-lodha', 'goodscore', 'helium', 'masai', 'platinumrx', 'seekho', 'stealth-app', 'visual-dub', 'vyapar');
  CREATE TYPE "payload"."enum_case_studies_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__case_studies_v_version_design" AS ENUM('apnamart', 'apnamart-online-offline', 'curiousjr', 'curiousjr-shailesh-lodha', 'goodscore', 'helium', 'masai', 'platinumrx', 'seekho', 'stealth-app', 'visual-dub', 'vyapar');
  CREATE TYPE "payload"."enum__case_studies_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum_service_pages_design" AS ENUM('brand-campaigns', 'celebrity-performance', 'media-buying', 'performance-creatives', 'social-media');
  CREATE TYPE "payload"."enum_service_pages_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__service_pages_v_version_design" AS ENUM('brand-campaigns', 'celebrity-performance', 'media-buying', 'performance-creatives', 'social-media');
  CREATE TYPE "payload"."enum__service_pages_v_version_status" AS ENUM('draft', 'published');
  CREATE TABLE "payload"."case_studies" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"sections" jsonb,
  	"meta_title" varchar,
  	"description" varchar,
  	"share_image" varchar,
  	"share_image_alt" varchar,
  	"title" varchar,
  	"slug" varchar,
  	"design" "payload"."enum_case_studies_design" DEFAULT 'apnamart',
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "payload"."enum_case_studies_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "payload"."_case_studies_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_sections" jsonb,
  	"version_meta_title" varchar,
  	"version_description" varchar,
  	"version_share_image" varchar,
  	"version_share_image_alt" varchar,
  	"version_title" varchar,
  	"version_slug" varchar,
  	"version_design" "payload"."enum__case_studies_v_version_design" DEFAULT 'apnamart',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "payload"."enum__case_studies_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "payload"."service_pages" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"sections" jsonb,
  	"meta_title" varchar,
  	"description" varchar,
  	"share_image" varchar,
  	"share_image_alt" varchar,
  	"title" varchar,
  	"slug" varchar,
  	"design" "payload"."enum_service_pages_design" DEFAULT 'brand-campaigns',
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "payload"."enum_service_pages_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "payload"."_service_pages_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_sections" jsonb,
  	"version_meta_title" varchar,
  	"version_description" varchar,
  	"version_share_image" varchar,
  	"version_share_image_alt" varchar,
  	"version_title" varchar,
  	"version_slug" varchar,
  	"version_design" "payload"."enum__service_pages_v_version_design" DEFAULT 'brand-campaigns',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "payload"."enum__service_pages_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "payload"."media" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"alt" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"url" varchar,
  	"thumbnail_u_r_l" varchar,
  	"filename" varchar,
  	"mime_type" varchar,
  	"filesize" numeric,
  	"width" numeric,
  	"height" numeric,
  	"focal_x" numeric,
  	"focal_y" numeric
  );
  
  ALTER TABLE "payload"."payload_locked_documents_rels" ADD COLUMN "case_studies_id" integer;
  ALTER TABLE "payload"."payload_locked_documents_rels" ADD COLUMN "service_pages_id" integer;
  ALTER TABLE "payload"."payload_locked_documents_rels" ADD COLUMN "media_id" integer;
  ALTER TABLE "payload"."_case_studies_v" ADD CONSTRAINT "_case_studies_v_parent_id_case_studies_id_fk" FOREIGN KEY ("parent_id") REFERENCES "payload"."case_studies"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_service_pages_v" ADD CONSTRAINT "_service_pages_v_parent_id_service_pages_id_fk" FOREIGN KEY ("parent_id") REFERENCES "payload"."service_pages"("id") ON DELETE set null ON UPDATE no action;
  CREATE UNIQUE INDEX "case_studies_slug_idx" ON "payload"."case_studies" USING btree ("slug");
  CREATE INDEX "case_studies_updated_at_idx" ON "payload"."case_studies" USING btree ("updated_at");
  CREATE INDEX "case_studies_created_at_idx" ON "payload"."case_studies" USING btree ("created_at");
  CREATE INDEX "case_studies__status_idx" ON "payload"."case_studies" USING btree ("_status");
  CREATE INDEX "_case_studies_v_parent_idx" ON "payload"."_case_studies_v" USING btree ("parent_id");
  CREATE INDEX "_case_studies_v_version_version_slug_idx" ON "payload"."_case_studies_v" USING btree ("version_slug");
  CREATE INDEX "_case_studies_v_version_version_updated_at_idx" ON "payload"."_case_studies_v" USING btree ("version_updated_at");
  CREATE INDEX "_case_studies_v_version_version_created_at_idx" ON "payload"."_case_studies_v" USING btree ("version_created_at");
  CREATE INDEX "_case_studies_v_version_version__status_idx" ON "payload"."_case_studies_v" USING btree ("version__status");
  CREATE INDEX "_case_studies_v_created_at_idx" ON "payload"."_case_studies_v" USING btree ("created_at");
  CREATE INDEX "_case_studies_v_updated_at_idx" ON "payload"."_case_studies_v" USING btree ("updated_at");
  CREATE INDEX "_case_studies_v_latest_idx" ON "payload"."_case_studies_v" USING btree ("latest");
  CREATE INDEX "_case_studies_v_autosave_idx" ON "payload"."_case_studies_v" USING btree ("autosave");
  CREATE UNIQUE INDEX "service_pages_slug_idx" ON "payload"."service_pages" USING btree ("slug");
  CREATE INDEX "service_pages_updated_at_idx" ON "payload"."service_pages" USING btree ("updated_at");
  CREATE INDEX "service_pages_created_at_idx" ON "payload"."service_pages" USING btree ("created_at");
  CREATE INDEX "service_pages__status_idx" ON "payload"."service_pages" USING btree ("_status");
  CREATE INDEX "_service_pages_v_parent_idx" ON "payload"."_service_pages_v" USING btree ("parent_id");
  CREATE INDEX "_service_pages_v_version_version_slug_idx" ON "payload"."_service_pages_v" USING btree ("version_slug");
  CREATE INDEX "_service_pages_v_version_version_updated_at_idx" ON "payload"."_service_pages_v" USING btree ("version_updated_at");
  CREATE INDEX "_service_pages_v_version_version_created_at_idx" ON "payload"."_service_pages_v" USING btree ("version_created_at");
  CREATE INDEX "_service_pages_v_version_version__status_idx" ON "payload"."_service_pages_v" USING btree ("version__status");
  CREATE INDEX "_service_pages_v_created_at_idx" ON "payload"."_service_pages_v" USING btree ("created_at");
  CREATE INDEX "_service_pages_v_updated_at_idx" ON "payload"."_service_pages_v" USING btree ("updated_at");
  CREATE INDEX "_service_pages_v_latest_idx" ON "payload"."_service_pages_v" USING btree ("latest");
  CREATE INDEX "_service_pages_v_autosave_idx" ON "payload"."_service_pages_v" USING btree ("autosave");
  CREATE INDEX "media_updated_at_idx" ON "payload"."media" USING btree ("updated_at");
  CREATE INDEX "media_created_at_idx" ON "payload"."media" USING btree ("created_at");
  CREATE UNIQUE INDEX "media_filename_idx" ON "payload"."media" USING btree ("filename");
  ALTER TABLE "payload"."payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_case_studies_fk" FOREIGN KEY ("case_studies_id") REFERENCES "payload"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_service_pages_fk" FOREIGN KEY ("service_pages_id") REFERENCES "payload"."service_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "payload"."media"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_case_studies_id_idx" ON "payload"."payload_locked_documents_rels" USING btree ("case_studies_id");
  CREATE INDEX "payload_locked_documents_rels_service_pages_id_idx" ON "payload"."payload_locked_documents_rels" USING btree ("service_pages_id");
  CREATE INDEX "payload_locked_documents_rels_media_id_idx" ON "payload"."payload_locked_documents_rels" USING btree ("media_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "payload"."case_studies" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_case_studies_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."service_pages" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_service_pages_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."media" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "payload"."case_studies" CASCADE;
  DROP TABLE "payload"."_case_studies_v" CASCADE;
  DROP TABLE "payload"."service_pages" CASCADE;
  DROP TABLE "payload"."_service_pages_v" CASCADE;
  DROP TABLE "payload"."media" CASCADE;
  ALTER TABLE "payload"."payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_case_studies_fk";
  
  ALTER TABLE "payload"."payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_service_pages_fk";
  
  ALTER TABLE "payload"."payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_media_fk";
  
  DROP INDEX "payload"."payload_locked_documents_rels_case_studies_id_idx";
  DROP INDEX "payload"."payload_locked_documents_rels_service_pages_id_idx";
  DROP INDEX "payload"."payload_locked_documents_rels_media_id_idx";
  ALTER TABLE "payload"."payload_locked_documents_rels" DROP COLUMN "case_studies_id";
  ALTER TABLE "payload"."payload_locked_documents_rels" DROP COLUMN "service_pages_id";
  ALTER TABLE "payload"."payload_locked_documents_rels" DROP COLUMN "media_id";
  DROP TYPE "payload"."enum_case_studies_design";
  DROP TYPE "payload"."enum_case_studies_status";
  DROP TYPE "payload"."enum__case_studies_v_version_design";
  DROP TYPE "payload"."enum__case_studies_v_version_status";
  DROP TYPE "payload"."enum_service_pages_design";
  DROP TYPE "payload"."enum_service_pages_status";
  DROP TYPE "payload"."enum__service_pages_v_version_design";
  DROP TYPE "payload"."enum__service_pages_v_version_status";`)
}
