# Gameplay Edit

Edit for the **payoff**, not the buildup. Viewers give you 1–2 seconds—whether they stay depends entirely on whether the hardest-hitting moment is on Frame 1. The source must be **your own play session**—if the footage lacks proof that *"I'm actually playing this,"* it isn't a gameplay edit.

## 1. Applicable / Not Applicable

- **Applicable**: Screen recordings, livestream VODs, and console or mobile captures edited into 15s–8 min pieces: highlight reels, commentary clips, challenge runs, walkthrough highlights, and clutch recaps.
- **Not Applicable**: Official game promo → `gamePromo.md`; spotlighting a character → `characterShort.md`; re-editing someone else's work → `fanEdit.md`; explaining mechanics or technical execution → `educationalVideos/skillTutorial.md`; official esports tournament highlights → `sportsAndEvents/eventHighlights.md`; pure re-uploads of someone else's stream → Do not produce.
- **Main Spine**: Editing; AI generation supplements only cover thumbnails and occasional transitions. If the user wants pure editing with zero AI generation, state the boundary per `sopRouting.md` Section 1.

## 2. Essential Pre-Production Questions

Ask one at a time.

1. Which format are you making: vertical short (15–30s), horizontal highlight (30–60s), or full session edit (3–8 min)? — Determines duration and opening intensity.
2. What is this clip selling: *"I'm cracked / skilled,"* *"this is hilarious,"* or *"this game is insanely fun"*? — Determines clip selection and caption tone.
3. Will there be voice: live stream commentary, post-recorded voiceover, or raw game audio only?
4. Is this part of a series requiring a consistent intro, caption template, and outro hook?

If the user replies *"either is fine"* twice, fall back to conservative defaults: 30s vertical, skill-highlight focus, with captions—noting that defaults can be overridden.

## 3. Specifications

| Item | Baseline | Notes |
|---|---|---|
| Duration | Vertical 15–30s; horizontal highlight 30–60s; full session 3–8 min | Stick to one event per video |
| Single Clip | 3–5s (peak shot up to 6s), starting one heartbeat before the climax | Trim out long dead-air buildup |
| Opening | Start on the **payoff/result** within 1–2 seconds | Never open with walking, loading screens, or opening inventory |
| Vertical Cut | Recompose horizontal footage; keep critical HUD (crosshair, health bar, scoreboard) inside the center 60% | Never pad with black bars |
| Captions | 4–7 words at a time, white text with black outline | Captions act as the second audio track when muted |

## 4. Structure

30s Vertical Highlight:

| Segment | Duration | Share | What This Segment Must Accomplish |
|---|---|---|---|
| Payoff | 0–3s | 0–10% | Put the nastiest frame first: final shot, impossible comeback, or catastrophic fail |
| Stakes / Situation | 3–6s | 10–20% | One caption sets the odds: 1v4, 1 HP left, 30 seconds on the clock |
| Progression | 6–21s | 20–70% | Three escalating plays, 5s each—one play, one clear beat |
| Peak | 21–27s | 70–90% | Slow-mo + raw game audio, music steps back; no flashy sticker clutter |
| Loop | 27–30s | 90–100% | Deliver the final result so the end frame seamlessly loops back into Frame 1 |

Horizontal highlights scale by the exact same proportions. Full 5-minute session edit: Intro 0–15s (what this match is about) → Complete Round 15–180s (chronological, preserving causal logic) → Breakdown & Bloopers/Easter Eggs 180–300s.

Three hard constraints: one clip carries only one piece of info; commentary must never narrate the obvious (don't say *"I shot him"*—say *"He was one-shot and still peeked"*); raw game audio is proof—never let music drown out gunshots, hitmarkers, or squad comms.

## 5. Asset List

| Type | Count | Notes |
|---|---|---|
| Highlight Candidate Clips | 2–3× final length | 3–6s each; gather plenty before culling |
| Commentary Audio | 1 track | Script key beats before recording post-VO |
| Music & SFX | 1 track + 6–10 SFX | Crisp beats |
| Captions, Pop-up Text & Cover Templates | 1 set + 3 cover variants | Put the payoff on the thumbnail, not just your handle |

Do not generate character sheets: the face of a gameplay edit is the in-game avatar. Generate a character sheet only if illustrating a custom character thumbnail.

## 6. Methodology Invocation

All files below are in `references/methods/`.

| Stage | Read | How This Category Uses It |
|---|---|---|
| S1 | [Scripts & Narration](../../methods/scriptsAndNarration.md) Sec. 3, 4 | Write a Payoff List instead of a narrative script: lock which payoff you want first, then work backward to pick the setup clips; voiceover delivers judgment and emotion, never play-by-play narration |
| S2–S3 | [Asset Design](../../methods/assetDesign.md) Sec. 4 (Covers only) | Bucket clips by match, character, and emotion; tag as usable, needs-fix, or discard |
| S4 | — | Skip per-shot AI generation; build a Beat-Cut Sheet from music markers—kills on strong beats, positioning on weak beats |
| S5 | [Canvas & Delivery](../../methods/canvasAndDelivery.md) Sec. 3 | Rough cut → beat sync → speed ramping → transitions |
| S6 | [Sound](../../methods/sound.md) Sec. 2; [Scripts & Narration](../../methods/scriptsAndNarration.md) Sec. 6 | Raw game audio first; duck music so it never steals focus |

Not applicable to this category: Story & Scriptwriting, Segmentation & Assembly, Acting & Movement.

## 7. Production Workflow

| Stage | What This Category Does | Deliverable |
|---|---|---|
| S0 | Lock duration and format | Spec Sheet |
| S1 | Payoff List + Beat Sheet | Clip Selection Sheet |
| S2 | Bucket and audit raw clips | Footage Table |
| S3 | Thumbnail template (can be empty) | Cover Art |
| S4 | Beat-Cut Sheet | Beat-Cut Sheet |
| S5 | Rough cut → beat sync → speed ramping | Rough Cut |
| S6 | Raw game audio, music, captions | Mixed Cut |
| S7 | Section 8 Checklist | Final Cut |

## 8. Acceptance Checklist

- [ ] Duration matches Section 3
- [ ] Frame 1 is the payoff or immediate crisis
- [ ] Entire video tells one focused moment
- [ ] Single clip length is 3–5s (peak ≤ 6s)
- [ ] Raw game audio is crisp and not buried under music
- [ ] Captions stay at 4–7 words at a time, readable on mute
- [ ] Critical HUD elements stay inside the center 60% in vertical cuts
- [ ] End frame loops cleanly into Frame 1, or ends on a hook that prompts a rewatch

## 9. Common Failures & Fixes

| Symptom | Cause | Fix |
|---|---|---|
| Opens with walking or loading screens | Edited with a full-match mindset | Pull the payoff straight to Frame 1 |
| Slapped black bars onto horizontal footage | Never recomposed framing | Reframe specifically for vertical 9:16 |
| Same pacing from start to finish | Only used straight hard cuts | Cut on strong beats, push on weak beats, slow-mo on the peak |
| Highlight lacks context/stakes | Showed only the final kill | Add one caption explaining the odds |
| Voiceover describes what's on screen | Didn't prepare commentary beats | Script reactions, decisions, and stakes instead |
| Kill feed cropped off top-right in vertical crop | Critical HUD sat outside center | Cut out and reposition the kill feed inside the vertical safe zone |
| Teammate profanity left in audio | Didn't review full audio pass | Listen through the entire rough cut; bleep or mute profanity |

## 10. Example

This example illustrates usage only, not a template; write actual project content according to real needs.

- **Brief**: "Pulled off a 1v4 clutch—want to edit it into a short."
- **Defaults Applied**: 30s vertical; selling *"I'm cracked"*; includes live squad/player voice.
- **One-Liner**: Frame 1 is that final shot.

Payoff List (S1 deliverable): Lock the payoff first—the final bullet taking down the fourth enemy; then work backward for what's needed: the sliver-of-health bar, the split-second reload, and two snap counter-shots.

| Time | Segment | What Goes Here |
|---|---|---|
| 0–3s | Payoff | Final shot connects, *"SQUAD WIPED"* banner pops |
| 3–6s | Stakes | Caption *"1v4, 1 HP, half a mag left"* |
| 6–21s | Progression | Three 5s beats: flank around cover, reload under fire, double counter-peek |
| 21–27s | Peak | Slow-mo on the final shot—only the gunshot and his single word *"Gone"* |
| 27–30s | Loop | Cut back to the *"SQUAD WIPED"* banner, looping cleanly into Frame 1 |

Most common mistake: starting the edit from dropping in / parachuting. Viewers swipe away if they don't see a payoff within 2 seconds.
