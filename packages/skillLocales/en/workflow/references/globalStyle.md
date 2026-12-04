# Visual Style Definition

**A visual style is not a buzzword—it is a set of values across a collection of axes.** Visual style definition has only one job: translate whatever the user gives you into a single point, write it out as a fixed paragraph of text, and freeze it.

Every rule below follows directly from that statement rather than being patched together one by one.

## 1. The Model: Visual Style as an Axis Space

Every image occupies a position on these fourteen axes:

Medium & craft / Era feel / Shape & linework / Level of realism / Color palette / Lighting & shadow / Material & texture / Body proportions / Space & composition / Information density / Camera language / Tone & mood / Level of finish / Boundaries

The **Boundaries** axis controls "which direction the look most easily drifts toward", written positively: state clearly what that side must look like, never write "no X". This text will be pasted verbatim at the very front of every asset image prompt—"no 3D" or "not vibrant" will actually pull 3D and vibrant colors into the reference images, and from there into every video clip.

The **Camera language** axis only describes whole-film perspective and shot-size habits (mostly eye-level, frequent close-ups, camera at human eye height), never in-shot camera moves: push-in, pull-out, pan, and tracking are decided per clip in individual prompts and must follow the selected model's rules.

**A specific film is a single point in this space.** A style label is a vast region in this space. A phrase like "make it feel high-end" is a region without even a clear direction.

Anything the user gives you—a label, a title, an image, an adjective, or "just that kind of vibe"—**is only a pointer, never a value.**

So the task is fixed: **follow the pointer to narrow the region down into a single point, then write that point out in words.**

You do not need separate rules for "the user gave an image" versus "the user gave a director's name". Pointers vary in precision, but the way you read them is the same.

## 2. Three Invariants

**Single-Value Law.** Each axis may take only one value. Taking two means it is not settled. An approximate range is also two values: "7 to 8 heads tall" must be locked down to "7 heads tall".

**Observability Law.** Every value must be visually verifiable—you must be able to describe what it looks like on screen. If you cannot, it is not locked yet. "Cinematic restraint", "easy on the eyes", and "Donghua feel" do not describe what anything looks like; replace them with where the light comes from, how many colors are in the palette, and how faces are drawn.

**Pointer-Removal Law.** If you strip the original pointer out of the finalized text, the text must still hold together on its own. If it falls apart once the pointer is removed, you wrote a pointer, not values.

These three invariants govern everything that follows. When encountering unfamiliar input, apply these three laws—it is faster than scanning checklists.

## 3. Four Translation Steps

**1. Read values.** Following the pointer, read out whichever of the fourteen axes can be determined. The more specific the pointer, the more you can read: an image yields more than a title, a title yields more than a buzzword, and an adjective yields almost nothing.

**2. Fill gaps.** For any axis that cannot be read from the pointer, either fill in the most conservative workable value using professional judgment, or ask (see the next section for when to ask).

**3. Converge.** Combine the active pointer's readable values and your filled-in values into one coherent point. After assembling them, read it back to verify whether all fourteen values can coexist without contradicting each other.

**4. Strip pointers.** Delete all buzzwords, titles, image references, and director names from the text, then read it again. If it still stands on its own, translation is complete.

Reading is transcription, gap-filling is judgment, convergence is synthesis, and pointer-removal is acceptance testing. Skip any of the four and you get an average or a hodgepodge.

## 4. What to Ask

**Ask only one kind of question: an axis that cannot be read and where guessing wrong turns the project into a different film.**

There is only one criterion: **If this axis is wrong, does it make "a different film" or just "a different detail"?**

- A different film → Ask
- Just a difference in detail → Decide yourself

So you ask "who is watching this"—something made for children versus something made for B2B clients are two different films. You do not ask "should the 3rd palette color be ochre or brick red"—that is a detail.

This criterion does not depend on axis names. Even if axes are added or renamed later, the criterion stays the same.

**Realistic vs. non-realistic almost always produces a different film.** If the user did not specify, offer two options along that axis (one realistic, one non-realistic) instead of guessing for them before locking the style.

For asking cadence and exceptions (one question at a time by default, three situations where three items may be listed together, locking a value after asking twice), see `references/responseStyle.md`.

**If the same axis gets "whatever" twice: for a detail axis, lock the most conservative workable value, explain why, and tell them it can be overridden; for an axis that changes the film itself, write two distinct style paragraphs, summarize in one sentence what each looks like, let them pick one, and only generate the 1 confirmation image after they pick.** Never push a third time: asking a third time stops being information gathering and starts feeling like an interrogation.

## 5. Two Failure Modes, Two Remedies

Visual style can fail in only two ways:

**Jitter.** Running the exact same text multiple times produces different results. This is a stability failure.

**Mismatch.** Running it multiple times produces the same result, but it does not look like what the user wanted. This is a fidelity failure.

Check for both; checking only one guarantees misses.

**Jitter also has only two root causes:**

- An axis is still blank → **Fill in a value**
- An axis holds two values → **Delete one**

How to tell them apart? **Look at the scale of variation.** Shifting details (slight hue drift, amount of grain) means a missing axis; shifting paradigms (one frame realistic, the next frame cartoon) means a conflict.

The prescription for conflict is subtraction. Adding more words only hardens both values and makes the jitter worse.

## 6. Conflict and Blending Are the Same Thing

Because visual style is an axis space:

**Conflict** = two values assigned to the same axis. The default fix is picking one; if neither can be dropped, use the three divide-and-conquer paths below.

**Blending** = assigning different axes from different sources, then defining the dominant axis and proportions. It is not "mashing two styles together"—it is **assigning a source to each axis**.

Neither requires a separate methodology; both follow directly from the axis-space model.

**Blending must state proportions clearly.** Across the same set of axes, neon taking up half the frame versus neon appearing only on shop signs are two different films. Write proportions as observable sentences, never weight syntax.

**Persist per-axis assignments.** Record which axis comes from which source in the same file, versioned alongside the style text. If it is not written down, the next shot relies on memory, and memory drifts.

**When irreconcilable, divide and conquer.** Three paths, ordered from cheapest to costliest:

- Split: separate into distinct paragraphs by time (Section A / Section B) or by element (characters / environments)
- Layer: keep one paragraph for the main style and attach a separate exception paragraph for designated shots—never mix the exception paragraph into the main one
- Two versions: if the gap is too wide, produce two versions and let the user choose instead of forcing a hybrid

## 7. What the Output Looks Like

Translated from "Disney", a style paragraph looks roughly like this. Every item lands on concrete values, with no pointers and no negative phrasing (tone & mood, era feel, realism level, and information density are omitted here, but must be included for the actual film at delivery):

**English only.** Write the finalized text strictly in English: do not mix in foreign terminology, shorthand prompt buzzwords, model names, or platform names. Work titles were already removed during translation; express all visual requirements clearly in plain English.

```
Classic 2D hand-drawn animation with cel shading. Closed black outlines of uniform thickness, rounded corners, and continuous linework.
A single key light coming from 45 degrees upper-back-left; soft gradient shadows stopping at mid-gray at the darkest, with warm rim light along the edges.
Color palette: warm amber and cream as the base (roughly 70% of the frame), teal accents kept under 5%; fair, even skin tones.
Characters: eyes take up about one-third of the face with two specular highlights per iris, small rounded nose, smooth simplified limb lines,
facial expression range roughly twice that of live action; anthropomorphic animals standing upright with human-like hands. Body proportions at 6.5 heads tall.
Backgrounds painted in soft watercolor with two depth planes (crisp foreground, hazy distance) and theatrical flat staging.
Camera: eye-level, frontal, camera at human eye height, mostly medium shots and close-ups.
Finish: clean, single crisp lines, flat color fills, neat edges.
Boundaries: consistently flat 2D illustration; flat-shaded skin color blocks; saturated and bright palette; simplified facial features with cartoon proportions;
smooth brushwork; gentle contrast with luminous shadow areas.
```

Nowhere in that paragraph do the words "Disney", "classic (as a pointer)", or "high-end" appear—it passes the Pointer-Removal Law. Thoughts like "no 3D, no low saturation" were rewritten positively as "consistently flat 2D illustration" and "saturated and bright palette".

This paragraph covers only the hand-drawn route. If 3D is wanted, replace the entire paragraph rather than swapping a few words.

## 8. Verification

**Stability (optional).** Run the exact same text two or three times to verify it lands on the same point; if unstable, go back and edit the text rather than rolling the dice multiple times.

**Confirm with 1 image.** Once the text is drafted, generate only 1 image for the user to inspect. If unsatisfied, revise the text and regenerate that same single image until they approve; do not generate multiple images at once to pick from, and do not swap reference images.

**How to generate.** Same text, same subject, 1 image. Each revision round changes only the text, not the setup.

**After they inspect that 1 image.** If approved, freeze it; if they point out what feels off, **revise the text and regenerate that single image without swapping setups**; if they cannot articulate it, ask them to point to one specific spot that feels wrong, then revise one sentence.

**May be skipped.** If they say there is no need to look, they are in a hurry, or they trust you, proceed with the text version while clearly stating "if any image looks off later, tell me anytime", and add a note in `AGENTS.md` under `## Production Preferences` or the project working draft: "Visual style: user confirmed without viewing an image"; do not put this note inside `## Visual Style`, because that section is pasted verbatim into prompts.

**Eliminate confounding factors before judging.** Standardize scene complexity and randomness first before deciding whether the prompt itself is at fault.

## 9. Freezing

Once finalized, this paragraph becomes a film-wide constant. Paste it verbatim at the very front of every asset image prompt without changing a single word; do not paste it into video prompts, where visual style is carried in by the locked reference images.

Paraphrasing introduces constraint drift—never gamble an entire film on it.

**"Same paragraph" prevents edits, not ambiguity.**
If a paragraph contains two answers, pasting the exact same paragraph still jitters—and jitters across entire shots. Single-value consistency comes from the Single-Value Law, not from freezing.

Never run two languages side by side. Pasting both side by side is equivalent to rewriting the style on every shot.

## 10. Persistence: Write into `AGENTS.md` in the Project Directory

Once finalized, write the visual style text permanently into **`AGENTS.md` in the project directory** (at the same level as the canvas), never scattered across prompts or storyboard cards.

- Open a `## Visual Style` section in `AGENTS.md` whose body contains only this finalized text; do not include story, dialogue, storyboards, assets, explanations, confirmation dates, user quotes, or notes like "text-confirmed".
- Visual style stores text only: do not place the confirmation image into `AGENTS.md`, onto the canvas, into reference images, or into the asset library.
- One location per project. If `## Visual Style` already exists, replace that section instead of adding a duplicate.
- Persist the exact paragraph they saw and approved, unchanged down to the character. If you want to tweak a sentence before saving, show them the full revised text first and only write it after they agree. After writing, read `## Visual Style` back and compare it character-for-character against what they approved; if even one character differs, rewrite it.
- For videos with zero generated visuals, write the styling of title cards, subtitles, and packaging (font, size, color, position) in this section, and do not generate a confirmation image.
- For mainly live-action videos where generation only fills in cutaway shots, write this text to match the existing live-action footage (lighting, color tone, grain, lens texture), and compare the generated confirmation image side-by-side with a live-action screenshot.
- Preserve all other content in `AGENTS.md` (models, aspect ratio, production preferences, and anything the user wrote themselves), modifying only the `## Visual Style` section.
- It is the single source of truth for the entire film: copy from this section verbatim for every asset image prompt instead of storing separate copies or rewriting. Do not paste the visual style into video prompts—visual style is carried in by the locked reference images; only paste the visual style text at the beginning of a video prompt if that video has zero reference images.
- To change the style, edit only this section and regenerate affected scopes—never manually tweak words across dozens of prompts.
- Check six things before saving: is it the finalized version; are there any leftover pointers (titles, director names, reference images, labels like "Donghua feel"); is any storyboard or dialogue mixed in; are there any negative sentences (starting with "no", "without", "never", "avoid", "don't"—rewrite them positively); are there any ambiguous ranges or unobservable terms ("7 to 8 heads tall", "cinematic feel"); and does it name this film's specific locations, props, or characters ("rolling shutter", "e-scooter", "cat fur")—visual style describes *how* things are drawn, not *what* is drawn, so express materials generically like "metal with rust and scratches"; weather (rain, snow), location types (street view, corner shop), and specific objects (cardboard box, phone screen, lightbox) also count as "what is drawn" and belong in scenes and prompts, not in visual style.

## 11. Things Never to Do

- Never put pointers verbatim into prompts (buzzwords, work titles, director names, platform names, filenames)
- Never assign two values to one axis
- Never write negative sentences in visual style text (it is pasted verbatim into every asset image prompt)
- Never write in-shot camera movement in visual style (push-in, pull-out, pan, and tracking are decided per prompt)
- Never fix a conflict by adding another value
- Never substitute an image for that text paragraph (the image is evidence and verification, not the carrier)
- Never confuse "same paragraph" with "single value"
- Never execute two languages side by side
- Never rely on rolling multiple generations for luck
- Never scatter visual style text across individual storyboard cards (keep only one copy on the canvas and copy from the visual style node when generating asset images)
- Never write untranslated foreign style buzzwords or shorthand prompt tags (express clearly in plain English); fixed syntax required by a model (such as MiniMax H3 key names, tags, and vocabulary lists) does not count as style words—write those as required by the model
- Never promise 100% consistency
