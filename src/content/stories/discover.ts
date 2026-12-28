/** "Discover" article (/blog/discover): all copy and chart data. English only. Paths are locale-less. */
export type DiscoverChartKey = "plan" | "personas" | "reasons" | "journey" | "competitors" | "positioning";

type ChartText = { type: string; title: string; caption: string; alt: string; note: string; highlight: string };

export type PlanChart = ChartText & { steps: { week: number; name: string; tasks: string[]; output: string }[] };
export type PersonasChart = ChartText & {
  labels: { need: string; trigger: string; objection: string; looks: string };
  cards: { name: string; who: string; need: string; trigger: string; objection: string; looks: string }[];
};
export type ReasonsChart = ChartText & { unit: string; total: number; bars: { label: string; value: number }[] };
export type JourneyChart = ChartText & {
  emotionLabel: string;
  remainingLabel: string;
  /** emotion: 1 (frustrated) to 5 (pleased). remaining: out of 100. */
  stages: { label: string; doing: string; emotion: number; remaining: number; stuck?: string }[];
};
export type CompetitorsChart = ChartText & { corner: string; columns: string[]; rows: { label: string; values: string[] }[] };
export type PositioningChart = ChartText & {
  /** x and y run from 0 to 100. */
  xAxis: { label: string; low: string; high: string };
  yAxis: { label: string; low: string; high: string };
  points: { label: string; x: number; y: number; kind: "competitor" | "today" | "target" }[];
};

export type DiscoverStory = {
  path: string;
  seo: { title: string; description: string };
  meta: { author: string; date: string; minutes: number };
  header: { tag: string; title: string; intro: string };
  sections: { h2: string; p: string[]; chart?: DiscoverChartKey; after?: string[] }[];
  charts: {
    plan: PlanChart;
    personas: PersonasChart;
    reasons: ReasonsChart;
    journey: JourneyChart;
    competitors: CompetitorsChart;
    positioning: PositioningChart;
  };
  measure: { h2: string; groups: { stage: string; items: string[] }[] };
  photos: { after: string; hidden: boolean; shows: string; alt: string; file?: string }[];
};

export const discoverContent: DiscoverStory = {
  path: "/blog/discover",
  seo: {
    title: "Customer and Market Research for Small Businesses | PIXORA",
    description: "Understand who buys and why: personas, customer journey, competitor analysis and positioning, shown on the example of a small clothing shop in Yerevan.",
  },
  meta: { author: "PIXORA team", date: "2026-12-28", minutes: 6 },
  header: {
    tag: "Discover",
    title: "Before we design, we listen",
    intro: "A logo, a website or an advert can only be as good as what you know about the people it is for. This is how we find that out.",
  },
  sections: [
    {
      h2: "Start with a decision, not a survey",
      p: [
        "Research can go on for ever. It stays useful when it serves a decision: what to sell first, whom to speak to, where to be visible, what to fix before spending money.",
        "So the first step is to write that decision down, along with what the owner already believes. “Our customers come for the price” is a belief. It may be right. We treat it as something to check.",
        "Our example is hypothetical: a small women’s clothing shop in a residential part of Yerevan. It sells over the counter and posts new items on Instagram, where people also message about sizes. The owner wants more people to buy for an occasion and come back, but does not know what stops them.",
      ],
    },
    {
      h2: "Collect evidence from more than one place",
      p: [
        "People do not always do what they say. A customer may praise a dress and leave without it. That is why we compare several kinds of evidence and trust a finding more when two or three of them agree.",
        "Sales records show what is bought, when and in which sizes. Messages and comments show what people ask before they decide. Reviews show what they liked or missed. Search suggestions and map data show the words people type, which in Armenia may be Armenian, Russian or English. A visit to the shop shows what no spreadsheet can: what people pick up, what they try on and where they give up.",
      ],
      chart: "plan",
      after: [
        "Where there are no records, we start simple ones. At the shop that means a tally sheet by the till, a count of who walks in and who buys, and one short question at the counter: how did you first hear about us? Suppose 80 customers answer over two weeks and 44 say they walked past, 22 heard from family or friends, and 9 mention Instagram. That is worth knowing before anyone plans a month of posts.",
      ],
    },
    {
      h2: "Read what customers already wrote and did",
      p: [
        "Much of the research is already sitting in the business. Every “Is there a medium?”, “How much?” and “Can I try it first?” is a customer describing what they need, in their own words.",
        "We go through direct messages, comments, reviews and till records with the owner’s permission, and remove names from our notes. We look for the question asked before a purchase, the question after which the chat went quiet, and the item people return for.",
        "Each remark that gives a reason for buying, or for hesitating, gets its own note. Notes that say the same thing are grouped, and the groups are counted. This does not describe a whole city. It shows patterns in this business’s own customers.",
      ],
      chart: "reasons",
      after: [
        "In the example, fit and trying on lead. Price is mentioned, but it is not the main reason. A discount would give away margin to people who came for something else.",
      ],
    },
    {
      h2: "Group customers by need, not only by age",
      p: [
        "“Women aged 25 to 45” does not tell you what to put on a sign. A segment is useful when its members buy for a similar reason, at a similar moment, and can be reached in a similar way.",
        "A persona is a short description of one such group. Each line should come from something read, counted or observed. Invented hobbies and a stock photo add nothing.",
      ],
      chart: "personas",
      after: [
        "The same person can be two of these in one month. What changes is the occasion, so the occasion is what we design for. The shop does not need a separate brand for each. It needs to answer the occasion shopper’s questions without slowing down the regular who drops in.",
      ],
    },
    {
      h2: "Follow the customer’s journey",
      p: [
        "A journey map follows one person with one need, from the moment it appears to the moment they come back. For each stage we note what they do, how it feels and how many are likely to drop away.",
        "The map below follows the occasion shopper. The figures are an estimate to be tested, built from messages, records and time in the shop, and they show where to look first.",
      ],
      chart: "journey",
      after: [
        "The weak point is not the clothes. It is the search for a simple answer: is there my size, what does it cost and can I try it? Posts that show sizes and prices, with a quick reply, may do more here than any advert. That is a hypothesis, and it can be tested with a few posts and a pinned message before anyone builds a website.",
      ],
    },
    {
      h2: "Look at what customers compare you with",
      p: [
        "Your competitors are whatever the customer would choose instead. For an outfit that may be a mass-market chain store, an online marketplace, another Instagram seller, a second-hand shop or something already in the wardrobe.",
        "We visit, browse, message and time the reply. We read their reviews, especially the middle ones, where people say what was good and what was missing. The aim is not to copy. It is to see what is already well served and what is not.",
      ],
      chart: "competitors",
    },
    {
      h2: "Find a place you can honestly hold",
      p: [
        "Positioning is the answer to one question: why should this customer choose you for this occasion? A positioning map helps. Pick two things that matter to buyers, taken from the research, and place each option on them.",
        "An empty corner is not automatically an opportunity. Perhaps nobody wants it, or nobody can deliver it at a price people accept. Check both before moving there.",
      ],
      chart: "positioning",
      after: [
        "For the shop the direction is this: personal help with fit that starts on the phone and ends in the fitting room. The shop already gives the help in person. Answering from a distance does not work well yet, so that comes first.",
      ],
    },
    {
      h2: "Put it on one page",
      p: [
        "Research that stays in a long report is rarely used. We reduce it to a brief that everyone can read in a few minutes: the business decision, the main customer and occasion, the reason to choose you, the biggest obstacle, the proof you can show, and what we will test first.",
        "Facts and assumptions are marked separately. The brief then guides the next steps, such as the message, the design and the channels, and it is updated when real orders tell us something new.",
      ],
    },
  ],
  charts: {
    plan: {
      type: "week-by-week timeline (vertical on phones)",
      title: "Four weeks of research",
      caption: "A small business can start with this. A larger question takes longer.",
      alt: "Four week research plan: owner, records and shop visit, then messages and customer counts, competitor and search review, and a one-page brief.",
      note: "Illustrative example",
      steps: [
        { week: 1, name: "Look inside", tasks: ["Talk with the owner", "Eight weeks of till records", "A day in the shop"], output: "Decision and assumptions" },
        { week: 2, name: "Read", tasks: ["Messages and reviews", "Counter count starts", "Watch the fitting room"], output: "Grouped notes" },
        { week: 3, name: "Look around", tasks: ["Visit four competitors", "Check search and map results", "Counter count ends"], output: "Comparison and map" },
        { week: 4, name: "Decide", tasks: ["Compare the evidence", "Discuss with the owner", "Choose the first tests"], output: "One-page brief" },
      ],
      highlight: "Decide",
    },
    reasons: {
      type: "ranked horizontal bars",
      title: "Why customers choose the shop",
      caption: "From 60 messages, comments and reviews that gave a reason. One could give several.",
      alt: "Ranked bars out of 60: fits well 27, can try it on 21, unlike chain stores 18, fair price 14, help choosing 11, quick reply 8.",
      note: "Illustrative example",
      unit: "of 60 messages",
      total: 60,
      bars: [
        { label: "Fits well", value: 27 },
        { label: "Can try it on", value: 21 },
        { label: "Unlike chain stores", value: 18 },
        { label: "Fair price", value: 14 },
        { label: "Help with choosing", value: 11 },
        { label: "Quick reply", value: 8 },
      ],
      highlight: "Fits well",
    },
    personas: {
      type: "three persona cards",
      title: "Three customers, three moments",
      caption: "Built from messages, till records and time in the shop.",
      alt: "Persona cards for a nearby regular, an occasion shopper and a message buyer, with need, trigger, objection and where they look.",
      note: "Illustrative example",
      labels: { need: "Needs", trigger: "Buys when", objection: "Hesitates because", looks: "Looks" },
      cards: [
        { name: "The nearby regular", who: "Lives or works close by", need: "Something new for every day", trigger: "Passing the shop", objection: "Has seen these items already", looks: "At the shop window" },
        { name: "The occasion shopper", who: "Has an event coming", need: "An outfit that fits well", trigger: "A wedding, birthday or new job", objection: "Unsure about size and price", looks: "Asks friends, then checks Instagram" },
        { name: "The message buyer", who: "Lives across the city", need: "To be sure before travelling", trigger: "A post catches her eye", objection: "Cannot try it on first", looks: "Instagram, then a direct message" },
      ],
      highlight: "The occasion shopper",
    },
    journey: {
      type: "journey map: stages, emotion line and drop-off line",
      title: "The occasion shopper’s journey",
      caption: "Of 100 shoppers who know the shop, how many are still with it at each stage.",
      alt: "Six stage journey. Interest falls most at checking size and price, from 68 to 38 out of 100, and again before a second visit.",
      note: "Illustrative example",
      emotionLabel: "Feeling (1 to 5)",
      remainingLabel: "Still with the shop (of 100)",
      stages: [
        { label: "An event is coming", doing: "Thinks what to wear", emotion: 4, remaining: 100 },
        { label: "Looks for options", doing: "Asks friends, scrolls the phone", emotion: 3, remaining: 68 },
        { label: "Checks size and price", doing: "Sends a message, waits", emotion: 1, remaining: 38, stuck: "No details and slow replies" },
        { label: "Tries it on", doing: "Visits the shop", emotion: 4, remaining: 30 },
        { label: "Buys", doing: "Pays and takes it home", emotion: 5, remaining: 24 },
        { label: "Comes back", doing: "Thinks of the shop next time", emotion: 3, remaining: 11, stuck: "Does not hear about new items" },
      ],
      highlight: "Checks size and price",
    },
    competitors: {
      type: "comparison table (stacked cards on phones)",
      title: "What the shopper can choose instead",
      caption: "Noted from visits, browsing and messages. Levels are relative, not prices.",
      alt: "Table comparing the local clothing shop with a chain store, a marketplace, an Instagram seller and a second-hand shop on six points.",
      note: "Illustrative example",
      corner: "What matters",
      columns: ["Local shop", "Chain store", "Marketplace", "Instagram seller", "Second-hand"],
      rows: [
        { label: "Price level", values: ["Medium", "Medium", "Low", "Medium", "Low"] },
        { label: "Try before paying", values: ["Yes", "Yes", "No", "Sometimes", "Yes"] },
        { label: "Help with fit", values: ["Personal", "Limited", "Size chart", "By message", "Little"] },
        { label: "Order from the phone", values: ["By message", "Website or app", "Website or app", "By message", "Rarely"] },
        { label: "Prices visible online", values: ["Rarely", "Yes", "Yes", "Sometimes", "Rarely"] },
        { label: "Best for", values: ["An outfit that fits", "Everyday basics", "Wide, cheap choice", "New styles", "One-off finds"] },
      ],
      highlight: "column: Local shop",
    },
    positioning: {
      type: "perceptual map, scatter on two axes, with an arrow from today to target",
      title: "Where the shop can stand apart",
      caption: "Placement is a judgement from the research, not a measurement.",
      alt: "Map of help with fit against ease of buying by phone. The shop helps well in person but is hard to buy from by phone; the target is to improve the second.",
      note: "Illustrative example",
      xAxis: { label: "Help with fit", low: "Little", high: "Personal" },
      yAxis: { label: "Buying by phone", low: "Hard", high: "Easy" },
      points: [
        { label: "Second-hand", x: 22, y: 14, kind: "competitor" },
        { label: "Chain store", x: 30, y: 66, kind: "competitor" },
        { label: "Marketplace", x: 8, y: 90, kind: "competitor" },
        { label: "Instagram sellers", x: 52, y: 50, kind: "competitor" },
        { label: "Local shop today", x: 80, y: 28, kind: "today" },
        { label: "Local shop goal", x: 80, y: 80, kind: "target" },
      ],
      highlight: "Local shop goal",
    },
  },
  measure: {
    h2: "Questions we ask in the first week",
    groups: [
      { stage: "The business", items: ["What decision do you need to make?", "Which items leave a margin?", "How much more could you stock or sell?"] },
      { stage: "The customers", items: ["Who buys most often?", "What happens just before they buy?", "What do they ask again and again?"] },
      { stage: "The market", items: ["What would they choose instead?", "Which chats end without a sale?", "What do others do better?"] },
      { stage: "The evidence", items: ["What is written down today?", "What do reviews and messages say?", "Which beliefs have never been checked?"] },
    ],
  },
  photos: [
    { after: "Read what customers already wrote and did", hidden: true, shows: "Customer questions grouped as notes on a wall, with names removed", alt: "Research notes grouped on a wall" },
    { after: "Look at what customers compare you with", hidden: true, shows: "A clothing rail and fitting room in a small shop, taken during a visit", alt: "Clothes on a rail in a small shop" },
  ],
};
