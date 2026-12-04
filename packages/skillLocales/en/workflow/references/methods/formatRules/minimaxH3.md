# MiniMax H3 Prompt Structure

Format and usage for MiniMax H3 video prompts. H3 reads the prompt sequentially as a single timeline, generating audio and visuals in the same pass. Always write emotions as body parts, sequence, and degree—never use abstract emotion words.

**Exception to the "prompt in target language" rule**: Key names, shot markers, tags, fixed vocabulary, and fixed phrases are the model's fixed syntax and must remain verbatim in English—do not translate them, alter casing, or invent new terms. Write narrative descriptions inside key values in English.

## I. When to Choose H3

The difference between the two formats lies in their structural carrier: H3 uses "keys + one continuous timeline", whereas Seedance uses "blocks + layered positions". Use only one format per clip.

| Need | Choose |
|---|---|
| One-pass audio-visual generation, lip-sync, multilingual dialogue | H3 |
| Per-reference retention levels (`fully_preserved` / `partially_preserved` / motion transfer only) | H3 Six-Key |
| Single-clip duration or reference count exceeds H3 limits | Seedance |
| Detailed spatial geography, lighting contract, per-material physics, and grouped locks | Seedance |

Switching formats mid-way inevitably loses information; acknowledge the trade-offs before converting:

| Direction | What Is Lost | Mitigation |
|---|---|---|
| H3 → Seedance | Four retention levels have no direct equivalent | State in per-reference responsibility sentences: "Provides only X; everything else is specified by the prompt" |
| H3 → Seedance | Speaker binding, closing action, lip-lock sentence | Place inside Seedance's Dialogue conditional block |
| Seedance → H3 | Positive locks, per-material physics, lighting contract, spatial geography | Condense into prose and minimal negations; precision will inevitably drop |
| Seedance → H3 | Six cut types, shared reference numbering | Convert to `[Shot N] At MM:SS.mmm`; switch to the four tag sets: Subject / Picture / Video / Audio |

## II. Capacity (Time-Sensitive)

Work from these baseline values; if the user or platform UI provides different numbers, use the new ones.

| Item | Baseline Value |
|---|---|
| Duration | 4–15 whole seconds |
| Resolution | 768P or 2K |
| Frame rate | 24fps |
| Audio | Generated in the same pass as visuals; supports Chinese, English, French, German, Italian, Japanese, Korean, Portuguese, Russian, Spanish, Arabic |
| Aspect ratio | `adaptive`, `21:9`, `16:9`, `4:3`, `1:1`, `3:4`, `9:16`; pure text-to-video must specify a concrete ratio |
| Reference limits | 9 images / 3 videos / 3 audio files, max 12 files total per generation; audio cannot be the sole reference |
| Mode exclusions | Single-image anchoring and "reusable subjects" are mutually exclusive; first-and-last dual-frame anchoring uses only two images |
| Prompt limit | 7,000 characters |
| Parameter surface | No seed, negative prompt, or guidance; write negations as prose (see Section IX); node parameters do not go into the prompt body |

## III. Key Structure

Key order is fixed. The difference between Three-Key and Six-Key is not level of detail, but **whether reference relationships exist**.

**Three-Key** (no reusable subjects across shots):

```
integrated_multimodal_description: {shot-by-shot timeline; speaker (S1) and <d>[language] dialogue</d>; shot-synced sounds are also written here}
overall_soundscape: {ambient sound, action foley, non-verbal human vocals; audio reference relationships}
non_diegetic_music: {instruments, tempo, dynamic shifts; or N/A}
```

**Six-Key** (upgrade if any of the following applies): the same character, scene, or prop is reused across shots; motion transfer is needed; audio copying or referencing is needed; task type must be declared in `summary`; retention levels must be specified per reference.

```
subject_definitions:
<Subject 1> {content}, from <Picture 1>, preserving {specific features}.
<Video 1> serves {editing / continuation / structural role} (if applicable).
<Audio 1> provides copy or reference for <Subject 1> (S1) (if applicable).

summary:
{task type tag + primary reference relationships, one paragraph}

retention_analysis:
{how each reference is preserved}

detailed_description:
{written shot by shot in playback order, with reference tags inlined where they take effect}

overall_soundscape:
{ambient sound, action foley, non-verbal human vocals; audio reference relationships}

non_diegetic_music:
{relationship between score and reference audio; or N/A}
```

Keep all six keys; delete unused `<Video N>` / `<Audio N>` lines; write `N/A` when there is no score. Do not write `summary` and `retention_analysis` as visual scene descriptions, or the body turns into a spec sheet and eats into the character budget.

## IV. Shot Markers

| Position | Format |
|---|---|
| First shot | `[Shot 1]`, without timestamp |
| Each subsequent shot | `[Shot N] At MM:SS.mmm` |
| Timestamps | Strictly increasing, not exceeding total duration |

Missing or non-increasing timestamps turn the output into a slideshow. Express distance changes via camera movement first rather than hard-cutting to a new shot.

## V. Inline Tags

| Tag | Semantics |
|---|---|
| `<Subject N>` | Reusable content extracted from assets: person, object, scene, outfit, prop, UI, style, motion, effect |
| `<Picture N>` | Image itself acting as first frame, last frame, keyframe, composition anchor, or storyboard plan |
| `<Video N>` | Source video being edited/continued, or providing camera, pacing, timing structure, or motion transfer |
| `<Audio N>` | Audio being used: copied, or referenced for timbre, music, or beat |

- When an image is only used to define a character, product, scene, or outfit, write it inside `<Subject N>`'s definition rather than listing `<Picture N>` separately; list `<Picture N>` separately only when the image itself anchors a frame.
- One `<Subject N>` can reference images, video, and audio simultaneously.
- Use bare `Image 1` / `Video 1` inside fixed phrases; use `<Picture N>` / `<Video N>` everywhere else.

## VI. Dialogue and Lip-Sync

| Form | Format |
|---|---|
| Solo dialogue | `(S1): <d>[Language] {exact line}</d>` |
| Simultaneous speech | `(S1,S2): <d>[Language] {exact line}</d>` |
| Off-screen voice | Declare off-screen; visible characters in frame keep lips closed |
| Cross-shot continuation | `<scenetrans>` |
| Mid-line cut-off | `<cutoff>` |
| No dialogue | Explicitly write "No dialogue, lips remain closed throughout" |
| On-screen text | Quote verbatim in English double quotes: `reads "{exact text}"` |

Number speakers in order of first vocalization—`(S1)`, `(S2)`—and reuse the same number for the same person in subsequent shots; write identity, tone, and actions outside the tags.

**Get lip-sync right at the generation layer; never leave it for post-production**:

1. At most one sentence of dialogue inside `<d>` per shot; split long lines across shots—long lines are the #1 trigger of lip-sync drift.
2. Follow dialogue with a closing action (turning head, setting down cup, lowering gaze) and specify lips closing; otherwise the mouth keeps moving after finishing.
3. Keep dialogue shots at medium close-up or tighter; never gamble on lip-sync when the subject is too small.
4. Describe voice tone and pacing (speaking low and slowly); keep the same character's timbre description word-for-word identical across shots.
5. When using an audio reference, trim it to the target clip, leave brief silence at the start and end, and match its length to the video.
6. All spoken lines must go inside `<d>`; lines left outside quotation/tags render as voice-over with an unmoving mouth.

## VII. Fixed Vocabulary

**Task types** (for `summary`, combinable with `+`): `keyframe completion` / `reference generation` / `video editing` / `video continuation` / `audio reuse` / `audio reference`

**Retention terms** (for `retention_analysis`):

- Visual: `fully_preserved` (list specific unchanged features) / `partially_preserved` (state which part changed) / `attribute_transfer` / `weak_reference` (category similarity only)
- Audio: `fully_copy` / `partially_copy` / `reference` / `weak_reference`

**Camera movement**:

| Type | Term |
|---|---|
| Zoom | Zoom In / Zoom Out |
| Depth | Push In / Pull Out |
| Lateral | Truck Left / Truck Right |
| Vertical | Pedestal Up / Pedestal Down |
| Pan/Tilt | Pan Left / Pan Right / Tilt Up / Tilt Down |
| Orbit | Arc Shot |
| Follow | Tracking Shot |
| Subjective | POV |
| Roll | Roll Clockwise / Roll Counterclockwise |
| Shake | Shake Slightly / Shake Strongly |
| Static | Static Shot |

Place modifiers after the camera movement term: amplitude `with small amplitude` / `with large amplitude`, speed `at slow speed` / `at fast speed` (omit medium). Write camera movement as sentences, not bracketed directives. To lock the frame, you must write `Static Shot`.

## VIII. Fixed Phrases

Use verbatim without adding or removing words. Each alignment sentence occupies its own line, placed before the body keys.

```
Single-image anchor (first frame):
For the target video, at 0.00 seconds, <Picture 1> from [Shot 1] is fully referenced.

Dual-image anchor (first frame + last frame):
Picture 1 from [Shot 1] aligns to 0.00 seconds; Picture 2 from the actual final [Shot N] aligns to the exact S.SS-second end time.

Single-image anchor (last frame only):
<Picture 1> from the actual final [Shot N] aligns to the exact S.SS-second end time.

Mid-clip frame anchor:
At {MM:SS.mmm}, the composition aligns to <Picture N>.

Motion transfer:
Use Image 1 for the subject's appearance and identity.
Use Video 1 for the body movement only.
The subject from Image 1 performs the same movement as Video 1,
in a plain studio with soft even lighting, full body in frame.
```

When there is no image anchor, omit the alignment line and start the body directly with `integrated_multimodal_description:`. Write the motion-transfer retention statement into `retention_analysis`: `The body movement, rhythm, and blocking of Video 1 are attribute_transfer to <Subject 1>, preserving performance timing without copying the visuals.`

## IX. Negations and Reference Capability Boundaries

**There is no negative prompt; prose negation is the only negative control**, written at the end of `detailed_description` or on its own line. Three categories must be locked:

- **Items mentioned in dialogue do not equal items in frame**: if dialogue says "I remember that gun", no gun should appear in the frame.
- **If no score is wanted, explicitly write "No non-diegetic music"**; if score is wanted, specify instruments, tempo, and dynamics—never write `N/A` at the same time.
- **Put unwanted characters or crowds in a separate statement.**

Ask yourself item by item: what is the model most likely to over-draw, omit, which prop might move, which outfit might change? Writing "no weird things" gives the model nothing concrete to lock.

**Motion transfer is semantic following, not skeletal locking**: specify `body movement only` in the transfer phrase; use `attribute_transfer` in `retention_analysis` and state "without copying visuals"; specify for each action who does what, amplitude, speed, and ending state; add mid-clip frame anchors for rotations or complex camera moves; when multiple characters share the frame, give each person an independent action sentence. Writing only "reference the video's motion" drags appearance along with it; writing `fully_preserved` in retention copies the entire source clip.

**Write camera placement as spatial relationships**: where the camera is, which direction it shoots, which way the subject faces, and what the background is—write at least two of the four. Background is the anchor that verifies camera placement; when camera angle changes, background description must change with it; shot/reverse-shot pairs have opposite directions and paired camera sides (A shot from behind right shoulder toward B, then B shot from behind left shoulder toward A). Writing only "over-the-shoulder shot" yields random height and facing.

## X. Troubleshooting Failures

Match each failure to one row below and fix only that row's root cause.

| Symptom | Root Cause | Fix |
|---|---|---|
| Wrong motion or scrambled sequence | Not written chronologically; multiple main changes in one shot | Write shot by shot, beat by beat; one main change plus ending state per shot |
| Stiff expression, statue-like | Emotions not physicalized; non-speaking characters given no instruction | Add gaze, eyelids, mouth corners, breathing, hands |
| Random mouth movement or drift | Silent shots lacked lip-lock, speaker unbound, long line unsplit, or no closing beat after dialogue | Apply all six lip-sync rules in Section VI |
| Voice becomes VO, mouth stays shut | Dialogue not placed inside `<d>` | Put dialogue inside `<d>` |
| Character drift or outfit swap | Retention did not list specific features; outfit state undeclared | Complete `<Subject N>` definition and preserved features; change description if outfit changes |
| Chaotic cuts, slideshow effect | Missing or non-increasing timestamps | Strictly increasing timestamps; express distance changes via camera movement |
| Intended static frame moves | `Static Shot` omitted | Add `Static Shot` |
| Wrong music | Score described with abstract words, or audio keys contradict each other | Specify instruments, tempo, dynamics, or `N/A` |
| Background flips | Orbiting camera given only a single background reference | Add mid-clip frame anchor |

One-line final check: mentally play through every shot—for each one, you should be able to see the image, hear the sound, and know how the camera moves.

## XI. Submission Self-Check

Check every item before delivering each prompt. Report the results in your reply, one item per line, stating evidence for each (e.g., "Reference numbering: 1–3 consecutive in this clip, definitions match body"); write "Unchecked" for anything uncertain—never write a vague "All passed", and never merge into a single paragraph; do not paste into the prompt body.

- [ ] Full prompt text has already been saved: in a shot-card text node on the canvas or a working draft file in the project directory—not left only in conversation
- [ ] When multiple prompts are written in one file, each is complete and standalone: never write "same as previous clip"
- [ ] No art style text is pasted or restated inside the description (reference images already carry the style); only when this clip has zero reference images, place the art style text at the start of the first description key (`integrated_multimodal_description` for Three-Key, `detailed_description` for Six-Key), matching `## Art Style` in `AGENTS.md` word-for-word
- [ ] Key names, tags, and fixed vocabulary follow this document in English, and key order is unchanged
- [ ] Negations appear only as prose at the end of the description; the rest of the body states positive conditions
- [ ] Cross-check opening state against first beat shot by shot: actions already completed in the opening state are not performed again in the description; character positions and facing directions (face, torso, vehicle front) stay consistent throughout
- [ ] Perform only actions within this clip's storyboard scope: do not repeat actions finished in the previous clip, and do not jump ahead to the next clip's actions
- [ ] Verify by which side the camera is on: characters facing away from the camera do not show their face, so do not describe facial lighting or expression; people and animals present in the previous clip are either in frame or explicitly accounted for; one hand holds at most one object at a time
- [ ] Timestamps strictly increase across shots, and shot durations sum to this clip's duration; clip duration is an integer number of seconds within the single-generation limit
- [ ] All dialogue goes inside `<d>`, matching the script word-for-word; at most one sentence inside `<d>` per shot; shots without dialogue explicitly state lips remain closed
- [ ] Every line of dialogue fits its time window: Chinese character count ÷ time-window seconds does not exceed 5 (or approx. 2.5–3 words/sec in English); calculate line by line and write into the self-check—split shots or extend duration if exceeded
- [ ] `<Subject N>` and `<Picture N>` are numbered consecutively starting from 1, matching between definitions and body; references without generated images yet are written as `"Pending: {asset name}"` rather than treated as already bound
