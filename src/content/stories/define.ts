/** "Define" article (/blog/define): all copy and chart data. English only. Paths are locale-less. */
export type DefineChartKey = "plan" | "canvas" | "statement" | "personality" | "hierarchy" | "priorities";

type ChartText = { type: string; title: string; caption: string; alt: string; note: string; highlight: string };

/** Vertical timeline. ownerHours = time together with the owner; ourHours = our preparation and writing. */
export type PlanChart = ChartText & {
  labels: { week: string; withOwner: string; ourWork: string; output: string };
  totals: { ownerHours: number; ourHours: number };
  steps: { week: number; name: string; ownerHours: number; ourHours: number; tasks: string[]; output: string }[];
};
/** Value proposition canvas: each row pairs a customer side with the offer side that answers it. */
export type CanvasChart = ChartText & {
  customerLabel: string;
  offerLabel: string;
  rows: { customerTitle: string; customer: string[]; offerTitle: string; offer: string[] }[];
};
/** Fill-in sentence, one line per slot: lead word(s) + blank name + filled example. */
export type StatementChart = ChartText & { slots: { lead: string; blank: string; filled: string }[] };
/** sliders.value: 0 = fully the left word, 100 = fully the right word. */
export type PersonalityChart = ChartText & {
  sliders: { left: string; right: string; value: number }[];
  pairLabels: { are: string; not: string };
  pairs: { are: string; not: string }[];
};
/** Pyramid: main message on top, three supporting messages, proof under each. */
export type HierarchyChart = ChartText & {
  labels: { main: string; support: string; proof: string };
  main: string;
  supports: { message: string; proof: string }[];
};
/** 2x2 scatter. effort and impact run 0 to 10; the quadrant split is at 5. Show the number on the dot, the label in a list. */
export type PrioritiesChart = ChartText & {
  xAxis: { label: string; low: string; high: string };
  yAxis: { label: string; low: string; high: string };
  quadrants: { pos: "top-left" | "top-right" | "bottom-left" | "bottom-right"; label: string }[];
  items: { n: number; label: string; effort: number; impact: number; decision: "Now" | "Later" | "Drop" }[];
};

export type DefineStory = {
  path: string;
  seo: { title: string; description: string };
  meta: { author: string; date: string; minutes: number };
  header: { tag: string; title: string; intro: string };
  sections: { h2: string; p: string[]; chart?: DefineChartKey; after?: string[] }[];
  charts: {
    plan: PlanChart;
    canvas: CanvasChart;
    statement: StatementChart;
    personality: PersonalityChart;
    hierarchy: HierarchyChart;
    priorities: PrioritiesChart;
  };
  measure: { h2: string; groups: { stage: string; items: string[] }[] };
  photos: { after: string; hidden: boolean; shows: string; alt: string; file?: string }[];
};

export const defineContent: DefineStory = {
  path: "/blog/define",
  seo: {
    title: "Brand Strategy and Positioning for Small Businesses | PIXORA",
    description: "How to choose a main customer, write a value proposition and positioning statement, and set priorities, using a home cake maker in Yerevan as the example.",
  },
  meta: { author: "PIXORA team", date: "2026-12-28", minutes: 6 },
  header: {
    tag: "Define",
    title: "From findings to direction",
    intro: "Research tells you what is happening. Define decides what you will do about it: whom to serve first, what to promise, how to say it and what to leave alone.",
  },
  sections: [
    {
      h2: "A strategy is a set of choices",
      p: [
        "A business can leave research with a long list of true things and still not know what to do on Monday. Define turns that list into a few decisions that the owner agrees with and can act on. Design starts after that, because a designer cannot draw “good quality for everyone”.",
        "Our example is hypothetical: a woman in Yerevan who bakes cakes to order in her home kitchen, with a relative who helps with delivery. Orders arrive by Instagram and phone. She can make about eight custom cakes a week without cutting corners.",
        "Suppose the research showed this. Of her last 60 orders, 31 were for children’s birthdays, 14 for adult birthdays, 9 for weddings and engagements and 6 for offices. Messages often go back and forth about size, price, theme and date before anything is agreed. Those findings are the raw material.",
      ],
    },
    {
      h2: "How much time it takes",
      p: [
        "For a business of this size we plan three weeks and four working sessions with the owner, eight and a half hours together in all. Between sessions we spend about sixteen hours preparing, comparing and writing. A business with several branches, products or partners usually needs longer.",
        "The owner’s time matters as much as ours. She knows what an order really costs in hours, which jobs she dreads and what she wants the business to be in two years. If someone else helps run it, that person joins too.",
      ],
      chart: "plan",
      after: [
        "Each session ends with something written. Between sessions the owner has a small task, such as timing how long three different cakes take or listing the requests she turned down. A decision made on a guess about cost is only a guess with a signature on it.",
      ],
    },
    {
      h2: "Choose the main customer and occasion",
      p: [
        "“Anyone who likes cake” cannot guide a single sentence. We compare the occasions the business already serves and ask four questions of each. How often does it happen? Does it leave a fair margin for the hours? Can she deliver it well every time? Does she want more of it?",
        "Children’s birthdays do well on all four in this example: they are the largest group, the sizes are manageable, the themes repeat enough to plan and the same family comes back next year. Weddings pay more per order, but one large cake can take most of a week and a mistake cannot be undone.",
        "So the main customer is a parent in Yerevan ordering a birthday cake for their child. This does not mean refusing anyone else. It means that when two things compete for time or space, this customer’s need wins.",
      ],
    },
    {
      h2: "Say what you offer, for whom and why you",
      p: [
        "A value proposition answers three things in ordinary words: what you offer, who it is for and why they should pick you over what they would otherwise do. The canvas below puts the parent on one side and the offer on the other. The parent has a job to get done, worries that get in the way and a result they hope for.",
        "Every part of the offer should answer something on the customer’s side. If a feature answers nothing, it may be pleasant to make but it is not a reason to buy. If a worry has no answer, that is the next thing to fix.",
      ],
      chart: "canvas",
      after: [
        "Read across the rows. The offer is more than sponge and cream. It includes a clear price before payment, a written record of what was agreed and a delivery time the parent can plan around. Much of the value sits in removing uncertainty.",
      ],
    },
    {
      h2: "Write the positioning statement",
      p: [
        "A positioning statement is an internal sentence, not an advert. It keeps everyone who writes, designs or answers messages pointing the same way. It names the customer, the need, the category, the main benefit, the alternative and the reason to believe you.",
      ],
      chart: "statement",
      after: [
        "Test it in three ways. Could a competitor say the same sentence? Then the difference is too vague. Can she show the proof today? If not, either build it first or leave the claim out. Would she still be happy if this brought her twice as many of these orders? If not, the choice is wrong.",
      ],
    },
    {
      h2: "Build the brand platform",
      p: [
        "The platform holds what should stay steady while campaigns and posts change. The purpose is why the business exists beyond the sale: here, to let parents enjoy the party without worrying about the cake. The promise is what a customer can expect every time: the cake you agreed, ready when you agreed.",
        "Proof points are the things that make the promise believable: photographs of her own cakes, a written list of ingredients and allergens, and a confirmation message with the date, size and price. A home kitchen that handles nuts should not call a cake nut-free. Promise only what can be kept.",
        "Voice is how the business sounds. Words like “friendly” mean different things to different people, so we set each quality on a scale and then add a boundary to it.",
      ],
      chart: "personality",
      after: [
        "The “we are not” side does much of the work. A reply can be warm without baby talk, and precise without sounding like a contract. “Lovely idea! For 12 children I suggest the two-kilo size” is both. Write a few real replies in this voice, in the languages customers use, and keep them where orders are answered.",
      ],
    },
    {
      h2: "Put the messages in order",
      p: [
        "If everything is said at once, nothing is heard. A message hierarchy has one main message, three messages that support it and proof under each. The main message leads the profile, the menu and the first line of a reply. The supporting messages answer the next questions a parent asks.",
      ],
      chart: "hierarchy",
      after: [
        "This is meaning, not final wording. The words are written properly in Armenian, Russian or English as needed, not translated line by line. Before using a proof point, make sure it exists. “Confirmed in writing” means every order gets that message, including on a busy Friday.",
      ],
    },
    {
      h2: "Decide what to do first and what to drop",
      p: [
        "Ideas are cheap and weeks are not. We list the possible actions and score each for effort and likely effect on the chosen customer. The scores are judgements made with the owner, so we note the reason beside each one.",
      ],
      chart: "priorities",
      after: [
        "Start with what is easy and matters: the order message, the price list and photographs of her own work. The box sticker can wait for a quiet week. A website with online ordering may be useful later, once sizes and prices have settled. A wedding cake line is dropped for now, because it would take hours away from the orders she has chosen to do well.",
        "Dropping something is a decision with a review date, not a verdict for ever. We suggest looking again after three months of orders.",
      ],
    },
    {
      h2: "Finish with one page and a signature",
      p: [
        "The result is a single page: the business goal, the main customer and occasion, the value proposition, the positioning statement, the promise and voice, the messages with their proof, the first actions and what is out of scope. Open assumptions are marked as such, each with a way to check it.",
        "The owner reads it aloud, changes what does not sound true and signs off the decisions. From then on, a logo, a photograph or a page layout is judged against this sheet rather than against personal taste. That is what the design stage receives.",
      ],
    },
  ],
  charts: {
    plan: {
      type: "session timeline (vertical), with hours per session",
      title: "Three weeks, four sessions",
      caption: "A plan for one small business. Larger ones usually need longer.",
      alt: "Four sessions over three weeks: findings and goal, customer and offer, message and voice, priorities and sign-off. 8.5 hours with the owner and 16 hours of preparation.",
      note: "Illustrative example",
      labels: { week: "Week", withOwner: "With owner", ourWork: "Our work", output: "Result" },
      totals: { ownerHours: 8.5, ourHours: 16 },
      steps: [
        { week: 1, name: "Findings and goal", ownerHours: 2.5, ourHours: 4, tasks: ["Review the findings", "Set a one-year goal", "Check weekly capacity"], output: "Goal and limits" },
        { week: 2, name: "Customer and offer", ownerHours: 2.5, ourHours: 5, tasks: ["Compare occasions", "Fill in the value canvas", "Test the reasons to choose"], output: "Main customer and offer" },
        { week: 2, name: "Message and voice", ownerHours: 2, ourHours: 5, tasks: ["Draft the positioning", "Set the voice", "Order the messages"], output: "Draft platform" },
        { week: 3, name: "Priorities and sign-off", ownerHours: 1.5, ourHours: 2, tasks: ["Score the actions", "Agree what to drop", "Sign the page"], output: "One-page strategy" },
      ],
      highlight: "Customer and offer",
    },
    canvas: {
      type: "value proposition canvas: customer column against offer column, three paired rows",
      title: "The parent and the offer",
      caption: "Each part of the offer answers something on the customer’s side.",
      alt: "Value proposition canvas pairing a parent’s job, worries and hopes with what the cake maker offers for each.",
      note: "Illustrative example",
      customerLabel: "Parent",
      offerLabel: "Cake maker",
      rows: [
        { customerTitle: "Job", customer: ["Cake for a child’s party", "Match the theme", "Feed all the guests"], offerTitle: "Offer", offer: ["Custom birthday cakes", "Themes from a photo or idea", "Size guide by guest count"] },
        { customerTitle: "Worries", customer: ["Unknown final price", "Late or forgotten order", "Allergies"], offerTitle: "Eases worries", offer: ["Price before payment", "Written confirmation", "Ingredient list"] },
        { customerTitle: "Hopes", customer: ["A happy child", "Good taste, not only looks", "Less to organise"], offerTitle: "Adds value", offer: ["The child’s name and theme", "Flavours explained simply", "Agreed delivery time"] },
      ],
      highlight: "Worries",
    },
    statement: {
      type: "fill-in sentence builder, one slot per line",
      title: "The positioning statement",
      caption: "The left words stay; the highlighted words are the choices.",
      alt: "Positioning statement: for parents in Yerevan planning a child’s birthday, this home bakery makes custom party cakes agreed in writing and ready on time, unlike a ready-made shop cake.",
      note: "Illustrative example",
      slots: [
        { lead: "For", blank: "customer", filled: "parents in Yerevan" },
        { lead: "who", blank: "need", filled: "want a child’s party to go well" },
        { lead: "we are a", blank: "category", filled: "home bakery for party cakes" },
        { lead: "that", blank: "benefit", filled: "makes their theme, ready on time" },
        { lead: "Unlike", blank: "alternative", filled: "a ready-made shop cake," },
        { lead: "we", blank: "proof", filled: "agree design, size and price in writing" },
      ],
      highlight: "benefit",
    },
    personality: {
      type: "personality sliders followed by “we are / we are not” pairs",
      title: "How the bakery sounds",
      caption: "A dot shows where the voice sits between two qualities.",
      alt: "Voice scales leaning friendly, playful, everyday and plain-spoken, with five pairs such as warm but not childish.",
      note: "Illustrative example",
      sliders: [
        { left: "Formal", right: "Friendly", value: 80 },
        { left: "Serious", right: "Playful", value: 70 },
        { left: "Luxury", right: "Everyday", value: 65 },
        { left: "Classic", right: "Inventive", value: 55 },
        { left: "Plain", right: "Flowery", value: 25 },
      ],
      pairLabels: { are: "We are", not: "We are not" },
      pairs: [
        { are: "Warm", not: "Childish" },
        { are: "Playful", not: "Chaotic" },
        { are: "Precise", not: "Stiff" },
        { are: "Honest", not: "Apologetic" },
        { are: "Proud of the craft", not: "Boastful" },
      ],
      highlight: "Warm",
    },
    hierarchy: {
      type: "message pyramid: one main message, three supports, proof under each",
      title: "One message, three reasons",
      caption: "Read from the top. Each reason has something to show.",
      alt: "Pyramid: the party cake you pictured, ready on the day; supported by made to your theme, clear before you pay and planned around your date.",
      note: "Illustrative example",
      labels: { main: "Main message", support: "Supporting message", proof: "Proof" },
      main: "The party cake you pictured, ready on the day",
      supports: [
        { message: "Made to your theme", proof: "Photos of her own cakes" },
        { message: "Clear before you pay", proof: "Size, price and ingredients in writing" },
        { message: "Planned around your date", proof: "Confirmed time; 8 cakes a week at most" },
      ],
      highlight: "The party cake you pictured, ready on the day",
    },
    priorities: {
      type: "effort/impact 2x2 with numbered dots and a list below",
      title: "What to do first",
      caption: "Scores are judgements from the session, not measurements.",
      alt: "Effort and impact matrix: order message, price list and photos come first; box sticker and website later; wedding cake line dropped.",
      note: "Illustrative example",
      xAxis: { label: "Effort", low: "Low", high: "High" },
      yAxis: { label: "Impact", low: "Low", high: "High" },
      quadrants: [
        { pos: "top-left", label: "Do first" },
        { pos: "top-right", label: "Plan later" },
        { pos: "bottom-left", label: "If time allows" },
        { pos: "bottom-right", label: "Drop" },
      ],
      items: [
        { n: 1, label: "One order message", effort: 2, impact: 8, decision: "Now" },
        { n: 2, label: "Price-from list", effort: 3, impact: 9, decision: "Now" },
        { n: 3, label: "Own cake photos", effort: 4, impact: 7, decision: "Now" },
        { n: 4, label: "Box sticker", effort: 2, impact: 3, decision: "Later" },
        { n: 5, label: "Online ordering site", effort: 8, impact: 6, decision: "Later" },
        { n: 6, label: "Wedding cake line", effort: 9, impact: 3, decision: "Drop" },
      ],
      highlight: "Do first",
    },
  },
  measure: {
    h2: "Decisions signed off at the end of Define",
    groups: [
      { stage: "Focus", items: ["The one-year business goal", "The main customer and occasion", "What the business will not do for now"] },
      { stage: "Offer", items: ["The value proposition", "The positioning statement", "Orders per week the offer is built for"] },
      { stage: "Brand", items: ["Purpose and promise", "Voice and its limits", "Main message, supports and proof"] },
      { stage: "Action", items: ["The first three actions", "Who does each, and by when", "When to review the choices"] },
    ],
  },
  photos: [
    { after: "How much time it takes", hidden: true, shows: "A working session: hands, sticky notes and a printed findings sheet on a table", alt: "Notes and printed pages on a table during a planning session" },
    { after: "Build the brand platform", hidden: true, shows: "A home kitchen counter with a decorated birthday cake beside a written order note", alt: "A decorated cake and an order note on a kitchen counter" },
  ],
};
