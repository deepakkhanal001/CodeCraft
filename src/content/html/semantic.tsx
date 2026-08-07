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

export function HtmlSemanticContent() {
  return (
    <>
      {/* Lesson 15: Semantic Elements */}
      <section id="semantic-elements" className="scroll-mt-20 py-8 border-t border-[var(--border)]">
        <LessonTag module="Semantic HTML" num={6} />
        <LessonHeading chapter="15" title="Semantic Elements" />
        <LessonLead>
          Semantic HTML uses tags that describe what content means, not just how
          it looks. This is the difference between <InlineCode>&lt;div&gt;</InlineCode> soup and markup that machines understand.
        </LessonLead>

        <SectionCard title="Layout Semantics" icon="🧱" iconBg="bg-[var(--primary-soft)]">
          <DataTable
            headers={["Element", "Meaning"]}
            rows={[
              [<InlineCode>&lt;header&gt;</InlineCode>, "Introductory area — logo, nav, page title"],
              [<InlineCode>&lt;nav&gt;</InlineCode>, "Major navigation links"],
              [<InlineCode>&lt;main&gt;</InlineCode>, "The unique main content (once per page)"],
              [<InlineCode>&lt;section&gt;</InlineCode>, "A thematic group of content, usually with a heading"],
              [<InlineCode>&lt;article&gt;</InlineCode>, "Self-contained content (blog post, news item)"],
              [<InlineCode>&lt;aside&gt;</InlineCode>, "Tangential content — sidebars, callouts"],
              [<InlineCode>&lt;footer&gt;</InlineCode>, "Closing area — copyright, contact, links"],
            ]}
          />
        </SectionCard>

        <SectionCard title="Content Semantics" icon="🎯" iconBg="bg-[var(--primary-soft)]">
          <DataTable
            headers={["Element", "Meaning"]}
            rows={[
              [<><InlineCode>&lt;figure&gt;</InlineCode> / <InlineCode>&lt;figcaption&gt;</InlineCode></>, "Media + its caption"],
              [<InlineCode>&lt;time&gt;</InlineCode>, "A date or time machine-readable via datetime"],
              [<InlineCode>&lt;mark&gt;</InlineCode>, "Highlighted / relevant text"],
              [<><InlineCode>&lt;details&gt;</InlineCode> / <InlineCode>&lt;summary&gt;</InlineCode></>, "Expandable disclosure widget"],
              [<InlineCode>&lt;progress&gt;</InlineCode>, "Task progress bar"],
              [<InlineCode>&lt;address&gt;</InlineCode>, "Contact information"],
            ]}
          />
        </SectionCard>

        <CodeBlock
          index={15}
          title="div soup vs semantic layout"
          html={`<header id="top">
  <h1>My Blog</h1>
  <nav>
    <a href="#top">Home</a>
    <a href="#post">Posts</a>
  </nav>
</header>

<main>
  <article id="post">
    <h2>Learning HTML</h2>
    <p>Published <time datetime="2026-08-05">Aug 5, 2026</time></p>
    <p>Semantic tags make your markup meaningful to everyone.</p>
  </article>

  <aside>
    <h3>About the author</h3>
    <p>Jane Doe is a beginner developer sharing what she learns about building for the web.</p>
  </aside>
</main>

<footer>
  <p>&copy; 2026 My Blog</p>
</footer>`}
          css={`body { font-family: system-ui, sans-serif; max-width: 32rem; margin: 1.5rem auto; padding: 0 1rem; }
header { border-bottom: 2px solid #f97316; padding-bottom: 10px; }
nav { display: flex; gap: 12px; }
nav a { color: #f97316; font-weight: 700; }
aside { background: #fff7ed; padding: 12px; border-radius: 10px; margin-top: 12px; }
footer { margin-top: 2rem; color: #999; }`}
        />

        <TipCard variant="best">
          <ul className="list-disc space-y-1 pl-5">
            <li>Choose the tag that best describes the content's <i>meaning</i>.</li>
            <li>Use <InlineCode>&lt;div&gt;</InlineCode> only for grouping with no meaning.</li>
            <li>Each <InlineCode>&lt;section&gt;</InlineCode> should have a heading.</li>
          </ul>
        </TipCard>

        <TipCard variant="accessibility">
          <p>Screen readers announce landmarks (<InlineCode>&lt;header&gt;</InlineCode>, <InlineCode>&lt;nav&gt;</InlineCode>, <InlineCode>&lt;main&gt;</InlineCode>, <InlineCode>&lt;footer&gt;</InlineCode>), letting users jump straight to content. That is impossible with generic <InlineCode>&lt;div&gt;</InlineCode> tags.</p>
        </TipCard>

        <TipCard variant="summary">
          <ul className="list-disc space-y-1 pl-5">
            <li>Layout: <InlineCode>&lt;header&gt;</InlineCode>, <InlineCode>&lt;nav&gt;</InlineCode>, <InlineCode>&lt;main&gt;</InlineCode>, <InlineCode>&lt;section&gt;</InlineCode>, <InlineCode>&lt;article&gt;</InlineCode>, <InlineCode>&lt;aside&gt;</InlineCode>, <InlineCode>&lt;footer&gt;</InlineCode>.</li>
            <li>Content: <InlineCode>&lt;figure&gt;</InlineCode>, <InlineCode>&lt;time&gt;</InlineCode>, <InlineCode>&lt;mark&gt;</InlineCode>, <InlineCode>&lt;details&gt;</InlineCode>, <InlineCode>&lt;progress&gt;</InlineCode>, <InlineCode>&lt;address&gt;</InlineCode>.</li>
            <li>Meaning over appearance — <InlineCode>&lt;div&gt;</InlineCode> is the fallback, not the default.</li>
          </ul>
        </TipCard>
      </section>

      {/* Lesson 16: Page Structure & SEO */}
      <section id="structure" className="scroll-mt-20 py-8 border-t border-[var(--border)]">
        <LessonTag module="Semantic HTML" num={6} />
        <LessonHeading chapter="16" title="Page Structure & SEO" />
        <LessonLead>
          Search engines read your HTML like a document. Clean structure, one
          heading hierarchy, and descriptive meta tags are the basics of
          on-page SEO.
        </LessonLead>

        <SectionCard title="SEO Checklist" icon="🔍" iconBg="bg-[var(--primary-soft)]">
          <DataTable
            headers={["Element", "Why it matters"]}
            rows={[
              [<InlineCode>&lt;title&gt;</InlineCode>, "The heading shown in search results — keep under 60 chars"],
              [<InlineCode>&lt;meta name="description"&gt;</InlineCode>, "The snippet text under the result"],
              [<InlineCode>&lt;h1&gt;</InlineCode>, "The page's single main topic"],
              [<><InlineCode>&lt;main&gt;</InlineCode> + <InlineCode>&lt;article&gt;</InlineCode></>, "Lets crawlers find primary content"],
              [<InlineCode>&lt;img alt&gt;</InlineCode>, "Images become searchable (and accessible)"],
              [<><InlineCode>lang</InlineCode> attribute</>, "Helps engines and screen readers detect language"],
              [<><InlineCode>canonical</InlineCode> link</>, "Prevents duplicate-content penalties"],
              [<><InlineCode>og:</InlineCode> meta tags</>, "Rich previews when shared on social media"],
            ]}
          />
        </SectionCard>

        <SyntaxBox title="SEO-friendly head" lang="html">{`<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Best Chai Recipes — Brew at Home</title>
  <meta name="description" content="Learn to brew masala, ginger, and adrak chai with easy step-by-step recipes.">
  <link rel="canonical" href="https://example.com/chai-recipes">
  <meta property="og:title" content="Best Chai Recipes">
  <meta property="og:description" content="Easy step-by-step chai recipes.">
</head>`}</SyntaxBox>

        <CodeBlock
          index={16}
          title="A full semantic blog page"
          html={`<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Chai Recipes &mdash; Brew at Home</title>
  </head>
  <body>
    <header id="top">
      <nav>
        <a href="#top">Home</a>
        <a href="#recipe">Recipes</a>
        <a href="#about">About</a>
      </nav>
    </header>

    <main>
      <article id="recipe">
        <h1>How to Brew Masala Chai</h1>
        <p>Warm spices, strong tea, and sweet milk &mdash; the classic cup.</p>

        <h2>Ingredients</h2>
        <ul>
          <li>2 cups milk</li>
          <li>1 tbsp tea leaves</li>
          <li>Spices: cardamom, ginger, cloves</li>
        </ul>

        <h2>Steps</h2>
        <ol>
          <li>Crush the spices.</li>
          <li>Boil milk with the spices.</li>
          <li>Add tea leaves and simmer for 3 minutes.</li>
        </ol>
      </article>
    </main>

    <footer id="about">
      <p>&copy; 2026 Brew at Home</p>
    </footer>
  </body>
</html>`}
          css={`body { font-family: system-ui, sans-serif; max-width: 32rem; margin: 0 auto; padding: 0 1rem; }
nav { display: flex; gap: 14px; padding: 12px 0; }
nav a { color: #f97316; font-weight: 700; }
h1 { color: #ea580c; }
p, li { color: #444; }
footer { border-top: 1px solid #eee; margin-top: 2rem; padding: 12px 0; color: #999; }`}
        />

        <TipCard variant="best">
          <ul className="list-disc space-y-1 pl-5">
            <li>Write a unique <InlineCode>&lt;title&gt;</InlineCode> + description for every page.</li>
            <li>Keep one <InlineCode>&lt;h1&gt;</InlineCode> and a logical h2/h3 flow.</li>
            <li>Use <InlineCode>&lt;article&gt;</InlineCode> for blog posts so they can be republished independently.</li>
          </ul>
        </TipCard>

        <TipCard variant="summary">
          <ul className="list-disc space-y-1 pl-5">
            <li>Semantic structure + meta tags = the foundation of on-page SEO.</li>
            <li>title, description, <InlineCode>&lt;h1&gt;</InlineCode>, <InlineCode>&lt;main&gt;</InlineCode>/<InlineCode>&lt;article&gt;</InlineCode>, alt text, and lang all matter.</li>
            <li>Crawlers and screen readers read the same document outline you do.</li>
          </ul>
        </TipCard>
      </section>
    </>
  );
}
