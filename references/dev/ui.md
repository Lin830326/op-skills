# Reference: Frontend, Visual Craft & UI/UX Engineering Pack

> Craft principles informed by visual-discipline practices including `unslop` by Damir Sokolovsky (`@heydamir`, CC BY 4.0).

## Step 1: Plain Language → Domain Precision Mapping

| Plain Language Request | Domain Precision Terms (OP Triggers) | Anti-Slop Bans |
| :--- | :--- | :--- |
| Stop looking AI-generated, feel designed | `World-Tinted Neutral Ramp`, `Quiet Chrome`, `One Bright Hero Moment`, `Template Swap Test`, `Nested Radius Math` | Ban purple/pink hue gradients, glowing blobs, gradient text, emoji icons, `New ✨` pills, and uppercase tracked eyebrow badges |
| Make typography feel editorial & calm | `4px Spacing Scale`, `Weights 400–500 (Size over Weight)`, `Sentence Case Everywhere`, `Display Serif + Clean Sans Pairing`, `tabular-nums` | Never use 800–900 shouting headings, negative tracking on small text, italic emphasis, or exclamation marks in UI copy |
| Make hero & product feel unmistakably real | `Full-Bleed Scene Hero (Subject Right, Calm Space Left)`, `Soft Edge Mask Blending`, `Asymmetric Split`, `Single Primary CTA + Quiet Secondary` | Never stack centered templates with 3 equal feature cards, decorative sparklines, or fake "Loved by 10,000+ teams" claims |
| Make interactions smooth and bulletproof | `Single Easing Curve cubic-bezier(0.22,1,0.36,1)`, `Explicit State Machine`, `Optimistic UI + Idempotent Lock`, `WCAG AA >= 4.5:1` | Never use `transition-all`, bouncy `hover:scale`, looping `animate-pulse` on non-live elements, or dead controls |

## Step 2: Adaptive Routing (Racing vs. Menu)
- **Single landing page / dashboard / component → 3-Way Racing** (first derive Product / Character / World / Moments / Signature):
  - **Route A (Editorial Scene Hero)**: Full-bleed physical photography or print scene matching the world palette, serif display headline on calm negative space, quiet chrome.
  - **Route B (High-Signal Utility Workspace)**: Neutral graphite shell, crisp 4px spacing discipline, one rich product moment (real chart or tactile object), zero clutter.
  - **Route C (Monochrome Print / Craft Identity)**: Single tinted paper tone + single ink color, fine 1px hairlines, restrained signature detail.
  Compare character fit and deliver the full implementation for the strongest direction.
- **Multi-page design system → 3-Second Menu**: Ask 1 plain-language A/B/C choice locking visual character before building.

## Step 3: Destructive Stress Tests (Mandatory Before Delivery)
1. **Template Swap & Slop Audit**: Swap the product name for a rival—if the screen still fits, push copy, palette tint, and hero moment harder. Verify zero hue gradients, zero emojis, zero uppercase tracked pills, and zero weight-800 shouting.
2. **Extreme Data & Concurrency Stress**: Verify empty states, 10,000-char unbroken titles, broken image fallbacks, and 10x rapid clicks (idempotent lock) with zero layout break.
3. **Responsive, Contrast & 60fps Redline**: Zero horizontal overflow at `375px` and `1440px`; WCAG AA contrast (`>= 4.5:1`); full keyboard `Tab`/`Enter`/`Esc` reachability; animate `transform`/`opacity` only.
4. **Verification Evidence**: Report exact edge cases verified and defects patched—never hand-wave with "should work."
