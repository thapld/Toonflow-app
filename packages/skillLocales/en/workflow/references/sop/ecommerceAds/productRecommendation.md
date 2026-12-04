# Product Recommendation Videos

Make viewers **save, search, and visit the store** — not necessarily buy on the spot. The product is presented as "something I have been using lately," and the speaker is "a real person who used it." Source material is often minimal — a few product photos, a selfie clip, and one usage scene are enough, as long as each video focuses on a single noticeable change.

## 1. Applicable / Not Applicable

- Applicable: Share-style content for skincare, home goods, outfits, organization, desk accessories, and cleaning tools.
- Not applicable: Host persuading viewers point-by-point on camera for immediate conversion → `salesPitch.md`; pure product showcase without narration → `productVideo.md`; paid feed ads → `feedAds.md`; brand tone-setting → `brandAds.md`; unboxing-focused videos → `foodAndLifestyle/productUnboxing.md`.
- **One-sentence litmus test: Does it sound like "a friend talking about something they actually used," or like "someone reading a product detail page aloud"?** If it sounds like a product page, go back to S1 and rewrite — transitions will not save it.

**Two directions**: Sharing feel (lead with a personal problem you ran into; fits skincare, home goods, outfits, organization); Selling-point feel (lead with a clear outcome; fits tools, cleaning, functional items). Most recommendation videos take the sharing feel.

## 2. Must-Ask Questions Before Starting

One at a time; if the user answers "either is fine" twice in a row on an item, apply conservative defaults: 20s, sharing feel, one change per video — and note that these defaults can be overridden.

1. Is this video about a **problem**, a **change**, or a **usage experience**? — Pick one; wanting all three means three separate videos.
2. Who will watch this and immediately think "that's so me"? — The more specific the persona, the stronger the opening frame.
3. Is there a **change that can be seen right on camera** (not an adjective)? — If not, you can only make a showcase video, not a recommendation video.
4. What do you want viewers to do after watching: save it, search a specific term, or visit the shop? — Pick only one.

## 3. Specifications

| Item | Starting Value | Notes |
|---|---|---|
| Duration | 15–25s | Videos over 30s need harder information density |
| Minimum Assets | 6–8 images are enough for one video | 1 hero shot + 2 details + 1–2 scenes + 1 before/after + 1 closing shot |
| Pacing | Hold key shots for 2–3s | Swapping images every second feels rushed and less believable |
| Script Density | 4–5 words per second; 80–100 words for 20s | One thought per sentence, with pauses |
| Opening Screen | Designed separately | Not grabbed randomly from the middle of the video |

Write the script before picking images: dumping photos onto a timeline first and writing copy afterward leaves you with plenty of images and no narrative thread. The order is **Script → Select 6–8 images → Pace the timeline**.

## 4. Structure

20-second baseline:

| Segment | Timing | Share | What This Segment Must Accomplish |
|---|---|---|---|
| Opening Screen: Problem or Result | 0–2s | 0–10% | Instantly recognizable "this is talking about my headache"; do not open with a front-facing product beauty shot |
| Usage Scenario | 2–8s | 10–40% | Specific down to time, place, and identity ("at 10 PM still revising a deck") |
| One Real Change | 8–16s | 40–80% | Verifiable detail: desk before/after organizing, how many days the battery lasted, whether it kept its shape after washing |
| Verdict Line | 16–20s | 80–100% | "Who it's for / who shouldn't buy it" + one light closing action |

15s version trims segment lengths without cutting shots: 0–2s / 2–6s / 6–12s / 12–15s — all four segments remain.

Three-part spoken skeleton: **Problem** (why I noticed it in the first place) → **Experience** (what it solved for me) → **Verdict** (which kind of person it fits or does not fit).

Three hard constraints: one change per video; saying "who should skip it" builds more trust than saying "who should buy it"; avoid exaggerated claims and write concrete sensations instead.

## 5. Asset List

| Type | Quantity | Must Build Sheet | Notes |
|---|---|---|---|
| Product Photos | 6–8 | No (use real photos) | Text on packaging must be genuine |
| On-Camera Person (hands, half-body, talking head) | 0–1 | Recommended | Reuse the same face across videos; even hands-only shots must keep nails, sleeves, and skin tone consistent |
| Everyday Scenes | 1–2 | Recommended | Study desk, kitchen counter, commuter bag; realistic clutter, not a showroom |
| Comparison Footage | 1 pair | No | Real before-and-after footage, **never generated** |
| Supporting Proof | As needed | No | Ingredient lists, lab reports, order screenshots: real captures only |

Only atmosphere and setting may be generated — never proof; never generate shots containing readings (temperature, weight, duration, percentages).

## 6. Methodology References

All files below are located in `references/methods/`.

| Stage | Read | How to Use for This Category |
|---|---|---|
| S1 | [Scripts & Narration](../../methods/scriptsAndNarration.md) Sections 1, 2, 4, 8 | Three-part spoken script; read aloud and time it — if overtime, trim sentences rather than information; rewrite into an "At first I... then later..." narrative |
| S2–S3 | [Asset Design](../../methods/assetDesign.md) Sections 3 (Props), 4; [Lighting & Color](../../methods/lightingAndColor.md) Section 1 | Leave the product's true color untouched; adjust only ambient lighting |
| S4 | [Shot Design](../../methods/shotDesign.md) Section 1; [Acting & Movement](../../methods/actingAndMovement.md) Section 11; [Prompt Writing](../../methods/promptWriting.md) Section 1 | One piece of info per shot; 2–3 micro-events on the timeline (hand reaches out, picks it up, puts it back) are enough; describe materials concretely (fabric drape, cardboard thickness, liquid viscosity); handheld feel comes from camera movement |
| S5 | [Generation & Revision](../../methods/generationAndRevision.md) Section 1 | Render a 10s preview first to check the opening screen and pacing |
| S6 | [Sound](../../methods/sound.md) Section 9; [Scripts & Narration](../../methods/scriptsAndNarration.md) Section 6 | Narration should sound like real speech: short sentences with pauses; subtitles match word-for-word |

Not applicable to this category: Story Development, and multi-video splitting from Segmentation & Assembly.

## 7. Production Workflow

| Stage | What This Category Does | Output |
|---|---|---|
| S0 | Lock direction and duration | One-page spec |
| S1 | Three-part spoken script + line-by-line timecodes | Script |
| S2 | Count photos: are there 6–8 usable ones and an opening-screen candidate? List gaps for reshoots | Material sheet + reshoot list |
| S3 | Product and scene photos ready; build one character sheet if a host appears | Adopted assets |
| S4 | One piece of info per shot; dedicated prompt for the opening screen | Storyboard prompts |
| S5 | 10s preview → full cut; comparison shot from real footage | Preview + master cut |
| S6 | Voiceover, subtitles, audio mix | Mixed audio + subtitles |
| S7 | Verify against Section 8 | Final video |

## 8. Acceptance Checklist

- [ ] The opening screen immediately communicates "this is about my exact problem"
- [ ] Single narrative thread covering only one visible change
- [ ] Duration is 15–25s; 80–100 words for the 20s version; key shots hold for 2–3s
- [ ] States "who should skip it"; lines are short, spoken-style sentences
- [ ] Product appearance and packaging text match reality
- [ ] Comparisons, readings, and test reports are all real footage

## 9. Common Failures & Fixes

| Symptom | Cause | Fix |
|---|---|---|
| Instantly reads as an ad and gets swiped | Opening screen packs selling points with overly polished sentences | Swap opening screen to a problem or result; break long sentences into short ones |
| Views without saves | Nothing actionable or memorable at the end | Add a verdict line + one search keyword |
| Piled up 8 photos with no clear thread | Picked photos before writing copy | Go back to S1, write the script first, then pick photos to fit it |
| Sounds like reading a product page | Copy copied feature bullets verbatim | Cut marketing phrases like "significantly improves" |
| Product color shifted | Altered true product color to look prettier | Keep true product color intact; adjust only ambient lighting |
| Verdict says "great for everyone" | Afraid to turn anyone away | Must explicitly name one group who does not need it |
| Used merchant photos for before/after | Forgot to shoot "before" | Shoot the "before" state before starting; use only your own comparison footage |

## 10. Example

This example illustrates usage only and is not a template; write actual project content as needed.

- Brief: "I bought a desk cable-management box that works great and want to make a recommendation video."
- Resolved Values: 20s; sharing feel; focus on one change: tangled cables under the desk cleaned up; goal is saves.
- One-liner: Sounds like a friend saying "that rat's nest under my desk finally stopped unplugging my computer."

Three-part spoken script (~50 words):

| Timing | Segment | Spoken Line | Visual |
|---|---|---|---|
| 0–2s | Opening Screen | "This tangle of cords under my desk unplugged my PC last week." | Power strip and charging cables tangled around the desk leg |
| 2–8s | Usage Scenario | "10 PM editing a deck — one nudge with my foot and the plug pops out." | A foot snags a cord and the plug pulls out |
| 8–16s | One Change | "Tucked it all into this box — strip inside, cords out both ends, just one cable left." | Locked-camera before/after comparison, shot by hand |
| 16–20s | Verdict | "Worth it if you have lots of plugs; skip it if you only use one or two." | Full view of the box as a hand slides it neatly into the corner |

Most common mistake: putting a front-facing product beauty shot on the opening screen. The opening screen must be that tangle of cords — viewers have to recognize their own problem before they keep watching.
