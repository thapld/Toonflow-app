# Storyboard Image Prompting and Keyframe Knowledge

Used for keyframe workflows or production units where the user confirms storyboard images are needed. Inputs are the confirmed storyboard and adopted asset images; this translates that exact frame into a model-executable description, not a second round of story creation. Read this file first; when style is involved, read only the confirmed entries in [Visual Styles](visualStyles.md); if character or scene asset designs have missing items, return to [Asset Design](assetDesign.md) and the asset stage.

## Input and Model Boundaries

The v1.1.8 general prompting techniques provide two reference-image templates—a Seedream Chinese-prose paragraph template and a Nanobanana/Gemini English JSON template—both assuming actual reference images already exist. They are legacy writing templates and do not guarantee that today's models of the same name support identical inputs, negative prompt fields, or parameters.

Select according to the current node model and full schema: Seedream can use the prose template below; Nanobanana/Gemini can use the structured template; other confirmed image models preserve the same visual and consistency constraints while adapting to their supported prompt syntax. When no model is specified, check available options first rather than following the legacy text's "default to Seedream"; never silently turn reference-consistent production into text-to-image simply because images are missing.

Reference images must be passed in physically through asset nodes and connections via [Canvas Execution](../canvasOperations.md). Legacy `@imageN`, `reference_images`, and `ControlNet` notes were adapter explanations in the old documentation—never manually add these parameters to current canvas requests. The examples below use the host's common `{{ref N}}` syntax; official indices must come from actual current connections and ordering, and if the actual adapter uses a different syntax, verify the mapping first.

## From Storyboard to Single Frame

Preserve all subjects, key objects, spatial layers, relationships, and emotions in the shot completely; temporally, capture only the state expressible in this single frame, keeping subsequent motion in the video specification. When token/word count is tight, trim modifiers first—never delete narrative details such as letters, signposts, or physical contact relationships.

| Input Nature | Single-Frame Handling | What Remains in Video Notes |
|---|---|---|
| Static moment: stopping to look up, standing and gazing, cold smirk, leaning over a desk writing | Preserve that state directly; do not rewrite as "about to" | Write motion progression only if subsequent changes occur |
| Continuous action: walking down a corridor, swinging a sword down, turning to leave | Capture the true frozen starting state of the confirmed action; do not depict the result state or an abstract wind-up pose | Full trajectory, speed, ending state, and timing |
| Shot-size transition: Long Shot → Medium Shot, Close Shot → Close-Up | Precisely capture the starting shot size on the left; a Long Shot must not be arbitrarily upgraded to an Extreme Long Shot | Full camera movement path and landing framing |
| Fade in from black, dissolve | Distinguish transitions from the first usable content frame; when the model needs recognizable references, do not use a solid black frame as a stable identity reference | Confirmed placement of transitions; ask for a handling plan if capabilities conflict |
| Confirmed end frame | Use that unit's confirmed ending state while maintaining identity/spatial consistency with the start frame | What actually changes between start and end frames |

Only when the storyboard explicitly states "the sword is already raised overhead and then strikes down" should the first frame choose the raised-sword state; never invent an incorrect grip, blade direction, or target solely from "swinging a sword." Conversion does not mean rolling every verb back to before it starts.

### Field Mapping

| Storyboard Information | Image Prompt Placement |
|---|---|
| Scene, subjects, objects, and visual description | Main visual paragraph / `scene_and_framing` + `subject_and_action`, preserved item by item |
| Shot size, camera angle | Explicit composition, crop boundaries, and viewing direction; see vocabulary in [Shot Craft](shotCraft.md) |
| Action, posture, facing, space | Preserve the momentary state based on keyframe logic, stating who is left/right, looking at whom, and holding what |
| Emotion | Confirmed facial expression, eyeline, muscle tension, or posture; do not swap to another emotion |
| Adopted scene lighting and style | Inherited from real references; do not invent conflicting text schemes |
| Camera movement, dialogue, sound effects | Kept in this episode's video specification; never written as on-screen subtitles, motion collages, or sound text |
| Asset source | Actual media inputs mapped to their roles; canvas text records source node / version / episode reference node |

Legacy general techniques required a three-part "Visuals → Lighting → Style" structure, whereas the final panel specification excluded standalone lighting design. Here, visuals-first ordering and brief style constraints are retained, with lighting defaulting to the adopted scene image; supplement lighting text only when the user or confirmed storyboard explicitly requires textual constraints consistent with the reference, rather than filling out legacy template lighting fields out of habit.

## Position and Identity

Read this scene's baseline and change points from the confirmed storyboard, inheriting left/right placement, front/back depth, facing direction, and prop ownership. When explicit direction is missing, propose an option based on the interacting subject rather than deciding randomly per frame; return gaps affecting continuity to the storyboard for confirmation first.

For a two-character dialogue, write "`{{ref 1}}` is in the left foreground, in 3/4 front view facing right toward `{{ref 2}}`; `{{ref 2}}` is in the right midground/background, facing left"—never just write "two people talking" and let the model swap identities. Over-the-shoulder shots must specify which character provides the foreground shoulder/back and which is in focus. A character's facing direction may change only at an existing storyboard change point, after which subsequent shots inherit the new state.

Preserve distinct sources and stable identifying traits for different characters; avoid lookalike clones, yet never delete similar-looking characters explicitly required by the plot. Reflections in mirrors or water still belong to the original character and follow [Spatial Continuity](shotCraft.md#spatial-continuity)—never treat a "reflection" as an extra real person, nor mechanically flip every reflection.

## Seedream Prose Reference Template

Fill out only one version per current shot, replacing all indices, subjects, and details with verified inputs. Below is prompt body text, not API parameters:

~~~text
{{ref 1}} is Character A reference, {{ref 2}} is Character B reference, {{ref 3}} is the scene reference.

[Visuals] Within the confirmed space of {{ref 3}}, [starting shot size and camera angle].
{{ref 1}} is positioned at [explicit position], facing [direction/target], [action and expression at this exact moment];
{{ref 2}} is positioned at [explicit position], [state and interaction relationship].
[Other key objects, spatial layers, and visible details from the storyboard, neither deleted nor invented].

[Style & Consistency] [Essential short anchors for the currently confirmed art style].
Preserve each reference character's face, hairstyle, wardrobe, and established condition; inherit the scene reference's spatial layout and established lighting.
Subjects in sharp clarity, [line/material quality requirements matching the current style]; no extra off-screen subtitles, watermarks, or UI text overlays.
~~~

Subjects in the body text must explicitly match their corresponding reference tokens and names—never list references only at the top and then write vague pronouns like "he/she" in the body. Do not append a duplicate restatement in another language that could cause diverging visuals. Legacy templates lacked an independent negative field; if the current node exposes only a single `prompt` string, write necessary exclusions directly into the body rather than inventing a `negativePrompt` parameter.

## Nanobanana/Gemini Structured Reference Template

This is structured text passed into `prompt`; JSON keys serve as a writing organization format and do not imply those exact parameters exist in the current model API. Reference images must still be physically connected—never just paste URLs into JSON.

~~~json
{
  "role": "Create the confirmed storyboard frame while preserving the identities and spatial continuity of the supplied references.",
  "character_reference": [
    {
      "image": 1,
      "ref": "{{ref 1}}",
      "description": "Two or three verified identity and wardrobe features of character A."
    }
  ],
  "continuity_rules": [
    "Preserve the confirmed face, hairstyle, wardrobe and prop ownership.",
    "Keep the adopted environment and its established lighting.",
    "Change only the framing, pose and expression specified by this shot.",
    "Do not introduce additional characters."
  ],
  "shot": {
    "scene_and_framing": "Verified scene reference, starting shot size, camera angle and visible spatial layers.",
    "subject_and_action": "Every confirmed visible subject and object; exact starting or static state, screen position, facing direction, eye line and expression.",
    "style": "Only the approved style anchors and appropriate image quality description."
  },
  "negative": "Unrequested subtitles, watermark, UI overlays, identity drift, extra characters, incorrect prop ownership."
}
~~~

Multiple `character_reference` entries are allowed, keeping indices aligned with the actual full input sequence—never renumber the 3rd global input as "Character 1." Scene and prop references point explicitly to their actual indices inside `shot` without masquerading as characters. Add a `lighting` field only when confirmed textual lighting constraints are truly needed; do not invent extra content just to fill out legacy fields. `negative` here is solely an exclusion clause within prompt text; whether a separate negative parameter is supported depends on the node schema.

## Single-Frame Conversion Example

Confirmed storyboard: "Station concourse exit, directional sign on the right; Character A wearing a backpack stops and looks up, clutching a train ticket, left foreground, 3/4 front view facing right; static Full Shot; tense yet decided." Actual inputs are four references: character, backpack, train ticket, and station concourse.

This can be written as:

~~~text
{{ref 1}} is Character A, {{ref 2}} is the backpack, {{ref 3}} is the train ticket, {{ref 4}} is the station concourse.
[Visuals] Full Shot composition at the exit of {{ref 4}}, retaining the confirmed directional sign on the right. {{ref 1}} stands stopped in the left foreground, body in 3/4 front view facing right, looking up toward the sign on the right, wearing {{ref 2}} on their back and clutching {{ref 3}} in hand; gaze is tense yet steady. Preserve the foreground-to-background spatial relationship of the station concourse.
[Style & Consistency] Inherit the confirmed art style, reference likenesses, and scene state; subject crisp and clear, no extra subtitles, watermarks, or UI overlays.
~~~

Do not change "stops and looks up" into "about to look up," do not drop the train ticket, do not add drifting petals to make the frame prettier, and do not write unconfirmed crowds or light colors as facts. Dialogue and station ambient audio belong in the video specification and must not appear in the single-frame prompt.

## Quality and Faithfulness Checks

- Cross-check item by item against the storyboard: are all subjects and key objects present, is the location the same, are starting shot size and angle accurate, do action semantics and emotion match, and does facing direction follow the baseline?
- Style and quality descriptors are supporting aids; avoid keyword stuffing that overwhelms the visual subjects. Legacy techniques listed `film grain`, soft focus, and out-of-focus blur as degradation risks; when the user has confirmed film grain, atmospheric perspective, or stylistic softness, preserve that intent while ensuring subjects and key details remain clear—never flag the chosen style itself as an error.
- Depth of field may use `background bokeh, subject in sharp focus`, without letting background blur spread across the entire image; fog, smoke, and distorted reflections appear only when genuinely required by the storyboard.
- Exclude off-screen subtitles, watermarks, and UI by default; however, when diegetic text such as plaques, letters, phone screen messages, or prop inscriptions is confirmed story information, both exact wording and how it exists in-world must be preserved—never wipe it out with a blanket `"no text"`. When text rendering is unreliable, log the items requiring user verification.
- Process shots in the same scene sequentially one by one without skipping lines or merging blindly; keep identity and scene anchors consistent while varying expression, action, and composition per shot; if model or mode changes, check whether prior confirmations still cover the change.

## Writing to the Episode Canvas

Each unit actually requiring an image retains: storyboard source and version, keyframe/end-frame selection rationale, starting shot size and state, current template/model, complete execution prompt, and actual reference mapping. Prompts are written through node functions, and structured notes are written to existing episode text nodes; node fields follow the schema.

Log item-by-item results and unresolved items in "Image Conversion Check," and read back the generation node's `prompt` and references. After successful generation, visually inspect the actual image to verify identity, hands, contact relationships, placement/facing, and key text—never substitute prompt review for image inspection. When image-viewing capability is unavailable, keep the status pending user preview.

Based on v1.1.8 (`cd3e7c4`) `production_skills/storyboard_prompt_techniques.md` and `production_execution_storyboard_panel.md`. Shot-size terminology and reflection rules have been corrected for actual composition; legacy model templates, legacy reference syntax, and lighting field conflicts have been migrated according to the boundaries above.
