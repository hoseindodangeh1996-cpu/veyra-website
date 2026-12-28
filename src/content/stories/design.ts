/** "Design" article (/blog/design): all copy and chart data. English only. Paths are locale-less. */
export type DesignChartKey = "plan" | "directions" | "palette" | "typescale" | "logotest" | "system";

type ChartText = { type: string; title: string; caption: string; alt: string; note: string; highlight: string };

/** Vertical timeline of rounds. ownerHours = review time with the owner; ourHours = our design work. */
export type PlanChart = ChartText & {
  labels: { week: string; withOwner: string; ourWork: string; output: string };
  totals: { ownerHours: number; ourHours: number };
  steps: { week: number; name: string; ownerHours: number; ourHours: number; tasks: string[]; output: string }[];
};
/** Scorecard: scores[i] belongs to options[i], each 1 (weak) to 5 (strong). totals[i] is the column sum. */
export type DirectionsChart = ChartText & {
  criteriaLabel: string;
  totalLabel: string;
  options: { name: string; idea: string }[];
  criteria: { label: string; scores: number[] }[];
  totals: number[];
  chosen: string;
};
/**
 * Swatches. share = % of a typical layout (sums to 100), usable as a proportion bar.
 * on = text colour tested on this swatch; ratio = WCAG contrast of `on` against `hex`.
 */
export type PaletteChart = ChartText & {
  ratioLabel: string;
  swatches: { name: string; role: string; hex: string; share: number; on: string; ratio: number; use: string }[];
};
/** Specimen list, largest first. Render `sample` at `px`; `serif` picks the face. */
export type TypescaleChart = ChartText & {
  unit: string;
  steps: { name: string; px: number; serif: boolean; sample: string; use: string }[];
};
/** Pass/fail grid: results[i] belongs to backgrounds[i]. */
export type LogotestChart = ChartText & {
  cornerLabel: string;
  passLabel: string;
  failLabel: string;
  backgrounds: string[];
  rows: { label: string; size: string; results: ("pass" | "fail")[] }[];
};
/** System map: core elements at the top feed the touchpoints below, listed in priority order. */
export type SystemChart = ChartText & {
  coreLabel: string;
  usesLabel: string;
  core: string[];
  touchpoints: { priority: number; label: string; uses: string[]; when: string }[];
};

export type DesignStory = {
  path: string;
  seo: { title: string; description: string };
  meta: { author: string; date: string; minutes: number };
  header: { tag: string; title: string; intro: string };
  sections: { h2: string; p: string[]; chart?: DesignChartKey; after?: string[] }[];
  charts: {
    plan: PlanChart;
    directions: DirectionsChart;
    palette: PaletteChart;
    typescale: TypescaleChart;
    logotest: LogotestChart;
    system: SystemChart;
  };
  measure: { h2: string; groups: { stage: string; items: string[] }[] };
  photos: { after: string; hidden: boolean; shows: string; alt: string; file?: string }[];
};

export const designContent: DesignStory = {
  path: "/blog/design",
  seo: {
    title: "Visual Identity Design for Small Businesses | PIXORA",
    description: "Moodboards, logo tests, colour contrast, type scale and brand guidelines: how an identity is designed, using a coffee roaster in Yerevan as the example.",
  },
  meta: { author: "PIXORA team", date: "2026-12-29", minutes: 6 },
  header: {
    tag: "Design",
    title: "A strategy you can see",
    intro: "Design turns the signed-off choices into a mark, colours, type and layouts that work on a bag, a sign and a phone screen.",
  },
  sections: [
    {
      h2: "Design follows the brief, not taste",
      p: [
        "Everyone has a favourite colour. That is not a reason to use it. A design is judged by whether it does the job the strategy gave it: reaching a particular customer, saying a particular thing and working where that customer will meet it.",
        "Our example is hypothetical: a small specialty coffee roaster in Yerevan that sells bags over its own counter, takes orders by message and supplies a few cafés. Suppose the strategy names people who brew at home as the main customer, and the promise is coffee you can choose without being an expert.",
        "That sentence already rules things out. Tasting notes in tiny grey letters fail it. So does a label that looks like every other dark coffee bag.",
      ],
    },
    {
      h2: "How much time it takes",
      p: [
        "For a business of this size we plan five weeks: about eight and a half hours of reviews with the owner and seventy hours of design work. Each week ends with something that can be seen, discussed and approved before the next one builds on it.",
      ],
      chart: "plan",
      after: [
        "Reviews follow simple rules. One person has the final say. Comments refer to the brief: “a beginner would not find the taste here” can be acted on, while “make it pop” cannot. Each stage allows two rounds of changes. Reopening an approved decision is possible, but we say openly that it moves the schedule.",
      ],
    },
    {
      h2: "Moodboards and directions",
      p: [
        "A moodboard collects references for feeling, material, colour, lettering and photography. It is a tool for agreeing on words like “warm” or “modern” before anyone draws. References are used for discussion only and are never copied into the work.",
        "From the moodboard come two or three directions. They should differ in idea, not only in colour. Each is shown on the same items, here a coffee bag, a shelf card and a phone screen, so the comparison is fair. Then each is scored against criteria taken from the brief.",
      ],
      chart: "directions",
      after: [
        "In the example, clear labels wins: large words for taste and brewing method do the work of the promise. The scores do not decide alone. They make the reasons visible, so the owner can disagree with a specific line instead of the whole idea.",
      ],
    },
    {
      h2: "From sketches to a mark",
      p: [
        "Logo work starts on paper with many rough ideas, because a weak idea is cheap to throw away at that stage. A few are redrawn as clean shapes. Only then do we adjust curves, spacing and weight, and check the name in each script the business uses.",
        "A mark has to survive real use: as a tiny browser icon, a round profile picture, a stamp on a cup and a print on a kraft bag. A version that looks fine large on a white screen can turn into a blot when small. So the identity usually needs a full version and a simple one.",
      ],
      chart: "logotest",
      after: [
        "The failures are useful. The full mark is kept for places with room, and the simple mark takes over below that. On photographs the mark sits on a solid patch of colour. We also print the small sizes on the real paper, since a screen hides how ink spreads.",
      ],
    },
    {
      h2: "Colours with jobs",
      p: [
        "A palette is not five nice colours. Each one has a role and roughly a share of the space. If every colour is used everywhere, none of them can point to what matters.",
        "Text needs contrast. The web accessibility guidelines (WCAG, level AA) ask for at least 4.5 to 1 between normal-size text and its background, and 3 to 1 for large text.",
      ],
      chart: "palette",
      after: [
        "Copper on cream reaches 4.4, just short of the mark for small text. It can carry a large price or a button shape with larger lettering, but not the fine print. Screen values and printed ink also differ, so print colours are approved from a physical proof.",
      ],
    },
    {
      h2: "Type that reads in three scripts",
      p: [
        "A customer in Yerevan may read Armenian, Russian or English. The chosen typefaces need to cover all three well, or be matched with companions of similar weight and size. We check the licence too, since some fonts cannot be used on packaging or a website without paying for that use.",
        "A type scale fixes a small set of sizes and what each is for. It stops every new label from inventing its own.",
      ],
      chart: "typescale",
    },
    {
      h2: "A grid that holds it together",
      p: [
        "A grid is a set of margins, columns and spacing steps. On the bag it keeps the origin, taste and brewing method in the same place on every coffee, so a returning customer knows where to look. On the website it lets the same content move from three columns on a laptop to one on a phone without losing its order.",
        "We use a base spacing unit and multiples of it. The result is calm without anyone having to notice why.",
      ],
    },
    {
      h2: "Apply it to real things",
      p: [
        "An identity is proven on touchpoints, the places where a customer actually meets the business. We start with those that sell or are seen most and design them with real names, real prices and the longest text, not with placeholder words.",
      ],
      chart: "system",
      after: [
        "Each touchpoint has its own limits. A sign is read in seconds from across the street. A bag needs space for required product information, which the owner confirms. A social post is seen small. A website adds states such as sold out, loading and errors.",
      ],
    },
    {
      h2: "Write the rules down",
      p: [
        "Brand guidelines record how the logo, colours, type, grid and photography are used, with examples of right and wrong. A design system goes further for digital work: reusable parts such as buttons, product cards and forms, each with its states.",
        "The test is whether someone who was not in the room can make a new shelf card next month that clearly belongs. If they need to ask, the rules or the templates are missing something.",
      ],
    },
  ],
  charts: {
    plan: {
      type: "session timeline (vertical), with hours per week",
      title: "Five weeks of design",
      caption: "Each week ends with an approval.",
      alt: "Five weeks: moodboard, directions, logo colour and type, touchpoints, guidelines. 8.5 review hours with the owner and 70 hours of design work.",
      note: "Illustrative example",
      labels: { week: "Week", withOwner: "With owner", ourWork: "Our work", output: "Approved" },
      totals: { ownerHours: 8.5, ourHours: 70 },
      steps: [
        { week: 1, name: "Brief and mood", ownerHours: 2, ourHours: 10, tasks: ["Re-read the strategy", "List touchpoints", "Build the moodboard"], output: "Mood and criteria" },
        { week: 2, name: "Directions", ownerHours: 2, ourHours: 18, tasks: ["Sketch ideas", "Show three options", "Score against brief"], output: "One direction" },
        { week: 3, name: "Core identity", ownerHours: 1.5, ourHours: 14, tasks: ["Refine the logo", "Set colour and type", "Test small sizes"], output: "Logo, colour, type" },
        { week: 4, name: "Touchpoints", ownerHours: 1.5, ourHours: 16, tasks: ["Bag and signs", "Social templates", "Web screens"], output: "Real applications" },
        { week: 5, name: "System", ownerHours: 1.5, ourHours: 12, tasks: ["Write guidelines", "Prepare files", "Walk through handover"], output: "Files and rules" },
      ],
      highlight: "Directions",
    },
    directions: {
      type: "scorecard table: three options against five criteria",
      title: "Three directions, one brief",
      caption: "Scores from 1 (weak) to 5 (strong), given in the review.",
      alt: "Scorecard out of 25: warm craft 18, origin map 15, clear labels 22.",
      note: "Illustrative example",
      criteriaLabel: "Criterion",
      totalLabel: "Total",
      options: [
        { name: "Warm craft", idea: "Hand-drawn, kraft paper" },
        { name: "Origin map", idea: "Maps of where beans grow" },
        { name: "Clear labels", idea: "Taste in large words" },
      ],
      criteria: [
        { label: "Clear on a shelf", scores: [3, 3, 5] },
        { label: "Easy for beginners", scores: [4, 2, 5] },
        { label: "Works in 3 scripts", scores: [4, 3, 4] },
        { label: "Affordable to print", scores: [4, 2, 4] },
        { label: "Stands apart", scores: [3, 5, 4] },
      ],
      totals: [18, 15, 22],
      chosen: "Clear labels",
      highlight: "Clear labels",
    },
    palette: {
      type: "colour swatches with a proportion bar and contrast ratios",
      title: "Each colour has a job",
      caption: "Ratio is the contrast of the sample text on that colour.",
      alt: "Palette: cream 55 percent, roast brown 20, leaf green 15, kraft 7, copper 3, each with a text contrast ratio.",
      note: "Illustrative example",
      ratioLabel: "Contrast",
      swatches: [
        { name: "Cream", role: "Background", hex: "#F6F0E6", share: 55, on: "#33241C", ratio: 13.14, use: "Pages, labels" },
        { name: "Roast", role: "Text", hex: "#33241C", share: 20, on: "#F6F0E6", ratio: 13.14, use: "Names, body text" },
        { name: "Leaf", role: "Brand", hex: "#2F5B47", share: 15, on: "#F6F0E6", ratio: 6.84, use: "Signs, headers" },
        { name: "Kraft", role: "Support", hex: "#D8BE94", share: 7, on: "#33241C", ratio: 8.31, use: "Bags, cards" },
        { name: "Copper", role: "Accent", hex: "#B4532A", share: 3, on: "#F6F0E6", ratio: 4.4, use: "Large text only" },
      ],
      highlight: "Copper",
    },
    typescale: {
      type: "type specimen, largest to smallest",
      title: "Six sizes are enough",
      caption: "Screen sizes. Each step is about 1.25 times the one below it.",
      alt: "Type scale from 39 pixels for headlines down to 13 pixels for captions, with the use of each size.",
      note: "Illustrative example",
      unit: "px",
      steps: [
        { name: "Display", px: 39, serif: true, sample: "Fresh roast", use: "Page headline" },
        { name: "Heading", px: 31, serif: true, sample: "Our coffees", use: "Section titles" },
        { name: "Subheading", px: 25, serif: false, sample: "Chocolate, nutty", use: "Taste on a card" },
        { name: "Lead", px: 20, serif: false, sample: "For a moka pot", use: "Brewing method" },
        { name: "Body", px: 16, serif: false, sample: "Roasted this week", use: "Descriptions" },
        { name: "Caption", px: 13, serif: false, sample: "250 g, whole bean", use: "Weight, details" },
      ],
      highlight: "Body",
    },
    logotest: {
      type: "pass/fail grid: logo versions and sizes against backgrounds",
      title: "Testing the mark",
      caption: "A fail means use the other version or add a solid patch.",
      alt: "Logo tests: the full mark fails when very small; the simple mark passes small; both struggle on busy photos without a patch.",
      note: "Illustrative example",
      cornerLabel: "Version and size",
      passLabel: "Pass",
      failLabel: "Fail",
      backgrounds: ["Cream", "Green", "Photo"],
      rows: [
        { label: "Full, on a sign", size: "60 cm", results: ["pass", "pass", "fail"] },
        { label: "Full, on a bag", size: "8 cm", results: ["pass", "pass", "fail"] },
        { label: "Full, profile", size: "40 px", results: ["fail", "fail", "fail"] },
        { label: "Simple, profile", size: "40 px", results: ["pass", "pass", "fail"] },
        { label: "Simple, tab icon", size: "16 px", results: ["pass", "pass", "fail"] },
        { label: "Simple on a patch", size: "40 px", results: ["pass", "pass", "pass"] },
      ],
      highlight: "Simple on a patch",
    },
    system: {
      type: "identity system map: core elements feeding a prioritised touchpoint list",
      title: "One system, many places",
      caption: "Numbers show the order of work.",
      alt: "Logo, colour, type, grid and photo style feed six touchpoints: coffee bag, shop sign, shelf cards, social posts, website and café kit.",
      note: "Illustrative example",
      coreLabel: "Core",
      usesLabel: "Uses",
      core: ["Logo", "Colour", "Type", "Grid", "Photo style"],
      touchpoints: [
        { priority: 1, label: "Coffee bag", uses: ["Logo", "Colour", "Type", "Grid"], when: "First" },
        { priority: 2, label: "Shop sign", uses: ["Logo", "Colour"], when: "First" },
        { priority: 3, label: "Shelf cards", uses: ["Colour", "Type", "Grid"], when: "First" },
        { priority: 4, label: "Social posts", uses: ["Logo", "Type", "Photo style"], when: "Next" },
        { priority: 5, label: "Website", uses: ["Logo", "Colour", "Type", "Grid", "Photo style"], when: "Next" },
        { priority: 6, label: "Café kit", uses: ["Logo", "Colour", "Type"], when: "Later" },
      ],
      highlight: "Coffee bag",
    },
  },
  measure: {
    h2: "What the owner receives at the end of Design",
    groups: [
      { stage: "Identity", items: ["Logo files for print and screen", "Full and simple versions", "Colour values for print and screen"] },
      { stage: "Type and layout", items: ["Font names and licence notes", "Type scale", "Grid and spacing rules"] },
      { stage: "Applications", items: ["Print-ready bag and sign files", "Editable social and card templates", "Website screens for phone and laptop"] },
      { stage: "Rules", items: ["Brand guidelines with examples", "Common mistakes to avoid", "Who approves new items"] },
    ],
  },
  photos: [
    { after: "Moodboards and directions", hidden: true, shows: "Printed references, paper samples and colour swatches laid out on a table", alt: "Moodboard prints and paper samples on a table" },
    { after: "Apply it to real things", hidden: true, shows: "Sample coffee bags and a shelf card printed for checking", alt: "Printed coffee bag samples beside a shelf card" },
  ],
};
