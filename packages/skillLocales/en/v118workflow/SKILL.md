---
name: v118workflow
description: "Integrates Toonflow v1.1.8 screenwriting methods, 12 narrative techniques, 11 visual styles, and asset, storyboard, image, and video prompt craft to produce and confirm novels or scripts stage by stage. Uniformly maintains the Script Canvas, Assets Canvas, and per-episode production canvases; used for reproducing the legacy workflow, episodic production, or continuation, and does not initiate production when discussing or editing the skill itself."
metadata:
  version: "1.1.0"
  displayName: v1.1.8 Episodic Production Workflow
  author: Toonflow
  github: https://github.com/HBAI-Ltd/Toonflow-app
---

# v1.1.8 Episodic Production Workflow

Converts the legacy "Screenwriting Pipeline + Production Pipeline + Video Workbench" into current Toonflow canvas operations. The execution sequence for every step is: **Read confirmed inputs → Complete the current stage → Save to the designated canvas → Read back and inspect → Present results → Wait for user confirmation**. Chat summaries cannot replace canvas deliverables, and task initiation cannot replace media success.

This skill contains both the sub-workflows and the domain expertise required to complete them. First read the reference for the current stage, then follow its instructions to read the general methods and the selected genre/style in `references/knowledge/`; do not merely fill in a few summaries from the workflow table and declare completion, and do not apply all genres and visual styles at once. For legacy sources and migration trade-offs, see [Source Map](references/sourceMap.md); do not invoke legacy databases, XML writing, or sub-agent-specific interfaces, and do not automatically apply model routing from other workflows.

Stage acceptance checks content, quantity, source mapping, and status against [Stage Output Contract Comparison](references/sourceMap.md#stage-output-contract-comparison). This preserves the core deliverables and two production routes of the legacy version, while canvas storage, step-by-step confirmation, and generation acceptance are migration requirements; do not treat identical stage names or created files as output parity, and do not promise word-for-word or frame-for-frame identical results across two AI generations.

## First Locate Progress and Canvases

1. Confirm the current project, the user's current goal, existing inputs, and confirmed results. When a complete finalized script already exists, first store it verbatim into official nodes of the master Script Canvas following the initialization step, then proceed to base assets or target episode production without fabricating fictional novels, event tables, or skeletons backward; for continuations, resume from the first unconfirmed stage.
2. First read [Project Setup and Archiving](references/projectSetup.md) and [Canvas Operations](references/canvasOperations.md) to verify tools, file locations, and current nodes. Reuse confirmed configurations and only fill in missing items that affect the current step.
3. All canvases reside in the **user-selected Project Workspace**, not the skill installation directory. The default structure is shown below; existing projects may keep user-confirmed folders and names, while still maintaining one master Script Canvas, one master Assets Canvas, and one production canvas per episode.

```text
Project Workspace/
└─ Canvases/
   ├─ Script.json
   ├─ Assets.json
   └─ Episodes/
      ├─ Episode001.json
      ├─ Episode002.json
      └─ …
```

| Canvas | Sole Official Content |
| --- | --- |
| Script | Project configuration, source index, chapter events, story skeleton and episode outline, adaptation strategy, official scripts for each episode, canvas path index |
| Assets | Series-wide base and derived assets, parent-child relationships, visual design, prompts, selected images, episodes used |
| Episode N | Current episode script source/working snapshot, director plan, storyboard table, reference material nodes, storyboard images, videos, selection and delivery records |

Images inside an Episode Canvas are local references to the same asset files, not a separate official asset library. Edges cannot be connected across canvases; first switch to read the actual asset output, then create a reference node in the current episode. Media files remain in the locations returned by the host; do not move generated results in `assets/` just to organize the canvas folder.

Currently, `addCanvas` has no directory parameter. You must complete file-tree placement and rediscover the actual path/ID according to [Canvas Creation and Archiving](references/canvasOperations.md#canvas-creation-and-archiving) before populating deliverables; do not leave all canvases in the root directory and declare archiving complete.

## Main Workflow and Confirmation Gates

Each row is an independent stage; before executing, read that row's reference and its designated knowledge. Clearly confirmed existing outputs can be reused with their sources recorded; "skipping" requires an applicable reason and explicit user choice. When a project does not involve adapting an original work, chapter events, skeleton, or strategy may be shortened or skipped based on existing inputs, without fabricating events out of thin air.

| Step | Sub-workflow | Deliverable Location and Results Requiring Confirmation |
| --- | --- | --- |
| 0 | [Project Setup](references/projectSetup.md) | Script Canvas: project configuration, scope, folders, and canvas index |
| 1 | [Sources and Chapter Events](references/sourceEvents.md) | Script Canvas: actual chapters and event table; confirm source coverage and facts |
| 2 | [Story Skeleton](references/storySkeleton.md) | Script Canvas: story core, character arcs, episode outline, cut records; confirm episodic plan |
| 3 | [Adaptation Strategy](references/adaptationStrategy.md) | Script Canvas: adaptation principles and boundaries; confirm trade-offs |
| 4 | [Episode Script](references/episodeScript.md) | Script Canvas: complete script for the episode; confirm one episode at a time by default before deciding which episode to write next |
| 5 | [Base Assets Extraction](references/baseAssets.md) | Assets Canvas: characters/scenes/props and appearance episodes; confirm reuse, creation, and visual design |
| 6 | [Asset Image Production](references/generateAssets.md) | Assets Canvas: base asset prompts and images; confirm generation plan first, then confirm adopted images |
| 7 | [Director Plan](references/directorPlan.md) | Current Episode Canvas: scene breakdown, dialogue statistics, emotion, transitions, and production notes |
| 8 | [Derived Assets Analysis](references/deriveAssets.md) | Assets Canvas: derived list and parent assets for this episode; confirm all, partial, adjust, or skip |
| 9 | [Asset Image Production](references/generateAssets.md) | Assets Canvas: selected derived images; explicitly record skip if no derived assets are needed |
| 10 | [Storyboard Table](references/storyboardTable.md) | Current Episode Canvas: scene → segment → shot, real asset mapping, and inspection results |
| 11 | [Storyboard Panel Placement](references/storyboardPanel.md) | Current Episode Canvas: create text, reference, and image/video nodes per actual mode; confirm count, duration, and wiring |
| 12 | [Storyboard Images](references/storyboardImages.md) | Current Episode Canvas: storyboard images for first-frame mode; skippable in text-only multi-reference mode, reason must be recorded |
| 13 | [Video and Delivery](references/videoProduction.md) | Current Episode Canvas: video prompts/config → generated results → selection and delivery, three independent confirmation gates |

Steps 7–13 loop per episode. After completing the current episode, let the user choose which episode to continue next; do not treat "one episode finished" as the entire series being finished. Base assets may be supplemented in batches according to confirmed scripts, while still maintained in the same Assets Canvas across episodes.

## How Knowledge Is Used Across the Workflow

| Work Item | Required Knowledge | Required Deliverables to Implement |
| --- | --- | --- |
| Story skeleton, adaptation, episode scripts | [Screenwriting Craft](references/knowledge/scriptCraft.md) + the project's genre in [Narrative Genres](references/knowledge/narrativeGenres.md) | Script Canvas: character desires and obstacles, character arcs, emotional progression, information release, twists/foreshadowing, and specific adaptation trade-offs |
| Base/derived asset design and prompts | [Asset Design](references/knowledge/assetDesign.md) + selected style in [Visual Styles](references/knowledge/visualStyles.md) | Assets Canvas: character recognition anchors, scene space and color/lighting, prop structure, variant differences, executable prompts, and adopted versions |
| Director plan and storyboarding | [Shot Craft](references/knowledge/shotCraft.md) + project's narrative genre; read selected visual style when visual expression is involved | Current Episode Canvas: shot intent, visible information range, blocking and eyelines, pacing, and continuity, implemented in the director plan and specific shots |
| Storyboard image prompts and acceptance | [Image Prompt Craft](references/knowledge/imagePromptCraft.md) + selected visual style | Current Episode Canvas: first-frame state, shot size/orientation, real reference mapping, model-adapted prompts, and inspection results |
| Video prompts and acceptance | [Video Prompt Craft](references/knowledge/videoPromptCraft.md) + video expression methods of the selected visual style | Current Episode Canvas: timing/action/sound written per selected mode, real reference binding, motion continuity, and segment-by-segment acceptance |

Narrative genre determines how information, emotion, and shots are organized; visual style determines form, materials, color/lighting, and expression. The two are chosen independently—do not mistake "suspense" for an art style or "clay" for a story genre. Keep explicit user choices; when none are selected, propose justified options based on the content and write them into the project configuration after confirmation.

Knowledge is not extra authorization to alter the plot. During screenwriting stages, structural and twist methods may be used within the adaptation scope permitted by the user; once the script is finalized, genre techniques only guide the presentation of confirmed events and must not add red herrings, alter endings, swap event order, or invent extra scenes. Style examples also must not override confirmed character identities, worldbuilding, or reference images.

When general methods, genre special cases, and legacy model templates conflict, first satisfy user-confirmed content and actual current tool capabilities, then adopt methods suited to the project. Legacy single-line fast pacing, fixed shot lengths, skin tone/height templates, and similar defaults should not be forced onto every project; see each knowledge file for applicability conditions of commercial short dramas, ensemble casts, negative space, and special variants.

Each time, write only the **methods and results actually adopted by this project** into the corresponding canvas: for example, which clue is hidden in this scene, why a character remains in profile, where the scene's key light comes from, and which parent image features remain unchanged. Do not copy entire knowledge documents into nodes, and do not merely record "consulted a certain skill" without reviewable production decisions.

## How Each Step Is Confirmed

- First write the complete, reviewable result of the current stage to the canvas and read it back via tools to confirm it is saved; long texts may be split into nodes by chapter, episode, or scene without truncating official content. Use `fitCanvas` to display the current results.
- In the "Stage Log" text node of the current canvas, specify the stage/episode number, input version, output node IDs, inspection results, status, and pending decisions. Statuses are distinguished as `Draft`, `Pending Confirmation`, `Confirmed`, `Generating`, `Failed`, `Pending Review`, and `Skipped`.
- Present the canvas name and relative path, deliverable summary, specific questions, and next step. Use `askUser` when available to let the user choose "Confirm and proceed to next step / Modify specified items / Redo current step"; if no questioning tool is available, ask in chat and wait. End the current stage before the user replies, without prematurely creating downstream production nodes or triggering media generation.
- Record the user's decision after they reply. Modify only the user-specified items, read back the revised results, and re-confirm; do not treat passing checks, cancelled prompts, skipped Q&A, timeouts, or silence as approval. "Continue" only advances the current pending confirmation to the next stage.
- Configurations, assets, or specific generation batches already explicitly confirmed by the user remain valid; do not ask for the same authorization repeatedly. If the user explicitly authorizes a multi-episode batch for the same stage, execute within that scope and present together; without such authorization, continue confirming episode by episode and do not treat an overall project goal as blanket clearance for the entire pipeline.
- Generation plans must include the actual model/mode, targets and quantities, prompts, references, duration/aspect ratio/resolution, and known costs; mark unknown costs as unknown. Invoke generation only after the current batch scope is confirmed. After a failure, verify the actual status first; extra candidates, model changes, or paid retries must not exceed the confirmed scope.

## Continuation, Revision, and Failure

Every continuation is governed by canvas content and user confirmation records, not solely chat memory. When existing results lack confirmation, display the existing results to obtain confirmation retroactively rather than regenerating.

After modifying upstream content, mark the actually affected downstream items: script changes trigger checks on that episode's director plan/storyboard/video; asset version changes trigger checks on storyboards/videos referencing that asset. Mark them as `Pending Review`, preserving original deliverables and selection records without automatically redoing the whole series. Unaffected confirmations remain valid.

When sources are missing, directories are not archived in place, tools are unavailable, or writes fail, explain the specific incomplete items and recovery steps. Never disguise chat text, empty nodes, fake file paths, old outputs, or started tasks as stage completion. Handle only the scope requested by the user this time; do not create a production project when only discussing or editing the skill.
