# Interview & Podcast

Deliver **a chain of reasoning carved out of a conversation**: why the guest thinks this way, what forced them into that view, and under what conditions they would overturn their own claim. Criterion: if someone who has never heard the full episode watches only this clip, can they state one judgment the guest holds and its premise? If they only remember a punchy one-liner, the clip failed. The subject is the dynamic between two people; the real information lives in the follow-up questions, not in narration.

## 1. When to Use / When Not to Use

- Use when: Two-person or multi-person long-form conversations, guest interviews, roundtables; opinion clips cut from livestreams or recorded sessions.
- Do not use when: Solo lectures → `scienceExplainer.md` / `courseVideo.md` / `lectureClips.md`; subject-driven character profiles → `documentariesAndEvents/personalDocumentary.md`; co-hosted livestream selling → `ecommerceAds/`; scripted fictional dialogue → `shortDrama/`.
- **Prerequisite**: The backbone is editing, and generation only fills in cutaways and graphics—if the user wants pure editing with zero generation, explain the boundary per `sopRouting.md` Section 1.

## 2. Pre-Production Questions

Ask one at a time, offering two concrete options for each.

1. **Who is this for / what do they want?** "Do listeners want to hear how this person thinks through problems, or hear about one specific event?"—the former cuts around viewpoints, the latter around narrative events.
2. **How many audio tracks do you have?** "Isolated multi-track recordings, or a single mixed stereo track?"—a single mixed track can only be used in continuous blocks because jump cuts will cause audio pops/glitches.
3. **One long episode, or a batch of short clips?** "A 20–60 minute full episode, or 30–60 second opinion clips?"

If the user says "up to you," default to: multi-track two-person interview, 45-second clips, preserving original wording; note that these defaults can be overridden.

## 3. Specifications

| Item | Starting Value | Notes |
|---|---|---|
| Full episode duration | 20–60 minutes | If one episode cannot hold it all, split by "question" into two episodes |
| Clip duration | 30–60 seconds | Hook-style clips: 30s; insight-heavy clips: 45–60s |
| Clip yield | 1 clip per 6–8 minutes of source | A 60-minute source yields 7–10 clips; if fewer than 7, return to S2 to re-cut rather than padding |
| Subtitles | Burned-in/hard subtitles throughout; keywords highlighted in clips | Readable on mute |
| Camera setup | Main medium shot + reverse angle + close-up of hands/tabletop | If single-camera only, use ≤ 1.15x digital zoom for a pseudo-reverse shot |
| Editing discipline | Never cut out qualifying conditions to leave only a conclusion; never present hypotheticals as facts; the clip's opening sentence must hold true in the original source | |

## 4. Structure

Full episodes are chaptered by "questions," not chronologically; each chapter title is a searchable question:

| Segment | Share | What This Segment Must Accomplish |
|---|---|---|
| Cold Open | 0–3% | The single most information-dense original quote or a sharp rhetorical question |
| Who They Are | 3–6% | Only the one credential/context strictly required to understand the upcoming segment |
| First Question | 6–25% | Place the guest back in the concrete situation: what options were open and what was off the table |
| Follow-Up | 25–55% | Press one layer deeper into the cost or a counterexample—the dividing line between an interview and casual chat |
| Reversal | 55–75% | The guest overturns their own assumption once, or admits something unflattering |
| Back to Present | 75–92% | Which current practice of theirs was changed by this experience |
| Close | 92–100% | One sentence in the guest's own words, with no host wrap-up summary |

60-second clip:

| Segment | Duration | Share | What This Segment Must Accomplish |
|---|---|---|---|
| Hook | 0–3s | 0–5% | Conclusion or counterintuitive original quote; start talking immediately |
| Identity | 3–9s | 5–15% | Who is speaking and from what position; solve with one subtitle line |
| Follow-Up | 9–51s | 15–85% | One follow-up question + the guest's reasoning and stated cost; if there is no follow-up, go back to the source and re-cut |
| Landing | 51–60s | 85–100% | One repeatable takeaway sentence, or "Full episode on profile" |

Three hard constraints: someone must be speaking in the very first second of every clip; subtitles may supply speaker identity only, never causal logic; content deleted from the full episode cannot be resurrected in clips (both versions share a single "cut list").

## 5. Asset List

| Asset | Required | Sheet Required | Notes |
|---|---|---|---|
| Set master view | Required | Yes (only when generating cutaways) | Who sits where, where lights come from, what is in the background; reused across episodes |
| On-camera speakers | Required | **No sheet** | Live-action capture only for real people; do not generate |
| Lower-third / Quote card | Required | Graphic spec | Uniform layout across the entire episode |
| Keyword card | For clips | Graphic spec | No more than 6 characters per screen |
| Cutaways & tabletop inserts | For transitions | No | Prioritize footage shot on the same day |
| Transcript | Required | — | Timecoded sentence by sentence; select segments from the transcript |

**Never fabricate evidentiary visuals**: use authentic assets for chat logs, IDs, medical records, or court rulings—or leave them out; generating a screenshot that "looks real" is the most severe failure in this category.

## 6. Method References

All files below are located in `references/methods/`.

| Stage | Read | How This Category Uses It |
|---|---|---|
| S1 | [Scripts & Narration](../../methods/scriptsAndNarration.md) Sec. 1, 4, 5, 8 | Do not write a dramatic script—write a "Question List + Chapter Table": one question per chapter, ordered by follow-up chain |
| S2–S3 | — | Only produce the set master view (when cutaways are needed) and subtitle card templates; do not create character sheets for speakers |
| S4 | [Lighting & Color](../../methods/lightingAndColor.md) Sec. 7; [Prompt Writing](../../methods/promptWriting.md) Sec. 2 | Write prompts only for cutaways and tabletop inserts; match on-set lighting and color temperature; label every one as "pickup cutaway" or "insert" and never pass them off as live set footage |
| S5 | [Canvas & Delivery](../../methods/canvasAndDelivery.md) Sec. 3 | Backbone is editing: multi-cam sync, jump cuts, removing filler words and long pauses |
| S6 | [Sound](../../methods/sound.md) Sec. 9; [Scripts & Narration](../../methods/scriptsAndNarration.md) Sec. 6 | Never replace original voices with dubbing; normalize loudness; highlight keywords without filling the screen with flashy text |

Not applicable to this category: Story & Screenplay, character sections of Asset Design, Acting & Movement.

## 7. Production Workflow

| Stage | What This Category Does | Deliverable |
|---|---|---|
| S0 | Lock delivery format (full episode + number of clips) | Specifications |
| S1 | Question list + chapter table + clip candidates | Chapter table + candidate segments (with timecodes) |
| S2 | Inventory people, set, archive footage; slice candidates from transcript | Material list |
| S3 | Set master view, subtitle card templates | Templates |
| S4 | Cutaway and motion graphic prompts (optional/can be empty) | Pickup shot list |
| S5 | Edit full episode → cut clips | Full episode + clips |
| S6 | Subtitles, loudness, keyword highlights | Audio mix + subtitles |
| S7 | Accept full episode and clips separately; attach cut list | Final cut + attachments |

## 8. Acceptance Checklist

- [ ] Full episode is 20–60 minutes; every chapter title is a question
- [ ] Cold open's first sentence holds true in the original source
- [ ] Clips are 30–60 seconds; 60 minutes of source yields 7–10 clips
- [ ] Someone is speaking at second 1 of every clip, and viewers know the topic within 6 seconds
- [ ] Every follow-up segment contains a layer of cost or a counterexample
- [ ] No narrator voiceover summarizing for the guest
- [ ] Subtitles verified word-for-word against the transcript

## 9. Common Failures & Fixes

| Symptom | Cause | Fix |
|---|---|---|
| Full episode feels like an audio transcript | Edited chronologically | Use one question per chapter; cut small talk and repetition |
| Opening a clip leaves viewers confused | Starts mid-sentence | Put the conclusion in the first 3 seconds, and add speaker identity via a subtitle in 3–9s |
| Meaning gets distorted by editing | Hook sentence fails outside its context | Swap the hook, or immediately supply the premise right after the hook |
| Vertical crop leaves only half a face | Naive center crop | Use top-bottom split screen or active-speaker tracking; recompose by speaker position |
| Mixed audio track pops on jump cuts | Only one combined audio track | Avoid jump cuts; cover edit points with insert shots and subtitle cards |
| Host talks more than the guest | Follow-up questions turned into speeches | Keep each follow-up to one sentence and cut the rest |

## 10. Example

Examples only demonstrate usage and are not templates; write project content based on actual requirements.

- Request: "We recorded a 60-minute conversation with a guest who has been a rural doctor for 20 years."
- Defaults applied: Multi-track two-person; 45-minute full episode + 8 clips; original wording preserved.
- One-liner: After watching, viewers can state, "He turned down city hospital offers three times, at the cost of seeing his daughter only four times a year."

Chapter Table (one question per chapter):

| Ch. | Question Title | Source Timecode |
|---|---|---|
| 1 | How far does a rural doctor walk in a single day? | 00:03:20–00:11:40 |
| 2 | Why did he turn down city hospitals three times? | 00:11:40–00:24:10 |
| 3 | When did he think about quitting? | 00:24:10–00:36:00 |
| 4 | What is the first thing he does every morning now? | 00:36:00–00:44:30 |

60-second clip (pulled from Chapter 2): 0–3s "I turned down moving to the city three times."; 3–9s subtitle "Rural doctor, 20 years in practice"; 9–51s host follows up "Why turn down the third time too?" and he reveals the cost: "That year I was the only doctor left in the village, while my daughter was studying in the city—we saw each other four times a year."; 51–60s landing "Full episode on profile."

Most common pitfall: cutting the hook as just "I turned down moving to the city three times" without following up with the premise, making it sound like bragging. Immediately follow the hook with "That year I was the only doctor left in the village."
