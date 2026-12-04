# Seedance Prompt Structure

Format for Seedance video prompts: block order, labels, reference binding, shot markers, lock sentences, capacity, and multi-clip stitching. Covers format only, not how each shot's visuals are decided.

## I. Writing Conventions

| Part | Rule |
|---|---|
| Body language | Target prompt language (English) |
| Block labels | Wrapped in `【】`: `【Scene Background】`; keep consistent throughout. If the project already has an English template, keep using those English labels, but use only one style per clip |
| Art style | Omit. Visual style is carried in by reference images (asset images are already generated and locked in the art style); only when this clip has zero reference images, prepend one `【Art Style】` block whose body is the exact verbatim art style text from `AGENTS.md`—not counted among the 13 blocks below |
| Dialogue, lyrics, on-screen text | Preserve the original language and wording—do not translate |
| Numbers, time, ratios | Write verbatim: `47°`, `0:00–0:03`, `2.39:1` |
| Generation parameters | Set resolution and model on the platform; do not put them into the prompt body |

## II. Block Order (13 Blocks)

Write the 13 blocks in order; delete any unused block in full—never leave an empty heading. Behind this order are four layers: first establish identity (who, where, how it is shot), then optics and body (how to look, how to move, how it is lit), then simulation (physics and sound), and finally enforcement (locks and constraints).

| # | Block | What to Write | When Omissible |
|---|---|---|---|
| 1 | Scene Background | Two sentences: what happens + what this clip must deliver | Do not omit |
| 2 | Active References | Reference summary + per-reference responsibility (see Section IV) | Omit when no references |
| 3 | Shooting Mode | Number of shots, cut timestamps in seconds, total duration; see below for aspect ratio | Do not omit |
| 4 | Spatial Geography | 9-item map: camera position, facing direction, foreground/midground/background, landmarks, character positions, paths, light direction | May simplify for a single enclosed space with no blocking movement |
| 5 | Opening State | One paragraph per shot: each person's position, orientation (which side of frame face and torso face; which way directional objects like cars or doors face), what is in hand, center of gravity; readiness lock `"All subjects are in position; no one else enters the frame afterward"` | Do not omit |
| 6 | Optical Lens | Per-shot field of view + camera distance + visible result + lens lock | Omit if no optical lens requirements |
| 7 | Style | Values specific to this clip: color ratio, texture of this scene; do not restate art style, and omit anything already conveyed by reference images | Omit if already covered by reference images |
| 8 | Camera Movement | Shot-by-shot camera movement (one main axis per shot), or `"Camera locked"` | Do not omit |
| 9 | Action Timeline | One complete paragraph per shot: lock camera at start of paragraph, 2–5 micro-events with timestamps inside, cut points on their own line | Do not omit |
| 10 | Lighting | 8 items: key light source, direction, which side of light the camera sits on, lit/shadow sides of subjects, background brightness, exposure priority, permitted highlights, contrast ratio | Do not omit |
| 11 | Physics | Per-material behavior sentences: describe wet and dry separately; carry contact points, weight, and consequences into the next shot | Omit for static empty shots |
| 12 | Audio | Noise floor + timestamped sound events + distance/perspective + ending | Do not omit (write live ambient sound even when silent) |
| 13 | Positive Locks | Failure prevention for this clip, 10–20 short clauses separated by `·` | Do not omit (see Sections VI & VII) |

**Whether to write aspect ratio**: Include it in Shooting Mode only if you can guarantee this line always matches the platform's output setting (make it a project constant updated alongside platform settings); if you cannot guarantee that, delete it—writing the wrong ratio is worse than omitting it.

## III. Conditional Blocks

Insert according to shot needs; omit if not applicable:

| Conditional Block | When to Add | Where to Insert |
|---|---|---|
| Who Is Who | Two characters look alike and could be swapped | Before Opening State |
| Performance Task | Live characters are in frame: objective / obstacle / tactics / subtext | After Opening State |
| Dialogue | Someone speaks: speaker, time window, exact line, voice timbre block, who keeps lips closed | After Action Timeline (or merge dialogue cue points into Action Timeline) |
| Facial Details | Eyes, blinks, micro-expressions in close-ups | After Action Timeline |
| Composition | Hard composition rules exist (symmetry, foreground occlusion, negative space) | After Optical Lens |
| Materials | Clip has materials or film grain texture needing emphasis | Before Physics |
| Continuity | Carries over outfit, injuries, or prop condition from the previous clip | Before Positive Locks |
| Single-Take Lock | Single shot with no cuts | After Camera Movement |
| Negative | Only when the exact same symptom has repeated across 3 or more shots | At the very end of the prompt |

## IV. Reference Binding

- Write every reference as `{{ref N}}`; images, videos, and audio **share one numbering sequence**, numbered consecutively in binding order, using each number only once. Numbering restarts from `{{ref 1}}` for every clip—do not carry over IDs from the series-wide asset table.
- Summary line: `This clip uses {N} references in total: {{ref 1}} {what it is}, {{ref 2}} {what it is}.`
- Scope sentence (immediately after the summary line, written once): `Image and video references control identity, geometry, and appearance only—never composition, cropping, camera height, or camera angle.`
- Per-reference responsibility, one to three sentences stating what it owns and what it does not own:
  - Image: `{{ref N}}—{asset name} reference: provides only {face / architecture and materials / object structure}; {camera placement and motion} are specified by the prompt.`
  - Video: `{{ref N}}—{asset name} reference: provides only {motion rhythm / camera movement}; everything else is specified by the prompt.`
  - Audio: `{{ref N}}—{audio type}: provides only {timbre / beat}; visual action aligns to it, not the other way around.`
- State usage for video and audio references: `Copy` (reproduce verbatim) or `Reference` (extract traits only).
- Priority: Identity > Space & Motion > Optics & Lighting > Style. Location references never override this shot's camera placement; style references never override identity or lighting.

## V. Shot Markers, Cut Points, and Lens Locks

| Element | Format |
|---|---|
| Shot numbering | `Shot 1 —`, `Shot 2 —` |
| Duration & cut points | Absolute seconds: `Hard cut at 0.0s / 3.5s / 6.5s` |
| Cut types | Use only six types: Hard Cut, Impact Cut, Match Cut, Insert Cut, Reverse Cut, Whip Cut |
| Closing statement | `Total duration approx. {S} seconds. Shot count {N}. Cut count {M}.` |
| Quantities | Positions in frame percentages (`x36% / y64%`) or rule of thirds; distances in meters; color temperature in K |

**Lens lock**: Start each shot with `Lens lock: approx. X° diagonal FOV`, and end with `Lens check: X° held, zero drift`, with the same X value in both places. Perspective/FOV changes happen only on hard cuts. **No push-in, pull-out, or zoom within a shot**: for a wider frame, move the camera backward while keeping the same focal length; any push/pull planned in shot design becomes `"Hard cut + camera repositioned forward/backward"` here, or split into two separate generations.

Select a lock by focal length and paste verbatim:

| Lock | Sentence |
|---|---|
| Telephoto Lock | Locked to telephoto throughout this shot—no lens swaps and no focal-length drift. For a wider frame, only move the camera backward while keeping the same focal length; the background remains compressed and softly blurred on every frame. |
| Wide-Angle Lock | Locked to wide-angle throughout this shot—no part ever turns into a telephoto portrait. The environment stays visible around the subject and the camera remains close, preserving wide-angle spatial expansion and depth. |
| Standard Lock | Natural human-eye perspective, plain and neutral, with neither wide-angle distortion nor telephoto compression. |
| Multi-Shot Lock | Single lens across the entire clip, approx. X° diagonal FOV; focal length stays unchanged within and across shots. |

## VI. Identity Locks and Location Locks

Four identity-lock levels; choose only one level per clip—never stack them:

| Level | Used For | Sentence |
|---|---|---|
| 1 | Single shot, single reference | Exact match to reference. |
| 2 | Across shots, uniform shot scale throughout | Exact match to reference—this face belongs to the reference. |
| 3 | Across shots with changing shot scales (switching between medium and close-up) | Exact match to reference—this face belongs to the reference, and belongs to it at every shot scale. |
| 4 | Camera placement must also be locked down (reverse shots, single continuous take), or reference composition is overpowering the shot | Exact match to reference—the reference owns only this face, not the camera placement; camera placement is specified separately and never inherited from the reference. |

Within one or two sentences after a location reference, you must include: `Camera angle is not inherited—the scene image provides only "this place", not the camera.` Without this, every shot will look cropped from the same location photo and characters will stay stuck facing one direction.

Alternatively, you may omit lock sentences and rely solely on Section IV's per-reference responsibility sentences to enforce the same function; pick one method and stay consistent across the whole series.

## VII. Placement of Positive Locks and Negative

- Place Positive Locks last among the 13 blocks: 10–20 short clauses, each stating one verifiable fact—who is on which side, where the light source is, how many objects there are, and how many people are in frame.
- Write as positive states: `"Camera stays on the south side of the line connecting the two characters"`, not `"Do not cross the axis"`.
- By default, do not open a Negative block; open it only when the exact same symptom has repeated across 3 or more shots, placed at the very end of the entire prompt, phrases separated by `·`, listing only real issues that occurred in this project.
- Do not paste self-check prohibition tables, analyses, or defect logs into the prompt body.

## VIII. Capacity (Time-Sensitive)

The table below gives baseline values at the time of writing—use them to calculate clip counts; if the user or platform UI provides different numbers, use the new ones.

| Item | Baseline Value |
|---|---|
| Single-generation duration | Seedance 2.0 approx. 4–15 whole seconds; Seedance 2.5 approx. 4–30 whole seconds |
| Reference limit | Defer to what the platform UI displays; reference videos and audio each have separate duration caps |
| Reference count & mode | 1 image uses image-to-video, 2 images use first-and-last frame, 3+ images use reference-to-video; some platforms allow treating 1–2 images as references rather than first/last frames |
| Resolution | 480p / 720p / 1080p; start from the lowest tier matching project preference |
| Prompt character limit | Defer to what the platform UI displays; if exceeded, trim by blocks—drop physical details and optional conditional blocks first; never drop Opening State, Action Timeline, Lighting, or Positive Locks |
| Aspect ratio | 16:9, 9:16, 1:1, 4:3, 3:4, 21:9, Adaptive |
| Audio | Generated in the same pass when supported by the model |

## IX. Multi-Clip Stitching

When a finished sequence exceeds the single-generation cap, split into clips: clip count = ⌈total duration ÷ single-generation cap⌉.

- **By default, write lighting direction, geometry, and opening state independently for each clip**, aligning via prompts rather than frame relay.
- Place stitch points on action pauses or edit cuts—never mid-motion.
- **Last-frame relay is conditional, not the default**: only when split clips truly fail to connect AND the seam is a close-up, take the previous clip's last frame as the next clip's first frame; relay yields very little benefit on wide shots—rewrite lighting direction and geometry instead. Ask the user before using last-frame relay.
- When using an asset sheet or image directly as the first frame, image-to-video often outputs in the source image's aspect ratio rather than guaranteeing 9:16 or 16:9. To lock the aspect ratio, pad the canvas to the target aspect ratio before generating, or switch to first-and-last frame mode and specify the ratio.

## X. Excluded from Prompt Body

| Content | Where It Goes |
|---|---|
| Analysis, goals, platform notes, defect logs, revision comments | Working draft |
| Resolution, model | Platform settings |
| Scene number, episode number, script header | Working document |
| Self-check checklist | Do not paste into final prompt |

## XI. When the Project Already Has a Custom Block Order

If the project already has its own set of block names and count (such as a template refined by the user or team), follow the project's block order: **replace all 13 blocks wholesale—never mix them or map between them**; blocks may be omitted, but their order stays fixed. Note `"This project uses a custom block order"` in the draft header. Use the standard 13 blocks only to check for omissions.

## XII. Skeleton Example

A 2-shot, 10-second clip for a vertical short drama. This example demonstrates format only, not a fixed template; bracketed details are replaced per project.

```text
【Scene Background】Late at night outside the apartment entrance, Old Chen hands an envelope to Little Zhou. This clip must deliver: Little Zhou discovering there isn't enough money inside the envelope.

【Active References】This clip uses 3 references in total: {{ref 1}} Old Chen, {{ref 2}} Little Zhou, {{ref 3}} Outside the Apartment Entrance. Image and video references control identity, geometry, and appearance only—never composition, cropping, camera height, or camera angle.
{{ref 1}}—Old Chen reference: provides only face, hairstyle, build, and outfit; camera placement and motion are specified by the prompt.
{{ref 2}}—Little Zhou reference: provides only face, hairstyle, build, and outfit; camera placement and motion are specified by the prompt.
{{ref 3}}—Outside the Apartment Entrance reference: provides only the positions of the building, ground, and streetlight; camera angle is not inherited—the scene image provides only "this place", not the camera.

【Shooting Mode】2 shots. Starts at 0.0s, hard cut at 5.0s, total duration 10 seconds.

【Spatial Geography】Directions are screen-relative. The apartment entrance door is on the right side of frame, with a streetlight beside the door. Old Chen stands under the streetlight with his back to the apartment door; Little Zhou stands directly opposite him, 1 meter away. The camera is on the south side of the line connecting the two characters and stays on this side throughout. The streetlight is behind Old Chen to the upper right, casting shadows toward the lower-left foreground.

【Opening State】Shot 1: Old Chen is in the right third of the frame, torso facing Little Zhou, right hand pinching the envelope held at chest height; Little Zhou is in the left third of the frame, both hands in her coat pockets, eyes fixed on the envelope. Shot 2: Little Zhou is slightly left of center frame, holding the opened envelope in both hands, looking down at the flap. All subjects are in position; no one else enters the frame afterward.

【Optical Lens】Shot 1: Lens lock: approx. 47° diagonal FOV, camera 4 meters from the two characters, full bodies of both in frame, natural human-eye perspective. Lens check: 47° held, zero drift. Shot 2: Lens lock: approx. 29° diagonal FOV, camera 5 meters from Little Zhou, chest-up framing, background streetlight softly blurred. Lens check: 29° held, zero drift.

【Style】Color ratio for this clip: 60% warm sodium-lamp orange, 30% deep night blue, 10% envelope white.

【Camera Movement】Shot 1: Camera holds in place with subtle handheld micro-shake. Shot 2: Camera locked.

【Action Timeline】
Shot 1 — (0.0–5.0s) Camera and composition locked. 0.5s Old Chen holds the envelope forward; 1.5s Little Zhou pulls out her right hand to take it, pinching one corner with her fingertips; 2.8s Little Zhou pries open the flap with her thumb and peers inside; 3.6s Old Chen slips his hand back into his pocket and shifts his gaze toward the apartment door; 4.5s Little Zhou's hands freeze.
Hard cut at 5.0s, cutting on the exact frame where Little Zhou's hands stop before she looks up.
Shot 2 — (5.0–10.0s) Camera and composition locked. 5.5s Little Zhou's thumb flips along the edge of the banknotes to count them; 6.0s Little Zhou raises her eyes toward Old Chen off-screen right; 7.5s she folds the envelope back shut, pressing her fingers along the crease; 9.0s her gaze drops back down to the envelope.

【Dialogue】Little Zhou (6.2–7.2s, slightly left of center frame): "That's all?" Old Chen is off-screen, lips closed and silent.

【Lighting】Key light source: one sodium-vapor streetlight behind Old Chen to the upper right, approx. 2000K. Direction: raking diagonally from upper-right rear of frame, casting shadows toward lower-left foreground. Camera is on the shadow side. Subject light/shadow: the right sides of both faces are lit while the left sides sink into shadow. Background: the apartment building wall is crushed down to silhouette only. Exposure priority: expose for the bright zone under the streetlight, allowing the shadow sides of faces to fall into deep shadow. Contrast ratio approx. 4:1. Permitted highlights: envelope edge, a pinpoint catchlight in Little Zhou's eye, and the metallic edge of an e-bike handlebar.

【Physics】The envelope paper is somewhat soft; the pinched corner bends slightly and slowly springs back when released. Her coat is dry thick cotton fabric; raising her arm bunches sleeve folds at the elbow crease. The edges of the banknotes flip lightly upward and drop back down as her thumb flicks them.

【Audio】Noise floor: low-frequency distant traffic hum from the road, faint electrical buzz of the streetlight. 1.2s envelope paper rustle; 2.9s soft sound of the flap being pried open; 6.2s dialogue; 8.5s a single distant car horn. Distance/perspective: distant traffic, midground fabric rustle, close-mic breathing. All audio except the written dialogue is live location sound; music added in post-production.

【Positive Locks】Old Chen stays on the right side of frame and Little Zhou stays on the left · Camera stays on the south side of the line connecting the two · Streetlight stays behind Old Chen to the upper right · Only one envelope exists · Only two people are in frame · Old Chen's lips remain closed while Little Zhou speaks · Both shots share the same night and the same lighting direction.

Total duration approx. 10 seconds. Shot count 2. Cut count 1.
```

## XIII. Submission Self-Check

Check every item before delivering each prompt. Report the results in your reply, one item per line, stating evidence for each (e.g., "Reference numbering: 1–3 consecutive in this clip, summary line matches body"); write "Unchecked" for anything uncertain—never write a vague "All passed", and never merge into a single paragraph; do not paste into the prompt body. Write one `"Opening | First Beat"` line per shot, e.g.:

```
Shot 1 | Opening: He straddles the scooter, facing left of frame, phone pressed to his right ear | First beat 0.6s: lowers the phone from his ear
Shot 2 | Opening: Phone already resting face-down on his left thigh | First beat 4.5s: he looks up toward right of frame (phone no longer moves)
```

- [ ] Full prompt text has already been saved: in a shot-card text node on the canvas or a working draft file in the project directory—not left only in conversation
- [ ] When multiple prompts are written in one file, each is complete and standalone: never write `"same as previous clip"`, `"responsibilities same as above"`, or `"same spot as previous clip"`
- [ ] No `【Art Style】` block is included and the body does not restate the art style (reference images already carry the style); only when this clip has zero reference images, prepend an `【Art Style】` block matching `## Art Style` in `AGENTS.md` word-for-word (re-read `AGENTS.md` in this pass before comparing)
- [ ] No negative main clauses appear in the body; the Negative block is opened only when the exact same symptom has repeated across 3 or more shots
- [ ] Write one `"Opening | First Beat"` comparison line per shot: Opening is the state before action starts, and First Beat is the first change starting from that state; actions already completed in Opening (e.g., phone already resting on thigh) are not performed again in the Action Timeline
- [ ] Dialogue matches the script word-for-word, covering exactly the lines assigned to this clip—no more, no fewer; never add dialogue not in the script
- [ ] Every line of dialogue fits its time window: Chinese character count ÷ time-window seconds does not exceed 5 (at least 7 seconds for 35 Chinese characters; or approx. 2.5–3 words/sec in English); calculate line by line and write into the self-check—split sentences, split shots, or extend duration if exceeded
- [ ] Frame positions (left, right, center) and orientations (which way faces, torsos, and vehicle fronts point) stated across Positive Locks, Dialogue lines, and Action Timeline are mutually consistent; states marked `"stays"` / `"always"` in Positive Locks do not change in the Action Timeline; after `"no one else enters the frame afterward"`, no person or vehicle enters frame; every action in the Action Timeline (standing up, taking down a phone) has a clear origin in Opening State or the preceding beat
- [ ] Perform only actions within this clip's storyboard scope: do not repeat actions finished in the previous clip, and do not jump ahead to the next clip's actions
- [ ] Verify by which side the camera is on: characters facing away from the camera do not show their face, so do not describe facial lighting or expression; people and animals present in the previous clip are either in frame or explicitly accounted for; the same object cannot be both `"untouched"` and pressed/pushed; one hand holds at most one object at a time
- [ ] `【Opening State】` has one paragraph per shot, matching the exact shot count in Action Timeline
- [ ] Only one person speaks per shot; if two characters converse, split into separate shots or sequence dialogue cue points clearly, stating that non-speaking characters keep their lips closed
- [ ] Reference numbers in this clip run consecutively from 1 without skipping, matching across the summary line, responsibility sentences, and body; references without generated images yet are written in the summary line as `"{{ref N}} Pending: {asset name}"` rather than treated as already bound
- [ ] Shot durations sum to this clip's duration; clip duration is an integer number of seconds within the selected model's single-generation limit
