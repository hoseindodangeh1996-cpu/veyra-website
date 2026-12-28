/** Shape of a visual case story (/blog/<stage>). Article copy is English only, like the blog. */
export type Shot = { src: string; alt: string };
export type CaptionedShot = Shot & { caption: string };

export type Room = { id: string; name: string; free: number; capacity: number };

export type Story = {
  path: string;
  seo: { title: string; description: string };
  meta: { author: string; date: string; minutes: number };
  header: { tag: string; title: string; intro: string };
  lead: { desktop: Shot; phone: Shot; caption: string };
  facts: { term: string; detail: string }[];
  chapter: {
    title: string;
    paragraphs: string[];
    subtitle: string;
    subtext: string;
    image: CaptionedShot;
  };
  floorPlan: {
    title: string;
    text: string;
    corridor: string;
    note: string;
    status: { good: string; limited: string; full: string };
    rooms: Room[];
    defaultRoom: string;
  };
  screens: { title: string; text: string; desktop: Shot; phone: Shot; caption: string };
  showcase: {
    title: string;
    paragraphs: string[];
    link: { label: string; path: string };
    main: CaptionedShot;
    detail: CaptionedShot;
  };
  mosaic: {
    title: string;
    text: string;
    items: (Shot & { title: string; line: string; stack: string; path: string })[];
    extra: { text: string; path: string };
  };
  close: { title: string; text: string; link: { label: string; path: string } };
};
