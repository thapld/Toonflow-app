# Character Short

Answer only one question: **Who are they?** Do not sell a game update, and do not teach gameplay mechanics; make the character memorable through one choice **"only they would make."**

## 1. Applicable / Not Applicable

- **Applicable**: Character PV, character showcase, character teaser, character short film; primarily 60–90s, extended cut 3–5 min.
- **Not Applicable**: Selling a game or update → `gamePromo.md`; gameplay process → `gameplayEdit.md`; re-editing existing works → `fanEdit.md`; multi-character serialized story advancing episode by episode → `shortDrama/aiComicDrama.md`.
- **One-Sentence Criterion**: **Does the entire short answer only "Who are they?"** The moment you have to explain *"how this game is played,"* it no longer belongs here. If you only have lore sheets without a single dramatic scene, write a scene first.

## 2. Essential Pre-Production Questions

Ask one at a time; skip what is already known. If Question 1 is vague, every follow-up question is wasted.

1. What does this character want most, and what are they most afraid of losing? — One short answers only this single question.
2. Does the audience already know them: brand-new character, established fanbase, or in-universe figure? — Determines whether to spend 5 seconds establishing identity.
3. Are there locked canon constraints that cannot change: appearance, age, relationships, or power ceiling?
4. Do existing 2D illustrations, 3D models, or voice lines already exist? — Determines whether to build new sheets from scratch or reference existing materials.

If the user replies *"either is fine"* twice, fall back to conservative defaults: 75s, no dialogue—noting that defaults can be overridden. If they cannot articulate the character's desire and fear, propose two concrete options for them to choose between.

## 3. Specifications

| Item | Baseline | Notes |
|---|---|---|
| Duration | 60–90s; extended cut 3–5 min | |
| Clip Count | Duration ÷ single-generation limit of chosen model, rounded up | Put emotional reaction shots in their own separate clips |
| Single Shot | 2–4s; emotional shots may run 5–6s | Give longer shots to facial expressions, shorter shots to action |
| Dialogue | ≤ 20 words (or concise single-clause lines) per line; ≤ 6 lines total | Reveal character, never recite lore |

## 4. Structure

Five beats for one character: **Desire → Obstacle → Escalation → Choice → Lingering Aftermath**. 60s baseline:

| Segment | Duration | Share | What This Segment Must Accomplish |
|---|---|---|---|
| Entrance | 0–5s | 0–8.3% | What they are doing; establish personality with one action—no resume recap, no bio title card |
| Gap / Want | 5–18s | 8.3–30% | What they want and what they lack; reveal through one small incident, not voiceover |
| Escalation | 18–38s | 30–63.3% | Two small pressures corner them; the second carries a higher cost than the first |
| Choice | 38–50s | 63.3–83.3% | They make a choice *"only they would make"*; offer no explanation |
| Aftermath | 50–60s | 83.3–100% | One gesture, one line, or one quiet shot; no summary, no moralizing |

Extended cuts split "Escalation" into two rounds while keeping the five beats and proportions intact. Character showcases follow a dedicated variant: Entrance 0–10% → Combat Showcase 10–60% → One Contrast Beat (they are strong, yet they tire or feel fear) 60–85% → Signature Closing Pose 85–100%; weave abilities into the scene rather than running a checklist of skills.

Three hard constraints: one short answers only one question; never invent new powers, secrets, or plot threads—only flesh out visible details; never end with a summary or preach a moral.

## 5. Asset List

| Type | Count | Sheet Required | Notes |
|---|---|---|---|
| Protagonist | 1 | Yes | Four-view turnaround + neutral & smiling close-ups |
| Foil / Frequent Co-Star | ≤ 2 | Yes | Check side-by-side silhouette contrast first so "who is who" reads instantly |
| Variants | Per script | Modify from previous state | Outfit swaps, injuries, aging; never overwrite prior files |
| Location Master Sheets | 2–3 | Yes | One master sheet per location |
| Signature Item | 1–2 | Shot-dependent | Weapon, accessory, emblem; viewers recognize the character by it |
| Voice Profile | 1 | No | One consistent timbre block carried across shorts |
| Title Card & Outro | 1 set | No | Composited in post |

All visuals can be AI-generated; the protagonist sheet must pass consistency testing before production.

## 6. Methodology Invocation

All files below are in `references/methods/`.

| Stage | Read | How This Category Uses It |
|---|---|---|
| S1 | [Story Development](../../methods/storyDevelopment.md) Sec. 4, 5, 9 | Write one "Character Function" line (*"Tasked with guiding travelers, yet refuses to hand over the key"*) + 5-beat sheet + 3 lines of dialogue; do not write a biography |
| S2–S3 | [Asset Design](../../methods/assetDesign.md) Sec. 3–7 | Run the protagonist sheet through 10 consistency tests and the 4 stress tests (crying, laughing, speaking, phone-call); derive variants from the prior state |
| S4 | [Segmentation & Assembly](../../methods/segmentationAndAssembly.md) Sec. 2–10; [Acting & Movement](../../methods/actingAndMovement.md) Sec. 1–7, 10; [Shot Design](../../methods/shotDesign.md) Sec. 2, 6, 7; [Sound](../../methods/sound.md) Sec. 4 | Write one Performance Master Sheet and adapt each scene to the present moment; translate emotions into timed physical actions (*"looks down at hands first, then lifts eyes"*), never adjectives; show signature skill once in combat and echo it once at the end |
| S5 | [Segmentation & Assembly](../../methods/segmentationAndAssembly.md) Sec. 9; [Generation & Revision](../../methods/generationAndRevision.md) | Lock the "face" before running heavy "action"; lock hairstyle, signature item, and outfit across clips |
| S6 | [Sound](../../methods/sound.md) Sec. 9 | Lock voice timbre first; generate/record voice acting before lip-sync |

Not applicable to this category: Scripts & Narration.

## 7. Production Workflow

| Stage | What This Category Does | Deliverable |
|---|---|---|
| S0 | Lock purpose, duration, and canon boundaries | Spec Sheet |
| S1 | Character Function + Beat Sheet + Dialogue | Beat Sheet |
| S2 | Inventory only what enters frame: protagonist, co-stars, locations, signature items, voice | Asset List |
| S3 | Build and test protagonist sheet first; build variants | Approved Assets |
| S4 | Write prompts per clip count; isolate emotional beats in dedicated clips | Per-Clip Prompts |
| S5 | Nail facial consistency first, then action | Approved Clips |
| S6 | Voice profile, voiceover/dialogue, captions | Mixed Cut |
| S7 | Section 8 Checklist; export aspect-ratio deliverables | Final Cut |

## 8. Acceptance Checklist

- [ ] Duration and clip count match Section 3
- [ ] Within the first 5 seconds, viewers know *"who they are and what they're doing"* without bio captions
- [ ] Entire short answers only one question; no invented powers, secrets, or extra characters
- [ ] Protagonist remains recognizable across actions, framings, and locations (test log present)
- [ ] Face is not airbrushed, slimmed, or de-aged/aged unintentionally; two characters in the same frame are immediately distinguishable
- [ ] The climactic choice is driven by the character, not coincidence, a sudden call, or outside rescue
- [ ] Ending does not preach; final shot stands strongly on its own
- [ ] Dialogue ≤ 6 lines, concise single-beat lines

## 9. Common Failures & Fixes

| Symptom | Cause | Fix |
|---|---|---|
| Finished watching and still don't know who they are | Recited lore via voiceover | Delete voiceover; add one small action *"only they would do"* |
| Character feels flat / paper-thin | All strength, no cost | Add one contrast beat: show how they tire, fear, or miscalculate |
| Skill showcase feels disconnected | Action reel pasted in separately | Weave abilities directly into a dramatic beat |
| Expressions look blank or posed | Prompted with adjectives | Rewrite as physical actions broken into timed beats |
| Character sheet doesn't match in-game model | Drawn from imagination | For characters with existing models, build the sheet directly from model screenshots |
| Extra summary line tacked onto the aftermath | Afraid viewers didn't get it | Cut the line; leave one physical gesture or quiet cutaway |

## 10. Example

This example illustrates usage only, not a template; write actual project content according to real needs (character is illustrative).

- **Brief**: "Make a 60-second character short for A-Yuan, the lighthouse keeper in our game."
- **Defaults Applied**: Original character with existing 2D art and voice profile; targeted at players; no dialogue except one line in the aftermath.
- **Character Function**: *"Sworn to tend the lighthouse, yet refuses to light the final lantern."*

| Time | Segment | What Goes Here |
|---|---|---|
| 0–5s | Entrance | He wipes the lantern glass with his sleeve, finishes, then wipes the exact same spot again |
| 5–18s | Gap / Want | The top lantern sits coated in dust; every time he walks past, he detours around it |
| 18–38s | Escalation | A storm hits and the lower lamps go out one by one; he fixes one just as another dies |
| 38–50s | Choice | He steps up to that final lantern and lights it; its glass reflects an old photograph of someone |
| 50–60s | Aftermath | Sitting beneath the lamp, he speaks the short's only line: *"Come home."* |

Performance Master Sheet (excerpt):

```text
A-Yuan, early thirties, lean, slightly hunched shoulders—from standing ten years in the tower wind. He has been waiting for a ship that will never return.
Habit: When tense, rubs the hem of his coat repeatedly with his thumb; if anyone mentions the sea, he looks out the window before answering.
Gait: Counts steps down the wooden stairs, weight settling onto his heels.
Yet when a lamp goes out, he runs—the only time in the entire film he moves fast.
```

Most common mistake: opening with a voiceover saying *"He is the last lighthouse keeper."* Cut it—just show him wiping the glass twice, and the audience reads his character immediately.
