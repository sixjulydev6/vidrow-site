import fs from "node:fs/promises";
import path from "node:path";
import type { Plugin } from "payload";
import { cloudStoragePlugin } from "@payloadcms/plugin-cloud-storage";
import type { Adapter } from "@payloadcms/plugin-cloud-storage/types";
import { getFilePrefix } from "@payloadcms/plugin-cloud-storage/utilities";

// Uploads from the CMS go to a public Supabase Storage bucket, through
// Supabase's own storage API with the project's server (service role) key:
// the same key the contact form already uses, so no extra keys to make.
// Pages load the files straight from Supabase's public address.

type Options = { url: string; key: string; bucket: string; collections: string[] };

const objectPath = (folder: string | undefined, filename: string) =>
  [folder, filename].filter(Boolean).join("/");
// each part of the path made safe for an address, keeping the slashes
const encodePath = (p: string) => p.split("/").map(encodeURIComponent).join("/");

function supabaseAdapter({ url, key, bucket }: Omit<Options, "collections">): Adapter {
  const api = `${url}/storage/v1/object`;
  const auth = { Authorization: `Bearer ${key}`, apikey: key };
  const publicURL = (p: string) => `${api}/public/${bucket}/${encodePath(p)}`;

  return ({ collection }) => ({
    name: "supabase",
    generateURL: ({ filename, prefix }) => publicURL(objectPath(prefix, filename)),

    async handleUpload({ file, storageFilePath }) {
      const body = file.tempFilePath ? await fs.readFile(file.tempFilePath) : file.buffer;
      const res = await fetch(`${api}/${bucket}/${encodePath(storageFilePath)}`, {
        method: "POST",
        headers: { ...auth, "Content-Type": file.mimeType, "x-upsert": "true", "cache-control": "max-age=31536000" },
        body: new Uint8Array(body),
      });
      if (!res.ok) throw new Error(`Supabase Storage upload failed (${res.status}): ${await res.text()}`);
    },

    async handleDelete({ storageFilePath }) {
      const res = await fetch(`${api}/${bucket}/${encodePath(storageFilePath)}`, { method: "DELETE", headers: auth });
      // already gone is fine
      if (!res.ok && res.status !== 404 && res.status !== 400) {
        throw new Error(`Supabase Storage delete failed (${res.status}): ${await res.text()}`);
      }
    },

    // /api/media/file/<name> (older links) sends the visitor to the public file
    async staticHandler(req, { doc, params }) {
      const folder = await getFilePrefix({
        collection,
        doc: doc as never,
        filename: params.filename,
        prefixQueryParam: params.prefix,
        req,
      });
      return Response.redirect(publicURL(objectPath(folder, path.posix.basename(params.filename))), 302);
    },
  });
}

export function supabaseStorage({ url, key, bucket, collections }: Options): Plugin {
  const enabled = Boolean(url && key && bucket);
  const adapter = enabled ? supabaseAdapter({ url: url.replace(/\/+$/, ""), key, bucket }) : null;
  return cloudStoragePlugin({
    // the same columns whether storage is on or off, so one set of migrations
    alwaysInsertFields: true,
    enabled,
    collections: Object.fromEntries(
      collections.map((slug) => [slug, { adapter, disablePayloadAccessControl: true as const }])
    ),
  });
}
