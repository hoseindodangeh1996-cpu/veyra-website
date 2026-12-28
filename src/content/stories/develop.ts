import { asset } from "@/lib/asset";
import type { Story } from "./types";

const img = (path: string, alt: string) => ({ src: asset(`/work/${path}.webp`), alt });

/** "Develop" case story: all copy, images and demo room data. Paths are locale-less. */
export const developStory: Story = {
  path: "/blog/develop",
  seo: {
    title: "Websites We Develop: a Visual Case Story | PIXORA",
    description: "A hostel concept with a floor plan you can try, a right-to-left client site and our own web apps: how PIXORA builds for the web.",
  },
  meta: { author: "PIXORA team", date: "2026-12-28", minutes: 3 },
  header: {
    tag: "Develop",
    title: "Websites that answer the next question",
    intro: "A visitor wants to know what it costs, whether there is room, and how to reach you. Here is how we build for that, shown on real screens.",
  },
  lead: {
    desktop: img("develop/hostel-home", "Concept homepage for Eilat Travel Hostel with a large serif name and a line drawing of a bunk bed"),
    phone: img("develop/hostel-m-home", "The same homepage on a phone, with two full-width buttons"),
    caption: "Eilat Travel Hostel. Website concept, not a client project.",
  },
  facts: [
    { term: "Project", detail: "Eilat Travel Hostel, Yerevan" },
    { term: "Type", detail: "Concept" },
    { term: "Built with", detail: "HTML, CSS, JavaScript" },
    { term: "Includes", detail: "Prices, floor plan, WhatsApp button, phone layout" },
  ],
  chapter: {
    title: "Start with the questions",
    paragraphs: [
      "A hostel guest rarely reads a website from top to bottom. They arrive with three questions: how much is a bed, is one free, and how do I ask? We planned this concept around those three.",
      "The first screen names the place and the city, then offers two actions: contact the hostel, or see which rooms have space. Large serif type and a simple bunk bed drawing give a small hostel its own character.",
    ],
    subtitle: "Prices you can read at a glance",
    subtext: "Two cards, one for a night and one for a month, with the unit written under each number. The prices shown are demo values.",
    image: {
      ...img("develop/hostel-prices", "Two price cards: a daily bed at 15 dollars and a monthly bed at 250 dollars, demo values"),
      caption: "Daily and monthly beds, side by side. Demo prices.",
    },
  },
  floorPlan: {
    title: "Try the floor plan",
    text: "Instead of a list of room types, the site shows the building. Pick a room to see its free beds. Below is a lighter version of that plan, redrawn for this article with the same demo data.",
    corridor: "Corridor",
    note: "Demo availability, not live data. On the concept site each room also has a contact button, ready for a WhatsApp number.",
    status: { good: "Good availability", limited: "Limited", full: "Full" },
    rooms: [
      { id: "01", name: "Room 01", free: 2, capacity: 6 },
      { id: "02", name: "Room 02", free: 4, capacity: 4 },
      { id: "03", name: "Room 03", free: 1, capacity: 4 },
      { id: "04", name: "Room 04", free: 3, capacity: 6 },
      { id: "05", name: "Room 05", free: 0, capacity: 4 },
      { id: "06", name: "Room 06", free: 2, capacity: 4 },
    ],
    defaultRoom: "02",
  },
  screens: {
    title: "The same plan on a phone",
    text: "On a narrow screen the plan keeps its shape. Visitors swipe to move across the floor and tap a room for details, so nothing shrinks into unreadable labels.",
    desktop: img("develop/hostel-rooms", "Concept site floor plan with six rooms coloured by availability, beside a selected room panel"),
    phone: img("develop/hostel-m-rooms", "Floor plan on a phone, showing four of the six rooms with free bed counts"),
    caption: "Rooms section, desktop and phone.",
  },
  showcase: {
    title: "A workshop, right to left",
    paragraphs: [
      "Seyed Color is a powder-coating workshop. Its website is in Persian, so the whole layout runs from right to left, with the workshop's own photographs of the oven, the spraying and the finished parts.",
      "Behind it sits a local content pipeline that drafts articles for search. A person reviews and approves them before they go out.",
    ],
    link: { label: "Read about the project", path: "/work/seyed-color" },
    main: { ...img("develop/seyed-home", "Seyed Color homepage in Persian with a photo of blue coated sheets"), caption: "Persian homepage." },
    detail: { ...img("develop/seyed-gallery", "Gallery of six photos from the powder-coating workshop"), caption: "Gallery of finished work." },
  },
  mosaic: {
    title: "We use what we build",
    text: "Not every project starts with a client. These are tools we made ourselves.",
    items: [
      {
        ...img("shots/dongi", "Bazhanir start screen in Armenian"),
        title: "Bazhanir",
        line: "Splits shared trip costs in dram and works out the fewest payments.",
        stack: "Next.js",
        path: "/work/bazhanir-expense-splitter",
      },
      {
        ...img("shots/newtab", "New tab dashboard over a view of Yerevan"),
        title: "Yerevan New Tab",
        line: "Weather, calendar and tasks in Armenian, Russian and English.",
        stack: "Chrome extension",
        path: "/work/yerevan-new-tab",
      },
      {
        ...img("shots/translator", "Translator screen with a microphone button and two text panels"),
        title: "Voice translator",
        line: "Speak Persian, get conversational Armenian back as text and audio.",
        stack: "Web app",
        path: "/work/voice-translator",
      },
    ],
    extra: { text: "SEO Knowledge Hub. A static site built with Python.", path: "/work/seo-knowledge-hub" },
  },
  close: {
    title: "What this means for you",
    text: "We start from what your visitors need to know, then choose the smallest tool that answers it well. Sometimes that is a few pages of plain HTML. Sometimes it is a web app, an extension or a content pipeline.",
    link: { label: "See web and software development", path: "/services/web-software-development" },
  },
};
