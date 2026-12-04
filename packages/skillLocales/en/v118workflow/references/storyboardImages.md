# Storyboard Image Generation and Acceptance

This stage processes only production units confirmed to require storyboard images. See [canvasOperations.md](canvasOperations.md) for generation, status polling, and read-back methods.

Before starting, read [Storyboard Image Prompts and First-Frame Craft](knowledge/imagePromptCraft.md) to verify the model template, single-frame semantics, and item-by-item quality requirements used by each production unit; check only the confirmed style entry in [Visual Styles](knowledge/visualStyles.md). Keep using approved prompts; if substantive omissions or contradictions are found, revise and confirm them first rather than altering approved content under the guise of template conversion.

## Inputs and Placement

- Read the confirmed storyboard table, production units, image prompts, and generation scope from the current episode canvas, e.g., `canvas/episodes/ep001.json`.
- Reference images come from confirmed asset versions in `canvas/assets.json`; verify that parent-child states match the plot of the shot.
- Generation nodes, candidate images, selected images, and acceptance records all remain on the current episode canvas, preserving shot/clip numbers.
- When Text Multi-Ref does not opt into storyboard images, record `"No storyboard images needed for this route"` in the episode and continue along the main workflow without creating empty image tasks.

## Pre-Generation Verification

1. Read back the real nodes and current tool capabilities, checking the prompt, adopted template, model, aspect ratio, resolution, input count, and current batch scope; structured JSON belongs only inside prompt text and must not become extra node configuration fields.
2. Verify item by item that reference images are actually readable and that image order matches the reference markers in the prompt.
3. Trace back to the original storyboard shot by shot per image craft: verify that the first frame preserves a static state; for continuous motion, capture the true starting instant—including the confirmed scene, all key subjects/objects, composition, facing direction, and emotion—without turning a static expression into an anticipation pose or treating the post-transition result state on the right side of a shot-size arrow as the first frame.
4. Last frames apply only to confirmed first-last-frame modes supported by the model; verify consistency with the same shot's first frame and complete action.
5. Continue using confirmed parameters and scope; any scope expansion, reference-image change, or redo request must be made explicitly known to the user.

Write the source version, starting-state judgment, reference mapping, and unresolved items from this "Image Conversion Check" into the episode's existing unit notes. Do not inspect only in chat, and do not create a separate canvas for each type of knowledge.

## Execution

1. Trigger the authorized scope using actual node tools and record real node and task return information.
2. While a task has only started, mark it `"Generating"`—never report `"Storyboard images completed"`.
3. Poll terminal status using live status tools, keeping independent statuses for succeeded and failed items.
4. After switching canvases, continue polling the original nodes using the recorded IDs; switching canvases is not cancellation and must not trigger duplicate submissions for the same task.
5. Upon success, read back the nodes and output images to verify images are saved and openable; retry only explicitly selected items upon failure.

## Image Acceptance

Actually inspect the images and check item by item against the corresponding storyboard shot:

- Character identities, scenes, and props match confirmed assets, with no wrong, missing, or extra subjects.
- Base/derivative state selection is accurate, with no unmotivated outfit or time-of-day jumps within the same scene.
- Shot size, camera angle, position, facing direction, and subject action state match the original shot, and the first frame has not already completed the entire motion.
- Hands, occlusion, character interaction, and prop ownership are legible, and key story details are neither cropped out nor misdrawn.
- Spatial relationships and emotion connect smoothly across consecutive shots in the same scene, and style and lighting do not visibly clash with reference images.
- Subjects and key story details are clear; depth of field, fog, or confirmed film grain should not obscure necessary details, nor should legacy template negative words remove a user-confirmed style.
- No unintended subtitles, watermarks, or UI text; diegetic on-screen text required by the script is checked against its corresponding design.

For reflections, check identity, action, and visible parts against the actual mirror/water surface and camera position rather than mechanically flipping left-right. When image viewing is currently unavailable, record it as pending user preview and never claim to have seen an image based solely on a file path or generation status.

## Read-Back and User Confirmation

1. Bind actual candidates and issue logs to the corresponding production unit rather than listing failures only in chat.
2. Present the images, corresponding shot numbers, and concise inspection conclusions so the user can confirm adoption, prompt revision, redo, or skip.
3. Successful images without adoption confirmation remain candidates and cannot automatically serve as accepted video inputs.
4. Once the user decides, write real references for adopted images and read back to confirm successful persistence.
5. Skipping a shot that requires a first frame leaves the corresponding video input incomplete—record it as pending resolution rather than silently switching to another route.
6. Save the completed/failed/skipped manifest on the current episode canvas and stop this stage without automatically starting video tasks.

For subsequent video preparation, see [videoProduction.md](videoProduction.md); for legacy sources, see [sourceMap.md](sourceMap.md).
