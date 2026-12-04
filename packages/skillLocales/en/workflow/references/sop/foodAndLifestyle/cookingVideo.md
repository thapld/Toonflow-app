# Cooking Video

Answer only one thing: **Can this dish be made right now, and how delicious does it look?** Steps are the skeleton; appetite is the proof. Every step must show "a visible change in state," and every claim of "delicious" must come with filmable proof—cheese pulls, molten centers, bursting juices, rising steam, or food that jiggles when picked up.

## 1. Applicable / Not Applicable

- **Applicable**: A single dish, drink, or staple food going from raw to cooked with visible intermediate steps; quick cut 15–60s, tutorial cut 60–180s.
- **Not Applicable**: Reviewing a restaurant → `venueVisit.md`; reviewing a piece of cookware → `productUnboxing.md`; explaining culinary science only → `educationalVideos/scienceExplainer.md`; finished dish already plated and only filmed to look pretty → `ecommerceAds/productVideo.md`.
- **One-Sentence Criterion**: **Did you capture at least two visible changes between raw ingredients and the finished dish?** If there is only the finished dish and plating, it belongs in Product Video.

## 2. Essential Pre-Production Questions

Ask one at a time. Question 3 determines the format; Question 5 determines whether viewers will actually cook along.

1. **What is the most mouth-watering moment of this dish?** "Slicing into a molten center, the sizzle when it hits the pan, or the stretch when it comes out?" — Determines the opening hook.
2. How many steps are there in total, and which step is easiest to mess up? — Determines how much time to give the tricky section.
3. **Can you film 'hands + pot/pan + heat,' or do you only have finished dishes and raw ingredients?** — With only the finished dish, you can only make an appetite teaser, not a tutorial.
4. Is there open flame, heavy cooking smoke, high-temperature oil, or sharp knives? Does the location have range-hood ventilation and fire-extinguishing readiness? — Safety comes before aesthetics.
5. How detailed should the recipe be: only the make-or-break ratios, or full gram weights, heat levels, and timings?

If the user cannot answer, fall back to conservative defaults: 60s quick cut, gram weights for key ratios, and an on-screen safety note for open flame/hot oil—noting that defaults can be overridden.

## 3. Specifications

| Item | Baseline | Notes |
|---|---|---|
| Quick Cut | 15–60s | One dish per video |
| Tutorial Cut | 60–180s | Keep both steps and visual doneness cues |
| Audio | Live kitchen audio first: oil, water, knife, spatula; restrained narration, low background music | Must remain understandable when watched on mute |
| Safety | On-screen captions for raw/cooked separation, overnight/storage conditions; one warning for open flame and hot oil | |

## 4. Structure

The 60s quick cut and 180s tutorial cut share the exact same proportions:

| Segment | Quick Cut | Tutorial Cut | Share | What This Segment Must Accomplish |
|---|---|---|---|---|
| Fresh Out of the Pan | 0–3s | 0–9s | 0–5% | Strongest appetite proof: cheese pull, bursting juice, cracking crust, rising steam; never start with washing vegetables |
| What It Is & What You Need | 3–9s | 9–27s | 5–15% | Dish name + portion size + one key choice (which soy sauce to use, whether to blanch) |
| Steps | 9–42s | 27–126s | 15–70% | 2–4 steps, each with one proof of "state changed," paired with a caption showing heat level or time |
| Doneness Cues | 42–51s | 126–153s | 70–85% | How to tell it's ready: sound turns muffled, edges bubble, sauce coats the spoon, chopsticks poke straight through |
| First Bite & Wrap-Up | 51–60s | 153–180s | 85–100% | Taking a bite, picking up a piece, ladling sauce; final line gives a common failure point or ingredient substitute |

Three hard constraints: step granularity is decided by "can you see a change?" (compress a 2-hour marinade with no visual change into one beat; give full time to a 3-second sear with splattering oil); never cut the tricky step; the finished dish and the cooking process must be the exact same dish.

## 5. Asset List

| Asset | Required | Sheet Required | Notes |
|---|---|---|---|
| Ingredients (raw) | Required | For pickup shots | Cut style, size, and color determine whether viewers can follow along |
| Finished Dish (cooked) | Required | For pickup shots | Same dish as the process; color and portion must not change |
| Cookware & Countertop | Required | Location sheet for pickup shots | Where the fixed camera sits, which side the heat is on, where hands enter frame |
| Hands | Required | Lock | Same person, same sleeves/cuffs |
| Seasonings & Measuring Tools | Required for tutorial cut | No | Graduated measuring spoons are more credible than "to taste" |

**All real cooking processes must be shot live-action**; AI generation is used only to supplement unfilmable angles: cross-sections, microscopic changes, or unrepeatable split-second moments. Temperature, time, and weight readings must be filmed live, with the instrument screen or scale face visible in frame.

## 6. Methodology Invocation

All files below are in `references/methods/`.

| Stage | Read | How This Category Uses It |
|---|---|---|
| S1 | [Scripts & Narration](../../methods/scriptsAndNarration.md) Sec. 1, 2, 5, 8 | Organize by "state changes," not recipe prose: one row per step, specifying what changed and which shot accompanies it |
| S2–S3 | [Asset Design](../../methods/assetDesign.md) Sec. 1, 7; [Format Rules / Assets](../../methods/formatRules/assets.md) Sec. 5, 6 | Treat raw and cooked states as variants of the same asset rather than creating two separate assets |
| S4 | [Shot Design](../../methods/shotDesign.md) Sec. 2, 7; [Acting & Movement](../../methods/actingAndMovement.md) Sec. 11; [Lighting & Color](../../methods/lightingAndColor.md) Sec. 1, 6 | Write prompts only for pickup/supplemental shots; specify per-material behavior for liquids, steam, and oil splatter; set white balance specifically for food so cool ambient lighting does not distort natural food colors |
| S5 | [Canvas & Delivery](../../methods/canvasAndDelivery.md) Sec. 3 | Dual-track capture: fixed camera for the full process + handheld for close-ups, at least one close-up per step |
| S6 | [Sound](../../methods/sound.md) Sec. 2, 3 | Match hitting-the-pan, stir-frying, reducing sauce, and plating sounds beat by beat; keep music strictly as an underscore |

Not applicable to this category: Story & Scriptwriting, and the acting/performance sections of Acting & Movement.

## 7. Production Workflow

| Stage | What This Category Does | Deliverable |
|---|---|---|
| S0 | Confirm whether the pan-searing hook can be filmed; check location safety conditions | Spec Sheet |
| S1 | State-Change Table + Beat Sheet | Two tables |
| S2 | Raw/cooked ingredient states, cookware & counter, hands, measuring tools | Asset List |
| S3 | Produce finished-dish sheet and counter master view when generating pickup shots | Approved Assets |
| S4 | Prompts for pickup shots (optional/can be empty) | Pickup Shot List |
| S5 | Live-action footage as main spine, overlay pickup shots | Rough Cut |
| S6 | Live kitchen audio, ratio & heat captions, background music | Mixed Cut |
| S7 | Section 8 Checklist | Final Cut |

## 8. Acceptance Checklist

- [ ] Duration matches the selected cut
- [ ] First 3 seconds show the most appetizing moment of the finished dish
- [ ] Every step shows a visible change in state
- [ ] Key ratios, heat levels, and timings appear on screen and match reality; uncertain values are written as ranges
- [ ] Finished dish and cooking process are the exact same dish
- [ ] Live kitchen audio is present, and the video is understandable on mute
- [ ] Warnings for raw/cooked separation, storage conditions, and open flame/hot oil are included
- [ ] All gauge/scale readings are filmed live

## 9. Common Failures & Fixes

| Symptom | Cause | Fix |
|---|---|---|
| Feels like a recipe slideshow, not appetizing | Only steps, no appetite proof | Add three eating/texture shots: biting open, pulling/stretching, ladling sauce; swap opening to the moment it hits the pan |
| Food looks gray or washed out | White balance matched to ambient room light | Set white balance specifically for the food |
| Viewers fail when following along | Captions only say "a pinch / to taste" | Provide gram weights and timings for critical items |
| Hands belong to different people | Switched camera operator/cook mid-shoot | Lock to one pair of hands |
| No wok/pan sizzle | Relied entirely on background music | Record key kitchen foley separately and layer it in |
| Crucial step inside the pot is blocked | Camera angle too high or obscured by steam | Add a low-angle side camera for key steps; wait briefly if heavy steam blocks the lens |
| Caption says "low heat," flame looks huge on screen | Caption doesn't match live footage | Match caption to actual heat shown, or reshoot |

## 10. Example

This example illustrates usage only, not a template; write actual project content according to real needs.

- **Brief**: "Teach a single-serving tomato scrambled eggs dish—the kind where the eggs stay super tender."
- **Defaults Applied**: 60s quick cut; hands, pan, and heat are all filmable; home gas stove with range hood; key ratios given in grams.
- **One-Liner**: Viewers finish watching able to cook it—and knowing exactly what "tender eggs" look like.

State-Change Table (S1 deliverable):

| Step | What Changed in This Step | On-Screen Caption | Shot |
|---|---|---|---|
| 1 | Score an X on the tomato and blanch for 10s; skin curls back | "Peel first so the juice blends into the eggs" | Close-up of hands peeling the skin |
| 2 | Beat 2 eggs with 10g water until fine bubbles form | "2 eggs + 10g water" | Whisking eggs in bowl, scale visible in frame |
| 3 | Pour eggs into hot oil; remove when 70% set | "Take out at 70% cooked" | Close-up of egg edges rippling and folding in the pan |
| 4 | Stir-fry tomatoes until collapsed and sauce turns bright red; return eggs and toss twice | "Wait for tomato juice before adding eggs back" | Low-angle side shot |

Structural Execution: 0–3s chopsticks lift a glossy piece of egg coated in red sauce, giving it a gentle jiggle; 3–9s "Single-serving tomato scrambled eggs—the secret is peeling first"; 9–42s four steps; 42–51s doneness cues: sauce coats the back of a spoon, egg curds spring back when pressed; 51–60s poured over steamed rice and taking a bite, final line: "Never add the eggs before the tomatoes break down."

Most common mistake: cool white range-hood LEDs turning the eggs dull gray. Set white balance specifically for the food so yellow stays vibrant yellow and red stays rich red.
