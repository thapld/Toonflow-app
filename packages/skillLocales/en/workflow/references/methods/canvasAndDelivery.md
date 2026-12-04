# Canvas and Delivery

Common pitfalls when executing S5–S7 on the Toonflow canvas: how to read the canvas, how to handle truncation, how to keep confirmation / authorization / adoption separate, how to treat prompts as versioned files, and how to record ledgers and deliveries.

Two overarching rules: **never poll** (read only at four points: kickoff, before editing a node, on error or suspected mutation, and before delivery; after submitting generation, end the turn by default instead of repeatedly checking status, and when waiting is unavoidable use one long wait rather than repeated reads); **ask before generating**. Organize, name, and lay out the canvas and assets according to the project `AGENTS.md`.

## 1. How to Read the Canvas

Never read a full-graph snapshot. Drill down in four levels, stopping as soon as you have enough:

1. Fetch only the **overview** of the current canvas.
2. **Locate target nodes** by name, type, or selection state.
3. Once a node ID is known, **read only the required fields directly**; for edges, inspect only local incoming or outgoing links.
4. Only when you need to edit node contents, look up the node functions and full field schema.

- Node details return only label, type, and position by default; ports, body text, and outputs must be selected explicitly, and field filters only take effect when their corresponding group is selected. Node types may carry runtime prefixes—never hardcode them.
- Batch full-graph tasks and keep only the current batch, summaries, and cursor in context.
- Reuse the active project and active canvas by default; verify bindings whenever a ledger exists. When an ambiguous "continue" faces multiple plausible targets, ask first. After creating, switching, or renaming succeeds, use the returned new ID and drop the old ID.
- Save text-node body content through node functions; read file paths from the actual fields returned by the node rather than assembling paths yourself.
- After writing a node, read back its full text and compare word for word against the source text. Long-text transcription easily introduces typos (such as `"underarm"` written as `"underbrain"`); if any discrepancy appears, rewrite the node rather than dismissing it as a display glitch.

Tool names and limits vary with host versions; what carries over is this sequence and boundary discipline.

## 2. Truncation Is Not Evidence

Truncation is a normal return state, not a failure; however, truncated output cannot be treated as complete evidence, and a truncated receipt does not mean only half the action ran.

- Paginate reads using `hasMore` / `nextCursor`; **even if a page returns empty results while `hasMore` is true, keep paginating**. Keep the original query parameters and swap only the cursor; if the cursor expires, re-query from scratch.
- Total-count fields reflect the whole canvas, not the matched subset; selection state is a live filter, not a frozen snapshot.
- When a field inside a single node is truncated, query only that node and continue reading using that item's own path and offset without the old cursor; when no next offset remains, you have reached the end.
- Deduplicate batch operations first and split them according to the host's current per-batch limit (per the tool documentation).
- ID receipts from structural operations may be abbreviated. That affects only the returned list, not execution completeness; **never re-run a write operation just to obtain a full receipt** (it will execute twice)—use a read-only tool to verify instead.

## 3. Keep Confirmation, Authorization, and Adoption Separate

Three distinct decisions—no two can substitute for the third:

**Content Confirmation**: present substantive milestone deliverables (script, asset plan, storyboard) and ask whether adjustments are needed. Once the user explicitly approves content and continuous production scope, carry it forward without turning every single tool call into a question.

**Generation Authorization**: prepare a reviewable plan before generating, complete with all six items—**targets & count, model, full prompt, actual references, specs, and execution count**. Tell the user three things in plain human language: what is being generated, how many images or clips, and what it is meant to verify—plus one line stating "this will consume compute credits" (state the exact cost if available, or "compute cost unknown" if not); log the rest in the ledger and show it if asked, without reading model names and parameters verbatim. Do not ask repeatedly node-by-node within the same plan or batch; any added count, plan change, or extra retry requires fresh authorization. A casual "go ahead," silence, or a failed form submission never counts as new authorization.

**Result Adoption**: record "adoption decision + issue feedback + ending state." A tool returning success does not equal acceptance: inspect images for identity, count, required angles, wardrobe and props, and legible text. File paths, a video player widget, file existence, or a single still frame do not prove you watched the whole clip or heard the audio track; clearly report whatever you could not verify and ask the user to preview and give feedback.

**Re-read live state right before execution**: after the user grants authorization and before actually running the job, read the canvas and config one more time and compare against the six authorized items. If they still match, execute; if anything drifted, show the diff and re-confirm. Never use prior confirmation to run settings that were altered in the UI afterward.

**Tie confirmation to a snapshot, not mutable text**: save an isolated snapshot of the exact version submitted for review and present that version; if body text changes while waiting, the original confirmation applies only to the submitted snapshot—list the differences explicitly. When no snapshot exists for an original draft, mark it "version basis unverified" instead of passing the current file off as the old version.

Retrying immediately after a failed generation without diagnosing the cause is the single most expensive mistake—it burns compute credits twice. Identify which layer failed first (identity, optics, lighting, motion, space, acting, sound), then decide whether to revise the prompt, references, or parameters.

## 4. Prompts Are Versioned Files

A prompt is a document, not a one-off improvisation. Keep working drafts in four sections, sending only the final section into generation:

| Section | What Goes Here |
|---|---|
| Metadata | What this shot needs, model & reference mode, platform-external settings (duration, aspect ratio, reference mode—never in the prompt body), version number |
| Failure Log | One line per issue: "v2 Issue 1: symptom. Fix: exact change made." |
| Patch Log | Start each line with the block name: "Active reference: switched to face-lock + full appearance"; end with "all other blocks unchanged word-for-word" |
| Final Prompt | Only the clean block ready to paste directly |

- **Change one line at a time**: every block in the next version except the named one stays word-for-word identical to the previous version; after editing, you must be able to state "what it was before vs. what it is now."
- Never mix review notes or failure logs into the Final Prompt section—models treat editorial comments as visual descriptions.
- Rewriting from scratch is the other failure mode: it throws away the parts that were already working.

**One-line version log per shot**: version number, what changed, verdict (Pass / Fail—no essays). Combining the previous Final Prompt with that one-line delta lets you restore any passing version. Saving only the latest version makes rollback impossible; keeping logs only in chat breaks continuity the moment someone else takes over. Mark each round clearly in the log as either "same-prompt re-roll" or "prompt revision," and count them separately.

## 5. Ledgers and Delivery

For multi-turn production, maintain one concise status file plus one canvas overview node recording facts and indexes; specialist content stays in its own nodes instead of being duplicated into the ledger. Reuse the project's existing ledger whenever one exists. Add entries only when real deliverables exist—never pre-build empty tables.

| Table | Fields | When to Record |
|---|---|---|
| Deliverables | ID, purpose/scene, version, canvas/node, body or media path, adopted canonical version, input dependencies, status & confirmation basis | Whenever any deliverable is created |
| Generation Attempts | Attempt ID, asset/clip & node, prompt snapshot, model & full parameters, reference files with order & role, authorized scope & remaining runs, return status & actual output file | Before and after every generation |
| Clip Adoption | Clip & story range, generation attempt used, adoption decision & intended range, actual ending state, checked/unchecked items, downstream dependencies | Whenever an adoption decision is made |
| Delivery | Actual delivered files & index, generated / adopted / assembled / collected scope, missing items & inputs needed to continue | When reporting completion or delivering |

Any path claimed to exist must come from a genuine read, write, or node return. Local attempt IDs are bookkeeping only—never treat them as task IDs if the host did not return one.

**Separate four delivery states**: generated clips, user-adopted clips, assembled final film, and collected bundle. When no assembly or export tool is available, honestly deliver existing outputs plus missing items—never claim "final film completed." A generation status showing "in progress" means only that it has started, never completion; if it cannot finish within the current turn, close out cleanly per turn by stating the current status and handoff entry point.

For multi-version deliveries (master cut, clips, vertical cut, silent cut), verify each version individually—deliver and log every version separately.
