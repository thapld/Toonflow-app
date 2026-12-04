# Derived Assets Analysis

Analyze the visual variants required by the currently confirmed script as well as designs explicitly added by the user; do not generate images in this stage. For canvas operations, see [canvasOperations.md](canvasOperations.md).

## Inputs and Placement

- Read the official script for this episode from `Canvases/Script.json`; read base assets, existing variants, and confirmation statuses from `Canvases/Assets.json`.
- Judge directly from the script and asset descriptions without requiring the legacy "pre-planned derived list" from the director plan.
- Write the derived inventory and parent-child relationships uniformly to `Canvases/Assets.json`; the episode canvas retains only references and applicable shot notes.
- Parent assets must genuinely exist; when a base asset is missing, log the gap and return to the base assets stage rather than fabricating a parent node or secretly creating a base asset.

## Knowledge to Load Before Execution

- Read character styling layering and scene variants in [Asset Design Methods](knowledge/assetDesign.md); read corresponding sections when the user explicitly adds requirements such as prop states.
- Read the current branch of [Visual Styles and Rules](knowledge/visualStyles.md), and read back "Project Visual Conventions", parent asset design cards, and confirmed parent images from the Assets Canvas.
- Use the knowledge to refine "unchanged items, allowed changes, and cascading material/lighting changes" and write them to the Assets Canvas; available design knowledge does not expand the default extraction scope in the table below.

## Default Automatic Extraction Scope

| Type | Eligible for Extraction | Excluded from Extraction |
|---|---|---|
| Character | Full outfit change, transformation VFX, structural or physique form changes | Momentary expressions, reddened eyes, partial close-ups of hands/eyes/mouth, single-shot poses |
| Scene | Time-of-day variants of the same location such as day, night, dawn, dusk | Pure camera-angle shifts, weather changes, damaged states |
| Prop | Not automatically derived in this workflow | All prop state variants |

This is the default extraction boundary of v1.1.8. When the user explicitly requests additional designs such as weather, camera angles, or prop states, record that requirement and directly apply the corresponding knowledge methods without being restricted by the default exclusions in the table; do not repeatedly ask whether an already explicit request is needed—confirm only undecided designs and generation plans.
Default automatic extraction is governed by asset states that are stable, reusable, and alter overall recognizable appearance; narrative importance does not require creating a new asset. User-confirmed extra reference images may keep the same identity and appearance while changing only camera angle or a designated state.
When a confirmed image already exists for the same state, prioritize reusing it; when a version pending review exists, continue revising it instead of duplicating same-named variants.
Each parent asset usually needs only 1–5 substantiated variants, and zero when none are needed.

## Analysis and Writing

1. Check each asset against the script and explicit user requirements, recording the triggering scenes, explicit lines, or requirement basis.
2. Distinguish the base state from the target state, clearly writing "differences from the base state" and "identity features to preserve".
3. Under default automatic extraction, check whether the change can be expressed through a single storyboard shot's action, expression, or composition—if so, do not create a derived asset; for independent variant reference images explicitly requested by the user, produce design drafts within that scope.
4. Check existing variants to reuse or revise; add new drafts only for states without corresponding records.
5. Write to the unified Assets Canvas and record real canvas/node references for parent assets rather than outputting only a chat list.
6. Implement designs per corresponding knowledge: for outfit changes, specify actual changes across makeup/hairstyle/inner layer/main garment/shoes/accessories rather than a full reset; for time-of-day, specify changes in light sources, shadow lengths, and lights on/off; for additional prop states, specify concrete material reactions. Write back style, palette, materials, and parent-image locked items together; only after confirmation can they be used for generation.

## Verifiable Deliverables

Each item includes: parent asset and parent image reference, derived name, type, unchanged items, change description, concrete visual design, script or user requirement basis, applicable episodes/scenes, and image status.
Names should be concise and recognizable, such as `Character Name · Battle Outfit` or `Courtyard · Night`, maintaining traceability to the parent asset.
Descriptions follow `Differences from base state · Target visual features`, avoiding unsubstantiated expansion of character identity or world settings.
When a parent image is unconfirmed or unreadable, a design draft may be saved, but it cannot be marked ready for generation or claimed to have an available reference image.
When no eligible variants exist, write "No new derived assets needed" and the checked scope to the Assets Canvas and sync the current episode's progress.

## Read-Back and Confirmation

1. Read back the Assets Canvas to verify the count of new/reused items in this batch, parent asset references, script basis, and image statuses.
   Also verify that designs follow the proper style conventions: outfit changes do not alter the face, and time-of-day shifts do not change the location; medium expression, materials, and state changes match, and extra variants have separate confirmation bases.
2. Present three categories of results—new, reused, and pending input—explicitly noting that images have not yet been generated.
3. Let the user confirm all, part, edits, or skip; skipped variants must no longer be referenced as available images.
4. Write the confirmed scope back to the Assets Canvas and current episode progress, then stop this stage.
5. Subsequently generate the confirmed subset per [generateAssets.md](generateAssets.md); do not trigger tasks automatically.

## Handoff After Partial Generation or Skipping

Specify item by item: "required plot state, currently available image, user choice, affected episodes/scenes, subsequent status"—never leave just the word "Skipped".

- Adopted image exists for the matching state: reuse directly, record the real source, and do not regenerate.
- Only the base state exists without the required state: preserve the outfit-change, night-scene, or other plot requirements and the ungenerated record without passing off the base image as a derived image. The storyboard may still write a full text draft, but affected shots must be marked "Pending Material / Pending Plan Confirmation" and cannot enter corresponding media generation or claim the whole episode is ready for production.
- When the user wishes to proceed using existing images, propose concrete alternative plans explaining how to preserve the original plot and visual state; only when that plan is confirmed and the current model can genuinely support it may related storyboards and actual references be updated. Never automatically delete outfit changes/night scenes, and never interpret "skip generation" as agreeing to visual downgrades.
- Shots unaffected by gaps may continue per the user-confirmed subset; mark the entire episode as partially complete and retain the unresolved scope. Without fresh user authorization, do not re-trigger skipped derived tasks simply because downstream stages read a gap.

For conflict handling between sources and legacy decision prompts, see [sourceMap.md](sourceMap.md).
