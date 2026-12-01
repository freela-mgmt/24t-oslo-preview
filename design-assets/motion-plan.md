# Motion intention and choreography

Emil gate: the first visit may establish a calm visual hierarchy; emergency actions are functional and must stay stable. ask-emil selects animate for individual feedback and choreograph for coordinated first-view motion. CSS handles predetermined compositor motion; one IntersectionObserver handles one-shot discoveries. No drag gesture or state-morphing engine is required.

| Element | Role | Starts | Duration | Motion | Relationship |
| --- | --- | --- | --- | --- | --- |
| Hero heading | Lead | 0ms | 500ms | opacity +16px rise | Establish hierarchy |
| Supporting paragraph | Support | 80ms | 500ms | opacity +8px rise | Overlap, smaller travel |
| Team photo | Support | 120ms | 600ms | scale1.035→1, no opacity hide | Overlap lead; image available from first paint |
| Below-fold section heading/service row | Discovery | First viewport entry | 550ms | opacity +16px rise | One entrance per unit, no moving parent+children |
| Pointer press | Feedback | Down / release | 160ms /100ms | scale.97 /1 | Interruptible |
| Row arrow | Feedback | Fine pointer hover | 200ms | translateX4px | Small frequent cue, not whole row travel |
| Phone, nav, prices, review totals, emergency availability | Static | Immediate | — | none | Functional information never waits |

Strong ease-out throughout: cubic-bezier(0.23,1,0.32,1). Mobile keeps the hierarchy without lateral movement. Reduced motion collapses delays and spatial motion; brief opacity120ms only. Keyboard-triggered interactions are immediate. All content is visible without JavaScript; no click is gated behind an entrance. Review first view, scroll, rapid pointer reversal, native navigation/FAQ, keyboard and reduced motion in the browser.
