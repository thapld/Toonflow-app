# Portrait Short Drama

A portrait serialized drama of 60–90 seconds per episode running for dozens of episodes, using an end-of-episode hook every single time to drive viewers to the next episode. There is only one litmus test: every episode ends on an inescapable question that the character actively walked themselves into.

## 1. Applicable / Not Applicable

- Applicable: Portrait orientation, 60–90s per episode, serialized (40–80 episodes) live-action-style or AI realistic-human short dramas; adapting a novel, script, or "high-payoff premise" into a bingeable episode-by-episode serial.
- Not applicable: Landscape serialized dramas of 5+ minutes per episode → `landscapeDrama.md`; non-realistic anime, Chinese donghua, or Japanese anime art styles → `aiComicDrama.md` (judged by art style, not by whether it is AI-generated); still frames with pan/zoom motion → `motionComic.md`; standalone videos meant to inform or sell → `promotionalVideos/`, `ecommerceAds/`.
- **One-sentence litmus test: Can any two adjacent episodes swap order?** If they can swap, you are writing an episodic sitcom—go to `episodicSitcom.md`; if they cannot swap, follow this file to build serialized hooks.

## 2. Must-Ask Questions Before Starting

Ask one at a time, wait for the answer before asking the next, and skip what is already known.

1. How long per episode, and how many episodes total? — Determines clip count and production volume.
2. What situation is the protagonist in right now, and what are they most afraid of losing? — Determines whether the opening hook grabs viewers.
3. What leverage is the antagonist holding over them, and should Episode 1 end on a satisfying payoff or a cliffhanger? — Determines the Episode 1 conflict trajectory.
4. How is voiceover produced: model-native audio, or external TTS / human voice actors? — Determines how lip-sync shots are written.

If still "up to you" after two asks, fall back to conservative values: 90s, 60 episodes, native audio, noting they can be overridden; if the protagonist's situation and conflict direction cannot be pinned down, offer two concrete options to choose from.

## 3. Specifications

| Item | Starting Value | Notes |
|---|---|---|
| Episode Duration | 60–90s | 90s is the standard tier |
| Episode Count | 40–80 episodes | The first 3 episodes determine retention; produce the first 3 episodes before committing to the full run |
| Scenes per Episode | ≤ 3 scenes, ≤ 3 appearing characters | Viewers shouldn't have to track a fourth character |
| Clip Count | Episode duration ÷ single-generation limit of selected model, rounded up | See [Segmentation & Assembly](../../methods/segmentationAndAssembly.md) Section 2 for formula; lock clip count before writing the script |

## 4. Structure

90-second episode:

| Segment | Timing | Share | What This Segment Must Accomplish |
|---|---|---|---|
| Cold Open Punch | 0–3s | 0–3.3% | One line or one action throws the character straight into conflict; no backstory exposition, no title cards |
| Triple Hook | 3–12s | 3.3–13.3% | Three escalating reveals: identity flips once, motive flips once, relationship flips once |
| Escalation | 12–45s | 13.3–50% | Antagonist raises the stakes; protagonist tries the wrong move first and pays a visible price |
| Peak | 45–75s | 50–83.3% | Backed into a corner, the protagonist makes a choice that changes the board |
| Hard Cut | 75–90s | 83.3–100% | Cut on the moment of impact, never on the aftermath; leave one question that must be answered |

60s version at the same ratios: 0–2 / 2–8 / 8–30 / 30–50 / 50–60s, with segment tasks unchanged.

Series level: the first 30 seconds of Episode 1 establish situation, rules, and stakes; deliver one mid-settlement every 5–10 episodes (winning a round or losing something concrete); the final episode answers the main question without opening new mysteries. Rotate end-of-episode hook types: identity reversal, dead-end trap, hidden identity, ticking clock, revelation.

Three hard constraints: ≤ 3 appearing characters per episode; at least one information shift every 15 seconds (identity, motive, relationship, or leverage); the episode-ending question is earned by the character's own actions—never by a sudden phone call, fainting spell, or coincidence.

## 5. Asset List

| Type | Quantity | Must Build Sheet | Notes |
|---|---|---|---|
| Protagonist | 1 | Yes | Four-view sheet + neutral close-up + smiling close-up |
| Antagonist | 1 | Yes | Compare side-by-side with protagonist to verify silhouette, volume, and value separation |
| Recurring Supporting Cast | ≤ 2 | No; reuse existing images if available | Do not build sheets for characters only mentioned in dialogue |
| Master Locations | 3–5 | Yes (master sheet) | Home, office/shop, street, hospital/restaurant; log states for different times of day rather than rebuilding |
| Key Props | 2–3 | Script-dependent | Evidence, tokens, phone; build only when they convey info or trigger plot events |
| Outfit & Injury Variants | Per episode | No | Modify from the previous state and name the new state independently |

All visuals are generated; when factual visuals appear (IDs, notices, test readouts), match real-world formatting without fabricating details that could be taken as real facts.

## 6. Methodology References

All files below are located in `references/methods/`.

| Stage | Read | How to Use for This Category |
|---|---|---|
| S1 | [Story Development](../../methods/storyDevelopment.md) Sections 1, 2 or 3 (read 2 for an idea, 3 for a novel), 4, 5, 6, 8, 11, 12; [Format Rules / Script](../../methods/formatRules/script.md) | Split episodes by units of change and paywall cliffs so each episode resolves only one matter; rotate episode endings using Section 6's follow-up questions and six hook types; ≤ 3 scenes per episode |
| S2–S3 | [Asset Design](../../methods/assetDesign.md) Sections 1–6 | Enforce the three asset-building conditions strictly so single-episode newcomers stay out of the main library; pass the 10-test check on the three core sheets (protagonist, antagonist, main location) first |
| S4 | [Segmentation & Assembly](../../methods/segmentationAndAssembly.md) Sections 2, 4, 7, 8; [Shot Design](../../methods/shotDesign.md) Sections 2, 6; [Acting & Movement](../../methods/actingAndMovement.md); [Sound](../../methods/sound.md) Section 5 | Pack 3–5 shots per clip, 4–8s per shot; put one spoken line per shot for easier lip-sync fixes; default to medium close-ups and close-ups, keeping subjects within the center 60% of frame width |
| S5 | [Segmentation & Assembly](../../methods/segmentationAndAssembly.md) Section 9; [Generation & Revision](../../methods/generationAndRevision.md) | Run Episode 1 end-to-end before batch production; keep the episode-ending shot in its own clip so it is easy to re-roll |
| S6 | [Sound](../../methods/sound.md) Section 9; [Scripts & Narration](../../methods/scriptsAndNarration.md) Section 6 | Lock voiceover before lip-sync; add SFX on impact beats; keep subtitles clear of bottom and right screen margins |

Not applicable to this category: evidence chains and version matrices in Scripts & Narration.

## 7. Production Workflow

| Stage | What This Category Does | Output |
|---|---|---|
| S0 | Lock episode duration and episode count; compute clip count per Section 3 | One-page spec sheet |
| S1 | Draft episode breakdown first, then write scripts for the first 3 episodes; never split by novel chapter numbers | Episode breakdown + first 3 episode scripts |
| S2 | List only reusable items; single-episode newcomers stay out of the master library, with one single-episode reference image if appearing across 2+ clips | Asset table (with state & provenance) |
| S3 | Build protagonist, antagonist, and main location sheets first; start production only after tests pass | Adopted assets |
| S4 | Split each episode by clip count; keep the episode-ending shot in its own standalone clip | Per-episode prompts |
| S5 | Run Episode 1 end-to-end before batch production; rewrite light direction, wardrobe, and injuries across clips per methodology | Adopted clips |
| S6 | Voiceover, SFX, subtitles | Mixed master |
| S7 | Accept episode-by-episode against Section 8 | Final cuts |

## 8. Acceptance Checklist

- [ ] 60–90s per episode; clip count matches the formula in Section 3
- [ ] Conflict or a punchy line within the first 3 seconds—no scenery, no title cards
- [ ] At least one information shift every 15 seconds
- [ ] ≤ 3 scenes and ≤ 3 appearing characters per episode
- [ ] Episode cuts right on the moment of impact, with the question earned by the character's own actions
- [ ] Single spoken line ≤ 38 characters (approx. 15–20 English words), leaving breathing room for voiceover
- [ ] 3–5 shots per clip, 4–8s per shot, with cut points written in absolute seconds
- [ ] Subtitles do not cover faces and stay clear of bottom and right screen margins
- [ ] Cross-episode continuity: at least three of wardrobe, injuries, prop state, and light direction verified across episodes

## 9. Common Failures & Fixes

| Symptom | Cause | Fix |
|---|---|---|
| First 3 seconds are a city establishing shot | Opened with a promo-film mindset | Replace with a character mid-action whose very first line is conflict |
| Crammed 3 minutes of plot into 90 seconds | Wrote an entire full-length dramatic scene into one episode | Trim to one matter: one goal, one obstacle, one twist |
| Twist relies on coincidence or a phone call | Failed to plant leverage earlier | Add the antagonist's leverage and the protagonist's countermeasure ([Story Development](../../methods/storyDevelopment.md) Section 3) |
| Every episode hook feels identical | Used only one hook type | Rotate across the five hook types |
| Portrait frame filled with extreme wide shots | Carried over landscape framing habits | Switch to medium close-ups and use foreground/background depth instead of horizontal width |
| Episode ends on a "neat wrap-up" | Cut too late | Cut right on the impact beat—better 5 seconds shorter than 1 second too late |
| Viewers lose track when 4+ characters appear | Supporting cast wasn't tiered | Merge overlapping roles or demote one character to "mentioned only" |
| Opening line cannot fit into 3 seconds | Line is too long | Compress the opening line under 12 characters (5–6 words) and let action precede speech |
| Steep viewer drop-off around Episode 8 | Constant pressure with zero payoff | Let the protagonist win one round or lose something concrete every 5–10 episodes |
| Protagonist gets bullied nonstop without fighting back | Wrote oppression without agency | Give the protagonist one move under limited resources in every episode, even if it fails this time |

## 10. Example

This example illustrates usage only and is not a template; write actual project content as needed.

- Request: "I want a satisfying revenge drama where the heroine is kicked out of her home and later comes back to slap their faces."
- Locked values: 90s, 60 episodes; selected model single-generation limit calculated at 15s → 6 clips per episode, with the episode-ending shot in its own standalone clip.
- One-liner: Episode 1's ending question is "Who forged that signature on the will?"

| Timing | Segment | Visuals & Sound |
|---|---|---|
| 0–3s | Cold Open Punch | Outside the funeral hall entrance, the stepmother kicks the heroine's suitcase over the threshold: "There's no place for you in this house." |
| 3–12s | Triple Hook | Identity flip: she flashes a law-firm badge—she is the estate case's representing attorney; Motive flip: she is not here to make a scene, she is here to investigate her father's death; Relationship flip: standing right beside the stepmother is her ex-fiancé |
| 12–45s | Escalation | The stepmother reads the will aloud in public, leaving all assets to the stepson; the heroine challenges the handwriting on the spot (first wrong move), gets shoved out of the funeral hall by the crowd, and scrapes her wrist on the doorframe |
| 45–75s | Peak | She slips back into the funeral hall and pulls an old voice recorder in front of her father's portrait—expose it publicly, or use it privately to corner the stepmother? She presses play |
| 75–90s | Hard Cut | On the recording, her father's voice says, "I haven't signed the will yet"—hard cut on the exact instant the stepmother's face drains of color |

Opening of Clip 1's prompt (Seedance, excerpt):

```text
[Scene Background] Dusk outside the funeral hall entrance; the stepmother kicks the heroine's suitcase over the threshold. What this clip delivers: she is thrown out, yet flashes her law-firm badge.
[Shooting Mode] 3 shots. Starts at 0.0s, hard cuts at 4.0s and 9.5s, total duration 15s.
[Opening State] Shot 1: Heroine stands outside the threshold in the right third of the frame, left hand gripping the suitcase pull handle; stepmother stands inside the threshold in the left third of the frame, right foot already pressed against the side of the suitcase. All subjects are already in frame; no new figures enter afterward.
[Action Timeline] Shot 1 — (0.0–4.0s) Camera position and framing locked. 0.5s Stepmother drives her right foot forward, sliding the suitcase across the threshold; 0.8s Stepmother: "There's no place for you in this house."; 2.6s The suitcase bumps against the heroine's shin and stops; she glances down once without stepping back. Hard cut at 4.0s on the exact frame her eyes lift.
```

Most common mistake: opening with a wide shot of the funeral hall or ceremony setup. Second 1 must already be the action of kicking the suitcase.
