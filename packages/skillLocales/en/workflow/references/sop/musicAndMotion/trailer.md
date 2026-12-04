# Trailer

Two criteria: **after watching, the viewer can retell "what is about to happen," but cannot say "how it ends."** If it gives away the outcome, it is a spoiler reel; if it fails to show what is about to happen, it is a mood reel. This category has only one job: information control—lock down what to reveal, what to hide, and what to misdirect before making a single cut.

## 1. Applicable / Not Applicable

- Applicable: launch trailers for feature films, series, short dramas, events, courses, and games; teasers, official trailers, and social cutdowns. Long version 90–150 seconds, short version 15–60 seconds.
- Not applicable: the main program itself → `shortDrama/`, `promotionalVideos/`; behind-the-scenes featurettes → `documentariesAndEvents/processDocumentary.md`; pure beat-synced montages → `beatSyncedMontage.md`; sports/event previews → `sportsAndEvents/eventPreview.md`; game promo trailers → `gamingAndAnime/gamePromo.md`.
- **Three acts form the spine of every version**, and short versions compress into those same three acts: a cold open delivers atmosphere without plot events, escalation sharpens the central question, and silence drops right before the title card and release date.

## 2. Must-Ask Before Starting

One at a time. Question 2 matters more than Question 1—a trailer sells a question, not an answer.

1. Which three things must the audience know by the time it ends?—Write them as three sentences.
2. **Which one thing must never be revealed**: the ending, the culprit, the twist, or who that person really is?
3. Is there enough footage from the main program to cut 90 seconds?—If the main program was generated in this project, select from its adopted clips.
4. Are the title and release date finalized?

If the user can't answer, default to conservative values: 120-second long version + 30-second short version, reveal only three things, keep all endings and twists hidden, noting that these can be overridden.

## 3. Specifications

| Item | Long Version (Official Trailer) | Short Version (Teaser / Short Clip) |
|---|---|---|
| Duration | 90–150 seconds | 15–60 seconds |
| Voiceover | 3–6 short declarative lines placed between shots | 0–2 lines; skip if possible |
| Title Card | Appears once, preceded by one beat of silence | Appears once |
| Text Cards | 3–4 words, held < 1 second | 3–4 words, held < 0.5 seconds |

## 4. Structure

120-second long version baseline:

| Segment | Act | Duration | Share | What This Segment Must Accomplish |
|---|---|---|---|---|
| Cold Open | Act 1 | 0–36 s | 0–30% | Wide shots, slow cuts; establish world and protagonist; deliver atmosphere without plot events |
| Escalation | Act 2 | 36–90 s | 30–75% | Clear conflict, faster cuts; layer information so the question grows sharper |
| Silence | Act 3 | 90–102 s | 75–85% | One beat of pause: music cuts out, picture holds |
| Title Card | Act 3 | 102–108 s | 85–90% | Title lands on the loudest hit; typography holds rock-solid |
| Close | Act 3 | 108–120 s | 90–100% | One line of release date or one closing button shot, then cut to black |

30-second short version: Cold Open 0–6 s, Escalation 6–18 s, Silence 18–21 s, Title Card 21–24 s, Close 24–30 s. Double the seconds for a 60-second version; for a 15-second version, drop the silence and structure as 0–3 / 3–9 / 9–11 / 11–15 s.

Three hard constraints: write a one-sentence intent for each act at the very top of the storyboard; let pacing follow the music—pick the music first and pin the three act turns to the music's rises and drops; never skip the beat of silence.

## 5. Asset Checklist

| Asset | Required | Acceptance Standard |
|---|---|---|
| Main Program Footage | Required | Split into two piles: "Safe to Show" and "Never Show," physically separated into two folders |
| Title Treatment | Required | Vector, with safe zone; built in post, never drawn by the model |
| Release Info | Required | Date and title formatted verbatim to the final copy |
| Voiceover | Use if included | 3–6 lines written upfront |
| Music | Required | Selected first; timestamps marked for rises, drops, and silence |
| Character Assets | Only for pickup shots | Reuse the main program's character sheets—do not make new ones |

Most shots come from the main program; generation is used only to fill in "that one missing shot not in the main cut," reusing the main program's visual style text and assets.

## 6. Methodology Calls

All files below are in `references/methods/`.

| Stage | Read | How This Category Uses It |
|---|---|---|
| S1 | [Story Development](../../methods/storyDevelopment.md) Section 7 (Suspense) | Write the information red-line table (Reveal / Hide / Misdirect) first, then one intent sentence per act; a trailer sells one concrete question |
| S2–S3 | [Asset Design](../../methods/assetDesign.md) Section 6 | Reuse adopted assets from the main program without rebuilding; having the lead look like a different person in Act 2 is a fatal failure |
| S4 | [Shot Design](../../methods/shotDesign.md) Sections 2, 7; [Segmentation and Assembly](../../methods/segmentationAndAssembly.md) Section 7; [Sound](../../methods/sound.md) Section 5 | Write prompts only for pickup shots; pull the "widest" shots from the main cut for Act 1 and the "most kinetic" for Act 2; cut dialogue mid-sentence as a splice point |
| S5 | [Canvas and Delivery](../../methods/canvasAndDelivery.md) Section 3 | Lock music first, then cut to the music |
| S6 | [Sound](../../methods/sound.md) Sections 6, 9 | Land the title card on the loudest impact; keep voiceover separated from the score |

Not needed for this category: evidence chains in Scripts and Narration.

## 7. Production Workflow

| Stage | What This Category Does | Deliverable |
|---|---|---|
| S0 | Information red-line table + three-act intents | Specs + red-line table |
| S1 | Lock music first, then arrange shots; mark which beat every cut lands on | Music structure sheet + shot list |
| S2 | Physically quarantine main-program footage into two separate piles | Footage sheet |
| S3 | Title treatment and music structure sheet ready | Graphics and music |
| S4 | Pickup-shot prompts (may be empty) | Pickup-shot list |
| S5 | Cut the three acts to the music | Rough cut |
| S6 | Voiceover, SFX, title card | Mixed cut |
| S7 | Long version + vertical + short version; proofread title and date verbatim | Three final videos |

## 8. Acceptance Checklist

- [ ] Long version is 90–150 seconds; short version is 15–60 seconds
- [ ] All three acts are complete, each with a clear one-sentence intent
- [ ] Zero spoilers: ending, real culprit, and twist are completely hidden
- [ ] Voiceover is ≤ 6 lines, with zero lines explaining what is visible on screen
- [ ] Title card lands on the loudest hit, preceded by a beat of silence, and holds ≥ 1 second
- [ ] Main characters read as the exact same person across all shots
- [ ] Vertical version was re-edited, not cropped
- [ ] Title and release date checked verbatim

## 9. Common Failures and Fixes

| Symptom | Cause | Fix |
|---|---|---|
| Accidentally edited the ending into the trailer | Footage wasn't quarantined | Create a "Never Show" folder so editors never even see it during cutting |
| Cut doesn't sync with music | Cut picture first, added music later | Lock music first and pin the three acts to musical rises and hits |
| Cut keeps getting longer | Too many repetitive shots | Trim repetitive shots in Act 1 and Escalation |
| All atmosphere, no sense of what happens | Escalation lacks concrete conflict | Put three conflicts in Escalation all pointing toward one person or one decision |
| Trailer contains dialogue absent from the main program | Wrote new lines just for the trailer | Only use dialogue from the main program; never add new spoken lines in pickup shots |
| Vertical title card gets cropped | Scaled down horizontal title card | Lay out the title card separately for vertical |

## 10. Example

Examples demonstrate usage only and are not templates; write actual project content to fit your real case.

- Request: "Season 1 of our AI comic drama is finished, and we need a launch trailer."
- Locked values: main program consists of adopted clips from this project; 120-second long version + 30-second short version; release date locked.
- Information red-line table (S0 deliverable):

| Reveal | Hide | Misdirect |
|---|---|---|
| She can hear an object's final words | The price is losing her own memories (show only one shot where she can't recall a friend's name) | Lead viewers to suspect the shopkeeper is the villain |
| The pawnshop is about to be seized by the bank | The bank's young heir also owns a matching brass lock | — |

Three-act intents: Act 1 "Make the viewer see this pawnshop and her hands"; Act 2 "Every time she uses her gift, she loses a piece of herself"; Act 3 "Will she use it one more time?"

| Time | Segment | What Goes Here |
|---|---|---|
| 0–36 s | Cold Open | Wide shot of the pawnshop, her hand touching the brass lock, the line "Don't open that door" |
| 36–90 s | Escalation | Exposing a counterfeit, the property deed, her failing to recognize someone—cuts accelerate |
| 90–102 s | Silence | Music drops out; she stares down at her own hands |
| 102–108 s | Title Card | Title slams in on the loudest hit |
| 108–120 s | Close | Release date + platform, then black |

Most common mistake: cutting the shot where the young heir pulls out the matching brass lock into Escalation—that is Season 1's twist and belongs strictly in "Never Show."
