import {
  LessonTag,
  LessonHeading,
  LessonLead,
  SectionCard,
  BoxModelDemo,
} from "@/components/ui/LessonElements";
import { TipCard } from "@/components/ui/TipCard";
import { DataTable } from "@/components/ui/DataTable";
import { CodeBlock } from "@/components/ui/CodeBlock";
import { SyntaxBox } from "@/components/ui/SyntaxBox";
import { InlineCode } from "@/components/ui/LessonElements";

export function LayoutContent() {
  return (
    <>
      {/* Lesson 10: Box Model */}
      <section id="box-model" className="scroll-mt-20 py-8 border-t border-[var(--border)]">
        <LessonTag module="Layout" num={4} />
        <LessonHeading chapter="10" title="The Box Model" />
        <LessonLead>
          Every element on a web page is a rectangular box. The box model is the
          set of rules that define its size. Master it and you master layout.
        </LessonLead>

        <BoxModelDemo />

        <SectionCard title="box-sizing" icon="📦" iconBg="bg-[var(--primary-soft)]">
          <p className="text-sm text-[var(--muted)] mb-3">
            <b>content-box</b> (default) adds padding+border to the width. <b>border-box</b> includes them, so a 100px wide box stays 100px.
          </p>
          <SyntaxBox title="Global Reset">{`*,
*::before,
*::after { box-sizing: border-box; }`}</SyntaxBox>
        </SectionCard>

        <CodeBlock
          index={10}
          title="content-box vs border-box"
          html={'<div class="cb">content-box: 200px wide</div>\n<div class="bb">border-box: 200px wide</div>'}
          css={`.cb, .bb { width: 200px; padding: 18px; border: 8px solid #4f46e5; margin: 10px 0; background: #eef2ff; color: #3730a3; }
.cb { box-sizing: content-box; }
.bb { box-sizing: border-box; }`}
        />

        <CodeBlock
          index={10}
          title="Margin / padding shorthand"
          html={'<div class="boxy">One value → all sides</div>'}
          css={`.boxy {
  padding: 10px;
  margin: 20px auto;
  border: 1px solid #16a34a;
  max-width: 300px;
  text-align: center;
  background: #dcfce7;
  color: #14532d;
  border-radius: 8px;
}`}
        />

        <TipCard variant="best">
          <ul className="list-disc space-y-1 pl-5">
            <li>Set <InlineCode>box-sizing: border-box</InlineCode> globally.</li>
            <li>Use shorthand: <InlineCode>margin: 0 auto</InlineCode> centers block elements.</li>
            <li>Margins collapse vertically — use padding or flex/grid gaps instead.</li>
          </ul>
        </TipCard>

        <TipCard variant="summary">
          <ul className="list-disc space-y-1 pl-5">
            <li>Box = content → padding → border → margin (inside to outside).</li>
            <li><InlineCode>border-box</InlineCode> keeps declared width = total width.</li>
          </ul>
        </TipCard>
      </section>

      {/* Lesson 11: Display */}
      <section id="display" className="scroll-mt-20 py-8 border-t border-[var(--border)]">
        <LessonTag module="Layout" num={4} />
        <LessonHeading chapter="11" title="Display" />
        <LessonLead>
          The <InlineCode>display</InlineCode> property determines how an
          element participates in layout. The two most important values are{" "}
          <InlineCode>block</InlineCode> and <InlineCode>inline</InlineCode>.
        </LessonLead>

        <DataTable
          headers={["Value", "Behavior", "Common use"]}
          rows={[
            [<InlineCode>block</InlineCode>, "Full width, starts new line", "<div>, <p>, <h1>–<h6>, <section>"],
            [<InlineCode>inline</InlineCode>, "Only as wide as content, no line break", "<span>, <a>, <strong>"],
            [<InlineCode>inline-block</InlineCode>, "Inline flow but accepts width/height", "Buttons, badges"],
            [<InlineCode>none</InlineCode>, "Removed from layout entirely", "Hidden elements"],
            [<InlineCode>flex</InlineCode>, "Flex container for 1D layouts", "Navbars, card rows"],
            [<InlineCode>grid</InlineCode>, "Grid container for 2D layouts", "Page layouts, dashboards"],
          ]}
        />

        <CodeBlock
          index={11}
          title="Block vs inline vs inline-block"
          html={'<div class="demo-box">Block (full width)</div>\n<span class="demo-inline">Inline</span> <span class="demo-inline">words</span>\n<span class="demo-ib">Inline-block (width works!)</span>'}
          css={`.demo-box { background: #eef2ff; padding: 12px; margin: 8px 0; border-radius: 8px; border: 2px solid #4f46e5; font-weight: 700; }
.demo-inline { background: #fef3c7; padding: 4px 10px; border: 2px solid #f59e0b; border-radius: 6px; font-weight: 700; }
.demo-ib { display: inline-block; background: #dcfce7; padding: 10px 16px; border: 2px solid #16a34a; border-radius: 8px; width: 220px; text-align: center; font-weight: 700; }`}
        />

        <TipCard variant="best">
          <ul className="list-disc space-y-1 pl-5">
            <li>Default to <InlineCode>block</InlineCode> for structure, <InlineCode>flex</InlineCode> for alignment.</li>
            <li>Avoid <InlineCode>inline</InlineCode> for layout — it ignores padding-top/bottom.</li>
            <li><InlineCode>display: none</InlineCode> vs <InlineCode>visibility: hidden</InlineCode>: none removes from layout, hidden keeps space.</li>
          </ul>
        </TipCard>

        <TipCard variant="summary">
          <ul className="list-disc space-y-1 pl-5">
            <li><InlineCode>block</InlineCode> = full width, <InlineCode>inline</InlineCode> = content width, <InlineCode>inline-block</InlineCode> = best of both.</li>
            <li><InlineCode>flex</InlineCode> and <InlineCode>grid</InlineCode> are the modern layout workhorses.</li>
          </ul>
        </TipCard>
      </section>

      {/* Lesson 12: Position */}
      <section id="position" className="scroll-mt-20 py-8 border-t border-[var(--border)]">
        <LessonTag module="Layout" num={4} />
        <LessonHeading chapter="12" title="Position" />
        <LessonLead>
          Positioning removes an element from normal flow or adjusts it relative
          to its normal position.
        </LessonLead>

        <DataTable
          headers={["Value", "Behavior", "Use case"]}
          rows={[
            [<InlineCode>static</InlineCode>, "Default — normal flow", "Most elements"],
            [<InlineCode>relative</InlineCode>, "Offset from normal position", "Positioning context for absolute children"],
            [<InlineCode>absolute</InlineCode>, "Relative to nearest positioned ancestor", "Tooltips, dropdowns, overlays"],
            [<InlineCode>fixed</InlineCode>, "Relative to viewport", "Sticky headers, back-to-top buttons"],
            [<InlineCode>sticky</InlineCode>, "Fixed until threshold, then sticks", "Table headers, nav bars"],
          ]}
        />

        <CodeBlock
          index={12}
          title="Position examples"
          html={'<div class="pos-container">\n  <div class="box static">static</div>\n  <div class="box relative">relative (20px right)</div>\n  <div class="box absolute-box">absolute</div>\n</div>'}
          css={`.pos-container { position: relative; height: 220px; border: 2px dashed #dfe4f0; border-radius: 12px; padding: 12px; }
.box { padding: 12px 16px; border-radius: 8px; font-weight: 700; font-size: .9rem; margin: 6px 0; }
.static { background: #eef2ff; border: 2px solid #4f46e5; }
.relative { background: #fef3c7; border: 2px solid #f59e0b; position: relative; left: 20px; }
.absolute-box { background: #fee2e2; border: 2px solid #dc2626; position: absolute; bottom: 12px; right: 12px; border-radius: 8px; }`}
        />

        <TipCard variant="best">
          <ul className="list-disc space-y-1 pl-5">
            <li>Use <InlineCode>sticky</InlineCode> for modern sticky headers — no JS needed.</li>
            <li>When using <InlineCode>absolute</InlineCode>, make sure the parent has <InlineCode>position: relative</InlineCode>.</li>
            <li>Avoid <InlineCode>position: fixed</InlineCode> on mobile — it can cause zoom issues.</li>
          </ul>
        </TipCard>

        <TipCard variant="summary">
          <ul className="list-disc space-y-1 pl-5">
            <li>static (default), relative, absolute, fixed, sticky.</li>
            <li>Absolute/fixed elements are removed from normal flow.</li>
            <li>Sticky is the modern alternative to fixed headers.</li>
          </ul>
        </TipCard>
      </section>

      {/* Lesson 13: Flexbox */}
      <section id="flexbox" className="scroll-mt-20 py-8 border-t border-[var(--border)]">
        <LessonTag module="Layout" num={4} />
        <LessonHeading chapter="13" title="Flexbox" />
        <LessonLead>
          Flexbox is a one-dimensional layout system. It distributes space and
          aligns items along a single axis (row or column).
        </LessonLead>

        <DataTable
          headers={["Property", "Values", "Effect"]}
          rows={[
            [<InlineCode>display: flex</InlineCode>, "—", "Activates flexbox on container"],
            [<InlineCode>flex-direction</InlineCode>, <InlineCode>row | column | row-reverse | column-reverse</InlineCode>, "Main axis direction"],
            [<InlineCode>justify-content</InlineCode>, <InlineCode>flex-start | center | space-between | space-around | space-evenly</InlineCode>, "Main axis alignment"],
            [<InlineCode>align-items</InlineCode>, <InlineCode>flex-start | center | stretch | flex-end | baseline</InlineCode>, "Cross axis alignment"],
            [<InlineCode>flex-wrap</InlineCode>, <InlineCode>nowrap | wrap</InlineCode>, "Allow items to wrap"],
            [<InlineCode>gap</InlineCode>, <InlineCode>10px, 1rem</InlineCode>, "Space between items"],
            [<><InlineCode>flex</InlineCode> (child)</>, <InlineCode>1, 2, auto, none</InlineCode>, "Grow/shrink ratio"],
            [<InlineCode>align-self</InlineCode>, <InlineCode>auto | flex-start | center | flex-end</InlineCode>, "Override parent's align-items"],
          ]}
        />

        <CodeBlock
          index={13}
          title="Flexbox layout patterns"
          html={'<div class="flex-row">justify-content: space-between\n  <div class="item">1</div>\n  <div class="item">2</div>\n  <div class="item">3</div>\n</div>\n<div class="flex-center">justify-content: center\n  <div class="item">1</div>\n  <div class="item">2</div>\n</div>\n<div class="flex-wrap">\n  <div class="item wide">wide</div>\n  <div class="item">2</div>\n  <div class="item">3</div>\n  <div class="item">4</div>\n  <div class="item">5</div>\n</div>'}
          css={`.flex-row { display: flex; justify-content: space-between; gap: 10px; margin: 10px 0; padding: 14px; background: #eef2ff; border-radius: 10px; font-size: .8rem; font-weight: 700; color: #4f46e5; }
.flex-center { display: flex; justify-content: center; gap: 10px; margin: 10px 0; padding: 14px; background: #fef3c7; border-radius: 10px; font-size: .8rem; font-weight: 700; color: #b45309; }
.flex-wrap { display: flex; flex-wrap: wrap; gap: 10px; margin: 10px 0; padding: 14px; background: #dcfce7; border-radius: 10px; }
.item { padding: 10px 18px; background: linear-gradient(135deg, #4f46e5, #7c3aed); color: #fff; border-radius: 8px; font-weight: 800; }
.item.wide { flex: 2; }`}
        />

        <TipCard variant="best">
          <ul className="list-disc space-y-1 pl-5">
            <li>Use <InlineCode>gap</InlineCode> instead of margins for spacing flex children.</li>
            <li><InlineCode>justify-content</InlineCode> = main axis, <InlineCode>align-items</InlineCode> = cross axis.</li>
            <li>Use <InlineCode>flex: 1</InlineCode> on items that should grow equally.</li>
          </ul>
        </TipCard>

        <TipCard variant="summary">
          <ul className="list-disc space-y-1 pl-5">
            <li>Flexbox = one-dimensional (row OR column).</li>
            <li>Container: flex-direction, justify-content, align-items, flex-wrap.</li>
            <li>Items: flex, align-self, order.</li>
          </ul>
        </TipCard>
      </section>

      {/* Lesson 14: Grid */}
      <section id="grid" className="scroll-mt-20 py-8 border-t border-[var(--border)]">
        <LessonTag module="Layout" num={4} />
        <LessonHeading chapter="14" title="Grid" />
        <LessonLead>
          CSS Grid is a two-dimensional layout system. It handles rows and
          columns simultaneously — perfect for page layouts and complex designs.
        </LessonLead>

        <DataTable
          headers={["Property", "Values", "Effect"]}
          rows={[
            [<InlineCode>display: grid</InlineCode>, "—", "Activates grid on container"],
            [<InlineCode>grid-template-columns</InlineCode>, <InlineCode>1fr 2fr, repeat(3, 1fr), auto</InlineCode>, "Column track sizes"],
            [<InlineCode>grid-template-rows</InlineCode>, <InlineCode>auto, 100px, 1fr</InlineCode>, "Row track sizes"],
            [<InlineCode>gap</InlineCode>, <InlineCode>10px, 1rem 2rem</InlineCode>, "Row and column gaps"],
            [<><InlineCode>grid-column</InlineCode> (child)</>, <InlineCode>span 2, 1 / 3</InlineCode>, "How many columns to span"],
            [<><InlineCode>grid-row</InlineCode> (child)</>, <InlineCode>span 2</InlineCode>, "How many rows to span"],
          ]}
        />

        <CodeBlock
          index={14}
          title="CSS Grid layout"
          html={'<div class="grid-layout">\n  <div class="grid-header">Header</div>\n  <div class="grid-sidebar">Sidebar</div>\n  <div class="grid-main">Main Content</div>\n  <div class="grid-footer">Footer</div>\n</div>'}
          css={`.grid-layout { display: grid; grid-template-columns: 200px 1fr; grid-template-rows: auto 1fr auto; gap: 10px; min-height: 250px; padding: 14px; background: #eef2ff; border-radius: 12px; }
.grid-header { grid-column: 1 / -1; background: linear-gradient(135deg, #4f46e5, #7c3aed); color: #fff; padding: 16px; border-radius: 8px; font-weight: 800; text-align: center; }
.grid-sidebar { background: #fef3c7; padding: 16px; border-radius: 8px; font-weight: 700; color: #b45309; }
.grid-main { background: #fff; border: 1px solid #dfe4f0; padding: 16px; border-radius: 8px; font-weight: 700; }
.grid-footer { grid-column: 1 / -1; background: #dcfce7; padding: 12px; border-radius: 8px; font-weight: 700; color: #15803d; text-align: center; }`}
        />

        <TipCard variant="best">
          <ul className="list-disc space-y-1 pl-5">
            <li>Use <InlineCode>fr</InlineCode> units for flexible track sizes.</li>
            <li><InlineCode>grid-template-areas</InlineCode> for named, visual layouts.</li>
            <li>Grid for page layout, Flexbox for component alignment — they complement each other.</li>
          </ul>
        </TipCard>

        <TipCard variant="summary">
          <ul className="list-disc space-y-1 pl-5">
            <li>Grid = two-dimensional (rows AND columns).</li>
            <li><InlineCode>fr</InlineCode> distributes remaining space proportionally.</li>
            <li>Use <InlineCode>span</InlineCode> to make items cross multiple tracks.</li>
          </ul>
        </TipCard>
      </section>
    </>
  );
}
