# Shot Design, Performance, and Review Knowledge

Used for director planning, storyboard tables, and intra-scene continuity checks. During the director stage, apply only "Scene Breakdown and Performance Basis"; apply the remaining methods in the storyboard stage. This document does not authorize creating production nodes early or rewriting locked scripts. Parameters, real nodes, and generation capabilities are still read per [Canvas Execution](../canvasOperations.md).

Reading order: Scene Breakdown and Performance Basis → Shot Grammar → Space and Continuity → Dialogue and Duration → Review. When specific art styles are involved, read the currently confirmed style in [Visual Styles](visualStyles.md), without turning style examples into plot facts.

## Scene Breakdown and Performance Basis

A scene is a continuous dramatic unit within the same time and space. Prioritize following the formal script's scene headings; when scene headings are absent, split scenes by location changes, time jumps, or the conclusion of continuous action. Record scene by scene:

- Line count and original character count, including dialogue, monologue, OS, and VO; record zero if there are no lines. In the director stage, only tally counts without pre-assigning shot numbers; in the storyboard stage, re-read the original text for timing without treating statistical summaries as full dialogue.
- Emotional intensity 0–10, emotional tone, and progression, such as "probing → disappointment → resolve." Intensity is a planning judgment, not a command for actors to exaggerate to a numeric score.
- The emotional moment the audience most needs to see, character identities and prop states, key spatial distances, specific environmental sound sources, and filming difficulties.
- Propose action bridges, cutaways, or fades/dissolves only between scenes that truly need connection. Newly added transitions must be flagged as proposed additions awaiting confirmation; do not mechanically insert cutaways between every pair of scenes.

When turning emotion into visible performance, first find actions already in the script, then interpret them through amplitude, speed, breathing, gaze, and posture without inventing extra plot actions. Use the following correspondences to refine confirmed performances:

| Performance Target | Visible Basis | Should Not Be Replaced With |
|---|---|---|
| Restrained anger | Clenched jaw, tightening grip, unwavering gaze, brief pause before speaking | Ungrounded throwing of objects or roaring |
| Grief held back | Slower blinking, halted breath, tightened lips, lowering head to avoid eye contact | Crying in every shot or sudden breakdown |
| Probing and hesitation | Looking at the other person before speaking, gesture pausing mid-way, weight not fully shifted forward | Adding an extra round of new dialogue |
| Resolve | Steady gaze, decisive completion of action, clear posture, firm sentence-ending cadence | Empty labels like "resolute, epic feel" |
| Contempt | Confirmed cold smirk, raised chin, brief sidelong glance, and interaction distance | Changing an existing cold smirk into "about to curl lip" |

Listener reactions serve the spoken content: when gaze, breathing, or a small posture shift suffices, do not add actions that compete for focus. Extras use only subtle micro-actions—shielding, glancing, lowering gaze, clenching—to sustain in-scene reaction without unauthorized lines or promotion to secondary leads. Locked special performances take priority; do not reshape character personality using a phrase bank.

## Shot Grammar

First ask "what new information does this shot give the audience," then choose shot size, angle, and movement. Location/time switches, subject transfers, major action beats, or meaningful shot-size changes justify a cut; minor actions, subtle facial shifts, and continuous dialogue within the same frame do not need to be chopped apart item by item.

Establishing a scene usually takes 1–2 shots: a wide shot slowly pushing in to introduce both environment and subject together, or an environmental overview followed by a full shot of the subject. Consecutive shots of a courtyard gate, wall, and window lattice that advance no information can be merged into one shot containing foreground and background space. The legacy rule of "~1–2 shots per 50–100 characters" only checks for abnormal splitting and must never mechanically generate shots by character count.

### Shot Size and Information Purpose

| Shot Size | Framing Basis | Information Best Carried | Useful English Expressions |
|---|---|---|---|
| Extreme Wide Shot | Full environment; characters appear very small | Establishing, scale, isolation, disparity between human and environment | extreme wide shot / establishing shot |
| Wide Shot | Clear spatial relationship between character and surroundings | Path of travel, distance between characters, spatial introduction | wide shot |
| Full Shot | Full head-to-toe body in frame | Entrances, full-body movement, relationship between character and prop | full shot / full body |
| Medium Shot | Above waist or knees depending on needed action | Dialogue, upper-limb action, relationship between two parties | medium shot; specify knee shot when knee framing is needed |
| Medium Close-Up / Half-Body | Above chest or waist with explicit crop point | Emotional shift, dialogue emphasis, hands and face together in frame | medium close-up / upper body / half body |
| Close-Up | Face or partial key object | Decisions, subtle reactions, key clues | close-up / face focus |
| Extreme Close-Up | Very small detail | Decisive detail, brief emphasis on extreme emotion | extreme close-up / macro detail |
| Over-the-Shoulder Shot | Foreground shoulder/back framing relationship with another person | Dialogue, sense of pressure, gaze ownership | over-the-shoulder shot |

Legacy tables uniformly defined medium shot as "above the knees," which different model vocabularies crop inconsistently; supplement terminology with the confirmed framing body parts rather than relying on a single English label. Extreme close-ups are not the default norm; the legacy guideline of 2–3 across an entire film is a reminder of restraint, not a quota every episode must fill.

Shot sizes can tighten from wide to close or release from close to wide. Three consecutive shots of the same size with no change in information or relationship should be inspected; maintaining identical framing for an intentional narrative reason may be kept. Cutting abruptly from an overview to a key detail can serve a reveal—do not manufacture extra shots just for "step-by-step progression."

### Angle, Point of View, and Camera Movement

Angle specifies the camera's observation position relative to the subject, whereas camera movement specifies how the camera moves over time; high-angle and low-angle shots are not movements in themselves.

| Choice | Narrative Purpose | Writing Must Specify |
|---|---|---|
| Eye-Level | Equal exchange, objective observation | Relationship between camera and character eye line |
| High-Angle | Spatial layout, being suppressed, or observing from above | Who is above and which subject is looked down upon; does not automatically assign a weak status |
| Low-Angle | Mass, imposing pressure, looking up | Observed subject and starting camera position; never alter plot power dynamics by angle alone |
| Over-the-Shoulder / Reverse | Observer and observed in dialogue | Who is in foreground, which side shoulder/back is on, far character's gaze |
| POV | What the character sees | Whose POV it is and what object is seen; never mix with external omniscient camera positions |
| Dutch Angle | Confirmed sense of instability | Purpose of tilt; never tilt every shot as decoration |
| Push In / Pull Out | Focusing discovery, tightening emotion / revealing full picture, releasing tension | Starting framing, ending framing, and speed, e.g., "full shot slowly pushing in to medium close-up" |
| Pan / Tilt | Searching, shifting gaze, showcasing space | Fixed camera turning left/right or up/down and landing point |
| Track / Follow | Following a character through space | Movement direction, whom it follows, and destination; do not confuse with zoom |
| Crane / Orbit | Revealing spatial layers, changing observation azimuth | Start/end camera positions, subject position, and whether the axis is crossed |
| Static | Letting performance or objects carry the change | Write "static," rather than substituting vague "cinematic feel" |

Only arrange movements that can be executed within the same shot. The legacy Seedance 2.0 template requires one primary camera movement per shot, which applies when converting to [Video Prompts](videoPromptCraft.md); other modes likewise must not pile push, pull, pan, and spin into a short shot without justification.

A continuous long take suits following a character through one space, continuous action, or slowly shifting the observation angle. Specify start framing, path, end framing, and new information emerging along the way. Legacy craft allowed such continuously info-updating long takes up to ~12 seconds; this is not a current model guarantee. Adopt it only when a continuous shot is confirmed and supported by the model, and never force-merge originally separate shots just to create fewer nodes.

## Space and Continuity

After clearly establishing space the first time in each scene, build a simple baseline:

~~~text
Scene / Confirmed Storyboard Version
Character A: Front-left, 3/4 front facing right, gazing at Character B; holding letter in right hand
Character B: Back-right, 3/4 front facing left, gazing at Character A; table between the two
Change Point: Shot 3, A sets down letter and takes two steps toward right side of table; Shot 4 carries forward updated positions
~~~

Positions use the nine-cell grid of left/center/right × front/mid/back: front-left, front-center, front-right, mid-left, mid-center, mid-right, back-left, back-center, back-right. Front/mid/back primarily refer to depth from the camera; height is stated separately, so "kneeling on the ground" must not automatically be equated with foreground. Write baselines and change points in the episode's text node or storyboard notes without inventing node data fields.

- Establish the interaction axis first for dialogue/confrontation. Standard shot-reverse-shot keeps left/right screen placement aligned with eye lines: the left character looks right, and the right character looks left. Never make both characters face the camera without reason just to show both front faces.
- The 180° continuity rule protects intelligible space for the audience, not a ban on character blocking. When blocking, head turns, or camera moves cross the axis, the transition must be visibly established in the confirmed storyboard; subsequent shots inherit the new baseline.
- Derive facing direction in order from explicit direction in confirmed frames, interaction target and space, and existing baseline. Over-the-shoulder foreground is normally shoulder/back while the distant figure faces the partner; when information affecting meaning is missing, form a pending proposal rather than forcing a face direction based on mood.
- Across adjacent shots, check character positions, action completion, which hand holds what, prop ownership, eye lines, and wardrobe state. If an arm is raised halfway in one shot, it cannot snap back to the side in the next shot without transition.
- Close-ups do not have to cram the entire cast in, but every in-scene character's presence must have an intelligible anchor in adjacent shots or the same clip: background, partial body, over-the-shoulder, reaction shot, or an established off-screen position. Sound can establish off-screen presence, but cannot pretend the character's visual appearance has already been seen.
- Partial backs, hands, and recognizable silhouettes also inherit the corresponding asset version. Flag ungrounded duplicate characters, lookalike clones, or missing key attendees as issues; when the plot explicitly includes twins, never apply a "no twins" rule to delete a character.
- Identity, clothing, expression, and action in a reflection must occupy the same instant as the physical subject, never treating the reflection as an added second person. Determine visible parts and correspondence from mirror/water orientation, subject posture, and camera position; water surfaces may show distortion suited to the material and ripples—never treat the legacy rule "subject faces right → all reflections face left" as a universal law of physics or apply a mechanical horizontal flip.

Clip boundaries can connect via action, emotion, gaze, or sound source. Record "previous clip actual/planned ending state → this clip starting state": action cuts carry over motion progress, while static cuts carry over the terminal state. Legacy storyboard tables advised cutting on action across clips, whereas legacy panels assumed continuous motion wouldn't span groups; this skill follows confirmed storyboard boundaries without forcibly freezing motion or inventing extra transitions. Mark ungenerated states as "planned," never claiming them as observed last frames.

Hard cuts are the default within a scene; adopt confirmed cutaways, sound bridges, dissolves, or fades only across time/space jumps or major emotional shifts. The legacy general table rule "must add a 2–3 second cutaway across scene changes" yields to the director execution rule "add only when necessary." Scene changes allow re-establishing positional baselines without force-bridging one physical action across different locations.

## Dialogue and Duration

Original dialogue lines, character completeness, and confirmed events take precedence over duration heuristics. Preserve dialogue, OS, VO, system announcements, and essential on-screen text verbatim with source attribution. Even English prompts must not translate original lines inside quotation marks. Record pure on-screen text separately with its exact wording and presentation method; the legacy habit of uniformly converting it to VO, lighting it up line by line, and adding ticking sounds is a proposable production option, never an unconfirmed conversion of silent text messages into extra voiceover or added SFX.

| Tone | Planned Speech Rate | Usage |
|---|---|---|
| Urgent, argumentative | ~4 characters/sec | Quick rough baseline from the legacy execution tier |
| Normal statement, everyday dialogue | ~3 characters/sec | Leaves room for natural articulation and sentence endings |
| Deeply emotional, sorrowful, contemplative | ~2 characters/sec | Leaves time for breathing, pauses, and reactions |
| Whispering, weak | ~2 characters/sec or slower as needed | Never erase performance by compressing speech rate |

The default SOP adopts the legacy execution tier's 4 characters/sec plus the review tier's pauses and head/tail margins; 3 and 2 characters/sec in the table above come from legacy general craft as performance-oriented options. When adopting a slower-rate plan, follow existing user requirements or first explain the impact on duration and clip count for confirmation. Never silently overwrite execution-tier defaults with general-craft options and then claim identical counts to the legacy SOP.

Calculate minimum planned duration as: `ceil(line character count ÷ adopted speech rate) + required punctuation pauses (~0.3–0.5s each) + head/tail safety margins (~1s total)`; add necessary turning margin (~0.5s) when adopting an emotional performance plan. Do not double-count identical pauses; actual language, speech rate, and user performance requirements take precedence. Dialogue rough estimation differs from the script stage's ~150 characters/minute episode-wide estimate and does not equal actual generated video runtime.

For example, a 24-character line at the default 4 characters/sec gives ~6s base, plus two clear pauses (~0.8s total) and ~1s head/tail margin, planning to ~8s; when 3 characters/sec is confirmed, it plans to ~10s. Neither plan may allocate only base reading time and clip words. If real performance or model capability cannot meet the scheduled duration, re-segment clips semantically and return to storyboard confirmation.

- Prioritize splitting continuous dialogue/VO over 20 characters across consecutive shots at semantic pauses, changing shot size or cutting to a listener's reaction shot while keeping voice attribution with the original speaker. Full dialogue may be written on the first line with clear continuation scope for subsequent shots; never make the model repeat the entire sentence in every shot.
- Semantically indivisible lines may stay in one shot, carried by scripted facial shifts, bodily progression, or justified camera movement; never invent ungrounded motion just because "something must move," and never delete words to force duration down.
- Static shots with no new information should be checked for drag around ~6 seconds; this is a legacy attention heuristic, not a ban on every non-dialogue shot over 6 seconds.
- Action density reference: 2–3s holds roughly 1 beat, 4–6s roughly 2 beats, and 7s+ roughly 3 beats. One beat may be one physical action, one primary camera move, or one short line; complex physical contact needs more time and must not be mechanically packed full simultaneously.
- Leave ~0.5s at head and tail so key lines are not clipped right as they begin. Total clip duration still obeys the lesser of this workflow's 15s cap and the current model's ceiling, verifying discrete selectable durations; the legacy general table's 8s single-shot and 12s long-take notes only help spot crowding or drag.

Divide sound into environmental sound sources and action sound sources, e.g., "wind through window cracks, cup bottom touching table." Never substitute "sad music, grand atmosphere" for specific sounds. Add no background score by default; music explicitly required by the script or user stays as a separate pending execution requirement—never delete formal plot points or real instrumental performances just to follow legacy banned-word lists.

## Review Method and Episode Landing Points

Re-read the actual script, storyboard, assets, and confirmed versions on the canvas every time, and check against four core principles:

| Core Principle | Verification Method | Issues to Pinpoint |
|---|---|---|
| R1 Real References | Match clip references one-by-one against real nodes and adopted files on the asset canvas | Fabricated IDs, misaligned reference order, unbound visible key characters/scenes |
| R2 Script Fidelity | Compare lines, events, and sequence item by item | Omitted words, altered words, omitted scenes, invented events, writing proposals as locked script |
| R3 Visible & Audible | Check frame actions, sound sources, and performance details | Unexecutable descriptions like only "very sad / heightens atmosphere" |
| R4 Accurate State | Check parent assets, current story state, and adopted versions | Using base state instead of derived state, treating two states of the same person as two people |

Also verify: scene-header cast list, clip references, seven-column table structure per shot; shot and clip duration totals; speech capacity; continuous audio for long lines; in-scene presence and action progress; whether shot size/angle serve information; whether image prompts omit key elements; and whether newly added lighting conflicts with the scene plate, ungrounded music, or altered appearance appear.

Legacy supervision documents did not audit missing base assets or eye-line axes due to legacy workflow permission and field limitations. This skill already includes base-asset and spatial knowledge: log missing assets as production dependencies and return to the corresponding stage rather than fabricating; flag explicit spatial contradictions as usual. Never delete or alter "gaze" (containing the character for light), proper nouns, original dialogue, or key plot light sources merely because a search matched the word "light" or "shadow."

Write issue reports back to the episode canvas with at least "Severity, Scene/Clip/Shot #, Actual Source Text or Reference, Impact, Candidate Revision." List issues only, merging similar minor issues; passing checks does not equal user confirmation.

- Severe: fidelity violations, invalid real references, confirmed capability incompatibilities, clearly unexecutable dialogue capacity or action relationships.
- Moderate: performance, long-line splitting, pacing, or confirmed spatial relationships affecting comprehension and needing local fixes.
- Minor: workable plans exist, though repeated shot sizes, wording, or local formatting can be improved.

When adopting the legacy A/B/C/D overview: A = 0 Severe and at most 2 Moderate; B = 0 Severe and at most 5 Moderate; C = 1–2 Severe; D = at least 3 Severe. Zero Severe with more than 5 Moderate is uncovered by the legacy table—report the scope needing handling directly rather than forcing a grade. Grades do not replace issue evidence or user decisions.

In the director stage, write emotional grounds, spatial anchors, and proposed transitions into "Director Planning"; in the storyboard stage, write shot size/angle, timing, continuity, and review conclusions into "Storyboard Table / Review Log." There is no need to create a fixed count of new knowledge nodes; update the corresponding existing notes for the episode.

## Legacy Basis and Migration

Based on v1.1.8 (cd3e7c4): `production_skills/storyboard_table_techniques.md`, `production_skills/storyboard_prompt_techniques.md`, `production_execution_director_plan.md`, `production_execution_storyboard_table.md`, `production_execution_storyboard_panel.md`, and `production_agent_supervision.md`. Executable craft is preserved while adopting the later "Scene → Clip → Shot" structure; single-read rules, no-re-read bans, XML output, and supervision permission exceptions are not migrated to the current canvas workflow.
