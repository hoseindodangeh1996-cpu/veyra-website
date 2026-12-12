import type { L } from "@/i18n/config";
import type { ServiceSlug } from "./services";
import { asset } from "@/lib/asset";

/**
 * PORTFOLIO — editable data. Screenshots live in /public/work/shots/.
 *
 * kind:
 *   "client"  — work delivered for a real business
 *   "product" — PIXORA's own tools and apps (built in-house, many on GitHub)
 *   "concept" — demonstration project, not a real client
 * `results` must stay null unless the figures are verified and approved.
 * Projects with no images show a labelled placeholder ("screenshot needed").
 */
export type ProjectKind = "client" | "product" | "concept";

export type Project = {
  slug: string;
  kind: ProjectKind;
  title: L;
  industry: L;
  summary: L;
  services: ServiceSlug[];
  objectives: L[];
  process: L[];
  stack: string[];
  results: L[] | null;
  images: { src: string; alt: L }[];
  link: string | null;
  tone: string;
  year: string;
  featured?: boolean;
};

const shot = (name: string, alt: L) => ({ src: asset(`/work/shots/${name}.webp`), alt });

export const projects: Project[] = [
  {
    slug: "seyed-color",
    kind: "client",
    featured: true,
    title: { en: "Seyed Color — website & SEO system", hy: "Seyed Color — կայք և SEO համակարգ", ru: "Seyed Color — сайт и SEO-система", fa: "سید کالر — وب‌سایت و سامانه سئو" },
    industry: { en: "Industrial · Powder coating", hy: "Արդյունաբերություն · Փոշեներկում", ru: "Промышленность · Порошковая покраска", fa: "صنعتی · رنگ پودری و کوره‌ای" },
    summary: {
      en: "A fast, right-to-left business website for a powder-coating workshop, plus a local content pipeline that drafts SEO articles for human review.",
      hy: "Արագ, աջից ձախ կայք փոշեներկման արհեստանոցի համար, ինչպես նաև SEO հոդվածների նախագծեր պատրաստող տեղական համակարգ՝ մարդու կողմից ստուգմամբ։",
      ru: "Быстрый сайт с RTL-вёрсткой для цеха порошковой покраски и локальная система, готовящая черновики SEO-статей для проверки человеком.",
      fa: "وب‌سایت سریع و راست‌به‌چپ برای کارگاه رنگ کوره‌ای، همراه با سامانه‌ای محلی که پیش‌نویس مقاله‌های سئو را برای بازبینی انسانی آماده می‌کند.",
    },
    services: ["web-software-development", "seo-digital-marketing", "business-automation"],
    objectives: [
      { en: "Present the workshop, equipment and services clearly", hy: "Հստակ ներկայացնել արհեստանոցը, սարքավորումները և ծառայությունները", ru: "Понятно показать цех, оборудование и услуги", fa: "معرفی شفاف کارگاه، تجهیزات و خدمات" },
      { en: "Publish useful articles without losing quality control", hy: "Հրապարակել օգտակար հոդվածներ՝ պահպանելով որակի վերահսկողությունը", ru: "Публиковать полезные статьи, сохраняя контроль качества", fa: "انتشار مقاله‌های مفید بدون از دست دادن کنترل کیفیت" },
    ],
    process: [
      { en: "Site structure and RTL design", hy: "Կայքի կառուցվածք և RTL դիզայն", ru: "Структура сайта и RTL-дизайн", fa: "ساختار سایت و طراحی راست‌به‌چپ" },
      { en: "Keyword research and article drafting pipeline", hy: "Բանալի բառերի հետազոտություն և հոդվածների խողովակաշար", ru: "Подбор ключевых слов и конвейер черновиков", fa: "تحقیق کلمات کلیدی و خط تولید پیش‌نویس مقاله" },
      { en: "Human approval and local release builds", hy: "Մարդկային հաստատում և տեղական թողարկումներ", ru: "Ручное утверждение и локальные сборки", fa: "تأیید انسانی و ساخت نسخه‌های محلی" },
    ],
    stack: ["HTML", "Tailwind", "Python", "SEO"],
    results: null,
    images: [shot("seyedcolor", { en: "Seyed Color website homepage", fa: "صفحه اصلی سایت سید کالر" })],
    link: null,
    tone: "#2b2114",
    year: "2026",
  },
  {
    slug: "eilat-travel-hostel",
    kind: "concept",
    featured: true,
    title: { en: "Eilat Travel Hostel — website concept", hy: "Eilat Travel Hostel — կայքի կոնցեպտ", ru: "Eilat Travel Hostel — концепт сайта", fa: "هاستل ایلات تراول — کانسپت وب‌سایت" },
    industry: { en: "Tourism · Hospitality", hy: "Զբոսաշրջություն · Հյուրընկալություն", ru: "Туризм · Гостиничный бизнес", fa: "گردشگری · اقامتگاه" },
    summary: {
      en: "A demonstration website for a Yerevan hostel: editorial typography, an animated hero, prices, rooms and a direct WhatsApp contact.",
      hy: "Ցուցադրական կայք Երևանի հոսթելի համար՝ խմբագրական տառատեսակներ, անիմացիոն գլխավոր հատված, գներ, սենյակներ և WhatsApp կապ։",
      ru: "Демонстрационный сайт хостела в Ереване: редакционная типографика, анимированный первый экран, цены, номера и связь через WhatsApp.",
      fa: "وب‌سایت نمایشی برای یک هاستل در ایروان: تایپوگرافی ادیتوریال، هیرو متحرک، قیمت‌ها، اتاق‌ها و تماس مستقیم واتس‌اپ.",
    },
    services: ["web-software-development", "branding-design"],
    objectives: [
      { en: "Make booking questions one tap away", hy: "Ամրագրման հարցերը մեկ սեղմումով", ru: "Вопрос о бронировании — в одно касание", fa: "پرسیدن درباره رزرو با یک لمس" },
      { en: "Give a small hostel a premium first impression", hy: "Փոքր հոսթելին տալ պրեմիում առաջին տպավորություն", ru: "Дать небольшому хостелу премиальное первое впечатление", fa: "ایجاد اولین برداشت حرفه‌ای برای یک هاستل کوچک" },
    ],
    process: [
      { en: "Visual direction and typography", hy: "Վիզուալ ուղղություն և տառատեսակներ", ru: "Визуальное направление и типографика", fa: "جهت بصری و تایپوگرافی" },
      { en: "Animated, accessible one-page build", hy: "Անիմացիոն և մատչելի մեկ էջ", ru: "Анимированный доступный одностраничник", fa: "ساخت یک‌صفحه‌ای متحرک و دسترس‌پذیر" },
    ],
    stack: ["HTML", "CSS", "JavaScript"],
    results: null,
    images: [shot("hostel", { en: "Eilat Travel Hostel website concept", fa: "کانسپت سایت هاستل ایلات" })],
    link: null,
    tone: "#10242a",
    year: "2026",
  },
  {
    slug: "yerevan-new-tab",
    kind: "product",
    featured: true,
    title: { en: "Yerevan New Tab — Chrome extension", hy: "Yerevan New Tab — Chrome ընդլայնում", ru: "Yerevan New Tab — расширение Chrome", fa: "Yerevan New Tab — افزونه کروم" },
    industry: { en: "Consumer product · Armenia", hy: "Սպառողական արտադրանք · Հայաստան", ru: "Продукт · Армения", fa: "محصول کاربردی · ارمنستان" },
    summary: {
      en: "A new-tab dashboard for people living in Armenia: weather, clock, calendar with holidays, search, shortcuts and tasks — in Armenian, Russian and English.",
      hy: "Նոր ներդիրի վահանակ Հայաստանում ապրողների համար՝ եղանակ, ժամ, տոներով օրացույց, որոնում, դյուրանցումներ և առաջադրանքներ՝ հայերեն, ռուսերեն և անգլերեն։",
      ru: "Дашборд новой вкладки для жителей Армении: погода, часы, календарь с праздниками, поиск, ярлыки и задачи — на армянском, русском и английском.",
      fa: "داشبورد تب جدید برای ساکنان ارمنستان: آب‌وهوا، ساعت، تقویم با تعطیلات، جستجو، میانبرها و کارها — به ارمنی، روسی و انگلیسی.",
    },
    services: ["web-software-development"],
    objectives: [
      { en: "Useful local information in one screen", hy: "Օգտակար տեղական տեղեկատվություն մեկ էկրանում", ru: "Полезная локальная информация на одном экране", fa: "اطلاعات محلی کاربردی در یک صفحه" },
      { en: "Three interface languages", hy: "Երեք լեզվով ինտերֆեյս", ru: "Интерфейс на трёх языках", fa: "رابط کاربری سه‌زبانه" },
    ],
    process: [
      { en: "Manifest V3 extension architecture", hy: "Manifest V3 ճարտարապետություն", ru: "Архитектура Manifest V3", fa: "معماری افزونه Manifest V3" },
      { en: "Open weather API and offline-safe storage", hy: "Եղանակի բաց API և տեղական պահպանում", ru: "Открытый API погоды и локальное хранение", fa: "API باز آب‌وهوا و ذخیره‌سازی محلی" },
    ],
    stack: ["JavaScript", "Chrome MV3", "Open-Meteo", "i18n"],
    results: null,
    images: [shot("newtab", { en: "Yerevan New Tab dashboard", fa: "داشبورد تب جدید ایروان" })],
    link: "https://github.com/hoseindodangeh1996-cpu/yerevan-newtab",
    tone: "#1d2433",
    year: "2026",
  },
  {
    slug: "bazhanir-expense-splitter",
    kind: "product",
    featured: true,
    title: { en: "Բաժանիր — travel expense splitter", hy: "Բաժանիր — ճամփորդական ծախսերի բաժանում", ru: "Բաժանիր — деление расходов в поездке", fa: "باژانیر — تقسیم هزینه سفر (دنگی)" },
    industry: { en: "Web app · Armenian", hy: "Վեբ հավելված · հայերեն", ru: "Веб-приложение · армянский", fa: "وب‌اپ · ارمنی" },
    summary: {
      en: "An Armenian-language web app that splits shared trip costs in dram and calculates the fewest payments to settle up.",
      hy: "Հայերեն վեբ հավելված, որը բաժանում է ընդհանուր ծախսերը դրամով և հաշվում է նվազագույն փոխանցումները։",
      ru: "Веб-приложение на армянском: делит общие расходы в драмах и считает минимум переводов для расчёта.",
      fa: "وب‌اپ ارمنی‌زبان که هزینه‌های مشترک سفر را به درام تقسیم می‌کند و کمترین تعداد پرداخت را برای تسویه حساب می‌کند.",
    },
    services: ["web-software-development"],
    objectives: [{ en: "Settle group expenses without spreadsheets", hy: "Խմբային ծախսերը առանց աղյուսակների", ru: "Расчёты в группе без таблиц", fa: "تسویه هزینه‌های گروهی بدون اکسل" }],
    process: [{ en: "Step-by-step flow: people, expenses, result", hy: "Քայլ առ քայլ՝ մարդիկ, ծախսեր, արդյունք", ru: "Пошагово: участники, расходы, итог", fa: "روند مرحله‌ای: افراد، هزینه‌ها، نتیجه" }],
    stack: ["Next.js", "TypeScript", "Tailwind"],
    results: null,
    images: [shot("dongi", { en: "Բաժանիր start screen", fa: "صفحه شروع اپ باژانیر" })],
    link: "https://github.com/hoseindodangeh1996-cpu/travel-expense-splitter-am",
    tone: "#1e2430",
    year: "2026",
  },
  {
    slug: "voice-translator",
    kind: "product",
    title: { en: "Persian ⇄ Armenian voice translator", hy: "Պարսկերեն ⇄ հայերեն ձայնային թարգմանիչ", ru: "Голосовой переводчик фарси ⇄ армянский", fa: "مترجم صوتی فارسی ⇄ ارمنی" },
    industry: { en: "AI tool · PWA", hy: "AI գործիք · PWA", ru: "AI-инструмент · PWA", fa: "ابزار هوش مصنوعی · PWA" },
    summary: {
      en: "Speak in Persian, get conversational Armenian text and audio back — an installable web app for everyday conversations.",
      hy: "Խոսեք պարսկերեն և ստացեք խոսակցական հայերեն տեքստ և ձայն՝ տեղադրվող վեբ հավելված։",
      ru: "Говорите на фарси — получайте разговорный армянский текст и озвучку. Устанавливаемое веб-приложение.",
      fa: "فارسی صحبت کنید و متن و صدای ارمنی محاوره‌ای تحویل بگیرید — وب‌اپ قابل نصب برای مکالمه‌های روزمره.",
    },
    services: ["web-software-development", "business-automation"],
    objectives: [{ en: "Fast everyday communication for newcomers", hy: "Արագ առօրյա հաղորդակցություն նորեկների համար", ru: "Быстрое общение для приезжих", fa: "ارتباط سریع روزمره برای تازه‌واردها" }],
    process: [{ en: "Speech recognition, translation and text-to-speech", hy: "Խոսքի ճանաչում, թարգմանություն և ձայնավորում", ru: "Распознавание речи, перевод и озвучка", fa: "تشخیص گفتار، ترجمه و تبدیل متن به صدا" }],
    stack: ["PWA", "Web Speech API", "AI"],
    results: null,
    images: [shot("translator", { en: "Voice translator interface", fa: "رابط مترجم صوتی" })],
    link: "https://github.com/hoseindodangeh1996-cpu/my_translator",
    tone: "#1a1a2a",
    year: "2026",
  },
  {
    slug: "logo-background-remover",
    kind: "product",
    title: { en: "AI logo background remover", hy: "Լոգոյի ֆոնի AI հեռացում", ru: "AI-удаление фона с логотипов", fa: "حذف پس‌زمینه لوگو با هوش مصنوعی" },
    industry: { en: "Branding tool · Computer vision", hy: "Բրենդինգի գործիք · Համակարգչային տեսողություն", ru: "Инструмент брендинга · компьютерное зрение", fa: "ابزار برندینگ · بینایی ماشین" },
    summary: {
      en: "A Python pipeline that upscales logos and badges and removes complex backgrounds while keeping clean edges.",
      hy: "Python համակարգ, որը մեծացնում է լոգոները և հեռացնում բարդ ֆոնը՝ պահպանելով մաքուր եզրերը։",
      ru: "Python-конвейер: увеличивает логотипы и удаляет сложный фон, сохраняя чистые края.",
      fa: "خط پردازش پایتون که لوگو را با کیفیت بالاتر بزرگ می‌کند و پس‌زمینه پیچیده را با لبه‌های تمیز حذف می‌کند.",
    },
    services: ["branding-design", "business-automation"],
    objectives: [{ en: "Clean transparent logo files in seconds", hy: "Մաքուր թափանցիկ լոգոներ վայրկյանների ընթացքում", ru: "Чистые прозрачные логотипы за секунды", fa: "فایل لوگوی شفاف و تمیز در چند ثانیه" }],
    process: [{ en: "Upscale, segment (U-2-Net), refine edges", hy: "Մեծացում, սեգմենտավորում, եզրերի մշակում", ru: "Увеличение, сегментация, доработка краёв", fa: "بزرگ‌نمایی، جداسازی (U-2-Net)، اصلاح لبه‌ها" }],
    stack: ["Python", "rembg", "Pillow"],
    results: null,
    images: [
      shot("bg-remover-after", { en: "Logo after background removal", fa: "لوگو پس از حذف پس‌زمینه" }),
      shot("bg-remover-before", { en: "Logo before background removal", fa: "لوگو پیش از حذف پس‌زمینه" }),
    ],
    link: null,
    tone: "#22182e",
    year: "2026",
  },
  {
    slug: "ai-pdf-toolkit",
    kind: "product",
    title: { en: "AI PDF Toolkit", hy: "AI PDF Toolkit", ru: "AI PDF Toolkit", fa: "جعبه‌ابزار PDF" },
    industry: { en: "Productivity tool", hy: "Արտադրողականության գործիք", ru: "Инструмент продуктивности", fa: "ابزار بهره‌وری" },
    summary: {
      en: "Drop a PDF and get the text of every page, ready to copy or download — running locally, with no data leaving the computer.",
      hy: "Քաշեք PDF ֆայլը և ստացեք յուրաքանչյուր էջի տեքստը՝ տեղական աշխատանքով, առանց տվյալների արտահոսքի։",
      ru: "Перетащите PDF и получите текст всех страниц — локально, данные не покидают компьютер.",
      fa: "فایل PDF را بکشید و متن همه صفحه‌ها را بگیرید — کاملاً محلی، بدون خروج داده از کامپیوتر.",
    },
    services: ["business-automation", "web-software-development"],
    objectives: [{ en: "Private, instant text extraction", hy: "Անձնական և ակնթարթային տեքստի դուրսբերում", ru: "Приватное мгновенное извлечение текста", fa: "استخراج فوری و خصوصی متن" }],
    process: [{ en: "Flask web app with drag-and-drop", hy: "Flask հավելված՝ քաշել-թողնելով", ru: "Flask-приложение с drag-and-drop", fa: "وب‌اپ Flask با کشیدن و رها کردن" }],
    stack: ["Python", "Flask", "pypdf"],
    results: null,
    images: [shot("pdf-toolkit", { en: "AI PDF Toolkit interface", fa: "رابط جعبه‌ابزار PDF" })],
    link: "https://github.com/hoseindodangeh1996-cpu/ai-pdf-toolkit",
    tone: "#1a1f26",
    year: "2026",
  },
  {
    slug: "seo-knowledge-hub",
    kind: "product",
    title: { en: "SEO Knowledge Hub", hy: "SEO Knowledge Hub", ru: "SEO Knowledge Hub", fa: "مرکز دانش سئو" },
    industry: { en: "SEO · Content automation", hy: "SEO · Կոնտենտի ավտոմատացում", ru: "SEO · Автоматизация контента", fa: "سئو · اتوماسیون محتوا" },
    summary: {
      en: "A working SEO lab: sourced industry updates, link-building notes and the Python workflow that automates the repetitive parts.",
      hy: "Գործող SEO լաբորատորիա՝ աղբյուրներով թարմացումներ, հղումների կառուցման նշումներ և Python ավտոմատացում։",
      ru: "Рабочая SEO-лаборатория: новости отрасли с источниками, заметки по ссылкам и Python-автоматизация рутины.",
      fa: "آزمایشگاه عملی سئو: خلاصه اخبار صنعت با منبع، یادداشت‌های لینک‌سازی و گردش‌کار پایتونی برای خودکارسازی کارهای تکراری.",
    },
    services: ["seo-digital-marketing", "business-automation"],
    objectives: [{ en: "Document SEO practice transparently", hy: "Թափանցիկ փաստաթղթավորել SEO փորձը", ru: "Прозрачно документировать SEO-практику", fa: "مستندسازی شفاف تجربه سئو" }],
    process: [{ en: "Static site generated by Python scripts", hy: "Python սկրիպտներով ստեղծված ստատիկ կայք", ru: "Статический сайт, собираемый Python-скриптами", fa: "سایت ایستا که با اسکریپت‌های پایتون ساخته می‌شود" }],
    stack: ["Python", "Jinja", "SEO"],
    results: null,
    images: [shot("seo-hub", { en: "SEO Knowledge Hub homepage", fa: "صفحه اصلی مرکز دانش سئو" })],
    link: null,
    tone: "#24211c",
    year: "2026",
  },
  {
    slug: "warehouse-automation",
    kind: "product",
    title: { en: "Warehouse automation & dashboard", hy: "Պահեստի ավտոմատացում և վահանակ", ru: "Автоматизация склада и дашборд", fa: "اتوماسیون انبار و داشبورد" },
    industry: { en: "Operations · Construction & retail", hy: "Գործառնություններ · Շինարարություն և առևտուր", ru: "Операции · Стройка и ритейл", fa: "عملیات · انبار ساختمانی و فروشگاهی" },
    summary: {
      en: "A desktop app that turns raw inbound/outbound files into an Excel report with dashboard, stock alerts, dead stock, lots, tool loans and ABC analysis.",
      hy: "Դեսքթոփ հավելված, որը պահեստի ֆայլերից ստեղծում է Excel հաշվետվություն՝ վահանակով, ծանուցումներով և ABC վերլուծությամբ։",
      ru: "Десктоп-приложение: из сырых файлов прихода/расхода делает Excel-отчёт с дашбордом, алертами, партиями, выдачей инструмента и ABC-анализом.",
      fa: "برنامه دسکتاپ که فایل‌های خام ورود و خروج انبار را به گزارش اکسل با داشبورد، هشدار موجودی، کالای راکد، بچ، امانت ابزار و تحلیل ABC تبدیل می‌کند.",
    },
    services: ["business-automation"],
    objectives: [{ en: "Replace manual stock counting", hy: "Փոխարինել ձեռքով հաշվարկը", ru: "Заменить ручной учёт остатков", fa: "جایگزینی شمارش دستی موجودی" }],
    process: [{ en: "Automatic column detection and report builder", hy: "Սյունակների ավտոմատ ճանաչում և հաշվետվություն", ru: "Автоопределение колонок и сборка отчёта", fa: "تشخیص خودکار ستون‌ها و ساخت گزارش" }],
    stack: ["Python", "pandas", "openpyxl", "Desktop"],
    results: null,
    images: [],
    link: null,
    tone: "#172420",
    year: "2026",
  },
  {
    slug: "invoice-reconciliation",
    kind: "product",
    title: { en: "Invoice reconciliation", hy: "Հաշիվ-ապրանքագրերի համադրում", ru: "Сверка счетов", fa: "تطبیق فاکتور و صورت‌حساب بانکی" },
    industry: { en: "Finance automation", hy: "Ֆինանսական ավտոմատացում", ru: "Автоматизация финансов", fa: "اتوماسیون مالی" },
    summary: {
      en: "Match an invoice ledger against a bank statement in one click and get a colour-coded Excel report: paid, overdue, needs review.",
      hy: "Մեկ սեղմումով համադրեք հաշիվները բանկային քաղվածքի հետ և ստացեք գունավոր Excel հաշվետվություն։",
      ru: "Сверка реестра счетов с банковской выпиской в один клик и цветной Excel-отчёт: оплачено, просрочено, проверить.",
      fa: "تطبیق دفتر فاکتورها با صورت‌حساب بانک با یک کلیک و گزارش اکسل رنگی: پرداخت‌شده، معوق، نیازمند بررسی.",
    },
    services: ["business-automation"],
    objectives: [{ en: "End manual reconciliation in Excel", hy: "Վերջ ձեռքով համադրմանը", ru: "Покончить с ручной сверкой", fa: "پایان تطبیق دستی در اکسل" }],
    process: [{ en: "Column mapping, matching rules, report", hy: "Սյունակների համապատասխանեցում, կանոններ, հաշվետվություն", ru: "Сопоставление колонок, правила, отчёт", fa: "نگاشت ستون‌ها، قواعد تطبیق، گزارش" }],
    stack: ["Python", "pandas", "Desktop GUI"],
    results: null,
    images: [],
    link: null,
    tone: "#1f1c24",
    year: "2026",
  },
  {
    slug: "voice2excel",
    kind: "product",
    title: { en: "voice2excel", hy: "voice2excel", ru: "voice2excel", fa: "voice2excel — از صدا به اکسل" },
    industry: { en: "AI data entry", hy: "AI տվյալների մուտքագրում", ru: "AI-ввод данных", fa: "ورود داده با هوش مصنوعی" },
    summary: {
      en: "Press F8, speak, and a new row appears in Excel — Whisper transcribes, a local model extracts the fields. Fully offline.",
      hy: "Սեղմեք F8, խոսեք, և Excel-ում նոր տող է հայտնվում՝ ամբողջությամբ օֆլայն։",
      ru: "Нажмите F8, скажите — и в Excel появится новая строка. Whisper + локальная модель, полностью офлайн.",
      fa: "F8 را بزنید و صحبت کنید؛ یک ردیف جدید در اکسل اضافه می‌شود — Whisper متن را می‌نویسد و مدل محلی فیلدها را استخراج می‌کند. کاملاً آفلاین.",
    },
    services: ["business-automation"],
    objectives: [{ en: "Hands-free, private data entry", hy: "Անձեռն և անձնական տվյալների մուտքագրում", ru: "Ввод данных голосом и приватно", fa: "ورود داده بدون دست و کاملاً خصوصی" }],
    process: [{ en: "Speech → Whisper → Ollama JSON → Excel", hy: "Խոսք → Whisper → Ollama → Excel", ru: "Речь → Whisper → Ollama → Excel", fa: "صدا ← Whisper ← Ollama ← اکسل" }],
    stack: ["Python", "Whisper", "Ollama", "Excel"],
    results: null,
    images: [],
    link: "https://github.com/hoseindodangeh1996-cpu/voice2excel",
    tone: "#1a2320",
    year: "2026",
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
