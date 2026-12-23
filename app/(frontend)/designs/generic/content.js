// the basic blocks any case study or service page can add, in the CMS's
// "Add section" list. Their look follows the page they're on (case study or
// service page type and spacing). Same field format as each design's
// content.js (see cms/sections.ts):
//   n name, t type, l label, h help text, o options (select), of row fields (list)
const label = { n: "label", t: "text", l: "Small label", h: 'The small line above the heading, e.g. "THE SETUP".' };
const number = { n: "number", t: "text", l: "Number", h: 'Shown before the small label on case studies, e.g. "03". Optional.' };
const heading = { n: "heading", t: "textarea", l: "Heading", h: "Press Enter for a line break." };
const text = { n: "text", t: "textarea", l: "Text", h: "Leave an empty line between paragraphs." };

export default {
  kind: "generic",
  slug: "basic",
  name: "Basic blocks",
  sections: {
    text: {
      label: "Text",
      icon: "text",
      blurb: "A heading with paragraphs.",
      fields: [number, label, heading, text],
      defaults: { label: "NEW SECTION", heading: "A heading for this section", text: "Write the story here." },
    },
    textImage: {
      label: "Text and image",
      icon: "textImage",
      blurb: "Paragraphs beside a picture.",
      fields: [
        number, label, heading, text,
        { n: "image", t: "image", l: "Image" },
        { n: "imageAlt", t: "text", l: "Image description", h: "What the picture shows, for screen readers." },
        { n: "side", t: "select", l: "Image on the", o: [["right", "Right"], ["left", "Left"]] },
      ],
      defaults: { label: "NEW SECTION", heading: "A heading for this section", text: "Write the story here.", side: "right" },
    },
    image: {
      label: "Image",
      icon: "image",
      blurb: "One picture, wide or framed.",
      fields: [
        { n: "image", t: "image", l: "Image" },
        { n: "imageAlt", t: "text", l: "Image description", h: "What the picture shows, for screen readers." },
        { n: "caption", t: "text", l: "Caption" },
        { n: "size", t: "select", l: "Size", o: [["wide", "Full width"], ["framed", "Framed (page width)"]] },
      ],
      defaults: { size: "framed" },
    },
    gallery: {
      label: "Image gallery",
      icon: "gallery",
      blurb: "A grid of pictures.",
      fields: [
        number, label, heading,
        { n: "columns", t: "select", l: "Columns", o: [["3", "3"], ["2", "2"], ["4", "4"]] },
        { n: "images", t: "list", l: "Images", of: [
          { n: "image", t: "image", l: "Image" },
          { n: "imageAlt", t: "text", l: "Image description" },
          { n: "caption", t: "text", l: "Caption" },
        ] },
      ],
      defaults: { columns: "3", images: [] },
    },
    films: {
      label: "Films",
      icon: "films",
      blurb: "Cloudflare, YouTube or Instagram videos.",
      fields: [number, label, heading, { n: "layout", t: "select", l: "Layout", o: [["standard", "Landscape films"], ["tall", "Portrait reels"]] }, { n: "films", t: "films", l: "Films" }],
      defaults: { label: "WORKS", heading: "Films", layout: "standard", films: [] },
    },
    video: {
      label: "Video file",
      icon: "video",
      blurb: "An uploaded video, e.g. a looping clip.",
      fields: [
        number, label, heading,
        { n: "video", t: "video", l: "Video", h: "Upload an mp4 or webm, or paste its address." },
        { n: "poster", t: "image", l: "Still shown before it plays" },
        { n: "caption", t: "text", l: "Caption" },
        { n: "loop", t: "checkbox", l: "Play by itself, muted and looping (no controls)" },
      ],
      defaults: { loop: true },
    },
    numbers: {
      label: "Numbers",
      icon: "numbers",
      blurb: "Big figures with a line under each.",
      fields: [number, label, heading, { n: "numbers", t: "list", l: "Numbers", of: [
        { n: "value", t: "text", l: "Figure", h: 'e.g. "23%" or "9 weeks"' },
        { n: "desc", t: "textarea", l: "What it means" },
      ] }],
      defaults: { label: "IMPACT", heading: "The numbers", numbers: [{ value: "2x", desc: "What this number measures." }] },
    },
    cards: {
      label: "Cards",
      icon: "cards",
      blurb: "Numbered cards with a title and text.",
      fields: [number, label, heading, text, { n: "cards", t: "list", l: "Cards", of: [
        { n: "num", t: "text", l: "Number", h: "Leave empty to count by itself (01, 02, 03...). Type one to show it instead." },
        { n: "title", t: "text", l: "Title" },
        { n: "desc", t: "textarea", l: "Text" },
      ] }],
      defaults: { label: "THE PROBLEM", heading: "Problem statement", cards: [{ title: "First point", desc: "Explain it here." }] },
    },
    quote: {
      label: "Quote",
      icon: "quote",
      blurb: "A testimonial with who said it.",
      fields: [
        { n: "quote", t: "textarea", l: "Quote" },
        { n: "name", t: "text", l: "Name" },
        { n: "role", t: "text", l: "Role", h: 'e.g. "Founder, Seekho"' },
        { n: "image", t: "image", l: "Photo (optional)" },
      ],
      defaults: { quote: "What the client said.", name: "Name" },
    },
  },
};
