# Lighting and Color

Shared lighting and color methodology across assets and shots: how color splits into layers, where light comes from, how to write it into prompts, and how to prevent cross-shot jumps.

The frozen art-style text in the project `AGENTS.md` governs "what this film looks like"; this document governs "how light and color land within this shot inside that style," without altering the art style.

## 1. Keep Three Layers Separate: Intrinsic Color, Incident Light, Color Grading

| Layer | Determines | Where It Lives |
|---|---|---|
| Asset Intrinsic Color & Surface | Inherent hue, texture, roughness, or translucency of clothes, hair, walls, props | Asset anchors & invariants |
| Environmental Light & Material Response | Where light originates, what it hits, light-to-shadow ratio; how one surface reflects or transmits light | Location states, shot space & lighting |
| Final Color Treatment | White balance, overall color cast, value & saturation balance, contrast, surface texture | Style text on asset sheets (carried into video via reference) + shot style block |

**Lock intrinsic color first, read the current time of day and real light sources second, and decide overall color treatment last.** A white shirt may read warm under a warm lamp, yet the asset remains white; never bake the blue cast of a night reference into a garment's intrinsic color. Post warm/cool treatment cannot invent windows out of thin air or alter a light-switch event; real lighting changes do not need to dye every outfit and skin tone the exact same color.

Within a single shot, combine all three layers into one compatible description—never submit two competing sets of lighting and grading instructions.

## 2. Write the Viewing Task First, Then Pick the Means

"Cinematic," "oppressive," and "warm" are merely directions—rewrite them as a viewing task: "first notice her clenching the envelope, then realize someone is behind the door." Story facts (time of day, weather, light-switch events, character recognition colors, spatial layout) cannot be rewritten by style words.

Decide the relationship between light/color and dramatic emotion first: reinforce the mood from underneath, use bright everyday visuals to counterpoint hidden tension (e.g., a family eating in a warm, bright kitchen while someone slips an expulsion notice into a bag under the table), stay restrained and neutral, or shift into subjective character perception. **Never slap filters on by emotion**—do not bathe a fight in red light, tint sadness blue, or shift the color grade on every line of dialogue in the same scene. Then pick tools based on the visual problem:

- **Essential information is hard to read** → fix value separation first: check whether hands, face, or props merge into the same luminance as the background; adjust local contrast, shadow density, or highlight roll-off rather than cranking global contrast. When shadows carry a color cast, separate "darkness" from "color cast" (e.g., "preserve under-cabinet shadow density, reduce the cold green cast sitting on the brass"); lifting black levels too high washes out silhouettes, while crushing highlights kills the glow of practical fixtures themselves.
- **Readable, but eye goes to the wrong spot** → resolve color competition: identify the hue stealing attention, pull down background saturation, or separate a small existing accent color from the dominant color—or solve it with composition. Primary/secondary color ratios govern frame coverage and contrast, never swapping a character's outfit color on a whim; when adjusting a single zone, state its boundary so skin tones and recognition colors are not desaturated along with it.
- **Single shot looks fine, color shifts across shots** → find a shared reference: compare how the same material behaves under similar light to separate real source changes from white-balance drift. For warm/cool balance, lock what neutral gray/white objects read as in frame before discussing overall cast—never equate a fixture's color temperature directly with the entire film's white balance.

Close every decision with one verifiable sentence: "tool edges remain legible in shadow, warm highlight on the counter is preserved, red packaging in the background loses visual pull." Before adding midtone density, grain, or halation, verify it will not obscure action, in-frame text, or material distinctions.

## 3. Six Steps for Lighting

1. **Find the motivation**: existing windows, doors, lamps, fire, glowing objects, and switch states; label off-screen sources as proposals when reasonably inferred
2. **Pick the viewing priority**: what must read at this moment—face, hands, action silhouette, exit, or prop—it is not always the face that should be brightest
3. **Organize values**: primary lit zones, necessary shadow zones, background separation; let irrelevant detail fall back
4. **Choose hard vs. soft**: use hard edges for crisp cast shadows or bold form separation, soft edges for gentle transitions
5. **Check spatial consistency**: specify direction via real anchors like window side, outside door, or near desk lamp; never flip the light to the opposite side on a cut
6. **Check range of movement**: as a character walks from light into shadow, illumination shifts with position; opening a door, blocking a beam, or switching off a lamp has sequence and an ending state. If an action still needs to read after lights go out (such as slipping a key into a drawer), check first for existing motivation like under-door spill or streetlamp light outside, or move the action before the lights go out—never conjure an extra window or moon in the generation prompt to bail out the shot

The key light sculpts form, while ambient or bounce fill preserves shadow detail; whether to add separation/rim light depends on readability rather than defaulting to three-point lighting. Dark-toned characters do not automatically need rim light—you can separate them with background luminance, posture, or negative space. Low-key does not mean crushing everything black, and low-contrast does not mean making the whole frame equally bright; light quality (hard vs. soft) lives in shadow-edge falloff rather than color temperature or brightness, and "soft light" is not an automatic recipe for cheerful scenes.

## 4. The Lighting Contract: Eight Items to Write into Prompts

The six lighting steps are your thinking; when writing the lighting block of a video prompt, fill in all eight items:

| Item | Example Phrasing |
|---|---|
| Key light source | Overcast skylight outside the window / single tungsten desk lamp on the table |
| Direction | From rear-right of frame, ~8° elevation, shadows falling toward front-left |
| Camera side relative to light | Camera on the shadow side (side-backlight) / camera on the lit side (front-lit) |
| Subject lit vs. shadow sides | Left half of face in light, right half dropping into shadow |
| Background brightness | Background one stop brighter than subject / background pulled down to leave only silhouette |
| Exposure priority | Expose for outside the window, allowing face into deep shadow / expose for the face |
| Allowed highlights | List individually: wet curb edge, steel pipe rim, one eye catchlight |
| Contrast ratio | Lit-to-shadow ratio roughly 2:1 (gentle) or 4:1 (dramatic) |

- **Write color temperature in numbers**: key light 3400K, skylight on shadow side 6800K, sodium vapor lamp ~2000K (match real sources). For mixed color temperatures in one scene (warm indoor lamp plus cool window skylight), state which side each lights and where they meet and blend.
- **Write contrast as a ratio**: writing only "high contrast" says nothing.
- **Give the eight items real density**: the lighting block in a video prompt usually takes a full paragraph (writing just "dusk, backlit, very warm" produces flat lighting under an orange filter).
- **Lighting failures to prevent** (flat fill, beauty fill, studio key light, plastic speculars) are not part of the eight items and do not go into descriptive lighting prose: lock them out first with positive states inside the lighting block ("face stays in deep shadow, revealing detail only through rim light and ground bounce; all illumination originates from visible practicals in frame; highlights land only on genuinely wet surfaces and metal edges"), put negative constraints in the constraint slot only when strictly necessary, and never contradict yourself (demanding a silhouette while also locking "all faces clearly visible").
- **One light direction per scene**, including reverse shots: the test is whether the light source remains on the same physical side of the room in the reverse shot. Turning around for a reverse shot leaves the light fixed relative to room landmarks, so you must recalculate left/right relative to the camera and frame (if window light enters from screen-left lighting his left cheek in the front shot, then in the reverse shot looking at the partner, that same window sits on screen-right and lights the partner's right cheek)—never copy-paste "left cheek lit" mechanically into the reverse shot.
- **Keep still asset sheets and motion video in separate lanes**: still assets may name camera bodies, lenses, or film stocks when needed to anchor texture; video models barely respond to gear names, so write lighting and texture purely as visible frame results—luminance, color temperature, falloff, and highlights. Write grain and texture in one line; stacking three lines fights the model's native texture.

**Models carry a strong fill-light prior**: if you omit exposure priority, the face will inevitably get filled bright. For true backlight, lock it down hard:

> Subject remains between the camera and the brighter background, with the camera on the subject's shadow side. Expose for the background so the face stays in deep shadow, reading only via rim light, moist speculars, and one tiny eye catchlight. Silhouette and edge contour carry the frame.

If the previous take still came out flat with a brightened face, add one hard lock straight into exposure priority for the next take: **"Expose the entire shot for the backlight and bright background zones, with zero fill added to the face; allow the face to sink into dense, compressed shadow while silhouette and rim contours hold the frame."**

For natural low light:

> Natural light only: [time of day / light source], dim and cool, deep shadows, authentic falloff, strong light-to-dark separation, low-key and slightly underexposed overall. Each light source stays small and contained within its own pool, falling only onto the set.

## 5. Color Ratios and Palettes

- Write palettes as **percentage + real color name**: "60% warm ochre, 30% deep charcoal, 10% rust red"—never write "atmospheric palette." Pull percentages from the approved art style, location master, or reference sheets rather than inventing new ratios per shot that fight asset intrinsic colors.
- Standard 60:30:10 split: dominant / secondary / accent. Reserve the accent color strictly for the one spot the audience must look at.
- To unify grading across sheets and shots, write one relational sentence instead of a string of adjectives: "low saturation, cool gray dominant, [warm element] serves as the sole warm contrast, dense blacks, restrained natural grading, soft low contrast." Anything belonging to the overall art style should already live in the art-style block; on a shot, add only this shot's ratio.
- When the user has not yet chosen a light-and-color direction, offer two or three options from four baseline relationships for comparison: **Restrained Natural Hierarchy** (pull back color casts, guide focus through composition and action), **Soft Highlights & Midtones** (tame harsh highlights and hard contrast while keeping contours crisp rather than milky), **Limited Warm/Cool Separation** (use real source color differences to lift the subject off the background without turning every night scene into teal-and-orange cliché), **Sparse Lit Pools with Dense Shadows** (tell the story through bold silhouettes and occlusion order without swallowing essential action). After locking one primary relationship, add minimal texture—never pile faded blacks, heavy grain, strong bloom, and high sharpening on top of each other.
- Guard against "one word turning the tone into a cartoon": clamp both ends by naming both boundaries ("realistic enough to see pores, yet short of bleak documentary gray").

## 6. Shift Controls by Medium

| Medium | Priority Controls | Common Misuse |
|---|---|---|
| 2D Flat / Cel | Character base colors, linework, shadow shape & edge, figure-ground value hierarchy | Adding realistic skin subsurface scattering, complex reflections, or random gradients that turn it into 3D plastic |
| 2D Watercolor / Painterly | Color-block blending, hard/soft edge variety, consistent paper/brush grain, crisp key contours | Treating hard black outlines and hard cel shadows as mandatory for all 2D |
| 3D (Stylized or Realistic) | Volume, light-source geometry, bounce color, roughness & specular response, targeted translucency | Giving every material the same gloss; adding fog, DoF, or rim lights without motivation |
| Realistic Live-Action Style | Exposure ratios, motivated sources, skin-tone differentiation, wardrobe readability, highlight roll-off | Smoothing skin, homogenizing skin tones, burying lighting contradictions under heavy filters |

For 2D, check at thumbnail scale whether color blocks still separate; linework may be black, colored, or muted, shadow area and edges must remain consistent across shots, and character base colors must remain recognizable even under mood-colored light. When non-realistic comic dramas hit high-energy power bursts, dark auras, or intense emotional shocks, prioritize widening the area contrast between lit and shadow blocks, deepening hard-edged cast shadows or cutting to a high-contrast monochrome backdrop, and adding one crisp bright rim outline or localized glow anchor—never apply realistic 3D soft-light scatter, and never let bloom blur out facial features or linework. For 3D, verify material separation first: matte cloth and metal must never share the same specular highlight, transparent objects are not just pale opaque objects, and translucency belongs only to materials like skin, wax, or thin leaves. Use fog, depth of field, and bloom only when motivated and when they do not hide vital information. For realistic styles, preserve distinct skin tones across characters instead of painting every face in the scene the same pinkish-orange.

## 7. Stable Within a Scene, Justified Changes Across Scenes

Lock the shared baseline first: medium texture, overall color relationship, luminance range, and asset protection; then adapt as needed for day/night and interior/exterior. Shots in the same location and time state inherit the exact same baseline—sub-zones and reverse shots do not spin up a new look.

What stays unified across scenes is the relationship and treatment logic, not identical brightness in every scene. When a genuine change is required, write "trigger → initial state → visible process → ending state → affected area," separating real light-source events from subjective stylization. When one space is split across consecutive clips, the next clip's opening state must inherit the active lighting state at the end of the previous clip (e.g., if the character walks under a red emergency lamp in Clip 1, Clip 2 must open with that red light cast and shadow placement intact—never reset back to the neutral corridor entrance light, and never rewrite the door's intrinsic color as a red door; if a light goes out mid-clip, specify the exact moment it cuts out and the remaining faint light source).

Compare adjacent clips using **adopted actual outputs**—not just planned prompt parameters—to check brightness, color temperature, shadow placement, and light-source state. When generating pickup shots to match live-action or existing footage, copy the existing frame's key-light direction, color temperature, shadow density, and grain directly rather than starting from scratch.

## 8. Locate the Layer Before Fixing

- Intrinsic color got altered → go back to Asset Design
- Light direction is wrong → check Space & Incident Light
- Overall color cast is wrong → adjust the Style Block

Never redo all three layers the moment one problem shows up.

| Symptom | Cause | Fix |
|---|---|---|
| Flat lighting, face filled bright | Fill-light prior; exposure priority missing | Hard-lock exposure priority and allow deep shadow on the face; if still flat, switch to side-backlight framing |
| No true blacks | Exposure priority and background brightness missing | Fill in all eight items of the Lighting Contract |
| Whole body looks oily, highlights everywhere | Highlights were not enumerated | Permit only the explicitly listed highlights |
| Light direction shifts across cuts; shot/reverse-shot look like two different sets | Light not treated as continuous physical fact, or frame left/right not recalculated on reverse shot | One physical light direction per scene; on reverse shots, recalculate which side of frame and which cheek are lit using room landmarks |
| Random value contrast | "High contrast" is just an adjective | Specify ratios (e.g., 2:1, 4:1) |
| Conflicting shadow directions, midday color temp in night rain, or cold white firelight | Light direction and color temp not bound to a concrete physical source | Specify lateral angle, elevation, shadow direction, and exact Kelvin value of one single key source |
| Subject sticks to background with zero depth | Subject and background share similar luminance and hue | Separate background and subject luminance tiers (darken figure to silhouette against bright set, or lift lit side against dark set) |
| Grading clashes with reference sheet; dominant color jumps every shot | 60:30:10 ratios invented apart from references | Extract primary/secondary ratios from adopted reference sheets and art style, and carry them across shots |
| Grain so heavy it looks like digital noise | Stacked texture descriptions | Keep only one texture line |
| Two luxury interiors look like the exact same set | Distinguished only by the word "luxury" | Separate through craft and era: weathered patina vs. mirror polish |
| Every shot gets dragged back into the modern day | Era treated as backstory rather than a rule | Write era into concrete rules inside the art style and every sheet |

## 9. When Numbers Are Safe to Write

Every number needs a target object, unit, and reference baseline; "contrast 70" has no shared definition and cannot transfer across tools. For color values, specify whether they describe shadow cast, asset intrinsic color, or light color. Source color temperature, camera white balance, and final frame warmth/coolness are three separate concepts—never deduce one directly from another. In 2D flat-color styles without a physical lighting model, write "cooler / warmer" directly instead of inventing Kelvin temperatures for flat color blocks.

Prompt parameters are target descriptions—never claim an output meets spec based on the prompt alone; judge acceptance strictly by the rendered frame.
