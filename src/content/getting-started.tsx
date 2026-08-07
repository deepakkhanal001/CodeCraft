import {
  LessonTag,
  LessonHeading,
  LessonLead,
  SectionCard,
  InlineCode,
} from "@/components/ui/LessonElements";
import { InfoCard } from "@/components/ui/InfoCard";
import { TipCard } from "@/components/ui/TipCard";
import { DataTable } from "@/components/ui/DataTable";
import { CodeBlock } from "@/components/ui/CodeBlock";
import { SyntaxBox } from "@/components/ui/SyntaxBox";

export function GettingStartedContent() {
  return (
    <>
      {/* Lesson 1: Introduction */}
      <section id="intro" className="scroll-mt-20 py-8 border-t border-[var(--border)]">
        <LessonTag module="Getting Started" num={1} />
        <LessonHeading chapter="01" title="Introduction to CSS" />
        <LessonLead>
          CSS (Cascading Style Sheets) is the language that controls how a web
          page looks. HTML builds the structure of a page; CSS handles colors,
          fonts, spacing, and layout.
        </LessonLead>

        <div className="grid gap-4 sm:grid-cols-3">
          <InfoCard icon="💡" title="What is CSS?">
            <b>CSS</b> stands for <b>Cascading Style Sheets</b>. It describes{" "}
            <i>how</i> HTML elements are displayed on screen, paper or in other
            media. It controls colors, fonts, spacing, layout and animation.
          </InfoCard>
          <InfoCard icon="🎯" title="Purpose">
            CSS separates <b>content</b> (HTML) from <b>presentation</b> (style).
            One CSS file can restyle an entire website, keeping code clean, fast
            and easy to maintain.
          </InfoCard>
          <InfoCard icon="🌍" title="Real-World Use">
            Every website you visit — YouTube, Amazon, Google — uses CSS.
            Designers use it for branding, developers for responsive layouts.
          </InfoCard>
        </div>

        <SectionCard title="A Short History" icon="📖" iconBg="bg-[var(--primary-soft)]">
          <div className="relative ml-3 border-l-2 border-[var(--primary)] pl-6 space-y-6">
            <div>
              <span className="text-[11px] font-extrabold tracking-wider text-[var(--accent)]">1994</span>
              <h4 className="font-bold text-[var(--text)]">The Idea</h4>
              <p className="text-sm text-[var(--muted)]">Håkon Wium Lie proposes CSS while working at CERN.</p>
            </div>
            <div>
              <span className="text-[11px] font-extrabold tracking-wider text-[var(--accent)]">1996</span>
              <h4 className="font-bold text-[var(--text)]">CSS 1</h4>
              <p className="text-sm text-[var(--muted)]">First W3C recommendation. Fonts, colors, margins and basic selectors.</p>
            </div>
            <div>
              <span className="text-[11px] font-extrabold tracking-wider text-[var(--accent)]">1998</span>
              <h4 className="font-bold text-[var(--text)]">CSS 2</h4>
              <p className="text-sm text-[var(--muted)]">Positioning, z-index, media types, pseudo-classes like <InlineCode>:hover</InlineCode>.</p>
            </div>
            <div>
              <span className="text-[11px] font-extrabold tracking-wider text-[var(--accent)]">2011–2015</span>
              <h4 className="font-bold text-[var(--text)]">CSS 2.1 + CSS3 modules</h4>
              <p className="text-sm text-[var(--muted)]">CSS3 splits into modules: Selectors, Media Queries, Flexbox, Transforms, Animations.</p>
            </div>
            <div>
              <span className="text-[11px] font-extrabold tracking-wider text-[var(--accent)]">2017–today</span>
              <h4 className="font-bold text-[var(--text)]">Modern CSS</h4>
              <p className="text-sm text-[var(--muted)]">CSS Grid, Custom Properties, <InlineCode>clamp()</InlineCode>, <InlineCode>:is()</InlineCode>, container queries.</p>
            </div>
          </div>
        </SectionCard>

        <SectionCard title="CSS Versions at a Glance" icon="⚡" iconBg="bg-[var(--info-soft)]">
          <DataTable
            headers={["Version", "Year", "Notable features"]}
            rows={[
              [<b>CSS 1</b>, "1996", "Fonts, colors, text align, margins, borders"],
              [<b>CSS 2 / 2.1</b>, "1998 / 2011", "Positioning, z-index, media types, :hover"],
              [<b>CSS 3 (modules)</b>, "2011+", "Selectors, Flexbox, Grid, Animations, Gradients"],
              [<b>Modern CSS</b>, "2020+", "Custom Properties, clamp(), container queries"],
            ]}
          />
        </SectionCard>

        <SectionCard title="CSS vs HTML" icon="🔧" iconBg="bg-[var(--success-soft)]">
          <DataTable
            headers={["", "HTML (Structure)", "CSS (Presentation)"]}
            rows={[
              [<b>Job</b>, "Defines headings, paragraphs, images, links", "Defines colors, fonts, layout, animations"],
              [<b>Answers</b>, '"What is this content?"', '"How should it look?"'],
              [<b>Syntax</b>, <>Tags like <InlineCode>&lt;p&gt;</InlineCode></>, <>Rules like <InlineCode>p {"{"} color: red; {"}"}</InlineCode></>],
              [<b>Analogy</b>, "Bones / skeleton", "Skin, clothes & make-up"],
            ]}
          />
        </SectionCard>

        <CodeBlock
          index={1}
          title="Style one paragraph with CSS"
          html={'<p class="welcome">Hello, CSS World!</p>'}
          css={`.welcome {
  color: #ffffff;
  background: linear-gradient(135deg, #4f46e5, #7c3aed);
  font-size: 22px;
  font-weight: 800;
  padding: 18px 24px;
  border-radius: 12px;
  text-align: center;
}`}
        />

        <TipCard variant="best">
          <ul className="list-disc space-y-1 pl-5">
            <li>Keep style sheets in an external <InlineCode>.css</InlineCode> file and link it in the <InlineCode>&lt;head&gt;</InlineCode>.</li>
            <li>Use semantic class names that describe purpose (<InlineCode>.nav-item</InlineCode>), not appearance (<InlineCode>.red-text</InlineCode>).</li>
            <li>Start simple: style the page, then the sections, then small components.</li>
          </ul>
        </TipCard>

        <TipCard variant="mistake">
          <ul className="list-disc space-y-1 pl-5">
            <li>Styling everything inline — hard to maintain and reuse.</li>
            <li>Using HTML attributes like <InlineCode>align</InlineCode> or <InlineCode>font</InlineCode> instead of CSS.</li>
            <li>Copying code without understanding the selector being used.</li>
          </ul>
        </TipCard>

        <TipCard variant="summary">
          <ul className="list-disc space-y-1 pl-5">
            <li>CSS = Cascading Style Sheets — the visual layer of the web.</li>
            <li>It separates content (HTML) from design, improving maintainability.</li>
            <li>History: CSS1 (1996) → CSS2 (1998) → CSS3 modules → modern CSS.</li>
          </ul>
        </TipCard>
      </section>

      {/* Lesson 2: CSS Syntax */}
      <section id="syntax" className="scroll-mt-20 py-8 border-t border-[var(--border)]">
        <LessonTag module="Getting Started" num={1} />
        <LessonHeading chapter="02" title="CSS Syntax" />
        <LessonLead>
          Every CSS rule follows one simple pattern. Master these five words and
          you can read any stylesheet on the internet.
        </LessonLead>

        <SectionCard title="Anatomy of a Rule Set" icon="🎛️" iconBg="bg-[var(--primary-soft)]">
          <SyntaxBox title="Rule Set Anatomy">{`selector {
  property: value;
  property2: value2;
}`}</SyntaxBox>
          <DataTable
            headers={["Part", "Description"]}
            rows={[
              [<b>Selector</b>, <>Points to the HTML element(s) to style. E.g. <InlineCode>h1</InlineCode>, <InlineCode>.btn</InlineCode>, <InlineCode>#logo</InlineCode>.</>],
              [<b>Declaration</b>, <>One style instruction: a <b>property</b> followed by a <b>value</b>, ending with a semicolon.</>],
              [<b>Property</b>, <>The aspect you want to change, e.g. <InlineCode>color</InlineCode>, <InlineCode>font-size</InlineCode>.</>],
              [<b>Value</b>, <>The setting you give the property, e.g. <InlineCode>red</InlineCode>, <InlineCode>16px</InlineCode>.</>],
              [<b>Rule Set</b>, <>The whole block: selector + braces <InlineCode>{"{ }"}</InlineCode> + declarations.</>],
            ]}
          />
        </SectionCard>

        <SectionCard title="Comments in CSS" icon="💬" iconBg="bg-[var(--info-soft)]">
          <p className="text-sm text-[var(--muted)] mb-2">Comments are ignored by the browser and help humans understand the code.</p>
          <SyntaxBox title="CSS Comment">{`/* This is a single-line comment */
p {
  color: blue; /* comments can also sit inside rules */
}
/*
  This comment
  spans multiple lines
*/`}</SyntaxBox>
        </SectionCard>

        <CodeBlock
          index={2}
          title="Selector, property, value in action"
          html={'<h1>Heading</h1>\n<p>A normal paragraph.</p>\n<p class="note">A note with a class.</p>'}
          css={`/* element selector */
h1 { color: #1a2030; font-size: 28px; }

/* element selector, two declarations */
p  { font-size: 16px; }

/* class selector */
.note { color: #4f46e5; font-weight: 700; }`}
        />

        <TipCard variant="best">
          <ul className="list-disc space-y-1 pl-5">
            <li>Put a space between <InlineCode>property:</InlineCode> and its value.</li>
            <li>Always end a declaration with a semicolon — even the last one.</li>
            <li>Use lowercase property names and meaningful comments sparingly.</li>
          </ul>
        </TipCard>

        <TipCard variant="mistake">
          <ul className="list-disc space-y-1 pl-5">
            <li>Forgetting the semicolon — the next declaration gets ignored.</li>
            <li>Using <InlineCode>=</InlineCode> instead of <InlineCode>:</InlineCode> inside a rule.</li>
            <li>Writing a value with a typo (e.g. <InlineCode>red</InlineCode> vs <InlineCode>re d</InlineCode>).</li>
          </ul>
        </TipCard>

        <TipCard variant="summary">
          <ul className="list-disc space-y-1 pl-5">
            <li>A rule = <b>selector</b> + <b>{"{ declaration; declaration; }"}</b>.</li>
            <li>A declaration = <b>property: value;</b>.</li>
            <li>Comments <InlineCode>{"/* ... */"}</InlineCode> are free documentation.</li>
          </ul>
        </TipCard>
      </section>

      {/* Lesson 3: Ways to Add CSS */}
      <section id="ways-to-add-css" className="scroll-mt-20 py-8 border-t border-[var(--border)]">
        <LessonTag module="Getting Started" num={1} />
        <LessonHeading chapter="03" title="Ways to Add CSS" />
        <LessonLead>
          There are four ways to attach styles to a page. Each has a place, and
          every professional project uses one of them predominantly.
        </LessonLead>

        <DataTable
          headers={["Method", "How", "Where used", "Priority"]}
          rows={[
            [<b>Inline</b>, <>Style attribute on the element</>, "Quick one-off fix, JS-driven styling", "Highest"],
            [<b>Internal</b>, <><InlineCode>&lt;style&gt;</InlineCode> tag in <InlineCode>&lt;head&gt;</InlineCode></>, "Single-page demos, landing pages", "Medium"],
            [<b>External</b>, <>Linked <InlineCode>&lt;link rel="stylesheet"&gt;</InlineCode></>, "Real websites — reuse across pages", "Low"],
            [<b>@import</b>, <><InlineCode>@import url(...)</InlineCode> inside CSS</>, "Rarely; bundlers pre-process it", "Low"],
          ]}
        />

        <div className="grid gap-4 sm:grid-cols-3">
          <InfoCard icon="📝" title="Inline">
            Styles only that element. Write inside <InlineCode>style="..."</InlineCode>. Overrides other methods.
          </InfoCard>
          <InfoCard icon="📄" title="Internal">
            Styles for the current page only. Lives in a <InlineCode>&lt;style&gt;</InlineCode> block in the head.
          </InfoCard>
          <InfoCard icon="🌐" title="External">
            The professional choice: one file for the whole site. Cached by the browser → faster loads.
          </InfoCard>
        </div>

        <CodeBlock
          index={3}
          title="Inline — style attribute"
          html={'<p style="color: #4f46e5; font-weight: 800;">I am styled inline.</p>'}
          css="/* No separate CSS needed for inline styles. */"
        />

        <CodeBlock
          index={3}
          title="Internal — style in the head"
          html={'<head>\n  <style>\n    .tagline { color: #16a34a; font-style: italic; }\n  </style>\n</head>\n<body>\n  <p class="tagline">Styled from the page head.</p>\n</body>'}
        />

        <CodeBlock
          index={3}
          title="External — linked file"
          html={'<head>\n  <link rel="stylesheet" href="styles.css">\n</head>\n<body>\n  <p class="byline">Styled from styles.css.</p>\n</body>'}
          css={`.byline {
  color: #7c3aed;
  letter-spacing: 1px;
  text-transform: uppercase;
}`}
        />

        <CodeBlock
          index={3}
          title="@import inside CSS"
          html={'<p class="imported">Loaded via @import in the stylesheet.</p>'}
          css={`@import url("base.css");

.imported { color: #0891b2; font-weight: 700; }`}
        />

        <TipCard variant="performance">
          <p className="text-sm">Use an external file and cache it — the browser downloads it once. Avoid <InlineCode>@import</InlineCode> on production: it blocks rendering.</p>
        </TipCard>

        <TipCard variant="best">
          <ul className="list-disc space-y-1 pl-5">
            <li>Inline styles only for dynamic, element-specific values (often set by JavaScript).</li>
            <li>Prefer external stylesheets for maintainability and caching.</li>
            <li>Place the <InlineCode>&lt;link&gt;</InlineCode> in the <InlineCode>&lt;head&gt;</InlineCode> so the page paints styled, not blank.</li>
          </ul>
        </TipCard>

        <TipCard variant="summary">
          <ul className="list-disc space-y-1 pl-5">
            <li>Priority: <b>inline &gt; internal &gt; external</b> (for equal specificity).</li>
            <li>External CSS is the industry standard for real websites.</li>
          </ul>
        </TipCard>
      </section>
    </>
  );
}
