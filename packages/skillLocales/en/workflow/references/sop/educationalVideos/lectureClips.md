# Lecture & Livestream Clips

Re-cut **a class that has already been taught** into standalone, watchable pieces: a livestream, a screen recording, or a replay. Do not re-teach—only decide where the blade falls. Criterion: if you send any cut segment by itself to someone who did not attend the session, do they know what they are watching within 6 seconds? If not, the cut boundary is wrong—not because the editing isn't flashy enough.

## 1. When to Use / When Not to Use

- Use when: Secondary editing of livestream replays, recorded screen-share classes, internal training recordings, lectures, and open courses; producing both a "full chaptered version" and multiple clips from the same source material.
- Do not use when: Courses not yet recorded → `courseVideo.md` / `skillTutorial.md`; co-hosted livestream selling → `ecommerceAds/livestreamClips.md`; interviews and roundtables → `interviewPodcast.md`.
- The backbone is editing, and generation only fills in diagrams and demo animations; if the user wants pure editing with zero generation, explain the boundary per `sopRouting.md` Section 1.

## 2. Pre-Production Questions

Ask one at a time, offering two concrete options for each.

1. **What are we delivering this time?** "A chaptered replay, 6–10 clips, or both?"
2. **Are there slides?**—if yes, cuts follow slide transitions; if no, cuts have to follow spoken paragraph boundaries.
3. **Which clip type should dominate: opinion soundbites, Q&A, or case studies & hands-on demos?**

If the user says "up to you," default to: 1 chaptered replay + 6 clips, cut along slide boundaries; note that these defaults can be overridden.

## 3. Specifications

| Item | Starting Value | Notes |
|---|---|---|
| Replay modules | 8–15 minutes per module, 1–2 chapters each | 2–4 knowledge points per module |
| Chapters | 6–10 chapters per 60 minutes | One boundary every 6–10 minutes, placed at slide transitions |
| Clip types | Soundbite 30–90s; Q&A 2–5 min; Case study 5–10 min; Hands-on demo 3–8 min | Every clip must belong to one category |
| Subtitles | ≤ 20 characters per line (landscape), one line per screen; resize font for vertical clips | No typos or non-standard character variants |
| Cut-point discipline | Never cut mid-sentence; write titles as questions or conclusions—never use "Shocking" or "Must-Watch" | |

## 4. Structure

Two deliverables, two separate structures—do not mix them together.

**Full Replay** (follows the agenda; boundaries determined by the agenda): keep opening ≤ 30 seconds (only the speaker saying "what this class solves"; cut small talk); place one chapter card at the start of each chapter (chapter number + one-sentence takeaway, 2s); keep instruction and whiteboard/screen demos inside chapters while cutting gear checks, water breaks, and file hunting; end with a recap checklist + homework or next step, end slate 5s.

**Clip** (60-second baseline):

| Segment | Duration | Share | What This Segment Must Accomplish |
|---|---|---|---|
| Hook | 0–3s | 0–5% | Lead with the conclusion; start speaking right away |
| Lead-In | 3–9s | 5–15% | Reuse the exact same 6-second lead-in stating "which chapter, what topic" |
| Argument | 9–45s | 15–75% | One reason + one demo or data point |
| Landing | 45–60s | 75–100% | One actionable takeaway, or "Full version on profile" |

Other clip types stretch or compress the Argument segment according to duration while keeping Hook at 5% and Landing at 25%.

Hard constraints: cut on slide transitions rather than speech pauses (make the cut 2–3 seconds before the transition); leave a 2–3 second buffer before and after each clip; provide only one sentence of context at the start of each segment; write titles as questions or conclusions; share one lead-in and one export spec across the entire batch of clips.

## 5. Asset List

| Asset | Required | Sheet Required | Notes |
|---|---|---|---|
| Slides & transcript | Required | — | Log slide transition timestamps separately as cut references; verify cut points against the transcript |
| Chapter card / Keyword card | Required | Graphic spec | One template with uniform layout across the batch; ≤ 8 characters per screen |
| Intro & transitions | Required | Graphic spec | Uniform 3–5 seconds; do not customize per clip |
| Diagrams / Demo animations | If there are hard concepts | Case-by-case | Only for abstract mechanisms; if live capture works, skip animation; label generated visuals "Illustration" |

## 6. Method References

All files below are located in `references/methods/`.

| Stage | Read | How This Category Uses It |
|---|---|---|
| S1 | [Scripts & Narration](../../methods/scriptsAndNarration.md) Sec. 1, 4, 6 | Output two tables: Chapter Table (by agenda) + Clip Candidate Table (pick a few each from conclusions, counterintuitive takes, numbers, stories, and debates) |
| S2–S3 | [Asset Design](../../methods/assetDesign.md) Sec. 1; [Lighting & Color](../../methods/lightingAndColor.md) Sec. 6 | Lock diagram color palette once so it never drifts across shots |
| S4 | [Shot Design](../../methods/shotDesign.md) Sec. 7; [Prompt Writing](../../methods/promptWriting.md) Sec. 1 | Write prompts only for supplemental diagrams and demo animations; lock camera angle and distance for diagram shots ("top-down vertical view, 40 cm above desk") and structure them in three beats: "appear → annotate → hold" |
| S5 | [Canvas & Delivery](../../methods/canvasAndDelivery.md) Sec. 3 | Chapterize first, then cut clips; export the whole batch in one pass with unified settings |
| S6 | [Sound](../../methods/sound.md) Sec. 9; [Scripts & Narration](../../methods/scriptsAndNarration.md) Sec. 6 | Remove filler words and long pauses; normalize loudness across the entire batch |

Not applicable to this category: Story & Screenplay, Acting & Movement, Segmentation & Assembly.

## 7. Production Workflow

| Stage | What This Category Does | Deliverable |
|---|---|---|
| S0 | Lock deliverable formats and counts; collect source footage, slides, and transcript | Specifications |
| S1 | Chapter table + clip candidate table | Two tables |
| S2 | Inventory source footage, slides, and transcript | Material list |
| S3 | Build one unified set of chapter cards, keyword cards, and intro | Templates |
| S4 | Prompts for diagrams and demo animations (optional/can be empty) | Pickup shot list |
| S5 | Chapterize → cut clips | Replay + clips |
| S6 | Subtitles, loudness | Subtitles + audio mix |
| S7 | Accept replay and clips separately; attach chapter list and cut list | Final cut + attachments |

## 8. Acceptance Checklist

- [ ] Watch any single segment on its own and know what it is about within 6 seconds
- [ ] No segment starts mid-sentence; 2–3 second buffer kept before and after each clip
- [ ] Every clip falls into one of the four types and matches its target duration range
- [ ] Full replay supports chapter jumping; 60 minutes split into 6–10 chapters
- [ ] Subtitle line width fits cleanly; technical terms and proper nouns verified

## 9. Common Failures & Fixes

| Symptom | Cause | Fix |
|---|---|---|
| Opening a clip leaves viewers lost | Cut on speech pauses, landing mid-sentence | Cut on slide transitions instead, 2–3 seconds before the slide changes |
| A batch of clips looks like eight unrelated events | Custom intro made for every clip | Lock one 6-second lead-in and reuse it across the whole batch |
| First 30 seconds have zero information | Kept small talk and mic/tech checks | Start right at the sentence saying "what this class solves" |
| Chapter card titles are noun phrases | Copied PPT slide headings verbatim | Rewrite as questions or conclusions: "Which line item do you calculate first in a budget?" |

## 10. Example

Examples only demonstrate usage and are not templates; write project content based on actual requirements.

- Request: "A 60-minute livestream class *Annual Budgeting for Beginners*, with PPT slides—we want a replay and clips."
- Defaults applied: 1 chaptered replay + 6 clips; cut on slide transitions.
- One-liner: Send any single segment out on its own, and within 6 seconds viewers know "which step of budgeting this covers."

Chapter Table (cut at slide transition points):

| Ch. | Conclusion-Style Title | Source Timecode | Slide Transition |
|---|---|---|---|
| Opening | This class helps you build your first annual budget | 00:02:10–00:02:40 | Slide 2 |
| 1 | Budgeting starts with fixed expenses | 00:02:40–00:10:30 | Slide 3 |
| 2 | Set aside 10% every month for "surprises" | 00:10:30–00:18:50 | Slide 8 |
| 3 | Break big annual items down into monthly chunks | 00:18:50–00:27:20 | Slide 12 |

Clip Candidates:

| Clip | Type | Duration | Source |
|---|---|---|---|
| "Why calculate fixed expenses first" | Soundbite | 50s | Ch. 1 from 00:04:12, cut 2s before slide transition |
| Student asks "What if my salary isn't fixed?" | Q&A | 3 min | Ch. 2 from 00:15:30 |

Most common pitfall: placing the cut right on the speaker's pause so the first second of the new clip is "Um..." Cut 2–3 seconds before the slide change instead so someone is already speaking at second 1.
