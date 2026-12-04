# Legacy Sources and Current Migration

The fixed source is [Toonflow-app v1.1.8](https://github.com/HBAI-Ltd/Toonflow-app/tree/cd3e7c4e83963bea255be2e621eb78d2cd1c2188), verified against the tag-dereferenced commit `cd3e7c4e83963bea255be2e621eb78d2cd1c2188`. All paths below are relative to this commit; later versions are not cited as the legacy workflow. You do not need to fetch these sources online for every task, as this skill has already distilled the required methods.

## Sub-Workflow Sources

| Skill Reference | v1.1.8 Source Files |
| --- | --- |
| projectSetup | `data/skills/script_agent_decision.md`; `src/routes/project/addProject.ts` |
| sourceEvents | `src/routes/novel/event/generateEvents.ts`; `src/utils/cleanNovel.ts`; chapter event prompts in `src/lib/initDB.ts` |
| storySkeleton | `data/skills/script_execution_skeleton.md`; `data/skills/script_agent_supervision.md` |
| adaptationStrategy | `data/skills/script_execution_adaptation.md`; `data/skills/script_agent_supervision.md` |
| episodeScript | `data/skills/script_execution_script.md`; `src/agents/scriptAgent/index.ts` |
| baseAssets | `src/routes/script/extractAssets.ts`; asset extraction prompts in `src/lib/initDB.ts` and `src/lib/fixDB.ts` |
| generateAssets | `src/routes/assetsGenerate/polishAssetsPrompt.ts`, `generateAssets.ts`; `data/skills/art_skills/{style}/art_prompt/art_character.md`, `art_scene.md`, `art_prop.md`; `data/skills/production_execution_generate_assets.md`; `src/routes/production/assets/batchGenerateAssetsImage.ts` |
| directorPlan | `data/skills/production_execution_director_plan.md` |
| deriveAssets | `data/skills/production_execution_derive_assets.md` |
| storyboardTable | `data/skills/production_execution_storyboard_table.md`; `data/skills/production_agent_supervision.md` |
| storyboardPanel | `data/skills/production_execution_storyboard_panel.md`; `data/skills/production_skills/storyboard_prompt_techniques.md` |
| storyboardImages | `data/skills/production_execution_storyboard_gen.md`; `src/routes/production/storyboard/batchGenerateImage.ts` |
| videoProduction | `src/routes/production/workbench/generateVideoPrompt.ts`, `generateVideo.ts`, `batchGenerateVideo.ts`, `selectVideo.ts`; model/mode prompts in `data/modelPrompt/video/` |

Legacy script decision entry point: `data/skills/script_agent_decision.md`. Legacy production decision entry point: `data/skills/production_agent_decision.md`. Actual legacy runtime implementations: `src/agents/scriptAgent/`, `src/agents/productionAgent/`.

## Stage Output Contract Comparison

Consistency is evaluated based on the same confirmed inputs, scope, storyboard, and actually supported modes—checking deliverable structure, content fidelity, quantities, mappings, and usability status. Generative models make creative choices, and even the legacy execution skills state that storyboarding does not pursue a single unique solution; regenerated scripts, prompts, or media are not guaranteed to be identical word-for-word or frame-for-frame.

| Stage | Valid v1.1.8 Deliverable | Contract That Current Canvas Must Preserve |
| --- | --- | --- |
| Chapter Events | One seven-field summary per chapter, stored in corresponding `o_novel.event` | One row per chapter on the script canvas: chapter, characters, core event, main-plot relevance, density, seconds, emotion tags; attach detailed notes separately without altering summary row count |
| Story Skeleton | Story core, character arcs, three acts, N-episode allocation & cuts | Overview of exactly N episodes, with each episode traceable to sources and trade-offs; chapter count does not equal episode count |
| Adaptation Strategy | Principles, trade-offs, and worldbuilding presentation based on events and skeleton | Standalone strategy body capable of guiding subsequent episode writing; not replaced by a title or summary |
| Episode-by-Episode Script | One complete `scriptItem` at a time, updating the official script by project and episode name | One complete script body per episode, with continuous sources, scope, and prior-episode state; revisions update in place rather than becoming a new episode |
| Base Assets | Character/scene/prop entities linked to appearing scripts; polished prompts generated separately | Unique entities on the asset canvas, name/aliases, category, description, appearing episodes/scenes, real node references; a checklist does not masquerade as images |
| Director Plan | Six-column scene breakdown table, scene-by-scene notes, necessary transition table | Complete scene coverage, dialogue line/character counts, 0–10 emotion curve, and tone; do not break into shots prematurely |
| Derivatives & Images | Parent-child records, change descriptions, and independently generated results | Every variant has a real parent asset, requirement basis, and status; only adopted images serve as official image references; partial/skipped items follow derivative handoff rules |
| Storyboard Table | Scene → Clip → Shot, clip-level references, seven columns per shot, clip <= 15s | Original events and dialogue intact, correct order, numerical duration per shot, summed clip duration, and actual references; default 4 characters/sec (or equivalent speech rate) plus pauses and buffer, with other pacing standards explicitly confirmed |
| Text Multi-Ref Panel | One storyboard record per clip, independent track; description contains all sub-shots, no storyboard images generated by default | One video unit per clip, preserving original shot numbers, sub-shot text, dialogue/SFX, and clip duration completely; still uses real asset references, so it is not unreferenced pure text-to-video |
| First-Frame Panel & Image Gen | One record per shot, independent track; first-frame image generated per shot | One video unit and one first-frame image per shot; original shot numbers and single-shot durations remain unchanged. Last frames are added only when required by the actually selected mode |
| Video Prompt / Gen / Selection | Generate prompts and candidate videos by track, and separately bind the adopted `videoId` to the track | One execution prompt per unit; candidate count kept separate from adopted count; each completed unit explicitly adopts one version, recording original shot/clip ownership and actual file |

Quantity accounting for the two routes: suppose a confirmed storyboard has Clip A (Shot 1 = 4s, Shot 2 = 5s, Shot 3 = 3s, totaling 12s) and Clip B (Shot 4 = 6s, Shot 5 = 4s, totaling 10s), the model supports these durations, and each unit generates once initially:

| Deliverable | Text Multi-Ref | First-Frame |
| --- | --- | --- |
| Production units / independent track mapping | 2 units, preserving Shots 1–3 and Shots 4–5 respectively | 5 units, preserving Shot 1 through Shot 5 respectively |
| Default storyboard images | 0 images | 5 first-frame images |
| Video prompts | 2 prompts | 5 prompts |
| First batch candidates / final selected version per unit | 2 / 2 | 5 / 5 |
| Planned total duration | 12 + 10 = 22s | 4 + 5 + 3 + 6 + 4 = 22s |

Retries add candidates and must not alter production unit ownership; if a model does not support a certain duration, re-confirm the plan first rather than deleting shots or silently altering durations to force table counts to match. Partial production must list gaps separately; a usable subset must not be counted as completion of the full series or entire episode.

Actual evidence chain: `production_execution_storyboard_panel.md:56–75,103–130` defines write units → `add_flowData_storyboard` in `src/agents/productionAgent/tools.ts` emits `addStoryboard` → the tagged packaged frontend `data/web/index.html` transforms the fields and calls `src/routes/production/storyboard/batchAddStoryboardInfo.ts` → groups by track, sums `duration`, and links `o_videoTrack` → `workbench/getGenerateData.ts` serves the workbench by track → `generateVideoPrompt.ts` / `batchGeneratePrompt.ts` generate prompts by track → `generateVideo.ts` / `batchGenerateVideo.ts` create candidates for the track → `selectVideo.ts` separately records adoption.

Legacy runtime bugs must not be treated as deliverable equivalence requirements: the panel agent still appended XML instructions, yet the packaged frontend did not handle `storyboardItem` in the XML callback—the effective write chain was the structured tool above; the legacy video UI clamped durations to the model's range, and generation states also had inconsistencies between "Generation Succeeded / Completed". Currently, you must actually write and read back, confirm incompatible parameters first, and distinguish generation from adoption. Legacy behaviors such as initiating derivatives without a parent image or filtering out missing image references instead of falling back to parent images are also not inherited.

Therefore, "core deliverable contract consistency" does not mean identical operational behavior: this skill also explicitly adds three-canvas archiving, stage-by-stage confirmation, parent-image/reference integrity, and media acceptance, while preserving the content and methodology adjustments listed at the end of this document. When reporting strict reproduction, you must also list these migration differences and any steps that were not actually run.

## How Previously Depended-Upon Knowledge Is Integrated

The legacy version did not rely solely on execution steps. The following knowledge groups have been converted into in-package references, and stage files require reading them before actual creation; the source directories are for traceability only, and execution does not require installing the legacy skill separately.

| In-Package Knowledge | Core Content | Legacy Knowledge Source |
| --- | --- | --- |
| [scriptCraft](knowledge/scriptCraft.md) | Characters & conflict, three acts / episode breakdown, emotion/information/plot density, setup & twists, adaptation trade-offs, playable scripts & review | Knowledge body of `script_execution_skeleton.md`, `script_execution_adaptation.md`, `script_execution_script.md`, and `script_agent_supervision.md` |
| [narrativeGenres](knowledge/narrativeGenres.md) | Pacing beats, information release, acting, shot size/camera movement, sound, and applicability boundaries for 12 narrative genres | `data/skills/story_skills/{genre}/driector_skills/director_planning_narrative.md` and `director_storyboard_table_narrative.md`, 12 × 2 files |
| [visualStyles](knowledge/visualStyles.md) | Form, color palette, lighting, material, composition, emotional expression, and video presentation for 11 art styles | `data/skills/art_skills/{style}/prefix.md`, 3 visual technique docs in `driector_skills/`, and `art_prompt/art_storyboard_video.md` for each style |
| [assetDesign](knowledge/assetDesign.md) | Structured design & prompts for characters/scenes/props, reference identity preservation, base/derivative differences, and acceptance | `art_prompt/art_character.md`, `art_scene.md`, `art_prop.md`, and their respective `_derivative.md` across 11 styles, combined with the corresponding `prefix.md` |
| [shotCraft](knowledge/shotCraft.md) | Narrative shot grammar, spatial/eyeline/action continuity, shot splitting/merging, dialogue timing, transitions, and concrete review | `data/skills/production_skills/storyboard_table_techniques.md`, director/table/panel execution skills, and `production_agent_supervision.md` |
| [imagePromptCraft](knowledge/imagePromptCraft.md) | Shot-size vocabulary, first-frame semantics, blocking/facing/reflective surfaces, reference binding, Seedream & Nanobanana prompt templates | `data/skills/production_skills/storyboard_prompt_techniques.md` and `production_execution_storyboard_panel.md`, combined with selected visual techniques |
| [videoPromptCraft](knowledge/videoPromptCraft.md) | Motion/camera/sound/reference structures and model templates for first-frame, first-last-frame, and multi-reference modes | Four documents under `data/modelPrompt/video/` (generic first-last-frame, generic multi-ref, Wan 2.6, Seedance 2), combined with selected style `art_storyboard_video.md` |

The actual loading chain has also been verified:

1. `src/agents/scriptAgent/index.ts` reads each scriptwriting execution skill individually; the knowledge resides inside the execution document body rather than only in stage tool instructions.
2. `createArtSkills` in `src/agents/productionAgent/index.ts` scans both the visual and narrative `driector_skills` directories based on the project's `artStyle` and `directorManual`; `useProductionSkills` also injects general `production_skills` into the storyboard table and panel stages.
3. `src/routes/assetsGenerate/polishAssetsPrompt.ts` selects the base/derivative manual by character/scene/prop and whether a parent asset exists; `src/utils/getArtPrompt.ts` concatenates the style's `prefix.md` with that manual.
4. Both single and batch video prompt routes select the model/mode template first, then inject `getArtPrompt(artStyle, "art_skills", "art_storyboard_video")`, so video prompts must also inherit the art style rather than merely listing dialogue and duration.

The 12 genre source directories are `Comedy_humor`, `Coming_of_age`, `Family_warmth`, `Historical_epic`, `Horror_supernatural`, `Hot_blooded_action`, `Mystery_thriller`, `Psychological_drama`, `Scifi_post_apocalypse`, `Sweet_romance_novel`, `Urban_workplace_drama`, and `Xianxia_fantasy`.

The 11 art style source directories are `2D_90s_japanese_anime`, `2D_chinese_guofeng`, `2D_flat_design`, `2D_mature_urban_romance`, `3D_anime_render`, `3D_chinese_traditional`, `3D_clay_stopmotion`, `3D_guofeng_cyber`, `realpeople_ancient_chinese`, `realpeople_modern_city`, and `realpeople_urban_modern`. For each style, `prefix.md`, 7 `art_prompt` files, and 3 director visual technique files were verified, totaling 121 files; these are synthesized into common methods and style-specific exceptions so every production round does not need to load all 121 original manuscripts.

## Preserved vs. Adjusted

- **Preserve stage responsibilities.** Chapter Events → Story Skeleton (including Episode Outline) → Adaptation Strategy → Episode Script; Production flows through Director Plan → Derivative Analysis → Optional Image Gen → Storyboard Table → Storyboard Panel → Conditional Image Gen, and finally the Video Workbench.
- **Stage-by-stage confirmation is a requirement of this migration.** The legacy version only ran automatic supervision at certain stages, and scripts could generate continuously in silence. Here, all stages uniformly write deliverables to the canvas, read back to verify, and await user confirmation; already-confirmed inputs and batches are not re-confirmed redundantly.
- **The unified canvas is the new storage mapping.** Legacy `planData`, SQLite, script text XML, and structured storyboard panel writes are replaced by the script, asset, and per-episode production canvases. Storyboard panel XML was merely a conflicting legacy remnant and is not claimed to persist reliably on its own; legacy invocation protocols are not retained, nor is the current environment required to have identically named subagents.
- **Resolve legacy conflicts via execution responsibilities.** The director only handles planning such as scene breakdowns; derivative analysis reads the script and assets without forcing reliance on the "derivative pre-plan" that had already been removed from the director execution skill. Storyboarding follows the new execution skill's "Scene → Clip → Seven-Column Table"; leftover "groups" in the panel map to clips, without inventing an extra standalone facing-direction column.
- **Prioritize real references.** The legacy production chain did not handle missing base assets; this skill has a standalone base-asset step so you can return to the asset canvas to complete and confirm them rather than fabricating asset IDs or secretly creating a second asset library inside a single episode.
- **Preserve v1.1.8's 15-second clip planning standard and default timing estimates.** By default, follow the execution layer's 4 chars/sec plus the review layer's pauses and head/tail buffers; the general technique's 3 or 2 chars/sec serves as an option for confirmed acting pacing without silently changing shot lengths or clip counts. Still obey shorter caps of the actual model, and re-confirm when parameters are incompatible or standards change. Speech rates and similar numbers are estimates only, not runtime capability guarantees.
- **Content comes before commercial templates.** Legacy commercial short-drama biases—such as vertical-only framing, fixed paywall hooks, or cheat-power density—are not forced onto projects; preserve the user's confirmed genre, aspect ratio, story, and adaptation boundaries. Original on-screen text is not arbitrarily converted into newly added voiceover, and necessary transition proposals are confirmed first.
- **Preserve knowledge; remove obsolete execution controls.** Legacy instructions like "do not load skills / do not read again" conflicted with the actually injected technique libraries and the current staged-reading mechanism, so those runtime restrictions are not inherited. Shot-technique knowledge such as facing direction and axis lines is mapped into the visual description and camera movement columns of the seven-column table rather than deleting professional craft simply because the old column was removed.
- **Interpret pacing by genre.** Fast-paced single-line arcs and commercial hook beats are preserved as methods for applicable projects; dual-line/fragmented youth drama, ensemble historical epics, warm family daily life, and poetic xianxia negative space are also preserved. Numbers are legacy empirical baselines and do not replace actual dialogue/action duration or user-confirmed pacing.
- **Separate design knowledge from automatic extraction scope by stage.** Weather/angle/damage in the scene manual and prop-derivative methods remain usable when explicitly requested by the user; by default, the production SOP automatically extracts only whole-outfit/form changes for characters and time-of-day changes for scenes, without erasing other existing design knowledge.
- **Separate common asset templates from style-specific differences.** The character four-view turnaround is this skill's unified identification reference scheme; the legacy `3D_guofeng_cyber/art_character.md` was actually an extreme facial close-up template, so it is not claimed that every legacy art style already had the same four-view sheet. A character's skin tone/height and modern/ancient elements follow the user's confirmed identity and worldbuilding rather than being overridden by an example in some `prefix.md`.
- **Preserve the four-direction scene reference for Guofeng Cyber.** `art_prompt/art_scene.md:95–117,150–151` and `art_scene_derivative.md:124–129,173–174` for that style require a 2×2 layout of front/right/back/left from the same center point for both base and derivative assets; the other 10 styles use a single scene image. Actual aspect ratio follows the current model, and derivatives inherit the parent image's camera height rather than letting the legacy derivative doc's fixed 1.6m override an aerial parent image; the four-grid is only for asset reference sheets, not storyboard layouts.
- **Prompt templates are not tool protocols.** English image JSON and legacy video reference tags are historical content templates converted into current node prompts and real media references; do not treat template fields as node configuration fields, nor treat legacy image counts, video durations, or assumptions like "a certain motion is unsupported" as facts about the current model.
- **Models are determined by actual capabilities.** Legacy video prompts had model-specific, Wan, Seedance, generic first-last-frame, and multi-ref branches—Seedance was not mandatory; do not force default models from other current workflows.
- **Do not fabricate final-assembly capabilities.** The legacy README mentioned stitching and exporting, but verified production routes are insufficient to prove a corresponding general API exists; currently, only compose through actually available tools, or honestly deliver ordered clips and a manifest.

## Sources of Current Execution Contracts

The following are the migration bases in the current repository at the time this skill was created—**they are not v1.1.8 files**; during execution, always defer to live tool schemas:

- `packages/tools/canvas/src/runtime.ts`: Parameters for canvas, node, and edge tools.
- `apps/web/src/pages/workspace/panels/canvas/useCanvasTools.ts`, `canvasHost.vue`, `components/canvasMenu.vue`: Current-turn context, canvas switching, and file-tree operation coordination.
- `packages/tools/workspace/src/index.ts`: Built-in workspace file tool scope.
- `packages/nodes/videoGenerationNode/src/index.vue`: Query current model capabilities via node `getConfig`.
- `packages/nodes/textNode/src/index.vue`, `imageNode/src/index.vue`, `imageGenerationNode/src/index.vue`, `videoGenerationNode/src/index.vue`: Exposed node functions and outputs.
- `apps/server/src/agent/assets.ts`, `apps/server/src/utils/assets/index.ts`: Global asset import and workspace paths.
- `apps/server/src/agent/skills/index.ts`, `apps/server/src/utils/skills/files.ts`: Skill reading, creation, and editing contracts.

This skill keeps its current directory and frontmatter name `v118workflow`; all knowledge resides in `references/knowledge/` within this package and does not depend on another installed legacy skill package.
