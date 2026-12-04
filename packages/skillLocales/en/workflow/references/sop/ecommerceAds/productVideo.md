# Product Videos

Answers one question: **what does this look like, how big is it, what is it made of, and how do you use it?** It is not responsible for brand recall, nor does it rely on an on-camera spokesperson to persuade people to buy. The litmus test is strict: after watching, can the viewer state "how big it is, what material it's made of, and how it differs from others"?

## 1. Applicable / Not Applicable

- Applicable: Marketplace main-image videos, product detail page (PDP) videos, recommendation-feed product card videos; showcasing appearance, structure, materials, dimensions, accessories, and usage; one SKU or same-model variants with an unchanged core body (different colors or sizes).
- Not applicable: Building trust via an on-camera host → `salesPitch.md`; paid feed creatives solely targeting a 3-second scroll-stop and conversion → `feedAds.md`; brand tone-setting → `brandAds.md`; pure how-to operation where the product is merely a prop → `educationalVideos/skillTutorial.md`.
- **One-sentence litmus test: Watching on mute, can the viewer tell "what it is, how big it is, and what material it's made of"?**

## 2. Must-Ask Questions Before Starting

Ask one at a time, giving two concrete options for each; skip anything already known.

1. **What three facts should viewers be able to repeat after watching?** "For example: 1.2L capacity, 316 stainless steel liner, dishwasher-safe." — Determines segment allocation; trim if more than 5 items.
2. **Do you have the physical item to shoot, or only photos and spec sheets?** — Determines live-action vs. generation, and whether numeric specs can safely go on screen.
3. **What length do you need: 15s short version, 30s standard version, or 60s detailed version?** — Determines how many shots each selling point gets.
4. **Do you need multiple aspect ratios from one asset set (vertical, square, horizontal)?** — Determines framing margins.

If the user says "up to you," default to: 15–30s, three selling points, physical sample available, and two aspect ratios — and note that these defaults can be overridden.

## 3. Specifications

| Item | Starting Value | Notes |
|---|---|---|
| Duration | 15–90s; main body 15–45s | Choose tier based on selling-point complexity |
| Quantity | Usually up to 5 videos per SKU | The first few showcase slots matter most |
| Selling Points | 3 | 1–2 shots per selling point |
| Visual Quality Rules | First frame is never a solid-color screen; no flickering; no large solid borders; no stretching/distortion; never completely silent | |

## 4. Structure

30-second baseline:

| Segment | Timing | Share | What This Segment Must Accomplish |
|---|---|---|---|
| Establishing Full View | 0–2s | 0–6.7% | Instantly show what it is and how big it is; angle closest to "holding the real item in front of you" |
| Three Selling Points | 2–11s | 6.7–36.7% | One shot group per selling point: wide/medium for location, close-up for proof; ordered by buyer priority |
| Size & Specs | 11–15.5s | 36.7–51.7% | Show a familiar size reference (hand, A4 sheet, common comparable object) |
| Material Details | 15.5–20s | 51.7–66.7% | Surface finish, seams, grain, thickness; close enough to inspect craftsmanship |
| Usage Scenario | 20–26s | 66.7–86.7% | How it is used in a real environment; natural environmental lighting |
| Closing Shot | 26–30s | 86.7–100% | Return to full view or end card; add one spec note or box contents — no slogans |

For the 15s tier, preserve the absolute duration of the Establishing Full View and Closing Shot first, then compress the middle segments proportionally.

Three hard constraints: introduce new information every 2–3 seconds (pauses over 4 seconds make viewers feel "nothing new is happening"); size must always have a reference object; product color must be its true color, not tinted by scene lighting.

## 5. Asset List

| Asset | Required | Must Build Sheet | Notes |
|---|---|---|---|
| Product | Required | Yes (2×2 prop sheet) | Determines whether the product looks like "the same item" throughout |
| Product Variants | Only for color/size swaps | One sheet per variant | New state gets a new name |
| Usage Scene | If usage segment exists | Recommended | One image per scene |
| Hand Model | Only for grip/worn shots | Hands only | |
| Reference Object | If size segment exists | No | Use real everyday objects; never fake scale |
| Box Contents | If unboxing segment exists | Recommended | Check item-by-item against the packing list |

When a physical sample is available, prioritize live shooting for material and detail shots; any generated shot featuring the product must reference the same product sheet.

## 6. Methodology References

All files below are located in `references/methods/`.

| Stage | Read | How to Use for This Category |
|---|---|---|
| S1 | [Scripts & Narration](../../methods/scriptsAndNarration.md) Sections 1, 2, 6, 8 | Output is not a narrative script, but a "Selling Point → Proof Shot → Reference Object" mapping table; voiceover is optional |
| S2–S3 | [Asset Design](../../methods/assetDesign.md) Sections 3 (Props), 4 (Prop Sheets), 6; [Format Rules / Assets](../../methods/formatRules/assets.md) Section 5; [Lighting & Color](../../methods/lightingAndColor.md) Section 1 | Build and approve the product sheet first; provide exact copy for text on the product or specify blank; never treat warm scene lighting from a reference as the product's true color |
| S4 | [Shot Design](../../methods/shotDesign.md) Sections 2, 7, 8; [Acting & Movement](../../methods/actingAndMovement.md) Section 11; [Prompt Writing](../../methods/promptWriting.md) Section 1 | Favor eye-level + medium-telephoto lenses for product shots to avoid wide-angle distortion; lock exact relative positions between reference objects and the product; describe each material's visible behavior (brushed grain direction, frosted translucency obscuring internals) rather than writing "premium texture" |
| S5 | [Generation & Revision](../../methods/generationAndRevision.md) Section 1 | Generate a 3–5s material test shot first; confirm material and color accuracy before batch generation |
| S6 | [Sound](../../methods/sound.md) Section 2; [Scripts & Narration](../../methods/scriptsAndNarration.md) Section 6 | Subtitles show only specs, selling-point keywords, and promo details; add room tone/ambient bed so the video is never dead silent |

Not applicable to this category: Story Development, and performance/acting sections of Acting & Movement.

## 7. Production Workflow

| Stage | What This Category Does | Output |
|---|---|---|
| S0 | Lock duration, ratios, and video count per Section 3; confirm three selling points | Spec sheet |
| S1 | Selling-point table + shot mapping table | Selling-point shot table |
| S2 | Inventory product, variants, scenes, and reference objects | Asset table |
| S3 | Build and approve product sheet first | Adopted assets |
| S4 | One shot group per selling point, 1–2 shots per group | Storyboard prompts |
| S5 | Material test shot → batch generation; assemble live footage and generated shots | Rough cut |
| S6 | Subtitles, ambient sound bed, loudness normalization | Mixed version |
| S7 | Verify against Section 8; export each aspect ratio separately | Final cuts per version |

## 8. Acceptance Checklist

- [ ] All three selling points can be pointed to directly on screen and match the physical item and specs
- [ ] Size segment includes a comparable reference object with no lens distortion skewing proportions
- [ ] Product color matches the physical item
- [ ] First frame is not a solid-color screen, and the video has zero flickering
- [ ] Aspect ratios match specifications
- [ ] Watching once on mute still clearly conveys "what it is, how big it is, and what material it's made of"
- [ ] Box contents match the physical packing list item by item

## 9. Common Failures & Fixes

| Symptom | Cause | Fix |
|---|---|---|
| Looks like a 3D render instead of a real item | Wrote "luxury feel" or "studio lighting" without physical material response | Specify surface finish and physics per material; add plausible micro-wear or real-world context |
| Size is unclear | Missing reference object, or reference object appears enlarged | Put reference object in the same frame and lock relative distance; add numeric dimensions in subtitles if needed |
| Different shots look like different products | Skipped the product sheet, or re-described appearance in every prompt | Build the sheet; reference it in each shot and remove redundant appearance descriptions |
| Selling points read like a spec sheet | Ordered strictly by the spec sheet | Reorder by buyer priority; put specs in subtitles, not voiceover |
| First frame rejected by platform | Started with a solid color or logo frame | Change first frame to the full product view and move the end card to the end |
| Rim lighting wrapped all around the product | Shot for generic "luxury vibes" | Describe realistic environmental lighting; use rim light only when motivated by the scene |
| Generated product looks oversized compared to reality | No reference object, or distance to reference object wasn't specified | Keep reference object and product in the same frame with locked relative distance and dimensions |

## 10. Example

This example illustrates usage only and is not a template; write actual project content as needed.

- Brief: "Make a product card video for our 500ml insulated tumbler."
- Resolved Values: 30s, three selling points, physical sample available; output vertical and square versions.
- One-liner: Watching on mute lets viewers repeat "one-hand lid opening, still 60°C after 6 hours, fingerprint-free matte body."

Selling-point shot table (S1 output):

| Selling Point | Proof Shot | Reference Object | Timing |
|---|---|---|---|
| One-hand push-button lid | Thumb presses button; lid pops open to 90° | Hand holding the tumbler | 2–5s |
| Still 60°C after 6 hours | Thermometer inserted into tumbler; reading holds for 2s (live footage) | Wall clock showing 6 hours elapsed | 5–8s |
| Fingerprint-free finish | Hand grips and releases; close-up of spotless matte body | Glossy tumbler beside it covered in fingerprints | 8–11s |

Remaining segments: 11–15.5s sliding into a commuter backpack side pocket + placed next to a palm for scale; 15.5–20s close-up of rim threads and matte texture; 20–26s opening and drinking one-handed on a morning commute train; 26–30s return to full view + "500ml, includes cleaning brush."

The usage-scenario shot may be generated using the product sheet for the tumbler, specifying realistic overhead cabin lights and window daylight in the subway car; the thermometer reading shot must be filmed live.

Most common mistake: faking the 6-hour heat-retention reading with a generated shot. Readings must be filmed live — if you cannot shoot it, drop that selling point.
