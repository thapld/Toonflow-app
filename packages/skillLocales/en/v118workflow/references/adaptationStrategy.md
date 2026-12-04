# Adaptation Strategy

This stage converts the confirmed story skeleton into trade-off and expression principles that screenwriters can follow directly.

## Inputs

- Confirmed project configuration, chapter events, story skeleton, and complete episode outline.
- User requirements regarding fidelity to the original work, modifiable scope, style, characters, ending, and target audience.
- Existing adaptation strategy and confirmation records; preserve decisions that remain valid.

## Required Reading Before Execution

- Must read "Adaptation Trade-offs and Worldbuilding", "Information Asymmetry, Hooks, and Twists", and "Review Methods and Issue Severity Levels" in [Screenwriting Craft](knowledge/scriptCraft.md), revisiting character and density methods when needed.
- Must read the general rules and confirmed primary/secondary genres in [Narrative Genres](knowledge/narrativeGenres.md), using their information-release, performance, sound, and negative-space methods to formulate specific medium conversions rather than merely compressing dialogue.

## Execution Method

1. Follow [Canvas Operations](canvasOperations.md) to read back the skeleton, events, and existing strategy, checking first that prerequisite confirmations are complete.
2. Distill 3–5 core adaptation principles, specifying priority, positive guidance, and boundaries that must not be crossed for each.
3. Principles must serve the story core, character motivations, and confirmed character arcs; do not replace concrete practices with vague directives like "improve pacing".
4. Convert narrative prose, internal monologue, and background exposition from the source work into visible actions, situations, necessary dialogue, or concise OS/VO.
5. List content proposed for deletion, compression, or merging, along with reasons and impact on the main plot, aligning item by item with skeleton decisions.
6. Design the progressive presentation of worldbuilding: when each key setting appears, who introduces it, and how much the audience needs to know at that point.
7. Maintain consistency in character speech, behavior, and visual identifiers while considering aspect ratio, duration, and AI generation feasibility.
8. When the user requires fidelity to the original work, perform only permitted medium conversions; list any new settings, character merges, or ending changes separately as items pending confirmation.

## Writing to the Script Canvas

The default location is `Canvases/Script.json` in the workspace; the strategy shares this canvas with all scripts.

- Update the "Adaptation Strategy" node to include core principles, cut decisions, worldbuilding presentation, and visual expression constraints.
- Map trade-offs per the knowledge template to source chapter/scene, the three density types or genre functions, replacement methods, and affected characters/foreshadowing; for worldbuilding, specify first appearance, action evidence, explanation depth, anchor character, audience perspective, and subsequent additions.
- Update the "Narrative Method Decisions" node to record the specific emotional beats, information gaps, key actions/subtext, negative space, and sound intent adopted; preserve plot goals for complex interactions and confirm generation plans separately based on current capabilities.
- When revisions affect the confirmed skeleton, flag the specific conflicts first and specify which nodes need adjustment; never overwrite the skeleton silently.
- Label newly added decisions pending confirmation separately from confirmed principles so subsequent screenwriting does not misuse them.
- Execute node reading, writing, and locating per [Canvas Operations](canvasOperations.md).

Core principle template:

| Priority | Principle | Concrete Execution Method | Negative Boundary |
|---|---|---|---|
| High/Medium/Low | Adaptation issue addressed | Corresponding character, scene, or mode of expression | Content that must not be deleted or altered |

Trade-off template: `Source → Keep/Compress/Merge/Delete → Reason → Impact on main plot and character arc → Corresponding episode(s)`.

## Quality Gates and Confirmation

- Every principle has concrete execution methods and boundaries and does not violate user requirements.
- Content marked as preserved in the skeleton has not been deleted by the strategy without authorization; newly added trade-offs clearly list conflicts and impact scope.
- Worldbuilding exposition emerges naturally from the plot without relying on large blocks of exposition to understand essential settings.
- Character behavior, emotional tone, foreshadowing, and twists align with the skeleton rather than breaking causality for cheap thrills.
- Cross-check against the methods and taboos of the consulted genres to verify that cuts have not accidentally removed necessary setups, everyday repetition, silences, key reactions, or human costs; every replacement plan must still fulfill the original scene's function.
- Framing and dialogue arrangements match the confirmed aspect ratio and episode duration without defaulting solely to vertical framing or a fixed short-drama format.
- Read back the strategy after writing, verify its concrete correspondence with the skeleton, then present a summary and pending decisions.
- Wait for explicit user confirmation before screenwriting; when revisions are requested, handle only the specified principles and their affected content.

After confirmation, proceed to [Episode Script](episodeScript.md).

## Legacy Sources

`data/skills/script_execution_adaptation.md`, `data/skills/script_agent_supervision.md`, `data/skills/script_agent_decision.md`.
