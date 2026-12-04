# Asset Design

The upper ceiling of video consistency is set by assets, not prompts. This document covers: **what is worth turning into an asset, how to derive designs from story facts, how to design sheets, how references divide labor, how to test, and how to revise**.

Assets govern only intrinsic color and surface: the inherent color and texture of clothing, hair, walls, and props; on-shot lighting and color grading do not belong to assets.

When you do not need this document: existing assets are sufficient and directly reusable; single-shot, reference-free work requiring no cross-shot consistency; pure text-to-video. This method does not require writing character biographies, concept art books, or drawing unused angles.

## 1. Identification: What Becomes an Asset

**Build an asset only when all three conditions hold**: it actually appears on camera, participates in visible action, and needs reuse or dedicated referencing.

Do not build separate assets for: people or objects only mentioned in dialogue; incidental decor or background passersby; voice-only characters (keep voice identity only, no portrait); fleeting expressions, turns, or partial close-ups.

- **Key props are defined by function, not action.** A cup being picked up does not automatically make it an asset; build it only when the plot relies on it to convey information, trigger an event, or complete a key interaction and it will be reused later.
- **When to create variants**: wardrobe changes, persistent injuries, noticeable dirt/damage, physical transformations, or loss of a fixed item—only when it affects subsequent recognition. Record along the plot as "original state → trigger event → new state → active span." Transient emotions do not get variants.
- **When to create separate locations**: repeated visits to the same place, tighter framing, or characters moving across zones only need one spatial master plus sub-zones; record a separate state only when real damage, furniture relocation, or weather changes occur. Do not force unrelated rooms together just because they share a building, and do not rebuild an asset just because the camera angle changed.
- **Classify groups first**: one unnamed figure, a small group with a fixed headcount, or a large crowd. Record story headcount separately from design sample count.
- **Single-episode characters**: characters with a face and acting beats who appear in only one episode do not enter the main asset library. If they appear across two or more clips, make one single-episode reference image (named with the episode number, e.g., `Client-Ep1`) so those clips share the same face; if they appear in only one clip, skip the image and describe their appearance clearly in the prompt text. Clip counts can only be tallied after clip splitting is finalized: if the asset sheet is drafted before splitting, mark single-episode characters as "TBD after clip splitting," and update the asset table with the actual clip count afterward—never leave "TBD" behind. Characters who return in later episodes are not single-episode characters; build them as recurring cast.
- **Numbers in frame**: phone numbers, license plates, door numbers, building numbers, and order numbers appearing on screen must use one identical written form across the script, asset table, and prompts—spelled-out words and Arabic numerals count as two different forms (`"Four-Zero-Three"` vs. `"403"`), so pick one and stick to it.
- **Voice-only characters**: characters who appear only as off-screen voices or narration keep a voice identity, dialogue source, and vocal profile (age and accent, pitch and timbre, pacing and delivery habits, how emotion shifts it). Having dialogue does not automatically require an external voice sample: when the model supports native voice generation, a confirmed text vocal profile is enough.

## 2. Inventory and Asset Table

During inventory, do four things at once: merge aliases belonging to the same identity; record provenance (scene, event, clip) and active scope; mark what comes directly from the source text versus what is a design proposal; mark which existing images are usable. If an old image is authentic, readable, and sufficient, reuse it directly—do not redo it just to unify layout. Never claim the whole film is asset-ready after prepping only the first clip.

The asset table can live inside an existing production document, keeping at least these fields per item:

| Field | Contents |
|---|---|
| ID & Name | Stable ID, name |
| Type & Status | Character / Location / Prop; Master or Variant |
| Source & Scope | Scene, event, clip, or designated design purpose |
| Anchors & Invariants | Visual or structural anchors; must-keep vs. allowed-to-vary elements |
| Existing File | Actual path; write "missing" if absent |
| Current Action | Reuse / Generate / Create variant |
| Status | To design / To generate / Pending approval / Adopted |

Compress each item's design into one sentence: **subject identity, recognition anchors, structural relationships, current state, allowed variation**. Keep the derivation notes in the asset entry—do not dump the whole derivation into generation prompts.

## 3. Design: Derive from Story Facts

The entry point is not "fill out every appearance field for every person"—it is **what the audience needs to recognize and what the character actually has to do**. Work through three layers:

| Layer | Pull from Source Material | How to Use It |
|---|---|---|
| Facts | Explicitly written age, appearance, wardrobe, objects, injuries, space, events | Inherit directly and record source |
| Constraints | Era, region, medium, social/role relationships, mode of action, capability limits | Rule out incompatible options; do not invent new backstory |
| Proposals | Silhouette, structure, palette, or materials that must be added for recognition, action, or production | Label clearly as a proposal with rationale; do not add new abilities, secrets, or plot clues |

Leave a one-line rationale for every design choice ("short hem: accommodates scripted climbing, proposal").

### Characters

First state their dramatic function in the current scene in one line ("leads the way, but refuses to hand over the key")—do not decide looks based on "good guy vs. bad guy." Then derive in sequence so each step justifies the next:

1. **Action requirements**: running, climbing, hiding, sitting long hours, or fine motor work; whether hems, cuffs, shoes, and carry positions can support it
2. **Long-range recognition**: proportions, silhouette, hairstyle or headgear—readable at common shot sizes
3. **Close-range recognition**: a small set of stable facial, skin, or hair traits; do not stack jewelry and scars to manufacture identity
4. **Status & environment**: garment layers, craftsmanship, and wear matching the era, lifestyle, and local environment
5. **Ensemble separation**: line up characters who frequently share the frame—check whether silhouettes, mass, values, and color blocks collide
6. **Medium fit**: 2D preserves silhouette and color blocks; 3D emphasizes volume and material contrast; live-action style checks whether tailoring and fit look believable

Usually fix the single trait most hurting recognition first, rather than inflating silhouette, boosting saturation, and adding accessories all at once. Personality constrains choices, not anatomy: cautious does not require skinny, tough does not require a square jaw. On-the-spot tension, glaring, or hunching belong to shot acting, not the asset.

- **Identity readable within 3 seconds of entrance**: lead characters in serialized short dramas and comic dramas must convey their predicament and social/role identity within their first 3 seconds on screen via silhouette, wardrobe class cues, occupational wear, or one signature accessory—never rely on title cards to explain who they are.
- **Layer surface-vs.-secret contrasts by state**: when a character has a "public persona vs. hidden card" or inner/outer contrast, the base sheet depicts only the public persona, leaving at most one non-distracting visual hint (old knuckle calluses, cuff crease, an out-of-class heirloom); build a separate variant for the post-reveal look rather than stacking both identities onto the base sheet.
- **Separate primary colors in comic drama; keep VFX off base sheets**: non-realistic comic dramas rely heavily on hair color, primary/secondary color blocks, and silhouettes for recognition, so recurring leads must not collide in primary color; glowing power-ups, auras, and VFX belong to specific shots or power-up variants, never the standard character sheet.

**When two characters look alike**, build "who is who" first: separate them through visible differences in build, wardrobe, and blocking, and explicitly state "do not blend, do not swap" in both the asset notes and prompts. This is the single easiest place for face-swapping to happen.

**Animals** follow established anatomy and natural posture—never grow extra limbs or features by forcing a humanoid template.

### Locations

Build the **spatial master** before discussing framing. The master locks the location's full boundaries, architecture, and spatial relationships; sub-zones only carve out a section of the master.

1. List every entrance, pause, interaction, and exit that must occur in the scene to find what jobs the space must perform
2. Anchor the space with stable landmarks: doors, windows, counters, stairs, terrain edges; give distinct names to multiple doors or windows
3. Define adjacency, opposition, connectivity, and elevation changes among anchors, then place ordinary furnishings at necessary count and scale
4. Check main blocking paths: furniture must not block required routes, and never invent an extra door just for camera convenience
5. Name sections inside the master as sub-zones, recording boundaries, parent master, and inherited furnishings
6. Record a new state only for actual damage, moved furniture, or weather shifts; out-of-frame objects still exist

Write spatial relationships via anchors ("the entrance faces the counter directly, a long table sits under the side window, with enough space between table and counter for two people to pass") rather than unanchored left/right. Changing camera angles cannot swap a long table into a more photogenic round table. **One image may show only one location**; if a location is too wide, declare "this clip shows only this specific section."

### Props

1. Extract the scripted function: what the audience must recognize, how the character must handle it, and what state change drives the plot
2. Work backward from usage to structure: grip points, opening/closing mechanics, joints, visible information zones, required scale
3. Choose materials and craftsmanship compatible with era, setting, and operation
4. Place wear only where usage justifies it: frequently pressed buttons, frequently gripped edges; never scatter scratches uniformly
5. Specify the intact state and required changed states; keep everything else consistent

Check first whether the prop has already appeared in a character design or location dressing, and reuse that exact design. Write passwords, inscriptions, or seals only when already provided in the script; art must never invent the contents of an unread mystery letter. Visual prominence obeys reveal timing—never expose hidden evidence prematurely.

### Groups

Lock shared traits first: status, wardrobe era, material craft, palette range, and relationship to the main cast; then pick samples covering real variation (age, build, role uniforms). For small groups where individuals need sustained recognition, give stable markers and individual assets; for large crowds, define only the permitted appearance range so three sample designs do not turn into the entire story population.

## 4. How to Design Sheets

Each of the three sheet types has one job—mixing them cross-contaminates: **character sheets deliver identity only, location sheets deliver space only, prop sheets deliver objects only.** Asset sheets are long-term cross-shot references, not the first frame of a specific shot; lock one canonical version per asset and reference that exact same image across every shot in the film.

### Character Sheet

Default layout: one horizontal sheet with a head close-up, front full-body, right 90° profile full-body, and back full-body. Key design rules:

- Multi-panel views depict the same identity in the same state—turning angles must still show the exact same person.
- Provide two close-ups: one neutral, one smiling, with **the exact same teeth and jawline**—otherwise a smile turns into a different person.
- Realistic and 3D styles use a neutral-gray seamless background with soft, even diffused lighting; 2D uses flat color fills matching the art style. Never write "photo studio," or studio rigs and key lights will be drawn into the frame.
- **No rim light on the sheet.** That rim halo gets carried into every shot, stopping the character from responding to real scene lights.
- **Keep both hands empty.** Any prop born inside a character sheet can never be put down; every prop is its own separate asset.
- Single-case workaround when face-swapping already occurred: remove the heads from the full-body panels so the close-up becomes the sole source of the face. Do not do this by default; if used, document the exception in the layout notes.

### Location Sheet

- Use a wide 3/4 view, never flat front-on; front-on views fail to read volume, so changing camera angles creates a different room.
- Keep a usable anchor (pillar, lamp, crooked chair) so blocking has something to hook onto.
- **One light logic**: one key light source, one shadow direction.
- No people, no weapons; authentic surfaces (rust, cracks, tape, grease stains, water marks).

### Prop Sheet

- Use product-photography grammar: neutral-gray background, soft even light, authentic materials.
- Only two legal ways to handle text: provide exact copy plus typeface, weight, and color; or specify blank and unbranded. Vague "add text" produces gibberish; naming a brand gets that brand painted onto the prop.

### Sheets Do Not Own Shot Lighting or Grading

Sheets deliver identity, structure, intrinsic colors, and surfaces. A sheet's light pattern, color cast, and depth of field must never be inherited by shots—prop-sheet product lighting is not scene lighting. Save lighting and grading for individual shots.

### Short Prompts for Images, Long Prompts for Video

An asset image is "a single surgical procedure"—one prompt solves one target; video prompts are where space, lighting, and acting all go together. Writing an asset prompt like a video prompt dilutes the instruction. Aspect ratio is determined by "what must be shown completely": character sheets fit full body, location sheets fit volume, prop sheets show structure clearly. Choose models per the project `AGENTS.md`; when in-frame text, multi-reference editing, or wide aspect ratios are needed, verify first whether the current model supports them.

## 5. Reference Roles and Priority

| Reference | Owns | Does Not Own |
|---|---|---|
| Character | Face, body, age, proportions, wardrobe, unique anchors | Camera angle, composition |
| Location | Architecture, materials, geography, landmarks, light direction | Camera angle, framing, cropping |
| Prop | Shape, scale, material, state | Where it sits in frame, who holds it |
| Vehicle | Model, livery, license plate, doors, damage | Camera angle and movement |
| Style | Texture, tone curve, grain, color grading | Identity, blocking, action, optics, lighting |

Hardwired priority: **Identity > Space & Action > Optics & Lighting > Style**. Location references never override this shot's camera angle; style references never override identity, blocking, or lighting.

**Reference images are the truth of identity; text adds only the anchors needed for this shot.** Long appearance paragraphs compete with the reference image and get averaged together—the more you write, the less it looks like the character. Keep one single source per face.

## 6. Ten-Test Stress Check, Adoption, and Acceptance

A pretty sheet proves nothing—an asset only counts when it survives motion.

**Ten-Test Stress Check**: generate ten times across different actions, shot sizes, and locations; all ten must remain recognizable as the same subject. Test the character together with their locations. Put characters through four extra stress tests: **crying, laughing, speaking, on the phone**—calm close-ups look the most alike and deceive you the fastest. Testing generates outputs, so ask the user before every batch; you can test 3 runs first and complete the rest once those pass.

If it breaks, edit the prompt first; **rebuild the asset only when the exact same problem occurs a second time**.

Check off acceptance item by item:

- [ ] Identity and structure match
- [ ] Body intact: head not cropped, torso not cut off, feet not clipped
- [ ] Panel or view order and state are consistent
- [ ] Spatial layout works physically
- [ ] No contraband subjects (no room inside a character sheet, no person inside a location sheet)
- [ ] Script cross-check: the character can perform the scripted actions, the space supports blocking, and the prop works as used

Log test results: action, shot size, location, pass count; pick one verdict: **Pass / Revise Prompt / Rebuild**.

**After adoption**: store adopted assets separately from candidates; videos reference only the asset's identity, space, structure, and intrinsic colors—never reproduce the sheet's background, lighting, grid, or panel count; record version and blast radius so you know which clips must be redone on a revision.

## 7. Revising Assets and Variants

**Edit only the part that changed.** Re-rendering the entire sheet runs identity through the model again and degrades it; v2 still looks close, v5 becomes someone else.

**Build variants from the previous state, not from the master.** The master serves only as an identity check; build wardrobe swaps, wounds, and grime from the most recent state image. Degradation accumulates and does not rewind: carry forward wounds, dirt, and wear from previous scenes.

**How to write a variant relative to its reference image**: identify which state the referenced image is currently in, then describe the complete delta relative to it—explicitly keep earlier injuries or damage that remain valid, or the model resets them by default. Example: Scene 2 tears the left sleeve, Scene 4 loses the chest badge, Scene 6 changes clothes. For Scenes 4–5 referencing the base image, write "left-sleeve tear retained, chest badge now missing"; writing only "remove badge" makes the model mend the sleeve too. Scene 6's wardrobe change clears clothing damage, but cannot heal a simultaneous wound on the back of the hand. One image represents one state; if adjacent states look identical, merge and reuse.

**How big a change stops being an inpaint/edit**: changing only one spot while keeping the rest identical → image edit; changing two or more spots, or touching composition, identity, or shot size → go back to generation and rebuild the sheet. Write edits in four lines:

1. One-sentence objective
2. Change only: this exact area, described precisely
3. Strictly preserve: face and identity, hair, mole and accessory positions, pose, composition, wardrobe and props, background, light direction, color grading, grain
4. Restate the single changed area, closing with "everything else remains completely identical"

Edit only one subject per pass. **The face is an untouchable zone**: never reshape, beautify, smooth skin, slim the jaw, alter age, or relight—smoothing out a face while swapping a jacket is the most common accident.

**Give every new state a new filename—never overwrite old files.** Follow the project `AGENTS.md` naming rule (default `Character-State-Version`); day, night, and rain versions of the same space are each separate assets.
