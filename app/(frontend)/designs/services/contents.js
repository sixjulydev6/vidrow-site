// every services design: its sections as CMS fields, with today's content as
// the defaults. Plain data, so the CMS config can read it too (cms/sections.ts).
import brandCampaigns from "./brand-campaigns/content.js";
import celebrityPerformance from "./celebrity-performance/content.js";
import mediaBuying from "./media-buying/content.js";
import performanceCreatives from "./performance-creatives/content.js";
import socialMedia from "./social-media/content.js";

export default [brandCampaigns, celebrityPerformance, mediaBuying, performanceCreatives, socialMedia];
