# Episode Storyboard Table and Review

Convert only the confirmed script and director plan into an executable storyboard. See [canvasOperations.md](canvasOperations.md) for operations.

Before starting, read [Shot Design, Acting, and Review Craft](knowledge/shotCraft.md) in full along with the confirmed genre in [Narrative Genres](knowledge/narrativeGenres.md), read back the genre methods adopted in the director plan, and practically apply its shot size/angle/camera movement, spatial continuity, dialogue timing, information release, and issue-severity methods to this episode. When style presentation is involved, check only the confirmed entry in [Visual Styles](knowledge/visualStyles.md); do not add examples from the knowledge docs as new plot points.

## Inputs and Placement

- The official script comes from `canvas/script.json`; the director plan comes from the current episode canvas, e.g., `canvas/episodes/ep001.json`.
- Usable assets and confirmed images come from `canvas/assets.json`; verify real node references, base states, and derivative states.
- The complete storyboard table, review issues, and confirmation records are saved on the current episode canvas; do not modify the official script or generate media here.
- When inputs needed for downstream execution are missing, record the gaps and return to the corresponding stage; never fabricate asset IDs or treat missing images as existing images.

When the user has chosen partial generation or skipped derivatives, distinguish usable images from ungenerated states according to [Derivative Handoff Rules](deriveAssets.md#handoff-after-partial-generation-or-skipping). You may preserve the full storyboard draft and required states, but fill references only with genuinely usable versions; mark affected shots as pending assets, do not judge the draft as a whole to be production-ready, and do not arbitrarily restart skipped generations.

Model capabilities can be queried via `node:getConfig` on an existing video node. When no queryable capability exists yet, write a planning draft using the 15-second baseline and mark it `"Pending Model Verification"` rather than prematurely creating an entire batch of media nodes just to inspect parameters; before converting to production nodes, complete model/mode confirmation, and if duration or reference limit conflicts arise, revise affected shots and re-confirm.

## Breakdown Method

1. Cover scenes and key events in the order of the confirmed script, landing emotional moments, consistency anchors, and confirmed transitions from the director plan into shots.
2. Divide clips by emotional turns, action beats, or speaker switches; set each clip's upper limit to the smaller of v1.1.8's 15 seconds and the current model's cap.
3. When reproducing the v1.1.8 SOP, estimate by default using the execution layer's 4 characters/sec (or equivalent target-language speech pacing), then add necessary pauses and roughly 1 second of combined head/tail buffer per the legacy review standard. The 3 or 2 characters/sec in Shot Craft is an optional method for slower acting; if the user already specified a speech rate/acting requirement, follow it—otherwise show its impact on shot length and clip count and confirm before switching away from the default baseline. If lines still cannot be spoken cleanly in time, report it and adjust the plan rather than deleting words or ignoring pauses to cram lines into the duration.
4. When a single clip's dialogue or VO exceeds 20 characters (or roughly 5 seconds of speech), prioritize splitting into consecutive shots at semantic pauses while varying shot size/angle; listener reaction shots may be used to carry audio.
5. Keep unbreakable semantic units intact, carrying them through action progression or camera movement; if they exceed clip capacity, re-partition clips instead of stretching static duration.
6. Choose shot size, camera angle, and camera movement based on the information the shot needs to convey, specifying framing crop, starting frame, path, and ending frame; write visible actions, posture, expressions, and state changes in the visual description, letting confirmed assets carry characters' inherent appearance.
7. Establish left/right/front/back placement, facing direction, eyeline, and held-object baselines for each scene, and clearly specify justification for any blocking moves or axis crossings. Keep on-scene characters' positions comprehensible across adjacent shots or clips without cramming everyone into a close-up; specify action, emotional, eyeline, or audio continuity between adjacent clips.
8. Preserve dialogue, OS, VO, system announcements, and required on-screen text verbatim with source attribution; do not add new dialogue or off-script plotlines.
9. Write specific ambient and action sound effects as needed without arbitrarily adding background music; follow the scene image without writing conflicting lighting.

## Output Format

Organize by `"Scene → Clip → Shot"`, placing asset references at the clip level using the actual canvas/node identifiers of the current host.

```markdown
## Scene 1: Scene Name | Participating Characters: Character A, Character B
### Clip 1 (approx. 10s)
Referenced Asset Names: Character A, Character B, Scene
Referenced Assets: Corresponding actual canvas/node references
| No. | Visual Description | Duration | Shot Size | Camera Movement | Dialogue | Sound Effects |
|---|---|---|---|---|---|---|
```

Write facing direction, spatial relationships, and action into the visual description; do not require the standalone column already removed from the legacy version.
Each shot's duration is an explicit numerical value, clip duration equals the sum of its shots' durations, and continuous shot numbering and clear scene boundaries are maintained.
Within a single clip, a character uses the base or derivative state matching the plot—never treat parent and child states as two separate people.

In the episode's existing storyboard notes, add necessary design rationale: why key shots chose their shot size/camera movement, what existing information the shot reveals or withholds from the audience, how genre beats are expressed, word/character count and speech-rate/pause timing estimates for long dialogue, spatial baselines and change points per scene, and clip end-state to next-clip start-state handoffs. Mark ungenerated end states as planned; these are readable notes—do not add tool schema fields or alter the seven-column table structure.

## Post-Write Review

1. Read back the actual storyboard table on the canvas and check it against the official script, director plan, and asset sources—never review only a chat summary.
2. Check for zero dialogue alterations, full scene/event coverage, correct ordering, and completeness of every required field per shot.
3. Verify that asset references are real, recognizable characters and scenes are linked accurately, derivative states match the plot, and no usable images are fabricated.
4. Check shot totals, clip caps, dialogue capacity, acting pacing, and spatial/action continuity against Shot Craft; items violating execution capabilities must be flagged explicitly, and legacy heuristics like 8s single shots / 12s long takes must not be treated as guarantees of the current model.
5. List only issues in the report, locating each item by Severe / Moderate / Minor with scene/clip/shot number, actual source text or reference, impact, and revision suggestion; write the report back to the current episode without altering the confirmed script on your own. Legacy A/B/C/D overviews are optional and cannot replace evidence or user confirmation.

## Confirmation Point

Present the storyboard table and issue report to the user, recording the specific scope of `"Approved / Specific Fixes / Redo"`.
After fixes, read back and verify the affected sections; save the confirmation record upon user approval and stop this stage.
Without storyboard table confirmation, do not create executable media batches or start storyboard image or video generation.
See [sourceMap.md](sourceMap.md) for sources and legacy table structure differences.
