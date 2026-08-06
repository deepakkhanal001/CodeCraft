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

export function HtmlFormsContent() {
  return (
    <>
      {/* Lesson 12: Form Basics */}
      <section id="form-basics" className="scroll-mt-20 py-8 border-t border-[var(--border)]">
        <LessonTag module="Forms" num={5} />
        <LessonHeading chapter="12" title="Form Basics" />
        <LessonLead>
          Forms collect data. A well-built form pairs every control with a{" "}
          <InlineCode>&lt;label&gt;</InlineCode>, sends data with the right{" "}
          <InlineCode>method</InlineCode>, and guides the user clearly.
        </LessonLead>

        <SectionCard title="Form Anatomy" icon="📝" iconBg="bg-[var(--primary-soft)]">
          <DataTable
            headers={["Element", "Purpose", "Key attributes"]}
            rows={[
              [<InlineCode>&lt;form&gt;</InlineCode>, "Wraps controls and sends data", <InlineCode>action, method, name</InlineCode>],
              [<InlineCode>&lt;label&gt;</InlineCode>, "Names a control (clickable)", <><InlineCode>for</InlineCode> → input id</>],
              [<InlineCode>&lt;input&gt;</InlineCode>, "Single-line data entry", <InlineCode>type, name, value, required</InlineCode>],
              [<InlineCode>&lt;textarea&gt;</InlineCode>, "Multi-line text", <InlineCode>name, rows, cols</InlineCode>],
              [<InlineCode>&lt;select&gt;</InlineCode>, "Dropdown picker", <InlineCode>name, multiple</InlineCode>],
              [<InlineCode>&lt;option&gt;</InlineCode>, "One choice inside select", <InlineCode>value, selected</InlineCode>],
              [<InlineCode>&lt;button&gt;</InlineCode>, "Submit or reset", <InlineCode>type</InlineCode>],
              [<><InlineCode>&lt;fieldset&gt;</InlineCode> / <InlineCode>&lt;legend&gt;</InlineCode></>, "Group related controls + a title", "—"],
            ]}
          />
        </SectionCard>

        <SyntaxBox title="Label wires to input via for/id" lang="html">{`<form action="/submit" method="post">
  <label for="name">Full name</label>
  <input type="text" id="name" name="fullname" required>
</form>`}</SyntaxBox>

        <CodeBlock
          index={12}
          title="A complete contact form"
          html={`<form class="contact" action="/submit" method="post">
  <fieldset>
    <legend>Contact details</legend>

    <label for="name">Name</label>
    <input type="text" id="name" name="name" placeholder="Jane Doe" required>

    <label for="email">Email</label>
    <input type="email" id="email" name="email" placeholder="jane@example.com" required>

    <label for="topic">Topic</label>
    <select id="topic" name="topic">
      <option value="support">Support</option>
      <option value="sales">Sales</option>
      <option value="other">Other</option>
    </select>

    <label for="msg">Message</label>
    <textarea id="msg" name="message" rows="4" placeholder="Write your message..."></textarea>

    <button type="submit">Send message</button>
  </fieldset>
</form>`}
          css={`body { font-family: system-ui, sans-serif; max-width: 28rem; margin: 1.5rem auto; padding: 0 1rem; }
fieldset { border: 2px solid #fed7aa; border-radius: 12px; padding: 18px; }
legend { font-weight: 800; color: #ea580c; padding: 0 6px; }
label { display: block; font-weight: 700; margin: 12px 0 4px; font-size: 0.9rem; }
input, select, textarea { width: 100%; padding: 10px; border: 2px solid #ddd; border-radius: 8px; font-family: inherit; }
input:focus, select:focus, textarea:focus { outline: none; border-color: #f97316; }
button { width: 100%; margin-top: 14px; padding: 12px; background: #f97316; color: #fff; border: none; border-radius: 8px; font-weight: 800; cursor: pointer; }
button:hover { background: #ea580c; }`}
        />

        <TipCard variant="best">
          <ul className="list-disc space-y-1 pl-5">
            <li>Every control needs a <InlineCode>&lt;label&gt;</InlineCode> whose <InlineCode>for</InlineCode> matches the control's <InlineCode>id</InlineCode>.</li>
            <li>Always set <InlineCode>name</InlineCode> — it becomes the data key on submit.</li>
            <li>Group related fields with <InlineCode>&lt;fieldset&gt;</InlineCode> + <InlineCode>&lt;legend&gt;</InlineCode>.</li>
          </ul>
        </TipCard>

        <TipCard variant="mistake">
          <ul className="list-disc space-y-1 pl-5">
            <li>Using a <InlineCode>&lt;div&gt;</InlineCode> where a <InlineCode>&lt;label&gt;</InlineCode> belongs.</li>
            <li>Omitting <InlineCode>name</InlineCode> — the server never receives the value.</li>
            <li>Missing <InlineCode>type="submit"</InlineCode> on the button inside a form.</li>
          </ul>
        </TipCard>

        <TipCard variant="summary">
          <ul className="list-disc space-y-1 pl-5">
            <li><InlineCode>&lt;form&gt;</InlineCode> wraps controls; action + method tell where/how data goes.</li>
            <li><InlineCode>&lt;label&gt;</InlineCode> (for) + <InlineCode>&lt;input&gt;</InlineCode> (id) + name are the golden trio.</li>
            <li><InlineCode>&lt;fieldset&gt;</InlineCode>/<InlineCode>&lt;legend&gt;</InlineCode> structure complex forms.</li>
          </ul>
        </TipCard>
      </section>

      {/* Lesson 13: Input Types */}
      <section id="input-types" className="scroll-mt-20 py-8 border-t border-[var(--border)]">
        <LessonTag module="Forms" num={5} />
        <LessonHeading chapter="13" title="Input Types" />
        <LessonLead>
          The <InlineCode>type</InlineCode> attribute decides both the keyboard
          that appears on phones and how the browser validates the value.
        </LessonLead>

        <SectionCard title="Essential Input Types" icon="⌨️" iconBg="bg-[var(--primary-soft)]">
          <DataTable
            headers={["Type", "Example", "Notes"]}
            rows={[
              [<InlineCode>text</InlineCode>, <InlineCode>&lt;input type="text"&gt;</InlineCode>, "Default — free text"],
              [<InlineCode>email</InlineCode>, <InlineCode>&lt;input type="email"&gt;</InlineCode>, "Validates an email address"],
              [<InlineCode>password</InlineCode>, <InlineCode>&lt;input type="password"&gt;</InlineCode>, "Masks the characters"],
              [<InlineCode>number</InlineCode>, <InlineCode>&lt;input type="number" min="0" max="10"&gt;</InlineCode>, "Numeric with min/max/step"],
              [<InlineCode>tel</InlineCode>, <InlineCode>&lt;input type="tel"&gt;</InlineCode>, "Phone — number pad on mobile"],
              [<InlineCode>url</InlineCode>, <InlineCode>&lt;input type="url"&gt;</InlineCode>, "Validates a URL"],
              [<InlineCode>date</InlineCode>, <InlineCode>&lt;input type="date"&gt;</InlineCode>, "Date picker"],
              [<InlineCode>range</InlineCode>, <InlineCode>&lt;input type="range" min="0" max="100"&gt;</InlineCode>, "Slider"],
              [<InlineCode>checkbox</InlineCode>, <InlineCode>&lt;input type="checkbox"&gt;</InlineCode>, "On/off toggle"],
              [<InlineCode>radio</InlineCode>, <InlineCode>&lt;input type="radio" name="plan"&gt;</InlineCode>, "One choice from a group"],
              [<InlineCode>file</InlineCode>, <InlineCode>&lt;input type="file" accept="image/*"&gt;</InlineCode>, "Uploads a file"],
              [<InlineCode>hidden</InlineCode>, <InlineCode>&lt;input type="hidden" value="42"&gt;</InlineCode>, "Sends data the user can't see"],
            ]}
          />
        </SectionCard>

        <CodeBlock
          index={13}
          title="A showcase of input types"
          html={`<form class="showcase">
  <label for="age">Age</label>
  <input type="number" id="age" name="age" min="1" max="120" value="18">

  <label for="birthday">Birthday</label>
  <input type="date" id="birthday" name="birthday">

  <label for="volume">Volume: <output id="vol">50</output></label>
  <input type="range" id="volume" name="volume" min="0" max="100" value="50">

  <label for="photo">Profile photo</label>
  <input type="file" id="photo" name="photo" accept="image/png,image/jpeg">

  <fieldset>
    <legend>Plan</legend>
    <label><input type="radio" name="plan" value="free" checked> Free</label>
    <label><input type="radio" name="plan" value="pro"> Pro</label>
  </fieldset>

  <label><input type="checkbox" name="terms" required> I accept the terms</label>
</form>`}
          css={`body { font-family: system-ui, sans-serif; max-width: 28rem; margin: 1.5rem auto; padding: 0 1rem; }
label { display: block; font-weight: 700; margin: 12px 0 4px; font-size: 0.9rem; }
input[type="number"], input[type="date"], input[type="file"] { width: 100%; padding: 9px; border: 2px solid #ddd; border-radius: 8px; }
input[type="radio"], input[type="checkbox"] { margin-right: 6px; }
fieldset { border: 2px solid #fed7aa; border-radius: 10px; margin: 14px 0; }
legend { font-weight: 800; color: #ea580c; }
output { font-weight: 800; color: #f97316; }`}
        />

        <TipCard variant="best">
          <ul className="list-disc space-y-1 pl-5">
            <li>Pick the most specific type — it changes the mobile keyboard and validation.</li>
            <li>Use <InlineCode>min</InlineCode>, <InlineCode>max</InlineCode>, and <InlineCode>step</InlineCode> on numeric inputs.</li>
            <li>Radio buttons share one <InlineCode>name</InlineCode>; checkboxes use different names.</li>
          </ul>
        </TipCard>

        <TipCard variant="mistake">
          <ul className="list-disc space-y-1 pl-5">
            <li>Using <InlineCode>text</InlineCode> for emails, numbers, or dates.</li>
            <li>Two radio groups with the same <InlineCode>name</InlineCode>.</li>
            <li>Forgetting <InlineCode>checked</InlineCode> / <InlineCode>selected</InlineCode> defaults.</li>
          </ul>
        </TipCard>

        <TipCard variant="summary">
          <ul className="list-disc space-y-1 pl-5">
            <li>type controls keyboard + built-in validation.</li>
            <li>email, number, date, range, file, radio, checkbox cover 95% of forms.</li>
            <li>Group radios by name; give defaults with checked.</li>
          </ul>
        </TipCard>
      </section>

      {/* Lesson 14: Validation & Accessibility */}
      <section id="validation" className="scroll-mt-20 py-8 border-t border-[var(--border)]">
        <LessonTag module="Forms" num={5} />
        <LessonHeading chapter="14" title="Validation & Accessibility" />
        <LessonLead>
          Native HTML validation catches mistakes before anything reaches the
          server — and it's free, accessible, and easy.
        </LessonLead>

        <SectionCard title="Validation Attributes" icon="🛡️" iconBg="bg-[var(--primary-soft)]">
          <DataTable
            headers={["Attribute", "Example", "Effect"]}
            rows={[
              [<InlineCode>required</InlineCode>, <InlineCode>&lt;input required&gt;</InlineCode>, "Field must not be empty"],
              [<InlineCode>minlength / maxlength</InlineCode>, <InlineCode>minlength="3" maxlength="20"</InlineCode>, "Allowed character range"],
              [<InlineCode>min / max</InlineCode>, <InlineCode>min="0" max="100"</InlineCode>, "Allowed numeric range"],
              [<InlineCode>pattern</InlineCode>, <InlineCode>pattern="[0-9]{10}"</InlineCode>, "Custom regex check"],
              [<InlineCode>autocomplete</InlineCode>, <InlineCode>autocomplete="email"</InlineCode>, "Autofill hints"],
              [<InlineCode>placeholder</InlineCode>, <InlineCode>placeholder="e.g. jane@site.com"</InlineCode>, "Hint text (not a label!)"],
            ]}
          />
        </SectionCard>

        <CodeBlock
          index={14}
          title="Validated, accessible form"
          html={`<form class="account" action="/signup" method="post" autocomplete="on">
  <h3>Create account</h3>

  <label for="fullname">Full name</label>
  <input type="text" id="fullname" name="fullname" minlength="3" maxlength="50" required autocomplete="name">

  <label for="account-email">Email</label>
  <input type="email" id="account-email" name="email" required autocomplete="email">

  <label for="phone">Phone (10 digits)</label>
  <input type="tel" id="phone" name="phone" pattern="[0-9]{10}" placeholder="9876543210">

  <label for="pass">Password</label>
  <input type="password" id="pass" name="password" minlength="8" required autocomplete="new-password">

  <button type="submit">Sign up</button>
</form>`}
          css={`body { font-family: system-ui, sans-serif; max-width: 28rem; margin: 1.5rem auto; padding: 0 1rem; }
h3 { color: #f97316; }
label { display: block; font-weight: 700; margin: 12px 0 4px; font-size: 0.9rem; }
input { width: 100%; padding: 10px; border: 2px solid #ddd; border-radius: 8px; }
input:invalid { border-color: #ef4444; }
input:valid { border-color: #16a34a; }
input:focus { outline: 3px solid #fed7aa; }
button { width: 100%; margin-top: 14px; padding: 12px; background: #f97316; color: #fff; border: none; border-radius: 8px; font-weight: 800; cursor: pointer; }`}
        />

        <TipCard variant="best">
          <ul className="list-disc space-y-1 pl-5">
            <li>Placeholder is a hint, not a replacement for a label.</li>
            <li>Add <InlineCode>autocomplete</InlineCode> tokens so browsers can autofill.</li>
            <li>Style <InlineCode>:invalid</InlineCode> and <InlineCode>:valid</InlineCode> for visual feedback.</li>
          </ul>
        </TipCard>

        <TipCard variant="accessibility">
          <p>Associate labels via <InlineCode>for</InlineCode>, add <InlineCode>aria-describedby</InlineCode> for helper text, and include a visible error message in text, not just color.</p>
        </TipCard>

        <TipCard variant="summary">
          <ul className="list-disc space-y-1 pl-5">
            <li>required, minlength/maxlength, min/max, and pattern give free validation.</li>
            <li>autocomplete + labels = accessible, faster forms.</li>
            <li>Never rely on client validation alone — always validate on the server too.</li>
          </ul>
        </TipCard>
      </section>
    </>
  );
}
