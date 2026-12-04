# Event Opening

An opening film screened live on site: annual parties, product launches, forums, awards ceremonies, trade shows—placed between "lights go down" and "the host speaks." It is a **stage installation**, taking effect on one night, on one screen, at one exact moment. There is only one criterion: during that gap from lights-out to the host's first word, did the audience look up at the screen?

## 1. Applicable / Not Applicable

- Applicable: 3–6 minute main film plus a 90–120 second short version, played on the live main LED screen.
- Not applicable: Post-event sharing → `annualEventRecap.md`; external brand narrative → `promotionalVideos/companyPromo.md`; online premiere → `promotionalVideos/productPromo.md`.
- **One-line criterion: Away from that screen and that exact moment, does this film still need to stand on its own?** Only when the answer is no is it truly an event opening.

## 2. Must-Ask Before Starting

One question at a time. Get Question 1 wrong, and everything that follows is wasted effort.

1. **What are the physical aspect ratio and pixel dimensions of that screen?** Exact numbers, not "HD." — The screen dictates the canvas and overrides project default aspect ratios.
2. How many seconds sit between lights-out and the host's first line? — Determines runtime.
3. Who is operating playback on site, on what hardware, and is there a rehearsal?
4. Is a version with a corner watermark/bug needed? Is there a secondary screen or live stream?
5. Should achievements (numbers, awards, names) be called out in the film? Who signs off on their sources?

There is no conservative fallback for screen specs—do not start work until you have them. For all other unanswered items, use conservative defaults: 4-minute main film + 105-second short cut, 4-piece package + music-free audio track, and note that defaults can be overridden.

## 3. Specifications

| Version | Corner Bug | Duration | Use Case |
|---|---|---|---|
| Long · With Bug | Yes | 3–6 min | Main screen playback |
| Long · Clean | No | 3–6 min | Broadcast feed, replay, repurposing |
| Short · With Bug | Yes | 90–120 sec | Backup when the program runs behind |
| Short · Clean | No | 90–120 sec | Post-event collateral |
| Music-Free Audio Track | — | Same as long | Live audio mixing, music swap |

| Item | Baseline | Notes |
|---|---|---|
| Aspect ratio | Set by screen: commonly 16:9, 32:9, 6:1 | Verify by checking the video file's actual display aspect ratio, not by measuring the player window |
| End card | Freeze final frame for 2–3 seconds | |
| Safe zone | Laid out separately for the screen's actual aspect ratio | Never force a 16:9 template |

## 4. Structure

4-minute main film baseline; when adjusting to 3 or 6 minutes, lock the end card to the final 2–3 seconds, add or subtract the difference in the Lift segment, and scale the rest proportionally:

| Segment | Timecode | Share | What This Segment Must Accomplish |
|---|---|---|---|
| Hook | 0–5 sec | 0–2% | One heavy accent sound + one visual; signals "it has begun" |
| Tone-Setter | 5–36 sec | 2–15% | Theme typography or symbol appears, setting tonight's tone (not a company profile) |
| Story Beat 1 | 36–108 sec | 15–45% | Live-action + figures: what was achieved this year, told through people and places |
| Story Beat 2 | 108–168 sec | 45–70% | Second set of facts: scale, breakthrough, or one person's day |
| Lift | 168–238 sec | 70–99% | Collective shots, rapid cuts, music pushing to peak volume |
| End Card | 238–240 sec | 99–100% | Theme title + logo, freeze frame; do not add "Thank You for Watching" |

105-second short cut, pulled from the long version without reshooting: Hook 0–3, Tone-Setter 3–10, Story Beat (one number + one person) 10–45, Lift 45–102, End Card 102–105 sec.

Two rules: live-action segments tell the story while graphic segments set the tone, alternating forward—all live-action feels flat on an ultra-wide screen, while all graphics feel hollow; set cut frequency by screen width—on an ultra-wide screen the eye travels horizontally, so cut slower than 16:9 (roughly one cut every ~20 seconds).

## 5. Asset Checklist

- Screen Spec Sheet: physical dimensions, pixel resolution, display aspect ratio, brightness, playback hardware model—one sheet, signed off by the client
- Venue & People Live-Action Footage: factory floors, retail stores, workstations, frontline staff
- Annual Figures: every number has a source and sign-off owner
- Brand Corner Bug: two sets (with and without), positioned specifically for the screen aspect ratio
- Music: main music track + one music-free audio track
- Generated Visuals: only for graphic segments and atmospheric B-roll that live-action cannot cover

## 6. Methodology References

All files below are under `references/methods/`.

| Stage | Read | How to Apply in This Category |
|---|---|---|
| S1 | [Scripts & Narration](../../methods/scriptsAndNarration.md) Sections 2, 5, 7 | Do not write a storyboard table; write a live show timeline: lights out T+0, title in T+3 sec, end card in, end, host takes stage |
| S2–S3 | [Asset Design](../../methods/assetDesign.md) Section 1 | Create only the corner bug and theme typography (vector, safe zone laid out to screen ratio); no character sheets |
| S4 | [Shot Design](../../methods/shotDesign.md) Section 3; [Segmentation & Assembly](../../methods/segmentationAndAssembly.md) Section 2; [Prompt Writing](../../methods/promptWriting.md) Section 2 | Generative models usually top out at 21:9: for 32:9 or 6:1 screens, generate 21:9 first then outpaint left and right, or run the whole segment with live-action and graphics—never crop a 16:9 center composition and stretch it; lock logo placement and font size as constants; never let the model generate numbers or slogans |
| S5 | [Canvas & Delivery](../../methods/canvasAndDelivery.md) Sections 3, 5 | Produce live-action and graphics separately, alternating in post; deliver all 4 video cuts + audio track together |
| S6 | [Sound](../../methods/sound.md) Section 9 | Calibrate loudness for the live PA system, not headphones |

Not applicable to this category: Story Development, Acting & Movement.

## 7. Production Workflow

| Stage | What This Category Does | Output |
|---|---|---|
| S0 | First priority: get the screen spec sheet and run-of-show; do not start without specs | Screen spec sheet + specs |
| S1 | Live show timeline | Timeline |
| S2 | Inventory live-action footage, annual figures, corner bugs, music; build playback cue sheet | Asset table + playback cue sheet |
| S3 | Corner bugs and theme typography | Graphic assets |
| S4 | Prompts for graphic segments and atmospheric pickup B-roll | Pickup list |
| S5 | Frame to screen ratio, assemble alternating live-action and graphics | Long cut + short cut |
| S6 | Music, SFX, loudness calibrated to live PA | Mix + music-free track |
| S7 | All 5 deliverables complete; run a full live playback test in rehearsal; store copies on two separate media | Delivery package |

Rehearsal is not optional: failure to play, audio coming only from the laptop, and the host's mic not switching back on after playback—all three accidents happen every year.

## 8. Acceptance Checklist

- [ ] File display aspect ratio matches the physical screen aspect ratio
- [ ] Key text and logos sit inside the safe zone, laid out specifically for ultra-wide framing
- [ ] Main visual is clearly legible in the first 3 seconds with all house lights out
- [ ] Main film 3–6 min, short cut 90–120 sec—both make sense independently
- [ ] End card freezes for 2–3 seconds without cutting to black early
- [ ] All 5 deliverables ready: Long/Short × Bug/Clean + music-free audio track
- [ ] No forced stretching on ultra-wide visuals; outpainted seams are invisible
- [ ] Every figure has a verified source and sign-off owner
- [ ] Tested live in rehearsal: full screen, proper volume, clean exit after playback

## 9. Common Failures & Fixes

| Symptom | Cause | Fix |
|---|---|---|
| People and text look stretched | Stretched 16:9 to fill the screen | Re-layout and reframe to the screen's true aspect ratio |
| Text hugs the edges | Applied a 16:9 safe zone | Redefine the safe zone for ultra-wide; place end card elements individually |
| First 30 seconds are just a logo animation | Logo placed in the wrong slot | Show something real happening within the first 15 seconds; put the logo on the end card |
| Film runs longer than the show cue | Runtime wasn't reverse-engineered from run-of-show | Cut interior segments, never cut the end card |
| Only one version delivered | Didn't build the version matrix | Deliver the 4-piece package together plus the music-free audio track |
| Audio is quieter during the live show than in rehearsal | Hall was empty during rehearsal | A full crowd absorbs sound—leave headroom for a packed room and re-check levels before doors open |
| Host misses their cue after the end card | Timeline wasn't shared with the host | State exact "seconds after end to host mic open" on the timeline and hand it to both host and show caller |

## 10. Example

This example demonstrates usage only, not a template; write actual project details as they apply, and screen specs are illustrative.

- Request: "Company annual party opening film; the stage has a very wide screen."
- Applied values: 6:1 screen ratio (client-signed spec sheet); 4 minutes from lights-out to host's first word; on-site show director, rehearsal one day prior.

Screen Spec Sheet (S0 output):

| Item | Value |
|---|---|
| Physical Dimensions | 18 m × 3 m |
| Resolution | 5760 × 960 |
| Display Aspect Ratio | 6:1 |
| Playback Hardware | Model supplied by venue, tested one day ahead |

Live Show Timeline (S1 output):

| Timecode | What Happens |
|---|---|
| T+0 | All house lights out |
| T+0.3 sec | Single drum hit, image illuminates: frontline worker pushes open the plant doors |
| T+5 sec | Theme typography appears |
| T+36 sec | Story Beat 1: First fully automated production line goes live this year |
| T+108 sec | Story Beat 2: A day in the life of a QC inspector |
| T+168 sec | Lift: Rapid cut of all-staff group photos, music builds to peak |
| T+238 sec | End Card: Theme title + logo, freeze frame |
| T+240 sec | Blackout, host microphone opens |

The graphic background for the Tone-Setter segment is generated: generated at 21:9 first, then outpainted left and right to 6:1, with the logo and theme typography composited in post.

Most common mistake: stretching 16:9 footage wide to fill 6:1. People get squashed flat—you must reframe or outpaint specifically to 6:1.
