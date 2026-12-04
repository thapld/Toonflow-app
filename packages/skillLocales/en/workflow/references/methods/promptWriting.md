# Prompt Writing

Sentence-level rules that apply to any generation prompt written in S4 (video, asset images). How blocks are ordered and how tags are formatted follow the rules of the model in use and are not covered here.

## 1. Two Ingredients: Executable Verbs and Measurable Facts

Put only two ingredients in a sentence. Adjectives and nested clauses get averaged out by the model.

- **Use visible verbs**: stand, face, look, hold, walk, raise, touch, lean in, breathe, drip, fall, slide, press, turn, open, close, enter, lean against.
- **Use verifiable units for position and quantity**: within 1 meter, left third of the frame, foreground / midground / background, hip height, eye level, 0:03, one step, two people, three visible people.
- **One action per sentence**; three actions in one sentence come out each half-done.
- **Turn psychology into visible behavior**: write "she looks away from him, jaw clenched," not "she is very angry."
- **State each piece of information only once**; if two facts cancel each other out (a character has both their back to the door and faces the door), the model can only pick one.
- Do not add "cinematic, atmospheric, high-end, blockbuster quality"—they only make the image blurrier. If you want texture, specify concrete lighting, material, and grain.

**Flesh out thin sentences using five items**: concrete nouns, measurable values, micro-events, material behavior, and audio-visual timing; hit at least three per block. Adding only modifiers makes the sentence longer without adding information.

## 2. Constants: Pin Once, Paste Verbatim

Constants = text that must be word-for-word identical across two or more prompts: art-style text, appearance descriptions, spatial maps, lighting contracts, voice timbres, and standard lock sentences. Writing rules:

- **Each constant appears only once within the same prompt**; when reused across shots or clips, the copy must match the master word-for-word.
- Do not write synonymous variants: mixing "matches the reference completely," "highly faithful to reference," and "consistent with reference" causes the model to resample on the new phrasing each time, and by the second shot the face changes.
- Art-style text goes only into asset-image prompts, copied verbatim from `AGENTS.md`—never rewritten or recalled from memory; do not paste art-style text into video prompts, as style is carried in by the already-locked reference images (paste it only on a clip that has no reference images at all).
- Constants are functional, not magic spells: identity can be locked with a fixed lock sentence or with a role statement per reference ("provides this face only, not camera placement"). Either works, as long as the function is not left empty.

## 3. Context Isolation: Every Prompt Is a Sealed File

The model has no prior context. If a single word pointing to previous context appears in the prompt, it pulls in the people, objects, and location from that earlier shot as well.

- Never include in the body text: **previously, again, same as before, continue, picking up from the previous shot, same as above, as mentioned earlier**. To carry continuity, write out the required state in full.
- Attach only references that appear in this shot; every cited reference must appear in this shot; each reference may appear only once in the list (duplicates cause generation to refuse to start).
- Keep scene numbers, episode numbers, script headers, and revision notes in working documents, never in the prompt body; if editorial notes leak into the body, the model will draw them into the frame.
- Write the full opening state in every prompt: at second 0, where everyone is, which way they face, and what is in their hands.

## 4. Write Positive States

**Do not write negative main clauses in descriptive body text.** Negative sentences do not tell the model what to do, and the named concept still gets retrieved—"no background music" goes looking for music, "no CG feel" brings CG in. Write "what should be seen":

| Don't write | Write instead |
|---|---|
| No background music | Diegetic sound only: wind, breathing, soles crunching on gravel. |
| No flat lighting | Single hard light cutting diagonally from the left; sharp shadow edges, no fill light in the dark areas. |
| Camera doesn't move | Camera stays locked in place, with only slight handheld micro-shake. |
| No subtitles | Image fills the entire frame; image content only. |
| No slow motion | Real-time speed; actions happen at their natural pace. |
| No extra fingers | Only two hands in the frame, both belonging to the same person, extending from the same pair of cuffs. |
| No zoom | Framing tightens only through physical forward camera movement. |
| No CG feel | Live-action photographic texture: real materials, real wear and tear. |
| No lens flare | Every light source stays small and contained within its own bounds. |
| No cuts/editing | One continuous shot at real-time speed. |
| No tears | Dry eye surface, matte sclera. |
| No modern objects | Every object predates the mid-1990s: plain wood, brass, aged paint. |

For countable items, lock the exact count with a positive statement: "Only two people in the frame," "Only one door."

## 5. Negatives: Three Forms, Divided by Track

Rewrite into positive sentences first; only what cannot be rewritten goes into negatives. Three forms—**use only one form per clip**:

| Form | When to use | How to write |
|---|---|---|
| No block (default) | The vast majority of shots | Write everything as positive statements and quantity declarations |
| Local lock | Positive statement already exists; patching one known failure | Place the negative sentence right after its positive sentence, e.g., "Camera locked. No pan, no push-in, no zoom." |
| Named negative block | The same symptom repeats across 3+ shots, or risks can be explicitly enumerated (counts, body parts, light sources, text) | Put in a separate block at the very end of the prompt, phrases separated by "·", listing only issues that actually occurred in this project |

- **The prerequisite for opening a negative block is "the same symptom repeats across three or more shots."** Issues that appear in only one shot should be fixed by rewriting into positive statements; dumping dozens of generic bans up front makes the model read only the final screenful.
- **Divide by track**: avoid negatives in video body text whenever possible; asset images and image edits may call out bans explicitly ("do not alter face, do not smooth skin"). Having two policies in the same project is normal.
- Fixed lighting failures (flat light, beauty fill, studio key light, plastic speculars) go only in the constraint slot, never in descriptive lighting body text.
- When a model has no separate negative parameter (such as MiniMax H3), write negatives as prose at the end of the description.

## 6. Trigger-Prone Words

These words carry their own bias inside the model; replace them before writing:

| Don't write | What the model will do | Write instead |
|---|---|---|
| Soft, softly, gently (in any block, including sound) | Soft light, soft focus, soft shadows | Low, light, small, faint |
| Glow, halo, starburst, light streaks | Adds bloom and lens flare | Rim light, specular point, sharp edge |
| Light beam, god rays, Tyndall effect | Volumetric light shafts | Hard side light cutting through floating dust |
| Tears, watery glint, moist eyes | Face covered in tears or sparkling eyes | Dry eye surface, matte sclera (if crying is actually needed, specify exact tear location and count) |
| Aim, crosshair, line of sight (in the same sentence as eyes) | Grows optical scopes on the eyes | Pointing along the top edge of the barrel |
| Violent shake, steep tilt, staring dead at | Out-of-control jitter or exaggerated acting | Give numbers: "Frame permanently tilted 6°, held until the final frame" |
| Illustration, anime, game CG, 3D, impasto (in live-action) | Pushes toward illustrative texture | Live-action photograph, real materials, real wear and tear |
| Photo studio, softbox, rim/contour light (in live-action) | Draws studio gear and edge glow into frame | Neutral gray background, diffused directional light |
| Fade in/out, dissolve, cross-fade, transition effect | Adds transitions | Hard cut |
| Color names (in black-and-white films) | Introduces color tinting | Neutral black, bleached highlights |
| A Chinese sentence with a full English sentence mixed in | Language confusion | Keep only fixed English syntax required by the model; write the rest in a single language |

## 7. Length

Length depends on whether all required information items are present, not on hitting a word count:

- Image prompts are short: one asset, one goal, around 150–300 Chinese characters (roughly 100–200 English words). Writing longer dilutes instructions.
- Video prompts are long: space, light, performance, and sound all must be written in. For a 30-second multi-shot clip in Chinese, 3,000–5,000 characters (roughly 1,800–3,000 English words) is typical; for a single-shot clip, 2,000–3,000 characters (roughly 1,200–1,800 English words) is typical. Anything noticeably shorter usually means one of the blocks was reduced to a single line.
- Methodologically there is no upper cap, but if the platform enforces a prompt length limit, follow the platform limit and verify before starting; if over limit, trim optional details first—never cut opening state, action, or lighting. Do not pad: matching English word counts when writing Chinese (or vice versa) only stuffs adjectives in while information items remain missing.
- If a model has a hard character limit (such as MiniMax H3), follow the model's limit.
- Write the action timeline as one full paragraph per shot (typically 200–400 Chinese characters / ~130–260 English words): lock camera placement and framing at the start of the paragraph, include 2–5 visible micro-events inside, and put cut points on their own line. Do not split sentence-by-sentence by time slice, or it turns into a checklist where "actions happen, camera drifts, light stays static."

Leave only one line for quality sign-off, and never let it substitute for camera, lighting, and physics description: "Image sharp and clear, natural color, stable frame."

## 8. Pre-Delivery Scan

- [ ] Art-style text in asset-image prompts is copied verbatim from `AGENTS.md`; video prompts have no art-style text pasted (except clips with zero reference images)
- [ ] Every constant appears only once and matches the master word-for-word
- [ ] No cross-context words (previously, again, picking up from previous shot, same as above)
- [ ] Descriptive body has no negative main clauses; only one negative form is used
- [ ] None of the trigger-prone words from Section 6 are present
- [ ] Every reference appears in this shot and is listed only once
- [ ] Cut points use absolute seconds; no "then" or "next"
- [ ] Numbers, positions, and distances are all verifiable in the finished video
