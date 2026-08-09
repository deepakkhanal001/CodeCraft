import {
  LessonTag,
  LessonHeading,
  LessonLead,
  SectionCard,
} from "@/components/ui/LessonElements";
import { TipCard } from "@/components/ui/TipCard";
import { DataTable } from "@/components/ui/DataTable";
import { CodeBlock } from "@/components/ui/CodeBlock";
import { InlineCode } from "@/components/ui/LessonElements";

export function SelectorsContent() {
  return (
    <>
      {/* Lesson 4: Selectors */}
      <section id="selectors" className="scroll-mt-20 py-8 border-t border-[var(--border)]">
        <LessonTag module="Selectors & Values" num={2} />
        <LessonHeading chapter="04" title="CSS Selectors" />
        <LessonLead>
          Selectors are how CSS chooses which elements to style. Learning
          selectors well means writing less CSS that does more.
        </LessonLead>

        <SectionCard title="Basic Selectors">
          <DataTable
            headers={["Selector", "Example", "Targets"]}
            rows={[
              [<b>Universal</b>, <InlineCode>*</InlineCode>, "Every element"],
              [<b>Type</b>, <InlineCode>p</InlineCode>, <>All &lt;p&gt; elements</>],
              [<b>Class</b>, <InlineCode>.card</InlineCode>, <>All elements with <InlineCode>class="card"</InlineCode></>],
              [<b>ID</b>, <InlineCode>#header</InlineCode>, <>The single element with <InlineCode>id="header"</InlineCode></>],
              [<b>Grouping</b>, <InlineCode>h1, h2, h3</InlineCode>, "All matched by any selector in the list"],
            ]}
          />
        </SectionCard>

        <SectionCard title="Combinators (relationships)">
          <DataTable
            headers={["Combinator", "Symbol", "Example", "Meaning"]}
            rows={[
              [<b>Descendant</b>, "(space)", <InlineCode>div p</InlineCode>, <>Any &lt;p&gt; inside a &lt;div&gt;</>],
              [<b>Child</b>, <InlineCode>&gt;</InlineCode>, <InlineCode>ul &gt; li</InlineCode>, <>&lt;li&gt; that is a direct child of &lt;ul&gt;</>],
              [<b>Adjacent sibling</b>, <InlineCode>+</InlineCode>, <InlineCode>h2 + p</InlineCode>, <>&lt;p&gt; immediately after an &lt;h2&gt;</>],
              [<b>General sibling</b>, <InlineCode>~</InlineCode>, <InlineCode>h2 ~ p</InlineCode>, <>Any &lt;p&gt; that follows an &lt;h2&gt;</>],
            ]}
          />
        </SectionCard>

        <SectionCard title="Attribute Selectors">
          <DataTable
            headers={["Pattern", "Example", "Matches when…"]}
            rows={[
              [<InlineCode>[attr]</InlineCode>, <InlineCode>[disabled]</InlineCode>, "attribute exists"],
              [<InlineCode>[attr="v"]</InlineCode>, <InlineCode>[type="text"]</InlineCode>, "exact value"],
              [<InlineCode>[attr^="v"]</InlineCode>, <InlineCode>[href^="https"]</InlineCode>, "value starts with v"],
              [<InlineCode>[attr$="v"]</InlineCode>, <InlineCode>[href$=".pdf"]</InlineCode>, "value ends with v"],
              [<InlineCode>[attr*="v"]</InlineCode>, <InlineCode>[class*="btn"]</InlineCode>, "value contains v"],
            ]}
          />
        </SectionCard>

        <SectionCard title="Pseudo-classes (states)">
          <p className="text-sm text-[var(--muted)] mb-3">
            Pseudo-classes select elements based on state or position. They start
            with a single colon <InlineCode>:</InlineCode>.
          </p>
          <DataTable
            headers={["Pseudo-class", "Effect"]}
            rows={[
              [<InlineCode>:hover</InlineCode>, "When the pointer is over the element"],
              [<InlineCode>:active</InlineCode>, "While it is being clicked"],
              [<InlineCode>:focus</InlineCode>, "When it has keyboard focus"],
              [<InlineCode>:first-child / :last-child</InlineCode>, "First or last child of its parent"],
              [<InlineCode>:nth-child(2)</InlineCode>, <>The 2nd child; also <InlineCode>:nth-child(odd)</InlineCode> or <InlineCode>3n+1</InlineCode></>],
              [<InlineCode>:not(sel)</InlineCode>, "Everything except those matching sel"],
              [<InlineCode>:is(a, b)</InlineCode>, "Matches a or b"],
              [<InlineCode>:checked</InlineCode>, "Checked checkbox / radio"],
              [<InlineCode>:disabled</InlineCode>, "Disabled form controls"],
            ]}
          />
        </SectionCard>

        <SectionCard title="Pseudo-elements (parts of an element)">
          <p className="text-sm text-[var(--muted)] mb-3">
            Pseudo-elements style a <i>part</i> of an element. They use two
            colons <InlineCode>::</InlineCode>.
          </p>
          <DataTable
            headers={["Pseudo-element", "Effect"]}
            rows={[
              [<InlineCode>::before</InlineCode>, "Inserts content before the element"],
              [<InlineCode>::after</InlineCode>, "Inserts content after the element"],
              [<InlineCode>::first-letter</InlineCode>, "First letter (drop caps)"],
              [<InlineCode>::first-line</InlineCode>, "First line of a block of text"],
              [<InlineCode>::selection</InlineCode>, "Text the user selects with the mouse"],
              [<InlineCode>::placeholder</InlineCode>, "Placeholder text in inputs"],
              [<InlineCode>::marker</InlineCode>, "The bullet or number of a list item"],
            ]}
          />
        </SectionCard>

        <CodeBlock
          index={4}
          title="Hover, focus, ::before, ::after"
          html={'<a class="link" href="#">Hover me</a>\n<ul class="menu">\n  <li>Home</li>\n  <li class="active">Courses</li>\n  <li>About</li>\n</ul>'}
          css={`.link { color: #4f46e5; font-weight: 700; text-decoration: none; }
.link:hover { color: #7c3aed; text-decoration: underline; }
.link::after { content: " \\2192"; }

.menu { list-style: none; display: flex; gap: 14px; padding: 0; margin: 14px 0 0; }
.menu li { padding: 6px 14px; border-radius: 8px; }
.menu li:hover { background: #eef2ff; }
.menu li.active { background: #4f46e5; color: #fff; font-weight: 700; }`}
        />

        <SectionCard title="Selectors Reference — Full List">
          <p className="text-sm text-[var(--muted)] mb-3">
            Every selector you need, from universal to modern relational
            selectors. Specificity is shown as
            <InlineCode>ID-class-element</InlineCode>.
          </p>
          <DataTable
            filterable
            filterPlaceholder="Filter selectors (e.g. sibling, :has, attribute)"
            caption="CSS selector reference"
            codeColumns={[1, 3]}
            headers={["Selector", "Syntax", "What it selects", "Example", "Specificity", "Practical use"]}
            rows={[
              ["Universal", "*", "Every element", "* { box-sizing: border-box; }", "0-0-0", "Global resets and defaults"],
              ["Element (type)", "element", "All elements of that tag", "p { line-height: 1.6; }", "0-0-1", "Base styles for HTML tags"],
              ["Class", ".name", "Elements with that class", ".card { border-radius: 12px; }", "0-1-0", "Reusable components"],
              ["ID", "#name", "The single element with that id", "#logo { width: 40px; }", "1-0-0", "Unique page anchors"],
              ["Grouping", "a, b, c", "Any selector in the list", "h1, h2 { color: #1f2937; }", "each in the list", "Share one rule across selectors"],
              ["Descendant", "a b", "Any b inside a", "nav a { text-decoration: none; }", "0-0-2", "Scope styles to a section"],
              ["Child", "a > b", "Direct child b of a", "ul > li { margin: 0; }", "0-0-2", "Style only top-level items"],
              ["Adjacent sibling", "a + b", "b immediately after a", "h2 + p { margin-top: 0; }", "0-0-2", "Space right under headings"],
              ["General sibling", "a ~ b", "Any b after a", "h2 ~ p { color: #6b7280; }", "0-0-2", "Style all following siblings"],
              ["Attribute", "[attr]", "Elements having the attribute", "[disabled] { opacity: 0.5; }", "0-1-0", "Style by presence or value"],
              ["Pseudo-class", ":state", "Element in a particular state", "a:hover { color: #7c3aed; }", "0-1-0", "Interactions and positions"],
              ["Pseudo-element", "::part", "A part of the element", "p::first-line { font-weight: 700; }", "0-0-1", "Decorative parts of text"],
              [":is()", ":is(a, b)", "Matches a or b", ":is(h1, h2) { letter-spacing: -0.01em; }", "most specific argument", "Group selectors, keep readability"],
              [":where()", ":where(a, b)", "Matches a or b at zero specificity", ":where(.card, .panel) { padding: 16px; }", "0-0-0", "Easily-overridable base styles"],
              [":not()", ":not(sel)", "Everything except sel", "input:not([type='checkbox']) { display: block; }", "most specific argument", "Exclude a subset"],
              [":has()", ":has(sel)", "An element that contains sel", "figure:has(figcaption) { padding: 12px; }", "most specific argument", "Style a parent based on its children"],
            ]}
          />
        </SectionCard>

        <SectionCard title="Specificity (why some rules win)">
          <p className="text-sm text-[var(--muted)] mb-3">When two rules target the same element, the more specific selector wins. Specificity is written as four numbers: <InlineCode>inline</InlineCode>-<InlineCode>ID</InlineCode>-<InlineCode>class</InlineCode>-<InlineCode>element</InlineCode>.</p>
          <DataTable
            headers={["Selector type", "Specificity", "Example", "Notes"]}
            rows={[
              [<b>Inline style</b>, <InlineCode>1-0-0-0</InlineCode>, <InlineCode>style="color: red"</InlineCode>, "Wins over every stylesheet rule"],
              [<b>ID</b>, <InlineCode>0-1-0-0</InlineCode>, <InlineCode>#header</InlineCode>, "One per page; best used for anchors"],
              [<b>Class</b>, <InlineCode>0-0-1-0</InlineCode>, <InlineCode>.card</InlineCode>, "The workhorse for components"],
              [<b>Attribute</b>, <InlineCode>0-0-1-0</InlineCode>, <InlineCode>[type="text"]</InlineCode>, "Counts the same as a class"],
              [<b>Pseudo-class</b>, <InlineCode>0-0-1-0</InlineCode>, <InlineCode>:hover</InlineCode>, "Counts the same as a class"],
              [<b>Element</b>, <InlineCode>0-0-0-1</InlineCode>, <InlineCode>p</InlineCode>, "Base element styles"],
              [<b>Pseudo-element</b>, <InlineCode>0-0-0-1</InlineCode>, <InlineCode>::before</InlineCode>, "Counts the same as an element"],
              [<b>Universal</b>, <InlineCode>0-0-0-0</InlineCode>, <InlineCode>*</InlineCode>, "Zero specificity; never wins alone"],
            ]}
          />
          <div className="mt-4 rounded-xl border border-[var(--border)] bg-[var(--surface2)]/50 p-4 text-sm leading-relaxed text-[var(--text-secondary)]">
            <p className="mb-2 font-bold text-[var(--text)]">Which rule wins?</p>
            <ul className="list-disc space-y-1.5 pl-5">
              <li><InlineCode>.card</InlineCode> <b>beats</b> <InlineCode>div</InlineCode> — a class outranks an element.</li>
              <li><InlineCode>#header .nav a</InlineCode> <b>beats</b> <InlineCode>.nav a</InlineCode> — an ID outranks any number of classes.</li>
              <li>Ties are broken by <b>source order</b>: the last rule in the stylesheet wins.</li>
              <li><InlineCode>!important</InlineCode> jumps to the front, but only beats another <InlineCode>!important</InlineCode> with higher specificity.</li>
            </ul>
          </div>
        </SectionCard>

        <TipCard variant="best">
          <ul className="list-disc space-y-1 pl-5">
            <li>Prefer classes over IDs and element selectors — reusable and low specificity.</li>
            <li>Keep selectors shallow: <InlineCode>.nav a</InlineCode>, not <InlineCode>header div ul li a</InlineCode>.</li>
            <li>Use <InlineCode>:nth-child</InlineCode> and attribute selectors to avoid extra classes.</li>
          </ul>
        </TipCard>

        <TipCard variant="mistake">
          <ul className="list-disc space-y-1 pl-5">
            <li>Fighting specificity with <InlineCode>!important</InlineCode> instead of writing cleaner selectors.</li>
            <li>Confusing child <InlineCode>&gt;</InlineCode> with descendant (space).</li>
            <li>Overusing the universal selector <InlineCode>*</InlineCode> for everything.</li>
          </ul>
        </TipCard>

        <TipCard variant="summary">
          <ul className="list-disc space-y-1 pl-5">
            <li>Basic: <InlineCode>*</InlineCode>, type, <InlineCode>.class</InlineCode>, <InlineCode>#id</InlineCode>, grouped lists.</li>
            <li>Combinators: space, <InlineCode>&gt;</InlineCode>, <InlineCode>+</InlineCode>, <InlineCode>~</InlineCode>.</li>
            <li>Pseudo-classes style states; pseudo-elements style parts.</li>
          </ul>
        </TipCard>
      </section>

      {/* Lesson 5: Colors */}
      <section id="colors" className="scroll-mt-20 py-8 border-t border-[var(--border)]">
        <LessonTag module="Selectors & Values" num={2} />
        <LessonHeading chapter="05" title="Colors" />
        <LessonLead>
          Color is the fastest way to change a page's mood. CSS gives you seven
          ways to write the same color.
        </LessonLead>

        <SectionCard title="Every Color Format">
          <DataTable
            headers={["Format", "Example", "Notes"]}
            rows={[
              [<b>Named</b>, <InlineCode>red, steelblue, gold</InlineCode>, "147 CSS color names"],
              [<b>HEX</b>, <InlineCode>#ff5733</InlineCode>, <>Red-Green-Blue in hex (RRGGBB); also 3-digit <InlineCode>#f53</InlineCode></>],
              [<b>HEX alpha</b>, <InlineCode>#ff573380</InlineCode>, "8-digit with alpha (transparency)"],
              [<b>RGB</b>, <InlineCode>rgb(255, 87, 51)</InlineCode>, "0–255 per channel"],
              [<b>RGBA</b>, <InlineCode>rgba(255, 87, 51, .5)</InlineCode>, "Adds alpha 0–1"],
              [<b>HSL</b>, <InlineCode>hsl(12, 100%, 60%)</InlineCode>, "Hue / Saturation / Lightness"],
              [<b>HSLA</b>, <InlineCode>hsla(12, 100%, 60%, .5)</InlineCode>, "HSL + alpha"],
              [<b>currentColor</b>, <InlineCode>currentColor</InlineCode>, "Uses the element's current text color"],
            ]}
          />
        </SectionCard>

        <SectionCard title="Gradients (color transitions)">
          <p className="text-sm text-[var(--muted)] mb-3">
            Gradients are background images drawn by CSS. <InlineCode>linear-gradient()</InlineCode> transitions along a line; <InlineCode>radial-gradient()</InlineCode> spreads out from a center.
          </p>
        </SectionCard>

        <CodeBlock
          index={5}
          title="Linear & radial gradients"
          html={'<div class="grad1">Linear</div>\n<div class="grad2">Radial</div>\n<div class="grad3">Conic</div>'}
          css={`.grad1 {
  background: linear-gradient(135deg, #4f46e5, #7c3aed, #ec4899);
  color: #fff; padding: 22px; border-radius: 12px; margin: 8px 0;
  text-align: center; font-weight: 800;
}
.grad2 { background: radial-gradient(circle, #fbbf24, #ea580c); color: #fff; padding: 22px; border-radius: 12px; margin: 8px 0; text-align: center; font-weight: 800; }
.grad3 { background: conic-gradient(#ef4444, #f59e0b, #22c55e, #3b82f6, #ef4444); color: #fff; padding: 22px; border-radius: 12px; margin: 8px 0; text-align: center; font-weight: 800; }`}
        />

        <TipCard variant="accessibility">
          <p>Check contrast. <InlineCode>#ccc</InlineCode> text on white fails WCAG AA. Use <InlineCode>currentColor</InlineCode> and themes via variables so dark mode stays readable.</p>
        </TipCard>

        <TipCard variant="best">
          <ul className="list-disc space-y-1 pl-5">
            <li>Store brand colors in CSS variables (<InlineCode>--primary</InlineCode>) and reuse them.</li>
            <li>Use RGBA/HSLA for overlays instead of transparent PNGs.</li>
            <li>For simple flat colors, HEX or named colors are clearest.</li>
          </ul>
        </TipCard>

        <TipCard variant="summary">
          <ul className="list-disc space-y-1 pl-5">
            <li>HEX, RGB/RGBA and HSL/HSLA are the formats you'll use daily.</li>
            <li>Alpha controls transparency (0 = invisible, 1 = solid).</li>
            <li>Gradients are images: <InlineCode>linear</InlineCode>, <InlineCode>radial</InlineCode>, <InlineCode>conic</InlineCode>.</li>
          </ul>
        </TipCard>
      </section>

      {/* Lesson 6: Units */}
      <section id="units" className="scroll-mt-20 py-8 border-t border-[var(--border)]">
        <LessonTag module="Selectors & Values" num={2} />
        <LessonHeading chapter="06" title="CSS Units" />
        <LessonLead>
          Units measure everything: fonts, widths, heights, spacing. The two
          families — absolute and relative — behave very differently.
        </LessonLead>

        <SectionCard title="Absolute units (fixed size)">
          <DataTable
            headers={["Unit", "Name", "Size"]}
            rows={[
              [<InlineCode>px</InlineCode>, "Pixel", "1/96th of an inch; the standard for screens"],
              [<InlineCode>in</InlineCode>, "Inch", "96px"],
              [<InlineCode>cm</InlineCode>, "Centimeter", "≈ 37.8px"],
              [<InlineCode>mm</InlineCode>, "Millimeter", "≈ 3.78px"],
              [<InlineCode>pt</InlineCode>, "Point", "1/72 inch ≈ 1.33px (print)"],
              [<InlineCode>pc</InlineCode>, "Pica", "12pt ≈ 16px (print)"],
            ]}
          />
        </SectionCard>

        <SectionCard title="Relative units (scale with context)">
          <DataTable
            headers={["Unit", "Relative to", "Use case"]}
            rows={[
              [<InlineCode>%</InlineCode>, "Parent element", "Layout widths, heights"],
              [<InlineCode>em</InlineCode>, "Parent's font-size", "Padding & margins that scale with text"],
              [<InlineCode>rem</InlineCode>, "Root (&lt;html&gt;) font-size", "Consistent sizing across the page"],
              [<InlineCode>vw</InlineCode>, "Viewport width", "Full-width sections"],
              [<InlineCode>vh</InlineCode>, "Viewport height", "Hero sections (100vh)"],
              [<InlineCode>vmin / vmax</InlineCode>, "Smaller / larger viewport edge", "Perfect squares, adaptive type"],
              [<InlineCode>ch</InlineCode>, 'Width of "0"', "Reading line-length limits"],
            ]}
          />
        </SectionCard>

        <SectionCard title="CSS Values Reference">
          <p className="text-sm text-[var(--muted)] mb-3">
            Every value you assign to a property has a type. Knowing the type
            tells you what the browser will accept.
          </p>
          <DataTable
            codeColumns={[0]}
            headers={["Value type", "What it is", "Examples"]}
            rows={[
              ["length", "A distance in space", "10px, 1.5rem, 2em, 5vh, 40ch"],
              ["percentage", "A fraction of the parent", "50%, 100%, 12.5%"],
              ["color", "A color value", "red, #ff5733, rgb(79,70,229), hsl(12 100% 60%), currentColor"],
              ["number", "A unitless number", "1, 1.5 (line-height), 0.5 (opacity)"],
              ["integer", "A whole number", "3 (z-index), 2 (order), 5 (columns)"],
              ["angle", "A rotation amount", "45deg, 0.5turn, 1rad, 100grad"],
              ["time", "A duration", "0.3s, 500ms (transitions and animations)"],
              ["frequency", "A sound frequency", "15Hz, 1kHz (used in some speech media)"],
              ["resolution", "Dots per unit", "96dpi, 2x (in media queries)"],
              ["keyword", "A named value", "bold, center, auto, inherit, none"],
              ["function", "A computed value", "calc(), clamp(), var(), minmax(), url()"],
            ]}
          />
        </SectionCard>

        <SectionCard title="Unit Comparison at a Glance">
          <p className="text-sm text-[var(--muted)] mb-3">
            Which unit when? This is the cheat sheet to pick the right one.
          </p>
          <DataTable
            codeColumns={[0]}
            headers={["Unit", "Type", "Based on", "Example", "Best use"]}
            rows={[
              ["px", "Absolute", "1/96 inch", "16px", "Precise UI sizes, borders, shadows"],
              ["%", "Relative", "Parent element", "width: 50%", "Fluid layout widths and heights"],
              ["em", "Relative", "Parent font-size", "padding: 1.5em", "Spacing that scales with its text"],
              ["rem", "Relative", "Root (html) font-size", "font-size: 1.25rem", "Page-wide consistent font sizes"],
              ["vw", "Relative", "1% of viewport width", "100vw", "Full-width sections"],
              ["vh", "Relative", "1% of viewport height", "100vh", "Full-height hero sections"],
              ["vmin", "Relative", "Smaller viewport edge", "50vmin", "Perfect squares on any screen"],
              ["vmax", "Relative", "Larger viewport edge", "50vmax", "Adaptive typography"],
              ["ch", "Relative", "Width of the '0' glyph", "max-width: 60ch", "Cap reading line length"],
              ["ex", "Relative", "Height of the 'x' glyph", "2ex", "Rare; glyph-based sizing"],
              ["cm", "Absolute", "1cm ≈ 37.8px", "2cm", "Print layouts"],
              ["mm", "Absolute", "1mm ≈ 3.78px", "10mm", "Print layouts"],
              ["in", "Absolute", "1in = 96px", "1in", "Print layouts"],
              ["pt", "Absolute", "1pt ≈ 1.33px", "12pt", "Print fonts"],
              ["pc", "Absolute", "1pc = 12pt", "1pc", "Print layouts"],
            ]}
          />
        </SectionCard>

        <CodeBlock
          index={6}
          title="Responsive-friendly sizing"
          html={'<div class="panel">\n  <h1>Scaled with rem</h1>\n  <p>Padding uses em so it scales with text.</p>\n</div>'}
          css={`.panel { width: 80%; margin: 0 auto; background: #eef2ff; border-radius: 14px; padding: 1.2em; }
.panel h1 { font-size: 1.8rem; color: #1e1b4b; }
.panel p { font-size: 1rem; line-height: 1.6; }`}
        />

        <TipCard variant="best">
          <ul className="list-disc space-y-1 pl-5">
            <li>Use <b>rem</b> for font-size, <b>em</b> for spacing that must scale with its text.</li>
            <li>Use <b>%</b> for widths and <b>vh/vw</b> sparingly for full-screen sections.</li>
            <li>Limit <InlineCode>ch</InlineCode> to cap line length (~65ch is comfortable).</li>
          </ul>
        </TipCard>

        <TipCard variant="mistake">
          <ul className="list-disc space-y-1 pl-5">
            <li>Using <InlineCode>em</InlineCode> everywhere causes "em compounding" (nested scaling).</li>
            <li>Using <InlineCode>100vw</InlineCode> where <InlineCode>100%</InlineCode> fits — vw ignores scrollbars.</li>
          </ul>
        </TipCard>

        <TipCard variant="summary">
          <ul className="list-disc space-y-1 pl-5">
            <li>Absolute units: px (screen), pt/pc/in/cm/mm (print).</li>
            <li>Relative units: %, em, rem, vh/vw/vmin/vmax, ch.</li>
            <li>Relative units make responsive design possible.</li>
          </ul>
        </TipCard>
      </section>
    </>
  );
}
