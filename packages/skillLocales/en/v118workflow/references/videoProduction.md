# Video Preparation, Generation, and Acceptance

This workflow has three separate confirmation checkpoints that must not be skipped in one pass. All deliverables remain on the current episode canvas, e.g., `canvas/episodes/ep001.json`.
See [canvasOperations.md](canvasOperations.md) for specific nodes, tool discovery, statuses, and file operations.

Before preparing, read [Video Modes, Model Templates, and Audio Craft](knowledge/videoPromptCraft.md): first read mode selection and shared constraints, then read in full whichever template actually applies to this batch (Seedance Three-Part, Wan Single First-Frame, Generic First-Frame / First-Last-Frame, or Generic Multi-Ref), and finally read episode logging and acceptance. Never take only the template name; you must fill in the episode's actual original shot numbers, actions, dialogue, audio, and real references. For style, check only the confirmed entry in [Visual Styles](knowledge/visualStyles.md); if timing or continuity questions arise, re-read the corresponding sections of [Shot Craft](knowledge/shotCraft.md).

## I. Video Preparation

Inputs are the confirmed storyboard table, production units, selected asset images, and confirmed storyboard images required by the chosen route.
Official dialogue defers to `canvas/script.json`; asset references come from `canvas/assets.json` without creating new official asset copies.

1. Read what the current video model actually supports—inputs, reference count, duration, resolution, aspect ratio, audio, and modes—without forcing Seedance.
2. Prepare one video per clip under Text Multi-Ref; prepare one video per shot under the First-Frame route, adding a last frame only when supported and selected.
3. Unit duration is jointly constrained by v1.1.8's 15-second cap and the current model's cap; incompatible discrete durations or inputs return to storyboard/mode confirmation.
4. Select the applicable template from the knowledge doc based on the actual model/input mode, and write a complete execution prompt for each unit: subjects and scene, original shot numbers and all sub-shots, starting and ending action states, camera movement, timing, complete dialogue, and specific sound effects. If a template requires a single continuous shot when encountering a confirmed multi-shot clip, return to storyboard/mode confirmation rather than deleting shots to fit the format.
5. Keep dialogue in its original language and wording, distinguishing on-screen dialogue, OS, and VO; only the speaker performs matching lip-sync—never let narration automatically make a character open their mouth.
6. Build and verify reference marker mappings using the current host's `{{ref N}}` and real media input order rather than treating legacy `@ImageN` or XML as a universal protocol; specify the actual purpose of each image, video, and audio input separately—when storyboard images are absent, do not fabricate composition references, nor drop real asset references because of it.
7. When images are missing, audio is unsupported, or references exceed limits, adjust the plan and confirm first rather than discarding inputs and generating directly.
8. Read back video nodes and notes after writing to verify shot/clip numbers, order, prompts, durations, actual media inputs, and any existing output baselines; keep only execution content in template bodies and place review comments in readable notes.

Save in the episode's existing production notes: template selection and rationale, model/mode, complete execution prompt, original shot-number mapping, dialogue/OS/VO with speaker and lip-sync, voice timbre basis, reference source versions and actual input mapping, and start/end states plus adjacent continuity. Do not fabricate audio references without real voice samples, do not promise dialogue/timbre generation without audio capability, and do not create new official asset copies here.

**Checkpoint A: Preparation Confirmation.** Present prompts, model/mode, parameters, unit counts, and scope, then wait for user confirmation or revision.
Write the confirmed scope back to the episode canvas and stop; confirming preparation content does not automatically authorize starting generation.

## II. Video Generation

Entry condition: preparation is approved and explicit generation instructions for this batch of videos have been received; do not repeatedly re-confirm within the same explicitly authorized scope.

1. Read back preparation results to ensure generation targets and authorized scope still match; parameter changes must not take effect silently.
2. Trigger the confirmed scope via live-discovered node tools, preserving older candidates and existing adopted versions.
3. Record real node/task IDs and `"Generating"`, then poll terminal status using currently available status tools.
4. After switching canvases, keep polling by real IDs; never interpret leaving a page as task cancellation and place duplicate orders.
5. Upon success, read back video outputs and open them to verify; on failure, record the corresponding unit and reason—a successful request does not equal a successful video.
6. Write succeeded, failed, and still-in-progress statuses separately back to the episode; incomplete items do not count toward delivery completion.

**Checkpoint B: Generation Result Confirmation.** Present playable candidates and the failure scope, then wait for the user to decide on acceptance, partial retry, or revision.
Without explicit instruction, do not automatically re-run failed items, and do not mark all successful candidates directly as adopted final cuts.

## III. Video Acceptance and Delivery

Entry condition: the user confirms entering acceptance or explicitly requests clip selection/delivery. Actually play the candidates and inspect against the storyboard and dialogue:

- Character identities, forms, scenes, and props match; actions and camera match the confirmed storyboard; no key events are missing.
- Dialogue is complete, speakers are accurate, OS/VO vs. lip-sync relationships are correct, and sound effects fit the scene; inspect audio according to actual model capabilities.
- Actual duration, aspect ratio, and clarity are usable; actions, scenes, and emotions connect continuously across clips without obvious truncation or stray trailing frames.
- Video files are readable and map to the right units; record differences between candidates, timestamps/locations of issues, and recommended versions.

Write actually viewed evidence and issue timestamps back to the episode following the video craft acceptance method. When current tools cannot play/understand video or read audio tracks, ask the user to preview and report back while keeping `"Pending User Verification"`—never use a readable path, success status, or old output to pretend you have watched and listened.

**Checkpoint C: Selection and Delivery Confirmation.** Present unit-by-unit acceptance notes, clip-selection plan, and sequence, then wait for the user to confirm adoption or redo scope.
After user confirmation, write selection results and real video references back to the episode canvas, preserving unselected candidates and issue records.

## Delivery Boundaries

Default deliverables are clips arranged in confirmed order plus a manifest specifying episode number, shot/clip numbers, actual durations, file references, and unresolved items.
When the user requests assembly/stitching, first verify whether the current host has usable assembly capability and confirm the concrete plan; if no capability exists, explicitly deliver as individual clips.
Only after actual assembly, file read-back, and playback verification can the output be called the episode's final cut; never pass off a manifest or unexecuted task as completed export.
The legacy README mentioned stitching and export, yet that tag did not provide a reusable production export route—do not fabricate legacy APIs.
Save delivery folders organized by the confirmed project while keeping real references on canvas nodes; do not arbitrarily move or delete generated originals.
Write back the episode's delivery status and stop; the next episode still executes stage by stage along the main workflow—do not extend one episode's confirmation across all episodes.

For boundaries between the legacy workbench and current nodes, see [sourceMap.md](sourceMap.md).
