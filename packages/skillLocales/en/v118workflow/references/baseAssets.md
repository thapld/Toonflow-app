# Base Asset Inventory

This stage extracts characters, scenes, and props from confirmed scripts to establish the project's sole asset inventory; it does not automatically generate images.

## Inputs

- Confirmed script nodes included in this batch, along with corresponding episode and scene numbers.
- Existing assets, canonical names, aliases, visual designs, and confirmation statuses in the master Assets Canvas.
- Confirmed visual style, era, aspect ratio, and user-provided character or scene references.

## Knowledge to Load Before Execution

- Read "Design Basis and Canvas Records" in [Asset Design Methods](knowledge/assetDesign.md), and read the character, scene, or prop sections according to the categories to be extracted.
- Read the common rules and the currently confirmed visual style subsection in [Visual Styles and Rules](knowledge/visualStyles.md); if no visual style has been selected yet, propose distinct options first instead of defaulting to a particular aesthetic.
- Write the specific medium, color palette, character styling boundaries, scene light sources, and material expression into the Assets Canvas as "Project Visual Conventions"; do not register only a style name.

## Execution Method

1. Follow [Canvas Operations](canvasOperations.md) to read back the script and master Assets Canvas, identifying existing assets first before adding new items.
2. Identify characters, locations, and props with independent plot or visual functions that actually appear scene by scene.
3. Unify multiple names for the same character under one canonical name and register aliases; clearly distinguish different entities that share the same name rather than merging by string alone.
4. New character descriptions include known appearance, attire, and temperament; already-established details such as gender remain faithful to the script, while unknown details are marked as pending.
5. Scene descriptions include space, lighting, fixed furnishings, and color tone; register time-of-day states such as day/night for the same location as variation requirements first rather than creating duplicate base assets.
6. Prop descriptions include shape, color, material, size, or special effects; list fixed furnishings and generic items separately only when they independently affect the plot.
7. Record appearance episodes, scene numbers, and script sources for each item; reuse the same asset across episodes, and only supplement associations and necessary variant requirements for newly added scripts.
8. List unsubstantiated appearance choices as design proposals awaiting confirmation; never treat guesses as established facts of the script.
9. Complete the design cards from the knowledge base for each item: core identifiers, presentation method, facts vs. proposals, and applicable scope; avoid same-face syndrome for characters, ensure readable layouts for scenes, and ensure readable structure and function for props. Write only designs here; do not trigger image generation.

## Writing to the Master Assets Canvas

The default location is `Canvases/Assets.json` in the workspace; only this single master Assets Canvas is maintained for the entire project.

- The "Base Assets Index" node records category, name, appearance scope, and actual asset node locations.
- Save asset specification nodes grouped by character, scene, and prop; each base asset has a unique, persistently referenceable record.
- Both Project Visual Conventions and each design decision are saved in the master Assets Canvas, with assets referencing the same conventions version; record script facts, user references, and proposals pending confirmation separately.
- Update appearance relationships in place for existing assets while preserving confirmed visual designs; never recreate the same asset just because a new episode enters production.
- The Script Canvas stores source locations for the asset inventory; per-episode production canvases only register references for that episode and do not copy independent master versions.
- All node locations use actual tool return values and are read back and verified per [Canvas Operations](canvasOperations.md).

The inventory must at minimum include:

| Canonical Name / Aliases | Category | Visual Description and Basis | Appearance Episode / Scene | Variation Requirements | Confirmation Status |
|---|---|---|---|---|---|
| Unique entity name | Character / Scene / Prop | Known features and pending items | Real script location | Day/night, outfit change, etc. | Pending Confirmation / Confirmed |

## Quality Gates and Confirmation

- Every item in the inventory comes from the confirmed scripts of this batch; do not list plot text itself as an asset, and do not fabricate unappearing assets.
- Key characters, scenes, and plot props have no omissions; aliases are consolidated, and different entities with identical names are not mistakenly merged.
- Base assets and variation requirements are clearly separated; descriptions serve subsequent visual design, with known facts separated from proposals.
- Corresponding visual style knowledge has been applied; materials and presentation methods for characters, scenes, and props do not mix mutually exclusive media, and visual decisions contain concrete content ready for confirmation.
- Appearance episodes, scene numbers, and script nodes are traceable; existing assets are reused without losing confirmed designs.
- Read back the index and asset nodes after writing to verify counts, categories, duplicates, and appearance associations.
- Present new assets, reused assets, variation requirements, and pending designs, and wait for explicit user confirmation.
- When the user makes localized edits, update only the relevant assets and inspect affected episodes rather than rebuilding the entire asset library.

After confirmation, proceed to [Asset Image Production](generateAssets.md); inventory confirmation does not equate to image generation authorization or image acceptance approval.

## Legacy Sources

`scriptAssetExtraction` in `src/routes/script/extractAssets.ts`, `src/lib/initDB.ts`, and `src/lib/fixDB.ts`.
