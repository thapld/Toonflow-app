---
name: canvas
description: "Toonflow Canvas Operations Manual. Use canvas tools to create, switch, and rename canvases; add, move, rename, connect, and delete nodes; auto-arrange the entire canvas, fit the viewport, and invoke functions registered on nodes. Use when the user asks to operate on the current canvas or build node workflows."
metadata:
  version: "2.1.0"
  displayName: Canvas Operations Manual
  author: Toonflow
  github: https://github.com/HBAI-Ltd/Toonflow-app
---

# Canvas Operations Manual

Control the currently running canvas through the enabled "Canvas Operations" tools. These tools are only available when a canvas context is present; if the tools are missing, ask the user to open the target project's canvas and confirm that the tools are enabled, rather than bypassing the tools by editing the canvas JSON.

## Operation Workflow

1. Read the target directly when node IDs are known; otherwise use `getCanvas({})` to check the active canvas overview, and use `findCanvasNodes` to search by name, type, or selection state. Only query types with `getCanvas({ include: ["nodeTypes"] })` when you need to add nodes.
2. Choose from the operations below based on the user's request and wait for each response sequentially. Use the IDs returned from the previous step in subsequent calls; never guess IDs, node types, ports, or node functions.
3. Use `getCanvasNodes` to read target fields on demand and `getCanvasEdges` to query local connections. When you need to modify node content, use `getNodeTools` to read the description and full `parameters` of the node's function, and invoke it through `nodeTools`.
4. After completing structural changes, call `fitCanvas` as needed to display the result, then use `getCanvasNodes` / `getCanvasEdges` to verify only the affected nodes, names, and connections. `arrangeCanvas` already auto-fits the viewport, so do not call `fitCanvas` redundantly. Only report operations that the tools actually completed.

For story or video production, read [Production Stages and Confirmation](references/videoProduction.md#0-stage-by-stage-collaboration) first. By default, only implement the currently confirmed stage: gather information step by step, present the stage deliverable and ask for adjustments, and wait for the user's explicit confirmation to proceed. Do not create all storyboard and generation nodes at once just because the user says "make a short video", and do not treat a failed prompt, skipped form, or silence as confirmation.

By default, generate character, scene, and prop assets from the full script for the current scope, then split it into multi-shot clips; one clip corresponds to one video prompt and one video node, and assets are used directly for multi-reference generation. Read [Asset Image Guidelines](../script/references/assetGuide.md) before writing asset prompts, and read [Clip Production Guide](../script/references/productionGuide.md) before writing video prompts. Character facial close-ups and full front/side/back three-view turnaround sheets must not be omitted in favor of a single generic story image.

Links within documentation are relative to the current file's directory. Cross-skill `script` specifications should be located via the actual `location` in `available_skills`. If a dependency is missing, state what is missing and proceed only with structural operations that do not depend on it—never fabricate specifications from summaries.

Notation below uses `toolName(parameterObject)`. Call the corresponding tool directly without wrapping it in an extra `{ name, args }` object; only `nodeTools` itself takes `name` and `args` parameters.

## Reading the Canvas

All five read tools accept an optional `canvasId` to confirm the currently active canvas; it cannot be used to read an inactive canvas. Each response is capped at 64 KiB, and no full-graph snapshot is provided:

| Tool | Parameters & Return Values |
| --- | --- |
| `getCanvas` | Returns `id`, node count, edge count, selected count, and `viewport` by default. `include: ["canvases"]` queries the `{ id, name }` canvas list; `include: ["nodeTypes"]` queries `{ type, label }` in `availableNodeTypes`. Both lists share pagination with `limit` defaulting to 30 and max 100. |
| `findCanvasNodes` | Filters by `query` (ID or full name), `types` (up to 20 types), and `selectedOnly`; omitting filters paginates through all nodes. Returns `nodes` summaries with name previews up to 512 characters; `limit` defaults to 30, max 100. |
| `getCanvasNodes` | `nodeIds` accepts 1–20 unique IDs per call (no duplicates). `fields` defaults to `label/type/position`, and optionally accepts `ports/data/outputs`. `dataKeys` restricts which own properties of `data` to return (max 20). Returns `nodes` projections. |
| `getCanvasEdges` | `nodeIds` is optional (max 20); `direction` accepts `incoming/outgoing/both` (default `both`). Omit `nodeIds` to paginate through all edges. Returns `edges`; `limit` defaults to 100, max 200. |
| `getNodeTools` | `nodeIds` accepts 1–20 unique IDs per call (no duplicates); `names` filters up to 20 full function names. Returns `nodeTools` (containing `nodeId/name/description/parameters`); `limit` defaults to 20, max 50. Schemas are never truncated; if a single item is too large, an explicit error is returned. |

For pagination, check `hasMore` / `nextCursor`, keep all original query parameters unchanged, and replace only `cursor`. Node filtering and edge queries scan at most 2000 items per call; even if `nodes` / `edges` is currently empty, `hasMore: true` indicates scanning is not finished yet. `totalNodes` / `totalEdges` is the total count across the entire canvas, not the number of filter matches. Do not parse or construct cursors manually; re-query if a cursor expires. `selectedOnly` filters by selection state at the time each page is read—user edits can alter query results, so do not treat pagination as a frozen snapshot.

Individual nodes can also be large internally. `getCanvasNodes` uses `path` to select a sub-path within the projection—for example, `path: ["data", "promptModel"]` or `["outputs", "text", "value"]`—returning the `value` at that path. The first segment must be one of the six projection fields, where `ports` corresponds to the node's `data.handles`. Arrays and objects paginate with `valueOffset` / `valueLimit` (default 0 / 30, max 100 items); strings slice with `textOffset` / `textLimit` (default 0 / 1000, max 4000 characters). When `valueOffset` or `textOffset` is greater than 0, `path` must be provided so all projection fields do not shift out of alignment together. Paths only access own properties and cannot read inherited properties.

`path` supports up to 64 levels, with up to 256 characters per segment (empty keys on JSON objects are allowed), and a total JSON UTF-8 length of up to 2048 bytes. When the path depth or byte limit is reached, `pathDepthLimit` / `pathBytesLimit` is returned; never mistake that flag for having read the complete content. Overly long keys are flagged with `keyTooLong` and provide `nextOffset` to continue reading subsequent fields.

Top-level `hasMore/nextCursor` means more nodes remain to be returned—keep the original parameters to continue node pagination. Per-node `truncated` means that node's value was not read in full. When handling any truncated item, query only that specific node using the item's `path` and offset without carrying over the original `cursor`. Specific rules:

- `text`: Continue reading with that item's `path` and `nextOffset` as `textOffset`. `entries`: Continue reading with that item's `path` and `nextOffset` as `valueOffset`. The absence of `nextOffset` means the end of that path has been reached (the flag may still be present because only the trailing segment was returned in this call).
- `depth/budget`: Initiate a new detail query at that item's `path` to narrow the read scope; do not carry over the original query's `cursor` when re-reading a path.
- `pathDepthLimit/pathBytesLimit/keyTooLong/circular`: Indicates the value cannot be expanded completely. For `keyTooLong`, you may skip that key using the returned `nextOffset` to continue reading subsequent fields, though the skipped value remains unread. Do not repeatedly retry hard limits or treat them as complete content.

Read only the required fields of a node first; if truncation occurs, follow the `path` to fetch the remainder rather than expanding to a full-graph read. If a text file path is already available, pass it to the file-reading tool; when verifying full text, make sure both the initial read segment and continuation segments are included.

For global tasks, process page by page and track progress, keeping only the current batch, cumulative summary, and cursor in context—do not accumulate full details for everything. Adding or deleting across the graph may invalidate traversal cursors; re-query and reconcile against processed IDs or results to avoid duplicate execution. After adding or deleting nodes or switching canvases, use `getNodeTools` to rediscover relevant functions.

## Canvas Management

| Tool | Parameters | Behavior & Return Values |
| --- | --- | --- |
| `addCanvas` | `{ name? }` | Creates a blank canvas and switches to it; if `name` is omitted, automatically uses an unused "Canvas N". Returns the overview of the newly activated canvas. |
| `switchCanvas` | `{ canvasId }` | Waits for current edits to save, then switches to the specified canvas and returns the overview of the newly activated canvas. |
| `renameCanvas` | `{ canvasId?, name }` | Renames the active canvas when `canvasId` is omitted, and renames the JSON file at the same time. Returns the overview of the active canvas after the operation. |

After trimming leading and trailing whitespace, the name must be 1–120 characters without a `.json` extension and must be a valid filename: it cannot contain path separators, illegal filename characters, or control characters, cannot end with a dot, and cannot use system reserved names. Existing files with the same name will not be overwritten.

Canvas IDs are tied to filenames, so re-read the returned ID after renaming. Renaming an inactive canvas does not switch to it. After successfully creating or switching canvases with the tools above, subsequent calls in the same turn operate on the newly activated canvas.

## Nodes and Edges

| Tool | Parameters | Behavior & Return Values |
| --- | --- | --- |
| `addNode` | `{ type, position: { x, y }, label? }` | Adds a node and returns node info; query its functions with `getNodeTools`. Uses the type's `label` when no name is specified. |
| `moveNodes` | `{ moves: [{ nodeId, position: { x, y } }] }` | Batch moves nodes and returns `nodes` info. Non-draggable nodes reject the operation. |
| `renameNodes` | `{ renames: [{ nodeId, label }] }` | Batch updates display names and returns `nodes` info. Does not change node IDs. |
| `deleteNodes` | `{ nodeIds: [...] }` | Deletes nodes and their connected edges; returns `nodeIds`, `removedEdgeCount`, up to 100 `removedEdgeIds`, and `truncated` (truncation affects only the receipt). |
| `connectNodes` | `{ connections: [{ source, sourceHandle, target, targetHandle }] }` | Batch connects output ports to input ports and returns `{ edges }`. If an identical connection already exists, returns the existing edge. |
| `deleteEdges` | `{ edgeIds: [...] }` | Deletes specified edges and returns `edgeIds` along with related node info `nodes`. |
| `selectNodes` | `{ nodeIds: [...] }` | Replaces the current selection; returns `selectedCount`, up to 100 `selectedNodeIds`, and `truncated`. An empty array clears node selection. |
| `arrangeCanvas` | `{}` | Arranges the entire current canvas: lays out top-level nodes from left to right based on actual node dimensions and connections, moves child nodes along with their parents, and auto-fits the viewport. Returns `arrangedCount`, up to 100 `arrangedNodeIds`, `truncated`, and `viewport`. Does not alter content, edges, or selection, and does not trigger generation. |
| `fitCanvas` | `{ nodeIds?: [...] }` | Fits the viewport; returns `fitted`, `viewport`, `nodeCount`, and `truncated`. When `nodeIds` is passed, also returns up to 100 `nodeIds`; when omitted, displays all nodes. |

`truncated` in the operation receipts above only means the returned ID list was abbreviated—it does not mean only a preview portion of the operation was executed. Do not repeat an operation just to get a full receipt; use read tools as needed to verify the affected scope.

### Parameter Constraints

- `position` uses canvas coordinates, not screen pixel coordinates; `x` and `y` must be finite numbers. When snap-to-grid is enabled, newly added or moved positions snap to the grid—rely on the returned `node.position`.
- Node `label` must be 1–200 characters after trimming leading and trailing whitespace.
- `addNode` only accepts types present in current `availableNodeTypes` and does not accept arbitrary `data` or custom node IDs. Use registered node functions to fill in content or configure node parameters.
- The move, rename, delete, and connect operations above accept 1–64 items per batch; even a single item must be passed in an array parameter. If validation fails on any item, the entire batch is rejected; an exception during execution does not mean side effects already produced are automatically rolled back—always read back before recovering.
- Top-level tool parameters use strict object validation; do not pass undeclared fields. `nodeTools.args` must also satisfy the parameter definition of the specific node function.
- Node ID, canvas ID, and edge ID are distinct identifiers; never substitute display names for them.

### Connection Rules

First read the ports on both ends via `getCanvasNodes({ nodeIds: [...], fields: ["ports"] })`. Each port contains `id`, `type`, `dataType`, and possibly `label`. `source` and `target` are node IDs; `sourceHandle` and `targetHandle` are the port IDs within their respective nodes.

- Only connect from an output port with `type: "source"` to an input port with `type: "target"`.
- Use actual port IDs; never guess based on UI labels such as "Image Input". Different nodes may share identical port names, so always confirm which node owns each port.
- Tools enforce the connection validation of both the canvas and the target node; matching data types do not guarantee a connection is allowed, as the target node may have extra rules. When a connection is rejected, inspect the latest ports and function descriptions rather than forcing a connection by editing JSON.
- Scripts and storyboard text are for planning and must not be wired directly as inputs into image or video generation nodes. First confirm character, scene, and other assets, then rewrite all shots of the current clip into a dedicated video prompt; edges should carry only the assets actually used in this generation.
- After wiring media, verify the target node's actual reference order, then use `node:setPrompt` to write `{{ref N}}`, asset names, and their roles. A successful edge connection does not mean the prompt has bound the assets; see [Production Conversion Sections 3–4](references/videoProduction.md) for detailed numbering and configuration checks.
- Respect returned errors when a node or edge forbids connecting, selecting, moving, or deleting. Before deleting a node with child nodes, delete the child nodes first or include them in the same delete batch. If deletion would affect content the user did not ask to delete, clarify the scope first rather than expanding the deletion automatically.

## Invoking Node Functions

Use `nodeTools({ nodeId, name, args })`:

- `nodeId` and `name` must come from the same item in the function list; keep the full `node:` prefix on `name`.
- Construct `args` according to that item's `parameters` JSON Schema, obeying required fields, enums, and data structures; pass `{}` for parameterless functions as well.
- Never assume all nodes share the same set of functions—capabilities such as setting prompts, importing assets, or generating media must be verified against what is actually registered on that node.
- When you need to check or modify generation settings, if `node:getConfig` is listed, use it to read the current configuration and available model capabilities; modify options that need changes with `node:setConfig` according to the actual parameter description, then verify the returned result. Configuration changes do not trigger generation; keep valid user-confirmed settings rather than re-selecting models during routine edits.
- Before generating images or videos, present the actual model, targets and count, specifications, prompt, references, and cost, and wait for the user's explicit approval of the compute spend plan; if pricing is unknown, state that it is unknown. Single images, drafts, additions, regenerations, and potentially billable retries are all subject to authorization scope; a specific batch can be confirmed once. Use `askUser` if available, or ask in text and wait for a reply if not; never trigger generation without a response. When no provider is specified, default to selecting an actually available Toonflow model that meets requirements in the order returned by the tool; explicit or previously confirmed user choices take precedence, and node auto-defaults must not be treated as user choices. If no suitable Toonflow model is available, explain first and confirm an alternative provider or model.
- Return values are determined by the node function; functions without a return value return `null`. The 64 KiB cap of the five canvas read tools does not apply to `nodeTools` business function execution results. Execution success does not automatically mean media generation succeeded—always inspect the returned content and latest node state.
- After creating a new node, you can immediately query `getNodeTools` using the returned node ID and invoke its functions without ending the current turn.

## Common Tasks

### Turning a Creative Plan into an Executable Canvas

When a script, novel, or creative production task requires turning storyboards, assets, and prompts into nodes, read [Canvas Conversion for Video Production](references/videoProduction.md). It explains what belongs in text nodes, how to reuse media and wire real dependencies, and how to verify completion of background generation. General parameter rules still follow this manual and the descriptions returned by current tools.

### Creating a New Canvas and Adding Nodes

Call `addCanvas({ "name": "Storyboard Draft" })`, then query `availableNodeTypes` with `getCanvas({ "include": ["nodeTypes"] })` and pick the type matching the user's request for `addNode`'s `type`. For example, position can be `{ "x": 120, "y": 160 }`, and the label depends on user intent. Record the returned `node.id`, query and call functions via `getNodeTools` to populate node content, and finish with `fitCanvas({})`.

### Connecting Two Existing Nodes

Call `findCanvasNodes` to locate both nodes by the user-specified names or selection state; skip lookup if IDs are known, and clarify the targets first if same-named nodes cannot be distinguished. After reading output and input ports with `getCanvasNodes`, put the actual IDs into the `connections` array of `connectNodes`. Check both ends of the returned `edges`, then focus on those two nodes as needed.

### Finding and Reading a Specific Clip

For example, if the user specifies G51, first call `findCanvasNodes({ "query": "G51", "limit": 20 })` and confirm the target from paginated results. Replace `TARGET_ID` below with the actual returned ID:

- Verify prompt and outputs: `getCanvasNodes({ "nodeIds": ["TARGET_ID"], "fields": ["label", "data", "outputs"], "dataKeys": ["prompt", "referenceOrder"] })`. Default fields exclude `ports/data/outputs`; never treat unrequested fields as empty.
- Read a long prompt: `getCanvasNodes({ "nodeIds": ["TARGET_ID"], "path": ["data", "prompt"], "textLimit": 4000 })`; use the returned `nextOffset` for subsequent reads rather than calculating from requested length.
- Query incoming edges of the target: `getCanvasEdges({ "nodeIds": ["TARGET_ID"], "direction": "incoming", "limit": 100 })`; query callable functions: `getNodeTools({ "nodeIds": ["TARGET_ID"], "limit": 20 })`.

### Batch Arranging Nodes

Only when the user explicitly asks to arrange the entire current canvas, call `arrangeCanvas({})` once after confirming the target—do not calculate coordinates for all nodes and move them one by one. This tool reuses the canvas's existing arrange feature and accepts no `nodeIds` or other partial-scope parameters.

If nodes to be arranged have not been measured yet or cannot be moved, the tool returns an explicit error; do not guess dimensions or bypass movement restrictions. On an empty canvas, it returns an empty `arrangedNodeIds` array normally without performing layout or viewport adjustments.

When arranging only specific shots or a local group of nodes, read their actual positions and target scope, adjust those nodes using the `moves` array in `moveNodes`, and display them with `fitCanvas({ "nodeIds": [...] })` as needed. When the user only asks to view content clearly, use `fitCanvas` directly without rearranging nodes. Never call `arrangeCanvas` for a local arrangement and move the user's other nodes, and never delete and recreate nodes instead of moving them.

## Error Handling

- Node type not enabled, port does not exist, or function not registered: query the latest state via `getCanvas({ include: ["nodeTypes"] })`, `getCanvasNodes`, or `getNodeTools` respectively and adjust the operation; never guess alternative functions.
- Canvas closed, user manually switched project or canvas, or current turn context invalidated: stop reusing old IDs and ask the user to resend the request on the target canvas.
- Timeouts, cancellations, or save failures do not mean the operation was rolled back. While context is still valid, read the latest canvas state first to check whether nodes, edges, or canvases were already created before deciding whether to retry, avoiding duplicate creation or duplicate generation triggers.
- Tools wait for operations that require saving to finish saving; do not write canvas JSON directly on the side. Current tools do not provide generic interfaces to delete canvases, write arbitrary node data, or set arbitrary viewport parameters.
