# Fan Support

Criterion: **One slogan, a few fan moments, one collective eruption—and by the end, the emotion stands firm.** You can make a fan support film even without match footage: original illustrations, hand-drawn stands, fan selfies, spoken memories, original chants and sing-alongs, and data visualizations.

## 1. Applicable / Not Applicable

- Applicable: Pre-match rallying, post-match thank-you, player birthdays and farewells, terrace/stand culture, supporters' club recruitment, away-trip diaries; short version 30 sec, long version 90–180 sec.
- Not applicable: Match result recaps → `eventHighlights.md`; pre-match informational previews → `eventPreview.md`.
- **One-line criterion: Are the protagonists the people in the stands and that single slogan?** If yes, follow this file; if the focus is on match plays, go to `eventHighlights.md`.

## 2. Must-Ask Before Starting

One question at a time.

1. Who is the support for: the team, a specific player, or the supporters' club itself? — Determines hero visuals and forms of address.
2. What footage do you have: fan-shot clips from the stands, away-trip footage, or purely generated illustrations and atmosphere? — Determines the ratio of live-action to generated material.
3. Is the emotional landing hype, warm, or a farewell? — Determines music tempo and pacing.
4. Are we making a 30-second short version or a 90–180 second long version? — Determines the number of memory beats.

If unable to answer, fall back to conservative defaults: 30-second short version with a "hype" emotional landing, noting that defaults can be overridden.

## 3. Specifications

| Item | Short Version | Long Version |
|---|---|---|
| Duration | 30 sec | 90 / 120 / 180 sec (120 sec baseline) |
| Slogan | 1 line for the entire film | 1 line for the entire film |
| Captions | Avoid bottom and right edges of frame so the slogan is never obscured | Same as left |

## 4. Structure

| Segment | Short Version | Long Version (120 sec) | Share | What This Segment Must Accomplish |
|---|---|---|---|---|
| Emotion First | 0–3 sec | 0–12 sec | 0–10% | One shot sets the tone: stands, rain, scarf, empty stadium; no title intro |
| Who We Are | 3–9 sec | 12–36 sec | 10–30% | Which city, which team, which crowd; one slogan or one place name |
| Memory Beats | 9–21 sec | 36–84 sec | 30–70% | 3 moments in short version, 5 in long version: post-goal hugs, away trips, veteran fans, kids |
| Collective Shot | 21–27 sec | 84–108 sec | 70–90% | Sing-along, drumbeats, and flags rising together—the emotional peak of the film |
| One-Line Landing | 27–30 sec | 108–120 sec | 90–100% | Slogan, date, or "See you next match"; hard hold, no fade-out |

Scale 90-second and 180-second cuts using the same percentage shares.

Three hard constraints: Only chant one slogan per video; give the peak to the collective shot with one beat of quiet before and after it; never attack opponents or provoke flame wars.

## 5. Asset Checklist

| Asset | Required? | Acceptance Standard |
|---|---|---|
| Stands & Away-Trip Footage | Required | Categorized by stands, streets, away trips, and family |
| Slogan & Typography | Required | Unified typeface and size; overlaid in post, never drawn by the model |
| Supporters' Club Crest/Logo | Required if available | Vector graphic, composited in post |
| Music & Chant Track | Required | Clear beat markers and sing-along sections |

Generation only fills in atmospheric shots (empty stadium, floodlights, flags, original-illustration-style stands); never generate real player faces, and never cut generated shots between real-person close-ups.

## 6. Methodology References

All files below are under `references/methods/`.

| Stage | Read | How to Apply in This Category |
|---|---|---|
| S1 | [Scripts & Narration](../../methods/scriptsAndNarration.md) Sections 1, 5 | Do not write a script; write one slogan + 3–5 memory beats, labeling each beat with its footage source |
| S2–S3 | [Asset Design](../../methods/assetDesign.md) Section 1 | Do not build character sheets; create only slogan title cards, date end cards, and caption templates |
| S4 | [Shot Design](../../methods/shotDesign.md) Section 7; [Lighting & Color](../../methods/lightingAndColor.md) Section 7; [Prompt Writing](../../methods/promptWriting.md) Section 2 | Write prompts only for atmospheric pickup shots, one sentence and one delivery goal per shot; match color grading to live-action footage |
| S5 | [Canvas & Delivery](../../methods/canvasAndDelivery.md) Section 3 | Sequence the memory beats first, then see which atmospheric pickup shots are missing |
| S6 | [Sound](../../methods/sound.md) Sections 2, 6 | Prioritize ambient venue sound and duck music; do not cover sing-along sections with captions |

Not applicable to this category: Story Development, Acting & Movement, Segmentation & Assembly.

## 7. Production Workflow

| Stage | What This Category Does | Output |
|---|---|---|
| S0 | Lock duration, emotional landing, and one slogan | Spec sheet |
| S1 | One slogan + memory beats | Script |
| S2 | Inventory stands, away trips, music, and crests | Asset table |
| S3 | Slogan title card, date end card, caption template | Templates |
| S4 | Atmospheric pickup shot prompts (can be empty) | Pickup list |
| S5 | Sequence memory beats → add pickup shots | Rough cut |
| S6 | Ambient sound, music, slogan captions | Mix |
| S7 | Verify against Section 8 checklist | Final cut |

## 8. Acceptance Checklist

- [ ] No generated real player faces
- [ ] Slogan and date verified character by character; only one slogan across the entire film
- [ ] Peak given to the collective shot, with one beat of quiet before and after
- [ ] Duration and five-segment proportions follow the table

## 9. Common Failures & Fixes

| Symptom | Cause | Fix |
|---|---|---|
| Player faces look "almost right yet wrong" | Used generation to replace real people | Cut them; replace with back views, silhouettes, or wide shots |
| Emotion stays maxed out the whole way, leaving viewers numb at the end | No landing or breathing room | Give the peak to the collective shot, and leave quiet before and after |
| Sing-along gets buried by the soundtrack | Soundtrack pushed too loud | Duck the soundtrack during the sing-along and keep live crowd audio as the main track |

## 10. Example

The example only demonstrates usage and is not a template; write actual project details based on real content.

- Request: "Our supporters' association wants a fan support video for the final home match."
- Resolved defaults: 30-second short version; "hype" landing; footage from member-shot photos of the stands and away trips.

Memory beats list (S1 output):
- Memory Beat 1: Singing together on the away-trip coach
- Memory Beat 2: A white-haired veteran fan in the stands
- Memory Beat 3: Back view of a kid entering the stadium for the first time

Structure execution: 0–3 sec a scarf held up in the rain; 3–9 sec "North Stand, Ten Years"; 9–21 sec the three moments cut in sequentially; 21–27 sec scarves raised across the entire stadium at once; 27–30 sec slogan "We're Still Here," hard hold.

Most common mistake: Blasting music at full volume from start to finish. Leave half a second of quiet right before the collective sing-along kicks in at 21 sec so the explosion lands with impact.
