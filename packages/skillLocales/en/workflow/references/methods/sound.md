# Sound

Sound written into video prompts in S4, and dubbing, SFX, score, and subtitles in S6. How lines are delivered in performance is not covered here.

## 1. Generated Audio On by Default

Project production preferences in `AGENTS.md` enable native simultaneous video audio by default. Being enabled does not mean skipping sound descriptions: still write ambient noise floor, timestamped sound events, and "no score" in the prompt—do not drop the sound block just because audio is on by default.

Disable generated audio temporarily only for singing shots—and treat it as failure mitigation, not default: models cannot sing well and either fail lip-sync or refuse performance. Pre-record the vocal track → disable generated audio for that shot → animate lip-sync to the vocal track → lay the vocal track in during post.

Before disabling, state clearly which shots are turned off, why, and what supplies sound for that segment.

## 2. Four Layers: Noise Floor, Events, Depth, Tail-Off

Write a sound block so every item can be checked off:

- **Noise floor is a list of sound sources**: fluorescent tube hum, low-frequency room tone, rain on the roof. Only when sources are named can the model fill the bed; writing the word "quiet" yields a blank void.
- **At least three timestamped sound events**, each pinned to a specific second, one audible event per item, separated by semicolons in chronological order.
- **Three depth layers**: distant footsteps in the hallway, midground creak of a chair, close-up breathing. Writing only one layer pastes all sound flat against the face.
- **Only one "loudest moment" in the whole clip**, landing on the exact second of the action.
- **Tail-off states how sound recedes**: "All sound recedes until only rain and breathing remain."

## 3. Sound and Picture Share One Clock

Sound timestamps and the action timeline come from the same clock: if a water drip is written at 15.7s, the drop hits at 15.7s on screen. If the two mismatch, what viewers hear and what they see are no longer the same event.

Every silence must serve one of three functions: **assessing, deciding, or refusing to answer** ("This silence is an assessment: he swallows his answer, then speaks"). Cut any silence that serves no function, or it looks like dropped frames.

## 4. Voice Identity: One Timbre Block, Unchanged Across Shots

Every speaking character has **one and only one timbre block**, one or two sentences long, pasted verbatim in every shot. Pitch, accent, and pacing must never change shot-by-shot—if the same character changes voice across three scenes, viewers immediately hear a recast. Include all four parts:

```text
[Age]-year-old [origin / accent] voice. [Pitch and tone quality]; [pacing and speech habit]; [emotional baseline, and how it shifts under pressure].
```

> Male voice in his thirties with a local accent. Low-pitched, slightly raspy; speaks slowly, often trailing off without finishing sentences; normally keeps emotion suppressed, growing quieter and slower when cornered.

Division of labor: the performance paragraph describes "how speech plays out in the scene" (tempo shifts, whispering, stopping mid-sentence); the timbre block locks "the voice itself," and the two never fight. Adding "says angrily" to dialogue clashes with the timbre block—put emotion into performance, never alter the timbre block. Characters who appear without speaking get no timbre block.

## 5. Dialogue Discipline

A dialogue block states four facts: **who speaks, time window, who stays silent, and how the mix clears space**.

- Speaker and time window: "Character A (0.5–2.0s, left half of frame)."
- **Speak only what is inside the quotation marks**: verbatim from the script; outside the lines there is only breathing and room tone. Leaving this out makes the model invent unscripted "Hey" or "Wait."
- **Non-speaking characters keep their lips still**, showing only breathing and blinking, lips closed between lines.
- When a shot opens straight into speech, start the line within 0.3s after action begins (excluding the 0.5s head/tail editing margin on each clip, so the first line of a clip lands no earlier than 0.5–0.8s); if lingering resonance is needed, leave 1s+ before and after the line. Packing the first two seconds entirely with action pushes dialogue to the back where it gets cut off.
- **One line per shot**, one speaker per cut point, with the reply in the next shot. Interrupting/overlapping speech is fine, as long as key words stay clean.
- Write one actionable mix line: "Ambient sound ducks beneath dialogue; voice close and clean," plus choose one of three acoustic spaces: heard through a closed door / close-mic with almost no room reverb / short reverb in a large space.
- Keep dialogue in its original language and verbatim wording; do not translate it, do not render it as subtitles, and keep lip-sync aligned.
- When carrying over a line from the previous shot for continuity, treat it purely as audio context without naming characters or objects—naming them makes the model draw them.

## 6. Score (Background Music)

- **By default, never write score into shot prompts**, only on-set sound and diegetic voices; score is laid uniformly in S6—write "music added in post."
- When a diegetic sound source exists on screen (radio, street musician), separate "diegetic source sound" from "score": the source goes into sound events, while score remains omitted.
- When music drives the narrative of the shot (beat-synced edit, MV, lyric video), lock the track and beat timestamps at the project level, and write only action-to-beat alignment inside the shot—never let the model compose music on its own.
- Music sources and TTS voices are set under production preferences in project `AGENTS.md`; if unset, ask.

## 7. Mapping Script Sound Tags to Prompt Audio

| Script tag | How to write in prompt |
|---|---|
| Character dialogue | Dialogue block: speaker, time window, verbatim line; others' lips still |
| Off-screen voice (OS) | State speaker is not in frame; visible on-screen characters keep lips closed |
| Voiceover (VO) / Inner voice | Omitted from video generation by default, dubbed in S6 post; on-screen characters keep lips closed |
| Voice from written text | Visual shows document or letter; voice dubbed in post; do not let the model read it aloud |
| System sound | Written into timeline as a sound event ("3.2s broadcast chime rings") |
| On-screen text | Put in visual description, preserving verbatim text in quotes |

## 8. Ready-to-Use Templates

**Audio block** (lay out item by item by material, with timestamps set to this shot's actual timing):

```text
Noise floor: rain on the roof, low-frequency creak of the wooden structure, fluorescent hum, a dog barking twice in the distance then stopping.
0.8s wind rattles the paper window once; 3.2s a distant car rolls over wet gravel; 7.6s the drip line from the eaves breaks;
12.0s wet coat rubs against the chair back; 15.7s a single drop splashes dead center into the tabletop puddle;
21.4s loudest moment of the clip: the door slams open.
Depth: distant rain and street voices, midground fabric and chair wood, close-up breathing.
Tail-off: all sound recedes until only rain and breathing remain. On-set sound and diegetic voices only; music added in post.
```

**Closing constant** (pick one per shot, paste verbatim):

- No dialogue, no music, on-set ambient sound only.
- Aside from scripted dialogue, all audio is on-set sync sound; music added in post.
- No human voices outside the scripted dialogue.

## 9. S6: Dubbing, SFX, and Subtitles

- **Dubbing before lip-sync**: when using external dubbing or TTS, lock voice track duration first, then write the action timeline to the speech beats; if lip-sync misses, rerun only that clip instead of redoing the whole sequence.
- When using native audio, S6 only fills what generation lacks: voiceover, inner voice, read-aloud letters, score, and reinforcing SFX.
- Place SFX on impact points and rule-trigger points; keep loudness uniform across the film, with dialogue always sitting above music and ambience. Live-action short dramas rely mainly on on-set sync sound and dialogue sparring, holding SFX and score back for reversals, conflict peaks, or episode-ending cuts; comic/motion dramas rely more heavily on voice-acting tension, score drops at emotional turns, and high-frequency action-reaction SFX (sudden heartbeat stop, blade unsheathing, freeze-frame stinger) to carry visual punch—when mixing `Inner voice` and `VO`, widen the close-mic or spatial difference slightly so viewers instantly distinguish spoken lines from inner monologue.
- Keep subtitles out of the bottom and right-edge safe zones without covering faces; in narrative films, subtitles carry dialogue only, never lore exposition.

## 10. Common Failures

| Symptom | Cause | Fix |
|---|---|---|
| Voice timbre drifts across shots | Timbre block paraphrased with synonyms | Freeze timbre block verbatim; changing one word counts as failure |
| Ambience mismatches across shots | Each shot wrote a different mood | One shared ambience layered over a continuous noise floor |
| Flat noise floor throughout; silent where impact should hit | Four layers incomplete | Add sound events and three depth layers |
| Silent character's mouth moves | Forgot to specify whose lips stay still | State who stays silent in every dialogue block |
| Extra unscripted line appears | Left model to improvise | Add "Speak only what is inside the quotation marks" |
| Dialogue gets cut off | Too much action stacked at the start | Start line within 0.3s, or split the shot |
| Wanted a radio, got background score | Diegetic source and score not separated | Put diegetic source in sound events; write "music added in post" |
| Mouth flaps at nothing / refuses to sing | Models cannot sing | Pre-record track, turn off generated audio, lock lip-sync, lay track in post |
