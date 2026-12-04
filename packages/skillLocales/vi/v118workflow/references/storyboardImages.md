# Tạo và nghiệm thu ảnh phân cảnh

Giai đoạn này chỉ xử lý các đơn vị sản xuất đã được xác nhận cần ảnh phân cảnh. Phương pháp tạo, truy vấn trạng thái và đọc lại xem [canvasOperations.md](canvasOperations.md).

Trước khi bắt đầu, đọc [Prompt ảnh phân cảnh và kiến thức khung hình đầu](knowledge/imagePromptCraft.md) để rà soát mẫu mô hình áp dụng, ngữ nghĩa đơn khung hình và các yêu cầu chất lượng từng mục của đơn vị sản xuất; về phong cách chỉ tra cứu mục đã xác nhận trong [Phong cách thị giác](knowledge/visualStyles.md). Kế thừa các prompt đã được phê duyệt; nếu phát hiện thiếu sót thực chất hoặc mâu thuẫn thì chỉnh sửa và xác nhận trước, không mượn việc chuyển đổi mẫu để tự ý thay đổi nội dung đã được phê duyệt.

## Đầu vào và điểm lưu

- Đọc bảng phân cảnh, đơn vị sản xuất, prompt hình ảnh và phạm vi tạo đã xác nhận từ canvas tập hiện tại, ví dụ `Canvas/Tập/Tập 001.json`.
- Ảnh tham chiếu lấy từ phiên bản tài sản đã xác nhận trong `Canvas/Tài sản.json`, đối chiếu trạng thái cha-con khớp với tình tiết của shot này.
- Nút tạo, ảnh ứng viên, ảnh được chọn và biên bản nghiệm thu đều lưu lại trong canvas tập hiện tại, giữ nguyên số shot/số phân đoạn.
- Khi lộ trình đa tham chiếu văn bản không chọn ảnh phân cảnh, ghi nhận trong tập này "Lộ trình này không cần ảnh phân cảnh" và tiếp tục theo quy trình chính, không tạo tác vụ ảnh rỗng.

## Kiểm tra trước khi tạo

1. Đọc lại nút thực tế và năng lực công cụ hiện tại, đối chiếu prompt, mẫu áp dụng, mô hình, tỷ lệ, độ phân giải, số lượng đầu vào và phạm vi lần này; JSON có cấu trúc chỉ thuộc về văn bản prompt, không trở thành trường cấu hình nút bổ sung.
2. Xác nhận từng ảnh tham chiếu thực sự đọc được, thứ tự ảnh khớp với thẻ tham chiếu trong prompt.
3. Đối chiếu ngược lại bảng phân cảnh gốc từng mục theo kiến thức hình ảnh, kiểm tra khung hình đầu giữ nguyên trạng thái tĩnh; với hành động liên tục thì lấy đúng khoảnh khắc khởi đầu thực tế, bao gồm bối cảnh đã xác nhận, toàn bộ chủ thể/vật thể then chốt, bố cục, hướng quay mặt và cảm xúc, không biến biểu cảm tĩnh thành động tác chuẩn bị, không lấy trạng thái kết quả ở bên phải mũi tên cỡ cảnh làm khung hình đầu.
4. Khung hình cuối chỉ dùng cho chế độ khung hình đầu-cuối đã được xác nhận và được mô hình hỗ trợ, kiểm tra xem nó có nhất quán với khung hình đầu cùng shot và toàn bộ hành động hay không.
5. Tiếp tục áp dụng tham số và phạm vi đã xác nhận; mọi yêu cầu mở rộng phạm vi, đổi ảnh tham chiếu hoặc làm lại đều phải báo rõ cho người dùng biết.

Ghi phiên bản nguồn, phán đoán trạng thái khởi đầu, ánh xạ tham chiếu và các mục chưa giải quyết của đợt "kiểm tra chuyển đổi hình ảnh" này vào phần giải thích đơn vị đã có của tập này. Không được chỉ kiểm tra trong khung chat, và cũng không cần tạo canvas riêng cho từng loại kiến thức.

## Thực thi

1. Dùng công cụ nút thực tế để khởi chạy phạm vi đã được cấp quyền, ghi lại thông tin trả về của nút và tác vụ thực tế.
2. Khi tác vụ mới chỉ khởi chạy, đánh dấu là "Đang tạo", không được báo cáo là "Ảnh phân cảnh đã hoàn thành".
3. Truy vấn trạng thái cuối cùng bằng công cụ trạng thái thời gian thực, giữ trạng thái độc lập cho các mục thành công và thất bại.
4. Sau khi chuyển canvas vẫn truy vấn nút gốc theo bản ghi; chuyển canvas không phải là hủy, không dựa vào đó để gửi lại cùng một tác vụ.
5. Sau khi thành công, đọc lại nút và ảnh đầu ra để xác nhận ảnh đã lưu và mở được; khi thất bại chỉ thử lại các mục đã chọn rõ ràng.

## Nghiệm thu hình ảnh

Xem thực tế từng ảnh và đối chiếu kiểm tra từng mục với phân cảnh tương ứng:

- Danh tính nhân vật, bối cảnh và đạo cụ nhất quán với tài sản đã xác nhận, không sai người, thiếu người hoặc dư chủ thể.
- Lựa chọn trạng thái cơ sở/trạng thái phái sinh chính xác, trang phục và thời điểm trong ngày không nhảy cóc vô lý trong cùng một cảnh.
- Cỡ cảnh, góc nhìn, vị trí, hướng quay mặt và trạng thái hành động của chủ thể khớp với shot gốc, khung hình đầu không làm sẵn hết cả đoạn hành động.
- Bàn tay, sự che khuất, tương tác giữa các nhân vật và quyền sở hữu đạo cụ dễ hiểu, thông tin cốt truyện then chốt không bị cắt mất hoặc vẽ sai.
- Quan hệ không gian và cảm xúc giữa các shot trước-sau trong cùng một cảnh nối tiếp được với nhau, phong cách và ánh sáng không xung đột rõ rệt với ảnh tham chiếu.
- Chủ thể và chi tiết cốt truyện then chốt rõ ràng; độ sâu trường ảnh, sương mù hoặc chất hạt đã xác nhận không được che lấp thông tin bắt buộc, không vì từ cấm trong mẫu cũ mà xóa bỏ phong cách đã được người dùng xác nhận.
- Không có phụ đề, watermark hoặc chữ giao diện ngoài ý muốn; chữ trong cảnh theo yêu cầu kịch bản được kiểm tra theo thiết kế tương ứng.

Với hình ảnh phản chiếu, đối chiếu danh tính, hành động và phần nhìn thấy được dựa trên mặt gương/mặt nước và vị trí máy quay thực tế, không lật trái-phải một cách máy móc. Khi công cụ hiện tại chưa có khả năng xem ảnh thì ghi nhận chờ người dùng xem trước, không dựa vào đường dẫn hoặc trạng thái tạo để tuyên bố đã xem ảnh.

## Đọc lại và xác nhận của người dùng

1. Gắn các ứng viên thực tế và ghi chú vấn đề vào đúng đơn vị sản xuất tương ứng, không được chỉ liệt kê danh sách lỗi trong khung chat.
2. Trình bày ảnh, số shot tương ứng và kết luận kiểm tra ngắn gọn để người dùng xác nhận chọn dùng, chỉnh sửa prompt, làm lại hoặc bỏ qua.
3. Ảnh thành công nhưng chưa được xác nhận chọn dùng vẫn giữ làm ứng viên, không được tự động dùng làm đầu vào video đã nghiệm thu.
4. Sau khi người dùng chốt, ghi lại tham chiếu thực tế của ảnh được chọn và đọc lại để xác nhận đã lưu thành công.
5. Bỏ qua shot cần khung hình đầu sẽ khiến đầu vào video tương ứng bị thiếu, phải ghi nhận chờ xử lý, không được âm thầm chuyển sang lộ trình khác.
6. Lưu danh sách hoàn thành/thất bại/bỏ qua trên canvas tập hiện tại, dừng giai đoạn này lại, không tự động khởi chạy tác vụ video.

Chuẩn bị video tiếp theo xem [videoProduction.md](videoProduction.md), nguồn gốc phiên bản cũ xem [sourceMap.md](sourceMap.md).
