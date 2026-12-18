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
import { CAMPAIGNS } from "./campaigns";

const STREAM = "https://customer-np97ccync4jeshuk.cloudflarestream.com";

// [title, client, image (null = placeholder), page it links to (optional)]
const card = (i, [title, client, img, href], celebrity = false) => {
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
      : cardImg ? (/^https?:\/\//.test(cardImg) ? cardImg : P + encodeURIComponent(cardImg)) : null,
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
      ["For Future Officers", "Testbook", "testbook.webp", "/campaign/for-future-officers"],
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
  ["Bachatt: Marathi & Telugu", "Bachatt", "https://customer-np97ccync4jeshuk.cloudflarestream.com/81560e212d4e45af735db4c8a86faf49/thumbnails/thumbnail.jpg?time=2s&height=900", "/campaign/bachatt-regional"],
  ["Elvish Yadav", "Eloelo", "bp-eloelo-elvish.webp", "/campaign/eloelo-elvish-yadav"],
  ["Your Load, Your Rate", "Vahak", "bp-vahak.webp", "/campaign/vahak-awareness"],
  ["Har Business Banega Digital", "Vyapar", "bp-vyapar-hbbd.webp", "/campaign/vyapar-har-business-banega-digital"],
  ["All-in-One Business App", "Vyapar", "bp-vyapar-ads.webp", "/campaign/vyapar-feature-ads"],
  ["Hiring is No More Tiring", "Workex", "bp-workex.webp", "/campaign/workex-hiring"],
  ["Launch Marketing", "GoCredit", "bp-gocredit.webp", "/campaign/gocredit-launch"],
  ["Online Delivery", "ApnaMart", "https://customer-np97ccync4jeshuk.cloudflarestream.com/df61b9c39c89cc3c163bb69515366d43/thumbnails/thumbnail.jpg?time=2s&height=900", "/campaign/apnamart-online-delivery"],
  ["Sabse Acche Din", "ApnaMart", "https://customer-np97ccync4jeshuk.cloudflarestream.com/b8c7503ab2a5a339f9b3012050d64f17/thumbnails/thumbnail.jpg?time=2s&height=900", "/campaign/apnamart-sabse-acche-din"],
  ["UAC Video Ads", "Testbook", "https://customer-np97ccync4jeshuk.cloudflarestream.com/91469996c437b994573aff018660bc8c/thumbnails/thumbnail.jpg?time=2s&height=900", "/campaign/testbook-uac-video-ads"],
  ["BLS - Video Call", "Testbook", "https://customer-np97ccync4jeshuk.cloudflarestream.com/09edbf8f099ee52285e9858fe895b668/thumbnails/thumbnail.jpg?time=2s&height=900", "/campaign/testbook-bls-video-call"],
  ["UACE - Offer Days are Back", "Testbook", "https://customer-np97ccync4jeshuk.cloudflarestream.com/98f8cb15d69e8553242f756a6656798a/thumbnails/thumbnail.jpg?time=2s&height=900", "/campaign/testbook-uace-offer-days"],
  ["Defence Ad", "Testbook", "https://customer-np97ccync4jeshuk.cloudflarestream.com/b6734992536264134072ef1438284bda/thumbnails/thumbnail.jpg?time=2s&height=900", "/campaign/testbook-defence-ad"],
  ["Skill Academy Ads", "Skill Academy", "https://customer-np97ccync4jeshuk.cloudflarestream.com/c0c2e848aba857669cdbc8c08bce633f/thumbnails/thumbnail.jpg?time=2s&height=900", "/campaign/testbook-skill-academy"],
];

// the work page's other tabs: the sheet's campaigns that are on YouTube
const WORK_CELEB = [
  ["Stop Wasting Time", "Seekho - Anup Soni", "wk-seekho-anup-soni.webp", "/campaign/seekho-anup-soni"],
  ["Learn It on Your Phone", "Seekho - Mandar Chandwadkar", "wk-seekho-mandar-chandwadkar-celeb.webp", "/campaign/seekho-mandar-chandwadkar-celeb"],
  ["Check Your Score Again", "GoodScore - Mandar Chandwadkar", "wk-goodscore-mandar-chandwadkar.webp", "/campaign/goodscore-mandar-chandwadkar"],
  ["Every Card Needs GoodScore", "GoodScore - Shailesh Lodha", "wk-goodscore-shailesh-lodha.webp", "/campaign/goodscore-shailesh-lodha"],
  ["Jimmy Shergill", "Oolka", "https://customer-np97ccync4jeshuk.cloudflarestream.com/640929319be62c7a9ca7274e37468f63/thumbnails/thumbnail.jpg?time=2s&height=900", "/campaign/oolka-jimmy-shergill"],
  ["Navo - Shailesh Lodha", "Navo", "https://customer-np97ccync4jeshuk.cloudflarestream.com/f2cd722984fd853ff5eea465302e6822/thumbnails/thumbnail.jpg?time=2s&height=900", "/campaign/navo-shailesh-lodha"],
  ["Sushant Singh", "Oolka", "https://customer-np97ccync4jeshuk.cloudflarestream.com/6cb9989e2a5c6a5d9fd4d8a15f836842/thumbnails/thumbnail.jpg?time=2s&height=900", "/campaign/oolka-sushant-singh"],
  ["Atul Kulkarni", "Oolka", "https://customer-np97ccync4jeshuk.cloudflarestream.com/2565c2da048bf77c4594e08206d8d093/thumbnails/thumbnail.jpg?time=2s&height=900", "/campaign/oolka-atul-kulkarni"],
  ["Manoj Tiwari", "Oolka", "https://customer-np97ccync4jeshuk.cloudflarestream.com/ba9fc77a223d6f2db10efd03751cbf28/thumbnails/thumbnail.jpg?time=2s&height=900", "/campaign/oolka-manoj-tiwari"],
  ["Anupam Kher", "PlatinumRx", "https://customer-np97ccync4jeshuk.cloudflarestream.com/876b666b84a9b82d55a0a85015cb7e08/thumbnails/thumbnail.jpg?time=2s&height=900", "/campaign/platinumrx-anupam-kher-new"],
  ["Mandar Chandwadkar", "PlatinumRx", "https://customer-np97ccync4jeshuk.cloudflarestream.com/061d1ec1e5c7ec5eeb78f2d29ca38dde/thumbnails/thumbnail.jpg?time=2s&height=900", "/campaign/platinumrx-mandar-chandwadkar"],
  ["Anup Soni", "PlatinumRx", "https://customer-np97ccync4jeshuk.cloudflarestream.com/0082333a2ee664c2470c7cc67f222c14/thumbnails/thumbnail.jpg?time=2s&height=900", "/campaign/platinumrx-anup-soni-new"],
  ["Shailesh Lodha, Mridul", "PW CuriousJr", "https://customer-np97ccync4jeshuk.cloudflarestream.com/90aafbd2bfb547138ff0687932396ef9/thumbnails/thumbnail.jpg?time=2s&height=900", "/campaign/curiousjr-shailesh-mridul"],
  ["Anup Soni", "Seekho", "https://customer-np97ccync4jeshuk.cloudflarestream.com/cdbc3ded77c773763e9750b9977e5e65/thumbnails/thumbnail.jpg?time=2s&height=900", "/campaign/seekho-anup-soni-new"],
  ["Himani Shivpuri", "Seekho", "https://customer-np97ccync4jeshuk.cloudflarestream.com/f835be8720128acf182b99306af757e4/thumbnails/thumbnail.jpg?time=2s&height=900", "/campaign/seekho-himani-shivpuri"],
  ["Manoj Josh", "Seekho", "https://customer-np97ccync4jeshuk.cloudflarestream.com/87e8b23af4d84fd001df07e390c270a8/thumbnails/thumbnail.jpg?time=2s&height=900", "/campaign/seekho-manoj-joshi"],
  ["Mandar Chandwadkar", "Seekho", "https://customer-np97ccync4jeshuk.cloudflarestream.com/bb90f65f1d9304bb7696cb2cf5d827c2/thumbnails/thumbnail.jpg?time=2s&height=900", "/campaign/seekho-mandar-chandwadkar-new"],
  ["Scooter and RTO", "Seekho", "https://customer-np97ccync4jeshuk.cloudflarestream.com/ee6585ab7a9c22757448cc51718d8d46/thumbnails/thumbnail.jpg?time=2s&height=900", "/campaign/seekho-scooter-and-rto"],
  ["Mandar 3", "Seekho", "https://customer-np97ccync4jeshuk.cloudflarestream.com/5401315db5b4d29dc403c6676d0fbab4/thumbnails/thumbnail.jpg?time=2s&height=900", "/campaign/seekho-mandar-3"],
  ["Naveen Kasturia", "Seekho", "https://customer-np97ccync4jeshuk.cloudflarestream.com/f735315613b8cfb41378135041b650df/thumbnails/thumbnail.jpg?time=2s&height=900", "/campaign/seekho-naveen-kasturia-new"],
  ["Rohitash Gour", "Seekho", "https://customer-np97ccync4jeshuk.cloudflarestream.com/8c7675d05d7279c568403db20ada3963/thumbnails/thumbnail.jpg?time=2s&height=900", "/campaign/seekho-rohitash-gour"],
  ["Anup Soni", "GoodScore", "https://customer-np97ccync4jeshuk.cloudflarestream.com/6af864e92124cb43e9484125f20aab3a/thumbnails/thumbnail.jpg?time=2s&height=900", "/campaign/goodscore-anup-soni"],
  ["Shailesh Lodha", "Jar", "https://customer-np97ccync4jeshuk.cloudflarestream.com/99524bf71b439734f2b5dff83d712b33/thumbnails/thumbnail.jpg?time=2s&height=900", "/campaign/jar-shailesh-lodha"],
  ["Chandan", "Jar", "https://customer-np97ccync4jeshuk.cloudflarestream.com/ecdb686f888c475b6b581fe4d40ef2d3/thumbnails/thumbnail.jpg?time=2s&height=900", "/campaign/jar-chandan"],
  ["Mandar Chandwadkar", "Jar", "https://customer-np97ccync4jeshuk.cloudflarestream.com/5ffbfb8594c8930dcf35abc765432e86/thumbnails/thumbnail.jpg?time=2s&height=900", "/campaign/jar-mandar-chandwadkar"],
  ["Nitesh Shetty", "Jar", "https://customer-np97ccync4jeshuk.cloudflarestream.com/b70e3652f2e127d6237b8f4f8f98f59d/thumbnails/thumbnail.jpg?time=2s&height=900", "/campaign/jar-nitesh-shetty"],
  ["Rajesh Sharma", "GoodScore", "https://customer-np97ccync4jeshuk.cloudflarestream.com/e9b8247ed01d050e9364ef35f0c09fe6/thumbnails/thumbnail.jpg?time=2s&height=900", "/campaign/goodscore-rajesh-sharma"],
  ["Anup Soni - 2nd shoot", "GoodScore", "https://customer-np97ccync4jeshuk.cloudflarestream.com/d55f5a00b9516bf82e4908ddf0d1a8e5/thumbnails/thumbnail.jpg?time=2s&height=900", "/campaign/goodscore-anup-soni-second-shoot"],
];

const WORK_GLOBAL = [
  ["Introducing GoCodeo", "GoCodeo", "wk-gocodeo-launch.webp", "/campaign/gocodeo-launch"],
  ["Ask GoMarble", "GoMarble", "wk-gomarble-launch.webp", "/campaign/gomarble-launch"],
  ["Maximise", "Maxim AI", "wk-maxim-ai-intro.webp", "/campaign/maxim-ai-intro"],
  ["Your AI Assistant on WhatsApp", "Perisclaw", "wk-perisclaw-launch.webp", "/campaign/perisclaw-launch"],
  ["WhatsApp for Teams", "Periskope", "wk-periskope-launch.webp", "/campaign/periskope-launch"],
  ["Periskope", "Global Launch", "https://customer-np97ccync4jeshuk.cloudflarestream.com/72c75e0632cce47a96756312146424b1/thumbnails/thumbnail.jpg?time=2s&height=900", "/campaign/periskope-global-launch"],
  ["OTT for Wedding Filmmakers", "Streamefy", "wk-streamefy-launch.webp", "/campaign/streamefy-launch"],
  ["SyncMonster App Launch", "NeuralGarage - SyncMonster", "wk-syncmonster-launch.webp", "/campaign/syncmonster-launch"],
  ["Launch ads", "NeuralGarage - SyncMonster", "https://customer-np97ccync4jeshuk.cloudflarestream.com/7a215ae374261b4a085b470049c5a845/thumbnails/thumbnail.jpg?time=2s&height=900", "/campaign/syncmonster-launch-ads"],
  ["Drama - Launch ads", "SyncMonster", "https://customer-np97ccync4jeshuk.cloudflarestream.com/fb284d219f57a77997d27f8e7a8e296a/thumbnails/thumbnail.jpg?time=2s&height=900", "/campaign/drama-launch-ads"],
  ["Don’t Just Dub", "NeuralGarage - VisualDub", "wk-visualdub-launch.webp", "/campaign/visualdub-launch"],
  ["Client Case Studies", "NeuralGarage - VisualDub", "wk-visualdub-case-studies.webp", "/campaign/visualdub-case-studies"],
  ["Persona Films", "NeuralGarage - VisualDub", "wk-visualdub-persona-films.webp", "/campaign/visualdub-persona-films"],
  ["Audio-Driven Lip-Sync", "NeuralGarage - VisualDub", "wk-visualdub-product-demo.webp", "/campaign/visualdub-product-demo"],
  ["One Film, Every Language", "NeuralGarage - VisualDub", "wk-visualdub-awareness.webp", "/campaign/visualdub-awareness"],
  ["Product explainer", "EverTutor", "wk-evertutor-launch.webp", "/campaign/evertutor-launch"],
];

const WORK_CONTENT = [
  ["Nayanti", "Akshara Vidyaashram", "wk-akshara-nayanti.webp", "/campaign/akshara-nayanti"],
  ["Tags", "Akshara Vidyaashram", "wk-akshara-tags.webp", "/campaign/akshara-tags"],
  ["Algonomy x McDonald’s", "Algonomy", "wk-algonomy-mcdonalds.webp", "/campaign/algonomy-mcdonalds"],
  ["Customer Success Story", "Algonomy", "wk-algonomy-success-story.webp", "/campaign/algonomy-success-story"],
  ["Customer ad films", "Grexa AI", "grexa.webp", "/campaign/david-vs-goliath"],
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
  ["Meta-Tested Savings Ads", "Bachatt", "bp-bachatt.webp", "/campaign/bachatt-meta-posts"],
  ["Savings, Tested on Meta", "Bachatt", "https://customer-np97ccync4jeshuk.cloudflarestream.com/d87d1b39d1b52bf13b6b28981b996182/thumbnails/thumbnail.jpg?time=2s&height=900", "/campaign/bachatt-performance-ads"],
  ["Apps from a Single Prompt", "Emergent", "https://customer-np97ccync4jeshuk.cloudflarestream.com/04e16d38e4c2d77b7fa6251993e0c5df/thumbnails/thumbnail.jpg?time=2s&height=900", "/campaign/emergent-single-prompt"],
  ["Fashion, Scripted to Sell", "F3 (Slay Fashion)", "https://customer-np97ccync4jeshuk.cloudflarestream.com/aaf2aa22e92ee4868c7e611e3f45a22f/thumbnails/thumbnail.jpg?time=2s&height=900", "/campaign/f3-fashion-performance"],
  ["Creator-Led Short Videos", "KukuFM / KukuTV", "https://customer-np97ccync4jeshuk.cloudflarestream.com/3a34f19f768ddcfa8a0c5b95d0ca6327/thumbnails/thumbnail.jpg?time=2s&height=900", "/campaign/kuku-short-video-performance"],
  ["Trade Cheaper, Faster", "Nubra", "https://customer-np97ccync4jeshuk.cloudflarestream.com/26d461253985693751b0bb9fe4515026/thumbnails/thumbnail.jpg?time=2s&height=900", "/campaign/nubra-performance"],
  ["Tiffin Ka Tension", "ApnaMart", "https://customer-np97ccync4jeshuk.cloudflarestream.com/ab67f4faaefa57c71e2f810f38b6d5cb/thumbnails/thumbnail.jpg?time=2s&height=900", "/campaign/apnamart-school-tiffin"],
  ["AI travel app", "Away AI", "https://customer-np97ccync4jeshuk.cloudflarestream.com/d3cdf4d3c242d27bad9ad9f2f9dcc5f8/thumbnails/thumbnail.jpg?time=2s&height=900", "/campaign/away-ai-performance"],
  ["Loan in an Hour", "GoCredit", "wk-gocredit-performance.webp", "/campaign/gocredit-performance"],
  ["Split the Overdue", "GoodScore", "wk-goodscore-performance.webp", "/campaign/goodscore-performance"],
  ["Which Fund Is Better?", "Groww", "wk-groww-performance.webp", "/campaign/groww-performance"],
  ["Right-Sized AC", "Helium", "wk-helium-right-sized-ac.webp", "/campaign/helium-right-sized-ac"],
  ["₹50 ka Nashta", "Jar", "wk-jar-performance.webp", "/campaign/jar-performance"],
  ["Course Explainers", "Masai", "wk-masai-course-explainers.webp", "/campaign/masai-course-explainers"],
  ["Credit, Explained", "Oolka", "wk-oolka-ai-credit-expert.webp", "/campaign/oolka-ai-credit-expert"],
  ["PagarBook Se", "PagarBook", "wk-pagarbook-performance.webp", "/campaign/pagarbook-performance"],
  ["Everyday Money Tools", "Pice", "wk-pice-everyday-money-tools.webp", "/campaign/pice-everyday-money-tools"],
  ["Is MRP the Final Price?", "PlatinumRx", "wk-platinumrx-medicine-prices.webp", "/campaign/platinumrx-medicine-prices"],
  ["Better Understanding, Not More Tuition", "PW CuriousJr", "wk-curiousjr-concept-led-learning.webp", "/campaign/curiousjr-concept-led-learning"],
  ["Trade Without the Delay", "Sahi", "wk-sahi-option-scalper.webp", "/campaign/sahi-option-scalper"],
  ["Supermarket Franchise Network", "SuperK", "https://customer-np97ccync4jeshuk.cloudflarestream.com/5a818385a0a7ec90aa0d7a7daf41d021/thumbnails/thumbnail.jpg?time=2s&height=900", "/campaign/superk-performance"],
  ["More Days on the Road", "Vahak", "https://customer-np97ccync4jeshuk.cloudflarestream.com/07cd5c38e39f0c7ee92d9ba70db1d56c/thumbnails/thumbnail.jpg?time=2s&height=900", "/campaign/vahak-performance"],
  ["Learn on Seekho", "Seekho", "wk-seekho-performance.webp", "/campaign/seekho-performance"],
  ["Throat Care for Kids", "Wellopia", "https://customer-np97ccync4jeshuk.cloudflarestream.com/196303f29f788aabbd32cf8cdf7516e4/thumbnails/thumbnail.jpg?time=2s&height=900", "/campaign/wellopia-throat-care"],
  ["Everyday Loss, Daily Stress", "Vyapar", "wk-vyapar-performance.webp", "/campaign/vyapar-performance"],
];

const WORK_SOCIAL = [
  ["Vyapar", "Vyapar", "vyapar1.webp", "/campaign/vyapar-social"],
  ["VisualDub", "VisualDub", "wk-visualdub-launch.webp", "/campaign/visualdub-social"],
  ["Post / carousel", "ShareChat / HPF Live", "sharechat.webp", "/campaign/sharechat-hpf-live"],
  ["Revlon", "Revlon", "img-insta.png", "/campaign/revlon-social"],
  ["Creator Films", "The Little Farm Co", "the little farm.webp", "/campaign/little-farm-creator-films"],
  ["Helium Page", "Helium", "helium.webp", "/campaign/helium-social"],
  ["Away AI's Posts", "Away AI", "away.webp", "/campaign/away-partnership-videos"],
  ["Reel - creator collab", "ApnaMart", "apnamart1.webp", "/campaign/apnamart-social"],
  ["Free Shopping Week", "Reliance Fashion Factory", "wk-fashion-factory-cgi.webp", "/campaign/fashion-factory-cgi"],
];

const build = (tabs) => tabs.map((tab) => ({
  ...tab,
  items: tab.items.map((it, i) => card(i, it, tab.cat === "celebrity" || tab.cat === "celeb")),
}));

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
