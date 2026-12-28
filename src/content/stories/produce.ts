/** "Produce" article (/blog/produce): all copy and chart data. English only. Paths are locale-less. */
export type ProduceChartKey = "pillars" | "assets" | "shootday" | "formats" | "calendar" | "pipeline";

type ChartText = { type: string; title: string; caption: string; alt: string; note: string; highlight: string };

export type PillarId = "bouquets" | "prices" | "making" | "care";

/** Share bar. share is % of posts (sums to 100); posts is the count per month. */
export type PillarsChart = ChartText & {
  unit: string;
  total: number;
  items: { id: PillarId; label: string; share: number; posts: number; answers: string }[];
};
/** One shoot broken into assets, one row per setup. photos and videos are counts. */
export type AssetsChart = ChartText & {
  labels: { photos: string; videos: string; total: string };
  totals: { photos: number; videos: number };
  setups: { label: string; pillar: PillarId; shots: string[]; photos: number; videos: number }[];
};
/** Hour-by-hour blocks. start and end are "HH:MM"; kind "break" is drawn muted. */
export type ShootdayChart = ChartText & {
  blocks: { start: string; end: string; name: string; detail: string; kind: "work" | "break" }[];
};
/** Frames drawn to ratio w:h. */
export type FormatsChart = ChartText & {
  items: { channel: string; ratio: string; w: number; h: number; kind: string; length: string }[];
};
/** weeks[i].days[j] belongs to dayLabels[j]; null = no post. */
export type CalendarChart = ChartText & {
  weekLabel: string;
  dayLabels: string[];
  legend: { id: PillarId; short: string; label: string }[];
  weeks: { week: number; days: (PillarId | null)[] }[];
};
/** Sequential stages with hours per month. */
export type PipelineChart = ChartText & {
  labels: { ourWork: string; owner: string; unit: string };
  totals: { ourHours: number; ownerHours: number };
  stages: { name: string; ourHours: number; ownerHours: number; output: string }[];
};

export type ProduceStory = {
  path: string;
  seo: { title: string; description: string };
  meta: { author: string; date: string; minutes: number };
  header: { tag: string; title: string; intro: string };
  sections: { h2: string; p: string[]; chart?: ProduceChartKey; after?: string[] }[];
  charts: {
    pillars: PillarsChart;
    assets: AssetsChart;
    shootday: ShootdayChart;
    formats: FormatsChart;
    calendar: CalendarChart;
    pipeline: PipelineChart;
  };
  measure: { h2: string; groups: { stage: string; items: string[] }[] };
  photos: { after: string; hidden: boolean; shows: string; alt: string; file?: string }[];
};

export const produceContent: ProduceStory = {
  path: "/blog/produce",
  seo: {
    title: "Content Production for Small Businesses | PIXORA",
    description: "Plan content pillars, a shoot day, formats, a monthly calendar and approvals, shown on the example of a small flower shop in Yerevan.",
  },
  meta: { author: "PIXORA team", date: "2026-12-29", minutes: 6 },
  header: {
    tag: "Produce",
    title: "One shoot, a month of content",
    intro: "Good content is planned before the camera comes out. Here is how photos, video and words are made, approved and reused.",
  },
  sections: [
    {
      h2: "Start from the strategy, not the camera",
      p: [
        "Posting whatever happens to be on the table is tiring and uneven. Production works better when every picture has a reason: a customer question it answers or a message it supports.",
        "Our example is hypothetical: a small flower shop in Yerevan run by the owner and one florist. Suppose its main customer is someone ordering a bouquet as a gift, often at short notice, and its promise is a bouquet close to what was shown, delivered at the agreed time.",
        "That customer wants to see what can be ordered, what it costs, when it can arrive and how long it will last. Those four needs become four content pillars.",
        "Production covers photographs, short video and the words around them. All three are planned together, because a lovely picture with no price or delivery time still leaves the customer asking.",
      ],
    },
    {
      h2: "Content pillars",
      p: [
        "A pillar is a subject you return to on purpose. Three to five are enough for a small business. Each gets a share of the posts according to how much it helps the customer decide, not how pleasant it is to photograph.",
        "Before an idea gets a place, ask which customer question it answers and whether the shop can keep supplying material for it every month. If either answer is weak, it is an occasional post rather than a pillar.",
      ],
      chart: "pillars",
      after: [
        "Bouquets take the largest share because people buy what they can picture. Each one is shown with its size and price, and only flowers the shop can actually get that season.",
      ],
    },
    {
      h2: "Plan the shots",
      p: [
        "A shot list states what will be photographed or filmed, in which format and for which pillar. It also lists what must be ready: flowers, vases, wrapping, price cards, a clean table and someone’s hands.",
        "One setup should give several assets. With the light and background already in place, we take the whole bouquet, a close detail, a version with space for text and a few seconds of video. Moving the camera is quick; rebuilding the scene is not.",
      ],
      chart: "assets",
      after: [
        "Twenty assets match twenty posts. A few spare frames are worth taking, since a flower that looks fine on the day may look tired on a large screen. Captions are drafted from the list, so every picture already has its words and facts.",
      ],
    },
    {
      h2: "Run the shoot day",
      p: [
        "Flowers do not wait, so the shoot is booked for the morning a delivery arrives. The hardest and most perishable shots come first. Natural light from a window, one reflector and a tripod are often enough for a shop of this size.",
        "Agree beforehand who does what: one person arranges, one shoots and checks each frame. The first bouquet is reviewed on a larger screen before continuing, so a wrong angle or a colour cast is found at ten o’clock and not the following week.",
      ],
      chart: "shootday",
      after: [
        "Before anyone is filmed, we ask permission and explain where the material will appear. Customers, addresses and the messages on gift cards stay out of the frame unless there is clear consent. Music in videos must be licensed for business use.",
      ],
    },
    {
      h2: "Cut for each channel",
      p: [
        "The same moment needs different shapes. A tall video fills a phone screen; a wide image suits the top of a website. We frame with these crops in mind and keep the subject near the centre, then export each version separately instead of letting a platform cut it.",
      ],
      chart: "formats",
      after: [
        "These are planning formats. Platforms change their specifications, so check the current ones before exporting. Add subtitles to videos with speech, since many people watch without sound, and write a short description of each image for screen readers.",
      ],
    },
    {
      h2: "Spread it over the month",
      p: [
        "A calendar shows what goes out and when, so no one has to invent a post on a busy day. This example has five posts a week, with Wednesday and Sunday free. A smaller team should plan fewer and keep to them.",
      ],
      chart: "calendar",
      after: [
        "Leave room to move things. Before holidays such as 8 March, demand and questions rise, so order deadlines and delivery times are published early. A sold-out flower is removed from the queue, not posted out of habit.",
      ],
    },
    {
      h2: "Edit, approve, publish",
      p: [
        "Editing means choosing first: most frames are not used. Colour is corrected so that a red rose stays the red a customer will receive. Heavy filters that change the flowers break the promise.",
        "Captions lead with the useful fact: the name, size, price, how to order. They are written in the languages customers use, not translated word for word. The owner then reviews the whole batch at once, with one round of corrections, and nothing is published without a yes.",
      ],
      chart: "pipeline",
    },
    {
      h2: "How much time it takes",
      p: [
        "In this example a month of content takes about twenty-two hours of our work and five of the owner’s time. The first month takes longer, because templates, the look of the photos and the way of working are still being settled. More video, more locations or more languages add hours.",
        "The owner’s hours are spent on things only the shop can do: saying what will be in season, preparing the flowers on the day and confirming prices.",
      ],
    },
    {
      h2: "Keep it and use it again",
      p: [
        "Originals and finished files are stored in folders named by date, subject and format, with a copy in a second place. A simple sheet records where each asset was used and until when its price or offer is valid.",
        "At the end of the month we look at which posts led to questions and orders, and use that to adjust the next shot list. A strong bouquet photo can return later as a website image or a holiday reminder. A care video stays useful for a long time. Old prices are never reused without checking.",
      ],
    },
  ],
  charts: {
    pillars: {
      type: "share bar with four segments and a list",
      title: "Four pillars, twenty posts",
      caption: "Each pillar answers a customer question.",
      alt: "Content pillars: bouquets 40 percent, prices and delivery 25, how we make it 20, flower care 15.",
      note: "Illustrative example",
      unit: "posts a month",
      total: 20,
      items: [
        { id: "bouquets", label: "Bouquets to order", share: 40, posts: 8, answers: "What can I send?" },
        { id: "prices", label: "Price and delivery", share: 25, posts: 5, answers: "How much, and when?" },
        { id: "making", label: "How we make it", share: 20, posts: 4, answers: "Can I trust the shop?" },
        { id: "care", label: "Flower care", share: 15, posts: 3, answers: "How do they last?" },
      ],
      highlight: "Bouquets to order",
    },
    assets: {
      type: "one shoot to many assets: rows per setup with photo and video counts",
      title: "What one shoot day gives",
      caption: "Twelve photos and eight short videos.",
      alt: "Four setups give 20 assets: bouquets 8, price and delivery 5, hands at work 4, care tips 3.",
      note: "Illustrative example",
      labels: { photos: "Photos", videos: "Videos", total: "Total" },
      totals: { photos: 12, videos: 8 },
      setups: [
        { label: "Finished bouquets", pillar: "bouquets", shots: ["Whole bouquet", "Close detail", "Slow turn"], photos: 6, videos: 2 },
        { label: "Prices and delivery", pillar: "prices", shots: ["Price cards", "Wrapped order", "Handover"], photos: 4, videos: 1 },
        { label: "Hands at work", pillar: "making", shots: ["Cutting stems", "Tying", "Wrapping"], photos: 1, videos: 3 },
        { label: "Care tips", pillar: "care", shots: ["Fresh water", "Trimming", "Placing the vase"], photos: 1, videos: 2 },
      ],
      highlight: "Finished bouquets",
    },
    shootday: {
      type: "vertical hour-by-hour schedule",
      title: "A six-hour shoot day",
      caption: "Perishable and difficult shots come first.",
      alt: "Shoot day from 9:00 to 15:00: setup, bouquets, prices and delivery, break, hands at work, care tips and backup.",
      note: "Illustrative example",
      blocks: [
        { start: "09:00", end: "10:00", name: "Set up", detail: "Light test, props, shot list", kind: "work" },
        { start: "10:00", end: "11:30", name: "Bouquets", detail: "While flowers are freshest", kind: "work" },
        { start: "11:30", end: "12:30", name: "Prices and delivery", detail: "Cards, wrapping, handover", kind: "work" },
        { start: "12:30", end: "13:00", name: "Break", detail: "Check files, water flowers", kind: "break" },
        { start: "13:00", end: "14:00", name: "Hands at work", detail: "Video of the making", kind: "work" },
        { start: "14:00", end: "15:00", name: "Care and backup", detail: "Care clips, copy all files", kind: "work" },
      ],
      highlight: "Bouquets",
    },
    formats: {
      type: "aspect-ratio frames with channel and length",
      title: "Formats by channel",
      caption: "Our planning formats. Check current platform specifications.",
      alt: "Formats: feed posts 4 to 5, short videos and stories 9 to 16, Telegram 1 to 1, map profile 4 to 3, website banner 16 to 9.",
      note: "Illustrative example",
      items: [
        { channel: "Instagram feed", ratio: "4:5", w: 4, h: 5, kind: "Photo", length: "Still" },
        { channel: "Reels", ratio: "9:16", w: 9, h: 16, kind: "Video", length: "10–30 s" },
        { channel: "Stories", ratio: "9:16", w: 9, h: 16, kind: "Photo or video", length: "5–15 s" },
        { channel: "Telegram", ratio: "1:1", w: 1, h: 1, kind: "Photo", length: "Still" },
        { channel: "Map profile", ratio: "4:3", w: 4, h: 3, kind: "Photo", length: "Still" },
        { channel: "Website banner", ratio: "16:9", w: 16, h: 9, kind: "Photo", length: "Still" },
      ],
      highlight: "Reels",
    },
    calendar: {
      type: "month grid: four weeks by seven days",
      title: "A month at a glance",
      caption: "Twenty posts. Stories and replies are not counted.",
      alt: "Four week calendar with five posts a week: eight bouquet posts, five price and delivery, four making and three care.",
      note: "Illustrative example",
      weekLabel: "Week",
      dayLabels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
      legend: [
        { id: "bouquets", short: "B", label: "Bouquets" },
        { id: "prices", short: "P", label: "Price, delivery" },
        { id: "making", short: "M", label: "Making" },
        { id: "care", short: "C", label: "Care" },
      ],
      weeks: [
        { week: 1, days: ["bouquets", "prices", null, "making", "bouquets", "care", null] },
        { week: 2, days: ["bouquets", "prices", null, "making", "bouquets", "prices", null] },
        { week: 3, days: ["bouquets", "care", null, "making", "bouquets", "prices", null] },
        { week: 4, days: ["bouquets", "prices", null, "making", "bouquets", "care", null] },
      ],
      highlight: "Bouquets",
    },
    pipeline: {
      type: "production pipeline: stages in order with hours",
      title: "Where the hours go each month",
      caption: "Hours for one monthly batch.",
      alt: "Six stages: plan, shoot, select and edit, captions, approval, schedule. 22 hours of our work and 5 of the owner’s.",
      note: "Illustrative example",
      labels: { ourWork: "Our work", owner: "Owner", unit: "h" },
      totals: { ourHours: 22, ownerHours: 5 },
      stages: [
        { name: "Plan", ourHours: 3, ownerHours: 1, output: "Calendar, shot list" },
        { name: "Shoot", ourHours: 6, ownerHours: 3, output: "Raw files" },
        { name: "Select and edit", ourHours: 8, ownerHours: 0, output: "20 finished assets" },
        { name: "Captions", ourHours: 3, ownerHours: 0, output: "Text for each post" },
        { name: "Approval", ourHours: 1, ownerHours: 1, output: "Approved batch" },
        { name: "Schedule", ourHours: 1, ownerHours: 0, output: "Posts queued" },
      ],
      highlight: "Select and edit",
    },
  },
  measure: {
    h2: "What we check before anything is published",
    groups: [
      { stage: "Facts", items: ["Price and size are current", "The flowers are available", "Order and delivery times are right"] },
      { stage: "Rights", items: ["People agreed to appear", "No private names or addresses", "Music and fonts are licensed"] },
      { stage: "Quality", items: ["Colours match the real flowers", "Crop works on a phone", "Text is readable"] },
      { stage: "Words and access", items: ["Each language reads naturally", "Videos with speech have subtitles", "Images have descriptions"] },
    ],
  },
  photos: [
    { after: "Plan the shots", hidden: true, shows: "A printed shot list beside flowers, wrapping paper and a camera on a tripod", alt: "Shot list, flowers and a camera on a work table" },
    { after: "Run the shoot day", hidden: true, shows: "A florist’s hands tying a bouquet by a window, photographed with permission", alt: "Hands tying a bouquet near a window" },
  ],
};
