<template>
  <el-card class="kocCard" shadow="never" @keydown.stop @keyup.stop>
    <header class="kocHeader">
      <div class="kocTitleGroup">
        <icon-shopping-bag :size="18" aria-hidden="true" />
        <span class="kocTitle">Affiliate / KOC</span>
        <el-tag size="small" type="info">{{ t`${products.length} 件商品` }}</el-tag>
      </div>
      <div class="kocActions">
        <el-button size="small" :disabled="!directory || busy" @click="openAddDialog">
          <icon-plus :size="14" aria-hidden="true" />
          <span>添加商品</span>
        </el-button>
        <el-button size="small" :disabled="!directory || loading" @click="loadAll">
          <icon-refresh :size="14" aria-hidden="true" />
          <span>刷新</span>
        </el-button>
        <el-button
          type="primary"
          size="small"
          :loading="batchRunning"
          :disabled="!directory || !selectedProducts.length || batchRunning"
          @click="runBatchRender">
          <span>{{ t`批量渲染 (${selectedProducts.length})` }}</span>
        </el-button>
      </div>
    </header>

    <p v-if="errorBanner" class="kocError" role="alert">{{ errorBanner }}</p>

    <div v-if="!products.length" class="kocEmpty">
      <span>当前工作区暂无 KOC 商品记录，点击上方“添加商品”或让 AI 添加商品即可开始。</span>
    </div>

    <div v-else class="kocTable">
      <div
        v-for="item in products"
        :key="item.id"
        class="kocRow"
        :class="{ kocRowActive: activeProduct?.id === item.id }"
        @click="activeProductId = item.id">
        <div class="kocRowCheck" @click.stop>
          <el-checkbox :modelValue="item.selected" @change="toggleSelected(item, Boolean($event))" />
        </div>
        <div class="kocThumbBox">
          <img v-if="item.imagePaths[0] && previewUrls[item.imagePaths[0]]" :src="previewUrls[item.imagePaths[0]]" :alt="item.name" class="kocThumb" />
          <icon-photo v-else :size="18" aria-hidden="true" />
        </div>
        <div class="kocRowMain">
          <div class="kocRowName">{{ item.name }}</div>
          <div class="kocRowMeta">
            <el-tag size="small" effect="plain">{{ translate(categoryLabels[item.category] ?? categoryLabels.phukien) }}</el-tag>
            <span v-if="item.lockShape" class="lockBadge">已锁定外观</span>
          </div>
        </div>
        <div class="kocRowModel" @click.stop>
          <el-select
            :modelValue="item.videoModel"
            size="small"
            class="modelPicker"
            :disabled="busy"
            @change="updateField(item, 'videoModel', String($event))">
            <el-option v-for="model in videoModels" :key="`${model.providerId}:${model.modelId}`" :label="model.label" :value="model.modelId" />
          </el-select>
        </div>
        <div class="kocRowStatus">
          <el-tag size="small" :type="statusTagType(item.status)">{{ translate(statusLabels[item.status]) }}</el-tag>
          <span v-if="item.lastError" class="rowErrorHint" :title="item.lastError">{{ item.lastError }}</span>
        </div>
      </div>
    </div>

    <section v-if="activeProduct" class="detailPane">
      <div class="detailHeader">
        <span class="detailTitle">{{ activeProduct.name }}</span>
        <div class="detailControls">
          <span class="lockLabel">锁定商品形状</span>
          <el-switch :modelValue="activeProduct.lockShape" size="small" :disabled="busy" @change="toggleLock(activeProduct, Boolean($event))" />
          <el-button text size="small" type="danger" :disabled="busy" @click="removeProduct(activeProduct.id)">删除</el-button>
        </div>
      </div>

      <div class="detailRow">
        <div class="photoGroup">
          <span class="sectionLabel">商品原图</span>
          <div class="photoList">
            <div v-for="imgPath in activeProduct.imagePaths" :key="imgPath" class="photoTile">
              <img v-if="previewUrls[imgPath]" :src="previewUrls[imgPath]" :alt="imgPath" class="tileImg" />
              <span v-else class="tilePath">{{ imgPath }}</span>
            </div>
            <label class="uploadBtn">
              <input type="file" accept="image/*" class="hiddenInput" @change="handleFileUpload($event, 'product')" />
              <span>+ 上传商品图</span>
            </label>
          </div>
        </div>

        <div class="angleGroup">
          <span class="sectionLabel">品类运镜角</span>
          <div class="angleControls">
            <el-select :modelValue="activeProduct.category" size="small" class="catSelect" :disabled="busy" @change="changeCategory(activeProduct, String($event))">
              <el-option v-for="code in categoryCodes" :key="code" :label="translate(categoryLabels[code])" :value="code" />
            </el-select>
            <el-select v-model="selectedPresetAngle" size="small" class="angleSelect" placeholder="选择拍摄角度">
              <el-option
                v-for="angle in categoryTemplates[activeProduct.category].angles"
                :key="angle.text"
                :label="translate(angleLabels[angle.label] ?? angle.label)"
                :value="angle.text" />
            </el-select>
            <el-button size="small" :disabled="!selectedPresetAngle || busy" @click="appendAngle(activeProduct)">+</el-button>
          </div>
          <div v-if="activeProduct.angles.length" class="angleTags">
            <el-tag
              v-for="(angleText, index) in activeProduct.angles"
              :key="index"
              size="small"
              closable
              @close="removeAngle(activeProduct, index)">
              {{ angleText }}
            </el-tag>
          </div>
        </div>
      </div>

      <div class="tryOnSection">
        <div class="sectionHead">
          <span class="sectionLabel">换装试穿</span>
          <div class="inlineControls">
            <el-select
              :modelValue="activeProduct.imageModel"
              size="small"
              class="modelPicker"
              :disabled="busy"
              @change="updateField(activeProduct, 'imageModel', String($event))">
              <el-option v-for="model in imageModels" :key="`${model.providerId}:${model.modelId}`" :label="model.label" :value="model.modelId" />
            </el-select>
            <label class="uploadBtn">
              <input type="file" accept="image/*" class="hiddenInput" @change="handleFileUpload($event, 'model')" />
              <span>上传模特图</span>
            </label>
            <el-button
              type="primary"
              size="small"
              :loading="singleRunning === 'tryOn'"
              :disabled="!activeProduct.modelPhotoPath || !activeProduct.imagePaths.length || busy"
              @click="runTryOn(activeProduct)">
              生成换装
            </el-button>
          </div>
        </div>
        <div class="tryOnPreviewGrid">
          <div class="previewSlot">
            <span class="slotCaption">模特图</span>
            <img v-if="activeProduct.modelPhotoPath && previewUrls[activeProduct.modelPhotoPath]" :src="previewUrls[activeProduct.modelPhotoPath]" class="slotImg" alt="model" />
            <span v-else class="slotEmpty">{{ activeProduct.modelPhotoPath || "未上传" }}</span>
          </div>
          <span class="arrowText">→</span>
          <div class="previewSlot">
            <span class="slotCaption">换装结果</span>
            <img v-if="activeProduct.tryOnImagePath && previewUrls[activeProduct.tryOnImagePath]" :src="previewUrls[activeProduct.tryOnImagePath]" class="slotImg" alt="tryOnResult" />
            <span v-else class="slotEmpty">待生成</span>
          </div>
        </div>
      </div>

      <div class="videoSection">
        <div class="sectionHead">
          <span class="sectionLabel">视频生成</span>
          <div class="inlineControls">
            <el-select :modelValue="activeProduct.ratio" size="small" class="miniPicker" :disabled="busy" @change="updateField(activeProduct, 'ratio', String($event))">
              <el-option label="9:16" value="9:16" />
              <el-option label="16:9" value="16:9" />
              <el-option label="1:1" value="1:1" />
            </el-select>
            <el-input-number
              :modelValue="activeProduct.duration"
              size="small"
              :min="4"
              :max="30"
              class="durationPicker"
              :disabled="busy"
              @change="updateField(activeProduct, 'duration', Number($event || 8))" />
            <el-button
              type="success"
              size="small"
              :loading="singleRunning === 'video'"
              :disabled="(!activeProduct.tryOnImagePath && !activeProduct.imagePaths.length) || busy"
              @click="runProductVideo(activeProduct)">
              渲染视频
            </el-button>
          </div>
        </div>
        <video v-if="activeProduct.videoPath && previewUrls[activeProduct.videoPath]" :src="previewUrls[activeProduct.videoPath]" controls preload="metadata" class="videoPreview" />
      </div>
    </section>

    <footer class="kocFooter">
      <span>{{ t`队列状态: ${runningCount} 运行中 · ${queuedCount} 待处理` }}</span>
      <span>{{ t`可用模型: ${flowRouterModelsCount} (flow-router) · 共 ${models.length} 个` }}</span>
    </footer>

    <el-dialog v-model="addDialogVisible" title="添加商品" width="440px" :closeOnClickModal="false" :showClose="true" appendToBody>
      <div class="dialogBody">
        <label class="fieldLabel">商品名称</label>
        <el-input v-model="draftName" placeholder="例如：防风冲锋衣" />
        <label class="fieldLabel">商品品类</label>
        <el-select v-model="draftCategory" class="fullSelect">
          <el-option v-for="code in categoryCodes" :key="code" :label="translate(categoryLabels[code])" :value="code" />
        </el-select>
        <label class="fieldLabel">参考图片路径（可选，或创建后上传）</label>
        <el-input v-model="draftImagePath" placeholder="assets/koc/product.png" />
      </div>
      <template #footer>
        <el-button @click="addDialogVisible = false">取消</el-button>
        <el-button type="primary" :disabled="!draftName.trim()" @click="submitAddProduct">确认添加</el-button>
      </template>
    </el-dialog>
  </el-card>
</template>

<script lang="ts">
import { computed, onBeforeUnmount, onMounted, reactive, ref, watch } from "vue";
import axios from "axios";
import { markMessages, t, translate } from "@toonflow/i18n/vue";
import {
  ElButton,
  ElCard,
  ElCheckbox,
  ElDialog,
  ElInput,
  ElInputNumber,
  ElMessage,
  ElOption,
  ElSelect,
  ElSwitch,
  ElTag,
} from "element-plus";
import "element-plus/es/components/base/style/css";
import "element-plus/es/components/button/style/css";
import "element-plus/es/components/card/style/css";
import "element-plus/es/components/checkbox/style/css";
import "element-plus/es/components/dialog/style/css";
import "element-plus/es/components/input/style/css";
import "element-plus/es/components/input-number/style/css";
import "element-plus/es/components/message/style/css";
import "element-plus/es/components/option/style/css";
import "element-plus/es/components/select/style/css";
import "element-plus/es/components/switch/style/css";
import "element-plus/es/components/tag/style/css";
import { IconPhoto, IconPlus, IconRefresh, IconShoppingBag } from "@tabler/icons-vue";
import type { MediaModel, ToolCall } from "@toonflow/tools-scaffold/runtime";
import {
  buildReviewVideoInstruction,
  buildTryOnImageInstruction,
  buildTryOnVideoInstruction,
  buildVideoMediaPayload,
  categoryTemplates,
  defaultOutputDirectory,
  isCategoryCode,
  mapWithConcurrency,
  normalizeProduct,
  normalizeStore,
  resolveVideoDurationAndRatio,
  storeRelativePath,
  type CategoryCode,
  type KocCatalogStore,
  type ProductItem,
  type ProductStatus,
} from "./catalogData";
</script>

<script setup lang="ts">
const props = defineProps<{ tool: ToolCall; directory?: string; toolSessionId?: string }>();

const apiClient = axios.create({ headers: { "x-toonflow-workspace": "1" } });

const categoryLabels = markMessages<Record<CategoryCode, string>>({
  giay: "鞋履",
  quanao: "服饰",
  vongtay: "手链",
  vongco: "项链",
  dongho: "手表",
  tuixach: "箱包",
  mypham: "美妆综合",
  chamsocda: "护肤品",
  trangdiem: "彩妆试色",
  phukien: "百搭配件",
});

const statusLabels = markMessages<Record<ProductStatus, string>>({
  queued: "待处理",
  running: "运行中",
  done: "已完成",
  error: "失败",
});

const angleLabels = markMessages<Record<string, string>>({
  "俯视展示鞋型": "俯视展示鞋型",
  "侧拍鞋跟细节": "侧拍鞋跟细节",
  "自然试走展示": "自然试走展示",
  "布料质感特写": "布料质感特写",
  "上身版型展示": "上身版型展示",
  "微动下摆演示": "微动下摆演示",
  "腕间近景光泽": "腕间近景光泽",
  "静态桌面衬托": "静态桌面衬托",
  "吊坠光影倾斜": "吊坠光影倾斜",
  "锁骨试戴比例": "锁骨试戴比例",
  "表盘指针特写": "表盘指针特写",
  "表带贴合角度": "表带贴合角度",
  "正面包型展示": "正面包型展示",
  "拎带细节角度": "拎带细节角度",
  "包装正标展示": "包装正标展示",
  "手背质地试用": "手背质地试用",
  "瓶身透光特写": "瓶身透光特写",
  "精华滴落演示": "精华滴落演示",
  "开盖色号特写": "开盖色号特写",
  "手臂试色展示": "手臂试色展示",
  "中心慢转展示": "中心慢转展示",
  "桌面静物对比": "桌面静物对比",
});

const categoryCodes = Object.keys(categoryTemplates) as CategoryCode[];
const products = ref<ProductItem[]>([]);
const models = ref<MediaModel[]>([]);
const activeProductId = ref("");
const selectedPresetAngle = ref("");
const loading = ref(false);
const batchRunning = ref(false);
const singleRunning = ref<"" | "tryOn" | "video">("");
const errorBanner = ref("");
const addDialogVisible = ref(false);
const draftName = ref("");
const draftCategory = ref<CategoryCode>("quanao");
const draftImagePath = ref("");
const previewUrls = reactive<Record<string, string>>({});

const busy = computed(() => batchRunning.value || singleRunning.value !== "");
const selectedProducts = computed(() => products.value.filter(item => item.selected));
const activeProduct = computed(() => products.value.find(item => item.id === activeProductId.value) ?? products.value[0]);
const imageModels = computed(() => models.value.filter(item => item.type === "image"));
const videoModels = computed(() => models.value.filter(item => item.type === "video"));
const runningCount = computed(() => products.value.filter(item => item.status === "running").length);
const queuedCount = computed(() => products.value.filter(item => item.status === "queued").length);
const flowRouterModelsCount = computed(() => models.value.filter(item => item.providerId === "flowRouter").length);

function statusTagType(status: ProductStatus): "info" | "warning" | "success" | "danger" {
  if (status === "running") return "warning";
  if (status === "done") return "success";
  if (status === "error") return "danger";
  return "info";
}

function hydrateFromToolResult() {
  if (!props.tool.result) return;
  try {
    const parsed = JSON.parse(props.tool.result) as { products?: unknown; product?: unknown; models?: unknown };
    if (Array.isArray(parsed.models)) models.value = parsed.models as MediaModel[];
    if (Array.isArray(parsed.products)) {
      products.value = normalizeStore({ products: parsed.products }).products;
    } else if (parsed.product && typeof parsed.product === "object") {
      const incoming = normalizeProduct(parsed.product as Partial<ProductItem>);
      const idx = products.value.findIndex(item => item.id === incoming.id);
      if (idx >= 0) products.value[idx] = incoming;
      else products.value.unshift(incoming);
    }
    if (!activeProductId.value && products.value.length) activeProductId.value = products.value[0]!.id;
  } catch {
    // Non-JSON intermediate strings are harmless.
  }
}

async function listNames(relPath: string): Promise<Set<string>> {
  if (!props.directory) return new Set();
  try {
    const { data } = await apiClient.get<{ code: number; data?: { entries?: { name: string }[] } }>("/api/workspaces/files/list", {
      params: { directory: props.directory, path: relPath },
    });
    return new Set((data.data?.entries ?? []).map(item => item.name));
  } catch {
    return new Set();
  }
}

async function ensureDir(path: string) {
  if (!props.directory) return;
  const parts = path.split("/").filter(Boolean);
  let current = "";
  for (const part of parts) {
    const existing = await listNames(current);
    current = current ? `${current}/${part}` : part;
    if (existing.has(part)) continue;
    try {
      await apiClient.post("/api/workspaces/files/mkdir", { directory: props.directory, path: current });
    } catch {
      // Concurrent creation is safe to ignore.
    }
  }
}

async function loadCatalogFromWorkspace() {
  if (!props.directory) return;
  try {
    const rootNames = await listNames("");
    if (!rootNames.has("koc")) return;
    const kocNames = await listNames("koc");
    if (!kocNames.has("products.json")) return;
    const { data } = await apiClient.get<{ code: number; data?: { text: string } }>("/api/workspaces/files/read", {
      params: { directory: props.directory, path: storeRelativePath, snapshot: "true" },
    });
    if (data.code === 200 && data.data?.text) {
      products.value = normalizeStore(JSON.parse(data.data.text)).products;
      if (!activeProductId.value && products.value.length) activeProductId.value = products.value[0]!.id;
      void refreshPreviews();
    }
  } catch (error) {
    errorBanner.value = error instanceof Error ? error.message : String(error);
  }
}

let saveChain = Promise.resolve();

function extractErrorMessage(error: unknown): string {
  if (axios.isAxiosError<{ message?: string }>(error)) {
    return error.response?.data?.message || error.message;
  }
  return error instanceof Error ? error.message : String(error);
}

function saveCatalogToWorkspace(): Promise<void> {
  const run = saveChain.then(async () => {
    if (!props.directory) return;
    await ensureDir("koc");
    const payload: KocCatalogStore = { version: 1, products: products.value };
    const bytes = new TextEncoder().encode(`${JSON.stringify(payload, null, 2)}\n`);
    await apiClient.put("/api/workspaces/files/write", bytes, {
      params: { directory: props.directory, path: storeRelativePath },
      headers: { "Content-Type": "application/octet-stream" },
    });
  });
  saveChain = run.then(() => {}, () => {});
  return run;
}

async function loadAvailableModels() {
  try {
    const { data } = await apiClient.get<{ code: number; data?: MediaModel[] }>("/api/ai/media/models");
    if (data.code === 200 && Array.isArray(data.data)) {
      models.value = data.data.filter(item => item.type === "image" || item.type === "video");
    }
  } catch {
    // Fallback to models hydrated from tool result if endpoint unavailable.
  }
}

async function ensurePreviewUrl(relPath: string) {
  if (!relPath || !props.directory || previewUrls[relPath]) return;
  try {
    const response = await apiClient.get<ArrayBuffer>("/api/workspaces/files/read", {
      params: { directory: props.directory, path: relPath },
      responseType: "arraybuffer",
    });
    const contentType = String(response.headers["content-type"] || "");
    previewUrls[relPath] = URL.createObjectURL(new Blob([response.data], { type: contentType || undefined }));
  } catch {
    // Preview missing or removed from workspace.
  }
}

async function refreshPreviews() {
  const paths = new Set<string>();
  for (const item of products.value) {
    if (item.imagePaths[0]) paths.add(item.imagePaths[0]);
    if (item.modelPhotoPath) paths.add(item.modelPhotoPath);
    if (item.tryOnImagePath) paths.add(item.tryOnImagePath);
    if (item.videoPath) paths.add(item.videoPath);
  }
  await Promise.all([...paths].map(ensurePreviewUrl));
}

async function loadAll() {
  loading.value = true;
  errorBanner.value = "";
  try {
    await Promise.all([loadCatalogFromWorkspace(), loadAvailableModels()]);
  } finally {
    loading.value = false;
  }
}

function resolveProviderId(kind: "image" | "video", modelId: string, preferred: string): string {
  const exact = models.value.find(item => item.type === kind && item.providerId === preferred && item.modelId === modelId);
  if (exact) return exact.providerId;
  const byModel = models.value.find(item => item.type === kind && item.modelId === modelId);
  if (byModel) return byModel.providerId;
  return preferred || "flowRouter";
}

function guessMime(path: string): string {
  const lower = path.toLowerCase();
  if (lower.endsWith(".jpg") || lower.endsWith(".jpeg")) return "image/jpeg";
  if (lower.endsWith(".webp")) return "image/webp";
  return "image/png";
}

function parseGenerateResponse(rawText: string): { path: string; mimeType: string }[] {
  const trimmed = rawText.trim();
  const payload = JSON.parse(trimmed) as { code: number; data?: { path: string; mimeType: string }[]; message?: string };
  if (payload.code !== 200 || !Array.isArray(payload.data) || !payload.data.length) {
    throw new Error(payload.message || "Media generation failed");
  }
  return payload.data;
}

async function callMediaGenerate(mediaType: "image" | "video", body: Record<string, unknown>) {
  const { data } = await apiClient.post<string>("/api/ai/media/generate", {
    directory: props.directory,
    mediaType,
    ...body,
  }, { responseType: "text", transformResponse: [(raw: string) => raw] });
  return parseGenerateResponse(data);
}

function openAddDialog() {
  draftName.value = "";
  draftCategory.value = "quanao";
  draftImagePath.value = "";
  addDialogVisible.value = true;
}

async function submitAddProduct() {
  const created = normalizeProduct({
    name: draftName.value,
    category: draftCategory.value,
    imagePaths: draftImagePath.value.trim() ? [draftImagePath.value.trim()] : [],
    videoModel: videoModels.value.find(m => m.providerId === "flowRouter")?.modelId || videoModels.value[0]?.modelId || "veo-3.1-fast",
    imageModel: imageModels.value.find(m => m.providerId === "flowRouter")?.modelId || imageModels.value[0]?.modelId || "gemini-3.1-flash-image",
  });
  products.value.unshift(created);
  activeProductId.value = created.id;
  addDialogVisible.value = false;
  await saveCatalogToWorkspace();
  void refreshPreviews();
}

async function toggleSelected(item: ProductItem, value: boolean) {
  item.selected = value;
  await saveCatalogToWorkspace();
}

async function toggleLock(item: ProductItem, value: boolean) {
  item.lockShape = value;
  item.updatedAt = Date.now();
  await saveCatalogToWorkspace();
}

async function changeCategory(item: ProductItem, value: string) {
  if (!isCategoryCode(value)) return;
  item.category = value;
  selectedPresetAngle.value = "";
  item.updatedAt = Date.now();
  await saveCatalogToWorkspace();
}

async function updateField<K extends keyof ProductItem>(item: ProductItem, key: K, value: ProductItem[K]) {
  item[key] = value;
  if (key === "videoModel") {
    const model = videoModels.value.find(entry => entry.modelId === String(value));
    const hasImages = Boolean(item.tryOnImagePath || item.imagePaths.length);
    const clamped = resolveVideoDurationAndRatio(model, item.duration, item.ratio, hasImages);
    item.duration = clamped.duration;
    item.ratio = clamped.ratio;
  }
  item.updatedAt = Date.now();
  await saveCatalogToWorkspace();
}

async function appendAngle(item: ProductItem) {
  const angle = selectedPresetAngle.value.trim();
  if (!angle || item.angles.includes(angle)) return;
  item.angles.push(angle);
  selectedPresetAngle.value = "";
  await saveCatalogToWorkspace();
}

async function removeAngle(item: ProductItem, index: number) {
  item.angles.splice(index, 1);
  await saveCatalogToWorkspace();
}

async function removeProduct(productId: string) {
  products.value = products.value.filter(item => item.id !== productId);
  if (activeProductId.value === productId) activeProductId.value = products.value[0]?.id ?? "";
  await saveCatalogToWorkspace();
}

async function handleFileUpload(event: Event, kind: "product" | "model") {
  const input = event.target as HTMLInputElement;
  const file = input.files?.[0];
  input.value = "";
  if (!file || !props.directory || !activeProduct.value) return;
  await ensureDir(defaultOutputDirectory);
  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
  const targetPath = `${defaultOutputDirectory}/${kind}_${Date.now()}_${safeName}`;
  const buffer = await file.arrayBuffer();
  await apiClient.put("/api/workspaces/files/write", buffer, {
    params: { directory: props.directory, path: targetPath },
    headers: { "Content-Type": "application/octet-stream" },
  });
  if (kind === "model") {
    activeProduct.value.modelPhotoPath = targetPath;
  } else {
    activeProduct.value.imagePaths = [...activeProduct.value.imagePaths, targetPath].slice(0, 6);
  }
  await saveCatalogToWorkspace();
  await ensurePreviewUrl(targetPath);
}

async function runTryOn(item: ProductItem) {
  if (!item.modelPhotoPath || !item.imagePaths.length) return;
  singleRunning.value = "tryOn";
  errorBanner.value = "";
  item.status = "running";
  item.lastError = "";
  await saveCatalogToWorkspace();
  try {
    const providerId = resolveProviderId("image", item.imageModel, item.providerId);
    const refs = [item.modelPhotoPath, ...item.imagePaths].slice(0, 6).map(path => ({ path, mimeType: guessMime(path) }));
    const outputs = await callMediaGenerate("image", {
      providerId,
      modelId: item.imageModel,
      prompt: buildTryOnImageInstruction(item),
      ratio: item.ratio,
      outputDirectory: defaultOutputDirectory,
      images: refs,
    });
    item.tryOnImagePath = outputs[0]!.path;
    item.status = "done";
    item.updatedAt = Date.now();
    await saveCatalogToWorkspace();
    await ensurePreviewUrl(item.tryOnImagePath);
  } catch (error) {
    const message = extractErrorMessage(error);
    item.status = "error";
    item.lastError = message;
    errorBanner.value = message;
    ElMessage.error(message);
    await saveCatalogToWorkspace();
  } finally {
    singleRunning.value = "";
  }
}

async function runProductVideo(item: ProductItem) {
  const sourcePaths = item.tryOnImagePath ? [item.tryOnImagePath] : item.imagePaths.slice(0, 6);
  if (!sourcePaths.length) return;
  singleRunning.value = "video";
  errorBanner.value = "";
  item.status = "running";
  item.lastError = "";
  await saveCatalogToWorkspace();
  try {
    const providerId = resolveProviderId("video", item.videoModel, item.providerId);
    const chosenModel = videoModels.value.find(entry => entry.providerId === providerId && entry.modelId === item.videoModel);
    const refs = sourcePaths.map(path => ({ path, mimeType: guessMime(path) }));
    const mediaParams = buildVideoMediaPayload(chosenModel, refs, item.duration, item.ratio);
    const direction = item.tryOnImagePath
      ? buildTryOnVideoInstruction({ ...item, duration: mediaParams.duration, ratio: mediaParams.ratio })
      : buildReviewVideoInstruction({ ...item, duration: mediaParams.duration, ratio: mediaParams.ratio });
    const outputs = await callMediaGenerate("video", {
      providerId,
      modelId: item.videoModel,
      prompt: direction,
      outputDirectory: defaultOutputDirectory,
      ...mediaParams,
    });
    item.videoPath = outputs[0]!.path;
    item.status = "done";
    item.updatedAt = Date.now();
    await saveCatalogToWorkspace();
    await ensurePreviewUrl(item.videoPath);
  } catch (error) {
    const message = extractErrorMessage(error);
    item.status = "error";
    item.lastError = message;
    errorBanner.value = message;
    ElMessage.error(message);
    await saveCatalogToWorkspace();
  } finally {
    singleRunning.value = "";
  }
}

async function runBatchRender() {
  if (!selectedProducts.value.length) return;
  batchRunning.value = true;
  errorBanner.value = "";
  const targets = [...selectedProducts.value];
  for (const item of targets) {
    item.status = "queued";
    item.lastError = "";
  }
  await saveCatalogToWorkspace();
  await mapWithConcurrency(targets, 3, async item => {
    item.status = "running";
    await saveCatalogToWorkspace();
    try {
      const refPath = item.imagePaths[0];
      if (!refPath) throw new Error("缺少参考商品图");
      const providerId = resolveProviderId("video", item.videoModel, item.providerId);
      const chosenModel = videoModels.value.find(entry => entry.providerId === providerId && entry.modelId === item.videoModel);
      const refs = item.imagePaths.slice(0, 6).map(path => ({ path, mimeType: guessMime(path) }));
      const mediaParams = buildVideoMediaPayload(chosenModel, refs, item.duration, item.ratio);
      const outputs = await callMediaGenerate("video", {
        providerId,
        modelId: item.videoModel,
        prompt: buildReviewVideoInstruction({ ...item, duration: mediaParams.duration, ratio: mediaParams.ratio }),
        outputDirectory: defaultOutputDirectory,
        ...mediaParams,
      });
      item.videoPath = outputs[0]!.path;
      item.status = "done";
      item.updatedAt = Date.now();
      await saveCatalogToWorkspace();
      await ensurePreviewUrl(item.videoPath);
    } catch (error) {
      item.status = "error";
      item.lastError = extractErrorMessage(error);
      await saveCatalogToWorkspace();
    }
  });
  batchRunning.value = false;
}

watch(() => props.tool.result, hydrateFromToolResult, { immediate: true });
watch(() => props.directory, () => { void loadAll(); });
onMounted(() => { void loadAll(); });
onBeforeUnmount(() => {
  for (const url of Object.values(previewUrls)) URL.revokeObjectURL(url);
});
</script>

<style scoped lang="scss">
.kocCard {
  margin-bottom: 8px;
  font-size: 13px;

  .kocHeader {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    margin-bottom: 10px;

    .kocTitleGroup {
      display: flex;
      align-items: center;
      gap: 6px;
      font-weight: 600;
    }

    .kocActions {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }
  }

  .kocError {
    margin: 0 0 8px;
    padding: 6px 10px;
    border-radius: 6px;
    color: var(--el-color-danger);
    background: var(--el-color-danger-light-9);
  }

  .kocEmpty {
    padding: 16px;
    text-align: center;
    color: var(--el-text-color-secondary);
    border: 1px dashed var(--el-border-color);
    border-radius: 6px;
  }

  .kocTable {
    display: flex;
    flex-direction: column;
    gap: 6px;

    .kocRow {
      display: grid;
      grid-template-columns: auto 40px minmax(0, 1fr) 170px auto;
      align-items: center;
      gap: 8px;
      padding: 6px 8px;
      border: 1px solid var(--el-border-color-lighter);
      border-radius: 6px;
      cursor: pointer;

      &.kocRowActive {
        border-color: var(--el-color-primary);
        background: var(--el-color-primary-light-9);
      }

      .kocThumbBox {
        width: 40px;
        height: 40px;
        border-radius: 4px;
        background: var(--el-fill-color-light);
        display: flex;
        align-items: center;
        justify-content: center;
        overflow: hidden;

        .kocThumb {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
      }

      .kocRowMain {
        min-width: 0;

        .kocRowName {
          font-weight: 500;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .kocRowMeta {
          display: flex;
          align-items: center;
          gap: 6px;
          margin-top: 2px;

          .lockBadge {
            font-size: 11px;
            color: var(--el-color-success);
          }
        }
      }

      .modelPicker {
        width: 100%;
      }

      .kocRowStatus {
        display: flex;
        flex-direction: column;
        align-items: flex-end;
        gap: 2px;

        .rowErrorHint {
          max-width: 140px;
          font-size: 11px;
          color: var(--el-color-danger);
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
      }
    }
  }

  .detailPane {
    margin-top: 10px;
    padding-top: 10px;
    border-top: 1px solid var(--el-border-color-lighter);
    display: flex;
    flex-direction: column;
    gap: 10px;

    .detailHeader {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;

      .detailTitle {
        font-weight: 600;
      }

      .detailControls {
        display: flex;
        align-items: center;
        gap: 8px;

        .lockLabel {
          font-size: 12px;
          color: var(--el-text-color-secondary);
        }
      }
    }

    .detailRow {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 10px;
    }

    .sectionLabel {
      display: block;
      font-size: 12px;
      font-weight: 600;
      color: var(--el-text-color-secondary);
      margin-bottom: 4px;
    }

    .photoList {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;

      .photoTile {
        width: 48px;
        height: 48px;
        border-radius: 4px;
        overflow: hidden;
        border: 1px solid var(--el-border-color-lighter);

        .tileImg {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .tilePath {
          font-size: 10px;
          word-break: break-all;
        }
      }
    }

    .angleControls {
      display: flex;
      gap: 6px;

      .catSelect {
        width: 120px;
      }

      .angleSelect {
        flex: 1;
      }
    }

    .angleTags {
      display: flex;
      flex-wrap: wrap;
      gap: 4px;
      margin-top: 6px;
    }

    .tryOnSection,
    .videoSection {
      padding: 8px;
      border-radius: 6px;
      background: var(--el-fill-color-lighter);

      .sectionHead {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 6px;
        margin-bottom: 6px;

        .inlineControls {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 6px;

          .modelPicker {
            width: 170px;
          }

          .miniPicker {
            width: 82px;
          }

          .durationPicker {
            width: 96px;
          }
        }
      }

      .tryOnPreviewGrid {
        display: flex;
        align-items: center;
        gap: 10px;

        .previewSlot {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 4px;
          width: 72px;

          .slotCaption {
            font-size: 11px;
            color: var(--el-text-color-secondary);
          }

          .slotImg {
            width: 64px;
            height: 64px;
            object-fit: cover;
            border-radius: 4px;
            border: 1px solid var(--el-border-color-lighter);
          }

          .slotEmpty {
            font-size: 11px;
            color: var(--el-text-color-placeholder);
          }
        }

        .arrowText {
          color: var(--el-text-color-secondary);
        }
      }

      .videoPreview {
        width: 100%;
        max-height: 220px;
        border-radius: 6px;
        background: #000;
      }
    }

    .uploadBtn {
      display: inline-flex;
      align-items: center;
      padding: 3px 8px;
      font-size: 12px;
      border: 1px dashed var(--el-border-color);
      border-radius: 4px;
      cursor: pointer;

      .hiddenInput {
        display: none;
      }
    }
  }

  .kocFooter {
    margin-top: 10px;
    padding-top: 6px;
    border-top: 1px solid var(--el-border-color-lighter);
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    font-size: 12px;
    color: var(--el-text-color-secondary);
  }

  .dialogBody {
    display: flex;
    flex-direction: column;
    gap: 8px;

    .fieldLabel {
      font-size: 12px;
      color: var(--el-text-color-secondary);
    }

    .fullSelect {
      width: 100%;
    }
  }
}
</style>
