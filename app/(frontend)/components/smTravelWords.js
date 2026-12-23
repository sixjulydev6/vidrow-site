// the words of "How a Launch Travels", shared by the desktop scene (SmTravel)
// and the phone one (SmPhone); the CMS's where given
export const TRAVEL_WORDS = {
  teaseTags: ["BTS", "Teaser"],
  pageTags: ["Meme page", "Infotainment", "City page", "Meme page", "City page", "Meme page"],
  creatorTags: ["Reacts", "Remix", "Duet", "Debate"],
  comingSoon: "Coming soon",
  collab: "Posted as a collab",
  boost: "Paid boost",
  reach: "Reach",
  guess: "Guess who?",
  soon: "Soon",
  poll: "Guess the face",
  organic: "Organic first, no paid yet",
  shared: "Shared",
};
export function travelWords(d = {}) {
  const o = {};
  for (const [k, v] of Object.entries(TRAVEL_WORDS)) {
    const got = d?.[k];
    o[k] = Array.isArray(v)
      ? v.map((x, i) => (Array.isArray(got) && typeof got[i] === "string" && got[i].trim() ? got[i] : x))
      : typeof got === "string" && got.trim() ? got : v;
  }
  return o;
}
