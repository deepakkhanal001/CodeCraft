import {
  BookOpen,
  Target,
  Palette,
  LayoutGrid,
  Puzzle,
  Sparkles,
  Zap,
  Trophy,
  type LucideIcon,
} from "lucide-react";

export interface Lesson {
  id: string;
  num: number;
  title: string;
  chapter: string;
}

export interface Module {
  slug: string;
  title: string;
  num: number;
  description: string;
  icon: string;
  lessons: Lesson[];
}

export const moduleIconMap: Record<string, LucideIcon> = {
  "getting-started": BookOpen,
  selectors: Target,
  styling: Palette,
  layout: LayoutGrid,
  components: Puzzle,
  effects: Sparkles,
  "modern-css": Zap,
  projects: Trophy,
};

export const modules: Module[] = [
  {
    slug: "getting-started",
    title: "Getting Started",
    num: 1,
    description: "Learn the fundamentals of CSS and how to apply styles to HTML.",
    icon: "🚀",
    lessons: [
      { id: "intro", num: 1, title: "Introduction to CSS", chapter: "01" },
      { id: "syntax", num: 2, title: "CSS Syntax", chapter: "02" },
      { id: "ways-to-add-css", num: 3, title: "Ways to Add CSS", chapter: "03" },
    ],
  },
  {
    slug: "selectors",
    title: "Selectors & Values",
    num: 2,
    description: "Master CSS selectors and understand different value types.",
    icon: "🎯",
    lessons: [
      { id: "selectors", num: 4, title: "Selectors", chapter: "04" },
      { id: "colors", num: 5, title: "Colors", chapter: "05" },
      { id: "units", num: 6, title: "CSS Units", chapter: "06" },
    ],
  },
  {
    slug: "styling",
    title: "Styling",
    num: 3,
    description: "Style text, backgrounds, and borders to make pages visually appealing.",
    icon: "🎨",
    lessons: [
      { id: "typography", num: 7, title: "Typography", chapter: "07" },
      { id: "background", num: 8, title: "Background", chapter: "08" },
      { id: "borders-radius", num: 9, title: "Borders & Radius", chapter: "09" },
    ],
  },
  {
    slug: "layout",
    title: "Layout",
    num: 4,
    description: "Understand the box model, display, positioning, flexbox, and grid.",
    icon: "📐",
    lessons: [
      { id: "box-model", num: 10, title: "Box Model", chapter: "10" },
      { id: "display", num: 11, title: "Display", chapter: "11" },
      { id: "position", num: 12, title: "Position", chapter: "12" },
      { id: "flexbox", num: 13, title: "Flexbox", chapter: "13" },
      { id: "grid", num: 14, title: "Grid", chapter: "14" },
    ],
  },
  {
    slug: "components",
    title: "Components",
    num: 5,
    description: "Build common UI components like lists, tables, forms, and images.",
    icon: "🧩",
    lessons: [
      { id: "lists", num: 15, title: "Lists", chapter: "15" },
      { id: "tables", num: 16, title: "Tables", chapter: "16" },
      { id: "forms", num: 17, title: "Forms", chapter: "17" },
      { id: "images", num: 18, title: "Images", chapter: "18" },
    ],
  },
  {
    slug: "effects",
    title: "Effects",
    num: 6,
    description: "Use transforms, transitions, and animations to add subtle motion to your pages.",
    icon: "✨",
    lessons: [
      { id: "transform", num: 19, title: "Transform", chapter: "19" },
      { id: "transition", num: 20, title: "Transition", chapter: "20" },
      { id: "animation", num: 21, title: "Animation", chapter: "21" },
    ],
  },
  {
    slug: "modern-css",
    title: "Modern CSS",
    num: 7,
    description: "Explore responsive design, variables, and modern CSS functions.",
    icon: "⚡",
    lessons: [
      { id: "responsive-design", num: 22, title: "Responsive Design", chapter: "22" },
      { id: "css-variables", num: 23, title: "CSS Variables", chapter: "23" },
      { id: "css-functions", num: 24, title: "CSS Functions", chapter: "24" },
    ],
  },
  {
    slug: "projects",
    title: "Projects & Practice",
    num: 8,
    description: "Apply what you've learned through projects, quizzes, and interview prep.",
    icon: "🏆",
    lessons: [
      { id: "playground", num: 25, title: "Playground", chapter: "25" },
      { id: "mini-projects", num: 26, title: "Mini Projects", chapter: "26" },
      { id: "practice-questions", num: 27, title: "Practice Questions", chapter: "27" },
      { id: "mcqs", num: 28, title: "MCQs", chapter: "28" },
      { id: "debugging", num: 29, title: "Debugging", chapter: "29" },
      { id: "interview-qa", num: 30, title: "Interview Q&A", chapter: "30" },
      { id: "cheat-sheets", num: 31, title: "Cheat Sheets", chapter: "31" },
      { id: "guided-projects", num: 32, title: "Guided Projects", chapter: "32" },
      { id: "developer-showcase", num: 33, title: "Developer Showcase", chapter: "33" },
    ],
  },
];
