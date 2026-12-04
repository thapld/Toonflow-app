import { z } from "zod";
import type { MediaContext, MediaModel, MediaReference, ToolContext, ToolPlugin } from "@toonflow/tools-scaffold/runtime";
import {
  buildReviewVideoInstruction,
  buildTryOnImageInstruction,
  buildTryOnVideoInstruction,
  buildVideoMediaPayload,
  categoryTemplates,
  defaultOutputDirectory,
  mapWithConcurrency,
  normalizeProduct,
  normalizeStore,
  storeRelativePath,
  type KocCatalogStore,
  type ProductItem,
} from "./catalogData";

const configSchema = z.object({
  defaultProviderId: z.string().trim().min(1).default("flowRouter"),
  defaultImageModel: z.string().trim().min(1).default("gemini-3.1-flash-image"),
  defaultVideoModel: z.string().trim().min(1).default("veo-3.1-fast"),
  maxConcurrency: z.number().int().min(1).max(6).default(3),
}).strict();

const categoryEnum = z.enum([
  "giay",
  "quanao",
  "vongtay",
  "vongco",
  "dongho",
  "tuixach",
  "mypham",
  "chamsocda",
  "trangdiem",
  "phukien",
]);

const requestSchema = z.object({
  action: z.enum([
    "openPanel",
    "listProducts",
    "addProduct",
    "updateProduct",
    "removeProduct",
    "listModels",
    "renderBatch",
    "tryOn",
    "tryOnToVideo",
  ]),
  productId: z.string().trim().min(1).max(120).optional(),
  productIds: z.array(z.string().trim().min(1).max(120)).max(100).optional(),
  name: z.string().trim().min(1).max(200).optional(),
  category: categoryEnum.optional(),
  selected: z.boolean().optional(),
  lockShape: z.boolean().optional(),
  imagePaths: z.array(z.string().trim().min(1).max(4096)).max(6).optional(),
  imageUrl: z.string().trim().url().max(4096).optional(),
  modelPhotoPath: z.string().trim().min(1).max(4096).optional(),
  providerId: z.string().trim().min(1).max(120).optional(),
  imageModel: z.string().trim().min(1).max(160).optional(),
  videoModel: z.string().trim().min(1).max(160).optional(),
  ratio: z.string().trim().min(1).max(20).optional(),
  duration: z.number().int().min(3).max(60).optional(),
  scene: z.string().trim().max(500).optional(),
  outfit: z.string().trim().max(500).optional(),
  nails: z.string().trim().max(300).optional(),
  animal: z.string().trim().max(500).optional(),
  music: z.string().trim().max(200).optional(),
  angles: z.array(z.string().trim().min(1).max(500)).max(12).optional(),
  onlySelected: z.boolean().optional(),
  concurrency: z.number().int().min(1).max(6).optional(),
}).strict();

type PluginConfig = z.infer<typeof configSchema>;

async function readStore(context: ToolContext): Promise<KocCatalogStore> {
  try {
    const raw = await context.files.readFile(storeRelativePath);
    return normalizeStore(JSON.parse(raw.toString("utf8")));
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return { version: 1, products: [] };
    throw error;
  }
}

async function writeStore(context: ToolContext, store: KocCatalogStore): Promise<void> {
  await context.files.mkdir("koc", true);
  await context.files.writeFile(storeRelativePath, `${JSON.stringify(store, null, 2)}\n`);
}

function createStoreMutator(context: ToolContext) {
  let chain = Promise.resolve();
  return async function mutateStore<T>(operation: (store: KocCatalogStore) => Promise<T> | T): Promise<T> {
    const run = chain.then(async () => {
      const store = await readStore(context);
      const outcome = await operation(store);
      await writeStore(context, store);
      return outcome;
    });
    chain = run.then(() => {}, () => {});
    return run;
  };
}

async function resolveImageReferences(context: ToolContext, paths: string[]): Promise<MediaReference[]> {
  const refs: MediaReference[] = [];
  for (const path of paths) {
    const clean = path.trim();
    if (!clean) continue;
    const mimeType = await context.files.detectImageMimeType(clean);
    if (!mimeType || !mimeType.startsWith("image/")) {
      throw new Error(`Invalid or unsupported image file in workspace: ${clean}`);
    }
    refs.push({ path: clean, mimeType });
  }
  return refs;
}

function selectModel(models: MediaModel[], kind: "image" | "video", requestedProviderId: string, requestedModelId: string): { providerId: string; modelId: string } {
  const candidates = models.filter(item => item.type === kind);
  if (!candidates.length) {
    throw new Error(`No ${kind} media models available. Configure a provider such as flowRouter first.`);
  }
  const exact = candidates.find(item => item.providerId === requestedProviderId && item.modelId === requestedModelId);
  if (exact) return { providerId: exact.providerId, modelId: exact.modelId };

  const matchingModel = candidates.find(item => item.modelId === requestedModelId);
  if (matchingModel) return { providerId: matchingModel.providerId, modelId: matchingModel.modelId };

  const matchingProvider = candidates.find(item => item.providerId === requestedProviderId);
  if (matchingProvider) return { providerId: matchingProvider.providerId, modelId: matchingProvider.modelId };

  const fallback = candidates[0]!;
  return { providerId: fallback.providerId, modelId: fallback.modelId };
}

function summarizeCategories() {
  return Object.values(categoryTemplates).map(item => ({
    code: item.code,
    label: item.label,
    angles: item.angles,
  }));
}

function textResult(payload: Record<string, unknown>) {
  return {
    content: [{ type: "text" as const, text: JSON.stringify(payload) }],
    details: payload,
  };
}

async function resolveProductImages(context: ToolContext, params: z.infer<typeof requestSchema>, existing: string[] = []): Promise<string[]> {
  const next = [...(params.imagePaths ?? existing)];
  if (params.imageUrl) {
    const imported = await context.files.importImage(params.imageUrl);
    if (!next.includes(imported.path)) next.push(imported.path);
  }
  return next.slice(0, 6);
}

async function generateSingleReview(
  context: ToolContext,
  media: MediaContext,
  models: MediaModel[],
  config: PluginConfig,
  product: ProductItem,
  signal?: AbortSignal,
): Promise<{ path: string; lastError?: string }> {
  if (!product.imagePaths.length) {
    return { path: "", lastError: "Missing reference image for product; upload or attach a product photo first." };
  }
  const refs = await resolveImageReferences(context, product.imagePaths.slice(0, 6));
  const chosen = selectModel(
    models,
    "video",
    product.providerId || config.defaultProviderId,
    product.videoModel || config.defaultVideoModel,
  );
  const chosenModel = models.find(item => item.providerId === chosen.providerId && item.modelId === chosen.modelId && item.type === "video");
  const mediaParams = buildVideoMediaPayload(chosenModel, refs, product.duration || 8, product.ratio || "9:16");
  const generated = await media.generateVideo({
    providerId: chosen.providerId,
    modelId: chosen.modelId,
    prompt: buildReviewVideoInstruction({ ...product, duration: mediaParams.duration, ratio: mediaParams.ratio }),
    outputDirectory: defaultOutputDirectory,
    ...mediaParams,
  }, signal);
  const outputPath = generated[0]?.path;
  if (!outputPath) throw new Error("Provider returned no generated video file.");
  return { path: outputPath };
}

const plugin: ToolPlugin = {
  validateConfig(config) {
    return configSchema.parse(config);
  },
  createTools(context) {
    const config = configSchema.parse(context.config);
    const media = context.media;
    return [{
      name: "affiliateKoc",
      label: "Affiliate / KOC",
      description: "Manage Affiliate/KOC product catalog (koc/products.json), product shape lock, category shot angles, concurrent batch video rendering, and model outfit try-on -> video via flow-router.",
      promptSnippet: "Manage Affiliate/KOC catalog, batch render product videos, and run outfit try-on through configured media providers.",
      parameters: z.toJSONSchema(requestSchema, { io: "input", target: "draft-07" }),
      executionMode: "sequential",
      async execute(_id, rawParams, signal, onUpdate) {
        if (!media) {
          throw new Error("This conversation has no active workspace directory for Affiliate/KOC media files.");
        }
        signal?.throwIfAborted();
        const params = requestSchema.parse(rawParams);
        const mutateStore = createStoreMutator(context);

        if (params.action === "listModels") {
          const models = await media.listModels();
          return textResult({
            action: params.action,
            defaultProviderId: config.defaultProviderId,
            models: models.filter(item => item.type === "image" || item.type === "video"),
          });
        }

        if (params.action === "openPanel" || params.action === "listProducts") {
          const [store, models] = await Promise.all([readStore(context), media.listModels()]);
          return textResult({
            action: params.action,
            storePath: storeRelativePath,
            products: store.products,
            categories: summarizeCategories(),
            models: models.filter(item => item.type === "image" || item.type === "video"),
          });
        }

        if (params.action === "addProduct") {
          if (!params.name) throw new Error("Product name is required for addProduct.");
          const imagePaths = await resolveProductImages(context, params);
          const created = await mutateStore(store => {
            const product = normalizeProduct({
              id: params.productId,
              name: params.name,
              category: params.category,
              selected: params.selected ?? true,
              lockShape: params.lockShape ?? true,
              imagePaths,
              modelPhotoPath: params.modelPhotoPath,
              providerId: params.providerId ?? config.defaultProviderId,
              imageModel: params.imageModel ?? config.defaultImageModel,
              videoModel: params.videoModel ?? config.defaultVideoModel,
              ratio: params.ratio,
              duration: params.duration,
              scene: params.scene,
              outfit: params.outfit,
              nails: params.nails,
              animal: params.animal,
              music: params.music,
              angles: params.angles,
              status: "queued",
              updatedAt: Date.now(),
            });
            store.products.unshift(product);
            return product;
          });
          return textResult({ action: params.action, product: created, storePath: storeRelativePath });
        }

        if (params.action === "updateProduct") {
          if (!params.productId) throw new Error("productId is required for updateProduct.");
          const updated = await mutateStore(async store => {
            const index = store.products.findIndex(item => item.id === params.productId);
            if (index < 0) throw new Error(`Product not found: ${params.productId}`);
            const current = store.products[index]!;
            const nextImages = await resolveProductImages(context, params, current.imagePaths);
            const next = normalizeProduct({
              ...current,
              ...(params.name !== undefined ? { name: params.name } : {}),
              ...(params.category !== undefined ? { category: params.category } : {}),
              ...(params.selected !== undefined ? { selected: params.selected } : {}),
              ...(params.lockShape !== undefined ? { lockShape: params.lockShape } : {}),
              imagePaths: nextImages,
              ...(params.modelPhotoPath !== undefined ? { modelPhotoPath: params.modelPhotoPath } : {}),
              ...(params.providerId !== undefined ? { providerId: params.providerId } : {}),
              ...(params.imageModel !== undefined ? { imageModel: params.imageModel } : {}),
              ...(params.videoModel !== undefined ? { videoModel: params.videoModel } : {}),
              ...(params.ratio !== undefined ? { ratio: params.ratio } : {}),
              ...(params.duration !== undefined ? { duration: params.duration } : {}),
              ...(params.scene !== undefined ? { scene: params.scene } : {}),
              ...(params.outfit !== undefined ? { outfit: params.outfit } : {}),
              ...(params.nails !== undefined ? { nails: params.nails } : {}),
              ...(params.animal !== undefined ? { animal: params.animal } : {}),
              ...(params.music !== undefined ? { music: params.music } : {}),
              ...(params.angles !== undefined ? { angles: params.angles } : {}),
              updatedAt: Date.now(),
            });
            store.products[index] = next;
            return next;
          });
          return textResult({ action: params.action, product: updated });
        }

        if (params.action === "removeProduct") {
          if (!params.productId) throw new Error("productId is required for removeProduct.");
          const removed = await mutateStore(store => {
            const before = store.products.length;
            store.products = store.products.filter(item => item.id !== params.productId);
            return before !== store.products.length;
          });
          if (!removed) throw new Error(`Product not found: ${params.productId}`);
          return textResult({ action: params.action, productId: params.productId });
        }

        if (params.action === "tryOn") {
          if (!params.productId) throw new Error("productId is required for tryOn.");
          const store = await readStore(context);
          const product = store.products.find(item => item.id === params.productId);
          if (!product) throw new Error(`Product not found: ${params.productId}`);
          const modelPhotoPath = params.modelPhotoPath ?? product.modelPhotoPath;
          if (!modelPhotoPath) throw new Error("modelPhotoPath is required for outfit try-on.");
          const productImagePaths = await resolveProductImages(context, params, product.imagePaths);
          if (!productImagePaths.length) throw new Error("At least one product reference image is required for try-on.");

          const refPaths = [modelPhotoPath, ...productImagePaths].slice(0, 6);
          const refs = await resolveImageReferences(context, refPaths);
          const models = await media.listModels();
          const chosen = selectModel(
            models,
            "image",
            params.providerId ?? (product.providerId || config.defaultProviderId),
            params.imageModel ?? (product.imageModel || config.defaultImageModel),
          );

          await mutateStore(draft => {
            const item = draft.products.find(entry => entry.id === product.id);
            if (item) {
              item.status = "running";
              item.statusNote = "Generating try-on image";
              item.lastError = "";
              item.modelPhotoPath = modelPhotoPath;
              item.imagePaths = productImagePaths;
              item.updatedAt = Date.now();
            }
          });
          onUpdate?.({ content: [{ type: "text", text: JSON.stringify({ action: "tryOn", productId: product.id, status: "running" }) }], details: { progress: 0.25 } });

          try {
            const generated = await media.generateImage({
              providerId: chosen.providerId,
              modelId: chosen.modelId,
              prompt: buildTryOnImageInstruction({ ...product, modelPhotoPath, imagePaths: productImagePaths }),
              outputDirectory: defaultOutputDirectory,
              ratio: params.ratio ?? (product.ratio || "9:16"),
              images: refs,
            }, signal);
            const tryOnPath = generated[0]?.path;
            if (!tryOnPath) throw new Error("Try-on generation returned no output image.");
            const saved = await mutateStore(draft => {
              const item = draft.products.find(entry => entry.id === product.id);
              if (!item) return undefined;
              item.tryOnImagePath = tryOnPath;
              item.imageModel = chosen.modelId;
              item.providerId = chosen.providerId;
              item.status = "done";
              item.statusNote = "Try-on ready";
              item.lastError = "";
              item.updatedAt = Date.now();
              return item;
            });
            return textResult({ action: params.action, product: saved, tryOnImagePath: tryOnPath });
          } catch (error) {
            const message = error instanceof Error ? error.message : String(error);
            await mutateStore(draft => {
              const item = draft.products.find(entry => entry.id === product.id);
              if (item) {
                item.status = "error";
                item.lastError = message;
                item.statusNote = "";
                item.updatedAt = Date.now();
              }
            });
            throw error;
          }
        }

        if (params.action === "tryOnToVideo") {
          if (!params.productId) throw new Error("productId is required for tryOnToVideo.");
          const store = await readStore(context);
          const product = store.products.find(item => item.id === params.productId);
          if (!product) throw new Error(`Product not found: ${params.productId}`);
          const sourceImage = product.tryOnImagePath || product.imagePaths[0];
          if (!sourceImage) throw new Error("Missing tryOnImagePath or product reference image for video generation.");

          const refs = await resolveImageReferences(context, [sourceImage]);
          const models = await media.listModels();
          const chosen = selectModel(
            models,
            "video",
            params.providerId ?? (product.providerId || config.defaultProviderId),
            params.videoModel ?? (product.videoModel || config.defaultVideoModel),
          );

          await mutateStore(draft => {
            const item = draft.products.find(entry => entry.id === product.id);
            if (item) {
              item.status = "running";
              item.statusNote = "Generating try-on video";
              item.lastError = "";
              item.updatedAt = Date.now();
            }
          });
          onUpdate?.({ content: [{ type: "text", text: JSON.stringify({ action: "tryOnToVideo", productId: product.id, status: "running" }) }], details: { progress: 0.35 } });

          try {
            const chosenModel = models.find(item => item.providerId === chosen.providerId && item.modelId === chosen.modelId && item.type === "video");
            const mediaParams = buildVideoMediaPayload(chosenModel, refs, params.duration ?? (product.duration || 8), params.ratio ?? (product.ratio || "9:16"));
            const generated = await media.generateVideo({
              providerId: chosen.providerId,
              modelId: chosen.modelId,
              prompt: buildTryOnVideoInstruction({ ...product, duration: mediaParams.duration, ratio: mediaParams.ratio }),
              outputDirectory: defaultOutputDirectory,
              ...mediaParams,
            }, signal);
            const videoPath = generated[0]?.path;
            if (!videoPath) throw new Error("Video generation returned no output video.");
            const saved = await mutateStore(draft => {
              const item = draft.products.find(entry => entry.id === product.id);
              if (!item) return undefined;
              item.videoPath = videoPath;
              item.videoModel = chosen.modelId;
              item.providerId = chosen.providerId;
              item.status = "done";
              item.statusNote = "Video ready";
              item.lastError = "";
              item.updatedAt = Date.now();
              return item;
            });
            return textResult({ action: params.action, product: saved, videoPath });
          } catch (error) {
            const message = error instanceof Error ? error.message : String(error);
            await mutateStore(draft => {
              const item = draft.products.find(entry => entry.id === product.id);
              if (item) {
                item.status = "error";
                item.lastError = message;
                item.statusNote = "";
                item.updatedAt = Date.now();
              }
            });
            throw error;
          }
        }

        // renderBatch
        const store = await readStore(context);
        const targetIds = params.productIds?.length
          ? new Set(params.productIds)
          : new Set(store.products.filter(item => (params.onlySelected ?? true) ? item.selected : true).map(item => item.id));
        const targets = store.products.filter(item => targetIds.has(item.id));
        if (!targets.length) throw new Error("No selected products matched for batch rendering.");

        const models = await media.listModels();
        const concurrency = params.concurrency ?? config.maxConcurrency;
        let completed = 0;

        await mutateStore(draft => {
          for (const item of draft.products) {
            if (!targetIds.has(item.id)) continue;
            item.status = "queued";
            item.statusNote = "Queued in batch";
            item.lastError = "";
            item.updatedAt = Date.now();
          }
        });

        const outcomes = await mapWithConcurrency(targets, concurrency, async product => {
          signal?.throwIfAborted();
          await mutateStore(draft => {
            const item = draft.products.find(entry => entry.id === product.id);
            if (item) {
              item.status = "running";
              item.statusNote = "Rendering review video";
              item.updatedAt = Date.now();
            }
          });

          try {
            const generated = await generateSingleReview(context, media, models, config, product, signal);
            completed++;
            await mutateStore(draft => {
              const item = draft.products.find(entry => entry.id === product.id);
              if (item) {
                item.status = generated.path ? "done" : "error";
                item.videoPath = generated.path || item.videoPath;
                item.lastError = generated.lastError ?? "";
                item.statusNote = generated.path ? "Done" : "";
                item.updatedAt = Date.now();
              }
            });
            onUpdate?.({
              content: [{
                type: "text",
                text: JSON.stringify({
                  action: "renderBatch",
                  completed,
                  total: targets.length,
                  productId: product.id,
                  status: generated.path ? "done" : "error",
                }),
              }],
              details: { completed, total: targets.length },
            });
            return { productId: product.id, ok: Boolean(generated.path), videoPath: generated.path, error: generated.lastError };
          } catch (error) {
            completed++;
            const message = error instanceof Error ? error.message : String(error);
            await mutateStore(draft => {
              const item = draft.products.find(entry => entry.id === product.id);
              if (item) {
                item.status = "error";
                item.lastError = message;
                item.statusNote = "";
                item.updatedAt = Date.now();
              }
            });
            return { productId: product.id, ok: false, error: message };
          }
        });

        const latestStore = await readStore(context);
        return textResult({
          action: "renderBatch",
          completed: outcomes.filter(item => item.ok).length,
          failed: outcomes.filter(item => !item.ok).length,
          total: outcomes.length,
          outcomes,
          products: latestStore.products,
        });
      },
    }];
  },
};

export default plugin;
