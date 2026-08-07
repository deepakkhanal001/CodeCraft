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
import { SyntaxBox } from "@/components/ui/SyntaxBox";

export function HtmlTextContent() {
  return (
    <>
      {/* Lesson 4: Headings & Paragraphs */}
      <section id="headings" className="scroll-mt-20 py-8 border-t border-[var(--border)]">
        <LessonTag module="Text & Content" num={2} />
        <LessonHeading chapter="04" title="Headings & Paragraphs" />
        <LessonLead>
          Headings create the outline of a page; paragraphs carry the prose.
          Picking the right heading level is both a visual and an SEO decision.
        </LessonLead>

        <SectionCard title="The Six Heading Levels" icon="🔠" iconBg="bg-[var(--primary-soft)]">
          <DataTable
            headers={["Tag", "Default size", "Use for"]}
            rows={[
              [<InlineCode>&lt;h1&gt;</InlineCode>, "Largest", <>The page's single main title</>],
              [<InlineCode>&lt;h2&gt;</InlineCode>, "Large", "Major sections of the page"],
              [<InlineCode>&lt;h3&gt;</InlineCode>, "Medium", "Sub-sections within an h2"],
              [<InlineCode>&lt;h4&gt;</InlineCode>, "Small", "Group labels below h3"],
              [<InlineCode>&lt;h5&gt;</InlineCode>, "Smaller", "Rarely used sub-groups"],
              [<InlineCode>&lt;h6&gt;</InlineCode>, "Smallest", "Edge cases; prefer h1–h4"],
            ]}
          />
        </SectionCard>

        <CodeBlock
          index={4}
          title="Headings and paragraphs together"
          html={`<h1>The Art of Coffee</h1>
<p>Coffee is more than a drink — it is a ritual.</p>
<h2>Brewing Methods</h2>
<p>Each method extracts different flavors.</p>
<h3>Pour Over</h3>
<p>Clean, bright cups with a slow pour.</p>
<h3>French Press</h3>
<p>Full-bodied coffee with a simple steeping process.</p>`}
          css={`body { font-family: system-ui, sans-serif; max-width: 34rem; margin: 2rem auto; padding: 0 1rem; }
h1 { color: #f97316; }
p { color: #444; line-height: 1.6; }`}
        />

        <TipCard variant="best">
          <ul className="list-disc space-y-1 pl-5">
            <li>Exactly one <InlineCode>&lt;h1&gt;</InlineCode> per page — it signals the topic to search engines.</li>
            <li>Never skip levels (<InlineCode>&lt;h1&gt;</InlineCode> → <InlineCode>&lt;h3&gt;</InlineCode> without <InlineCode>&lt;h2&gt;</InlineCode>) — it breaks the outline for screen readers.</li>
            <li>Style headings with CSS; don't pick a heading level for its font size.</li>
          </ul>
        </TipCard>

        <TipCard variant="mistake">
          <ul className="list-disc space-y-1 pl-5">
            <li>Multiple <InlineCode>&lt;h1&gt;</InlineCode> tags on one page.</li>
            <li>Using <InlineCode>&lt;br&gt;</InlineCode> to space paragraphs instead of separate <InlineCode>&lt;p&gt;</InlineCode> tags.</li>
            <li>Making a paragraph with a single <InlineCode>&lt;div&gt;</InlineCode> and text.</li>
          </ul>
        </TipCard>

        <TipCard variant="summary">
          <ul className="list-disc space-y-1 pl-5">
            <li><InlineCode>&lt;h1&gt;</InlineCode>–<InlineCode>&lt;h6&gt;</InlineCode> build the document outline; keep one <InlineCode>&lt;h1&gt;</InlineCode> per page.</li>
            <li>Use <InlineCode>&lt;p&gt;</InlineCode> for prose paragraphs.</li>
            <li>Pick levels by meaning, then style with CSS.</li>
          </ul>
        </TipCard>
      </section>

      {/* Lesson 5: Text Formatting */}
      <section id="formatting" className="scroll-mt-20 py-8 border-t border-[var(--border)]">
        <LessonTag module="Text & Content" num={2} />
        <LessonHeading chapter="05" title="Text Formatting" />
        <LessonLead>
          Inline elements emphasize words and phrases. Each one carries a
          meaning — pick the tag that matches the meaning, not just the look.
        </LessonLead>

        <SectionCard title="Inline Formatting Tags" icon="🎨" iconBg="bg-[var(--primary-soft)]">
          <DataTable
            headers={["Tag", "Meaning", "Looks like"]}
            rows={[
              [<InlineCode>&lt;strong&gt;</InlineCode>, "Important text", "Bold"],
              [<InlineCode>&lt;b&gt;</InlineCode>, "Stylistic emphasis (no meaning)", "Bold"],
              [<InlineCode>&lt;em&gt;</InlineCode>, "Emphasized text", "Italic"],
              [<InlineCode>&lt;i&gt;</InlineCode>, "Alternate voice (a word, a term)", "Italic"],
              [<InlineCode>&lt;u&gt;</InlineCode>, "Annotated / misspelled text", "Underline"],
              [<InlineCode>&lt;mark&gt;</InlineCode>, "Highlighted for reference", "Yellow background"],
              [<InlineCode>&lt;small&gt;</InlineCode>, "Fine print / legal", "Smaller"],
              [<InlineCode>&lt;del&gt;</InlineCode>, "Deleted text", "Strikethrough"],
              [<InlineCode>&lt;ins&gt;</InlineCode>, "Inserted text", "Underlined"],
              [<><InlineCode>&lt;sub&gt;</InlineCode> / <InlineCode>&lt;sup&gt;</InlineCode></>, "Subscript / superscript", "Raised / lowered"],
              [<InlineCode>&lt;code&gt;</InlineCode>, "Computer code", "Monospace"],
              [<InlineCode>&lt;abbr&gt;</InlineCode>, "Abbreviation", "Dotted underline + title"],
            ]}
          />
        </SectionCard>

        <CodeBlock
          index={5}
          title="Formatting in practice"
          html={`<p><strong>Warning:</strong> Do not skip the backup step.</p>
<p>The water boils at 100&deg;C and H<sub>2</sub>O is its formula.</p>
<p>E = mc<sup>2</sup> is a famous equation.</p>
<p>The old price was <del>Rs. 499</del> <ins>Rs. 349</ins>.</p>
<p>Search for <mark>HTML Master</mark> to find this course.</p>
<p>The <abbr title="World Health Organization">WHO</abbr> published a report.</p>
<p>Use the <code>src</code> attribute for image paths.</p>`}
          css={`body { font-family: system-ui, sans-serif; max-width: 32rem; margin: 1.5rem auto; padding: 0 1rem; }
mark { background: #fed7aa; padding: 0 3px; border-radius: 3px; }
code { background: #fff7ed; color: #ea580c; padding: 2px 5px; border-radius: 4px; }`}
        />

        <TipCard variant="best">
          <ul className="list-disc space-y-1 pl-5">
            <li>Use <InlineCode>&lt;strong&gt;</InlineCode>/<InlineCode>&lt;em&gt;</InlineCode> for meaning; <InlineCode>&lt;b&gt;</InlineCode>/<InlineCode>&lt;i&gt;</InlineCode> only for appearance.</li>
            <li>For symbols that are hard to type, use an entity (like <InlineCode>&amp;copy;</InlineCode> for ©).</li>
            <li>Give <InlineCode>&lt;abbr&gt;</InlineCode> a <InlineCode>title</InlineCode> attribute.</li>
          </ul>
        </TipCard>

        <TipCard variant="mistake">
          <ul className="list-disc space-y-1 pl-5">
            <li>Using <InlineCode>&lt;b&gt;</InlineCode> for every bold word — <InlineCode>&lt;strong&gt;</InlineCode> carries meaning.</li>
            <li>Typing a raw <InlineCode>&amp;</InlineCode> in text — write <InlineCode>&amp;amp;</InlineCode>.</li>
            <li>Using <InlineCode>&lt;sub&gt;</InlineCode> for water formula units instead of true subscript content.</li>
          </ul>
        </TipCard>

        <TipCard variant="summary">
          <ul className="list-disc space-y-1 pl-5">
            <li><InlineCode>&lt;strong&gt;</InlineCode>/<InlineCode>&lt;em&gt;</InlineCode> carry meaning; <InlineCode>&lt;b&gt;</InlineCode>/<InlineCode>&lt;i&gt;</InlineCode> are purely visual.</li>
            <li><InlineCode>&lt;mark&gt;</InlineCode> highlights, <InlineCode>&lt;del&gt;</InlineCode>/<InlineCode>&lt;ins&gt;</InlineCode> track edits, <InlineCode>&lt;sub&gt;</InlineCode>/<InlineCode>&lt;sup&gt;</InlineCode> handle math and formulas.</li>
            <li><InlineCode>&lt;code&gt;</InlineCode> and <InlineCode>&lt;abbr&gt;</InlineCode> add precision and accessibility.</li>
          </ul>
        </TipCard>
      </section>

      {/* Lesson 6: Quotes & Citations */}
      <section id="quotes" className="scroll-mt-20 py-8 border-t border-[var(--border)]">
        <LessonTag module="Text & Content" num={2} />
        <LessonHeading chapter="06" title="Quotes & Citations" />
        <LessonLead>
          Quoting content properly keeps attribution clear and is an easy
          accessibility and SEO win.
        </LessonLead>

        <SectionCard title="Quote Tags" icon="💬" iconBg="bg-[var(--primary-soft)]">
          <DataTable
            headers={["Tag", "Use for", "Notes"]}
            rows={[
              [<InlineCode>&lt;blockquote&gt;</InlineCode>, "Long, block-level quotes", "Adds indentation by default"],
              [<InlineCode>&lt;q&gt;</InlineCode>, "Short inline quotes", "Browsers add quotation marks"],
              [<InlineCode>&lt;cite&gt;</InlineCode>, "The source / work title", "Rendered italic"],
              [<InlineCode>&lt;address&gt;</InlineCode>, "Contact info for the page/author", "Italic block element"],
            ]}
          />
        </SectionCard>

        <SyntaxBox title="Blockquote with citation" lang="html">{`<blockquote>
  The web is for everyone.
  <cite>&mdash; Tim Berners-Lee</cite>
</blockquote>`}</SyntaxBox>

        <CodeBlock
          index={6}
          title="Quotes and contact info"
          html={`<blockquote>
  <p>Design is not just what it looks like and feels like. Design is how it works.</p>
  <cite>&mdash; Steve Jobs</cite>
</blockquote>

<p>As the saying goes: <q>practice makes perfect</q>.</p>

<address>
  Jane Doe<br>
  Kathmandu, Nepal<br>
  <a href="mailto:jane@example.com">jane@example.com</a>
</address>`}
          css={`body { font-family: system-ui, sans-serif; max-width: 32rem; margin: 1.5rem auto; padding: 0 1rem; }
blockquote { border-left: 4px solid #f97316; margin: 0 0 1rem; padding: 0.5rem 1rem; background: #fff7ed; border-radius: 0 8px 8px 0; }
cite { font-style: italic; color: #888; }
address { font-style: normal; background: #f5f5f5; padding: 10px; border-radius: 8px; margin-top: 1rem; }`}
        />

        <TipCard variant="best">
          <ul className="list-disc space-y-1 pl-5">
            <li>Add <InlineCode>cite</InlineCode> inside <InlineCode>&lt;blockquote&gt;</InlineCode> to credit the source.</li>
            <li>Use <InlineCode>&lt;address&gt;</InlineCode> only for contact information, not addresses in articles.</li>
            <li>Nest a <InlineCode>&lt;p&gt;</InlineCode> inside long blockquotes for valid prose.</li>
          </ul>
        </TipCard>

        <TipCard variant="summary">
          <ul className="list-disc space-y-1 pl-5">
            <li><InlineCode>&lt;blockquote&gt;</InlineCode> = long quotes; <InlineCode>&lt;q&gt;</InlineCode> = inline quotes; <InlineCode>&lt;cite&gt;</InlineCode> = sources; <InlineCode>&lt;address&gt;</InlineCode> = contact.</li>
            <li>Cite your sources — it improves trust and SEO.</li>
          </ul>
        </TipCard>
      </section>
    </>
  );
}
