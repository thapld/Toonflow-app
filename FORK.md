# FORK.md — Quy trình bám upstream Toonflow

- **Upstream gốc:** `https://github.com/HBAI-Ltd/Toonflow-app.git` (`remote upstream`)
- **Tag gốc đang bám:** `v2.0.12` (`2112d7cd`)
- **Giấy phép:** Giữ nguyên **MIT** (`LICENSE`)
- **Quy ước fork (D-025, D-030):**
  - Giữ diff tối thiểu so với upstream để dễ merge khi có tag mới.
  - **Không thêm file test hay test framework** vào cây repo Toonflow (`AGENTS.md`); mọi bộ kiểm thử tự động & E2E nằm ở repo `flow-router`.
  - Mọi plugin mới đặt trong `packages/tools/<lowerCamelCase>` (ví dụ `packages/tools/affiliateKoc`).
  - Các bản vá vào host (`Task Center`, gỡ telemetry/banner, đa ngôn ngữ prompt) gom gọn tại một điểm gắn/thư mục riêng.

## Các điểm chạm dự kiến (M2 → M4)

1. **Đa ngôn ngữ (`vi`, `en`, `zh-CN`):** `packages/i18n/src/locales/{vi,en,zhCn}.json`, `apps/server/src/agent/runtime/{prompt.ts,prompts/*}`, `apps/web/src/components/agent/conversation/messageList.vue`. Lưu ý (spike S5b): `apps/server/src/agent/skills/index.ts` dùng `loadSkills` tải 1 `SKILL.md` mỗi thư mục nên giữ nguyên `packages/skills/**` và skill loader gốc để tránh phân kỳ upstream; quy tắc ngôn ngữ đầu ra/deliverables nằm trong `prompt.ts` / `prompts/*`.
2. **Gỡ tính năng dư thừa:** telemetry (`apps/web/src/lib/anonymousData.ts`, `stores/settings.ts` và các điểm gọi), banner trang chủ (`apps/web/src/pages/home/{index.vue,homeAdvertisement*.vue}`, `apps/server/src/routes/channel/community/getAdvertisements.ts`), xoá `apps/updateServer`.
3. **Trung tâm tác vụ (Task Center):** `apps/web/src/components/taskCenter/**` (1 điểm gắn ở layout), `apps/server/src/routes/flowRouter/**` (+ `apps/server/src/router.ts` tự sinh).
   - **Kết luận spike S9a:**
     1. **Cấu hình provider:** Server đọc `baseUrl` và `apiKey` của `flowRouter` từ `conf.get("settings", {}).mediaProviderConfigs?.flowRouter` (`apps/server/src/utils/conf/index.ts`, `settings.json` quyền `0o600`), tách qua `apps/server/src/utils/flowRouter/index.ts` và không bao giờ trả `apiKey` hay header `Authorization` về trình duyệt ở `/api/flowRouter/*`.
     2. **SSE qua Express:** Không bị đệm nếu đặt đủ header `Content-Type: text/event-stream; charset=utf-8`, `Cache-Control: no-cache, no-transform`, `X-Accel-Buffering: no` và gọi `res.flushHeaders()` (`apps/server/src/routes/ffmpeg/events.ts:7-8`); proxy đọc stream từng chunk từ `/v1/jobs/stream`, kèm fallback poll 5s ở client nếu SSE đứt 3 lần (`SPEC §9 #11`).
     3. **Điểm gắn layout:** `apps/web/src/App.vue` (1 điểm gắn `<taskCenter />` ngay trong root layout, ngoài `<router-view>`, chỉ hiện khi `!multiTenantEnabled && currentUser?.role !== 'user'` và `flowRouter` đã cấu hình), không chạm `canvas/index.vue` hay `multiTenant`.
4. **Plugin Affiliate/KOC:** `packages/tools/affiliateKoc/**`.
   - **Kết luận spike S7a (giữ nguyên `packages/toolScaffold` và `host`):**
     1. **`context.media` chọn được provider/model?** **Có** — `listModels()` trả `MediaModel[]` kèm `providerId`/`modelId`/`imageSizes`/`imageRatios`/`durationResolutionMap`/`mode`; `generateImage`/`generateVideo` nhận `{ providerId, modelId, prompt }` (`packages/toolScaffold/src/runtime.ts:111-151`, `apps/server/src/utils/media/generation.ts:63-82,208-213`).
     2. **`context.media` theo dõi được tiến độ tác vụ dài?** **Không có callback `%`/`ETA` nội bộ từ provider** (`generateImage`/`generateVideo` trả `Promise<GeneratedMedia[]>` và chỉ hỗ trợ `AbortSignal`, `apps/server/src/agent/tools/index.ts:53-61`), nhưng Pi tool nhận `onUpdate` nên plugin phát được tiến độ từng bước/từng sản phẩm theo lô + ghi `koc/products.json` tức thì; thẻ Vue chat gọi `/api/ai/media/generate` trực tiếp theo từng mục.
     3. **`context.media` nhận được ảnh tham chiếu?** **Có** — `images?: MediaReference[]` (`{ path, mimeType }`) đọc ảnh tương đối trong workspace và chuyển thành base64/data URL tới provider (`generation.ts:84-94,177-199`, `flowRouter.ts:262-273,297-318`), đủ cho khoá sản phẩm và thay đồ (`firstFrame`/`lastFrame`/`images`).
     4. **Hình thức S7b:** **Tool Agent + Thẻ Vue tương tác nội tuyến W3/W4 (`components: { affiliateKoc }`)** hiển thị trong `toolMessage.vue`, đồng bộ `koc/products.json` qua `context.files` và `/api/workspaces/files/*`, không sửa `scaffold` hay `host`.

## Quy trình đồng bộ khi upstream ra tag mới

```bash
git fetch upstream --tags
git checkout -b chore/sync-v2.0.x
git merge v2.0.x   # hoặc rebase trên nhánh sạch nếu chưa có merge công khai
```

Sau khi xử lý xung đột (nếu có tại `prompt.ts`, `router.ts`, `canvas/index.vue`, `bun.lock`):

```bash
bun install --frozen-lockfile
bun apps/desktop/node_modules/electrobun/bin/electrobun.cjs prepare   # tạo .hutch/devkit cho @toonflow/desktop và @toonflow/server typecheck
bun run --cwd apps/server routes   # tái tạo apps/server/src/router.ts nếu route thay đổi
bun run typecheck
bun run build:server
```

## Ghi chú trạng thái GitHub (`thapld/Toonflow-app`)

GitHub kiểm tra tại S0b ghi nhận `thapld/Toonflow-app` là **GitHub fork trực tiếp** của `HBAI-Ltd/Toonflow-app` nên hiện đang `isPrivate: false` (GitHub không cho phép chuyển fork của repo công khai sang private). Nếu muốn giữ repo riêng tư trước khi rà giấy phép/công khai theo `D-032`, chủ repo cần tạo repo độc lập `--private` thay cho GitHub fork.
