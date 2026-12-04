# AI Comic Drama

A serialized comic drama generated with video models as **continuous moving visuals**: characters genuinely move and act, and hold the same face across shots. Its spine is a rule that repeatedly forces characters to make choices.

## 1. Applicable / Not Applicable

- Applicable: Non-realistic art styles such as anime, Chinese donghua, or Japanese anime, using video models to generate continuous visuals; serialized runs of 60–120s per episode, 60+ episodes; also applies to trailers and cutdown clips. The story features a rule that repeatedly forces characters to make choices (world rule, identity mismatch, occupational mechanism, or relationship mechanism).
- Not applicable: Photorealistic live-action-style or AI realistic-human short dramas → `portraitDrama.md` (5+ minutes per episode → `landscapeDrama.md`); live-action filming or real-person face-swapping → do not use this file; still frames with pan/zoom and localized motion effects → `motionComic.md`; single brand films or promotional videos → `promotionalVideos/`.
- **One-sentence litmus test: Is the art style non-realistic anime, Chinese donghua, or Japanese anime?** If yes, follow this file; if photorealistic live-action or realistic AI humans, go back to `portraitDrama.md`.
- One more self-check on the story: If you delete that rule, how much of the story remains? Only when deleting it causes the story to collapse does the spine hold; if it can be deleted without breaking the story, add a rule that repeatedly forces characters to make choices first—do not switch categories.

## 2. Must-Ask Questions Before Starting

Ask one at a time.

1. Which art style direction: Japanese anime, Chinese donghua, or 3D-to-2D cel-shaded? — Determines the asset pipeline (the visual style itself is locked with a paragraph of text in Step 2 of the workflow; for photorealistic humans, switch to `portraitDrama.md`).
2. How long per episode, and how many episodes? — Determines clip count and production volume.
3. What is the core rule in the story, and what price must be paid each time it is used? — Determines whether Episode 1 holds up.
4. How is voiceover produced: model-native audio, or external TTS / human voice actors? — Determines how lip-sync shots are written.

If the user cannot answer, fall back to conservative defaults: 90s, produce 12 episodes first to test the waters, native audio (visual style is locked in Step 2, not settled here), and note that these can be overridden; if they cannot articulate a core rule, offer two different mechanisms for them to pick from.

## 3. Specifications

| Item | Starting Value | Notes |
|---|---|---|
| Episode Duration | 60–120s | AI short dramas have largely standardized around 1–2 minutes per episode |
| Episode Count | 60–100 episodes | Produce 12–20 episodes in Season 1 first to test the waters before deciding whether to greenlight the full run |
| Clip Count | Episode duration ÷ single-generation limit of selected model, rounded up | Clip count determines the number of cross-clip drift points, not just budget |

## 4. Structure

90-second episode:

| Segment | Timing | Share | What This Segment Must Accomplish |
|---|---|---|---|
| Rule Surfaces | 0–3s | 0–3.3% | One anomaly: the rule takes effect for the first time, with no terminology explanation |
| Situation & Price | 3–15s | 3.3–16.7% | Why the protagonist cannot live the ordinary way; what it costs not to use the rule |
| Win the First Small Round | 15–45s | 16.7–50% | The rule gives an opportunity with one hand and causes trouble with the other; the protagonist uses it to get something |
| Rule Bites Back | 45–70s | 50–77.8% | The price lands: winning this round costs something else |
| Opponent Counterattacks | 70–90s | 77.8–100% | The opponent makes a logical countermove, leaving a question that must be answered |

60s version: 0–2 / 2–10 / 10–30 / 30–47 / 47–60s; 120s version: 0–4 / 4–20 / 20–60 / 60–93 / 93–120s.

Rule arc: Episodes 1–3 novelty (grants opportunities) → Episodes 4–10 validation (repeatable) → Episodes 11–20 misjudgment (mistaken for pure upside) → Episodes 21–40 payback (the bill comes due) → After Episode 40 boundary (rewritten or ultimate price paid). When the same rule returns a second time, it should make viewers reinterpret the first time.

Three hard constraints: at least one new variation of the rule per episode (new usage, new price, or new boundary), shown visually rather than explained via subtitle terminology; each shot is 4–8s with a clear action start and end inside the shot, not "breathing still images"; fights and VFX must have physical reaction.

## 5. Asset List

| Type | Quantity | Must Build Sheet | Notes |
|---|---|---|---|
| Protagonist | 1 | Yes | Four-view sheet + neutral / smiling close-ups |
| Antagonist | 1 | Yes | Compare side-by-side with protagonist for silhouette, palette, and volume |
| Recurring Supporting Cast | 2–3 | Yes | Comic-drama viewers identify characters by color blocks; palettes must not clash |
| Master Locations | 4–6 | Yes | One sheet per location |
| Rule Props | 2–4 | Yes | Emblems, vessels, interfaces, credentials; the rule becomes visible through them |
| Outfit / Injury Variants | Per episode | No | Modify from the previous state and name the new state independently |

All visuals are generated; keep only one identity source per face.

## 6. Methodology References

All files below are located in `references/methods/`.

| Stage | Read | How to Use for This Category |
|---|---|---|
| S1 | [Story Development](../../methods/storyDevelopment.md) Sections 1, 2 or 3 (read 2 for an idea, 3 for a novel), 4, 8, 10, 11, 12; [Format Rules / Script](../../methods/formatRules/script.md) | Write the rule as one actionable sentence first, then outline episodes using Card 1 / Card 2; write Episode 1 using the "four things" in Section 10; change only one aspect of the rule per episode |
| S2–S3 | [Asset Design](../../methods/assetDesign.md) Sections 1–7 | Screen characters by palette separability and locations by reuse count; pass testing on the four core sheets (protagonist, antagonist, main location, rule prop) first |
| S4 | [Segmentation & Assembly](../../methods/segmentationAndAssembly.md) Sections 2–10; [Shot Design](../../methods/shotDesign.md); [Acting & Movement](../../methods/actingAndMovement.md) Sections 10, 11; [Lighting & Color](../../methods/lightingAndColor.md) Section 4; [Sound](../../methods/sound.md) Section 5 | Pack 3–5 shots per clip; write dialogue shots, action/fight shots, and empty-scene shots separately; write five-stage contact and impact feel for fights |
| S5 | [Segmentation & Assembly](../../methods/segmentationAndAssembly.md) Section 9; [Generation & Revision](../../methods/generationAndRevision.md) | Complete all of Episode 1 first; revise the prompt first when a generation fails |
| S6 | [Sound](../../methods/sound.md) Section 9 | When using external voiceover, lock voiceover before lip-sync; add SFX on rule trigger points |

Not applicable to this category: Scripts & Narration.

## 7. Production Workflow

| Stage | What This Category Does | Output |
|---|---|---|
| S0 | Lock episode duration, episode count, and clip count | Spec sheet |
| S1 | Rule card → 12-episode outline → Episode 1 script | Rule card + episode outline + Episode 1 script |
| S2 | Inventory characters, locations, and rule props | Asset table |
| S3 | Build and test the four core sheets first | Adopted assets |
| S4 | Produce the full-episode storyboard first (per-shot seconds, 4–8s per shot), verify total duration, then group into clips and write clip-by-clip prompts; put dialogue shots into standalone clips instead of fixing clip count and slicing evenly; after grouping, update "TBD after clip splitting" for single-episode characters in the asset table to the actual clip counts | Full-episode storyboard + per-episode prompts |
| S5 | Run Episode 1 end-to-end before batch production | Adopted clips |
| S6 | Voiceover, SFX, subtitles | Mixed master |
| S7 | Accept against Section 8 | Final episodes + asset list, episode list, prompts, and clips |

## 8. Acceptance Checklist

- [ ] Episode is 60–120s; clip count matches Section 3; 3–5 shots per clip, 4–8s per shot
- [ ] Protagonist is recognizable as the same person across different actions, shot scales, and locations (test records preserved)
- [ ] At least one new rule variation per episode, shown visibly on screen
- [ ] Fights and VFX have physical reaction rather than blurring past in slow motion
- [ ] Lip-sync matches dialogue shots
- [ ] Cross-episode continuity: at least three of outfit, injuries, prop state, and rule price match across episodes

## 9. Common Failures & Fixes

| Symptom | Cause | Fix |
|---|---|---|
| Subtle "breathing" stills masquerading as comic drama | Using motion-comic methods for a comic drama | Every shot must have an action start, end, and result—or switch to `motionComic.md` |
| Lore explained via subtitles | Rule was not turned into a visible event | Make the rule block someone from entering, prevent hiding, force taking the wrong side, or strip resources |
| Every episode repeats the same payoff | The rule never escalates | Advance to the next stage along the rule arc |
| Cramming 12 shots into 30 seconds | Writing prompts with an editing mindset | Cut down to 3–5 shots and write cut points in absolute seconds |
| Audio and visuals out of sync | Generating visuals before voiceover | Lock voiceover duration first, then write the action timeline to vocal beats |
| Unrealistic viral expectations | High market supply, low hit rate | Produce 12–20 episodes first to test the waters and use data to decide whether to expand |
| Rule's price is told, not shown | The price has no visual representation | Land the price on a visible behavior: she cannot recall an acquaintance's name or mistakes someone for another person |
| Character's hair color changes between two episodes | Variant rebuilt from the master sheet | Modify from the previous episode's adopted state |
| Fights look like slow-motion playback | Contact and reaction omitted | Write five-stage contact and impact feel; keep full fight real-time and slow down only at the moment of impact |

## 10. Example

This example illustrates usage only and is not a template; write actual project content as needed.

- Request: "I want to make a Chinese-style comic drama where the heroine has a special ability, but using it comes at a cost."
- Locked values: Chinese donghua, 90s, produce 12 episodes first to test, native audio; single-generation limit calculated at 15s → 6 clips per episode.
- Rule card: Touching an object lets her hear the last sentence spoken by its previous owner; the cost is forgetting one memory of her own per listen; the rule's boundary is held back until after Episode 40.

| Timing | Segment | Visuals & Sound |
|---|---|---|
| 0–3s | Rule Surfaces | Pawnshop apprentice Xiaohe touches a bronze padlock; a woman's voice echoes in her ear, "Don't open the door," and her fingers freeze |
| 3–15s | Situation & Price | The shopkeeper orders her to appraise a batch of shady antiques within three days, or the pawnshop goes to the money house; without the ability she cannot tell real from fake, and each use erases a memory—she already cannot remember her mother's face |
| 15–45s | Win the First Small Round | She touches and spots a counterfeit, exposes the money house's man in front of everyone, and wins back the pawnshop deed |
| 45–70s | Rule Bites Back | She forgets what the shopkeeper looks like and hands the deed to a money-house enforcer impersonating the shopkeeper |
| 70–90s | Opponent Counterattacks | The money house's young master walks in holding the deed—and another identical bronze padlock in his hand. Can he hear it too? |

Action timeline and physics for the Rule Surfaces shot (excerpt):

```text
[Action Timeline] Shot 1 — (0.0–4.0s) Camera position and framing locked, close-up on Xiaohe's right hand and the bronze padlock. 0.5s Her fingertips touch the lock surface; 1.0s An off-screen woman whispers, "Don't open the door."; 1.6s Her fingers halt, knuckles turning white; 2.8s She slowly pulls her hand back half an inch while the bronze lock stays put. Hard cut at 4.0s.
[Physics] A thin layer of green patina coats the bronze lock, leaving a bright smudge where her fingertips pressed; the lock is heavy and does not sway when she pulls her hand away.
[Dialogue] Off-screen woman (1.0–1.6s): "Don't open the door." No one on screen is speaking; Xiaohe's lips remain closed.
```

Most common mistake: explaining terms like "object-reading art" with subtitles. Showing her touch the lock, hear the voice, and freeze her hand is clearer than any subtitle.
