# Asset Image Prompt Structure

Prompt templates and slots for character sheets, scene views, and prop sheets. This document covers only templates and slots, not which items should be made into assets.

## I. General Conventions

| Item | Rule |
|---|---|
| First slot | Place `{Art style text}` verbatim at the very beginning of the prompt (the exact full text under `## Art Style` in `AGENTS.md`), followed by the asset type and subject; if multiple prompts are placed in one file, start each one from the full art style text—never write "same as above" |
| Placeholders | `{…}` are required; lines marked "Fill only when an actual reference exists" must be deleted in full if no reference exists |
| References | `{{ref N}}`; list only references that actually exist |
| Generation parameters | Set model, aspect ratio, and resolution on the platform; choose reference mode based on actual capabilities |
| Text & annotations | Apart from actual text or graphics required by the plot, do not include explanatory labels, watermarks, or dimension callouts |
| Numbers in frame | Write phone numbers, license plates, house numbers, building numbers, and order numbers according to the story, matching the asset table and script |
| Single-episode characters | Generate images only for single-episode characters appearing across two or more clips; include the episode number in the name (e.g., `"Client-Ep1"`), and do not add them to the master asset library |
| Length | One asset, one goal; approx. 150–300 Chinese characters (about 100–200 English words) |

## II. Layouts (Defaults for New Assets)

| Asset | Layout |
|---|---|
| Character | One horizontal reference sheet: head close-up, front full-body, right-side 90° full-body, back full-body |
| Scene | One master spatial view: foreground, midground, background, wide 3/4 perspective |
| Prop | One 2×2 reference sheet: top-left front, top-right right-side 90°, bottom-left back, bottom-right close-up detail |

Prioritize user-confirmed layouts and existing images that already work well. Multi-view sheets always depict the exact same subject, with consistent structure, materials, scale relationships, and condition across all angles.

## III. Character Reference Sheet

```text
{Art style text} Character reference sheet, the same character is {name, role or species, age or growth stage}.
Appearance anchors: {silhouette, body build, head features, skin or fur, color palette, outfit, and essential identifying items}.
Arranged horizontally in a single frame: head close-up, front full-body, right-side 90° full-body, back full-body.
Consistent identity and condition across all views, uniform full-body scale, completely preserving {applicable body structures}, without cropping or overlap.
{Natural static pose}, neutral expression, empty hands, {clean background matching the art style with soft even lighting or flat shading}, no rim light.
{Fill only when an actual reference exists: using the identity and condition from {{ref N}}, change only which confirmed elements, and preserve which parts.}
Preserve confirmed outfit, insignia, and other necessary text or patterns; no story scene, extra characters, handheld props, action-in-progress, irrelevant labels, watermarks, or dimension callouts.
```

| # | Slot | Content |
|---|---|---|
| 1 | Art style + Identity | Art style text; name, role or species, age or growth stage |
| 2 | Appearance anchors | Silhouette, body build, head features, skin or fur, color palette, outfit, essential identifying items |
| 3 | Layout | Four views arranged horizontally |
| 4 | Consistency | Consistent identity and condition, uniform full-body scale, completely preserved body structures, no cropping or overlap |
| 5 | Pose & background | Natural static pose, neutral expression, empty hands, background and lighting, no rim light |
| 6 | Reference (conditional) | `{{ref N}}` source, items changed, items preserved |
| 7 | Preserve & exclude | Preserve outfit and insignia; exclude story scenes, extra characters, handheld props, labels, watermarks |

Layout constraints: The close-up preserves the full head down to around the collarbones; the three full-body views preserve the crown of the head, torso, limbs, and feet—do not crop the head, cut off the body, or clip the feet; views must not occlude each other. When both a neutral and a smiling close-up are needed, generate a separate sheet and specify "the same set of teeth and jawline".

## IV. Scene Master View

```text
{Art style text} Scene master view: {scene name, interior/exterior, geographic or architectural type, time of day and weather}.
Foreground {elements entering the space}; midground {primary activity area and fixed fixtures}; background {boundaries and distant structures}.
Spatial relationships: {entrances/exits, passages, stable landmarks, and necessary relative positions}, preserving {activity space required by the story}.
Materials & visuals: {materials, color palette, realistic surface wear, and lighting or flat shading matching the art style}, one key light source, one shadow direction.
Single-frame master view, wide 3/4 perspective, {viewing height and direction}, clear structure; no people, human shadows, story animals, story action, or annotations.
{Fill only when an actual reference exists: using {{ref N}} to preserve which layout and materials, changing only which time of day, condition, or camera angle.}
```

| # | Slot | Content |
|---|---|---|
| 1 | Art style + Scene | Art style text; scene name, interior/exterior, architectural type, time of day and weather |
| 2 | Fore/mid/background | Foreground entry elements; midground activity area and fixed fixtures; background boundaries and distant structures |
| 3 | Spatial relationships | Entrances/exits, passages, stable landmarks, relative positions, activity space |
| 4 | Materials & visuals | Materials, color palette, surface wear, lighting or flat shading; one unified lighting logic |
| 5 | View | 3/4 perspective, viewing height and direction; exclude people, human shadows, story animals, story action, annotations |
| 6 | Reference (conditional) | Layout and materials preserved from `{{ref N}}`; time of day, condition, or angle changed |

One location per image; when a location is too wide, state explicitly "This image shows only this specific section." When a turnaround sheet is needed, follow the layout confirmed by the user.

## V. Prop Asset

```text
{Art style text} Prop asset, the sole object is {name, form, purpose, materials, color palette, scale relationships, and condition}.
Key structure: {functional parts, decoration, details affecting story recognition}.
Presentation: {default 2×2: top-left front, top-right right-side 90°, bottom-left back, bottom-right close-up detail; replace this item if the user confirmed another layout}.
Identical structure and condition across all views, shown completely without cropping, {neutral background with soft even lighting, or flat shading matching the art style}.
{Fill only when an actual reference exists: using {{ref N}} to preserve which structures, changing only which confirmed condition.}
No people, hands, extra objects, or story background; {actual text to preserve: exact copy + font, weight, and color, or state "blank surface, no branding"}, no irrelevant annotations or watermarks.
```

| # | Slot | Content |
|---|---|---|
| 1 | Art style + Object | Art style text; name, form, purpose, materials, color palette, scale relationships, condition |
| 2 | Key structure | Functional parts, decoration, details affecting recognition |
| 3 | Presentation | Default 2×2; replace if user confirmed another layout |
| 4 | Consistency | Identical structure and condition, complete, uncropped, background and lighting |
| 5 | Reference (conditional) | Structures preserved from `{{ref N}}`; condition changed |
| 6 | Exclude & text | No people, hands, extra objects, story background; give exact text copy or state blank |

Close-up details only magnify structures that actually exist; props are displayed standalone, with no people, arms, or gripping poses.

## VI. Variants and Retouching

**Variants** follow the corresponding asset's template: use the actual image of the most recent state as `{{ref N}}`; put unchanged items in the preserve list, and keep previously sustained injuries or damage that remain valid in the preserve list as well; put changed body parts, outfits, objects, or conditions in the change list. When a base image is missing, mark `"Pending reference"`—do not pretend to do image-to-image.

**Retouching** (changing only one spot) uses four lines:

```text
Goal: {one sentence}.
Change only: {this one spot, described precisely}.
Strictly preserve: face and identity, hair, positions of moles and accessories, pose, composition, outfit and props, background, light direction, color grading, and grain.
Change only {restate this one spot}; everything else remains identical.
```

To change two or more spots, or alter composition, identity, or shot scale, go back to the corresponding template and regenerate the entire sheet.

## VII. Excluded from Prompt Body

| Content | Handling |
|---|---|
| Model, aspect ratio, resolution | Platform settings |
| Performance, camera movement, dialogue | Belong in video prompts, not in asset images |
| Design rationale, provenance | Keep in the asset table |
