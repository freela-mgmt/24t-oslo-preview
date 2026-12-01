# Read-only opportunity assessment of the first composition

Inspected the first implemented composition in the local browser at1440×1000 and390×844 before adding motion. Existing seam classes: hero group, below-fold section discovery, service-row links, pressable contact actions, native menu/FAQ. No gesture, dynamic data swap, removal or destructive action exists.

| # | Location | Today | Purpose | Frequency | Suggested motion |
| --- | --- | --- | --- | --- | --- |
| 1 | plumbing-page.tsx:25 | Heading and paragraph static | First-visit hierarchy/delight | Rare | Heading opacity/translateY16px500ms; paragraph opacity/translateY8px500ms at80ms; strong ease-out(0.23,1,0.32,1) |
| 2 | plumbing-page.tsx:26 | Team image static | First-visit continuity | Rare | Scale1.035→1 over600ms at120ms; no opacity hide or delayed image loading; same strong ease-out |
| 3 | plumbing-page.tsx:28 | Service rows appear without discovery cue | Prevent jarring discovery | Once per row | Opacity +16px rise550ms at first viewport entry, same curve; independent units, no animated parent |
| 4 | plumbing-page.tsx:30 | Team/section units static | Establish section hierarchy | Once per unit | Same one-shot550ms opacity/16px rise; reading/contact data remain static |
| 5 | design-system/index.tsx:8 | Pointer actions lack feedback | Feedback | Occasional | Scale.97 over160ms on pointer press; release100ms; interruptible strong ease-out |
| 6 | plumbing-page.tsx:28 | Row affordance static | Feedback | Repeated pointer hover | Arrow translateX4px200ms strong ease-out; fine pointer only, touch/keyboard immediate |

All suggestions pass frequency, named purpose, speed and function gates. Marketing entrances can exceed300ms; UI feedback cannot. Reduced motion collapses travel and delays into120ms opacity only; hover is gated by(hover:hover) and(pointer:fine). Keyboard paths are immediate. Calls never wait for any animation.

Rejected: phone-pulse loop(functional attention burden); number counters(readable data); menu/FAQ stagger(keyboard/frequency); scroll hijack(navigation interference); whole-card hover lift(no additional purpose beyond small arrow feedback).

Verdict: accept the coordinated first-view group and selective one-shot discoveries, not blanket animation. Hand off to animate/choreograph with the existing tokens; review-animations and real browser feel check before release.
