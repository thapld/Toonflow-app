# Event Highlights

Only **sequence things that have already happened**. Criterion: Play the first 3 seconds on mute—can you tell who won? If not, reorder the result banner; if you can tell who won, yet cannot explain the cause-and-effect between plays, recut the play sequence.

## 1. Applicable / Not Applicable

- Applicable: Single-match highlights, round and season recaps, individual player reels, tournament weekly roundups; vertical clips 60–90 sec, horizontal full-match highlights 3–8 min.
- Not applicable: Full match replays and long-form tactical breakdowns; pre-match hype → `eventPreview.md`; fan emotion → `fanSupport.md`; movement breakdowns → `sportsTutorial.md`.
- The main workflow is editing; when only editing is needed and no generation is required, clarify the boundary per Section 1 of `sopRouting.md`.

## 2. Must-Ask Before Starting

One question at a time.

1. What is the result: score, comeback, personal record? Write it in one sentence. — Determines what goes into the first 3 seconds.
2. Who is watching: home team fans, neutral viewers, people who didn't watch the game? — The definition of "the result" differs across these three audiences.
3. How many camera angles do you have, and is there ambient venue audio or a commentary track? — Determines editing and audio mixing approach.
4. Are we making one video, or a "main film + clip pack"? — Determines duration tier.

If unable to answer, fall back to conservative defaults: 60-second vertical short version, aimed at neutral viewers, noting that defaults can be overridden.

## 3. Specifications

| Item | Short Version (Vertical Clip) | Long Version (Horizontal Full Match) |
|---|---|---|
| Duration | 60–90 sec | 3–8 min |
| Result appearance | First 3 sec | First 15 sec |
| Number of plays | 3–6 plays, 8–12 sec each | 9–24 plays, 8–12 sec each |
| Cut pacing | Cut every 2–3 sec within a play; 8–10 sec for scoring shots | Same as left |

## 4. Structure

Two baselines—60-second short version and 5-minute long version:

| Segment | Short Version | Long Version | Share | What This Segment Must Accomplish |
|---|---|---|---|---|
| Result Banner | 0–3 sec | 0–15 sec | 0–5% | Score, win/loss, or the most explosive goal/shot; one title card clearly stating who won |
| Reverse Context | 3–9 sec | 15–45 sec | 5–15% | Why it's worth watching: pre-match expectations, ranking gap, rivalry |
| Play Sequence | 9–45 sec | 45–225 sec | 15–75% | 4 plays in short version, 15 plays in long version, ordered by cause and effect |
| Decisive Play | 45–54 sec | 225–270 sec | 75–90% | The moment that decided the match; show one complete play without chopping it up |
| Freeze Outro | 54–60 sec | 270–300 sec | 90–100% | Final result, key stats, next match |

When extending the short version to 90 seconds, keep the durations of Result Banner, Reverse Context, Decisive Play, and Outro unchanged, and allocate all extra time to the Play Sequence. If there are fewer than 3 highlight plays, do not make a highlights reel—make a single clip instead; if there are more than 24, split into a "main film + clip pack." There must be cause and effect between plays: why this play happened and what it changed—piling up goals is a raw footage dump, not highlights.

## 5. Asset Checklist

| Asset | Required? | Acceptance Standard |
|---|---|---|
| Result Sheet | Required | Timecode, score, player, event type, aligned row by row—simultaneously determines edit order and captions |
| Camera Priority Table | Required for multi-cam | Main camera for scoring; cut to crowd and bench for reactions |
| Commentary Track | Use if available | Layered separately from ambient venue audio |
| Scorebug & Stat Bar Templates | Required | Fixed font size, placement, and safe zone |
| Cover First Frame | Required | Uses the result shot |

**Never generate match footage, team crests, jerseys, or player faces**; for slow motion, speed-ramp the source footage itself rather than using AI frame generation to fabricate moments. Only use generation to fill in transitions, empty/establishing B-roll, and stat bar backgrounds.

## 6. Methodology References

All files below are under `references/methods/`.

| Stage | Read | How to Apply in This Category |
|---|---|---|
| S1 | [Scripts & Narration](../../methods/scriptsAndNarration.md) Sections 1, 3 | Do not write a script; write a result sheet + play sequence; label each play with "what changed" |
| S2–S3 | — | Do not create character sheets; create only scorebugs, stat bars, and cover first frame |
| S4 | [Shot Design](../../methods/shotDesign.md) Section 4; [Prompt Writing](../../methods/promptWriting.md) Section 2 | Write prompts only for pickup shots (transitions, establishing B-roll, stat bar backgrounds), one sentence and one delivery goal per shot |
| S5 | [Canvas & Delivery](../../methods/canvasAndDelivery.md) Section 3 | Cut plays first, then add pickup shots; insert pickup shots between plays, never inside an action |
| S6 | [Sound](../../methods/sound.md) Sections 2, 6 | Lay ambient venue audio as bed, lift commentary on peaks, duck music out of the way; proofread scores and player names character by character |

Not applicable to this category: Story Development, Asset Design, Acting & Movement, Segmentation & Assembly.

## 7. Production Workflow

| Stage | What This Category Does | Output |
|---|---|---|
| S0 | Lock one-sentence result and duration tier first | Specs |
| S1 | Result sheet + play sequence | Result sheet |
| S2 | Multi-cam footage, commentary track, score stats | Asset table |
| S3 | Scorebugs, stat bars, cover first frame | Graphic assets |
| S4 | Pickup shot prompts (can be empty) | Pickup list |
| S5 | Cut plays → add pickup shots | Rough cut |
| S6 | Venue audio, commentary, music, captions | Mix |
| S7 | Verify against Section 8 checklist | Short version + long version |

## 8. Acceptance Checklist

- [ ] Duration and play count follow Section 3
- [ ] Score or most explosive shot appears in the first 3 seconds (within 15 seconds for long version)
- [ ] Every play clearly states "what changed"
- [ ] The decisive play is given at least 8 full seconds
- [ ] Scores, timecodes, player names, and jersey numbers verified character by character
- [ ] No generated match footage, team crests, jerseys, or player faces
- [ ] Full-screen impact effects (white flashes, screen shakes) ≤ 3 instances
- [ ] Vertical and horizontal versions each stand on their own—not cropped from the edges

## 9. Common Failures & Fixes

| Symptom | Cause | Fix |
|---|---|---|
| Just a pile of goals; after watching you still don't know who won | Result wasn't placed upfront | Add a result banner at the opening; reorder plays by cause and effect |
| Neutral viewers don't understand the background | Assumed viewers watched the match | Add a one-line title card in the Reverse Context segment |
| Subject runs out of frame in vertical version | Hard center crop | Track the subject when reframing from horizontal to vertical |
| Music drowns out commentary | Music pushed full-blast throughout | Duck music during commentary segments |
| Scorebug doesn't match actual score | Didn't check against the result sheet while editing | Pull each play's scorebug directly from the result sheet, never from memory |
| Neutral viewers don't know who is who | Players only have jersey numbers | Show a name lower-third the first time a key player appears |

## 10. Example

The example only demonstrates usage and is not a template; write actual project details based on real content.

- Request: "Our city amateur football league final—I shot on two cameras and want to post a highlights reel."
- Resolved defaults: Two-camera live-action footage; 60-second vertical.
- One-sentence result: "Blue Team came from behind to win the title 1–2 in the 88th minute."

Result sheet (S1 output):

| Timecode | Score | Player | Event | What Changed |
|---|---|---|---|---|
| 23' | 1:0 | Red #9 | Goal | Red Team takes the lead |
| 61' | 1:1 | Blue #7 | Goal | Equalizer; Blue Team starts pressing high |
| 79' | 1:1 | Blue GK | Penalty save | Preserves the draw |
| 88' | 1:2 | Blue #10 | Goal | Comeback winner |

Structure execution: 0–3 sec the 88th-minute strike + scorebug "1:2"; 3–9 sec title card "Down at halftime—Blue Team lost this final last year"; 9–45 sec first three plays ordered by cause and effect; 45–54 sec full 88th-minute play without chopping it up; 54–60 sec trophy lift + "See you next season."

Most common mistake: Opening with a pre-match team photo. The result banner must come first so viewers can tell who won even on mute.
