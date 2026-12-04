# Script Format

A script is written for actors, directors, and production—not as a storyboard. It describes only **what can be seen and heard**, without camera angles, focal lengths, camera movement, or edit points—those belong to shot design. This document governs format and submission self-checks only, not dramatic quality.

## I. Overall Structure

```text
Episode 1

1-1 Night·EXT Outside Apartment Entrance
Characters: Old Chen, Little Zhou
△Old Chen folds the envelope in half twice and slips it back into his pocket.
Little Zhou: You waited three hours just to tell me there's nothing?
△Old Chen takes his hand off his pocket and turns to press the elevator button.
Old Chen: What I'm saying is, this money can't be handed over in front of you.

Appearing Characters: Old Chen, Little Zhou
```

| Level | Format | Purpose |
|---|---|---|
| Episode | `Episode 1` on its own line | Episode division |
| Scene | `1-1 Night·EXT Outside Apartment Entrance` | Scene number + time + INT/EXT + location |
| Characters line | `Characters: Old Chen, Little Zhou` | Characters who actually appear in this scene |
| Action line | `△…` | Visible and purposeful actions and reactions |
| Dialogue line | `Old Chen: …` | Character name + colon + spoken line |
| Scene footer | `Appearing Characters: Old Chen, Little Zhou` | Summary for production |

If notes need to follow the script body, start a new line with `<!-- END OF SCRIPT -->` first, so an "Episode 3" mentioned in the notes is not mistaken for a new episode.

## II. Scene Headers

Format: `Scene# Time·INT/EXT Location`

| Item | Values |
|---|---|
| Scene# | `Episode#-Scene#`, e.g., `1-1`; consecutive within an episode without skipping or repeating; restart from 1 each episode |
| Time | Day / Night / Dawn / Dusk |
| INT/EXT | INT / EXT; judge by the space the camera occupies: stairwells, hallways, elevators, inside cars, and inside shops count as INT; outside building entrances, streetsides, and rooftops count as EXT |
| Location | Proper names may be used, e.g., `"Outside Apartment Entrance"` or `"Ticket Hall"`; keep naming consistent across scenes for the same location |

Start a new scene header whenever the location changes—never use "Later" or "Next" in place of a scene cut. Put all four items on one line in fixed order, with `·` between Time and INT/EXT, without adding labels like `"Scene 1"` or `"Location:"`.

Use the exact same name for the same location across the script, asset table, and prompts: if the script says `"Outside Building 6"`, the asset table must not call it `"Door of Apt 402, Building 6"`; if the two places truly are separate locations, open separate scenes and create separate assets.

## III. Characters Line and Scene Footer Summary

- `Characters:` lists only people who **actually appear** in the scene—do not include characters who are merely mentioned.
- The scene footer `Appearing Characters:` must match the scene's `Characters:`; add production notes when needed (e.g., `"1 child actor"`).
- Use one name per person throughout the entire series; merge aliases and title changes in the asset table rather than mixing them in the script. Keep character names concise, no more than 12 Chinese characters (approx. 2–3 words in English).

## IV. Action Lines

Start with `△`, one thing per line. **Must satisfy two criteria**: it is visible; and if deleted, a character's judgment or next step would change.

Acceptable content: actions and reactions (pushing a door open, letting go, stepping back half a pace); objects and space (a letter pinned under a cup, door cracked open a sliver); transitions (lights go out, car drives out of frame); details directly serving conflict (pausing a second before signing).

Do not write: inner thoughts ("his heart sank" → turn into an action or stopping mid-motion); unfilmable realizations ("she realizes he is lying" → turn into her reaction); camera language (close-up, push in, cut to); acting adverbs (angrily, awkwardly). Always ground abstract emotions in visible changes to bodies and objects: write "anger" as "knuckles turn white, bottom of the cup slams onto the table", and "shock" as "pupils contract slightly, papers slip from their hand to the floor". For comic-drama aura bursts, ability activations, or exaggerated reactions (only when permitted by the project's art style), likewise use `△` to describe the visible shapes, light, and shadows in frame—do not attach post-production tags like `【VFX】【Chibi】`.

If a single `△` packs five events, split it up.

## V. Dialogue and Sound Source Tags

Format: `Character Name: Dialogue`

- Write speech people can actually say aloud, not long literary sentences. Keep individual lines short to leave room for voice acting, breathing, and scene-partner reactions; fast-paced vertical short dramas typically use short lines within 15 Chinese characters (~6–10 English words) in rapid exchanges (the hard single-line cap is still checked against Section IX D01's 38-character limit), ideally having one line simultaneously accomplish "in-scene attack/defense + slipping in exposition".
- Do not explain actions inside dialogue; actions belong to `△`. When a reaction is needed after a line, start a new `△` line. Intersperse a visible action or reaction shift every 3–5 lines of dialogue rather than stacking a dozen dry lines in a row.
- Express tone through action whenever possible; only when action cannot convey it, add a brief parenthetical **after the character name**: `Attendant (low voice): The window's about to close.` Never put parentheticals inside the dialogue text.
- **Restraint on monologue and live sound**: For realistic short dramas, use `Inner Voice` and `Narration` sparingly, favoring externalization through action; comic dramas may moderately use `Inner Voice` or `Narration` to speed up information delivery (within 10–20% of the episode), but never more than 2 consecutive lines at a time. Write plot-driving live sounds (wine glass shattering, door lock snapping open) into `△`, leave score for post-production, and never attach `【BGM】【SFX】` tags in the script body.

**Sound source tags** go in the character-name slot; use one uniform set across the entire series:

| Tag | Usage |
|---|---|
| `Off-Screen` | Person speaking while outside the frame |
| `Narration` | Narrator |
| `Inner Voice` | Character's internal monologue |
| `Reading` | Letters or documents on screen being read aloud |
| `System Voice` | Broadcasts, chime prompts, electronic announcements |
| `On-Screen Text` | Text appearing on screen (subtitles, signs, messages) |

Quote on-screen text verbatim in English double quotes—do not translate or paraphrase: `On-Screen Text: "Closed Tomorrow"`.

| Situation | Format |
|---|---|
| Two speaking simultaneously | `Little Zhou, Old Chen (overlapping): …` |
| Interrupted | Place `——` at the interruption point; omit ending period on the cut-off line |
| Silence or pause | Write a visible pause with `△` (`"△Old Chen doesn't answer, turning the cup once"`), not `"(Silence)"` |
| Phone, intercom, broadcast | Use sound source tags (`Off-Screen` / `System Voice`), and write the other end's reaction with `△` |

## VI. Multi-Episode Writing

- One `Episode N` section per episode; restart scene numbering from 1 in each episode—never number continuously across episodes.
- **Enter the drama within the first 3 lines**: The first `△` and first line of dialogue must pick up directly from the previous episode's hook or cut straight into the current scene's conflict—skip greeting at the door, sitting down, small talk, and other dead filler. For actions spanning across episodes, restate the starting posture in the next episode rather than assuming the reader remembers.
- The episode ends on the final line of the last scene: stop on an uncompleted action, a bombshell line just dropped, or a sudden shift in reaction, leaving a problem the character must immediately face next; do not write concluding exclamations, nor tack on `【Cut to Black】【Beat】` or "Cliffhanger Note".

## VII. Duration Estimation

Use this table to estimate pacing when you only have an outline without details; once full dialogue and actions exist, add up the actual beat-by-beat unfolding. Visible beats = each `△`, dialogue line, and sound source tag counts as 1 beat; dialogue character/word counts exclude punctuation and parentheticals.

| Runtime | Visible Beats | Dialogue Cap (approx.) |
|---|---|---|
| 60 sec | 12–24 | 300 Chinese chars (~180–200 English words) |
| 90 sec | 18–36 | 440 Chinese chars (~260–300 English words) |
| 120 sec | 24–48 | 580 Chinese chars (~350–400 English words) |
| 180 sec | 36–72 | 850 Chinese chars (~500–580 English words) |
| 240 sec | 48–96 | 1,100 Chinese chars (~650–750 English words) |

If beats fall below the range, a scene was usually summarized in a single sentence; if above the range, check whether scenes are rushed. Including `△`, a single 60–120 sec vertical short-drama episode typically totals 300–550 Chinese characters (~200–370 English words, with dialogue at roughly 60–70%), and a 90–180 sec comic drama typically totals 400–750 Chinese characters (~270–500 English words).

## VIII. Common Format Errors

| Error | Fix |
|---|---|
| Writing storyboard details into the script (shot numbers, shot scale, camera movement) | Delete and move to shot design; keep only visible actions in the script |
| Embedding long actions inside dialogue | Split into `△` lines |
| Packing five events into one `△` | Split into multiple lines, one visible change per line |
| Skipped or duplicated scene numbers | Renumber sequentially |
| Listing non-appearing characters in `Characters:` | Keep only those who actually appear |
| Using "Later" / "Next" instead of cutting to a new scene | Write a new scene header |
| Putting parenthetical acting directions inside dialogue text | Turn into an action, or move to a brief parenthetical after the character name |
| Paraphrasing on-screen text | Preserve verbatim inside quotes |
| Slipping in `【Close-up】【BGM】【SFX】【Beat】` or `(OS)` | Move shot scale and camera movement to storyboard, leave score for post, put live sounds into `△`, standardize sound sources to the six tags in Section V, and omit episode-end tags |

## IX. Submission Self-Check

Scan every item before submission. Thresholds are prompts, not pass/fail lines: the story may require tighter or quieter pacing, as long as you know which rule you crossed. Passing every check does not guarantee a good scene.

| ID | Check | Threshold / Handling |
|---|---|---|
| S01 | Every scene has a scene header | If missing, add in `1-1 Day·INT Location` format |
| S02 | Scenes per episode | If over 6 scenes, check scene by scene whether dramatic value changes; merge if not, or keep and accept production cost |
| F01 | Every scene has `Characters:` | Complete it |
| F02 | Every scene has `Appearing Characters:` matching `Characters:` | Complete and align |
| V01 | Has `△` lines | If an entire episode lacks `△`, add visible basis for performance, space, or transitions |
| V02 | Single `△` line | If over ~80 Chinese characters (~55 words), split into clearer performance or visual focus points |
| T01 | Visible beats below Section VII minimum | Ignore if deliberate negative space; otherwise add dramatic beats |
| T02 | Visible beats above Section VII maximum | Check whether scenes are rushed |
| T03 | Total dialogue exceeds Section VII cap | Read aloud to verify voiceover can fit comfortably |
| D01 | Single dialogue line | If over ~38 Chinese characters (~25 words), read aloud to verify voice acting, breathing, and partner reaction room |
| D02 | Parenthetical tone inside dialogue body | Convert to visible action, or move after character name |
| C01 | Speakers in a single scene | If over 5, check blocking, crosstalk, and intelligibility |

Check four additional items: scene numbers run consecutively from 1 in each episode; the same character keeps the same name throughout the series; the same location keeps the exact same name across the script and asset table (word-for-word—`"4th-Floor Corridor"` and `"Building 7, 4th-Floor Corridor"` count as two different names); house numbers, order numbers, and similar digits use the exact same format in both the script and asset table (do not mix spelled-out words and Arabic numerals).

**Submit the self-check results.** When delivering the script, start a new line after the script body to report the results, citing numbers or evidence for each item, e.g.: `"Self-check: S01 all 4 scenes have headers; S02 4 scenes; T01/T02 34 visible beats (90s range 18–36); T03 dialogue approx. 190 chars; D01 longest line 22 chars; F01, F02, C01 Unchecked"`. For any item that failed, state the reason or how it was fixed; for anything uncertain, write `"Unchecked"` rather than casually writing `"All passed"`; count numbers line by line; use `"approx."` only when counted line by line within a 10% margin—if you didn't count line by line, write `"Unchecked"` instead of inventing a plausible number. This line does not go into the script body.

## X. Example

```text
Episode 2

2-1 Day·INT Ticket Hall
Characters: Old Chen, Little Zhou, Attendant
△Old Chen places two tickets on the counter without sliding them across.
Little Zhou: Last night you said there weren't any.
△Old Chen glances at the Attendant.
Old Chen: Now there are.
Reading: "Refunds must be processed in person with ID"
△Little Zhou slides the tickets back, pressing her fingertips onto the corner.
Little Zhou: Then go refund them yourself.
△The Attendant looks up, then lowers his head again.
Attendant (low voice): The window's about to close.

Appearing Characters: Old Chen, Little Zhou, Attendant
```

This scene demonstrates: scene header, `Characters:`, `△` for visible reactions, the `Reading` tag, a brief parenthetical after a character name, and using `△` to carry a pause.
