# FORK.md — Quy trình bám upstream Toonflow

- **Upstream gốc:** `https://github.com/HBAI-Ltd/Toonflow-app.git` (`remote upstream`)
- **Tag gốc đang bám:** `v2.0.12` (`2112d7cd`)
- **Giấy phép:** Giữ nguyên **MIT** (`LICENSE`)
- **Quy ước fork (D-025, D-030):**
  - Giữ diff tối thiểu so với upstream để dễ merge khi có tag mới.
  - **Không thêm file test hay test framework** vào cây repo Toonflow (`AGENTS.md`); mọi bộ kiểm thử tự động & E2E nằm ở repo test riêng (không công khai).
  - Mọi plugin mới đặt trong `packages/tools/<lowerCamelCase>` (ví dụ `packages/tools/affiliateKoc`).
  - Các bản vá vào host (`Task Center`, gỡ telemetry/banner, đa ngôn ngữ prompt) gom gọn tại một điểm gắn/thư mục riêng.

## Các điểm chạm dự kiến (M2 → M4)

1. **Đa ngôn ngữ (`vi`, `en`, `zh-CN`):** `packages/i18n/src/locales/{vi,en,zhCn}.json`, `apps/server/src/agent/runtime/{prompt.ts,prompts/*}`, `apps/web/src/components/agent/conversation/messageList.vue`, `apps/server/src/agent/skills/index.ts`, `apps/server/src/agent/runtime/resources.ts`, `apps/server/src/agent/tools/index.ts`, `packages/skillLocales/{en,vi}/**`, `packages/teamLocales/{en,vi}/**`.
   - **Kết luận spike S5c (đối chiếu mã thật trước khi dịch, cập nhật S5b theo D-035):**
     1. **Vị trí lưu bản dịch (đính chính đường dẫn gợi ý trong §6.1):** **Không** đặt `locales/` bên trong `packages/skills/<tên>/` hay `packages/skills/locales/` vì: (a) `initializePlugins(dataDirectory/skills, skillsRoot)` (`apps/server/src/app.ts:70`, `initialize.ts:26`) dùng `cp(..., { recursive: true, force: false })` cho mọi thư mục cấp 1 trong `skillsRoot`, sẽ chép luôn bản dịch vào `data/skills/` trên bản cài mới và làm lộ trong UI quản lý skill (`GET /api/skills/list` qua `utils/skills/files.ts:144`) cũng như MCP (`skillResources.list`); (b) `app.ts:75-87` coi mọi thư mục cấp 1 của `skillsRoot` là tên skill dựng sẵn và `loadSkillsFromDir` đệ quy thư mục không có `SKILL.md` ở gốc. **Chốt:** giữ nguyên 100% bản gốc chữ Hán trong `packages/skills/**` và `packages/teams/**`; đặt bản dịch chỉ đọc ngang hàng tại `packages/skillLocales/<en|vi>/<tên>/...` (và `packages/teamLocales/<en|vi>/<tên>/...`), đóng gói sang `build/skillLocales` (`apps/server/scripts/build.ts`) và `skillLocales` (`electrobun.config.ts`) cạnh `skills`.
     2. **Phạm vi nạp thực tế (`workflow/old`, `v118workflow`, `packages/teams`):**
        - `canvas` (2 file) và `v118workflow` (23 file): **có nạp** bởi `loadSkillsFromDir` -> **dịch sang `en`/`vi`**.
        - `workflow` (69 file chính, bỏ `old/`): **có nạp** -> **dịch sang `en`/`vi`**.
        - `workflow/old/` (9 file, ~190 KB): `loadSkillsFromDirInternal` (`apps/server/node_modules/@earendil-works/pi-coding-agent/dist/core/skills.js:159`) dừng đệ quy ngay khi gặp `workflow/SKILL.md`, nên **không** được nạp như một skill độc lập; chỉ được nhắc như quy trình 2.7.0 cũ trong `workflow/SKILL.md` -> **bỏ qua không dịch** theo §6.1.
        - `packages/teams/storyboardTeam` (7 file, ~5.6 KB): hiện bị tắt đóng gói trong `apps/server/src/index.ts:20`, `apps/server/scripts/build.ts:13`, `apps/desktop/src/index.ts:169`, `electrobun.config.ts:49` (`build:teams` / `agentsRoot` đang chú thích tạm ẩn), nhưng đã sẵn sàng bản dịch ở `packages/teamLocales/<en|vi>/storyboardTeam/` nếu bật lại hoặc người dùng tự cài.
     3. **Cơ chế `loadAgentSkills` + nhận diện nguyên bản + đường đọc/ghi an toàn:**
        - `loadAgentSkills(cwd, scope?, locale = getLocale())` truyền `locale` từ `resources.ts:25` (`createAgentResources`) và mặc định lấy từ `AsyncLocalStorage` (`getLocale()`, dùng chung cho cả sub-agent và `/api/agent/skills`). `zh-CN` dùng bản gốc; `vi` dùng `vi`; mọi locale khác fallback về `en`.
        - Chỉ áp dụng cho skill **global** (`data/skills/<tên>`); skill trong workspace (`cwd/skill/<tên>`) luôn giữ nguyên bản của người dùng.
        - Kiểm nguyên bản (cache theo `mtimeMs + size`): kiểm tra SHA-256 của `SKILL.md` và các tệp Markdown chuẩn trong `data/skills/<tên>/` (bỏ qua `.toonflowOrder.json`) khớp 100% với bản gốc Hán tại `skillsRoot` (đã đối chiếu hash `SKILL.md` của Docker `toonflow:local` khớp 100% với `v2.0.12`). Nếu người dùng đã sửa bất kỳ file nào hoặc thêm file mới -> coi là đã sửa và trả nguyên bản tại `data/skills/<tên>/`.
        - **Hệ quả của cơ chế "chép một lần" (`initialize.ts:26`):** vì bản cài cũ giữ bản đã chép trong `data/skills/<tên>/`, khi người dùng sửa một skill **hoặc** khi upstream đổi nội dung gốc của skill đó ở bản cập nhật sau, hash không còn khớp nên skill đó sẽ rơi về bản tiếng Trung cục bộ mà không tự ghi đè. **Cách khôi phục** sau khi đồng bộ upstream (nếu muốn nhận bản gốc + bản dịch mới): xoá thư mục `<dataDirectory>/skills/<tên>` (và `<dataDirectory>/skills/initialized`) hoặc sao chép lại từ `packages/skills/<tên>` để khởi tạo lại.
        - **Điểm vá bắt buộc ở biên đọc/ghi:** (a) `apps/server/src/agent/tools/index.ts:63-72` (`resolvePath` cho tool `read` & `sandbox`) chỉ cho phép `readOnly && isWithin(skillsDirectory, absolute)` -> phải mở thêm quyền **chỉ đọc** cho `skillLocalesRoot` để `read` đọc được `<location>` và `references/*` khi `skillOperator` tắt hoặc khi `/skill:<tên>` mở rộng; (b) `apps/server/src/agent/skills/index.ts:189-206` (`createSkillContext.locate`) kiểm `isWithin(scopeDirectory, baseDirectory)` -> tách đường **đọc** (cho phép đọc từ `skillLocalesRoot` khi skill đang dùng bản dịch) với đường **ghi** (`create`/`update` luôn ghi vào `data/skills/<tên>` hoặc `cwd/skill/<tên>`, không bao giờ ghi vào `skillLocalesRoot`). `GET /api/skills/{get,read,list}` và `PUT /api/skills/save` giữ nguyên trên `data/skills/` để người dùng sửa trực tiếp bản cục bộ.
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

### Tái sinh `packages/i18n/src/messageSources.json` (không merge tay)

`packages/i18n/src/messageSources.json` là chỉ mục vị trí nguồn tự sinh (~18+ nghìn dòng) và rất dễ xung đột khi merge tag upstream. Tuyệt đối **không** giải quyết xung đột file này bằng tay:

1. Khi merge xung đột tại `packages/i18n/src/messageSources.json` (hoặc sau khi xử lý xong xung đột trong mã nguồn `apps/**`, `packages/**`), chấp nhận tạm một phía (`git checkout --ours -- packages/i18n/src/messageSources.json` hoặc `--theirs`).
2. Chạy trình trích xuất chính thức để tái tạo lại hoàn toàn `zhCn.json` và `messageSources.json`:
   ```bash
   bun run --cwd packages/i18n extract
   ```
3. Lệnh này chỉ cập nhật `packages/i18n/src/locales/zhCn.json` và `packages/i18n/src/messageSources.json`, **không ghi đè** bản dịch ở `en.json`, `vi.json` hay các locale khác. Nếu có chuỗi tiếng Trung mới được trích xuất, bổ sung bản dịch tương ứng vào `en.json` và `vi.json`.

## Ghi chú trạng thái GitHub (`thapld/Toonflow-app`)

GitHub kiểm tra tại S0b ghi nhận `thapld/Toonflow-app` là **GitHub fork trực tiếp** của `HBAI-Ltd/Toonflow-app` nên hiện đang `isPrivate: false` (GitHub không cho phép chuyển fork của repo công khai sang private). Nếu muốn giữ repo riêng tư trước khi rà giấy phép/công khai theo `D-032`, chủ repo cần tạo repo độc lập `--private` thay cho GitHub fork.

Do `thapld/Toonflow-app` là repo công khai (`D-035`), `README.md` và tài liệu công khai không được trỏ tới repo riêng tư (không công khai) như một liên kết công khai có sẵn, và không được commit cookie, mật khẩu hay API key vào lịch sử git.
