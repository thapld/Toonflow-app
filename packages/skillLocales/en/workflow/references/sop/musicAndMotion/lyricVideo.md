# Lyric Video

The visual subject is **the text itself**: no actors, no sets—font size, font weight, and entrance style act as shot size and camera movement. Criterion: pause on any frame and the text is legible, synced to the vocal, and inside the safe zone.

## 1. Applicable / Not Applicable

- Applicable: official lyric video for a track; pre-release chorus clip (15–30 seconds); vertical lyric cards; multi-aspect-ratio versions of the same song.
- Not applicable: actor performance and narrative → `musicVideo.md`; lip-sync needed → `musicVideo.md`; beat-synced footage montage → `beatSyncedMontage.md`; brand intro → `titleSequence.md`.
- **Bottom line: dumping an entire verse onto the screen at once is not design.** Type is the lead actor; motion is punctuation.

## 2. Must-Ask Before Starting

One at a time.

1. Are we producing the full song or a chorus clip?—Determines duration and typesetting workload.
2. How many aspect ratios are needed?—Each is re-laid out separately, not scaled.
3. Do you need bilingual subtitles?
4. Which two or three keywords in the chorus need to hit hardest?—Determines emphasis tiers.

If the user says "up to you," default to: one 27-second chorus clip, vertical, monolingual, with the full song laid out separately, noting that this can be overridden.

## 3. Specifications

| Item | Starting Value | Notes |
|---|---|---|
| Chorus Clip | 15–30 seconds; ~27 seconds at 100 BPM | One clip covers one chorus only |
| Full Song | Follows the track, usually 3–5 minutes | |
| Type Height | Word-by-word mode: 18–28% of frame height (vertical), 22–32% (horizontal); Line mode: 6–8% / 7–9% | Do not switch modes mid-video |
| Line Width | Vertical ≤ 24 characters (or ~4–6 words); horizontal ≤ 20 characters (or ~6–8 words) | |
| Entrance Lead Time | Hard-cut text: 1–2 frames early; slide-in/scale: 3–5 frames early | Appearing after the vocal starts is the #1 sign of amateur work |
| Contrast | Text to background ≥ 4.5:1; ≥ 7:1 over footage | Add a 20–30% dark scrim or drop shadow if needed |
| Safe Zone | Vertical text inside 8–88% horizontal, 15–75% vertical; horizontal margins 5%; square margins 6% | Prevents edge text from being covered by UI |
| Lyrics & Formatting | Zero lyric alterations; preserve punctuation, capitalization, and repeated sections | |

## 4. Structure

27-second chorus clip baseline (100 BPM, 11 bars):

| Segment | Duration | Share | What the Text Does |
|---|---|---|---|
| Title Hold | 0–2.4 s | 0–9% | Song title and artist in small type, held steady |
| Verse Line-by-Line | 2.4–12 s | 9–44.4% | One phrase per line, appearing line by line; stable font size |
| Chorus Word-by-Word | 12–21.6 s | 44.4–80% | Keywords scale up 1.6–2x; color flips, inverted highlights, and slam-ins allowed |
| Final Line Hold | 21.6–27 s | 80–100% | Final line holds for a full 1.5 seconds, ending on the last beat |

Full-song structure follows the song sections: Intro (small song title held) → Verse (line-by-line) → Chorus (keywords scaled up) → Bridge/Interlude (negative space or one single word held) → Chorus 2 (stronger than Chorus 1) → Outro (final line held at least 1.5 seconds).

Three hard constraints: sync words first, design second (only lay out typography after word-by-word timecodes are verified); one to two lines per screen; only three emphasis tiers—0.5x (whisper), 1x (normal), and 1.6–2x (chorus accent).

## 5. Asset Checklist

| Asset | Required | Notes |
|---|---|---|
| Official Lyrics | Required | Verbatim; keep all punctuation, capitalization, and repeats |
| Word-by-Word Timecode Sheet | Required | Word, in-point, out-point, emphasis tier; verified against waveform |
| Typeface | Required | Same font family across all aspect ratios |
| Color Palette | Required | Three values: background, text, accent—no fourth color |
| Background Footage | Unified if used | Grain, particles, atmospheric shots; never use two different color grades on the same asset |
| Opening Cover Frame | Required | Frame 1 is the cover |

**Text stays out of the generative model**: song titles, lyrics, and corner bugs are always composited in post. Generation is only for background texture (film grain, paper texture, light bokeh, atmospheric plates)—one element per clip—with looping segments generated separately.

## 6. Methodology Calls

All files below are in `references/methods/`.

| Stage | Read | How This Category Uses It |
|---|---|---|
| S1 | — | Produce the lyric timecode sheet + section sheet + emphasis tiers; sync words before designing |
| S2–S3 | [Asset Design](../../methods/assetDesign.md) Section 1; [Lighting and Color](../../methods/lightingAndColor.md) Sections 5, 6 | Establish only one visual motif; make two master style frames (verse and chorus) to confirm font weight and contrast |
| S4 | [Lighting and Color](../../methods/lightingAndColor.md) Section 4; [Prompt Writing](../../methods/promptWriting.md) Sections 2, 4 | Prompt only background assets; keep background to one texture layer without "scenic storytelling"; keep lighting to one layer so highlights don't eat the text; lock the background description as a constant so it doesn't drift across sections |
| S5 | [Canvas and Delivery](../../methods/canvasAndDelivery.md) Section 3 | Build the 27-second clip first to validate pacing before laying out the full song; anchor all entrances to one master timeline |
| S6 | [Sound](../../methods/sound.md) Section 6 | Use the master audio track untouched; align subtitles and graphics to the exact same timecode |

Not needed for this category: Story Development, character sections of Asset Design, Acting and Movement.

## 7. Production Workflow

| Stage | What This Category Does | Deliverable |
|---|---|---|
| S0 | Lock duration, aspect ratios, and monolingual/bilingual | Specifications |
| S1 | Lyric timecode sheet + section sheet + emphasis tiers | Three sheets |
| S2 | Inventory typeface, color palette, background footage, cover frame | Asset list |
| S3 | Style frames (one for verse, one for chorus) | Style frames |
| S4 | Background asset prompts | Background prompts |
| S5 | Clip validation → full song; re-layout per aspect ratio | Finished video |
| S6 | Subtitle alignment; split bilingual lines without exceeding line width | Subtitles |
| S7 | Separate acceptance checks per ratio; export cover | Delivery package |

## 8. Acceptance Checklist

- [ ] Pausing any frame shows legible text, accurate lyric sync, and nothing outside the safe zone
- [ ] Chorus clip is 15–30 seconds; full song is 3–5 minutes
- [ ] Contrast meets threshold; dark scrim added wherever needed
- [ ] Every text entrance appears no later than the vocal onset
- [ ] Maximum two lines per screen with clean line width
- [ ] Lyrics are 100% verbatim
- [ ] Each aspect ratio was re-laid out separately without scaling/cropping

## 9. Common Failures and Fixes

| Symptom | Cause | Fix |
|---|---|---|
| Text lags half a beat behind vocals | Timecodes not calibrated | Verify word-by-word against the waveform; lead entrances by 1–5 frames |
| Line is too long to read in time | Full sentence forced onto one line | Split into two lines, breaking after punctuation or before conjunctions |
| Fast song floods screen with single words | Using word-by-word mode above 3 words/sec | Switch to full-line karaoke with current-word highlight |
| Chorus lacks punch | Same font size and motion throughout | Scale up keywords and add one color inversion or slam-in |
| Thin font disappears over textured background | Stroke too thin, background too busy | Switch to a heavier weight and add a dark scrim |
| Vertical text clipped at screen edges | Laid out using horizontal safe zone | Re-lay out to the vertical safe zone |
| Bilingual subtitles crowd into four lines | Two lines per language | One line for Language A, one line for Language B; split to a new screen if too wide |
| Background footage upstages the lyrics | Generated background is too busy | Keep only one texture layer and darken by 20–30% |

## 10. Example

Examples demonstrate usage only and are not templates; write actual project content to fit your real case; lyrics below are illustrative.

- Request: "My new single is dropping soon—let's make a chorus lyric video first."
- Locked values: 27-second chorus clip; vertical; monolingual.

Word-by-word timecode sheet (S1 deliverable, chorus excerpt):

| Word | In-Point | Out-Point | Emphasis |
|---|---|---|---|
| I | 12.00 | 12.40 | 1x |
| won't | 12.40 | 12.75 | 1x |
| look | 12.75 | 13.60 | 1.8x, inverted |
| back | 13.60 | 14.20 | 1.8x, inverted |
| now | 14.20 | 14.90 | 0.5x |

Structure in action: 0–2.4 s holds song title and artist in small type; 2.4–12 s delivers verse line-by-line; 12–21.6 s switches to word-by-word chorus with "look back" scaling up and slamming in; 21.6–27 s holds the final line for a full 1.5 seconds. Every word enters 2 frames ahead of the vocal onset.

Background asset: one layer of aged paper texture with slowly drifting dust motes, generated as a 5-second loop darkened by 25%.

Most common mistake: using auto-transcription timestamps directly. Auto-transcription consistently runs half a beat late—always calibrate word-by-word against the waveform.
