# Eleven Art Styles and Visual Rules

This document consolidates v1.1.8 style prefixes, art-direction prompts, and director visual rules into executable knowledge. Read the shared rules first, then read the subsection matching the confirmed art style; for specific asset design and prompt templates, see [assetDesign.md](assetDesign.md). There is no need to access legacy repositories, legacy prompt services, or legacy models.

## Establish Project Visual Conventions First

Save a "Project Visual Convention" in `Canvas/assets.json`, recording the selected style and the following decisions so subsequent assets and episodes reference the exact same version.

| Dimension | Decisions That Must Be Made |
|---|---|
| Narrative World | Era, region, realistic or fictional, tech level; these determine whether characters and objects can appear |
| Medium | Hand-drawn cel animation, flat color blocks, stylized 3D, clay stop-motion, or live-action photography; do not mix mutually exclusive rendering modes |
| Styling & Proportions | Character proportions and facial recognizability, line weight, silhouette language, garment cut; never force the same skin tone, height, and face shape onto everyone |
| Color | Base colors, primary secondary colors, sparse accent colors, and warm/cool shifts at key beats |
| Lighting & Shadow | Primary light source type, direction, softness/hardness, tonal hierarchy; character sheets and story scenes may use lighting suited to their distinct purposes |
| Materials | How skin, hair, clothing, architecture, and props express this medium, and whether wear marks have story grounds |
| Composition & Motion | Spatial layering, common viewpoints, temperament of camera and character motion; specific shots still obey the plot |
| Clarity & Exclusions | Subject recognition requirements, whether fine grain is used, medium contamination to avoid, overlaid text, or excess decoration |

Hex color values are palette references, not fixed pixels across every frame; color temperature, focal length, and lighting ratios express photographic or artistic intent rather than exact parameters every model is assumed to support. Write visible effects first—such as "window light from the left illuminates the right wall"—and add numbers only if needed. Skin tone, hair color, and body build are determined by character design and confirmed specs, never mechanically pulled from a style palette.

Keep the primary light source's world position, fixed furnishings, and materials consistent within the same location. In reverse shots, the left/right placement of a light source within the frame may flip—never treat "left side of frame is bright" as an invariant law across all camera angles. Shifts caused by time of day, weather, turning on lights, or moving into another space must have story grounds.

Scenes generally convey space through foreground framing, midground subject, and background extension; flat styles express depth through occlusion, scale, and color-block layering without forcing optical bokeh. Asset sheets must display identity and structure clearly, whereas cinematic shots choose occlusion, depth of field, and negative space per narrative need.

Prioritize visible objects and medium traits in positive prompts; configure negative prompts separately only when supported by the current model, otherwise rewrite them as positive constraints. Never place "cel-shading" in both positive and negative prompts simultaneously, nor describe live-action photography as PBR engine rendering. Clear subjects do not mean banning all grain and motion blur: distinguish intentional film structure, lens depth of field, and video motion trails from uncontrolled noise, out-of-focus blur, and full-frame smearing.

Items in legacy templates—such as banning modern elements, fixing character skin tone or height, locking light positions, or mandating a specific model—are not cross-project rules. Defer to the user-confirmed world setting, art style, and current model capabilities. Story-functional shop signs, letters, and screen text inside the frame may be preserved; off-screen overlays like subtitles, watermarks, and title cards appear only when explicitly requested.

## 1. 90s Japanese Anime · `2D_90s_japanese_anime`

**Medium & Styling**: Hand-drawn cel flat coloring, slender fluid contour lines, uniform color fills with sparse, crisp shadow layers. The nostalgic, everyday, gentle narrative feel comes from color palette and observation, not full-frame blur or coarse noise. Character expressions stay natural, avoiding ungrounded oversized eyes, infantilization, or exaggerated proportions.

**Palette**: Warm yellow `#F5E6D0` and ivory white `#F5F0E8` as everyday base; pink `#F4D5D5`, sky blue `#87AEC9`, pale purple `#D0C4D6`, and amber `#C9A96E` for emotional layers. Overall medium-low saturation, with accent colors kept local.

| Situation | Lighting & Color Treatment |
|---|---|
| Everyday, campus | Soft natural light balancing warm yellow/ivory with slate blue; clearly preserve window-frame and character shadows |
| Heart-flutter, dusk | Pink or pale orange accents, warm sunset rim light, subtle cool blue retained in the background |
| Night, solitude | Pale blue/lavender ambience creating distance against warm points from windows or streetlights |
| Flashback | Slightly desaturated colors and slightly warmer tone, while keeping faces and line art readable |

**Materials & Assets**: Clothing conveys cotton, knitwear, and uniforms through fold lines and color fills; wood grain and metal reflections are appropriately simplified into hand-drawn textures and highlight lines. Base sheets may use a warm ivory background. Choose school uniforms, shirts, knitwear, or commuter attire per confirmed era—never delete plot-essential devices in the name of "nostalgia."

**Space & Dynamics**: Windows, hallways, rooftops, streets, and trains form everyday spaces; wind-blown curtains, leaves, and raindrops can carry emotion. Common moves include steady observation, slow push-ins, natural head turns, and gaze shifts; increase strong action when the plot calls for it rather than forcing every shot to be slow.

**Positive Anchor Terms**: `90s Japanese anime, hand-drawn cel flat coloring, fine fluid line art, soft warm palette, clear subject, nostalgic everyday texture`. For video, use `hand-drawn cel animation, soft warm tones, clean line art, nostalgic aesthetic`.

**Avoid**: Photorealistic photos, plastic 3D, rampant neon, thick broken lines, large complex gradients, black masses swallowing faces. Never misuse `no cel-shading` and negate the style.

## 2. Chinese Guofeng Anime · `2D_chinese_guofeng`

**Medium & Styling**: Eastern silhouettes and modern Guochao aesthetics combined with Japanese anime cel rendering; delicate brushwork, clean line art, and crisp color planes coexist. Classical spirit emerges mainly from architecture, garment silhouettes, color, and posture—not from haphazardly piling on cloud motifs and gold ornaments.

**Palette**: Moon white `#E8EAF5`, cyan-green `#4A9B8A`, and indigo `#2B4C7E` form primary layers; vermilion `#C93752`, gold `#D4AF37`, rouge `#A94A5F`, and ochre `#965E3E` serve as beat accents. Moderate saturation, with ink-toned lines preserving detail.

| Situation | Lighting & Color Treatment |
|---|---|
| Courtyard everyday, warmth | Moon-white base, small rouge accents, soft side light or window light |
| Mountain forest, ethereal | Cyan-green/moon white, sparse golden rim light, light mist in far distance while foreground stays crisp |
| Palace hall, celebration | Vermilion and gold lead, clear door/window or lantern/candle sources, avoiding full-frame golden wash |
| Moonlit night, confrontation | Indigo, ink tones, and cool moon white, with readable lit planes on character edges or faces |

**Materials & Assets**: Silk reads through flat highlight planes and flowing folds, metal through short accurate highlight lines, and jade through translucent tones and soft color planes; never mix in photorealistic pores or 3D engine parameters. A pale moon-white background helps separate dark hair and garment hems.

**Space & Dynamics**: Folding screens, sheer curtains, lattice windows, upturned eaves, and covered corridors build occlusion and depth; sleeves, ribbons, falling petals, and bamboo leaves add flow. Camera moves may push in slowly or track lightly; action values posture and key silhouettes without letting ornament drown character behavior.

**Positive Anchor Terms**: `Chinese Guofeng anime, neo-Chinese aesthetic, Eastern silhouettes, cel flat coloring, delicate brushwork, clean line art, analogous layered shadows`.

**Avoid**: Live-action photos, heavy plastic 3D, thick black outlines, muddy black shadows, ungrounded Western fantasy or cyberpunk elements; outfits cannot pretend to be costume changes merely via recoloring.

## 3. 2D Flat Design · `2D_flat_design`

**Medium & Styling**: Pure color blocks, geometric shapes, and uniform crisp outlines, with simplified facial features and anatomy. No realistic shadows, gradients, material textures, or 3D volume; "lighting plans" translate here into color-block combinations and value zones, never realistic illumination.

**Palette**: Blue `#3B82F6`, orange `#F59E0B`, white, and gray as foundation; purple `#C084FC`, pink `#FB7185`, pale yellow `#FDE047`, and mint `#5EEAD4` as focal points. Higher saturation is acceptable, provided color count and large block areas stay controlled.

| Situation | Color-Block Plan |
|---|---|
| Everyday, warmth | Large areas of orange and ivory white, with blue as support |
| Heart-flutter, lighthearted | Pink with orange or pale yellow, sparse geometric accents |
| Workplace, rational | Blue, cool gray, white; rectangles establishing order |
| Night scene, flashback | Deep blue/purple with small yellow dots; flashbacks may lower overall saturation |

**Materials & Assets**: Differences among metal, wood, and fabric read through silhouette, local color, and minimal signature lines, with zero highlight gradients, fiber micro-textures, pores, or transparent refraction. Variants keep the original geometric language; cracks use a few clean fracture lines, and wet states do not automatically add volumetric lighting.

**Composition**: Separate foreground and background via overlap, scale, color-zone partitioning, and negative space; circles can convey warmth, triangles direction, and rectangles stability. Relationships arise from concrete layout—no need to assign a fixed emotional meaning to every shape.

**Dynamics**: Clear displacement, silhouette shifts, and clean key poses; static framing or lateral panning is safest. Avoid ungrounded realistic depth of field, orbiting fly-throughs, and gravity-heavy material simulation.

**Positive Anchor Terms**: `2D flat design, vector art, geometric styling, solid color fills, clean uniform line art, partitioned color blocks, negative space, shadowless and gradient-free`.

**Avoid**: `3D rendering, photorealism, shadows, gradients, textures, realistic lighting`. Era and objects are decided by the project—never rewrite a modern world just because legacy templates occasionally contained "ancient style" wording.

## 4. Mature Urban Romance Anime · `2D_mature_urban_romance`

**Medium & Styling**: Mature character proportions, cel shading, crisp fine lines, and dramatic low-key lighting. Refined faces and layered fabrics serve urban relationship drama, conveying emotion through subtle shifts in eyes, lip corners, and brow lines rather than defaulting to chibi or comedic exaggeration.

**Palette**: Pale blue `#B8D4E3`, slate blue-gray `#7A8B99`, ink `#1A1A2E`, and silver `#C0C7CE` as cool base; milky pink `#F2D7D5`, amber `#C9A96E`, and ivory white as emotional warm points. Medium-low saturation with strong light-dark contrast, retaining detail in shadows.

| Situation | Lighting & Color Treatment |
|---|---|
| Heart-flutter, intimacy | Soft warm side/rim light against a cool background, focusing on gaze and facial reactions |
| Workplace, restraint | Window light with slate-blue/silver materials, cleanly separating characters and glass spaces |
| Confrontation, suppression | Hard side light, deeper shadows, tense shifts in lip line or gaze |
| Reconciliation, flashback | Gradually increase amber and pink while preserving existing color continuity |

**Materials & Assets**: Suits, dress shirts, coats, and skirts show tailored folds and fabric differentiation; glass, wooden furniture, and metal read through 2D illustration—avoid adding photography/PBR medium terms for "extreme detail."

**Space & Dynamics**: By apartment windows, office partitions, cafés, and rain-slicked night streets; doorframes and reflections create relational distance. Slow push-ins, still reactions, and averted gazes suit delicate dialogue, with gentle movement of coat hems and curtains supporting emotion.

**Positive Anchor Terms**: `Mature urban romance anime, cel shading, crisp line art, cinematic composition, dramatic low-key lighting, cool base with warm accents, restrained micro-expressions`.

**Avoid**: Live-action photos, 3D plastic look, uncontrolled neon, overly infantilized faces, fabricated ancient settings. Modern computers, phones, etc. exist per script—do not carry over legacy exclusions that contradict modern scenes.

## 5. 3D Anime Render · `3D_anime_render`

**Medium & Styling**: Stylized 3D with genuine spatial volume, retaining cel-like crisp silhouettes and high-detail yet art-directed materials. Warm urban slice-of-life sensibility coexists with dimensional cartoon styling; follow confirmed character designs for proportions, never demanding "stylized proportions" and "strictly forbid cartoon proportions" at the same time.

**Palette**: Warm orange `#F5A673`, sky blue `#87AEC9`, pink `#F4D5D5`, mint `#9DC2A5`, amber, and ivory white. Bright and lively without turning neon, with soft light-dark transitions and crisp silhouettes.

| Situation | Lighting & Color Treatment |
|---|---|
| Morning, everyday | Soft natural light, warm yellow/ivory paired with cool skylight |
| Café, home | Warm side light, preserving dimensional layering on cloth and wood surfaces |
| Work, campus | Neutral overhead light and ambient fill, avoiding an overly warm full frame |
| Dusk, night scene | Amber rim light, pink-orange local accents; night warm lamps contrasted against blue space |

**Materials & Assets**: Clothing has believable folds, metal has stylized specular highlights, and food has appetizing warmth; skin avoids photorealistic pores or waxy specular shine. Model fidelity focuses on faces, hands, garment edges, and prop silhouettes.

**Space & Dynamics**: Doors, windows, corridors, and staircases build dimensional depth; clouds, car headlights, and curtains may move gently. Motion is smooth and naturally balanced in center of gravity, with camera moves following spatial paths rather than borrowing clay stop-motion's stepped rhythm.

**Positive Anchor Terms**: `3D anime render, cel-like texture, crisp silhouettes, high-detail stylized materials, soft warm cinematic lighting, three-dimensional space`.

**Avoid**: Photorealism, cheap plastic, low-poly geometry, crushed black shadows, complete flattening; never overwrite character identification descriptions with material jargon.

## 6. Chinese Traditional 3D · `3D_chinese_traditional`

**Medium & Styling**: High-precision 3D modeling, believable PBR materials, contact shadows, and spatial depth; traditional Eastern forms serve as the structural spine. Classical temperament comes from architecture, craftsmanship, and lighting—not from slapping depth of field onto a 2D illustration.

**Palette**: Moon white `#E0E8F0`, cyan-green `#4A8C7E`, vermilion `#B22222`, indigo `#3B4B7C`, gold `#D4AF37`, and ink. Overall moderate saturation; red and gold may be ornate without overpowering characters and scene architecture.

| Situation | Lighting & Color Treatment |
|---|---|
| Palace, celebration | Red-gold and moon white, layered door/window light and lanterns, metal highlights never blown out |
| Mountain forest, tranquility | Cyan-green/moon white, thin volumetric light, separating near-ground material from distant air |
| Indoor warmth | Local rouge/gold warm light; wood, silk, and jade each show distinct reflectance |
| Moonlit night, threat | Indigo/ink cool base with sparse warm accents or crisp rim light |

**Materials & Assets**: Silk shows woven sheen and drape; wood shows grain and natural patina; metals differ in reflectivity and roughness; jade is warm and translucent; ceramics carry glaze. Each material behaves differently rather than flattening into uniform plastic. Character turnaround sheets may use neutral gray backgrounds so white robes do not lose their edges.

**Space & Dynamics**: Upturned eaves, Dougong brackets, roof tiles, and window lattices have accurate joinery; folding screens and gauze curtains participate in light transmission and occlusion. Sleeves, ribbons, and foliage move with clear wind sources; steady push/pull or gentle orbits showcase space, without restricting plot action to "all slow motion."

**Positive Anchor Terms**: `Chinese traditional 3D, high-precision modeling, PBR physical materials, traditional Chinese palette, Eastern architecture and attire forms, volumetric lighting, contact shadows, spatial depth`.

**Avoid**: Low-poly models, coarse textures, uniform plastic sheen, flat illustration, ungrounded cyber or Western fantasy; live-action photography is likewise not this branch's default medium.

## 7. Clay Stop-Motion · `3D_clay_stopmotion`

**Medium & Styling**: Hand-sculpted clay characters, miniature sets, and stop-motion photography feel. Rounded silhouettes, tiny thumbprints, tool marks, and material imperfections belong to the style and must not be smoothed away as defects.

**Palette**: Cream `#F5E6D0`, terracotta red `#C96E5A`, sky blue `#87AEC9`, pale purple `#D0C4D6`, amber, mint, and ivory white. Warm and gentle, with the tactile quality of hand-mixed pigment.

| Situation | Lighting & Color Treatment |
|---|---|
| Everyday, indoor | Soft theatrical side light, cream and terracotta tones, light yet visible shadows |
| Nature, whimsy | Miniature plants with warm practical lights, local accents rather than full-frame glow |
| Night scene, flashback | Pale blue ambience with small warm lamps; flashbacks may lower saturation without erasing clay texture |

**Materials & Assets**: Hair is sculpted from grooved clay strands rather than photorealistic single hairs. Faces and clothing may retain sculpting fingerprints; real small scraps of fabric, wood, and metal may serve as miniature props as long as scale matches the handcrafted world. Base sheets may use a warm cream background.

**Space & Dynamics**: Tabletops, flowerpots, books, and brick walls reflect miniature set scale; shallow depth of field reinforces the small-scale model look, while protagonist eyes, silhouettes, and key props must stay sharp. Motion carries slight stop-motion stepped cadence and hand-adjusted tactility rather than becoming silky-smooth digital 3D.

**Positive Anchor Terms**: `Stop-motion clay animation, hand-sculpted, crisp clay texture, tiny thumbprints, miniature set, soft warm lighting, shallow depth of field with sharp subject`.

**Avoid**: Glossy plastic toys, overly perfect digital surfaces, flat vector art, cel-shaded outlines, harsh neon, full-frame blur; ungrounded high-speed whip pans and continuous spins destroy the handcrafted shooting feel.

## 8. Guofeng Cyber 3D · `3D_guofeng_cyber`

**Medium & Boundaries**: High-precision 3D and PBR materials where Chinese forms are the primary body and functional structures plus tech lighting serve concrete uses. Legacy knowledge spans both traditional-leaning and explicitly cyber contexts: when no tech cues exist, never attach cybernetics to characters or hang neon onto buildings on your own.

**Palette**: Traditional bases such as moon white, cyan-green, and indigo, with vermilion/gold as ceremonial layer and cyan-blue or magenta-purple emissives as controlled accents. Lock the main colors of traditional objects first, then set the color and brightness of tech components; avoid drowning the whole frame in cyan-purple bloom.

| Situation | How Traditional Structure and Tech Layer Combine |
|---|---|
| Palace hall, ritual | Vermilion pillars with metal/holographic localized details, structure itself still legible |
| Garden, residence | Window lattices, folding screens, and wood/jade materials housing tiny sensors or projection units |
| Urban business, transit | Neo-Chinese glass curtain walls, mortise-and-tenon-inspired metal frames, stations and signage with Chinese geometry |
| Rainy night market, suspense | Chinese alleyways and sign silhouettes, controlled light strips reflecting on wet pavement, shadows keeping real materials |

**Materials & Assets**: Silk may weave in fine circuitry; jade pairs with titanium, bronze with mechanical joints, and traditional hairpins with compact functional modules. Every design must state carrier, attachment method, and purpose; never float disconnected glowing glyphs. Keep ports, light locations, and garment layers consistent across angles.

**Character ID Template**: `[Age/role], [two or three mutually distinguishing facial and hairline traits], [character temperament], [posture and garment silhouette], high-precision 3D, neutral expression, clear face`. Legacy base character files provided only extreme facial close-up seeds; this workflow further completes full facial and front/side/back full-body ID sheets without mistaking an extreme close-up for a complete character asset.

**Scene Sheet Special Case**: Base and derived scenes use a 2×2 four-direction setup around the same center point: top-left front, top-right right, bottom-left back, bottom-right left. All four views share eye-level height, world positions of buildings and devices, time/weather, and light sources, with variants inheriting the parent layout; for concrete methods and templates, see [Four-Direction Scene Design](assetDesign.md#guofeng-cyber-four-direction-scene-design). Storyboard outputs are single frames—never inherit the 4-panel grid layout from the design sheet into the finished film.

**Space & Dynamics**: Upturned eaves, carved windows, and landscape forms coexist with functional projections; user action precedes device feedback. Sleeves and mechanical parts carry distinct weight; steady camera moves and tech state changes serve the action rather than jittering, glitch-flashing, or blasting light randomly.

**Positive Anchor Terms**: `Guofeng cyber 3D, high-precision modeling, PBR materials, Chinese forms at the core, traditional materials integrated with functional structures, controlled emissives, unified traditional base and tech accents`. Strip cyber and emissive terms in purely traditional contexts.

**Avoid**: Generic cyber cities lacking Chinese architecture, wall-to-wall neon, blown-out bloom obscuring materials, floating accessories, causeless energy VFX. Legacy `prefix.md` stated only "no prefix needed," so these executable conventions derive from art and director rules in the same directory rather than inventing a missing legacy prefix.

## 9. Ancient Chinese Live-Action · `realpeople_ancient_chinese`

**Medium & Styling**: Live-action cinema photography in a classical Chinese world. Natural skin texture, real hair strands, and fabric gravity, with attire and architecture obeying the confirmed era or fictional setting; describe with filmable materials and light sources, avoiding 3D engine jargon.

**Palette & Lighting**: Moon white, indigo, ink, and silver-gray form the classical base, warmed lightly by amber/gold/rouge. Color-temperature ranges in legacy prefixes and director files were not wholly consistent, so do not lock one numeric value across every scene; anchor instead on the source and effect of skylight, moonlight, window light, and candlelight.

| Situation | Lighting & Color Treatment |
|---|---|
| Courtyard, daytime | Natural diffused skylight, clear separation between figures and timber/stone architecture |
| Private chamber, warmth | Side illumination from warm candle/window light; silk and skin never overly glossy |
| Moonlit night, solitude | Indigo ambience with silver-white edges, localized warm lamp, silhouettes retained in shadow |
| Ritual, confrontation | Light-and-shadow slicing via screens or window lattices, stronger contrast and clear eye lines |

**Materials & Assets**: Silk, hemp, and cotton differ in drape and weave; metal, jade, and ceramic reflect differently; skin retains texture even after makeup rather than being retouched into silicone smoothness. Age and wear depend on character and object history—never distress everything uniformly.

**Space & Dynamics**: Curtains, archways, corridors, and courtyard plants create framing and depth. Sleeves, loose hairs, and raindrops have physical causes; dramatic dialogue scenes stay understated, martial scenes move at plot speed, and camera choices help the audience read action and relationships clearly.

**Positive Anchor Terms**: `Ancient Chinese live-action cinema photography, natural skin detail, real fabrics and materials, clear light-source direction, classical Eastern space, sharp subject, cinematic framing`.

**Avoid**: Plastic skin, heavy airbrushing, 3D game characters, 2D anime, era-breaking modern objects, blown-out exposure, and heavy filters. Asset turnaround photos may be centered and use studio soft light—do not carry over the storyboard template's "strictly forbid centering or studio lighting."

## 10. Live-Action Urban Cinema · `realpeople_modern_city`

**Medium & Characters**: Restrained, observational contemporary Chinese urban cinema. Everyday authenticity, natural asymmetric stance, micro-expressions, and physical weight matter more than polished model poses. Preserve pores, fine lines, tiny moles, stray hairs, and garment wear; these are identification cues and must never be airbrushed out for "HD clarity."

**Light Sources First**: Color comes from real daylight and practical fixtures. Mist gray, urban white, and navy are common bases; morning sun, sunset, desk lamps, and streetlights can be warm, while skylight, fluorescents, and screens can be cool. State where the key light comes from first, then describe bounce and fill—never slap a blanket teal-and-orange or tea-toned filter over everything.

| Situation | Executable Lighting Recipe |
|---|---|
| Daytime office, relaxed daily life | Large window light softened by curtains; screens or room lights provide only local fill |
| Warm home life, street-level bustle | Warm practicals from desk lamps, pendants, or streetlights lead; cool white shopfronts counter locally |
| Rainy night solitude | Cool skylight ambience, warm streetlights reflecting on wet pavement, raindrops on glass scattering highlights |
| Suspense, late-night vulnerability | Clear single-side hard light or one small lamp, with faint shapes and detail retained in shadows |
| Dusk into night | Fading sunset coexisting with blue-purple sky and newly lit warm lamps; light switches follow time logic |

**Cinematography Grammar**: 24–28mm can emphasize spatial enclosure, 35mm suits person-and-environment coexistence, 50mm suits objective gaze, 85mm compresses backgrounds to focus emotion, and telephoto conveys distant observation; treat these as framing guidance rather than mandatory parameters on current models. Allow subtle handheld breathing, gimbal tracking, static observation, and rack focus.

**Asset Distinctions**: Characters are facial and front/side/back full-body records from the same studio shoot, with natural, consistent posture. Scenes are single empty-space photographs retaining lived-in cues like floor scuffs, fingerprints on window glass, half a glass of water, or a crooked chair. Props are single still-life photos on a real tabletop or gray seamless paper with directional natural shadows—never default to 4-panel modeling sheets.

**Materials & Environment**: Slight cotton creases, faded denim, leather creases, micro-scratches on metal, water stains on concrete, and glass reflections show real use. Regional authenticity comes through architecture, streets, greenery, object design, and purposeful local signage; never demand brands or legible long text appear out of thin air on every prop. Brand-new condition is allowed when the plot calls for newly purchased items.

**Dynamics & Grain**: From leaning forward to standing up, from gripping a cup to touching the table to releasing fingers, spell out action causality; wind in curtains and passing headlights must have real sources. Moderate fine film grain and natural video motion blur may be retained while keeping the subject legible—never strip them via generic "no noise / no grain" templates.

**Positive Anchor Terms**: `Live-action urban cinema photography, contemporary Chinese city, natural light and practical location lighting, real skin texture, worn clothing creases, lived-in traces, restrained micro-expressions`. Supplement per shot with `handheld camera breathing`, `film grain texture`, or `smooth camera movement` rather than stacking all at once.

**Avoid**: CG/PBR/game engines, plastic masks, poreless airbrushing, ungrounded pristine showrooms, runway poses, rampant neon, and cheap filters. Never merge this branch into the polished sweet-romance realism below.

## 11. Urban Sweet-Romance Realism · `realpeople_urban_modern`

**Medium & Styling**: Live-action photorealistic photography with warm everyday life, direct relational expression, relatively polished modern styling, and strong light-dark contrast. Retain skin and material detail while aiming for "authentic yet attractive," distinct from the observational, incidental, gritty realism of the previous branch.

**Palette**: Cream white `#F5F0E8`, refined gray `#8A8A8A`, and cool blue `#5E7485` as urban base; creamy pink `#F4D7D5` and amber `#C9A96E` for intimate focal points; silver `#C0C7CE` and warm beige-gray for modern materials. Medium-low saturation, strong contrast, and cool base with warm accents—not low-contrast pastel wash from start to finish.

| Situation | Lighting & Color Treatment |
|---|---|
| First meeting, everyday | Cream/gray base, localized warm light, clear tonal separation between subject and background |
| Work, conflict | Gray/cool blue, cool white ambient light with deeper shadows while keeping facial detail |
| Heart-flutter, date | Warm side light falling on the relational focal point between characters, accented with creamy pink/amber |
| Reconciliation, night stroll | Cool shifting to warm; night window light or warm streetlight spots coexisting with cool backgrounds |

**Materials & Assets**: Suit tailoring, shirt weave, glass reflections, metal devices, and wooden furniture must all read clearly and credibly. Hair strands are cleanly layered without looking like wigs; character skin tones and proportions remain governed by specific individuals. Accessories sharpen recognition and must not appear or vanish arbitrarily between shots.

**Space & Dynamics**: Apartments, offices, cafés, subways, elevators, and corridors reflect commuting and pauses; window frames, glass, and doorways express relational distance. Gentle slow push-ins, tracking shots, and reaction shots strengthen connection, with key actions and gaze directions made concrete.

**Positive Anchor Terms**: `Modern urban live-action photorealistic photography, strong contrast, crisp skin and fabric detail, modern tailoring, real materials, cool base with warm accents, warm relational expression`.

**Avoid**: Anime/CG media, heavy airbrushing, low-contrast heavy soft focus blanketing everything, harsh neon pollution, and ungrounded ancient attire or architecture. City neon signage needed by the plot is allowed; never copy contradictory legacy lines that give a neon night recipe while simultaneously banning all modern colors.

## Grounding Style into Assets and Storyboards

1. Select the medium and primary visual rules from the branches above; any hybrid style must specify which branch leads and which dimensions are blended as a pending proposal—never mix silently.
2. Record the concrete palette, character styling boundaries, scene light sources, and material expressions on the asset canvas; write "which rules are adopted and which are adjusted for this series' setting," rather than writing only a style name.
3. Each asset prompt pulls only rules relevant to that asset category. Never stuff an entire cityscape vocabulary into a character sheet, mix characters into scene assets, or put an actor's hands onto a prop sheet.
4. Storyboards inherit confirmed assets' faces, outfits, spaces, and base light/color, adjusting only shot size, camera position, action, and expression per shot. Director-requested emotional color shifts must state the triggering scene and continuity.
5. Check whether positive and negative terms conflict, whether materials cross media, and whether fine details bury distinguishing traits; judge whether the style holds up only after actually reading back the generated images—writing a prompt does not mean the result achieved it.
