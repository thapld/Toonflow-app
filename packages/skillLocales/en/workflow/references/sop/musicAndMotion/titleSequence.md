# Title Sequence & Brand Packaging

There is only one criterion: **drop it straight onto the second video without changing a single pixel.** The deliverables are reusable assets: title sequence, logo animation, outro bumper, transitions, and corner bug. Build it right once, and save the effort on every video after.

## 1. Applicable / Not Applicable

- Applicable: recurring intros and outros for brands, shows, channels, and series.
- Not applicable: one-off event openers → `documentariesAndEvents/eventOpening.md`; trailers → `trailer.md`; overall visual style of a video (locked in Workflow Step 2); animated posters → `animatedPoster.md`.
- **One-line criterion: can you drop it directly onto a different video?** If not, you are making a one-off piece, not an asset.

## 2. Must-Ask Before Starting

One at a time.

1. **Do you have brand guidelines?** Vector logo, typefaces, color values, safe margins.—If not, create a one-page "minimum spec" first (minimum logo size, safe margins, three primary/accent color values).
2. Which pieces do you need: intro, outro, transitions, corner bug, or all of them?
3. Do you want an audio logo? How long?
4. How many aspect ratios are needed? Any ultrawide?
5. Who will use it and how: do you need a usage guide?

If the user can't answer, default to conservative values: 4-second intro, three outro bumper tiers, horizontal/vertical/square aspect ratios, audio logo ≤ 3 seconds, noting that these can be overridden.

## 3. Specifications

| Piece | Duration | Where Used | How to Make It |
|---|---|---|---|
| Intro | 4 s | Regular shows, channel openers | Material base can be generated; logo composited in vector |
| Intro · Brand Film | 8 s | Brand films, keynotes | Hard cap at 8 seconds; viewers skip anything longer |
| Outro Bumper · Short | 1.5 s | Social clips under 30 seconds | Shorter than generative minimum; motion graphics + vector compositing only |
| Outro Bumper · Standard | 3 s | Videos over 30 seconds | Same as above |
| Outro Bumper · Cinematic | 5 s | Brand films, narrative content, documentaries | Material can be generated; logo composited in vector |

| Item | Starting Value | Notes |
|---|---|---|
| Aspect Ratios | Horizontal, vertical, and square sets, each re-laid out | Never crop edges |
| Safe Zone | Leave ≥ 5% margin on all four sides; stay clear of bottom info bars | |
| Audio Logo | ≤ 3 seconds, standalone audio file | Do not mix with other audio |

## 4. Structure

Intro:

| Segment | Share | 4 s | 8 s | What This Segment Must Accomplish |
|---|---|---|---|---|
| Trigger | 0–10% | 0–0.4 s | 0–0.8 s | One movement or one sound grabs attention—do not show the logo first |
| Build | 10–60% | 0.4–2.4 s | 0.8–4.8 s | Graphic unfolds from the center, introducing brand colors and typography |
| Freeze | 60–85% | 2.4–3.4 s | 4.8–6.8 s | Logo appears in full and holds steady so the viewer can read it clearly |
| Close | 85–100% | 3.4–4 s | 6.8–8 s | Leave a tail to dissolve into the main program—never hard-cut to black |

Outro bumper: Appear 0–20% (logo emerges from brand color or key visual) → Freeze 20–80% (completely crisp, held long enough to read) → Dissolve 80–100% (clean dissolve from the main program with no hard edge); the 1.5 / 3 / 5 s tiers all follow the same proportions.

Four hard constraints: start animation from the center; frame-sync the audio logo to the picture; use a brand transition at most once per video without stacking it repeatedly; deliver all three outro bumper tiers together.

## 5. Asset Checklist

| Asset | Required | Acceptance Standard |
|---|---|---|
| Brand Guidelines | Required | Vector logo (including monochrome), primary/secondary color values, typefaces, minimum size, and safe margins |
| Audio Logo | Required | ≤ 3 seconds, standalone audio |
| Template Project | Required | Editable text and swappable colors—ready to hand off for client edits |
| Output Spec Sheet | Required | Filename, duration, and format for every aspect ratio |
| Usage Guide | Required | Who can use it, how to apply it, and prohibited edits (stretching, recoloring, adding drop shadows) |

Title sequences rely mostly on motion design, not generation. Use generation only for material bases (metal, paper, glass) and background atmosphere, **with zero text or logos**—generative models always botch logos, so final logos must always be vector-composited.

## 6. Methodology Calls

All files below are in `references/methods/`.

| Stage | Read | How This Category Uses It |
|---|---|---|
| S1 | [Scripts and Narration](../../methods/scriptsAndNarration.md) Sections 1, 6 | Don't write a storyboard; write a frame-by-frame sheet: which frame the logo hits which position and how many frames it holds |
| S2–S3 | [Asset Design](../../methods/assetDesign.md) Section 1 | Don't create character or scene sheets; build the template project and motion styles for all three duration tiers |
| S4 | [Lighting and Color](../../methods/lightingAndColor.md) Sections 4, 5, 6; [Acting and Movement](../../methods/actingAndMovement.md) Section 11; [Prompt Writing](../../methods/promptWriting.md) Section 2 | For material plates, specify only visual style, lighting, and physical material behavior; express brand colors as proportions; lock material descriptions as constants for cross-video reuse |
| S5 | [Generation and Revision](../../methods/generationAndRevision.md) Section 1 | Build the horizontal master first; once it holds cleanly, derive the other aspect ratios |
| S6 | [Sound](../../methods/sound.md) Section 3 | Frame-align the audio logo with error ≤ 1 frame |

Freeze the visual style text in Workflow Step 2; freeze it once per brand and reuse it across videos.

Not needed for this category: Story Development, Segmentation and Assembly, and the acting subsections of Acting and Movement.

## 7. Production Workflow

| Stage | What This Category Does | Deliverable |
|---|---|---|
| S0 | Collect brand guidelines (create minimum spec if unavailable); lock duration tiers | Guidelines + specs |
| S1 | Frame-by-frame sheet | Frame-by-frame sheet |
| S2 | Inventory vector logo, typefaces, and [Sound](../../methods/sound.md) logo | Asset list |
| S3 | Template project and motion style presets | Style presets |
| S4 | Material base and background atmosphere prompts | Material prompts |
| S5 | Material clip generation + motion compositing; horizontal master → other ratios | All pieces in all ratios |
| S6 | Frame-align [Sound](../../methods/sound.md) logo; normalize loudness | Audio-synced versions |
| S7 | Export alpha-transparent and solid-background versions; write usage guide; log in version sheet | Delivery package |

## 8. Acceptance Checklist

- [ ] Intro is 4 seconds (8 seconds for brand films), never exceeding 8 seconds
- [ ] All three outro bumper tiers are included
- [ ] All three aspect ratios were laid out individually; neither logo nor text is clipped
- [ ] Logo is never stretched, recolored, or given extra shadows; all four safe margins ≥ 5%
- [ ] Audio logo is frame-synced with the visuals
- [ ] Alpha-transparent version composites cleanly over any background color with no dirty edges
- [ ] Generated material plates contain zero text or logos; short outro bumpers did not go through generation
- [ ] Usage guide is included

## 9. Common Failures and Fixes

| Symptom | Cause | Fix |
|---|---|---|
| Logo is stretched or warped | Aspect ratio wasn't locked | Lock aspect ratio and scale strictly within the safe zone |
| Animation upstages the brand | Too many simultaneous movements | Cut down to 1–2 movements and let the logo hold long enough |
| Delivered in only one aspect ratio | Cutting corners | Deliver all three aspect ratios together |
| Audio lags behind picture | Not frame-aligned | Lock audio timing first, then match the visual ending to it |
| Every video has to be rebuilt from scratch | No template project made | Package as an editable template project with a usage guide |
| Corner bug collides with main-video subtitles | Corner bug placement overlaps subtitle zone | Place the corner bug in the upper-right, clear of bottom subtitles and platform UI |
| New background music drowns out the audio logo | Audio logo and BGM mixed on one track | Keep the audio logo on a separate track; bring in the main video's music only after the intro finishes |

## 10. Example

Examples demonstrate usage only and are not templates; write actual project content to fit your real case.

- Request: "We run a food channel and want an intro we can reuse on every episode."
- Locked values: brand guidelines: primary orange, secondary charcoal gray; 4-second intro + three outro bumper tiers; audio logo is a 2.5-second skillet "sizzle"; horizontal, vertical, and square aspect ratios.

Frame-by-frame sheet (S1 deliverable, 4 s = 120 frames at 30 fps):

| Frames | Segment | What Happens |
|---|---|---|
| 0–12 | Trigger | Audio logo starts on frame 0; a spark of flame lights up at center frame |
| 12–72 | Build | Flame expands from center into an orange circle; show title settles in letter by letter |
| 72–102 | Freeze | Logo locks into full view and holds |
| 102–120 | Close | Circle shrinks to the upper-right corner as a corner bug and dissolves into the main episode |

Generation produces only one material plate: a macro close-up of cast-iron skillet texture lit warmly from the upper left, with zero text or logos in frame; the logo, show title, and corner bug are all vector-composited.

Most common mistake: asking the model to directly generate an "intro with the logo." Both text and logo will render wrong—only let the model generate the material base.
