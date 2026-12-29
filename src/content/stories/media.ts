/**
 * Real PIXORA work shown in the six process stories.
 * Files live in public/work/<stage>/media/ (and public/work/logos/).
 * Paths are site-relative; pass them through asset() when rendering.
 */

export type MediaImage = { src: string; alt: string; w: number; h: number; caption?: string };
export type BeforeAfter = { before: string; after: string; alt: string; label: string; w: number; h: number };
export type MediaVideo = { src: string; poster: string; alt: string; w: number; h: number };

export type StoryMedia = {
  /** Faint full-bleed image behind the story header (low opacity + shadow). */
  hero: { src: string; position?: string };
  /** Heading and short intro for the "from our work" gallery. */
  gallery: { title: string; intro: string; items: MediaImage[] };
  beforeAfter?: { title: string; intro: string; items: BeforeAfter[] };
  videos?: { title: string; intro: string; items: MediaVideo[] };
};

export type Logo = { src: string; name: string; w: number; h: number };

const m = (stage: string) => (file: string) => `/work/${stage}/media/${file}`;
const dis = m("discover"), def = m("define"), des = m("design"), pro = m("produce"), dev = m("develop"), gro = m("grow");

export const storyMedia: Record<"discover" | "define" | "design" | "produce" | "develop" | "grow", StoryMedia> = {
  discover: {
    hero: { src: dis("hero.webp"), position: "center 40%" },
    gallery: {
      title: "From our research work",
      intro: "Pages from analyses we prepared for real businesses: the current state of their pages, strengths, audiences and market openings.",
      items: [
        { src: dis("g1.webp"), w: 1131, h: 1600, alt: "Analysis of a business page's current status", caption: "Current status of a brand's page" },
        { src: dis("g2.webp"), w: 1131, h: 1600, alt: "Strengths analysis of a business page", caption: "What already works" },
        { src: dis("g3.webp"), w: 1131, h: 1600, alt: "Target audience analysis page", caption: "Who the audience is" },
        { src: dis("g4.webp"), w: 1131, h: 1600, alt: "Market opportunity page from a proposal", caption: "Where the market is open" },
        { src: dis("g5.webp"), w: 1131, h: 1600, alt: "Digital market analysis for a toothpaste brand", caption: "Market analysis for a toothpaste brand" },
      ],
    },
  },
  define: {
    hero: { src: def("hero.webp"), position: "center 30%" },
    gallery: {
      title: "From our strategy documents",
      intro: "Pages from proposals and strategies we wrote: the summary, the plan, the measures and the timeline the owner signs off.",
      items: [
        { src: def("g1.webp"), w: 1131, h: 1600, alt: "Executive summary with a sales funnel", caption: "Executive summary" },
        { src: def("g2.webp"), w: 1131, h: 1600, alt: "Content and execution plan page", caption: "Content and execution plan" },
        { src: def("g3.webp"), w: 1131, h: 1600, alt: "KPIs and expected outcomes page", caption: "What we will measure" },
        { src: def("g4.webp"), w: 1131, h: 1600, alt: "Proposed timeline and scope page", caption: "Timeline and scope" },
        { src: def("g5.webp"), w: 1131, h: 1600, alt: "Digital sales strategy for a toothpaste brand", caption: "Sales strategy, toothpaste brand" },
        { src: def("g6.webp"), w: 1131, h: 1600, alt: "Proposed digital sales structure", caption: "Proposed sales structure" },
      ],
    },
  },
  design: {
    hero: { src: des("hero.webp"), position: "center" },
    gallery: {
      title: "Logos and identities we designed",
      intro: "We design logos and full identities: from the first sketches to the final mark, its colours, its grid and the rules for using it.",
      items: [
        { src: des("g1.webp"), w: 1254, h: 1254, alt: "Courier logo, line sketch stage", caption: "Sketch stage" },
        { src: des("g2.webp"), w: 1254, h: 1254, alt: "Courier logo, symbol exploration", caption: "Symbol exploration" },
        { src: des("g3.webp"), w: 1600, h: 737, alt: "Bilingual courier wordmark", caption: "Final bilingual wordmark" },
        { src: des("g5.webp"), w: 1600, h: 1600, alt: "Decor brand logo on white", caption: "Mark on white" },
        { src: des("g6.webp"), w: 1600, h: 1600, alt: "Decor brand logo on gold", caption: "Mark on gold" },
        { src: des("g7.webp"), w: 904, h: 1200, alt: "Fashion brand monogram", caption: "Fashion brand monogram" },
        { src: des("g8.webp"), w: 1600, h: 900, alt: "Brand book cover for an electrical company", caption: "Brand book" },
        { src: des("g9.webp"), w: 1600, h: 900, alt: "Brand colour palette page", caption: "Colour system" },
        { src: des("g10.webp"), w: 1600, h: 900, alt: "Logo construction grid", caption: "Logo grid" },
        { src: des("g11.webp"), w: 1600, h: 900, alt: "Logo on a dark coloured background", caption: "Usage on colour" },
        { src: des("g12.webp"), w: 1600, h: 900, alt: "Incorrect logo usage examples", caption: "What not to do" },
        { src: des("g13.webp"), w: 1600, h: 900, alt: "Brand pattern built from the logo", caption: "Brand pattern" },
      ],
    },
    beforeAfter: {
      title: "Old logo, new logo",
      intro: "A redesign for an electrical manufacturer. Drag to compare the logo they had with the one we drew.",
      items: [
        { before: des("ba/mahsan-before.webp"), after: des("ba/mahsan-after.webp"), w: 1100, h: 1067, alt: "Old and new logo of an electrical manufacturer", label: "Logo redesign" },
      ],
    },
  },
  produce: {
    hero: { src: pro("hero.webp"), position: "center 25%" },
    gallery: {
      title: "From our shoots",
      intro: "Fashion, jewellery, interiors and product photography we shot and edited for real brands.",
      items: [
        { src: pro("g1.webp"), w: 1400, h: 1600, alt: "Denim shoot against a green wall", caption: "Fashion brand shoot" },
        { src: pro("g2.webp"), w: 1400, h: 1600, alt: "Trousers shoot by a window" },
        { src: pro("g3.webp"), w: 1400, h: 1600, alt: "Model against a yellow wall" },
        { src: pro("g4.webp"), w: 1400, h: 1600, alt: "Model on a sofa in light trousers" },
        { src: pro("g5.webp"), w: 1400, h: 1600, alt: "Two models in colour-blocked tops" },
        { src: pro("g6.webp"), w: 1400, h: 1600, alt: "Black outfit studio shot" },
        { src: pro("g7.webp"), w: 1600, h: 1600, alt: "Diamond necklace on burgundy", caption: "Jewellery photography" },
        { src: pro("g8.webp"), w: 1600, h: 1600, alt: "Gold chain on deep green" },
        { src: pro("g9.webp"), w: 1599, h: 1600, alt: "Jewellery set on navy and green" },
        { src: pro("g10.webp"), w: 1600, h: 1428, alt: "Kitchen interior photography", caption: "Interior photography" },
        { src: pro("g11.webp"), w: 896, h: 1200, alt: "Toothpaste product shot with coconut", caption: "Product visual" },
        { src: pro("g12.webp"), w: 913, h: 1024, alt: "Supplement tub with a fruit splash", caption: "Product visual" },
      ],
    },
    beforeAfter: {
      title: "From camera to catalogue",
      intro: "Light switches as they came out of the camera, and after retouching. Drag the handle to compare.",
      items: [
        { before: pro("ba/black-before.webp"), after: pro("ba/black-after.webp"), w: 1104, h: 1097, alt: "Black light switch, raw photo and retouched", label: "Black" },
        { before: pro("ba/gold-before.webp"), after: pro("ba/gold-after.webp"), w: 1104, h: 1097, alt: "Gold light switch, raw photo and retouched", label: "Gold" },
        { before: pro("ba/green-before.webp"), after: pro("ba/green-after.webp"), w: 1104, h: 1097, alt: "Green light switch, raw photo and retouched", label: "Green" },
        { before: pro("ba/white-before.webp"), after: pro("ba/white-after.webp"), w: 1104, h: 1097, alt: "White socket, raw photo and retouched", label: "White socket" },
      ],
    },
    videos: {
      title: "Short videos from the same shoots",
      intro: "Vertical clips made for Instagram and Reels.",
      items: [
        { src: pro("video/clip1.mp4"), poster: pro("video/clip1-poster.webp"), w: 540, h: 960, alt: "Model in a red top and jeans" },
        { src: pro("video/clip2.mp4"), poster: pro("video/clip2-poster.webp"), w: 540, h: 960, alt: "Model in jeans by a green wall" },
        { src: pro("video/clip3.mp4"), poster: pro("video/clip3-poster.webp"), w: 840, h: 960, alt: "Three models in denim" },
      ],
    },
  },
  develop: {
    hero: { src: dev("hero.webp"), position: "center" },
    gallery: {
      title: "App interfaces we designed",
      intro: "Screens from mobile apps we designed alongside the websites.",
      items: [
        { src: dev("g1.webp"), w: 1600, h: 900, alt: "Pharmacy app interface", caption: "Pharmacy app" },
        { src: dev("g2.webp"), w: 1600, h: 900, alt: "Dark finance app interface", caption: "Finance app" },
        { src: dev("g3.webp"), w: 970, h: 762, alt: "App interface and logo mockup", caption: "App and logo" },
      ],
    },
  },
  grow: {
    hero: { src: gro("hero.webp"), position: "center" },
    gallery: {
      title: "Campaigns we made",
      intro: "Posters, banners and billboards from growth campaigns for supplement, oral-care and food brands.",
      items: [
        { src: gro("g1.webp"), w: 1024, h: 1536, alt: "Mass gainer campaign poster", caption: "Supplement campaign" },
        { src: gro("g2.webp"), w: 1066, h: 1600, alt: "Pre-workout campaign poster" },
        { src: gro("g3.webp"), w: 1254, h: 1254, alt: "Supplements in a gym setting" },
        { src: gro("g4.webp"), w: 1150, h: 430, alt: "Protein range web banner", caption: "Web banner" },
        { src: gro("g5.webp"), w: 1600, h: 1067, alt: "Toothpaste billboard on a highway", caption: "Billboard campaign" },
        { src: gro("g7.webp"), w: 1600, h: 977, alt: "Butcher brand billboard on a highway", caption: "Billboard campaign" },
      ],
    },
  },
};

/** Logos PIXORA designed; shown as a wall on the Design story. */
export const logos: Logo[] = [
  { src: "/work/logos/efrit.webp", name: "Efrit Express", w: 600, h: 242 },
  { src: "/work/logos/decodejavu.webp", name: "Deco Dejavu", w: 600, h: 600 },
  { src: "/work/logos/mahsan.webp", name: "Mahsan", w: 600, h: 426 },
  { src: "/work/logos/eliza.webp", name: "Eliza", w: 452, h: 600 },
  { src: "/work/logos/fitology.webp", name: "Fitology", w: 600, h: 600 },
  { src: "/work/logos/chabok.webp", name: "Chabok", w: 600, h: 456 },
  { src: "/work/logos/lastmile.webp", name: "Last Mile", w: 600, h: 600 },
  { src: "/work/logos/pamchal.webp", name: "Gentle Life", w: 600, h: 410 },
  { src: "/work/logos/dehkadeh.webp", name: "Dehkadeye Protein", w: 225, h: 225 },
];
