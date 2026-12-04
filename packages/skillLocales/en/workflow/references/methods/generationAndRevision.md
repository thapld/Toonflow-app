# Generation and Revision

For S5: set budgets and pass criteria before rolling; when a shot goes wrong, assign it to the right layer, touch the right control first, and know when to cut losses. Specific fixes live in their respective method docs; this document handles triage and discipline.

Before every generation, ask the user: what is being generated, how many images or clips, and what it is meant to verify.

## 1. Before Rolling: Budget and Pass Criteria

Write down "how many rolls and what counts as a pass" before generating—never decide by mood mid-roll. State both clearly when asking the user for authorization.

| Shot Type | Budget |
|---|---|
| Hero shot | 4–8 rolls; revise the prompt if exceeded |
| Transition, establishing | 2–3 rolls |
| Crowds, multi-person dialogue, complex hands, mirrors & water | 6–12 rolls; split the shot first to lower difficulty |
| Low-res test rolls | 2–4 rolls |

Write the allocation plan before starting: "Budget for this shot: 6 rolls—3 same-prompt, 2 changing light direction, 1 changing camera position." Rolling only 2 times on a hero shot while burning 8 rolls on a transition is the most common budget mismatch.

**Score five categories from 1 to 5**:

| Category | 1 (Instant Reject) | 5 (What Hero Shots Need) |
|---|---|---|
| Face | Wrong person, drifting features, dead eyes | Remains the same person under extreme expression; eyes have micro-behavior |
| Light | Flat light, face artificially brightened, no true blacks, light direction flipped | Single motivated light source, countable contrast ratio, highlights only where allowed |
| Space | Crossing the line, teleportation, drifting furniture, collapsed depth | Camera placement and axis completely correct; landmark distances match reference |
| Motion | Floating, clipping, shapeless movement | Weight transfer, contact points, and cloth lag all present |
| Acting | Forced facial mugs, waiting for cues, dead face | Continuous behavior, reaction precedes line end, one surprising yet truthful choice |

Reject vs. pass: reject immediately if any category scores 1; reject if Face, Light, or Space scores below 3; hero shots pass at total ≥ 17 and Acting ≥ 4; transitions pass at total ≥ 12 and Face ≥ 3. Once rolls finish, score, rank, and pick—no negotiating.

**Rolling 20 clips without finding one usable take means the criteria weren't written, not that you rolled too few.** Judge a prompt by "how many out of 5 hit," not "whether this single roll got lucky."

## 2. Triage: Pin to a Layer First, Then Climb the Ladder

Before changing anything, pin the symptom to one layer:

| What You See | Layer | Check First |
|---|---|---|
| Wrong person or swapped face in the next shot | Identity | Is only one identity reference attached? Does text appearance compete with the reference? Is the identity lock written? |
| Shot drifts toward medium, compression fails, face distorts | Optics | Is one focal perspective locked per shot? Did you write perspective + distance + result? Did you write "ultra-wide on a face"? |
| Flat image, face brightened, no true blacks | Lighting | Are exposure priority, allowed highlights, contrast ratio, and light direction explicitly stated? |
| Floaty motion, weightless props, looks like a game engine | Motion & Physics | Are contact points, weight transfer, and in-progress states written? Does total action exceed duration? |
| Space breaks when camera moves, crossing the line, teleporting, prop duplicates | Space & Scale | Is there one fixed spatial map per scene? Are axis, landmark distances, and object counts specified? |
| Face acting while body rests, dead eyes, synchronized extras | Acting | Are objective and tactics present? Do reactions precede line end? Is there a visible micro-event every 1–2 seconds? |
| Lines, lip-sync, or timbre drift across shots | Dialogue & Sound | Is the voice timbre block word-for-word identical? Did you specify "lips still" for non-speakers? |
| People or props from previous shot bleed in, extra person appears | Context | Does the body contain "earlier, same as above, continuing from previous shot"? Are only on-screen references attached? |
| The more you forbid something, the more it appears | Negatives | Does the descriptive body contain "no X / do not X"? Rewrite as positive states |
| Sheet rim light or studio light enters every shot | Sheet vs. Shot Boundary | Does the sheet have rim light or studio light? Sheets deliver only identity, structure, and intrinsic color |

Then climb the five-step ladder **one rung at a time**:

1. **Edit words**: descriptions, units, perspective, locks. Cheapest option—on a first failure, touch only this rung.
2. **Edit references or assets**: only touch an asset after the exact same spot fails a second time. Rebuilding a sheet after one failure makes you redo a good sheet three times while the bug is still in the prompt.
3. **Edit parameters**: clip count, duration, aspect ratio, temporarily turning off generated audio on singing shots.
4. **Edit content**: if an action cannot finish within duration or a complex action starts mid-shot, go back to the storyboard: turn transitional motion into an arrived/in-progress state, or split two big actions in one shot into two shots.
5. **Workaround only**: model priors—see Section 4.

Three rules of discipline: **patch only the failing segment**, never rewrite from scratch—rewrites discard working parts and make A/B comparison impossible. **Re-read the reference materials, not the previous prompt**—hitting the wrong side repeatedly usually means your description has drifted out of sync with the source material. **Name the failing layer before editing**; if text checks pass yet output still drifts, log it as generation variance—do not retroactively rewrite story plot, and never promise that changing a few words guarantees success.

## 3. Re-roll Same Prompt, or Revise?

| Category | Examples | Action |
|---|---|---|
| Fixable by re-rolling | Slight framing drift, slight light-ratio drift, hand height, action speed, random acting details | Re-roll with the same prompt |
| Not fixable by re-rolling | Identity drift, crossing the line / teleporting, floating / clipping, wrong lens character, inherited reference composition, stray text/watermarks, synchronized crowd | Revise prompt / swap reference |
| Gray zone | Complex hands, multi-person dialogue, mirrors & water, dense crowds | Split the shot first to lower difficulty, then give a small budget |

Four rules of discipline:

1. **Change only one variable per round**: seed, one line of wording, one reference image, or model swap—one change at a time.
2. **Re-roll the original prompt 2–3 times first** to rule out randomness before editing text.
3. **Stop after 3 misses on the same prompt**: revise the prompt, swap references, or split the shot, then start a fresh count of three. Never roll the ninth take on the exact same prompt.
4. **Archive hits immediately**, recording what the prompt locked down: face, lighting, geometry, or composition.

A pick at low resolution is not a finished clip: record the parameters → upscale with the same prompt → re-score the face. If the face breaks or skin turns waxy on upscale, that prompt only held together at low resolution.

## 4. Unfixable: Model Priors

If two consecutive revisions show the exact same symptom, check this table first. Once matched, change the structure rather than adding more adjectives.

| What You See | Root Cause | What to Do |
|---|---|---|
| Flat lighting, face brightened | Fill-light prior | Partially fixable: hard-lock backlight exposure and allow deep shadow on the face; if still flat, switch to side-backlight composition or night scene |
| Forbidden element keeps appearing | Negatives inject the concept into the frame | Fixable: rewrite as positive statements clamped from both sides |
| 15+ people collapse into 3–5 | Crowd treated as countable individuals | Workaround: treat crowd as an asset + foreground supporting characters; describe peripheral bodies without numbers |
| Writing "ultra-wide" distorts faces | Model grabs the widest cliché | Workaround: specify degree FOV plus distance |
| Compound camera moves get averaged | Two camera moves in one shot | Workaround: keep only one primary axis of motion |
| Mouth opens to air, refuses to sing | Capability gap | Workaround: pre-record vocal track, disable generated audio, lock lip shapes, lay audio in post |
| Adjectives fail to constrain output | Decorative words widen sampling space | Fixable: replace with verifiable physical facts |
| Final clip gets squeezed to 1–2 seconds | Duration allocation mechanism | Workaround: re-sequence clips into even splits |
| Gear names barely work | Video models ignore camera gear | Workaround: describe visual results for video; reserve gear names for still images |

Whenever you rule an issue a "workaround," log that workaround in the project status file so the next version applies it directly.

## 5. Cutting Losses: Same Failure Mode or Different?

- **Fails in the exact same spot every time (consistent failure)** → edit only that single line; leave the structure untouched.
- **Fails differently every time (inconsistent failure)** → simplify the shot, not the sentences: split it in two, drop one action, change the angle.
- If one shot fails past a dozen versions, change the shot itself rather than the wording. At that point the shot sits outside the model's capability boundary, and pushing harder is sunk cost.
- Never resubmit the original wording past the stop-loss line. Trimming adjectives alone won't save it—the shot itself cannot fit, and deleting words cannot rescue it.

> Example: the door refuses to burst open and the actor stalls fumbling at the threshold before freezing. Solution: open this clip with "already mid-breach," and put the approach into a separate preceding shot.

## 6. Pin Failures to a Single Word First

When reworking, ask first: can this failure be pinned to **one word**? If yes, add it to the project's trigger-word ledger and purge the whole word family, not just the single word:

| Trigger Word (Family) | What the Model Actually Did | Replace With |
|---|---|---|
| soft, softly, gentle, gently | Soft light, soft focus, mushy shadows | low, light, small, faint |

Logging only a symptom like "eyes look fake" cannot be searched next time, so the mistake repeats; logging a single word instead of its family lets synonyms like "softly" slip right back in.

## 7. Turn Judgment Calls into Rules

A rulebook is a scar log, not an aesthetic manifesto: only a judgment that "cost us a ruined shot because we failed to write it" earns a permanent rule. Pass three questions before writing one:

1. Will it recur across shots? One-offs go only in the log.
2. Can it bind to a specific block or slot? If you cannot name "where to change," do not write it.
3. Does it apply only to this project? If yes, write it into the project status file or a rule node on the canvas; propose updating this skill's methodology only if it holds across projects.

Format every entry in three parts: **Symptom → Fix → Which Block It Goes In**. Append new traps at the end without reordering or deleting old entries. Writing a rule does not mean it is obeyed: periodically audit a handful of passing prompts against the rules and patch any gaps—never mistake "documented" for "enforced."
