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

export function ComponentsContent() {
  return (
    <>
      {/* Lesson 15: Lists */}
      <section id="lists" className="scroll-mt-20 py-8 border-t border-[var(--border)]">
        <LessonTag module="Components" num={5} />
        <LessonHeading chapter="15" title="Lists" />
        <LessonLead>
          Lists are everywhere — navigation menus, feature lists, step-by-step
          instructions. CSS gives you full control over bullets, numbering and
          layout.
        </LessonLead>

        <SectionCard title="List Properties" icon="📋" iconBg="bg-[var(--primary-soft)]">
          <DataTable
            headers={["Property", "Values", "Effect"]}
            rows={[
              [<InlineCode>list-style-type</InlineCode>, <InlineCode>disc, none, circle, square, decimal, lower-alpha</InlineCode>, "Bullet/number style"],
              [<InlineCode>list-style-position</InlineCode>, <InlineCode>inside, outside</InlineCode>, "Where the marker sits"],
              [<InlineCode>list-style-image</InlineCode>, <InlineCode>url(icon.png)</InlineCode>, "Custom bullet image"],
              [<InlineCode>list-style</InlineCode>, <InlineCode>disc inside url(bullet.png)</InlineCode>, "Shorthand"],
            ]}
          />
        </SectionCard>

        <CodeBlock
          index={15}
          title="Styled lists and navigation"
          html={'<ul class="styled-list">\n  <li>First item</li>\n  <li>Second item</li>\n  <li>Third item</li>\n</ul>\n<nav class="nav-pills">\n  <a href="#" class="active">Home</a>\n  <a href="#">About</a>\n  <a href="#">Contact</a>\n</nav>'}
          css={`.styled-list { list-style: none; padding: 0; margin: 10px 0; }
.styled-list li { padding: 10px 14px 10px 28px; position: relative; margin: 4px 0; background: #eef2ff; border-radius: 8px; font-weight: 600; }
.styled-list li::before { content: "✓"; position: absolute; left: 8px; color: #16a34a; font-weight: 800; }
.nav-pills { display: flex; gap: 8px; padding: 0; margin: 10px 0; list-style: none; }
.nav-pills a { padding: 8px 18px; border-radius: 99px; text-decoration: none; font-weight: 700; color: #4f46e5; border: 2px solid #dfe4f0; }
.nav-pills a.active { background: #4f46e5; color: #fff; border-color: #4f46e5; }`}
        />

        <TipCard variant="best">
          <ul className="list-disc space-y-1 pl-5">
            <li>Use <InlineCode>list-style: none</InlineCode> for navigation menus.</li>
            <li><InlineCode>::before</InlineCode> pseudo-elements create custom bullets.</li>
            <li>Flexbox turns any list into a horizontal nav bar.</li>
          </ul>
        </TipCard>
      </section>

      {/* Lesson 16: Tables */}
      <section id="tables" className="scroll-mt-20 py-8 border-t border-[var(--border)]">
        <LessonTag module="Components" num={5} />
        <LessonHeading chapter="16" title="Tables" />
        <LessonLead>
          Tables organize tabular data. With a little CSS you can turn a plain
          HTML table into something clean and easy to scan.
        </LessonLead>

        <SectionCard title="Table Properties" icon="📊" iconBg="bg-[var(--primary-soft)]">
          <DataTable
            headers={["Property", "Effect"]}
            rows={[
              [<InlineCode>border-collapse</InlineCode>, <InlineCode>collapse | separate</InlineCode>],
              [<InlineCode>border-spacing</InlineCode>, <InlineCode>10px | 5px 10px</InlineCode>],
              [<InlineCode>caption-side</InlineCode>, <InlineCode>top | bottom</InlineCode>],
              [<InlineCode>table-layout</InlineCode>, <InlineCode>auto | fixed</InlineCode>],
              [<InlineCode>empty-cells</InlineCode>, <InlineCode>show | hide</InlineCode>],
            ]}
          />
        </SectionCard>

        <CodeBlock
          index={16}
          title="Styled data table"
          html={'<table class="data">\n  <thead><tr><th>Name</th><th>Role</th><th>Score</th></tr></thead>\n  <tbody>\n    <tr><td>Alice</td><td>Developer</td><td>95</td></tr>\n    <tr><td>Bob</td><td>Designer</td><td>88</td></tr>\n    <tr><td>Charlie</td><td>Manager</td><td>92</td></tr>\n  </tbody>\n</table>'}
          css={`.data { width: 100%; border-collapse: collapse; font-size: .9rem; border-radius: 10px; overflow: hidden; }
.data th { background: #4f46e5; color: #fff; text-align: left; padding: 12px 16px; font-size: .8rem; text-transform: uppercase; letter-spacing: .04em; }
.data td { padding: 10px 16px; border-bottom: 1px solid #eef2ff; }
.data tbody tr:hover td { background: #eef2ff; }
.data tbody tr:nth-child(even) td { background: #f8f9fc; }`}
        />

        <TipCard variant="best">
          <ul className="list-disc space-y-1 pl-5">
            <li>Use <InlineCode>border-collapse: collapse</InlineCode> for clean, single-line borders.</li>
            <li>Zebra-striping with <InlineCode>:nth-child(even)</InlineCode> improves readability.</li>
            <li>Responsive tables: wrap in a scrollable container or use <InlineCode>overflow-x: auto</InlineCode>.</li>
          </ul>
        </TipCard>
      </section>

      {/* Lesson 17: Forms */}
      <section id="forms" className="scroll-mt-20 py-8 border-t border-[var(--border)]">
        <LessonTag module="Components" num={5} />
        <LessonHeading chapter="17" title="Forms" />
        <LessonLead>
          Forms are the bridge between users and servers. Well-styled forms
          guide users and reduce errors.
        </LessonLead>

        <SectionCard title="Key Form Selectors" icon="📝" iconBg="bg-[var(--primary-soft)]">
          <DataTable
            headers={["Selector", "Targets"]}
            rows={[
              [<InlineCode>:focus</InlineCode>, "Currently focused input"],
              [<InlineCode>:placeholder-shown</InlineCode>, "Input showing placeholder (empty)"],
              [<InlineCode>:invalid / :valid</InlineCode>, "Inputs failing/passing validation"],
              [<InlineCode>:required / :optional</InlineCode>, "Required vs optional fields"],
              [<InlineCode>:disabled / :enabled</InlineCode>, "Disabled vs enabled controls"],
              [<InlineCode>input[type="..."]</InlineCode>, "Specific input types"],
            ]}
          />
        </SectionCard>

        <CodeBlock
          index={17}
          title="Styled form elements"
          html={'<form class="form">\n  <div class="field">\n    <label>Name</label>\n    <input type="text" placeholder="Enter name">\n  </div>\n  <div class="field">\n    <label>Email</label>\n    <input type="email" placeholder="you@example.com" required>\n  </div>\n  <button type="submit">Submit</button>\n</form>'}
          css={`.form { max-width: 360px; padding: 24px; background: #fff; border-radius: 12px; border: 1px solid #dfe4f0; box-shadow: 0 2px 8px rgba(0,0,0,.06); }
.field { margin-bottom: 16px; }
.field label { display: block; font-weight: 700; font-size: .85rem; color: #1a2030; margin-bottom: 6px; }
.field input { width: 100%; height: 42px; border: 2px solid #dfe4f0; border-radius: 10px; padding: 0 14px; font-size: .95rem; transition: border-color .15s, box-shadow .15s; }
.field input:focus { outline: none; border-color: #4f46e5; box-shadow: 0 0 0 3px #e9e9fd; }
.field input:valid { border-color: #16a34a; }
.field input:invalid:not(:placeholder-shown) { border-color: #dc2626; }
button[type="submit"] { width: 100%; height: 44px; border: none; border-radius: 10px; background: linear-gradient(135deg, #4f46e5, #7c3aed); color: #fff; font-weight: 800; font-size: .95rem; cursor: pointer; }`}
        />

        <TipCard variant="best">
          <ul className="list-disc space-y-1 pl-5">
            <li>Always use <InlineCode>&lt;label&gt;</InlineCode> elements for accessibility.</li>
            <li>Use <InlineCode>:focus-visible</InlineCode> for keyboard-only focus styles.</li>
            <li>Height: 40–48px for inputs; too small = hard to tap on mobile.</li>
          </ul>
        </TipCard>
      </section>

      {/* Lesson 18: Images */}
      <section id="images" className="scroll-mt-20 py-8 border-t border-[var(--border)]">
        <LessonTag module="Components" num={5} />
        <LessonHeading chapter="18" title="Images" />
        <LessonLead>
          Images add visual appeal. CSS controls how they fit, crop, and
          respond across screen sizes.
        </LessonLead>

        <SectionCard title="Key Image Properties" icon="🖼️" iconBg="bg-[var(--primary-soft)]">
          <DataTable
            headers={["Property", "Values", "Effect"]}
            rows={[
              [<InlineCode>object-fit</InlineCode>, <InlineCode>cover | contain | fill | scale-down</InlineCode>, "How image fills its box"],
              [<InlineCode>object-position</InlineCode>, <InlineCode>center, top left, 50% 70%</InlineCode>, "Focus point of the image"],
              [<InlineCode>max-width</InlineCode>, <InlineCode>100%</InlineCode>, "Never overflow parent"],
              [<InlineCode>border-radius</InlineCode>, <InlineCode>50%, 12px</InlineCode>, "Rounded corners / circles"],
              [<InlineCode>aspect-ratio</InlineCode>, <InlineCode>16/9, 1/1</InlineCode>, "Maintain ratio without padding hacks"],
            ]}
          />
        </SectionCard>

        <CodeBlock
          index={18}
          title="Responsive images with object-fit"
          html={'<div class="img-grid">\n  <img class="img-cover" src="https://picsum.photos/seed/a/400/300" alt="Cover">\n  <img class="img-contain" src="https://picsum.photos/seed/b/400/300" alt="Contain">\n  <img class="img-circle" src="https://picsum.photos/seed/c/200/200" alt="Circle">\n</div>'}
          css={`.img-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 12px; }
.img-cover { width: 100%; height: 180px; object-fit: cover; border-radius: 12px; }
.img-contain { width: 100%; height: 180px; object-fit: contain; border-radius: 12px; background: #eef2ff; }
.img-circle { width: 100px; height: 100px; object-fit: cover; border-radius: 50%; border: 3px solid #4f46e5; }`}
        />

        <TipCard variant="best">
          <ul className="list-disc space-y-1 pl-5">
            <li>Always set <InlineCode>max-width: 100%</InlineCode> on images to prevent overflow.</li>
            <li><InlineCode>object-fit: cover</InlineCode> for fixed-size thumbnails, <InlineCode>contain</InlineCode> for icons/logos.</li>
            <li>Use <InlineCode>aspect-ratio</InlineCode> to prevent layout shift before images load.</li>
          </ul>
        </TipCard>

        <TipCard variant="summary">
          <ul className="list-disc space-y-1 pl-5">
            <li>Lists: use <InlineCode>list-style: none</InlineCode> + Flexbox for nav menus.</li>
            <li>Tables: <InlineCode>border-collapse</InlineCode> + zebra stripes for readability.</li>
            <li>Forms: <InlineCode>:focus</InlineCode>, <InlineCode>:valid</InlineCode>, <InlineCode>:invalid</InlineCode> for feedback.</li>
            <li>Images: <InlineCode>object-fit</InlineCode> + <InlineCode>aspect-ratio</InlineCode> for responsive control.</li>
          </ul>
        </TipCard>
      </section>
    </>
  );
}
