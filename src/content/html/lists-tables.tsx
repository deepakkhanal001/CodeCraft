import {
  LessonTag,
  LessonHeading,
  LessonLead,
  SectionCard,
  InlineCode,
} from "@/components/ui/LessonElements";
import { TipCard } from "@/components/ui/TipCard";
import { DataTable } from "@/components/ui/DataTable";
import { CodeBlock } from "@/components/ui/CodeBlock";

export function HtmlListsTablesContent() {
  return (
    <>
      {/* Lesson 10: Lists */}
      <section id="lists" className="scroll-mt-20 py-8 border-t border-[var(--border)]">
        <LessonTag module="Lists & Tables" num={4} />
        <LessonHeading chapter="10" title="Ordered & Unordered Lists" />
        <LessonLead>
          Lists structure related items. Unordered lists use bullets, ordered
          lists use numbers, and definition lists pair terms with descriptions.
        </LessonLead>

        <SectionCard title="List Types" icon="📋" iconBg="bg-[var(--primary-soft)]">
          <DataTable
            headers={["Element", "Marker", "Use for"]}
            rows={[
              [<InlineCode>&lt;ul&gt;</InlineCode>, "Bullets (disc)", "Items with no required order"],
              [<InlineCode>&lt;ol&gt;</InlineCode>, "Numbers (1, 2, 3)", "Steps, rankings, sequences"],
              [<InlineCode>&lt;li&gt;</InlineCode>, "—", "A single list item (both ul and ol)"],
              [<InlineCode>&lt;dl&gt;</InlineCode>, "—", "Description list (terms + details)"],
              [<><InlineCode>&lt;dt&gt;</InlineCode> / <InlineCode>&lt;dd&gt;</InlineCode></>, "—", "A term and its description"],
            ]}
          />
        </SectionCard>

        <SectionCard title="Ordered List Attributes" icon="🔢" iconBg="bg-[var(--primary-soft)]">
          <DataTable
            headers={["Attribute", "Example", "Effect"]}
            rows={[
              [<InlineCode>type</InlineCode>, <InlineCode>type="A"</InlineCode>, "A/a/I/i/1 marker style"],
              [<InlineCode>start</InlineCode>, <InlineCode>start="5"</InlineCode>, "Where numbering begins"],
              [<InlineCode>reversed</InlineCode>, <InlineCode>reversed</InlineCode>, "Count downward"],
            ]}
          />
        </SectionCard>

        <CodeBlock
          index={10}
          title="Nested and styled lists"
          html={`<h3>Shopping list</h3>
<ul>
  <li>Fruits
    <ul>
      <li>Apples</li>
      <li>Bananas</li>
    </ul>
  </li>
  <li>Bread</li>
  <li>Milk</li>
</ul>

<h3>How to make tea</h3>
<ol type="1" start="1">
  <li>Boil water</li>
  <li>Add the tea leaves</li>
  <li>Steep for 3 minutes</li>
  <li>Pour and enjoy</li>
</ol>

<h3>Glossary</h3>
<dl>
  <dt>HTML</dt>
  <dd>HyperText Markup Language — the structure of the web.</dd>
  <dt>CSS</dt>
  <dd>Cascading Style Sheets — the visual layer.</dd>
</dl>`}
          css={`body { font-family: system-ui, sans-serif; max-width: 30rem; margin: 1.5rem auto; padding: 0 1rem; }
h3 { color: #f97316; }
ul, ol, dl { color: #444; line-height: 1.6; }
dt { font-weight: 700; color: #111; }
dd { margin-left: 1.2rem; color: #666; }`}
        />

        <TipCard variant="best">
          <ul className="list-disc space-y-1 pl-5">
            <li>Nest lists by wrapping <InlineCode>&lt;li&gt;</InlineCode> around the inner list.</li>
            <li>Use <InlineCode>&lt;ol&gt;</InlineCode> only when order matters (steps, rankings).</li>
            <li>Definition lists beat tables for key-value glossaries.</li>
          </ul>
        </TipCard>

        <TipCard variant="mistake">
          <ul className="list-disc space-y-1 pl-5">
            <li>Putting the inner list directly inside <InlineCode>&lt;ul&gt;</InlineCode> instead of inside an <InlineCode>&lt;li&gt;</InlineCode>.</li>
            <li>Using <InlineCode>&lt;ol&gt;</InlineCode> for a menu that has no order.</li>
            <li>Using <InlineCode>&lt;div&gt;</InlineCode> tags + bullet characters to fake lists.</li>
          </ul>
        </TipCard>

        <TipCard variant="summary">
          <ul className="list-disc space-y-1 pl-5">
            <li><InlineCode>&lt;ul&gt;</InlineCode> = unordered, <InlineCode>&lt;ol&gt;</InlineCode> = ordered, <InlineCode>&lt;dl&gt;</InlineCode> = description.</li>
            <li><InlineCode>&lt;ol&gt;</InlineCode> supports type, start, and reversed.</li>
            <li>Nesting happens inside an <InlineCode>&lt;li&gt;</InlineCode>, not the parent list.</li>
          </ul>
        </TipCard>
      </section>

      {/* Lesson 11: Tables */}
      <section id="tables" className="scroll-mt-20 py-8 border-t border-[var(--border)]">
        <LessonTag module="Lists & Tables" num={4} />
        <LessonHeading chapter="11" title="Tables" />
        <LessonLead>
          Tables display tabular data in rows and columns. The modern pattern
          uses four structural tags: <InlineCode>&lt;thead&gt;</InlineCode>, <InlineCode>&lt;tbody&gt;</InlineCode>, <InlineCode>&lt;tfoot&gt;</InlineCode>, and <InlineCode>&lt;caption&gt;</InlineCode>.
        </LessonLead>

        <SectionCard title="Table Structure" icon="📊" iconBg="bg-[var(--primary-soft)]">
          <DataTable
            headers={["Tag", "Purpose", "Child tags"]}
            rows={[
              [<InlineCode>&lt;table&gt;</InlineCode>, "The table container", "caption, thead, tbody, tfoot"],
              [<InlineCode>&lt;caption&gt;</InlineCode>, "Table title / description", "—"],
              [<InlineCode>&lt;thead&gt;</InlineCode>, "Header group (column titles)", <>&lt;tr&gt; → <InlineCode>&lt;th&gt;</InlineCode></>],
              [<InlineCode>&lt;tbody&gt;</InlineCode>, "Body rows (the data)", <>&lt;tr&gt; → <InlineCode>&lt;td&gt;</InlineCode></>],
              [<InlineCode>&lt;tfoot&gt;</InlineCode>, "Footer row (totals)", <>&lt;tr&gt; → <InlineCode>&lt;td&gt;</InlineCode></>],
              [<InlineCode>&lt;th scope="col"&gt;</InlineCode>, "A header cell with direction", "—"],
              [<InlineCode>&lt;td&gt;</InlineCode>, "A data cell", "—"],
            ]}
          />
        </SectionCard>

        <SectionCard title="Cell Attributes" icon="🔧" iconBg="bg-[var(--primary-soft)]">
          <DataTable
            headers={["Attribute", "Example", "Effect"]}
            rows={[
              [<InlineCode>colspan</InlineCode>, <InlineCode>colspan="2"</InlineCode>, "Cell spans two columns"],
              [<InlineCode>rowspan</InlineCode>, <InlineCode>rowspan="2"</InlineCode>, "Cell spans two rows"],
              [<InlineCode>scope</InlineCode>, <InlineCode>scope="row"</InlineCode>, "Names the direction of a header cell"],
            ]}
          />
        </SectionCard>

        <CodeBlock
          index={11}
          title="A data table with totals"
          html={`<table class="marks">
  <caption>Monthly Sales Report</caption>
  <thead>
    <tr>
      <th scope="col">Product</th>
      <th scope="col">Q1</th>
      <th scope="col">Q2</th>
    </tr>
  </thead>
  <tbody>
    <tr><th scope="row">Laptop</th><td>120</td><td>150</td></tr>
    <tr><th scope="row">Mouse</th><td>340</td><td>410</td></tr>
    <tr><th scope="row">Keyboard</th><td>210</td><td>265</td></tr>
  </tbody>
  <tfoot>
    <tr><th scope="row">Total</th><td>670</td><td>825</td></tr>
  </tfoot>
</table>`}
          css={`body { font-family: system-ui, sans-serif; max-width: 32rem; margin: 1.5rem auto; padding: 0 1rem; }
table { width: 100%; border-collapse: collapse; }
caption { font-weight: 800; padding-bottom: 8px; color: #f97316; }
th, td { border: 1px solid #ddd; padding: 8px 12px; text-align: left; }
thead th { background: #fff7ed; color: #ea580c; }
tfoot th { background: #f5f5f5; }`}
        />

        <p className="mb-2">
          <InlineCode>colspan</InlineCode> stretches one cell across several
          columns. It is ideal for a title bar or a full-width footer message.
        </p>

        <CodeBlock
          index={11}
          title="Merging columns with colspan"
          html={`<table class="score">
  <caption>Class Score Summary</caption>
  <thead>
    <tr>
      <th scope="col">Subject</th>
      <th scope="col">Average</th>
    </tr>
  </thead>
  <tbody>
    <tr><th scope="row">English</th><td>82</td></tr>
    <tr><th scope="row">Math</th><td>88</td></tr>
    <tr><th scope="row">Science</th><td>79</td></tr>
  </tbody>
  <tfoot>
    <tr>
      <th scope="row" colspan="2">Grading done for 30 students</th>
    </tr>
  </tfoot>
</table>`}
          css={`body { font-family: system-ui, sans-serif; max-width: 28rem; margin: 1.5rem auto; padding: 0 1rem; }
table { width: 100%; border-collapse: collapse; }
caption { font-weight: 800; padding-bottom: 8px; color: #4f46e5; }
th, td { border: 1px solid #ddd; padding: 8px 12px; text-align: left; }
thead th { background: #eef2ff; color: #4338ca; }
tfoot th { background: #f5f5f5; text-align: center; color: #6b7280; }`}
        />

        <p className="mb-2">
          <InlineCode>rowspan</InlineCode> stretches one cell down over several
          rows — a common pattern for grouping rows under a shared label like a
          day of the week.
        </p>

        <CodeBlock
          index={11}
          title="Merging rows with rowspan"
          html={`<table class="schedule">
  <caption>Team Standup Schedule</caption>
  <thead>
    <tr>
      <th scope="col">Day</th>
      <th scope="col">Activity</th>
      <th scope="col">Lead</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th scope="row" rowspan="2">Monday</th>
      <td>Planning</td>
      <td>Aisha</td>
    </tr>
    <tr>
      <td>Code review</td>
      <td>Ravi</td>
    </tr>
    <tr>
      <th scope="row">Tuesday</th>
      <td>Ship demo</td>
      <td>Mei</td>
    </tr>
  </tbody>
</table>`}
          css={`body { font-family: system-ui, sans-serif; max-width: 28rem; margin: 1.5rem auto; padding: 0 1rem; }
table { width: 100%; border-collapse: collapse; }
caption { font-weight: 800; padding-bottom: 8px; color: #4f46e5; }
th, td { border: 1px solid #ddd; padding: 8px 12px; text-align: left; }
thead th { background: #eef2ff; color: #4338ca; }`}
        />

        <TipCard variant="best">
          <ul className="list-disc space-y-1 pl-5">
            <li>Always add <InlineCode>&lt;caption&gt;</InlineCode> and <InlineCode>scope</InlineCode> for screen readers.</li>
            <li>Keep semantic row/column headers in <InlineCode>&lt;th&gt;</InlineCode>, data in <InlineCode>&lt;td&gt;</InlineCode>.</li>
            <li>Only use tables for tabular data, never for layout.</li>
          </ul>
        </TipCard>

        <TipCard variant="accessibility">
          <p>A proper <InlineCode>scope</InlineCode> + <InlineCode>&lt;caption&gt;</InlineCode> lets screen reader users navigate the grid and hear what each cell means.</p>
        </TipCard>

        <TipCard variant="summary">
          <ul className="list-disc space-y-1 pl-5">
            <li>Structure: <InlineCode>&lt;table&gt;</InlineCode> → <InlineCode>&lt;caption&gt;</InlineCode> → <InlineCode>&lt;thead&gt;</InlineCode>/<InlineCode>&lt;tbody&gt;</InlineCode>/<InlineCode>&lt;tfoot&gt;</InlineCode> → <InlineCode>&lt;tr&gt;</InlineCode> → <InlineCode>&lt;th&gt;</InlineCode>/<InlineCode>&lt;td&gt;</InlineCode>.</li>
            <li>colspan/rowspan merge cells; scope names headers.</li>
            <li>Tables are for data, not layout.</li>
          </ul>
        </TipCard>
      </section>
    </>
  );
}
