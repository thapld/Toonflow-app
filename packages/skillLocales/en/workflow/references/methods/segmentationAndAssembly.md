# Segmentation and Assembly

Used in S0 for duration estimation and S4 for shot breakdown: how many clips a story requires, how many shots each clip holds, at which second to cut, and how clips connect across boundaries. How each shot's visuals are decided and how prompt blocks are ordered are not covered here.

## 1. Identify the Form First

How many actions did the user give? One = **single shot**; back-and-forth dialogue = **scene**; rising-turning-resolving arc = **sequence**. Misidentifying the form guarantees rework later.

## 2. Estimating Duration and Clip Count

**Duration = sum of components + max of parallel tracks + sequential deductions**, not word count times a multiplier. Estimate five items separately: finishing dialogue, completing action, reading on-screen info, reaction pauses, and transitions. Overlapping segments done while speaking take the longer of the two; reactions that require watching first accumulate sequentially.

> Example calculation: Dialogue takes 12s while taping a box shut takes 8s concurrently → overlapping segment counts as 12s; then reading the seal takes 4s, reaction 2s, transition 2s → total approx. 20s. If taping can only start after dialogue finishes, add them sequentially.

When only a synopsis exists without details, estimate a range by visible beats (`△` action lines and dialogue lines each count as one beat): 60s ≈ 12–24 beats, 90s ≈ 18–36 beats, 120s ≈ 24–48 beats; state assumptions explicitly.

Track four durations separately without deriving one from another: story-required time, model single-generation cap, total generated footage duration, and final edited duration.

**Break down the full episode storyboard first, then group into clips.** Estimate seconds per shot scene-by-scene by content to write the full episode storyboard, then group shots into clips according to the single-generation cap; do not pre-lock "6 clips × 15s" and force content to fit evenly.

**Once the storyboard is done, sum every shot to verify total duration.** If it diverges from the target episode duration by more than 10%, cut or merge shots on the spot rather than waiting until prompt writing. Once clip grouping is finalized, update any asset-table items marked pending clip count.

**Clip count = ⌈total duration ÷ single-generation cap⌉.** The single-generation cap depends on the model in use (per the platform UI or model documentation); switching models changes only the cap, not the formula. This is a budget formula, not a quality formula: it answers "how many generations are needed," not "how finely to chop the cuts."

- Fill the first n−1 clips up to the cap and let the last clip take the remainder; if the remainder is shorter than the model's single-generation minimum (commonly 4s), switch to an even split.
- Split only at the cap: 70s with a 30s cap is 30 + 30 + 10, not 25 + 25 + 20—every extra cut forces another world rebuild.
- When under the cap, pad with real content—reaction cutaways, detail inserts, environment coverage, brief beat pauses—never by slowing down action.
- Set generation duration to the actual length needed for that clip, and write shot cuts inside the prompt body instead of relying on the platform's auto multi-shot toggle.

| Total duration | Single-gen cap | Clip count | Per clip |
|---|---|---|---|
| 15s (three shots: 4 + 5 + 6s) | 15s | 1 | 15s, three shots with two hard cuts |
| 70s | 30s | 3 | 30 + 30 + 10 |
| 90s | 15s | 6 | 6 × 15 |

Splitting three shots of the same scene into three separate short clips costs three restarts, three re-lightings, and three face drifts.

## 3. Clip Is the Generation Unit; Shot Is the Viewing Unit

A scene carries continuous drama; a clip is one generation; a shot is the viewing unit inside a clip. One clip can contain multiple shots, sharing one prompt, one video node, and one generation—do not create one node per storyboard row.

**Choose clip boundaries at these four places**: action completion, speaking-turn reaction, information reveal, and shift in stage objective. Do not mechanically fill to the model cap; keep complete handoffs, physical contact, or decisive reactions inside a single generation whenever possible.

> Example: Character A sets a letter on the table, Character B reads it and looks up—end the first clip after B finishes reading and looks up, and start the second clip from that arrived state. Cutting at "hand just touches the letter" and having the next clip magically start with it already read is the counterexample.

**Storyboards stop at text and shot numbers.** Multi-reference direct generation takes asset images plus text—no intermediate first-frame image is needed; do not pre-generate a first-frame image for every clip.

## 4. Shot Card: What Every Shot Must Answer

Fill four columns per shot:

| Column | Content |
|---|---|
| Material | Location, INT/EXT, time of day, everyone on screen and their state, props, 1–3 sentences of action, verbatim dialogue, seconds |
| Blocking | Goal of this shot (one sentence); tactic (what the character does to get what they want, one verb: interrogate, expose, humiliate); change (what changed from start to end); staging/movement; performance |
| Camera | Shot size, focal length, camera placement, movement |
| Editing | Cut-point timestamps, relationship to preceding and following shots |

Material and Camera can be filled from source documents; **an unfillable Blocking column is the real problem**—if either goal or tactic is missing, that prompt cannot be written.

- **Every shot must answer "what changed"**: one sentence for start, one sentence for end; if both are identical, cut the shot.
- **One speaker, one cut point**: one character, one line per shot, with the reply placed in the next shot. Two-person dialogue uses shot/reverse-shot: write both camera placements into the same clip's cut-point table rather than cramming two lines into one shot.

## 5. Some Things Require Changing Content, Not Prompt Wording

When the model can't film it, the problem isn't phrasing. Fix four categories at the storyboard stage:

- **Turn transitional motions into states**: "mid-throw, arm already extended, weight shifted onto front foot" works; "reaches into bag, pulls out, swings back" collapses.
- **Split a shot with two major actions**: put kicking down the door in its own shot at the start of the action chain and walking up in a separate shot; otherwise the character stalls on reaching the door.
- **Total action must not exceed available seconds**: stuffing 20s of action into 8s inevitably compresses into garbled motion.
- **Change phrasing when >15 people share the frame**: treat the crowd as one asset, add a few foreground extras, write "bodies filling the frame edges," and do not state a headcount.

## 6. Single-Shot vs. Multi-Shot

First ask: "Can one camera placement film all of this?" If yes, and none of the reasons below apply, keep it a single shot.

Valid reasons to go multi-shot: user requests cuts or montage; insert shots, shot/reverse-shot; one camera placement cannot contain the action; key detail needs a close-up; two simultaneous reactions must be seen from different angles; a scene requires geography, reaction, and detail at once; trailer-style, fragmented, memory, dream, impact, or beat-synced editing. "Wanting cool cuts" does not count; "impact" and "beat-sync" must point to specific seconds and actions.

Write multi-shot clips into a single generation with internal hard cuts, rather than splitting into multiple generations—splitting creates a brand-new world every time.

## 7. Cut-Point Discipline

- **List every cut point exhaustively with absolute seconds**: "Hard cut at 0.0s / 3.5s / 6.5s." Every second left outside the table will be invented by the model. End with a lock line: "Every camera change is in this cut-point table and lands on its exact second."
- **Cut mid-action, on the incomplete frame**; cutting on stillness looks like a "jump" to viewers. In serialized dramas, an episode-ending cliffhanger shot stops at peak suspense (e.g., hand suspended mid-air before landing, truth half-revealed, pupils abruptly constricted and held, holding that pose for the final 0.5s to leave editing margin) without trailing off into a deflating wind-down beat; keep critical episode-ending cliffhanger shots in their own clip separate from preceding transitional shots so the hook can be iterated independently.
- **Leave 0.5s margin at head and tail of every clip**: action begins after 0.5s and finishes 0.5s before the end, leaving clean handles for editing.
- Never describe cuts in body text with "then / next / afterwards"; write zero fades, dissolves, or transition effects—use hard cuts only.

## 8. Starting State: Full Cast at Second 0

If you don't lock the starting state, the model burns budget filming a pretty empty shot before having characters wander in late at random spots. Write an **Opening State** paragraph for every clip: everyone is already present and positioned, who is where, facing what, holding what, what is already moving—then add a lock line: "All subjects are in position; no one else enters the frame afterward." (When story requires someone entering mid-clip, specify the exact second and direction of entry.)

- Shot 1 of a multi-shot clip can spend 0.5–1s settling: wider framing, full cast in place, no dialogue, no action. Put no dialogue in that first second.
- When continuing from the previous scene, put the tail end of the previous scene's line at the start of this segment so lip-sync and tone connect.
- Text alone suffices for solo or non-collaborative shots; for multi-person blocking or reproducible staging, generate a separate white-background blocking diagram (figures and legend only, no grid pattern). It is a schematic, not a first frame, and is not used as a scene reference.

## 9. Cross-Clip Continuity

**Every clip is a sealed file**: the model has zero memory of the previous clip. When splitting across clips, rewrite lighting direction, camera, wardrobe, injuries, props, and orientation in each clip—never write "continuing from previous clip," "same as above," or "continue."

Verify the next clip's opening state against the **actual ending of the adopted preceding clip** across seven items: position, orientation, held items, action progress, state changes, known information, and ongoing sound. Before real video exists, write planned start/end states from the script and mark them as planned.

**Account for every cut**, filling whichever groups are affected:

| Group | Check |
|---|---|
| People | Characters present, eyeline targets, left/right relationship, emotional progression |
| Place | Scene geography, screen direction, light direction |
| Objects & State | Wardrobe, injuries, props, hand states, blood/snow/mud/sweat/water/fire/smoke, object states |
| Forbidden | Action resets, teleportation, unmotivated landmark distance shifts, extra people or objects after cut |

Run five lock checks per shot: first-frame occupancy (what is already there on frame 1 after hard cut), who is on which side and how far apart, eyeline and body orientation, distance to fixed landmarks, and what must remain unchanged after the cut. **Write landmark proximity separately**: anchoring a person to a doorframe, pillar, or table edge prevents the person and space from drifting together.

Using the previous clip's last frame as the next clip's first frame (tail-frame relay) is conditional, not default: use it only when split clips genuinely fail to connect AND the join is a close shot; for wide joins, rewrite lighting direction and geometry instead.

## 10. Constants First

Anything that must remain identical across two or more prompts is written as a verbatim project-level constant before production starts: appearance descriptions, spatial maps, lighting contracts, voice timbres, and standard lock sentences (art style does not go into video prompts; it is carried in by reference images). There is only one criterion: must it be 100% identical across two or more shots? If not, it does not belong in constants.

Store constants in one fixed place—a constant text node on the canvas or a project state file, not in `AGENTS.md` (which holds only art style and preferences). Shot by shot, change only action, timeline, camera placement, angle, and shot-specific locks; paste everything else verbatim. Changing the phrasing forces the model to resample: a character's outfit, hair color, or accent shifts subtly between adjacent shots—viewers can't quite pinpoint what's wrong, only that it feels like "not the same film."
