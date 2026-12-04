# Cách viết prompt

Các quy tắc cấp độ câu áp dụng cho mọi prompt tạo sinh ở S4 (video, ảnh tài nguyên). Cách sắp xếp khối và cách gắn thẻ tuân theo quy tắc định dạng của mô hình đang dùng, không thuộc phạm vi bài này.

## 1. Hai loại nguyên liệu: động từ thực thi được và dữ kiện đo lường được

Trong câu chỉ đưa vào hai loại nguyên liệu này. Tính từ và mệnh đề lồng ghép sẽ bị mô hình làm mờ trung bình.

- **Động từ** phải dùng loại nhìn thấy được: đứng, hướng mặt về, nhìn, nắm, đi, giơ lên, chạm vào, nghiêng người, thở, nhỏ giọt, ngã xuống, trượt, ấn, xoay, mở, đóng, bước vào, tựa.
- **Vị trí và định lượng** dùng đơn vị kiểm tra được: trong vòng 1 mét, một phần ba bên trái khung hình, tiền cảnh / trung cảnh / hậu cảnh, ngang hông, ngang tầm mắt, 0:03, một bước, hai người, ba người nhìn thấy được.
- **Một câu một hành động**; một câu có ba hành động thì kết quả mỗi thứ làm một nửa.
- **Chuyển tâm lý thành hành vi nhìn thấy được**: viết "cô không nhìn anh ta, hàm nghiến chặt", không viết "cô rất tức giận".
- **Cùng một thông tin chỉ xuất hiện một lần**; hai dữ kiện triệt tiêu nhau (nhân vật vừa quay lưng về phía cửa vừa hướng mặt về phía cửa) thì mô hình buộc phải chọn một bỏ một.
- Không thêm "cảm giác điện ảnh, đầy không khí, cao cấp, chất lượng bom tấn" — chỉ làm khung hình mờ hơn. Muốn có chất cảm thì viết cụ thể ánh sáng, chất liệu, độ hạt.

**Câu mỏng thì bổ sung theo năm mục**: danh từ cụ thể, yếu tố đo lường được, vi sự kiện, hành vi chất liệu, trình tự thời gian âm thanh - ánh sáng; mỗi khối tối thiểu đạt ba mục. Chỉ thêm từ bổ nghĩa chỉ làm câu dài ra mà lượng thông tin không đổi.

## 2. Hằng số: chốt một lần, dán nguyên văn

Hằng số = đoạn chữ bắt buộc giống hệt từng chữ qua từ hai prompt trở lên: mô tả phong cách hình ảnh, mô tả ngoại hình, bản đồ không gian, quy ước ánh sáng, âm sắc, các câu khóa thường dùng. Cách viết:

- **Trong cùng một prompt, mỗi hằng số chỉ xuất hiện một lần**; khi tái sử dụng xuyên cú máy, xuyên clip, bản sao phải giống từng chữ với bản gốc.
- Không viết biến thể đồng nghĩa: dùng lẫn lộn "hoàn toàn khớp tham chiếu", "tái hiện cao", "đồng nhất với tham chiếu" khiến mô hình lấy mẫu lại theo cách diễn đạt mới, sang cú máy thứ hai là đổi mặt.
- Mô tả phong cách hình ảnh chỉ đưa vào prompt ảnh tài nguyên, sao chép nguyên văn từ `AGENTS.md`, không viết lại, không dựa vào trí nhớ; prompt video không dán phong cách hình ảnh, phong cách được đưa vào qua ảnh tham chiếu đã cố định, chỉ khi một clip hoàn toàn không có ảnh tham chiếu mới dán vào.
- Hằng số là công năng, không phải thần chú: khóa danh tính có thể dùng câu khóa cố định, cũng có thể dùng câu phân vai cho từng ảnh tham chiếu ("chỉ cung cấp khuôn mặt này, không cung cấp góc máy"). Cách nào cũng được, nhưng công năng không được bỏ trống.

## 3. Cô lập ngữ cảnh: mỗi prompt là một hồ sơ niêm phong

Mô hình không có ngữ cảnh trước đó. Trong prompt chỉ cần xuất hiện một từ trỏ về trước là mô hình sẽ kéo cả người, vật, địa điểm của cú máy đó vào theo.

- Phần nội dung chính không xuất hiện: **trước đó, một lần nữa, giống như vừa nãy, tiếp tục, nối cú máy trước, như trên, như đã nêu**. Muốn nối tiếp thì viết lại đầy đủ trạng thái cần thiết.
- Chỉ gắn tham chiếu có xuất hiện trong cú máy này; mọi tham chiếu được dẫn đều phải xuất hiện trong cú máy này; cùng một tham chiếu chỉ xuất hiện một lần trong danh sách (lặp lại sẽ khiến hệ thống từ chối khởi chạy tạo sinh).
- Số cảnh, số tập, tiêu đề kịch bản, ghi chú chỉnh sửa để ở tài liệu làm việc, không đưa vào nội dung chính; lẫn chú thích vào phần mô tả sẽ khiến mô hình vẽ cả ý kiến biên tập lên khung hình.
- Mọi prompt đều viết đầy đủ trạng thái mở đầu: ở giây thứ 0 tất cả mọi người đang ở đâu, hướng về đâu, trên tay cầm gì.

## 4. Viết trạng thái khẳng định

**Phần mô tả chính không viết câu chủ đạo dạng phủ định.** Câu phủ định không cho mô hình biết phải làm gì, mà khái niệm được gọi tên vẫn bị truy xuất ra — "không nhạc nền" sẽ đi tìm nhạc nền, "không cảm giác CG" sẽ kéo CG vào. Hãy viết "những gì cần nhìn thấy":

| Không viết | Đổi thành |
|---|---|
| Không nhạc nền | Chỉ có âm thanh trong khung hình: gió, hơi thở, đế giày giẫm lên đá vụn. |
| Không ánh sáng phẳng | Một nguồn sáng gắt duy nhất cắt chéo từ bên trái; viền bóng đổ sắc nét, vùng tối không bù sáng. |
| Máy quay không di chuyển | Góc máy đứng yên tại chỗ, khung hình chỉ có độ rung nhẹ tự nhiên khi cầm tay. |
| Không phụ đề | Hình ảnh lấp đầy toàn bộ khung hình, chỉ có nội dung hình ảnh. |
| Không quay chậm | Tốc độ thời gian thực, hành động nhanh đúng như thực tế. |
| Không thừa ngón tay | Trong khung hình chỉ có hai bàn tay, đều thuộc về cùng một người, thò ra từ cùng một cổ tay áo. |
| Không zoom | Thu hẹp cỡ cảnh chỉ bằng cách máy quay tiến vật lý về phía trước. |
| Không cảm giác CG | Chất cảm quay thực tế: vật liệu thật, hao mòn thật. |
| Không lóe sáng ống kính | Mọi nguồn sáng đều nhỏ và thu gọn trong phạm vi của chính nó. |
| Không cắt dựng | Một cú máy liên tục duy nhất, tốc độ thời gian thực. |
| Không nước mắt | Bề mặt mắt khô ráo, lòng trắng mắt lì không bóng. |
| Không đồ vật hiện đại | Mọi đồ vật đều thuộc thời kỳ trước giữa thập niên 1990: đồ gỗ mộc, đồng thau, sơn cũ. |

Những hạng mục đếm được phải dùng khẳng định để chốt cứng số lượng: "trong khung hình chỉ có hai người", "chỉ có một cánh cửa".

## 5. Phủ định (Negative): ba hình thái, phân theo làn

Trước hết phải viết lại thành câu khẳng định; phần không thể đổi được mới đưa vào phủ định. Có ba hình thái, **trong một clip chỉ dùng một hình thái**:

| Hình thái | Khi nào dùng | Cách viết |
|---|---|---|
| Không khối (mặc định) | Đại đa số cú máy | Toàn bộ viết thành câu khẳng định và tuyên bố số lượng |
| Khóa cục bộ | Đã có câu khẳng định, chỉ vá thêm một lỗi đã biết | Câu phủ định đi sát ngay sau câu khẳng định của nó, ví dụ: "Góc máy cố định. Không lia, không đẩy máy, không zoom." |
| Khối phủ định có tên | Cùng một triệu chứng lặp lại từ ba cú máy trở lên, hoặc rủi ro có thể liệt kê rõ (số lượng, bộ phận, nguồn sáng, chữ viết) | Tách thành khối riêng, đặt ở cuối toàn bài, các cụm từ ngăn cách bằng ` · `, chỉ liệt kê lỗi thực sự từng xảy ra ở phim này |

- **Điều kiện cần để mở khối riêng là "cùng một triệu chứng lặp lại từ ba cú máy trở lên"**. Lỗi chỉ xuất hiện ở một cú máy thì sửa bằng câu khẳng định; mới vào đã dán hàng chục lệnh cấm chung chung thì mô hình chỉ đọc phần cuối cùng.
- **Phân theo làn**: nội dung video cố gắng không viết phủ định; ảnh tài nguyên và chỉnh sửa ảnh có thể chỉ đích danh để cấm ("không đổi mặt, không làm mịn da"). Một dự án có hai chính sách khác nhau là bình thường.
- Các lỗi cố định của ánh sáng (ánh sáng phẳng, đèn bù làm đẹp, đèn chính studio, điểm sáng bóng nhựa) chỉ đưa vào vị trí ràng buộc, không đưa vào phần mô tả ánh sáng chính.
- Khi mô hình không có tham số phủ định tách riêng (như MiniMax H3), phần phủ định viết thành văn xuôi đặt ở cuối mô tả.

## 6. Những từ dễ kích hoạt nhầm

Những từ này trong mô hình có thiên hướng riêng, hãy thay trước khi viết:

| Không viết | Mô hình sẽ làm gì | Đổi thành |
|---|---|---|
| Mềm, dịu, nhẹ nhàng (ở mọi khối, kể cả âm thanh) | Ánh sáng mềm, lấy nét mềm, bóng đổ mềm | Thấp, nhẹ, nhỏ, khẽ |
| Phát sáng, quầng sáng, tia sao, kéo tia sáng | Thêm hiệu ứng phát quang và lóe sáng | Ánh sáng viền, điểm sáng, mép sắc nét |
| Luồng sáng, tia sáng Chúa, hiệu ứng Tyndall | Trụ ánh sáng thể tích | Ánh sáng gắt từ bên hông xuyên qua bụi bay |
| Nước mắt, ngấn lệ, khóe mắt ướt | Đầy nước mắt trên mặt hoặc đôi mắt long lanh | Bề mặt mắt khô ráo, lòng trắng mắt lì (nếu thật sự cần khóc, viết rõ vị trí và số lượng giọt lệ) |
| Ngắm, tâm ngắm, đường nhìn (cùng câu với mắt) | Mọc ống kính quang học ngay trên mắt | Chỉ hướng dọc theo mép trên nòng súng |
| Rung lắc dữ dội, nghiêng góc lớn, nhìn chằm chằm không chớp | Rung mất kiểm soát hoặc diễn xuất cường điệu | Đưa ra thông số: "Khung hình nghiêng cố định 6°, giữ nguyên đến khung hình cuối cùng" |
| Minh họa, anime, CG game, 3D, sơn dày (trong phim người thật) | Kéo về chất cảm tranh minh họa | Ảnh chụp thực tế, chất liệu thật, hao mòn thật |
| Studio ảnh, softbox, đèn viền (trong phim người thật) | Vẽ luôn thiết bị studio và ánh sáng viền vào hình | Phông nền xám trung tính, ánh sáng định hướng dịu |
| Mờ dần vào/ra, chồng hình, tan biến, hiệu ứng chuyển cảnh | Chèn hiệu ứng chuyển cảnh | Cắt thẳng (hard cut) |
| Tên màu sắc (trong phim đen trắng) | Nhuộm màu vào khung hình | Đen trung tính, vùng sáng tẩy trắng |
| Một câu tiếng Việt chèn cả một câu tiếng Anh | Loạn ngôn ngữ | Chỉ giữ cú pháp tiếng Anh cố định mà mô hình yêu cầu, phần còn lại dùng đơn ngữ |

## 7. Độ dài

Độ dài xét theo việc đã đủ hạng mục thông tin hay chưa, không xét theo việc đã đủ số chữ hay chưa:

- Prompt ảnh nên ngắn: một tài nguyên một mục tiêu, khoảng 150–300 từ. Viết càng dài càng làm loãng chỉ dẫn.
- Prompt video cần dài: không gian, ánh sáng, diễn xuất, âm thanh đều phải viết vào. Với một clip đa cú máy dài 30 giây, thường rơi vào khoảng 1.500–2.500 từ (hoặc tương đương 3.000–5.000 chữ Hán); một cú máy đơn thường khoảng 1.000–1.500 từ (tương đương 2.000–3.000 chữ Hán). Nếu ngắn hơn rõ rệt mức này, thường là một khối nào đó đã bị viết thành một dòng.
- Phương pháp không đặt trần cứng, nhưng nếu nền tảng có giới hạn ký tự prompt thì lấy theo nền tảng, kiểm tra trước khi bắt đầu; nếu vượt quá thì xóa trước các chi tiết tùy chọn, không xóa trạng thái mở đầu, hành động và ánh sáng. Không bơm chữ: chỉ thêm tính từ cho đủ độ dài sẽ không bổ sung thêm hạng mục thông tin nào.
- Với mô hình có giới hạn số ký tự cứng (như MiniMax H3), tuân theo giới hạn ký tự của mô hình đó.
- Trục thời gian hành động mỗi cú máy viết thành một đoạn liền mạch: đầu đoạn khóa góc máy và bố cục, trong đoạn có 2–5 vi sự kiện nhìn thấy được, điểm cắt xuống dòng riêng. Không tách từng câu theo từng lát thời gian rời rạc, nếu không sẽ thành bản kê khai "hành động đúng, góc máy trôi, ánh sáng đứng im".

Câu chốt chất lượng chỉ giữ một dòng, và không thay thế cho mô tả máy quay, ánh sáng và vật lý: "Hình ảnh rõ nét sắc sảo, màu sắc tự nhiên, khung hình ổn định."

## 8. Rà soát một lượt trước khi bàn giao

- [ ] Mô tả phong cách hình ảnh của prompt ảnh tài nguyên được sao chép nguyên văn từ `AGENTS.md`; prompt video không dán phong cách hình ảnh (trừ trường hợp hoàn toàn không có ảnh tham chiếu)
- [ ] Mỗi hằng số chỉ xuất hiện một lần, khớp từng chữ với bản gốc
- [ ] Không có từ trỏ ngữ cảnh trước đó (trước đó, một lần nữa, nối cú máy trước, như trên)
- [ ] Phần mô tả chính không có câu chủ đạo dạng phủ định; phần phủ định chỉ dùng một hình thái
- [ ] Không có từ dễ kích hoạt nhầm ở Mục 6
- [ ] Mọi tham chiếu đều xuất hiện trong cú máy này và chỉ xuất hiện một lần
- [ ] Điểm cắt ghi theo số giây tuyệt đối, không dùng "sau đó, tiếp theo"
- [ ] Con số, vị trí, khoảng cách đều có thể kiểm tra được trong thành phẩm
