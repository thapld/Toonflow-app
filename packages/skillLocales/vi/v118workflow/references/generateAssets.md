# Prompt tài nguyên và tạo ảnh

Cả tài nguyên cơ bản và tài nguyên phái sinh đều hoàn thành trên `Canvas/TaiNguyen.json`. Thao tác cụ thể về node, kết nối, tạo sinh và trạng thái xem tại [canvasOperations.md](canvasOperations.md).

## Đầu vào và chuẩn bị

- Sử dụng danh sách tài nguyên, mô tả, phong cách và phạm vi tạo sinh lần này đã xác nhận; đối chiếu các node tài nguyên thực tế và ảnh hiện có.
- Trước khi thực hiện, hãy đọc các chương về phân loại tương ứng, biến thể, mẫu prompt và nghiệm thu trong [Phương pháp thiết kế tài nguyên](knowledge/assetDesign.md), sau đó đọc quy tắc chung cùng nhánh đã chọn trong [Phong cách vẽ và quy tắc thị giác](knowledge/visualStyles.md); đọc lại "Quy ước thị giác dự án" đã xác nhận từ canvas tài nguyên và cụ thể hóa thành thiết kế cho đợt này, không thể chỉ gắn thêm nhãn phong cách.
- Danh tính, độ tuổi, trang phục thường ngày và thiết lập thế giới của nhân vật xuất phát từ kịch bản và thiết kế tài nguyên đã xác nhận, không áp đặt gu thẩm mỹ cố định của một phong cách cũ nào.
- Đọc năng lực mô hình tạo ảnh hiện tại, tỷ lệ khung hình khả dụng, độ phân giải và giới hạn ảnh tham chiếu; khi tham số trong phạm vi lần này đã được xác nhận thì tiếp tục dùng theo ủy quyền đó.
- Tham số hoặc thay đổi phạm vi chưa được xác nhận phải trình bày và xác nhận trước; không được hiểu việc xác nhận prompt là cấp quyền tạo sinh không giới hạn.
- Tài nguyên phái sinh bắt buộc phải đọc ảnh cha đã xác nhận và đưa ảnh cha vào làm đầu vào hình ảnh thực tế; chỉ viết đường dẫn ảnh cha bằng chữ không được tính là đã gắn tham chiếu.

## Phương pháp thiết kế

| Tài nguyên | Nội dung khung hình | Yêu cầu có thể kiểm chứng |
|---|---|---|
| Nhân vật cơ bản | Đặc tả khuôn mặt, kèm ba góc toàn thân đầy đủ: chính diện, nghiêng và sau lưng | Kế thừa phương pháp bốn góc của đa số phong cách cũ; Quốc phong Cyber bổ sung tư liệu trên nền hạt giống khuôn mặt cũ. Danh tính, kiểu tóc, vóc dáng, trang phục nhất quán; toàn thân không bị cắt đầu hay chân, khuôn mặt rõ nét |
| Bối cảnh cơ bản | Thường là một khung hình góc nhìn chính duy nhất; Quốc phong Cyber dùng ảnh thiết lập bốn hướng 2×2 trước/phải/sau/trái chung một tâm | Chủ thể không gian rõ ràng, có chiều sâu dễ đọc; không có nhân vật, bóng người hay đường nét cơ thể người. Bốn hướng của Quốc phong Cyber phải nhất quán về cấu trúc, cao độ điểm nhìn và nguồn sáng thế giới; các phong cách vẽ khác không ghép nhiều góc nhìn |
| Đạo cụ cơ bản | Chọn tĩnh vật đơn lẻ hoặc chính/nghiêng/sau kèm chi tiết tùy theo phong cách; Điện ảnh đô thị người thật mặc định một ảnh chụp vật thể thực | Phân biệt được chất liệu, tương quan kích thước và công năng; không xuất hiện cơ thể người hay bàn tay cầm nắm, đeo giữ; tĩnh vật nhiếp ảnh có mặt đỡ và bóng đổ chân thực |
| Phái sinh nhân vật | Dùng ảnh cha để giữ danh tính, chỉ thay đổi phần thay trang phục, biến thân hoặc hình thái đã xác nhận | Nhân vật mới và cũ nhận diện được là cùng một người, phạm vi thay đổi khớp với danh sách |
| Phái sinh bối cảnh | Dùng ảnh cha để giữ cấu trúc không gian và bố cục trình bày, thay đổi khung thời gian đã xác nhận; Quốc phong Cyber tiếp tục dùng ảnh thiết lập bốn hướng | Địa điểm, bố cục chủ thể và đồ đạc bài trí cốt lõi liên tục, sự thay đổi khung thời gian rõ ràng; biến thể bốn hướng đổi khung thời gian đồng bộ, không thể chỉ đổi một ô |
| Biến thể bổ sung rõ ràng | Chỉ thiết kế thời tiết/góc máy/trạng thái bối cảnh, trạng thái đạo cụ, v.v. khi người dùng đã xác nhận riêng | Áp dụng phương pháp kiến thức tương ứng, khóa các phần không thay đổi; không thể tự ý mở rộng phạm vi tạo sinh mặc định chỉ vì trong kho kiến thức có mẫu |

Ảnh đa góc nhìn nhân vật và ảnh bốn hướng bối cảnh Quốc phong Cyber là tư liệu nhận diện tài nguyên, không đồng nghĩa với tỷ lệ thành phẩm; chọn tỷ lệ ảnh tài nguyên phù hợp theo năng lực mô hình hiện tại. Khi phương pháp bốn hướng và mô hình không thể chứa rõ ràng cùng lúc, xem cách xử lý tại [Thiết lập bối cảnh 4 hướng Quốc phong Cyber](knowledge/assetDesign.md#thiết-lập-bối-cảnh-4-hướng-quốc-phong-cyber).
Prompt viết tách bạch chủ thể, cấu trúc/chất liệu, phong cách cần thiết và hạng mục cấm, tránh dùng chuỗi từ khóa phong cách dài dòng che lấp chính tài nguyên.
Cụ thể hóa nhân vật, bối cảnh, đạo cụ theo thẻ thiết kế và mẫu trong kiến thức; giữ lại sự khác biệt giữa các nhánh như cảm giác da tự nhiên/độ nhiễu hạt mịn vừa phải của phim người thật, vết thủ công của đất sét hoặc mảng màu phẳng nguyên khối. Chỉ dùng từ phủ định độc lập khi mô hình hiện tại hỗ trợ, đồng thời kiểm tra xung đột giữa phần khẳng định và phủ định.
Ánh sáng và tông màu được xác nhận thống nhất ở tài nguyên bối cảnh để các storyboard sau kế thừa, không thể ở mỗi shot lại định nghĩa lại một nền tảng thị giác khác.

## Xác nhận prompt và tạo sinh

1. Ghi điểm nhận diện cốt lõi, các quyết định thiết kế như bảng màu/nguồn sáng/chất liệu/cách trình bày, prompt cuối cùng, nguồn ảnh tham chiếu và tham số đợt này của từng mục vào canvas tài nguyên, đồng thời liên kết phiên bản quy ước thị giác; ưu tiên tái sử dụng nội dung đã xác nhận sẵn có.
2. Đọc lại và trình bày prompt cùng phạm vi tạo sinh; nếu thiếu xác nhận thì dừng tại đây, nếu đã có ủy quyền rõ ràng thì không hỏi xin lại cùng một sự cho phép.
3. Tạo mới hoặc cập nhật node tạo ảnh và đầu vào tham chiếu thực tế theo thông tin công cụ node thời gian thực, không tự bịa trường của plugin.
4. Chỉ khởi chạy các mục đang chờ tạo sinh trong phạm vi đã xác nhận; giữ nguyên ảnh đã chọn dùng và các bản ứng viên hiện có, không mặc định chạy lại toàn bộ.
5. Ghi nhận mã định danh tác vụ/node thực tế và trạng thái "Đang tạo"; việc gửi yêu cầu không đồng nghĩa với ảnh đã thành công.
6. Truy vấn trạng thái cuối cùng bằng công cụ thời gian thực và đọc lại kết quả; khi thất bại chỉ báo đúng mục tương ứng và nguyên nhân, chỉnh sửa lại phạm vi rồi mới quyết định thử lại.
7. Chuyển sang canvas khác không đồng nghĩa với hủy tác vụ; định vị node gốc theo ghi chép để truy vấn, không khởi chạy trùng lặp cùng một tác vụ đang chờ hoàn tất.

## Nghiệm thu và xác nhận ảnh

- Xem trực tiếp các ảnh thành công để kiểm tra yêu cầu trong bảng, tính nhất quán phong cách, danh tính tham chiếu và lỗi khuyết rõ ràng; không thể chỉ dựa vào prompt để đánh giá chất lượng.
- Kiểm tra góc nhìn, vật liệu, nguồn sáng và biến đổi trạng thái theo phần nghiệm thu phân loại trong tệp kiến thức; tiêu chí "rõ ràng" không được đánh giá nhầm thành phải xóa sạch mọi lỗ chân lông chân thực, nếp gấp quần áo, vân thủ công hay độ nhiễu hạt có chủ ý của nhiếp ảnh.
- Đọc lại để xác nhận ảnh đã lưu và truy cập được, kết quả tạo sinh khớp với mục tài nguyên và quan hệ cha-con.
- Trình bày từng phương án ứng viên và vấn đề phát hiện được để người dùng chọn dùng, làm lại cục bộ hoặc giữ lại tạm thời; các phiên bản chưa được chọn dùng vẫn giữ vai trò là ứng viên.
- Sau khi người dùng xác nhận, ghi lại tham chiếu thực tế của ảnh được chọn dùng, phạm vi áp dụng và trạng thái xác nhận; canvas từng tập chỉ tham chiếu những tài nguyên này.
- Giai đoạn này kết thúc ở bước nghiệm thu tài nguyên, không tự động tạo sinh storyboard hay video; các bước sau do quy trình chính thúc đẩy dần.

## Tiêu chuẩn hoàn thành

Mọi mục trong phạm vi xác nhận đều có ảnh thực tế đọc được và trạng thái rõ ràng, hoặc liệt kê rõ các mục thất bại/bị bỏ qua.
Tài nguyên phái sinh truy xuất được tới tài nguyên cha và đầu vào ảnh cha thực tế; tài nguyên tái sử dụng không bị vô ý ghi đè.
Nguồn phương pháp đầy đủ xem ánh xạ thiết kế và tạo sinh tài nguyên tại [sourceMap.md](sourceMap.md).
