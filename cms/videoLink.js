// turning a pasted video link into what the site plays, and back. Shared by
// the CMS (checking and storing a film) and its screens (previews).

const STREAM = "https://customer-np97ccync4jeshuk.cloudflarestream.com";

// a pasted link (or a bare ID) -> { source, videoId, instagramType?, short? },
// or null if it isn't a Cloudflare Stream, YouTube or Instagram video
export function parseVideoLink(input) {
  const s = String(input || "").trim();
  if (!s) return null;
  // Cloudflare Stream: a 32-character ID, in any of its links or on its own
  const cf = s.match(/(?:cloudflarestream\.com|videodelivery\.net)\/([a-f0-9]{32})/i) || s.match(/^([a-f0-9]{32})$/i);
  if (cf) return { source: "stream", videoId: cf[1].toLowerCase() };
  // Instagram: /p/, /reel/, /reels/ or /tv/ and the post's code
  const ig = s.match(/instagram\.com\/(?:[\w.]+\/)?(p|reels?|tv)\/([\w-]+)/i);
  if (ig) return { source: "instagram", videoId: ig[2], instagramType: ig[1].toLowerCase() === "p" ? "p" : "reel" };
  // YouTube: watch?v=, youtu.be/, shorts/, embed/, or an 11-character ID
  const short = s.match(/youtube\.com\/shorts\/([\w-]{11})/i);
  if (short) return { source: "youtube", videoId: short[1], short: true };
  const yt =
    s.match(/[?&]v=([\w-]{11})/) || s.match(/youtu\.be\/([\w-]{11})/i) || s.match(/youtube(?:-nocookie)?\.com\/(?:embed|live|v)\/([\w-]{11})/i) || s.match(/^([\w-]{11})$/);
  if (yt) return { source: "youtube", videoId: yt[1] };
  return null;
}

// a stored film -> the link an editor sees and can open
export function videoLinkOf(f) {
  if (!f?.videoId) return "";
  if (f.source === "youtube") return f.shape === "short" ? `https://www.youtube.com/shorts/${f.videoId}` : `https://www.youtube.com/watch?v=${f.videoId}`;
  if (f.source === "instagram") return `https://www.instagram.com/${f.instagramType === "p" ? "p" : "reel"}/${f.videoId}/`;
  return `${STREAM}/${f.videoId}/watch`;
}

// a still of the film for previews in the CMS (Instagram has none to show)
export function videoStill(f) {
  if (!f?.videoId) return null;
  if (f.source === "youtube") return `https://i.ytimg.com/vi/${f.videoId}/hqdefault.jpg`;
  if (f.source === "stream") return `${STREAM}/${f.videoId}/thumbnails/thumbnail.jpg?time=${f.thumbSecond || 2}s&height=270`;
  return null;
}

export const SOURCE_NAMES = { stream: "Cloudflare", youtube: "YouTube", instagram: "Instagram" };
