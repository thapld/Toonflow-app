# Cắt dựng bắt nhịp (Montage giật nhịp)

Hai tiêu chí đánh giá: **tắt tiếng xem hình, điểm cắt vẫn như giẫm đúng lên nhịp trống; bật tiếng lên, từng cú đánh đều khớp với chuyển động trong hình.** Chỉ đạt một vế thì chỉ là "video có lồng nhạc". Đây là một bài toán cộng trừ nhân chia: số phách, số cú máy, lượng tư liệu mà không khớp nhau thì có muốn dựng cũng không dựng nổi. Tính toán trước, rồi mới cắt.

## 1. Phù hợp / Không phù hợp

- Phù hợp: đã có sẵn một lô tư liệu, hoặc cần sinh tạo một lô tư liệu, ghép với một bản nhạc tiết tấu mạnh để cắt theo phách. Bản ngắn 30 giây, bản dài 90 giây; video tổng hợp (highlight), du lịch (travel vlog), flash sản phẩm, cắt dựng nhân vật đều tính vào đây.
- Không phù hợp: có tuyến tự sự, cần giới thiệu nhân vật và nhân quả → `trailer.md`; cả bài hát cần khớp khẩu hình → `musicVideo.md`; thuần dàn trang chữ → `lyricVideo.md`; chế tác lại (fan edit) từ tư liệu game hoặc anime → `gamingAndAnime/fanEdit.md`.
- **Có nhạc trước, có phim sau.** Đảo ngược thứ tự thì điểm cắt mãi mãi rơi vào khe giữa các phách. Nếu chỉ cắt dựng hoàn toàn không cần sinh tạo, làm theo ranh giới nêu ở mục 1 của `sopRouting.md`.

## 2. Câu hỏi bắt buộc trước khi khởi công

Hỏi từng câu một.

1. **Đã chốt nhạc chưa?**——Chưa chốt thì chọn nhạc trước, đo tốc độ (BPM) và vị trí phách đầu tiên.
2. Tư liệu lấy từ đâu: trong tay đã có sẵn bao nhiêu phút, dùng được mấy phần, hay cần sinh tạo?——Quyết định được phép cắt dày đến mức nào.
3. Muốn kiểu "mỗi phách cắt một lần" hay "mỗi 4 phách cắt một lần"?
4. Làm bản ngắn 30 giây, hay bản dài 90 giây?

Nếu chưa trả lời được thì chốt phương án an toàn: bản ngắn 30 giây, đoạn chính cắt mỗi 2 phách một lần, đồng thời nói rõ có thể điều chỉnh lại.

## 3. Quy cách

| Hạng mục | Bản ngắn | Bản dài |
|---|---|---|
| Thời lượng | 30 giây | 90 giây |
| Độ chính xác điểm cắt | Sai số đo thực tế ≤ 1 khung hình | ≤ 1 khung hình |
| Cú máy đơn lẻ | Đoạn nhẹ 4 phách/cú, đoạn mạnh 1–2 phách/cú; đoạn tăng tốc có thể xuống nửa phách | Như bên trái |
| Xung kích toàn khung hình | Chớp trắng, rung màn hình, khung âm bản toàn phim ≤ 3 chỗ, khoảng cách kề nhau ≥ 16 phách | Như bên trái |
| Âm lượng | Đỉnh âm không bị rè vỡ (clipping) | Như bên trái |

## 4. Cấu trúc

| Đoạn | Bản ngắn | Bản dài | Tỷ lệ | Đoạn này cần hoàn thành điều gì |
|---|---|---|---|---|
| Cú đánh đầu tiên | 0–3 giây | 0–9 giây | 0–10% | Khung hình gắt nhất toàn phim hoặc cắt cứng không báo trước, điểm nhấn rơi trong 2 giây đầu |
| Thiết lập | 3–9 giây | 9–27 giây | 10–30% | Cắt mỗi 2 phách hoặc 4 phách, giới thiệu xong "trong phim có gì" |
| Đoạn chính | 9–21 giây | 27–63 giây | 30–70% | Cắt mỗi 1–2 phách, cảm xúc căng nhất, mật độ hình ảnh dày nhất |
| Tăng tốc | 21–27 giây | 63–81 giây | 70–90% | Đẩy dồn theo bậc thang nửa phách, một phần tư phách |
| Kết thúc | 27–30 giây | 81–90 giây | 90–100% | Cú đánh cuối + đóng băng 0.5–1 giây, không làm mờ dần (fade out) |

**Tính lượng tư liệu trước**: số cú máy = tổng số phách ÷ số phách mỗi cú máy (ví dụ: 32 ô nhịp × 4 phách ÷ 2 phách = 64 cú máy); tư liệu dùng được ≥ số cú máy × 3 (chọn 1 trong 3 là mức tối thiểu để lọc ra được cú máy tốt); thiếu tư liệu thì đổi sang "mỗi 4 phách cắt một lần", không dùng tua tốc độ và rút khung hình để chắp vá gượng ép.

Ba ràng buộc cứng: ranh giới mỗi cú máy phải rơi đúng vào phách nguyên; sau đoạn chính phải chừa 4–8 phách đoạn nhẹ để tạo khoảng hở cho cú đánh tiếp theo; cùng một động tác không xuất hiện hai lần, cùng một khung hình không dùng lặp lại.

## 5. Danh mục tài sản

| Tài sản | Có cần không | Tiêu chuẩn đạt |
|---|---|---|
| Âm nhạc | Bắt buộc | Bảng cấu trúc: tốc độ (BPM), thời điểm phách đầu, ranh giới các đoạn, cú đánh mạnh nhất ở phách thứ mấy |
| Kho tư liệu | Bắt buộc | Gắn thẻ theo động tác, cỡ cảnh, độ sáng, màu sắc; cùng một động tác có ít nhất ba lựa chọn dự phòng |
| Bảng điểm phách | Bắt buộc | Số thứ tự phách vào của từng cú máy (không tính bằng giây), một bảng xuyên suốt toàn phim——quyết định có dựng lại được hay không |
| Danh sách hiệu ứng âm thanh | Bắt buộc | Chuyển cảnh, va đập (impact), tiếng vút (whoosh); chỉ đóng đinh vào các động tác đặc thù của hình ảnh |
| Thẻ chữ | Theo nhu cầu | Thống nhất cỡ chữ, vị trí, cách xuất hiện trên toàn phim |
| Tài sản chủ thể | Chỉ cần khi sinh tạo tư liệu | Cùng một chủ thể xuất hiện lặp đi lặp lại mới lập bảng |

Khi sinh tạo tư liệu, một clip chỉ sinh tạo một động tác hoặc một cảnh, việc cắt ghép thực hiện ở hậu kỳ theo bảng điểm phách; các lát cắt ngắn 1–4 phách là việc của dựng phim, không phải của khâu sinh tạo.

## 6. Triệu gọi phương pháp luận

Các tệp dưới đây đều nằm trong `references/methods/`.

| Giai đoạn | Đọc | Cách dùng cho danh mục này |
|---|---|---|
| S1 | — | Không viết bảng phân cảnh, viết bảng điểm phách: cắt ở phách thứ mấy, cắt sang cái gì |
| S2–S3 | [Thiết kế tài sản](../../methods/assetDesign.md) 1 | Thứ chỉ xuất hiện một lần không lập tài sản; chỉ làm bảng cho cùng một chủ thể nằm trong tư liệu sinh tạo |
| S4 | [Thiết kế cú máy](../../methods/shotDesign.md) 2, 4, 7; [Diễn xuất và Chuyển động](../../methods/actingAndMovement.md) 10; [Ánh sáng và màu sắc](../../methods/lightingAndColor.md) 7; [Cách viết prompt](../../methods/promptWriting.md) 2 | Mỗi đoạn tư liệu có một điểm mở và kết thúc động tác rõ ràng để dễ bắt nhịp; cú máy bổ sung sao chép đúng nhiệt độ màu, độ sáng và chất cảm của tư liệu sẵn có; "mỗi phách một động tác" là bước tiến của nội dung, không phải rung lắc cả khung hình |
| S5 | [Sinh tạo và chỉnh sửa](../../methods/generationAndRevision.md) 1 | Sinh tạo bổ sung tư liệu theo động tác: một động tác ba đoạn, các cỡ cảnh khác nhau |
| S6 | [Âm thanh](../../methods/sound.md) 3 | Hiệu ứng âm thanh đóng đinh vào động tác trên hình, không đóng vào tiếng trống; đoạn trống dày thì giảm một nửa hiệu ứng âm thanh |

Danh mục này không dùng tới: Phát triển câu chuyện và kịch tác, tính liên tục xuyên suốt giữa các clip của Phân đoạn và lắp ghép.

## 7. Quy trình sản xuất

| Giai đoạn | Danh mục này làm gì | Đầu ra |
|---|---|---|
| S0 | Chốt nhạc; đo tốc độ và ranh giới các đoạn | Bảng cấu trúc âm nhạc |
| S1 | Bảng điểm phách | Bảng điểm phách |
| S2 | Kiểm kê kho tư liệu và gắn thẻ; tính xem tư liệu có đủ không | Bảng tư liệu + Phần thiếu hụt |
| S3 | Khi cần sinh tạo, làm bảng chủ thể | Tài sản đã phê duyệt |
| S4 | Prompt cho cú máy bổ sung hoặc tư liệu sinh tạo | Prompt tư liệu |
| S5 | Bù tư liệu → cắt dựng theo bảng điểm phách | Bản dựng thô |
| S6 | Hiệu ứng âm thanh, thẻ chữ, độ lớn âm thanh (loudness) | Thành phẩm |
| S7 | Danh sách kiểm tra Mục 8; kiểm tra ngược điểm cắt từ thành phẩm | Bản ngắn + Bản dài |

## 8. Danh sách kiểm tra nghiệm thu

- [ ] Đo đúng tốc độ (BPM), không bị nhầm thành một nửa hoặc gấp đôi
- [ ] Ranh giới mọi cú máy rơi đúng phách nguyên, đoạn tăng tốc thu gọn theo bậc thang
- [ ] Kiểm tra ngược điểm cắt từ thành phẩm, sai số ≤ 1 khung hình
- [ ] Cú đánh đầu tiên rơi trong vòng 2 giây đầu
- [ ] Xung kích toàn khung hình ≤ 3 chỗ, khoảng cách ≥ 16 phách
- [ ] Không có chuỗi nào dài hơn 8 phách liên tục giữ cùng một cường độ
- [ ] Không lặp lại cùng một khung hình, không xuất hiện hai lần cùng một động tác
- [ ] Thời lượng và tỷ lệ năm đoạn đúng theo bảng
- [ ] Cú máy bổ sung đồng nhất nhiệt độ màu và độ sáng với tư liệu gốc

## 9. Lỗi thường gặp và cách sửa

| Triệu chứng | Nguyên nhân | Cách sửa |
|---|---|---|
| Điểm cắt toàn rơi vào khe giữa phách | Cắt hình trước rồi mới ghép nhạc | Làm lại: đo điểm phách trước, viết điểm cắt thành số phách |
| Xem như bị giật rung | Nhịp trống nào cũng nhét xung kích | Chỉ giữ lại 2–3 cú đánh mạnh nhất, phần còn lại giao cho điểm cắt |
| Kéo dài bằng cách chỉnh tốc độ | Thiếu tư liệu | Đổi sang "cắt mỗi 4 phách", hoặc cắt bỏ bớt đoạn |
| Chỉ có nhanh, không có nhịp thở | Không có đoạn nhẹ | Chừa 4–8 phách đoạn nhẹ sau đoạn chính |
| Cả phim chỉ có một cỡ cảnh | Tư liệu đơn điệu | Luân phiên theo toàn cảnh, trung cảnh, cận cảnh |
| Đo tốc độ bị giảm một nửa | Phần mềm nhận diện 120 BPM thành 60 BPM | Đối chiếu phủ từng phách theo tiếng trống thực tế, lấy tiếng trống thật làm chuẩn |
| Đoạn tăng tốc không nhìn rõ hình gì | Dùng toàn cảnh cho cú máy nửa phách | Từ nửa phách trở xuống chỉ dùng cận cảnh và đặc tả |

## 10. Ví dụ minh họa

Ví dụ chỉ minh họa cách dùng, không phải khuôn mẫu; nội dung dự án viết theo thực tế.

- Yêu cầu: "Tôi có 40 phút tư liệu quay du lịch, muốn cắt thành một bản giật nhịp 30 giây."
- Chốt thông số: tốc độ 120 BPM (mỗi giây 2 phách), 30 giây tổng cộng 60 phách; tư liệu toàn bộ tự quay.
- Một câu tóm tắt: tắt tiếng đi, các điểm cắt vẫn như đang giẫm đúng lên mặt trống.

Bảng điểm phách (đầu ra của S1):

| Đoạn | Thời gian | Số phách | Cách cắt | Số cú máy |
|---|---|---|---|---|
| Cú đánh đầu tiên | 0–3 giây | 1–6 | Phách 1 cắt cứng vào đúng khung hình nhảy vách đá chạm mặt nước | 1 |
| Thiết lập | 3–9 giây | 7–18 | Cắt mỗi 4 phách: biển, phố, con người | 3 |
| Đoạn chính | 9–21 giây | 19–42 | Cắt mỗi 2 phách, phách mạnh đặt cú nhảy, hất tóc | 12 |
| Tăng tốc | 21–27 giây | 43–54 | 4 phách đầu cắt mỗi phách, 8 phách sau cắt mỗi nửa phách | 4 + 16 |
| Kết thúc | 27–30 giây | 55–60 | Phách 55 cú đánh cuối, đóng băng 1 giây | 1 |

Lượng tư liệu: khoảng 37 cú máy, cần tối thiểu 111 đoạn tư liệu dùng được; 40 phút tư liệu gốc là đủ, gắn thẻ theo động tác rồi chọn lọc.

Chỗ dễ sai nhất: dùng toàn cảnh cho các cú máy nửa phách ở đoạn tăng tốc, trong nửa giây chẳng nhìn rõ được gì. Từ nửa phách trở xuống chỉ đặt cận cảnh và đặc tả.
