# Kế hoạch đạo diễn từng tập

Chỉ xử lý một tập đã xác nhận hiện tại. Thứ tự đầy đủ và cấp phép từng giai đoạn xem tại [SKILL.md](../SKILL.md), thao tác trên canvas xem tại [canvasOperations.md](canvasOperations.md).

Trước khi bắt đầu, hãy đọc mục "Căn cứ chia cảnh và diễn xuất" trong [Kiến thức cảnh quay](knowledge/shotCraft.md) và thể loại đã xác nhận trong [Thể loại tự sự](knowledge/narrativeGenres.md); đọc lại quyết định phương pháp tự sự và quyết định sáng tác của tập này trên canvas kịch bản, rồi dùng các phương pháp đó hoàn thành phần chia cảnh, cảm xúc và kế hoạch diễn xuất bên dưới. Phong cách thị giác chỉ tái sử dụng các [mục phong cách](knowledge/visualStyles.md) đã xác nhận ở giai đoạn tài nguyên, không chọn lại thể loại, phong cách vẽ hoặc tách shot trước ở giai đoạn đạo diễn. Khi đã có kịch bản chốt nhưng chưa có bản ghi phương pháp, chỉ phân tích các manh mối, quan hệ và cảm xúc vốn có trong nguyên văn, không bịa thêm ý đồ sáng tác hay tình tiết.

## Đầu vào và điểm lưu

- Kịch bản chính thức lấy từ node đã xác nhận của tập đó trong `Canvas/KichBan.json`, ghi lại mã định danh node thực tế và phiên bản.
- Đọc các tài nguyên khả dụng của tập này và trạng thái đã xác nhận từ `Canvas/TaiNguyen.json`; chỉ đối chiếu tên thực tế và tham chiếu, không tạo mới tài nguyên tại đây.
- Kế hoạch đạo diễn, ý kiến thẩm định và ghi chép xác nhận được ghi vào canvas của tập đó, ví dụ `Canvas/Tap/Tap001.json`.
- Khi đã có kế hoạch sẵn, phải đọc trước rồi mới sửa; giữ lại các nội dung không chịu ảnh hưởng bởi lần chỉnh sửa này, không dùng tóm tắt trong khung chat để ghi đè lên canvas.

## Phương pháp

1. Chia cảnh theo đánh dấu cảnh sẵn có trong kịch bản; khi không có đánh dấu cảnh thì lấy sự thay đổi địa điểm, bước nhảy thời gian hoặc kết thúc một phân đoạn diễn liên tục làm ranh giới.
2. Đánh số theo trình tự tự sự `Sc1, Sc2……`, bao phủ toàn bộ các cảnh, không tự ý thêm tình tiết trong cảnh.
3. Thống kê theo từng cảnh số dòng thoại và số từ/chữ, bao gồm đối thoại, độc thoại, OS, VO và thông tin chữ cần truyền đạt; cảnh không có lời thoại thì ghi bằng không.
4. Ghi nhận theo từng cảnh mức độ đậm đặc cảm xúc từ 0–10 và tông cảm xúc trong một câu; nếu có tiến triển thì ghi rõ điểm đầu và điểm cuối.
5. Chuyển các khoảnh khắc cảm xúc then chốt thành ánh nhìn, nhịp thở, tư thế và biên độ động tác có căn cứ trong kịch bản; ghi các điểm neo nhất quán, khoảng cách không gian, nguồn âm thanh môi trường cụ thể và điểm dễ sai thành lưu ý để hạ nguồn triển khai, không dùng kho từ vựng cảm xúc để tự ý thêm hành động đập đồ, khóc lóc hay lời thoại mới.
6. Chỉ đề xuất chuyển cảnh giữa các cảnh khi bước nhảy không gian/thời gian hoặc độ chênh cảm xúc cần sự kết nối; các cảnh nối tiếp trực tiếp không cần gượng ép thêm cảnh chuyển.
7. Động tác kết nối hoặc cảnh trống (empty shot) được thêm mới bắt buộc phải đánh dấu rõ là "Chuyển cảnh đề xuất bổ sung", nêu rõ nối giữa hai cảnh nào và chờ người dùng xác nhận.

Kế hoạch đạo diễn phụ trách chia cảnh, thống kê lời thoại, cảm xúc và lưu ý; không viết trước bảng storyboard hay khởi chạy tạo sinh media.
Ánh sáng và phong cách thị giác kế thừa từ tài nguyên đã xác nhận; giai đoạn này không tự đặt ra ánh sáng xung đột mới, cũng không sắp xếp nhạc nền khi chưa được yêu cầu.
Nguyên văn lời thoại vẫn lấy kịch bản chính thức làm chuẩn; kết quả thống kê không thể trở thành căn cứ để cắt sửa lời thoại hay nén gọn cốt truyện.

## Thành quả cần ghi

Tạo mới hoặc cập nhật kế hoạch đạo diễn dễ đọc trên canvas tập này, tối thiểu bao gồm ba phần sau:

| Cảnh | Tên bối cảnh | Số dòng thoại | Số từ thoại | Mức độ cảm xúc | Tông cảm xúc |
|---|---|---|---|---|---|
| Sc1 | Địa điểm và phân đoạn diễn hiện tại trong kịch bản | Số đếm thực tế | Số đếm thực tế | 0–10 | Điểm đầu → Điểm cuối |

- Lưu ý theo từng cảnh: mã cảnh, khoảnh khắc cảm xúc cùng căn cứ diễn xuất nhìn thấy được, điểm neo nhất quán, khoảng cách không gian, nguồn âm thanh môi trường, nhắc nhở điểm dễ sai; viết rõ cách triển khai phương pháp thể loại theo nội dung thực tế của tập này, ví dụ lúc này khán giả được biết manh mối sẵn có nào, phản ứng hài cần khoảng ngừng nào, quan hệ gia đình thể hiện qua động tác sinh hoạt nào; mục nào không có có thể lược bỏ.
- Bảng chuyển cảnh giữa các cảnh: cảnh trước/sau, cách thức chuyển cảnh, nội dung kết nối cụ thể, có thuộc diện đề xuất bổ sung hay không; khi không cần chuyển cảnh thì ghi "Không".
- Ghi chép nguồn: node và phiên bản kịch bản chính thức, tham chiếu thực tế của các tài nguyên liên quan, phạm vi chỉnh sửa lần này.

## Đọc lại và xác nhận

1. Sau khi ghi xong, đọc lại canvas tập này, kiểm tra các cảnh không bị sót hay trùng, đánh số liên tục, cảm xúc và lưu ý của từng cảnh đầy đủ.
2. Đối chiếu nguồn thống kê lời thoại, căn cứ diễn xuất và chuyển cảnh đề xuất bổ sung, đảm bảo không trộn lẫn ví dụ từ kho từ vựng cảm xúc hay gợi ý sáng tác thành cốt truyện đã xác nhận.
3. Trình bày vị trí canvas, tóm tắt chia cảnh và các chuyển cảnh cần quyết định cho người dùng, nêu rõ trạng thái hiện tại là "Chờ xác nhận".
4. Chờ người dùng xác nhận hoặc đưa ra yêu cầu chỉnh sửa; nếu người dùng chỉ xác nhận một phần thì chỉ đánh dấu phần đó đạt.
5. Sau khi ghi nhận xác nhận lên canvas tập này thì dừng lại, để quy trình chính quyết định giai đoạn tiếp theo, không tự động phân tích hay tạo sinh tài nguyên phái sinh.

Khác biệt giữa nguồn và giao thức cũ xem mục ánh xạ kế hoạch đạo diễn trong [sourceMap.md](sourceMap.md).
