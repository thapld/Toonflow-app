# SOP Template

Follow this template whenever adding or updating a category SOP. Do not read this file during actual production execution.

An SOP documents **only the category-specific values and deviations**. Always reference `references/methods/` for universal practices instead of repeating them: no rim light on asset sheets, the ten-run test, tail-frame handoff conditions, how to write negative prompts, the stop-loss ladder... all of these are already covered in full inside the methodologies. The SOP only states "what values this category uses here, and where it differs from standard practice."

## Fixed Structure

```markdown
# {Subcategory Name}

{Two or three sentences: what this category delivers; a one-sentence criterion.}

## 1. Applicable / Not Applicable

- Applicable: ...
- Not applicable: ... → which SOP to go to; explicitly note anything outside this skill
- **One-line criterion**: ...

## 2. Must-Ask Before Starting

One at a time, in order, skipping anything already known; five questions max, each followed by "—Determines what." Ask only questions that affect content, structure, and production.
Final sentence: conservative defaults to apply if the user can't answer, noting they can be overridden. Apply conservative defaults only to specification values (duration, aspect ratio, clip count, versions); when directional choices that define what the film actually is (story, thesis, visual style) cannot be answered, offer two options for the user to choose from rather than deciding for them.

## 3. Specifications

| Item | Starting Value | Notes |
Write only numbers that govern structure: duration, episode or clip count, segment count, word count, versions.
Do not write model duration caps or reference limits (reference the "capacity" section of format rules); do not hardcode frame dimensions (aspect ratio follows project preferences—only specify category-specific framing requirements such as "vertical must be re-composed").

## 4. Structure

| Segment | Duration | Share | What This Segment Must Accomplish |
One table at a baseline duration with contiguous ranges from 0% to 100%; one sentence explaining how other durations scale proportionally by share.
Three hard constraints.

## 5. Asset Checklist

| Type | Quantity | Sheet Required | Notes |
One clear sentence stating: what is generated, what uses real footage, and what is never generated.

## 6. Methodology Calls

All files below are in `references/methods/`.
| Stage | Read | How This Category Uses It |
List by S1 / S2–S3 / S4 / S5 / S6; cite down to section numbers in "Read," and write only this category's values or deviations in "How This Category Uses It."
Final sentence: methods not needed for this category.

## 7. Production Workflow

| Stage | What This Category Does | Deliverable |
Include all eight rows S0–S7. If a stage is skipped in this category, write "Skipped" and the reason.

## 8. Acceptance Checklist

- [ ] Checkable items; numbers must match Sections 3 and 4

## 9. Common Failures and Fixes

| Symptom | Cause | Fix |
List only failures specific to this category; skip universal failures (face drift, crossing the line, flat lighting, lip-sync drift...) and point to Section 2 of [Generation and Revision](../methods/generationAndRevision.md).

## 10. Example

Opening line: Examples demonstrate usage only and are not templates; write actual project content to fit your real case.
- Request: one verbatim user sentence
- Locked values: specifications settled after Section 2 questions
- One-liner: how this category's criterion applies to this specific example
- Structure in action: per the baseline duration in Section 4, write what visuals and audio go into each segment
- First deliverable: a short excerpt of this category's key S1 or S4 output (opening prompt, shot card, evidence table, beat sheet, step card...)
- Most common mistake: the most likely failure point in this example and how to avoid it
```

## Writing Rules

1. **Do not repeat the methodologies.** Before writing a general rule, check whether it already exists in the methodologies; if yes, cite it in Section 6; if no, add it to the methodologies first, then cite it.
2. **One value per number.** Numbers for the same item across Sections 3, 4, 7, and 8 must match; timecode ranges must connect seamlessly head-to-tail.
3. **Separate real from generated.** For authenticity-first categories such as documentaries, promotional videos, e-commerce, and sports events, specify clearly what generation supplements; never pass off generated faces, meter readings, or live scenes as real.
4. **Keep examples aligned with the document's numbers.** Section 10 timecodes must fall inside Section 4 ranges, and specs within Section 3 bounds; any prompts shown in examples must follow the format rules of the chosen model.
5. **Write in plain language.** Write for the practitioner in the tone of `references/responseStyle.md`—never use bureaucratic filler like "this solution," "dimensions," or "closed-loop pipeline."
