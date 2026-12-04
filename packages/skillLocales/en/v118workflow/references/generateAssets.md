# Asset Prompts and Image Generation

Both base assets and derived assets are completed in `Canvases/Assets.json`. For specific node, connection, generation, and status operations, see [canvasOperations.md](canvasOperations.md).

## Inputs and Preparation

- Use the confirmed asset inventory, descriptions, style, and current generation scope to verify real asset nodes and existing images.
- Before execution, read the corresponding category, variant, prompt template, and acceptance sections in [Asset Design Methods](knowledge/assetDesign.md), then read the common rules and selected branch in [Visual Styles and Rules](knowledge/visualStyles.md); read back the confirmed "Project Visual Conventions" from the Assets Canvas and implement them into concrete designs for this batch rather than merely adding style tags.
- Character identity, age, standard attire, and world settings come from the confirmed script and asset design; never impose a fixed aesthetic from a legacy style.
- Read current image model capabilities, available aspect ratios, resolutions, and reference image limits; reuse authorization for parameters already confirmed within this batch scope.
- Present and confirm unconfirmed parameters or scope changes first; never interpret prompt confirmation as unlimited generation authorization.
- Derived assets must read their confirmed parent image and pass the parent image as an actual image input; writing only the parent image path as text does not count as binding a reference.

## Design Methods

| Asset | Visual Content | Verifiable Requirements |
|---|---|---|
| Base Character | Facial close-up, plus three full-body views: front, side, and back | Follow the four-angle method of most legacy styles; Chinese-style Cyberpunk supplements data on top of the legacy facial seed. Consistent identity, hairstyle, physique, and attire; full body without cropping head or feet, clear face |
| Base Scene | Usually a single-frame main view; Chinese-style Cyberpunk uses a 2×2 four-direction turnaround (front/right/back/left) from the same center point | Clear spatial subject with readable depth; no characters, silhouettes, or human figures. Chinese-style Cyberpunk maintains consistent four-direction structure, eye-level height, and world light sources; other styles do not collage multi-views |
| Base Prop | Choose a standalone still life or front/side/back plus details per style; live-action urban film defaults to a single physical photograph | Recognizable material, scale relationships, and function; no human bodies or hands holding or wearing it; photographic still lifes have real supporting surfaces and cast shadows |
| Character Derived | Preserve identity via parent image, changing only the confirmed outfit, transformation, or form | Old and new character remain recognizable as the same identity, with changes matching the inventory |
| Scene Derived | Preserve spatial structure and display layout via parent image, changing the confirmed time of day; Chinese-style Cyberpunk keeps the four-direction turnaround | Continuous location, main layout, and core furnishings with clear time-of-day shift; four-direction variants shift time of day synchronously across all panels rather than changing only one cell |
| Explicitly Added Variants | Design weather/camera-angle/scene states, prop states, etc. only when separately confirmed by the user | Use corresponding knowledge methods and lock unchanged parts; never expand default generation scope merely because templates exist in the knowledge base |

Character multi-views and Chinese-style Cyberpunk four-direction scene turnarounds are asset identification references, not final film aspect ratios; select suitable asset image aspect ratios based on current model capabilities. For handling when the four-direction method exceeds what the model can clearly accommodate, see [Four-Direction Scene Design](knowledge/assetDesign.md#chinese-style-cyberpunk-four-direction-scene-design).
Prompts separately describe subject, structure/material, necessary style, and exclusions, avoiding long walls of style buzzwords that obscure the asset itself.
Instantiate characters, scenes, and props using the design cards and templates in the knowledge base; preserve branch differences such as natural skin texture/moderate fine grain for live-action film, handmade marks for clay, or flat solid color blocks. Use standalone negative prompts only when supported by the current model, and check for positive-negative conflicts.
Lighting and color tone are uniformly confirmed in scene assets and reused by downstream storyboards; do not redefine a new visual baseline for every shot.

## Prompt Confirmation and Generation

1. Write each item's core identifiers, design decisions (palette/lighting/materials/presentation), final prompt, reference image sources, and current parameters into the Assets Canvas, linking to the visual conventions version; prioritize reusing already confirmed content.
2. Read back and present the prompts and generation scope; stop here if confirmation is missing, and do not repeatedly ask for the same permission if explicit authorization already exists.
3. Create or update image generation nodes and actual reference inputs per real-time node tool info; never fabricate plugin fields.
4. Trigger only pending items within the confirmed scope; preserve existing selected images and candidates instead of rerunning everything by default.
5. Record actual task/node IDs and the `Generating` status; initiating a request does not mean the image has succeeded.
6. Query terminal status via real-time tools and read back results; on failure, report only the corresponding item and reason, and revise the scope before deciding to retry.
7. Switching to another canvas does not cancel the task; locate the original node via records to query it rather than re-triggering the same pending task.

## Image Acceptance and Confirmation

- Visually inspect succeeded images, checking table requirements, style consistency, reference identity, and clear defects; never judge quality solely from prompts.
- Inspect views, materials, lighting, and state changes per category acceptance criteria in the knowledge files; "clear" must not be misread as eliminating all real skin pores, fabric folds, handmade textures, or intentional photographic grain.
- Read back to verify images are saved and accessible, and that generated results correspond to asset entries and parent-child relationships.
- Present each candidate and any issues found so the user can choose to adopt, partially redo, or hold; unselected versions remain candidates.
- After user confirmation, record the real reference, applicable scope, and confirmation status of the adopted image; episode canvases reference only these assets.
- This stage ends at asset acceptance without automatically generating storyboards or videos; downstream stages advance step by step via the main workflow.

## Completion Criteria

Every item within the confirmed scope has a real, readable image and an explicit status, or failed/skipped items are clearly listed.
Derived assets are traceable to parent assets and actual parent image inputs, and reused assets have not been inadvertently overwritten.
For full method sources, see the asset design and generation mappings in [sourceMap.md](sourceMap.md).
