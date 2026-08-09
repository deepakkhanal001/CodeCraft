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

        <SectionCard title="box-sizing">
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

        <SectionCard title="Positioning Reference">
          <DataTable
            codeColumns={[0, 4]}
            headers={["Value", "Reference", "Flow effect", "Common use", "Example"]}
            rows={[
              [<b>static</b>, "Normal document flow", "Stays in flow", "Default; most elements", <InlineCode>position: static</InlineCode>],
              [<b>relative</b>, "Its normal position", "Stays in flow, offset visually", "Anchor for absolute children", <InlineCode>position: relative</InlineCode>],
              [<b>absolute</b>, "Nearest positioned ancestor", "Removed from flow", "Tooltips, dropdowns, overlays", <InlineCode>position: absolute</InlineCode>],
              [<b>fixed</b>, "The viewport", "Removed from flow", "Sticky headers, back-to-top", <InlineCode>position: fixed</InlineCode>],
              [<b>sticky</b>, "Its scroll container", "In flow, then sticks at a threshold", "Nav bars, table headers", <InlineCode>position: sticky</InlineCode>],
            ]}
          />
          <div className="mt-4 rounded-xl border border-[var(--border)] bg-[var(--surface2)]/50 p-4 text-sm leading-relaxed text-[var(--text-secondary)]">
            <p className="mb-1.5 font-bold text-[var(--text)]">Quick rule of thumb</p>
            <ul className="list-disc space-y-1 pl-5">
              <li>Want an element offset without leaving flow? Use <InlineCode>relative</InlineCode>.</li>
              <li>Want it pinned to a parent? Make the parent <InlineCode>relative</InlineCode>, the child <InlineCode>absolute</InlineCode>.</li>
              <li>Want it pinned to the screen? <InlineCode>fixed</InlineCode>. Want it to scroll until a point, then pin? <InlineCode>sticky</InlineCode>.</li>
            </ul>
          </div>
        </SectionCard>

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

        <SectionCard title="Flexbox Container Properties">
          <p className="text-sm text-[var(--muted)] mb-3">
            Applied to the parent element that has <InlineCode>display: flex</InlineCode>.
          </p>
          <DataTable
            codeColumns={[0, 1]}
            headers={["Property", "Values", "Effect"]}
            rows={[
              ["display", "flex | inline-flex", "Activates flexbox on the container"],
              ["flex-direction", "row | column | row-reverse | column-reverse", "Sets the main axis direction"],
              ["flex-wrap", "nowrap | wrap | wrap-reverse", "Allow items to wrap to new lines"],
              ["flex-flow", "row wrap | column nowrap", "Shorthand for direction + wrap"],
              ["justify-content", "flex-start | center | flex-end | space-between | space-around | space-evenly", "Main axis alignment"],
              ["align-items", "flex-start | center | flex-end | stretch | baseline", "Cross axis alignment"],
              ["align-content", "flex-start | center | flex-end | space-between | stretch", "Cross axis alignment of wrapped lines"],
              ["gap", "10px | 1rem 2rem", "Space between rows and columns"],
              ["row-gap", "10px", "Space between wrapped lines"],
              ["column-gap", "10px", "Space between items in a row"],
            ]}
          />
        </SectionCard>

        <SectionCard title="Flexbox Item Properties">
          <p className="text-sm text-[var(--muted)] mb-3">
            Applied to the children of a flex container.
          </p>
          <DataTable
            codeColumns={[0, 1]}
            headers={["Property", "Values", "Effect"]}
            rows={[
              ["order", "0 | 1 | -1 | any integer", "Change visual order (default 0)"],
              ["flex-grow", "0 | 1 | 2 | any number", "How much leftover space an item absorbs"],
              ["flex-shrink", "1 | 0 | any number", "How much an item shrinks when space is tight"],
              ["flex-basis", "auto | 200px | 30%", "Item's starting size before growing/shrinking"],
              ["flex", "1 | 1 0 auto | none", "Shorthand for grow / shrink / basis"],
              ["align-self", "auto | flex-start | center | flex-end | stretch", "Override the container's align-items"],
            ]}
          />
        </SectionCard>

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

        <SectionCard title="Grid Reference">
          <p className="text-sm text-[var(--muted)] mb-3">
            Container properties define the tracks; item properties place
            elements on them.
          </p>
          <DataTable
            codeColumns={[0, 1]}
            headers={["Property", "Values", "Effect"]}
            rows={[
              ["display", "grid | inline-grid", "Activates grid on the container"],
              ["grid-template-columns", "1fr 2fr | repeat(3, 1fr) | auto | 200px 1fr", "Column track sizes"],
              ["grid-template-rows", "auto | 100px | 1fr | minmax(80px, auto)", "Row track sizes"],
              ["grid-template-areas", '"header header" "sidebar main" "footer footer"', "Name layout regions for visual mapping"],
              ["gap / row-gap / column-gap", "10px | 1rem 2rem", "Space between tracks"],
              ["justify-items", "start | center | end | stretch", "Align items inside their cell (row axis)"],
              ["align-items", "start | center | end | stretch", "Align items inside their cell (column axis)"],
              ["place-items", "center | start end", "Shorthand for align-items + justify-items"],
              ["justify-content", "start | center | end | space-between | space-evenly", "Align the whole grid when tracks are smaller than container"],
              ["align-content", "start | center | end | space-between", "Align the grid vertically when there is free space"],
              ["place-content", "center | start end", "Shorthand for align-content + justify-content"],
              ["grid-column", "span 2 | 1 / 3 | 2 / -1", "Item: which columns to span or start/end"],
              ["grid-column-start / grid-column-end", "1 | span 2 | auto", "Item: individual column edges"],
              ["grid-row", "span 2 | 1 / 3", "Item: which rows to span or start/end"],
              ["grid-row-start / grid-row-end", "1 | span 2 | auto", "Item: individual row edges"],
              ["grid-area", "header | 1 / 1 / 3 / 3", "Item: assign a named area or four edges"],
            ]}
          />
          <div className="mt-4 rounded-xl border border-[var(--border)] bg-[var(--surface2)]/50 p-4 text-sm leading-relaxed text-[var(--text-secondary)]">
            <p className="mb-1.5 font-bold text-[var(--text)]">Responsive tricks</p>
            <ul className="list-disc space-y-1 pl-5">
              <li><InlineCode>repeat(auto-fit, minmax(200px, 1fr))</InlineCode> — columns that wrap automatically to fit the width.</li>
              <li><InlineCode>repeat(auto-fill, ...)</InlineCode> — like auto-fit but keeps empty tracks, so it preserves column count.</li>
              <li><InlineCode>minmax(200px, 1fr)</InlineCode> — a track that never drops below 200px but can grow to fill space.</li>
            </ul>
          </div>
        </SectionCard>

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
