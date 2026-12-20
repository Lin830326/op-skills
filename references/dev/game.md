# Reference: Game Design & Core Loop Engineering Pack

## Step 1: Plain Language → Domain Precision Mapping

| Plain Language Request | Domain Precision Terms (OP Triggers) | Anti-Slop Bans |
| :--- | :--- | :--- |
| Keep screen clean and immersive | `Diegetic UI`, `Weenie (Visual Landmark)`, `Environmental Storytelling`, `Leading Lines` | No HUD cluttered with stacked bars, minimaps, and modal tutorial walls |
| Make controls feel crisp and juicy | `Game Feel / Juice`, `Hitstop`, `Anticipation & Follow-Through`, `Coyote Time`, `Input Buffering`, `Restrained Screen Shake` | No rigid frame-exact input windows without buffer; no nauseating camera shake |
| Make it genuinely replayable | `30-Second Core Loop`, `Risk-Reward Tension`, `Flow Channel`, `Emergent Gameplay`, `Rubber-Banding` | No artificial stat inflation padding; no 3-minute "click next" tutorial gates |
| Keep levels readable without getting lost | `Affordance`, `Breadcrumb Trail`, `Safe-to-Fail Onboarding`, `Pacing Curve` | No unguided dead-end mazes or sudden vertical difficulty spikes |

## Step 2: Adaptive Routing (Racing vs. Menu)
- **Single mechanic / prototype / level → 3-Way Racing**:
  - **Route A (Tactile Action Feel)**: Polish the 30-second loop's juice, input forgiveness, and visceral feedback.
  - **Route B (Systemic Emergence)**: Combine 3 simple intersecting rules that create surprising player strategies.
  - **Route C (Atmospheric Immersion)**: Zero-text spatial exploration driven by `Diegetic UI` and landmarks.
  Compare fun factor vs. build scope and deliver the winning prototype or spec.
- **Full Game Design Document (GDD) → 3-Second Menu**: Ask 1 question locking the primary pillar (action feel / systemic depth / narrative immersion).

## Step 3: Destructive Stress Tests (Mandatory Before Delivery)
1. **Chaos Player Fuzzing**: Test 10,000 extreme inputs—jump-cancel spam, wall-clipping corners, backwards level escapes, resource exploit loops, and unstable FPS (decouple physics from `deltaTime`).
2. **Frame-Time Redline**: Confirm burst particle/entity spikes hold target 60/120 FPS without GC stutters or memory leaks.
3. **Zero-Text Onboarding Check**: Hide all tutorial text; verify players still grasp core controls within 30 seconds via affordances alone.
4. **Regression Proof**: Document verifiable pass conditions for every physics or state bug fixed.
