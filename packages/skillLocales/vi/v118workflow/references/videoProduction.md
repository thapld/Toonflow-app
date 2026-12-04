# Chuẩn bị, tạo và nghiệm thu video

Quy trình này có ba điểm dừng xác nhận độc lập, không được bỏ qua một lần. Toàn bộ thành quả lưu lại trong canvas tập hiện tại, ví dụ `Canvas/Tập/Tập 001.json`.
Chi tiết về nút, khám phá công cụ, trạng thái và thao tác tệp xem [canvasOperations.md](canvasOperations.md).

Trước khi chuẩn bị, đọc [Chế độ video, mẫu mô hình và kiến thức âm thanh](knowledge/videoPromptCraft.md): đọc phần chọn chế độ và ràng buộc dùng chung trước, sau đó đọc đầy đủ mẫu phù hợp thực tế lần này gồm Seedance ba đoạn, Wan khung hình đầu đơn, khung hình đầu/đầu-cuối dùng chung hoặc đa tham chiếu dùng chung, cuối cùng đọc phần ghi chép và nghiệm thu của tập này. Không được chỉ lấy tên mẫu; cần điền thực tế số shot gốc, hành động, lời thoại, âm thanh và tham chiếu thật của tập này. Về phong cách chỉ tra cứu mục đã xác nhận trong [Phong cách thị giác](knowledge/visualStyles.md); khi có nghi ngờ về canh thời lượng hoặc sự tiếp nối thì đọc lại phần tương ứng trong [Kiến thức góc máy](knowledge/shotCraft.md).

## 1. Chuẩn bị video

Đầu vào gồm bảng phân cảnh đã xác nhận, đơn vị sản xuất, ảnh tài sản được chọn và ảnh phân cảnh đã xác nhận mà lộ trình đã chọn yêu cầu.
Lời thoại chính thức lấy theo `Canvas/Kịch bản.json`; tham chiếu tài sản lấy từ `Canvas/Tài sản.json`, không tạo bản sao tài sản chính thức mới.

1. Đọc các đầu vào, số lượng tham chiếu, thời lượng, độ phân giải, tỷ lệ, âm thanh và chế độ mà mô hình video hiện tại thực sự hỗ trợ, không ép dùng Seedance.
2. Lộ trình đa tham chiếu văn bản chuẩn bị một video cho mỗi phân đoạn; lộ trình khung hình đầu chuẩn bị một video cho mỗi shot, chỉ thêm khung hình cuối khi được hỗ trợ và đã chọn chế độ khung hình đầu-cuối.
3. Thời lượng đơn vị chịu ràng buộc đồng thời bởi giới hạn tối đa 15 giây của v1.1.8 và giới hạn tối đa của mô hình hiện tại; các mốc thời lượng rời rạc hoặc đầu vào không tương thích phải quay lại xác nhận phân cảnh/chế độ.
4. Chọn mẫu phù hợp trong tài liệu kiến thức dựa trên mô hình/chế độ đầu vào thực tế, viết prompt thực thi đầy đủ cho từng đơn vị: chủ thể và bối cảnh, số shot gốc và toàn bộ các shot con, trạng thái đầu-cuối của hành động, chuyển động máy quay, trình tự thời gian, lời thoại đầy đủ và hiệu ứng âm thanh cụ thể. Nếu mẫu yêu cầu một shot liên tục duy nhất nhưng gặp phân đoạn nhiều shot đã xác nhận thì quay lại xác nhận phân cảnh/chế độ, không được xóa shot để ép vừa định dạng.
5. Giữ nguyên ngôn ngữ gốc và nguyên văn của lời thoại, phân biệt giữa đối thoại, OS và VO; chỉ người đang nói mới thực hiện khẩu hình tương ứng, không được để lời dẫn tự động biến thành nhân vật mở miệng nói.
6. Thiết lập thẻ tham chiếu theo `{{ref N}}` của môi trường hiện tại và thứ tự đầu vào media thực tế rồi đối chiếu ánh xạ tương thích, không coi `@ẢnhN` hay XML cũ là giao thức dùng chung; ghi rõ mục đích sử dụng thực tế của ảnh, video và âm thanh, khi thiếu ảnh phân cảnh không được bịa tham chiếu bố cục và cũng không vì thế mà bỏ mất tham chiếu tài sản thật.
7. Khi thiếu ảnh, âm thanh không được hỗ trợ hoặc vượt quá giới hạn tham chiếu, phải điều chỉnh phương án và xác nhận trước, không được tự ý bỏ bớt đầu vào rồi tạo thẳng.
8. Sau khi ghi nút video và phần giải thích thì đọc lại để đối chiếu số shot/số phân đoạn, thứ tự, prompt, thời lượng, đầu vào media thực tế và đường cơ sở đầu ra đã có; phần thân mẫu chỉ viết nội dung thực thi, ý kiến rà soát giữ lại trong phần giải thích dễ đọc.

Lưu trong phần giải thích sản xuất đã có của tập này: lựa chọn mẫu và lý do, mô hình/chế độ, prompt thực thi đầy đủ, quan hệ đối ứng số shot gốc, lời thoại/OS/VO kèm người nói và khẩu hình, căn cứ âm sắc, phiên bản nguồn tham chiếu và ánh xạ đầu vào thực tế, trạng thái đầu-cuối cùng sự tiếp nối trước-sau. Khi không có mẫu giọng nói thật thì không bịa tham chiếu âm thanh, khi không có năng lực âm thanh thì không cam kết tạo lời thoại/âm sắc; không thêm mới bản sao tài sản chính thức tại bước này.

**Điểm dừng A: Xác nhận chuẩn bị.** Trình bày prompt, mô hình/chế độ, tham số, số lượng đơn vị và phạm vi, chờ người dùng xác nhận hoặc chỉnh sửa.
Ghi phạm vi đã xác nhận ngược lại vào canvas tập hiện tại rồi dừng lại; việc xác nhận nội dung chuẩn bị không tự động đồng nghĩa với cấp quyền khởi chạy tạo video.

## 2. Tạo video

Điều kiện đầu vào: bước chuẩn bị đã thông qua và đã nhận được chỉ thị tạo video cho lô này; cùng một phạm vi đã cấp quyền rõ ràng không xác nhận lặp lại.

1. Đọc lại kết quả chuẩn bị để bảo đảm mục tiêu tạo và phạm vi được cấp quyền vẫn khớp nhau, thay đổi tham số không được âm thầm có hiệu lực.
2. Khởi chạy phạm vi đã xác nhận thông qua công cụ nút được phát hiện theo thời gian thực, giữ lại các ứng viên cũ và phiên bản đã chọn trước đó.
3. Ghi lại định danh nút/tác vụ thực tế và trạng thái "Đang tạo", dùng công cụ trạng thái khả dụng hiện tại để truy vấn trạng thái cuối cùng.
4. Sau khi chuyển canvas vẫn tiếp tục truy vấn theo định danh thực tế; không được hiểu nhầm việc rời trang là hủy tác vụ rồi đặt lệnh lặp lại.
5. Sau khi thành công, đọc lại đầu ra video và mở ra xác minh, nếu thất bại thì ghi nhận đơn vị tương ứng và nguyên nhân; yêu cầu thành công không đồng nghĩa video thành công.
6. Ghi riêng các mục thành công, thất bại và vẫn đang xử lý về tập hiện tại; các mục chưa hoàn thành không tính vào hoàn tất bàn giao.

**Điểm dừng B: Xác nhận kết quả tạo.** Trình bày các ứng viên phát được và phạm vi thất bại, chờ người dùng quyết định nghiệm thu, thử lại cục bộ hoặc chỉnh sửa.
Khi chưa có chỉ thị rõ ràng không tự động chạy lại mục thất bại, không đánh dấu toàn bộ ứng viên thành công thành bản dựng hoàn chỉnh đã chọn.

## 3. Nghiệm thu và bàn giao video

Điều kiện đầu vào: người dùng xác nhận bước vào nghiệm thu hoặc yêu cầu rõ ràng chọn clip/bàn giao. Phát thực tế các ứng viên, đối chiếu kiểm tra với bảng phân cảnh và lời thoại:

- Danh tính, hình thái nhân vật, bối cảnh và đạo cụ nhất quán, hành động và góc máy khớp với phân cảnh đã xác nhận, không bị thiếu sự kiện then chốt.
- Lời thoại đầy đủ, đúng người nói, quan hệ giữa OS/VO và khẩu hình chính xác, hiệu ứng âm thanh phù hợp bối cảnh; kiểm tra âm thanh theo đúng năng lực mô hình thực tế.
- Thời lượng thực tế, tỷ lệ và độ rõ nét dùng được, hành động, bối cảnh và cảm xúc giữa các phân đoạn liền mạch, không bị cắt cụt rõ rệt hoặc thừa đoạn cuối.
- Tệp video đọc được và khớp đúng đơn vị tương ứng; ghi nhận khác biệt giữa các ứng viên, vị trí có vấn đề và phiên bản khuyên dùng.

Ghi lại bằng chứng đã xem thực tế và mốc thời gian có vấn đề về tập hiện tại theo phương pháp nghiệm thu trong kiến thức video. Khi công cụ hiện tại không thể phát/hiểu video hoặc đọc track âm thanh, nhờ người dùng xem trước và phản hồi lại đồng thời giữ trạng thái "Chờ người dùng kiểm chứng", không được dùng đường dẫn đọc được, trạng thái thành công hay đầu ra cũ để giả mạo như đã xem và đã nghe.

**Điểm dừng C: Xác nhận chọn dùng và bàn giao.** Trình bày ý kiến nghiệm thu từng đơn vị, phương án chọn clip và thứ tự, chờ người dùng chốt chọn dùng hoặc phạm vi làm lại.
Sau khi người dùng xác nhận, ghi lại kết quả chọn dùng và tham chiếu video thực tế về canvas tập hiện tại, giữ lại các ứng viên chưa chọn và bản ghi vấn đề.

## Ranh giới bàn giao

Mặc định bàn giao là các phân đoạn sắp xếp theo thứ tự đã xác nhận kèm danh sách chi tiết, ghi rõ số tập, số shot/số phân đoạn, thời lượng thực tế, tham chiếu tệp và các mục chưa giải quyết.
Khi người dùng yêu cầu ghép nối hoàn chỉnh, kiểm tra xác nhận trước xem môi trường hiện tại có năng lực ghép nối khả dụng hay không rồi mới xác nhận phương án cụ thể; khi không có năng lực đó thì bàn giao rõ ràng dưới dạng các phân đoạn.
Chỉ sau khi đã thực sự ghép nối, đọc lại tệp và phát kiểm chứng thì mới được gọi là bản hoàn chỉnh của tập này; không được lấy danh sách hoặc tác vụ chưa chạy để giả làm đã xuất xong.
README phiên bản cũ có nhắc đến xuất ghép nối, nhưng tag đó không cung cấp route xuất sản xuất có thể tái sử dụng theo đó, không được bịa API cũ.
Thư mục bàn giao được tổ chức lưu theo dự án đã xác nhận, nút canvas giữ tham chiếu thực tế; không tự ý di chuyển hoặc xóa bản gốc đã tạo.
Sau khi ghi ngược trạng thái bàn giao của tập này thì dừng lại; tập tiếp theo vẫn thực hiện từng giai đoạn theo quy trình chính, không được mở rộng xác nhận của tập này sang toàn bộ các tập.

Ranh giới giữa bàn làm việc phiên bản cũ và nút hiện tại xem [sourceMap.md](sourceMap.md).
