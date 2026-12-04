# Landscape Short Drama

A landscape serialized drama with 5–20 minute episodes, each containing a complete beginning, development, turn, and resolution. What separates it from portrait short drama is not aspect ratio—it is whether a single episode forms a complete story unit.

## 1. Applicable / Not Applicable

- Applicable: Landscape orientation, 5–20 minutes per episode, serialized (12–24 episode mid-length dramas, or 30–80 episode landscape short dramas); each episode has its own full dramatic arc rather than stitching together 90-second hooks.
- Not applicable: 60–90s hook-driven serials → `portraitDrama.md`; non-realistic anime/donghua art styles at 60–120s per episode → `aiComicDrama.md`; non-realistic art style with 5+ minute episodes → follow this file for episode structure and `aiComicDrama.md` for asset and visual specs; corporate, city, or product image films → `promotionalVideos/`.
- **One-sentence litmus test: Put two consecutive episodes on a TV—do you have to rewind Episode 2 to follow it?** If yes, it is an elongated portrait hook drama—return to `portraitDrama.md`; if no, it is a self-contained landscape short drama.

## 2. Must-Ask Questions Before Starting

Ask one at a time; skip what is already known.

1. How long per episode: 5–10 minutes, or 10–20 minutes? — Determines structure and cost.
2. What genre: suspense, period, historical costume, or contemporary realism? — Determines pacing and asset pipeline.
3. How many episodes for the whole season, and are we piloting the first 3 episodes or rolling out the full season? — Determines volume and schedule.
4. How is voiceover produced: model-native audio, or external dubbing? — Determines dialogue and mixing workflow.

If unable to answer, fall back to conservative defaults: 10 minutes, 12 episodes, pilot the first 3 episodes, native audio; if they cannot pick a genre, offer two concrete genres to choose from, noting defaults can be overridden.

## 3. Specifications

| Item | Starting Value | Notes |
|---|---|---|
| Episode Duration | 5–20 minutes; 5–10 minutes is most reliable | Usually ≤ 20 minutes per episode |
| Episode Count | 12–24 episodes, or 30–80 episodes | Season 1 commonly starts at 12 episodes |
| Scenes per Episode | ≤ 6 scenes, ≤ 5 speaking roles per scene | |
| Clip Count | Episode duration ÷ single-generation limit of selected model, rounded up | For 10 minutes: ~20 clips at a 30s limit, ~40 clips at a 15s limit; split clips by scene, never by shot |

## 4. Structure

10-minute episode:

| Segment | Timing | Share | What This Segment Must Accomplish |
|---|---|---|---|
| Cold Open | 0:00–0:40 | 0–6.7% | Show the aftermath of an event that already happened, with characters cleaning up the mess; no backstory exposition |
| Setup | 0:40–2:30 | 6.7–25% | Who wants what, who is in the way, and how they plan to get it; episode goal locks in |
| First Turn | 2:30–4:30 | 25–45% | The plan fails or gets turned against them by the opponent; the goal is forced to change |
| Escalating Conflict | 4:30–7:30 | 45–75% | Opponent counters, stakes rise; a relationship flips sides once |
| Episode Ending | 7:30–10:00 | 75–100% | A small settlement lands (gaining or losing something concrete) + one question that demands an answer |

5-minute version: Cold Open 0:00–0:20, Setup 0:20–1:10, Single Turn 1:10–3:20, Episode Ending 3:20–5:00. 20-minute version: Cold Open 0:00–1:00, Setup 1:00–5:00, First Turn 5:00–9:00, Escalating Conflict 9:00–17:00 (two 4-minute blocks), Episode Ending 17:00–20:00.

Full season: Episodes 1–3 establish the world and central problem, with one self-contained small case per episode; Episodes 4–9 escalate conflict and flip allegiances, shifting relationships or leverage every 2–3 episodes; Episodes 10–12 resolve the central problem and leave a renewal hook without introducing a wave of new factions.

Three hard constraints: ≤ 6 scenes per episode and ≤ 5 speaking roles per scene; a person must appear within the first 40 seconds of the cold open; the episode-ending question arises from choices made in this episode, never from a "next time on..." teaser.

## 5. Asset List

| Type | Quantity | Must Build Sheet | Notes |
|---|---|---|---|
| Main Characters | 5–8 | Yes | Dual leads + key antagonists are mandatory; check side-by-side for silhouette and value contrast |
| Ensemble / Supporting Cast | By scene | Tiered | Small groups get stable visual markers; large crowds only define an allowed appearance range |
| Locations | 8–12 (masters + sub-zones) | Core 4–5 | Build a master sheet for a whole street or building first, then pull sub-zones from it |
| Key Props | 5–8 | Script-dependent | Evidence, weapons, letters, ID badges; convey information or flip the situation |
| Aging / Injury Variants | Per episode | No | Build only for wardrobe changes, persistent injuries, or time jumps |

Vehicles and animals follow prop rules: build structural sheets, never "mood boards."

## 6. Methodology References

All files below are located in `references/methods/`.

| Stage | Read | How to Use for This Category |
|---|---|---|
| S1 | [Story Development](../../methods/storyDevelopment.md) Sections 1, 2 or 3 (read 2 for an idea, 3 for a novel), 4–9, 11, 12; [Format Rules / Script](../../methods/formatRules/script.md) | Outline the season in three acts first, then write the first 3 episodes; give each episode its own small settlement; serialized runs require per-episode notes and continuity logs |
| S2–S3 | [Asset Design](../../methods/assetDesign.md) Sections 1–6 | Screen characters by "can you tell them apart in the same frame" for clear "who is who"; build location master sheets before sub-zones |
| S4 | [Segmentation & Assembly](../../methods/segmentationAndAssembly.md) Sections 2, 3, 6–9; [Shot Design](../../methods/shotDesign.md) Sections 2–7; [Acting & Movement](../../methods/actingAndMovement.md) | Split clips by scene; lock the 180-degree axis first per scene (who is on the door side, who is on the window side) so reverse shots never cross the line; rewrite group blocking in every clip |
| S5 | [Segmentation & Assembly](../../methods/segmentationAndAssembly.md) Section 9; [Generation & Revision](../../methods/generationAndRevision.md) | Run Episode 1 end-to-end first and verify pacing before batch production |
| S6 | [Sound](../../methods/sound.md) | Mix dialogue first, then lay in music; export both dialogue and M&E (music & effects) stems |

Not applicable to this category: Scripts & Narration.

## 7. Production Workflow

| Stage | What This Category Does | Output |
|---|---|---|
| S0 | Choose 5–10 min or 10–20 min first, then lock episode count and clip count | Spec sheet |
| S1 | Three-act season outline → full scripts for the first 3 episodes | Episode outline + first 3 episode scripts |
| S2 | Inventory characters, location masters, and key props | Asset table + location relationship map |
| S3 | Build sheets and test the 4–5 core locations and main characters first | Adopted assets |
| S4 | Split clips by scene; flag long takes separately | Scene-by-scene prompts |
| S5 | Complete Episode 1 end-to-end before batch production | Adopted clips |
| S6 | Dialogue, SFX, score, subtitles | Mixed master |
| S7 | Accept episode-by-episode against Section 8 | Final cuts |

## 8. Acceptance Checklist

- [ ] 5–20 minutes per episode; 12–24 or 30–80 episodes
- [ ] Clip count matches Section 3; 3–5 shots per clip
- [ ] A person appears within 40 seconds of the cold open, showing an aftermath rather than exposition
- [ ] Each episode delivers its own small settlement: gaining or losing one concrete thing
- [ ] ≤ 6 scenes per episode, ≤ 5 speaking roles per scene; every scene has a scene objective—zero pure filler transitions
- [ ] When 5+ people share a frame, at least 3 are distinguishable by silhouette, wardrobe, and blocking
- [ ] The episode-ending question arises from choices made in this episode; the next episode opens by answering the previous episode's question

## 9. Common Failures & Fixes

| Symptom | Cause | Fix |
|---|---|---|
| Pacing feels like an elongated portrait drama, overly dense | Wrote 10 minutes with a 90-second mindset | Leave a reaction or aftermath beat in every scene—let characters pause |
| 18-minute episode with only 6 minutes of story | Padded runtime with scenic shots and walking | Trim down to 8–9 minutes, or add a genuine confrontation scene |
| Ending relies on "next time on..." | Episode lacked a settlement | Pull the settlement up to the 90% mark and leave only the question in the final 10% |
| 20-minute version sags at minute 12 | Missing mid-episode turn | Insert "the plan fails" at the midpoint and push the episode settlement to 90% |
| Same location stops looking like the same place | No master sheet locked; rebuilt every time | Build the location master sheet first and crop sub-zones from it |
| Every scene is people sitting in a meeting talking | Conflict relies solely on dialogue | Give every scene a contested object or position: bait parcel, key, seat |
| Episode 2 starts by recapping everything from scratch | Afraid new viewers won't follow | Repeat the opening state only once and carry backstory through a single prop |
| Group blocking jumps randomly across clips | Blocking was not written as a constant | Write the spatial map and axis once per scene and paste it verbatim into every clip of that scene |

## 10. Example

This example illustrates usage only and is not a template; write actual project content as needed.

- Request: "Make a suspense drama set in an old residential compound, with a retired detective investigating cases."
- Locked values: 10 minutes, 12 episodes, suspense; single-generation limit calculated at 15s → ~40 clips per episode, split by scene.
- One-liner: Episode 1's small settlement is "he gets his pocket watch back," and the episode-ending question is "Who knows his late wife's name?"

| Timing | Segment | What Goes Into This Episode |
|---|---|---|
| 0:00–0:40 | Cold Open | Pre-dawn: retired detective Old Gu squats in the stairwell, flipping over torn-open delivery boxes to check shipping labels—this is the seventh time |
| 0:40–2:30 | Setup | He must catch the parcel thief before Friday's HOA meeting, or property management will install paid lockers and wipe out the building's free pickup shelf for elderly residents; the property manager blocks him; his plan: leave a bait parcel on the 3rd floor containing his old pocket watch |
| 2:30–4:30 | First Turn | The parcel goes unopened, yet turns up on his own doorstep the next day with his late wife's name written on the label—his plan is turned against him |
| 4:30–7:30 | Escalating Conflict | At the HOA meeting the property manager calls him senile; his neighbor Lin, who lives alone, confesses she opened the boxes looking for a misdelivered letter—the two flip from suspects to allies |
| 7:30–10:00 | Episode Ending | He gets the pocket watch back (gains something concrete), only to find a newly engraved line on the back cover; who knows his late wife's name? |

Scene list (≤ 6 scenes): 1-1 Night·INT Stairwell / 1-2 Day·INT Property Office / 1-3 Night·INT 3rd-Floor Hallway / 1-4 Day·EXT Outside Old Gu's Door / 1-5 Day·INT HOA Activity Room / 1-6 Night·INT Lin's Apartment.

Spatial constant for Scene 1-5 (pasted verbatim into every clip of this scene):

```text
HOA activity room: a long table sits east-to-west in the center of the room, the door on the right wall of the frame and two windows on the left wall. Old Gu always sits on the window side of the long table, the property manager sits on the door side, 1.5 meters apart across the table. The camera stays on the south side of the long table at all times. Daylight enters from the left windows, casting shadows toward the right of the frame.
```

Most common mistake: writing the cold open as "an ordinary day in Old Gu's life." A cold open needs the aftermath of something that has already happened.
