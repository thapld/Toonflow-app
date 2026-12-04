# Danh sách tài nguyên cơ bản

Giai đoạn này trích xuất nhân vật, bối cảnh và đạo cụ từ kịch bản đã xác nhận để lập danh sách tài nguyên duy nhất cho toàn dự án; không tự động tạo ảnh ở bước này.

## Đầu vào

- Các node kịch bản đã xác nhận được đưa vào đợt này, cùng số tập và số cảnh tương ứng.
- Tài nguyên sẵn có, tên chuẩn, tên gọi khác (bí danh), thiết lập thị giác và trạng thái xác nhận trên canvas tài nguyên tổng.
- Phong cách vẽ, bối cảnh thời đại, tỷ lệ khung hình đã xác nhận và ảnh tham chiếu nhân vật hoặc bối cảnh do người dùng cung cấp.

## Nạp kiến thức trước khi thực hiện

- Đọc mục "Căn cứ thiết kế và ghi chép trên canvas" trong [Phương pháp thiết kế tài nguyên](knowledge/assetDesign.md), rồi đọc các chương về nhân vật, bối cảnh hoặc đạo cụ theo nhóm cần trích xuất.
- Đọc quy tắc chung và tiểu mục của phong cách vẽ đã xác nhận trong [Phong cách vẽ và quy tắc thị giác](knowledge/visualStyles.md); nếu chưa chọn phong cách vẽ thì đề xuất các phương án có sự phân biệt trước, không mặc định một gu thẩm mỹ nào.
- Ghi cụ thể chất liệu truyền đạt (medium), bảng màu, ranh giới tạo hình nhân vật, nguồn sáng bối cảnh và cách biểu đạt chất liệu thành mục "Quy ước thị giác dự án" trên canvas tài nguyên; không thể chỉ đăng ký mỗi tên phong cách vẽ.

## Phương pháp thực hiện

1. Đọc lại kịch bản và canvas tài nguyên tổng theo [Thao tác trên canvas](canvasOperations.md), nhận diện các tài nguyên hiện có trước rồi mới bổ sung mục mới.
2. Nhận diện theo từng cảnh các nhân vật thực sự xuất hiện, địa điểm và các đạo cụ có chức năng kịch bản hoặc thị giác độc lập.
3. Với nhiều cách gọi cho cùng một nhân vật, thống nhất về một tên chuẩn và đăng ký tên gọi khác; nếu trùng tên nhưng khác thực thể thì phải phân biệt rõ ràng, không được gộp chỉ dựa trên chuỗi ký tự giống nhau.
4. Mô tả nhân vật mới bao gồm ngoại hình, trang phục và khí chất đã biết; các thông tin như giới tính đã nêu rõ phải trung thành với kịch bản, thông tin chưa biết đánh dấu là chờ xác định.
5. Mô tả bối cảnh bao gồm không gian, ánh sáng, đồ đạc bài trí cố định và tông màu; các trạng thái như ngày/đêm của cùng một địa điểm thì ghi nhận trước dưới dạng nhu cầu biến thể, không tạo trùng lặp tài nguyên cơ bản.
6. Mô tả đạo cụ bao gồm hình dáng, màu sắc, chất liệu, kích thước hoặc hiệu ứng đặc biệt; đồ bài trí cố định và vật dụng thông thường chỉ tách mục riêng khi tác động độc lập tới cốt truyện.
7. Mỗi mục ghi rõ tập xuất hiện, số cảnh và nguồn kịch bản; cùng một tài nguyên được tái sử dụng xuyên tập, kịch bản mới thêm vào chỉ bổ sung liên kết và nhu cầu biến thể cần thiết.
8. Các lựa chọn ngoại hình không có căn cứ trong kịch bản thì liệt kê thành đề xuất thiết kế để chờ xác nhận; không được coi suy đoán là sự thật đã định của kịch bản.
9. Điền đủ thẻ thiết kế theo kiến thức cho từng mục: điểm nhận diện cốt lõi, cách trình bày, sự thật và đề xuất, phạm vi áp dụng; nhân vật tránh trùng mặt, bối cảnh phải đọc rõ bố cục, đạo cụ phải đọc rõ cấu trúc và công năng. Bước này chỉ viết thiết kế, không khởi chạy tạo ảnh.

## Ghi vào canvas tài nguyên tổng

Vị trí mặc định là `Canvas/TaiNguyen.json` trong không gian làm việc; toàn dự án chỉ duy trì duy nhất canvas tài nguyên tổng này.

- Node "Chỉ mục tài nguyên cơ bản" ghi phân loại, tên gọi, phạm vi xuất hiện và định vị node tài nguyên thực tế.
- Lưu các node mô tả tài nguyên được nhóm theo nhân vật, bối cảnh, đạo cụ; mỗi tài nguyên cơ bản có một bản ghi duy nhất có thể tham chiếu lâu dài.
- Quy ước thị giác dự án và từng quyết định thiết kế đều lưu trên canvas tài nguyên tổng, các tài nguyên cùng tham chiếu một phiên bản quy ước; ghi tách biệt sự thật kịch bản, tham chiếu của người dùng và đề xuất chờ xác nhận.
- Tài nguyên đã có thì cập nhật thông tin xuất hiện tại chỗ và giữ nguyên thiết lập thị giác đã xác nhận; không được tạo lại cùng một tài nguyên chỉ vì có tập mới đưa vào.
- Canvas kịch bản lưu định vị nguồn của danh sách tài nguyên; canvas sản xuất từng tập chỉ ghi nhận tham chiếu của tập đó, không sao chép thành một phiên bản chính độc lập.
- Mọi định vị node đều dùng giá trị trả về thực tế từ công cụ và đọc lại để đối chiếu theo [Thao tác trên canvas](canvasOperations.md).

Danh sách tối thiểu phải bao gồm:

| Tên chuẩn / Tên gọi khác | Phân loại | Mô tả thị giác và căn cứ | Tập / Cảnh xuất hiện | Nhu cầu biến thể | Trạng thái xác nhận |
|---|---|---|---|---|---|
| Tên thực thể duy nhất | Nhân vật/Bối cảnh/Đạo cụ | Đặc điểm đã biết và mục chờ xác định | Định vị kịch bản thực tế | Ngày/đêm, thay trang phục, v.v. | Chờ xác nhận/Đã xác nhận |

## Cổng chất lượng và xác nhận

- Toàn bộ danh sách đều xuất phát từ kịch bản đã xác nhận lần này; không đưa bản thân văn bản cốt truyện thành tài nguyên, cũng không bịa đặt tài nguyên không xuất hiện.
- Không bỏ sót nhân vật, bối cảnh hay đạo cụ cốt truyện chủ chốt; các tên gọi khác đã được gom về tên chuẩn, thực thể trùng tên khác bản thể không bị gộp nhầm.
- Phân biệt rõ tài nguyên cơ bản và nhu cầu biến thể; mô tả phục vụ được cho thiết kế thị giác tiếp theo, sự thật đã biết tách riêng khỏi đề xuất.
- Đã áp dụng kiến thức phong cách vẽ tương ứng; chất liệu và cách trình bày của nhân vật, bối cảnh, đạo cụ không trộn lẫn các chất liệu truyền đạt loại trừ nhau, các quyết định thị giác có nội dung cụ thể để người dùng xác nhận.
- Tập và số cảnh xuất hiện truy xuất được về node kịch bản; tài nguyên sẵn có được tái sử dụng mà không làm mất thiết lập đã xác nhận.
- Sau khi ghi xong, đọc lại chỉ mục và các node tài nguyên để kiểm tra số lượng, phân loại, mục trùng lặp và liên kết xuất hiện.
- Trình bày tài nguyên thêm mới, tài nguyên tái sử dụng, nhu cầu biến thể và thiết kế chờ định đoạt, chờ người dùng xác nhận rõ ràng.
- Khi người dùng chỉnh sửa cục bộ, chỉ cập nhật các tài nguyên liên quan và kiểm tra những tập bị ảnh hưởng, không làm lại toàn bộ kho tài nguyên.

Sau khi xác nhận, chuyển sang [Tạo ảnh tài nguyên](generateAssets.md); việc xác nhận danh sách không đồng nghĩa với cấp quyền tạo ảnh hoặc đã nghiệm thu ảnh.

## Cơ sở từ phiên bản cũ

`src/routes/script/extractAssets.ts`, `src/lib/initDB.ts` và `scriptAssetExtraction` trong `src/lib/fixDB.ts`.
