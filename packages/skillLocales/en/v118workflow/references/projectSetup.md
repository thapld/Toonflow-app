# Project Setup and Archiving

Inputs are user goals, existing novels/stories/scripts, the current project, and the canvases directory. Outputs are written to the sole Script Canvas; this step confirms project scope and placement without generating story content or media.

## Confirming Production Scope

First read actual files and existing canvases, filling in only unclarified items: project name, target episode count, episodes in the current batch, per-episode duration, source scope, aspect ratio, story genre, and visual style. Original chapters must actually exist; "Chapters 1–10" cannot be executed directly on an input that only has 8 chapters. When the user does not know how to divide episodes, read a source overview first and offer a substantiated plan for them to choose.

Paywall hooks are confirmed only when the user plans a commercial short drama; write "Not applicable" for other projects. 150 words/characters per minute is a rough planning metric from legacy screenwriting, not a runtime guarantee; shooting storyboards still require re-timing with dialogue, pauses, and action. For existing scripts, verify only their scope, completeness, and finalization status—do not force retroactive adaptation stages.

For image/video models, record existing user selections first; verify actual current node capabilities and confirm parameters before first generation rather than presetting providers or forcing Seedance. When only scripts or assets are needed, do not start unrelated downstream production stages.

## Selecting Knowledge for This Project

Read the selection instructions and entries matching user intent in [Narrative Genres](knowledge/narrativeGenres.md) and [Visual Styles](knowledge/visualStyles.md). The legacy version treated them as the director handbook and art handbook respectively, and this skill still records them separately: narrative genre governs information release, pacing, performance, and shot intent; visual style governs form, materials, color, lighting, and motion texture.

Reuse already specified genres or reference images instead of making the user pick from presets again. When recommendations are needed, use concrete scenes from the source to justify the choice—for example, suspense using partial information and traceable clues, or clay using handmade textures and weighted stop-motion starts/stops; propose a primary genre/style and necessary secondary directions, then wait for user confirmation. For custom genres/styles, use the closest general methods and clearly state points of deviation without falsely claiming the legacy library had that preset.

In "Project Configuration", save `Narrative Genre & Corresponding Knowledge Entries / Visual Style & Corresponding Knowledge Entries / Key Points Actually Adopted / User Custom Overrides / Inapplicable Legacy Template Constraints`. Subsequent stages read these decisions and fetch the specific methods needed from the knowledge files; choosing a visual style does not authorize redesigning already-existing asset appearances.

## Establishing the Canvas Directory

First read [Canvas Operations](canvasOperations.md) and list existing canvases and folders. Default to `Canvases/Script.json` and `Canvases/Assets.json`; place episode canvases at `Canvases/Episodes/Episode001.json` as production progresses without pre-creating all episodes.

- Reuse existing canvases that serve the right purpose; verify same-named canvases with different content first rather than overwriting.
- For a new project, create two blank canvases for Script and Assets; when only scripts are being produced this batch, the Assets Canvas may wait until the assets stage. Create them one by one and record returned IDs—never switch in parallel.
- When current tools cannot create canvases inside subdirectories or perform coordinated moves, first list the current locations and target locations of the created blank canvases for the user, then ask them to create directories and move them into place via the workspace file tree. Explain that the limitation comes from current tool capabilities; after the user replies that it is done and reopens the target canvas, verify the file list and canvas IDs.
- The same archiving steps apply when entering production for each episode for the first time. Until placement is complete, never start populating that canvas or mark archiving status as complete. Do not use `write` to assemble canvas JSON, and do not put slashes into `addCanvas.name`.
- Media files are saved by the host at their returned locations. `Canvases/Assets.json` is an asset-management canvas, not a directory for generated images; do not move `assets/` files to mimic the canvas directory hierarchy.

## Canvas Deliverables

Create or update the following text nodes in the Script Canvas:

| Node | Content |
| --- | --- |
| Project Configuration | Work title, input type/path, source scope, total and current-batch episode counts, target duration, aspect ratio, narrative/visual style and adopted knowledge, applicable commercial constraints |
| Canvas Index | Purpose, actual relative path, latest canvas ID; add episode canvases only after they exist, never filling in fictional IDs |
| Stage Log | Current scope, existing stages/confirmation basis, current stop point, materials pending completion, next step |

When a complete finalized script is provided via external files or chat, write it **verbatim into per-episode official text nodes in the master Script Canvas** after directory archiving, recording original sources and the user's finalization basis, then read back the complete body. If corresponding official nodes already exist, verify and reuse them. This branch does not rewrite the script, require retroactive skeletons, or re-confirm finalized content the user has already made explicit; do not start downstream stages for episodes outside the current production scope.

Write via node functions, then read back configuration and index to verify paths actually exist and that multi-episode production is not mixed into one canvas. Present configuration, directories, and next steps for user confirmation. After confirmation, projects with novel inputs proceed to [Sources and Chapter Events](sourceEvents.md), while projects with complete finalized scripts proceed after official node persistence to [Base Assets](baseAssets.md) or the designated production stage.

Sources: v1.1.8 `data/skills/script_agent_decision.md`, `src/routes/project/addProject.ts`. Canvas and folder organization are migration conventions of this skill, not the legacy storage structure.
