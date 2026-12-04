# Beat-Synced Montage

Two criteria: **watch with the sound muted, and every cut still feels like it lands on a drumbeat; turn the sound on, and every hit aligns with an action in the frame.** Passing only one makes it just "a video with music." This is a math problem: if beat count, shot count, and footage volume don't balance, no edit will work. Do the math first, then cut.

## 1. Applicable / Not Applicable

- Applicable: you already have a batch of footage—or will generate one—to cut on the beat against a strongly rhythmic track. Short version 30 seconds, long version 90 seconds; highlight reels, travel recaps, product flashes, and character montages all fit.
- Not applicable: a narrative line introducing characters and cause-and-effect → `trailer.md`; a full song requiring lip-sync → `musicVideo.md`; pure typographic layout → `lyricVideo.md`; fan edits of game or anime footage → `gamingAndAnime/fanEdit.md`.
- **Music first, picture second.** Reverse the order and cuts will forever land between beats. If the job is purely editing with zero generation needed, follow Section 1 of `sopRouting.md` to clarify the boundary.

## 2. Must-Ask Before Starting

One at a time.

1. **Is the music locked?**—If not, pick the track first and measure its tempo (BPM) and downbeat position.
2. Where is the footage coming from: how many minutes do you have on hand and what percentage is usable, or are we generating it?—Determines how dense the cuts can be.
3. Do you want "cut every beat" or "cut every 4 beats"?
4. Are we making the 30-second short version or the 90-second long version?

If the user can't answer, default to conservative values: 30-second short version, cutting every 2 beats in the main section, noting that this can be overridden.

## 3. Specifications

| Item | Short Version | Long Version |
|---|---|---|
| Duration | 30 seconds | 90 seconds |
| Cut Accuracy | Measured error ≤ 1 frame | ≤ 1 frame |
| Single Shot | 4 beats/shot in low-energy sections, 1–2 beats/shot in high-energy sections; down to half-beat in ramp-up | Same as left |
| Full-Frame Impact | White flashes, screen shakes, negative frames ≤ 3 total in the whole piece, spaced ≥ 16 beats apart | Same as left |
| Volume | Peaks without clipping | Same as left |

## 4. Structure

| Segment | Short Version | Long Version | Share | What This Segment Must Accomplish |
|---|---|---|---|---|
| First Hit | 0–3 s | 0–9 s | 0–10% | Strongest single frame or cold hard cut in the entire piece; hit lands within the first 2 seconds |
| Build | 3–9 s | 9–27 s | 10–30% | Cut every 2 or 4 beats to establish "what is in this piece" |
| Main Section | 9–21 s | 27–63 s | 30–70% | Cut every 1–2 beats; peak emotion and densest visuals |
| Ramp-Up | 21–27 s | 63–81 s | 70–90% | Stepped acceleration into half-beats and quarter-beats |
| Close | 27–30 s | 81–90 s | 90–100% | Final hit + 0.5–1 s freeze frame, no fade-out |

**Calculate footage volume first**: Shot count = Total beats ÷ Beats per shot (e.g., 32 bars × 4 beats ÷ 2 beats = 64 shots); usable footage ≥ Shot count × 3 (3-to-1 selection is the floor for picking strong shots); if footage is short, switch to "cut every 4 beats" instead of stretching with speed ramps or frame-skipping.

Three hard constraints: every shot boundary lands on an integer beat; leave a 4–8 beat low-energy breath after the main section to set up the next hit; never repeat the same action twice, and never reuse the same frame.

## 5. Asset Checklist

| Asset | Required | Acceptance Standard |
|---|---|---|
| Music | Required | Structure sheet: BPM, downbeat timestamp, section boundaries, beat number of the hardest hit |
| Footage Library | Required | Tagged by action, shot size, brightness, and color; at least 3 alternates per action |
| Beat Sheet | Required | Entry beat number (not seconds) for every shot; one sheet runs the whole cut—determines whether it can be re-edited |
| SFX List | Required | Transitions, impacts, whooshes; anchored only to unique on-screen actions |
| Text Cards | As needed | Consistent font size, position, and entrance across the entire piece |
| Subject Assets | Only when generating footage | Create a sheet only if the same subject appears repeatedly |

When generating footage, generate one action or one visual per clip and execute the cuts on the beat sheet in post; 1–4 beat rapid cuts are editing, not generation.

## 6. Methodology Calls

All files below are in `references/methods/`.

| Stage | Read | How This Category Uses It |
|---|---|---|
| S1 | — | Don't write a storyboard; write a beat sheet: which beat to cut on and what to cut to |
| S2–S3 | [Asset Design](../../methods/assetDesign.md) Section 1 | Don't build assets for one-off shots; only create sheets for subjects repeated across generated footage |
| S4 | [Shot Design](../../methods/shotDesign.md) Sections 2, 4, 7; [Acting and Movement](../../methods/actingAndMovement.md) Section 10; [Lighting and Color](../../methods/lightingAndColor.md) Section 7; [Prompt Writing](../../methods/promptWriting.md) Section 2 | Give each clip one clear action start and end for easy beat-hitting; match supplemental shots to existing footage's color temperature, brightness, and texture; "one action per beat" means content progression, not shaking the entire frame |
| S5 | [Generation and Revision](../../methods/generationAndRevision.md) Section 1 | Generate supplemental footage by action: three takes per action in different shot sizes |
| S6 | [Sound](../../methods/sound.md) Section 3 | Anchor SFX to on-screen motion, not to drum hits; cut SFX in half during drum-heavy sections |

Not needed for this category: Story Development, cross-clip continuity in Segmentation and Assembly.

## 7. Production Workflow

| Stage | What This Category Does | Deliverable |
|---|---|---|
| S0 | Lock track; measure BPM and section boundaries | Music structure sheet |
| S1 | Beat sheet | Beat sheet |
| S2 | Inventory and tag footage library; check if footage volume is enough | Footage sheet + gaps |
| S3 | Subject sheets if generation is needed | Adopted assets |
| S4 | Prompts for supplemental or generated footage | Footage prompts |
| S5 | Generate supplemental footage → cut to the beat sheet | Rough cut |
| S6 | SFX, text cards, loudness | Finished video |
| S7 | Section 8 checklist; back-test cut points from the rendered export | Short + long versions |

## 8. Acceptance Checklist

- [ ] Tempo measured accurately—not doubled or halved
- [ ] Every shot boundary lands on an integer beat, and the ramp-up steps down cleanly
- [ ] Cut points back-tested from the rendered video have error ≤ 1 frame
- [ ] First hit lands within the first 2 seconds
- [ ] Full-frame impacts ≤ 3 total, spaced ≥ 16 beats apart
- [ ] No more than 8 consecutive beats at the exact same intensity
- [ ] No repeated frames and no repeated actions
- [ ] Duration and five-segment proportions match the table
- [ ] Supplemental shots match the color temperature and brightness of existing footage

## 9. Common Failures and Fixes

| Symptom | Cause | Fix |
|---|---|---|
| Cuts all land between beats | Edited picture first, added music later | Redo: map the beats first and write cut points as beat numbers |
| Feels jittery / shaky | Put an impact effect on every drum hit | Keep only 2–3 peak hits; let the cuts carry the rest |
| Stretched out via speed ramps | Not enough footage | Switch to "cut every 4 beats" or trim sections |
| All speed, no breathing room | No low-energy segment | Leave 4–8 low-energy beats after the main section |
| Whole video is one shot size | Monotonous footage | Rotate wide, medium, and close-up shots |
| Tempo measured at half speed | Software read 120 BPM as 60 BPM | Verify beat-by-beat against actual drum hits; trust the drums |
| Ramp-up shots are unreadable | Used wide shots for half-beat cuts | Use only close-ups and extreme close-ups for half-beat or faster cuts |

## 10. Example

Examples demonstrate usage only and are not templates; write actual project content to fit your real case.

- Request: "I have 40 minutes of travel footage and want to cut a 30-second beat-synced montage."
- Locked values: 120 BPM (2 beats per second), 60 beats total in 30 seconds; all footage shot by the user.
- One-liner: Mute the sound, and every cut still feels like it lands on a drumbeat.

Beat sheet (S1 deliverable):

| Segment | Time | Beat Numbers | Cut Pattern | Shots |
|---|---|---|---|---|
| First Hit | 0–3 s | 1–6 | Beat 1 hard-cuts to the exact frame a cliff diver hits the water | 1 |
| Build | 3–9 s | 7–18 | Cut every 4 beats: ocean, street, portrait | 3 |
| Main Section | 9–21 s | 19–42 | Cut every 2 beats; jumps and hair flips land on strong beats | 12 |
| Ramp-Up | 21–27 s | 43–54 | First 4 beats cut every beat, last 8 beats cut every half-beat | 4 + 16 |
| Close | 27–30 s | 55–60 | Beat 55 final hit, freeze frame for 1 second | 1 |

Footage volume: ~37 shots needed, meaning at least 111 usable clips; 40 minutes of footage is plenty—tag by action before selecting.

Most common mistake: putting wide shots into the half-beat ramp-up, where nothing is readable in half a second. Keep half-beat and shorter cuts strictly to close-ups and extreme close-ups.
