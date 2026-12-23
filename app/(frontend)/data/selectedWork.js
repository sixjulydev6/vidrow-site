// the yellow tetris corner on each card: a grid of w x h units (one unit is a
// fixed share of the card's width, anchored bottom-right) and the filled
// [col, row] cells in it. Six shapes, cycled across the cards.
const S = [
  { w: 2, h: 2, cells: [[1, 0], [0, 1], [1, 1]] },
  { w: 2, h: 3, cells: [[0, 0], [1, 0], [1, 1], [1, 2]] },
  { w: 2, h: 3, cells: [[0, 0], [0, 1], [1, 1], [1, 2]] },
  { w: 3, h: 2, cells: [[0, 0], [1, 0], [2, 0], [0, 1], [2, 1]] },
  { w: 3, h: 2, cells: [[0, 0], [1, 1], [2, 1]] },
  { w: 2, h: 3, cells: [[0, 0], [1, 1], [0, 2], [1, 2]] },
];

const P = "/selected/";
import { CAMPAIGNS } from "./campaigns.js";

const STREAM = "https://customer-np97ccync4jeshuk.cloudflarestream.com";

const cardImage = (src) => {
  if (!src) return null;
  const resolved = /^(https?:)?\//.test(src) ? src : P + encodeURIComponent(src);
  return /\/(?:bm|bpf|celeb|gl|bc|perf|soc)-[^/?]+\.webp(?:$|\?)/.test(resolved)
    ? `${resolved}${resolved.includes("?") ? "&" : "?"}v=2`
    : resolved;
};

// [title, client, image (null = placeholder), page it links to (optional)]
export const card = (i, [title, client, img, href], celebrity = false) => {
  let cardImg = img;

  if (celebrity && href?.startsWith("/campaign/")) {
    const slug = href.slice("/campaign/".length);
    const frames = CAMPAIGNS[slug]?.frames;
    if (frames && frames.length >= 3) {
      cardImg = frames.slice(0, 3).map((frame) => {
        if (frame.video) return `${STREAM}/${frame.video}/thumbnails/thumbnail.jpg?time=2s&height=900`;
        if (frame.yt) return `https://i.ytimg.com/vi/${frame.yt}/hqdefault.jpg`;
        return null;
      }).filter(Boolean);
    }
  }

  return {
    href,
    title,
    client,
    img: Array.isArray(cardImg)
      ? cardImg
      : cardImage(cardImg),
    alt: `${title} - ${client}`,
    corner: S[i % S.length],
  };
};

// one tab per service, each with its own cards. "wide" tabs show three
// landscape stills across; "tall" ones show four portrait reels.
//
// TODO: the corner shapes beyond the first tab are approximations.
const TABS = [
  {
    cat: "brand",
    label: "Brand Marketing",
    layout: "wide",
    items: [
      ["Pay for Cooling", "Helium Smart Air", "5.webp", "/campaign/helium"],
      ["Bimaari par Bhari", "PlatinumRx", "2.webp", "/campaign/platinumrx"],
      ["Fayda Uthaiye", "ApnaMart", "apnamart-1.webp", "/campaign/apnamart"],
      ["Business Banega Digital", "Vyapar", "vyapar.webp", "/campaign/vyapar"],
      ["Khul ke Bolega", "Eloelo", "eloela.webp", "/campaign/eloelo"],
      ["Stress-Free Buying", "Ivy Homes", "ivyhomes.webp", "/campaign/ivyhomes"],
    ],
  },
  {
    cat: "celebrity",
    label: "Celebrity Performance",
    layout: "wide",
    items: [
      ["Anupam Kher", "PlatinumRx - Smart Choice", "platinum-rx.webp", "/campaign/platinumrx-anupam-kher"],
      ["Jimmy Shergill", "Oolka - Credit Score Badhao", "ookla.webp", "/campaign/oolka-jimmy-shergill"],
      ["Mandar Chandwadkar", "Seekho - Kuchh naya Seekho", "seekho.webp", "/campaign/seekho-mandar-chandwadkar"],
      ["Naveen Kasturia", "Seekho - Seekhega India", "sekkho.webp", "/campaign/seekho-naveen-kasturia"],
      ["Shailesh Lodha", "PhysicsWallah - Ratta nahi Padhai", "physics wallah.webp", "/campaign/curiousjr-shailesh-lodha"],
      ["Anup Soni", "PlatinumRx - Aapki Mehnat Ki Kamai", "platinumrx.webp", "/campaign/platinumrx-anup-soni"],
    ],
  },
  {
    cat: "global",
    label: "Global Launch",
    layout: "wide",
    items: [
      ["Don\u2019t Just Dub!", "NeuralGarage", "visualdb.webp", "/campaign/dont-just-dub"],
      ["Stop testing your team", "GoCodeo", "gacodeo.webp", "/campaign/stop-testing-your-team"],
      ["WhatsApp Solved", "Periskope", "periscope.webp", "/campaign/whatsapp-solved"],
      ["Just Fake It", "DRAMA", "drama.webp", "/campaign/just-fake-it"],
      ["Viral videos", "Kim.cc", "https://customer-np97ccync4jeshuk.cloudflarestream.com/e9f769e30abb3dd0f3b1c396da92fb7a/thumbnails/thumbnail.jpg?time=2s&height=900", "/campaign/not-just-ai"],
      ["Maximise", "Maxim", "maxim.webp", "/campaign/maximise"],
    ],
  },
  {
    cat: "content",
    label: "Branded Content",
    layout: "wide",
    items: [
      ["For Future Officers", "Testbook", "testbook-clean.webp", "/campaign/for-future-officers"],
      ["Vyapari ko salam", "Vyapar", "vyapar1.webp", "/campaign/vyapari-ko-salam"],
      ["India ka internet", "ShareChat", "sharechat.webp", "/campaign/india-ka-internet"],
      ["Porter hai Partner", "Porter", "porter.webp", "/campaign/porter-hai-partner"],
      ["Customer ad films", "Grexa AI", "grexa.webp", "/campaign/david-vs-goliath"],
      ["Unlock Zindagi", "Glance", "glance.webp", "/campaign/unlock-zindagi"],
    ],
  },
  {
    cat: "creatives",
    label: "Performance Creatives",
    layout: "tall",
    items: [
      ["Bachatt hai to Budget hai", "Bachatt", "performation creative.webp", "/campaign/bachatt-brandformance"],
      ["Easiest App for Investment", "Groww", "groww.webp", "/campaign/groww"],
      ["Course Explainers", "Masai", "masai.webp", "/campaign/masai-performance-ads"],
      ["Medicine Price Explainers", "PlatinumRx", "platinumrx1.webp", "/campaign/platinumrx-performance-ads"],
      ["Right-Sized AC", "Helium", "helium.webp", "/campaign/helium-performance-ads"],
      ["Concept-Led Learning", "CuriousJr", "curiousjr.webp", "/campaign/curiousjr-performance-ads"],
      ["AI Credit Expert", "Oolka", "ookla1.webp", "/campaign/oolka-performance-ads"],
      ["Everyday Money Tools", "Pice", "pice1.webp", "/campaign/pice-performance-ads"],
    ],
  },
  {
    cat: "social",
    label: "Social Media",
    layout: "tall",
    items: [
      ["Book flights with Power", "Away", "away.webp", "/campaign/book-flights-with-power"],
      ["Smart AC, Smart Customer", "Helium", "helium1.webp", "/campaign/smart-ac-smart-customer"],
      ["Fayda Uthaiye", "ApnaMart", "apnamart1.webp", "/campaign/fayda-uthaao"],
      ["Pickled in life", "The Little Farm Co", "the little farm.webp", "/campaign/pickled-in-life"],
    ],
  },
];

// the work page's Brand Marketing tab: the cards in the Figma work page, in its
// order, with stills from their videos (the homepage keeps its own six)
const WORK_BRAND_EXTRA = [
  ["Aditya Birla Sun Life", "Aditya Birla Sun Life", "bm-aditya-birla-proinvesting-clean.webp", "/campaign/aditya-birla-proinvesting"],
  ["Retargeting ads with Mandar Chandwadkar (Bhide)", "Apnamart", "bm-apnamart-retargeting-clean.webp", "/campaign/apnamart-retargeting"],
  ["Bhide October ads (Mandar Chandwadkar)", "Apnamart", "bm-apnamart-fayda-uthaiye.webp", "/campaign/apnamart-fayda-uthaiye"],
  // not live yet, no videos: hidden until it has some (the 5th value, true, hides a card)
  ["Brand ads ft. Aakash Gupta", "Away AI", null, null, true],
  ["Brand films", "Chhota Stock", "bm-chhotastock.webp", "/campaign/chhotastock"],
  ["Khul ke Bolega", "Eloelo", "bm-eloelo-khul-ke-bolega-clean.webp", "/campaign/eloelo-khul-ke-bolega"],
  ["Pay for Cooling - brand films", "Helium", "bm-helium-pay-for-cooling-clean.webp", "/campaign/helium-pay-for-cooling"],
  ["Stress-Free Buying", "Ivy Homes", "bm-ivyhomes-stress-free-buying-clean.webp", "/campaign/ivyhomes-stress-free-buying"],
  ["Sumeet Vyas brand ads", "Material Depot", "bm-material-depot.webp", "/campaign/material-depot"],
  ["OkCredit ads - Manoj Joshi & Rajendra Gupta", "OkCredit", "bm-okcredit-clean.webp", "/campaign/okcredit"],
  ["Brand ads", "Pixels", "bm-pixels.webp", "/campaign/pixels"],
  ["Bimaari par Bhari - Anupam Kher", "PlatinumRx", "bm-platinumrx-bimaari-par-bhari.webp", "/campaign/platinumrx-bimaari-par-bhari"],
  ["SuperCoaching at Home", "Testbook", "bm-testbook-supercoaching-clean.webp", "/campaign/testbook-supercoaching"],
  ["Business Banega Digital - Manoj Joshi", "Vyapar", "bm-vyapar-business-banega-digital.webp", "/campaign/vyapar-business-banega-digital"],
  ["Himani Shivpuri", "Vyapar", "bm-vyapar-himani-shivpuri-clean.webp", "/campaign/vyapar-himani-shivpuri"],
  ["Rajendra Gupta", "Vyapar", "bm-vyapar-rajendra-gupta-clean.webp", "/campaign/vyapar-rajendra-gupta"],
  ["Actor ads", "Vyapar", "bm-vyapar-product-demo.webp", "/campaign/vyapar-product-demo"],
];

// the work page's Brand Performance tab (in place of Celebrity Performance):
// the cards in the Figma work page, in its order, with stills from their videos
const WORK_BRAND_PERF = [
  ["Online Delivery (Hindi & Bengali)", "Apnamart", "bpf-apnamart-online-delivery-clean.webp", "/campaign/apnamart-online-delivery"],
  ["Sabse Acche Din (Hindi & Bengali)", "Apnamart", "bpf-apnamart-sabse-acche-din-clean.webp", "/campaign/apnamart-sabse-acche-din"],
  ["Festive Dhamaal (Hindi)", "Apnamart", "bpf-apnamart-festive-dhamaal-clean.webp", "/campaign/apnamart-festive-dhamaal"],
  ["Awareness", "Bachatt", "bpf-bachatt-awareness.webp", "/campaign/bachatt-awareness"],
  ["Marathi & Telugu ads", "Bachatt", "bpf-bachatt-regional.webp", "/campaign/bachatt-regional"],
  ["Elvish Yadav", "Eloelo", "bpf-eloelo-elvish-yadav.webp", "/campaign/eloelo-elvish-yadav"],
  ["UAC video ads", "Testbook", "bpf-testbook-uac-video-ads-clean.webp", "/campaign/testbook-uac-video-ads"],
  ["BLS - Video Call", "Testbook", "bpf-testbook-bls-video-call-clean.webp", "/campaign/testbook-bls-video-call"],
  ["UACE - Offer Days are Back", "Testbook", "bpf-testbook-uace-offer-days-clean.webp", "/campaign/testbook-uace-offer-days"],
  ["Defence ad", "Testbook", "bpf-testbook-defence-ad-clean.webp", "/campaign/testbook-defence-ad"],
  ["Skill Academy ads", "Skill Academy", "bpf-testbook-skill-academy-clean.webp", "/campaign/testbook-skill-academy"],
  ["Awareness", "Vahak", "bpf-vahak-awareness-clean.webp", "/campaign/vahak-awareness"],
  ["Early-adopter films (Har Business Banega Digital)", "Vyapar", "bpf-vyapar-har-business-banega-digital-clean.webp", "/campaign/vyapar-har-business-banega-digital"],
  ["Vyapar ads", "Vyapar", "bpf-vyapar-feature-ads-clean.webp", "/campaign/vyapar-feature-ads"],
  ["Hiring app films", "Workex", "bpf-workex-hiring.webp", "/campaign/workex-hiring"],
  ["Launch Marketing", "GoCredit", "bpf-gocredit-launch-clean.webp", "/campaign/gocredit-launch"],
];

// the work page's other tabs: the sheet's campaigns that are on YouTube

// the work page's Celeb Performance tab: the cards in the Figma work page,
// in its order, with its stills
const WORK_CELEB = [
  ["Navo - Shailesh Lodha", "Navo", "celeb-navo-shailesh-lodha.webp", "/campaign/navo-shailesh-lodha"],
  ["Sushant Singh", "Oolka", "celeb-oolka-sushant-singh.webp", "/campaign/oolka-sushant-singh"],
  ["Jimmy Shergill", "Oolka", "celeb-oolka-jimmy-shergill.webp", "/campaign/oolka-jimmy-shergill"],
  ["Atul Kulkarni", "Oolka", "celeb-oolka-atul-kulkarni.webp", "/campaign/oolka-atul-kulkarni"],
  ["Manoj Tiwari", "Oolka", "celeb-oolka-manoj-tiwari.webp", "/campaign/oolka-manoj-tiwari"],
  ["Anupam Kher", "PlatinumRx", "celeb-platinumrx-anupam-kher-new.webp", "/campaign/platinumrx-anupam-kher-new"],
  ["Mandar Chandwadkar", "PlatinumRx", "celeb-platinumrx-mandar-chandwadkar.webp", "/campaign/platinumrx-mandar-chandwadkar"],
  ["Anup Soni", "PlatinumRx", "celeb-platinumrx-anup-soni-new.webp", "/campaign/platinumrx-anup-soni-new"],
  ["Shailesh Lodha & Mridul", "PW CuriousJr", "celeb-curiousjr-shailesh-mridul.webp", "/campaign/curiousjr-shailesh-mridul"],
  ["Anup Soni", "Seekho", "celeb-seekho-anup-soni-new.webp", "/campaign/seekho-anup-soni-new"],
  ["Himani Shivpuri", "Seekho", "celeb-seekho-himani-shivpuri.webp", "/campaign/seekho-himani-shivpuri"],
  ["Manoj Joshi", "Seekho", "celeb-seekho-manoj-joshi.webp", "/campaign/seekho-manoj-joshi"],
  ["Mandar Chandwadkar", "Seekho", "celeb-seekho-mandar-chandwadkar-new.webp", "/campaign/seekho-mandar-chandwadkar-new"],
  ["Mandar Chandwadkar - shoot 1", "Seekho", "celeb-seekho-scooter-and-rto.webp", "/campaign/seekho-scooter-and-rto"],
  ["Mandar Chandwadkar - shoot 3", "Seekho", "celeb-seekho-mandar-3.webp", "/campaign/seekho-mandar-3"],
  ["Naveen Kasturia", "Seekho", "celeb-seekho-naveen-kasturia-new.webp", "/campaign/seekho-naveen-kasturia-new"],
  ["Rohitash Gour", "Seekho", "celeb-seekho-rohitash-gour.webp", "/campaign/seekho-rohitash-gour"],
  ["Anup Soni - January shoot", "GoodScore", "celeb-goodscore-anup-soni.webp", "/campaign/goodscore-anup-soni"],
  ["Rajesh Sharma", "GoodScore", "celeb-goodscore-rajesh-sharma.webp", "/campaign/goodscore-rajesh-sharma"],
  ["Anup Soni - 2nd shoot, March", "GoodScore", "celeb-goodscore-anup-soni-second-shoot.webp", "/campaign/goodscore-anup-soni-second-shoot"],
  ["Aditya Shrivastava", "GoodScore", "celeb-goodscore-aditya-shrivastava.webp", "/campaign/goodscore-aditya-shrivastava"],
  ["Mandar Chandwadkar", "GoodScore", "celeb-goodscore-mandar-chandwadkar.webp", "/campaign/goodscore-mandar-chandwadkar"],
  ["Shailesh Lodha", "GoodScore", "celeb-goodscore-shailesh-lodha.webp", "/campaign/goodscore-shailesh-lodha"],
  ["Jar - Shailesh Lodha", "Jar", "celeb-jar-shailesh-lodha.webp", "/campaign/jar-shailesh-lodha"],
  ["Jar - Chandan", "Jar", "celeb-jar-chandan.webp", "/campaign/jar-chandan"],
  ["Jar - Mandar Chandwadkar", "Jar", "celeb-jar-mandar-chandwadkar.webp", "/campaign/jar-mandar-chandwadkar"],
  ["Jar - Nitesh Shetty", "Jar", "celeb-jar-nitesh-shetty.webp", "/campaign/jar-nitesh-shetty"],
  // not in the Figma work page: kept, but hidden (the 5th value, true, hides a card)
  ["Stop Wasting Time", "Seekho - Anup Soni", "celeb-seekho-anup-soni-new.webp", "/campaign/seekho-anup-soni", true],
  ["Learn It on Your Phone", "Seekho - Mandar Chandwadkar", "celeb-seekho-mandar-chandwadkar-new.webp", "/campaign/seekho-mandar-chandwadkar-celeb", true],
];

// the work page's Global Launch tab: the cards in the Figma work page, in its
// order, with stills from their videos
const WORK_GLOBAL = [
  ["Introducing GoCodeo", "GoCodeo", "gl-gocodeo-launch.webp", "/campaign/gocodeo-launch"],
  ["Launch video", "GoMarble", "gl-gomarble-launch.webp", "/campaign/gomarble-launch"],
  ["Intro film", "Maxim AI", "gl-maxim-ai-intro.webp", "/campaign/maxim-ai-intro"],
  ["Product launch (global)", "Perisclaw", "gl-perisclaw-launch.webp", "/campaign/perisclaw-launch"],
  ["Product launch video", "Periskope", "gl-periskope-launch.webp", "/campaign/periskope-launch"],
  ["Brand video (English, Spanish, Portuguese)", "Periskope", "gl-periskope-global-launch.webp", "/campaign/periskope-global-launch"],
  ["Launch video", "Streamefy", "gl-streamefy-launch.webp", "/campaign/streamefy-launch"],
  ["SyncMonster app - Global launch campaign", "SyncMonster (NeuralGarage)", "gl-syncmonster-launch-clean.webp", "/campaign/syncmonster-launch"],
  ["Drama - Launch ads (Fake Orgasm & Bad Actor)", "SyncMonster (NeuralGarage)", "gl-drama-launch-ads.webp", "/campaign/drama-launch-ads"],
  ["VisualDub - Client case-study films", "SyncMonster (NeuralGarage)", "gl-visualdub-client-case-studies-clean.webp", "/campaign/visualdub-client-case-studies"],
  ["VisualDub - Case-study explainers", "SyncMonster (NeuralGarage)", "gl-visualdub-case-studies.webp", "/campaign/visualdub-case-studies"],
  ["VisualDub - Launch film & explainer", "SyncMonster (NeuralGarage)", "gl-visualdub-launch.webp", "/campaign/visualdub-launch"],
  ["VisualDub - Persona films", "SyncMonster (NeuralGarage)", "gl-visualdub-persona-films-clean.webp", "/campaign/visualdub-persona-films"],
  ["VisualDub - Product demo", "SyncMonster (NeuralGarage)", "gl-visualdub-product-demo-clean.webp", "/campaign/visualdub-product-demo"],
  ["VisualDub - Awareness", "SyncMonster (NeuralGarage)", "gl-visualdub-awareness-clean.webp", "/campaign/visualdub-awareness"],
  ["Launch ads - Scripts 1-3 (Kombucha, Founder, Cat Lady)", "SyncMonster (NeuralGarage)", "gl-syncmonster-launch-ads.webp", "/campaign/syncmonster-launch-ads"],
  ["Product explainer (final)", "Evertutor", "gl-evertutor-launch.webp", "/campaign/evertutor-launch"],
  ["Viral videos - main cut", "KimCC (kim.cc)", "gl-not-just-ai.webp", "/campaign/not-just-ai"],
];

// the work page's Branded Content tab: the cards in the Figma work page, in its
// order, with its stills
const WORK_CONTENT = [
  ["Nayanti", "Akshara Vidyaashram", "bc-akshara-nayanti.webp", "/campaign/akshara-nayanti"],
  ["School film - Tags", "Akshara Vidyaashram", "bc-akshara-tags.webp", "/campaign/akshara-tags"],
  ["Algonomy x McDonald’s", "Algonomy", "bc-algonomy-mcdonalds-clean.webp", "/campaign/algonomy-mcdonalds"],
  ["Customer success story", "Algonomy", "bc-algonomy-success-story-clean.webp", "/campaign/algonomy-success-story"],
  ["Investor video", "ApnaMart", "bc-apnamart-investor-video.webp", "/campaign/apnamart-investor-video"],
  ["CFO podcast", "Cashflo", "bc-cashflo-cfo-podcast.webp", "/campaign/cashflo-cfo-podcast"],
  ["Product demo & explainer", "Cashflo", "bc-cashflo-product-demo.webp", "/campaign/cashflo-product-demo"],
  ["GenAI series samples", "Dashtoon", "bc-dashtoon-genai-series.webp", "/campaign/dashtoon-genai-series"],
  ["GenAI racing clip", "Drama / DRAMA 1.0", "bc-drama-genai-racing.webp", "/campaign/drama-genai-racing"],
  ["Khul ke Bolega - brand content film", "Eloelo", "bc-eloelo-khul-ke-bolega-film.webp", "/campaign/eloelo-khul-ke-bolega-film"],
  ["Customer ad films", "Grexa AI", "bc-david-vs-goliath.webp", "/campaign/david-vs-goliath"],
  ["Zindagi Express (series)", "ixigo", "bc-ixigo-zindagi-express.webp", "/campaign/ixigo-zindagi-express"],
  ["Meesho films", "Meesho", "bc-meesho-films-clean.webp", "/campaign/meesho-films"],
  ["Creator Stories", "Moj", "bc-moj-creator-stories.webp", "/campaign/moj-creator-stories"],
  ["Instagram posts", "Moj", "bc-moj-instagram-posts-clean.webp", "/campaign/moj-instagram-posts"],
  ["Moj app films", "Moj", "bc-moj-app-films-clean.webp", "/campaign/moj-app-films"],
  ["Superstar Hunt", "Moj", "bc-moj-superstar-hunt.webp", "/campaign/moj-superstar-hunt"],
  ["Driver Stories", "Porter", "bc-porter-driver-stories.webp", "/campaign/porter-driver-stories"],
  ["Porter hai Partner", "Porter", "porter.webp", "/campaign/porter-hai-partner", true],
  ["Micro-drama - Arabpati Security Guard", "Quick TV / TangyTV", "bc-quicktv-arabpati-security-guard.webp", "/campaign/quicktv-arabpati-security-guard"],
  ["Micro-drama - Missile Man", "Quick TV / TangyTV", "bc-quicktv-missile-man.webp", "/campaign/quicktv-missile-man"],
  ["Micro-drama - Unexpected Knot", "Quick TV / TangyTV", "bc-quicktv-unexpected-knot.webp", "/campaign/quicktv-unexpected-knot"],
  ["Micro-drama - Vaaris Trailer", "Quick TV / TangyTV", "bc-tangytv-vaaris-trailer.webp", "/campaign/tangytv-vaaris-trailer"],
  ["Ho Jayega - Startup Master Class", "ShareChat / HPF Live", "bc-sharechat-ho-jayega.webp", "/campaign/sharechat-ho-jayega"],
  ["Ishq Mohalla (series)", "ShareChat / HPF Live", "bc-sharechat-ishq-mohalla-clean.webp", "/campaign/sharechat-ishq-mohalla"],
  ["Nirvaana", "ShareChat / HPF Live", "bc-sharechat-nirvaana.webp", "/campaign/sharechat-nirvaana"],
  ["India ka internet", "ShareChat / HPF Live", "bc-sharechat-india-ka-internet.webp", "/campaign/sharechat-india-ka-internet"],
  ["Launch film", "Artpark", "bc-artpark-launch.webp", "/campaign/artpark-launch"],
  ["Launch film", "Glance Inmobi", "bc-glance-unlock-zindagi.webp", "/campaign/glance-unlock-zindagi"],
  ["The Dating Scientist (web series)", "AIM (Analytics India Magazine)", "bc-aim-dating-scientist.webp", "/campaign/aim-dating-scientist"],
  ["Brand stories (short films)", "Vyapar", "bc-vyapar-brand-stories.webp", "/campaign/vyapar-brand-stories"],
];

// the work page's Performance tab: the cards in the Figma work page, in its
// order, each named by its brand with its video count, and a still from one
// of its videos (Atomberg and Housie are not live yet: blank, like in Figma)
const videos = (slug) => {
  const n = CAMPAIGNS[slug].frames.length;
  return `${n} video${n === 1 ? "" : "s"}`;
};
const WORK_CREATIVES = [
  ["Away AI", videos("away-ai-performance"), "perf-away-ai-performance.webp", "/campaign/away-ai-performance"],
  ["Apnamart", videos("apnamart-school-tiffin"), "perf-apnamart-school-tiffin-clean.webp", "/campaign/apnamart-school-tiffin"],
  ["Atomberg", "To be added later (not live yet)", null, null, true], // no videos yet: hidden
  ["Bachatt", videos("bachatt-performance-ads"), "perf-bachatt-performance-ads.webp", "/campaign/bachatt-performance-ads"],
  ["Emergent", videos("emergent-single-prompt"), "perf-emergent-single-prompt.webp", "/campaign/emergent-single-prompt"],
  ["F3 (Slay fashion)", videos("f3-fashion-performance"), "perf-f3-fashion-performance.webp", "/campaign/f3-fashion-performance"],
  ["GoCredit", videos("gocredit-performance"), "perf-gocredit-performance.webp", "/campaign/gocredit-performance"],
  ["GoodScore", videos("goodscore-performance"), "perf-goodscore-performance.webp", "/campaign/goodscore-performance"],
  ["Groww", videos("groww-performance"), "perf-groww-performance-clean.webp", "/campaign/groww-performance"],
  ["Helium", videos("helium-right-sized-ac"), "perf-helium-right-sized-ac.webp", "/campaign/helium-right-sized-ac"],
  ["Housie", "To be added later (not live yet)", null, null, true], // no videos yet: hidden
  ["Jar", videos("jar-performance"), "perf-jar-performance.webp", "/campaign/jar-performance"],
  ["Khare Classes", videos("khare-classes-performance"), "perf-khare-classes-performance.webp", "/campaign/khare-classes-performance"],
  ["KukuFM / KukuTV", videos("kuku-short-video-performance"), "perf-kuku-short-video-performance.webp", "/campaign/kuku-short-video-performance"],
  ["Masai", videos("masai-course-explainers"), "perf-masai-course-explainers.webp", "/campaign/masai-course-explainers"],
  ["Nubra", videos("nubra-performance"), "perf-nubra-performance.webp", "/campaign/nubra-performance"],
  ["Oolka", videos("oolka-ai-credit-expert"), "perf-oolka-ai-credit-expert.webp", "/campaign/oolka-ai-credit-expert"],
  ["Pagarbook", videos("pagarbook-performance"), "perf-pagarbook-performance-clean.webp", "/campaign/pagarbook-performance"],
  ["Pice", videos("pice-everyday-money-tools"), "perf-pice-everyday-money-tools.webp", "/campaign/pice-everyday-money-tools"],
  ["PlatinumRx", videos("platinumrx-medicine-prices"), "perf-platinumrx-medicine-prices.webp", "/campaign/platinumrx-medicine-prices"],
  ["PW CuriousJr", videos("curiousjr-concept-led-learning"), "perf-curiousjr-concept-led-learning.webp", "/campaign/curiousjr-concept-led-learning"],
  ["Sahi", videos("sahi-option-scalper"), "perf-sahi-option-scalper.webp", "/campaign/sahi-option-scalper"],
  ["Seekho", videos("seekho-performance"), "perf-seekho-performance.webp", "/campaign/seekho-performance"],
  ["SuperK", videos("superk-performance"), "perf-superk-performance.webp", "/campaign/superk-performance"],
  ["Vahak", videos("vahak-performance"), "perf-vahak-performance.webp", "/campaign/vahak-performance"],
  ["Wellopia", videos("wellopia-throat-care"), "perf-wellopia-throat-care.webp", "/campaign/wellopia-throat-care"],
  ["Vyapar", videos("vyapar-performance"), "perf-vyapar-performance.webp", "/campaign/vyapar-performance"],
  // not in the Figma work page (its posts are on the Bachatt card): kept, but hidden
  ["Meta-Tested Savings Ads", "Bachatt", "bp-bachatt.webp", "/campaign/bachatt-meta-posts", true],
];

// the work page's Social Media tab: the cards in the Figma work page, in its
// order, with its stills (Revlon has none in Figma, so it's left blank)
const WORK_SOCIAL = [
  ["Apnamart", videos("apnamart-social"), "soc-apnamart-social.webp", "/campaign/apnamart-social"],
  ["Away AI", videos("away-partnership-videos"), "soc-away-partnership-videos.webp", "/campaign/away-partnership-videos"],
  ["Helium", videos("helium-social"), "soc-helium-social.webp", "/campaign/helium-social"],
  ["Little Farm Co", videos("little-farm-creator-films"), "soc-little-farm-creator-films.webp", "/campaign/little-farm-creator-films"],
  ["Revlon", videos("revlon-social"), null, "/campaign/revlon-social", true],
  ["Sharechat / HPF Live", videos("sharechat-hpf-live"), "soc-sharechat-hpf-live-clean.webp", "/campaign/sharechat-hpf-live"],
  ["VisualDub / NeuralGarage", videos("visualdub-social"), "soc-visualdub-social.webp", "/campaign/visualdub-social"],
  ["Vyapar", videos("vyapar-social"), "soc-vyapar-social.webp", "/campaign/vyapar-social", true],
  ["Reliance Fashion Factory", videos("fashion-factory-cgi"), "soc-fashion-factory-cgi.webp", "/campaign/fashion-factory-cgi"],
];

const build = (tabs) => tabs.map((tab) => ({
  ...tab,
  items: tab.items.filter((it) => !it[4]).map((it, i) => card(i, it, tab.cat === "celebrity")),
}));

export const SW_TABS = build(TABS);

// the work page's tabs before they're built into cards: each card still a
// [title, client, image, link, hidden] list, hidden ones included (the CMS
// seed copies these in, see cms/seed.ts)
export const WORK_TABS_RAW = TABS.map((tab) => {
    if (tab.cat === "brand") return { ...tab, items: WORK_BRAND_EXTRA };
    if (tab.cat === "celebrity")
      return [
        { cat: "brandperf", label: "Brand Performance", layout: "wide", items: WORK_BRAND_PERF },
        { cat: "celeb", label: "Celebrity Performance", layout: "wide", items: WORK_CELEB },
      ];
    if (tab.cat === "global") return { ...tab, items: WORK_GLOBAL };
    if (tab.cat === "content") return { ...tab, items: WORK_CONTENT };
    if (tab.cat === "creatives") return { ...tab, label: "Performance Creatives", items: WORK_CREATIVES };
    if (tab.cat === "social") return { ...tab, label: "Social Media", items: WORK_SOCIAL };
    return tab;
  }).flat();

export const WORK_TABS = build(WORK_TABS_RAW);
