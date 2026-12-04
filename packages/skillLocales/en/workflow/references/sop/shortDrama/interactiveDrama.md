# Interactive Drama

A drama where viewers make choices during playback and immediately see different consequences: main trunk + choice nodes + multiple endings. Branches must carry real narrative weight—not a single linear story sliced into segments.

## 1. Applicable / Not Applicable

- Applicable: Interactive dramas (natural story progression, light interaction) and interactive FMV games (choice-driven, heavy interaction, may include puzzle elements).
- Not applicable: Single linear storyline → choose `portraitDrama.md` / `landscapeDrama.md` by runtime; bullet comments or comment-section polls that do not alter the plot → episodic sitcom or portrait short drama, do not force an interactive shell; mini-games centered on dexterity, levels, or stat grinding → outside this skill's scope; draw the boundary first.
- **One-sentence litmus test: If you remove the "choices," is the story still complete?** If complete, interactivity is decorative; only when removing choices breaks the story do the branches carry real weight.

**Decide one thing first**: interactive drama or interactive FMV game. Their node density and production volume are completely different—changing mid-way means starting over.

## 2. Must-Ask Questions Before Starting

Ask one at a time; skip what is already known.

1. When do viewers make choices: **one** pivotal dilemma, or once every 1–2 minutes? — Determines interactive drama vs. interactive FMV game, as well as cost.
2. How long is the main trunk, and how long is each ending? — Yields single-path runtime, total branch runtime, and ending count; missing any number makes budgeting impossible.
3. What is the **price** of this choice: losing someone, losing something, or exposing something? — Without a real price, viewers will not care which option they pick.
4. Should branches "take a different road" or "reach a different outcome"? — Changing the road requires building a full new set of assets; changing the outcome only adds one extra segment.

If still "up to you" after two asks: explain in one sentence each what an interactive drama and an interactive FMV game look like so the user can choose; default the rest to conservative values: main trunk share ≥ 70%, 3 endings, single-path runtime ≥ 30 minutes, noting these can be overridden.

## 3. Specifications

| Item | Starting Value | Notes |
|---|---|---|
| Single-Path Runtime | ≥ 30 minutes | Runtime to reach one complete ending |
| Total Branch Runtime | Sum of all branch segments ≥ 60 minutes | Separate figure from single-path runtime—never mix the two |
| Main Trunk Share | ≥ 70% | Shared segments ÷ single-path runtime; the later the split, the higher this ratio |
| Node Duration | 10–30s | Enough to convey one action or one key line clearly |
| Options per Choice | 2–3 options | Beyond 3, viewers start clicking randomly |
| Ending Count | 3–6 endings | All endings answer the exact same central question |

**Budget before writing the script**: total physical runtime = main trunk + sum of unique branch segments. Example: 30-minute main trunk + 3 endings with 10 unique minutes each = 60 minutes physical runtime; 40 minutes single-path runtime; main trunk share 30 ÷ 40 = 75%. Adding 30 seconds to one branch multiplies across the number of branches.

## 4. Structure

30-minute main trunk:

| Segment | Timeline | Trunk Share | What This Segment Must Accomplish |
|---|---|---|---|
| Cold Open | 0:00–1:00 | 0–3.3% | A concrete "about to blow up" situation so viewers immediately know whose shoes they are stepping into |
| Situation Established | 1:00–3:00 | 3.3–10% | Who wants what, who is blocking it, and what the price is; if left unclear, every later choice is blind guessing |
| Trunk Progression | 3:00–26:00 | 10–86.7% | Events and information advance together; a "this isn't over yet" hook every 60–90s; a choice node every 3–5 minutes |
| Convergence | 26:00–30:00 | 86.7–100% | Converge onto the central question; leave a lingering "what if I had picked the other option" feeling before entering the endings |

Branching layer (excluded from main trunk share):

| Segment | Timing | What This Segment Must Accomplish |
|---|---|---|
| Choice Node | Every 3–5 minutes (1–2 minutes for interactive FMV games) | Lay out the price in the 3 seconds before the prompt; option labels state actions only and never spoil outcomes |
| Branch Segment | 30s–3 minutes per fork | Each branch alters only one variable: one person, one object, one line, or one corner of the space |
| Ending | 30–60s each | Answers the same central question; every ending makes sense on its own |

Cost-saving branching strategy: place choices in the middle act (too early and viewers do not care about characters yet; at the very end and they never see the fallout); split into final endings only at the end; set node length by "clarity and retention," never equal slices.

Three hard constraints: no dead ends; no fake branches (Option A and Option B cannot lead to the exact same clip); every node must be understandable on its own.

## 5. Asset List

| Type | Quantity | Must Build Sheet | Notes |
|---|---|---|---|
| Trunk Characters | 2–4 | Yes | Include "baseline + key variants" |
| Branch-Exclusive Characters | 0–1 per branch | No | Appears only in that branch; no sheet needed |
| Trunk Locations | 1–3 | Yes (master sheet) | Branches reuse the master sheet, changing only corners and set dressing states |
| Branch Location Variants | Per branch count | Modify from master | Alter only one detail (door open, light off, table moved) |
| Key Props | 2–3 | Yes | Branch variables usually ride on props: who holds the letter, whether the cup broke |
| Choice UI Assets | 1 set | No | Option cards, countdown timer, back, replay; built in post, never generated |

Add a "Branches" column to the asset table showing which branches reference each asset so reuse rates are visible at a glance.

## 6. Methodology References

All files below are located in `references/methods/`.

| Stage | Read | How to Use for This Category |
|---|---|---|
| S1 | [Story Development](../../methods/storyDevelopment.md) Sections 1, 4–7, 9, 11; [Format Rules / Script](../../methods/formatRules/script.md) | Draw the node tree before writing the script; write each branch segment like a "standalone scene": enter carrying a price, exit leaving a consequence; write a dedicated pass just for option labels |
| S2–S3 | [Asset Design](../../methods/assetDesign.md) Sections 1–7; [Format Rules / Assets](../../methods/formatRules/assets.md) Section 6 | Build branch variants from master sheets and list unchanged items under preserved items |
| S4 | [Segmentation & Assembly](../../methods/segmentationAndAssembly.md) Sections 8–10; [Shot Design](../../methods/shotDesign.md) Sections 5, 6; [Prompt Writing](../../methods/promptWriting.md) Section 2 | For branch shots, copy the trunk shot's spatial map, lighting, and references first, then modify the single variable; match the first shot of a branch to the trunk's final shot in camera placement or shot scale |
| S5 | [Segmentation & Assembly](../../methods/segmentationAndAssembly.md) Section 9; [Generation & Revision](../../methods/generationAndRevision.md) | Order: main trunk → most expensive branch → remaining branches; verify merge points connect cleanly first |
| S6 | [Sound](../../methods/sound.md) | Every choice needs audible feedback (a beat of silence, a low pulse, a click); branch ending music must loop back cleanly to the main menu |

Not applicable to this category: Scripts & Narration. UI overlays are never generated—all added in post-production.

## 7. Production Workflow

| Stage | What This Category Does | Output |
|---|---|---|
| S0 | Lock interactive drama vs. FMV game, single-path runtime, total branch runtime, and ending count; calculate production volume | Specs + cost estimate |
| S1 | Node tree: trunk nodes, choice points, branches, merge points, endings, each numbered sequentially; then write the script | Node tree + branch structure table + script |
| S2 | Build reuse table by branch; identify the most expensive branch first | Asset table (with branch references) |
| S3 | Build trunk characters and trunk locations first | Adopted assets |
| S4 | Write trunk shots in full; for branch shots, specify only "what changes + what stays preserved" | Branch-numbered prompts (S01-A…) |
| S5 | Main trunk → most expensive branch → remaining branches | Adopted clips + splice-line table |
| S6 | Choice feedback audio, branch SFX, subtitles | Mixed master + branch SFX sheet |
| S7 | Accept node-by-node against Section 8 | Final cuts + branch structure table |

## 8. Acceptance Checklist

- [ ] Removing "choices" breaks the story
- [ ] Single-path runtime ≥ 30 minutes, main trunk share ≥ 70%; total branch runtime ≥ 60 minutes
- [ ] 3–6 endings answering the same question; every node is 10–30s
- [ ] The price is visible in the 3 seconds before every choice node; 2–3 options per choice with zero outcome spoilers
- [ ] Zero dead ends, zero fake branches
- [ ] Branch segments and trunk segments share the exact same face, outfit, room, and light direction
- [ ] Every node is understandable on its own

## 9. Common Failures & Fixes

| Symptom | Cause | Fix |
|---|---|---|
| Viewers feel nothing after choosing | Choices placed at the ending, so consequences are never seen | Move choices into the middle act and immediately play different next segments |
| Branches feel like two separate stories | Forked too early with too little shared trunk | Push the fork later |
| Picking A or B plays the same clip | Fake branch | Change at least one clearly visible element |
| Follow-up branches stick out visually | Light direction and space did not copy the main trunk | Copy the trunk shot's space and lighting first, then change the variable |
| Budget spirals out of control | Calculated only total runtime without counting unique branch segments | Estimate as "trunk + branch count × unique segment length"; build the leanest structure first |
| Three endings only change a line of dialogue | Endings did not change the price | Give each ending a different "thing lost" and show it visually |
| Nodes too short to understand | Sliced nodes evenly by average duration | Give every node 10–30s and ensure one complete line or action finishes |
| Merge point fails to connect | Characters end up in different positions or holding different props across branches | Lock one identical starting state before the merge and land both branches on it |
| Option labels spoil the outcome | Written like "Call the police and uncover the truth" | State actions only: "Call 911" / "Check CCTV first" |

## 10. Example

This example illustrates usage only and is not a template; write actual project content as needed.

- Request: "I want an interactive drama where viewers help the heroine decide whether to call the police."
- Locked values: Interactive drama (light interaction); 30-minute main trunk, 3 endings with 10 unique minutes each → 60 minutes physical runtime, 40 minutes single-path runtime, main trunk share 30 ÷ 40 = 75%.
- One-liner: All three endings answer the same question—"Does she still stay living here in the end?"

Node tree (excerpt):

```text
S01 Trunk 0:00–4:00  Coming home from work to her shared apartment, she finds the door lock pried open and her drawer ransacked
N1  Choice Node 4:00 (20s)  Price laid out upfront: calling the police means handing over evidence of the landlord's illegal subletting, risking eviction herself
    A "Call 911"         → S02-A Unique 2 min: Police arrive; the landlord turns hostile on the spot
    B "Check CCTV first" → S02-B Unique 2 min: On hallway CCTV footage she spots her roommate's boyfriend
    Both A and B land on the same starting state: she sits on the stairwell steps, phone screen lit, as her roommate walks up from downstairs → Merge M1
M1  Trunk 4:20–8:30 ……
N2  Choice Node 8:30 …… (one node every 3–5 minutes thereafter)
E1 / E2 / E3  Endings of 10 min each, all answering "Does she still stay living here?"
```

Most common mistake: one branch ends with her at home and the other at the police station, breaking the merge point. Lock the merge's starting state before splitting.
