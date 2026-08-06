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

        <SectionCard title="Media Query Breakpoints" icon="📱" iconBg="bg-[var(--primary-soft)]">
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

        <SectionCard title="Essential CSS Functions" icon="⚙️" iconBg="bg-[var(--primary-soft)]">
          <DataTable
            headers={["Function", "Example", "Purpose"]}
            rows={[
              [<InlineCode>calc()</InlineCode>, <InlineCode>calc(100% - 20px)</InlineCode>, "Math with mixed units"],
              [<InlineCode>clamp()</InlineCode>, <InlineCode>clamp(1rem, 2.5vw, 2rem)</InlineCode>, "Min/max with preferred value"],
              [<InlineCode>min()</InlineCode>, <InlineCode>min(100%, 500px)</InlineCode>, "Smaller of two values"],
              [<InlineCode>max()</InlineCode>, <InlineCode>max(300px, 50%)</InlineCode>, "Larger of two values"],
              [<InlineCode>var()</InlineCode>, <InlineCode>var(--primary, #4f46e5)</InlineCode>, "Use custom property with fallback"],
              [<InlineCode>linear-gradient()</InlineCode>, <InlineCode>linear-gradient(135deg, #4f46e5, #7c3aed)</InlineCode>, "Create gradient"],
              [<InlineCode>rgb() / hsl()</InlineCode>, <InlineCode>rgb(79, 70, 229)</InlineCode>, "Define colors with alpha support"],
              [<InlineCode>url()</InlineCode>, <InlineCode>url("image.png")</InlineCode>, "Reference external resources"],
              [<InlineCode>attr()</InlineCode>, <InlineCode>content: attr(data-label)</InlineCode>, "Read HTML attribute value"],
              [<InlineCode>counter()</InlineCode>, <InlineCode>counter-increment: step</InlineCode>, "Auto-numbering"],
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
