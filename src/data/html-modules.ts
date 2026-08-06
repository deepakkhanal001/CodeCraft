import {
  Globe,
  Type,
  Link2,
  List,
  FileText,
  LayoutTemplate,
  Cpu,
  Trophy,
  type LucideIcon,
} from "lucide-react";
import type { Module } from "./modules";

export const htmlIconMap: Record<string, LucideIcon> = {
  "html-basics": Globe,
  "text-content": Type,
  "links-media": Link2,
  "lists-tables": List,
  forms: FileText,
  "semantic-html": LayoutTemplate,
  "advanced-html": Cpu,
  "html-projects": Trophy,
};

export const htmlModules: Module[] = [
  {
    slug: "html-basics",
    title: "HTML Basics",
    num: 1,
    description:
      "Understand what HTML is, how a page is structured, and the anatomy of tags and elements.",
    icon: "🌐",
    lessons: [
      { id: "intro", num: 1, title: "Introduction to HTML", chapter: "01" },
      { id: "structure", num: 2, title: "Document Structure", chapter: "02" },
      { id: "tags-elements", num: 3, title: "Tags & Elements", chapter: "03" },
    ],
  },
  {
    slug: "text-content",
    title: "Text & Content",
    num: 2,
    description:
      "Mark up headings, paragraphs, formatting, and quoted content the right way.",
    icon: "✍️",
    lessons: [
      { id: "headings", num: 4, title: "Headings & Paragraphs", chapter: "04" },
      { id: "formatting", num: 5, title: "Text Formatting", chapter: "05" },
      { id: "quotes", num: 6, title: "Quotes & Citations", chapter: "06" },
    ],
  },
  {
    slug: "links-media",
    title: "Links & Media",
    num: 3,
    description:
      "Connect pages with anchors and embed images, audio, and video.",
    icon: "🔗",
    lessons: [
      { id: "links", num: 7, title: "Links & Anchors", chapter: "07" },
      { id: "images", num: 8, title: "Images", chapter: "08" },
      { id: "audio-video", num: 9, title: "Audio & Video", chapter: "09" },
    ],
  },
  {
    slug: "lists-tables",
    title: "Lists & Tables",
    num: 4,
    description:
      "Structure ordered and unordered lists and present tabular data cleanly.",
    icon: "📋",
    lessons: [
      { id: "lists", num: 10, title: "Ordered & Unordered Lists", chapter: "10" },
      { id: "tables", num: 11, title: "Tables", chapter: "11" },
    ],
  },
  {
    slug: "forms",
    title: "Forms",
    num: 5,
    description:
      "Collect user input with labels, the right input types, and validation.",
    icon: "🧾",
    lessons: [
      { id: "form-basics", num: 12, title: "Form Basics", chapter: "12" },
      { id: "input-types", num: 13, title: "Input Types", chapter: "13" },
      { id: "validation", num: 14, title: "Validation & Accessibility", chapter: "14" },
    ],
  },
  {
    slug: "semantic-html",
    title: "Semantic HTML",
    num: 6,
    description:
      "Use meaningful tags like header, nav, main, and article to boost SEO and accessibility.",
    icon: "🧱",
    lessons: [
      { id: "semantic-elements", num: 15, title: "Semantic Elements", chapter: "15" },
      { id: "structure", num: 16, title: "Page Structure & SEO", chapter: "16" },
    ],
  },
  {
    slug: "advanced-html",
    title: "Advanced HTML",
    num: 7,
    description:
      "Go deeper with iframes, meta tags, entities, and modern HTML5 elements.",
    icon: "⚙️",
    lessons: [
      { id: "iframes", num: 17, title: "Iframes", chapter: "17" },
      { id: "meta", num: 18, title: "Meta Tags & Entities", chapter: "18" },
      { id: "html5-features", num: 19, title: "HTML5 Features", chapter: "19" },
    ],
  },
  {
    slug: "html-projects",
    title: "Projects & Practice",
    num: 8,
    description:
      "Apply everything with a playground, mini projects, quizzes, and interview prep.",
    icon: "🏆",
    lessons: [
      { id: "playground", num: 20, title: "Playground", chapter: "20" },
      { id: "mini-projects", num: 21, title: "Mini Projects", chapter: "21" },
      { id: "practice-questions", num: 22, title: "Practice Questions", chapter: "22" },
      { id: "mcqs", num: 23, title: "MCQs", chapter: "23" },
      { id: "interview-qa", num: 24, title: "Interview Q&A", chapter: "24" },
      { id: "cheat-sheets", num: 25, title: "Cheat Sheets", chapter: "25" },
      { id: "guided-projects", num: 26, title: "Guided Projects", chapter: "26" },
      { id: "developer-showcase", num: 27, title: "Developer Showcase", chapter: "27" },
    ],
  },
];
