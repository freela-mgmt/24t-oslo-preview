# Motion review

| Before | After | Why |
| --- | --- | --- |
| First composition had no motion | Heading500ms +16px, support500ms +8px at80ms, image600ms scale1.035→1 at120ms | Establishes first-visit hierarchy; photo never waits at opacity0; urgent call remains static (`plumbing-page.tsx:25`) |
| Below-fold units appeared without a transition | One-shot550ms opacity/16px discovery | One entrance per unit, no animated parent plus child (`motion-controller.tsx:8`) |
| Pointer actions had no physical feedback | Scale.97 on160ms press;100ms release | Interruptible and asymmetric; keyboard bypasses movement (`globals.css:14`) |
| Service rows lacked a small affordance cue | Arrow4px/200ms on fine-pointer hover | No whole-card lift; touch and reduced motion keep arrow static (`globals.css:18`) |
| Native navigation/FAQ could have received stagger | Kept instantaneous native details | No delay for repeated/keyboard interactions (`site-chrome.tsx:18`, `plumbing-page.tsx:9`) |

Verdict: Approve the motion implementation. Only transform/opacity animate; no scroll hijack, loops, count-up data, gesture approximation or blocked contact action. A single viewport observer is disconnected on cleanup. CSS curve family is cubic-bezier(0.23,1,0.32,1); marketing entrance durations are500–600ms, UI feedback100–200ms. Reduced-motion removes spatial travel/delays; keyboard immediately reveals focused content and cancels entrances. No Motion/GSAP dependency was needed.

Browser review covers first view and scroll, native menu open/Escape, FAQ keyboard activation, pointer feedback and reduced-motion styles. Initial page review found one broken logo on the local static server (SVG MIME type), independent of motion; corrected server MIME handling. Font transfer was reduced352240→48256 bytes before the final public measurement. Final publication/browser results are recorded in the research handoff. No physical-device gesture review was required because no drag/swipe interaction exists. Automated tests/lint/Storybook/coverage remain disabled.
