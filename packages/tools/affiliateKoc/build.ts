import { createToolConfig } from "@toonflow/tools-scaffold";

await createToolConfig({
  name: "affiliateKoc",
  displayName: "Affiliate / KOC",
  description: "Quản lý danh mục sản phẩm Affiliate/KOC tại koc/products.json, render video hàng loạt theo danh mục và thay đồ (try-on) qua flow-router.",
  author: "thapld",
  github: "https://github.com/thapld/Toonflow-app",
  prompt: `Use affiliateKoc for Affiliate/KOC product review cataloging, batch video rendering, and model outfit try-on inside the active workspace.
All products live in workspace file koc/products.json; never hand-edit or invent fake workspace media paths.
When productLock is enabled, include exact reference images and keep product shape, color, logo, and proportions unchanged.
Write final generation directions for images and videos in concise English even when replying to the user in Vietnamese or Chinese.`,
  configRules: [
    {
      type: "input",
      field: "defaultProviderId",
      title: "Provider mặc định",
      value: "flowRouter",
    },
    {
      type: "input",
      field: "defaultImageModel",
      title: "Model ảnh mặc định (thay đồ)",
      value: "gemini-3.1-flash-image",
    },
    {
      type: "input",
      field: "defaultVideoModel",
      title: "Model video mặc định",
      value: "veo-3.1-fast",
    },
    {
      type: "inputNumber",
      field: "maxConcurrency",
      title: "Số lượng render song song tối đa",
      value: 3,
      props: { min: 1, max: 6 },
    },
  ],
  components: { affiliateKoc: "src/affiliateKocCard.vue" },
}, import.meta.url);
