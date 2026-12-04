# Nguồn gốc phiên bản cũ và ánh xạ di chuyển hiện tại

Nguồn cố định là [Toonflow-app v1.1.8](https://github.com/HBAI-Ltd/Toonflow-app/tree/cd3e7c4e83963bea255be2e621eb78d2cd1c2188), đã đối chiếu commit giải tham chiếu của thẻ tag `cd3e7c4e83963bea255be2e621eb78d2cd1c2188`. Tất cả đường dẫn dưới đây đều tương đối với commit này, không trích dẫn phiên bản sau đó để mạo danh quy trình phiên bản cũ. Khi thực thi tác vụ không cần mỗi lần lên mạng đọc các nguồn này, kỹ năng này đã chắt lọc đầy đủ phương pháp cần thiết.

## Nguồn quy trình con

| File reference của kỹ năng này | Tệp nguồn v1.1.8 |
| --- | --- |
| projectSetup | `data/skills/script_agent_decision.md`; `src/routes/project/addProject.ts` |
| sourceEvents | `src/routes/novel/event/generateEvents.ts`; `src/utils/cleanNovel.ts`; prompt sự kiện chương trong `src/lib/initDB.ts` |
| storySkeleton | `data/skills/script_execution_skeleton.md`; `data/skills/script_agent_supervision.md` |
| adaptationStrategy | `data/skills/script_execution_adaptation.md`; `data/skills/script_agent_supervision.md` |
| episodeScript | `data/skills/script_execution_script.md`; `src/agents/scriptAgent/index.ts` |
| baseAssets | `src/routes/script/extractAssets.ts`; prompt trích xuất tài sản trong `src/lib/initDB.ts`, `src/lib/fixDB.ts` |
| generateAssets | `src/routes/assetsGenerate/polishAssetsPrompt.ts`, `generateAssets.ts`; `data/skills/art_skills/{style}/art_prompt/art_character.md`, `art_scene.md`, `art_prop.md`; `data/skills/production_execution_generate_assets.md`; `src/routes/production/assets/batchGenerateAssetsImage.ts` |
| directorPlan | `data/skills/production_execution_director_plan.md` |
| deriveAssets | `data/skills/production_execution_derive_assets.md` |
| storyboardTable | `data/skills/production_execution_storyboard_table.md`; `data/skills/production_agent_supervision.md` |
| storyboardPanel | `data/skills/production_execution_storyboard_panel.md`; `data/skills/production_skills/storyboard_prompt_techniques.md` |
| storyboardImages | `data/skills/production_execution_storyboard_gen.md`; `src/routes/production/storyboard/batchGenerateImage.ts` |
| videoProduction | `src/routes/production/workbench/generateVideoPrompt.ts`, `generateVideo.ts`, `batchGenerateVideo.ts`, `selectVideo.ts`; prompt mô hình/chế độ trong `data/modelPrompt/video/` |

Điểm vào tổng quyết định biên kịch cũ: `data/skills/script_agent_decision.md`. Điểm vào tổng quyết định sản xuất cũ: `data/skills/production_agent_decision.md`. Triển khai chạy thực tế cũ: `src/agents/scriptAgent/`, `src/agents/productionAgent/`.

## Đối chiếu hợp đồng đầu ra theo giai đoạn

Tính nhất quán được đánh giá dựa trên cùng đầu vào đã xác nhận, phạm vi, bảng phân cảnh và chế độ thực sự được hỗ trợ; thứ được kiểm tra là cấu trúc thành phẩm, độ bảo toàn nội dung, số lượng, ánh xạ và trạng thái khả dụng. Mô hình tạo sinh sẽ đưa ra các lựa chọn sáng tạo, ngay cả kỹ năng thực thi cũ cũng nêu rõ phân cảnh không theo đuổi một đáp án duy nhất; không thể cam kết kịch bản, prompt hoặc media tạo lại giống hệt từng chữ từng khung hình.

| Giai đoạn | Thành phẩm hợp lệ của v1.1.8 | Hợp đồng bắt buộc giữ trên canvas hiện tại |
| --- | --- | --- |
| Sự kiện theo chương | Mỗi chương một bản tóm tắt 7 trường, lưu vào `o_novel.event` tương ứng | Canvas kịch bản một chương một dòng: chương, nhân vật, sự kiện cốt lõi, quan hệ tuyến chính, mật độ, số giây, nhãn cảm xúc; chi tiết đính kèm riêng, không được làm thay đổi số dòng tóm tắt |
| Khung truyện | Hạt nhân câu chuyện, vòng cung nhân vật, ba hồi, phân bổ N tập và lược bỏ | Tổng quan đúng N tập, từng tập truy vết được nguồn và lựa chọn giữ/bỏ; số chương không đồng nghĩa số tập |
| Chiến lược chuyển thể | Nguyên tắc, lựa chọn giữ/bỏ và cách thể hiện thế giới quan dựa trên sự kiện và khung truyện | Nội dung chiến lược độc lập, ràng buộc được việc sáng tác tập này ở bước sau, không thay thế bằng tiêu đề hoặc tóm tắt |
| Kịch bản từng tập | Mỗi lần một `scriptItem` hoàn chỉnh, cập nhật kịch bản chính thức theo dự án và tên tập | Mỗi tập một bản văn hoàn chỉnh, nguồn, phạm vi và trạng thái từ tập trước liền mạch; chỉnh sửa cập nhật tại chỗ, không biến thành tập mới |
| Tài sản cơ sở | Thực thể nhân vật/bối cảnh/đạo cụ gắn với kịch bản xuất hiện; trau chuốt prompt để tạo riêng | Thực thể duy nhất trên canvas tài sản, tên/biệt danh, phân loại, mô tả, tập/cảnh xuất hiện, tham chiếu nút thật; danh sách không mạo danh ảnh |
| Kế hoạch đạo diễn | Bảng phân cảnh theo cảnh 6 cột, lưu ý từng cảnh, bảng chuyển cảnh cần thiết | Đầy đủ độ phủ các cảnh, số câu/số chữ lời thoại, cảm xúc 0–10 và tông chủ đạo; không tách shot trước |
| Phái sinh và ảnh | Bản ghi cha-con, mô tả thay đổi, cùng kết quả tạo độc lập | Mỗi biến thể có tài sản cha thật, căn cứ nhu cầu và trạng thái; chỉ ảnh đã chọn dùng mới làm tham chiếu ảnh chính thức, trường hợp một phần/bỏ qua xử lý theo quy tắc bàn giao phái sinh |
| Bảng phân cảnh | Cảnh → Phân đoạn → Shot, tham chiếu cấp phân đoạn, mỗi shot 7 cột, phân đoạn ≤ 15 giây | Đầy đủ sự kiện và lời thoại gốc, đúng thứ tự, thời lượng số cho mỗi shot, tổng thời lượng phân đoạn và tham chiếu thực tế; mặc định 4 chữ/giây cộng khoảng dừng và phần dự phòng, các chuẩn diễn xuất khác phải xác nhận rõ ràng |
| Bảng đa tham chiếu thuần văn bản | Mỗi phân đoạn một bản ghi phân cảnh, track độc lập; mô tả chứa toàn bộ shot con, mặc định không xuất ảnh phân cảnh | Mỗi phân đoạn một đơn vị video, lưu nguyên vẹn số shot gốc, văn bản shot con, lời thoại/SFX và thời lượng phân đoạn; vẫn có tham chiếu tài sản thật, không đồng nghĩa tạo video thuần văn bản không tham chiếu |
| Bảng khung hình đầu và xuất ảnh | Mỗi shot một bản ghi, track độc lập, tạo ảnh khung hình đầu theo từng shot | Mỗi shot một đơn vị video và một ảnh khung hình đầu; số shot gốc và thời lượng đơn shot không đổi. Khung hình cuối chỉ bổ sung khi chế độ thực sự được chọn yêu cầu |
| Prompt/tạo/chọn video | Tạo prompt và video ứng viên theo track, liên kết riêng videoId được chọn dùng vào track | Mỗi đơn vị một prompt thực thi; tách riêng số lượng ứng viên và số lượng chọn dùng; mỗi đơn vị hoàn thành chốt rõ một phiên bản được chọn dùng, ghi lại xuất xứ shot/phân đoạn gốc và tệp thực tế |

Đối chiếu hạch toán số lượng của hai lộ trình: giả sử bảng phân cảnh đã xác nhận có Phân đoạn A (Shot 1 = 4 giây, Shot 2 = 5 giây, Shot 3 = 3 giây, tổng 12 giây) và Phân đoạn B (Shot 4 = 6 giây, Shot 5 = 4 giây, tổng 10 giây), mô hình hỗ trợ các thời lượng này và mỗi đơn vị tạo lần đầu một lượt:

| Thành phẩm | Đa tham chiếu văn bản | Khung hình đầu |
| --- | --- | --- |
| Đối ứng đơn vị sản xuất / track độc lập | 2 đơn vị, lần lượt giữ Shot 1–3 và Shot 4–5 | 5 đơn vị, lần lượt giữ Shot 1 đến Shot 5 |
| Ảnh phân cảnh mặc định | 0 ảnh | 5 ảnh khung hình đầu |
| Prompt video | 2 bản | 5 bản |
| Ứng viên đợt đầu / chọn cuối mỗi đơn vị 1 phiên bản | 2 cái / 2 cái | 5 cái / 5 cái |
| Tổng thời lượng theo kế hoạch | 12 + 10 = 22 giây | 4 + 5 + 3 + 6 + 4 = 22 giây |

Thử lại chỉ tăng thêm ứng viên, không được làm thay đổi sự phụ thuộc của đơn vị sản xuất; khi mô hình không hỗ trợ một thời lượng nào đó phải xác nhận lại phương án trước, không được xóa shot hoặc âm thầm đổi thời lượng để ghép cho khớp số lượng bảng. Sản xuất một phần phải liệt kê riêng khoảng trống, không tính tập hợp con khả dụng là hoàn thành cả bộ hoặc cả tập.

Chuỗi bằng chứng thực tế: `production_execution_storyboard_panel.md:56–75,103–130` định nghĩa đơn vị ghi → `add_flowData_storyboard` trong `src/agents/productionAgent/tools.ts` phát `addStoryboard` → frontend đã đóng gói theo tag `data/web/index.html` chuyển đổi trường rồi gọi `src/routes/production/storyboard/batchAddStoryboardInfo.ts` → nhóm theo `track`, tính tổng `duration` và liên kết `o_videoTrack` → `workbench/getGenerateData.ts` cung cấp cho bàn làm việc theo `track` → `generateVideoPrompt.ts` / `batchGeneratePrompt.ts` tạo prompt theo `track` → `generateVideo.ts` / `batchGenerateVideo.ts` tạo ứng viên cho `track` → `selectVideo.ts` ghi nhận riêng việc chọn dùng.

Các khiếm khuyết chạy thực tế của bản cũ không được coi là yêu cầu tương đương đầu ra: agent bảng điều khiển vẫn gắn thêm chỉ thị XML, nhưng frontend đóng gói không xử lý `storyboardItem` trong callback XML, chuỗi ghi hợp lệ là các công cụ có cấu trúc nêu trên; giao diện video cũ ép kẹp thời lượng vào khoảng của mô hình, trạng thái tạo cũng có sự không nhất quán giữa "Tạo thành công / Đã hoàn thành". Hiện tại bắt buộc phải ghi thực tế rồi đọc lại, xác nhận trước các tham số không tương thích, và phân biệt giữa tạo và chọn dùng. Các hành vi cũ như vẫn phát sinh phái sinh khi thiếu ảnh cha, hoặc lọc bỏ tham chiếu khi thiếu ảnh thay vì lùi về ảnh cha cũng không được kế thừa.

Do đó "nhất quán hợp đồng thành phẩm cốt lõi" không có nghĩa hành vi thao tác giống hệt nhau: kỹ năng này còn bổ sung rõ ba loại lưu trữ canvas, xác nhận theo từng giai đoạn, tính đầy đủ của ảnh cha/tham chiếu và nghiệm thu media, đồng thời giữ lại các điều chỉnh phương pháp nội dung liệt kê ở cuối bài. Khi báo cáo tái hiện nghiêm ngặt, bắt buộc phải liệt kê đồng thời các khác biệt di chuyển này và các khâu chưa thực sự chạy.

## Kiến thức phụ thuộc trước đây được hợp nhất như thế nào

Phiên bản cũ không chỉ dựa vào các bước thực thi. Các nhóm kiến thức dưới đây đã được chuyển thành reference trong gói, các tệp giai đoạn yêu cầu đọc trước khi sáng tác thực tế; thư mục nguồn chỉ dùng để truy vết, khi thực thi không cần cài thêm kỹ năng cũ.

| Kiến thức trong gói | Nội dung thực chất | Nguồn kiến thức cũ |
| --- | --- | --- |
| [scriptCraft](knowledge/scriptCraft.md) | Nhân vật & mâu thuẫn, ba hồi/phân tập, mật độ cảm xúc/thông tin/tình tiết, kỳ vọng & cú lật, lựa chọn chuyển thể, kịch bản diễn được và kiểm duyệt | Phần nội dung kiến thức của `script_execution_skeleton.md`, `script_execution_adaptation.md`, `script_execution_script.md`, `script_agent_supervision.md` |
| [narrativeGenres](knowledge/narrativeGenres.md) | Nhịp beat, nhả thông tin, diễn xuất, cỡ cảnh/chuyển động máy quay, âm thanh và ranh giới áp dụng của 12 thể loại tự sự | `data/skills/story_skills/{genre}/driector_skills/director_planning_narrative.md`, `director_storyboard_table_narrative.md`, 12 × 2 bản |
| [visualStyles](knowledge/visualStyles.md) | Hình thái, phối màu, ánh sáng bóng đổ, chất liệu, bố cục, biểu đạt cảm xúc và thể hiện video của 11 phong cách hình ảnh | `prefix.md`, 3 tài liệu kỹ thuật thị giác trong `driector_skills/` và `art_prompt/art_storyboard_video.md` của từng `data/skills/art_skills/{style}/` |
| [assetDesign](knowledge/assetDesign.md) | Thiết kế có cấu trúc và prompt cho nhân vật/bối cảnh/đạo cụ, giữ danh tính tham chiếu, khác biệt cơ sở/phái sinh và nghiệm thu | `art_prompt/art_character.md`, `art_scene.md`, `art_prop.md` và các bản `_derivative.md` tương ứng của 11 phong cách, kết hợp với `prefix` tương ứng |
| [shotCraft](knowledge/shotCraft.md) | Ngữ pháp góc máy tự sự, tính liên tục không gian/trục nhìn/hành động, tách gộp shot, canh thời lượng thoại, chuyển cảnh và rà soát cụ thể | `data/skills/production_skills/storyboard_table_techniques.md`, kỹ năng thực thi đạo diễn/bảng/bảng điều khiển và `production_agent_supervision.md` |
| [imagePromptCraft](knowledge/imagePromptCraft.md) | Từ vựng cỡ cảnh, ngữ nghĩa khung hình đầu, vị trí đứng/hướng quay mặt/bề mặt phản chiếu, gắn kết tham chiếu, mẫu prompt Seedream và Nanobanana | `data/skills/production_skills/storyboard_prompt_techniques.md`, `production_execution_storyboard_panel.md`, kết hợp kỹ thuật thị giác đã chọn |
| [videoPromptCraft](knowledge/videoPromptCraft.md) | Cấu trúc chuyển động/máy quay/âm thanh/tham chiếu và mẫu mô hình cho chế độ khung hình đầu, đầu-cuối, đa tham chiếu | 4 tài liệu dưới `data/modelPrompt/video/`: khung hình đầu-cuối dùng chung, đa tham chiếu dùng chung, Wan 2.6, Seedance 2, kết hợp `art_storyboard_video.md` của phong cách đã chọn |

Chuỗi nạp thực tế cũng đã được đối chiếu:

1. `src/agents/scriptAgent/index.ts` đọc riêng từng kỹ năng thực thi biên kịch; kiến thức nằm ngay trong phần thân tài liệu thực thi, không chỉ có hướng dẫn công cụ giai đoạn.
2. `createArtSkills` trong `src/agents/productionAgent/index.ts` quét hai thư mục `driector_skills` về thị giác và tự sự dựa trên `artStyle` và `directorManual` của dự án; `useProductionSkills` còn đưa thêm `production_skills` dùng chung vào giai đoạn bảng phân cảnh và bảng điều khiển.
3. `src/routes/assetsGenerate/polishAssetsPrompt.ts` chọn sổ tay cơ sở/phái sinh dựa theo nhân vật/bối cảnh/đạo cụ và việc có tài sản cha hay không; `src/utils/getArtPrompt.ts` ghép `prefix.md` của phong cách với sổ tay đó.
4. Các route prompt video đơn lẻ và hàng loạt chọn mẫu mô hình/chế độ trước, sau đó chèn `getArtPrompt(artStyle, "art_skills", "art_storyboard_video")`, vì vậy prompt video cũng phải kế thừa phong cách mỹ thuật, không chỉ liệt kê lời thoại và thời lượng.

12 thư mục nguồn thể loại gồm `Comedy_humor`, `Coming_of_age`, `Family_warmth`, `Historical_epic`, `Horror_supernatural`, `Hot_blooded_action`, `Mystery_thriller`, `Psychological_drama`, `Scifi_post_apocalypse`, `Sweet_romance_novel`, `Urban_workplace_drama`, `Xianxia_fantasy`.

11 thư mục nguồn mỹ thuật gồm `2D_90s_japanese_anime`, `2D_chinese_guofeng`, `2D_flat_design`, `2D_mature_urban_romance`, `3D_anime_render`, `3D_chinese_traditional`, `3D_clay_stopmotion`, `3D_guofeng_cyber`, `realpeople_ancient_chinese`, `realpeople_modern_city`, `realpeople_urban_modern`. Mỗi phong cách đã đối chiếu `prefix`, 7 tài liệu `art_prompt` và 3 tài liệu kỹ thuật thị giác đạo diễn, tổng cộng 121 bản; hợp nhất theo phương pháp chung và ngoại lệ phong cách, không yêu cầu nạp toàn bộ 121 bản gốc vào mỗi vòng sản xuất.

## Giữ lại và điều chỉnh

- **Giữ nguyên trách nhiệm các giai đoạn.** Sự kiện theo chương → Khung truyện (gồm đề cương từng tập) → Chiến lược chuyển thể → Kịch bản từng tập; khâu sản xuất gồm Kế hoạch đạo diễn → Phân tích phái sinh → Tùy chọn xuất ảnh → Bảng phân cảnh → Hiện thực hóa phân cảnh → Xuất ảnh có điều kiện, cuối cùng nối sang bàn làm việc video.
- **Xác nhận theo từng giai đoạn là yêu cầu của lần di chuyển này.** Bản cũ chỉ tự động giám sát một số giai đoạn, kịch bản có thể tạo liên tục trong im lặng. Ở đây thống nhất thành đưa thành quả lên canvas, đọc lại kiểm tra và người dùng xác nhận; các đầu vào và lô đã được người dùng xác nhận không xác nhận lặp lại.
- **Canvas thống nhất là ánh xạ lưu trữ mới.** Các thao tác ghi vào `planData`, SQLite, XML văn bản kịch bản và bảng phân cảnh có cấu trúc của bản cũ được đổi thành canvas kịch bản / tài sản / sản xuất từng tập. XML bảng phân cảnh chỉ là tàn dư xung đột, không tuyên bố bản thân nó có thể lưu DB đáng tin cậy; không giữ lại giao thức gọi cũ, và cũng không yêu cầu môi trường hiện tại phải tồn tại các subagent cùng tên.
- **Giải quyết xung đột bản cũ bằng trách nhiệm thực thi.** Đạo diễn chỉ làm quy hoạch phân cảnh theo cảnh; phân tích phái sinh đọc kịch bản và tài sản, không ép phụ thuộc vào "dự kiến phái sinh" vốn đã bị kỹ năng thực thi đạo diễn loại bỏ. Bảng phân cảnh lấy theo cấu trúc "Cảnh → Phân đoạn → Bảng 7 cột" của kỹ năng thực thi mới, phần "Nhóm" còn sót trong bảng điều khiển được ánh xạ thành phân đoạn, không bịa thêm cột hướng quay mặt độc lập.
- **Ưu tiên tham chiếu thật.** Chuỗi sản xuất bản cũ không xử lý việc thiếu tài sản cơ sở; kỹ năng này có bước tài sản cơ sở độc lập, có thể quay lại canvas tài sản để bổ sung và xác nhận, không bịa ID tài sản và cũng không ngầm dựng thêm một kho tài sản khác trong từng tập.
- **Giữ nguyên chuẩn quy hoạch phân đoạn 15 giây và ước tính thời lượng mặc định của v1.1.8.** Mặc định kế thừa mức 4 chữ/giây ở tầng thực thi, cùng khoảng dừng và phần dự phòng đầu-cuối ở tầng kiểm duyệt; mức 3/2 chữ/giây trong kỹ thuật chung là tùy chọn cho diễn xuất đã xác nhận, không âm thầm thay đổi độ dài shot và số phân đoạn. Đồng thời tuân theo giới hạn ngắn hơn của mô hình thực tế, nếu không tương thích hoặc thay đổi chuẩn thì xác nhận lại. Các con số như tốc độ nói chỉ là ước tính, không phải cam kết năng lực vận hành.
- **Nội dung đi trước khuôn mẫu thương mại.** Các thiên hướng phim ngắn thương mại cũ như chỉ cho phép màn hình dọc, nhịp trả phí cố định hay mật độ bàn tay vàng không áp dụng cưỡng bức; giữ lại thể loại, khung hình, câu chuyện và ranh giới chuyển thể đã được người dùng xác nhận. Chữ hiển thị trên màn hình ở bản gốc không tự ý sửa thành lồng tiếng thêm mới, đề xuất chuyển cảnh cần thiết phải xác nhận trước.
- **Giữ lại kiến thức, loại bỏ điều khiển thực thi đã mất hiệu lực.** Chỉ thị "không được nạp kỹ năng / không được đọc lại" trong tài liệu cũ xung đột với kho kỹ thuật thực tế được chèn vào và cơ chế đọc theo từng giai đoạn hiện tại, nên không kế thừa các giới hạn lúc chạy này. Kiến thức về hướng quay mặt, trục nhìn trong kỹ thuật góc máy được ánh xạ vào cột mô tả hình ảnh và chuyển động máy quay của bảng 7 cột, không xóa luôn nội dung chuyên môn chỉ vì cột cũ đã bị bỏ.
- **Diễn giải nhịp điệu theo thể loại.** Nhịp nhanh đơn tuyến và điểm nhấn thương mại được giữ lại làm phương pháp cho các dự án phù hợp; tuyến đôi/mảnh ghép của thanh xuân, quần tượng của sử thi, sinh hoạt đời thường của gia đình và khoảng lặng đầy chất thơ của tiên hiệp cũng được giữ lại. Con số là chuẩn kinh nghiệm bản cũ, không thay thế thời lượng lời thoại/hành động thực tế và nhịp điệu đã được người dùng xác nhận.
- **Phân tách kiến thức thiết kế và phạm vi trích xuất tự động theo giai đoạn.** Phương pháp thời tiết/góc máy/hư hại trong sổ tay bối cảnh và phái sinh đạo cụ vẫn có thể dùng cho các thiết kế do người dùng nêu rõ; SOP sản xuất mặc định chỉ tự động trích xuất biến đổi tổng thể của nhân vật và biến đổi thời điểm trong ngày của bối cảnh, không dựa vào đó để xóa bỏ các kiến thức thiết kế khác đang tồn tại.
- **Tách riêng mẫu tài sản dùng chung với khác biệt phong cách.** Bảng bốn góc nhìn (4-view) nhân vật là phương án tư liệu nhận diện thống nhất của kỹ năng này; `3D_guofeng_cyber/art_character.md` cũ thực chất là mẫu siêu cận cảnh khuôn mặt, không tuyên bố mọi nét vẽ cũ đều đã có cùng một bảng bốn góc nhìn. Màu da/chiều cao, yếu tố hiện đại/cổ đại của nhân vật tuân theo danh tính và thế giới quan đã được người dùng xác nhận, không thể bị ví dụ trong một `prefix` nào đó ghi đè.
- **Giữ lại tư liệu bối cảnh bốn hướng của phong cách Quốc phong Cyberpunk.** `art_prompt/art_scene.md:95–117,150–151` và `art_scene_derivative.md:124–129,173–174` của phong cách này yêu cầu thiết lập lưới 2×2 trước/phải/sau/trái từ cùng một điểm tâm, áp dụng cho cả cơ sở và phái sinh; 10 nét vẽ còn lại dùng ảnh bối cảnh đơn. Tỷ lệ thực tế tuân theo mô hình hiện tại, phái sinh kế thừa chiều cao góc nhìn của ảnh cha, không lấy mức cố định 1,6 mét trong tài liệu phái sinh cũ để ghi đè lên ảnh cha từ trên cao; lưới bốn ô chỉ dùng cho tư liệu tài sản, không phải bố cục phân cảnh.
- **Mẫu prompt không đồng nghĩa với giao thức công cụ.** JSON tiếng Anh cho hình ảnh và thẻ tham chiếu kiểu cũ cho video thuộc về mẫu nội dung lịch sử, được chuyển đổi thành prompt nút và tham chiếu media thật hiện tại; không coi các trường mẫu làm cấu hình nút, và không coi số lượng ảnh, thời lượng video hay giả định "không hỗ trợ một động tác nào đó" của bản cũ làm sự thật của mô hình hiện tại.
- **Mô hình do năng lực thực tế quyết định.** Prompt video cũ có các nhánh gắn với mô hình, Wan, Seedance, khung hình đầu-cuối dùng chung và đa tham chiếu, không bắt buộc phải là Seedance; không áp dụng mô hình mặc định của các workflow khác hiện tại vào đây.
- **Không hư cấu năng lực thành phẩm hoàn chỉnh.** README cũ có đề cập xuất ghép nối, nhưng các route sản xuất đã đối chiếu không đủ chứng minh có API dùng chung tương ứng; hiện tại chỉ ghép nối thông qua công cụ thực sự khả dụng, hoặc bàn giao trung thực các phân đoạn theo thứ tự kèm danh sách chi tiết.

## Nguồn hợp đồng thực thi hiện tại

Dưới đây là căn cứ di chuyển của kho lưu trữ hiện tại tại thời điểm tạo kỹ năng này, **không phải tệp v1.1.8**; khi thực thi vẫn lấy schema thời gian thực của công cụ làm chuẩn:

- `packages/tools/canvas/src/runtime.ts`: tham số công cụ canvas, nút và đường nối.
- `apps/web/src/pages/workspace/panels/canvas/useCanvasTools.ts`, `canvasHost.vue`, `components/canvasMenu.vue`: điều phối ngữ cảnh lượt hiện tại, chuyển canvas và thao tác cây tệp.
- `packages/tools/workspace/src/index.ts`: phạm vi công cụ tệp không gian làm việc tích hợp sẵn.
- `packages/nodes/videoGenerationNode/src/index.vue`: truy vấn năng lực mô hình hiện tại thông qua `getConfig` của nút.
- `packages/nodes/textNode/src/index.vue`, `imageNode/src/index.vue`, `imageGenerationNode/src/index.vue`, `videoGenerationNode/src/index.vue`: các hàm công khai và đầu ra của nút.
- `apps/server/src/agent/assets.ts`, `apps/server/src/utils/assets/index.ts`: nhập tài sản toàn cục và đường dẫn không gian làm việc.
- `apps/server/src/agent/skills/index.ts`, `apps/server/src/utils/skills/files.ts`: hợp đồng đọc, tạo mới và chỉnh sửa kỹ năng.

Kỹ năng giữ nguyên thư mục hiện tại và tên trong frontmatter là `v118workflow`, toàn bộ kiến thức đều nằm tại `references/knowledge/` của gói này, không phụ thuộc vào một gói kỹ năng phiên bản cũ nào khác đã cài đặt.
