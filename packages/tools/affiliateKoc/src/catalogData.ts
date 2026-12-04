export const storeRelativePath = "koc/products.json";
export const defaultOutputDirectory = "assets/koc";

export type CategoryCode =
  | "giay"
  | "quanao"
  | "vongtay"
  | "vongco"
  | "dongho"
  | "tuixach"
  | "mypham"
  | "chamsocda"
  | "trangdiem"
  | "phukien";

export type ProductStatus = "queued" | "running" | "done" | "error";

export interface CategoryTemplate {
  code: CategoryCode;
  label: string;
  subject: string;
  shot: string;
  lockRule: string;
  angles: { label: string; text: string }[];
}

export interface ProductItem {
  id: string;
  name: string;
  category: CategoryCode;
  selected: boolean;
  lockShape: boolean;
  imagePaths: string[];
  modelPhotoPath: string;
  tryOnImagePath: string;
  videoPath: string;
  providerId: string;
  imageModel: string;
  videoModel: string;
  ratio: string;
  duration: number;
  scene: string;
  outfit: string;
  nails: string;
  animal: string;
  music: string;
  angles: string[];
  status: ProductStatus;
  statusNote: string;
  lastError: string;
  updatedAt: number;
}

export interface KocCatalogStore {
  version: 1;
  products: ProductItem[];
}

export const defaultScenes = [
  "bàn trang điểm gỗ + gương đèn tròn + cọ trang điểm rải rác",
  "sàn gỗ sồi sáng + nắng chiều qua rèm + chậu cây xanh",
  "quán cà phê sáng + bàn đá cẩm thạch + ly nước",
  "phòng thử đồ trắng tối giản + gương tròn lớn",
  "vỉa hè lát gạch phố cổ + lá vàng rơi",
] as const;

export const defaultOutfits = [
  "quần jean ống rộng + áo thun trắng",
  "váy midi be + áo sơ mi lụa kem",
  "quần tây ống suông + áo knit ôm",
  "chân váy tennis trắng + áo polo",
] as const;

export const defaultNails = [
  "móng sơn nude bóng",
  "móng sơn đỏ rượu vang",
  "móng sơn trắng sữa",
  "móng trong suốt khoẻ tự nhiên",
] as const;

export const categoryTemplates: Record<CategoryCode, CategoryTemplate> = {
  giay: {
    code: "giay",
    label: "鞋履",
    subject: "shoes",
    shot: "First-person view looking down at feet, one shoe worn on foot and the other turned very slowly in hand to reveal toe, side, heel, and sole",
    lockRule: "Keep exact shoe silhouette, proportions, laces, stitching, and sole from reference image; feet grounded cleanly",
    angles: [
      { label: "俯视展示鞋型", text: "Top-down POV showing full silhouette while rotating the sole slowly" },
      { label: "侧拍鞋跟细节", text: "Low side close-up emphasizing heel curve and stitching texture" },
      { label: "自然试走展示", text: "Gentle step forward in natural window light without distorting shape" },
    ],
  },
  quanao: {
    code: "quanao",
    label: "服饰",
    subject: "garment",
    shot: "First-person view wearing the garment, gently lifting and releasing the hem or cuff slowly to reveal drape and fabric weave",
    lockRule: "Preserve exact cut, color, pattern, print, and neckline from reference image; fabric moves naturally without stretching",
    angles: [
      { label: "布料质感特写", text: "Macro pan across fabric texture and seam stitching under soft daylight" },
      { label: "上身版型展示", text: "Steady waist-up or mirror angle displaying exact garment cut and drape" },
      { label: "微动下摆演示", text: "Slow finger pinch and release on hem to show breathable weight" },
    ],
  },
  vongtay: {
    code: "vongtay",
    label: "手链",
    subject: "bracelet",
    shot: "First-person view looking at left wrist wearing the bracelet, right hand turning wrist very slowly to reveal clasp and beads",
    lockRule: "Preserve exact size, charm placement, metallic tone, and clasp detail from reference image",
    angles: [
      { label: "腕间近景光泽", text: "Close-up wrist tilt catching subtle highlights across beads and clasp" },
      { label: "静态桌面衬托", text: "Resting wrist calmly on wood surface to show true scale" },
    ],
  },
  vongco: {
    code: "vongco",
    label: "项链",
    subject: "necklace",
    shot: "First-person view holding necklace delicately at chest level, tilting pendant slowly so chain links catch light",
    lockRule: "Preserve exact pendant geometry, stone color, and chain thickness; chain never fuses or stretches",
    angles: [
      { label: "吊坠光影倾斜", text: "Slow 15-degree pendant tilt capturing clean specular reflection" },
      { label: "锁骨试戴比例", text: "Collarbone framing highlighting pendant drop length cleanly" },
    ],
  },
  dongho: {
    code: "dongho",
    label: "手表",
    subject: "watch",
    shot: "First-person view wearing watch on wrist, tilting dial slowly to display crystal, bezel, indices, and strap",
    lockRule: "Dial, hands, bezel, and strap preserve exact reference geometry; indices never warp",
    angles: [
      { label: "表盘指针特写", text: "Macro sweep across watch crystal showing crisp bezel markers" },
      { label: "表带贴合角度", text: "Side profile revealing strap clasp and thin case thickness" },
    ],
  },
  tuixach: {
    code: "tuixach",
    label: "箱包",
    subject: "handbag",
    shot: "First-person view lifting handbag handle and rotating slowly to show front flap, stitching, and hardware clasp",
    lockRule: "Handbag keeps exact structured box shape, handle length, and clasp hardware from reference image",
    angles: [
      { label: "正面包型展示", text: "Front three-quarter rotation displaying leather grain and hardware lock" },
      { label: "拎带细节角度", text: "Hand grasping top handle slowly to demonstrate carry proportion" },
    ],
  },
  mypham: {
    code: "mypham",
    label: "美妆综合",
    subject: "cosmetic",
    shot: "Left hand holds product label toward camera, turning slowly before dispensing tiny texture sample on back of hand",
    lockRule: "Packaging text, bottle silhouette, and label graphics stay faithful to reference; no invented claims",
    angles: [
      { label: "包装正标展示", text: "Steady front label hold in soft ring-light glow" },
      { label: "手背质地试用", text: "Small dollop spread lightly across back of hand showing texture" },
    ],
  },
  chamsocda: {
    code: "chamsocda",
    label: "护肤品",
    subject: "skincare",
    shot: "Hand presents skincare bottle upright toward lens, rotates slowly to show cap, then shows serum drop on skin",
    lockRule: "Keep bottle proportions, cap, and printed label identical to reference photo; natural skin realism",
    angles: [
      { label: "瓶身透光特写", text: "Clean product bottle hold beside morning window light" },
      { label: "精华滴落演示", text: "Single watery drop gleaming softly on fingertips" },
    ],
  },
  trangdiem: {
    code: "trangdiem",
    label: "彩妆试色",
    subject: "makeup",
    shot: "Hand opens compact or lipstick tube carefully toward lens, then places one clean swatch on back of hand",
    lockRule: "Case finish, shade pigment, and logo remain identical to reference; accurate swatch color",
    angles: [
      { label: "开盖色号特写", text: "Close-up open product case showing surface finish and true pigment" },
      { label: "手臂试色展示", text: "Single clean swatch stroke demonstrating true tone under neutral light" },
    ],
  },
  phukien: {
    code: "phukien",
    label: "百搭配件",
    subject: "accessory",
    shot: "Hand holds accessory steadily in frame center, rotating slowly to reveal front, edge profile, and material finish",
    lockRule: "Keep exact geometry, material sheen, and surface details from reference image",
    angles: [
      { label: "中心慢转展示", text: "Gentle clockwise hand turn revealing front and side craftsmanship" },
      { label: "桌面静物对比", text: "Product styled beside lifestyle prop with crisp shadow" },
    ],
  },
};

export function isCategoryCode(value: string): value is CategoryCode {
  return Object.hasOwn(categoryTemplates, value);
}

export function normalizeProduct(raw: Partial<ProductItem> & { id?: string; name?: string }): ProductItem {
  const category: CategoryCode = raw.category && isCategoryCode(raw.category) ? raw.category : "phukien";
  const imagePaths = Array.isArray(raw.imagePaths)
    ? raw.imagePaths.filter((p): p is string => typeof p === "string" && p.trim().length > 0)
    : [];
  const angles = Array.isArray(raw.angles)
    ? raw.angles.filter((a): a is string => typeof a === "string" && a.trim().length > 0)
    : [];
  return {
    id: raw.id?.trim() || `prod_${crypto.randomUUID().slice(0, 8)}`,
    name: raw.name?.trim() || "Sản phẩm mới",
    category,
    selected: raw.selected ?? true,
    lockShape: raw.lockShape ?? true,
    imagePaths,
    modelPhotoPath: raw.modelPhotoPath?.trim() || "",
    tryOnImagePath: raw.tryOnImagePath?.trim() || "",
    videoPath: raw.videoPath?.trim() || "",
    providerId: raw.providerId?.trim() || "flowRouter",
    imageModel: raw.imageModel?.trim() || "gemini-3.1-flash-image",
    videoModel: raw.videoModel?.trim() || "veo-3.1-fast",
    ratio: raw.ratio?.trim() || "9:16",
    duration: typeof raw.duration === "number" && Number.isFinite(raw.duration) && raw.duration > 0 ? Math.round(raw.duration) : 8,
    scene: raw.scene?.trim() || defaultScenes[0],
    outfit: raw.outfit?.trim() || defaultOutfits[0],
    nails: raw.nails?.trim() || defaultNails[0],
    animal: raw.animal?.trim() || "",
    music: raw.music?.trim() || "Soft ambient lo-fi",
    angles,
    status: raw.status && ["queued", "running", "done", "error"].includes(raw.status) ? raw.status : "queued",
    statusNote: raw.statusNote?.trim() || "",
    lastError: raw.lastError?.trim() || "",
    updatedAt: typeof raw.updatedAt === "number" ? raw.updatedAt : Date.now(),
  };
}

export function normalizeStore(raw: unknown): KocCatalogStore {
  if (!raw || typeof raw !== "object") return { version: 1, products: [] };
  const record = raw as { products?: unknown };
  const products = Array.isArray(record.products)
    ? record.products.filter((item): item is Partial<ProductItem> => !!item && typeof item === "object").map(normalizeProduct)
    : [];
  return { version: 1, products };
}

export function buildReviewVideoInstruction(product: ProductItem, overrideAngles?: string[]): string {
  const category = categoryTemplates[product.category] ?? categoryTemplates.phukien;
  const activeAngles = overrideAngles?.length ? overrideAngles : product.angles;
  const angleDirection = activeAngles.length ? `Shot emphasis: ${activeAngles.join("; ")}.` : "";
  const lockDirection = product.lockShape
    ? `STRICT PRODUCT LOCK: ${category.lockRule} Preserve the exact product shape, color, print, and proportions from the attached reference photo of "${product.name}".`
    : `Showcase "${product.name}" naturally while keeping general visual continuity.`;
  return [
    `First-person KOC product review video (${product.duration}s, ${product.ratio}).`,
    category.shot + ".",
    angleDirection,
    lockDirection,
    `Setting: ${product.scene}. Outfit: ${product.outfit}. Nails: ${product.nails}.`,
    product.animal ? `Subtle ambient note: ${product.animal}.` : "",
    `Soft background audio cue (${product.music}), no speech, no overlaid captions or price tags.`,
  ].filter(Boolean).join(" ");
}

export function buildTryOnImageInstruction(product: ProductItem): string {
  const lockDirection = product.lockShape
    ? "Preserve exact garment/product cut, silhouette, color, fabric pattern, logo, and proportions from the product reference photo(s)."
    : "Fit the product naturally onto the person.";
  return [
    `Realistic studio try-on fashion photograph (${product.ratio}).`,
    `Reference image 1 shows the person/model. Following reference photo(s) show "${product.name}".`,
    `Dress/equip the model naturally with "${product.name}" keeping model face, pose, skin tone, lighting, and ${product.scene} cohesive.`,
    lockDirection,
    "Sharp photographic detail, crisp lighting, clean natural hands, zero watermark or text.",
  ].join(" ");
}

export function buildTryOnVideoInstruction(product: ProductItem): string {
  return [
    `Smooth fashion try-on video (${product.duration}s, ${product.ratio}) starting from the attached try-on photo of "${product.name}".`,
    "Gentle natural breathing motion, slow 15-degree posture turn, and natural daylight shimmer across fabric without morphing identity or garment shape.",
    product.lockShape ? "Lock both model face identity and exact product shape/pattern throughout the clip." : "",
  ].filter(Boolean).join(" ");
}

export interface VideoCapabilityLike {
  modelId: string;
  mode?: unknown;
  durationResolutionMap?: { duration: number[]; resolution: string[]; ratio?: string[] }[];
}

export interface VideoMediaReference {
  path: string;
  mimeType: string;
}

function extractImageRefLimit(mode: unknown): {
  supportsRef: boolean;
  maxRef: number;
  supportsSingleImage: boolean;
  supportsStartEnd: boolean;
} {
  if (!Array.isArray(mode)) {
    const supportsStartEnd = mode === "startEndRequired" || mode === "endFrameOptional" || mode === "startFrameOptional";
    return {
      supportsRef: false,
      maxRef: supportsStartEnd ? 2 : 1,
      supportsSingleImage: mode === "singleImage" || supportsStartEnd,
      supportsStartEnd,
    };
  }
  let supportsRef = false;
  let maxRef = 0;
  let supportsSingleImage = false;
  let supportsStartEnd = false;
  for (const entry of mode) {
    if (entry === "singleImage") supportsSingleImage = true;
    if (entry === "startEndRequired" || entry === "endFrameOptional" || entry === "startFrameOptional") {
      supportsStartEnd = true;
    }
    const raw = Array.isArray(entry) ? entry[0] : entry;
    if (typeof raw === "string" && raw.startsWith("imageReference:")) {
      supportsRef = true;
      const n = Number(raw.slice("imageReference:".length));
      if (Number.isFinite(n) && n > maxRef) maxRef = n;
    }
  }
  return {
    supportsRef,
    maxRef: maxRef || (supportsStartEnd ? 2 : 1),
    supportsSingleImage,
    supportsStartEnd,
  };
}

export function resolveVideoDurationAndRatio(
  model: VideoCapabilityLike | undefined,
  requestedDuration?: number,
  requestedRatio?: string,
  hasImages = false,
): { duration: number; ratio: string } {
  const duration = typeof requestedDuration === "number" && Number.isFinite(requestedDuration) && requestedDuration > 0
    ? Math.round(requestedDuration)
    : 8;
  const ratio = requestedRatio?.trim() || "9:16";
  const caps = model?.durationResolutionMap?.[0];
  if (!caps) return { duration, ratio };

  const { supportsRef, supportsSingleImage } = extractImageRefLimit(model?.mode);
  let allowedDurations = caps.duration;
  if (hasImages && supportsSingleImage && !supportsRef && Array.isArray(caps.duration)) {
    const i2vDurations = caps.duration.filter(d => d === 4 || d === 6);
    if (i2vDurations.length) allowedDurations = i2vDurations;
  }

  let resolvedDuration = duration;
  if (Array.isArray(allowedDurations) && allowedDurations.length && !allowedDurations.includes(duration)) {
    resolvedDuration = allowedDurations.reduce((best, curr) =>
      Math.abs(curr - duration) < Math.abs(best - duration) ? curr : best, allowedDurations[0]!);
  }
  const resolvedRatio = Array.isArray(caps.ratio) && caps.ratio.length && !caps.ratio.includes(ratio)
    ? caps.ratio[0]!
    : ratio;
  return { duration: resolvedDuration, ratio: resolvedRatio };
}

/** Pick `images` or `firstFrame`/`lastFrame` per provider capability mode without dropping references. */
export function buildVideoMediaPayload(
  model: VideoCapabilityLike | undefined,
  refs: VideoMediaReference[],
  requestedDuration?: number,
  requestedRatio?: string,
): {
  duration: number;
  ratio: string;
  firstFrame?: VideoMediaReference;
  lastFrame?: VideoMediaReference;
  images?: VideoMediaReference[];
} {
  const { duration, ratio } = resolveVideoDurationAndRatio(model, requestedDuration, requestedRatio, refs.length > 0);
  if (!refs.length) return { duration, ratio };

  const { supportsRef, maxRef, supportsSingleImage, supportsStartEnd } = extractImageRefLimit(model?.mode);
  const clipped = refs.slice(0, Math.min(maxRef, 6));
  // Use i2v frames when ref mode is absent, for single-image i2v, or on start/end models at 4s/6s; otherwise keep all refs in `images`.
  const preferSingleI2v =
    supportsSingleImage &&
    (!supportsRef || (clipped.length === 1 && [4, 6].includes(duration)) || (supportsStartEnd && clipped.length <= 2 && [4, 6].includes(duration)));
  if (preferSingleI2v) {
    return supportsStartEnd && clipped[1]
      ? { duration, ratio, firstFrame: clipped[0], lastFrame: clipped[1] }
      : { duration, ratio, firstFrame: clipped[0] };
  }
  if (supportsRef) {
    return { duration, ratio, images: clipped };
  }
  return supportsStartEnd && clipped[1]
    ? { duration, ratio, firstFrame: clipped[0], lastFrame: clipped[1] }
    : { duration, ratio, firstFrame: clipped[0] };
}

export async function mapWithConcurrency<T, R>(
  items: T[],
  concurrency: number,
  worker: (item: T, index: number) => Promise<R>,
): Promise<R[]> {
  const limit = Math.max(1, Math.floor(concurrency));
  const results = new Array<R>(items.length);
  let cursor = 0;
  async function runWorker() {
    while (cursor < items.length) {
      const index = cursor++;
      results[index] = await worker(items[index]!, index);
    }
  }
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, () => runWorker()));
  return results;
}
