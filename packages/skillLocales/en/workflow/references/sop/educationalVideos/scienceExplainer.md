# Science Explainer

Deliver **an explanatory chain that viewers can retell to someone else**: Phenomenon → Why → How That Why Works → When It Does Not Apply. Criterion: can a viewer explain this video's cause-and-effect chain to a third person in one sentence of their own words? If not, you just read an encyclopedia aloud. A science explainer answers "why does this happen," whereas a tutorial answers "how do I do this."

## 1. When to Use / When Not to Use

- Use when: Explaining a phenomenon, principle, mechanism, or misconception; myth-busting; concept explainers; "why does X cause Y" topics.
- Do not use when: Teaching someone to complete a concrete task → `skillTutorial.md`; systematic courses with lessons, chapters, and tests → `courseVideo.md`; reviewing a film or series → `filmCommentary.md`; showcasing product selling points → `ecommerceAds/productVideo.md`.
- **One-sentence litmus test: If you delete the visuals and leave only the voiceover, can viewers still retell the cause and effect?** If yes, it is an explainer; if they must watch the hands-on actions to follow along, it is a tutorial.
- Prerequisite: The false belief being dismantled must be stated clearly first—if viewers do not know where their misconception lies, the explanation has nowhere to land.

## 2. Pre-Production Questions

Ask one at a time, offering two concrete options for each.

1. **What specific misconception are you correcting?** "'Bone broth supplements calcium,' or 'overnight boiled water causes cancer'?"—one misconception per video.
2. **Who is this for?** "Complete beginners with no background, or people with basic common sense who misremembered?"—determines whether the first line opens from common sense or a counterexample.
3. **Is there evidence viewers can see with their own eyes?** "Experiment, microscopy, cross-section, slow motion, side-by-side comparison—which one can we actually produce?"—if none is possible, switch to an interview format.
4. **What exact sentence must the conclusion land on?**—do not enter S1 until this sentence is written.
5. **How long should it be?** "A 60–180 second short version, or a 5–10 minute mid-to-long version?"—determines how many mechanism links to unpack, not how esoteric the depth goes.

If the user says "up to you," default to: debunking one misconception, targeting complete beginners, one side-by-side comparison experiment, 90 seconds; note that these defaults can be overridden.

## 3. Specifications

| Item | Starting Value | Notes |
|---|---|---|
| Short video duration | 60–180 seconds | Switch to mid-to-long version or split into parts if over 180s |
| Mid-to-long duration | 5–10 minutes | Add a subheading every 3–4 minutes if over 8 minutes |
| Visual change cadence | Once every 7–10 seconds | Shot changes, chart swaps, and experiment cutaways all count |
| Knowledge point budget | 1 core idea + 2–3 supporting points | ≤ 30 seconds per point |
| Voiceover pace | 4–5 characters/sec | Add a plain-language gloss the first time a technical term appears |
| Rigor boundary | Never equate correlation with causation; never cite untraceable "studies show"; state qualifying conditions for conclusions | Label sources for materials and data |

## 4. Structure

90-second baseline; mid-to-long versions expand by adding "45–90 seconds per mechanism link" rather than adding more supporting points:

| Segment | Duration | Share | What This Segment Must Accomplish |
|---|---|---|---|
| Counterintuitive Claim | 0–9s | 0–10% | One claim that contradicts common intuition or an anomalous visual; never say "Hi everyone, today let's talk about..." |
| Phenomenon Anchor | 9–18s | 10–20% | One concrete everyday scene so viewers confirm "this is about me" |
| Mechanism Link 1 | 18–45s | 20–50% | Direct cause; one sentence per causal step |
| Mechanism Link 2 | 45–63s | 50–70% | Ask "and why does that happen?" one layer deeper—this is the dividing line between explaining thoroughly and reciting an encyclopedia |
| Analogy Anchor | 63–72s | 70–80% | One everyday object comparison, plus a clear note on where the analogy breaks down |
| Boundary & Counterexample | 72–81s | 80–90% | Under what conditions does this not hold; without this segment, the conclusion becomes a new superstition |
| Retellable Conclusion | 81–90s | 90–100% | One sentence viewers can repeat to others, without summarizing the whole video |

Mid-to-long version: keep all seven segments, expand each of the two mechanism links into 2–3 sub-links, and leave the remaining segments unexpanded.

Three hard constraints: transitions between mechanism segments must use causal connectors ("because," "therefore," "so"), never additive filler ("also," "in addition"); cause and effect must appear visually on screen at least three times; a boundary segment is mandatory.

## 5. Asset List

| Asset | Required | Sheet Required | Notes |
|---|---|---|---|
| Diagrams / Principle schematics | Required (≥ 2) | Graphic spec | Reuse the same graphic across shots; color palette must not shift with scene lighting |
| Presenter | Only if on camera | Recommended (character sheet) | Keep the same appearance across the same channel |
| Experiment / Demo props | Required if there is an evidence segment | Sheet for key props | Must genuinely produce a visible change |
| Data charts | Required if data is cited | Graphic spec | Label units, scales, and sources directly on the chart |
| Subtitle cards | Required | Graphic spec | One template each for term cards, number cards, and conclusion cards |

Graphic assets do not go through the generation pipeline—build them in post. Use generation for principle animations, microscopic illustrations, and analogy scenes; shoot real experiments live whenever possible, and ensure generated illustrative shots are clearly recognizable as illustrations.

## 6. Method References

All files below are located in `references/methods/`.

| Stage | Read | How This Category Uses It |
|---|---|---|
| S1 | [Scripts & Narration](../../methods/scriptsAndNarration.md) Sec. 1, 2, 3, 4, 8 | Output an Explanation Chain Table: Claim / Phenomenon / Link 1 / Link 2 / Analogy / Boundary / Conclusion Sentence; if any of the seven cells cannot be filled, the logic isn't clear yet |
| S2–S3 | [Asset Design](../../methods/assetDesign.md) Sec. 1, 3 (props); [Lighting & Color](../../methods/lightingAndColor.md) Sec. 6 | Diagram color palettes belong to the proposal and are locked once; freeze chart styles, arrow language, and typography |
| S4 | [Shot Design](../../methods/shotDesign.md) Sec. 1, 7, 8; [Acting & Movement](../../methods/actingAndMovement.md) Sec. 11; [Prompt Writing](../../methods/promptWriting.md) Sec. 1 | Write demo shots in three beats: "before change → during change → after change"; lock angle and distance for microscopic and cross-section shots ("5 cm from surface, top-down vertical view"); specify authentic physical material responses for bubbles, dissolving, and expansion |
| S5 | [Generation & Revision](../../methods/generationAndRevision.md) Sec. 1 | Generate demo shots first and confirm the change is clearly visible before adding presenter shots |
| S6 | [Sound](../../methods/sound.md) Sec. 9; [Scripts & Narration](../../methods/scriptsAndNarration.md) Sec. 4, 6 | Narration at 4–5 characters/sec; display the conclusion sentence on its own screen and hold ≥ 2 seconds; full subtitles throughout |

Not applicable to this category: Story & Screenplay, lead character sheets and group scenes in Acting & Movement.

## 7. Production Workflow

| Stage | What This Category Does | Deliverable |
|---|---|---|
| S0 | Lock the two sentences ("misconception to dismantle" and "conclusion to land on") and duration version | Specifications |
| S1 | Explanation chain table → voiceover script | Explanation chain table + voiceover script |
| S2 | Inventory graphic assets, demo props, and presenter | Asset list |
| S3 | Build graphic assets first (≥ 2 diagrams, charts, subtitle card templates) | Approved assets |
| S4 | One piece of information per shot; alternate illustrative shots with live-action shots, never holding the same visual over 10 seconds | Storyboard prompts |
| S5 | Demo shots → presenter shots → assembly | Rough cut |
| S6 | Voiceover, subtitles, conclusion card | Mixed version |
| S7 | Section 8 checklist + retelling test (have someone watch it, ask them to explain it in their own words, and note any skipped links) | Final cut |

## 8. Acceptance Checklist

- [ ] First 3 seconds deliver a counterintuitive claim or anomalous visual with no self-introduction
- [ ] Addresses only one misconception; ≤ 3 supporting points, each ≤ 30 seconds
- [ ] Mechanism digs at least two layers deep into "why"
- [ ] Includes an everyday object analogy and explains where it differs structurally
- [ ] Includes a boundary or counterexample segment
- [ ] Passes the retelling test
- [ ] Visuals change every 7–10 seconds; connectors between mechanism segments are all causal
- [ ] Data and studies have visible sources; technical terms get a plain-language gloss on first mention
- [ ] Correlation is never presented as causation; conclusions carry qualifying conditions

## 9. Common Failures & Fixes

| Symptom | Cause | Fix |
|---|---|---|
| Viewers cannot summarize what they watched | Knowledge points without a causal chain | Rewrite the explanation chain and connect every segment with "because... therefore..." |
| Viewers drop off in the first 3 seconds | Opening spent setting up background | Move the conclusion to 0:00 |
| Drop-off in the middle | Visual stays static for 10+ seconds | Insert charts, cross-sections, slow motion, or analogy animations |
| Viewers walk away with an even worse misconception | Missing boundary segment | Add a boundary: state under what conditions it does not apply |
| The analogy misleads instead | Analogy object does not match the mechanism's structure | Swap to a structurally matching everyday object and add "where it differs is..." |
| Argument falls apart under scrutiny | Vague "studies show" claims or treating correlation as causation | Add sources; change "causes" to "correlates with"; delete unsourced numbers |
| Illustrative animation mistaken for real microscopy | Not labeled as illustrative | Label the corner of generated microscopic/cross-section shots "Illustration" |
| Link 2 just rephrases Link 1 | Didn't actually ask why again | Link 2 must answer "and why does that happen?" with a deeper underlying cause |

## 10. Example

Examples only demonstrate usage and are not templates; write project content based on actual requirements; fill in numbers from user-provided or measured data and cite the source.

- Request: "Make a video debunking the myth that 'drinking bone broth supplements calcium.'"
- Defaults applied: Dismantle one misconception, target complete beginners, one comparison experiment (calcium content of the same pot of broth vs. one glass of milk using published lab assay data), 90 seconds.
- One-liner: Viewers can retell: "Milky-white broth doesn't mean high calcium—the calcium stays locked inside the bone."

Explanation Chain Table (S1 deliverable):

| Cell | Content |
|---|---|
| Claim | A bowl of bone broth simmered for three hours has far less calcium than a single glass of milk |
| Phenomenon | Elders simmer bone soup at home to "boost kids' calcium," believing the whiter the soup, the more nutritious it is |
| Link 1 | Because calcium in bone exists as water-insoluble crystals, very little dissolves no matter how long you simmer it |
| Link 2 | Why doesn't it dissolve? Because those crystals only break down in acidic conditions, and broth is neutral |
| Analogy | Like soaking a chunk of limestone in hot water hoping to dissolve lime out—except unlike limestone, collagen and fat from the bone do melt into the broth |
| Boundary | Simmering with vinegar dissolves slightly more calcium, though still far below a glass of milk; and the protein and fat in the broth aren't zero either |
| Conclusion Sentence | White broth is fat, not calcium |

0–9s visual: a pot of milky-white bone broth next to a glass of milk, with subtitle "Which has more calcium?"; the 45–63s crystal schematic is generated with "Illustration" labeled in the corner.

Most common pitfall: writing "studies show bone broth has almost no calcium" without naming a source. Every number must point to an identifiable, verifiable test dataset.
