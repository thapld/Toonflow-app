# Fan Edit & Mashup

Say something of your own using someone else's visuals. Keep only one thesis, and the video must include **"what you added"**—commentary, structural reframing, counterpoint, or rhythm; splicing original clips back-to-back does not count as a fan edit.

## 1. Applicable / Not Applicable

- **Applicable**: Re-editing existing works (game PVs, cinematics, gameplay streams, anime, film/TV, official promo assets): beat-synced edits, theme/character tributes, narrative reframing, comedy/meme edits, AMVs; vertical 15–90s, horizontal 1–3 min.
- **Not Applicable**: Official game promo → `gamePromo.md`; your own gameplay → `gameplayEdit.md`; original character showcase → `characterShort.md`; explaining a work in depth → `educationalVideos/filmCommentary.md`; pure re-uploads or unedited scene rips → Do not produce.
- **Main Spine**: Editing; AI generation supplements only transitions, conceptual inserts, and personal expression beats.

## 2. Essential Pre-Production Questions

Ask one at a time; skip what is already known.

1. What is the "thesis" of this edit: a character, a relationship, or an emotion? — Only one per video.
2. What source episodes or official assets do you have on hand? — Determines how tight your cut cadence can be.
3. Which music track are you using, and roughly what is its BPM/tempo? — Music dictates structure and cut points.
4. Target format and length: vertical 15–90s, or horizontal 1–3 min?

If the user replies *"either is fine"* twice, fall back to conservative defaults: 60s vertical—noting that defaults can be overridden. If they cannot state a thesis, offer two specific angles for them to choose between.

## 3. Specifications

| Item | Baseline | Notes |
|---|---|---|
| Duration | Vertical 15–90s; horizontal 1–3 min | One thesis per video |
| Single Clip | Mostly 1–3s, emotional beats 4–6s; never exceed 6s on any single clip | |
| Total Source Quota | ≤ 2/3 of the full runtime; never play key plot twists, endings, or spoilers in full | Preserve intrigue so viewers want to watch the original work |
| Music | Lock the track first; tempo dictates segments and cut points | |

## 4. Structure

60s vertical beat-synced mashup:

| Segment | Duration | Share | What This Segment Must Accomplish |
|---|---|---|---|
| Hook | 0–6s | 0–10% | Hardest-hitting frame + a punchy 3–7 word thesis line; deliver emotion before exposition |
| Set the Rule | 6–15s | 10–25% | One caption telling viewers *"what this is about,"* staying strictly on-theme from here on |
| Escalation Stack | 15–42s | 25–70% | Cut on downbeats, push/zoom on offbeats; rotate clips to layer emotion step by step |
| Drop / Climax | 42–54s | 70–90% | Chorus or musical drop; save the longest clip for pure emotional payoff |
| Loop / Close | 54–60s | 90–100% | Callback to the opening frame for a loop, or leave one lingering rhetorical question |

Horizontal edits scale by the exact same proportions.

Three hard constraints: one edit has only one thesis; music drives structure, never the other way around; never play out key twists, endings, or peak moments in full—the goal is leaving viewers wanting to check out the original work.

## 5. Asset List

| Type | Notes |
|---|---|
| Source Footage Library | Named by source, character, and emotion; log origin timestamp and duration for every clip |
| Music | Log BPM/tempo and section beat markers |
| Sound Effects | Impacts, risers, whoosh/transition hits |
| Caption Template | 4–7 words at a time |

When using AI-generated shots for transitions or conceptual inserts, match the color grade and pacing of the source footage.

## 6. Methodology Invocation

All files below are in `references/methods/`.

| Stage | Read | How This Category Uses It |
|---|---|---|
| S1 | [Scripts & Narration](../../methods/scriptsAndNarration.md) Sec. 1 | Pick the track first, write a one-line thesis, then list source clips; if the three don't click, change the track |
| S2–S3 | — | Bucket footage by character and emotion; no asset sheets needed |
| S4 | [Shot Design](../../methods/shotDesign.md) Sec. 4; [Prompt Writing](../../methods/promptWriting.md) Sec. 2 | Write prompts only for supplemental transitions/conceptual shots; mark music beats to build a Beat-Cut Sheet with exact durations per clip |
| S5 | [Canvas & Delivery](../../methods/canvasAndDelivery.md) Sec. 3 | Rough assembly → beat sync → speed ramping → transitions; swap weak shots immediately instead of forcing them |
| S6 | [Sound](../../methods/sound.md) Sec. 3 | Music leads, SFX punctuate key beats |

Not applicable to this category: Story & Scriptwriting, Asset Design, Acting & Movement, Segmentation & Assembly.

## 7. Production Workflow

| Stage | What This Category Does | Deliverable |
|---|---|---|
| S0 | Lock thesis and duration | Spec Sheet |
| S1 | Track + Thesis Line + Source Clip List | Three Deliverables |
| S2 | Audit and bucket source clips | Footage Table |
| S3 | Skip | — |
| S4 | Beat-Cut Sheet (with per-clip durations); prompts for supplemental shots (can be empty) | Beat-Cut Sheet |
| S5 | Rough assembly → beat sync → speed ramping → transitions | Rough Cut |
| S6 | Music, SFX, captions | Final Cut |
| S7 | Section 8 Checklist | Final Cut |

## 8. Acceptance Checklist

- [ ] Duration matches Section 3
- [ ] Total source quota ≤ 2/3 of runtime; single clip ≤ 6s; key twists and peak scenes are not played in full
- [ ] Thesis can be stated in one sentence, with no competing second thesis
- [ ] Cuts land cleanly on strong beats; mid-section builds clear momentum

## 9. Common Failures & Fixes

| Symptom | Cause | Fix |
|---|---|---|
| Random clip dump with no theme | Picked pretty shots before deciding what to say | Write the thesis first, then select clips strictly to serve it |
| Monotonous rhythm start to finish | Cutting on every single beat blindly | Tighten cuts in the build-up, hold longer shots on the chorus, leave breathing room at the end |
| Looks like an official trailer | Copied official tone and graphics | Inject a personal point of view and replace official title cards |
| Viewers don't seek out the original work | Played the entire climax uncut | Cut right at the peak so viewers want to see what happens next |

## 10. Example

This example illustrates usage only, not a template; write actual project content according to real needs (game is illustrative).

- **Brief**: "Want to make a side-character tribute mashup from a game's story cutscenes."
- **Defaults Applied**: 60s vertical.
- **Thesis**: *"Every time this supporting character appears, he's taking a hit for the protagonist."*

Beat-Cut Sheet: 0–6s the very first time he blocks a blade, 2s; 6–15s caption *"He always steps in front"*; 15–42s rapid rotation of five different times he shields the hero, 1–3s each; 42–54s chorus hits on the one quiet shot where he looks back at the protagonist, held for 4s; 54–60s loops back to the first blade-block.

Most common mistake: letting the entire official climax cutscene play out during the drop. Cut right at the emotional hook so viewers want to play or watch the original.
