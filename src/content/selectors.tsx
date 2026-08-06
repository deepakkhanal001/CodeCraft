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

        <SectionCard title="Basic Selectors" icon="🎯" iconBg="bg-[var(--primary-soft)]">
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

        <SectionCard title="Combinators (relationships)" icon="🔗" iconBg="bg-[var(--primary-soft)]">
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

        <SectionCard title="Attribute Selectors" icon="📋" iconBg="bg-[var(--primary-soft)]">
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

        <SectionCard title="Pseudo-classes (states)" icon="🎭" iconBg="bg-[var(--primary-soft)]">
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

        <SectionCard title="Pseudo-elements (parts of an element)" icon="✂️" iconBg="bg-[var(--primary-soft)]">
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

        <SectionCard title="Specificity (why some rules win)" icon="⚖️" iconBg="bg-[var(--primary-soft)]">
          <p className="text-sm text-[var(--muted)] mb-3">When two rules target the same element, the more specific selector wins.</p>
          <DataTable
            headers={["Selector type", "Points", "Example"]}
            rows={[
              ["Type / pseudo-element", <InlineCode>0-0-1</InlineCode>, <InlineCode>p, ::before</InlineCode>],
              ["Class / pseudo-class / attribute", <InlineCode>0-1-0</InlineCode>, <InlineCode>.card, :hover, [type]</InlineCode>],
              ["ID", <InlineCode>1-0-0</InlineCode>, <InlineCode>#header</InlineCode>],
              ["Inline style", <InlineCode>1-0-0-0</InlineCode>, 'style="..."'],
            ]}
          />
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

        <SectionCard title="Every Color Format" icon="🌈" iconBg="bg-[var(--primary-soft)]">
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

        <SectionCard title="Gradients (color transitions)" icon="🎨" iconBg="bg-[var(--primary-soft)]">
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

        <SectionCard title="Absolute units (fixed size)" icon="📏" iconBg="bg-[var(--primary-soft)]">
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

        <SectionCard title="Relative units (scale with context)" icon="📐" iconBg="bg-[var(--primary-soft)]">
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
