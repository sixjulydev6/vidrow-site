import { type MigrateUpArgs, type MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "payload"."enum_deep_dives_cards_style" AS ENUM('he', 'px', 'st', 'ma', 'cu', 'ap', 'vy', 'gs', 'cl', 'ao', 'se', 'ng');
  CREATE TYPE "payload"."enum_deep_dives_cards_logo_look" AS ENUM('none', 'white', 'dark');
  CREATE TABLE "payload"."deep_dives_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"brand" varchar NOT NULL,
  	"title" varchar NOT NULL,
  	"link" varchar,
  	"image" varchar NOT NULL,
  	"logo" varchar,
  	"style" "payload"."enum_deep_dives_cards_style" DEFAULT 'he' NOT NULL,
  	"logo_look" "payload"."enum_deep_dives_cards_logo_look" DEFAULT 'none'
  );
  
  CREATE TABLE "payload"."deep_dives" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  ALTER TABLE "payload"."deep_dives_cards" ADD CONSTRAINT "deep_dives_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."deep_dives"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "deep_dives_cards_order_idx" ON "payload"."deep_dives_cards" USING btree ("_order");
  CREATE INDEX "deep_dives_cards_parent_id_idx" ON "payload"."deep_dives_cards" USING btree ("_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "payload"."deep_dives_cards" CASCADE;
  DROP TABLE "payload"."deep_dives" CASCADE;
  DROP TYPE "payload"."enum_deep_dives_cards_style";
  DROP TYPE "payload"."enum_deep_dives_cards_logo_look";`)
}
