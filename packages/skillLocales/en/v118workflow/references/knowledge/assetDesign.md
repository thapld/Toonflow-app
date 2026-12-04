# Asset Design, Variants, and Prompting Methodology

This document consolidates the v1.1.8 visual constraints across all art styles for characters, scenes, props, the three variant categories, and image/video generation. Before extracting assets, read "Design Basis and Canvas Records"; when producing a specific asset category, read the corresponding section, template, and acceptance criteria. For style selection and differences, see [visualStyles.md](visualStyles.md); for actual canvas tool operations, see [canvasOperations.md](../canvasOperations.md).

## Design Basis and Canvas Records

The single master record for all assets resides in `canvas/assets.json`; `canvas/script.json` provides the source of truth, and episode production canvases only reference confirmed versions. Knowledge files provide design methodology—never invent new characters, props, or plot points on behalf of the script.

First distinguish three types of information: explicit script facts, user-supplied references, and pending art choices awaiting confirmation. When hairstyles, outfits, or structures are unspecified, you may propose concrete options, but you must mark them as proposals. Art style cannot replace character individuality, nor can default gender, height, skin tone, or facial feature values from legacy templates be applied uniformly to every character.

Every asset specification node must store at least the following design card items; these are content requirements, not fabricated node fields.

| Item | Recorded Content |
|---|---|
| Identity & Source | Unique name/alias, category, episodes/scenes of appearance, script basis or user reference |
| Core Identifiers | Character facial features/hairstyle/silhouette; scene layout landmarks; prop shape and function |
| Visual Conventions | Style used, specific color palette, material rendering, background, and presentation format |
| Lighting & Composition | Base light direction, softness/hardness, light-dark relationship, views/camera angles, and details that must remain clearly visible |
| Facts & Proposals | What is already confirmed versus pending choices added to complete visual information |
| Variants | Actual reference to parent asset and parent image, invariant items, only the parts allowed to change, applicable episodes/scenes |
| Execution & Selection | Final prompt, actual reference inputs, confirmed parameter range, candidate image and selected image references, status |

Confirm reusable designs before writing generation prompts. Changes to a base character, spatial layout, or style affect downstream work: record the affected variants and storyboards and return to the corresponding confirmation point—never overwrite the master record and pretend downstream items remain valid.

## Characters: Identity First, Styling Second

### Building Differentiated Base Characters

Derive appearance from identity, age stage, living environment, personality, and narrative function—never substitute "beautiful/handsome/high quality" for actual design. Establish at least two or three cross-angle recognizable features so different characters do not share the same template face.

| Dimension | Observable Choices |
|---|---|
| Head & Face Contour | Long/round/square, cheekbone-to-jaw relationship, forehead width, chin shape; do not merely swap names |
| Facial Structure | Eyebrow shape, eye opening and spacing, nasal bridge contour, lip shape, ear contour; maintain a coherent combination rather than piling on "delicate" |
| Skin & Hair Features | Skin tone determined by setting, hairline, hair color, length, parting, curl/straightness, facial hair, small moles, or scars |
| Posture & Build | Relative height, body type, shoulder-neck line, center of gravity, and natural standing posture; children, elders, etc. must match actual age |
| Base Wardrobe | Complete clothing and footwear matching era, status, profession, and everyday state, facilitating subsequent outfit changes |
| Demeanor | Conveyed through gaze, relaxation of brows and eyes, mouth corners, and stance; base sheets primarily use a neutral micro-expression |

For live-action urban cinema, observational directions such as cool restraint, gentle attentiveness, crisp capability, youthful directness, or streetwise experience can be used: vary bone structure, gaze, expression, and lived-in traces accordingly; never lock these directions to a fixed gender, skin tone, or height. Retain natural skin texture, stray hairs, and moderate asymmetry so characters do not all turn into retouched commercial models.

### Facial Close-Up Plus Full Three-View Turnaround

In a single frame from left to right, show a facial close-up, front full-body, side full-body, and back full-body. The close-up runs from the full top of the head to near the collarbone with the face sufficiently large; the three full-body views run completely from head to toe without cropping hair accessories, hems, or shoes. The side view is roughly 90° and the back view roughly 180°, with front, side, and back features corresponding consistently.

- Same person, same hairstyle, same build, same outfit; buttons, plackets, patterns, pockets, belts, shoes, and accessories align consistently across views.
- Simple background with clear value separation from the subject, even lighting that preserves form. Light gray is common; Japanese anime may use ivory white, Chinese 2D style may use moon white, clay style may use warm cream, and live-action urban cinema may use mid-gray seamless backdrop paper.
- The live-action branch should be conceived as a four-angle record from a single studio portrait shoot, maintaining a natural weight shift rather than a mannequin-like attention stance; 3D/2D styles use their respective medium vocabulary and must not mix in photography terms.
- Wide aspect ratios facilitate side-by-side placement, but select only ratios actually supported by the current model. If a single output cannot hold all views clearly, explain and confirm a split-image plan while still keeping the facial view and full front/side/back documentation complete.
- The legacy Chinese-style cyberpunk base template contained only an extreme facial close-up; this workflow retains its "differentiated faces" approach while uniformly completing full-body documentation—a single face must never be treated as a finished character design.

### Character Styling Layers and Variants

| Layer | Design Decisions | Preservation Boundaries |
|---|---|---|
| Base Identity | Confirmed face, body type, skin/hair identifiers, and baseline stance | Outfit changes must not turn into a different person; explicit transformation needs must separately document allowed structural changes |
| Makeup | Bare skin, everyday, occasion-specific, ceremonial, or plot-driven state; specific changes to brows/eyes, cheeks, and lips | Props, weather, or action words do not automatically trigger heavy makeup; the character must remain recognizable after makeup |
| Hairstyle / Headwear | Brushing, tying, updos, braiding, and necessary hair accessories | Hairline, hair color, and unauthorized length remain unchanged; side/back structure must correspond |
| Inner Layer | Neckline, sleeve length, fabric, and color of the base garment layer | Layer relationships must be physically plausible without clipping or floating |
| Main Garment / Outerwear | Silhouette and tailoring determined by era, occasion, temperature, and status | Front, side, and back depict the same garment; weight and folds match the material |
| Footwear & Accessories | Complete shoes, belts, jewelry, glasses, hats, bags | Never omit shoes; accessories sit naturally on the body without floating or clipping into skin |

Morning at home may use bare skin and loose hair; commuting uses neat, well-fitted attire; formal meetings heighten tailoring and targeted makeup; weddings/galas allow full styling. These are proposal methods—never automatically add makeup or jewelry to every character. Modern layered outfits need weather or occasion justification; traditional attire pays attention to collar style, placket, sash, robes/skirts, and footwear form; cyberpunk variants must specify how traditional carriers connect to functional tech components.

Character variants take the confirmed parent image as an actual input and explicitly state retained items versus changed items. Outfit design sheets do not include handheld phones, coffee cups, weapons, or background story actions; those are integrated via standalone props and storyboards. Major transformations may alter confirmed body structures, provided identity continuity and new boundaries are documented.

## Scenes: Building Reusable Spaces

### Base Scene Design

First establish the location's function, era/region, indoor/outdoor setting, primary users, and narrative traffic flow before designing the structure. Most art styles use a single representative master view showing entrances, exits, main activity zones, and fixed landmarks; Chinese-style cyberpunk uses the four-direction specification below—never substitute a pretty corner detail for a complete space.

| Layer | Design Content |
|---|---|
| Fixed Skeleton | Positions and relationships of walls, doors/windows, stairs, pillars, roads, waterfronts, etc., capable of supporting actual character movement |
| Primary Furnishings | Purpose, material, and orientation of tables, cabinets, beds, screens, counters, workstations, etc. |
| Fore / Mid / Background | Doorframes/branches/furniture edges as foreground; activity area in midground; corridors/outside windows/distant mountains as background depth |
| Light Sources | Which window direction, which lamp, sun position and time of day, and where shadows and reflections fall |
| Environment | Season, weather, vegetation, ground condition; tree species must match region and season |
| Lived-In / Historical Traces | Wear, repairs, object placement, and dust tied to the location's history—not dilapidated everywhere by default |

Scene assets contain no characters, human shadows, body outlines, or silhouettes. An empty space can still tell a story: an unpushed chair and half-empty glass suggest someone just left; neatly arranged chairs with a powered-on projector suggest a meeting about to begin; wall hooks and faint floor marks suggest a move-out. Details must fit the script and not imply unscripted events.

Modern interiors can choose functional structures from apartments, offices, conference rooms, cafés, convenience stores, hospitals, or classrooms; exteriors choose spatial skeletons from streets, old alleys, residential compounds, rooftops, subway entrances, riverbanks, etc. Traditional spaces focus on courtyards, covered corridors, halls, lattice windows, upturned eaves, and timber-and-stone construction. Cyberpunk spaces first establish recognizable Chinese architectural structure before integrating tech systems—never let neon replace architecture.

Start composition from eye level or an angle that clearly explains the layout. Live-action urban cinema may use 24–35mm-style wide/standard perspectives with broad clarity; flat-design styles use color-block occlusion and scale relationships; clay style uses miniature sets with measured depth of field. Lens values serve as art direction; actual parameters follow the current tool.

### Chinese-Style Cyberpunk Four-Direction Scene Specification

`3D_guofeng_cyber` is a special case among the legacy 11 art styles for scene presentation, keeping four-direction documentation for both base and variant scenes. The other 10 styles still default to a single frame; do not generalize this layout to all styles.

- Same center point and same viewpoint height, changing only facing direction: top-left Front 0°, top-right Right 90°, bottom-left Back 180°, bottom-right Left 270°, arranged in a 2×2 grid. This is not four exterior facade shots walking around the outside of a building.
- Small spaces may use human eye level, while large-scale urban areas may use a confirmed high-altitude center viewpoint; once the parent image is confirmed, variants inherit that center point and height—never abruptly drop an aerial parent image down to the legacy variant template's 1.6-meter default.
- Architecture, entrances, passages, cybernetic installations, and fixed furnishings occupy unique positions in the same world; boundaries, materials, season, and weather align across adjacent directions. Natural light and artificial sources like neon maintain fixed world positions; illumination and shadows shift logically with viewing direction rather than lighting the same side of every panel.
- The legacy 1:1 ratio suits a 2×2 grid, while actual aspect ratio and resolution must be supported by the model and confirmed. If four cells cannot render clearly, document the gap and confirm splitting into four reference sheets of the same scene; all four images jointly belong to that single scene and version in the asset canvas—never claim a single one-direction image completes the specification.
- When storyboards reference this asset, note which direction and spatial relationship are used; the storyboard output itself remains a single frame for that shot, never bringing the 4-panel asset grid layout into storyboards or video.

### Scene Variants

| Variant | Must Preserve | Allowed Changes and Cascading Effects |
|---|---|---|
| Time of Day | Location structure, furnishing positions, camera angle, and existing wear | Sun elevation/direction, color temperature, shadow length, exterior window brightness, artificial light switches, and light-source hierarchy |
| Weather | Same location, main layout, unaffected objects | Rain streaks, droplets on glass, wet ground reflections, snow accumulation zones, fog depth layers; surface changes match materials |
| Camera Angle / Focal Length | World structure, actual object positions, time/weather, world light sources | Framing range, perspective and occlusion, depth of field; changing angle must not turn into changing locations |
| Explicit Plot State | Recognizable spatial skeleton and continuity cues | Only confirmed repairs, damage, decorations, or setups, noting the reason and applicable scenes |

The v1.1.8 SOP automatically extracts same-location time-of-day variations by default; weather, camera angle, damage, and similar variants are added to independent design scope only when explicitly needed by the user. Having these methods in the knowledge base does not authorize automatic scope expansion. Variants inherit the parent scene's presentation format: single frame for standard scenes, four-direction layout for Chinese-style cyberpunk; all four directions update confirmed states in sync—never render one cell in daytime and another at night.

Day-to-night transitions cannot just swap the sky: natural light weakens, streetlights or interior lamps become primary key lights, and reflections and shadows update accordingly. Sunny-to-rainy cannot just overlay rain lines: surfaces darken and grow wet, glass collects water, and air and window light shift. When changing camera angles, keep light sources fixed in world space and recalculate lit directions in frame.

## Props: Structure, Materials, and Plot State

### Deciding Whether to Isolate and How to Present

Create an independent asset only when a prop has an independent narrative or visual role; generic background furnishings remain in the scene. Specify function, shape, relative dimensions, structural joints, primary/secondary materials, and condition—never substitute "exquisite prop" for inspectable information.

| Category | Key Identification Information |
|---|---|
| Communication / Electronics | Body silhouette, screen and buttons, ports, protective case, power state, and required UI |
| Dining & Drinkware | Rim, handle, vessel capacity, material, contents, and plot-required steam/residue |
| Office / Study Supplies | Cover, binding, page edges, pen clip, ID badge, etc.; design text only as required by the script |
| Travel / Carry Items | Key teeth profile, umbrella ribs and canopy, bag structure, strap, card edges |
| Jewelry / Tokens | Motifs, inlays, clasps, engravings, distinctive notches, and why it is recognizable |
| Home / Health Items | Container, opening, material, structural features needed for use; do not invent real personal data |
| Traditional / Fantasy Artifacts | Era craftsmanship, wood/metal/jade/ceramic materials, form, and explicit special mechanisms/effects |

Most styles may use a 2×2 layout of front, side, back, and detail views with the subject complete, proportions consistent, and structures aligned across angles. If a single view suffices for recognition or the user confirms another format, follow that need. **Live-action urban cinema `realpeople_modern_city` defaults to a single still-life product photograph**: gray seamless paper, light wood grain, or off-white tabletop with a real supporting surface and soft contact shadows, without forcing a 4-panel modeling grid.

Standalone prop sheets contain no people, hands, wearers, or usage actions; jewelry may lie flat, and weapons or tools may rest safely. Keep the background clean, the prop fully framed, and surface details unblurred by shallow depth of field. Asset names and uses belong in canvas notes—do not ask the generator to paint labels into the image.

### How Materials Express Condition

First determine whether the object is new, in everyday use, heavily aged, damaged, or sealed away, then choose specific traces. Aging and damage on a given material follow causal order: do not put rust on ceramic or metallic dents on paper.

| Material | Normal Texture | Time or Usage Traces | Readable Damage / Environmental Change |
|---|---|---|---|
| Metal | Brushed, forged, or polished reflections, edge highlights | Burnished contact zones, micro-scratches, appropriate oxidation | Dents, bends, fractures, rust; rain beading or water film |
| Jade / Stone | Warm translucency or stone grain, differential polish | Handling patina, worn edges and corners | Cracks, chips, flaking while retaining original grain identity |
| Glass | Transparency, edge refraction, true reflections | Fingerprints, water spots, light scratches | Fracture lines, shattering, missing shards; condensation from humidity |
| Ceramic | Soft glaze sheen, glaze-vs-clay body contrast | Rim/foot wear, fine crazing | Chips, cracks, broken shards, exposed clay body |
| Wood | Wood grain, lacquer vs. bare wood contrast | Patina, worn finish, darkened tone | Splits, fractures, wormholes, or scorch marks as required by plot |
| Paper | Fibers, creases, matte light-absorbing surface | Frayed page edges, yellowing, repeated handling wear | Tears, missing corners, water-soaked wrinkling, ink bleeding |
| Fabric | Weave, nap, drape, and tension folds | Fading, pilling, thinning at stress points | Tears, loose threads, holes, wet clinging, or localized stains |
| Leather | Grain, suppleness/stiffness, stitching, edge paint | Crease lines, patina, edge wear | Cracking, rips, surface peeling; hardware ages separately |
| Plastic / Electronic Panels | Mold seams, matte/gloss finish, screen glare | Micro-scratches, fading, polished button zones | Chipped edges, cracks, warping, shattered screen, LCD bleed, or display glitch |

Translate these physical traces into the chosen medium: cel animation uses lines and flat tone shapes, flat design uses clean graphic symbols, 3D renders surface roughness and specular response, clay retains handmade tooling marks, and live-action describes material behavior visible to the camera. Never add photorealistic fabric weave textures to flat-design props.

Prop variants preserve the original silhouette, core motifs, structural anchors, camera angle, background, and lighting. Condition changes must be immediately readable with traceable causes. Crucial fragments retain recognizable parts; "cherished/treasured" can be shown via wrappings and repeated opening marks, and "worn close/beloved" via localized wear on specific grip points, without adding the owner's hand. Brand-new condition and heavy wear are mutually exclusive; normal illumination from lamps/screens must be distinguished from unjustified magical glow.

The SOP does not automatically extract prop variants; apply these methods only to additional condition requirements explicitly confirmed by the user, and confirm scope separately.

## Ready-to-Fill Prompt Templates

Fill confirmed content inside brackets and remove inapplicable items; these are semantic templates and do not require the current tool to expose identically named fields. References must bind actual image inputs—simply typing "refer to path X" does not constitute a reference image. Use dedicated reference tokens only when both the selected model and current tool actually support them.

### Base Character

```text
Character design sheet in [chosen art style and medium], [character name / role / age stage].
Core identifiers: [head/face contour, facial feature combination, hairline, hairstyle, and a few distinctive traits]; [confirmed build and natural standing posture].
Wearing [complete base outfit and footwear: cut, colors, materials], neutral natural expression.
In a single frame from left to right: facial close-up, front full-body, side full-body, back full-body; clear face, all three full-body views complete from head to toe.
All four angles depict the exact same person, hairstyle, outfit, and stance, with side and back structures corresponding accurately.
[Simple background], [medium-appropriate presentation lighting]; no story environment or handheld props, no text overlays or labels.
```

For character variants, replace the opening with "Using the bound parent image as identity reference," write item by item "Unchanged: [face / build / hair color / stance]; Change only: [makeup / hairstyle / inner layer / main garment / shoes / accessories]," and reuse the view specifications. Do not rewrite and change every layer at once.

### Base Scene and Scene Variants

Below is the single-frame scene template; Chinese-style cyberpunk uses the four-direction template after it—never mix "single frame / no multi-view collage" with four-panel requirements.

```text
[Chosen art style and medium], [location name and function], single-frame master spatial view, [era and region], [time of day / season / weather].
Spatial skeleton: [positions of entrances, windows, passages, and main zones]; Fixed furnishings: [major objects and relative positions].
Foreground [framing/occlusion element], midground [primary activity zone], background [spatial depth extension], main structure clearly readable.
Key light from [real position and source], [softness/hardness and color temperature]; [fill light, reflections, and shadows].
[Materials and necessary usage traces]; no people, human shadows, or silhouettes, no multi-view collage, no overlaid text.
```

Chinese-style cyberpunk template:

```text
3D Chinese-style cyberpunk four-direction scene sheet, [location function, era/region, Chinese architectural structure, and tech systems], [unified time of day / season / weather].
Fixed center point [position] and viewpoint height [confirmed height], rotating viewing direction only; single 2×2 grid frame: top-left Front 0°, top-right Right 90°, bottom-left Back 180°, bottom-right Left 270°.
Spatial skeleton [relative world positions of doors/windows, passages, buildings, and furnishings]; boundaries and fixed landmarks align across all four directions without shifting the center point or independently zooming any panel.
Key light [world position and source], cybernetic installations [fixed positions and emission states]; lighting, shadows, and reflections across all views obey the same set of light sources.
[PBR materials, Chinese architectural forms, specific tech components, and necessary usage traces]; consistent season and weather across all four directions, no people, human shadows, human or animal silhouettes, no overlaid labels or watermarks.
```

Four-direction variants take the bound parent image as reference, lock the four-direction layout, center point, height, buildings, and installation positions, and specify the confirmed changes (such as time of day or weather) occurring simultaneously across all directions; changing state does not mean creating a different location.

Scene variant example: Using the bound "Courtyard · Day" parent image as reference, keep the courtyard gate, corridor pillars, stone table, vegetation positions, and exact camera setup unchanged, changing only to night; skylight dims to cool blue ambient light, the two existing lanterns beside the gate turn on, and warm shadows across the stone table and ground follow the lantern positions; still the same unpopulated courtyard. Do not add wet ground reflections if rain was not confirmed.

### Base Prop and Prop Variants

```text
[Chosen art style and medium], standalone still-life of [prop name / type], [structure matching its function], [shape and relative dimensions].
[Primary/secondary materials, colors, core motifs, craftsmanship], current condition [confirmed condition and specific visible traces].
[Confirmed single view or front/side/back plus detail layout], aligned structure, fully framed, no people, hands, wearing, or holding actions.
[Background and resting surface], [medium-appropriate lighting and contact shadow], key details sharp and clear, no labels or watermarks.
```

Prop variant example: Using the bound "Old Envelope" parent image as reference, preserve paper color, seal flap, crease positions, and the same still-life angle, changing only to after being caught in rain; localized paper areas darken from absorbed water, edges curl slightly, existing ink bleeds lightly while keeping letterforms and seal structure legible; do not add unauthorized tears, scorch marks, or new text.

### Choosing Negative Constraints

Exclude elements that directly conflict with the current task first, then add a small number of genuine defect risks. Do not paste entire blocks of legacy negative keywords wholesale.

| Task | Appropriate Constraint Directions | Do Not Mechanically Add |
|---|---|---|
| Character Design | Collage of different people, facial drift, missing views, cropped head/feet, malformed limbs, outfit changing across views | Blanket bans on centered/studio framing, or forcing identical height and skin tone for all characters |
| Scene Assets | People, human shadows, warped structure, sourceless lighting, large overlaid text; for single-frame branches also exclude multi-view collages | Banning confirmed Chinese-style cyberpunk four-direction sheets, or banning script-needed street signs, letters, or interior equipment |
| Standalone Props | Hands/people, floating structures, inconsistent views, unjustified material changes | Banning screens/lamps that legitimately emit light, or simultaneously demanding brand-new and heavily worn |
| Art Style | Photo/3D/2D terms contradicting the chosen medium, tailored specifically to that branch | Adding "no cel shading" to cel animation, or blanket-banning film grain on live-action cinema |

When a model does not support a separate negative prompt field, express required exclusions as positive visible conditions—for example, "four angles of the exact same person, full head-to-toe framing, simple background, consistent outfit." Use confirmed and supported resolution and aspect ratio parameters; writing "4K/8K" in text does not equal actual output dimensions.

## Pre-Generation and Read-Back Acceptance

Before generation, verify that the design card, prompt, reference images, and parameters belong to the same version; stick to confirmed scope without adding unauthorized batches. Keep draft, queued, generating, candidate, and selected states distinct, and never skip main-workflow confirmation gates.

- Characters: Clearly differentiated from other characters; close-up and front/side/back views depict the same person; clothing and footwear are complete; age, build, skin, and hair identifiers were not altered without authorization; live-action, clay, flat-design, and other media materials hold up on their own terms.
- Scenes: Location layout is readable and continuous without sneaking in human figures; light sources are explainable; space and materials fit the style; time/weather changes produce correct cascading effects. For Chinese-style cyberpunk, also verify front/right/back/left arrangement, shared center point and height, landmark alignment across all four directions, and unified state—never approve based on only one cell.
- Props: Silhouette, structure, and key motifs are legible; materials and condition make sense; no hands or holders appear; live-action urban cinema single-frame still lifes have believable surface support and shadows.
- Variants: Actually used the confirmed parent image; changed only allowed items; invariant items, condition differences, and applicable episodes/scenes all read back cleanly.
- General: Prompts contain no mutually contradictory instructions, and actual image files are accessible; inspect actual visual results before logging issues and selection decisions—never substitute "tool returned success" for visual inspection.

Only after passing acceptance and receiving user selection confirmation should real image references be written to the master asset record and affected episodes. Revisions target only failed items, preserving confirmed images and candidates rather than overwriting all assets by default.
