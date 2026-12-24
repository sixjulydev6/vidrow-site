// Social Media Marketing: the CMS fields of each section and today's content as their
// defaults. Generated with the design (./index.jsx); safe to edit by hand.
export default {
  "kind": "services",
  "slug": "social-media",
  "name": "Social Media Marketing",
  "title": "Social Media Marketing | Vidrow",
  "description": "Vidrow takes a celebrity or founder launch and spreads it through creators, meme pages and X, then runs the pages that keep people coming back.",
  "og": null,
  "order": [
    "bc-hero",
    "bc-brands",
    "sm-stats",
    "what-we-do",
    "how-a-launch-travels",
    "our-theory",
    "always-on-pages",
    "our-work",
    "true-integration"
  ],
  "sections": {
    "bc-hero": {
      "label": "Social Media Marketing",
      "anchor": null,
      "rail": null,
      "fields": [
        {
          "n": "label",
          "t": "text",
          "l": "Label"
        },
        {
          "n": "title",
          "t": "textarea",
          "l": "Title"
        },
        {
          "n": "text",
          "t": "textarea",
          "l": "Text"
        },
        {
          "n": "link",
          "t": "text",
          "l": "Link"
        },
        {
          "n": "text2",
          "t": "text",
          "l": "Text 2"
        },
        {
          "n": "link2",
          "t": "text",
          "l": "Link 2"
        },
        {
          "n": "text3",
          "t": "text",
          "l": "Text 3"
        },
        {
          "n": "feed",
          "t": "list",
          "l": "Feed posts",
          "h": "The posts scrolling beside the heading.",
          "of": [
            {
              "n": "col",
              "t": "select",
              "l": "Column",
              "o": [
                [
                  "1",
                  "Left"
                ],
                [
                  "2",
                  "Middle"
                ],
                [
                  "3",
                  "Right"
                ]
              ]
            },
            {
              "n": "kind",
              "t": "select",
              "l": "Kind",
              "o": [
                [
                  "post",
                  "Instagram post (picture)"
                ],
                [
                  "x",
                  "X post (drawn)"
                ],
                [
                  "in",
                  "LinkedIn post (drawn)"
                ]
              ]
            },
            {
              "n": "image",
              "t": "image",
              "l": "Picture",
              "h": "For Instagram posts."
            },
            {
              "n": "label",
              "t": "text",
              "l": "Tag"
            },
            {
              "n": "alt",
              "t": "text",
              "l": "Picture description"
            },
            {
              "n": "pos",
              "t": "text",
              "l": "Picture focus (optional)",
              "h": "e.g. 50% 30% to show more of the top."
            },
            {
              "n": "car",
              "t": "checkbox",
              "l": "Carousel icon"
            }
          ]
        },
        {
          "n": "feedIg",
          "t": "text",
          "l": "Feed: Instagram name"
        },
        {
          "n": "feedX",
          "t": "text",
          "l": "Feed: X name"
        },
        {
          "n": "feedIn",
          "t": "text",
          "l": "Feed: LinkedIn name"
        }
      ],
      "defaults": {
        "label": "Social Media Marketing",
        "title": "Launches People Share.\nPages People Follow.",
        "text": "We take a celebrity or founder launch and spread it through creators, meme pages and X. Then we run the pages that keep people coming back.",
        "link": "/contact",
        "text2": "Plan your launch",
        "link2": "/work",
        "text3": "See our work",
        "feed": [
          {
            "col": "1",
            "kind": "post",
            "label": "Launch film",
            "image": "/services/social-media/r-prx-6.webp",
            "alt": "A PlatinumRx launch film"
          },
          {
            "col": "1",
            "kind": "post",
            "label": "Meme page",
            "image": "/services/social-media/r-apna-1.webp",
            "alt": "An ApnaMart post on a meme page",
            "pos": "50% 30%"
          },
          {
            "col": "1",
            "kind": "x",
            "label": "Creator thread"
          },
          {
            "col": "1",
            "kind": "post",
            "label": "Creator collab",
            "image": "/services/social-media/r-away-3.webp",
            "alt": "A creator collab for Away"
          },
          {
            "col": "1",
            "kind": "post",
            "label": "Carousel",
            "image": "/services/social-media/r-helium-p2.webp",
            "alt": "A Helium carousel",
            "car": true
          },
          {
            "col": "2",
            "kind": "post",
            "label": "Founder reel",
            "image": "/services/social-media/p-hel-f.webp",
            "alt": "A founder reel on Helium's page"
          },
          {
            "col": "2",
            "kind": "post",
            "label": "Reaction video",
            "image": "/services/social-media/r-groww-5.webp",
            "alt": "A creator reaction video"
          },
          {
            "col": "2",
            "kind": "in",
            "label": "Founder post"
          },
          {
            "col": "2",
            "kind": "post",
            "label": "City page",
            "image": "/services/social-media/r-bachatt-2.webp",
            "alt": "A post on a city page"
          },
          {
            "col": "2",
            "kind": "post",
            "label": "Launch film",
            "image": "/services/social-media/r-seekho-1.webp",
            "alt": "A Seekho launch film"
          },
          {
            "col": "3",
            "kind": "post",
            "label": "UGC page",
            "image": "/services/social-media/r-helium-4.webp",
            "alt": "A UGC page post for Helium"
          },
          {
            "col": "3",
            "kind": "post",
            "label": "Meme page",
            "image": "/services/social-media/r-oolka-2.webp",
            "alt": "An Oolka post on a meme page"
          },
          {
            "col": "3",
            "kind": "post",
            "label": "Creator collab",
            "image": "/services/social-media/r-away-2.webp",
            "alt": "A creator collab for Away"
          },
          {
            "col": "3",
            "kind": "post",
            "label": "Launch film",
            "image": "/services/social-media/r-cjr-1.webp",
            "alt": "A CuriousJr launch film"
          },
          {
            "col": "3",
            "kind": "post",
            "label": "UGC page",
            "image": "/services/social-media/r-tlf-2.webp",
            "alt": "A UGC page post"
          }
        ],
        "feedIg": "Instagram",
        "feedX": "X",
        "feedIn": "LinkedIn"
      }
    },
    "bc-brands": {
      "label": "Media and creative partner to 50+ startups, Seed to Series D",
      "anchor": null,
      "rail": null,
      "fields": [
        {
          "n": "label",
          "t": "text",
          "l": "Label"
        },
        {
          "n": "brands",
          "t": "list",
          "l": "Brands",
          "of": [
            {
              "n": "name",
              "t": "text",
              "l": "Name"
            },
            {
              "n": "logo",
              "t": "image",
              "l": "Logo"
            }
          ]
        }
      ],
      "defaults": {
        "brands": [
          {
            "name": "Away",
            "logo": "/partnership/away.svg"
          },
          {
            "name": "Helium",
            "logo": "/partnership/helium.svg"
          },
          {
            "name": "ApnaMart",
            "logo": "/logos/apnamart-wordmark.svg?v=2"
          },
          {
            "name": "Housie",
            "logo": "/partnership/housie.svg"
          },
          {
            "name": "PlatinumRx",
            "logo": "/partnership/platinumRx.svg"
          },
          {
            "name": "Masai",
            "logo": "/partnership/MASAI.svg"
          },
          {
            "name": "Jar",
            "logo": "/partnership/jar.svg"
          },
          {
            "name": "GoodScore",
            "logo": "/partnership/goodscore.svg"
          }
        ],
        "label": "Media and creative partner to 50+ startups, Seed to Series D"
      }
    },
    "sm-stats": {
      "label": "sm-stats",
      "anchor": null,
      "rail": null,
      "fields": [
        {
          "n": "stats",
          "t": "list",
          "l": "Stats",
          "of": [
            {
              "n": "title",
              "t": "text",
              "l": "Title"
            },
            {
              "n": "value",
              "t": "text",
              "l": "Value"
            },
            {
              "n": "note",
              "t": "text",
              "l": "Note"
            }
          ]
        }
      ],
      "defaults": {
        "stats": [
          {
            "title": "Impressions in a Single Launch",
            "value": "28M+",
            "note": "Our high-water mark for one launch"
          },
          {
            "title": "Creators and Pages in Our Network",
            "value": "80,000+",
            "note": "Creators, meme pages, infotainment and city pages"
          },
          {
            "title": "Average Follower Growth",
            "value": "70K",
            "note": "In 3 months, across the pages we run"
          }
        ]
      }
    },
    "what-we-do": {
      "label": "What We Do",
      "anchor": "what-we-do",
      "rail": null,
      "fields": [
        {
          "n": "label",
          "t": "text",
          "l": "Label"
        },
        {
          "n": "heading",
          "t": "textarea",
          "l": "Heading"
        },
        {
          "n": "text",
          "t": "textarea",
          "l": "Text"
        },
        {
          "n": "services",
          "t": "list",
          "l": "Services",
          "of": [
            {
              "n": "name",
              "t": "tags",
              "l": "Name"
            },
            {
              "n": "surfaces",
              "t": "text",
              "l": "Surfaces"
            },
            {
              "n": "points",
              "t": "tags",
              "l": "Points"
            }
          ]
        }
      ],
      "defaults": {
        "services": [
          {
            "name": [
              "Launch",
              "Amplification"
            ],
            "surfaces": "Celebrity and founder launches · Instagram and X",
            "points": [
              "Teasers and behind the scenes before the drop",
              "The hero film posted as a collab",
              "Meme pages, infotainment pages and city pages carry it",
              "Creators react, remix and debate it"
            ]
          },
          {
            "name": [
              "Always-On",
              "Pages"
            ],
            "surfaces": "Instagram, X and LinkedIn · Every week",
            "points": [
              "Founder reels as an episodic series",
              "Creator collabs every month",
              "Carousels, stories and moment marketing",
              "A grid that looks like your brand"
            ]
          },
          {
            "name": [
              "Creator",
              "Programs"
            ],
            "surfaces": "Creators who start conversations",
            "points": [
              "A narrative written for each creator",
              "Some back the product, some question it, so people talk",
              "Creator events, offline",
              "Picked from our in-house directory of creators by niche"
            ]
          }
        ],
        "label": "What We Do",
        "heading": "Launches, Pages and Creators.\nMade for the Feed.",
        "text": "Three ways we make a brand part of the feed,\nnot an interruption to it."
      }
    },
    "how-a-launch-travels": {
      "label": "How a Launch Travels",
      "anchor": "how-a-launch-travels",
      "rail": null,
      "fields": [
        {
          "n": "label",
          "t": "text",
          "l": "Label"
        },
        {
          "n": "heading",
          "t": "textarea",
          "l": "Heading"
        },
        {
          "n": "note",
          "t": "textarea",
          "l": "Text"
        },
        {
          "n": "stages",
          "t": "list",
          "l": "Waves",
          "fixed": 4,
          "h": "The four waves, in order. Each has its own scene, so they can be reworded but not added or removed.",
          "of": [
            {
              "n": "title",
              "t": "text",
              "l": "Title"
            },
            {
              "n": "kicker",
              "t": "text",
              "l": "Small line"
            },
            {
              "n": "body",
              "t": "textarea",
              "l": "Text"
            }
          ]
        },
        {
          "n": "teaseTags",
          "t": "tags",
          "l": "Scene: tease tags",
          "h": "Two.",
          "fixed": 2
        },
        {
          "n": "pageTags",
          "t": "tags",
          "l": "Scene: page tags",
          "h": "Six (computers show the first four).",
          "fixed": 6
        },
        {
          "n": "creatorTags",
          "t": "tags",
          "l": "Scene: creator tags",
          "h": "Four: top left, low left, low right, top right.",
          "fixed": 4
        },
        {
          "n": "comingSoon",
          "t": "text",
          "l": "Scene: coming soon"
        },
        {
          "n": "collab",
          "t": "text",
          "l": "Scene: collab line"
        },
        {
          "n": "boost",
          "t": "text",
          "l": "Scene: paid boost"
        },
        {
          "n": "reach",
          "t": "text",
          "l": "Scene: reach"
        },
        {
          "n": "guess",
          "t": "text",
          "l": "Phones: story circle"
        },
        {
          "n": "soon",
          "t": "text",
          "l": "Phones: story circle 2"
        },
        {
          "n": "poll",
          "t": "text",
          "l": "Phones: poll"
        },
        {
          "n": "organic",
          "t": "text",
          "l": "Phones: note"
        },
        {
          "n": "shared",
          "t": "text",
          "l": "Phones: shared badge"
        }
      ],
      "defaults": {
        "label": "How a Launch Travels",
        "heading": "We Create Brand Campaigns,\nThen Make Them Travel.",
        "note": "Every launch we amplify moves in four waves,\nso people see it again and again in the same week.",
        "stages": [
          {
            "title": "Tease",
            "kicker": "Before the drop",
            "body": "Teasers and behind the scenes go out first, so people are waiting for the launch."
          },
          {
            "title": "Drop",
            "kicker": "The hero film",
            "body": "The launch film goes live as a collab, on the brand's page and the star's page at once."
          },
          {
            "title": "Spread",
            "kicker": "Pages carry it",
            "body": "Meme pages, infotainment pages and city pages post it to their own audiences within hours."
          },
          {
            "title": "Talk",
            "kicker": "Creators react",
            "body": "Creators react, remix and argue about it. Paid boosts go behind the posts that are already travelling."
          }
        ],
        "teaseTags": [
          "BTS",
          "Teaser"
        ],
        "pageTags": [
          "Meme page",
          "Infotainment",
          "City page",
          "Meme page",
          "City page",
          "Meme page"
        ],
        "creatorTags": [
          "Reacts",
          "Remix",
          "Duet",
          "Debate"
        ],
        "comingSoon": "Coming soon",
        "collab": "Posted as a collab",
        "boost": "Paid boost",
        "reach": "Reach",
        "guess": "Guess who?",
        "soon": "Soon",
        "poll": "Guess the face",
        "organic": "Organic first, no paid yet",
        "shared": "Shared"
      }
    },
    "our-theory": {
      "label": "Our Theory",
      "anchor": "our-theory",
      "rail": null,
      "fields": [
        {
          "n": "label",
          "t": "text",
          "l": "Label"
        },
        {
          "n": "heading",
          "t": "text",
          "l": "Heading"
        },
        {
          "n": "text",
          "t": "textarea",
          "l": "Text"
        },
        {
          "n": "text2",
          "t": "text",
          "l": "Text 2"
        },
        {
          "n": "theory",
          "t": "list",
          "l": "Theory",
          "of": [
            {
              "n": "label",
              "t": "text",
              "l": "Label"
            },
            {
              "n": "gets",
              "t": "text",
              "l": "Gets"
            },
            {
              "n": "name",
              "t": "text",
              "l": "Name"
            },
            {
              "n": "kicker",
              "t": "text",
              "l": "Kicker"
            },
            {
              "n": "body",
              "t": "textarea",
              "l": "Text"
            }
          ]
        }
      ],
      "defaults": {
        "theory": [
          {
            "label": "Backs it",
            "gets": "Gets seen",
            "name": "Instagram",
            "kicker": "Reach and culture",
            "body": "Reels, collabs, meme pages and city pages. Where a launch gets seen."
          },
          {
            "label": "Questions it",
            "gets": "Gets shared",
            "name": "X",
            "kicker": "Conversation",
            "body": "Creator narratives, threads and debate. Where a launch gets argued about."
          },
          {
            "label": "Founder posts",
            "gets": "Gets trusted",
            "name": "LinkedIn",
            "kicker": "Credibility",
            "body": "Founder posts in the founder’s voice. Where a launch gets trusted."
          }
        ],
        "label": "Our Theory",
        "heading": "Praise Gets Seen. Debate Gets Shared.",
        "text": "When creators launch something with us, most back it and a few question it. The questions start the conversation, and the conversation is what spreads.",
        "text2": "The mix we plan for a creator launch"
      }
    },
    "always-on-pages": {
      "label": "Always-On Pages",
      "anchor": "always-on-pages",
      "rail": null,
      "fields": [
        {
          "n": "label",
          "t": "text",
          "l": "Label"
        },
        {
          "n": "heading",
          "t": "textarea",
          "l": "Heading"
        },
        {
          "n": "text",
          "t": "textarea",
          "l": "Text"
        },
        {
          "n": "kinds",
          "t": "list",
          "l": "Kinds of post",
          "fixed": 6,
          "h": "The six kinds, in order. Each lights up its own posts in the page beside it, so they can be reworded but not added or removed.",
          "of": [
            {
              "n": "lead",
              "t": "text",
              "l": "Small line"
            },
            {
              "n": "title",
              "t": "text",
              "l": "Title"
            },
            {
              "n": "body",
              "t": "textarea",
              "l": "Text"
            },
            {
              "n": "tag",
              "t": "text",
              "l": "Tag on its posts",
              "h": "Stories have no posts in the grid; their highlights light up instead."
            }
          ]
        },
        {
          "n": "barTitle",
          "t": "text",
          "l": "Page: window title"
        },
        {
          "n": "handle",
          "t": "text",
          "l": "Page: handle"
        },
        {
          "n": "highlights",
          "t": "tags",
          "l": "Page: highlights",
          "h": "Five, left to right.",
          "fixed": 5
        },
        {
          "n": "caption",
          "t": "textarea",
          "l": "Line under the page"
        }
      ],
      "defaults": {
        "label": "Always-On Pages",
        "heading": "Vidrow Run Pages Grow 3X\nFaster Than Average.",
        "text": "Every month mixes founder, creator and brand content, so your page never feels like an ad account.",
        "kinds": [
          {
            "lead": "Founder-led",
            "title": "Founder Reels",
            "body": "An episodic series where the founder talks about building the product, in their own voice.",
            "tag": "Founder reel"
          },
          {
            "lead": "Creator-led",
            "title": "Creator Collabs",
            "body": "Creators from our network post with the brand every month, to their audience and yours.",
            "tag": "Collab"
          },
          {
            "lead": "Creator-led",
            "title": "UGC Pages",
            "body": "Real people using the product, posted on pages built around them.",
            "tag": "UGC"
          },
          {
            "lead": "Brand-led",
            "title": "Carousels",
            "body": "Explainers and lists people save and send to a friend.",
            "tag": "Carousel"
          },
          {
            "lead": "Brand-led",
            "title": "Stories",
            "body": "Stories on alternate days, kept in highlights so new visitors find them.",
            "tag": ""
          },
          {
            "lead": "Brand-led",
            "title": "Moments",
            "body": "Quick posts on what the internet is talking about that day.",
            "tag": "Moment"
          }
        ],
        "barTitle": "@yourbrand · this month",
        "handle": "@yourbrand",
        "highlights": [
          "Launch",
          "BTS",
          "Reviews",
          "Offers",
          "Team"
        ],
        "caption": "A typical month: 4 founder reels · 4–6 creator collabs · 4 carousels · stories on alternate days"
      }
    },
    "our-work": {
      "label": "Our Work",
      "anchor": "our-work",
      "rail": null,
      "fields": [
        {
          "n": "label",
          "t": "text",
          "l": "Label"
        },
        {
          "n": "heading",
          "t": "textarea",
          "l": "Heading"
        },
        {
          "n": "text",
          "t": "textarea",
          "l": "Text"
        },
        {
          "n": "tabs",
          "t": "list",
          "l": "Tabs",
          "of": [
            {
              "n": "label",
              "t": "text",
              "l": "Tab name"
            },
            {
              "n": "link",
              "t": "text",
              "l": "Link words on its cards"
            },
            {
              "n": "cards",
              "t": "list",
              "l": "Cards",
              "of": [
                {
                  "n": "title",
                  "t": "text",
                  "l": "Title"
                },
                {
                  "n": "body",
                  "t": "textarea",
                  "l": "Text"
                },
                {
                  "n": "href",
                  "t": "text",
                  "l": "Link"
                },
                {
                  "n": "image",
                  "t": "image",
                  "l": "Picture"
                },
                {
                  "n": "art",
                  "t": "select",
                  "l": "Picture style",
                  "o": [
                    [
                      "photo",
                      "Photo"
                    ],
                    [
                      "x",
                      "X post"
                    ],
                    [
                      "logo",
                      "Logo"
                    ]
                  ]
                },
                {
                  "n": "platform",
                  "t": "select",
                  "l": "Platform badge",
                  "o": [
                    [
                      "instagram",
                      "Instagram"
                    ],
                    [
                      "x",
                      "X"
                    ]
                  ]
                },
                {
                  "n": "xName",
                  "t": "text",
                  "l": "X post name",
                  "h": "Only for the X post style."
                }
              ]
            }
          ]
        },
        {
          "n": "igName",
          "t": "text",
          "l": "Badge: Instagram name"
        }
      ],
      "defaults": {
        "label": "Our Work",
        "heading": "You Knew These Brands.\nNow You Know Who Built Them.",
        "text": "A few of the brands we’ve taken into the feed.",
        "tabs": [
          {
            "label": "Launches We’ve Amplified",
            "link": "Watch the launch",
            "cards": [
              {
                "art": "photo",
                "image": "/services/sm-away-akash.webp",
                "platform": "instagram",
                "title": "Away AI × Akash Gupta",
                "body": "A celebrity launch film, launched and amplified on Instagram.",
                "href": "/campaign/book-flights-with-power"
              },
              {
                "art": "x",
                "image": "https://customer-np97ccync4jeshuk.cloudflarestream.com/fb284d219f57a77997d27f8e7a8e296a/thumbnails/thumbnail.jpg?time=3s&width=640&height=470&fit=crop",
                "platform": "x",
                "title": "DRAMA by SyncMonster",
                "body": "A product launch on X, led by creators.",
                "href": "/campaign/drama-launch-ads",
                "xName": "DRAMA"
              },
              {
                "art": "logo",
                "image": "/partnership/housie.svg",
                "platform": "instagram",
                "title": "Housie × Biswapati Sarkar",
                "body": "A celebrity film, amplified on Instagram.",
                "href": "/work"
              }
            ]
          },
          {
            "label": "Pages We Run",
            "link": "See the page",
            "cards": [
              {
                "art": "photo",
                "image": "/selected/soc-apnamart-social.webp",
                "platform": "instagram",
                "title": "ApnaMart",
                "body": "The brand’s own Instagram page, with creator collabs every month.",
                "href": "/campaign/apnamart-social"
              },
              {
                "art": "photo",
                "image": "/selected/soc-helium-social.webp",
                "platform": "instagram",
                "title": "Helium",
                "body": "Founder reels and posts for Helium’s own Instagram page.",
                "href": "/campaign/helium-social"
              },
              {
                "art": "photo",
                "image": "/selected/soc-away-partnership-videos.webp",
                "platform": "instagram",
                "title": "Away AI",
                "body": "Posts and partnership videos with travel creators.",
                "href": "/campaign/away-partnership-videos"
              }
            ]
          }
        ],
        "igName": "Instagram"
      }
    },
    "true-integration": {
      "label": "True Integration",
      "anchor": "true-integration",
      "rail": null,
      "fields": [
        {
          "n": "label",
          "t": "text",
          "l": "Label"
        },
        {
          "n": "heading",
          "t": "text",
          "l": "Heading"
        },
        {
          "n": "text",
          "t": "textarea",
          "l": "Text"
        },
        {
          "n": "team",
          "t": "list",
          "l": "Team",
          "of": [
            {
              "n": "name",
              "t": "tags",
              "l": "Name"
            },
            {
              "n": "note",
              "t": "text",
              "l": "Note"
            },
            {
              "n": "href",
              "t": "text",
              "l": "Link"
            }
          ]
        },
        {
          "n": "subheading",
          "t": "text",
          "l": "Subheading"
        },
        {
          "n": "text2",
          "t": "text",
          "l": "Text 2"
        }
      ],
      "defaults": {
        "team": [
          {
            "name": [
              "Brand",
              "Campaigns"
            ],
            "note": "We make the film",
            "href": "/services/brand-campaigns"
          },
          {
            "name": [
              "Social",
              "Media"
            ],
            "note": "We take it into the feed"
          },
          {
            "name": [
              "Media",
              "Buying"
            ],
            "note": "We put spend behind what works",
            "href": "/services/media-buying"
          }
        ],
        "label": "True Integration",
        "heading": "One Team, From the Film to the Feed.",
        "text": "We make the film, take it into the feed and put paid behind what’s working. One plan, so your hero message stays the same everywhere.",
        "subheading": "A Hero Message That Travels",
        "text2": "Seen, shared and remembered"
      }
    }
  }
};
