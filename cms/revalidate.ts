import { revalidatePath } from "next/cache.js";

// refresh the site's pages after an edit in the CMS, so a change shows up on
// the next visit. Outside a Next.js request (the seed script) there is
// nothing to refresh, so a failure here is ignored.
export function refresh(...paths: string[]) {
  for (const path of paths) {
    try {
      revalidatePath(path);
    } catch {
      // not running inside Next.js
    }
  }
}
