# Source Text and Chapter Events

This stage organizes the novel or story provided by the user into a traceable event table, forming the basis for the story skeleton.

## Inputs

- Confirmed project configuration, along with adaptation scope and constraints such as faithfulness to the original work and adjustable content.
- User-provided original chapter text, story text, or existing script; preserve authentic sources and original numbering.
- Existing source index, event table, and confirmation records on the script canvas; continue using existing confirmations.

## Required Reading Before Execution

- You must read "Order of Application" and "Event Judgment and the Three Densities" in [Script Craft](knowledge/scriptCraft.md) before extracting from the source text; do not replace source facts with adaptation proposals.
- When the genre is confirmed, you must read "Usage and Canvas Placement" and the corresponding genre in [Narrative Genres](knowledge/narrativeGenres.md) to identify daily life, silence, relationships, clues, or actions that need to be preserved; if the genre is not yet decided, only extract facts and record candidates without arbitrarily setting the tone.

## Execution Method

1. Read the workspace and script canvas according to [Canvas Operations](canvasOperations.md) and locate existing deliverables.
2. Verify the actually readable source text and chapter range; if chapters are missing or attachments cannot be read, explicitly identify the gaps and fill in the necessary inputs for this stage first.
3. When the source text is lengthy, process it chapter by chapter, preserving source paths and chapter indices; do not claim to have read the full source text based solely on a synopsis.
4. For novel inputs, follow the original chapter order with exactly one summary event row per chapter; extract the event with the greatest impact on the protagonist and main plot, and keep only necessary causality, character relationships, or foreshadowing for other events. Write detailed notes for multiple events in supplementary chapter notes without adding rows to the summary table or merging different chapters.
5. For the core event, clearly state "who takes what action and what result it causes" in roughly 30–60 Chinese characters (or concise equivalent in target language, approx. 15–35 English words); do not transcribe entire blocks of dialogue.
6. Standardize the primary name for each character and record aliases; do not treat an alias as a new character.
7. Label the main-plot relevance, information density, emotion, and estimated adaptable duration. Follow the legacy estimation reference: approx. 45–60s for high density and high emotion, approx. 35–45s for medium, and approx. 25–35s for low density; write a specific estimated value with "s" in each row, and connect emotion text tags with "+". This value is an adaptation estimate of the chapter's content—it does not mean one chapter equals one episode, nor is it the duration for subsequent video generation requests.
8. When the user only provides an original story concept, organize it by confirmed paragraphs or plot units; clearly mark newly created content as a proposal and never disguise it as a source-text fact.

## Writing to the Script Canvas

The default location is `canvas/script.json` in the workspace; actual paths and node operations follow [Canvas Operations](canvasOperations.md).

- Save the source, coverage range, chapter titles, and missing parts in the "Source Index" node.
- Save the event table in the "Chapter Event Table" node; if the content is long, group by actual chapters while keeping everything on the same script canvas.
- Keep the seven fields listed below for summary rows; attach supplementary chapter notes for details on goals/obstacles, new information and who knows it, important props, relationship changes, and foreshadowing, preserving authentic sources. Keep supplementary notes in the same node as the corresponding chapter summary, and read them together with the seven-field table when accessing chapter events later—do not read only the seven-field table. Write density or genre expressions that need reinforcement into a separate "Adaptation Candidates" text node without altering the fact table.
- When readable source text files already exist, prioritize registering the source and location method to avoid dumping duplicate full text.
- Update existing corresponding nodes; do not recreate the script canvas or the entire set of event tables simply because this stage is re-entered.

The novel event summary table has a fixed seven-field structure, one row per chapter; headers may be added for canvas readability. When an original concept has no original chapters, use one row per confirmed plot unit and explicitly indicate that it is not an original book chapter:

| Source Chapter / Section | Characters Involved | Core Event | Main-Plot Relevance & Rationale | Information Density | Estimated Duration (s) | Emotion |
|---|---|---|---|---|---|---|
| Authentic number & title | Standardized names | Action & result | Strong / Medium / Weak (brief reason) | High / Medium / Low | Specific estimate such as 50s | Text tags such as Conflict+Twist |

## Quality Gate & Confirmation

- Every row can be traced back to a read source; no fabricated chapters or content outside the confirmed scope exist.
- Nothing within the confirmed scope is omitted; the number of novel summary rows equals the number of processed chapters, with numbering matching item by item—do not split three chapters into multiple event rows and claim it still follows the legacy summary format. Clearly mark unreadable or unprocessed chapters as incomplete rather than fabricating events to pad row counts.
- Events are faithful to the source text; character names are consistent; main-plot strength ratings are justified; dialogue extraction lands on concrete outcomes.
- Review against the methods read: check whether "something happening" was mistaken for a plot point with causal change, and whether important emotional daily moments, clues, or environmental details for that genre were missed because a row's main-plot relevance was weak.
- Read back the nodes after writing to verify that both the event table and source index actually exist and are complete.
- Present the coverage range, event summary, and gaps requiring decisions to the user, and wait for explicit confirmation.
- When the user requests revisions, modify only the affected chapters and re-check; do not re-run other already-confirmed chapters.

After confirmation, proceed to [Story Skeleton](storySkeleton.md); do not treat the completion of event extraction as approval of the story skeleton.

## Legacy Basis

`eventExtraction` in `src/routes/novel/event/generateEvents.ts`, `src/utils/cleanNovel.ts`, and `src/lib/initDB.ts`.
