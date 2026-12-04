# Video Modes, Model Templates, and Audio Knowledge

Used for video preparation and acceptance review. Read the confirmed storyboard, production units, and real references first, then read only the template in this file applicable to the current run; use the currently confirmed entry in [Visual Styles](visualStyles.md) for style, and [Shot Craft](shotCraft.md) for framing, timing, and continuity. This document absorbs the four model prompts from v1.1.8 without importing Seedance routing or default models from other workflows.

## Choose the Actual Input Mode First

| Confirmed Capability and Route | Legacy Template to Adopt | Production Unit |
|---|---|---|
| Seedance 2.0, with actually available text multi-reference input | Chinese Three-Part Format below | One confirmed clip containing all original sub-shots |
| Wan 2.6, actually supporting single-image first frame | English Narrative Single First-Frame Format below | One confirmed shot and one first frame |
| Confirmed first-frame / first-and-last-frame, requiring a continuous shot | Visual/Motion/Camera/Audio/Narrative below | One confirmed continuous-action unit; this workflow's first-frame route defaults to one unit per shot |
| Other actually available multi-reference modes | References/Instruction below | One confirmed clip; real storyboard frames optional |

This table selects content templates, not a model-compatibility whitelist. First check the model's supported media types/counts, modes, durations, resolutions, audio support, and current node configuration. If no model is specified, confirm first—never pick Seedance just because "short drama" appears; 2.5 or other versions must not claim to have been validated by v1.1.8 templates.

The legacy `generateVideoPrompt` routing priority was actually: readable custom model prompt bound in the database → model name containing `wan` and `2.6` → name matching `Seedance 2.0`/`2-0` → first-and-last-frame-related `mode` → string-array multi-reference `mode` → generic prompt config fallback. The Wan branch comment said "first-and-last-frame," while the actually loaded file and body were single-image first-frame only, so a last frame cannot be requested based on that comment. Those are legacy routing facts; do not access the legacy database or assemble legacy `mode` strings now—the user's explicitly chosen template and current schema take precedence.

The legacy generic template assumed it received 12 `videoDesc` fields, storyboard-image flags, etc., whereas the real route ultimately injected only `videoDesc` and `duration`. During migration, read the complete saved storyboard, node outputs, and adoption records directly for this episode; never assume a field actually exists just because a legacy template mentioned it.

## Content Constraints Shared Across All Templates

1. List the unit source, original shot-number sequence, full dialogue, audio, action start/end states, real references, and total duration first; never regroup or merge confirmed shots.
2. One prompt serves only the current production unit. Opening or body notes must match actual inputs; asset images handle identity/appearance while storyboard images handle shot framing—never call a character three-view sheet a first-frame image.
3. Images, video, and audio must be real media inputs, not URL strings, filenames, or fabricated IDs. Verify mapping between the unified input sequence and provider per-type requests according to [Canvas Execution](../canvasOperations.md); if mapping cannot be proven, pause at pending confirmation rather than altering indices yourself.
4. When `{{ref N}}` appears in a template, it is purely a host execution reference placeholder—fill in the number only after reading back the real order. Never copy legacy `@ImageN` / `@PicN` syntax verbatim; in particular, never perpetuate the legacy template habit of calling audio an "image."
5. Speaker and audio ownership must be unambiguous. Normal dialogue has matching lip-sync; OS/VO must not make on-screen characters move their mouths, and listener reaction shots must not transfer the speaker. Keep all dialogue verbatim in its original language.
6. Write actions as visible processes, speeds, and ending states, expressing emotion through posture/gaze/breathing; never add dialogue, motives, locations, characters, or decorative events.
7. Inherit the adopted scene's lighting and visual style; never invent dusk, cool tones, outfits, or wind direction from legacy English examples. Retain lighting sections from legacy templates only when confirmed inputs actually contain that information.
8. By default use only real environmental sounds and action sounds, without adding unrequested background music. Keep in-frame text separate from off-screen subtitles; never delete letters, shop signs, screen info in the script, or explicit user subtitle requests just to satisfy a default "no text" rule.
9. Duration must be explicit in both canvas configuration and dialogue capacity; even if the chosen writing template omits second counts from the prompt body, never leave duration for the model to guess. The unit ceiling is the lesser of this workflow's 15s cap and actual model capability; if incompatible, return to storyboard confirmation.

## Seedance 2.0 Text Multi-Reference (Three-Part Format)

Inherits the legacy template's "three-part format": first define subjects/scenes/props, then write all shots in original shot-number order, and finally give brief style and stability constraints. Applicable only when this model and input mode are confirmed for the current run; never force other models into this syntax.

### How to Fill It In

- In Part 1, bind each real reference to two or three verified stable features, labeling characters `<Subject 1>`, scenes `<Scene 1>`, and props `<Prop 1>`; number each of the three categories independently. Tags are prompt-internal references, not node IDs.
- If a confirmed carry-over note already exists within the same scene, place it verbatim after the definitions as Shot 1's starting state. Do not force a carry-over note onto the first clip of a new scene; when the previous clip's output has not yet been adopted, record only the planned state.
- One shot corresponds to one line in the original storyboard, without skipping or reordering shots. Organize each shot as: `shot size & primary camera move → action/expression → position & facing direction → dialogue/SFX`.
- Use one primary camera movement per shot; use original shot numbers in the body without writing an absolute timeline. The legacy template considered exact second phrasing unstable and therefore adopted this style; real duration is still configured on the node and kept in the unit notes.
- Enclose dialogue in curly braces `{}` and sound effects in angle brackets `<>`; never stuff internal asset IDs, tool calls, or review notes into the execution prompt.

~~~text
Define [verified stable identity features] from {{ref 1}} as <Subject 1> (Character A);
Define [confirmed spatial anchors] from {{ref 2}} as <Scene 1> (Scene Name);
Define [confirmed structural features] from {{ref 3}} as <Prop 1> (Prop Name).

[If present, preserve verbatim: confirmed carry-over note from the previous shot]

Shot 1: [Shot size + one primary camera move]. <Subject 1> is at [position] in <Scene 1> facing [direction],
[confirmed visible progression of action and expression], [real interaction] with <Prop 1>.
<Subject 1> speaks {original dialogue}, voice timbre: [confirmed vocal traits or real audio reference]. <[Specific sound source]>.
Shot 2: [Next shot from original storyboard, carrying forward identity, prop ownership, and previous shot's ending state].
[For non-dialogue shots, write no dialogue plus actual SFX; for OS/VO use corresponding tags and keep characters' mouths closed]

[Necessary short tags for currently confirmed style]; stable subject identity and face, coherent motion,
maintain clear character distinction and spatial relationships, no ungrounded duplicates, watermarks, or off-screen overlay text.
~~~

Specify voice timbre only when speech is present. When a confirmed audio sample exists and the model supports that input, bind that character's real audio; do not force the user to supply samples when none exist. Propose a concise vocal plan across "perceived age, pitch, clarity/rasp texture, thickness, articulation, breath, pace, emotional traits"—without confirmation, never treat legacy default voices assigned by gender or villain role as fact. Do not cram all nine dimensions, and never promise timbre control to a model without audio capability.

~~~text
Normal dialogue: <Subject 1> speaks {original dialogue}, voice timbre: [confirmed description]; only this speaker's lips move in sync.
Inner monologue: <Subject 1> inner OS {original dialogue}, voice timbre: [confirmed description]; mouth remains closed without speaking.
Voiceover: Voiceover VO {original dialogue}, [clear sound source]; on-screen characters do not lip-sync to the narration.
No dialogue: No dialogue, <[required environmental or action sounds]>.
~~~

Only include constraint-pack items needed by this unit. Normal multi-subject scenes may specify headcount and distinguishing traits to prevent cloning; when the plot explicitly includes twins, never apply the legacy "forbid identical-looking characters" rule to delete a character. Never let a legacy multi-person dynamic example saying "static camera" override a user-confirmed tracking shot.

## Wan 2.6 Single-Image First Frame

The input is one adopted first-frame image and one confirmed shot. Use an English narrative paragraph: style baseline → subject action and environment → camera wrap-up. There is no last frame and no reference numbering is used; the first frame is still passed in as a real image input.

For characters, state only a few identifying traits verified from the first frame, placing focus on what moves next. Imply emotion through action—for instance, "gaze drops, shoulders slowly sink"—which must come from confirmed performance rather than being invented by the template. Avoid stacking `4K`, `cinematic`, or `high quality`, and never change the dialogue's language via English translation.

~~~text
[A concise sentence expressing the approved visual style.]
[Character name and a few verified identity features] begins in [the exact adopted first-frame state],
then [the confirmed action, pace and emotional progression], ending in [the confirmed end state].
[The verified setting, relevant object and spatial relationship; no invented scenery.]
[Only an already approved and consistent lighting constraint, if necessary.]
"[Full dialogue in original language]" — [Speaker] (dialogue / inner monologue, OS / voiceover, VO).
[Specific environmental and action sounds, or No dialogue where applicable.]
Captured in [starting shot size and angle], [the confirmed camera movement and endpoint],
as one continuous shot.
~~~

Delete the dialogue line and write `No dialogue` when there is no speech; specify `silent lips` on characters when OS/VO is present. Do not write second counts inside the template body, while keeping the confirmed value in node `duration`. The fact that legacy routing matched by name does not prove today's Wan node supports the same audio or durations; resolve capability conflicts by adjusting the plan and confirming first.

## Generic First-Frame / First-and-Last-Frame Five-Part Format

Used for user-confirmed continuous shots: the first frame gives the starting state, and the last frame is used only when supported by the current mode and actually needed. Describe subjects in pure text without numbering reference frames in the body; first/last frame positions are bound by the real mode/inputs.

~~~text
[Visual]
[Character A]: [verified identity anchors], [starting position and posture], [speaking/silent].
[Character B, if present]: [verified identity anchors], [position], [speaking/silent].
[Confirmed setting, relevant prop and approved style.]

[Motion]
0s-[t1]s: [The first confirmed action and state change].
[t1]s-[total]s: [The subsequent confirmed action ending in the adopted end-frame state if supplied].

[Camera]
[Starting size and angle], [one continuous camera path and final framing],
single continuous take, no cuts.

[Audio]
[Actual planned interval]: "[Full dialogue in original language]" — [speaker] (dialogue, lip-sync active).
[OS/VO, if present, with silent lips; other characters remain silent].
[Specific environmental and action sounds].

[Narrative]
[The existing dramatic beat and its relation to this confirmed unit; no added event].
~~~

Use the timeline only with this template when appropriate for the real mode, with each segment at least 1 second and continuously covering the confirmed total duration; allocate seconds according to dialogue capacity and action rather than slicing evenly or fabricating precision-control guarantees. Speaking status can change across intervals; when different characters each have lines, specify who is `speaking` when and `silent` during other intervals rather than marking a character permanently `silent`.

First-and-last frames must not demand displacement or transformation impossible within the allotted duration, nor use "no cuts" to force two originally separate scenes into one space. The legacy template example included multiple storyboard shots even while its body demanded one continuous shot; if an existing confirmed unit contains real cuts, return to mode/storyboard confirmation instead of deleting shots yourself to fit.

## Generic Multi-Reference References/Instruction

Applies to other actually available multi-reference modes. Retain "reference-purpose manifest + English execution instructions," letting real references carry visual identity; keep dialogue in its original language and make duration explicit in node config.

~~~text
[References]
{{ref 1}}: [Character A identity reference].
{{ref 2}}: [Confirmed scene reference].
[Only list other real inputs; describe their actual type and purpose.]

[Instruction]
[Approved visual style in a short phrase].
Shot [original number]: [Shot size and camera move].
The character from {{ref 1}} [confirmed action and expression],
[explicit screen position, facing direction and interaction],
in the environment of {{ref 2}}.
"[Full dialogue in original language]" — [speaker] (dialogue / inner monologue, OS / voiceover, VO).
[Specific physical sounds; other characters' lip-sync state when needed].
Shot [next original number]: [Next confirmed shot with matching continuity].
[Retain the confirmed ending state and exclude only unrequested overlays or duplicates].
~~~

If an adopted storyboard frame for this shot is actually connected, add `Use {{ref N}} as the composition reference for shot K`; if no storyboard frame is present, omit that sentence and do not assign a fake number—asset references remain valid. If an entire unit truly has no media inputs and the model permits it, use the confirmed text-only route with readable subject names instead of pretending multi-reference inputs exist.

The legacy generic file simultaneously stated "single storyboard entry without cross-shot" while giving a cross-shot example, and forbade all references when storyboard frames were absent; migration preserves its separation of references from body text while following the episode's confirmed units and real inputs. Use multiple shots only when permitted by the current model/mode and confirmed grouping; never infer from this template that every multi-reference model supports shot cuts.

## Action, Sound, and Camera Vocabulary

Camera terminology must express the frame accurately rather than blindly copying legacy mappings. Use `extreme wide shot`, `wide shot`, `full shot`, `medium shot`, `medium close-up`, `close-up`, and `extreme close-up`. Never translate every medium close-up uniformly into a facial close-up; specify the crop explicitly whenever framing anatomy is ambiguous.

Static camera is `static camera`; push is `push in` / `dolly in`; pull is `pull back` / `dolly out`; follow is `tracking shot`; pan/tilt must specify `pan left/right` or `tilt`; vertical lift is `crane up/down`; circling is `orbit around` with direction stated. Spatial verbs such as `holding`, `standing beside`, `following behind`, and `sitting in` must match frame reality and prop ownership. Use `handheld`, `slow motion`, and `Dutch angle` only when required by the confirmed storyboard.

Descriptions inside English templates may be in English, while original dialogue lines are never translated. Dialogue timing may span across a listener's reaction shot while audio attribution stays with the speaker; for OS/VO, make both the audible source and non-lip-sync relationship explicit. Voicing pure on-screen text, lighting it up line by line, or adding notification chimes are presentation options requiring confirmation—never add them by default because of legacy templates.

## Episode Records, Pre-Execution Verification, and Acceptance

Save in the episode's existing production notes / stage records:

- Adopted template and rationale, current real model/mode, clip or shot range, target duration, and specs.
- Prompt segments corresponding to all original shot numbers, complete dialogue with speaker / OS / VO, sound sources, and lip-sync requirements.
- Real reference types, order, purpose, source asset versions, and current nodes; note start/end roles for first/last frames, and never delete unready items and renumber.
- First shot's starting state, adopted result or planned basis from the previous clip, ending state, and connection method to the next clip.
- Full execution prompt and user-confirmed scope; never mix review reports into template body text, keeping review comments in readable notes.

After writing, read back the prompt, config, connections, and output baseline via node functions to confirm the user approved this exact plan. Generation status obeys [Canvas Execution](../canvasOperations.md); `generating`, `idle` after reload, or stale outputs never prove current success.

During acceptance, inspect the actual media for identity, action/prop contact, character left/right placement and eye lines, shot sequence, dialogue completeness, sound source and lip-sync, end-tail clipping, and actual boundary states between adjacent clips. Record observed evidence and issue locations item by item. When current tools cannot play/comprehend video or read audio tracks, have the user preview and report back, logging "pending user verification"; file paths and success status cannot masquerade as having been watched or heard. Until adopted by the user, a succeeded video remains a candidate.

Based on `data/modelPrompt/video/seedance2Multi-parameterMode.md`, `wan2.6Single-imageFirstFrameMode.md`, `universalFirstAndLastFrameMode.md`, `universalMulti-parameterMode.md`, and `src/routes/production/workbench/generateVideoPrompt.ts` in v1.1.8 (cd3e7c4). Syntax and effects described in legacy templates are not benchmarked promises for current models.
