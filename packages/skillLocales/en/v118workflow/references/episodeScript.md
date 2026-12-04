# Episode Script

This stage writes production-ready scripts episode by episode; official scripts for all episodes are uniformly saved in the master Script Canvas.

## Inputs

- Confirmed project configuration, story skeleton, episode outline, and adaptation strategy.
- Original text and events corresponding to the current episode, plus the previous episode's confirmed script and ending character states.
- The specific episode number designated for this batch; any existing script for this episode, user revision comments, and confirmation records.

## Required Reading Before Execution

- Must read "Single-Episode Emotion, Action, and Dialogue", "Ready-to-Fill Deliverable Templates", and "Review Methods and Issue Severity Levels" in [Screenwriting Craft](knowledge/scriptCraft.md), and read back the information-asymmetry/twist decisions already adopted for this episode.
- Must read the general rules and the primary/secondary genres used in this episode from [Narrative Genres](knowledge/narrativeGenres.md). Translate their beats, performances, information release, sound, and taboos into concrete scenes rather than merely writing "adopts a certain genre style".

## Execution Method

1. Follow [Canvas Operations](canvasOperations.md) to read back inputs and current progress, locating the designated episode that still needs writing or revision.
2. Focus on one episode at a time, extracting its sources, dramatic function, scene core, cut decisions, and ending point; wrap up the final episode according to the confirmed ending rather than forcing a next-episode hook.
3. Connect seamlessly with the previous episode's time, location, character relationships, appearance, and key prop states; do not regenerate all completed scripts.
4. Structure concrete scenes so action, dialogue, and scene changes drive the plot; convert internal psychology into actable behavior or necessary OS/VO.
5. Clearly specify scene number, location, time/INT-EXT, characters in scene, action and expression, dialogue, necessary sound, and transitions.
6. Estimate duration per configuration; roughly 150 words/characters per minute serves only as a dialogue reference, with actions and pauses counted separately—never treat word-count conversion as measured runtime.
7. Check new information in this episode, conflict shifts, and ending expectation; leave technical camera design to subsequent director and storyboard stages.
8. When revising this episode, update only the specified content and re-verify continuity with the previous episode and next episode outline.
9. Action scenes clearly establish goal/obstacle/choice/outcome; everyday, transitional, and negative-space scenes record their actual function for relationship, time, information, or emotion without forcing obstacles and choices. Select emotional expression channels and write actable behavior, check surface meaning vs. true intent in dialogue, who knows what and when information is released, and preserve silences and everyday moments that serve genre functions.

## Writing to the Script Canvas

The default location is `Canvases/Script.json` in the workspace; each episode has one clearly locatable official script node.

- Suggested node title: `Episode 001 Script | Episode Title`; keep the work title, episode number, and episode title in the body header.
- When a node already exists for the same episode, modify it in place; never create duplicate entries treating "Revised Version" or "Final Version" as a new episode.
- Confirmed script nodes serve as the production source for that episode; subsequently, `Canvases/Episodes/Episode001.json` records its real source location.
- In this stage, do not move the official script to the episode canvas, and do not create a new asset library per episode.
- In the "Episode 001 Creative Decisions" text node on the same canvas, save this episode's genre beats, scene-by-scene emotional/informational shifts, foreshadowing payoffs, relationship distance/power shifts, key sounds, and runtime estimation basis; reference existing decisions without embedding analysis or model parameters into the script body.
- The official script fulfills the decisions above as actions, dialogue, silences, necessary sound, and transitions; subsequent episode director plans read the creative decisions before designing shots and must not rewrite the plot based solely on genre tags.

The script body must at minimum include:

```text
Work Title EP001: Episode Title
Target Duration / Aspect Ratio / Style
Synopsis: Main conflict, key turns, and emotional shifts in this episode
1-1 Scene Name Day/INT
Characters: Characters actually appearing in this scene
Δ Specific environment, actions, expressions, and necessary props
Character Name: Dialogue
OS/VO: Necessary internal monologue or voice-over
Transition to next scene; episode ending point
```

## Quality Gates and Confirmation

- The current episode aligns with the confirmed outline and strategy; no unauthorized additions, omissions, or rewrites of other episodes.
- Scene numbers, characters, time, and location are clear; actions are actable; dialogue stays in character voice; no unmotivated plot jumps.
- Estimated duration meets the target; character, prop, and inter-episode states remain continuous; necessary transitions and sounds are not omitted.
- Check the body against concrete checkpoints from the consulted genres: e.g., whether comedy has setup/punchline/reaction, whether suspense clues are traceable, or whether warmth fulfills care through action—do not perform only generic format checks.
- Read back the complete body after writing to verify content is not truncated and node ownership is correct, then present this episode's summary and issues.
- After completing each episode's deliverables, wait for explicit user confirmation before advancing to the next episode or downstream stages; when explicit batch authorization exists, execute within that scope.
- Never treat completion notices, user silence, or passing internal self-checks as confirmation.

Confirmed scripts may proceed to [Base Asset Inventory](baseAssets.md); remaining episodes continue this workflow within the authorized scope.

## Legacy Sources

`data/skills/script_execution_script.md`, `data/skills/script_agent_decision.md`, `src/agents/scriptAgent/index.ts`.
