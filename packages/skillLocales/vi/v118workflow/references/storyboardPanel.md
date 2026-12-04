# Hiện thực hóa bảng phân cảnh thành nút trên canvas

Đầu vào là bảng phân cảnh đã xác nhận, đầu ra là các đơn vị sản xuất có thể kiểm chứng trên canvas tập hiện tại; giai đoạn này không khởi chạy tác vụ tạo ảnh hoặc video.
Chi tiết về công cụ nút và các trường xem [canvasOperations.md](canvasOperations.md), không được sao chép XML bảng phân cảnh cũ.

## Điều kiện tiên quyết

- Đọc lại kế hoạch đạo diễn, bảng phân cảnh và biên bản xác nhận đã chốt từ canvas tập hiện tại, ví dụ `Canvas/Tập/Tập 001.json`.
- Đối chiếu tài sản được chọn và ảnh thực tế từ `Canvas/Tài sản.json`; khi cần rà soát lại lời thoại chính thức thì quay về `Canvas/Kịch bản.json`.
- Đọc năng lực mô hình và nút theo thời gian thực để xác nhận hiện tại áp dụng lộ trình đa tham chiếu văn bản hay khung hình đầu; không ép chọn theo thương hiệu cố định.
- Mô hình, tham số và phạm vi đã xác nhận tiếp tục có hiệu lực; mọi thay đổi về lộ trình đều phải giải thích trước tác động lên số lượng nút và đầu vào rồi mới xác nhận.
- Khi bảng phân cảnh có mục "chờ tư liệu/chờ xác nhận phương án", chỉ lập đơn vị thực thi cho tập hợp con đã được người dùng xác nhận và đủ phụ thuộc, giữ nguyên từng số shot/số phân đoạn gốc; các mục chưa giải quyết giữ nguyên văn bản đầy đủ và ghi nhận khoảng trống, không tính là bảng đã hoàn thành. Trong phân đoạn đa tham chiếu, nếu bất kỳ shot bắt buộc nào bị cản trở thì cả phân đoạn chuyển sang chờ xử lý, không được xóa shot đó đi để tạo các shot còn lại.

Đọc kiến thức theo lộ trình trước rồi mới chuyển thành nút: lộ trình A đọc phần chọn chế độ và ràng buộc dùng chung trong [Chế độ và mẫu video](knowledge/videoPromptCraft.md) để xác minh các phân đoạn đã xác nhận có thể được chế độ hiện tại đáp ứng; lộ trình B đọc đầy đủ [Prompt ảnh phân cảnh và kiến thức khung hình đầu](knowledge/imagePromptCraft.md), chọn mẫu văn bản đoạn tiếng Trung hoặc nội dung JSON tiếng Anh tùy theo mô hình ảnh thực tế. Cả hai lộ trình đều dùng phần không gian và tính liên tục trong [Kiến thức góc máy](knowledge/shotCraft.md) để đối chiếu sự tiếp nối; về phong cách chỉ lấy các mục đã xác nhận trong [Phong cách thị giác](knowledge/visualStyles.md). Giai đoạn này chỉ chuẩn bị nút và phần giải thích, không khởi chạy tác vụ chỉ vì đã đọc thấy mẫu tạo.

## Lộ trình A: Đa tham chiếu văn bản

1. Mỗi phân đoạn đã xác nhận lập một đơn vị sản xuất video, giữ nguyên thứ tự phân đoạn và thời lượng đã định, không gộp lại hoặc tách lại; nếu mô hình/chế độ không thể đáp ứng phân đoạn nhiều shot gốc thì quay lại xác nhận phân cảnh/chế độ, không được ép đổi sang Seedance hoặc xóa shot.
2. Lưu toàn bộ văn bản các shot, lời thoại, hiệu ứng âm thanh và trình tự thời gian của phân đoạn đó vào phần giải thích dễ đọc; không được dùng tóm tắt để thay thế phân cảnh gốc.
3. Tham chiếu ảnh tài sản đã xác nhận của phân đoạn đó và chuẩn bị các đầu vào tham chiếu khác tùy theo hỗ trợ của mô hình; không bắt buộc phải tải lên mọi tài sản.
4. Tiếp nối các phân đoạn trong cùng một cảnh sử dụng trạng thái kết thúc/bắt đầu của bảng phân cảnh đã xác nhận; khi chuyển cảnh không tự bịa thêm hành động liên tục.
5. Không bắt buộc tạo ảnh phân cảnh; chỉ chuẩn bị thêm khi người dùng chọn rõ ràng và mô hình hỗ trợ phương thức tham chiếu tương ứng.

## Lộ trình B: Khung hình đầu

1. Mỗi shot đã xác nhận lập một đơn vị sản xuất video độc lập, số thứ tự shot và thời lượng đơn shot khớp với bảng phân cảnh.
2. Chuẩn bị nút ảnh khung hình đầu cho shot đó: khoảnh khắc tĩnh giữ nguyên theo mô tả gốc, hành động liên tục lấy đúng khoảnh khắc khởi đầu thực tế, không được đồng loạt biến các trạng thái vốn có như đứng, nhìn chằm chằm, cười lạnh thành "sắp sửa xảy ra"; phần giải thích video giữ nguyên toàn bộ quá trình hành động.
3. Các cỡ cảnh phức hợp như "Viễn cảnh→Cận cảnh" lấy cỡ cảnh khởi đầu để tạo khung hình đầu, không được vẽ thẳng trạng thái kết quả thành khung hình đầu.
4. Viết prompt bằng mẫu đầy đủ của mô hình phù hợp trong kiến thức hình ảnh, giữ nguyên từng mục về chủ thể thị giác, vật thể then chốt, quan hệ không gian, hướng quay mặt, cảm xúc và bối cảnh, gắn đầu vào ảnh thực tế của tài sản đã xác nhận. JSON của Nanobanana là nội dung prompt, không được dùng các trường như role/shot/negative bên trong nó làm tham số công cụ nút.
5. Chỉ chuẩn bị khung hình cuối khi mô hình hiện tại hỗ trợ khung hình đầu-cuối và người dùng đã chọn chế độ đó; không mặc định thêm tác vụ khung hình cuối cho mọi shot.

## Quy tắc tham chiếu và prompt

- Mỗi thẻ tham chiếu tương ứng với một đầu vào media thực tế, số thứ tự của ảnh, video hoặc âm thanh căn cứ theo thứ tự đầu vào thực tế của nút hiện tại; `@ẢnhN` không phải cú pháp dùng chung cho mọi mô hình.
- Khi thiếu ảnh phải sửa đầu vào hoặc xác nhận lại phạm vi tham chiếu trước, không được xóa một mục ảnh đi mà vẫn giữ nguyên số thứ tự bị lệch.
- Vị trí đứng và hướng quay mặt của nhân vật trong cùng một cảnh nối tiếp theo mô tả phân cảnh đã xác nhận; các thay đổi cần thiết phải có căn cứ tự sự hoặc hành động.
- Prompt ảnh phân cảnh không chứa lời thoại và hiệu ứng âm thanh, nhưng phần giải thích video của đơn vị này phải giữ đầy đủ chúng.
- Phong cách và ánh sáng mà ảnh bối cảnh đã đảm nhận phải giữ nhất quán, không đưa thêm thiết lập xung đột.
- Nút đầu vào và nút tạo giữ quan hệ rõ ràng, tránh nhầm lẫn thẻ giải thích thành tác vụ tạo đã được cấu hình.

## Thành quả kiểm chứng được

Trên canvas tập hiện tại có thể nhìn thấy số shot/số phân đoạn, văn bản phân cảnh gốc, thời lượng, lộ trình, tham chiếu tài sản thực tế và nút chờ tạo của từng đơn vị.
Số lượng đơn vị video của lộ trình đa tham chiếu văn bản bằng số phân đoạn đã được xác nhận lần này và đủ phụ thuộc; số lượng đơn vị video của lộ trình khung hình đầu bằng số dòng shot đã được xác nhận lần này và đủ phụ thuộc. Liệt kê riêng tổng số theo kế hoạch gốc và số lượng chờ xử lý; chỉ khi bao phủ toàn bộ mới bằng đúng tổng số phân đoạn/dòng shot của cả tập.
Đơn vị cần ảnh có prompt chỉnh sửa được và đầu vào tham chiếu thực tế; đơn vị không cần ảnh đánh dấu rõ lựa chọn đó.
Phần giải thích trong tập này của từng đơn vị đồng thời lưu: lý do chọn mẫu/chế độ, phán đoán ngữ nghĩa của khung hình đầu hoặc khung hình cuối, cỡ cảnh và trạng thái khởi đầu, chuẩn không gian/thay đổi trong cùng cảnh, thứ tự tham chiếu thực tế và ánh xạ mục đích sử dụng. Toàn bộ phân cảnh gốc và âm thanh lưu trong phần giải thích dễ đọc; bước chuẩn bị video tiếp theo mới viết prompt thực thi video đầy đủ cho chế độ đó.
Bố cục sắp xếp theo thứ tự đọc và sản xuất, tài sản vẫn lưu tại canvas tài sản thống nhất, không được lập kho tài sản chính thức thứ hai.

## Đọc lại và xác nhận

Đọc lại các nút thực tế, đối chiếu từng mục xem số lượng, số shot/số phân đoạn, thời lượng, thứ tự tham chiếu và các trường công cụ đã được lưu chính xác hay chưa.
Trình bày canvas tập hiện tại, lộ trình áp dụng và phạm vi tạo dự kiến, chờ người dùng xác nhận các đơn vị sản xuất và prompt.
Sau khi xác nhận thì ghi nhận trạng thái và dừng lại; nếu cần ảnh phân cảnh thì chuyển sang [storyboardImages.md](storyboardImages.md), ngược lại chuyển sang bước chuẩn bị video.
Các trường dư thừa của bảng điều khiển phiên bản cũ và khác biệt chế độ xem [sourceMap.md](sourceMap.md).
