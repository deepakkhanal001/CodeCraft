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

export function HtmlAdvancedContent() {
  return (
    <>
      {/* Lesson 17: Iframes */}
      <section id="iframes" className="scroll-mt-20 py-8 border-t border-[var(--border)]">
        <LessonTag module="Advanced HTML" num={7} />
        <LessonHeading chapter="17" title="Iframes" />
        <LessonLead>
          An iframe embeds another document inside your page — a video, a map, a
          payment widget — without leaving your site.
        </LessonLead>

        <SectionCard title="Iframe Attributes" icon="🖼️" iconBg="bg-[var(--primary-soft)]">
          <DataTable
            headers={["Attribute", "Example", "Purpose"]}
            rows={[
              [<InlineCode>src</InlineCode>, <InlineCode>src="https://...embed"</InlineCode>, "The embedded page URL"],
              [<InlineCode>width / height</InlineCode>, <InlineCode>width="560" height="315"</InlineCode>, "Frame size"],
              [<InlineCode>title</InlineCode>, <InlineCode>title="Embedded video"</InlineCode>, "Accessible name (required)"],
              [<InlineCode>loading</InlineCode>, <InlineCode>loading="lazy"</InlineCode>, "Load only when near the viewport"],
              [<InlineCode>allowfullscreen</InlineCode>, <InlineCode>allowfullscreen</InlineCode>, "Allow fullscreen for video"],
              [<InlineCode>sandbox</InlineCode>, <InlineCode>sandbox="allow-scripts"</InlineCode>, "Restrict what the frame may do"],
              [<InlineCode>allow</InlineCode>, <InlineCode>allow="autoplay; encrypted-media"</InlineCode>, "Feature permissions"],
            ]}
          />
        </SectionCard>

        <SectionCard title="Safe Embedding" icon="🔐" iconBg="bg-[var(--primary-soft)]">
          <p className="text-sm text-[var(--muted)] mb-3">
            Never embed untrusted content without <InlineCode>sandbox</InlineCode>. Start with the most restrictive value and add permissions only as needed.
          </p>
          <SyntaxBox title="Sandboxed iframe" lang="html">{`<iframe
  src="https://example.com/widget"
  sandbox="allow-scripts allow-forms"
  loading="lazy"
  title="External widget"
></iframe>`}</SyntaxBox>
        </SectionCard>

        <CodeBlock
          index={17}
          title="Embedding media"
          html={`<iframe
  width="480"
  height="270"
  src="https://www.youtube.com/embed/dQw4w9WgXcQ"
  title="Embedded YouTube video"
  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
  allowfullscreen
  loading="lazy"
></iframe>
<iframe
  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.2!2d80.2!3d13.0!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTPCsDAwJzAwLjAiTiA4MMKwMTInMDAuMCJF!5e0!3m2!1sen!2sin!4v1600000000000"
  width="480"
  height="270"
  style="border:0"
  loading="lazy"
  title="Embedded map"
  allowfullscreen
></iframe>`}
          css={`body { font-family: system-ui, sans-serif; max-width: 32rem; margin: 1.5rem auto; padding: 0 1rem; }
iframe { display: block; margin-bottom: 14px; border-radius: 10px; max-width: 100%; border: 0; }`}
        />

        <TipCard variant="best">
          <ul className="list-disc space-y-1 pl-5">
            <li>Always add a descriptive <InlineCode>title</InlineCode> — it's the frame's accessible name.</li>
            <li>Use <InlineCode>loading="lazy"</InlineCode> for below-the-fold embeds.</li>
            <li>Use the platform's official embed URLs (YouTube, Google Maps).</li>
          </ul>
        </TipCard>

        <TipCard variant="performance">
          <p>Each iframe is a separate document — it costs memory and network. Embed only what you need, and remove embeds you don't use.</p>
        </TipCard>

        <TipCard variant="summary">
          <ul className="list-disc space-y-1 pl-5">
            <li><InlineCode>&lt;iframe&gt;</InlineCode> embeds external documents into your page.</li>
            <li>title, loading, sandbox, and allowfullscreen are the key attributes.</li>
            <li>Sandbox untrusted content.</li>
          </ul>
        </TipCard>
      </section>

      {/* Lesson 18: Meta Tags & Entities */}
      <section id="meta" className="scroll-mt-20 py-8 border-t border-[var(--border)]">
        <LessonTag module="Advanced HTML" num={7} />
        <LessonHeading chapter="18" title="Meta Tags & Entities" />
        <LessonLead>
          Meta tags describe your page to browsers and social platforms, while
          entities let you safely display reserved characters.
        </LessonLead>

        <SectionCard title="Common Meta Tags" icon="🏷️" iconBg="bg-[var(--primary-soft)]">
          <DataTable
            headers={["Meta tag", "Purpose"]}
            rows={[
              [<InlineCode>&lt;meta charset="UTF-8"&gt;</InlineCode>, "Character encoding — first thing in the head"],
              [<InlineCode>&lt;meta name="viewport" ...&gt;</InlineCode>, "Responsive layout on mobile"],
              [<InlineCode>&lt;meta name="description" ...&gt;</InlineCode>, "Search-result snippet"],
              [<InlineCode>&lt;meta name="author" ...&gt;</InlineCode>, "Page author"],
              [<InlineCode>&lt;meta name="robots" content="index,follow"&gt;</InlineCode>, "Search-engine crawling instructions"],
              [<InlineCode>&lt;meta property="og:title" ...&gt;</InlineCode>, "Title when shared on social platforms"],
              [<InlineCode>&lt;meta name="theme-color" content="#f97316"&gt;</InlineCode>, "Browser chrome color on mobile"],
            ]}
          />
        </SectionCard>

        <SectionCard title="Useful HTML Entities" icon="🔤" iconBg="bg-[var(--primary-soft)]">
          <DataTable
            headers={["Character", "Entity", "Result"]}
            rows={[
              [<b>Ampersand</b>, <InlineCode>&amp;amp;</InlineCode>, "&"],
              [<b>Less than</b>, <InlineCode>&amp;lt;</InlineCode>, "<"],
              [<b>Greater than</b>, <InlineCode>&amp;gt;</InlineCode>, ">"],
              [<b>Non-breaking space</b>, <InlineCode>&amp;nbsp;</InlineCode>, "a space that never breaks"],
              [<b>Copyright</b>, <InlineCode>&amp;copy;</InlineCode>, "©"],
              [<b>Rupee</b>, <InlineCode>&amp;#8377;</InlineCode>, "₹"],
              [<b>Em dash</b>, <InlineCode>&amp;mdash;</InlineCode>, "—"],
              [<b>Middle dot</b>, <InlineCode>&amp;middot;</InlineCode>, "·"],
              [<b>Degree</b>, <InlineCode>&amp;deg;</InlineCode>, "°"],
            ]}
          />
        </SectionCard>

        <CodeBlock
          index={18}
          title="Entities in real text"
          html={`<p>Use &amp;lt; and &amp;gt; to display tags like &lt;p&gt; in code.</p>
<p>Price: &#8377;499 &middot; Old price: &lt;s&gt;&#8377;599&lt;/s&gt;</p>
<p>The symbol &amp; in a filename must be escaped as &amp;amp;.</p>
<p>&copy; 2026 CSS Master &mdash; Learn HTML &amp; CSS.</p>`}
          css={`body { font-family: system-ui, sans-serif; max-width: 30rem; margin: 1.5rem auto; padding: 0 1rem; }
p { color: #444; line-height: 1.7; }
s { color: #999; }`}
        />

        <TipCard variant="best">
          <ul className="list-disc space-y-1 pl-5">
            <li>Escape <InlineCode>&amp;</InlineCode>, <InlineCode>&lt;</InlineCode>, and <InlineCode>&gt;</InlineCode> when they are content, not markup.</li>
            <li>Use entities like <InlineCode>&amp;copy;</InlineCode> or paste the real © character — both work.</li>
            <li>Keep charset as the very first <InlineCode>&lt;head&gt;</InlineCode> element.</li>
          </ul>
        </TipCard>

        <TipCard variant="summary">
          <ul className="list-disc space-y-1 pl-5">
            <li>Meta tags control encoding, viewport, SEO, and social sharing.</li>
            <li>Entities display reserved and special characters safely.</li>
            <li>og: tags make links share beautifully on social media.</li>
          </ul>
        </TipCard>
      </section>

      {/* Lesson 19: HTML5 Features */}
      <section id="html5-features" className="scroll-mt-20 py-8 border-t border-[var(--border)]">
        <LessonTag module="Advanced HTML" num={7} />
        <LessonHeading chapter="19" title="HTML5 Features" />
        <LessonLead>
          Modern HTML ships with built-in widgets and APIs that used to require
          JavaScript libraries — dialogs, details, progress bars, and more.
        </LessonLead>

        <SectionCard title="Built-in HTML5 Widgets" icon="🧰" iconBg="bg-[var(--primary-soft)]">
          <DataTable
            headers={["Element", "What it does"]}
            rows={[
              [<><InlineCode>&lt;details&gt;</InlineCode> + <InlineCode>&lt;summary&gt;</InlineCode></>, "Expand/collapse without any JS"],
              [<InlineCode>&lt;dialog&gt;</InlineCode>, "Native modal dialog"],
              [<InlineCode>&lt;progress&gt;</InlineCode>, "Progress bar (value/max)"],
              [<InlineCode>&lt;meter&gt;</InlineCode>, "Gauge showing a range"],
              [<InlineCode>&lt;datalist&gt;</InlineCode>, "Autocomplete suggestions on an input"],
              [<InlineCode>&lt;output&gt;</InlineCode>, "Result of a calculation"],
              [<InlineCode>contenteditable</InlineCode>, "Let users edit text in place"],
              [<InlineCode>data-*</InlineCode>, "Store custom data for JavaScript"],
            ]}
          />
        </SectionCard>

        <CodeBlock
          index={19}
          title="Widgets without JavaScript"
          html={`<details>
  <summary>What is HTML5?</summary>
  <p>The fifth major version of HTML, adding semantic tags, media, and native form controls.</p>
</details>

<label for="level">Course progress: <output id="out">70%</output></label>
<progress id="level" value="70" max="100">70%</progress>

<label for="browser">Choose a browser:
<input list="browsers" id="browser" name="browser">
</label>
<datalist id="browsers">
  <option value="Chrome">
  <option value="Firefox">
  <option value="Edge">
</datalist>

<p contenteditable="true">Click this paragraph and type to edit it inline.</p>`}
          css={`body { font-family: system-ui, sans-serif; max-width: 30rem; margin: 1.5rem auto; padding: 0 1rem; }
details { background: #fff7ed; border: 2px solid #fed7aa; border-radius: 10px; padding: 12px; margin-bottom: 14px; }
summary { font-weight: 800; color: #ea580c; cursor: pointer; }
progress { width: 100%; height: 12px; }
[contenteditable] { border: 1px dashed #f97316; border-radius: 8px; padding: 10px; margin-top: 14px; color: #444; }
label { font-weight: 700; font-size: 0.9rem; color: #444; }
input[list] { width: 100%; padding: 9px; border: 2px solid #ddd; border-radius: 8px; }`}
        />

        <TipCard variant="best">
          <ul className="list-disc space-y-1 pl-5">
            <li>Reach for <InlineCode>&lt;details&gt;</InlineCode> before writing accordion JavaScript.</li>
            <li>Use <InlineCode>&lt;dialog&gt;</InlineCode> with <InlineCode>showModal()</InlineCode> for accessible modals.</li>
            <li>Store component state in <InlineCode>data-*</InlineCode> attributes.</li>
          </ul>
        </TipCard>

        <TipCard variant="summary">
          <ul className="list-disc space-y-1 pl-5">
            <li><InlineCode>&lt;details&gt;</InlineCode>/<InlineCode>&lt;summary&gt;</InlineCode>, <InlineCode>&lt;dialog&gt;</InlineCode>, <InlineCode>&lt;progress&gt;</InlineCode>, <InlineCode>&lt;meter&gt;</InlineCode>, <InlineCode>&lt;datalist&gt;</InlineCode>, and <InlineCode>&lt;output&gt;</InlineCode> are all native.</li>
            <li>contenteditable and data-* bridge HTML and JavaScript.</li>
            <li>Modern HTML removes the need for many tiny libraries.</li>
          </ul>
        </TipCard>
      </section>
    </>
  );
}
