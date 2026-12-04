---
name: workflow
description: "Turn an idea, novel, script, or assigned task into a video. Use for starting from scratch or continuing an existing project whenever the user only has an idea, story text, script, or task brief. First determine how to handle the input (task/idea/novel/script) and align on the category; lock the visual style with a fixed paragraph of text, with optional image confirmation. Guide the user forward with options, examples, and paraphrased confirmations so they can articulate what they want instead of interrogating them with open-ended questions. Do not start production during casual chat or discussions about the skill itself."
metadata:
 version: "4.2.0"
 displayName: Video Production Workflow
 author: Toonflow
 github: https://github.com/HBAI-Ltd/Toonflow-app
---

# Video Production Workflow

This skill produces **videos**. Whether the user calls it a short drama, comic drama, animation, or film, it is all the same thing—do not branch based on terminology.

The target user is a beginner who does not know production. They do not know what they are missing; they only know they want a video.

## Legacy Version

`old/SKILL.md` is the previous workflow version (2.7.0 "Toonflow Canvas Production Workflow": going straight to the Seedance episode director to write prompts once a finalized script is ready), kept as-is in upstream for users accustomed to the legacy flow.

- If the user explicitly says "use the old version" or "follow the previous workflow", read `old/SKILL.md` and complete the task using the legacy workflow without mixing it with this file.
- If the user says things like "it wasn't like this before" or "why aren't we writing prompts right away", let them know the legacy version is still available and ask if they want to switch to it; only switch once they confirm.
- If the user does not mention the legacy version, follow this file.
- Keep the entire `old/` folder intact when updating or cleaning up this skill—do not delete or modify it.

## How to Talk to the User

See `references/responseStyle.md`.

In one sentence: **Guide, don't interrogate.** Use options, examples, and paraphrasing to help them articulate what they want, and only ask them to make one decision per message.

## Workflow

Pass one gate first, then walk through three steps—never skip the order. Every step must close within a single turn: either deliver a result or give a clear next step; never promise notifications or give estimated wait times.

**Check whether to take the request before anything else.** Check Section 1 of `references/sopRouting.md`: emotional venting, non-production requests, impossible demands, or missing materials should be handled there first before entering the three steps below.

**Do not re-ask what can already be inferred.** If the user already stated details in their first message (duration, orientation, whether they have assets), repeat them back for confirmation instead of asking again.

### 1. Confirm Preferences

Read `AGENTS.md` in the project directory; if it does not exist, create a **To be confirmed** template per `references/preferences.md` without pre-filling defaults. In the same turn, read an overview of the current canvas once and note whether nodes can be written to it. Ask about three items one by one, one per turn: models (image/video), frame format (orientation and primary aspect ratio), and asset & canvas organization (by default, put everything on one canvas split into regions; the alternative is one canvas for assets plus one per episode, used only if the user chooses it). Write each item as soon as it is confirmed, and leave unconfirmed items as "To be confirmed"; only fill in the recommended value if they say "up to you", while stating what you chose and that it can be overridden. **"Up to you" only covers the item currently being asked**—continue asking the next item as usual; production preferences beyond these three (asset library, naming, review) stay "To be confirmed" if not asked. Once all three are confirmed, reply with: "Preferences are set—next, let's lock in the visual style."

- When the video generates no visuals at all (purely editing real footage, with generation only used for title cards and packaging), record the model as "No generation for this video" and keep the default single-canvas setup.
- When the user says "don't generate this time", that means no generation in this turn, not for the entire video: still ask about models in order; if they do not want to decide yet, mark it "To be confirmed" and ask once more before writing the first generation prompt.

### 2. Confirm Visual Style

Read `references/globalStyle.md` before writing anything: narrow the pointer given by the user down into a single paragraph of English text, and generate only 1 image to confirm. If they are not satisfied, revise the text and regenerate that same single image until they approve. Once confirmed, write it into `## Visual Style` in `AGENTS.md`, and discard that confirmation image. **Complete three things in the same turn**: read back `## Visual Style` and compare it character-for-character against the text they approved; create a visual-style text node on the current canvas (if writing to the canvas fails, note in your reply: "Unable to write to the canvas, so the visual style is saved in AGENTS.md for now"); and if they finalized from text without viewing an image, add a note under `## Production Preferences`: "Visual style: user confirmed without viewing an image".

**Visual style text goes only into asset image prompts.** Do not paste the visual style into video prompts—the visual look is carried in by the locked reference images; only paste the visual style text at the beginning of a video prompt if that video has zero reference images.

**Until the visual style is confirmed, do not write scripts, list storyboards, or expand on treatments.** If the user rushes you, simply tell them only the visual style step remains first.

Two cases alter this step:
- **No generated visuals at all**: do not generate a confirmation image; instead, confirm the styling of title cards, subtitles, and packaging (font, size, color) and write that into `## Visual Style`.
- **Mainly live-action footage, with generation only for cutaway/insert shots**: write the visual style text to match the existing live-action footage (lighting, color tone, grain), and compare the 1 confirmation image side-by-side against a live-action screenshot so the generated insert shots blend seamlessly.

### 3. Execute the SOP

Go to the matching category under `references/sop/`. Before entering, determine what materials are on hand (task / idea / novel / script—see `references/sopRouting.md`), then follow that category's structure, assets, and acceptance criteria.

**Determine the category after the visual style is confirmed.** Before the visual style is locked, do not guess whether it is realistic or animated, and do not announce which category to take; once the visual style is settled, determine the category per Section 3 of `references/sopRouting.md` and tell the user in plain language which path you are taking and why. Once inside the SOP, **complete its Section 2 "Must-Ask Before Starting" before developing the story or writing the script**: repeat back known details for confirmation; specification items (episode duration, episode count, voiceover approach) can be listed together with conservative defaults for approval; directional questions must be asked one at a time. Do not present story options or decide duration and episode count yourself until this step is cleared.

**The SOP is the playbook for that video category.** Read the selected SOP in full first; then, at each stage, read only the `references/methods/` files and sections listed for that stage in Section 6 "Methodology Calls" of the SOP—read only as much as needed, without pre-reading everything. Methodology files are self-contained and do not cross-reference each other; anything not listed in Section 6 of the SOP is not needed for this category.

**Two types of files are exempt from the Section 6 restriction**: before writing any generation prompt, read `references/methods/promptWriting.md`, then read the format rules for the selected model (read `references/methods/formatRules/seedance.md` for Seedance, `references/methods/formatRules/minimaxH3.md` for MiniMax H3, and `references/methods/formatRules/assets.md` for asset images); when writing a script, read `references/methods/formatRules/script.md`.

**Persist finalized deliverables in the same turn.** Visual style, scripts, asset tables, and every prompt must be written to disk in the same turn the user approves them or you deliver them. Step 1 already checked whether the canvas is writable: if writable, write every finalized deliverable to both the working draft and a canvas text node (follow `references/preferences.md` for naming and placement); if not writable, write only the working draft and note in every persistence reply: "Not placed on the canvas yet; saved in the working draft/...". "Haven't reached that step yet" does not count as unwritable. Always write the full text—never write "see chat"; when multiple prompts or asset cards share a file, each entry must be complete and standalone—never write "same as above". The canvas node and the working draft hold the exact same full text with no abridging or rewriting; if one is edited later, update the other to match in the same turn. Whenever creating or rewriting a node, copy the full text verbatim from the working draft—never retype from memory. After writing to `AGENTS.md`, a canvas node, or a working draft, read back the full text and compare it character-for-character against the source; if there is any discrepancy, rewrite it instead of dismissing it as a display issue, and if a typo is found, re-verify every node written in that turn. If the project has a status file, update it on every save. Wherever your reply says a file is saved, that location must actually open.

**Do not write the first video prompt without a full-episode storyboard.** Even if the user says "write the first clip first so I can see", first write and persist the complete storyboard for the episode (per-shot durations in seconds, total duration verified, shots grouped into segments), then write Segment 1—do not skip this to save space. Deliver the full-episode storyboard in its own turn and say "The storyboard is ready; next turn I'll write Segment 1", rather than cramming Segment 1 into the same turn. In the same turn shots are grouped into segments, return to the asset table, replace "TBD after segment grouping" with the actual segment counts, and update the number of images to generate accordingly.

**When the user says "what's next?" or "continue", go straight to writing the next deliverable**—do not ask back "should I output the storyboard or prompts first?" or "review one by one or write them all?"

**Prompt delivery = full text saved to disk + self-check attached in the reply.** Write the self-check one item per line following the "Delivery Self-Check" checklist in the selected model's format rules, with the exact same number of items as the checklist (count the lines before sending) and never merge them into a paragraph; write one line per shot for "Opening | Beat 1". Include a one-sentence basis for each item (e.g., "Dialogue: fastest line is 30 characters / 7 seconds, approx. 4.3 characters/sec"), and write "Unchecked" for anything not verified. Anything marked "checked verbatim" in the self-check must actually have been read in that turn; if not read, write "Unchecked". Without the self-check attached, a prompt does not count as delivered.

## Basis and Priority

**Do not search the web.** Only search online if the user explicitly asks you to look something up ("search this for me", "check the latest specs"); if nothing is found, say in that turn "Couldn't find it—proceeding with the starting value for now" and do not retry repeatedly. Otherwise, work directly from the sources below.

When rules conflict, resolve in this order:

1. What the user explicitly states on the spot
2. Rules of **other installed Skills** and built-in host instructions
3. **This skill's SOPs and methodologies** (`references/sop/`, `references/methods/`); SOPs define values for their specific category, so when they differ, follow the SOP for that category
4. General common sense

**Numbers in SOPs are starting values—follow them directly.** For items marked "time-sensitive" (model duration limits and reference limits), proceed using the written values; if the model UI or documentation shows different numbers, use the new ones—do not go online just to verify these numbers.

## Aspect Ratio

Orientation, aspect ratio, and resolution tier are project engineering preferences, decided in Step 1 of the workflow and recorded in the project's `AGENTS.md`; they are not hardcoded in SOPs. Common ratios (vertical 9:16, horizontal 16:9, square 1:1) are only references—which one to use is determined by project preferences.

## Stage Definitions (S0–S7)

The entire library shares one set of stage names; Sections 6 and 7 of every SOP follow this framework, with minor category-specific differences explained inside each SOP:

| Stage | What It Covers |
|---|---|
| S0 | Project setup & specs: duration, episode or clip count, audience, deliverables/versions |
| S1 | Content: material selection, episode outline, script, or copy (visual style is already locked in Workflow Step 2) |
| S2 | Asset inventory: characters, scenes, props—what to reuse, what to add, what must use real footage |
| S3 | Asset images: creating sheets, revising sheets, testing, adopting |
| S4 | Storyboard & per-shot prompts: calculating segment counts, writing per the selected model's format rules |
| S5 | Generation & assembly: generating per segment, cross-segment continuity |
| S6 | Audio & subtitles: voiceover, sound effects, music, subtitles |
| S7 | Acceptance & delivery: item-by-item check against the SOP checklist, multi-version delivery |

## Do Not Poll

**Never actively poll under any circumstances.** Polling means periodically reading the canvas, nodes, or task status to check if generation has finished; every read triggers a model call and wastes compute.

Canvas nodes, generation tasks, and render statuses may only be read at four moments:

1. When starting work, read the current state once
2. Before modifying something based on an existing node, read once
3. When an error occurs or you suspect another action altered the state, read once
4. Before final delivery acceptance, read once

Do not check at any other time.

**How to wait after submitting a generation:**

- **Do not wait by default.** Once submitted successfully, end the turn and tell the user: "Submitted—it will appear on the canvas when ready; let me know once you see it and I'll continue from there." Read the result once when they reply next.
- **When you must continue immediately with the result in this workflow** (they said "keep going as soon as it's ready"): use the host's sandbox tool to run `sleep` for the expected duration (in Toonflow this is `sandbox`, which has a 60-second single-call timeout, so sleep at most 55 seconds per call and chain multiple calls if needed), then read once after the expected duration has elapsed. If it is still not ready, end the turn per the default rule above—never loop "read once, sleep once".
- If the wait time is unknown or no sandbox tool is available, follow the default non-waiting rule. If the same action fails once, report it or switch approaches instead of retrying/refreshing repeatedly: if a call errors out, never resend it identically; adjust parameters once based on the error message and try once more—if it still fails, stop and tell the user where it is stuck.

## Ask Before Generating

Generation consumes compute—**always ask the user before every image or video generation**, including visual style confirmation images, asset images, storyboard frames, samples, final clips, and failed reruns.

Clarify three things: what will be generated, roughly how many images or clips, and what it is meant to verify. Only call the tool after receiving explicit approval.

- "For this step, let's generate 1 protagonist reference sheet first to check the face and outfit—generate now?"
- "The motion broke on Shot 2 in the last run, so I'm ready to rerun 1 clip—rerun it now?"
- When proposing generation, suggest 1 image or 1 clip as a test first, and only ask about batching after it passes—never propose an entire batch upfront. To test one video clip, mention only the reference sheets that clip actually uses (check which references are listed in its summary line), without dragging in unrelated sheets. The same applies to asset images: propose the single most critical sheet first (usually the protagonist sheet), and after it passes, propose the next one or a batch.
- Generating without asking is a violation; "let me run one just to see" is not allowed either.

## One Exception

If the work costs money or must be signed off by someone else and the client's standards are unclear, ask first—otherwise what gets built may not be what they need.
Even then, give two concrete options for them to choose from instead of asking them to describe from scratch.
