# Story Skeleton and Episode Outline

This stage defines the storyline, character arcs, and episode-by-episode plan; the legacy version grouped all of these together under the story skeleton.

## Inputs

- Confirmed project configuration: total episode count, single-episode duration, source scope, aspect ratio, style, and adaptation constraints.
- Confirmed source index and chapter event table, as well as existing skeleton and confirmation records on the script canvas.
- Key characters, preserved plotlines, ending direction, and applicable release arrangements explicitly requested by the user.

## Required Reading Before Execution

- You must read the sections on density, story core, characters, information gaps & twists, deliverable templates, and review in [Script Craft](knowledge/scriptCraft.md); if adopting commercial short-drama pacing, also read its quantitative reference.
- You must read the general rules and confirmed primary genre in [Narrative Genres](knowledge/narrativeGenres.md); if there is genuine genre blending, also read the secondary genre. Organize the skeleton around the corresponding pacing beats rather than forcing single-line plots, twist quotas, or fast pacing onto every genre.

## Execution Method

1. Read back the actual nodes according to [Canvas Operations](canvasOperations.md); understand any existing skeleton before making localized edits.
2. Define the story core in one sentence: the protagonist's goal, core obstacle, and the story's most compelling conflict.
3. Write the protagonist's character arc from initial state, through key turning events, to final transformation; for core characters, specify identity, traits, circumstances, actions, and ending direction.
4. Structure the three-act framework—Setup, Development, and Climax/Resolution—explaining each act's function, covered sources, corresponding episodes, and act-end turning point.
5. Arrange episode by episode according to the confirmed total episode count; for each episode, specify causal continuity, conflict/relationship/emotional shifts, new information, and ending point. Regular episodes build anticipation for the next episode; the finale fulfills the confirmed ending, leaving follow-up suspense only if the user requests an open ending or sequel season.
6. Provide rationale for every retention, compression, merger, or cut, avoiding a mechanical chapter-to-episode average split.
7. Register planted setups and payoff positions for key twists; every reveal must have prior setup and must not rewrite character traits without permission.
8. If the project genuinely has paywall or release-beat requirements, design them per confirmed configuration; do not impose marketing beats when not requested.

## Writing to the Script Canvas

The default location is `canvas/script.json` in the workspace; the entire skeleton and outlines for all episodes belong on this master canvas.

- "Story Skeleton" node: story core, desire and obstacle, key events of the character arc, five-element character bio, capability boundaries/costs, speech mannerisms, entrance design, and three-act structure.
- "Episode Outline" node (or nodes grouped by episode): source handling, goal/obstacle/choice/outcome, emotional shift, new information and audience-vs.-character knowledge gaps, and ending hook.
- "Adaptation Decision Log" node: global cut rationale, foreshadowing sources and setup/payoff positions, and applicable release hooks.
- "Narrative Method Decisions" node: primary/secondary genres, selected beat structures, relationship or power shifts, concrete acting actions, sound intent, and rejected templates with reasons; do not write only a genre label.
- Update corresponding existing nodes and preserve real node locations according to [Canvas Operations](canvasOperations.md).

The episode-by-episode outline must include at minimum:

| Episode No. | Episode Title | Source Range | Dramatic Function | Scene Core | Source Handling & Rationale | Ending Point & Hook / Resolution |
|---|---|---|---|---|---|---|
| Single integer | Episode title | Real chapters/sections | Role of this episode | Primary conflict & shift | Keep / Compress / Merge / Cut | Next-episode hook or finale payoff |

When the total episode count is large, write the full overview first, then expand the premiere episode, act-turning episodes, climax episodes, and user-specified episodes; the overview must still have one row per episode without using range rows to stand in for multiple episodes.

## Quality Gate & Confirmation

- The episode count matches the configuration exactly, with no skipped or duplicate numbers; when one chapter is split across multiple episodes, specify which segments each episode uses.
- All sources have an explicit disposition, including cut material; there are no nonexistent chapters or unauthorized new plotlines.
- Character motivations and shifts hold up; three-act causality is coherent; every episode delivers substantive progression and an ending point suited to the project.
- Estimated length fits the target duration; cut records match episode content; twists trace back to planted setups.
- Locate issues using the review dimensions in Script Craft: whether desire and obstacle hold, whether character choices lead to consequences, whether each episode adds new information/emotion/relationship shifts, and whether genre beats actually land in episodes and scenes.
- Read back deliverables after writing, independently check the issues above, and present the plan summary, specific issues, and suggestions to the user.
- Wait for explicit user approval, specified revisions, or redo instructions; internal scores or self-checks cannot substitute for user confirmation.
- For localized revisions, update only the affected episodes, characters, or decisions while checking continuity with adjacent episodes and the main plot.

After confirmation, proceed to [Adaptation Strategy](adaptationStrategy.md).

## Legacy Basis

`data/skills/script_execution_skeleton.md`, `data/skills/script_agent_supervision.md`, and `data/skills/script_agent_decision.md`.
