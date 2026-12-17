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
// [title, client, image (null = placeholder), page it links to (optional)]
const card = (i, [title, client, img, href]) => ({
  href,
  title,
  client,
  img: img ? P + encodeURIComponent(img) : null,
  alt: `${title} - ${client}`,
  corner: S[i % S.length],
});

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
      // hidden for now:
      // ["Not Just AI", "Kim.cc", "klim.cc.webp", "/campaign/not-just-ai"],
      ["Maximise", "Maxim", "maxim.webp", "/campaign/maximise"],
    ],
  },
  {
    cat: "content",
    label: "Branded Content",
    layout: "wide",
    items: [
      ["For Future Officers", "Testbook", "testbook.webp", "/campaign/for-future-officers"],
      ["Vyapari ko salam", "Vyapar", "vyapar1.webp", "/campaign/vyapari-ko-salam"],
      ["India ka internet", "ShareChat", "sharechat.webp", "/campaign/india-ka-internet"],
      ["Porter hai Partner", "Porter", "porter.webp", "/campaign/porter-hai-partner"],
      ["David vs Goliath", "Grexa", "grexa.webp", "/campaign/david-vs-goliath"],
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

// the work page's Brand Marketing tab shows only the new campaigns from the
// work library sheet; the homepage keeps its own six
const WORK_BRAND_EXTRA = [
  ["#PROINVESTING", "Aditya Birla Sun Life", "absl.webp", "/campaign/aditya-birla-proinvesting"],
  ["ApnaMart Near Me", "ApnaMart - Mandar Chandwadkar", "apnamart-retargeting.webp", "/campaign/apnamart-retargeting"],
  ["Fayda Uthaiye", "ApnaMart - Mandar Chandwadkar", "wk-apnamart.webp", "/campaign/apnamart-fayda-uthaiye"],
  ["Start with \u20b91", "Chhota Stock", "chhotastock.webp", "/campaign/chhotastock"],
  ["Khul ke Bolega", "Eloelo - Mayur More", "wk-eloelo.webp", "/campaign/eloelo-khul-ke-bolega"],
  ["Pay for Cooling", "Helium Smart Air - Sumeet Vyas", "wk-helium.webp", "/campaign/helium-pay-for-cooling"],
  ["Stress-Free Buying", "Ivy Homes", "wk-ivyhomes.webp", "/campaign/ivyhomes-stress-free-buying"],
  ["Shop-to-Shop No More", "Material Depot", "materialdepot.webp", "/campaign/material-depot"],
  ["16 ka Pahada", "OkCredit", "okcredit.webp", "/campaign/okcredit"],
  ["Voltage Trouble", "Pixels", "pixels.webp", "/campaign/pixels"],
  ["Bimaari par Bhari", "PlatinumRx - Anupam Kher", "wk-platinumrx.webp", "/campaign/platinumrx-bimaari-par-bhari"],
  ["SuperCoaching at Home", "Testbook", "wk-testbook.webp", "/campaign/testbook-supercoaching"],
  ["Business Banega Digital", "Vyapar - Manoj Joshi", "wk-vyapar-bbd.webp", "/campaign/vyapar-business-banega-digital"],
  ["Brand Story", "Vyapar - Himani Shivpuri", "vyapar-himani.webp", "/campaign/vyapar-himani-shivpuri"],
  ["Why We Do Business", "Vyapar - Rajendra Gupta", "vyapar-rajendra.webp", "/campaign/vyapar-rajendra-gupta"],
  ["Invoice Ready", "Vyapar", "vyapar-actor.webp", "/campaign/vyapar-product-demo"],
];

// the work page's Brand Performance tab (in place of Celebrity Performance):
// the sheet's Brandformance campaigns that are on YouTube
const WORK_BRAND_PERF = [
  ["Festive Dhamaal", "ApnaMart", "bp-apnamart-festive.webp", "/campaign/apnamart-festive-dhamaal"],
  ["Bachatt hai to Budget hai", "Bachatt", "bp-bachatt.webp", "/campaign/bachatt-awareness"],
  ["Elvish Yadav", "Eloelo", "bp-eloelo-elvish.webp", "/campaign/eloelo-elvish-yadav"],
  ["Your Load, Your Rate", "Vahak", "bp-vahak.webp", "/campaign/vahak-awareness"],
  ["Har Business Banega Digital", "Vyapar", "bp-vyapar-hbbd.webp", "/campaign/vyapar-har-business-banega-digital"],
  ["All-in-One Business App", "Vyapar", "bp-vyapar-ads.webp", "/campaign/vyapar-feature-ads"],
  ["Hiring is No More Tiring", "Workex", "bp-workex.webp", "/campaign/workex-hiring"],
  ["Launch Marketing", "GoCredit", "bp-gocredit.webp", "/campaign/gocredit-launch"],
];

// the work page's other tabs: the sheet's campaigns that are on YouTube
const WORK_CELEB = [
  ["Stop Wasting Time", "Seekho - Anup Soni", "wk-seekho-anup-soni.webp", "/campaign/seekho-anup-soni"],
  ["Learn It on Your Phone", "Seekho - Mandar Chandwadkar", "wk-seekho-mandar-chandwadkar-celeb.webp", "/campaign/seekho-mandar-chandwadkar-celeb"],
  ["Check Your Score Again", "GoodScore - Mandar Chandwadkar", "wk-goodscore-mandar-chandwadkar.webp", "/campaign/goodscore-mandar-chandwadkar"],
  ["Every Card Needs GoodScore", "GoodScore - Shailesh Lodha", "wk-goodscore-shailesh-lodha.webp", "/campaign/goodscore-shailesh-lodha"],
];

const WORK_GLOBAL = [
  ["Introducing GoCodeo", "GoCodeo", "wk-gocodeo-launch.webp", "/campaign/gocodeo-launch"],
  ["Ask GoMarble", "GoMarble", "wk-gomarble-launch.webp", "/campaign/gomarble-launch"],
  ["Maximise", "Maxim AI", "wk-maxim-ai-intro.webp", "/campaign/maxim-ai-intro"],
  ["Your AI Assistant on WhatsApp", "Perisclaw", "wk-perisclaw-launch.webp", "/campaign/perisclaw-launch"],
  ["WhatsApp for Teams", "Periskope", "wk-periskope-launch.webp", "/campaign/periskope-launch"],
  ["OTT for Wedding Filmmakers", "Streamefy", "wk-streamefy-launch.webp", "/campaign/streamefy-launch"],
  ["SyncMonster App Launch", "NeuralGarage - SyncMonster", "wk-syncmonster-launch.webp", "/campaign/syncmonster-launch"],
  ["Don’t Just Dub", "NeuralGarage - VisualDub", "wk-visualdub-launch.webp", "/campaign/visualdub-launch"],
  ["Client Case Studies", "NeuralGarage - VisualDub", "wk-visualdub-case-studies.webp", "/campaign/visualdub-case-studies"],
  ["Persona Films", "NeuralGarage - VisualDub", "wk-visualdub-persona-films.webp", "/campaign/visualdub-persona-films"],
  ["Audio-Driven Lip-Sync", "NeuralGarage - VisualDub", "wk-visualdub-product-demo.webp", "/campaign/visualdub-product-demo"],
  ["One Film, Every Language", "NeuralGarage - VisualDub", "wk-visualdub-awareness.webp", "/campaign/visualdub-awareness"],
  ["Brand Launch", "EverTutor", "wk-evertutor-launch.webp", "/campaign/evertutor-launch"],
];

const WORK_CONTENT = [
  ["Nayanti", "Akshara Vidyaashram", "wk-akshara-nayanti.webp", "/campaign/akshara-nayanti"],
  ["Tags", "Akshara Vidyaashram", "wk-akshara-tags.webp", "/campaign/akshara-tags"],
  ["Algonomy x McDonald’s", "Algonomy", "wk-algonomy-mcdonalds.webp", "/campaign/algonomy-mcdonalds"],
  ["Customer Success Story", "Algonomy", "wk-algonomy-success-story.webp", "/campaign/algonomy-success-story"],
  ["Investor Video", "ApnaMart", "wk-apnamart-investor-video.webp", "/campaign/apnamart-investor-video"],
  ["CFO Podcast", "Cashflo", "wk-cashflo-cfo-podcast.webp", "/campaign/cashflo-cfo-podcast"],
  ["Product Demo", "Cashflo", "wk-cashflo-product-demo.webp", "/campaign/cashflo-product-demo"],
  ["GenAI Series", "Dashtoon", "wk-dashtoon-genai-series.webp", "/campaign/dashtoon-genai-series"],
  ["GenAI Racing Clip", "DRAMA", "wk-drama-genai-racing.webp", "/campaign/drama-genai-racing"],
  ["Khul ke Bolega", "Eloelo - Mayur More", "wk-eloelo-khul-ke-bolega-film.webp", "/campaign/eloelo-khul-ke-bolega-film"],
  ["Zindagi Express", "ixigo", "wk-ixigo-zindagi-express.webp", "/campaign/ixigo-zindagi-express"],
  ["Meesho Films", "Meesho", "wk-meesho-films.webp", "/campaign/meesho-films"],
  ["Creator Stories", "Moj", "wk-moj-creator-stories.webp", "/campaign/moj-creator-stories"],
  ["Keep Laughing", "Moj", "wk-moj-app-films.webp", "/campaign/moj-app-films"],
  ["Superstar Hunt", "Moj", "wk-moj-superstar-hunt.webp", "/campaign/moj-superstar-hunt"],
  ["Driver Stories", "Porter", "wk-porter-driver-stories.webp", "/campaign/porter-driver-stories"],
  ["Arabpati Security Guard", "QuickTV", "wk-quicktv-arabpati-security-guard.webp", "/campaign/quicktv-arabpati-security-guard"],
  ["Missile Man", "QuickTV", "wk-quicktv-missile-man.webp", "/campaign/quicktv-missile-man"],
  ["Unexpected Knot", "QuickTV", "wk-quicktv-unexpected-knot.webp", "/campaign/quicktv-unexpected-knot"],
  ["Vaaris", "TangyTV", "wk-tangytv-vaaris-trailer.webp", "/campaign/tangytv-vaaris-trailer"],
  ["Ho Jayega", "ShareChat", "wk-sharechat-ho-jayega.webp", "/campaign/sharechat-ho-jayega"],
  ["Ishq Mohalla", "ShareChat", "wk-sharechat-ishq-mohalla.webp", "/campaign/sharechat-ishq-mohalla"],
  ["Nirvaana", "ShareChat", "wk-sharechat-nirvaana.webp", "/campaign/sharechat-nirvaana"],
  ["India ka Internet", "ShareChat", "wk-sharechat-india-ka-internet.webp", "/campaign/sharechat-india-ka-internet"],
  ["Meet Asha", "ARTPARK", "wk-artpark-launch.webp", "/campaign/artpark-launch"],
  ["Unlock Zindagi", "Glance", "wk-glance-unlock-zindagi.webp", "/campaign/glance-unlock-zindagi"],
  ["The Dating Scientist", "Analytics India Magazine", "wk-aim-dating-scientist.webp", "/campaign/aim-dating-scientist"],
  ["Brand Stories", "Vyapar", "wk-vyapar-brand-stories.webp", "/campaign/vyapar-brand-stories"],
];

const WORK_CREATIVES = [
  ["Loan in an Hour", "GoCredit", "wk-gocredit-performance.webp", "/campaign/gocredit-performance"],
  ["Split the Overdue", "GoodScore", "wk-goodscore-performance.webp", "/campaign/goodscore-performance"],
  ["Which Fund Is Better?", "Groww", "wk-groww-performance.webp", "/campaign/groww-performance"],
  ["Right-Sized AC", "Helium", "wk-helium-right-sized-ac.webp", "/campaign/helium-right-sized-ac"],
  ["₹50 ka Nashta", "Jar", "wk-jar-performance.webp", "/campaign/jar-performance"],
  ["Course Explainers", "Masai", "wk-masai-course-explainers.webp", "/campaign/masai-course-explainers"],
  ["AI Credit Expert", "Oolka", "wk-oolka-ai-credit-expert.webp", "/campaign/oolka-ai-credit-expert"],
  ["PagarBook Se", "PagarBook", "wk-pagarbook-performance.webp", "/campaign/pagarbook-performance"],
  ["Everyday Money Tools", "Pice", "wk-pice-everyday-money-tools.webp", "/campaign/pice-everyday-money-tools"],
  ["Medicine Price Explainers", "PlatinumRx", "wk-platinumrx-medicine-prices.webp", "/campaign/platinumrx-medicine-prices"],
  ["Concept-Led Learning", "PW CuriousJr", "wk-curiousjr-concept-led-learning.webp", "/campaign/curiousjr-concept-led-learning"],
  ["Single-Screen Scalper", "Sahi", "wk-sahi-option-scalper.webp", "/campaign/sahi-option-scalper"],
  ["Learn on Seekho", "Seekho", "wk-seekho-performance.webp", "/campaign/seekho-performance"],
  ["Everyday Loss, Daily Stress", "Vyapar", "wk-vyapar-performance.webp", "/campaign/vyapar-performance"],
];

const WORK_SOCIAL = [
  ["Free Shopping Week", "Reliance Fashion Factory", "wk-fashion-factory-cgi.webp", "/campaign/fashion-factory-cgi"],
];

const build = (tabs) => tabs.map((tab) => ({ ...tab, items: tab.items.map((it, i) => card(i, it)) }));

export const SW_TABS = build(TABS);

export const WORK_TABS = build(
  TABS.map((tab) => {
    if (tab.cat === "brand") return { ...tab, items: WORK_BRAND_EXTRA };
    if (tab.cat === "celebrity")
      return [
        { cat: "brandperf", label: "Brand Performance", layout: "wide", items: WORK_BRAND_PERF },
        { cat: "celeb", label: "Celeb Performance", layout: "wide", items: WORK_CELEB },
      ];
    if (tab.cat === "global") return { ...tab, items: WORK_GLOBAL };
    if (tab.cat === "content") return { ...tab, items: WORK_CONTENT };
    if (tab.cat === "creatives") return { ...tab, label: "Performance", items: WORK_CREATIVES };
    if (tab.cat === "social") return { ...tab, label: "Socials", items: WORK_SOCIAL };
    return tab;
  }).flat()
);
