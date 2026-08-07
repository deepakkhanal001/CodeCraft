"use client";

import {
  LessonTag,
  LessonHeading,
  LessonLead,
  SectionCard,
  InlineCode,
} from "@/components/ui/LessonElements";
import { TipCard } from "@/components/ui/TipCard";
import { MCQ } from "@/components/ui/MCQ";
import { Playground } from "@/components/ui/Playground";
import { GuidedProject } from "@/components/ui/GuidedProject";
import { DeveloperProject } from "@/components/ui/DeveloperProject";

const presets = [
  {
    name: "Profile",
    html: `<header class="card">
  <img src="https://picsum.photos/seed/jane/120/120" alt="Profile photo" class="avatar">
  <h1>Jane Doe</h1>
  <p class="role">Frontend Student</p>
  <p>I build clean, accessible web pages with HTML and CSS.</p>
</header>`,
  },
  {
    name: "Recipe",
    html: `<article class="recipe">
  <h1>Masala Chai</h1>
  <p class="meta">Serves 2 &middot; 10 minutes</p>
  <h2>Ingredients</h2>
  <ul>
    <li>2 cups milk</li>
    <li>1 tbsp tea leaves</li>
    <li>Cardamom, ginger, cloves</li>
  </ul>
  <h2>Steps</h2>
  <ol>
    <li>Crush the spices.</li>
    <li>Boil milk with the spices.</li>
    <li>Add tea leaves and simmer 3 minutes.</li>
  </ol>
</article>`,
  },
  {
    name: "Form",
    html: `<form class="form">
  <h1>Sign up</h1>
  <label for="n">Name</label>
  <input id="n" type="text" placeholder="Jane Doe" required>
  <label for="e">Email</label>
  <input id="e" type="email" placeholder="jane@example.com" required>
  <label for="p">Password</label>
  <input id="p" type="password" minlength="8" required>
  <button type="submit">Create account</button>
</form>`,
  },
  {
    name: "Article",
    html: `<article class="post">
  <header>
    <h1>Why Semantics Matter</h1>
    <p class="meta">By A. Student &middot; <time datetime="2026-08-05">Aug 5, 2026</time></p>
  </header>
  <p>Using tags like <mark>&lt;header&gt;</mark>, <mark>&lt;nav&gt;</mark>, and <mark>&lt;main&gt;</mark> gives structure that machines understand.</p>
  <blockquote>
    <p>The web is for everyone.</p>
    <cite>&mdash; Tim Berners-Lee</cite>
  </blockquote>
</article>`,
  },
  {
    name: "Schedule",
    html: `<table class="timetable">
  <caption>Weekly Study Plan</caption>
  <thead>
    <tr><th>Day</th><th>Topic</th><th>Minutes</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">Mon</th><td>HTML basics</td><td>30</td></tr>
    <tr><th scope="row">Wed</th><td>Forms</td><td>45</td></tr>
    <tr><th scope="row">Fri</th><td>Practice project</td><td>60</td></tr>
  </tbody>
</table>`,
  },
];

export function HtmlProjectsContent() {
  return (
    <>
      {/* Lesson 20: Playground */}
      <section id="playground" className="scroll-mt-20 py-8 border-t border-[var(--border)]">
        <LessonTag module="Projects & Practice" num={8} />
        <LessonHeading chapter="20" title="Playground" />
        <LessonLead>
          Write HTML, CSS, and JavaScript and run it instantly. Use the
          presets for inspiration or start from scratch.
        </LessonLead>

        <Playground presets={presets} />
      </section>

      {/* Lesson 21: Mini Projects */}
      <section id="mini-projects" className="scroll-mt-20 py-8 border-t border-[var(--border)]">
        <LessonTag module="Projects & Practice" num={8} />
        <LessonHeading chapter="21" title="Mini Projects" />
        <LessonLead>
          Apply everything you've learned with these guided projects.
        </LessonLead>

        {[
          { name: "Personal Portfolio", desc: "A one-page portfolio with header, about section, skills list, and contact links.", skills: ["Semantic HTML", "Links", "Images", "Lists"] },
          { name: "Restaurant Menu Page", desc: "A menu with sections, prices, and a reservation form.", skills: ["Tables", "Forms", "Entities", "Headings"] },
          { name: "Blog Article", desc: "A full article page with quotes, citations, and an author bio.", skills: ["Article", "Quotes", "Time", "Address"] },
          { name: "Event Invitation", desc: "An invitation card with date, venue, and an RSVP form.", skills: ["Forms", "Time", "Details", "Layout"] },
          { name: "Study Timetable", desc: "A weekly timetable with merged cells and a caption.", skills: ["Tables", "Colspan", "Rowspan", "Caption"] },
          { name: "FAQ Page", desc: "A list of questions using <details>/<summary> that expand on click.", skills: ["Details", "Summary", "Lists", "Semantics"] },
          { name: "Product Landing Page", desc: "A landing page with hero, features section, pricing table, and footer.", skills: ["Semantic HTML", "Tables", "Media", "SEO meta"] },
        ].map((project, i) => (
          <div key={i} className="card card-hover my-5 overflow-hidden rounded-2xl">
            <div className="border-b border-[var(--border)] bg-[var(--surface2)] p-5">
              <h3 className="text-lg font-extrabold text-[var(--text)]">
                Project {i + 1}: {project.name}
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {project.skills.map((s) => (
                  <span key={s} className="chip">
                    {s}
                  </span>
                ))}
              </div>
            </div>
            <div className="p-5 text-sm leading-relaxed text-[var(--muted)]">
              {project.desc}
            </div>
          </div>
        ))}
      </section>

      {/* Lesson 22: Practice Questions */}
      <section id="practice-questions" className="scroll-mt-20 py-8 border-t border-[var(--border)]">
        <LessonTag module="Projects & Practice" num={8} />
        <LessonHeading chapter="22" title="Practice Questions" />
        <LessonLead>
          Test your knowledge with these hands-on practice tasks.
        </LessonLead>

        <div className="space-y-3">
          {[
            "Create a page skeleton with doctype, <html>, <head>, and <body>.",
            "Write a heading hierarchy with exactly one <h1> and two <h2> tags.",
            "Build a nested list: a <ul> containing an <ol> inside one of its <li> items.",
            "Create a 3-row data table with a <caption>, <thead>, <tbody>, and <tfoot>.",
            "Build a signup form with name, email, password, and a terms checkbox.",
            "Add pattern validation (10 digits) to a phone input.",
            "Create an article with a <blockquote> and a <cite> tag.",
            "Embed a YouTube video with an <iframe> and a proper title attribute.",
            "Write a footer with &copy;, contact details in an <address> tag, and links.",
            "Build an FAQ using <details> and <summary> only.",
          ].map((q, i) => (
            <div key={i} className="flex items-start gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3.5 shadow-sm transition-shadow duration-200 hover:shadow-md">
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-[var(--primary-soft)] font-mono text-xs font-extrabold text-[var(--primary)]">
                {i + 1}
              </span>
              <p className="pt-0.5 text-sm text-[var(--text)]">{q}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Lesson 23: MCQs */}
      <section id="mcqs" className="scroll-mt-20 py-8 border-t border-[var(--border)]">
        <LessonTag module="Projects & Practice" num={8} />
        <LessonHeading chapter="23" title="MCQs" />
        <LessonLead>
          Test your understanding with multiple choice questions.
        </LessonLead>

        <MCQ
          question="What does HTML stand for?"
          options={["HyperText Markup Language", "HighText Machine Language", "Hyperlink and Text Markup Language", "Home Tool Markup Language"]}
          answer="a) HyperText Markup Language"
        />
        <MCQ
          question="Which tag creates a hyperlink?"
          options={["<link>", "<a>", "<href>", "<url>"]}
          answer="b) <a>"
        />
        <MCQ
          question={'Where should the <meta charset="UTF-8"> tag go?'}
          options={["In the body", "In the head, first", "In a table", "After </html>"]}
          answer="b) In the head, first"
        />
        <MCQ
          question="Which element is the page's single main title?"
          options={["<title>", "<h6>", "<h1>", "<header>"]}
          answer="c) <h1>"
        />
        <MCQ
          question="How do you write a comment in HTML?"
          options={["// comment", "/* comment */", "<!-- comment -->", "# comment"]}
          answer={'c) <!-- comment -->'}
        />
        <MCQ
          question="Which attribute is required on an <img> tag for accessibility?"
          options={["src", "alt", "width", "title"]}
          answer="b) alt"
        />
        <MCQ
          question="Which tag defines a multi-line text input?"
          options={["<input>", "<select>", "<textarea>", "<label>"]}
          answer="c) <textarea>"
        />
        <MCQ
          question="How do you open a link in a new tab?"
          options={['target="_self"', 'target="_blank"', 'newtab="true"', 'rel="new"']}
          answer={'b) target="_blank"'}
        />
        <MCQ
          question="Which element is NOT a semantic layout tag?"
          options={["<header>", "<main>", "<div>", "<footer>"]}
          answer="c) <div>"
        />
        <MCQ
          question="What does the &amp;amp; entity display?"
          options={["The & symbol", "The < symbol", "A space", "The > symbol"]}
          answer="a) The & symbol"
        />
      </section>

      {/* Lesson 24: Interview Q&A */}
      <section id="interview-qa" className="scroll-mt-20 py-8 border-t border-[var(--border)]">
        <LessonTag module="Projects & Practice" num={8} />
        <LessonHeading chapter="24" title="Interview Q&A" />
        <LessonLead>
          Common HTML interview questions and how to answer them confidently.
        </LessonLead>

        <SectionCard title="Must-Know Questions" icon="🎯" iconBg="bg-[var(--primary-soft)]">
          <div className="space-y-4">
            {[
              { q: "What is the difference between HTML and HTML5?", a: "HTML5 adds semantic tags (<header>, <main>, <article>), native audio/video, canvas, form validation, and better media support." },
              { q: "What is semantic HTML?", a: "Using tags that describe meaning — <header>, <nav>, <article>, <aside>, <footer> — instead of generic <div> tags. It improves SEO, accessibility, and code clarity." },
              { q: "What does <!DOCTYPE html> do?", a: "It tells the browser to render in standards mode (HTML5), not quirks mode, preventing inconsistent rendering." },
              { q: "Why is the alt attribute important?", a: "It describes an image for screen readers, displays when the image fails, and helps SEO." },
              { q: "What is the difference between <div> and <span>?", a: "Both are generic containers, but <div> is block-level and <span> is inline. Prefer semantic tags over both where possible." },
              { q: "How does form validation work in HTML?", a: "Attributes like required, min/max, pattern, and types like email/number let the browser validate before submit, with no JavaScript needed." },
            ].map((item, i) => (
              <details key={i} className="group overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)] shadow-xs transition-shadow duration-200 hover:shadow-md">
                <summary className="flex cursor-pointer items-center justify-between gap-4 p-4 font-bold text-[var(--text)] list-none">
                  {item.q}
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[var(--primary-soft)] text-lg leading-none text-[var(--primary)] transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <div className="border-t border-dashed border-[var(--border)] p-4 text-sm leading-relaxed text-[var(--muted)]">
                  {item.a}
                </div>
              </details>
            ))}
          </div>
        </SectionCard>
      </section>

      {/* Lesson 25: Cheat Sheets */}
      <section id="cheat-sheets" className="scroll-mt-20 py-8 border-t border-[var(--border)]">
        <LessonTag module="Projects & Practice" num={8} />
        <LessonHeading chapter="25" title="Cheat Sheets" />
        <LessonLead>
          Quick reference guides for the most commonly used HTML tags.
        </LessonLead>

        <SectionCard title="Document & Structure" icon="📄" iconBg="bg-[var(--primary-soft)]">
          <div className="grid gap-2 sm:grid-cols-2 text-sm">
            {[
              ["<!DOCTYPE html>", "HTML5 doctype"],
              ["<html lang=\"en\">", "Root element + language"],
              ["<head>", "Meta info, not displayed"],
              ["<meta charset=\"UTF-8\">", "Encoding (first in head)"],
              ["<title>", "Browser tab / SEO title"],
              ["<body>", "Visible content"],
              ["<h1>–<h6>", "Headings (one h1/page)"],
              ["<p>", "Paragraph"],
            ].map(([prop, val]) => (
              <div key={prop} className="flex gap-2 rounded-lg bg-[var(--surface2)] p-2">
                <InlineCode>{prop}</InlineCode>
                <span className="text-[var(--muted)]">{val}</span>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard title="Content & Media" icon="📦" iconBg="bg-[var(--primary-soft)]">
          <div className="grid gap-2 sm:grid-cols-2 text-sm">
            {[
              ["<a href=\"\">", "Link"],
              ["<img src alt>", "Image (alt required)"],
              ["<audio controls>", "Audio player"],
              ["<video controls>", "Video player"],
              ["<ul>/<ol>/<li>", "Unordered / ordered lists"],
              ["<dl>/<dt>/<dd>", "Description list"],
              ["<table>/<tr>/<td>", "Table structure"],
              ["<figure>+<figcaption>", "Media with caption"],
            ].map(([prop, val]) => (
              <div key={prop} className="flex gap-2 rounded-lg bg-[var(--surface2)] p-2">
                <InlineCode>{prop}</InlineCode>
                <span className="text-[var(--muted)]">{val}</span>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard title="Forms & Semantics" icon="🧩" iconBg="bg-[var(--primary-soft)]">
          <div className="grid gap-2 sm:grid-cols-2 text-sm">
            {[
              ["<form action method>", "Form container"],
              ["<label for>", "Control label"],
              ["<input type=\"text\">", "Text input"],
              ["<textarea>", "Multi-line text"],
              ["<select>/<option>", "Dropdown"],
              ["<fieldset>/<legend>", "Grouped fields"],
              ["<header>/<footer>", "Top / bottom landmarks"],
              ["<nav>/<main>/<aside>", "Navigation / main / side"],
            ].map(([prop, val]) => (
              <div key={prop} className="flex gap-2 rounded-lg bg-[var(--surface2)] p-2">
                <InlineCode>{prop}</InlineCode>
                <span className="text-[var(--muted)]">{val}</span>
              </div>
            ))}
          </div>
        </SectionCard>

        <TipCard variant="summary">
          <ul className="list-disc space-y-1 pl-5">
            <li>Keep this cheat sheet bookmarked for quick reference.</li>
            <li>Practice daily — HTML mastery comes from building, not memorizing.</li>
            <li>Congratulations on completing the HTML course! 🎉</li>
          </ul>
        </TipCard>
      </section>

      {/* Lesson 26: Guided Projects */}
      <section id="guided-projects" className="scroll-mt-20 py-8 border-t border-[var(--border)]">
        <LessonTag module="Projects & Practice" num={8} />
        <LessonHeading chapter="26" title="Guided Projects" />
        <LessonLead>
          Build real pages from simple to advanced. Guided Builds come with a
          reference solution &mdash; Challenge Tasks are for you to solve alone.
        </LessonLead>

        <GuidedProject
          num={1}
          title="Personal Profile Page"
          difficulty="Simple"
          kind="guided"
          brief="Create your own profile page with a photo, name, about section, and a skills list."
          requirements={[
            "Full document skeleton: doctype, html, head, and body",
            "Profile photo with descriptive alt text",
            "One h1, an about section with h2, and a skills list",
            "A footer with a copyright symbol and a link",
          ]}
          skills={["Document Structure", "Headings", "Lists", "Links"]}
          solution={{
            html: `<header class="profile">
  <img src="https://picsum.photos/seed/jane/120/120" alt="Profile photo">
  <h1>Jane Doe</h1>
  <p class="role">Frontend Student</p>
</header>
<main>
  <section class="about">
    <h2>About Me</h2>
    <p>I build clean, accessible web pages with HTML and CSS.</p>
  </section>
  <section class="skills">
    <h2>Skills</h2>
    <ul>
      <li>HTML</li>
      <li>CSS</li>
      <li>Responsive Design</li>
    </ul>
  </section>
</main>
<footer>
  <p>&copy; 2026 Jane Doe. Find me on <a href="https://github.com" target="_blank">GitHub</a>.</p>
</footer>`,
          }}
        />

        <GuidedProject
          num={2}
          title="Recipe Page"
          difficulty="Easy"
          kind="guided"
          brief="Build a recipe page with a figure image, ingredients list, ordered steps, and a quote."
          requirements={[
            "Use article as the main container",
            "figure + figcaption for the dish image",
            "Unordered list for ingredients",
            "Ordered list for cooking steps",
            "A blockquote for a fun line at the end",
          ]}
          skills={["Article", "Lists", "Figure", "Blockquote"]}
          solution={{
            html: `<article class="recipe">
  <h1>Masala Chai</h1>
  <p class="meta">Serves 2 &middot; 10 minutes</p>
  <figure>
    <img src="https://picsum.photos/seed/chai/600/300" alt="A cup of masala chai">
    <figcaption>Warm, spiced, and ready in minutes.</figcaption>
  </figure>
  <h2>Ingredients</h2>
  <ul>
    <li>2 cups milk</li>
    <li>1 tbsp tea leaves</li>
    <li>Cardamom, ginger &amp; cloves</li>
  </ul>
  <h2>Steps</h2>
  <ol>
    <li>Crush the spices.</li>
    <li>Boil milk with the spices.</li>
    <li>Add tea leaves and simmer for 3 minutes.</li>
  </ol>
  <blockquote>
    <p>The best chai is shared with friends.</p>
  </blockquote>
</article>`,
          }}
        />

        <GuidedProject
          num={3}
          title="Event Invitation"
          difficulty="Intermediate"
          kind="challenge"
          brief="Create an event invitation page with the event details and an RSVP form."
          requirements={[
            "Event name as h1 with date and venue in time tags",
            "A details/summary block with the schedule",
            "RSVP form: name, email, number of guests (select), and a submit button",
            "Inputs marked required with the right types",
            "Use address for the venue",
          ]}
          skills={["Forms", "Time", "Details", "Validation"]}
        />

        <GuidedProject
          num={4}
          title="Product Landing Page"
          difficulty="Hard"
          kind="guided"
          brief="Build a complete landing page: nav, hero, features list, pricing table, and a signup form."
          requirements={[
            "Semantic header with nav (logo + anchor links)",
            "Hero section with headline, paragraph, and CTA link",
            "Features section using an unordered list",
            "Pricing table with caption, thead, and tbody",
            "Signup section with a working form",
            "Footer with copyright and an address",
          ]}
          skills={["Semantic HTML", "Tables", "Forms", "SEO"]}
          solution={{
            html: `<header class="site-header">
  <nav>
    <span class="logo">NovaStore</span>
    <ul>
      <li><a href="#features">Features</a></li>
      <li><a href="#pricing">Pricing</a></li>
      <li><a href="#signup">Sign up</a></li>
    </ul>
  </nav>
</header>
<main>
  <section class="hero">
    <h1>The simplest way to sell online</h1>
    <p>Create a store in minutes with clean, semantic HTML and CSS.</p>
    <a href="#signup" class="cta">Get Started</a>
  </section>
  <section id="features">
    <h2>Features</h2>
    <ul>
      <li>Unlimited products</li>
      <li>Secure checkout</li>
      <li>Analytics dashboard</li>
    </ul>
  </section>
  <section id="pricing">
    <h2>Pricing</h2>
    <table>
      <caption>Choose your plan</caption>
      <thead>
        <tr><th>Plan</th><th>Price</th><th>Features</th></tr>
      </thead>
      <tbody>
        <tr><th scope="row">Basic</th><td>$9/mo</td><td>100 products</td></tr>
        <tr><th scope="row">Pro</th><td>$29/mo</td><td>Unlimited products</td></tr>
        <tr><th scope="row">Business</th><td>$79/mo</td><td>Team tools</td></tr>
      </tbody>
    </table>
  </section>
  <section id="signup">
    <h2>Start free</h2>
    <form>
      <label for="name">Name</label>
      <input id="name" type="text" placeholder="Jane Doe" required>
      <label for="email">Email</label>
      <input id="email" type="email" placeholder="jane@example.com" required>
      <button type="submit">Create Account</button>
    </form>
  </section>
</main>
<footer>
  <p>&copy; 2026 NovaStore &middot; <address>123 Market Street</address></p>
</footer>`,
          }}
        />

        <GuidedProject
          num={5}
          title="Portfolio / Blog Page"
          difficulty="Advanced"
          kind="challenge"
          brief="Build a full portfolio or blog page that ties together every HTML concept from the course."
          requirements={[
            "Semantic layout: header, nav, main, aside, section, footer",
            "A blog article with headings, mark, blockquote, and figure",
            "An FAQ built with details and summary",
            "Embed a video with iframe (with title attribute)",
            "SEO head: title, description, and meta tags",
            "Footer with address and copyright",
          ]}
          skills={["Semantics", "Media", "Iframes", "Meta Tags"]}
        />
      </section>

      {/* Lesson 27: Developer Showcase */}
      <section id="developer-showcase" className="scroll-mt-20 py-8 border-t border-[var(--border)]">
        <LessonTag module="Projects & Practice" num={8} />
        <LessonHeading chapter="27" title="Developer Showcase" />
        <LessonLead>
          Full pages built by the CodeCraft developer with clean, semantic HTML
          and responsive CSS. Study the structure, copy it, and make it your own.
        </LessonLead>

        <DeveloperProject
          num={1}
          title="Restaurant Website"
          description="A complete restaurant site with semantic nav, an about section with a quote, a menu table, and a reservation form."
          skills={["Semantic HTML", "Tables", "Forms", "Blockquote"]}
          html={`<header class="site-header">
  <nav>
    <span class="logo">Spice Route</span>
    <ul>
      <li><a href="#menu">Menu</a></li>
      <li><a href="#about">About</a></li>
      <li><a href="#reserve">Reserve</a></li>
    </ul>
  </nav>
</header>
<main>
  <section class="hero">
    <h1>Authentic Indian Flavors</h1>
    <p>Freshly ground spices, wood-fired tandoor, family recipes since 1998.</p>
    <a href="#reserve" class="cta">Book a Table</a>
  </section>
  <section id="about">
    <h2>About</h2>
    <p>We cook every dish to order using recipes passed down through three generations.</p>
    <blockquote><p>"The best biryani in the city." &mdash; The Local Times</p></blockquote>
  </section>
  <section id="menu">
    <h2>Menu</h2>
    <table>
      <caption>Signature dishes</caption>
      <thead><tr><th>Dish</th><th>Price</th><th>Veg</th></tr></thead>
      <tbody>
        <tr><th scope="row">Butter Chicken</th><td>Rs. 320</td><td>No</td></tr>
        <tr><th scope="row">Paneer Tikka</th><td>Rs. 240</td><td>Yes</td></tr>
        <tr><th scope="row">Dal Makhani</th><td>Rs. 190</td><td>Yes</td></tr>
      </tbody>
    </table>
  </section>
  <section id="reserve">
    <h2>Reserve a Table</h2>
    <form>
      <label for="rname">Name</label>
      <input id="rname" type="text" required>
      <label for="date">Date</label>
      <input id="date" type="date" required>
      <label for="guests">Guests</label>
      <select id="guests">
        <option>1-2</option>
        <option>3-4</option>
        <option>5+</option>
      </select>
      <button type="submit">Reserve</button>
    </form>
  </section>
</main>
<footer>
  <p>&copy; 2026 Spice Route &middot; <address>42 New Road, Kathmandu</address></p>
</footer>`}
          css={`* { box-sizing: border-box; margin: 0; padding: 0; }
body { font-family: system-ui, sans-serif; color: #2d1b0e; background: #fffaf3; line-height: 1.6; }
.site-header { background: #7c2d12; color: #fff; }
.nav { max-width: 1000px; margin: 0 auto; display: flex; align-items: center; justify-content: space-between; padding: 16px 24px; }
.logo { font-size: 1.3rem; font-weight: 900; color: #ffedd5; }
.nav ul { list-style: none; display: flex; gap: 24px; }
.nav a { color: #fed7aa; text-decoration: none; font-weight: 600; font-size: .9rem; }
.nav a:hover { color: #fff; }
main { max-width: 1000px; margin: 0 auto; padding: 0 24px; }
.hero { text-align: center; padding: 64px 24px 40px; }
.hero h1 { font-size: clamp(1.8rem, 4vw, 2.8rem); color: #7c2d12; }
.hero p { color: #92400e; margin: 12px auto 24px; max-width: 52ch; }
.cta { display: inline-block; background: #ea580c; color: #fff; padding: 12px 26px; border-radius: 10px; font-weight: 800; text-decoration: none; box-shadow: 0 6px 16px rgba(234,88,12,.3); transition: transform .15s, background .2s; }
.cta:hover { background: #c2410c; transform: translateY(-2px); }
section { padding: 36px 0; border-top: 1px dashed #fed7aa; }
section h2 { color: #7c2d12; margin-bottom: 14px; }
blockquote { border-left: 4px solid #ea580c; background: #fff1e6; padding: 14px 18px; border-radius: 0 10px 10px 0; margin: 16px 0; font-style: italic; }
table { width: 100%; border-collapse: collapse; margin-top: 8px; }
caption { caption-side: bottom; font-size: .8rem; color: #a16207; padding-top: 8px; }
th, td { border: 1px solid #fed7aa; padding: 10px 14px; text-align: left; }
thead th { background: #7c2d12; color: #fff; }
tbody tr:nth-child(even) { background: #fff7ed; }
form { max-width: 420px; display: grid; gap: 12px; }
label { font-weight: 700; font-size: .85rem; }
input, select { padding: 11px 14px; border: 2px solid #fed7aa; border-radius: 10px; font-size: .95rem; font-family: inherit; }
input:focus, select:focus { outline: none; border-color: #ea580c; }
button { padding: 13px; border: none; border-radius: 10px; background: #ea580c; color: #fff; font-weight: 800; font-size: 1rem; cursor: pointer; transition: background .2s, transform .15s; }
button:hover { background: #c2410c; transform: translateY(-1px); }
footer { text-align: center; padding: 26px 24px; color: #a16207; font-size: .85rem; }
address { font-style: normal; }
@media (max-width: 640px) {
  .nav { flex-direction: column; gap: 10px; }
  .nav ul { gap: 14px; }
}`}
        />

        <DeveloperProject
          num={2}
          title="Blog Article with FAQ"
          description="A blog page with a semantic article, figure and quote, plus an FAQ built entirely with details and summary."
          skills={["Article", "Details", "Figure", "Address"]}
          html={`<header class="site-header" id="top">
  <nav>
    <span class="logo">The HTML Blog</span>
    <ul>
      <li><a href="#top">Home</a></li>
      <li><a href="#post">Articles</a></li>
      <li><a href="#about">About</a></li>
    </ul>
  </nav>
</header>
<main>
  <article class="post" id="post">
    <header>
      <h1>Why Semantic HTML Matters</h1>
      <p class="meta">By A. Student &middot; <time datetime="2026-08-05">Aug 5, 2026</time></p>
    </header>
    <p>Semantic tags like <mark>&lt;header&gt;</mark>, <mark>&lt;nav&gt;</mark>, and <mark>&lt;main&gt;</mark> give structure that machines understand.</p>
    <figure>
      <img src="https://picsum.photos/seed/blog/600/300" alt="Code on a laptop">
      <figcaption>Clean structure leads to clean code.</figcaption>
    </figure>
    <blockquote><p>"The web is for everyone." &mdash; Tim Berners-Lee</p></blockquote>
  </article>
  <section class="faq">
    <h2>Frequently Asked</h2>
    <details open>
      <summary>Is semantic HTML worth it?</summary>
      <p>Yes &mdash; better SEO, accessibility, and maintainable code.</p>
    </details>
    <details>
      <summary>What about &lt;div&gt;?</summary>
      <p>Use it only when no semantic tag fits.</p>
    </details>
  </section>
</main>
<footer id="about">
  <address>Contact: hello@example.com</address>
  <p>&copy; 2026 The HTML Blog</p>
</footer>`}
          css={`* { box-sizing: border-box; margin: 0; padding: 0; }
body { font-family: system-ui, sans-serif; color: #1f2937; background: #f9fafb; line-height: 1.7; }
.site-header { background: #111827; }
.nav { max-width: 760px; margin: 0 auto; display: flex; align-items: center; justify-content: space-between; padding: 16px 24px; }
.logo { color: #fff; font-weight: 900; font-size: 1.15rem; }
.nav ul { list-style: none; display: flex; gap: 24px; }
.nav a { color: #9ca3af; text-decoration: none; font-weight: 600; font-size: .9rem; }
.nav a:hover { color: #fff; }
main { max-width: 760px; margin: 0 auto; padding: 40px 24px; }
.post header h1 { font-size: clamp(1.6rem, 4vw, 2.3rem); line-height: 1.2; }
.meta { color: #6b7280; font-size: .85rem; margin: 8px 0 16px; }
mark { background: #fef08a; padding: 0 4px; border-radius: 4px; }
figure { margin: 22px 0; }
figure img { width: 100%; border-radius: 12px; box-shadow: 0 10px 24px rgba(0,0,0,.1); }
figcaption { text-align: center; color: #6b7280; font-size: .8rem; margin-top: 8px; }
blockquote { border-left: 4px solid #6366f1; background: #eef2ff; padding: 14px 18px; border-radius: 0 10px 10px 0; margin: 20px 0; font-style: italic; }
.faq { margin-top: 40px; }
.faq h2 { margin-bottom: 14px; }
details { border: 1px solid #e5e7eb; border-radius: 10px; background: #fff; margin-top: 10px; }
summary { cursor: pointer; padding: 14px 16px; font-weight: 700; }
details p { padding: 0 16px 14px; color: #6b7280; font-size: .92rem; }
footer { text-align: center; padding: 26px 24px; color: #9ca3af; font-size: .85rem; }
address { font-style: normal; }
@media (max-width: 640px) {
  .nav { flex-direction: column; gap: 10px; }
  .nav ul { gap: 14px; }
}`}
        />

        <DeveloperProject
          num={3}
          title="Registration Form"
          description="A signup page with grouped fieldsets, full validation (required, email, minlength, pattern), a terms checkbox, and submit/reset buttons — wrapped in a two-column responsive layout."
          skills={["Forms", "Fieldset", "Validation", "Semantics"]}
          html={`<header class="site-header">
  <nav class="nav">
    <a href="#top" class="brand">Academy<span>.</span></a>
    <ul>
      <li><a href="#top">Home</a></li>
      <li><a href="#register">Register</a></li>
      <li><a href="#benefits">Benefits</a></li>
      <li><a href="#terms">Terms</a></li>
    </ul>
  </nav>
</header>
<main id="top">
  <section class="banner">
    <h1>Join the Academy</h1>
    <p>Create your account in under two minutes.</p>
  </section>

  <div class="layout">
    <section class="form-section" id="register">
      <form class="reg-form">
        <fieldset>
          <legend>Account details</legend>
          <div class="field">
            <label for="fname">Full name</label>
            <input id="fname" name="fname" type="text" placeholder="Jane Doe" autocomplete="name" required>
          </div>
          <div class="field">
            <label for="femail">Email address</label>
            <input id="femail" name="femail" type="email" placeholder="jane@example.com" autocomplete="email" required>
          </div>
          <div class="row">
            <div class="field">
              <label for="fpass">Password</label>
              <input id="fpass" name="fpass" type="password" minlength="8" placeholder="At least 8 characters" autocomplete="new-password" required>
            </div>
            <div class="field">
              <label for="fconfirm">Confirm password</label>
              <input id="fconfirm" name="fconfirm" type="password" minlength="8" placeholder="Repeat password" autocomplete="new-password" required>
            </div>
          </div>
        </fieldset>

        <fieldset>
          <legend>Contact details</legend>
          <div class="field">
            <label for="fphone">Phone</label>
            <input id="fphone" name="fphone" type="tel" placeholder="+977 9812 345678" pattern="[+0-9 ]{10,15}" title="Enter a valid phone number" required>
          </div>
          <div class="field">
            <label for="fplan">Plan</label>
            <select id="fplan" name="fplan">
              <option>Beginner</option>
              <option>Intermediate</option>
              <option>Advanced</option>
            </select>
          </div>
        </fieldset>

        <div class="field terms">
          <input id="fterms" name="fterms" type="checkbox" required>
          <label for="fterms">I agree to the <a href="#terms">terms &amp; conditions</a></label>
        </div>

        <div class="actions">
          <button type="submit" class="btn btn-primary">Create Account</button>
          <button type="reset" class="btn btn-ghost">Reset</button>
        </div>
      </form>
    </section>

    <aside class="benefits" id="benefits">
      <h2>Why join?</h2>
      <ul>
        <li><strong>50+ lessons</strong> &mdash; HTML, CSS and projects</li>
        <li><strong>Live playground</strong> &mdash; code right in your browser</li>
        <li><strong>Free forever</strong> &mdash; no hidden costs</li>
      </ul>
      <figure>
        <blockquote><p>"The friendliest way to learn web development."</p></blockquote>
        <figcaption>&mdash; Priya, Frontend Student</figcaption>
      </figure>
    </aside>
  </div>

  <section class="terms-note" id="terms">
    <h2>Terms &amp; conditions</h2>
    <p>By creating an account you agree to our community guidelines. We never share your data and you can delete your account at any time.</p>
  </section>
</main>
<footer>&copy; 2026 Academy &middot; Registration form demo</footer>`}
          css={`* { box-sizing: border-box; margin: 0; padding: 0; }
body { font-family: system-ui, sans-serif; color: #1e293b; background: #f1f5f9; line-height: 1.6; }
.site-header { background: #4f46e5; }
.nav { max-width: 980px; margin: 0 auto; display: flex; align-items: center; justify-content: space-between; padding: 16px 24px; }
.brand { color: #fff; font-size: 1.2rem; font-weight: 900; text-decoration: none; }
.brand span { color: #c7d2fe; }
.nav ul { list-style: none; display: flex; gap: 22px; }
.nav a { color: #e0e7ff; text-decoration: none; font-weight: 600; font-size: .9rem; }
.nav a:hover { color: #fff; }
main { max-width: 980px; margin: 0 auto; padding: 0 24px; }
.banner { text-align: center; padding: 40px 0 24px; }
.banner h1 { font-size: clamp(1.6rem, 3.5vw, 2.2rem); }
.banner p { color: #64748b; }
.layout { display: grid; grid-template-columns: 1.3fr .9fr; gap: 28px; align-items: start; padding-bottom: 24px; }
.form-section { background: #fff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 26px; box-shadow: 0 10px 24px rgba(15,23,42,.06); }
fieldset { border: none; margin-bottom: 18px; }
legend { font-weight: 800; font-size: .95rem; color: #3730a3; padding-bottom: 8px; margin-bottom: 12px; border-bottom: 2px solid #eef2ff; width: 100%; }
.field { margin-bottom: 14px; }
.row { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
label { display: block; font-weight: 700; font-size: .85rem; margin-bottom: 6px; }
input, select { width: 100%; padding: 12px 14px; border: 2px solid #e2e8f0; border-radius: 10px; font-size: .95rem; font-family: inherit; }
input:focus, select:focus { outline: none; border-color: #4f46e5; box-shadow: 0 0 0 3px #e0e7ff; }
.terms { display: flex; align-items: flex-start; gap: 10px; }
.terms input { width: auto; }
.terms label { margin: 0; font-weight: 500; font-size: .85rem; }
.terms a { color: #4f46e5; font-weight: 700; }
.actions { display: flex; gap: 12px; }
.btn { padding: 13px 24px; border-radius: 10px; font-weight: 800; font-size: .95rem; cursor: pointer; transition: transform .15s, background .2s; border: 2px solid transparent; font-family: inherit; }
.btn:hover { transform: translateY(-2px); }
.btn-primary { background: linear-gradient(135deg, #4f46e5, #7c3aed); color: #fff; box-shadow: 0 6px 16px rgba(79,70,229,.3); }
.btn-ghost { background: #fff; color: #64748b; border-color: #e2e8f0; }
.btn-ghost:hover { background: #f8fafc; }
.benefits { background: #eef2ff; border: 1px solid #e0e7ff; border-radius: 16px; padding: 26px; }
.benefits h2 { font-size: 1.2rem; margin-bottom: 14px; color: #3730a3; }
.benefits ul { list-style: none; }
.benefits li { padding: 8px 0 8px 30px; position: relative; font-size: .92rem; }
.benefits li::before { content: "\\2713"; position: absolute; left: 0; color: #059669; font-weight: 800; }
figure { margin: 20px 0 0; padding: 16px 18px; background: #fff; border-radius: 12px; }
blockquote { font-style: italic; color: #334155; }
figcaption { margin-top: 8px; font-size: .8rem; color: #64748b; }
.terms-note { padding: 8px 0 32px; }
.terms-note h2 { font-size: 1.05rem; margin-bottom: 8px; }
.terms-note p { color: #64748b; font-size: .88rem; }
footer { text-align: center; padding: 24px; color: #94a3b8; font-size: .85rem; background: #fff; border-top: 1px solid #e2e8f0; }
@media (max-width: 720px) {
  .layout { grid-template-columns: 1fr; }
  .row { grid-template-columns: 1fr; }
  .nav { flex-direction: column; gap: 10px; }
  .nav ul { gap: 14px; }
}`}
        />

        <DeveloperProject
          num={4}
          title="News Website"
          description="A news homepage with a featured top story, a responsive article grid, a trending sidebar with numbered links, and section wires for World, Technology and Sports."
          skills={["Semantic HTML", "Grid", "Cards", "Media Queries"]}
          html={`<header class="site-header">
  <div class="brand-row">
    <a href="#top" class="brand">The Daily&nbsp;Post</a>
    <span class="date-line">Thursday &middot; August 6, 2026</span>
  </div>
  <nav class="nav">
    <ul>
      <li><a href="#top" class="active">Home</a></li>
      <li><a href="#world">World</a></li>
      <li><a href="#tech">Technology</a></li>
      <li><a href="#sports">Sports</a></li>
    </ul>
  </nav>
</header>
<main id="top">
  <section class="featured" aria-label="Top story">
    <article>
      <img src="https://picsum.photos/seed/rocket/900/420" alt="A model rocket launching into a clear blue sky">
      <div class="overlay">
        <span class="tag">Technology</span>
        <h1>Students Build a Model Rocket That Reaches 3 km</h1>
        <p>A high-school coding club designed, built and launched a rocket guided by a student-written flight computer.</p>
        <a class="read" href="#tech">Read more &rarr;</a>
      </div>
    </article>
  </section>

  <div class="columns">
    <section class="latest" aria-label="Latest news">
      <h2>Latest</h2>
      <div class="grid">
        <article>
          <img src="https://picsum.photos/seed/climate/400/220" alt="Green hills under a bright sky">
          <span class="tag">World</span>
          <h3><a href="#world">Campus Tree-Planting Drive Passes 10,000 Trees</a></h3>
          <p class="meta">3 hours ago &middot; World</p>
        </article>
        <article>
          <img src="https://picsum.photos/seed/robot/400/220" alt="A small robot on a desk">
          <span class="tag">Technology</span>
          <h3><a href="#tech">Robotics Club Builds Line-Following Bot</a></h3>
          <p class="meta">5 hours ago &middot; Technology</p>
        </article>
        <article>
          <img src="https://picsum.photos/seed/basketball/400/220" alt="Basketball court at dusk">
          <span class="tag">Sports</span>
          <h3><a href="#sports">City League Finals This Weekend</a></h3>
          <p class="meta">7 hours ago &middot; Sports</p>
        </article>
        <article>
          <img src="https://picsum.photos/seed/library/400/220" alt="Library reading room">
          <span class="tag">World</span>
          <h3><a href="#world">Library Doubles After-School Hours</a></h3>
          <p class="meta">Yesterday &middot; World</p>
        </article>
      </div>
    </section>

    <aside class="trending" aria-label="Trending stories">
      <h2>Trending</h2>
      <ol>
        <li><a href="#tech">New coding club starts every Friday</a></li>
        <li><a href="#world">Community garden harvest festival</a></li>
        <li><a href="#sports">Swim team sets three records</a></li>
        <li><a href="#tech">Classroom tech refresh announced</a></li>
        <li><a href="#world">Volunteers clean river trail</a></li>
      </ol>
    </aside>
  </div>

  <section class="wire" id="world">
    <h2>World</h2>
    <ul>
      <li><a href="#top">Campus Tree-Planting Drive Passes 10,000 Trees</a></li>
      <li><a href="#top">Library Doubles After-School Hours</a></li>
      <li><a href="#top">Volunteers Clean River Trail</a></li>
    </ul>
  </section>
  <section class="wire" id="tech">
    <h2>Technology</h2>
    <ul>
      <li><a href="#top">Students Build a Model Rocket That Reaches 3 km</a></li>
      <li><a href="#top">Robotics Club Builds Line-Following Bot</a></li>
      <li><a href="#top">Classroom Tech Refresh Announced</a></li>
    </ul>
  </section>
  <section class="wire" id="sports">
    <h2>Sports</h2>
    <ul>
      <li><a href="#top">City League Finals This Weekend</a></li>
      <li><a href="#top">Swim Team Sets Three Records</a></li>
      <li><a href="#top">Marathon Route Revealed</a></li>
    </ul>
  </section>
</main>
<footer>&copy; 2026 The Daily Post &middot; News demo built with HTML &amp; CSS</footer>`}
          css={`* { box-sizing: border-box; margin: 0; padding: 0; }
body { font-family: system-ui, sans-serif; color: #0f172a; background: #fff; line-height: 1.6; }
.site-header { border-bottom: 3px solid #b91c1c; }
.brand-row { max-width: 1100px; margin: 0 auto; padding: 18px 24px 10px; display: flex; align-items: baseline; justify-content: space-between; gap: 12px; }
.brand { font-size: clamp(1.4rem, 3.5vw, 2rem); font-weight: 900; color: #b91c1c; text-decoration: none; letter-spacing: -.5px; }
.date-line { font-size: .8rem; color: #64748b; }
.nav { max-width: 1100px; margin: 0 auto; padding: 0 24px 10px; }
.nav ul { list-style: none; display: flex; gap: 26px; border-top: 1px solid #e2e8f0; padding-top: 10px; }
.nav a { color: #334155; text-decoration: none; font-weight: 700; font-size: .9rem; }
.nav a:hover, .nav a.active { color: #b91c1c; }
main { max-width: 1100px; margin: 0 auto; padding: 24px; }
.featured article { position: relative; border-radius: 18px; overflow: hidden; }
.featured img { width: 100%; height: 380px; object-fit: cover; display: block; }
.overlay { position: absolute; inset: auto 0 0 0; padding: 70px 28px 26px; background: linear-gradient(transparent, rgba(0,0,0,.75)); color: #fff; }
.overlay h1 { font-size: clamp(1.4rem, 3.5vw, 2.1rem); line-height: 1.15; max-width: 24ch; }
.overlay p { color: #e2e8f0; font-size: .92rem; max-width: 56ch; margin: 8px 0 12px; }
.tag { display: inline-block; background: #b91c1c; color: #fff; font-size: .68rem; font-weight: 800; letter-spacing: .06em; text-transform: uppercase; padding: 4px 10px; border-radius: 999px; }
.read { color: #fecaca; font-weight: 800; font-size: .9rem; text-decoration: none; }
.read:hover { color: #fff; text-decoration: underline; }
.columns { display: grid; grid-template-columns: 1fr 280px; gap: 28px; padding: 28px 0; }
.latest h2, .trending h2, .wire h2 { font-size: 1.15rem; margin-bottom: 14px; border-bottom: 2px solid #e2e8f0; padding-bottom: 8px; }
.grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 20px; }
.grid article { border: 1px solid #e2e8f0; border-radius: 14px; overflow: hidden; transition: transform .2s, box-shadow .2s; }
.grid article:hover { transform: translateY(-3px); box-shadow: 0 12px 26px rgba(15,23,42,.08); }
.grid img { width: 100%; height: 150px; object-fit: cover; display: block; }
.grid .tag { margin: 12px 14px 0; }
.grid h3 { font-size: 1rem; line-height: 1.3; padding: 8px 14px; }
.grid h3 a { color: #0f172a; text-decoration: none; }
.grid h3 a:hover { color: #b91c1c; }
.grid .meta { color: #64748b; font-size: .78rem; padding: 0 14px 14px; }
.trending { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 14px; padding: 18px; }
.trending ol { list-style: none; counter-reset: t; }
.trending li { padding: 8px 0; border-bottom: 1px dashed #e2e8f0; }
.trending li:last-child { border-bottom: none; }
.trending a { color: #334155; font-weight: 600; font-size: .88rem; text-decoration: none; display: inline-block; padding-left: 28px; position: relative; }
.trending a::before { content: counter(t, decimal-leading-zero); position: absolute; left: 0; color: #b91c1c; font-weight: 900; font-size: .8rem; }
.trending a:hover { color: #b91c1c; }
.wire { padding: 10px 0 26px; border-top: 1px solid #e2e8f0; }
.wire ul { list-style: none; display: grid; gap: 8px; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); }
.wire a { color: #334155; text-decoration: none; font-size: .9rem; }
.wire a:hover { color: #b91c1c; text-decoration: underline; }
footer { text-align: center; padding: 26px 24px; color: #94a3b8; font-size: .85rem; border-top: 1px solid #e2e8f0; }
@media (max-width: 760px) {
  .columns { grid-template-columns: 1fr; }
  .grid { grid-template-columns: 1fr; }
  .featured img { height: 260px; }
  .brand-row { flex-direction: column; align-items: flex-start; gap: 4px; }
  .nav ul { gap: 16px; overflow-x: auto; }
}`}
        />

        <DeveloperProject
          num={5}
          title="School Website"
          description="A friendly school homepage with a hero banner, about blurb, academic program cards, an admissions call-to-action, and contact details in a semantic address tag."
          skills={["Semantic HTML", "Hero", "Cards", "Responsive"]}
          html={`<header class="site-header">
  <nav class="nav">
    <a href="#top" class="brand"><span class="logo-mark">S</span>Springfield High</a>
    <ul>
      <li><a href="#top" class="active">Home</a></li>
      <li><a href="#about">About</a></li>
      <li><a href="#academics">Academics</a></li>
      <li><a href="#admissions">Admissions</a></li>
      <li><a href="#contact">Contact</a></li>
    </ul>
  </nav>
</header>
<main id="top">
  <section class="hero">
    <span class="eyebrow">Since 1985</span>
    <h1>Learn, grow and thrive</h1>
    <p>A welcoming community school committed to helping every student reach their potential.</p>
    <div class="actions">
      <a href="#admissions" class="btn btn-primary">Apply Now</a>
      <a href="#about" class="btn btn-ghost">Learn More</a>
    </div>
  </section>

  <section class="about" id="about">
    <h2>About Our School</h2>
    <p>Springfield High is a friendly co-educational school of 800 students. Our teachers combine strong academics with art, music and sport so every student can shine.</p>
  </section>

  <section class="academics" id="academics">
    <h2>Academics</h2>
    <div class="grid">
      <article class="card">
        <span class="icon">&#128300;</span>
        <h3>Science Lab</h3>
        <p>Hands-on experiments in physics, chemistry and biology.</p>
        <a href="#admissions">Enroll &rarr;</a>
      </article>
      <article class="card">
        <span class="icon">&#127912;</span>
        <h3>Art &amp; Music</h3>
        <p>Painting, sculpture, choir and a school band.</p>
        <a href="#admissions">Enroll &rarr;</a>
      </article>
      <article class="card">
        <span class="icon">&#9917;</span>
        <h3>Sports</h3>
        <p>Football, basketball, cricket and athletics teams.</p>
        <a href="#admissions">Enroll &rarr;</a>
      </article>
    </div>
  </section>

  <section class="admissions" id="admissions">
    <h2>Admissions Open 2026&ndash;27</h2>
    <p>Applications for the new session are now open. Tours run every Saturday at 10&nbsp;am.</p>
    <a href="#contact" class="btn btn-primary btn-lg">Schedule a Visit</a>
  </section>

  <section class="contact" id="contact">
    <h2>Contact Us</h2>
    <address>
      123 School Road, Springfield<br>
      Phone: +1 555 0100<br>
      Email: office@springfield.edu
    </address>
  </section>
</main>
<footer>&copy; 2026 Springfield High &middot; School demo built with HTML &amp; CSS</footer>`}
          css={`* { box-sizing: border-box; margin: 0; padding: 0; }
body { font-family: system-ui, sans-serif; color: #1f2937; background: #fff; line-height: 1.6; }
.site-header { background: #1e3a5f; }
.nav { max-width: 1060px; margin: 0 auto; display: flex; align-items: center; justify-content: space-between; gap: 20px; padding: 16px 24px; }
.brand { color: #fff; font-weight: 900; font-size: 1.15rem; text-decoration: none; display: inline-flex; align-items: center; gap: 10px; }
.logo-mark { display: inline-grid; place-items: center; width: 34px; height: 34px; border-radius: 10px; background: #f59e0b; color: #1e3a5f; font-size: 1.1rem; }
.nav ul { list-style: none; display: flex; gap: 22px; }
.nav a { color: #cbd5e1; text-decoration: none; font-weight: 600; font-size: .88rem; }
.nav a:hover, .nav a.active { color: #fbbf24; }
main { max-width: 1060px; margin: 0 auto; padding: 0 24px; }
.hero { background: linear-gradient(135deg, #1e3a5f, #2563eb); color: #fff; border-radius: 20px; padding: 56px 40px; margin-top: 28px; text-align: center; }
.eyebrow { display: inline-block; background: rgba(255,255,255,.15); padding: 6px 14px; border-radius: 999px; font-size: .75rem; font-weight: 800; letter-spacing: .1em; text-transform: uppercase; }
.hero h1 { font-size: clamp(1.9rem, 5vw, 3rem); margin: 16px 0 10px; }
.hero p { color: #dbeafe; max-width: 52ch; margin: 0 auto 24px; }
.actions { display: flex; gap: 12px; justify-content: center; flex-wrap: wrap; }
.btn { display: inline-block; padding: 12px 26px; border-radius: 10px; font-weight: 800; font-size: .95rem; text-decoration: none; cursor: pointer; transition: transform .15s, box-shadow .15s, background .2s; }
.btn:hover { transform: translateY(-2px); }
.btn-primary { background: #f59e0b; color: #1e3a5f; box-shadow: 0 8px 20px rgba(245,158,11,.35); }
.btn-ghost { background: transparent; color: #fff; border: 2px solid rgba(255,255,255,.5); }
.btn-ghost:hover { background: rgba(255,255,255,.12); }
.btn-lg { padding: 14px 34px; font-size: 1rem; }
section { padding: 40px 0; }
h2 { font-size: 1.5rem; margin-bottom: 12px; color: #1e3a5f; }
.about p { color: #475569; max-width: 70ch; }
.academics .grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; margin-top: 8px; }
.card { border: 1px solid #e2e8f0; border-radius: 16px; padding: 24px; transition: transform .2s, box-shadow .2s; }
.card:hover { transform: translateY(-4px); box-shadow: 0 14px 30px rgba(30,58,95,.1); }
.card .icon { font-size: 1.8rem; }
.card h3 { margin: 10px 0 6px; color: #1e3a5f; }
.card p { color: #64748b; font-size: .9rem; }
.card a { display: inline-block; margin-top: 12px; color: #2563eb; font-weight: 700; text-decoration: none; }
.card a:hover { text-decoration: underline; }
.admissions { background: #fef3c7; border: 1px solid #fcd34d; border-radius: 18px; padding: 36px; text-align: center; }
.admissions h2 { color: #92400e; }
.admissions p { color: #78350f; margin-bottom: 18px; }
.contact address { font-style: normal; color: #475569; line-height: 1.9; }
footer { text-align: center; padding: 26px 24px; color: #94a3b8; font-size: .85rem; border-top: 1px solid #e2e8f0; }
@media (max-width: 720px) {
  .nav { flex-direction: column; align-items: flex-start; gap: 12px; }
  .nav ul { flex-wrap: wrap; gap: 14px; }
  .academics .grid { grid-template-columns: 1fr; }
  .hero { padding: 40px 24px; }
}`}
        />

        <TipCard variant="summary">
          <ul className="list-disc space-y-1 pl-5">
            <li>Every page uses semantic tags, forms, tables and media correctly.</li>
            <li>Each preview is sandboxed and isolated, so every link stays inside the demo.</li>
            <li>Rebuild each page from memory, then customize the CSS.</li>
          </ul>
        </TipCard>
      </section>
    </>
  );
}
