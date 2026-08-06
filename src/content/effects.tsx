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

export function EffectsContent() {
  return (
    <>
      {/* Lesson 19: Transform */}
      <section id="transform" className="scroll-mt-20 py-8 border-t border-[var(--border)]">
        <LessonTag module="Effects" num={6} />
        <LessonHeading chapter="19" title="Transform" />
        <LessonLead>
          Transforms move, rotate, scale and skew elements without affecting
          surrounding layout. They are GPU-accelerated for smooth performance.
        </LessonLead>

        <SectionCard title="Transform Functions" icon="🔄" iconBg="bg-[var(--primary-soft)]">
          <DataTable
            headers={["Function", "Syntax", "Effect"]}
            rows={[
              [<InlineCode>translate()</InlineCode>, <InlineCode>translateX(20px) translateY(-10px)</InlineCode>, "Move horizontally/vertically"],
              [<InlineCode>rotate()</InlineCode>, <InlineCode>rotate(45deg)</InlineCode>, "Rotate clockwise"],
              [<InlineCode>scale()</InlineCode>, <InlineCode>scale(1.5) scale(0.8)</InlineCode>, "Grow or shrink"],
              [<InlineCode>skew()</InlineCode>, <InlineCode>skewX(10deg)</InlineCode>, "Tilt element"],
              [<InlineCode>matrix()</InlineCode>, <InlineCode>matrix(a,b,c,d,tx,ty)</InlineCode>, "All transforms in one"],
            ]}
          />
        </SectionCard>

        <CodeBlock
          index={19}
          title="Transform demos"
          html={'<div class="tf-row">\n  <div class="tf-card rotate">rotate(15deg)</div>\n  <div class="tf-card scale">scale(1.15)</div>\n  <div class="tf-card translate">translateX(10px)</div>\n  <div class="tf-card skew">skewX(10deg)</div>\n</div>'}
          css={`.tf-row { display: flex; gap: 14px; flex-wrap: wrap; margin: 10px 0; }
.tf-card { width: 140px; padding: 20px; text-align: center; font-weight: 800; font-size: .85rem; background: linear-gradient(135deg, #4f46e5, #7c3aed); color: #fff; border-radius: 12px; transition: transform .3s; }
.tf-card:hover { transform: scale(1.08); }
.rotate { transform: rotate(15deg); }
.scale { transform: scale(1.15); }
.translate { transform: translateX(10px); }
.skew { transform: skewX(10deg); }`}
        />

        <TipCard variant="best">
          <ul className="list-disc space-y-1 pl-5">
            <li>Use <InlineCode>transform</InlineCode> for hover effects — they're GPU-accelerated.</li>
            <li>Combine transforms: <InlineCode>rotate(45deg) scale(1.2)</InlineCode>.</li>
            <li>Set <InlineCode>transform-origin</InlineCode> to change the pivot point.</li>
          </ul>
        </TipCard>

        <TipCard variant="performance">
          <p>Transforms and opacity are the only properties that animate without triggering layout recalculation. Always prefer them for smooth 60fps animations.</p>
        </TipCard>
      </section>

      {/* Lesson 20: Transition */}
      <section id="transition" className="scroll-mt-20 py-8 border-t border-[var(--border)]">
        <LessonTag module="Effects" num={6} />
        <LessonHeading chapter="20" title="Transition" />
        <LessonLead>
          Transitions smoothly animate property changes between two states —
          like hover, focus, or class toggle.
        </LessonLead>

        <SectionCard title="Transition Properties" icon="⚡" iconBg="bg-[var(--primary-soft)]">
          <DataTable
            headers={["Property", "Values", "Effect"]}
            rows={[
              [<InlineCode>transition-property</InlineCode>, <InlineCode>all, color, transform, opacity</InlineCode>, "Which property to animate"],
              [<InlineCode>transition-duration</InlineCode>, <InlineCode>0.3s, 300ms</InlineCode>, "How long the animation takes"],
              [<InlineCode>transition-timing-function</InlineCode>, <InlineCode>ease, linear, ease-in-out, cubic-bezier()</InlineCode>, "Acceleration curve"],
              [<InlineCode>transition-delay</InlineCode>, <InlineCode>0.1s, 50ms</InlineCode>, "Wait before starting"],
              [<InlineCode>transition</InlineCode>, <InlineCode>color 0.3s ease</InlineCode>, "Shorthand"],
            ]}
          />
        </SectionCard>

        <CodeBlock
          index={20}
          title="Button hover transitions"
          html={'<button class="btn-transition">Hover me</button>\n<div class="card-transition">Hover this card</div>'}
          css={`.btn-transition {
  padding: 12px 24px; border: 2px solid #4f46e5; background: transparent;
  color: #4f46e5; font-weight: 800; border-radius: 10px; cursor: pointer;
  transition: all 0.3s ease;
}
.btn-transition:hover { background: #4f46e5; color: #fff; transform: translateY(-2px); box-shadow: 0 8px 20px rgba(79,70,229,.3); }

.card-transition {
  padding: 24px; margin-top: 12px; border: 1px solid #dfe4f0; border-radius: 12px;
  font-weight: 700; background: #fff; box-shadow: 0 2px 8px rgba(0,0,0,.06);
  transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
}
.card-transition:hover { transform: translateY(-4px); box-shadow: 0 12px 30px rgba(0,0,0,.1); border-color: #4f46e5; }`}
        />

        <TipCard variant="best">
          <ul className="list-disc space-y-1 pl-5">
            <li>Transition <InlineCode>transform</InlineCode> and <InlineCode>opacity</InlineCode> only — they don't cause layout shift.</li>
            <li>Keep durations 150–400ms for UI interactions; longer feels sluggish.</li>
            <li>Use <InlineCode>transition: all</InlineCode> sparingly — transition only what changes.</li>
          </ul>
        </TipCard>

        <TipCard variant="accessibility">
          <p>Respect <InlineCode>prefers-reduced-motion</InlineCode>: wrap transitions in a media query so users who need reduced motion get instant state changes.</p>
        </TipCard>
      </section>

      {/* Lesson 21: Animation */}
      <section id="animation" className="scroll-mt-20 py-8 border-t border-[var(--border)]">
        <LessonTag module="Effects" num={6} />
        <LessonHeading chapter="21" title="Animation" />
        <LessonLead>
          CSS animations go beyond transitions: they can run automatically,
          loop, play in reverse, and have multiple keyframes.
        </LessonLead>

        <SectionCard title="Animation Properties" icon="🎬" iconBg="bg-[var(--primary-soft)]">
          <DataTable
            headers={["Property", "Values", "Effect"]}
            rows={[
              [<InlineCode>animation-name</InlineCode>, <InlineCode>myAnim</InlineCode>, "References a @keyframes rule"],
              [<InlineCode>animation-duration</InlineCode>, <InlineCode>1s, 500ms</InlineCode>, "How long one cycle takes"],
              [<InlineCode>animation-timing-function</InlineCode>, <InlineCode>ease, linear, ease-in-out</InlineCode>, "Acceleration curve"],
              [<InlineCode>animation-iteration-count</InlineCode>, <InlineCode>1, infinite</InlineCode>, "How many times to repeat"],
              [<InlineCode>animation-direction</InlineCode>, <InlineCode>normal, reverse, alternate</InlineCode>, "Forward, backward, or ping-pong"],
              [<InlineCode>animation-fill-mode</InlineCode>, <InlineCode>forwards, both</InlineCode>, "What happens after it ends"],
              [<InlineCode>animation-delay</InlineCode>, <InlineCode>0.2s</InlineCode>, "Wait before starting"],
              [<InlineCode>animation</InlineCode>, <InlineCode>bounce 1s ease infinite</InlineCode>, "Shorthand"],
            ]}
          />
        </SectionCard>

        <CodeBlock
          index={21}
          title="Keyframe animation example"
          html={'<div class="spinner"></div>\n<div class="pulse">Pulse</div>\n<div class="slide-in">Slide In</div>'}
          css={`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
@keyframes pulse { 0%, 100% { transform: scale(1); opacity: 1; } 50% { transform: scale(1.05); opacity: .8; } }
@keyframes slideIn { from { transform: translateX(-40px); opacity: 0; } to { transform: translateX(0); opacity: 1; } }

.spinner { width: 50px; height: 50px; border: 4px solid #eef2ff; border-top-color: #4f46e5; border-radius: 50%; animation: spin 0.8s linear infinite; margin: 10px 0; }
.pulse { display: inline-block; padding: 10px 20px; background: linear-gradient(135deg, #4f46e5, #7c3aed); color: #fff; border-radius: 10px; font-weight: 800; animation: pulse 2s ease-in-out infinite; }
.slide-in { padding: 12px 20px; background: #eef2ff; border-radius: 10px; font-weight: 700; color: #4f46e5; margin-top: 10px; animation: slideIn 0.5s ease forwards; }`}
        />

        <TipCard variant="best">
          <ul className="list-disc space-y-1 pl-5">
            <li>Use animations for loading spinners, attention-getting effects, and page transitions.</li>
            <li>Prefer transitions for simple state changes (hover, focus, active).</li>
            <li>Keep <InlineCode>animation-fill-mode: forwards</InlineCode> to hold the final state.</li>
          </ul>
        </TipCard>

        <TipCard variant="accessibility">
          <p>Wrap looping animations in <InlineCode>@media (prefers-reduced-motion: no-preference)</InlineCode> so users with motion sensitivity see a static version.</p>
        </TipCard>

        <TipCard variant="summary">
          <ul className="list-disc space-y-1 pl-5">
            <li>Transforms: translate, rotate, scale, skew (GPU-accelerated).</li>
            <li>Transitions: animate between two states on trigger.</li>
            <li>Animations: @keyframes for multi-step, auto-running effects.</li>
          </ul>
        </TipCard>
      </section>
    </>
  );
}
