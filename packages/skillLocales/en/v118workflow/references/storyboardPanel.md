# Implementing the Storyboard Table as Canvas Nodes

The input is the confirmed storyboard table, and the output is inspectable production units on the current episode canvas; this stage does not start image or video tasks.
See [canvasOperations.md](canvasOperations.md) for specific node tools and fields; do not copy legacy storyboard panel XML.

## Preconditions

- Read back the confirmed director plan, storyboard table, and confirmation records from the current episode canvas, e.g., `canvas/episodes/ep001.json`.
- Verify selected assets and real images from `canvas/assets.json`, and return to `canvas/script.json` when official dialogue needs verification.
- Read live model and node capabilities to confirm whether the Text Multi-Ref or First-Frame route is used; do not force selection by fixed brand.
- Confirmed models, parameters, and scope remain valid; any route change must first explain its impact on node count and inputs and be confirmed.
- When the storyboard contains `"Pending Assets / Pending Plan Confirmation"` items, create executable units only for the user-confirmed subset with complete dependencies, preserving original shot/clip numbers item by item; unresolved items retain full text and gap records and are not counted as completed panels. If any required shot inside a multi-ref clip is blocked, the entire clip stays pending—do not delete that shot and generate the remaining shots.

Read the corresponding knowledge by route before converting to nodes: for Route A, read mode selection and shared constraints in [Video Modes and Templates](knowledge/videoPromptCraft.md) to verify that confirmed clips can be carried by the current mode; for Route B, read [Storyboard Image Prompts and First-Frame Craft](knowledge/imagePromptCraft.md) in full and select the natural-language paragraph or English JSON prompt template based on the actual image model. Both routes use spatial and continuity checks from [Shot Craft](knowledge/shotCraft.md) for handoffs; for style, check only confirmed entries in [Visual Styles](knowledge/visualStyles.md). This stage only prepares nodes and notes—never start tasks simply because a generation template was read.

## Route A: Text Multi-Ref

1. Create one video production unit per confirmed clip, preserving clip order and original durations without re-merging or splitting; if the model/mode cannot support the original multi-shot clip, return to storyboard/mode confirmation rather than forcing Seedance or deleting shots.
2. Preserve all shot text, dialogue, sound effects, and timing for that clip in readable notes; do not replace the original storyboard with a summary.
3. Reference the clip's confirmed asset images and prepare other reference inputs based on model support; not every asset has to be uploaded.
4. For transitions between clips in the same scene, follow the start/end states of the confirmed storyboard table; do not invent continuous actions across scene cuts.
5. Do not force storyboard image generation; prepare extra storyboard images only if explicitly chosen by the user and supported by the model's referencing method.

## Route B: First-Frame

1. Create one independent video production unit per confirmed shot, with shot number order and single-shot duration matching the storyboard table.
2. Prepare a first-frame image node for the shot: keep static moments as originally described, and capture the true starting instant for continuous motion—do not turn existing states like standing, gazing, or sneering into `"about to happen"`; preserve the complete motion process in the video notes.
3. For compound shot sizes such as `"Long Shot → Close-Up"`, use the starting shot size for the first frame rather than drawing the resulting state directly as the first frame.
4. Write the prompt using the full template for the applicable model in image craft, preserving visual subjects, key objects, spatial relationships, facing direction, emotion, and scene item by item, and binding actual image inputs for confirmed assets. Nanobanana JSON is prompt body text—do not treat fields like `role`, `shot`, or `negative` inside it as node tool parameters.
5. Prepare a last frame only when the current model supports first-last-frame generation and the user has selected that mode; do not add last-frame tasks for every shot by default.

## Reference and Prompt Rules

- Each reference marker corresponds to an actual media input, and numbering for images, videos, or audio follows the node's real input order; `@ImageN` is not a universal syntax across all models.
- When an image is missing, fix the input or re-confirm the reference scope first—never delete an image while leaving mismatched numbering intact.
- Character blocking and facing within the same scene follow the confirmed storyboard description continuously; necessary changes must have narrative or action justification.
- Storyboard image prompts do not carry dialogue or sound effects, but the unit's video notes must preserve them in full.
- Style and lighting already carried by the scene image remain consistent without introducing conflicting setups.
- Keep clear relationships between input nodes and generation nodes, avoiding mistaking note cards for configured generation tasks.

## Verifiable Deliverables

Each unit's shot/clip number, original storyboard text, duration, route, real asset references, and pending generation nodes are visible on the current episode canvas.
Under Text Multi-Ref, the number of video units equals the number of currently confirmed clips with complete dependencies; under First-Frame, the number of video units equals the number of currently confirmed shot rows with complete dependencies. Separately list the total originally planned count and pending count; only after full coverage do these equal the total clips/shot rows of the entire episode.
Units requiring images have editable prompts and real reference inputs; units not requiring images explicitly mark that choice.
Each unit's episode notes also store: template/mode selection rationale, semantic judgment of the first or last frame, starting shot size and state, same-scene spatial baseline/changes, real reference order, and purpose mapping. Full original storyboard text and audio remain in readable notes; complete video execution prompts for that mode are written later during video preparation.
Arrange the layout in reading and production order; assets remain stored on the unified asset canvas—never create a second official asset library.

## Read-Back and Confirmation

Read back actual nodes to verify item by item that counts, shot/clip numbers, durations, reference order, and tool fields are saved accurately.
Present the current episode canvas, selected route, and planned generation scope, and wait for the user to confirm the production units and prompts.
Record status after confirmation and stop; if storyboard images are needed, proceed to [storyboardImages.md](storyboardImages.md), otherwise proceed to video preparation.
For legacy panel remnant fields and mode differences, see [sourceMap.md](sourceMap.md).
