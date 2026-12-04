# Canvas Execution

All operations are governed by the actual tools and node schemas exposed in the current turn. Below is the verified usage for the current host; if tools are missing, state what is missing rather than treating legacy XML, legacy databases, or hand-written canvas JSON as an alternative execution path.

## Reading and Locating

1. Call `getCanvas({ include: ["canvases"] })` to list canvases and match real IDs in the project index against paginated results. IDs are tied to file paths, so never guess an ID from a title; use file reading/directory listing capabilities to verify real relative paths.
2. Only the currently active / current-turn bound canvas can be operated on. To work in another canvas, call `switchCanvas({ canvasId })` first, wait for save completion, and use the returned new ID; the `canvasId` parameter on the five read tools is a verification target and cannot directly read an inactive canvas.
3. Use `findCanvasNodes` to look up existing nodes; when IDs are known, directly call `getCanvasNodes({ nodeIds, fields: ["label", "data", "outputs", "ports"] })`. Fetch at most 20 node details at a time to avoid pulling the whole graph.
4. `hasMore/nextCursor` indicates continuing the same query. When a node value has `truncated`, read in chunks using the returned `path/nextOffset`—never treat a truncated script or prompt as the full text. Long texts can be read continuously with `path: ["outputs", "text", "value"]` and the returned offset, governed by actual node outputs.

After a tool successfully creates or switches a canvas, subsequent calls in this turn redirect to the returned canvas. If the user manually changes projects, moves files, or reloads causing context invalidation, stop reusing old IDs and ask the user to send a message again in the target canvas. Normal switching display does not mean generation is cancelled; still query real status.

## Canvas Creation and Archiving

`addCanvas({ name: "Script" })` creates a blank canvas and switches to it, currently writing to the **workspace root directory**. Names must not include `.json` or path separators; there is no `path/directory` parameter. `renameCanvas` only renames without moving into subdirectories, and the ID changes after renaming.

Current built-in workspace tools provide reading, directory listing, and text writing capabilities, without a directory-moving tool coordinated by the canvas host. Raw MCP `workspaceFiles.rename` is also not equivalent to a file-tree move: a switched-away canvas may still remain in memory, and renaming the file directly will not synchronize its ID or saved instance. **Never bypass the canvas host with raw file moves, shell commands, or direct JSON writes.**

Reliable workflow:

1. Check for duplicates, then create the blank canvases needed for the current stage, recording the root-directory files and IDs returned by the tools.
2. Present a concrete archiving checklist, e.g., `Script.json → Canvases/Script.json`, `Assets.json → Canvases/Assets.json`, `Episode001.json → Canvases/Episodes/Episode001.json`.
3. If the current turn indeed exposes a public archiving capability explicitly coordinated with canvas instances/save states, operate per its schema and verify; when current built-in tools lack this capability, ask the user to create the directories from the top-left canvas dropdown, choose "Move to" in the canvas's "More" or context menu, and reopen the target canvas for this stage before replying that it is done. File-tree operations wait for saving and synchronize the canvas path.
4. Re-list directories and query the canvas list to register the moved real paths and IDs before writing nodes. Until placement is verified, keep initialization incomplete—do not create temporary official content or silently fall back to root-directory layout.

Directly reuse existing properly archived canvases instead of creating another set for this workflow. Record the actual structure when the user explicitly specifies another directory; never treat the skill documentation's `references/` as a project folder.

## Adding and Populating Nodes

Call `getCanvas({ include: ["nodeTypes"] })` only when new nodes are needed, take real types from `availableNodeTypes`, create them with `addNode({ type, position: { x, y }, label })`, and save the returned node IDs.

First call `getNodeTools({ nodeIds: [nodeId] })` to read full function definitions, then call `nodeTools({ nodeId, name, args })`. Keep the returned `node:` prefix and fill parameters per that function's schema. Current common capabilities are listed below; do not assume third-party nodes share these functions:

| Purpose | Function to Use After Discovery |
| --- | --- |
| Scripts, plans, stage logs | Text node `node:setText`; read back through text output rather than only editing the label |
| Same-workspace image reference | Image material node `node:setImage`, passing the real workspace `path` and matching `mimeType` |
| Image/video prompts | Corresponding generation node `node:setPrompt` |
| Configuration and model capabilities | `node:getConfig`, `node:setConfig`; verify configuration again after changes |
| Triggering and tracking generation | Image `node:generateImage`, video `node:generateVideo`, status `node:getGenerationStatus`; invoke only when the node actually provides them |

Native text function parameters are `{ text: "Full text content" }`, and prompt function parameters are `{ prompt: "Dedicated prompt" }`. The `node:setText` receipt does not include a file path; when locating the text file is needed, read the actual `data.textPath`. Query model capabilities through `node:getConfig` on an existing generation node; when generating, still verify the target node's actual configuration. Set `providerId/modelId` in pairs in the configuration, and use `mode`, duration, and resolution values supported by real-time receipts instead of inventing mode names.

After confirming write results, call `fitCanvas({ nodeIds })` as needed. Local workflows only lay out the current batch of nodes and do not automatically arrange the user's entire canvas; `arrangeCanvas` arranges the entire graph and does not accept a partial node range.

## Cross-Canvas Asset Reuse

The master Assets Canvas is the sole source of official designs and adopted versions. Inside an episode, only material references used for wiring are created:

1. Switch to the Assets Canvas, read the actual `outputs` of confirmed asset nodes, and obtain the workspace path of the adopted image (usually in `outputs.image.value.url`) and MIME type. Record the source canvas path/ID, asset node ID, version, and episodes used; workflow asset codes are only text indices and cannot masquerade as real node IDs.
2. Switch back to the target episode and look for an existing reference with the same source/version. When a new one is needed, add an image material node, then invoke `node:setImage({ path, mimeType })` per the actual schema to reference the same file rather than regenerating or duplicating official designs.
3. Read back the image output of the episode's reference node to confirm the path matches the selected version. In the episode's text index, record `Canonical Asset Name → Assets Canvas/Source Node → Episode Reference Node → File Path`.
4. For external materials, first use the host's public import capability. If importing from the global library via `assetOperator`, use the returned **`workspacePath`** as the node input; the returned `path` is the global library source and must not be mixed up. Do not create extra global library copies unless the user requests global sharing.

The same applies to scripts: official text is maintained only in the master Script Canvas; single-episode working snapshots must state source node, version, and scope. Localized story edits should be confirmed back in the official script before updating affected working snapshots.

## Wiring and Reference Ordering

Use `ports` from `getCanvasNodes` to obtain real ports, and use `connectNodes({ connections: [{ source, sourceHandle, target, targetHandle }] })` to connect only output ports to input ports within the current canvas. Read back connections with `getCanvasEdges`; never fabricate edges by referencing source nodes across canvases.

Connect the media actually used in this batch, then verify the target's real input sequence and write prompts according to the actual `{{ref N}}` mapping. For current native generation nodes, the order can be verified as follows: read all incoming edges to the target and filter by actual target port; for each edge, read `outputs[sourceHandle]` on the source node, compute the reference key with `encodeURIComponent(JSON.stringify([sourceId, sourceHandle]))`, sort by the target's `data.referenceOrder[targetHandle]`, and append unregistered items in incoming-edge order. Different media types share the numbering of this input sequence, and unready items still occupy slots and block generation.

Use ordering adjustment capabilities only when actual tools provide them and per their schema; never alter prompt numbers without changing the actual references. Missing references must not be silently filtered out while keeping old numbers. Story/full-script nodes are for review—do not connect long scripts to image/video inputs in place of dedicated prompts; current generation nodes append the full connected STRING text into the prompt.

## Generation and Acceptance

Before generating, read back the actual configuration, prompts, reference paths, and order, and verify that the current batch has been confirmed. `node:generateImage` / `node:generateVideo` returning `{ status: "generating" }` only indicates startup; query via that node's `node:getGenerationStatus`, whose states are `idle/running/succeeded/failed`, while also returning `outputs` and any `error`. After completion, read real outputs and inspect the media. When no status function exists, verify via real available outputs or the UI rather than guessing interfaces.

State may belong only to the session since the node was opened. `idle` after a reload does not prove generation never occurred, and the presence of historical outputs does not prove the current task succeeded; judge jointly by task status, start/end time, output path, current request, and selection records. After a timeout, check status first to avoid duplicate triggers; on failure, preserve the previously adopted version and report the specific failure without treating old images or videos as new results.

Report only verified tiers: prompt ready, generating, generation succeeded pending review, adopted, segment delivered, or final cut delivered. Without actual compositing and a final-cut file, never claim the full film is complete.
