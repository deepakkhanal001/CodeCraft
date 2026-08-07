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

export function HtmlBasicsContent() {
  return (
    <>
      {/* Lesson 1: Introduction */}
      <section id="intro" className="scroll-mt-20 py-8 border-t border-[var(--border)]">
        <LessonTag module="HTML Basics" num={1} />
        <LessonHeading chapter="01" title="Introduction to HTML" />
        <LessonLead>
          HTML (HyperText Markup Language) is the skeleton of every web page. It
          gives content structure — headings, paragraphs, links, images — so
          browsers know what to display.
        </LessonLead>

        <div className="grid gap-4 sm:grid-cols-3">
          <InfoCard icon="🧬" title="What is HTML?">
            <b>HTML</b> stands for <b>HyperText Markup Language</b>. It is not a
            programming language — it <i>marks up</i> content using tags so the
            browser can render structure and meaning.
          </InfoCard>
          <InfoCard icon="🏗️" title="HTML + CSS + JS">
            HTML is the structure, CSS is the style, JavaScript is the behavior.
            A page needs all three to be a modern web app, but HTML comes first.
          </InfoCard>
          <InfoCard icon="🌍" title="Real-World Use">
            Every website — search engines, shops, apps — is built on HTML.
            Screen readers and SEO bots also read your HTML, so good markup
            helps everyone.
          </InfoCard>
        </div>

        <SectionCard title="A Short History" icon="📖" iconBg="bg-[var(--primary-soft)]">
          <div className="relative ml-3 border-l-2 border-[var(--primary)] pl-6 space-y-6">
            <div>
              <span className="text-[11px] font-extrabold tracking-wider text-[var(--accent)]">1989</span>
              <h4 className="font-bold text-[var(--text)]">The Proposal</h4>
              <p className="text-sm text-[var(--muted)]">Tim Berners-Lee invents the World Wide Web at CERN.</p>
            </div>
            <div>
              <span className="text-[11px] font-extrabold tracking-wider text-[var(--accent)]">1991</span>
              <h4 className="font-bold text-[var(--text)]">HTML 1</h4>
              <p className="text-sm text-[var(--muted)]">A simple set of tags for headings, paragraphs, lists and links.</p>
            </div>
            <div>
              <span className="text-[11px] font-extrabold tracking-wider text-[var(--accent)]">1997–1999</span>
              <h4 className="font-bold text-[var(--text)]">HTML 4</h4>
              <p className="text-sm text-[var(--muted)]">Forms, tables, frames and CSS support — the standard for over a decade.</p>
            </div>
            <div>
              <span className="text-[11px] font-extrabold tracking-wider text-[var(--accent)]">2014</span>
              <h4 className="font-bold text-[var(--text)]">HTML5</h4>
              <p className="text-sm text-[var(--muted)]">Semantic tags, audio/video, canvas, and native form validation.</p>
            </div>
            <div>
              <span className="text-[11px] font-extrabold tracking-wider text-[var(--accent)]">Today</span>
              <h4 className="font-bold text-[var(--text)]">Living Standard</h4>
              <p className="text-sm text-[var(--muted)]">HTML is continuously updated by the WHATWG working group.</p>
            </div>
          </div>
        </SectionCard>

        <CodeBlock
          index={1}
          title="Your first HTML page"
          html={`<!DOCTYPE html>
<html lang="en">
  <head>
    <title>My First Page</title>
  </head>
  <body>
    <h1>Hello, World!</h1>
    <p>This is my first HTML page.</p>
  </body>
</html>`}
          css={`body { font-family: system-ui, sans-serif; max-width: 34rem; margin: 2rem auto; padding: 0 1rem; }
h1 { color: #f97316; }
p { color: #444; }`}
        />

        <TipCard variant="best">
          <ul className="list-disc space-y-1 pl-5">
            <li>Always start with the doctype: <InlineCode>&lt;!DOCTYPE html&gt;</InlineCode>.</li>
            <li>Always include <InlineCode>lang="en"</InlineCode> on <InlineCode>&lt;html&gt;</InlineCode> for accessibility and SEO.</li>
            <li>Structure pages with semantic tags from day one.</li>
          </ul>
        </TipCard>

        <TipCard variant="mistake">
          <ul className="list-disc space-y-1 pl-5">
            <li>Writing HTML without a doctype — browsers fall into "quirks mode".</li>
            <li>Putting multiple <InlineCode>&lt;html&gt;</InlineCode>, <InlineCode>&lt;head&gt;</InlineCode>, or <InlineCode>&lt;body&gt;</InlineCode> tags in one page.</li>
            <li>Using HTML only for style (e.g. <InlineCode>&lt;center&gt;</InlineCode>, <InlineCode>&lt;font&gt;</InlineCode>) — those are obsolete.</li>
          </ul>
        </TipCard>

        <TipCard variant="summary">
          <ul className="list-disc space-y-1 pl-5">
            <li>HTML = HyperText Markup Language — the structure layer of the web.</li>
            <li>Created by Tim Berners-Lee; HTML5 (2014) brought semantic tags and media.</li>
            <li>Good HTML improves SEO, accessibility, and maintainability.</li>
          </ul>
        </TipCard>
      </section>

      {/* Lesson 2: Document Structure */}
      <section id="structure" className="scroll-mt-20 py-8 border-t border-[var(--border)]">
        <LessonTag module="HTML Basics" num={1} />
        <LessonHeading chapter="02" title="Document Structure" />
        <LessonLead>
          Every HTML document follows the same blueprint: a doctype, a head that
          describes the page, and a body that holds the visible content.
        </LessonLead>

        <SectionCard title="The Parts of a Page" icon="🧩" iconBg="bg-[var(--primary-soft)]">
          <DataTable
            headers={["Part", "Tag", "Purpose"]}
            rows={[
              [<b>Doctype</b>, <InlineCode>&lt;!DOCTYPE html&gt;</InlineCode>, "Tells the browser this is modern HTML5"],
              [<b>Root</b>, <InlineCode>&lt;html&gt;</InlineCode>, "Wraps the whole document; carries lang"],
              [<b>Head</b>, <InlineCode>&lt;head&gt;</InlineCode>, "Meta info, title, links, styles — not displayed"],
              [<b>Body</b>, <InlineCode>&lt;body&gt;</InlineCode>, "Everything the user sees"],
            ]}
          />
        </SectionCard>

        <SectionCard title="What goes in the head?" icon="🧠" iconBg="bg-[var(--primary-soft)]">
          <DataTable
            headers={["Tag", "Example", "Role"]}
            rows={[
              [<InlineCode>&lt;title&gt;</InlineCode>, <InlineCode>&lt;title&gt;About Us&lt;/title&gt;</InlineCode>, "Browser tab name + search result heading"],
              [<InlineCode>&lt;meta charset&gt;</InlineCode>, <InlineCode>&lt;meta charset="UTF-8"&gt;</InlineCode>, "Character encoding (must be first)"],
              [<InlineCode>&lt;meta viewport&gt;</InlineCode>, <InlineCode>&lt;meta name="viewport" content="width=device-width, initial-scale=1"&gt;</InlineCode>, "Responsive scaling on mobile"],
              [<InlineCode>&lt;meta description&gt;</InlineCode>, <InlineCode>&lt;meta name="description" content="..."&gt;</InlineCode>, "Snippet shown under search results"],
              [<InlineCode>&lt;link&gt;</InlineCode>, <InlineCode>&lt;link rel="stylesheet" href="style.css"&gt;</InlineCode>, "Loads CSS and icons"],
            ]}
          />
        </SectionCard>

        <CodeBlock
          index={2}
          title="A complete, well-structured page"
          html={`<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>My Portfolio</title>
  </head>
  <body>
    <header>
      <h1>Jane Doe</h1>
      <p>Frontend Student</p>
    </header>
    <main>
      <p>Welcome to my portfolio.</p>
    </main>
    <footer>
      <p>&copy; 2026 Jane Doe</p>
    </footer>
  </body>
</html>`}
          css={`body { font-family: system-ui, sans-serif; max-width: 34rem; margin: 2rem auto; padding: 0 1rem; }
header { border-bottom: 2px solid #f97316; }
main p { color: #444; }
footer { margin-top: 2rem; color: #999; }`}
        />

        <TipCard variant="best">
          <ul className="list-disc space-y-1 pl-5">
            <li>Keep <InlineCode>&lt;meta charset="UTF-8"&gt;</InlineCode> the very first tag in the head.</li>
            <li>Every page needs exactly one <InlineCode>&lt;title&gt;</InlineCode> and one <InlineCode>&lt;h1&gt;</InlineCode>.</li>
            <li>Use <InlineCode>viewport</InlineCode> meta on every responsive page.</li>
          </ul>
        </TipCard>

        <TipCard variant="summary">
          <ul className="list-disc space-y-1 pl-5">
            <li>Blueprint: doctype → <InlineCode>&lt;html&gt;</InlineCode> → <InlineCode>&lt;head&gt;</InlineCode> → <InlineCode>&lt;body&gt;</InlineCode>.</li>
            <li>The <InlineCode>&lt;head&gt;</InlineCode> describes the page; the <InlineCode>&lt;body&gt;</InlineCode> displays it.</li>
            <li><InlineCode>&lt;title&gt;</InlineCode>, charset, viewport, and description are the essential metas.</li>
          </ul>
        </TipCard>

        <SectionCard title="Every tag in this page, explained" icon="📖" iconBg="bg-[var(--primary-soft)]">
          <p className="mb-4 text-[13px] leading-relaxed text-[var(--muted)]">
            The portfolio page above is built from <b>12 tags</b> and one special
            entity. Here is what each one does and the rules that go with it.
          </p>
          <DataTable
            headers={["Tag", "What it does", "Notes"]}
            rows={[
              [<InlineCode>&lt;!DOCTYPE html&gt;</InlineCode>, "Tells the browser this is HTML5 (not a real tag)", "Must be the very first line of every page"],
              [<InlineCode>&lt;html lang="en"&gt;</InlineCode>, "Root element that wraps the whole document", <>The <InlineCode>lang</InlineCode> attribute sets the page language — helps accessibility and SEO</>],
              [<InlineCode>&lt;head&gt;</InlineCode>, "Holds page metadata — nothing here is visible", "Comes right after the <html> opening tag"],
              [<InlineCode>&lt;meta charset="UTF-8"&gt;</InlineCode>, "Sets character encoding so emoji and symbols work", "Keep it the first tag inside the head"],
              [<InlineCode>&lt;meta name="viewport" content="width=device-width, initial-scale=1"&gt;</InlineCode>, "Tells phones to scale the page correctly", "Required on every responsive page"],
              [<InlineCode>&lt;title&gt;My Portfolio&lt;/title&gt;</InlineCode>, "The text shown in the browser tab and search results", "Exactly one per page — always required"],
              [<InlineCode>&lt;body&gt;</InlineCode>, "Contains everything the user actually sees", "Sibling of the head, inside the root element"],
              [<InlineCode>&lt;header&gt;</InlineCode>, "Top region: your name and tagline", "Semantic — says 'this is the page intro'"],
              [<InlineCode>&lt;h1&gt;</InlineCode>, "The page's main heading", <>Only one <InlineCode>&lt;h1&gt;</InlineCode> per page; smaller headings go <InlineCode>&lt;h2&gt;</InlineCode>–<InlineCode>&lt;h6&gt;</InlineCode></>],
              [<InlineCode>&lt;p&gt;</InlineCode>, "A paragraph of text", "Block element — used three times in this page"],
              [<InlineCode>&lt;main&gt;</InlineCode>, "The main content area of the page", "One per page; excludes header, nav, and footer"],
              [<InlineCode>&lt;footer&gt;</InlineCode>, "Bottom region: copyright and extra links", "Semantic counterpart of the header"],
              [<InlineCode>&amp;copy;</InlineCode>, "An entity that renders the © symbol", "Safer than pasting © — works in every file and editor"],
            ]}
          />

          <h4 className="mb-3 mt-6 font-bold text-[var(--text)]">
            How to read this page, top to bottom
          </h4>
          <ul className="list-disc space-y-1.5 pl-5 text-[13px] leading-relaxed text-[var(--muted)]">
            <li>
              <b className="text-[var(--text)]">Line 1:</b> the doctype tells the
              browser to use HTML5.
            </li>
            <li>
              <b className="text-[var(--text)]">The head:</b> invisible setup —
              charset, viewport, and the title.
            </li>
            <li>
              <b className="text-[var(--text)]">The body:</b> three semantic
              regions — <InlineCode>&lt;header&gt;</InlineCode> for identity,{" "}
              <InlineCode>&lt;main&gt;</InlineCode> for the real content,{" "}
              <InlineCode>&lt;footer&gt;</InlineCode> for the copyright.
            </li>
            <li>
              <b className="text-[var(--text)]">Indentation:</b> each child is
              indented one level, so nesting stays easy to read.
            </li>
          </ul>
        </SectionCard>

        <TipCard variant="mistake">
          <ul className="list-disc space-y-1 pl-5">
            <li>Writing more than one <InlineCode>&lt;h1&gt;</InlineCode> on a page.</li>
            <li>Putting visible text directly inside <InlineCode>&lt;head&gt;</InlineCode> — it never shows.</li>
            <li>Forgetting the viewport meta — the page looks tiny on phones.</li>
            <li>Typing © instead of the <InlineCode>&amp;copy;</InlineCode> entity; some editors or encodings may garble it.</li>
          </ul>
        </TipCard>

        <TipCard variant="summary">
          <ul className="list-disc space-y-1 pl-5">
            <li>The page reads top to bottom: doctype → <InlineCode>&lt;html&gt;</InlineCode> → <InlineCode>&lt;head&gt;</InlineCode> (metadata) → <InlineCode>&lt;body&gt;</InlineCode> → <InlineCode>&lt;header&gt;</InlineCode> → <InlineCode>&lt;main&gt;</InlineCode> → <InlineCode>&lt;footer&gt;</InlineCode>.</li>
            <li>Every tag has a job — metadata hides in the head, content lives in the body.</li>
            <li>Semantic tags (<InlineCode>&lt;header&gt;</InlineCode>, <InlineCode>&lt;main&gt;</InlineCode>, <InlineCode>&lt;footer&gt;</InlineCode>) make the structure obvious to browsers, bots, and screen readers.</li>
          </ul>
        </TipCard>
      </section>

      {/* Lesson 3: Tags & Elements */}
      <section id="tags-elements" className="scroll-mt-20 py-8 border-t border-[var(--border)]">
        <LessonTag module="HTML Basics" num={1} />
        <LessonHeading chapter="03" title="Tags & Elements" />
        <LessonLead>
          Everything in HTML is an element made of tags. Understanding the
          anatomy of a tag is the single most important skill for writing valid
          markup.
        </LessonLead>

        <SectionCard title="Anatomy of an Element" icon="🔬" iconBg="bg-[var(--primary-soft)]">
          <SyntaxBox title="Element Anatomy" lang="html">{`<p class="intro">Hello, world!</p>
├─┘   └─────┬─────┘ └────┬────┘ └─┘
Opening tag  attributes  content  closing tag`}</SyntaxBox>
          <DataTable
            headers={["Part", "Example", "Notes"]}
            rows={[
              [<b>Opening tag</b>, <InlineCode>&lt;p&gt;</InlineCode>, "Starts the element"],
              [<b>Attributes</b>, <InlineCode>class="intro"</InlineCode>, 'Extra info: name="value" pairs'],
              [<b>Content</b>, <InlineCode>Hello, world!</InlineCode>, "What the user sees / text inside"],
              [<b>Closing tag</b>, <InlineCode>&lt;/p&gt;</InlineCode>, "Ends the element (note the /)"],
            ]}
          />
        </SectionCard>

        <SectionCard title="Element Types" icon="📦" iconBg="bg-[var(--primary-soft)]">
          <DataTable
            headers={["Type", "Example", "Behavior"]}
            rows={[
              [<b>Block</b>, <InlineCode>&lt;div&gt;, &lt;p&gt;, &lt;h1&gt;</InlineCode>, "Full width, starts on a new line, stacks vertically"],
              [<b>Inline</b>, <InlineCode>&lt;span&gt;, &lt;a&gt;, &lt;strong&gt;</InlineCode>, "Sits within text, only as wide as its content"],
              [<b>Void / self-closing</b>, <InlineCode>&lt;br&gt;, &lt;img&gt;, &lt;input&gt;</InlineCode>, "No closing tag and no content"],
              [<b>Container</b>, <InlineCode>&lt;div&gt;, &lt;section&gt;, &lt;ul&gt;</InlineCode>, "Wraps other elements to group them"],
            ]}
          />
        </SectionCard>

        <CodeBlock
          index={3}
          title="Block, inline, and void elements"
          html={`<div class="box">A block element</div>
<p>Text with an <span class="hl">inline span</span> inside.</p>
<p>Line one<br>Line two (br is a void element)</p>
<img src="https://picsum.photos/seed/html/320/120" alt="Sample image">
<input placeholder="Void element, no closing tag">`}
          css={`body { font-family: system-ui, sans-serif; max-width: 32rem; margin: 1.5rem auto; padding: 0 1rem; }
.box { background: #fff7ed; border: 2px solid #f97316; padding: 12px; border-radius: 8px; font-weight: 700; }
.hl { background: #ffedd5; padding: 2px 6px; border-radius: 4px; font-weight: 700; }
input { padding: 8px 12px; border: 2px solid #ddd; border-radius: 8px; margin-top: 10px; }`}
        />

        <TipCard variant="best">
          <ul className="list-disc space-y-1 pl-5">
            <li>Nest elements correctly: <InlineCode>&lt;div&gt;&lt;p&gt;...&lt;/p&gt;&lt;/div&gt;</InlineCode>, never overlapping.</li>
            <li>Quote attribute values with double quotes.</li>
            <li>Indent children one level — it makes nesting errors visible.</li>
          </ul>
        </TipCard>

        <TipCard variant="mistake">
          <ul className="list-disc space-y-1 pl-5">
            <li>Forgetting the closing <InlineCode>&lt;/p&gt;</InlineCode> or <InlineCode>&lt;/div&gt;</InlineCode>.</li>
            <li>Writing <InlineCode>&lt;img&gt;&lt;/img&gt;</InlineCode> — void elements have no closing tag.</li>
            <li>Capitalized tags like <InlineCode>&lt;P&gt;</InlineCode> — keep them lowercase.</li>
          </ul>
        </TipCard>

        <TipCard variant="summary">
          <ul className="list-disc space-y-1 pl-5">
            <li>Element = opening tag + attributes + content + closing tag.</li>
            <li>Block elements stack; inline elements flow in text; void elements are self-contained.</li>
            <li>Valid nesting and lowercase tags keep your HTML clean.</li>
          </ul>
        </TipCard>
      </section>
    </>
  );
}
