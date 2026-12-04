# Course Video

Deliver **a structure that can actually be learned to completion**: Chapter → Lesson → Knowledge Point. The smallest unit is "one lesson." Criterion: after finishing this lesson, can the learner pass this lesson's checkpoint and transition smoothly into the next lesson? What kills a course is structural collapse—cramming three knowledge points into one lesson, exceeding attention spans, having no recap, and having no checkpoints.

## 1. When to Use / When Not to Use

- Use when: Systematic courses with scheduled lessons, MOOCs, corporate training, paid courses, and knowledge transfer requiring assignments and quizzes; 5–15 minutes per lesson.
- Do not use when: Explaining a single principle in one video → `scienceExplainer.md`; teaching a single operation in one video → `skillTutorial.md`; slicing an already-delivered livestream into clips → `lectureClips.md`; enrollment promotion → `promotionalVideos/`.
- **Prerequisite: Start with a single sentence stating "what the learner will be able to do upon completion."** If you cannot write this sentence, chapters will inevitably follow the textbook table of contents, and learners will inevitably fall behind.

## 2. Pre-Production Questions

Ask one at a time, offering two concrete options for each.

1. **What will learners be able to do afterward?** "Build a balance sheet independently, or pass Chapter 2 of a specific exam?"—determines chapter order and assessment method.
2. **How long is each lesson, and how many lessons in total?** "A 6–8 minute micro-lesson, or a 12–15 minute systematic lesson?"—determines how many knowledge points fit in each lesson.
3. **Do you already have handouts or slides?**—determines where S2 starts.
4. **Will the instructor appear on camera?** "Instructor on camera throughout, or voiceover + slides only?"—determines asset and post-production scope.
5. **How will you verify that learners got it?** "In-class quiz, homework assignment, or a hands-on screen recording?"—without checkpoints, it is just a collection of long videos.

If the user says "up to you," default to: 8 minutes per lesson, instructor + slides, 2–3 knowledge points per lesson, and one checkpoint every 6 minutes; note that these defaults can be overridden.

## 3. Specifications

| Item | Starting Value | Notes |
|---|---|---|
| Lesson duration | 5–15 minutes (example: 8 minutes) | Must split into separate lessons if over 15 minutes |
| Weekly total | 1–2 hours | Split across weeks if exceeded |
| Course duration | ≤ 15 weeks | Split into two courses if exceeded |
| Intro / Outro | ≤ 10 seconds each | Intro includes course title, lesson number, instructor; outro includes production credit |
| Checkpoints | Interval ≤ 6 minutes | In the 8-minute version, place at 3:00 (question) and 6:00 (mini-quiz) |
| Subtitles | Standalone subtitle file, one line per screen, ≤ 20 characters per line (landscape), typo rate ≤ 1% | Do not burn into the frame |

## 4. Structure

8 minutes per lesson:

| Segment | Duration | Share | What This Segment Must Accomplish |
|---|---|---|---|
| Lesson Goal | 0:00–0:24 | 0–5% | State in one sentence "what you will be able to do after finishing this lesson" |
| Previous Lesson Recap | 0:24–0:48 | 5–10% | Hook back to the previous lesson's takeaway in one sentence; understandable even to new learners |
| Knowledge Points 1–3 | 0:48–4:48 | 10–60% | 80 seconds per point: what it is → why → example; bridge between points with "So we can..." |
| Demo / Worked Example | 4:48–6:00 | 60–75% | Walk through one complete process from start to finish; the dividing line between "being able to do it" and "having heard about it" |
| Checkpoint | 6:00–6:24 | 75–80% | One question or prompt, giving time to think |
| Summary | 6:24–7:36 | 80–95% | Up to three bullet points, mapped one-to-one to the Lesson Goal, introducing no new content |
| Next Lesson Preview | 7:36–8:00 | 95–100% | What the next lesson solves and why it is needed |

The intro does not count toward the structure table duration and is added before the Lesson Goal. When there are fewer than 3 knowledge points, keep each point at 80 seconds and give the freed time to the demo. Chapter level: the first lesson of each chapter serves only as a "map" (what the chapter solves and how many lessons it has), and the final lesson does a synthesis review + chapter quiz.

Three hard constraints: 2–3 knowledge points per lesson; checkpoint interval ≤ 6 minutes; uniform slide template, instructor appearance, and terminology across the entire course.

## 5. Asset List

| Asset | Required | Sheet Required | Notes |
|---|---|---|---|
| Instructor appearance | If on camera | Yes (character sheet) | Live-action shoot for real instructors; create a character sheet for digital instructors and never change faces across the course |
| Slide template | Required | Graphic spec | Lock title placement, page numbers, color palette, typography, and diagram language |
| Charts / Diagrams | Per knowledge point | Graphic spec | Label units, scales, and sources directly on the graphic |
| Intro & outro templates | Required | Graphic + motion template | Build once, reuse across the entire course |
| Subtitle style | Required | Spec | Font size, line width, position |

Slides, diagrams, formulas, and workflows are built with motion graphics, not routed through the generation pipeline; generation only handles instructor shots (when using a digital instructor) plus live-action and illustrative visuals.

## 6. Method References

All files below are located in `references/methods/`.

| Stage | Read | How This Category Uses It |
|---|---|---|
| S1 | [Scripts & Narration](../../methods/scriptsAndNarration.md) Sec. 1, 2, 4, 5 | Write the course map first (three-level outline: chapter, lesson, knowledge point), then write individual lesson scripts; build a glossary so every term has one fixed name across the course |
| S2–S3 | [Asset Design](../../methods/assetDesign.md) Sec. 2, 4; [Lighting & Color](../../methods/lightingAndColor.md) Sec. 7 | Lock slide templates and intro/outro first; share one color and brightness base across the entire course without re-grading per lesson |
| S4 | [Segmentation & Assembly](../../methods/segmentationAndAssembly.md) Sec. 2, 8, 10; [Shot Design](../../methods/shotDesign.md) Sec. 2, 4; [Sound](../../methods/sound.md) Sec. 4, 5 | Lock instructor shot to "medium shot, eye-level, soft light" across the whole course; lock initial standing position; one shot per semantic unit of narration; keep voice timbre blocks unchanged across the entire course |
| S5 | [Canvas & Delivery](../../methods/canvasAndDelivery.md) Sec. 4, 5 | Produce the complete Lesson 1 first as a template for acceptance before batch-producing the rest |
| S6 | [Sound](../../methods/sound.md) Sec. 9; [Scripts & Narration](../../methods/scriptsAndNarration.md) Sec. 6 | Standalone subtitle file; match intro/outro volume to main program |

Not applicable to this category: Story & Screenplay, group scenes in Acting & Movement.

## 7. Production Workflow

| Stage | What This Category Does | Deliverable |
|---|---|---|
| S0 | Lock "what learners can do afterward," total lessons, lesson duration, and checkpoint method; do not enter S1 if any of the four is missing | Specifications |
| S1 | Course map → individual lesson scripts | Course map + Lesson 1 script |
| S2 | Inventory instructor, slides, charts, and templates | Asset list |
| S3 | Lock slide template and intro/outro templates; instructor sheet | Approved assets |
| S4 | Plan instructor shots and slide shots separately; no more than 2 camera setups per lesson | Storyboard |
| S5 | Complete Lesson 1 → acceptance → batch production | Lesson 1 + remaining lessons |
| S6 | Subtitle files, terminology alignment, loudness matching | Subtitles + audio mix |
| S7 | Section 8 checklist + back-to-back two-lesson playback test (do they connect smoothly, is it tiring?) | Full course |

## 8. Acceptance Checklist

- [ ] The entire course has one clear statement of "what learners can do afterward"
- [ ] Three-level outline is complete with no skipped numbering
- [ ] Each lesson has 2–3 knowledge points, all seven segments present, and timestamps aligned with the structure table
- [ ] Checkpoint interval ≤ 6 minutes
- [ ] Each lesson is 5–15 minutes; overly long lessons have been split
- [ ] Intro and outro ≤ 10 seconds each; subtitles are in a standalone file with typo rate ≤ 1%
- [ ] Instructor appearance, slide template, color palette, typography, and terminology are consistent across the entire course
- [ ] Charts and citations clearly label their sources

## 9. Common Failures & Fixes

| Symptom | Cause | Fix |
|---|---|---|
| Learners fall behind in Lesson 3 | No recap segment; lessons do not connect | Add a recap to every lesson; add a map lesson at the start of each chapter |
| Three topics crammed into one lesson | Sliced according to textbook table of contents | Split lessons; insert checkpoints every 6 minutes |
| Understands the concept but cannot do it | Missing demo or worked example | Add one complete walkthrough, including one common mistake |
| Every lesson looks like a different course | Templates and colors were not locked | Lock templates and color palette; only swap content |
| Terms keep changing names | No glossary | Build a glossary and sync subtitles with narration |
| Screen-recorded text is too small to read | Recorded full screen at native resolution | Zoom the UI to 125–150% before recording and add zoomed-in shots on key interaction areas |
| Worked example and knowledge point use different data | Grabbed ad-hoc sample files | Use the exact same practice file throughout the lesson so learners can download and follow along |

## 10. Example

Examples only demonstrate usage and are not templates; write project content based on actual requirements.

- Request: "Internal company training—a 6-lesson course teaching new finance hires how to use Excel Pivot Tables."
- Defaults applied: 8 minutes per lesson, instructor on camera + screen-recorded slides, 2–3 knowledge points per lesson; checkpoint method is an in-class mini-quiz.
- Course map: Chapter 1 Cleaning Data (Lessons 1–2) / Chapter 2 Pivot Tables (Lessons 3–5) / Chapter 3 Synthesis Review & Chapter Quiz (Lesson 6).

Lesson 3, *"Your First Pivot Table"*:

| Time | Segment | What Goes In |
|---|---|---|
| 0:00–0:24 | Lesson Goal | "After this lesson, you'll be able to build a department-by-department expense summary in 30 seconds." |
| 0:24–0:48 | Previous Lesson Recap | "Last lesson we cleaned the table into one record per row—today we're using that exact table." |
| 0:48–4:48 | Knowledge Points 1–3 | Insert Pivot Table / Drag fields into Rows and Values / Change aggregation method, 80 seconds each; verbal question at 3:00: "What's the difference between dropping a field into 'Values' vs. 'Rows'?" |
| 4:48–6:00 | Demo / Worked Example | Walk through a 200-row expense log end-to-end; deliberately drag the amount into "Rows" first, then fix it |
| 6:00–6:24 | Checkpoint | "To see each person's monthly expenses, where should each field go?" Pause for 10 seconds |
| 6:24–7:36 | Summary | Three bullet points mapped to the Lesson Goal |
| 7:36–8:00 | Next Lesson Preview | "When the source table updates, how do we make the Pivot Table update with it?" |

Most common pitfall: casually explaining conditional formatting and charts along the way. Those belong to another lesson's knowledge points—cramming them in will blow past this lesson's scope.
