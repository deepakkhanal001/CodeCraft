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

export function StylingContent() {
  return (
    <>
      {/* Lesson 7: Typography */}
      <section id="typography" className="scroll-mt-20 py-8 border-t border-[var(--border)]">
        <LessonTag module="Styling" num={3} />
        <LessonHeading chapter="07" title="Typography" />
        <LessonLead>
          Typography is 90% of good web design. These properties control how text
          looks, reads and breathes.
        </LessonLead>

        <SectionCard title="Text Properties Cheat Table" icon="📝" iconBg="bg-[var(--primary-soft)]">
          <DataTable
            headers={["Property", "Common values", "Purpose"]}
            rows={[
              [<InlineCode>font-family</InlineCode>, <InlineCode>Georgia, sans-serif, monospace</InlineCode>, "Choose the typeface"],
              [<InlineCode>font-size</InlineCode>, <InlineCode>16px, 1rem, 2em, 110%</InlineCode>, "Text size"],
              [<InlineCode>font-weight</InlineCode>, <InlineCode>normal, bold, 100–900</InlineCode>, "Thickness"],
              [<InlineCode>font-style</InlineCode>, <InlineCode>normal, italic, oblique</InlineCode>, "Slant"],
              [<InlineCode>line-height</InlineCode>, <InlineCode>1.5, 1.6rem, 28px</InlineCode>, "Vertical space between lines"],
              [<InlineCode>letter-spacing</InlineCode>, <InlineCode>normal, 1px, .1em</InlineCode>, "Space between letters"],
              [<InlineCode>text-align</InlineCode>, <InlineCode>left, center, right, justify</InlineCode>, "Horizontal alignment"],
              [<InlineCode>text-decoration</InlineCode>, <InlineCode>underline, line-through, none</InlineCode>, "Lines on text"],
              [<InlineCode>text-transform</InlineCode>, <InlineCode>uppercase, lowercase, capitalize</InlineCode>, "Case changes"],
              [<InlineCode>text-shadow</InlineCode>, <InlineCode>2px 2px 4px rgba(0,0,0,.3)</InlineCode>, "Shadow behind text"],
              [<InlineCode>font</InlineCode>, <InlineCode>italic bold 1.2rem/1.5 Georgia</InlineCode>, "Shorthand for style/weight/size/line-height/family"],
            ]}
          />
        </SectionCard>

        <CodeBlock
          index={7}
          title="Design a readable article"
          html={'<article class="post">\n  <h1>Why Good Typography Matters</h1>\n  <p class="meta">By A. Learner · 5 min read</p>\n  <p>The first rule of typography is legibility.</p>\n  <p class="quote">"Details are not the details. They make the design."</p>\n</article>'}
          css={`.post { font-family: Georgia, "Times New Roman", serif; max-width: 60ch; margin: 0 auto; }
.post h1 { font-size: 2rem; font-weight: 800; letter-spacing: -.01em; }
.post .meta { color: #6b7280; font-size: .85rem; text-transform: uppercase; letter-spacing: .12em; }
.post p { line-height: 1.7; }
.post .quote { font-style: italic; text-align: center; text-shadow: 0 1px 0 #fff; }`}
        />

        <TipCard variant="best">
          <ul className="list-disc space-y-1 pl-5">
            <li>Use 1.5–1.8 line-height for body text, ~60–80ch line length.</li>
            <li>Limit to 2–3 font families per site.</li>
            <li>Use <InlineCode>rem</InlineCode> for font sizes so users can zoom.</li>
          </ul>
        </TipCard>

        <TipCard variant="mistake">
          <ul className="list-disc space-y-1 pl-5">
            <li>Uppercase everything (hurts reading speed).</li>
            <li>Low-contrast light gray text.</li>
            <li>Overusing <InlineCode>justify</InlineCode> — it creates uneven word gaps.</li>
          </ul>
        </TipCard>

        <TipCard variant="summary">
          <ul className="list-disc space-y-1 pl-5">
            <li>Control family, size, weight, style, line-height and spacing.</li>
            <li>Alignment, decoration, transform and shadows polish the look.</li>
            <li>Readability beats decoration, always.</li>
          </ul>
        </TipCard>
      </section>

      {/* Lesson 8: Background */}
      <section id="background" className="scroll-mt-20 py-8 border-t border-[var(--border)]">
        <LessonTag module="Styling" num={3} />
        <LessonHeading chapter="08" title="Background" />
        <LessonLead>
          Backgrounds give depth: flat color, images, and gradients. These
          properties control how they are drawn.
        </LessonLead>

        <SectionCard title="Background Properties" icon="🎨" iconBg="bg-[var(--primary-soft)]">
          <DataTable
            headers={["Property", "Values / Example", "Purpose"]}
            rows={[
              [<InlineCode>background-color</InlineCode>, <InlineCode>#eef2ff, rgba(0,0,0,.5)</InlineCode>, "Fill color"],
              [<InlineCode>background-image</InlineCode>, <InlineCode>url("bg.png"), linear-gradient(...)</InlineCode>, "Image or gradient layer"],
              [<InlineCode>background-repeat</InlineCode>, <InlineCode>repeat, no-repeat, repeat-x</InlineCode>, "How the image tiles"],
              [<InlineCode>background-position</InlineCode>, <InlineCode>center, top right, 50% 50%</InlineCode>, "Placement"],
              [<InlineCode>background-size</InlineCode>, <InlineCode>cover, contain, 100px 50px</InlineCode>, "Image scaling"],
              [<InlineCode>background-attachment</InlineCode>, <InlineCode>scroll, fixed, local</InlineCode>, "Parallax / fixed hero"],
              [<InlineCode>background</InlineCode>, <InlineCode>#eee url("x.png") no-repeat center/cover</InlineCode>, "Shorthand"],
            ]}
          />
        </SectionCard>

        <CodeBlock
          index={8}
          title="Hero with gradient + image overlay"
          html={'<header class="hero-bg">\n  <h1>Explore the Mountains</h1>\n</header>\n<div class="card-bg">Text clipped background</div>'}
          css={`.hero-bg {
  background: linear-gradient(rgba(30,27,75,.65), rgba(30,27,75,.65)),
              url("https://picsum.photos/seed/mtn/900/300") center/cover no-repeat;
  color: #fff; padding: 70px 24px; border-radius: 14px; text-align: center;
}
.card-bg {
  margin-top: 10px; padding: 26px; border-radius: 14px;
  font-size: 2rem; font-weight: 900; text-align: center;
  background: linear-gradient(135deg, #4f46e5, #ec4899) text;
  -webkit-text-fill-color: transparent;
}`}
        />

        <TipCard variant="performance">
          <p>Prefer CSS gradients over image files — they load instantly. Compress photos, use <InlineCode>cover</InlineCode> for photos, and keep <InlineCode>background-attachment: fixed</InlineCode> off mobile.</p>
        </TipCard>

        <TipCard variant="summary">
          <ul className="list-disc space-y-1 pl-5">
            <li>Color, image, repeat, position, size, attachment are the core six.</li>
            <li>Multiple layers stack left-to-right (first on top).</li>
            <li>Shorthand: <InlineCode>background: color image repeat position/size</InlineCode>.</li>
          </ul>
        </TipCard>
      </section>

      {/* Lesson 9: Borders */}
      <section id="borders-radius" className="scroll-mt-20 py-8 border-t border-[var(--border)]">
        <LessonTag module="Styling" num={3} />
        <LessonHeading chapter="09" title="Borders & Radius" />
        <LessonLead>
          Borders frame elements; border-radius softens them into cards, buttons
          and avatars.
        </LessonLead>

        <SectionCard title="Border Properties" icon="🗺️" iconBg="bg-[var(--primary-soft)]">
          <DataTable
            headers={["Property", "Values", "Purpose"]}
            rows={[
              [<InlineCode>border-width</InlineCode>, <InlineCode>1px, 2px, medium, thick</InlineCode>, "Thickness"],
              [<InlineCode>border-style</InlineCode>, <InlineCode>solid, dashed, dotted, double, none</InlineCode>, "Line style (required)"],
              [<InlineCode>border-color</InlineCode>, <InlineCode>#000, red, transparent</InlineCode>, "Line color"],
              [<InlineCode>border</InlineCode>, <InlineCode>1px solid #4f46e5</InlineCode>, "Shorthand (width style color)"],
              [<InlineCode>border-radius</InlineCode>, <InlineCode>8px, 50%, 1em 2em</InlineCode>, "Rounds corners; 50% = circle"],
              [<InlineCode>outline</InlineCode>, <InlineCode>3px solid #4f46e5</InlineCode>, "Focus ring; no layout impact"],
              [<InlineCode>outline-offset</InlineCode>, <InlineCode>2px</InlineCode>, "Gap between outline and element"],
            ]}
          />
        </SectionCard>

        <CodeBlock
          index={9}
          title="Buttons, cards and circles"
          html={'<div class="row">\n  <button class="btn-solid">Solid</button>\n  <button class="btn-dashed">Dashed</button>\n  <button class="btn-dotted">Dotted</button>\n  <span class="avatar">DK</span>\n</div>\n<div class="bcard">Rounded card</div>'}
          css={`.row { display: flex; gap: 10px; align-items: center; flex-wrap: wrap; }
.btn-solid { border: 2px solid #4f46e5; color: #4f46e5; background: transparent; padding: 8px 16px; border-radius: 8px; font-weight: 700; }
.btn-dashed { border: 2px dashed #f59e0b; color: #b45309; background: transparent; padding: 8px 16px; border-radius: 8px; font-weight: 700; }
.btn-dotted { border: 3px dotted #16a34a; color: #15803d; background: transparent; padding: 8px 16px; border-radius: 8px; font-weight: 700; }
.avatar { width: 48px; height: 48px; border-radius: 50%; background: #7c3aed; color: #fff; display: inline-grid; place-items: center; font-weight: 800; }
.bcard { margin-top: 12px; border: 1px solid #dfe4f0; border-radius: 1em; padding: 20px; text-align: center; background: #fff; box-shadow: 0 2px 8px rgba(0,0,0,.06); }
.bcard:hover { border-color: #4f46e5; }`}
        />

        <TipCard variant="best">
          <ul className="list-disc space-y-1 pl-5">
            <li>Use <InlineCode>border: 1px solid transparent</InlineCode> on buttons so sizes don't jump on hover.</li>
            <li>Use <InlineCode>outline</InlineCode> for focus rings (it never affects layout).</li>
            <li>Border-radius in <InlineCode>em</InlineCode> scales with font-size.</li>
          </ul>
        </TipCard>

        <TipCard variant="mistake">
          <ul className="list-disc space-y-1 pl-5">
            <li>Forgetting <InlineCode>border-style</InlineCode> — without it, no border shows.</li>
            <li>Using <InlineCode>outline</InlineCode> thinking it's a border — it doesn't round fully in all browsers.</li>
          </ul>
        </TipCard>

        <TipCard variant="summary">
          <ul className="list-disc space-y-1 pl-5">
            <li><InlineCode>border: width style color</InlineCode> — the one-liner.</li>
            <li>Radius makes circles (<InlineCode>50%</InlineCode>) and rounded cards.</li>
            <li>Outline = focus ring, no layout shift.</li>
          </ul>
        </TipCard>
      </section>
    </>
  );
}
