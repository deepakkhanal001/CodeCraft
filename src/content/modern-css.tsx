import {
  LessonTag,
  LessonHeading,
  LessonLead,
  SectionCard,
} from "@/components/ui/LessonElements";
import { TipCard } from "@/components/ui/TipCard";
import { DataTable } from "@/components/ui/DataTable";
import { CodeBlock } from "@/components/ui/CodeBlock";
import { SyntaxBox } from "@/components/ui/SyntaxBox";
import { InlineCode } from "@/components/ui/LessonElements";

export function ModernCSSContent() {
  return (
    <>
      {/* Lesson 22: Responsive Design */}
      <section id="responsive-design" className="scroll-mt-20 py-8 border-t border-[var(--border)]">
        <LessonTag module="Modern CSS" num={7} />
        <LessonHeading chapter="22" title="Responsive Design" />
        <LessonLead>
          Responsive design ensures your site looks great on every screen — from
          phones to ultrawide monitors. It relies on fluid layouts, flexible
          images, and media queries.
        </LessonLead>

        <SectionCard title="Media Query Breakpoints">
          <DataTable
            headers={["Breakpoint", "Width", "Target"]}
            rows={[
              [<InlineCode>sm</InlineCode>, "640px", "Large phones (landscape)"],
              [<InlineCode>md</InlineCode>, "768px", "Tablets"],
              [<InlineCode>lg</InlineCode>, "1024px", "Small laptops"],
              [<InlineCode>xl</InlineCode>, "1280px", "Desktops"],
              [<InlineCode>2xl</InlineCode>, "1536px", "Large screens"],
            ]}
          />
        </SectionCard>

        <SectionCard title="Responsive CSS Reference">
          <p className="text-sm text-[var(--muted)] mb-3">
            The tools that make a layout adapt, and when to reach for each one.
            Choose the technique that fits the situation — don&rsquo;t add
            breakpoints for every screen size.
          </p>
          <DataTable
            codeColumns={[2]}
            headers={["Technique", "What it does", "Example"]}
            rows={[
              ["Media queries", "Apply styles only when a condition is true", "@media (min-width: 768px) { ... }"],
              ["Mobile-first", "Write base styles for small screens, then enhance", "Base = mobile; @media (min-width) adds layout"],
              ["Breakpoints", "Widths where the layout intentionally changes", "640 / 768 / 1024 / 1280px — only where needed"],
              ["Fluid sizing", "Values that scale smoothly with the viewport", "font-size: clamp(1rem, 2vw, 2rem)"],
              ["clamp()", "A value with a min, a preferred, and a max", "clamp(200px, 50%, 400px)"],
              ["Responsive units", "Units that follow the viewport or font", "%, vw, vh, rem, ch"],
              ["Responsive images", "Images that never overflow their container", "img { max-width: 100%; height: auto; }"],
              ["Flexible layouts", "Layouts that reorganize by available space", "grid-template-columns: repeat(auto-fit, minmax(240px, 1fr))"],
            ]}
          />
        </SectionCard>

        <SyntaxBox title="Media Query Syntax">{`/* Mobile first — base styles are for mobile */
.container {
  padding: 16px;
}

/* Tablet and up */
@media (min-width: 768px) {
  .container {
    padding: 24px;
    max-width: 720px;
    margin: 0 auto;
  }
}

/* Desktop */
@media (min-width: 1024px) {
  .container {
    max-width: 960px;
  }
}`}</SyntaxBox>

        <CodeBlock
          index={22}
          title="Responsive grid layout"
          html={'<div class="resp-grid">\n  <div class="card">1</div>\n  <div class="card">2</div>\n  <div class="card">3</div>\n  <div class="card">4</div>\n  <div class="card">5</div>\n  <div class="card">6</div>\n</div>'}
          css={`.resp-grid { display: grid; gap: 12px; padding: 12px; background: #eef2ff; border-radius: 12px; }
.card { padding: 24px; background: linear-gradient(135deg, #4f46e5, #7c3aed); color: #fff; border-radius: 10px; font-weight: 800; text-align: center; }
/* Mobile: 1 column */
@media (min-width: 640px) { .resp-grid { grid-template-columns: repeat(2, 1fr); } }
@media (min-width: 1024px) { .resp-grid { grid-template-columns: repeat(3, 1fr); } }`}
        />

        <TipCard variant="best">
          <ul className="list-disc space-y-1 pl-5">
            <li><b>Mobile first:</b> write base styles for mobile, add complexity with <InlineCode>min-width</InlineCode>.</li>
            <li>Use <InlineCode>clamp()</InlineCode> for fluid typography: <InlineCode>font-size: clamp(1rem, 2.5vw, 1.5rem)</InlineCode>.</li>
            <li>Test with browser DevTools device mode and real devices.</li>
          </ul>
        </TipCard>

        <TipCard variant="summary">
          <ul className="list-disc space-y-1 pl-5">
            <li>Media queries: <InlineCode>@media (min-width: 768px)</InlineCode>.</li>
            <li>Mobile-first approach: base → larger screens.</li>
            <li>Fluid typography with <InlineCode>clamp()</InlineCode>.</li>
          </ul>
        </TipCard>
      </section>

      {/* Lesson 23: CSS Variables */}
      <section id="css-variables" className="scroll-mt-20 py-8 border-t border-[var(--border)]">
        <LessonTag module="Modern CSS" num={7} />
        <LessonHeading chapter="23" title="CSS Variables" />
        <LessonLead>
          CSS Custom Properties (variables) let you store values and reuse them
          throughout your stylesheet. They cascade, can be scoped, and can be
          changed with JavaScript.
        </LessonLead>

        <SyntaxBox title="Defining & Using Variables">{`:root {
  --primary: #4f46e5;
  --radius: 12px;
  --spacing: 1rem;
}

.button {
  background: var(--primary);
  border-radius: var(--radius);
  padding: var(--spacing);
}

/* Scoped variable */
.card {
  --card-bg: #eef2ff;
  background: var(--card-bg);
}`}</SyntaxBox>

        <CodeBlock
          index={23}
          title="Theme switching with CSS variables"
          html={'<div class="theme-demo">\n  <div class="themed-card">\n    <h3>Themed Card</h3>\n    <p>This card uses CSS variables for theming.</p>\n    <button>Action</button>\n  </div>\n</div>'}
          css={`:root { --brand: #4f46e5; --bg: #eef2ff; --radius: 12px; }
[data-theme="dark"] { --brand: #818cf8; --bg: #191f38; }

.themed-card { background: var(--bg); border: 2px solid var(--brand); border-radius: var(--radius); padding: 20px; max-width: 300px; }
.themed-card h3 { color: var(--brand); margin-bottom: 8px; }
.themed-card p { font-size: .9rem; color: #5c6579; margin-bottom: 12px; }
.themed-card button { background: var(--brand); color: #fff; border: none; padding: 8px 16px; border-radius: 8px; font-weight: 700; cursor: pointer; }`}
        />

        <TipCard variant="best">
          <ul className="list-disc space-y-1 pl-5">
            <li>Define global variables on <InlineCode>:root</InlineCode> for site-wide theming.</li>
            <li>Fallback values: <InlineCode>var(--color, #4f46e5)</InlineCode>.</li>
            <li>Change variables with JS for dynamic themes: <InlineCode>document.documentElement.style.setProperty('--primary', '#ec4899')</InlineCode>.</li>
          </ul>
        </TipCard>

        <TipCard variant="summary">
          <ul className="list-disc space-y-1 pl-5">
            <li>Define with <InlineCode>--name: value</InlineCode>, use with <InlineCode>var(--name)</InlineCode>.</li>
            <li>Cascade: inner scopes can override outer scopes.</li>
            <li>Perfect for themes, design systems, and component variants.</li>
          </ul>
        </TipCard>
      </section>

      {/* Lesson 24: CSS Functions */}
      <section id="css-functions" className="scroll-mt-20 py-8 border-t border-[var(--border)]">
        <LessonTag module="Modern CSS" num={7} />
        <LessonHeading chapter="24" title="CSS Functions" />
        <LessonLead>
          CSS has many built-in functions that calculate values, create
          gradients, transform elements, and more.
        </LessonLead>

        <SectionCard title="Essential CSS Functions">
          <DataTable
            codeColumns={[0, 2]}
            headers={["Function", "What it does", "Example"]}
            rows={[
              ["calc()", "Math with mixed units", "calc(100% - 20px)"],
              ["min()", "Pick the smaller of the values", "min(100%, 500px)"],
              ["max()", "Pick the larger of the values", "max(300px, 50%)"],
              ["clamp()", "Fluid value between a min and max", "clamp(1rem, 2.5vw, 2rem)"],
              ["minmax()", "Grid track with min and max size", "minmax(200px, 1fr)"],
              ["var()", "Use a custom property, with fallback", "var(--primary, #4f46e5)"],
              ["url()", "Reference an external resource", "url('bg.png')"],
              ["attr()", "Read an HTML attribute as content", "content: attr(data-label)"],
              ["rgb() / rgba()", "Red-Green-Blue, optional alpha", "rgb(79, 70, 229) / rgba(79, 70, 229, 0.5)"],
              ["hsl() / hsla()", "Hue-Saturation-Lightness, optional alpha", "hsl(245, 60%, 55%) / hsla(245, 60%, 55%, 0.5)"],
            ]}
          />
        </SectionCard>

        <SyntaxBox title="clamp() for fluid typography">{`/* Never smaller than 16px, preferred 2vw, never larger than 32px */
h1 {
  font-size: clamp(1rem, 2.5vw, 2rem);
}

/* Responsive spacing */
section {
  padding: clamp(1rem, 4vw, 3rem);
}`}</SyntaxBox>

        <CodeBlock
          index={24}
          title="calc() for mixed-unit layouts"
          html={'<div class="calc-demo">\n  <div class="sidebar">Sidebar: 250px</div>\n  <div class="content">Content: calc(100% - 250px)</div>\n</div>'}
          css={`.calc-demo { display: flex; min-height: 120px; background: #eef2ff; border-radius: 12px; overflow: hidden; }
.sidebar { width: 250px; background: linear-gradient(135deg, #4f46e5, #7c3aed); color: #fff; padding: 20px; font-weight: 700; display: grid; place-items: center; }
.content { width: calc(100% - 250px); padding: 20px; font-weight: 700; display: grid; place-items: center; color: #4f46e5; }`}
        />

        <TipCard variant="best">
          <ul className="list-disc space-y-1 pl-5">
            <li><InlineCode>clamp()</InlineCode> replaces media queries for fluid typography.</li>
            <li><InlineCode>calc()</InlineCode> lets you mix units: <InlineCode>calc(100vh - 60px)</InlineCode>.</li>
            <li>Use <InlineCode>min()</InlineCode> and <InlineCode>max()</InlineCode> for responsive constraints.</li>
          </ul>
        </TipCard>

        <TipCard variant="summary">
          <ul className="list-disc space-y-1 pl-5">
            <li><InlineCode>calc()</InlineCode>: math with units.</li>
            <li><InlineCode>clamp(min, preferred, max)</InlineCode>: fluid values.</li>
            <li><InlineCode>var()</InlineCode>: custom properties with fallbacks.</li>
            <li>CSS functions make responsive design much simpler.</li>
          </ul>
        </TipCard>
      </section>
    </>
  );
}
