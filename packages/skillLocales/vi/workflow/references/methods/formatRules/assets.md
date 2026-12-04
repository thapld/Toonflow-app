# Cấu trúc prompt ảnh tài sản

Mẫu và các vị trí thông tin (slot) cho prompt của bảng nhân vật, ảnh bối cảnh và bảng đạo cụ. Tài liệu này chỉ quy định mẫu và các vị trí thông tin, không quyết định thứ nào cần được tạo thành tài sản.

## I. Quy ước chung

| Hạng mục | Quy tắc |
|---|---|
| Vị trí đầu câu | Đầu câu luôn đặt `{mô tả phong cách hình ảnh}` (nguyên văn mục `## Phong cách hình ảnh` trong `AGENTS.md`), sau đó mới đến loại tài sản và chủ thể; nếu một tệp đặt nhiều ảnh thì mỗi ảnh đều phải bắt đầu từ toàn bộ mô tả phong cách hình ảnh, không viết "như trên" |
| Phần giữ chỗ | `{…}` là bắt buộc điền; dòng có ghi "Chỉ điền khi có tham chiếu thực tế" thì xóa cả dòng nếu không có tham chiếu |
| Tham chiếu | `{{ref N}}`, chỉ ghi các tham chiếu thực sự tồn tại |
| Tham số tạo sinh | Mô hình, tỉ lệ khung hình, độ phân giải được thiết lập trên nền tảng; chọn chế độ tham chiếu theo năng lực thực tế |
| Chữ viết và chú thích | Ngoài văn bản hoặc họa tiết thực tế cần giữ lại theo cốt truyện, không viết chữ thuyết minh, watermark hay chú thích kích thước |
| Số hiệu trong khung hình | Số điện thoại, biển số xe, số nhà, số tòa nhà, mã đơn hàng viết theo cốt truyện, thống nhất cách viết giữa bảng tài sản và kịch bản |
| Nhân vật xuất hiện một tập | Chỉ tạo ảnh cho nhân vật xuất hiện một tập nhưng có mặt qua từ hai phân đoạn trở lên, đặt tên kèm số tập (ví dụ: "Khách hàng - Tập 1"), không đưa vào thư viện tư liệu |
| Độ dài | Mỗi tài sản một mục tiêu, khoảng 150–300 từ |

## II. Bố cục (mặc định khi tạo mới)

| Tài sản | Bố cục |
|---|---|
| Nhân vật | Một bảng tham chiếu xếp ngang: cận cảnh đầu, toàn thân chính diện, toàn thân góc nghiêng phải 90°, toàn thân phía sau |
| Bối cảnh | Một ảnh toàn cảnh không gian chính: tiền cảnh, trung cảnh, hậu cảnh, góc nhìn 3/4 rộng |
| Đạo cụ | Một bảng tham chiếu 2×2: trên trái chính diện, trên phải góc nghiêng phải 90°, dưới trái phía sau, dưới phải chi tiết cận cảnh |

Ưu tiên tiếp tục sử dụng bố cục đã được người dùng xác nhận hoặc ảnh cũ đạt chuẩn. Nhiều góc nhìn luôn thuộc về cùng một chủ thể; cấu trúc, chất liệu, tỉ lệ kích thước và trạng thái ở mọi góc nhìn phải nhất quán.

## III. Bảng tham chiếu nhân vật

```text
{mô tả phong cách hình ảnh} Bảng tham chiếu nhân vật, cùng một nhân vật là {tên, thân phận hoặc chủng loài, độ tuổi hoặc giai đoạn phát triển}.
Điểm neo ngoại hình: {đường nét tổng thể, vóc dáng, đặc điểm vùng đầu, da hoặc lông, bảng màu, trang phục và vật nhận diện bắt buộc}.
Xếp ngang trong cùng một khung hình: cận cảnh đầu, toàn thân chính diện đầy đủ, toàn thân góc nghiêng phải 90° đầy đủ, toàn thân phía sau đầy đủ.
Các góc nhìn giữ nhất quán danh tính và trạng thái, tỉ lệ toàn thân đồng nhất, giữ nguyên đầy đủ {cấu trúc cơ thể phù hợp}, không cắt xén, không chồng lấn.
{Tư thế tĩnh tự nhiên}, biểu cảm trung tính, hai tay để trống, {nền đơn giản phù hợp phong cách hình ảnh cùng ánh sáng dịu đều hoặc tô mảng phẳng}, không có ánh sáng viền.
{Chỉ điền khi có tham chiếu thực tế: sử dụng danh tính và trạng thái nào của {{ref N}}, chỉ thay đổi những nội dung đã xác nhận nào, giữ nguyên những phần nào.}
Giữ lại trang phục, huy hiệu cùng các chữ viết hoặc họa tiết bắt buộc đã xác nhận; không có bối cảnh cốt truyện, nhân vật phụ thêm, đạo cụ cầm tay, diễn biến hành động, chữ thuyết minh thừa, watermark hay chú thích kích thước.
```

| STT | Vị trí | Nội dung |
|---|---|---|
| 1 | Phong cách hình ảnh + danh tính | Mô tả phong cách hình ảnh; tên, thân phận hoặc chủng loài, độ tuổi hoặc giai đoạn phát triển |
| 2 | Điểm neo ngoại hình | Đường nét tổng thể, vóc dáng, đặc điểm vùng đầu, da hoặc lông, bảng màu, trang phục, vật nhận diện bắt buộc |
| 3 | Bố cục | Bốn góc nhìn xếp ngang |
| 4 | Tính nhất quán | Danh tính và trạng thái nhất quán, tỉ lệ toàn thân đồng nhất, giữ nguyên đầy đủ cấu trúc cơ thể, không cắt xén không chồng lấn |
| 5 | Tư thế và nền | Tư thế tĩnh tự nhiên, biểu cảm trung tính, hai tay để trống, nền và ánh sáng, không có ánh sáng viền |
| 6 | Tham chiếu (có điều kiện) | Nguồn `{{ref N}}`, hạng mục thay đổi, hạng mục giữ nguyên |
| 7 | Giữ lại và loại trừ | Giữ lại trang phục, huy hiệu; loại trừ bối cảnh cốt truyện, nhân vật phụ thêm, đạo cụ cầm tay, chữ thuyết minh, watermark |

Ràng buộc bố cục: ảnh cận cảnh đầu giữ trọn phần đầu đến vùng xương đòn; ba góc nhìn toàn thân giữ trọn đỉnh đầu, thân mình, tứ chi, bàn chân, không cắt đầu, không cắt thân, không cắt chân; các góc nhìn không che khuất lẫn nhau. Khi cần hai ảnh cận cảnh gồm biểu cảm trung tính và mỉm cười, tạo riêng một ảnh khác và ghi rõ "cùng một hàm răng và xương hàm".

## IV. Ảnh toàn cảnh không gian chính của bối cảnh

```text
{mô tả phong cách hình ảnh} Ảnh toàn cảnh không gian chính của bối cảnh: {tên bối cảnh, nội thất hay ngoại cảnh, loại hình địa lý hoặc kiến trúc, thời điểm trong ngày và thời tiết}.
Tiền cảnh {các yếu tố đi vào không gian}; trung cảnh {khu vực hoạt động chính và đồ vật cố định}; hậu cảnh {đường biên và cấu trúc ở xa}.
Quan hệ không gian: {lối ra vào, hành lang/lối đi, mốc định vị ổn định và vị trí tương đối cần thiết}, chừa lại {không gian hoạt động mà cốt truyện cần}.
Chất liệu và thị giác: {chất liệu, bảng màu, dấu vết bề mặt chân thực, cùng kiểu chiếu sáng hoặc tô mảng phẳng phù hợp phong cách hình ảnh}, một nguồn sáng chính, một hướng đổ bóng.
Ảnh chính một khung hình, góc nhìn 3/4 rộng, {độ cao và hướng quan sát}, cấu trúc rõ ràng; không có người, bóng người, động vật trong cốt truyện, hành động cốt truyện hay chú thích.
{Chỉ điền khi có tham chiếu thực tế: sử dụng {{ref N}} để giữ nguyên những bố cục và chất liệu nào, chỉ thay đổi thời điểm, trạng thái hoặc góc nhìn nào.}
```

| STT | Vị trí | Nội dung |
|---|---|---|
| 1 | Phong cách hình ảnh + bối cảnh | Mô tả phong cách hình ảnh; tên bối cảnh, nội/ngoại cảnh, loại hình kiến trúc, thời điểm và thời tiết |
| 2 | Tiền, trung, hậu cảnh | Yếu tố mở vào tiền cảnh; khu vực hoạt động và đồ vật cố định ở trung cảnh; đường biên và cấu trúc ở hậu cảnh |
| 3 | Quan hệ không gian | Lối ra vào, lối đi, mốc định vị ổn định, vị trí tương đối, không gian hoạt động |
| 4 | Chất liệu và thị giác | Chất liệu, bảng màu, dấu vết bề mặt, cách chiếu sáng hoặc tô mảng phẳng; một logic ánh sáng |
| 5 | Góc nhìn | Góc nhìn 3/4 rộng, độ cao và hướng quan sát; loại trừ người, bóng người, động vật cốt truyện, hành động cốt truyện, chú thích |
| 6 | Tham chiếu (có điều kiện) | Bố cục và chất liệu giữ nguyên từ `{{ref N}}`; thời điểm, trạng thái hoặc góc nhìn thay đổi |

Một ảnh ứng với một địa điểm; khi địa điểm quá rộng thì ghi rõ "Ảnh này chỉ thể hiện phần không gian này trong đó". Khi cần bảng góc nhìn xoay vòng thì làm theo bố cục đã được người dùng xác nhận.

## V. Tài sản đạo cụ

```text
{mô tả phong cách hình ảnh} Tài sản đạo cụ, vật thể duy nhất là {tên gọi, hình dáng cấu tạo, công dụng, chất liệu, bảng màu, tỉ lệ kích thước và trạng thái}.
Cấu trúc then chốt: {bộ phận chức năng, chi tiết trang trí, chi tiết ảnh hưởng đến nhận diện cốt truyện}.
Cách trình bày: {mặc định 2×2: trên trái chính diện, trên phải góc nghiêng phải 90°, dưới trái phía sau, dưới phải chi tiết cận cảnh; nếu người dùng có bố cục khác đã xác nhận thì thay thế mục này}.
Mọi góc nhìn giữ cùng cấu trúc và trạng thái, thể hiện trọn vẹn không cắt xén, {nền trung tính và ánh sáng dịu đều, hoặc tô mảng phẳng phù hợp phong cách hình ảnh}.
{Chỉ điền khi có tham chiếu thực tế: sử dụng {{ref N}} để giữ nguyên cấu trúc nào, chỉ thay đổi trạng thái đã xác nhận nào.}
Không có người, bàn tay, đồ vật thừa và bối cảnh cốt truyện; {chữ viết thực tế cần giữ lại: nội dung chính xác + phông chữ, độ đậm nét, màu sắc, hoặc ghi rõ "bề mặt trơn trống, không nhãn hiệu"}, không có chú thích thừa hay watermark.
```

| STT | Vị trí | Nội dung |
|---|---|---|
| 1 | Phong cách hình ảnh + vật thể | Mô tả phong cách hình ảnh; tên gọi, hình dáng cấu tạo, công dụng, chất liệu, bảng màu, tỉ lệ kích thước, trạng thái |
| 2 | Cấu trúc then chốt | Bộ phận chức năng, trang trí, chi tiết ảnh hưởng nhận diện |
| 3 | Cách trình bày | Mặc định 2×2; thay thế khi có bố cục đã được người dùng xác nhận |
| 4 | Tính nhất quán | Cùng cấu trúc và trạng thái, đầy đủ, không cắt xén, nền và ánh sáng |
| 5 | Tham chiếu (có điều kiện) | Cấu trúc giữ nguyên từ `{{ref N}}`; trạng thái thay đổi |
| 6 | Loại trừ và chữ viết | Không người, bàn tay, vật thừa, bối cảnh cốt truyện; chữ viết đưa nội dung chính xác hoặc ghi bề mặt trống |

Ảnh cận cảnh cục bộ chỉ phóng đại cấu trúc thực sự tồn tại; đạo cụ đặt độc lập, không có người, cánh tay hay tư thế cầm nắm.

## VI. Biến thể và chỉnh sửa ảnh

**Biến thể** dùng lại mẫu của tài sản tương ứng: lấy ảnh thực tế ở trạng thái gần nhất làm `{{ref N}}`; những mục không đổi đưa vào phần giữ nguyên, các vết thương và hư hỏng trước đó còn hiệu lực cũng đưa vào phần giữ nguyên; bộ phận, trang phục, vật thể hoặc trạng thái thay đổi đưa vào phần thay đổi. Khi thiếu ảnh nền tảng thì ghi rõ "Chờ bổ sung tham chiếu", không giả vờ sinh ảnh từ ảnh.

**Chỉnh sửa ảnh** (chỉ sửa một chỗ) dùng bốn dòng:

```text
Mục tiêu: {một câu}.
Chỉ sửa: {một chỗ này, mô tả chính xác}.
Giữ nguyên nghiêm ngặt: khuôn mặt và danh tính, mái tóc, vị trí nốt ruồi và phụ kiện, tư thế, bố cục, trang phục đạo cụ, nền, hướng sáng, chỉnh màu, hạt nhiễu.
Chỉ sửa {viết lại một lần nữa đúng chỗ này}, mọi thứ còn lại giống hệt.
```

Nếu cần sửa từ hai chỗ trở lên, hoặc đụng đến bố cục, danh tính, cỡ cảnh, hãy quay lại mẫu tương ứng để dựng lại toàn bộ bảng.

## VII. Nội dung không đưa vào phần chính

| Nội dung | Cách xử lý |
|---|---|
| Mô hình, tỉ lệ khung hình, độ phân giải | Thiết lập trên nền tảng |
| Diễn xuất, chuyển động máy quay, lời thoại | Thuộc về prompt video, không đưa vào ảnh tài sản |
| Suy luận thiết kế, xuất xứ | Giữ lại trong bảng tài sản |
