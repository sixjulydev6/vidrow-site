import { cookies, draftMode, headers } from "next/headers";
import { redirect } from "next/navigation";
import { getPayload } from "payload";
import config from "@payload-config";

// /cms-preview?path=/case-study/masai shows that page with its latest
// draft, for someone logged in to the CMS (the CMS's Preview button and live
// preview open this). visual=1 opens it in the visual editor; exit=1 goes
// back to the published page.
export async function GET(request) {
  const url = new URL(request.url);
  const path = url.searchParams.get("path") || "/";
  if (!path.startsWith("/") || path.startsWith("//")) return new Response("Not a page on this site", { status: 400 });

  const draft = await draftMode();
  const jar = await cookies();
  if (url.searchParams.get("exit")) {
    draft.disable();
    jar.delete("cms-visual");
    redirect(path);
  }

  const payload = await getPayload({ config });
  const { user } = await payload.auth({ headers: await headers() });
  if (!user?.approved) return new Response("Log in to the CMS (/admin) to preview drafts.", { status: 401 });

  draft.enable();
  if (url.searchParams.get("visual")) jar.set("cms-visual", "1", { path: "/", httpOnly: true, sameSite: "lax" });
  else jar.delete("cms-visual");
  redirect(path);
}
