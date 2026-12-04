# Game Promo (PV)

Do only one thing: **Make people want to play.** Whether the visuals are actual gameplay or CG determines credibility; keeping only one selling point determines memorability.

## 1. Applicable / Not Applicable

- **Applicable**: Concept trailer, gameplay trailer, launch trailer, version update trailer, gameplay showcase; goal is driving pre-registrations, wishlists, downloads, or returning players; 15–180s.
- **Not Applicable**: Live gameplay moments & highlights → `gameplayEdit.md`; spotlighting one character's story → `characterShort.md`; re-editing existing footage → `fanEdit.md`; direct-response sales, lead-gen, or performance feed ads → `ecommerceAds/`.
- **One-Sentence Criterion**: **After watching, do viewers know "how this game plays" and "what to do next"?** If there's only mood and no player action, add core gameplay and a call to action first. If the game doesn't even have recordable footage yet, produce a concept trailer and label it *"Not Actual Gameplay."*

## 2. Essential Pre-Production Questions

Ask one at a time; skip what is already known.

1. Which type of trailer is this: concept teaser, gameplay showcase, launch trailer, version update, or 30s ad cut? — Determines aspect ratio, duration, and pacing.
2. What should viewers do after watching: pre-register, wishlist, download, update, or simply remember the title? — Determines the final 5 seconds.
3. Is your source footage real gameplay, CG, or a mix of both? — Determines how shots are divided.
4. What is the ONE core gameplay hook or selling point to spotlight? — Sell only one per trailer.

If the user replies *"either is fine"* twice, fall back to conservative defaults: 60s horizontal launch trailer—noting that defaults can be overridden. If they cannot narrow down a single selling point, propose two directions for them to choose between.

## 3. Specifications

| Item | Baseline | Notes |
|---|---|---|
| Duration | Concept 60–120s; Gameplay 60–180s; Launch 60s; Version Update 45s; Short Cut 30s; Mini-Short 20–45s | Select bracket by trailer purpose |
| Deliverables | One horizontal master and one vertical master | Recompose vertical cuts; keep critical UI/action inside the center 60% |
| Single Shot | Main shots 1–3s; highlight flashes 0.5–1s | Motion must start on Frame 1; deliver one readable line within 2 seconds |

## 4. Structure

60s Launch Trailer:

| Segment | Duration | Share | What This Segment Must Accomplish |
|---|---|---|---|
| Hook | 0–3s | 0–5% | Hardest-hitting frame in the whole trailer + a 3–7 word line; zero explanation, zero logos |
| World & Role | 3–9s | 5–15% | Where this is, who you are, what you're doing—stated in one sentence |
| Core Loop | 9–27s | 15–45% | What the player actually does: fight, run, solve, build, pull; one action per beat |
| Escalation | 27–45s | 45–75% | Bigger enemies, deeper maps, higher stakes; make *"there's so much more"* visually obvious |
| Peak | 45–54s | 75–90% | Most expensive/spectacular shot in the trailer; lands on the heaviest music hit |
| Closing Beat | 54–60s | 90–100% | Title card + release date + one clear CTA |

30s Performance Ad Cut: Hook 0–3s → Core Loop 3–9s → Peak 9–24s (hit back-to-back with your best two money shots) → Closing Beat 24–30s.

Variants: Concept and Gameplay trailers lengthen the Core Loop and compress Escalation, clearly labeling *"Not Actual Gameplay"* if no engine build exists; Version Updates speak to returning players (*"what's new, when it drops, why come back"*); Mini-Shorts keep only Hook, Core Loop, and Closing Beat.

Three hard constraints: sell only one hook per trailer; keep actual gameplay clearly distinguishable from CG; put *"what to do next"* in the final 5 seconds.

## 5. Asset List

| Type | Count | Sheet Required | Notes |
|---|---|---|---|
| Protagonist / Key Characters | 1–3 | When generating CG | Match the in-game model design; never invent a second look |
| Key Locations | 2–4 | Master sheet when generating CG | One location per segment |
| Signature Weapon / Prop | 1–2 | Shot-dependent | Required only when close-ups reveal mechanical detail |
| Logo & Title Card | 1 set | No | Vector source files; composite in post, never let an AI model draw text |
| Music, SFX, Fonts | 1 track + 6–10 SFX + 1–2 fonts | No | Clear downbeats and impact hits |

Skip new character/scene sheets when relying primarily on captured gameplay; use AI generation only for uncapturable CG sequences or atmospheric inserts.

## 6. Methodology Invocation

All files below are in `references/methods/`.

| Stage | Read | How This Category Uses It |
|---|---|---|
| S1 | [Scripts & Narration](../../methods/scriptsAndNarration.md) Sec. 1, 2, 3 | Write a Selling-Point List instead of a story: keep one primary hook, demote everything else to support; build a 60s Beat Sheet |
| S2–S3 | [Asset Design](../../methods/assetDesign.md) Sec. 3–7 | Align CG character sheets strictly to in-game models; prioritize identity consistency over stylistic flair |
| S4 | [Segmentation & Assembly](../../methods/segmentationAndAssembly.md) Sec. 2, 3, 6, 7; [Shot Design](../../methods/shotDesign.md) Sec. 2, 7; [Acting & Movement](../../methods/actingAndMovement.md) Sec. 10, 11 | Calculate clip count from your model's max clip duration; isolate peak shots for easy reruns; write combat using the 5-beat contact sequence and impact weight |
| S5 | [Generation & Revision](../../methods/generationAndRevision.md) Sec. 1 | Assemble a silent rough cut first to verify pacing before generating; run CG and gameplay tracks separately |
| S6 | [Sound](../../methods/sound.md) Sec. 6, 9 | Lock music first and cut to the beat; add SFX only for impacts missing from capture audio |

Not applicable to this category: Story & Scriptwriting (unless producing a narrative concept trailer).

## 7. Production Workflow

| Stage | What This Category Does | Deliverable |
|---|---|---|
| S0 | Lock duration and clip count; clarify gameplay vs. CG split | Spec Sheet |
| S1 | Selling-Point List + Beat Sheet | Selling Points + Beat Sheet |
| S2 | Inventory only what enters frame: captures, characters, scenes, logo, fonts | Asset List |
| S3 | Build character and scene sheets if generating CG | Approved Assets |
| S4 | Prompts for CG segments | Per-Clip Prompts |
| S5 | Silent rough cut → generate → assemble | Approved Clips |
| S6 | Music, SFX, title cards | Mixed Cut |
| S7 | Audit horizontal, vertical, and duration cuts separately | Final Deliverables |

## 8. Acceptance Checklist

- [ ] Duration matches Section 3
- [ ] Motion starts within the first 2 seconds with one readable line; no opening logo splash, no fade-in from black
- [ ] Entire trailer sells one core hook viewers can repeat in a single sentence
- [ ] Actual gameplay and non-gameplay (CG) segments are clearly distinguishable
- [ ] Final 5 seconds deliver a clear call to action
- [ ] Vertical cut does not crop off crosshairs, health bars, or captions

## 9. Common Failures & Fixes

| Symptom | Cause | Fix |
|---|---|---|
| Finished watching without knowing how the game plays | Stacked pure mood/atmosphere shots | Add a 12–18s segment showing *"what you actually do moment-to-moment"* |
| CG mistaken for actual gameplay | No visual distinction | Add a *"Not Actual Gameplay"* corner label, or bring real gameplay footage forward |
| Vertical cut chops off health bars | Lazy center-crop | Recompose framing specifically for 9:16 |
| Loud music yet zero hype | Cuts ignore musical beats | Lock the track, place beat markers first, then snap cuts to beats |
| Ending drifts off on mood | No call to action | Lock the closing trio: Title Card + Date + Action Command |
| Debug UI or clutter blocks subjects in gameplay capture | Forgot to hide HUD/debug overlays | Capture a clean dedicated promo build, or mask clutter in post |
| Wrong release date | Used outdated marketing assets | Confirm final date in writing with the publisher |

## 10. Example

This example illustrates usage only, not a template; write actual project content according to real needs (game is illustrative).

- **Brief**: "Our indie game *The Lighthouse Keeper* is launching—make a 60-second trailer."
- **Defaults Applied**: Gameplay-led with a CG storm opener; CTA is *"Wishlist Now"*; single core hook: *"Fix the lamp at night, scavenge driftwood by day—if the light dies, no ship makes it home."*

| Time | Segment | What Goes Here |
|---|---|---|
| 0–3s | Hook | A towering wave slams into the lighthouse; the lantern flickers but holds; caption *"The light cannot die"* |
| 3–9s | World & Role | You are the last lighthouse keeper on a solitary island |
| 9–27s | Core Loop | Gameplay: climbing the tower at night to repair the lamp; scavenging parts along the shore by day |
| 27–45s | Escalation | Storms grow fiercer, parts grow scarcer, a distant ship finally appears on the horizon |
| 45–54s | Peak | Gameplay: the lantern roars back to life, sweeping light across dark water as the ship turns toward harbor |
| 54–60s | Closing Beat | Title card + release date + *"Add to Wishlist"* |

The 0–3s wave is AI-generated CG labeled *"Not Actual Gameplay"* in the corner; everything from 9s onward is captured gameplay labeled *"Actual Gameplay."*

Most common mistake: making the opening CG look so good that players assume it's gameplay. Label it clearly, and get real gameplay on screen early.
