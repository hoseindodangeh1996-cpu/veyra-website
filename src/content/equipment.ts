import type { L } from "@/i18n/config";

/**
 * STUDIO EQUIPMENT — editable data.
 *
 * Every entry below is a PLACEHOLDER. No models, brands or specifications are
 * invented. To add real equipment:
 *   1. Put the photo in /public/studio/ (e.g. /public/studio/camera-a.jpg).
 *   2. Set `image: { src: "/studio/camera-a.jpg", alt: { en: "...", hy: "...", ru: "..." } }`.
 *   3. Replace `name` with the real model and fill `specs` only with verified data.
 *   4. Set `placeholder: false`.
 *
 * `kind: "physical"` = owned hardware. `kind: "software"` = AI / software subscriptions.
 */

export type EquipmentCategory = "cameras" | "support" | "lighting" | "audio" | "editing" | "ai";

export type EquipmentItem = {
  id: string;
  kind: "physical" | "software";
  category: EquipmentCategory;
  name: L;
  image: { src: string; alt: L } | null;
  description: L;
  usage: L;
  specs?: { label: L; value: string }[];
  placeholder: boolean;
};

export const equipmentCategories: EquipmentCategory[] = ["cameras", "support", "lighting", "audio", "editing", "ai"];

export const equipment: EquipmentItem[] = [
  {
    id: "camera-body-1",
    kind: "physical",
    category: "cameras",
    name: { en: "Camera body — model to be added", hy: "Տեսախցիկ — մոդելը կավելացվի", ru: "Камера — модель будет добавлена", fa: "دوربین — مدل اضافه می‌شود" },
    image: null,
    description: { en: "Main camera for photo and video production.", hy: "Հիմնական տեսախցիկ լուսանկարահանման և տեսանկարահանման համար։", ru: "Основная камера для фото- и видеосъёмки.", fa: "دوربین اصلی برای عکاسی و فیلم‌برداری." },
    usage: { en: "Product, commercial and corporate shoots", hy: "Ապրանքային, գովազդային և կորպորատիվ նկարահանումներ", ru: "Предметная, рекламная и корпоративная съёмка", fa: "عکاسی محصول، تبلیغاتی و سازمانی" },
    placeholder: true,
  },
  {
    id: "lenses",
    kind: "physical",
    category: "cameras",
    name: { en: "Lens set — models to be added", hy: "Օբյեկտիվներ — մոդելները կավելացվեն", ru: "Набор объективов — модели будут добавлены", fa: "مجموعه لنز — مدل‌ها اضافه می‌شوند" },
    image: null,
    description: { en: "Lenses for different focal lengths and shooting situations.", hy: "Օբյեկտիվներ տարբեր ֆոկուսային հեռավորությունների համար։", ru: "Объективы для разных фокусных расстояний и задач.", fa: "لنز برای فاصله‌های کانونی و موقعیت‌های مختلف." },
    usage: { en: "Product detail, portraits, interiors", hy: "Ապրանքի մանրամասներ, դիմանկարներ, ինտերիեր", ru: "Детали товара, портреты, интерьеры", fa: "جزئیات محصول، پرتره، فضای داخلی" },
    placeholder: true,
  },
  {
    id: "tripods",
    kind: "physical",
    category: "support",
    name: { en: "Tripods — models to be added", hy: "Եռոտանիներ — մոդելները կավելացվեն", ru: "Штативы — модели будут добавлены", fa: "سه‌پایه — مدل‌ها اضافه می‌شوند" },
    image: null,
    description: { en: "Stable support for photo and video.", hy: "Կայուն ամրակ լուսանկարների և տեսանյութերի համար։", ru: "Стабильная опора для фото и видео.", fa: "نگهدارنده پایدار برای عکس و ویدیو." },
    usage: { en: "Studio product shots, interviews", hy: "Ստուդիայում ապրանքային կադրեր, հարցազրույցներ", ru: "Студийная предметка, интервью", fa: "عکاسی محصول در استودیو، مصاحبه" },
    placeholder: true,
  },
  {
    id: "lighting-kit",
    kind: "physical",
    category: "lighting",
    name: { en: "Lighting kit — models to be added", hy: "Լուսավորության հավաքածու — մոդելները կավելացվեն", ru: "Комплект света — модели будут добавлены", fa: "کیت نور — مدل‌ها اضافه می‌شوند" },
    image: null,
    description: { en: "Studio lighting for controlled, consistent results.", hy: "Ստուդիական լույս՝ վերահսկվող և կայուն արդյունքի համար։", ru: "Студийный свет для контролируемого результата.", fa: "نور استودیویی برای نتیجه کنترل‌شده و یکدست." },
    usage: { en: "Product photography, video interviews", hy: "Ապրանքային լուսանկարահանում, տեսահարցազրույցներ", ru: "Предметная съёмка, видеоинтервью", fa: "عکاسی محصول، مصاحبه ویدیویی" },
    placeholder: true,
  },
  {
    id: "microphones",
    kind: "physical",
    category: "audio",
    name: { en: "Microphones — models to be added", hy: "Խոսափողներ — մոդելները կավելացվեն", ru: "Микрофоны — модели будут добавлены", fa: "میکروفن — مدل‌ها اضافه می‌شوند" },
    image: null,
    description: { en: "Audio recording for video, voice-over and interviews.", hy: "Ձայնագրում տեսանյութերի, ձայնային ուղեկցման և հարցազրույցների համար։", ru: "Запись звука для видео, озвучки и интервью.", fa: "ضبط صدا برای ویدیو، نریشن و مصاحبه." },
    usage: { en: "Corporate video, voice-over, localization", hy: "Կորպորատիվ տեսանյութ, ձայնավորում, տեղայնացում", ru: "Корпоративное видео, озвучка, локализация", fa: "ویدیوی سازمانی، نریشن، بومی‌سازی" },
    placeholder: true,
  },
  {
    id: "editing-workstation",
    kind: "physical",
    category: "editing",
    name: { en: "Editing workstation — specs to be added", hy: "Մոնտաժի կայան — բնութագրերը կավելացվեն", ru: "Монтажная станция — характеристики будут добавлены", fa: "سیستم تدوین — مشخصات اضافه می‌شود" },
    image: null,
    description: { en: "Workstation for photo retouching, video editing and color.", hy: "Կայան լուսանկարների մշակման, տեսամոնտաժի և գունային մշակման համար։", ru: "Станция для ретуши, видеомонтажа и цветокоррекции.", fa: "ایستگاه کاری برای روتوش، تدوین و اصلاح رنگ." },
    usage: { en: "Editing, color grading, motion graphics", hy: "Մոնտաժ, գունային մշակում, մոուշն գրաֆիկա", ru: "Монтаж, цветокоррекция, моушн-графика", fa: "تدوین، اصلاح رنگ، موشن‌گرافیک" },
    placeholder: true,
  },
  {
    id: "ai-tools",
    kind: "software",
    category: "ai",
    name: { en: "AI creative software — subscriptions to be listed", hy: "AI ծրագրեր — բաժանորդագրությունները կնշվեն", ru: "AI-программы — подписки будут перечислены", fa: "نرم‌افزارهای هوش مصنوعی — اشتراک‌ها فهرست می‌شوند" },
    image: null,
    description: {
      en: "Software subscriptions that assist ideation, editing, subtitles and localization. Not physical equipment.",
      hy: "Ծրագրային բաժանորդագրություններ գաղափարների, մոնտաժի, ենթագրերի և տեղայնացման համար։ Ֆիզիկական սարքավորում չեն։",
      ru: "Программные подписки для идей, монтажа, субтитров и локализации. Не физическое оборудование.", fa: "اشتراک‌های نرم‌افزاری برای ایده‌پردازی، تدوین، زیرنویس و بومی‌سازی. تجهیزات فیزیکی نیستند.",
    },
    usage: { en: "AI-assisted production, multilingual localization", hy: "AI-ով աջակցվող արտադրություն, բազմալեզու տեղայնացում", ru: "Продакшн с AI, мультиязычная локализация", fa: "تولید با کمک هوش مصنوعی، بومی‌سازی چندزبانه" },
    placeholder: true,
  },
];
