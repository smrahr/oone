import { notFound } from "next/navigation";
import { notes as englishNotes, projects as englishProjects } from "@/container/home/content.json";
import { notes as persianNotes, projects as persianProjects } from "./persian-content.json";

export const locales = ["en", "fa"];

const messages = {
  en: {
    title: "O·One",
    description: "O·One — Multidisciplinary thinking, one integrated vision. Architecture, interiors, industrial design and fashion.",
    nav: { work: "Work", studio: "Studio", insights: "Behind The O", contact: "Contact", main: "Main navigation", explore: "Explore O·One", home: "O·One home", menu: "Menu", close: "Close", switchLanguage: "View this page in Persian" },
    footer: { social: "Social media", top: "Back to top ↑" },
    home: { skip: "Skip to content", headline: ["Multidisciplinary Thinking,", "One Integrated Vision."], prism: "Discover O·One through the prism", scroll: "Scroll", selected: "Selected Works", exploreWork: "Explore our work.", projectAction: "Explore" },
    frame: { back: "← Back to home", all: "All projects ↓", close: "Close and return to home" },
    work: { title: "All Works", subtitle: "Different challenges. New perspectives.", filters: "Portfolios", all: "All projects", architecture: "Architecture & interiors", objects: "Objects & fashion", project: "Project", more: "More projects" },
    notes: { title: "Behind the O", section: "Insights", subtitle: "Design values and approaches from the studio." },
    studio: { preview: "Studio preview" },
    contact: { eyebrow: "Contact O·One", heading: ["Got a project", "in mind?"], copy: "Let’s see it through our vision.", studio: "Meet the studio", work: "Explore the work", homeHeading: "Got A Project In Mind?", homeCopy: "Let’s See It Through Our Vision." },
    projects: englishProjects,
    notesContent: englishNotes,
  },
  fa: {
    title: "اُوان",
    description: "اُوان، تفکر چندرشته‌ای و یک دیدگاه یکپارچه. معماری، طراحی داخلی، طراحی صنعتی و مد.",
    nav: { work: "پروژه‌ها", studio: "استودیو", insights: "پشتِ اُ", contact: "تماس", main: "ناوبری اصلی", explore: "آشنایی با اُوان", home: "صفحهٔ اصلی اُوان", menu: "منو", close: "بستن", switchLanguage: "مشاهدهٔ این صفحه به انگلیسی" },
    footer: { social: "شبکه‌های اجتماعی", top: "بازگشت به بالا ↑" },
    home: { skip: "پرش به محتوا", headline: ["تفکر چندرشته‌ای،", "یک دیدگاه یکپارچه."], prism: "از دریچهٔ منشور با اُوان آشنا شوید", scroll: "پیمایش", selected: "آثار منتخب", exploreWork: "با کارهای ما آشنا شوید.", projectAction: "مشاهدهٔ" },
    frame: { back: "بازگشت به خانه →", all: "همهٔ پروژه‌ها ↓", close: "بستن و بازگشت به خانه" },
    work: { title: "همهٔ آثار", subtitle: "چالش‌های متفاوت. دیدگاه‌های تازه.", filters: "دسته‌بندی پروژه‌ها", all: "همهٔ پروژه‌ها", architecture: "معماری و طراحی داخلی", objects: "اشیا و مد", project: "پروژهٔ", more: "پروژه‌های بیشتر" },
    notes: { title: "پشتِ اُ", section: "یادداشت‌ها", subtitle: "ارزش‌ها و رویکردهای طراحی در استودیو." },
    studio: { preview: "پیش‌نمایش استودیو" },
    contact: { eyebrow: "تماس با اُوان", heading: ["پروژه‌ای در", "ذهن دارید؟"], copy: "بیایید آن را از دریچهٔ نگاه ما ببینیم.", studio: "با استودیو آشنا شوید", work: "پروژه‌ها را ببینید", homeHeading: "پروژه‌ای در ذهن دارید؟", homeCopy: "بیایید آن را از دریچهٔ نگاه ما ببینیم." },
    projects: Object.fromEntries(Object.entries(englishProjects).map(([id, project]) => [id, { ...project, ...persianProjects[id] }])),
    notesContent: persianNotes,
  },
};

export function getMessages(locale) {
  if (!Object.hasOwn(messages, locale)) notFound();
  return messages[locale];
}

export function pageMetadata(locale, title, path = "", description) {
  return {
    title: title ? `${title} — O·One` : "O·One",
    description,
    alternates: {
      canonical: `/${locale}${path}`,
      languages: { en: `/en${path}`, fa: `/fa${path}`, "x-default": `/en${path}` },
    },
  };
}
