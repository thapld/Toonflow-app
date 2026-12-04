# Brand Ads

What you are selling is a single line people can repeat and a single image people can recognize. **You are not asking viewers to buy right away; you are asking them to remember.** Litmus test: if you mute the audio and cover up the product, can viewers still tell whose film this is? If yes, the memorability landed; if not, it is just a pretty shoot.

## 1. Applicable / Not Applicable

- Applicable: Brand image films, TVCs and ad cutdowns (15s / 30s / 60s), new product launch tone-setting films, anniversary or annual theme films, and ad series requiring a unified visual language.
- Not applicable: Performance creatives evaluated on single-conversion metrics → `feedAds.md`; explaining specs and usage → `productVideo.md`; on-camera host persuading viewers to buy → `salesPitch.md`; corporate overviews and franchise/partner recruitment → `promotionalVideos/companyPromo.md`.
- **Prerequisite: Does the brand have a VI (Visual Identity) guide** (logo usage, brand colors, designated fonts, slogan guidelines)? If yes, follow the VI; if not, establish a set first and have the brand confirm it. The VI determines whether memory points can compound over time.

## 2. Must-Ask Questions Before Starting

Ask one at a time, giving two concrete options for each.

1. **What single line do you want people to remember?** "'Costs a bit more, lasts five years,' or 'The car you want to drive every day'?" — One sentence; more than one means none at all.
2. **What single visual do you want people to remember?** "A person, an action, or a scene?" — A brand film lives or dies by one repeatable visual.
3. **How long should it be?** "A 15-second cutdown, a 30-second standard cut, or a 60-second hero cut?" — Trying to make one cut serve every length is the most common failure.
4. **Are there mandatory elements that must appear?** "Logo, slogan, product, address, QR code — which ones are non-negotiable?" — This determines how many seconds to reserve for the end card.
5. **How does this relate to the previous film?** "Next installment in the same series, or a brand-new start?" — Series films must reuse the exact same visual style text.

If the user says "up to you," default to: 30s hero cut + 15s cutdown, a one-sentence memory hook, one visual motif, and a 3s closing end card — and note that these defaults can be overridden.

## 3. Specifications

| Item | Starting Value | Notes |
|---|---|---|
| Hero Cut Duration | 30s / 60s | 60s is used for online hero films and launch events |
| Cutdown | 15s | Rewritten from the 30s version, not time-compressed |
| Derivative Ratios | Master + Vertical + Square | Recompose derivatives; never center-crop |
| End Card | Final 2–3s, static frame | Less than 2s leaves too little time to read the logo and slogan |
| Brand / Product Name Appearances | ≥ 3 times within 30s | Spoken, on-screen text, and visual appearance each count once |
| Key Benefit | 1 (at most 2) | |

## 4. Structure

30-second baseline:

| Segment | Timing | Share | What This Segment Must Accomplish |
|---|---|---|---|
| Memory Hook | 0–3s | 0–10% | An unusual visual or sonic motif that immediately establishes "this film is different"; no logo appears |
| Brand World | 3–10s | 10–33.3% | The film's time, space, texture, and human state; makes viewers want to stay inside it |
| Benefit Dramatization | 10–20s | 33.3–66.7% | That single key benefit acted out through one event, without voiceover explanation |
| Hero Product Shot | 20–25s | 66.7–83.3% | Product appears on its own; form, texture, and usage state seen clearly in one pass |
| Brand Name + Slogan | 25–28s | 83.3–93.3% | Voiceover reads the brand/product name; subtitles display the slogan — the two do not compete in the same second |
| End Card | 28–30s | 93.3–100% | Logo placement + required address or QR code; frame holds static |

15s version: Hook 0–2s, Benefit 2–7s, Product 7–10s, Brand Name 10–13s, End Card 13–15s — cut the Brand World segment. 60s version: 0–5s / 5–20s / 20–40s / 40–48s / 48–56s / 56–60s — expand only the first two segments without adding new sections.

Series rule: Align frame-for-frame with the previous film in three places — hook composition logic, brand name typography and placement, and end card duration. Change the content, not the grammar.

## 5. Asset List

| Asset | Required | Must Build Sheet | Notes |
|---|---|---|---|
| Brand Assets | Required | Vector/graphic spec files, not generated images | Positive/negative logo forms, brand colors, fonts, slogan layout; never use rasterized generation for the end card |
| Hero Product | Required | Yes (2×2 prop sheet) | Must match the physical product; wrong color is a brand incident |
| Brand World Scene | Required | Yes (location sheet) | Series films reuse the same sheet |
| Recurring Character / Mascot | Series only | Yes (character sheet) | Reused across films |
| Props & Set Dressing | Script-dependent | Sheet for key props | Replace anything that clashes with brand tone |
| Sonic Logo | If available | No | Recognizable within 3 seconds |

Brand World and dramatization segments may be generated; logos and end card text are added in post-production and never enter generation.

## 6. Methodology References

All files below are located in `references/methods/`.

| Stage | Read | How to Use for This Category |
|---|---|---|
| S1 | [Scripts & Narration](../../methods/scriptsAndNarration.md) Sections 1, 3, 7, 8; [Story Development](../../methods/storyDevelopment.md) Section 5 | Output "one sentence + one visual motif + 30s beat sheet"; write the beat sheet by events, not by shots; write the Benefit Dramatization segment as a single dramatic scene |
| S2–S3 | [Asset Design](../../methods/assetDesign.md) Sections 3–7; [Lighting & Color](../../methods/lightingAndColor.md) Sections 1, 5 | When VI exists, enter brand colors into the visual style text as hard constraints; build the product sheet using product photography language |
| S4 | [Shot Design](../../methods/shotDesign.md); [Lighting & Color](../../methods/lightingAndColor.md) Sections 4, 5; [Acting & Movement](../../methods/actingAndMovement.md); [Prompt Writing](../../methods/promptWriting.md) Section 2 | Write brand and accent colors as ratio statements ("60% brand red, 30% warm gray, 10% white"), never "dominated by brand color"; half of texture comes from lighting motivation and material response — specify clearly per shot |
| S5 | [Generation & Revision](../../methods/generationAndRevision.md) Sections 1, 3 | Generate two test shots first — Hook and Hero Product — to lock tone, then fill in the middle segments |
| S6 | [Sound](../../methods/sound.md) Sections 2, 6, 9 | Produce the sonic logo and spoken brand name first; music must not compete with voiceover; the end card must hold up even when muted |

Visual style is frozen in Step 2 of the workflow; brand films in particular must never change the visual style text — changing style is equivalent to changing the brand. To stand apart from competitors, set at least three dimensions away from industry defaults when defining the visual style.

Not applicable to this category: serialized episodic structure and comic-drama sections of Story Development.

## 7. Production Workflow

| Stage | What This Category Does | Output |
|---|---|---|
| S0 | Collect VI and previous film; lock duration tier and cut versions | Specs + VI checklist |
| S1 | One sentence + visual motif + 30s beat sheet; then rewrite 15s version | Beat sheets (30s / 15s) |
| S2 | Inventory brand assets, products, scenes, and characters | Asset table |
| S3 | Lock brand assets into spec files; build product sheet and location sheet | Adopted assets |
| S4 | Write 30s version first, then rewrite 15s version | Storyboard prompts |
| S5 | Hook & Hero Product test shots → fill remaining shots | Rough cut |
| S6 | [Sound](../../methods/sound.md) logo, voiceover, music, end card | Mixed master |
| S7 | Section 8 checklist + mute-[sound](../../methods/sound.md) test + 6-still-frame poster test | Final cuts for all durations and aspect ratios |

## 8. Acceptance Checklist

- [ ] The one-sentence memory hook can be repeated verbatim by someone outside the production team
- [ ] There is one identifiable visual motif appearing at least 2 times across the film
- [ ] The entire film focuses on only 1 key benefit
- [ ] In the 30s version, the brand/product name appears ≥ 3 times and does not crowd into the same second
- [ ] The end card is ≥ 2 seconds and static, giving enough time to read both logo and slogan
- [ ] The brand is recognizable with sound muted; out of 6 captured still frames, at least 3 work as standalone posters
- [ ] Brand color ratios match the VI; product color matches the physical item
- [ ] Series films align with the previous installment on hook grammar, typography placement, and end card duration

## 9. Common Failures & Fixes

| Symptom | Cause | Fix |
|---|---|---|
| Pretty but forgettable | Atmosphere only, no memory point | Lock one sentence and one visual motif first; cut any shot that does not serve those two |
| Looks like a competitor's ad | Style defaulted to industry averages | Redefine the visual style with at least three dimensions set away from defaults |
| Crammed three messages into 30s | Client wanted too much included | Cut down to one key benefit; move the rest to product detail pages and PR copy |
| Unrecognizable when muted | Relied solely on voiceover to name the brand | Add visual brand cues (color blocks, composition, product silhouette) and put the brand name in subtitles |
| 15s cut feels like a sped-up 30s cut | Used speed-ramping to compress | Rewrite the 15s version from scratch and remove the Brand World segment |
| Series drifts apart film by film | Redefined style on each installment | Freeze the exact same style text and only swap content |
| Visual motif appears only once | No recurrence designed | Place the motif once in the Hook and once in the Hero Product Shot |
| Brand color floods the whole film | Treated "brand-color-led" as using it in every shot | Restrict brand color to the 10% accent share, landing in one or two deliberate spots |

## 10. Example

This example illustrates usage only and is not a template; write actual project content as needed.

- Brief: "Domestic hiking boot brand wants a memorable brand film."
- Resolved Values: 30s hero cut + 15s ad cutdown; one-sentence memory hook "Walk far enough, and the boots will remember"; visual motif is "tread marks from the boot sole pressed into different surfaces"; 2s closing end card.
- One-liner: With sound muted, seeing that sole imprint alone lets you recognize the brand.

Beat sheet (written by events):

| Timing | Segment | Event |
|---|---|---|
| 0–3s | Memory Hook | Low angle: a muddy boot sole steps down in front of the camera, leaving a mud print center frame (motif appearance #1) |
| 3–10s | Brand World | Mountain ridge at dawn; a middle-aged hiker sits on a rock tying his laces, an equally worn backpack behind him |
| 10–20s | Benefit Dramatization | The same pair of boots crosses snowfields, stone steps, and accompanies his child's first summit — the tread wears shallower each time, yet it is still that same pair |
| 20–25s | Hero Product Shot | A brand-new boot sits beside the worn boot, soles facing up, showing identical tread patterns (motif appearance #2) |
| 25–28s | Brand Name + Slogan | Voiceover says the brand name; subtitle reads "Walk far enough, and the boots will remember" |
| 28–30s | End Card | Static logo |

Color ratio in the style block for this piece: 60% slate rock gray, 30% moss green, 10% brand orange — with orange appearing only on the shoelaces.

15s rewrite: Hook 0–2s, Benefit 2–7s (keep only the summit moment), Hero Product Shot 7–10s, Brand Name 10–13s, End Card 13–15s.

Most common mistake: writing the slogan as an actionable performance claim like "Lasts ten years." A brand film's line needs to be memorable, not something viewers can file a complaint over.
