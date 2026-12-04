# Phim ngắn khung dọc (Portrait Drama)

Loạt phim dài tập khung dọc gồm hàng chục tập, mỗi tập 60–90 giây, dựa vào móc câu ở từng tập để giữ chân người xem bấm sang tập kế tiếp. Chỉ có một tiêu chí phán đoán duy nhất: cuối mỗi tập đều phải để lại một câu hỏi bắt buộc phải trả lời do chính nhân vật tự mình xông vào tạo ra.

## 1. Phù hợp / Không phù hợp

- Phù hợp: phim ngắn khung dọc, mỗi tập 60–90 giây, làm thành loạt (40–80 tập) người thật hoặc AI giả người thật; trong tay đang có tiểu thuyết, kịch bản hoặc một "thiết lập điểm sướng", cần tách thành từng tập nối tiếp nhau.
- Không phù hợp: phim dài tập khung ngang từ 5 phút mỗi tập trở lên → `landscapeDrama.md`; phong cách phi tả thực như anime, hoạt hình Trung Hoa, manga Nhật → `aiComicDrama.md` (xét theo phong cách hình ảnh, không xét có phải tạo bằng AI hay không); ảnh tĩnh kết hợp dịch chuyển → `motionComic.md`; chỉ có một video duy nhất nhằm mục đích để người ta biết đến hoặc mua hàng → `promotionalVideos/`, `ecommerceAds/`.
- **Tiêu chí phán đoán một câu: Hai tập liền kề nhau có đổi chỗ cho nhau được không?** Đổi chỗ được nghĩa là bạn đang viết phim theo tập độc lập, hãy sang `episodicSitcom.md`; không đổi chỗ được mới làm phim móc câu liên hoàn theo tệp này.

## 2. Câu hỏi bắt buộc trước khi khởi công

Hỏi từng câu một, trả lời xong mới hỏi câu kế tiếp, điều gì đã biết thì bỏ qua.

1. Mỗi tập dài bao lâu, tổng cộng bao nhiêu tập? —— Quyết định số đoạn và khối lượng sản xuất.
2. Nhân vật chính hiện đang ở tình thế nào, sợ mất thứ gì nhất? —— Quyết định móc câu mở đầu có đứng vững được không.
3. Đối thủ lấy gì để chèn ép nhân vật chính, kết thúc tập một muốn người xem hả hê hay nín thở hồi hộp? —— Quyết định hướng xung đột của tập đầu.
4. Lồng tiếng xuất ra bằng cách nào: âm thanh gốc của mô hình, hay TTS bên ngoài hoặc người thật lồng tiếng? —— Quyết định cách viết cú máy khớp khẩu hình.

Hỏi hai lần vẫn trả lời "sao cũng được" thì chốt theo giá trị thận trọng: 90 giây, 60 tập, âm thanh gốc, nói rõ có thể thay đổi; nếu không hỏi ra được tình thế nhân vật chính và hướng xung đột, đưa ra hai phương án cụ thể để người dùng chọn.

## 3. Quy cách

| Hạng mục | Giá trị khởi điểm | Ghi chú |
|---|---|---|
| Thời lượng mỗi tập | 60–90 giây | Mức phổ biến là 90 giây |
| Số tập | 40–80 tập | 3 tập đầu quyết định tỷ lệ giữ chân; làm trước 3 tập đầu rồi mới quyết định có phủ trọn mùa không |
| Số cảnh mỗi tập | ≤ 3 cảnh, nhân vật xuất hiện ≤ 3 người | Khán giả không cần phải nhớ mặt người thứ tư |
| Số đoạn | Thời lượng mỗi tập ÷ giới hạn một lần của mô hình đã chọn, làm tròn lên | Công thức xem ở phương pháp luận [Phân đoạn và lắp ghép](../../methods/segmentationAndAssembly.md) mục 2; chốt số đoạn trước rồi mới viết kịch bản |

## 4. Cấu trúc

Tập 90 giây:

| Phần | Thời lượng | Tỷ lệ | Phần này phải hoàn thành điều gì |
|---|---|---|---|
| Mở cửa đụng độ | 0–3 giây | 0–3,3% | Một câu thoại hoặc một động tác đẩy nhân vật thẳng vào xung đột; không kể lể bối cảnh, không chèn thẻ chữ |
| Móc ba nhịp liên tiếp | 3–12 giây | 3,3–13,3% | Ba lần tăng tiến thông tin: thân phận lật một lần, động cơ lật một lần, quan hệ lật một lần |
| Leo thang | 12–45 giây | 13,3–50% | Đối thủ tăng thêm áp lực; nhân vật chính lần đầu dùng sai cách, phải trả một cái giá nhìn thấy được |
| Điểm đỉnh | 45–75 giây | 50–83,3% | Bị dồn đến chân tường, đưa ra một lựa chọn sẽ xoay chuyển cục diện |
| Cắt ngang | 75–90 giây | 83,3–100% | Cắt ngay tại điểm va chạm, không cắt ở điểm dư âm; để lại một câu hỏi bắt buộc phải trả lời |

Bản 60 giây giữ nguyên tỷ lệ: 0–2 / 2–8 / 8–30 / 30–50 / 50–60 giây, nhiệm vụ các phần không đổi.

Cấp độ loạt phim: 30 giây đầu tập 1 giao rõ tình thế, quy tắc, cái giá; cứ 5–10 tập có một lần chốt sổ giữa chặng (thắng một ván hoặc mất một thứ); tập cuối trả lời câu hỏi chính, không mở thêm ẩn số mới. Luân phiên các kiểu móc cuối tập: đảo ngược thân phận, đường cùng tuyệt cảnh, thân phận ẩn giấu, đếm ngược thời gian, phơi bày sự thật.

Ba ràng buộc cứng: mỗi tập xuất hiện ≤ 3 người; cứ 15 giây ít nhất một lần biến đổi thông tin (thân phận, động cơ, quan hệ, quân bài); câu hỏi cuối tập do chính nhân vật tự mình xông vào tạo ra, không dựa vào cuộc gọi bất ngờ, ngất xỉu hay trùng hợp ngẫu nhiên.

## 5. Danh mục tài sản

| Loại | Số lượng | Bắt buộc làm bảng | Ghi chú |
|---|---|---|---|
| Nhân vật chính | 1 | Có | Bốn góc nhìn + cận cảnh không biểu cảm + cận cảnh mỉm cười |
| Đối thủ | 1 | Có | Đặt cạnh nhân vật chính để xem đường nét, hình khối, sắc độ sáng tối có tách biệt được không |
| Nhân vật phụ thường trực | ≤ 2 | Không, có ảnh cũ thì tái sử dụng | Nhân vật chỉ được nhắc tới trong lời thoại thì không làm |
| Bối cảnh chính | 3–5 | Có (bản gốc) | Nhà, công ty hoặc cửa tiệm, đường phố, bệnh viện hoặc nhà hàng; khác khung giờ thì ghi nhận trạng thái, không làm lại từ đầu |
| Đạo cụ then chốt | 2–3 | Tùy cốt truyện | Bằng chứng, tín vật, điện thoại; chỉ làm khi dựa vào nó để truyền tin hoặc kích hoạt sự kiện |
| Biến thể trang phục và vết thương | Theo tập | Không | Sửa từ trạng thái ngay trước đó, trạng thái mới đặt tên riêng |

Toàn bộ hình ảnh do tạo sinh hoàn thành; khi xuất hiện hình ảnh mang tính sự thật (giấy tờ, thông báo, chỉ số đo) thì làm theo đúng quy cách ngoài đời thật, không bịa đặt thông tin có thể gây hiểu nhầm là thật.

## 6. Triệu gọi phương pháp luận

Các tệp dưới đây đều nằm trong `references/methods/`.

| Giai đoạn | Đọc | Cách dùng cho danh mục này |
|---|---|---|
| S1 | [Phát triển câu chuyện và kịch tác](../../methods/storyDevelopment.md) mục 1, 2 hoặc 3 (ý tưởng đọc 2, tiểu thuyết đọc 3), 4, 5, 6, 8, 11, 12; [Quy tắc cấu trúc / Kịch bản](../../methods/formatRules/script.md) | Chia tập theo đơn vị biến đổi và điểm chốt trả phí, mỗi tập chỉ giải quyết một việc; cuối tập dùng câu hỏi truy tiếp và sáu kiểu móc ở mục 6 để luân phiên; mỗi tập ≤ 3 cảnh |
| S2–S3 | [Thiết kế tài sản](../../methods/assetDesign.md) mục 1 đến 6 | Thực hiện nghiêm ba điều kiện lập tài sản, người mới xuất hiện trong một tập lẻ không đưa vào tài sản; ba bảng mẫu (nhân vật chính, đối thủ, bối cảnh chính) phải vượt qua kiểm thử mười lần trước |
| S4 | [Phân đoạn và lắp ghép](../../methods/segmentationAndAssembly.md) mục 2, 4, 7, 8; [Thiết kế cú máy](../../methods/shotDesign.md) mục 2, 6; [Diễn xuất và chuyển động](../../methods/actingAndMovement.md); [Âm thanh](../../methods/sound.md) mục 5 | Một đoạn chứa 3–5 cú máy, mỗi cú máy 4–8 giây; một câu thoại một cú máy để dễ sửa khẩu hình; mặc định dùng trung cận cảnh và đặc tả, chủ thể nằm trong phạm vi sáu phần mười chiều rộng ở giữa khung hình |
| S5 | [Phân đoạn và lắp ghép](../../methods/segmentationAndAssembly.md) mục 9; [Sinh tạo và chỉnh sửa](../../methods/generationAndRevision.md) | Chạy thông suốt toàn quy trình cho tập 1 trước rồi mới làm hàng loạt; cú máy cuối tập tách riêng một đoạn để tiện chạy lại |
| S6 | [Âm thanh](../../methods/sound.md) mục 9; [Kịch bản và dẫn nói](../../methods/scriptsAndNarration.md) mục 6 | Thu âm lồng tiếng trước khi làm khẩu hình; chèn hiệu ứng âm thanh vào điểm va chạm; phụ đề tránh mép dưới cùng và mép bên phải khung hình |

Danh mục này không dùng tới: chuỗi bằng chứng và ma trận phiên bản của Kịch bản và dẫn nói.

## 7. Quy trình sản xuất

| Giai đoạn | Danh mục này làm gì | Đầu ra |
|---|---|---|
| S0 | Chốt thời lượng mỗi tập, số tập; tính số đoạn theo Mục 3 | Bảng quy cách một trang |
| S1 | Viết bảng phân tập trước, rồi viết kịch bản 3 tập đầu; không cắt tập theo số chương truyện | Bảng phân tập + kịch bản 3 tập đầu |
| S2 | Chỉ liệt kê những thứ tái sử dụng; người mới xuất hiện một tập lẻ không đưa vào kho tư liệu, người xuất hiện xuyên qua từ hai đoạn trở lên thì làm một ảnh tham chiếu riêng cho tập đó | Bảng tài sản (kèm trạng thái và xuất xứ) |
| S3 | Làm trước ba bảng mẫu nhân vật chính, đối thủ, bối cảnh chính; kiểm thử đạt rồi mới khởi công | Tài sản đã phê duyệt |
| S4 | Chia một tập theo số đoạn, cú máy cuối tập tách thành một đoạn riêng | Prompt từng tập |
| S5 | Chạy thông suốt toàn quy trình tập 1 rồi mới làm hàng loạt; xuyên đoạn phải viết lại hướng sáng, trang phục, vết thương theo phương pháp luận | Đoạn video đã phê duyệt |
| S6 | Lồng tiếng, hiệu ứng âm thanh, phụ đề | Bản trộn âm |
| S7 | Nghiệm thu từng tập theo Mục 8 | Thành phẩm |

## 8. Danh sách kiểm tra nghiệm thu

- [ ] Mỗi tập 60–90 giây; số đoạn khớp với công thức ở Mục 3
- [ ] Trong 3 giây đầu có xung đột hoặc một câu thoại mạnh, không có cảnh phong cảnh, không có thẻ chữ
- [ ] Cứ 15 giây ít nhất một lần biến đổi thông tin
- [ ] Mỗi tập ≤ 3 cảnh, nhân vật xuất hiện ≤ 3 người
- [ ] Cuối tập cắt ngay tại điểm va chạm, câu hỏi do chính nhân vật tự mình xông vào tạo ra
- [ ] Mỗi câu thoại ≤ 38 chữ, phần lồng tiếng có khoảng lấy hơi
- [ ] Mỗi đoạn 3–5 cú máy, mỗi cú máy 4–8 giây, điểm cắt ghi bằng số giây tuyệt đối
- [ ] Phụ đề không che mặt, không đè vào mép dưới cùng và mép bên phải
- [ ] Liên tục xuyên tập: ít nhất ba hạng mục trong trang phục, vết thương, trạng thái đạo cụ và hướng sáng đã được đối chiếu kiểm tra

## 9. Lỗi thường gặp và cách sửa

| Triệu chứng | Nguyên nhân | Cách sửa |
|---|---|---|
| 3 giây đầu là cảnh trống thành phố | Mở đầu theo tư duy phim quảng bá | Đổi sang hành động nhân vật đang làm, câu thoại đầu tiên chính là xung đột |
| Nhồi lượng thông tin 3 phút vào 90 giây | Viết một tập thành một cảnh kịch hoàn chỉnh | Cắt gọn xuống còn một việc: một mục tiêu, một trở lực, một lần đảo chiều |
| Đảo chiều dựa vào trùng hợp hoặc cuộc gọi | Không gài trước quân bài | Bù thêm quân bài của đối thủ và cách giải của nhân vật chính (Phát triển câu chuyện và kịch tác mục 3) |
| Móc câu tập nào cũng na ná nhau | Chỉ dùng một kiểu móc | Luân phiên năm kiểu móc |
| Trong khung dọc toàn là đại viễn cảnh | Bê nguyên cỡ cảnh khung ngang sang | Đổi sang trung cận cảnh, dùng quan hệ tiền-hậu cảnh thay cho thông tin theo chiều ngang |
| Cuối tập "khép lại êm đẹp" | Cắt muộn quá rồi | Cắt ngang ngay tại điểm va chạm, thà hụt đi 5 giây còn hơn |
| Nhân vật quá 3 người khiến khán giả không nhớ nổi | Chưa phân cấp quần thể nhân vật | Gộp các nhân vật trùng chức năng, hoặc hạ một người xuống mức "chỉ được nhắc tới" |
| Câu thoại mở cửa đụng độ 3 giây nói không hết | Lời thoại quá dài | Nén lời thoại mở đầu xuống dưới 12 chữ, hành động đi trước lời thoại |
| Khoảng tập 8 rụng khán giả hàng loạt | Chỉ tăng áp lực mà không chốt sổ | Cứ 5–10 tập để nhân vật chính thắng một ván hoặc mất một thứ |
| Nhân vật chính chỉ biết chịu đòn không phản kháng | Chỉ viết sự chèn ép mà không viết cách ứng phó | Mỗi tập cho nhân vật chính một cách xử lý trong phạm vi tài nguyên hữu hạn, dù lần này thất bại |

## 10. Ví dụ minh họa

Ví dụ chỉ minh họa cách dùng, không phải khuôn mẫu; nội dung dự án viết theo thực tế.

- Nhu cầu: "Muốn làm một bộ phim báo thù sảng khoái, nữ chính bị đuổi ra khỏi nhà, sau này quay lại vả mặt."
- Chốt giá trị: 90 giây, 60 tập; giới hạn một lần của mô hình đã chọn tính theo 15 giây → mỗi tập 6 đoạn, cú máy cuối tập tách riêng một đoạn.
- Một câu tóm tắt: Câu hỏi cuối tập 1 là "Chữ ký trên bản di chúc đó là do ai ký?"

| Thời gian | Phần | Hình ảnh và âm thanh |
|---|---|---|
| 0–3 giây | Mở cửa đụng độ | Trước cửa nhà tang lễ, mẹ kế đá văng vali của nữ chính qua ngưỡng cửa: "Cái nhà này không có chỗ cho cô." |
| 3–12 giây | Móc ba nhịp liên tiếp | Lật thân phận: cô giơ thẻ luật sư của văn phòng luật, cô chính là luật sư đại diện cho vụ án thừa kế này; lật động cơ: cô không đến để làm loạn, mà đến để điều tra nguyên nhân cái chết của cha; lật quan hệ: người đang đứng cạnh mẹ kế lại chính là vị hôn phu cũ của cô |
| 12–45 giây | Leo thang | Mẹ kế đọc công khai di chúc trước mọi người, toàn bộ tài sản thuộc về con riêng; cô chất vấn nét chữ ký ngay tại chỗ (lần đầu dùng sai cách), bị đám đông đẩy ra khỏi nhà tang lễ, cổ tay bị khung cửa cứa rách |
| 45–75 giây | Điểm đỉnh | Cô quay lại nhà tang lễ, trước di ảnh cha lấy ra một chiếc bút ghi âm cũ——công khai ngay tại chỗ, hay lén mang đi uy hiếp mẹ kế? Cô bấm nút phát |
| 75–90 giây | Cắt ngang | Trong bản ghi âm giọng người cha nói "Di chúc tôi vẫn chưa ký", cắt ngay khoảnh khắc sắc mặt mẹ kế biến sắc |

Phần mở đầu prompt đoạn 1 (Seedance, trích):

```text
【Bối cảnh cảnh quay】Chập tối trước cửa nhà tang lễ, mẹ kế đá văng vali của nữ chính qua ngưỡng cửa. Đoạn này cần bàn giao: cô bị đuổi ra khỏi nhà, nhưng giơ ra thẻ luật sư.
【Chế độ quay】3 cảnh quay. Bắt đầu từ 0.0 giây, cắt cứng tại 4.0 giây và 9.5 giây, tổng thời lượng 15 giây.
【Trạng thái mở đầu】Cảnh quay 1: nữ chính đứng ngoài ngưỡng cửa, ở một phần ba bên phải khung hình, tay trái nắm cần kéo vali; mẹ kế đứng trong ngưỡng cửa, ở một phần ba bên trái khung hình, chân phải đã áp sát cạnh vali. Tất cả chủ thể đã vào vị trí, sau đó không có thêm ai bước vào khung hình.
【Trục thời gian hành động】Cảnh quay 1 — (0.0–4.0 giây) Khóa vị trí máy quay và bố cục. 0.5 giây mẹ kế đạp mạnh chân phải, chiếc vali trượt qua ngưỡng cửa; 0.8 giây mẹ kế: "Cái nhà này không có chỗ cho cô."; 2.6 giây chiếc vali va vào bắp chân nữ chính rồi dừng lại, cô cúi đầu liếc nhìn một cái, không lùi bước. Cắt cứng tại 4.0 giây, cắt ngay khung hình cô ngước mắt lên.
```

Chỗ dễ sai nhất: phần mở đầu viết thành cảnh toàn nhà tang lễ hoặc dẫn dắt tang lễ. Ngay giây đầu tiên bắt buộc phải là động tác đá văng chiếc vali.
