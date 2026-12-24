// Brand Campaigns: the CMS fields of each section and today's content as their
// defaults. Generated with the design (./index.jsx); safe to edit by hand.
export default {
  "kind": "services",
  "slug": "brand-campaigns",
  "name": "Brand Campaigns",
  "title": "Brand Campaigns | Vidrow",
  "description": "Celebrity-led, founder-led and global launch campaigns, made in-house by Vidrow and pushed across social to make a startup's hero message go viral.",
  "og": null,
  "order": [
    "bc-hero",
    "bc-brands",
    "kinds",
    "bc-amp",
    "bc-first",
    "bc-formula",
    "bc-process",
    "bc-featured"
  ],
  "sections": {
    "bc-hero": {
      "label": "Brand campaigns",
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
          "n": "text2",
          "t": "text",
          "l": "Text 2"
        },
        {
          "n": "tiles",
          "t": "list",
          "l": "Tiles",
          "of": [
            {
              "n": "src",
              "t": "image",
              "l": "Image"
            },
            {
              "n": "alt",
              "t": "text",
              "l": "Image description"
            },
            {
              "n": "n",
              "t": "text",
              "l": "Number"
            },
            {
              "n": "label",
              "t": "text",
              "l": "Label"
            }
          ]
        }
      ],
      "defaults": {
        "tiles": [
          {
            "src": "/services/brand-campaigns/t-helium.webp",
            "alt": "Sumeet Vyas in the Helium brand film"
          },
          {
            "src": "/services/brand-campaigns/t-shailesh.webp",
            "alt": "Shailesh Lodha in the Physics Wallah campaign"
          },
          {
            "n": "100+",
            "label": "Brand campaigns"
          },
          {
            "n": "800M+",
            "label": "Views"
          },
          {
            "src": "/services/brand-campaigns/t-anupam.webp",
            "alt": "Anupam Kher in the PlatinumRx campaign"
          },
          {
            "src": "/services/brand-campaigns/t-eloelo.webp",
            "alt": "The Eloelo brand campaign"
          },
          {
            "src": "/services/brand-campaigns/t-mandar.webp",
            "alt": "A scene from a Vidrow brand film"
          },
          {
            "n": "600+",
            "label": "Live ads"
          },
          {
            "src": "/services/brand-campaigns/t-reel.webp",
            "alt": "A scene from a Vidrow brand film"
          }
        ],
        "label": "Brand campaigns",
        "title": "Brand campaigns\nthat make your hero\nmessage go viral.",
        "text": "Celebrity-led, founder-led and global launches. Made in-house, then pushed across social.",
        "text2": "Build your campaign"
      }
    },
    "bc-brands": {
      "label": "Brands we’ve built campaigns for",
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
            "name": "Helium",
            "logo": "/partnership/helium.svg"
          },
          {
            "name": "PlatinumRx",
            "logo": "/partnership/platinumRx.svg"
          },
          {
            "name": "ApnaMart",
            "logo": "/logos/apnamart-wordmark.svg?v=2"
          },
          {
            "name": "Vyapar",
            "logo": "/partnership/vyapar.svg"
          },
          {
            "name": "Eloelo",
            "logo": "/logos-mono/eloelo.png"
          },
          {
            "name": "Material Depot",
            "logo": "/partnership/material%20depot.svg"
          },
          {
            "name": "Ivy Homes",
            "logo": "/partnership/ivy%20homes.svg"
          }
        ],
        "label": "Brands we’ve built campaigns for"
      }
    },
    "kinds": {
      "label": "What we make",
      "anchor": "kinds",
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
          "n": "kinds",
          "t": "list",
          "l": "Kinds",
          "of": [
            {
              "n": "num",
              "t": "text",
              "l": "Number",
              "h": "Leave empty to count by itself (01, 02, 03...). Type one to show it instead."
            },
            {
              "n": "title",
              "t": "text",
              "l": "Title"
            },
            {
              "n": "body",
              "t": "text",
              "l": "Text"
            },
            {
              "n": "link",
              "t": "group",
              "l": "Link",
              "of": [
                {
                  "n": "label",
                  "t": "text",
                  "l": "Label"
                },
                {
                  "n": "href",
                  "t": "text",
                  "l": "Link"
                }
              ]
            }
          ]
        }
      ],
      "defaults": {
        "kinds": [
          {
            "title": "Celebrity‑led campaigns",
            "body": "A face your users already trust, carrying your hero message.",
            "link": {
              "label": "See celebrity-led work",
              "href": "/work"
            }
          },
          {
            "title": "Founder‑led launches",
            "body": "The founder tells the story nobody else can.",
            "link": {
              "label": "See founder-led launches",
              "href": "/work"
            }
          },
          {
            "title": "Global launches",
            "body": "Launch to the world from India.",
            "link": {
              "label": "See global launches",
              "href": "/work"
            }
          }
        ],
        "label": "What we make",
        "heading": "Three kinds of brand campaigns"
      }
    },
    "bc-amp": {
      "label": "Make + Amplify",
      "anchor": null,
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
          "n": "label2",
          "t": "text",
          "l": "Label 2"
        },
        {
          "n": "image",
          "t": "image",
          "l": "Image"
        },
        {
          "n": "imageAlt",
          "t": "text",
          "l": "Image description"
        },
        {
          "n": "text2",
          "t": "text",
          "l": "Text 2"
        },
        {
          "n": "text3",
          "t": "text",
          "l": "Text 3"
        },
        {
          "n": "name",
          "t": "text",
          "l": "Name"
        },
        {
          "n": "label3",
          "t": "text",
          "l": "Label 3"
        },
        {
          "n": "phones",
          "t": "list",
          "l": "Phones",
          "of": [
            {
              "n": "handle",
              "t": "text",
              "l": "Handle"
            }
          ]
        },
        {
          "n": "image2",
          "t": "image",
          "l": "Image 2"
        },
        {
          "n": "imageAlt2",
          "t": "text",
          "l": "Image description 2"
        },
        {
          "n": "text4",
          "t": "text",
          "l": "Text 4"
        }
      ],
      "defaults": {
        "phones": [
          {
            "handle": "@creator"
          },
          {
            "handle": "@memepage"
          },
          {
            "handle": "@yourbrand"
          }
        ],
        "label": "Make + Amplify",
        "heading": "We make the ad.\nThen we make it travel.",
        "text": "The team that makes your ad also takes it\nacross social and paid media.",
        "label2": "We make it",
        "image": "/services/brand-campaigns/helium-wide.webp",
        "imageAlt": "The Helium brand film being shot",
        "text2": "REC",
        "text3": "4K · 24 fps",
        "name": "Brand film · 0:30",
        "label3": "We spread it",
        "image2": "/services/brand-campaigns/helium-reel.webp",
        "imageAlt2": "",
        "text4": "00K"
      }
    },
    "bc-first": {
      "label": "Product first",
      "anchor": null,
      "rail": null,
      "fields": [
        {
          "n": "label",
          "t": "text",
          "l": "Label"
        },
        {
          "n": "text",
          "t": "text",
          "l": "Text"
        },
        {
          "n": "text2",
          "t": "text",
          "l": "Text 2"
        },
        {
          "n": "text3",
          "t": "text",
          "l": "Text 3"
        },
        {
          "n": "text4",
          "t": "text",
          "l": "Text 4"
        }
      ],
      "defaults": {
        "label": "Product first",
        "text": "People can forget the ad.",
        "text2": "They can forget the celebrity.",
        "text3": "They should remember the",
        "text4": "product."
      }
    },
    "bc-formula": {
      "label": "The Vidrow Formula",
      "anchor": null,
      "rail": null,
      "fields": [
        {
          "n": "label",
          "t": "text",
          "l": "Label"
        },
        {
          "n": "text",
          "t": "text",
          "l": "Text"
        },
        {
          "n": "text2",
          "t": "text",
          "l": "Text 2"
        },
        {
          "n": "bold",
          "t": "text",
          "l": "Bold text"
        },
        {
          "n": "text3",
          "t": "text",
          "l": "Text 3"
        },
        {
          "n": "text4",
          "t": "textarea",
          "l": "Text 4"
        }
      ],
      "defaults": {
        "label": "The Vidrow Formula",
        "text": "Most logical process",
        "text2": "Most crazy idea",
        "bold": "PVF",
        "text3": "Product Virality Fit",
        "text4": "PVF is the reason people share your ad is the reason they buy your product."
      }
    },
    "bc-process": {
      "label": "Our Process",
      "anchor": null,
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
          "n": "whys",
          "t": "list",
          "l": "Cards",
          "fixed": 2,
          "h": "The two cards, in order. Each has its own moving picture (hero messaging, then the celebrity survey), so they can be reworded but not added or removed.",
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
            }
          ]
        }
      ],
      "defaults": {
        "label": "Our Process",
        "heading": "Why our campaigns work",
        "whys": [
          {
            "title": "Data decides hero messaging",
            "body": "Your performance marketing and social media wins define the hero message for the campaign, not a creative head."
          },
          {
            "title": "Survey picks the celebrity",
            "body": "We run AI population and power user surveys to pinpoint the top 3 celebrities. Then choose who fits the concept best."
          }
        ]
      }
    },
    "bc-featured": {
      "label": "Works",
      "anchor": null,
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
          "n": "link",
          "t": "text",
          "l": "Link"
        },
        {
          "n": "text",
          "t": "text",
          "l": "Text"
        },
        {
          "n": "featured",
          "t": "list",
          "l": "Featured",
          "of": [
            {
              "n": "title",
              "t": "text",
              "l": "Title"
            },
            {
              "n": "client",
              "t": "text",
              "l": "Client"
            },
            {
              "n": "img",
              "t": "image",
              "l": "Image"
            },
            {
              "n": "href",
              "t": "text",
              "l": "Link"
            }
          ]
        },
        {
          "n": "text2",
          "t": "text",
          "l": "Text 2"
        }
      ],
      "defaults": {
        "featured": [
          {
            "title": "Sumeet Vyas",
            "client": "Helium - Brand film",
            "img": "w-sumeet.webp",
            "href": "/campaign/helium"
          },
          {
            "title": "Anupam Kher",
            "client": "PlatinumRx - Smart Choice",
            "img": "w-anupam.webp",
            "href": "/campaign/platinumrx-anupam-kher"
          },
          {
            "title": "Shailesh Lodha",
            "client": "Physics Wallah - Ratta nahi Padhai",
            "img": "w-shailesh.webp",
            "href": "/campaign/curiousjr-shailesh-lodha"
          },
          {
            "title": "VisualDub",
            "client": "Neural Garage - Global launch",
            "img": "w-visualdub.webp",
            "href": "/campaign/dont-just-dub"
          },
          {
            "title": "Vyapar",
            "client": "Celebrity-led campaign",
            "img": "w-vyapar.webp",
            "href": "/campaign/vyapar"
          },
          {
            "title": "Eloelo",
            "client": "Brand campaign",
            "img": "w-eloelo.webp",
            "href": "/campaign/eloelo"
          }
        ],
        "label": "Works",
        "heading": "Featured Works",
        "link": "/work",
        "text": "See all works",
        "text2": "View Work"
      }
    }
  }
};
