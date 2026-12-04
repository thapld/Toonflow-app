# Phim truyện tranh AI (AI Comic Drama)

Loạt phim truyện tranh dài kỳ tạo **hình ảnh liên tục** bằng mô hình video: nhân vật thật sự chuyển động, có diễn xuất, và xuyên suốt các cú máy vẫn là cùng một gương mặt. Bộ khung của câu chuyện là một quy tắc liên tục ép nhân vật phải đưa ra lựa chọn.

## 1. Phù hợp / Không phù hợp

- Phù hợp: phong cách phi tả thực như anime, hoạt hình Trung Hoa, manga Nhật Bản, tạo hình ảnh liên tục bằng mô hình video; loạt phim dài kỳ từ 60 tập trở lên, mỗi tập 60–120 giây; cũng làm trailer và clip cắt ngắn. Trong câu chuyện có một quy tắc liên tục ép nhân vật phải lựa chọn (quy tắc thế giới, hoán đổi thân phận, cơ chế nghề nghiệp, cơ chế quan hệ).
- Không phù hợp: phim ngắn người thật tả thực hoặc AI giả người thật → `portraitDrama.md` (từ 5 phút mỗi tập trở lên → `landscapeDrama.md`); quay người thật hoặc ghép mặt người thật → không làm theo tệp này; ảnh tĩnh kết hợp đẩy kéo ống kính, hiệu ứng động cục bộ → `motionComic.md`; phim thương hiệu hoặc phim quảng bá đơn lẻ → `promotionalVideos/`.
- **Tiêu chí phán đoán một câu: Phong cách hình ảnh có phải là anime, hoạt hình hoặc truyện tranh phi tả thực không?** Có thì làm theo tệp này; nếu là người thật tả thực hoặc giả người thật thì quay về `portraitDrama.md`.
- Tự kiểm tra thêm một câu cho cốt truyện: Bỏ quy tắc đó đi thì câu chuyện còn lại mấy phần? Bỏ đi mà sụp đổ thì bộ khung mới đứng vững; nếu bỏ đi vẫn chạy được thì bổ sung trước một quy tắc liên tục ép nhân vật phải lựa chọn, không đổi danh mục.

## 2. Câu hỏi bắt buộc trước khi khởi công

Hỏi từng câu một.

1. Phong cách hình ảnh đi theo hướng nào: anime Nhật, hoạt hình Trung Hoa hay 3D kết xuất 2D (cel-shading)? —— Quyết định tuyến tài sản (bản thân phong cách hình ảnh sẽ được khóa bằng một đoạn văn bản ở bước hai của quy trình; nếu muốn tả thực giả người thật, chuyển sang `portraitDrama.md`).
2. Mỗi tập dài bao lâu, tổng cộng bao nhiêu tập? —— Quyết định số đoạn và khối lượng sản xuất.
3. Quy tắc cốt lõi trong câu chuyện là gì, dùng một lần phải trả giá gì? —— Quyết định tập đầu tiên có đứng vững được hay không.
4. Lồng tiếng xuất ra bằng cách nào: âm thanh gốc của mô hình, hay TTS bên ngoài hoặc người thật lồng tiếng? —— Quyết định cách viết cú máy khớp khẩu hình.

Nếu không trả lời được thì chốt theo giá trị thận trọng: 90 giây, làm thử 12 tập trước, âm thanh gốc (phong cách hình ảnh chốt ở bước hai của quy trình, không chốt tại đây), nói rõ có thể thay đổi; nếu không hỏi ra được quy tắc cốt lõi, đưa ra hai cơ chế khác nhau để người dùng chọn.

## 3. Quy cách

| Hạng mục | Giá trị khởi điểm | Ghi chú |
|---|---|---|
| Thời lượng mỗi tập | 60–120 giây | Thời lượng mỗi tập phim ngắn AI cơ bản đã cố định ở mức 1–2 phút |
| Số tập | 60–100 tập | Mùa đầu làm thử 12–20 tập trước rồi mới quyết định có làm trọn mùa hay không |
| Số đoạn | Thời lượng mỗi tập ÷ giới hạn một lần của mô hình đã chọn, làm tròn lên | Số đoạn quyết định số lần trôi lệch xuyên đoạn, không chỉ là ngân sách |

## 4. Cấu trúc

Tập 90 giây:

| Phần | Thời lượng | Tỷ lệ | Phần này phải hoàn thành điều gì |
|---|---|---|---|
| Quy tắc lộ diện | 0–3 giây | 0–3,3% | Một điểm bất thường: quy tắc phát huy tác dụng lần đầu, không giải thích thuật ngữ |
| Tình thế và cái giá | 3–15 giây | 3,3–16,7% | Vì sao nhân vật chính không thể sống theo cách bình thường; không dùng quy tắc thì phải trả giá gì |
| Thắng ván nhỏ đầu tiên | 15–45 giây | 16,7–50% | Quy tắc một tay trao cơ hội, một tay gây rắc rối; nhân vật chính dùng nó để giành lấy một thứ |
| Quy tắc phản đòn | 45–70 giây | 50–77,8% | Cái giá giáng xuống: thắng ván này thì mất thứ khác |
| Đối thủ ra đòn lại | 70–90 giây | 77,8–100% | Đối thủ phản công hợp lý, để lại một câu hỏi bắt buộc phải trả lời |

Bản 60 giây: 0–2 / 2–10 / 10–30 / 30–47 / 47–60 giây; bản 120 giây: 0–4 / 4–20 / 20–60 / 60–93 / 93–120 giây.

Đường cong quy tắc: Tập 1–3 mới lạ (trao cơ hội) → Tập 4–10 kiểm chứng (có thể lặp lại) → Tập 11–20 phán đoán sai (tưởng là món hời) → Tập 21–40 trả giá (bắt đầu đòi nợ) → Sau tập 40 ranh giới (bị viết lại hoặc trả cái giá tối hậu). Khi cùng một quy tắc quay lại lần thứ hai, phải khiến khán giả hiểu lại lần thứ nhất theo một nghĩa khác.

Ba ràng buộc cứng: mỗi tập phải có ít nhất một biến chuyển mới của quy tắc (cách dùng mới, cái giá mới, ranh giới mới), được nhìn thấy qua hình ảnh chứ không giải thích khái niệm bằng phụ đề; mỗi cú máy dài 4–8 giây và bên trong cú máy có điểm khởi đầu và kết thúc của hành động, không phải "ảnh tĩnh phập phồng thở"; đánh đấm và kỹ xảo phải có phản ứng vật lý.

## 5. Danh mục tài sản

| Loại | Số lượng | Bắt buộc làm bảng | Ghi chú |
|---|---|---|---|
| Nhân vật chính | 1 | Có | Bốn góc nhìn + hai ảnh cận cảnh không biểu cảm / mỉm cười |
| Đối thủ | 1 | Có | Đặt cạnh nhân vật chính để soi đường nét, phối màu, hình khối |
| Nhân vật phụ thường trực | 2–3 | Có | Khán giả phim truyện tranh nhận diện nhân vật qua mảng màu, phối màu không được trùng nhau |
| Bản gốc bối cảnh | 4–6 | Có | Mỗi địa điểm một bản |
| Đạo cụ quy tắc | 2–4 | Có | Huy hiệu, vật chứa, giao diện, tín vật; quy tắc phải được nhìn thấy thông qua nó |
| Biến thể trang phục / vết thương | Theo tập | Không | Sửa từ trạng thái ngay trước đó, trạng thái mới đặt tên riêng |

Toàn bộ hình ảnh do tạo sinh hoàn thành; một gương mặt chỉ giữ một nguồn danh tính duy nhất.

## 6. Triệu gọi phương pháp luận

Các tệp dưới đây đều nằm trong `references/methods/`.

| Giai đoạn | Đọc | Cách dùng cho danh mục này |
|---|---|---|
| S1 | [Phát triển câu chuyện và kịch tác](../../methods/storyDevelopment.md) mục 1, 2 hoặc 3 (ý tưởng đọc 2, tiểu thuyết đọc 3), 4, 8, 10, 11, 12; [Quy tắc cấu trúc / Kịch bản](../../methods/formatRules/script.md) | Viết quy tắc thành một câu có thể thực thi trước, rồi xếp đề cương tập theo thẻ 1 / thẻ 2; tập đầu viết theo "bốn việc" ở mục 10; mỗi tập chỉ thay đổi một chỗ của quy tắc |
| S2–S3 | [Thiết kế tài sản](../../methods/assetDesign.md) mục 1 đến 7 | Lọc nhân vật theo độ phân tách mảng màu, lọc bối cảnh theo số lần tái sử dụng; bốn bảng mẫu (nhân vật chính, đối thủ, bối cảnh chính, đạo cụ quy tắc) phải qua kiểm thử trước |
| S4 | [Phân đoạn và lắp ghép](../../methods/segmentationAndAssembly.md) mục 2 đến 10; [Thiết kế cú máy](../../methods/shotDesign.md); [Diễn xuất và chuyển động](../../methods/actingAndMovement.md) mục 10, 11; [Ánh sáng và màu sắc](../../methods/lightingAndColor.md) mục 4; [Âm thanh](../../methods/sound.md) mục 5 | Một đoạn chứa 3–5 cú máy; tách riêng cú máy đối thoại, cú máy đánh đấm và cú máy cảnh trống; cảnh đánh đấm phải viết đủ năm nhịp tiếp xúc và lực va chạm |
| S5 | [Phân đoạn và lắp ghép](../../methods/segmentationAndAssembly.md) mục 9; [Sinh tạo và chỉnh sửa](../../methods/generationAndRevision.md) | Làm trọn vẹn tập 1 trước; lỗi thì sửa câu từ trước |
| S6 | [Âm thanh](../../methods/sound.md) mục 9 | Khi lồng tiếng ngoài thì thu âm trước khi làm khẩu hình; gắn hiệu ứng âm thanh vào điểm kích hoạt quy tắc |

Danh mục này không dùng tới: Kịch bản và lời dẫn.

## 7. Quy trình sản xuất

| Giai đoạn | Danh mục này làm gì | Đầu ra |
|---|---|---|
| S0 | Chốt thời lượng mỗi tập, số tập và số đoạn | Bảng quy cách |
| S1 | Thẻ quy tắc → đề cương 12 tập → kịch bản tập đầu | Thẻ quy tắc + đề cương tập + kịch bản tập đầu |
| S2 | Kiểm kê nhân vật, bối cảnh, đạo cụ quy tắc | Bảng tài sản |
| S3 | Làm trước và kiểm thử bốn bảng mẫu cốt lõi | Tài sản đã phê duyệt |
| S4 | Xuất trước phân cảnh cả tập (số giây từng cú máy, mỗi cú máy 4–8 giây), kiểm tổng thời lượng, rồi gom vào từng đoạn để viết prompt từng đoạn; cú máy đối thoại tách thành đoạn riêng, không ấn định số đoạn trước rồi chia đều; sau khi gom đoạn quay lại bảng tài sản, sửa dòng "Chờ chốt sau khi chia đoạn" của nhân vật từng tập theo đúng số đoạn thực tế | Phân cảnh cả tập + prompt từng tập |
| S5 | Chạy thông suốt trọn vẹn tập 1 rồi mới làm hàng loạt | Đoạn video đã phê duyệt |
| S6 | Lồng tiếng, hiệu ứng âm thanh, phụ đề | Bản trộn âm |
| S7 | Nghiệm thu theo Mục 8 | Thành phẩm + danh sách tài sản, danh sách tập, prompt và các đoạn video |

## 8. Danh sách kiểm tra nghiệm thu

- [ ] Mỗi tập 60–120 giây; số đoạn khớp với Mục 3; mỗi đoạn 3–5 cú máy, mỗi cú máy 4–8 giây
- [ ] Nhân vật chính nhận ra được là cùng một người dưới các động tác, cỡ cảnh và địa điểm khác nhau (có lưu biên bản kiểm thử)
- [ ] Mỗi tập có ít nhất một biến chuyển mới của quy tắc, nhìn thấy được qua hình ảnh
- [ ] Đánh đấm và kỹ xảo có phản ứng vật lý, không lấp liếm bằng chuyển động chậm
- [ ] Khẩu hình ở cú máy đối thoại khớp với tiếng
- [ ] Liên tục xuyên tập: ít nhất ba hạng mục trong trang phục, vết thương, trạng thái đạo cụ và cái giá quy tắc phải khớp nhau

## 9. Lỗi thường gặp và cách sửa

| Triệu chứng | Nguyên nhân | Cách sửa |
|---|---|---|
| Dùng ảnh phập phồng thở nhẹ giả làm phim truyện tranh động | Dùng cách làm motion comic cho phim truyện tranh AI | Trong cú máy phải có khởi đầu, kết thúc và kết quả hành động, hoặc chuyển sang `motionComic.md` |
| Thiết lập thế giới dựa vào phụ đề | Chưa biến quy tắc thành sự kiện nhìn thấy được | Khiến quy tắc làm nhân vật không vào được, không giấu được, đứng nhầm phe hoặc mất tài nguyên |
| Tập nào cũng lặp lại một điểm sướng | Quy tắc không nâng cấp | Chuyển giai đoạn theo đường cong quy tắc |
| Nhồi 12 cú máy vào 30 giây | Viết prompt theo tư duy dựng phim | Cắt xuống 3–5 cú máy, điểm cắt ghi bằng số giây tuyệt đối |
| Âm thanh và hình ảnh lệch nhịp | Xuất hình trước rồi mới lồng tiếng | Chốt thời lượng lồng tiếng trước, rồi viết trục thời gian hành động theo nhịp giọng nói |
| Kỳ vọng nổ lớn quá cao | Nguồn cung nhiều, tỷ lệ bùng nổ thấp | Làm thử 12–20 tập trước, dùng số liệu để quyết định có sản xuất trọn mùa không |
| Cái giá của quy tắc chỉ nói mà không diễn | Cái giá không có hình ảnh | Đưa cái giá xuống một hành vi nhìn thấy được: cô ấy không gọi nổi tên người quen, nhận nhầm người |
| Cùng một nhân vật nhưng giữa hai tập đổi màu tóc | Tạo lại biến thể từ bản gốc | Sửa từ trạng thái đã phê duyệt của tập ngay trước đó |
| Đánh đấm trông như đang chiếu chậm | Không viết tiếp xúc và phản lực | Viết năm nhịp tiếp xúc và lực va chạm, toàn bộ theo thời gian thực, chỉ làm chậm ngay khoảnh khắc va chạm |

## 10. Ví dụ minh họa

Ví dụ chỉ minh họa cách dùng, không phải khuôn mẫu; nội dung dự án viết theo thực tế.

- Nhu cầu: "Muốn làm một bộ phim truyện tranh AI phong cách cổ trang, nữ chính có năng lực đặc biệt nhưng dùng một lần phải trả giá."
- Chốt giá trị: hoạt hình phong cách cổ trang, 90 giây, làm thử 12 tập trước, âm thanh gốc; giới hạn một lần tạo sinh tính theo 15 giây → một tập 6 đoạn.
- Thẻ quy tắc: chạm vào một đồ vật sẽ nghe được câu nói cuối cùng của chủ nhân trước đó; cái giá là mỗi lần nghe sẽ quên đi một đoạn ký ức của bản thân; ranh giới giữ đến sau tập 40 mới hé lộ.

| Thời gian | Phần | Hình ảnh và âm thanh |
|---|---|---|
| 0–3 giây | Quy tắc lộ diện | Học trò tiệm cầm đồ Tiểu Hòa chạm tay vào một chiếc khóa đồng, bên tai vang lên giọng một người phụ nữ "Đừng mở cửa", ngón tay cô khựng lại |
| 3–15 giây | Tình thế và cái giá | Ông chủ bắt cô trong ba ngày phải định giá xong một lô cổ vật không rõ lai lịch, nếu không tiệm cầm đồ sẽ bị gán cho tiền trang; không dùng năng lực thì không nhìn ra thật giả, dùng một lần là quên một đoạn——cô đã không còn nhớ khuôn mặt mẹ mình |
| 15–45 giây | Thắng ván nhỏ đầu tiên | Cô chạm tay phát hiện một món đồ giả, vạch trần người của tiền trang ngay trước đám đông, lấy lại khế đất tiệm cầm đồ |
| 45–70 giây | Quy tắc phản đòn | Cô quên mất dáng vẻ ông chủ trông thế nào, đưa nhầm khế đất cho tay chân của tiền trang giả dạng ông chủ |
| 70–90 giây | Đối thủ ra đòn lại | Thiếu đông gia tiền trang cầm khế đất bước vào, trên tay cũng có một chiếc khóa đồng giống hệt——liệu hắn có nghe được không? |

Trục thời gian hành động và vật lý của cú máy quy tắc lộ diện (trích):

```text
【Trục thời gian hành động】Cảnh quay 1 — (0.0–4.0 giây) Khóa vị trí máy quay và bố cục, đặc tả bàn tay phải của Tiểu Hòa và chiếc khóa đồng. 0.5 giây đầu ngón tay cô chạm vào mặt khóa; 1.0 giây ngoài khung hình có giọng nữ thì thầm: "Đừng mở cửa."; 1.6 giây ngón tay cô dừng lại, đốt ngón tay trắng bệch; 2.8 giây cô từ từ rụt tay lại nửa tấc, chiếc khóa đồng vẫn nằm nguyên tại chỗ. Cắt cứng tại 4.0 giây.
【Vật lý】Trên bề mặt khóa đồng có một lớp gỉ xanh mỏng, chỗ đầu ngón tay ấn xuống để lại một vệt sáng; thân khóa nặng, lúc cô rụt tay chiếc khóa không hề lay động.
【Lời thoại】Giọng nữ ngoài khung hình (1.0–1.6 giây): "Đừng mở cửa." Trong khung hình không có ai nói, môi Tiểu Hòa khép chặt.
```

Chỗ dễ sai nhất: dùng phụ đề giải thích những khái niệm như "Thuật đọc vật". Để khán giả nhìn thấy cô chạm vào khóa, nghe thấy giọng nói, tay khựng lại sẽ rõ ràng hơn mọi dòng phụ đề.
