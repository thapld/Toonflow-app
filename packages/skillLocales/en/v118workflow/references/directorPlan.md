# Episode Director Plan

Processes only one currently confirmed episode. For full sequence and stage authorizations, see [SKILL.md](../SKILL.md); for canvas operations, see [canvasOperations.md](canvasOperations.md).

Before starting, read "Scene Breakdown and Performance Basis" in [Shot Craft](knowledge/shotCraft.md) and the confirmed genre in [Narrative Genres](knowledge/narrativeGenres.md), and read back the narrative method decisions and this episode's creative decisions from the Script Canvas to complete the scene breakdown, emotion, and performance plan below. For visual style, only reuse the [Style Entry](knowledge/visualStyles.md) confirmed during the assets stage; do not re-select genre, visual style, or break down shots early during the director stage. When a finalized script exists without method records, analyze only the clues, relationships, and emotions present in the original text without fabricating creative intent or plot.

## Inputs and Placement

- The official script comes from that episode's confirmed node in `Canvases/Script.json`; record its actual node ID and version.
- Read available assets and confirmation statuses for this episode from `Canvases/Assets.json`; verify only real names and references without creating assets here.
- Write the director plan, review notes, and confirmation records into the episode canvas, e.g., `Canvases/Episodes/Episode001.json`.
- Read any existing plan before modifying it; preserve content unaffected by the current revision and never overwrite the canvas from a chat summary.

## Method

1. Break into scenes according to existing scene headings in the script; when scene headings are absent, divide by changes in location, jumps in time, or the end of a continuous dramatic unit.
2. Number sequentially in narrative order `Sc1, Sc2...`, covering all scenes without adding new in-scene plot events.
3. Count dialogue line items and character/word counts scene by scene, including dialogue, monologue, OS, VO, and text information that must be conveyed; record zero when there is no dialogue.
4. Record an emotional intensity score from 0–10 and a one-sentence emotional tone per scene, specifying start and end points when there is progression.
5. Convert key emotional moments into eyelines, breathing, posture, and movement amplitude grounded in the script; write consistency anchors, spatial distances, specific ambient sound sources, and pitfall alerts as actionable notes for downstream stages, without adding object-throwing, crying, or new dialogue from emotion word banks.
6. Propose inter-scene transitions only when a spatiotemporal gap or emotional drop requires bridging; scenes that connect directly need no forced transition.
7. Newly added connecting actions or empty shots must be clearly labeled as "Proposed Added Transition", specifying which two scenes they connect and awaiting user confirmation.

The director plan handles scene breakdown, dialogue statistics, emotion, and production notes; it does not write the storyboard table prematurely or initiate media generation.
Lighting and visual style follow confirmed assets; this stage does not invent conflicting lighting or schedule unrequested background music.
Spoken lines remain governed by the official script; statistical results cannot serve as grounds for cutting lines or compressing plot.

## Deliverables Written

Create or update a readable director plan in the episode canvas containing at least the following three parts:

| Scene | Scene Name | Dialogue Lines | Dialogue Word Count | Emotional Intensity | Emotional Tone |
|---|---|---|---|---|---|
| Sc1 | Location and current action from script | Actual count | Actual count | 0–10 | Start → End |

- Scene-by-scene notes: scene number, emotional moments and their visible performance basis, consistency anchors, spatial distances, ambient sound sources, and pitfall tips; clearly state how genre methods are implemented based on this episode's actual content—for example, which existing clue the audience can know at this point, what kind of pause a comedic reaction needs, or which everyday action expresses family relationships—omitting non-applicable items.
- Inter-scene transition table: preceding and following scenes, transition method, concrete bridging content, and whether it is a proposed addition; write "None" when no transition is needed.
- Source record: official script node and version, real references of involved assets, and the scope of the current revision.

## Read-Back and Confirmation

1. After writing, read back the episode canvas to check that scenes have no omissions or duplicates, numbering is sequential, and every scene's emotion and notes are complete.
2. Verify the dialogue statistics source, performance basis, and proposed added transitions to ensure emotion word-bank examples or creative suggestions are not mixed into confirmed plot.
3. Present the canvas location, scene breakdown summary, and transitions requiring decisions to the user, clearly stating the current status as "Pending Confirmation".
4. Wait for user confirmation or revision requests; when the user confirms only part, mark only that part as approved.
5. Record the confirmation in the episode canvas and stop; the main workflow determines the next stage, without automatically analyzing or generating derived assets.

For differences between sources and the legacy protocol, see the director plan mapping in [sourceMap.md](sourceMap.md).
