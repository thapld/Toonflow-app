# Truyện tranh động (Motion Comic)

Video truyện tranh làm bằng **khung hình tĩnh + chuyển động lớp (layer) xác định sẵn**: tiến từng ô truyện, đẩy kéo lia nghiêng, hiệu ứng động cục bộ (chớp mắt, lọn tóc, khẩu hình), lồng tiếng và phụ đề. Chi phí nằm ở khâu "vẽ" và "xếp nhịp", không nằm ở khâu "tạo sinh video".

## 1. Phù hợp / Không phù hợp

- Phù hợp: đã có sẵn truyện tranh, webtoon cuộn dọc hoặc tranh minh họa IP cần chuyển thể thành video; hoặc ngân sách và thời gian không đủ để tạo sinh liên tục. Loạt phim khung dọc dài kỳ mỗi tập 60–90 giây.
- Không phù hợp: cần diễn xuất liên tục, chuyển động biên độ lớn, cú máy dài đánh đấm → `aiComicDrama.md`; quay người thật → không làm theo tệp này; phim thương hiệu, sản phẩm, thành phố đơn lẻ → `promotionalVideos/`.
- **Tiêu chí phán đoán một câu: Trong hình ảnh có quá trình chuyển động liên tục "từ A sang B" không?** Chỉ có thu phóng, dịch chuyển, thị sai giữa các lớp thì làm theo tệp này; có nhân vật hoàn thành trọn một chuỗi động tác liên tục thì chuyển sang `aiComicDrama.md`.

## 2. Câu hỏi bắt buộc trước khi khởi công

Hỏi từng câu một.

1. Nguồn tư liệu hình ảnh lấy từ đâu: đã có sẵn truyện tranh hay tranh minh họa, hay phải vẽ mới? —— Quyết định khối lượng công việc và mốc chuẩn tính nhất quán.
2. Mỗi tập dài bao lâu, tổng cộng bao nhiêu tập? —— Quyết định mật độ chia ô và năng lực sản xuất.
3. Hiệu ứng động làm tới mức nào: động nhẹ (nhịp thở, lọn tóc), động vừa (đẩy kéo + cục bộ), hay tiệm cận hoạt hình? —— Quyết định chi phí và tỷ lệ hỏng.
4. Lồng tiếng xuất ra bằng cách nào: TTS, người thật hay xem nhịp không tiếng trước? —— Quyết định khẩu hình và khoảng ngắt.

Nếu không trả lời được thì chốt theo giá trị thận trọng: vẽ mới, 60 giây, động vừa, TTS, nói rõ có thể thay đổi.

## 3. Quy cách

| Hạng mục | Giá trị khởi điểm | Ghi chú |
|---|---|---|
| Thời lượng mỗi tập | 60–90 giây | 60 giây là mức sàn |
| Ô truyện | Một ô 3–5 giây; tập 60 giây có 12–20 ô, tập 90 giây có 18–30 ô | Số ô = thời lượng mỗi tập ÷ độ dài mỗi ô; bất kỳ ô nào vượt quá 6 giây đều phải có chuyển động máy hoặc lời thoại nâng đỡ |
| Lời thoại | Mỗi tập ≤ 12 câu, mỗi câu một ô | |

## 4. Cấu trúc

Tập 60 giây:

| Phần | Thời lượng | Tỷ lệ | Phần này phải hoàn thành điều gì |
|---|---|---|---|
| Móc khung tĩnh | 0–2 giây | 0–3,3% | Một bức tranh giàu thông tin nhất: nhân vật đang ở ngay hiện trường xung đột, không phải cảnh phong cảnh |
| Đẩy nhịp ba ô | 2–10 giây | 3,3–16,7% | Ba ô ba câu thoại, mỗi ô đổi một thông tin (là ai, muốn gì, bị gì cản lại) |
| Đối thoại và hiệu ứng động | 10–40 giây | 16,7–66,7% | Cứ 3–5 giây có một biến đổi hình ảnh (đổi ô, đẩy kéo, động cục bộ), lời thoại đẩy xung đột đi tiếp |
| Khung tĩnh đảo chiều | 40–52 giây | 66,7–86,7% | Một ô tranh lớn, lật ngược hoàn toàn cách hiểu trước đó |
| Kết tập | 52–60 giây | 86,7–100% | Một câu thoại hoặc một động tác để lại câu hỏi bắt buộc phải trả lời |

Bản 90 giây chia theo cùng tỷ lệ: 0–3 / 3–15 / 15–60 / 60–78 / 78–90 giây.

Cấp độ loạt phim: trong 10 giây đầu tập 1 phải làm khán giả hiểu ngay "đây là quy tắc gì, quan hệ gì"; cứ 5 tập có một lần chốt sổ nhỏ; tập cuối trả lời câu hỏi chính.

Ba ràng buộc cứng: cứ 3–5 giây bắt buộc phải có một lần biến đổi hình ảnh; lời thoại mỗi tập ≤ 12 câu, mỗi câu một ô; cuối tập dừng lại ở một câu nói bỏ lửng hoặc một động tác dở dang.

## 5. Danh mục tài sản

| Loại | Số lượng | Bắt buộc làm bảng | Ghi chú |
|---|---|---|---|
| Thiết kế nhân vật chính | 1 bộ | Có | Ba góc nhìn + 6–9 biểu cảm (vui, giận, buồn, kinh ngạc, ngượng, lạnh lùng, cười, khóc) |
| Thiết kế nhân vật phụ | 2–3 | Có | Phân biệt bằng màu tóc, đường nét, mảng màu trang phục |
| Bối cảnh | 3–5 | Có (tách lớp) | Mỗi bức tách ba lớp tiền cảnh, trung cảnh, hậu cảnh để tạo thị sai và đẩy kéo; khóa cố định một góc nhìn 3/4 |
| Đạo cụ | 2–4 | Tùy cốt truyện | Bằng chứng, tín vật, giao diện điện thoại; phải có thể chuyển động tách rời |
| Tư liệu hiệu ứng động | Theo ô | Không | Chớp mắt, khẩu hình, lọn tóc, mưa tuyết, đốm sáng, mỗi thứ lặp 2–3 khung hình |

**Tách lớp là yêu cầu cứng**: không tách lớp thì chỉ đẩy kéo được cả tấm ảnh, không tạo ra thị sai, khán giả sẽ thấy giống trình chiếu slide thuyết trình. Tạo sinh chỉ dùng cho ảnh tài sản và một số ít cú máy hiệu ứng động cục bộ (mưa, khói, ánh sáng); chuyển động khung hình dựa vào thông số ghép cảnh (compositing), không dựa vào tạo sinh video.

## 6. Triệu gọi phương pháp luận

Các tệp dưới đây đều nằm trong `references/methods/`.

| Giai đoạn | Đọc | Cách dùng cho danh mục này |
|---|---|---|
| S1 | [Phát triển câu chuyện và kịch tác](../../methods/storyDevelopment.md) mục 5, 6, 8, 10; [Quy tắc cấu trúc / Kịch bản](../../methods/formatRules/script.md) mục 5 | Viết "kịch bản chia ô" chứ không phải phân cảnh quay: mỗi ô một câu thoại, một nhiệm vụ hình ảnh; mỗi câu ≤ 38 chữ |
| S2–S3 | [Thiết kế tài sản](../../methods/assetDesign.md) mục 1 đến 7; [Quy tắc cấu trúc / Tài sản](../../methods/formatRules/assets.md) | Bổ sung đủ biểu cảm trước rồi mới khởi công; khi xuất tách lớp phải giữ cùng bố cục và hướng sáng; biến thể sửa từ trạng thái ngay trước đó |
| S4 | [Thiết kế cú máy](../../methods/shotDesign.md) mục 2, 3; [Ánh sáng và màu sắc](../../methods/lightingAndColor.md) mục 6 (đối tượng kiểm soát của 2D) | Mỗi ô ghi rõ thông số hiệu ứng động (độ phóng đại đầu-cuối, độ dịch chuyển, thời lượng, đường cong gia tốc easing, có lặp vòng hay không); chỉ cú máy hiệu ứng động cục bộ mới viết prompt video, mỗi lần một cú máy |
| S5 | [Sinh tạo và chỉnh sửa](../../methods/generationAndRevision.md) | Chỉ dùng cho cú máy hiệu ứng động cục bộ |
| S6 | [Âm thanh](../../methods/sound.md) mục 9 | Chốt bản lồng tiếng trước, rồi mới xếp ô và khớp khẩu hình |

Danh mục này không dùng tới: Phân đoạn và lắp ghép (không tạo sinh liên tục), cơ chế chuyển động trong Diễn xuất và chuyển động.

## 7. Quy trình sản xuất

| Giai đoạn | Danh mục này làm gì | Đầu ra |
|---|---|---|
| S0 | Chốt cấp độ hiệu ứng động và số ô mỗi tập | Bảng quy cách + bảng số ô |
| S1 | Kịch bản chia ô | Bảng ô truyện (số ô, thời lượng, lời thoại, hiệu ứng động) |
| S2 | Kiểm kê tư liệu có sẵn trước, cái nào tái sử dụng được thì không vẽ mới; thiếu biểu cảm thì bổ sung trước | Bảng tài sản + danh sách phần thiếu |
| S3 | Ba góc nhìn nhân vật chính, biểu cảm, 3–5 bối cảnh tách lớp | Tài sản đã phê duyệt |
| S4 | Thông số hiệu ứng động cho từng ô; viết prompt cho số ít cú máy hiệu ứng động cục bộ | Bảng thông số hiệu ứng động |
| S5 | Ghép cảnh theo thông số; tạo sinh cú máy hiệu ứng động cục bộ rồi chồng lớp vào | Bản dựng ghép cảnh |
| S6 | Lồng tiếng, khớp khẩu hình, phụ đề, hiệu ứng âm thanh | Bản trộn âm |
| S7 | Nghiệm thu theo Mục 8 | Thành phẩm |

## 8. Danh sách kiểm tra nghiệm thu

- [ ] Mỗi tập 60–90 giây; bản 60 giây có 12–20 ô, bản 90 giây có 18–30 ô
- [ ] Mỗi ô 3–5 giây, không có ô nào vượt quá 6 giây; cứ 3–5 giây có một biến đổi hình ảnh
- [ ] Lời thoại mỗi tập ≤ 12 câu, mỗi câu một ô; mỗi câu ≤ 38 chữ
- [ ] Thứ tự lớp tiền cảnh, trung cảnh, hậu cảnh chính xác, khi đẩy kéo không lệch lớp, không bị hở mép cắt
- [ ] Nhân vật nhất quán qua các ô: màu tóc, màu mắt, trang phục, vị trí vết sẹo/nốt ruồi
- [ ] Ưu tiên lời thoại, nhạc nền nén xuống dưới lớp thoại; khẩu hình và khoảng ngắt khớp với lồng tiếng
- [ ] Phụ đề không che mặt, không đè vào mép dưới cùng và mép bên phải

## 9. Lỗi thường gặp và cách sửa

| Triệu chứng | Nguyên nhân | Cách sửa |
|---|---|---|
| Giống trình chiếu slide, một bức ảnh đứng yên 10 giây | Ít ô quá, không làm hiệu ứng động | Bù đủ số ô theo quy cách, mỗi ô đều phải có đẩy kéo hoặc chuyển động cục bộ |
| Hiệu ứng động quá tay, giống hiệu ứng chuyển trang slide | Dịch chuyển, thu phóng quá đà | Độ dịch chuyển một ô ≤ 8% khung hình, độ phóng đại trong khoảng 1.0→1.15, dùng easing chứ không dùng chuyển động tuyến tính |
| Lớp ảnh bị cắt mép, lệch vị trí | Không căn thẳng hàng khi tách lớp | Xuất cả ba lớp từ cùng một bố cục, mỗi mép chừa dư 5% phần biên |
| Lồng tiếng chạy nhanh hơn hình ảnh | Làm hình ảnh trước rồi mới lồng tiếng | Chốt thời lượng lồng tiếng trước, rồi mới xếp ô |
| Biểu cảm không đủ dùng, toàn phải gánh bằng lời thoại | Làm chưa đủ bộ biểu cảm | Bổ sung đủ 6–9 biểu cảm trước rồi mới chia ô |
| Phối cảnh nền và nhân vật không khớp nhau | Bối cảnh không cùng một góc nhìn | Khóa cố định bối cảnh ở một góc nhìn 3/4, đặt nhân vật theo đúng góc nhìn đó |
| Nửa sau bản 90 giây bị lê thê | Chép nguyên số ô của bản 60 giây | Xếp lại theo mức 18–30 ô, số ô dôi ra dồn cho phần đảo chiều và kết tập |
| Hiệu ứng mưa tuyết che mất khuôn mặt | Lớp hạt (particle) đặt đè lên trên lớp nhân vật | Đưa lớp hạt xuống sau lớp nhân vật, hoặc né vùng khuôn mặt |
| Cùng một nhân vật mà mỗi ô lúc to lúc nhỏ thất thường | Chưa chốt tỷ lệ kích thước nhân vật trong khung hình | Định sẵn một tỷ lệ chiều cao nhân vật cho từng cỡ cảnh, dùng xuyên suốt cả tập |

## 10. Ví dụ minh họa

Ví dụ chỉ minh họa cách dùng, không phải khuôn mẫu; nội dung dự án viết theo thực tế.

- Nhu cầu: "Tôi có một bộ webtoon cuộn dọc tự vẽ, muốn làm thành truyện tranh động khung dọc."
- Chốt giá trị: đã có webtoon cuộn dọc, 60 giây, động vừa, TTS; tập 60 giây xếp 15 ô theo mức mỗi ô 3–5 giây.
- Một câu tóm tắt: Câu hỏi cuối tập 1 là "Người sau cánh cửa kia sao lại nhận ra con mèo này?"

Bảng ô truyện (trích):

| Số ô | Thời gian | Lời thoại | Nhiệm vụ hình ảnh | Thông số hiệu ứng động |
|---|---|---|---|---|
| 01 | 0–2 giây | — | Móc khung tĩnh: đêm mưa, anh giao hàng ôm một con mèo ướt sũng đứng trước cửa nhà người lạ | Thu phóng 1.00→1.06, chậm dần về cuối (ease-out), lớp hạt mưa lặp vòng |
| 02 | 2–5 giây | "Đây là mèo nhà chị à?" | Cửa hé mở một khe nhỏ | Lớp cánh cửa dịch ngang 3%, êm ở hai đầu (ease-in-out) |
| 03 | 5–8 giây | "Nó tên là Đậu Đậu." | Qua khe cửa lộ ra nửa khuôn mặt | Lớp nhân vật dịch lên 2%, chớp mắt 2 khung hình |
| 04 | 8–10 giây | "Nhưng nó mất tích ba năm trước rồi." | Đặc tả đôi mắt con mèo | Thu phóng 1.10→1.15, lớp đồng tử giãn nhẹ |
| …… | | | | |
| 11 | 40–52 giây | "Người mang nó đi hôm đó chính là anh." | Khung tĩnh đảo chiều: một ô tranh lớn, trên tường dán tấm ảnh của anh giao hàng ba năm trước | Thị sai: khung cửa tiền cảnh 4%, bức tường hậu cảnh 1% |
| 15 | 57–60 giây | "Cô……" | Kết tập: anh giao hàng lùi nửa bước, chiếc ô rơi xuống đất | Lớp chiếc ô rơi xuống 6%, dừng hẳn không lặp lại |

Chỗ dễ sai nhất: nhồi hai câu thoại vào cùng một ô đảo chiều. Mỗi câu một ô, câu thứ hai đẩy sang ô kế tiếp.
