"use client";

import {
  LessonTag,
  LessonHeading,
  LessonLead,
  SectionCard,
  InlineCode,
} from "@/components/ui/LessonElements";
import { TipCard } from "@/components/ui/TipCard";
import { DataTable } from "@/components/ui/DataTable";
import { MCQ } from "@/components/ui/MCQ";
import { Playground } from "@/components/ui/Playground";
import { GuidedProject } from "@/components/ui/GuidedProject";
import { DeveloperProject } from "@/components/ui/DeveloperProject";

const presets = [
  {
    name: "Card",
    html: '<div class="card">\n  <img src="https://picsum.photos/seed/card/400/200" alt="Image">\n  <div class="card-body">\n    <h3>Card Title</h3>\n    <p>A beautiful card component with image and text.</p>\n    <button>Learn More</button>\n  </div>\n</div>',
    css: `* { box-sizing: border-box; margin: 0; padding: 0; }
body { font-family: system-ui, sans-serif; padding: 20px; background: #f3f5fb; }
.card { background: #fff; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,.08); max-width: 320px; }
.card img { width: 100%; height: 180px; object-fit: cover; }
.card-body { padding: 20px; }
.card-body h3 { font-size: 1.2rem; margin-bottom: 8px; color: #1a2030; }
.card-body p { font-size: .9rem; color: #5c6579; margin-bottom: 16px; line-height: 1.5; }
.card-body button { background: #4f46e5; color: #fff; border: none; padding: 10px 20px; border-radius: 10px; font-weight: 700; cursor: pointer; width: 100%; }`,
  },
  {
    name: "Button",
    html: '<div class="btn-group">\n  <button class="btn primary">Primary</button>\n  <button class="btn outline">Outline</button>\n  <button class="btn ghost">Ghost</button>\n  <button class="btn gradient">Gradient</button>\n</div>',
    css: `* { box-sizing: border-box; margin: 0; padding: 0; }
body { font-family: system-ui, sans-serif; padding: 20px; display: grid; place-items: center; min-height: 100vh; background: #f3f5fb; }
.btn-group { display: flex; gap: 12px; flex-wrap: wrap; justify-content: center; }
.btn { padding: 12px 24px; border-radius: 12px; font-weight: 800; font-size: .95rem; cursor: pointer; transition: all .2s; }
.btn.primary { background: #4f46e5; color: #fff; border: 2px solid #4f46e5; }
.btn.primary:hover { background: #4338ca; transform: translateY(-2px); box-shadow: 0 8px 20px rgba(79,70,229,.3); }
.btn.outline { background: transparent; color: #4f46e5; border: 2px solid #4f46e5; }
.btn.outline:hover { background: #e9e9fd; }
.btn.ghost { background: transparent; color: #5c6579; border: 2px solid transparent; }
.btn.ghost:hover { color: #4f46e5; border-color: #dfe4f0; }
.btn.gradient { background: linear-gradient(135deg, #4f46e5, #7c3aed); color: #fff; border: none; }
.btn.gradient:hover { transform: translateY(-2px); box-shadow: 0 8px 20px rgba(124,58,237,.3); }`,
  },
  {
    name: "Grid",
    html: '<div class="grid-layout">\n  <div class="item a">1</div>\n  <div class="item b">2</div>\n  <div class="item c">3</div>\n  <div class="item d">4</div>\n  <div class="item e">5</div>\n  <div class="item f">6</div>\n</div>',
    css: `* { box-sizing: border-box; margin: 0; padding: 0; }
body { font-family: system-ui, sans-serif; padding: 20px; background: #f3f5fb; }
.grid-layout { display: grid; grid-template-columns: repeat(3, 1fr); grid-template-rows: auto auto; gap: 12px; }
.item { padding: 30px; border-radius: 14px; color: #fff; font-weight: 800; font-size: 1.5rem; text-align: center; }
.a { background: linear-gradient(135deg, #4f46e5, #7c3aed); grid-column: span 2; }
.b { background: linear-gradient(135deg, #f59e0b, #ea580c); }
.c { background: linear-gradient(135deg, #16a34a, #059669); }
.d { background: linear-gradient(135deg, #0891b2, #0e7490); }
.e { background: linear-gradient(135deg, #ec4899, #be185d); grid-column: span 2; }
.f { background: linear-gradient(135deg, #8b5cf6, #6d28d9); }`,
  },
  {
    name: "Form",
    html: '<form class="form">\n  <h2>Contact Us</h2>\n  <div class="field"><label>Name</label><input type="text" placeholder="John Doe"></div>\n  <div class="field"><label>Email</label><input type="email" placeholder="john@example.com"></div>\n  <div class="field"><label>Message</label><textarea rows="4" placeholder="Your message..."></textarea></div>\n  <button type="submit">Send Message</button>\n</form>',
    css: `* { box-sizing: border-box; margin: 0; padding: 0; }
body { font-family: system-ui, sans-serif; padding: 20px; background: #f3f5fb; display: grid; place-items: center; min-height: 100vh; }
.form { background: #fff; padding: 32px; border-radius: 16px; box-shadow: 0 4px 20px rgba(0,0,0,.06); width: 100%; max-width: 400px; }
.form h2 { font-size: 1.4rem; color: #1a2030; margin-bottom: 20px; }
.field { margin-bottom: 16px; }
.field label { display: block; font-weight: 700; font-size: .85rem; margin-bottom: 6px; color: #1a2030; }
.field input, .field textarea { width: 100%; padding: 12px; border: 2px solid #dfe4f0; border-radius: 10px; font-size: .95rem; font-family: inherit; transition: border-color .15s; }
.field input:focus, .field textarea:focus { outline: none; border-color: #4f46e5; box-shadow: 0 0 0 3px #e9e9fd; }
textarea { resize: vertical; }
button { width: 100%; padding: 14px; background: linear-gradient(135deg, #4f46e5, #7c3aed); color: #fff; border: none; border-radius: 10px; font-weight: 800; font-size: 1rem; cursor: pointer; margin-top: 4px; }`,
  },
  {
    name: "Animation",
    html: '<div class="scene">\n  <div class="orbit"><div class="planet"></div></div>\n  <div class="bounce">Bounce</div>\n  <div class="fade-in">Fade In</div>\n</div>',
    css: `* { box-sizing: border-box; margin: 0; padding: 0; }
body { font-family: system-ui, sans-serif; padding: 20px; background: #0a0d18; display: grid; place-items: center; min-height: 100vh; }
.scene { display: flex; gap: 30px; align-items: center; flex-wrap: wrap; justify-content: center; }
@keyframes spin { to { transform: rotate(360deg); } }
@keyframes bounce { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-20px); } }
@keyframes fadeIn { from { opacity: 0; transform: scale(.8); } to { opacity: 1; transform: scale(1); } }
.orbit { width: 80px; height: 80px; border: 3px dashed rgba(255,255,255,.2); border-radius: 50%; display: grid; place-items: center; animation: spin 3s linear infinite; }
.planet { width: 24px; height: 24px; background: #818cf8; border-radius: 50%; box-shadow: 0 0 20px #818cf8; }
.bounce { padding: 16px 24px; background: linear-gradient(135deg, #818cf8, #a78bfa); color: #fff; border-radius: 12px; font-weight: 800; animation: bounce 1s ease-in-out infinite; }
.fade-in { padding: 16px 24px; background: linear-gradient(135deg, #f59e0b, #ea580c); color: #fff; border-radius: 12px; font-weight: 800; animation: fadeIn 1.5s ease infinite alternate; }`,
  },
];

export function ProjectsContent() {
  return (
    <>
      {/* Lesson 25: Playground */}
      <section id="playground" className="scroll-mt-20 py-8 border-t border-[var(--border)]">
        <LessonTag module="Projects & Practice" num={8} />
        <LessonHeading chapter="25" title="Playground" />
        <LessonLead>
          Write HTML, CSS, and JavaScript and run it instantly. Use the
          presets for inspiration or start from scratch.
        </LessonLead>

        <Playground presets={presets} />
      </section>

      {/* Lesson 26: Mini Projects */}
      <section id="mini-projects" className="scroll-mt-20 py-8 border-t border-[var(--border)]">
        <LessonTag module="Projects & Practice" num={8} />
        <LessonHeading chapter="26" title="Mini Projects" />
        <LessonLead>
          Apply everything you've learned with these guided projects.
        </LessonLead>

        {[
          { name: "Responsive Navbar", desc: "Build a mobile-friendly navigation bar with hamburger menu using only CSS.", skills: ["Flexbox", "Media Queries", "Checkbox Hack", "Transitions"] },
          { name: "Pricing Card", desc: "Create a pricing card with hover effects, gradient borders, and badge.", skills: ["Gradients", "Transform", "Position", "Box Shadow"] },
          { name: "Image Gallery Grid", desc: "Build a responsive image gallery that adapts from 1 to 3 columns.", skills: ["Grid", "object-fit", "aspect-ratio", "gap"] },
          { name: "Login Form", desc: "Design a login form with validation states and focus styles.", skills: ["Forms", "Pseudo-classes", "Transitions", "Focus Styles"] },
          { name: "Animated Loading Screen", desc: "Create a loading spinner and progress bar using only CSS animations.", skills: ["@keyframes", "animation", "transform", "SVG"] },
          { name: "Blog Layout", desc: "Build a complete blog page with sidebar, typography, and responsive design.", skills: ["Grid", "Typography", "Media Queries", "Spacing"] },
          { name: "Dashboard Cards", desc: "Create a stat dashboard with charts, icons, and responsive grid.", skills: ["Grid", "Flexbox", "Variables", "Gradients"] },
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

      {/* Lesson 27: Practice Questions */}
      <section id="practice-questions" className="scroll-mt-20 py-8 border-t border-[var(--border)]">
        <LessonTag module="Projects & Practice" num={8} />
        <LessonHeading chapter="27" title="Practice Questions" />
        <LessonLead>
          Test your knowledge with these hands-on practice tasks.
        </LessonLead>

        <div className="space-y-3">
          {[
            "Style a paragraph with 3 different colors using class, ID and element selectors.",
            "Create a button that changes color, size and shadow on hover using transitions.",
            "Build a 3-column layout using only Flexbox.",
            "Recreate the same layout using CSS Grid.",
            "Design a form with floating labels using CSS only.",
            "Create a responsive card grid that goes from 1 → 2 → 3 columns.",
            "Build a sticky header that appears on scroll using position: sticky.",
            "Create a pure CSS dropdown menu.",
            "Design a loading spinner with @keyframes animation.",
            "Build a pricing table with highlighted popular plan.",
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

      {/* Lesson 28: MCQs */}
      <section id="mcqs" className="scroll-mt-20 py-8 border-t border-[var(--border)]">
        <LessonTag module="Projects & Practice" num={8} />
        <LessonHeading chapter="28" title="MCQs" />
        <LessonLead>
          Test your understanding with multiple choice questions.
        </LessonLead>

        <MCQ
          question="What does CSS stand for?"
          options={["Creative Style Sheets", "Cascading Style Sheets", "Computer Style Sheets", "Colorful Style Sheets"]}
          answer="b) Cascading Style Sheets"
        />
        <MCQ
          question="Which property controls the text size?"
          options={["text-size", "font-style", "font-size", "text-font"]}
          answer="c) font-size"
        />
        <MCQ
          question="How do you select an element with id 'main'?"
          options={[".main", "#main", "*main", "main"]}
          answer="b) #main"
        />
        <MCQ
          question="What is the default position value of an element?"
          options={["relative", "absolute", "fixed", "static"]}
          answer="d) static"
        />
        <MCQ
          question="Which CSS property is used to change the text color?"
          options={["text-color", "font-color", "color", "foreground-color"]}
          answer="c) color"
        />
        <MCQ
          question="Which value of display property creates a flex container?"
          options={["display: flexbox", "display: flex", "display: flexing", "display: dynamic"]}
          answer="b) display: flex"
        />
        <MCQ
          question="What does 'box-sizing: border-box' do?"
          options={["Removes border", "Adds padding to width", "Includes padding and border in total width", "Removes margin"]}
          answer="c) Includes padding and border in total width"
        />
        <MCQ
          question="Which pseudo-class selects an element when hovered?"
          options={["::hover", ":hover", ":mouse-over", ".hover"]}
          answer="b) :hover"
        />
        <MCQ
          question="Which unit is relative to the root font-size?"
          options={["em", "%", "rem", "px"]}
          answer="c) rem"
        />
        <MCQ
          question="How do you create a CSS animation?"
          options={["@animation", "@keyframes", "@animate", "@transition"]}
          answer="b) @keyframes"
        />
      </section>

      {/* Lesson 29: Debugging */}
      <section id="debugging" className="scroll-mt-20 py-8 border-t border-[var(--border)]">
        <LessonTag module="Projects & Practice" num={8} />
        <LessonHeading chapter="29" title="Debugging CSS" />
        <LessonLead>
          Learn to identify and fix common CSS issues using browser DevTools.
        </LessonLead>

        <SectionCard title="Common CSS Bugs & Fixes">
          <DataTable
            headers={["Bug", "Cause", "Fix"]}
            rows={[
              ["Layout shift on hover", "Border/padding added without space", <>Use <InlineCode>box-sizing: border-box</InlineCode> + transparent border</>],
              ["Elements overlapping", "Absolute positioning without container", "Add position: relative to parent"],
              ["Text invisible after color change", "Color matches background", "Check contrast ratio in DevTools"],
              ["Flex items overflowing", "No min-width on children", <>Add <InlineCode>min-width: 0</InlineCode> to flex children</>],
              ["Margin collapse", "Vertical margins between block elements", "Use padding or flex/grid gap instead"],
            ]}
          />
        </SectionCard>

        <TipCard variant="performance">
          <p><b>DevTools tips:</b> Use the Computed tab to see final values. The Box Model visual shows padding, border, and margin. Toggle :hover / :focus states in the Elements panel to debug interactions.</p>
        </TipCard>
      </section>

      {/* Lesson 30: Interview Q&A */}
      <section id="interview-qa" className="scroll-mt-20 py-8 border-t border-[var(--border)]">
        <LessonTag module="Projects & Practice" num={8} />
        <LessonHeading chapter="30" title="Interview Q&A" />
        <LessonLead>
          Common CSS interview questions and how to answer them confidently.
        </LessonLead>

        <SectionCard title="Must-Know Questions">
          <div className="space-y-4">
            {[
              { q: "What is the CSS box model?", a: "Every element is a box with content, padding, border, and margin. border-box makes width include padding+border." },
              { q: "What is specificity?", a: "The algorithm that decides which CSS rule wins. Inline (1,0,0,0) > ID (1,0,0) > Class (1,0) > Element (1) > Universal (0)." },
              { q: "What is the difference between Flexbox and Grid?", a: "Flexbox is 1-dimensional (row OR column). Grid is 2-dimensional (rows AND columns). Use Flexbox for component layout, Grid for page layout." },
              { q: "What is BEM?", a: "Block Element Modifier — a naming convention: .block__element--modifier. It prevents naming conflicts and makes CSS more maintainable." },
              { q: "How does margin collapse work?", a: "When two vertical margins touch, only the larger one is used. It doesn't happen with padding, flex, or grid gaps." },
              { q: "What is the difference between visibility: hidden and display: none?", a: "visibility: hidden hides the element but keeps its space. display: none removes it from layout entirely." },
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

      {/* Lesson 31: Cheat Sheets */}
      <section id="cheat-sheets" className="scroll-mt-20 py-8 border-t border-[var(--border)]">
        <LessonTag module="Projects & Practice" num={8} />
        <LessonHeading chapter="31" title="Cheat Sheets" />
        <LessonLead>
          Quick reference guides for the most commonly used CSS properties.
        </LessonLead>

        <SectionCard title="CSS Properties Reference">
          <p className="text-sm text-[var(--muted)] mb-3">
            The complete reference across every major CSS category. Type in the
            search box to filter &mdash; for example, &ldquo;grid&rdquo; shows
            only grid properties.
          </p>
          <DataTable
            filterable
            filterPlaceholder="Filter properties or category\u2026"
            caption="CSS properties reference"
            codeColumns={[0, 3, 4]}
            headers={["Property", "Category", "Purpose", "Common values", "Example", "Typical use"]}
            rows={[
              ["text-align", "Text", "Horizontal alignment of text", "left, center, right, justify", "text-align: center", "Headings, captions"],
              ["text-decoration", "Text", "Lines on text", "none, underline, line-through", "text-decoration: underline", "Links"],
              ["text-transform", "Text", "Change letter case", "none, uppercase, lowercase, capitalize", "text-transform: uppercase", "Nav labels"],
              ["text-shadow", "Text", "Shadow behind text", "2px 2px 4px rgba(0,0,0,.3)", "text-shadow: 0 2px 4px #000", "Depth on headings"],
              ["text-overflow", "Text", "How overflowing text is shown", "clip, ellipsis", "text-overflow: ellipsis", "Truncate with ellipsis"],
              ["white-space", "Text", "How whitespace is handled", "normal, nowrap, pre", "white-space: nowrap", "Prevent wrapping"],
              ["word-break", "Text", "Where lines break between words", "normal, break-all, keep-all", "word-break: break-word", "Long URLs"],
              ["letter-spacing", "Text", "Space between letters", "normal, 1px, 0.1em", "letter-spacing: 0.1em", "Uppercase labels"],
              ["line-height", "Text", "Space between lines", "1.5, 1.6rem, 28px", "line-height: 1.6", "Body text readability"],
              ["vertical-align", "Text", "Align inline content vertically", "baseline, middle, top", "vertical-align: middle", "Icons next to text"],
              ["font-family", "Font", "Choose the typeface", 'Georgia, sans-serif, monospace', 'font-family: "Inter", sans-serif', "Brand typography"],
              ["font-size", "Font", "Text size", "16px, 1rem, 2em", "font-size: clamp(1rem, 2vw, 2rem)", "Headings, body"],
              ["font-weight", "Font", "Thickness", "normal, bold, 100-900", "font-weight: 800", "Emphasis"],
              ["font-style", "Font", "Slant", "normal, italic, oblique", "font-style: italic", "Quotes, notes"],
              ["font", "Font", "Shorthand for the font properties", "italic bold 1.2rem/1.5 Georgia", "font: 700 1rem/1.6 Georgia", "Compact font rules"],
              ["color", "Color", "Text color", "red, #ff5733, rgb(), hsl()", "color: #2563eb", "All text"],
              ["opacity", "Color", "Transparency of the element", "0 to 1", "opacity: 0.5", "Faded elements"],
              ["background-color", "Background", "Fill color", "#fff, rgba(0,0,0,.5)", "background-color: #eef2ff", "Card backgrounds"],
              ["background-image", "Background", "Image or gradient layer", 'url("img.png"), linear-gradient(...)', "background-image: linear-gradient(135deg, #4f46e5, #7c3aed)", "Heroes, textures"],
              ["background-size", "Background", "How the image scales", "cover, contain, 100px 50px", "background-size: cover", "Photo heroes"],
              ["background-position", "Background", "Image placement", "center, top right, 50% 50%", "background-position: center", "Centering artwork"],
              ["background-repeat", "Background", "Tiling behaviour", "repeat, no-repeat, repeat-x", "background-repeat: no-repeat", "Patterns"],
              ["background", "Background", "Shorthand for all background parts", "color image repeat position/size", 'background: #eef2ff url("x.png") no-repeat center/cover', "One-line backgrounds"],
              ["border", "Border", "Width, style and color", "1px solid #4f46e5", "border: 2px solid #e5e7eb", "Outlines, dividers"],
              ["border-radius", "Border", "Rounds corners", "8px, 50%, 1em 2em", "border-radius: 12px", "Cards, buttons, avatars"],
              ["outline", "Border", "Focus ring outside the border", "3px solid #4f46e5", "outline: 3px solid #2563eb", "Keyboard focus"],
              ["box-shadow", "Border", "Shadow around the box", "0 4px 12px rgba(0,0,0,.1)", "box-shadow: 0 10px 30px rgba(37,99,235,.12)", "Elevation, cards"],
              ["width / height", "Box model", "Element size", "auto, 100px, 50%, minmax()", "width: 320px", "Layout sizing"],
              ["max-width", "Box model", "Largest width allowed", "none, 60ch, 100%", "max-width: 60ch", "Readable line lengths"],
              ["min-width", "Box model", "Smallest width allowed", "0, 200px", "min-width: 200px", "Prevent crushing"],
              ["margin", "Box model", "Space outside the border", "0, 20px auto, 0 10px", "margin: 0 auto", "Center block elements"],
              ["padding", "Box model", "Space inside the border", "10px, 1rem 2rem", "padding: 20px", "Breathing room in cards"],
              ["box-sizing", "Box model", "How the width is computed", "content-box, border-box", "box-sizing: border-box", "Predictable sizes"],
              ["overflow", "Box model", "What happens to overflowing content", "visible, hidden, scroll, auto", "overflow-x: auto", "Scrollable tables"],
              ["display", "Display", "How the element participates in layout", "block, inline, inline-block, flex, grid, none", "display: flex", "Choose the layout mode"],
              ["position", "Position", "Positioning mode", "static, relative, absolute, fixed, sticky", "position: sticky; top: 0", "Pinned navbars"],
              ["top / right / bottom / left", "Position", "Offsets from the reference", "auto, 0, 20px", "top: 16px; left: 0", "Place positioned items"],
              ["z-index", "Position", "Stacking order", "auto, 0, 10, 100", "z-index: 10", "Overlays above content"],
              ["flex-direction", "Flexbox", "Main axis direction", "row, column, row-reverse", "flex-direction: column", "Stack or line up items"],
              ["justify-content", "Flexbox", "Main axis alignment", "center, space-between, flex-start", "justify-content: space-between", "Navbars"],
              ["align-items", "Flexbox", "Cross axis alignment", "center, stretch, flex-end", "align-items: center", "Vertically center"],
              ["flex-wrap", "Flexbox", "Allow items to wrap", "nowrap, wrap", "flex-wrap: wrap", "Responsive rows"],
              ["gap", "Flexbox", "Space between items", "10px, 1rem 2rem", "gap: 12px", "Spacing in flex & grid"],
              ["flex", "Flexbox", "Item grow/shrink/basis", "1, 1 0 auto, none", "flex: 1", "Equal-width columns"],
              ["grid-template-columns", "Grid", "Column track sizes", "1fr 2fr, repeat(3, 1fr)", "grid-template-columns: repeat(auto-fit, minmax(240px, 1fr))", "Responsive grids"],
              ["grid-template-areas", "Grid", "Named layout regions", '"nav" "main"', 'grid-template-areas: "nav main"', "Page scaffolding"],
              ["grid-column / grid-row", "Grid", "Item placement", "span 2, 1 / 3", "grid-column: span 2", "Feature blocks"],
              ["place-items", "Grid", "Align items inside their cells", "center, start end", "place-items: center", "Center content"],
              ["transform", "Transform", "Move, scale, rotate, skew", "translate(), scale(), rotate()", "transform: translateY(-4px)", "Hover lifts, spins"],
              ["transform-origin", "Transform", "The point transforms happen around", "center, top left, 50% 50%", "transform-origin: left", "Rotating dials"],
              ["transition", "Transition", "Animate property changes", "property duration easing delay", "transition: transform .2s ease", "Smooth hovers"],
              ["animation", "Animation", "Keyframe animation shorthand", "name duration easing delay iteration", "animation: bounce 1s ease infinite", "Loading spinners"],
              ["@keyframes", "Animation", "Define the steps of an animation", "from/to, 0%..100%", "@keyframes spin { to { transform: rotate(360deg) } }", "Custom motion"],
              ["animation-fill-mode", "Animation", "State before and after the animation", "none, forwards, backwards, both", "animation: fade 1s both", "Keep the final state"],
              ["@media", "Responsive", "Apply styles by viewport condition", "(min-width: 768px)", "@media (max-width: 640px) { ... }", "Breakpoint layouts"],
              ["aspect-ratio", "Responsive", "Enforce a width/height ratio", "16 / 9, 1 / 1", "aspect-ratio: 16 / 9", "Video embeds, images"],
              ["overflow-x / overflow-y", "Overflow", "Horizontal / vertical overflow", "visible, hidden, scroll, auto", "overflow-x: auto", "Wide tables, galleries"],
              ["list-style", "Lists", "Bullets, numbers, position", "none, disc, decimal inside", "list-style: none", "Nav menus"],
              ["list-style-type", "Lists", "Marker shape", "disc, circle, square, decimal, none", "list-style-type: none", "Custom lists"],
              ["border-collapse", "Tables", "Collapse adjacent borders", "collapse, separate", "border-collapse: collapse", "Clean table borders"],
              ["border-spacing", "Tables", "Gap between separate borders", "0, 2px", "border-spacing: 0", "Spacing in tables"],
              ["appearance", "Forms", "Reset native widget styling", "auto, none", "appearance: none", "Style checkboxes, selects"],
              ["accent-color", "Forms", "Color of native form controls", "#2563eb", "accent-color: #2563eb", "Checkbox / radio color"],
              ["caret-color", "Forms", "Cursor color in inputs", "auto, #2563eb", "caret-color: #2563eb", "Brand input cursor"],
              ["resize", "Forms", "Allow the user to resize", "none, both, vertical", "resize: vertical", "Textareas"],
              ["object-fit", "Images", "How an image fits its box", "cover, contain, fill", "object-fit: cover", "Uniform thumbnails"],
              ["object-position", "Images", "Which part of the image shows", "center, top left", "object-position: center", "Cropped avatars"],
              ["filter", "Images", "Visual effects on the element", "blur(), grayscale(), brightness()", "filter: grayscale(1)", "Hover effects on photos"],
              ["--custom-property", "Variables", "Define a reusable value", "any CSS value", "--primary: #2563eb", "Themes, design tokens"],
              ["var()", "Variables", "Use a custom property", "--name, fallback", "color: var(--primary, #2563eb)", "Reuse tokens"],
            ]}
          />
        </SectionCard>

        <SectionCard title="Flexbox Cheat Sheet">
          <div className="grid gap-2 sm:grid-cols-2 text-sm">
            {[
              ["display: flex", "Activates flexbox"],
              ["flex-direction", "row | column | row-reverse | column-reverse"],
              ["justify-content", "flex-start | center | flex-end | space-between | space-evenly"],
              ["align-items", "flex-start | center | flex-end | stretch | baseline"],
              ["flex-wrap", "nowrap | wrap"],
              ["gap", "10px | 1rem 2rem"],
              ["flex (child)", "1 | 2 | auto | none"],
              ["align-self", "auto | flex-start | center | flex-end"],
            ].map(([prop, val]) => (
              <div key={prop} className="flex gap-2 rounded-lg bg-[var(--surface2)] p-2">
                <InlineCode>{prop}</InlineCode>
                <span className="text-[var(--muted)]">{val}</span>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard title="Grid Cheat Sheet">
          <div className="grid gap-2 sm:grid-cols-2 text-sm">
            {[
              ["display: grid", "Activates grid"],
              ["grid-template-columns", "1fr 2fr | repeat(3, 1fr) | auto"],
              ["grid-template-rows", "auto | 100px | 1fr"],
              ["gap", "10px | 5px 10px"],
              ["grid-column", "span 2 | 1 / 3"],
              ["grid-row", "span 2 | 1 / 3"],
              ["grid-area", "header | sidebar | main"],
              ["place-items", "center (align + justify)"],
            ].map(([prop, val]) => (
              <div key={prop} className="flex gap-2 rounded-lg bg-[var(--surface2)] p-2">
                <InlineCode>{prop}</InlineCode>
                <span className="text-[var(--muted)]">{val}</span>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard title="Transition & Animation Cheat Sheet">
          <div className="grid gap-2 sm:grid-cols-2 text-sm">
            {[
              ["transition", "property duration timing-function delay"],
              ["timing-function", "ease | linear | ease-in-out | cubic-bezier()"],
              ["animation", "name duration timing-function delay iteration direction fill-mode"],
              ["@keyframes", "from { } to { } | 0% { } 50% { } 100% { }"],
              ["transform", "translate() | rotate() | scale() | skew()"],
              ["transform-origin", "center | top left | 50% 50%"],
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
            <li>Keep these cheat sheets bookmarked for quick reference.</li>
            <li>Practice daily — CSS mastery comes from building, not memorizing.</li>
            <li>Congratulations on completing the CSS Master course! 🎉</li>
          </ul>
        </TipCard>
      </section>

      {/* Lesson 32: Guided Projects */}
      <section id="guided-projects" className="scroll-mt-20 py-8 border-t border-[var(--border)]">
        <LessonTag module="Projects & Practice" num={8} />
        <LessonHeading chapter="32" title="Guided Projects" />
        <LessonLead>
          Build real projects from simple to advanced. Guided Builds come with a
          reference solution &mdash; Challenge Tasks are for you to solve alone.
        </LessonLead>

        <GuidedProject
          num={1}
          title="Profile Card"
          difficulty="Simple"
          kind="guided"
          brief="Create a centered profile card with a cover image, overlapping avatar, name, role, bio, and social chips."
          requirements={[
            "Centered card with rounded corners and a soft shadow",
            "Cover image on top with a circular avatar overlapping the edge",
            "Name, role, short bio, and social media chips",
            "Nice spacing and a clean card layout",
          ]}
          skills={["Flexbox", "box-shadow", "border-radius", "object-fit"]}
          solution={{
            html: `<div class="card">
  <img src="https://picsum.photos/seed/jane/300/160" alt="Profile cover">
  <div class="avatar-wrap"><img src="https://picsum.photos/seed/avatar/80/80" alt="Avatar"></div>
  <h2>Jane Doe</h2>
  <p class="role">Frontend Developer</p>
  <p class="bio">I build clean, responsive web pages with HTML &amp; CSS.</p>
  <div class="socials"><span>Twitter</span><span>GitHub</span><span>LinkedIn</span></div>
</div>`,
            css: `* { box-sizing: border-box; margin: 0; padding: 0; }
body { font-family: system-ui, sans-serif; padding: 20px; background: #eef2fb; display: grid; place-items: center; min-height: 100vh; }
.card { background: #fff; border-radius: 16px; overflow: hidden; box-shadow: 0 10px 30px rgba(37, 99, 235, .12); max-width: 300px; text-align: center; }
.card > img { width: 100%; height: 130px; object-fit: cover; }
.avatar-wrap { margin-top: -40px; }
.avatar-wrap img { width: 80px; height: 80px; border-radius: 50%; border: 4px solid #fff; box-shadow: 0 4px 12px rgba(0, 0, 0, .12); }
h2 { margin-top: 10px; color: #1f2937; font-size: 1.25rem; }
.role { color: #2563eb; font-weight: 700; font-size: .85rem; margin: 4px 0; }
.bio { color: #6b7280; font-size: .85rem; padding: 0 20px; line-height: 1.5; }
.socials { display: flex; gap: 8px; justify-content: center; padding: 16px 0 20px; }
.socials span { background: #eef2ff; color: #4338ca; font-weight: 700; font-size: .7rem; padding: 6px 12px; border-radius: 999px; }`,
          }}
        />

        <GuidedProject
          num={2}
          title="Animated Pricing Card"
          difficulty="Easy"
          kind="guided"
          brief="Design a pricing card that lifts and glows on hover, with a floating 'Most Popular' badge and checkmarked features."
          requirements={[
            "Gradient 'Most Popular' badge floating above the card",
            "Hover effect: card lifts up with a glowing shadow",
            "Big price with a monthly label",
            "Feature list with checkmarks and a gradient CTA button",
          ]}
          skills={["Transitions", "Transform", "Gradients", "Pseudo-elements"]}
          solution={{
            html: `<div class="pricing">
  <div class="badge">Most Popular</div>
  <h2>Pro Plan</h2>
  <div class="price">$29<span>/month</span></div>
  <ul class="features">
    <li>Unlimited projects</li>
    <li>Priority support</li>
    <li>Advanced analytics</li>
  </ul>
  <button>Get Started</button>
</div>`,
            css: `* { box-sizing: border-box; margin: 0; padding: 0; }
body { font-family: system-ui, sans-serif; padding: 20px; background: #f3f5fb; display: grid; place-items: center; min-height: 100vh; }
.pricing { position: relative; background: #fff; width: 100%; max-width: 320px; border-radius: 18px; padding: 36px 28px; text-align: center; border: 2px solid #e0e7ff; transition: transform .25s, box-shadow .25s; }
.pricing:hover { transform: translateY(-6px); box-shadow: 0 16px 36px rgba(79, 70, 229, .18); }
.badge { position: absolute; top: -14px; left: 50%; transform: translateX(-50%); background: linear-gradient(135deg, #4f46e5, #7c3aed); color: #fff; font-size: .7rem; font-weight: 800; padding: 6px 14px; border-radius: 999px; }
h2 { color: #1f2937; }
.price { font-size: 2.6rem; font-weight: 900; color: #4f46e5; margin: 8px 0 16px; }
.price span { font-size: .9rem; font-weight: 600; color: #6b7280; }
.features { list-style: none; text-align: left; margin-bottom: 20px; }
.features li { padding: 6px 0 6px 26px; position: relative; color: #374151; font-size: .9rem; }
.features li::before { content: "\\2714"; position: absolute; left: 0; color: #059669; font-weight: 800; }
button { width: 100%; padding: 12px; border: none; border-radius: 10px; background: linear-gradient(135deg, #4f46e5, #7c3aed); color: #fff; font-size: .95rem; font-weight: 800; cursor: pointer; transition: filter .2s, transform .2s; }
button:hover { filter: brightness(1.1); transform: scale(1.02); }`,
          }}
        />

        <GuidedProject
          num={3}
          title="Responsive Navbar"
          difficulty="Intermediate"
          kind="challenge"
          brief="Build a top navigation bar with a logo and links that turns into a hamburger-style menu on small screens."
          requirements={[
            "Logo on the left, nav links on the right using Flexbox",
            "Sticky header using position: sticky",
            "Links highlight on hover",
            "On screens under 600px, hide the links and show a hamburger button (no JavaScript)",
          ]}
          skills={["Flexbox", "position: sticky", "Media Queries", "Checkbox Hack"]}
        />

        <GuidedProject
          num={4}
          title="Landing Page Hero"
          difficulty="Hard"
          kind="guided"
          brief="Create a dark, modern landing page hero with a responsive two-column layout: text and CTA on the left, colorful cards on the right."
          requirements={[
            "Sticky top nav bar with logo and links",
            "Two-column hero: headline + paragraph + CTA button",
            "Right side: 2×2 grid of gradient boxes with a drop shadow",
            "Collapse to a single centered column on small screens",
          ]}
          skills={["Grid", "Media Queries", "CSS Variables", "clamp()"]}
          solution={{
            html: `<header class="nav">
  <div class="logo">Brand</div>
  <ul>
    <li><a href="#">Home</a></li>
    <li><a href="#">Features</a></li>
    <li><a href="#">Pricing</a></li>
    <li><a href="#">Contact</a></li>
  </ul>
</header>
<section class="hero">
  <div class="hero-text">
    <h1>Build websites that work everywhere</h1>
    <p>Learn modern HTML &amp; CSS and make pages that look good on any screen.</p>
    <button>Start Learning</button>
  </div>
  <div class="hero-art">
    <div class="box a">HTML</div>
    <div class="box b">CSS</div>
    <div class="box c">Flexbox</div>
    <div class="box d">Grid</div>
  </div>
</section>`,
            css: `* { box-sizing: border-box; margin: 0; padding: 0; }
body { font-family: system-ui, sans-serif; background: #0f172a; color: #e2e8f0; min-height: 100vh; }
.nav { display: flex; align-items: center; justify-content: space-between; padding: 18px 6%; background: #1e293b; }
.logo { font-weight: 900; font-size: 1.2rem; color: #fff; }
.nav ul { list-style: none; display: flex; gap: 24px; }
.nav a { color: #cbd5e1; text-decoration: none; font-size: .9rem; }
.nav a:hover { color: #fff; }
.hero { display: grid; gap: 40px; align-items: center; padding: 60px 6%; grid-template-columns: 1.1fr .9fr; }
.hero-text h1 { font-size: clamp(1.8rem, 4vw, 3rem); color: #fff; line-height: 1.15; }
.hero-text p { color: #94a3b8; margin: 16px 0 24px; max-width: 40ch; line-height: 1.6; }
button { padding: 12px 26px; border: none; border-radius: 10px; background: linear-gradient(135deg, #6366f1, #a855f7); color: #fff; font-weight: 800; cursor: pointer; }
.hero-art { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
.box { display: grid; place-items: center; height: 110px; border-radius: 16px; font-weight: 800; font-size: 1.1rem; color: #fff; box-shadow: 0 10px 24px rgba(0, 0, 0, .35); }
.a { background: #ef4444; } .b { background: #3b82f6; }
.c { background: #10b981; } .d { background: #8b5cf6; }
@media (max-width: 640px) {
  .hero { grid-template-columns: 1fr; text-align: center; }
  .hero-text p { margin-inline: auto; }
  .nav ul { gap: 12px; }
}`,
          }}
        />

        <GuidedProject
          num={5}
          title="Responsive Dashboard"
          difficulty="Advanced"
          kind="challenge"
          brief="Build a full admin dashboard with a sidebar, stat cards, a chart area, and a recent-activity table that reorganizes on mobile."
          requirements={[
            "Sidebar with icons and labels (collapse on mobile)",
            "Row of stat cards that flow from 4 → 2 → 1 columns",
            "Main content area using CSS Grid areas",
            "A bar-chart style section built purely with CSS",
            "Fully responsive: desktop, tablet, and phone breakpoints",
          ]}
          skills={["Grid Areas", "Media Queries", "CSS Variables", "Transitions"]}
        />
      </section>

      {/* Lesson 33: Developer Showcase */}
      <section id="developer-showcase" className="scroll-mt-20 py-8 border-t border-[var(--border)]">
        <LessonTag module="Projects & Practice" num={8} />
        <LessonHeading chapter="33" title="Developer Showcase" />
        <LessonLead>
          Full projects built by the CodeCraft developer using only what you
          learned in this course. Study the code, copy it, and make it your own.
        </LessonLead>

        <DeveloperProject
          num={1}
          title="Personal Portfolio"
          description="A complete one-page portfolio with a sticky nav, hero section, projects grid, and footer. Fully responsive with a single media query."
          skills={["Grid", "Flexbox", "Media Queries", "Typography"]}
          difficulty="Beginner"
          learn={[
            "Sticky navigation with flexbox",
            "Hero grid with clamp() typography",
            "Responsive card grid (3 \u2192 1 columns)",
            "Hover transitions and shadows",
          ]}
          html={`<nav class="nav" id="top">
  <span class="logo">DK<span>.</span></span>
  <ul>
    <li><a href="#top">Home</a></li>
    <li><a href="#about">About</a></li>
    <li><a href="#projects">Projects</a></li>
    <li><a href="#contact">Contact</a></li>
  </ul>
</nav>
<section class="hero" id="about">
  <div class="hero-text">
    <h1>Hi, I'm Deepak Khanal</h1>
    <p>I build clean, accessible web pages with HTML &amp; CSS. Based in Birtamode, Jhapa, Nepal.</p>
    <a class="cta" href="#projects">View My Work</a>
  </div>
  <img src="https://picsum.photos/seed/portrait/320/360" alt="Developer portrait">
</section>
<section class="projects" id="projects">
  <h2>Projects</h2>
  <div class="grid">
    <div class="card"><img src="https://picsum.photos/seed/one/400/240" alt="Weather app"><h3>Weather App</h3></div>
    <div class="card"><img src="https://picsum.photos/seed/two/400/240" alt="Pricing page"><h3>Pricing Page</h3></div>
    <div class="card"><img src="https://picsum.photos/seed/three/400/240" alt="Dashboard"><h3>Dashboard</h3></div>
  </div>
</section>
<footer id="contact">&copy; 2026 Deepak Khanal. Built with HTML &amp; CSS.</footer>`}
          css={`* { box-sizing: border-box; margin: 0; padding: 0; }
body { font-family: system-ui, sans-serif; color: #1f2937; background: #fff; }
.nav { display: flex; align-items: center; justify-content: space-between; padding: 16px 6%; border-bottom: 1px solid #eee; }
.logo { font-weight: 900; font-size: 1.3rem; }
.logo span { color: #2563eb; }
.nav ul { list-style: none; display: flex; gap: 22px; }
.nav a { color: #6b7280; text-decoration: none; font-size: .9rem; }
.nav a:hover { color: #2563eb; }
.hero { display: grid; grid-template-columns: 1.1fr .9fr; gap: 40px; align-items: center; padding: 70px 6%; }
.hero-text h1 { font-size: clamp(1.9rem, 4vw, 3rem); line-height: 1.1; }
.hero-text p { color: #6b7280; margin: 16px 0 28px; max-width: 40ch; line-height: 1.6; }
.cta { display: inline-block; padding: 12px 26px; border-radius: 10px; background: #2563eb; color: #fff; text-decoration: none; font-weight: 800; transition: background .2s, transform .2s; }
.cta:hover { background: #1d4ed8; transform: translateY(-2px); }
.hero img { border-radius: 20px; box-shadow: 0 20px 40px rgba(37, 99, 235, .15); }
.projects { padding: 40px 6% 70px; }
.projects h2 { margin-bottom: 24px; }
.grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
.card { border-radius: 16px; overflow: hidden; box-shadow: 0 8px 24px rgba(0, 0, 0, .08); }
.card img { width: 100%; height: 160px; object-fit: cover; }
.card h3 { padding: 14px 16px; font-size: 1rem; }
footer { padding: 22px 6%; text-align: center; color: #9ca3af; font-size: .85rem; border-top: 1px solid #eee; }
@media (max-width: 720px) {
  .hero { grid-template-columns: 1fr; text-align: center; }
  .hero-text p { margin-inline: auto; }
  .grid { grid-template-columns: 1fr; }
}`}
        />

        <DeveloperProject
          num={2}
          title="Glassmorphism Dashboard"
          description="A modern dark dashboard with glassmorphism stat cards, a CSS bar chart, and animated progress rings."
          skills={["backdrop-filter", "Gradients", "@keyframes", "Grid"]}
          difficulty="Advanced"
          learn={[
            "backdrop-filter with translucent cards",
            "Keyframe grow animation",
            "conic-gradient progress ring",
            "Grid layout with column spans",
          ]}
          html={`<div class="dashboard">
  <div class="stat card">
    <span class="label">Revenue</span>
    <span class="value">$48.2k</span>
    <span class="trend up">&uarr; 12%</span>
  </div>
  <div class="stat card">
    <span class="label">Users</span>
    <span class="value">2,480</span>
    <span class="trend up">&uarr; 8%</span>
  </div>
  <div class="stat card">
    <span class="label">Bounce</span>
    <span class="value">31%</span>
    <span class="trend down">&darr; 3%</span>
  </div>
  <div class="chart card">
    <h3>Weekly Activity</h3>
    <div class="bars">
      <div class="bar" style="--h: 40%"></div>
      <div class="bar" style="--h: 65%"></div>
      <div class="bar" style="--h: 50%"></div>
      <div class="bar" style="--h: 80%"></div>
      <div class="bar" style="--h: 60%"></div>
      <div class="bar" style="--h: 95%"></div>
      <div class="bar" style="--h: 75%"></div>
    </div>
  </div>
  <div class="ring card">
    <h3>Completion</h3>
    <div class="ring-visual"><span>82%</span></div>
  </div>
</div>`}
          css={`* { box-sizing: border-box; margin: 0; padding: 0; }
body { font-family: system-ui, sans-serif; padding: 20px; min-height: 100vh; display: grid; place-items: center; background: linear-gradient(135deg, #0f172a, #1e1b4b, #172554); }
.dashboard { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; width: 100%; max-width: 640px; }
.card { background: rgba(255, 255, 255, .08); border: 1px solid rgba(255, 255, 255, .12); border-radius: 16px; padding: 18px; backdrop-filter: blur(12px); }
.stat .label { display: block; color: #94a3b8; font-size: .75rem; font-weight: 700; text-transform: uppercase; letter-spacing: .08em; }
.stat .value { display: block; color: #fff; font-size: 1.5rem; font-weight: 900; margin: 6px 0; }
.trend { font-size: .75rem; font-weight: 800; }
.trend.up { color: #34d399; } .trend.down { color: #f87171; }
.chart { grid-column: span 2; }
.chart h3, .ring h3 { color: #e2e8f0; font-size: .85rem; margin-bottom: 12px; }
.bars { display: flex; align-items: flex-end; gap: 10px; height: 110px; }
.bar { flex: 1; border-radius: 6px 6px 0 0; background: linear-gradient(180deg, #818cf8, #4f46e5); height: var(--h); animation: grow .8s ease both; transform-origin: bottom; }
@keyframes grow { from { transform: scaleY(0); } to { transform: scaleY(1); } }
.ring-visual { width: 84px; height: 84px; border-radius: 50%; display: grid; place-items: center; color: #fff; font-weight: 800; background: conic-gradient(#34d399 0 82%, rgba(255, 255, 255, .12) 82% 100%); }
.ring-visual span { width: 60px; height: 60px; border-radius: 50%; display: grid; place-items: center; background: #0f172a; }
@media (max-width: 560px) {
  .dashboard { grid-template-columns: 1fr; }
          .chart { grid-column: span 1; }
        }`}
        />

        <DeveloperProject
          num={3}
          title="Landing Page"
          description="A complete SaaS landing page with a sticky nav, hero with gradient headline, feature cards, a highlighted pricing table, and a contact form. Every link navigates inside the demo."
          skills={["Sticky Nav", "Grid", "Gradients", "Media Queries"]}
          difficulty="Intermediate"
          learn={[
            "Sticky header with in-page anchors",
            "Gradient headline text",
            "Feature cards and featured pricing plan",
            "Mobile-first media queries",
          ]}
          html={`<header class="site-header">
  <nav class="nav">
    <a href="#demo-home" class="logo">Nexora<span>.</span></a>
    <ul class="nav-links">
      <li><a href="#demo-home">Home</a></li>
      <li><a href="#demo-features">Features</a></li>
      <li><a href="#demo-pricing">Pricing</a></li>
      <li><a href="#demo-contact">Contact</a></li>
    </ul>
    <a href="#demo-pricing" class="btn btn-primary nav-cta">Get Started</a>
  </nav>
</header>
<main>
  <section class="hero" id="demo-home">
    <div class="hero-copy">
      <span class="eyebrow">For small teams</span>
      <h1>Websites that work on <span class="grad">every device</span></h1>
      <p>A simple starting point for a responsive marketing site &mdash; plain HTML &amp; CSS, no frameworks.</p>
      <div class="hero-actions">
        <a href="#demo-pricing" class="btn btn-primary">Start Free Trial</a>
        <a href="#demo-features" class="btn btn-ghost">See Features</a>
      </div>
    </div>
    <div class="hero-art" aria-hidden="true">
      <div class="tile tile-1"></div>
      <div class="tile tile-2"></div>
      <div class="tile tile-3"></div>
    </div>
  </section>

  <section class="features" id="demo-features">
    <h2>Three features, no fluff</h2>
    <p class="section-lead">The basics, done well.</p>
    <div class="feature-grid">
      <article class="feature">
        <span class="icon">&#9889;</span>
        <h3>Fast</h3>
        <p>One stylesheet keeps the page small and quick to load.</p>
      </article>
      <article class="feature">
        <span class="icon">&#128737;</span>
        <h3>Safe defaults</h3>
        <p>Plain HTML and CSS with no third-party scripts.</p>
      </article>
      <article class="feature">
        <span class="icon">&#127912;</span>
        <h3>Full control</h3>
        <p>No framework, no lock-in &mdash; just the CSS you write.</p>
      </article>
    </div>
  </section>

  <section class="pricing" id="demo-pricing">
    <h2>Simple pricing</h2>
    <p class="section-lead">Start free. Upgrade when you grow.</p>
    <div class="plans">
      <article class="plan">
        <h3>Starter</h3>
        <p class="price">$0<span>/mo</span></p>
        <ul>
          <li>1 website</li>
          <li>Community support</li>
          <li>Nexora subdomain</li>
        </ul>
        <a href="#demo-contact" class="btn btn-outline">Choose Starter</a>
      </article>
      <article class="plan featured">
        <span class="badge">Most Popular</span>
        <h3>Pro</h3>
        <p class="price">$19<span>/mo</span></p>
        <ul>
          <li>Unlimited websites</li>
          <li>Priority support</li>
          <li>Custom domains</li>
        </ul>
        <a href="#demo-contact" class="btn btn-primary">Choose Pro</a>
      </article>
      <article class="plan">
        <h3>Team</h3>
        <p class="price">$49<span>/mo</span></p>
        <ul>
          <li>Everything in Pro</li>
          <li>Team collaboration</li>
          <li>Analytics dashboard</li>
        </ul>
        <a href="#demo-contact" class="btn btn-outline">Choose Team</a>
      </article>
    </div>
  </section>

  <section class="contact" id="demo-contact">
    <h2>Talk to us</h2>
    <p class="section-lead">Questions? We reply within a day.</p>
    <form class="contact-form">
      <label for="demo-c-name">Name</label>
      <input id="demo-c-name" type="text" placeholder="Jane Doe" required>
      <label for="demo-c-email">Email</label>
      <input id="demo-c-email" type="email" placeholder="jane@example.com" required>
      <label for="demo-c-msg">Message</label>
      <textarea id="demo-c-msg" rows="4" placeholder="Tell us about your project..."></textarea>
      <button type="submit" class="btn btn-primary">Send Message</button>
    </form>
  </section>
</main>
<footer class="site-footer">
  <p>&copy; 2026 Nexora. Landing page demo built with HTML &amp; CSS.</p>
</footer>`}
          css={`* { box-sizing: border-box; margin: 0; padding: 0; }
body { font-family: system-ui, sans-serif; color: #0f172a; background: #f8fafc; }
.site-header { position: sticky; top: 0; z-index: 10; background: rgba(255,255,255,.92); backdrop-filter: blur(8px); border-bottom: 1px solid #e2e8f0; }
.nav { max-width: 1080px; margin: 0 auto; display: flex; align-items: center; gap: 24px; padding: 16px 24px; }
.logo { font-size: 1.25rem; font-weight: 900; color: #0f172a; text-decoration: none; }
.logo span { color: #6366f1; }
.nav-links { list-style: none; display: flex; gap: 22px; margin: 0 auto; }
.nav-links a { color: #475569; text-decoration: none; font-weight: 600; font-size: .9rem; }
.nav-links a:hover { color: #4f46e5; }
.btn { display: inline-block; padding: 11px 22px; border-radius: 10px; font-weight: 700; font-size: .9rem; text-decoration: none; border: 2px solid transparent; cursor: pointer; transition: transform .15s, box-shadow .15s, background .2s; }
.btn:hover { transform: translateY(-2px); }
.btn-primary { background: linear-gradient(135deg, #6366f1, #8b5cf6); color: #fff; box-shadow: 0 6px 18px rgba(99,102,241,.35); }
.btn-primary:hover { box-shadow: 0 10px 24px rgba(99,102,241,.45); }
.btn-outline { border-color: #c7d2fe; color: #4f46e5; background: #fff; }
.btn-outline:hover { background: #eef2ff; }
.btn-ghost { color: #475569; }
.btn-ghost:hover { background: #f1f5f9; color: #0f172a; }
.nav-cta { padding: 8px 16px; font-size: .8rem; }
main section { scroll-margin-top: 72px; }
.hero { max-width: 1080px; margin: 0 auto; padding: 72px 24px; display: grid; grid-template-columns: 1.1fr .9fr; gap: 40px; align-items: center; }
.eyebrow { display: inline-block; font-size: .75rem; font-weight: 800; letter-spacing: .12em; text-transform: uppercase; color: #6366f1; background: #eef2ff; padding: 6px 14px; border-radius: 999px; }
.hero h1 { font-size: clamp(2rem, 4.5vw, 3.2rem); line-height: 1.1; margin: 16px 0 14px; }
.grad { background: linear-gradient(90deg, #6366f1, #a855f7); -webkit-background-clip: text; background-clip: text; color: transparent; }
.hero p { color: #64748b; max-width: 46ch; line-height: 1.7; margin-bottom: 26px; }
.hero-actions { display: flex; gap: 12px; flex-wrap: wrap; }
.hero-art { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
.tile { height: 130px; border-radius: 18px; box-shadow: 0 18px 40px rgba(15,23,42,.14); }
.tile-1 { background: linear-gradient(135deg, #6366f1, #4338ca); }
.tile-2 { background: linear-gradient(135deg, #38bdf8, #6366f1); margin-top: 24px; }
.tile-3 { background: linear-gradient(135deg, #f472b6, #a855f7); }
.features { background: #fff; border-top: 1px solid #e2e8f0; border-bottom: 1px solid #e2e8f0; padding: 64px 24px; }
.features, .pricing, .contact { text-align: center; }
h2 { font-size: clamp(1.5rem, 3vw, 2rem); }
.section-lead { color: #64748b; margin: 8px 0 32px; }
.feature-grid { max-width: 1080px; margin: 0 auto; display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
.feature { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 16px; padding: 26px; text-align: left; transition: transform .2s, box-shadow .2s; }
.feature:hover { transform: translateY(-4px); box-shadow: 0 14px 30px rgba(15,23,42,.08); }
.icon { font-size: 1.6rem; }
.feature h3 { margin: 10px 0 6px; }
.feature p { color: #64748b; font-size: .9rem; line-height: 1.6; }
.pricing { padding: 64px 24px; }
.plans { max-width: 1080px; margin: 0 auto; display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; align-items: stretch; }
.plan { position: relative; background: #fff; border: 1px solid #e2e8f0; border-radius: 18px; padding: 30px 26px; display: flex; flex-direction: column; }
.plan.featured { border-color: #6366f1; box-shadow: 0 18px 40px rgba(99,102,241,.18); transform: scale(1.03); }
.badge { position: absolute; top: -13px; left: 50%; transform: translateX(-50%); background: linear-gradient(135deg, #6366f1, #8b5cf6); color: #fff; font-size: .7rem; font-weight: 800; padding: 6px 14px; border-radius: 999px; white-space: nowrap; }
.price { font-size: 2.4rem; font-weight: 900; margin: 10px 0 6px; }
.price span { font-size: .9rem; font-weight: 600; color: #94a3b8; }
.plan ul { list-style: none; margin: 14px 0 24px; text-align: left; }
.plan li { padding: 6px 0 6px 26px; position: relative; color: #475569; font-size: .9rem; }
.plan li::before { content: "\\2713"; position: absolute; left: 0; color: #10b981; font-weight: 800; }
.plan .btn { margin-top: auto; }
.contact { background: #fff; border-top: 1px solid #e2e8f0; padding: 64px 24px; }
.contact-form { max-width: 460px; margin: 0 auto; text-align: left; display: grid; gap: 14px; }
.contact-form label { font-weight: 700; font-size: .85rem; }
.contact-form input, .contact-form textarea { padding: 12px 14px; border: 2px solid #e2e8f0; border-radius: 10px; font-size: .95rem; font-family: inherit; width: 100%; }
.contact-form input:focus, .contact-form textarea:focus { outline: none; border-color: #6366f1; box-shadow: 0 0 0 3px #eef2ff; }
.contact-form textarea { resize: vertical; }
.site-footer { padding: 22px 24px; text-align: center; color: #94a3b8; font-size: .85rem; }
@media (max-width: 760px) {
  .hero { grid-template-columns: 1fr; padding: 48px 24px; text-align: center; }
  .hero p { margin-inline: auto; }
  .hero-actions { justify-content: center; }
  .feature-grid { grid-template-columns: 1fr; }
  .plans { grid-template-columns: 1fr; }
  .plan.featured { transform: none; }
  .nav-links { gap: 14px; }
  .nav-cta { display: none; }
}`}
        />

        <DeveloperProject
          num={4}
          title="Product Card"
          description="A mini storefront with a featured strip and a responsive grid of product cards. Each card has an image, rating, price, and an Add to Cart button that toggles to 'Added' using only CSS."
          skills={["Card Layout", "Checkbox Hack", "object-fit", "Auto-fill Grid"]}
          difficulty="Beginner"
          learn={[
            "auto-fill / minmax product grid",
            "object-fit image thumbnails",
            "Checkbox hack Add to Cart toggle",
            "Hover lift with transform and shadow",
          ]}
          html={`<header class="site-header">
  <nav class="nav">
    <a href="#top" class="brand">Trendly<span>.</span></a>
    <ul>
      <li><a href="#top">Home</a></li>
      <li><a href="#shop">Shop</a></li>
      <li><a href="#about">About</a></li>
      <li><a href="#contact">Contact</a></li>
    </ul>
  </nav>
</header>
<main id="top">
  <section class="strip">
    <h1>Fresh drops, every week</h1>
    <p>Hand-picked products with free shipping on orders over $50.</p>
  </section>

  <section class="shop" id="shop">
    <h2>Best Sellers</h2>
    <div class="grid">
      <article class="card">
        <div class="thumb">
          <img src="https://picsum.photos/seed/headset/400/260" alt="Wireless headphones">
          <span class="tag">Hot</span>
        </div>
        <div class="info">
          <h3>Wireless Headphones</h3>
          <div class="rating"><span class="stars" aria-hidden="true">&#9733;&#9733;&#9733;&#9733;&#9733;</span> <span>4.9</span></div>
          <p>Deep bass, 30-hour battery and active noise cancelling.</p>
          <div class="buy">
            <span class="price">$89.00</span>
            <input type="checkbox" id="cart-1" class="cart-toggle">
            <label for="cart-1" class="btn add" aria-label="Add wireless headphones to cart"></label>
          </div>
        </div>
      </article>

      <article class="card">
        <div class="thumb">
          <img src="https://picsum.photos/seed/watch/400/260" alt="Smartwatch">
          <span class="tag">New</span>
        </div>
        <div class="info">
          <h3>Smartwatch Pro</h3>
          <div class="rating"><span class="stars" aria-hidden="true">&#9733;&#9733;&#9733;&#9733;&#9734;</span> <span>4.6</span></div>
          <p>Heart-rate tracking, GPS and a 7-day battery life.</p>
          <div class="buy">
            <span class="price">$199.00</span>
            <input type="checkbox" id="cart-2" class="cart-toggle">
            <label for="cart-2" class="btn add" aria-label="Add smartwatch to cart"></label>
          </div>
        </div>
      </article>

      <article class="card">
        <div class="thumb">
          <img src="https://picsum.photos/seed/sneaker/400/260" alt="Running sneakers">
          <span class="tag">Sale</span>
        </div>
        <div class="info">
          <h3>Flex Runner</h3>
          <div class="rating"><span class="stars" aria-hidden="true">&#9733;&#9733;&#9733;&#9733;&#9733;</span> <span>4.8</span></div>
          <p>Lightweight knit upper with responsive cushioning.</p>
          <div class="buy">
            <span class="price">$79.00</span>
            <input type="checkbox" id="cart-3" class="cart-toggle">
            <label for="cart-3" class="btn add" aria-label="Add running sneakers to cart"></label>
          </div>
        </div>
      </article>

      <article class="card">
        <div class="thumb">
          <img src="https://picsum.photos/seed/bag/400/260" alt="Laptop backpack">
        </div>
        <div class="info">
          <h3>Urban Backpack</h3>
          <div class="rating"><span class="stars" aria-hidden="true">&#9733;&#9733;&#9733;&#9733;&#9734;</span> <span>4.5</span></div>
          <p>Water-resistant with a padded 16-inch laptop sleeve.</p>
          <div class="buy">
            <span class="price">$59.00</span>
            <input type="checkbox" id="cart-4" class="cart-toggle">
            <label for="cart-4" class="btn add" aria-label="Add laptop backpack to cart"></label>
          </div>
        </div>
      </article>
    </div>
  </section>

  <section class="about" id="about">
    <h2>About Trendly</h2>
    <p>Trendly is a demo storefront built to practice product-card layouts with pure HTML &amp; CSS. Every card adapts from four columns on desktop down to one on mobile.</p>
  </section>

  <section class="contact" id="contact">
    <h2>Need help?</h2>
    <p>Browse the <a href="#shop">catalog</a> or read our <a href="#about">about page</a> for more info.</p>
  </section>
</main>
<footer>&copy; 2026 Trendly &middot; Product card demo</footer>`}
          css={`* { box-sizing: border-box; margin: 0; padding: 0; }
body { font-family: system-ui, sans-serif; color: #0f172a; background: #f8fafc; }
.site-header { position: sticky; top: 0; z-index: 10; background: #fff; border-bottom: 1px solid #e2e8f0; }
.nav { max-width: 1100px; margin: 0 auto; display: flex; align-items: center; gap: 24px; padding: 16px 24px; }
.brand { font-size: 1.3rem; font-weight: 900; color: #0f172a; text-decoration: none; }
.brand span { color: #4f46e5; }
.nav ul { list-style: none; display: flex; gap: 22px; margin: 0 auto; }
.nav a { color: #475569; text-decoration: none; font-weight: 600; font-size: .9rem; }
.nav a:hover { color: #4f46e5; }
.strip { background: linear-gradient(135deg, #eef2ff, #fdf4ff); padding: 48px 24px; text-align: center; }
.shop, .about, .contact { scroll-margin-top: 72px; }
.strip h1 { font-size: clamp(1.6rem, 3.5vw, 2.4rem); }
.strip p { color: #64748b; margin-top: 8px; }
.shop { max-width: 1100px; margin: 0 auto; padding: 48px 24px; }
.shop h2 { margin-bottom: 24px; }
.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(235px, 1fr)); gap: 22px; }
.card { background: #fff; border: 1px solid #e2e8f0; border-radius: 16px; overflow: hidden; transition: transform .2s, box-shadow .2s; }
.card:hover { transform: translateY(-4px); box-shadow: 0 16px 32px rgba(15,23,42,.1); }
.thumb { position: relative; }
.thumb img { width: 100%; height: 180px; object-fit: cover; display: block; }
.tag { position: absolute; top: 12px; left: 12px; background: #4f46e5; color: #fff; font-size: .7rem; font-weight: 800; padding: 4px 10px; border-radius: 999px; }
.card:nth-child(3) .tag { background: #ea580c; }
.info { padding: 18px; }
.info h3 { font-size: 1.05rem; }
.rating { display: flex; align-items: center; gap: 6px; color: #64748b; font-size: .8rem; margin: 6px 0; }
.stars { color: #f59e0b; letter-spacing: 1px; }
.info p { color: #64748b; font-size: .85rem; line-height: 1.5; min-height: 2.6em; }
.buy { display: flex; align-items: center; gap: 10px; margin-top: 14px; }
.price { font-size: 1.15rem; font-weight: 900; margin-right: auto; }
.cart-toggle { position: absolute; opacity: 0; pointer-events: none; }
.btn { display: inline-block; padding: 10px 16px; border-radius: 10px; font-weight: 700; font-size: .82rem; text-decoration: none; border: 2px solid #4f46e5; color: #4f46e5; background: #fff; cursor: pointer; transition: background .2s, color .2s, transform .15s; user-select: none; }
.btn:hover { background: #eef2ff; transform: translateY(-2px); }
.add { flex: 1; text-align: center; }
.add::after { content: "Add to Cart"; }
.cart-toggle:checked + .add { background: #10b981; border-color: #10b981; color: #fff; }
.cart-toggle:checked + .add::after { content: "Added \\2713"; }
.about, .contact { max-width: 1100px; margin: 0 auto; padding: 32px 24px 8px; }
.about h2, .contact h2 { margin-bottom: 10px; }
.about p, .contact p { color: #64748b; line-height: 1.6; }
.contact a { color: #4f46e5; font-weight: 700; }
footer { text-align: center; padding: 32px 24px; color: #94a3b8; font-size: .85rem; }
@media (max-width: 640px) {
  .nav ul { gap: 12px; }
  .grid { grid-template-columns: 1fr; }
}`}
        />

        <DeveloperProject
          num={5}
          title="Pricing Page"
          description="A dedicated pricing site with a monthly/yearly billing toggle, three feature-comparison plans, and an FAQ accordion built entirely with CSS and semantic HTML."
          skills={["Checkbox Hack", ":has()", "details/summary", "Grid"]}
          difficulty="Intermediate"
          learn={[
            "Checkbox billing toggle with :has()",
            "details/summary FAQ accordion",
            "Featured plan emphasis",
            "Price switching without JavaScript",
          ]}
          html={`<header class="site-header">
  <nav class="nav">
    <a href="#top" class="brand">Pricely<span>.</span></a>
    <ul>
      <li><a href="#top">Home</a></li>
      <li><a href="#plans">Pricing</a></li>
      <li><a href="#faq">FAQ</a></li>
      <li><a href="#contact">Contact</a></li>
    </ul>
  </nav>
</header>
<main id="top">
  <input type="checkbox" id="billing" class="billing-toggle" aria-label="Toggle between monthly and yearly billing">

  <section class="intro">
    <span class="eyebrow">Pricing</span>
    <h1>Plans that scale with you</h1>
    <p>No hidden fees. Upgrade or cancel anytime.</p>
    <div class="billing">
      <span>Monthly</span>
      <label for="billing" class="switch" aria-hidden="true"></label>
      <span>Yearly <b>-20%</b></span>
    </div>
  </section>

  <section class="plans" id="plans">
    <article class="plan">
      <h3>Starter</h3>
      <p class="price"><span class="month">$9</span><span class="year">$7</span><small>/mo</small></p>
      <ul>
        <li>Up to 3 projects</li>
        <li>1 GB storage</li>
        <li>Community support</li>
      </ul>
      <a href="#contact" class="btn btn-outline">Start Free</a>
    </article>
    <article class="plan featured">
      <span class="badge">Best Value</span>
      <h3>Pro</h3>
      <p class="price"><span class="month">$29</span><span class="year">$23</span><small>/mo</small></p>
      <ul>
        <li>Unlimited projects</li>
        <li>50 GB storage</li>
        <li>Priority support</li>
      </ul>
      <a href="#contact" class="btn btn-primary">Choose Pro</a>
    </article>
    <article class="plan">
      <h3>Team</h3>
      <p class="price"><span class="month">$79</span><span class="year">$63</span><small>/mo</small></p>
      <ul>
        <li>Everything in Pro</li>
        <li>500 GB storage</li>
        <li>SSO &amp; analytics</li>
      </ul>
      <a href="#contact" class="btn btn-outline">Contact Sales</a>
    </article>
  </section>

  <section class="faq" id="faq">
    <h2>Frequently asked</h2>
    <details>
      <summary>Can I change plans later?</summary>
      <p>Yes &mdash; upgrade or downgrade anytime, billed pro-rata.</p>
    </details>
    <details>
      <summary>Is there a free trial?</summary>
      <p>Every paid plan starts with a 14-day free trial. No card required.</p>
    </details>
    <details>
      <summary>What payment methods do you accept?</summary>
      <p>Cards, PayPal and bank transfer for annual plans.</p>
    </details>
  </section>

  <section class="cta" id="contact">
    <h2>Ready to get started?</h2>
    <a href="#plans" class="btn btn-primary btn-lg">View Plans</a>
  </section>
</main>
<footer>&copy; 2026 Pricely &middot; Pricing page demo</footer>`}
          css={`* { box-sizing: border-box; margin: 0; padding: 0; }
body { font-family: system-ui, sans-serif; color: #0f172a; background: #f8fafc; }
.site-header { position: sticky; top: 0; z-index: 10; background: rgba(255,255,255,.92); backdrop-filter: blur(8px); border-bottom: 1px solid #e2e8f0; }
.nav { max-width: 1080px; margin: 0 auto; display: flex; align-items: center; gap: 24px; padding: 16px 24px; }
.brand { font-size: 1.3rem; font-weight: 900; color: #0f172a; text-decoration: none; }
.brand span { color: #0ea5e9; }
.nav ul { list-style: none; display: flex; gap: 22px; margin: 0 auto; }
.nav a { color: #475569; text-decoration: none; font-weight: 600; font-size: .9rem; }
.nav a:hover { color: #0ea5e9; }
.billing-toggle { position: absolute; opacity: 0; pointer-events: none; }
main section { scroll-margin-top: 72px; }
.intro { max-width: 720px; margin: 0 auto; padding: 56px 24px 12px; text-align: center; }
.eyebrow { display: inline-block; font-size: .75rem; font-weight: 800; letter-spacing: .12em; text-transform: uppercase; color: #0ea5e9; background: #e0f2fe; padding: 6px 14px; border-radius: 999px; }
.intro h1 { font-size: clamp(1.8rem, 4vw, 2.6rem); margin: 16px 0 8px; }
.intro > p { color: #64748b; }
.billing { display: inline-flex; align-items: center; gap: 12px; margin-top: 24px; font-weight: 700; font-size: .9rem; }
.billing b { color: #059669; font-size: .75rem; }
.switch { position: relative; width: 46px; height: 26px; border-radius: 999px; background: #e2e8f0; cursor: pointer; transition: background .2s; }
.switch::after { content: ""; position: absolute; top: 3px; left: 3px; width: 20px; height: 20px; border-radius: 50%; background: #fff; box-shadow: 0 1px 3px rgba(0,0,0,.25); transition: transform .2s; }
main:has(#billing:checked) .switch { background: #0ea5e9; }
main:has(#billing:checked) .switch::after { transform: translateX(20px); }
.plans { max-width: 1080px; margin: 32px auto 0; padding: 0 24px; display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; align-items: stretch; }
.plan { position: relative; background: #fff; border: 1px solid #e2e8f0; border-radius: 18px; padding: 30px 26px; display: flex; flex-direction: column; transition: transform .2s, box-shadow .2s; }
.plan:hover { transform: translateY(-4px); box-shadow: 0 14px 30px rgba(15,23,42,.08); }
.plan.featured { border-color: #0ea5e9; box-shadow: 0 18px 40px rgba(14,165,233,.18); }
.badge { position: absolute; top: -13px; left: 50%; transform: translateX(-50%); background: linear-gradient(135deg, #0ea5e9, #6366f1); color: #fff; font-size: .7rem; font-weight: 800; padding: 6px 14px; border-radius: 999px; white-space: nowrap; }
.price { font-size: 2.6rem; font-weight: 900; margin: 10px 0 4px; }
.price small { font-size: .95rem; font-weight: 600; color: #94a3b8; }
.price .year { display: none; }
#billing:checked ~ .plans .month { display: none; }
#billing:checked ~ .plans .year { display: inline; }
.plan ul { list-style: none; margin: 14px 0 24px; text-align: left; }
.plan li { padding: 6px 0 6px 26px; position: relative; color: #475569; font-size: .9rem; }
.plan li::before { content: "\\2713"; position: absolute; left: 0; color: #10b981; font-weight: 800; }
.btn { display: inline-block; padding: 11px 20px; border-radius: 10px; font-weight: 700; font-size: .9rem; text-decoration: none; border: 2px solid transparent; cursor: pointer; transition: transform .15s, box-shadow .15s, background .2s; margin-top: auto; text-align: center; }
.btn:hover { transform: translateY(-2px); }
.btn-primary { background: linear-gradient(135deg, #0ea5e9, #6366f1); color: #fff; box-shadow: 0 6px 18px rgba(14,165,233,.35); }
.btn-outline { border-color: #bae6fd; color: #0284c7; background: #fff; }
.btn-outline:hover { background: #e0f2fe; }
.btn-lg { padding: 14px 32px; font-size: 1rem; }
.faq { max-width: 720px; margin: 56px auto 0; padding: 0 24px; text-align: center; }
.faq details { text-align: left; border: 1px solid #e2e8f0; border-radius: 12px; margin-top: 12px; background: #fff; }
.faq summary { cursor: pointer; padding: 16px 18px; font-weight: 700; list-style: none; }
.faq summary::after { content: "+"; float: right; color: #0ea5e9; font-size: 1.2rem; }
.faq details[open] summary::after { content: "\\2212"; }
.faq p { padding: 0 18px 16px; color: #64748b; font-size: .9rem; }
.cta { max-width: 720px; margin: 56px auto 0; padding: 48px 24px; text-align: center; background: linear-gradient(135deg, #e0f2fe, #eef2ff); border-radius: 20px; }
.cta h2 { margin-bottom: 18px; }
footer { text-align: center; padding: 32px 24px; color: #94a3b8; font-size: .85rem; }
@media (max-width: 760px) {
  .plans { grid-template-columns: 1fr; }
  .nav ul { gap: 12px; }
}`}
        />

        <DeveloperProject
          num={6}
          title="Resume"
          description="A personal resume site with an about profile, a work-experience timeline, animated skill bars, education, and call-to-action buttons — all responsive and easy to read."
          skills={["Timeline Layout", "Skill Bars", "Flexbox", "Typography"]}
          difficulty="Beginner"
          learn={[
            "Profile grid with avatar",
            "Timeline with pseudo-element dots",
            "Animated skill bars",
            "Section header underline accents",
          ]}
          html={`<header class="site-header">
  <nav class="nav">
    <a href="#top" class="brand">DK<span>.</span></a>
    <ul>
      <li><a href="#about">About</a></li>
      <li><a href="#experience">Experience</a></li>
      <li><a href="#skills">Skills</a></li>
      <li><a href="#education">Education</a></li>
      <li><a href="#contact">Contact</a></li>
    </ul>
  </nav>
</header>
<main id="top">
  <section class="profile" id="about">
    <img src="https://picsum.photos/seed/avatar/120/120" alt="Portrait of Deepak Khanal">
    <div class="profile-text">
      <h1>Deepak Khanal</h1>
      <p class="role">Frontend Student</p>
      <p class="bio">Learning HTML &amp; CSS by building real projects, one at a time.</p>
      <div class="chips">
        <span class="chip">Birtamode, Jhapa, Nepal</span>
        <span class="chip">Gomendra Multiple College</span>
        <span class="chip">hello@example.com</span>
      </div>
    </div>
  </section>

  <section class="exp" id="experience">
    <h2>Experience</h2>
    <div class="timeline">
      <article class="item">
        <span class="date">Current</span>
        <h3>Building CodeCraft &middot; HTML &amp; CSS Course</h3>
        <p>Writing lessons, live examples, and practice tasks for beginners.</p>
      </article>
      <article class="item">
        <span class="date">Practice</span>
        <h3>Personal Projects</h3>
        <p>Portfolio, pricing page, dashboard, and this resume page &mdash; all in plain HTML &amp; CSS.</p>
      </article>
      <article class="item">
        <span class="date">Next</span>
        <h3>JavaScript</h3>
        <p>Planning to learn JavaScript so pages can do more than look good.</p>
      </article>
    </div>
  </section>

  <section class="skills" id="skills">
    <h2>Skills</h2>
    <div class="skill">
      <span class="label">HTML5</span>
      <div class="bar"><span class="fill" style="width: 95%"></span></div>
    </div>
    <div class="skill">
      <span class="label">CSS3, Flexbox &amp; Grid</span>
      <div class="bar"><span class="fill" style="width: 90%"></span></div>
    </div>
    <div class="skill">
      <span class="label">Responsive Design</span>
      <div class="bar"><span class="fill" style="width: 85%"></span></div>
    </div>
    <div class="skill">
      <span class="label">Accessibility</span>
      <div class="bar"><span class="fill" style="width: 75%"></span></div>
    </div>
  </section>

  <section class="edu" id="education">
    <h2>Education</h2>
    <article class="edu-item">
      <h3>Student</h3>
      <p>Gomendra Multiple College &middot; Birtamode, Jhapa, Nepal</p>
    </article>
  </section>

  <section class="contact" id="contact">
    <h2>Let&rsquo;s connect</h2>
    <p>Open to internships and small freelance projects.</p>
    <div class="btns">
      <a href="#top" class="btn btn-primary">Contact Me</a>
      <a href="#about" class="btn btn-ghost">View Profile</a>
    </div>
  </section>
</main>
<footer>&copy; 2026 Deepak Khanal &middot; Resume demo built with HTML &amp; CSS</footer>`}
          css={`* { box-sizing: border-box; margin: 0; padding: 0; }
body { font-family: system-ui, sans-serif; color: #1f2937; background: #f6f7fb; }
.site-header { position: sticky; top: 0; z-index: 10; background: #111827; }
.nav { max-width: 880px; margin: 0 auto; display: flex; align-items: center; padding: 14px 24px; }
.brand { color: #fff; font-size: 1.2rem; font-weight: 900; text-decoration: none; }
.brand span { color: #60a5fa; }
.nav ul { list-style: none; display: flex; gap: 20px; margin: 0 auto; }
.nav a { color: #9ca3af; text-decoration: none; font-weight: 600; font-size: .85rem; }
.nav a:hover { color: #fff; }
main { max-width: 880px; margin: 0 auto; padding: 0 24px; }
main section { scroll-margin-top: 72px; }
.profile { display: grid; grid-template-columns: auto 1fr; gap: 28px; align-items: center; padding: 56px 0 32px; }
.profile img { width: 120px; height: 120px; border-radius: 50%; border: 4px solid #fff; box-shadow: 0 10px 24px rgba(17,24,39,.15); }
h1 { font-size: clamp(1.8rem, 4vw, 2.5rem); }
.role { color: #3b82f6; font-weight: 700; margin: 4px 0; }
.bio { color: #6b7280; line-height: 1.6; }
.chips { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 14px; }
.chip { background: #eef2ff; color: #4338ca; font-size: .75rem; font-weight: 700; padding: 6px 12px; border-radius: 999px; }
section { padding: 32px 0; }
h2 { font-size: 1.4rem; margin-bottom: 20px; position: relative; padding-bottom: 10px; }
h2::after { content: ""; position: absolute; left: 0; bottom: 0; width: 44px; height: 4px; border-radius: 999px; background: #3b82f6; }
.timeline { border-left: 3px solid #e5e7eb; padding-left: 22px; }
.item { position: relative; margin-bottom: 26px; }
.item::before { content: ""; position: absolute; left: -29px; top: 6px; width: 12px; height: 12px; border-radius: 50%; background: #3b82f6; border: 3px solid #fff; box-shadow: 0 0 0 2px #bfdbfe; }
.date { font-size: .75rem; font-weight: 800; letter-spacing: .05em; text-transform: uppercase; color: #3b82f6; }
.item h3 { margin: 4px 0; font-size: 1.05rem; }
.item p { color: #6b7280; font-size: .9rem; line-height: 1.6; }
.skill { margin-bottom: 14px; }
.label { display: block; font-weight: 700; font-size: .85rem; margin-bottom: 6px; }
.bar { height: 10px; border-radius: 999px; background: #e5e7eb; overflow: hidden; }
.fill { display: block; height: 100%; border-radius: 999px; background: linear-gradient(90deg, #3b82f6, #60a5fa); animation: grow 1s ease both; transform-origin: left; }
@keyframes grow { from { transform: scaleX(0); } to { transform: scaleX(1); } }
.edu-item { background: #fff; border: 1px solid #e5e7eb; border-radius: 14px; padding: 20px; }
.edu-item h3 { font-size: 1.05rem; }
.edu-item p { color: #6b7280; font-size: .9rem; margin-top: 4px; }
.contact { text-align: center; }
.contact p { color: #6b7280; margin-bottom: 18px; }
.btns { display: flex; gap: 12px; justify-content: center; flex-wrap: wrap; }
.btn { display: inline-block; padding: 11px 24px; border-radius: 10px; font-weight: 700; font-size: .9rem; text-decoration: none; cursor: pointer; transition: transform .15s, box-shadow .15s, background .2s; }
.btn:hover { transform: translateY(-2px); }
.btn-primary { background: #2563eb; color: #fff; box-shadow: 0 6px 16px rgba(37,99,235,.3); }
.btn-ghost { background: #fff; color: #2563eb; border: 2px solid #bfdbfe; }
.btn-ghost:hover { background: #eff6ff; }
footer { text-align: center; padding: 32px 24px; color: #9ca3af; font-size: .85rem; }
@media (max-width: 640px) {
  .profile { grid-template-columns: 1fr; text-align: center; justify-items: center; }
  .chips { justify-content: center; }
  .nav ul { gap: 12px; }
}`}
        />

        <DeveloperProject
          num={7}
          title="Restaurant Website"
          description="A welcoming one-page site for a restaurant with a photo hero, a two-column menu, an about blurb, and a visiting-hours section. A clean first full-page build."
          skills={["Flexbox", "Grid", "Media Queries", "Typography"]}
          difficulty="Beginner"
          learn={[
            "Hero with gradient overlay on an image",
            "Flexbox navigation bar",
            "Two-column menu grid (2 \u2192 1 on mobile)",
            "Contact cards for hours, address, and phone",
          ]}
          html={`<header class="site-header">
  <nav class="nav">
    <a href="#top" class="brand">Saffron<span>.</span></a>
    <ul>
      <li><a href="#top">Home</a></li>
      <li><a href="#menu">Menu</a></li>
      <li><a href="#about">About</a></li>
      <li><a href="#contact">Contact</a></li>
    </ul>
  </nav>
</header>
<main id="top">
  <section class="hero">
    <div class="hero-copy">
      <span class="eyebrow">Authentic Nepali kitchen</span>
      <h1>Comfort food, <span class="accent">cooked with love</span></h1>
      <p>Traditional dishes from Jhapa to Kathmandu, served fresh every day.</p>
      <a href="#menu" class="btn">View Menu</a>
    </div>
  </section>

  <section class="menu" id="menu">
    <h2>Today&rsquo;s Menu</h2>
    <div class="grid">
      <article class="dish">
        <h3>Dal Bhat <span>$7</span></h3>
        <p>Rice, lentil soup, seasonal veg and achar.</p>
      </article>
      <article class="dish">
        <h3>Momo <span>$6</span></h3>
        <p>Steamed dumplings with tomato chutney.</p>
      </article>
      <article class="dish">
        <h3>Thukpa <span>$8</span></h3>
        <p>Noodle soup with fresh veggies and herbs.</p>
      </article>
      <article class="dish">
        <h3>Sel Roti <span>$4</span></h3>
        <p>Crispy rice-flour rings, fresh from the pan.</p>
      </article>
    </div>
  </section>

  <section class="about" id="about">
    <h2>About us</h2>
    <p>We opened in Birtamode with one stove and a family recipe book. Today the menu has grown, but the recipe for a good meal hasn&rsquo;t changed: fresh ingredients, generous portions, and time.</p>
  </section>

  <section class="contact" id="contact">
    <h2>Visit us</h2>
    <div class="info">
      <div class="block"><h3>Hours</h3><p>Mon&ndash;Sun &middot; 11:00 AM &ndash; 9:00 PM</p></div>
      <div class="block"><h3>Address</h3><p>Main Road, Birtamode, Jhapa</p></div>
      <div class="block"><h3>Phone</h3><p>+977 980 000 0000</p></div>
    </div>
  </section>
</main>
<footer>&copy; 2026 Saffron &middot; Restaurant demo</footer>`}
          css={`* { box-sizing: border-box; margin: 0; padding: 0; }
body { font-family: system-ui, sans-serif; color: #292524; background: #fff; }
.site-header { position: sticky; top: 0; z-index: 10; background: #fff; border-bottom: 1px solid #f5f5f4; }
.nav { max-width: 1000px; margin: 0 auto; display: flex; align-items: center; gap: 24px; padding: 16px 24px; }
.brand { font-size: 1.3rem; font-weight: 900; color: #292524; text-decoration: none; }
.brand span { color: #ea580c; }
.nav ul { list-style: none; display: flex; gap: 22px; margin: 0 auto; }
.nav a { color: #78716c; text-decoration: none; font-weight: 600; font-size: .9rem; }
.nav a:hover { color: #ea580c; }
.hero { background: linear-gradient(rgba(0,0,0,.55), rgba(0,0,0,.55)), url("https://picsum.photos/seed/food/1200/500") center/cover; color: #fff; text-align: center; padding: 90px 24px; }
.hero-copy { max-width: 560px; margin: 0 auto; }
.eyebrow { display: inline-block; font-size: .75rem; font-weight: 800; letter-spacing: .12em; text-transform: uppercase; color: #fdba74; background: rgba(234,88,12,.25); padding: 6px 14px; border-radius: 999px; }
.hero h1 { font-size: clamp(2rem, 5vw, 3rem); margin: 16px 0 12px; line-height: 1.15; }
.accent { color: #fdba74; }
.hero p { color: #e7e5e4; max-width: 46ch; margin: 0 auto 24px; line-height: 1.6; }
.btn { display: inline-block; padding: 12px 26px; border-radius: 10px; background: #ea580c; color: #fff; text-decoration: none; font-weight: 800; transition: background .2s, transform .2s; }
.btn:hover { background: #c2410c; transform: translateY(-2px); }
.menu { max-width: 1000px; margin: 0 auto; padding: 56px 24px; }
.menu h2, .about h2, .contact h2 { font-size: clamp(1.5rem, 3vw, 2rem); margin-bottom: 24px; }
.grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 18px; }
.dish { background: #fffaf5; border: 1px solid #fed7aa; border-radius: 14px; padding: 20px 22px; }
.dish h3 { display: flex; justify-content: space-between; gap: 12px; font-size: 1.05rem; }
.dish h3 span { color: #ea580c; }
.dish p { color: #78716c; font-size: .9rem; line-height: 1.6; margin-top: 6px; }
.about { max-width: 1000px; margin: 0 auto; padding: 0 24px 56px; }
.about p { color: #78716c; line-height: 1.7; max-width: 60ch; }
.contact { background: #f5f5f4; padding: 56px 24px; }
.info { max-width: 1000px; margin: 0 auto; display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; }
.block { background: #fff; border: 1px solid #e7e5e4; border-radius: 14px; padding: 18px 20px; text-align: center; }
.block h3 { font-size: .8rem; text-transform: uppercase; letter-spacing: .08em; color: #a8a29e; margin-bottom: 6px; }
.block p { font-weight: 700; }
footer { text-align: center; padding: 26px 24px; color: #a8a29e; font-size: .85rem; }
@media (max-width: 640px) {
  .grid { grid-template-columns: 1fr; }
  .info { grid-template-columns: 1fr; }
  .nav ul { gap: 12px; }
}`}
        />

        <DeveloperProject
          num={8}
          title="Blog Layout"
          description="A reading-focused blog with a featured post, a responsive article grid, and a sticky author sidebar that reflows below the content on smaller screens. Built with CSS Grid template areas."
          skills={["Grid Template Areas", "Media Queries", "Typography", "CSS Variables"]}
          difficulty="Intermediate"
          learn={[
            "grid-template-areas page scaffolding",
            "Sticky sidebar that reflows on mobile",
            "auto-fit article card grid",
            "Type scale with clamp()",
          ]}
          html={`<header class="site-header">
  <nav class="nav">
    <a href="#top" class="brand">Fieldnotes<span>.</span></a>
    <ul>
      <li><a href="#top">Home</a></li>
      <li><a href="#posts">Articles</a></li>
      <li><a href="#about">About</a></li>
    </ul>
  </nav>
</header>
<main id="top" class="layout">
  <div class="content">
    <section class="featured">
      <span class="kicker">Featured</span>
      <h1>Learning CSS Grid, one layout at a time</h1>
      <p class="meta">Deepak Khanal &middot; Aug 5, 2026 &middot; 6 min read</p>
      <p>Grid is the tool I reach for whenever a layout has more than one column. Here is the mental model that finally made it click &mdash; and the template-areas pattern I now use for every page.</p>
    </section>

    <section id="posts">
      <h2>Latest articles</h2>
      <div class="articles">
        <article class="post"><h3>Why box-sizing matters</h3><p>Border-box makes every width predictable.</p></article>
        <article class="post"><h3>clamp() for fluid type</h3><p>One value instead of a media query.</p></article>
        <article class="post"><h3>Flexbox vs Grid</h3><p>When one axis wins and when both do.</p></article>
      </div>
    </section>
  </div>

  <aside class="side" id="about">
    <h2>About the author</h2>
    <p>I&rsquo;m Deepak, a student documenting what I learn about HTML &amp; CSS. This blog is built entirely with Grid template areas.</p>
    <div class="tags">
      <span class="tag">CSS</span><span class="tag">Grid</span><span class="tag">Typography</span>
    </div>
  </aside>
</main>
<footer>&copy; 2026 Fieldnotes &middot; Blog demo</footer>`}
          css={`:root { --ink: #1c1917; --muted: #78716c; --accent: #4338ca; --line: #e7e5e4; --bg: #fafaf9; }
* { box-sizing: border-box; margin: 0; padding: 0; }
body { font-family: system-ui, sans-serif; color: var(--ink); background: var(--bg); }
.site-header { position: sticky; top: 0; z-index: 10; background: #fff; border-bottom: 1px solid var(--line); }
.nav { max-width: 1080px; margin: 0 auto; display: flex; align-items: center; gap: 24px; padding: 16px 24px; }
.brand { font-size: 1.3rem; font-weight: 900; color: var(--ink); text-decoration: none; }
.brand span { color: var(--accent); }
.nav ul { list-style: none; display: flex; gap: 22px; margin: 0 auto; }
.nav a { color: var(--muted); text-decoration: none; font-weight: 600; font-size: .9rem; }
.nav a:hover { color: var(--accent); }
.layout { max-width: 1080px; margin: 0 auto; padding: 40px 24px 64px; display: grid; grid-template-columns: 1fr 300px; grid-template-areas: "content side"; gap: 40px; }
.content { grid-area: content; }
.side { grid-area: side; }
.featured { background: #fff; border: 1px solid var(--line); border-radius: 18px; padding: 32px; }
.kicker { display: inline-block; font-size: .72rem; font-weight: 800; letter-spacing: .1em; text-transform: uppercase; color: var(--accent); background: #eef2ff; padding: 5px 12px; border-radius: 999px; }
.featured h1 { font-size: clamp(1.7rem, 4vw, 2.4rem); line-height: 1.2; margin: 14px 0 8px; }
.meta { color: var(--muted); font-size: .85rem; margin-bottom: 14px; }
.featured p:last-child { color: var(--muted); line-height: 1.7; }
#posts h2 { margin: 36px 0 18px; font-size: 1.4rem; }
.articles { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 18px; }
.post { background: #fff; border: 1px solid var(--line); border-radius: 14px; padding: 20px; transition: transform .2s, box-shadow .2s; }
.post:hover { transform: translateY(-3px); box-shadow: 0 12px 28px rgba(28,25,23,.08); }
.post h3 { font-size: 1.05rem; }
.post p { color: var(--muted); font-size: .9rem; line-height: 1.6; margin-top: 6px; }
.side { align-self: start; position: sticky; top: 88px; background: #fff; border: 1px solid var(--line); border-radius: 18px; padding: 24px; }
.side h2 { font-size: 1.1rem; margin-bottom: 10px; }
.side p { color: var(--muted); font-size: .9rem; line-height: 1.7; }
.tags { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 14px; }
.tag { background: #f5f5f4; border: 1px solid var(--line); color: #57534e; font-size: .75rem; font-weight: 700; padding: 5px 10px; border-radius: 999px; }
footer { text-align: center; padding: 28px 24px; color: var(--muted); font-size: .85rem; }
@media (max-width: 860px) {
  .layout { grid-template-columns: 1fr; grid-template-areas: "content" "side"; }
  .side { position: static; }
}`}
        />

        <TipCard variant="summary">
          <ul className="list-disc space-y-1 pl-5">
            <li>These projects are live, working demos &mdash; not just screenshots.</li>
            <li>Each preview is sandboxed and isolated, so every link stays inside the demo.</li>
            <li>Open the code, copy it, and rebuild each one from memory.</li>
            <li>Try combining techniques from multiple projects to invent your own.</li>
          </ul>
        </TipCard>
      </section>
    </>
  );
}
