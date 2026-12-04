# Skill Tutorial

What you deliver is **something a viewer can follow and reproduce on their own**. Criterion: mute the narration and watch only the visuals—can a viewer still follow along? If not, some step lacks a visible outcome. The enemy of a tutorial is skipped steps, so write every step as a three-part set: **What to do (action) → What it looks like after (visible result) → How to tell it is right (verification standard)**.

## 1. When to Use / When Not to Use

- Use when: Software operations, crafts/DIY, repairs, makeup, cooking, equipment operation, physical technique breakdowns; content with a clear start and finish where you can verify "whether it succeeded."
- Do not use when: Explaining principles and mechanisms → `scienceExplainer.md`; systematic courses with lessons, chapters, and homework → `courseVideo.md`; purely showcasing a finished product → `ecommerceAds/productVideo.md`; documenting a process without teaching viewers to reproduce it → `documentariesAndEvents/processDocumentary.md`; sports movement coaching → `sportsAndEvents/sportsTutorial.md`.
- **Prerequisite: Define the finished deliverable first**—what it looks like when done, and what standard proves it worked. If this step is vague, none of the subsequent steps have an acceptance bar.

## 2. Pre-Production Questions

Ask one at a time, offering two concrete options for each.

1. **What will the viewer be able to make or complete afterward?** "Replace a leaking faucet on their own, or dial in a consistent pour-over coffee?"—defining the finished result sets the step boundaries.
2. **What do they already have on hand, and what are they missing?**—determines whether to include a prep checklist and substitutes.
3. **Which step is the hardest?** "Too tight to turn, hard to align, or hard to get the ratio right?"—the hardest step determines time allocation.
4. **Are we shooting close-ups of hands or full-body movements?** "Top-down view on hands, or side camera for full body?"—the two cannot be mixed haphazardly.
5. **Are there safety risks or failure costs?** "Could someone get burned, short-circuit something, or ruin materials?"—if yes, upfront warnings and a mistake demo are mandatory.

If the user says "up to you," default to: one verifiable finished result, top-down hand view, 5 steps, include a mistake demo, 90 seconds; note that these defaults can be overridden.

## 3. Specifications

| Item | Starting Value | Notes |
|---|---|---|
| Duration | 60–180 seconds | If there are many steps, split into episodes instead of speeding up playback |
| Single step duration | 9–18 seconds | Split into two steps if over 18s; merge into an adjacent step if under 9s |
| Step count | 3–6 steps for a 90s video | Step-segment duration ÷ single-step duration; split episodes if over 6 steps |
| Camera setup | Mostly locked off, one camera setup per step | Camera movement only used to track an action |
| Subtitles | One line of action instruction + one line of result check per step | Followable on mute |
| Speed ramping | Speed up only waiting or repetitive segments and label the multiplier | Key actions must run at 1x real-time speed |
| Safety warnings | Give upfront warnings for hazardous operations (electricity, fire, heights, chemicals, blades); never omit safety steps | |

## 4. Structure

90-second baseline; the Steps segment holds 3–6 steps:

| Segment | Duration | Share | What This Segment Must Accomplish |
|---|---|---|---|
| Finished Result First | 0–9s | 0–10% | Show what the finished result looks like first + one line saying "done in X steps" |
| Prep Checklist | 9–18s | 10–20% | Lay out tools, materials, and substitutes all at once |
| Steps 1–N | 18–72s | 20–80% | Three-part set per step; give the hardest step two camera angles or slow motion |
| Mistake Demo | 72–81s | 80–90% | Show the single most common mistake happening once, then show how to recover |
| Verification & Next | 81–90s | 90–100% | How to confirm it succeeded; "you can stop here" or "what to do next" |

Three-part set example: "Turn counterclockwise until it stops → the valve body stops dripping → wipe around it with a tissue and confirm no water marks appear."

Three hard constraints: every step has a visible result and a verification standard; the hardest step gets a close-up or slow motion; hazardous segments are never sped up.

## 5. Asset List

| Asset | Required | Sheet Required | Notes |
|---|---|---|---|
| Hands / Operator | Required | Yes (can be hands and forearms only) | Same hands, same cuffs; never swap across shots |
| Workbench / Work surface | Required | Yes (separate sheet for top-down angle) | Fixed surface material, base color, and frame boundaries |
| Tools | Required | Sheet for key tools | Consistent model, color, and wear |
| Materials | Required | One version each for before, during, and after states | A tutorial's value lies in "transformation"—each state must be clearly distinguishable |
| Finished result | Required | Yes | Use the exact same object at the start and end |
| Mistake demo | Required if mistake segment exists | Variant sheet | Same framing as the correct version for easy comparison |

Software tutorials rely primarily on real screen recordings without generating fake UI; physical tutorials prioritize live-action shooting when available, using generation for diagrams and hard-to-film angles.

## 6. Method References

All files below are located in `references/methods/`.

| Stage | Read | How This Category Uses It |
|---|---|---|
| S1 | [Scripts & Narration](../../methods/scriptsAndNarration.md) Sec. 1, 2, 4, 5 | Output Step Cards: one line for action + one line for visible result + one line for verification standard; any step that cannot fill all three lines isn't thought through yet |
| S2–S3 | [Asset Design](../../methods/assetDesign.md) Sec. 1, 3 (props), 7 (variants); [Lighting & Color](../../methods/lightingAndColor.md) Sec. 3, 6 | Create variants for materials across three states; light the workbench evenly with no harsh shadows obscuring the work area |
| S4 | [Segmentation & Assembly](../../methods/segmentationAndAssembly.md) Sec. 4, 8; [Shot Design](../../methods/shotDesign.md) Sec. 2, 4, 7; [Acting & Movement](../../methods/actingAndMovement.md) Sec. 5, 10 | One shot per step, written in three beats: "enter → perform action → hold on result"; for top-down shots, lock "which edge of frame hands enter from and initial position"; specify top-down height ("40 cm above table pointing straight down"); keep camera locked off by default |
| S5 | [Generation & Revision](../../methods/generationAndRevision.md) Sec. 1 | Produce the hardest step first; once it is clearly readable, produce the simpler steps |
| S6 | [Sound](../../methods/sound.md) Sec. 9; [Scripts & Narration](../../methods/scriptsAndNarration.md) Sec. 4, 6 | One sentence per step in narration, ≤ 20 characters per sentence, with 0.3–0.5s pauses between sentences; display key numbers (temperature, duration, ratios) on their own screen |

Not applicable to this category: Story & Screenplay.

## 7. Production Workflow

| Stage | What This Category Does | Deliverable |
|---|---|---|
| S0 | Get finished-result definition + verification standard first; verify exact steps on the current version of the tool or software | Specifications |
| S1 | Step cards → voiceover script | Step cards + voiceover script |
| S2 | Inventory hands, workbench, tools, three-state materials, and finished result | Asset list |
| S3 | Build workbench and hand sheets first; three-state materials | Approved assets |
| S4 | One shot per step; lock camera setups before production starts | Storyboard prompts |
| S5 | Build hardest step first, then simpler steps; splice screen recordings and generated shots | Rough cut |
| S6 | Instruction subtitles, key-number screens, voiceover | Mixed version |
| S7 | Section 8 checklist + follow-along test (have someone who has never done it follow the video and note which step blocks them) | Final cut |

## 8. Acceptance Checklist

- [ ] First 9 seconds show the finished result and "done in X steps"
- [ ] Prep checklist is complete, with substitutes provided for missing items
- [ ] Every step has a visible result and a verification standard
- [ ] 3–6 steps total, 9–18 seconds per step
- [ ] Hardest step includes a close-up or slow motion
- [ ] Includes one mistake demo and how to recover from it
- [ ] Camera is steady with no pointless camera moves
- [ ] Hazardous steps have upfront warnings and no safety steps were skipped
- [ ] Followable on mute; key numbers appear in subtitles
- [ ] Nobody gets stuck at the same step during the follow-along test

## 9. Common Failures & Fixes

| Symptom | Cause | Fix |
|---|---|---|
| Viewers get stuck at Step 3 | Creator assumed an action was "obvious" and skipped it | Add intermediate action, split one step into two, and add "how to tell it is right" |
| Hands pop in and out unpredictably | Starting position was not locked | Specify per shot where hands enter from, starting position, and exit direction |
| Workbench shifts between shots | No workbench sheet, or background color changed per shot | Build a workbench sheet and lock the exact same table across the episode |
| Followed every step, got a different result | Omitted implicit conditions like temperature, force, or model size | Turn implicit conditions into explicit subtitle numbers |
| Someone got hurt or broke something | No warning given; only showed the right way | Upfront warning + mistake demo + recovery |
| Too long; nobody finishes watching | Laid out every minor detail linearly | Keep core path to 3–6 steps per episode; put advanced variations in a separate episode |
| Tool changed mid-video | Shot across multiple sessions and grabbed the wrong tool | Lock tool model and color in the tool sheet; use the exact same tool for pickups |
| Viewers bought the wrong part | Didn't state model numbers or dimensions | Spell out model, size, and how to match parts in the Prep Checklist |

## 10. Example

Examples only demonstrate usage and are not templates; write project content based on actual requirements.

- Request: "Teach people how to replace a leaking faucet cartridge on their own."
- Defaults applied: Finished result is "spout does not drip for 1 minute after turning off"; top-down view on hands; 4 steps; include one mistake demo; 90 seconds.
- One-liner: Mute the sound and watch only the visuals—you can still replace it start to finish.

Step Cards (S1 deliverable; Steps segment 18–72s, ~13s per step across 4 steps):

| Step | What to Do | What It Looks Like After | How to Tell It Is Right |
|---|---|---|---|
| 1 | Shut off the water supply angle valve under the sink | Turn on the faucet; stream thins out and stops | Even opened all the way, no water comes out |
| 2 | Pry off the handle cap, unscrew the screw, and lift off the handle | The brass retaining nut of the cartridge is exposed | Nut is completely unobstructed by the handle |
| 3 | Use a wrench to unscrew the old cartridge counterclockwise | Old cartridge slides out | Place old and new cartridges side by side: spline count and length match |
| 4 | Insert the new cartridge, tighten clockwise, reinstall the handle, and open the angle valve | Faucet flows normally | Turn off and check for 1 minute: zero drips at the spout |

0–9s shows the finished result first: close-up of the turned-off faucet with subtitle "Zero drips in 1 minute—4 steps to replace"; 72–81s mistake demo: loosening the nut before shutting off the angle valve, water sprays out, immediately tighten it back down and shut off the angle valve.

Most common pitfall: writing only "buy a cartridge" in the Prep Checklist. Spell out how to match the model: take out the old cartridge, count the splines, and measure its length before buying.
