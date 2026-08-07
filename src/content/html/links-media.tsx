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

export function HtmlLinksMediaContent() {
  return (
    <>
      {/* Lesson 7: Links & Anchors */}
      <section id="links" className="scroll-mt-20 py-8 border-t border-[var(--border)]">
        <LessonTag module="Links & Media" num={3} />
        <LessonHeading chapter="07" title="Links & Anchors" />
        <LessonLead>
          Links are the glue of the web. The <InlineCode>&lt;a&gt;</InlineCode>
          tag turns text or images into clickable navigation.
        </LessonLead>

        <SectionCard title="Anchor Attributes" icon="🔗" iconBg="bg-[var(--primary-soft)]">
          <DataTable
            headers={["Attribute", "Example", "Purpose"]}
            rows={[
              [<InlineCode>href</InlineCode>, <InlineCode>href="about.html"</InlineCode>, "Where the link goes (required)"],
              [<InlineCode>target</InlineCode>, <InlineCode>target="_blank"</InlineCode>, "Open in a new tab"],
              [<InlineCode>rel</InlineCode>, <InlineCode>rel="noopener"</InlineCode>, "Security when using _blank"],
              [<InlineCode>title</InlineCode>, <InlineCode>title="About page"</InlineCode>, "Tooltip text on hover"],
              [<InlineCode>download</InlineCode>, <InlineCode>download="report.pdf"</InlineCode>, "Download instead of navigating"],
            ]}
          />
        </SectionCard>

        <SectionCard title="Href Targets" icon="🎯" iconBg="bg-[var(--primary-soft)]">
          <DataTable
            headers={["href value", "What it does"]}
            rows={[
              [<InlineCode>about.html</InlineCode>, "Relative link within the same site"],
              [<InlineCode>/pages/contact.html</InlineCode>, "Absolute path from the site root"],
              [<InlineCode>https://example.com</InlineCode>, "Full external URL"],
              [<InlineCode>mailto:hi@site.com</InlineCode>, "Opens the email app"],
              [<InlineCode>tel:+9779812345678</InlineCode>, "Opens the dialer on phones"],
              [<InlineCode>#section</InlineCode>, "In-page anchor jump"],
              [<InlineCode>javascript:void(0)</InlineCode>, "Placeholder — avoid on real links"],
            ]}
          />
        </SectionCard>

        <CodeBlock
          index={7}
          title="Links in action"
          html={`<nav class="menu" id="top">
  <a href="#home">Home</a>
  <a href="#about">About</a>
  <a href="#contact">Contact</a>
</nav>

<section id="home">
  <h2>Home</h2>
  <p>Read more on
  <a href="https://developer.mozilla.org" target="_blank" rel="noopener">MDN</a>.</p>
</section>

<section id="about">
  <h2>About</h2>
  <p>We teach modern, accessible HTML &amp; CSS.</p>
</section>

<section id="contact">
  <h2>Contact</h2>
  <p><a href="mailto:hi@example.com">Email us</a> anytime.</p>
</section>

<p><a href="#top">Back to top</a></p>`}
          css={`body { font-family: system-ui, sans-serif; max-width: 32rem; margin: 1.5rem auto; padding: 0 1rem; }
.menu { display: flex; gap: 10px; padding: 10px; background: #fff7ed; border-radius: 10px; }
.menu a { color: #ea580c; font-weight: 700; text-decoration: none; }
.menu a:hover { text-decoration: underline; }
a { color: #f97316; }
section { margin-top: 1rem; }
h2 { color: #9a3412; font-size: 1.1rem; margin: 0 0 .25rem; }
p { color: #444; }`}
        />

        <TipCard variant="best">
          <ul className="list-disc space-y-1 pl-5">
            <li>Always add <InlineCode>rel="noopener"</InlineCode> (or <InlineCode>noreferrer</InlineCode>) with <InlineCode>target="_blank"</InlineCode>.</li>
            <li>Write meaningful link text: <InlineCode>Read the guide</InlineCode>, not <InlineCode>click here</InlineCode>.</li>
            <li>Use relative paths for same-site links so they work anywhere.</li>
          </ul>
        </TipCard>

        <TipCard variant="accessibility">
          <p>Screen readers announce link text out of context. "Click here" tells them nothing — describe the destination instead.</p>
        </TipCard>

        <TipCard variant="summary">
          <ul className="list-disc space-y-1 pl-5">
            <li><InlineCode>&lt;a href="..."&gt;</InlineCode> creates links; href is required.</li>
            <li>Support relative, absolute, mailto, tel, and hash targets.</li>
            <li>Pair target="_blank" with rel="noopener".</li>
          </ul>
        </TipCard>
      </section>

      {/* Lesson 8: Images */}
      <section id="images" className="scroll-mt-20 py-8 border-t border-[var(--border)]">
        <LessonTag module="Links & Media" num={3} />
        <LessonHeading chapter="08" title="Images" />
        <LessonLead>
          Images bring pages to life. The <InlineCode>&lt;img&gt;</InlineCode>
          tag is a void element with two required attributes: <InlineCode>src</InlineCode> and <InlineCode>alt</InlineCode>.
        </LessonLead>

        <SectionCard title="Image Attributes" icon="🖼️" iconBg="bg-[var(--primary-soft)]">
          <DataTable
            headers={["Attribute", "Example", "Purpose"]}
            rows={[
              [<InlineCode>src</InlineCode>, <InlineCode>src="photo.jpg"</InlineCode>, "Image URL or path (required)"],
              [<InlineCode>alt</InlineCode>, <InlineCode>alt="Sunset over the beach"</InlineCode>, "Text fallback (required)"],
              [<InlineCode>width / height</InlineCode>, <InlineCode>width="600" height="400"</InlineCode>, "Reserve space, prevent layout shift"],
              [<InlineCode>loading</InlineCode>, <InlineCode>loading="lazy"</InlineCode>, "Load when near the viewport"],
              [<InlineCode>srcset</InlineCode>, <InlineCode>srcset="img-400.jpg 400w, img-800.jpg 800w"</InlineCode>, "Responsive image choices"],
            ]}
          />
        </SectionCard>

        <SyntaxBox title="Image with alt text" lang="html">{`<img
  src="mountains.jpg"
  alt="Snow-capped mountains at sunrise"
  width="800"
  height="500"
  loading="lazy"
>`}</SyntaxBox>

        <CodeBlock
          index={8}
          title="Images with captions"
          html={`<figure>
  <img src="https://picsum.photos/seed/html8/400/220" alt="Random scenery photo" width="400" height="220">
  <figcaption>Caption: an illustrative scenery photo.</figcaption>
</figure>
<p>A decorative banner image:</p>
<img src="https://picsum.photos/seed/html8b/400/80" alt="" width="400" height="80" aria-hidden="true">`}
          css={`body { font-family: system-ui, sans-serif; max-width: 30rem; margin: 1.5rem auto; padding: 0 1rem; }
img { border-radius: 10px; max-width: 100%; }
figcaption { font-size: 0.85rem; color: #888; margin-top: 6px; text-align: center; }
p { color: #444; }`}
        />

        <TipCard variant="best">
          <ul className="list-disc space-y-1 pl-5">
            <li>Describe the content in <InlineCode>alt</InlineCode>; use <InlineCode>alt=""</InlineCode> for decorative images.</li>
            <li>Set <InlineCode>width</InlineCode> and <InlineCode>height</InlineCode> to prevent layout shift.</li>
            <li>Use <InlineCode>loading="lazy"</InlineCode> on below-the-fold images.</li>
          </ul>
        </TipCard>

        <TipCard variant="accessibility">
          <p>A missing <InlineCode>alt</InlineCode> makes a screen reader announce the file name. Meaningful alt text is one of the highest-impact accessibility fixes.</p>
        </TipCard>

        <TipCard variant="summary">
          <ul className="list-disc space-y-1 pl-5">
            <li><InlineCode>&lt;img src alt&gt;</InlineCode> — src and alt are both required.</li>
            <li><InlineCode>&lt;figure&gt;</InlineCode>/<InlineCode>&lt;figcaption&gt;</InlineCode> pair images with captions.</li>
            <li>width/height + lazy loading make images fast and stable.</li>
          </ul>
        </TipCard>
      </section>

      {/* Lesson 9: Audio & Video */}
      <section id="audio-video" className="scroll-mt-20 py-8 border-t border-[var(--border)]">
        <LessonTag module="Links & Media" num={3} />
        <LessonHeading chapter="09" title="Audio & Video" />
        <LessonLead>
          HTML5 embeds media natively — no plugins needed. The{" "}
          <InlineCode>&lt;audio&gt;</InlineCode> and <InlineCode>&lt;video&gt;</InlineCode>
          elements give you controls, sources, and fallbacks.
        </LessonLead>

        <SectionCard title="Media Elements" icon="🎬" iconBg="bg-[var(--primary-soft)]">
          <DataTable
            headers={["Element", "Attributes", "Notes"]}
            rows={[
              [<InlineCode>&lt;audio&gt;</InlineCode>, <InlineCode>controls src loop autoplay muted preload</InlineCode>, "For sound; hidden without controls"],
              [<InlineCode>&lt;video&gt;</InlineCode>, <InlineCode>controls src width height poster muted loop</InlineCode>, "For moving pictures"],
              [<InlineCode>&lt;source&gt;</InlineCode>, <InlineCode>src type</InlineCode>, "Multiple formats; first playable wins"],
              [<InlineCode>&lt;track&gt;</InlineCode>, <InlineCode>kind src srclang label</InlineCode>, "Subtitles / captions"],
            ]}
          />
        </SectionCard>

        <SyntaxBox title="Video with fallback and multiple sources" lang="html">{`<video controls width="480" poster="poster.jpg">
  <source src="movie.mp4" type="video/mp4">
  <source src="movie.webm" type="video/webm">
  Your browser does not support HTML video.
</video>`}</SyntaxBox>

        <CodeBlock
          index={9}
          title="Audio player with controls"
          html={`<audio controls preload="metadata" loop>
  <source src="sample.mp3" type="audio/mpeg">
  Your browser does not support audio.
</audio>
<p>Embed a video by its ID with iframe:</p>
<iframe
  width="480"
  height="270"
  src="https://www.youtube.com/embed/dQw4w9WgXcQ"
  title="YouTube video player"
  allowfullscreen
></iframe>`}
          css={`body { font-family: system-ui, sans-serif; max-width: 32rem; margin: 1.5rem auto; padding: 0 1rem; }
audio { width: 100%; border-radius: 8px; }
iframe { border: none; border-radius: 10px; max-width: 100%; }
p { color: #444; }`}
        />

        <TipCard variant="performance">
          <p>Provide <InlineCode>mp4</InlineCode>/<InlineCode>mp3</InlineCode> plus a modern fallback (<InlineCode>webm</InlineCode>/<InlineCode>ogg</InlineCode>). Use <InlineCode>preload="metadata"</InlineCode> to avoid downloading media until the user plays it.</p>
        </TipCard>

        <TipCard variant="accessibility">
          <p>Add <InlineCode>&lt;track&gt;</InlineCode> subtitles to videos, keep <InlineCode>controls</InlineCode> on, and never autoplay with sound — it disorients assistive-tech users.</p>
        </TipCard>

        <TipCard variant="summary">
          <ul className="list-disc space-y-1 pl-5">
            <li><InlineCode>&lt;audio&gt;</InlineCode> and <InlineCode>&lt;video&gt;</InlineCode> are native HTML5 media players.</li>
            <li>Use multiple source elements with type hints for compatibility.</li>
            <li>Always include fallback text between the tags.</li>
          </ul>
        </TipCard>
      </section>
    </>
  );
}
