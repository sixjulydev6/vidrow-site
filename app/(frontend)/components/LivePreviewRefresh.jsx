"use client";

import { useRouter } from "next/navigation";
import { RefreshRouteOnSave } from "@payloadcms/live-preview-react";

// inside the CMS's live preview: re-render the page each time its draft saves
export default function LivePreviewRefresh() {
  const router = useRouter();
  const origin = typeof window === "undefined" ? "" : window.location.origin;
  return <RefreshRouteOnSave refresh={() => router.refresh()} serverURL={origin} />;
}
