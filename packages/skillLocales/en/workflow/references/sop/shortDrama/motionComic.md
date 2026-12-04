# Motion Comic

Comic videos made with **still frames + deterministic layer motion**: panel-by-panel progression, pan/zoom/tilt, localized motion effects (blinking, hair strands, lip movement), voiceover, and subtitles. The cost sits in "drawing" and "compositing," not in "video generation."

## 1. Applicable / Not Applicable

- Applicable: Turning existing comics, webtoons, or IP illustrations into video; or when budget/schedule does not allow continuous video generation. Serialized portrait episodes of 60–90s.
- Not applicable: Continuous acting, broad body motion, or long fight takes → `aiComicDrama.md`; live-action filming → do not use this file; standalone brand, product, or city promos → `promotionalVideos/`.
- **One-sentence litmus test: Is there continuous "moving from A to B" motion inside the frame?** If there is only scaling, translation, and layer parallax, follow this file; if a character completes a full continuous action, go to `aiComicDrama.md`.

## 2. Must-Ask Questions Before Starting

Ask one at a time.

1. Where do the visuals come from: existing comic/illustration artwork on hand, or newly drawn? — Determines workload and consistency baseline.
2. How long per episode, and how many episodes? — Determines panel density and throughput.
3. What tier of motion effects: subtle motion (breathing, hair sway), medium motion (pan/zoom + localized motion), or near-animation? — Determines cost and failure rate.
4. How is voiceover produced: TTS, human voice actors, or silent first to check pacing? — Determines lip-sync and pauses.

If unable to answer, fall back to conservative defaults: newly drawn, 60s, medium motion, TTS, noting these can be overridden.

## 3. Specifications

| Item | Starting Value | Notes |
|---|---|---|
| Episode Duration | 60–90s | 60s is the floor |
| Panels | 3–5s per panel; 12–20 panels for 60s, 18–30 panels for 90s | Panel count = episode duration ÷ panel duration; any panel over 6s must be carried by camera move or dialogue |
| Dialogue | ≤ 12 lines per episode, one line per panel | |

## 4. Structure

60-second episode:

| Segment | Timing | Share | What This Segment Must Accomplish |
|---|---|---|---|
| Still-Frame Hook | 0–2s | 0–3.3% | One information-packed illustration: characters inside a conflict scene, never scenery |
| Three-Panel Push | 2–10s | 3.3–16.7% | Three panels, three lines; each panel swaps in one piece of information (who, what they want, what blocks them) |
| Dialogue & Motion | 10–40s | 16.7–66.7% | One visual change every 3–5s (panel cut, pan/zoom, localized motion); dialogue drives conflict forward |
| Twist Freeze-Frame | 40–52s | 66.7–86.7% | One big splash panel that flips everything understood so far |
| Episode Ending | 52–60s | 86.7–100% | One line or action leaving a question that must be answered |

90s version at the same ratios: 0–3 / 3–15 / 15–60 / 60–78 / 78–90s.

Series level: within the first 10 seconds of Episode 1, viewers must grasp "what rule and what relationships are in play"; deliver one small settlement every 5 episodes; the final episode answers the main question.

Three hard constraints: at least one visual change every 3–5s; ≤ 12 lines per episode, one line per panel; end the episode on a half-finished sentence or a suspended action.

## 5. Asset List

| Type | Quantity | Must Build Sheet | Notes |
|---|---|---|---|
| Protagonist Design | 1 set | Yes | Three-view sheet + 6–9 expressions (happy, angry, sad, shocked, awkward, cold, laughing, crying) |
| Supporting Cast Design | 2–3 | Yes | Distinguish by hair color, silhouette, and outfit color blocks |
| Locations | 3–5 | Yes (layered) | Split each into foreground, midground, and background layers for parallax and pan/zoom; lock one 3/4 perspective |
| Props | 2–4 | Script-dependent | Evidence, tokens, phone UI; must be movable independently |
| Motion Effect Assets | Per panel | No | Blinking, lip shapes, hair sway, rain/snow, light flares—each a 2–3 frame loop |

**Layering is a hard requirement**: without separated layers, you can only zoom/pan the flat image with no parallax, making it look like a slideshow. Generation is used only for asset illustrations and a few localized-motion shots (rain, smoke, light); frame motion comes from compositing parameters, not video generation.

## 6. Methodology References

All files below are located in `references/methods/`.

| Stage | Read | How to Use for This Category |
|---|---|---|
| S1 | [Story Development](../../methods/storyDevelopment.md) Sections 5, 6, 8, 10; [Format Rules / Script](../../methods/formatRules/script.md) Section 5 | Write a "panel script" instead of a full storyboard: one line of dialogue and one visual task per panel; ≤ 38 characters (approx. 15–20 English words) per line |
| S2–S3 | [Asset Design](../../methods/assetDesign.md) Sections 1–7; [Format Rules / Assets](../../methods/formatRules/assets.md) | Complete all expressions before starting production; preserve identical framing and light direction when exporting layers; build variants from the previous state |
| S4 | [Shot Design](../../methods/shotDesign.md) Sections 2, 3; [Lighting & Color](../../methods/lightingAndColor.md) Section 6 (2D control targets) | Write motion parameters per panel (start/end scale, translation, duration, easing, loop flag); write video prompts only for standalone localized-motion shots |
| S5 | [Generation & Revision](../../methods/generationAndRevision.md) | Used only for localized-motion shots |
| S6 | [Sound](../../methods/sound.md) Section 9 | Lock voiceover first, then arrange panel timings and lip-sync |

Not applicable to this category: Segmentation & Assembly (no continuous video generation), and motion mechanics in Acting & Movement.

## 7. Production Workflow

| Stage | What This Category Does | Output |
|---|---|---|
| S0 | Lock motion tier and panel count per episode | Spec sheet + panel count table |
| S1 | Panel script | Panel table (panel #, duration, line, motion effect) |
| S2 | Audit existing artwork first so reusable panels are not redrawn; fill missing expressions | Asset table + gap list |
| S3 | Protagonist three-view sheet, expressions, 3–5 layered locations | Adopted assets |
| S4 | Per-panel motion parameters; prompts only for the few localized-motion shots | Motion parameter sheet |
| S5 | Composite from parameters; generate localized-motion shots and overlay them | Composited cut |
| S6 | Voiceover, lip-sync, subtitles, SFX | Mixed version |
| S7 | Accept against Section 8 | Final cut |

## 8. Acceptance Checklist

- [ ] 60–90s per episode; 12–20 panels for 60s, 18–30 panels for 90s
- [ ] 3–5s per panel, no panel over 6s; a visual change every 3–5s
- [ ] ≤ 12 lines per episode, one line per panel; ≤ 38 characters (approx. 15–20 English words) per line
- [ ] Foreground, midground, and background hierarchy is clean, with no misalignment or clipped edges during pans/zooms
- [ ] Character consistency across panels: hair color, eye color, outfit, scar/mole placement
- [ ] Dialogue takes priority with score ducked underneath; lip-sync and pauses match voiceover
- [ ] Subtitles do not cover faces and stay clear of bottom and right screen margins

## 9. Common Failures & Fixes

| Symptom | Cause | Fix |
|---|---|---|
| Feels like a slideshow—one image sits still for 10 seconds | Too few panels and no motion effects | Fill up to the spec panel count and give every panel a pan/zoom or localized motion |
| Motion is too aggressive, like slide transitions | Excessive translation or scaling | Keep per-panel translation ≤ 8% of frame and scale within 1.0→1.15; use easing instead of linear curves |
| Clipped edges or misaligned layers | Layers were not aligned during export | Export all three layers from the exact same composition with 5% bleed margin on every edge |
| Voiceover outpaces visuals | Built visuals before recording voiceover | Lock voiceover duration first, then time the panels to it |
| Not enough expressions; dialogue does all the work | Skipped building enough expressions | Finish all 6–9 expressions before splitting into panels |
| Background perspective clashes with character | Location perspectives don't match | Lock locations to one 3/4 perspective and pose characters to match it |
| Second half of 90s version drags | Copied panel count from the 60s version | Re-time to 18–30 panels, allocating extra panels to the twist and ending |
| Rain/snow VFX covers the face | Particle layer placed above the character layer | Move particles behind the character layer or mask out the facial area |
| Same character grows and shrinks randomly across panels | No screen-scale standard set for characters | Define a target character height ratio per shot scale and apply it across the episode |

## 10. Example

This example illustrates usage only and is not a template; write actual project content as needed.

- Request: "I have a webtoon I drew myself and want to turn it into a vertical motion comic."
- Locked values: Existing webtoon, 60s, medium motion, TTS; 60s laid out at 3–5s per panel = 15 panels.
- One-liner: The question at the end of Episode 1 is "Why does the person behind the door recognize this cat?"

Panel table (excerpt):

| Panel # | Timing | Dialogue | Visual Task | Motion Parameters |
|---|---|---|---|---|
| 01 | 0–2s | — | Still-Frame Hook: On a rainy night, a delivery rider stands at a stranger's doorway holding a soaked cat | Scale 1.00→1.06, ease-out, rain streak layer looping |
| 02 | 2–5s | "Is this your cat?" | The door opens a crack | Door panel layer pans horizontally 3%, ease-in-out |
| 03 | 5–8s | "His name is Bean." | Half a face appears in the doorway gap | Character layer shifts up 2%, 2-frame eye blink |
| 04 | 8–10s | "But he went missing three years ago." | Extreme close-up of the cat's eyes | Scale 1.10→1.15, pupil layer slightly dilates |
| …… | | | | |
| 11 | 40–52s | "The person who gave him away that day was you." | Twist Freeze-Frame: One big splash panel—a three-year-old photo of the delivery rider taped to the wall | Parallax: foreground doorframe 4%, background wall 1% |
| 15 | 57–60s | "You…" | Episode Ending: The delivery rider steps back half a pace; his umbrella drops to the ground | Umbrella layer drops 6%, stops with no loop |

Most common mistake: cramming two lines of dialogue into the twist panel. One line per panel—move the second line to the next panel.
