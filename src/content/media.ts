import { asset } from "@/lib/asset";
import type { L } from "@/i18n/config";

/**
 * SAMPLE PHOTOGRAPHY — temporary, clearly labelled on the site as "sample photo".
 *
 * These are free-licence stock images (CC0 or CC BY-SA 4.0), stored locally in
 * /public/studio/samples/, that illustrate the kind of equipment PIXORA works with.
 * They are NOT photos of PIXORA's own studio. Replace each `src` with your own
 * photo in /public/studio/ and set `sample: false`.
 * CC BY-SA images require the credit shown on the Studio page — keep it while used.
 */
export type Photo = {
  src: string;
  alt: L;
  sample: boolean;
  credit?: { author: string; license: string; url: string };
};

export const photos = {
  studioWide: {
    src: asset("/studio/samples/studio-wide.webp"),
    alt: { en: "Photo studio with softboxes, backdrop and lights", hy: "Ֆոտոստուդիա՝ սոֆթբոքսներով և լույսերով", ru: "Фотостудия с софтбоксами и светом", fa: "استودیو عکاسی با سافت‌باکس و نور" },
    sample: true,
    credit: { author: "rawpixel (public domain)", license: "CC0", url: "https://www.rawpixel.com/image/3286852" },
  },
  tripodSoftboxes: {
    src: asset("/studio/samples/tripod-softboxes.webp"),
    alt: { en: "Camera on a tripod between two softboxes", hy: "Տեսախցիկ եռոտանու վրա երկու սոֆթբոքսի միջև", ru: "Камера на штативе между двумя софтбоксами", fa: "دوربین روی سه‌پایه بین دو سافت‌باکس" },
    sample: true,
    credit: { author: "Raimond Spekking", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Aufbau_Fotostudio_im_Lokal_K-4037.jpg" },
  },
  studioSetup: {
    src: asset("/studio/samples/studio-setup.webp"),
    alt: { en: "Photographer setting up studio lights", hy: "Լուսանկարիչը կարգավորում է ստուդիայի լույսերը", ru: "Фотограф настраивает студийный свет", fa: "عکاس در حال چیدمان نورهای استودیو" },
    sample: true,
    credit: { author: "Raimond Spekking", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Aufbau_Fotostudio_im_Lokal_K-4034.jpg" },
  },
  cameraTripod: {
    src: asset("/studio/samples/camera-tripod.webp"),
    alt: { en: "DSLR camera mounted on a tripod in a studio", hy: "Տեսախցիկ եռոտանու վրա ստուդիայում", ru: "Камера на штативе в студии", fa: "دوربین روی سه‌پایه در استودیو" },
    sample: true,
    credit: { author: "Kristin Hardwick / StockSnap", license: "CC0", url: "https://stocksnap.io/photo/camera-studio-PDNKBKWJFI" },
  },
  lens: {
    src: asset("/studio/samples/lens.webp"),
    alt: { en: "Close-up of a camera lens", hy: "Օբյեկտիվի մոտիկ կադր", ru: "Объектив крупным планом", fa: "نمای نزدیک لنز دوربین" },
    sample: true,
    credit: { author: "Skitter Photo / StockSnap", license: "CC0", url: "https://stocksnap.io/photo/camera-lens-OAIDO9GSRD" },
  },
  mic: {
    src: asset("/studio/samples/mic.webp"),
    alt: { en: "Studio condenser microphone in a shock mount", hy: "Ստուդիական խոսափող", ru: "Студийный конденсаторный микрофон", fa: "میکروفن کندانسور استودیویی" },
    sample: true,
    credit: { author: "Maciej Korsan / StockSnap", license: "CC0", url: "https://stocksnap.io/photo/microphone-audio-IQVHQYS3GL" },
  },
  podcast: {
    src: asset("/studio/samples/podcast.webp"),
    alt: { en: "Voice recording with microphone and headphones", hy: "Ձայնագրում խոսափողով և ականջակալներով", ru: "Запись голоса с микрофоном и наушниками", fa: "ضبط صدا با میکروفن و هدفون" },
    sample: true,
    credit: { author: "Kristin Hardwick / StockSnap", license: "CC0", url: "https://stocksnap.io/photo/recording-studio-YA3HZPUFYL" },
  },
  editing: {
    src: asset("/studio/samples/editing.webp"),
    alt: { en: "Video editor working at an editing workstation", hy: "Տեսամոնտաժողը աշխատում է", ru: "Видеомонтажёр за работой", fa: "تدوینگر در حال کار پشت ایستگاه تدوین" },
    sample: true,
    credit: { author: "rawpixel (public domain)", license: "CC0", url: "https://www.rawpixel.com/image/6113060" },
  },
  designer: {
    src: asset("/studio/samples/designer.webp"),
    alt: { en: "Designer retouching a photo on a computer", hy: "Դիզայները աշխատում է համակարգչով", ru: "Дизайнер работает за компьютером", fa: "طراح در حال ویرایش عکس با کامپیوتر" },
    sample: true,
    credit: { author: "rawpixel (public domain)", license: "CC0", url: "https://www.rawpixel.com/image/5912545" },
  },
  logoSketch: {
    src: asset("/studio/samples/logo-sketch.webp"),
    alt: { en: "Sketchbook with logo design sketches", hy: "Լոգոյի էսքիզներ", ru: "Скетчбук с эскизами логотипа", fa: "دفتر طراحی با اسکیس‌های لوگو" },
    sample: true,
    credit: { author: "Messala Ciulla / StockSnap", license: "CC0", url: "https://stocksnap.io/photo/designer-logo-GW7VC9EJ0X" },
  },
} satisfies Record<string, Photo>;

export type PhotoKey = keyof typeof photos;
