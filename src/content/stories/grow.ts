/** "Grow" article (/blog/grow): all copy and chart data. English only, like the blog. Paths are locale-less. */
export type ChartKey = "swot" | "roadmap" | "funnel" | "directions" | "channels" | "orders";
export type Quadrant = "top-left" | "top-right" | "bottom-left" | "bottom-right";

type ChartText = { type: string; title: string; caption: string; alt: string; note: string; highlight: string };

export type SwotChart = ChartText & { cells: { pos: Quadrant; label: string; items: string[] }[] };
export type RoadmapChart = ChartText & { steps: { from: number; to: number; name: string; goal: string; gate: string }[] };
export type FunnelChart = ChartText & { unit: string; stages: { label: string; value: number }[] };
export type DirectionsChart = ChartText & { xAxis: string[]; yAxis: string[]; cells: { pos: Quadrant; label: string; text: string; risk: string }[] };
export type ChannelsChart = ChartText & { legend: Record<1 | 2 | 3, string>; columns: string[]; rows: { label: string; values: number[] }[] };
export type OrdersChart = ChartText & { xAxis: string; yAxis: string; series: string[]; data: { x: string; repeat: number; first: number }[] };

/** Optional photo slot: rendered only once `file` (a /public path) is set. */
export type PhotoSlot = { after: string; hidden: boolean; shows: string; alt: string; file?: string };

export type GrowStory = {
  path: string;
  seo: { title: string; description: string };
  meta: { author: string; date: string; minutes: number };
  header: { tag: string; title: string; intro: string };
  sections: { h2: string; p: string[]; chart?: ChartKey; after?: string[] }[];
  charts: { swot: SwotChart; roadmap: RoadmapChart; funnel: FunnelChart; directions: DirectionsChart; channels: ChannelsChart; orders: OrdersChart };
  measure: { h2: string; groups: { stage: string; items: string[] }[] };
  photos: PhotoSlot[];
};

export const growStory: GrowStory = {
  path: "/blog/grow",
  seo: {
    title: "Business Growth Strategy for Small Businesses | PIXORA",
    description: "How to analyse a small business and plan its growth in Armenia: SWOT, roadmap, funnel and channel choices, with a worked sports nutrition example.",
  },
  meta: { author: "PIXORA team", date: "2026-12-28", minutes: 6 },
  header: {
    tag: "Grow",
    title: "Growth starts with a clear picture",
    intro: "Before choosing an advert or an app, we look at how the business earns, where it loses people and what it can handle next.",
  },
  sections: [
    {
      h2: "Read the business before changing it",
      p: [
        "Two shops with the same product can need opposite plans. One has loyal buyers and no new ones. The other gets many first visits and few returns.",
        "So we start with plain questions. Who buys, and why from you? How do they find you? What happens after the first order? Which product leaves a margin? What would break if orders doubled?",
        "The answers come from sales records, messages, conversations with customers and a look at competitors. Where there are no records, we start keeping them.",
      ],
    },
    {
      h2: "Strengths and weaknesses on one page",
      p: [
        "A SWOT matrix separates what you control (strengths, weaknesses) from what happens around you (opportunities, threats). It is only useful when each line is specific. “Good quality” says little. “Delivers to a gym the same day” can be checked.",
        "Our example is hypothetical: a small seller of protein powder in Yerevan that already supplies three gyms. We will follow it through the rest of this article.",
      ],
      chart: "swot",
    },
    {
      h2: "Turn the matrix into choices",
      p: [
        "A filled matrix is not yet a plan. For this seller we would use same-day delivery to win nearby gyms, and fix reordering before looking for many more of them. Price competition from large shops is a threat we would not answer with discounts. We would answer it with service: stock on time, samples and clear advice.",
      ],
    },
    {
      h2: "The path, stage by stage",
      p: [
        "Growth has an order. Promotion before reliable supply brings orders you cannot fill. Each stage below has one goal and one condition for moving on. The months are a guide; the condition decides.",
      ],
      chart: "roadmap",
      after: [
        "In the first stage the seller lists nearby gyms, talks to the three current partners and learns what sells. Next comes a trial with a few more gyms: a small shelf or order card, samples for trainers and one agreed delivery day.",
        "Then the routine is written down: reorder reminders, a stock sheet and a simple offer for gym members. Only when gyms reorder without being chased does the seller add districts or products.",
        "Product claims matter here. Say only what the label and the manufacturer support, and leave health advice to qualified people.",
      ],
    },
    {
      h2: "Find where people drop out",
      p: [
        "A funnel counts how many move from one step to the next. It shows which step to repair. If many gyms take samples but few order, more contacts will not help. Look at the price, the minimum order or who makes the decision.",
      ],
      chart: "funnel",
    },
    {
      h2: "Four ways to grow a market",
      p: [
        "There are only a few directions: sell more to the buyers you have, take your products to new buyers, offer new products to current buyers, or do both new at once. This is known as the Ansoff matrix. Risk rises as you move away from what you already know.",
      ],
      chart: "directions",
    },
    {
      h2: "Digital marketing: choose channels by how people buy",
      p: [
        "Start from the moment of need. Someone looking for coffee nearby opens a map. A company looking for a supplier searches, compares and calls. A gym member asks a trainer.",
        "Then choose one main channel and one or two that support it, and run them well. A neglected profile on five platforms does less than a current one on two.",
        "In Armenia, Instagram and Telegram are common places to ask about and order from local businesses. Many customers move between Armenian, Russian and English, so decide which languages your prices, menu and replies need.",
      ],
      chart: "channels",
    },
    {
      h2: "How different businesses should present themselves",
      p: [
        "A café is chosen quickly. Show the room, the menu with prices, opening hours and the exact location. Keep photos recent.",
        "A sports nutrition shop depends on trust. Show sealed products, brands, flavours in stock, expiry information and how to reorder.",
        "A B2B workshop is judged on capability. Show the equipment, finished work, materials, sizes you can handle and how to request a quote.",
        "A local service is judged on reliability. Say which areas you cover, what a visit includes, how price is estimated and when you reply.",
      ],
    },
    {
      h2: "Watch the right curve",
      p: [
        "Follower counts can rise while sales stay flat. For the protein seller, the better sign is the split between first orders and repeat orders. Growth that lasts shows up in the repeat part.",
      ],
      chart: "orders",
      after: [
        "We review the numbers every month and keep, change or stop each activity. A plan that never changes is usually not being measured.",
      ],
    },
  ],
  charts: {
    swot: {
      type: "2x2 matrix",
      title: "SWOT: a protein powder seller supplying gyms",
      caption: "Top row is inside the business, bottom row is outside it.",
      alt: "Two by two grid listing strengths, weaknesses, opportunities and threats of a hypothetical protein powder seller.",
      note: "Illustrative example",
      cells: [
        { pos: "top-left", label: "Strengths", items: ["Same-day delivery nearby", "Owner knows the products well", "Three gyms already buy"] },
        { pos: "top-right", label: "Weaknesses", items: ["Orders tracked from memory", "No clear online catalogue", "Little cash for large stock"] },
        { pos: "bottom-left", label: "Opportunities", items: ["Gyms without a supplier", "Trainers who advise members", "Reorders by Telegram"] },
        { pos: "bottom-right", label: "Threats", items: ["Cheaper large shops", "Delayed imports", "Doubts about fake products"] },
      ],
      highlight: "Strengths and Weaknesses",
    },
    roadmap: {
      type: "horizontal step roadmap on a 12-month axis (vertical on phones)",
      title: "Twelve months, four stages",
      caption: "Move on when the condition is met, not when the calendar says so.",
      alt: "Roadmap with four stages over twelve months: understand, test, repeat and expand.",
      note: "Illustrative example",
      steps: [
        { from: 1, to: 2, name: "Understand", goal: "Know buyers, margins and nearby gyms", gate: "Orders and costs recorded" },
        { from: 3, to: 4, name: "Test", goal: "5 partner gyms", gate: "Most trial gyms reorder" },
        { from: 5, to: 8, name: "Repeat", goal: "12 partner gyms", gate: "Delivery and reorders run on a routine" },
        { from: 9, to: 12, name: "Expand", goal: "18 partner gyms", gate: "Margin holds as volume grows" },
      ],
      highlight: "Repeat",
    },
    funnel: {
      type: "horizontal funnel",
      title: "From a list of gyms to repeat buyers",
      caption: "New gyms, months 3 to 12. The three existing partners are not counted.",
      alt: "Funnel: 60 gyms listed, 45 contacted, 28 tried samples, 15 placed a first order, 11 reordered.",
      note: "Illustrative example",
      unit: "gyms",
      stages: [
        { label: "Listed", value: 60 },
        { label: "Contacted", value: 45 },
        { label: "Tried samples", value: 28 },
        { label: "First order", value: 15 },
        { label: "Reordered", value: 11 },
      ],
      highlight: "First order",
    },
    directions: {
      type: "2x2 matrix with axes",
      title: "Where the next sales can come from",
      caption: "Start in the lower-risk corner.",
      alt: "Growth matrix: current and new products against current and new customers, with a protein seller example in each square.",
      note: "Illustrative example",
      xAxis: ["Current products", "New products"],
      yAxis: ["Current customers (top)", "New customers (bottom)"],
      cells: [
        { pos: "top-left", label: "Sell more", text: "Reorder reminders for partner gyms", risk: "Lowest risk" },
        { pos: "top-right", label: "Add products", text: "Shakers and snacks for the same gyms", risk: "Medium risk" },
        { pos: "bottom-left", label: "Reach new buyers", text: "Gyms in other districts, sports clubs", risk: "Medium risk" },
        { pos: "bottom-right", label: "Diversify", text: "A new line for a new audience", risk: "Highest risk" },
      ],
      highlight: "Sell more",
    },
    channels: {
      type: "dot matrix (rows = channels, columns = business types)",
      title: "Which channels fit which business",
      caption: "Our starting view. Real data from your business can change it.",
      alt: "Table rating six marketing channels as main, support or optional for a café, a sports nutrition shop, a B2B workshop and a local service.",
      note: "Illustrative example",
      legend: { 3: "Main (filled dot)", 2: "Support (half dot)", 1: "Optional (empty dot)" },
      columns: ["Café", "Sports nutrition", "B2B workshop", "Local service"],
      rows: [
        { label: "Google Maps profile", values: [3, 2, 2, 3] },
        { label: "Website and search", values: [1, 2, 3, 2] },
        { label: "Instagram", values: [3, 2, 1, 1] },
        { label: "Telegram and messages", values: [1, 3, 2, 2] },
        { label: "Visits and calls", values: [1, 3, 3, 1] },
        { label: "Partners and referrals", values: [2, 3, 2, 3] },
      ],
      highlight: "column: Sports nutrition",
    },
    orders: {
      type: "stacked vertical bars",
      title: "Gym orders per month: first and repeat",
      caption: "Every second month is shown.",
      alt: "Stacked bars showing monthly gym orders rising from 6 in month 2 to 30 in month 12, mostly repeat orders.",
      note: "Illustrative example",
      xAxis: "Month",
      yAxis: "Orders per month (0 to 35, step 5)",
      series: ["Repeat orders", "First orders"],
      data: [
        { x: "2", repeat: 6, first: 0 },
        { x: "4", repeat: 8, first: 2 },
        { x: "6", repeat: 13, first: 2 },
        { x: "8", repeat: 19, first: 2 },
        { x: "10", repeat: 24, first: 2 },
        { x: "12", repeat: 29, first: 1 },
      ],
      highlight: "Repeat orders",
    },
  },
  measure: {
    h2: "What to measure at each stage",
    groups: [
      { stage: "Understand", items: ["Margin per product", "Orders per gym per month", "Where each buyer heard of you"] },
      { stage: "Test", items: ["Samples that become first orders", "First orders that become second orders", "Delivery problems"] },
      { stage: "Repeat", items: ["Share of repeat orders", "Days between reorders", "Out-of-stock days"] },
      { stage: "Expand", items: ["Cost to win a new gym", "Margin after delivery costs", "Late payments"] },
    ],
  },
  photos: [
    { after: "Read the business before changing it", hidden: true, shows: "Hands and notes on a table or whiteboard during a real business analysis session", alt: "Notes and a sketched business plan on a table" },
    { after: "The path, stage by stage", hidden: true, shows: "Protein tubs on a small shelf or counter inside a gym", alt: "Protein powder on a shelf in a gym" },
  ],
};
