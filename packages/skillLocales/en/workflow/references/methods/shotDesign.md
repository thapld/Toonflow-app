# Shot Design

S4 visual decisions for every shot: what the audience must understand in this shot, what shot size and focal length to use, what composition establishes first, whether the camera moves, and where people stand in space. Model-agnostic.

## 1. Give Every Shot a Viewing Task First

The first decision for a shot is not shot size or camera movement, but **what the audience must understand at this exact moment**: whether they know before or after the characters, whether to move closer or maintain observational distance. Write this one sentence first, then find the action, face, object, or spatial relationship that carries it.

Every shot must fall into one of three changes: a new plot event occurs; a character changes understanding or tactic; or the audience gains new information. A shot that adds no information must state what it is waiting for—waiting for an outcome to land, waiting for a hesitation to surface; if you can't state it, the shot is wasted.

Working backward from a visual idea is fine, provided you backtrack through six steps: viewing subject → what must be seen simultaneously → shot size & camera placement → composition → whether to move → which visible state it ends on. Filling in shot sizes and camera moves without being able to say what the audience should understand equals having made no decision.

## 2. Choose Shot Size by Information Scope

Shot size is an information-scope switch, chosen by the task this shot must hold—not by emotional intensity.

| Shot Size | Solves First | Check When Using |
|---|---|---|
| Extreme Long Shot (ELS) | Geography, scale, human-to-environment ratio | Small figures remain locatable; do not also demand reading expressions or text |
| Long Shot (LS) | Path of action, predicament, approaching or leaving | Environmental info genuinely affects this beat |
| Full Shot (FS) | Full-body action, blocking positions, spatial constraints | Hands, feet, target, and action result are all inside the frame |
| Medium Shot (MS) | Dialogue, two-person dynamics, body-object interaction | Hands and props that need to be seen are not cropped out |
| Close Shot / Medium Close-Up (MCU) | Reactions, eyelines, breathing, shifts in speech | Space is already established; do not use close framing to hide character teleporting |
| Close-Up (CU) | Decisive detail on face, hand, or key object | Clarify the exact part and info to be read; leave enough recognition time |
| Extreme Close-Up (ECU) | Concentrated viewing of minimal info, or deliberate concealment of the whole | The detail does not carry spatial exposition for the entire scene |

When two actions must simultaneously prove cause and effect, do not cut to an isolated close-up for "strong emotion"—cropping out the hand showing "who handed what to whom" is the wrong choice. Nor is there a rule forcing every scene to go wide-to-tight.

Vertical videos default to medium-close and close-up framing, using foreground/background depth instead of lateral spread; use extreme long shots sparingly.

## 3. Composition: Draft Without Jargon First

Write first: which people and objects must appear together, at which anchors, and what the audience should understand from their relationship. Then revise three times:

1. **Test mutual relationships**: to show two people fighting over one object, you cannot crop out the crucial hands; if one person blocks another's path, depth layers and the blocked passage must be legible. Express relationships through spacing, orientation, relative size, and occlusion.
2. **Simulate the viewer's eye**: when zoomed out to thumbnail size, which subject stands out first, can the eye find the action target next, and are clues exposed too early?
3. **Walk the action through the frame**: does empty space accommodate the next path, will the subject exit frame after moving, and has the relationship changed when they stop?

Only after these three passes choose centered, symmetrical, rule-of-thirds, or another layout. Position itself has no fixed symbolic meaning: screen left does not inherently represent the past, nor does tilt inherently mean suspense. Moving characters around without motivation just to satisfy composition, or lining important objects up in a row expecting viewers to read them one by one, is staging for poses instead of drama.

## 4. Movement: Decide Whether to Move First

When a locked-off shot presents the change completely, locked-off is the right answer. To move, you must state three things: what new information the movement adds, how it changes the viewing relationship, and the starting and ending frames.

**One primary movement axis per shot** (only from X to Y). If a combination is truly required, specify sequential phases and the pivot trigger, and never demand mutually exclusive push/pull and pan/tilt simultaneously. For movement texture (handheld, stabilized follow), writing "slight natural shake" or "smooth lateral tracking" is enough—do not pile up rig names.

The easiest mistakes to write for each of the ten camera moves:

- **Pan / Tilt**: viewing position does not translate; you cannot pan through an obstruction.
- **Track / Truck (lateral move)**: viewing position genuinely shifts; not the same as panning in place.
- **Push-in / Pull-out (dolly)**: specify start/end shot sizes and newly revealed content, not just "slow emotional push-in."
- **Follow / Lead (backing ahead of subject)**: who is followed, from which side, and to where; the path cannot pass through walls.
- **Boom / Crane**: specify height change and visible payoff; do not add a grand aerial shot to every scene.
- **Orbit (arc)**: requires already-established spatial support; screen direction cannot be lost at the end.
- **Zoom**: viewing position stays fixed; cannot substitute for camera movement or reveal occluded objects.
- **Dolly zoom (vertigo)**: subject size stays steady while background relationships shift markedly; use only when genuinely needed.
- **Whip pan**: motion blur cannot swallow actions or clues that must be seen clearly.
- **Dutch / Axial roll**: neither an orbit nor a permanently fixed tilted framing.

In-shot push/pull and zoom capabilities vary by model: in Seedance body text, convert them to hard cuts plus forward/backward camera repositioning, or split into two generations; MiniMax H3 can use the camera-movement terms from its vocabulary directly.

## 5. Spatial Map Before Storyboard

**Never reverse the order: floor plan first, blocking second, storyboard third.** The map is the inter-shot contract: write it once per scene and paste it verbatim into every shot of that scene; rewriting it once equals swapping in a different map for the model.

**Nine map items**: camera position, facing direction, foreground, midground, background, landmark positions, character positions, movement paths, and lighting direction. Missing even one means it is incomplete. Map word count comes from naming concrete items, not adjectives—every piece of furniture, every distance, and every shadow direction is a verifiable fact.

**Real-world placement precedes screen left/right**: establish actual relationships among characters, props, light sources, and routes from landmarks first, then decide where this shot looks from, and only then convert into screen left/right and foreground/background. After a reverse shot or move, re-check eyelines, entry directions, and occlusion: screen position may change with viewing direction, but real-world placement cannot rearrange without cause. Distinguish a character's own left hand from screen left; switching an object between hands requires an action, and wounds or clothing cannot mirror across a reverse cut.

## 6. Orientation, Axis, and Distance

- **Write camera placement using world anchors + character's own side**: "at the end of the bar farthest from the entrance," "from his front-right." Never write "bottom-left corner"—models confuse character left with viewer left and mirror the scene.
- **Lock the 180-degree axis in one sentence**: which side the camera stays on, Character A always on screen left, Character B always on screen right, never crossing the line. When crossing the axis is necessary, use visible movement or re-establish space so viewers follow.
- **Write torso and eyeline on separate lines**: "Torso faces the window; eyes locked on her; only after the line finishes does his head turn." Merging them into one sentence causes the model to tangle both into one motion.
- **Write distances as constraints, not vague placement**: "within 1 meter" and "back against the wall" are verifiable; "nearby" and "next to" are not.

Interpersonal distance follows four zones—**when distance changes, the beat changes**:

| Zone | Distance | Used for |
|---|---|---|
| Intimate | < 0.5 m | Love or violence |
| Personal | 0.5–1.2 m | Trust |
| Social | 1.2–3.5 m | Business, guardedness |
| Public | > 3.5 m | Alienation, hierarchy |

**Seven facts per person**: screen position, world position, distance to landmark or other person, torso orientation, eyeline direction, movement direction, and depth layer (foreground / midground / background). Missing any one prompts the model to fill in a default. For static ensemble, talking-head, or product shots without blocking movement, position, orientation, and eyeline are sufficient.

## 7. Focal Length: Choose Purpose First, Write Visible Results

The six focal-length tiers are a menu of purposes, not a continuous slider for arbitrary mid-values. Pick purpose first, then tier; in the prompt, write **visible results**, not lens models or f-stops (video models barely respond to gear specs).

| Tier (diagonal FOV) | Purpose | Camera distance | Writable visual result |
|---|---|---|---|
| ~107° | Large-scale geography, immersion | 0.5–0.8 m | Extreme depth of field, sharp throughout; foreground objects loom huge; straight lines stay straight, no fisheye |
| ~84° | Action within environment, close-in characters | 1–1.5 m | Camera close in, environment remains visible around subject; frame-edge lines stay straight |
| ~47° | Documentary, neutral | 3–5 m | Natural human-eye perspective; shot-size differences come strictly from camera distance |
| ~29° | Medium portrait | 4–6 m | Shallow depth of field, sharp subject, softly melted background |
| ~18° | Emotional close-up, voyeuristic | 6–8 m | Only a thin focal plane remains sharp, everything else dissolves into heavy bokeh; background compressed |
| ~8° | Distant observation, spying | 20–25 m | Depth flattened; out-of-focus foreground occlusion covers lower 30–40% of frame, framing subject far away |

- **Content determines angle of view**: stuffing tiny details into an ultra-wide or crowds into a telephoto doesn't merely look worse—the whole shot collapses.
- **One content type per shot**: demanding a face, geography, and macro detail in one shot guarantees camera drift; split out an insert shot.
- **47° means "no style," not "default"**: defaulting an entire film to 47° yields zero lens personality. Use it only when neutral documentary feel is genuinely desired.
- **8° must include foreground occlusion**; without occlusion, you only get a blurry long lens shot, not distant surveillance.
- **Wide angles must pair with camera distance**; without distance, the camera won't move in and space won't expand.
- Use only one angle convention per draft (consistently write diagonal FOV), or drop degree numbers and keep only the visual result.

Rewrite contradictory or empty lens terms into "angle of view + distance + result": `wide-angle close-up` (distorts the face), `telephoto wide shot` (model picks one), `ultra-wide on a face`, `single shot zooming from wide to close-up` (in-shot zoom), or bare `extreme wide shot` / `establishing shot` (frame empties out, people pushed far away). Writing only "no wide angle" is not an instruction—you must specify the desired angle of view.

## 8. Scale

When scale has only one reference source, the model invents its own—and a different one in every shot. **Write the three-piece scale kit together**: real-world dimension, frame proportion, and comparison object.

- Clamp height from both ends: "not a single centimeter taller than him; when uncertain, err slightly shorter."
- Four-piece kit for non-human scale: absolute dimension ("thirty meters tall"), part analogy ("open palm as wide as a family sedan"), relative silhouette ("at least five times taller than the person beside it in every frame"), and framing test ("frame cannot fit both head and feet"). Writing "huge" alone does nothing.
- Indoors, pair centimeters with body parts: "railing 110 cm high; against a 185 cm person, the top rail sits just above the belt."
- **When >15 people share the frame**, change phrasing: build the crowd as one asset, add a few foreground extras, and write "bodies filling the edges of the frame" without stating a number—writing "hundreds of people" generates five.
- State counts frame-by-frame for props in action; explicitly exclude extra elements with exact counts ("only two iron rails, no platform or canopy").

## 9. Common Failures

| Symptom | Cause | Fix |
|---|---|---|
| Shot drifts back to a medium shot on its own | Angle of view not locked | One angle per shot; change only on hard cuts |
| Face stretched and distorted | Wrote "ultra-wide / extreme wide" on a face | Pick tier by purpose; specify degrees plus distance |
| Frame empties out, people pushed far away | Bare "extreme wide shot" / "establishing shot" | Write angle, distance, and result together |
| Camera move gets averaged out and fails | Compound camera moves in one shot | Keep only one primary axis |
| Space falls apart as soon as camera moves | Single front reference cannot support 3D volume | Add an opposite-side angle; use 3/4 view for location sheets |
| Characters teleport, swap sides, or cross axis | No single immutable spatial map per scene | One map per scene, pasted verbatim into every shot |
| After reverse cut, sofa jumps to same side or door vanishes | Camera relationship not rewritten for reverse shot | Rewrite viewing relationship for that shot without rebuilding the scene |
| Wrote "he is on the left," foreground/background jump wildly | Missing items from the seven facts | Fill in position, orientation, eyeline, and depth layer |
| Same object changes size across shots | Scale had only one source | Use the three-piece scale kit |
| Crowd collapses into three to five people | Crowd treated as countable individuals | Treat crowd as one asset; write edge bodies, no headcount |
