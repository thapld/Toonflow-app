# Preferences

This file provides **recommended values and field descriptions**, not active preferences; habits for a specific project are written into `AGENTS.md` in the project directory only after the user confirms them item by item. General rules live in `SKILL.md` and `references/sop/`.

## Where It Lives

This file holds **recommended values and field descriptions**. Preferences for a specific project belong in **`AGENTS.md` in the project directory** (at the same level as the canvas)—never write them back into this file.

`AGENTS.md` has four fixed sections: Visual Style, Models, Aspect Ratio, and Production Preferences.

```markdown
# AGENTS

## Visual Style
(Paste the finalized visual style text verbatim in English; do not include the confirmation image)

## Models
- Image: (To be confirmed)
- Video: (To be confirmed)

## Aspect Ratio
- Primary frame: (To be confirmed)
- Ratio: (To be confirmed)
- Variants: (To be confirmed)

## Production Preferences
- Canvas organization: (To be confirmed)
- Asset library: (To be confirmed)
- Naming: (To be confirmed)
- Review: (To be confirmed)
- Video audio: Generate audio enabled by default (generated in the same pass when supported by the model)
```

Preserve any other content the user originally wrote in `AGENTS.md`, and only modify these sections. **Do not add new sections yourself**: project briefs, plotlines, category choices, and one-off decisions (such as "skip generation this time") go into the project's working draft or status file, not into `AGENTS.md`.

## Models and Prompt Rules

Recommended models (ask the user first; write only after confirmation):

| Item | Recommendation |
|---|---|
| Image model | Latest "Omni Image" from ToonFlow providers, starting at the lowest resolution tier |
| Video model | Latest Seedance from ToonFlow providers, starting at the lowest resolution tier |

The lowest tier is the starting point: step up only when final delivery requires higher image quality, never by default.

## Aspect Ratio and Format

Aspect ratio is a project engineering preference and is not written inside SOPs. Set it before starting production:

| Item | What to Record |
|---|---|
| Orientation | Portrait, landscape, or both |
| Primary ratio | `9:16`, `16:9`, `6:7`, or `1:1`—set one primary ratio per project |
| Variants | Whether additional cutdown/ad-placement ratios are needed |
| Resolution tier | Lowest tier recommended; step up only if needed |

Common formats (starting values, not mandates): portrait `9:16`, `6:7`; landscape `16:9`; square `1:1`. Which one to use is determined by project preferences.

**Prompt format follows the selected model.** For video, read `references/methods/formatRules/seedance.md` when using Seedance, or `references/methods/formatRules/minimaxH3.md` when using MiniMax H3; for asset images, read `references/methods/formatRules/assets.md`. Use only one video format per video—never run two side by side. If switching to another model without a dedicated file, follow the closest matching format file, tell the user this model has no ready-made format rules, and test 1 clip before batch generating.

## How to Use

- Before starting work, read the project's `AGENTS.md`; if missing, create a **To be confirmed** template without pre-filling defaults.
- **No silent defaults.** Ask about models, aspect ratio, and assets & canvas one by one, one per turn; if the user already stated something clearly, repeat it back for confirmation and count it as asked; write each item as soon as it is confirmed, and leave unconfirmed items as "To be confirmed". Only fill in the recommended value if they say "up to you", while explaining what you chose and that it can be overridden; that reply covers only the item currently being asked—continue asking the next item normally.
- For missing or uncertain details, ask one at a time—never throw out five questions at once.
- Priority order: what the user explicitly states on the spot > these preferences > methodology defaults.
- If the user changes their approach: follow the new approach first, then update that entry afterward with the date.
- Do not write project content, plot details, or one-off decisions here. Record only reusable habits.

## 1. Assets and Canvas

**Default: everything on one canvas.** Assets, the visual style node, and the shot cards and video nodes for every episode (or every clip) all sit on the same canvas, separated into regions. Propose this first when asking about canvas organization; if the user says "either is fine" or "up to you", lock this in.

| Approach | How It Is Laid Out | When to Use |
|---|---|---|
| Everything on one canvas (default) | Asset region, visual style node, and episode regions share one canvas | Most projects; single videos and series alike |
| One canvas for assets + one per episode | Assets live together on one canvas, each episode has its own canvas, and episode canvases reference assets | Only when the user chooses it, such as long series they want to manage separately |

Asset library: put finalized assets into the asset library as a single master copy; keep references on the canvas instead of duplicating copies.

## 2. Canvas Layout

- Place the visual style text node at the very top, with the asset region underneath; give each episode its own region arranged left-to-right by episode number, with shot cards on the left and video nodes on the right inside each region. When split across multiple canvases, keep shot cards on the left and video nodes on the right inside each episode canvas as well.
- Connections: wire shot cards in sequence to their video nodes; keep the visual style node standalone with no wires attached.
- When content grows large, separate into regions and zoom to navigate instead of splitting the canvas on your own; only split if the user asks to split.
- When to put items on the canvas: create the visual style text node as soon as visual style is finalized; create text nodes for scripts and asset tables as soon as they are finalized; create a shot-card text node as soon as each prompt is finalized. Only skip to writing the working draft alone when the canvas is unwritable (tool error or no canvas tool), and note that in your reply; "haven't reached that step yet" or "save text first" does not count as unwritable. Move them onto the canvas once writable.

## 3. Naming

- Canvas: one by default, using the project name; name regions `Assets` and `Episode N`. Only when the user chooses to split are canvases named `ProjectName-Assets` and `ProjectName-Episode N`.
- Nodes: use character names for characters, scene names for scenes, and shot numbers for shot cards.
- Assets: `Character-State-Version`; give a new state a new name instead of overwriting old files.
- Versions: `v1`, `v2`; never use `final`, `latest`, or `revised`.

## 4. Asset Library and References

- Only add an asset to the library after it passes ten consistency tests; anything that fails does not enter the library.
- Use references on the canvas rather than duplicating nodes; maintain only one copy of any given asset.
- Use the library's ID or name in prompts so they stay aligned with the library.
- When an asset in the library is updated, redo only the affected episodes based on impact scope—never rerun the entire film.

## 5. Prompts and Generation

- Visual style: treat `## Visual Style` in `AGENTS.md` as the single source of truth—copy verbatim without rewriting or typing from memory. The visual style text node on the canvas is a verbatim copy of it; if the two ever differ, treat `AGENTS.md` as authoritative and sync the node to match. Paste this paragraph verbatim at the start of asset image prompts; do not paste visual style into video prompts, where visual style is brought in by locked reference images; only paste visual style text at the start of a video prompt if that video has zero reference images.
- Assets: pull by reference—never re-describe physical appearance.
- Generation models: follow "Models and Prompt Rules"; TTS voice timbre and music source: TBD, fill in once decided.
- **Video audio generation: enabled by default** (generated in the same pass when supported by the model). Continue writing ambient noise, timestamped sound events, and "No music" in prompts as usual—never omit the audio block just because it is enabled by default. Only disable it temporarily for singing shots, which is a failure-handling measure rather than a default: record the vocal track first, then lock lip sync—see Section 1 of `references/methods/sound.md`.

## 6. Review and Delivery

- Recommend rough/sample cut first, final cut second; follow the client's preference if they require going straight to final.
- Reviewer and maximum revision rounds: TBD.
- Target node for write-back, export destination, and archive location: TBD.

## 7. Recommended Preferences: Short Drama & Comic Drama (Take Effect After Confirmation)

The items below are recommendations only, not active rules; ask item by item and write them into `AGENTS.md` only after the user agrees:

1. Put everything on one canvas: visual style node at the top, asset region divided into characters, scenes, and props, and one region per episode.
2. Place completed assets into the asset library first, keeping references on the canvas.
3. Each episode region contains only: that episode's shot cards and video nodes.
4. Never duplicate asset nodes across episodes—reference only, so the same character never ends up with two versions.
5. Switch to "one canvas for assets + one per episode" only if the user wants to manage assets and episodes separately.

## 8. To Be Confirmed

Ask whenever unsure—never decide on the user's behalf without permission:

- Whether the asset library allows the same asset to be referenced by multiple episodes simultaneously
- Whether episode regions are named by episode number or episode title
- TTS voice timbre and music source
- Maximum review rounds and delivery archive location

## 9. Recording Format

List entries as short bullets in `AGENTS.md` rather than long tables. Append the confirmation date when updating an entry:

```markdown
## Models
- Image: Latest ToonFlow Omni Image, lowest resolution
- Video: Latest ToonFlow Seedance, lowest resolution

## Aspect Ratio
- Primary frame: Portrait / Landscape
- Ratio: 9:16 / 16:9 / 6:7 / 1:1 (set one primary ratio per project)
- Variants: Whether additional cutdown ratios are needed

## Production Preferences
- Canvas organization: Everything on one canvas; asset region split by characters/scenes/props, one region per episode (Confirmed 2026-11-26)
- Video audio generation: Enabled by default (Confirmed 2026-11-26)
```

## 10. Do Not Write Here

- Specific plotlines, dialogue lines, or client names
- One-off decisions (such as making a 30-second cut first this time)
- Unconfirmed guesses
- General rules (those belong in `SKILL.md` and SOPs)
