# Episodic Sitcom

A standalone story in every episode so viewers can jump in at any episode. What holds the entire season together is **fixed characters + fixed space + fixed rule**, not a serialized overarching plot.

## 1. Applicable / Not Applicable

- Applicable: Sitcoms, family episodic dramas, workplace episodic dramas, and folklore/supernatural anthology-style series (one case per unit). 10–20 units per season, 1–3 episodes per unit; the goal is to leave viewers laughing (or feeling a sting) and wanting to come back for the next episode.
- Not applicable: Serialized story with an overarching plot that must be watched in order → `portraitDrama.md` / `landscapeDrama.md`; branching choices for viewers → `interactiveDrama.md`; still frames with pan/zoom motion → `motionComic.md`; teaching one knowledge point per episode → `educationalVideos/scienceExplainer.md`.
- **One-sentence litmus test: If you pull out any single episode, does the rest of the season still hold together?** If yes, it is an episodic sitcom; if not, it is a serialized drama.

## 2. Must-Ask Questions Before Starting

Ask one at a time; skip what is already known.

1. What stays fixed: **one space** (a home, office, or small shop), **one group of people**, or **one rule** (a cursed item, a customer, or a complaint arriving each episode)? — This is the season's "episodic engine"; do not write Episode 2 until it is locked.
2. How long is each episode, and how many units are in the season? — Determines how many scenes fit in each unit and how many props are needed.
3. By the end of this episode, **what shifts by one notch**: a relationship, a position, or a piece of information? — Units that merely wrap up a chore and leave nothing changed are forgettable.
4. At which exact moment do viewers laugh (or feel a sting)? — If you cannot point to it, you have plot events without drama.

If the user still says "up to you" after two asks, default to conservative values: 4 minutes per episode, 12 units per season, noting they can be overridden; if they cannot articulate the episodic engine or emotional beat, offer two concrete versions to pick from.

## 3. Specifications

| Item | Starting Value | Notes |
|---|---|---|
| Episode Duration | 3–5 minutes, 4 minutes recommended | One uniform duration across the season |
| Units / Episodes | 10–20 units per season, 1–3 episodes per unit | Each unit resolves one matter, leaving no serialized main plotline |
| Scenes per Episode | ≤ 3 scenes, same fixed space | Too many scenes erase the efficiency advantage of a fixed space |
| Fixed Locations | 1–2 master locations per season | Changing location = a new season, not a new episode |
| Clip Count | Episode duration ÷ single-generation limit of selected model, rounded up | Clip count determines scheduling, not story structure |

## 4. Structure

4-minute episode:

| Segment | Timing | Share | What This Segment Must Accomplish |
|---|---|---|---|
| Cold Open | 0:00–0:20 | 0–8.3% | Drop straight into something unusual; no recap, no relationship exposition, no title card |
| Unit Problem Established | 0:20–0:50 | 8.3–20.8% | Who wants what, who is blocking it, and why today of all days; followable with zero prior context |
| Two Rounds of Trial & Error | 0:50–2:40 | 20.8–66.7% | Two attempts fail one after another; each failure alters one thing (stakes, information, or position) |
| Payoff / Settlement | 2:40–3:40 | 66.7–91.7% | Someone pays a price and a relationship shifts by one notch; both comedy and sting land on physical action |
| Return to Baseline + Hook | 3:40–4:00 | 91.7–100% | The space returns to its opening state, leaving one "thing you only know because of this episode" |

3-minute version: 0:00–0:15 / 0:15–0:45 / one round of trial & error 0:45–1:55 / 1:55–2:45 / 2:45–3:00. 5-minute version: 0:00–0:25 / 0:25–1:00 / 1:00–3:30 / 3:30–4:40 / 4:40–5:00.

**Three pillars at the series level**: fixed ensemble (how this group got stuck together—the reason viewers come back); operating rule (each unit triggers by the same logic, expressible on one card, e.g., "weird object arrives → desire clashes → causal loop closes"); story soil (a premise rich enough to keep sprouting new stories—if the soil is thin, episodes start repeating by Episode 6).

Three hard constraints: ≤ 3 scenes per episode; 1–2 fixed locations per season; comedy and sting land on visible actions or objects rather than dialogue explaining "this is funny."

## 5. Asset List

| Type | Quantity | Must Build Sheet | Notes |
|---|---|---|---|
| Core Cast | 3–4 | Yes | Four-view sheet + neutral / smiling close-ups |
| Recurring Supporting Cast | ≤ 3 | No; reuse existing images if available | Characters appearing in only one unit do not get sheets |
| Fixed Space | 1–2 | Yes (spatial master sheet) | Pull sub-zones from the master sheet; do not start a separate sheet |
| Unit Prop | 1 per episode | Yes | Carries this episode's comedy or emotional sting |
| One-Off Characters | ≤ 2 per episode | No | Serve only this episode; do not enter the asset table |
| Outfit Variants | Changeable per unit | Modify from previous state | Silhouette, volume, and identifying items remain unchanged |

Spend resources on the three recurring pillars (cast, space, rule props), not on new locations every episode. When factual visuals appear (IDs, notices, test readouts), never fabricate details that could be mistaken for real-world facts.

## 6. Methodology References

All files below are located in `references/methods/`.

| Stage | Read | How to Use for This Category |
|---|---|---|
| S1 | [Story Development](../../methods/storyDevelopment.md) Sections 2, 5, 8 (comedy beats), 12; [Format Rules / Script](../../methods/formatRules/script.md) | Write one-liners for 5 units first—each must be something that "could only happen to this group"; keep ≤ 3 scenes per episode, stricter than the script self-check default of 6 scenes |
| S2–S3 | [Asset Design](../../methods/assetDesign.md) Sections 1–7 | Build sheets only for the three recurring elements; spatial master sheets must clearly read volume and depth |
| S4 | [Segmentation & Assembly](../../methods/segmentationAndAssembly.md) Sections 2, 8–10; [Shot Design](../../methods/shotDesign.md) Sections 5, 6; [Acting & Movement](../../methods/actingAndMovement.md) Sections 2, 8; [Sound](../../methods/sound.md) Sections 2, 3 | Make the spatial map a season-wide constant, pasted verbatim into every episode with only set dressing altered; build comedic timing on a beat of silence (freezing mid-action, locking eyes, looking down); in ensemble scenes, let one or two lead the argument while the rest take sides |
| S5 | [Segmentation & Assembly](../../methods/segmentationAndAssembly.md) Section 9; [Generation & Revision](../../methods/generationAndRevision.md) | Complete one full unit before batch production; cross-check set dressing, light direction, and character silhouettes across episodes |
| S6 | [Sound](../../methods/sound.md) | Use one consistent ambient room-tone bed across the season; leave a half-beat of silence on punchlines; never use laugh tracks |

Not applicable to this category: Scripts & Narration.

## 7. Production Workflow

| Stage | What This Category Does | Output |
|---|---|---|
| S0 | Lock the episodic engine first, then lock episode duration and unit count | Specs + engine card |
| S1 | One-liners for 5 units → first unit script; no serialized overarching plotline | Unit list + first unit script |
| S2 | Build assets only for the three recurring elements; keep one-off characters and unit props tied to their episodes | Asset table (with reuse scope) |
| S3 | Build spatial master sheet and core cast first | Adopted assets |
| S4 | Start every episode from the spatial master, swapping only props and one-off characters; keep the final shot in its own clip | Per-episode prompts |
| S5 | Run one full unit before batch production | Adopted clips |
| S6 | Ambient sound, silence beats, subtitles | Mixed master + subtitles |
| S7 | Accept against Section 8; watch sampled episodes out of order back-to-back | Final cuts |

## 8. Acceptance Checklist

- [ ] 3–5 minutes per episode; 10–20 units per season
- [ ] Watch any 3 episodes out of order—each is fully understandable on its own
- [ ] Enters an unusual event within the first 20 seconds, with no scenery montage and no title cards
- [ ] ≤ 3 scenes per episode, all inside the fixed space; at least one anchor landmark (same window, same table, or same lamp) appears in frame
- [ ] At least one thing shifts by one notch by the end of the unit (relationship, position, or information)
- [ ] Comedy and sting land on visible actions or objects—still works with dialogue muted

## 9. Common Failures & Fixes

| Symptom | Cause | Fix |
|---|---|---|
| By Episode 4 it feels like the second half of a serialized drama | Used an overarching plot as a retention crutch | Rewrite every episode's cold open from scratch; carry over only one small object or remark at most |
| Every episode relies on the same joke | The episodic engine has only one gag | Swap the rule without swapping the cast: add "one rule that applies only in this episode" |
| The fixed space looks like several different rooms | Spatial map was not treated as a constant | Return to the spatial master sheet and lock entrances/exits, main activity zone, and fixed landmarks |
| Forced moralizing ending | Afraid viewers didn't get the point | Replace it with one concrete action: who set something down, who walked out first |
| Crammed 10 minutes of info into 4 minutes | Tried to squeeze a full feature plot into one episode | Cut down to one goal, one obstacle, and one payoff |
| Season feels more templated with each episode | Story soil is too shallow | Return to S1 to enrich premise soil—or shorten the season if the soil isn't there |
| Viewers must remember names by Episode 2 | Supporting cast roles overlap | Give each character one visible visual tag; merge roles if more than 3 overlap |
| Fixed characters feel different every episode | Differentiated only by catchphrases | Have the same character apply the exact same method to every episode's problem—sometimes it works, sometimes it backfires |
| Guest characters steal the episode | The unit's core dilemma lands on the guest instead of the regulars | Guests bring the problem; fixed characters must be the ones solving it |

## 10. Example

This example illustrates usage only and is not a template; write actual project content as needed.

- Request: "I want to make a warm episodic sitcom where each episode is a small story set inside an auto repair shop."
- Locked values: 4 minutes per episode, 12 units per season; episodic engine: fixed space (neighborhood-gate auto repair shop) + fixed cast (owner Old Zhou, apprentice Ajie, milk-tea shop owner next door) + rule (each episode brings a "car with a story").
- One-liner: What shifts by one notch in this episode is "the tension between the repair shop and the milk-tea shop eases slightly."

| Timing | Segment | Visuals & Sound |
|---|---|---|
| 0:00–0:20 | Cold Open | A man in a suit pushes an old sedan into the shop; the trunk lid pops open, slams shut, and pops open again the whole way in |
| 0:20–0:50 | Unit Problem Established | He needs the trunk latch fixed before 3:00 PM—he is picking up his bride in his late father's car; Old Zhou says parts for that latch were discontinued years ago |
| 0:50–2:40 | Two Rounds of Trial & Error | Ajie orders a "matching" latch online, installs it, and finds the key won't turn—only one hour left; Old Zhou tries to cannibalize the lock cylinder from the milk-tea shop's freezer, the shop owner refuses, and the two neighbors have their first real blowup |
| 2:40–3:40 | Payoff / Settlement | Old Zhou ties the trunk down tight with a shoelace and finishes it with a neat bow; the groom stares at the knot and smiles—his father used to tie it the exact same way |
| 3:40–4:00 | Return to Baseline + Hook | The shop returns to normal, half a shoelace hanging on the tool wall; through the rear window, the milk-tea shop owner asks if she can borrow a pair of pliers |

Spatial constant (pasted verbatim into every clip across the season):

```text
Auto repair shop: roll-up shutter door faces south on the right side of the frame; 3 meters inside the door stands the car lift; the entire left wall is a tool wall hung with wrenches and a coil of old shoelaces; a small window in the back wall faces the back door of the milk-tea shop. Afternoon sunlight angles in through the roll-up door, casting shadows toward the rear left of the frame.
```

Most common mistake: writing the comedy as witty dialogue banter. Both the comedy and the emotional sting in this episode live on that shoelace—even with dialogue muted, it still lands.
