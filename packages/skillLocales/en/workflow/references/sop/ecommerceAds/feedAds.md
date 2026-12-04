# Feed Ads

There is only one goal: **stop the thumb before it swipes away, and once the viewer stops, do not make them feel tricked.** It is a testable ad unit deployed into paid traffic, so it is written modularly: build 3–5 opening variants to test while keeping the body and call to action fixed. Litmus test: can this creative spin off 5 opening variants within a single day?

## 1. Applicable / Not Applicable

- Applicable: Short-video conversion creatives targeting clicks, orders, or lead submissions; multi-opening variants built for batch product testing and rapid iteration.
- Not applicable: Organic traffic content → `salesPitch.md`; permanent product detail page videos → `productVideo.md`; brand awareness without conversion KPIs → `brandAds.md`.
- **Prerequisite: The destination page (landing page, product detail page, livestream room) and the ad creative must sell the exact same thing.** Promising A in the ad and selling B on the landing page is the fastest way to burn ad budget.

## 2. Must-Ask Questions Before Starting

Ask one at a time, giving two concrete options for each.

1. **What action is being measured?** "E-commerce orders, or lead-form submissions?" — Determines whether the ending says "Order now" or "Tap to inquire."
2. **Who is this specific ad targeting?** "New homeowners burned by formaldehyde tests, or parents looking to upgrade their kid's study desk?" — One creative targets only one audience segment.
3. **What immediate incentive can you offer?** "Direct price drop, free gift, free test, or secret promo code discount — which one is real?" — If there is no real incentive, lead with proof; never fabricate one.
4. **What visual contrast is understandable in one second?** "Dirty vs. clean, before vs. after, slow vs. fast — which pair can we actually shoot?" — The first 0.5 seconds rely on this, not on copy.
5. **How many opening variants should we output at once?** — Multiple variants are the default; ask whether 3 or 5.

If the user says "up to you," default to: order-focused e-commerce conversion, single target audience, real discount or free gift, one before-and-after visual contrast, and 3 opening variants — and note that these defaults can be overridden.

## 3. Specifications

| Item | Starting Value | Notes |
|---|---|---|
| Duration | Typical 15–30s; fast conversion 10–30s; single-hook burst 4–10s | Choose tier based on selling-point and comparison complexity |
| Opening Variants | 3–5 | Each opening changes the entry angle, not just the wording |
| First Frame | Must show the subject, contrast, and be legible | The first frame is the cover thumbnail |
| Subtitles | Burned-in throughout, keywords highlighted; text must appear within second 1 | High share of muted viewing scenarios |

## 4. Structure

20-second baseline; rearrange other durations using the same structure rather than stretching proportionally:

| Segment | Timing | Share | What This Segment Must Accomplish |
|---|---|---|---|
| Action Burst | 0–0.5s | 0–2.5% | Must contain movement or change (slamming into frame, fast push-in, sudden head turn, liquid splash); starting on a static frame equals having no opening |
| Bold Question Text | 0.5–1.5s | 2.5–7.5% | One large line center-screen posing the core question, with keywords in a contrasting color |
| Pain Point + Solution | 1.5–3s | 7.5–15% | One line hitting the pain, one line introducing "this thing"; must close the loop with the selling point |
| Selling-Point Expansion | 3–8s | 15–40% | Cover only 1–2 selling points, each backed by one visible piece of proof |
| Trust / Comparison | 8–15s | 40–75% | Before/after comparison, real measured readings, repeated usage scenarios; resolves "is this a gimmick?" |
| Price / Promo | 15–17.5s | 75–87.5% | Exact number + time limit + condition, delivered in a single sentence |
| Call to Action | 17.5–20s | 87.5–100% | One action + one visible benefit, paired with a directional visual cue on screen |

**Modularity**: The first three segments are the swappable opening module; the last four segments are the fixed body. One body + 5 openings = 5 ad creatives.

## 5. Asset List

| Asset | Required | Must Build Sheet | Notes |
|---|---|---|---|
| Product | Required | Yes (2×2 prop sheet) | Before/after comparisons show two states of the exact same item; create separate state variants |
| Before & After States | If comparison segment exists | One version each | Must be clearly distinguishable and never faked |
| On-Camera Host | If spoken segment exists | Recommended | Realism comes from camera motion and lighting, not face-swapping |
| Scene | At least 1 | Recommended | Natural lighting; avoid a studio look |
| Proof Props | If measurement segment exists | No | Shoot gauge/meter readings live; never generate them |
| Promo Stickers / Badges | If promo segment exists | Graphic asset | Fixed size, position, and color reused across variants; composited in post |

## 6. Methodology References

All files below are located in `references/methods/`.

| Stage | Read | How to Use for This Category |
|---|---|---|
| S1 | [Scripts & Narration](../../methods/scriptsAndNarration.md) Sections 1, 2, 3, 7, 8 | Output an opening matrix: 3–5 openings × 1 shared body; for each opening specify "target audience + conflict + first frame"; in A/B pairs change only one variable at a time |
| S2–S3 | [Asset Design](../../methods/assetDesign.md) Sections 1, 4, 7; [Lighting & Color](../../methods/lightingAndColor.md) Section 1 | "Dirty" is an asset state, not color grading; do not darken the image to fake dirtiness |
| S4 | [Segmentation & Assembly](../../methods/segmentationAndAssembly.md) Section 7; [Shot Design](../../methods/shotDesign.md) Section 2; [Prompt Writing](../../methods/promptWriting.md) Section 2 | Cut the first 3 seconds at 0.5s increments; use close-ups or tight shots for the action burst; share the exact same reference images and constants across all opening variants, changing only the content — otherwise opening tests are invalid |
| S5 | [Generation & Revision](../../methods/generationAndRevision.md) Section 1 | Generate 4-second versions of 3 openings first to compare side by side, pick a winner, then complete the body |
| S6 | [Scripts & Narration](../../methods/scriptsAndNarration.md) Section 6; [Sound](../../methods/sound.md) Section 9 | Size subtitles for small-screen readability; keep voiceover at no more than 5 words/characters-equivalent per second (concise conversational pace) |

Not applicable to this category: Story Development, and hero-tier/crowd-scene sections of Acting & Movement.

## 7. Production Workflow

| Stage | What This Category Does | Output |
|---|---|---|
| S0 | Confirm conversion KPI and collect the destination page; lock duration and opening variant count per Section 3 | Brief sheet (duration, opening count, subtitle size ratio) |
| S1 | Opening matrix + body script | Opening matrix + script |
| S2 | Inventory product and before/after states, host, and scenes per opening needs | Asset table |
| S3 | Product sheet mandatory; remaining assets as needed | Adopted assets |
| S4 | 0.5s granularity for first 3s; one piece of info per shot in the body | Storyboard prompts |
| S5 | Side-by-side test of 4s openings → complete body → assemble each variant | Rough cuts for all variants |
| S6 | Subtitles, keyword color highlights, voiceover | Mixed versions |
| S7 | Muted playback test + arm's-length small-screen test + Section 8 checklist | Final creatives for all opening variants |

## 8. Acceptance Checklist

- [ ] Movement or visual change occurs within 0–0.5s
- [ ] Large, legible text appears on screen before 1.5s
- [ ] The promise made in the first 3s closes cleanly with the product's real selling point
- [ ] Only 1–2 selling points appear in the entire video
- [ ] There is a live-shot proof clip showing an actual readable measurement
- [ ] Price discount uses real numbers + real deadline + real conditions
- [ ] The ending has a single call-to-action matching the destination page
- [ ] Understandable when muted; text remains legible on a phone held at arm's length
- [ ] Key information does not collide with the bottom or right UI edges

## 9. Common Failures & Fixes

| Symptom | Cause | Fix |
|---|---|---|
| High retention, low conversion | Opening disconnects from the selling point; viewers feel clickbaited | Segment 3 must pay off Segment 2 and clearly state what "this thing" is within 3 seconds |
| Heavy drop-off in the first 3s | Opened with a logo, empty B-roll, or self-introduction | Replace with an action-burst opening frame |
| All 5 variants fail to scale | All 5 openings actually say the exact same thing | Change the entry angle, not just the phrasing |
| Creative fatigues in one day | Running a single version hard | Add 3–5 new openings weekly while keeping the body fixed |
| High bounce rate on destination page | Ad creative and landing page do not match | Align ad copy and landing page visuals to the same offer |
| The two shoes in the comparison aren't the same pair | Took a shortcut | Compare the left and right shoe of the exact same pair, same camera angle, same lighting |
| Viewers distrust the price segment | Original price or deadline sounds fake | State "promo price + exact cutoff time + conditions," and only state claims with real backing |

## 10. Example

This example illustrates usage only and is not a template; write actual project content as needed.

- Brief: "Shoe cleaning foam for paid feed ads, optimized for purchases."
- Resolved Values: Purchase conversion KPI; 20s body; immediate incentive is "Promo price + ends tonight at midnight" (real); visual contrast is "one dirty shoe wiped clean vs. one untouched"; 3 opening variants.
- One-liner: The first 3s promise "Yellowed white sneakers saved in 30 seconds," and the comparison shot must deliver on it.

Opening matrix (body 3–20s shared across all three variants):

| Variant | Audience | Conflict | First Frame | Bold Question Text |
|---|---|---|---|---|
| A | Students | Notice sneakers yellowed right before gym class | Foam sprays onto a dirty sneaker with a crisp snap | "Yellowed white sneakers — saved in 30s?" |
| B | Commuters | Someone steps on your shoe Monday morning | A sneaker scuffed with muddy water on subway steps | "Shoe ruined at 7 AM — now what?" |
| C | Parents | Kids' shoes get filthy every single day | A child's foot stomping straight into a mud puddle | "Still scrubbing kids' shoes every night?" |

Body: 3–8s no-rinse wipe clean; 8–15s left-vs.-right shoe comparison from the exact same pair (locked camera); 15–17.5s "Promo price $X, ends tonight at midnight"; 17.5–20s "Tap the link below" paired with a pointing arrow sticker.

Most common mistake: changing only the wording across the three openings without changing the target audience or first frame, producing zero measurable difference in testing.
