# Phân tích tài nguyên phái sinh

Phân tích các biến thể thị giác cần thiết cho kịch bản đã xác nhận hiện tại và những thiết kế người dùng yêu cầu bổ sung rõ ràng; không tạo ảnh ở giai đoạn này. Thao tác trên canvas xem tại [canvasOperations.md](canvasOperations.md).

## Đầu vào và điểm lưu

- Đọc kịch bản chính thức của tập này từ `Canvas/KichBan.json`; đọc tài nguyên cơ bản, các biến thể đã có và trạng thái xác nhận từ `Canvas/TaiNguyen.json`.
- Phán đoán trực tiếp dựa trên kịch bản và mô tả tài nguyên, không yêu cầu kế hoạch đạo diễn phải cung cấp "danh sách dự kiến phái sinh" kiểu cũ.
- Danh sách phái sinh và quan hệ cha-con được ghi thống nhất vào `Canvas/TaiNguyen.json`; canvas của tập này chỉ giữ tham chiếu và ghi chú các cảnh quay áp dụng.
- Tài nguyên cha bắt buộc phải tồn tại thực tế; khi thiếu tài nguyên cơ bản thì ghi lại phần thiếu và quay về giai đoạn tài nguyên cơ bản, không bịa node cha hoặc âm thầm tạo mới tài nguyên cơ bản.

## Nạp kiến thức trước khi thực hiện

- Đọc mục phân tầng tạo hình nhân vật và biến thể bối cảnh trong [Phương pháp thiết kế tài nguyên](knowledge/assetDesign.md); khi gặp yêu cầu trạng thái đạo cụ hoặc hạng mục bổ sung rõ ràng từ người dùng thì đọc thêm chương tương ứng.
- Đọc nhánh hiện tại của [Phong cách vẽ và quy tắc thị giác](knowledge/visualStyles.md), đồng thời đọc lại "Quy ước thị giác dự án", thẻ thiết kế tài nguyên cha và ảnh cha đã xác nhận trên canvas tài nguyên.
- Dùng kiến thức để cụ thể hóa "hạng mục bất biến, hạng mục được phép biến đổi, biến đổi kéo theo của chất liệu/ánh sáng" và ghi vào canvas tài nguyên; việc có sẵn kiến thức thiết kế không đồng nghĩa với việc mở rộng phạm vi trích xuất mặc định ở bảng dưới.

## Phạm vi trích xuất tự động mặc định

| Loại | Có thể trích xuất | Không trích xuất |
|---|---|---|
| Nhân vật | Thay toàn bộ trang phục, hiệu ứng biến thân, thay đổi hình thái về vóc dáng hoặc cấu trúc | Biểu cảm nhất thời, viền mắt đỏ hoe, đặc tả cục bộ tay/mắt/miệng, tư thế trong một cảnh quay đơn lẻ |
| Bối cảnh | Biến thể theo khung thời gian của cùng một địa điểm như cảnh ngày, cảnh đêm, sáng sớm, hoàng hôn | Chỉ đổi góc máy, thay đổi thời tiết, trạng thái hư hại |
| Đạo cụ | Quy trình này không tự động tạo phái sinh | Mọi biến thể trạng thái của đạo cụ |

Đây là ranh giới trích xuất mặc định của v1.1.8. Khi người dùng yêu cầu rõ ràng thiết kế bổ sung như thời tiết, góc máy hoặc trạng thái đạo cụ, hãy ghi lại yêu cầu đó và áp dụng trực tiếp phương pháp kiến thức tương ứng, không bị giới hạn bởi các mục loại trừ mặc định trong bảng; nếu đã có yêu cầu rõ ràng thì không hỏi lại xem có cần không, chỉ xác nhận phần thiết kế và phương án tạo sinh chưa chốt.
Việc trích xuất tự động mặc định lấy các trạng thái tài nguyên ổn định, tái sử dụng được và làm thay đổi nhận diện ngoại hình tổng thể làm chuẩn; việc một chi tiết được viết quan trọng trong cốt truyện không đồng nghĩa bắt buộc phải tạo mới tài nguyên. Ảnh tham chiếu bổ sung đã được người dùng xác nhận có thể giữ nguyên cùng một danh tính và ngoại hình, chỉ thay đổi góc máy hoặc trạng thái chỉ định.
Nếu cùng một trạng thái đã có ảnh được xác nhận thì ưu tiên tái sử dụng; nếu đã có bản chờ duyệt thì tiếp tục chỉnh sửa bản đó, không tạo trùng biến thể cùng tên.
Mỗi tài nguyên cơ bản thường chỉ cần 1–5 biến thể có căn cứ; khi không có nhu cầu thì giữ bằng không.

## Phân tích và ghi nhận

1. Đối chiếu từng tài nguyên với kịch bản và nhu cầu rõ ràng của người dùng, ghi lại số cảnh, câu văn cụ thể hoặc căn cứ yêu cầu dẫn tới sự thay đổi.
2. Phân biệt trạng thái cơ bản và trạng thái mục tiêu, viết rõ "Khác biệt so với trạng thái cơ bản" và "Đặc điểm danh tính cần giữ nguyên".
3. Khi trích xuất tự động mặc định, kiểm tra xem sự thay đổi có thể biểu đạt bằng hành động, biểu cảm hoặc bố cục trong một lần storyboard hay không; nếu được thì không tạo phái sinh; đối với ảnh tham chiếu biến thể độc lập mà người dùng đã yêu cầu rõ thì lập bản nháp thiết kế theo phạm vi đó.
4. Đối chiếu các biến thể đã có để tái sử dụng hoặc chỉnh sửa; chỉ tạo bản nháp mới cho những trạng thái chưa có bản ghi tương ứng.
5. Ghi vào canvas tài nguyên thống nhất, kèm tham chiếu canvas/node thực tế của tài nguyên cha, không thể chỉ xuất danh sách trong khung chat.
6. Cụ thể hóa thiết kế theo kiến thức tương ứng: thay trang phục ghi rõ thay đổi thực tế của trang điểm/kiểu tóc/áo trong/trang phục chính/giày/phụ kiện chứ không đặt lại toàn bộ; đổi khung thời gian ghi rõ nguồn sáng, độ dài bóng đổ và trạng thái bật/tắt đèn; trạng thái đạo cụ bổ sung ghi rõ phản ứng chất liệu cụ thể. Ghi kèm phong cách, bảng màu, chất liệu và các mục khóa của ảnh cha; chỉ được đưa vào tạo sinh sau khi đã xác nhận.

## Đầu ra có thể kiểm chứng

Mỗi mục bao gồm: tài nguyên cha và tham chiếu ảnh cha, tên phái sinh, loại, hạng mục bất biến, mô tả thay đổi, thiết kế thị giác cụ thể, căn cứ từ kịch bản hoặc yêu cầu người dùng, tập/cảnh áp dụng, trạng thái hình ảnh.
Tên gọi nên ngắn gọn và dễ nhận diện, ví dụ `TênNhânVật·ChiếnGiáp` hoặc `SânVườn·CảnhĐêm`; giữ mối quan hệ truy xuất được với tài nguyên cha.
Mô tả dùng cấu trúc "Khác biệt so với trạng thái cơ bản · Đặc trưng thị giác mục tiêu", tránh tự ý viết thêm thân phận nhân vật hay thiết lập thế giới không có căn cứ.
Khi ảnh cha chưa xác nhận hoặc không đọc được, vẫn có thể lưu bản nháp thiết kế nhưng không được đánh dấu là sẵn sàng tạo sinh, cũng không được tuyên bố đã có ảnh tham chiếu khả dụng.
Khi không có biến thể nào đạt điều kiện, ghi "Không cần thêm mới phái sinh" cùng phạm vi đã rà soát vào canvas tài nguyên và đồng bộ tiến độ của tập này.

## Đọc lại và xác nhận

1. Đọc lại canvas tài nguyên, đối chiếu số lượng thêm mới/tái sử dụng đợt này, tham chiếu tài nguyên cha, căn cứ kịch bản và trạng thái hình ảnh.
   Đồng thời kiểm tra thiết kế có tuân thủ đúng quy ước phong cách vẽ không: đổi trang phục không đổi mặt, đổi khung thời gian không đổi địa điểm; cách thể hiện chất liệu truyền đạt, vật liệu và biến đổi trạng thái phải khớp nhau, biến thể bổ sung phải có căn cứ xác nhận riêng.
2. Trình bày ba nhóm kết quả: thêm mới, tái sử dụng và chờ bổ sung đầu vào, đồng thời nêu rõ ảnh chưa được tạo.
3. Để người dùng xác nhận toàn bộ, một phần, chỉnh sửa hoặc bỏ qua; các biến thể bị bỏ qua không được tiếp tục dùng làm tham chiếu ảnh khả dụng.
4. Ghi phạm vi xác nhận trở lại canvas tài nguyên và tiến độ tập này rồi dừng giai đoạn.
5. Bước sau thực hiện tạo sinh cho tập con đã xác nhận theo [generateAssets.md](generateAssets.md); không tự động khởi chạy tác vụ.

## Bàn giao sau khi tạo một phần hoặc bỏ qua

Ghi rõ từng mục theo cấu trúc "Trạng thái cốt truyện cần thiết, ảnh khả dụng hiện có, lựa chọn của người dùng, tập/cảnh chịu ảnh hưởng, trạng thái tiếp theo", không thể chỉ để lại ba chữ "Đã bỏ qua".

- Đã có ảnh được chọn dùng khớp với trạng thái: tái sử dụng trực tiếp và ghi nhận nguồn thực tế, không tạo mới lại.
- Chỉ có trạng thái cơ bản mà chưa có trạng thái cần thiết: giữ nguyên yêu cầu cốt truyện như thay trang phục, cảnh đêm và bản ghi chưa tạo sinh, không được lấy ảnh cơ bản giả làm ảnh phái sinh. Storyboard vẫn có thể viết bản nháp văn bản đầy đủ, nhưng các shot bị ảnh hưởng phải đánh dấu là "Chờ tư liệu/Chờ xác nhận phương án", không được đưa vào tạo media tương ứng hoặc tuyên bố cả tập đã sẵn sàng sản xuất.
- Khi người dùng muốn tiếp tục dùng ảnh sẵn có: đề xuất phương án thay thế cụ thể, giải thích cách giữ nguyên cốt truyện và trạng thái thị giác gốc; chỉ khi phương án đó được xác nhận và mô hình hiện tại thực sự đáp ứng được mới cập nhật storyboard liên quan cùng tham chiếu thực tế. Không tự động xóa bỏ tình tiết thay trang phục/cảnh đêm, cũng không suy diễn "bỏ qua tạo sinh" thành đã đồng ý hạ cấp thị giác.
- Các shot không bị ảnh hưởng bởi phần thiếu có thể tiếp tục theo tập con đã được người dùng xác nhận; cả tập được ghi nhận là hoàn thành một phần và giữ lại phạm vi chưa giải quyết. Khi người dùng chưa cấp phép lại, không được khởi chạy lại tác vụ phái sinh đã bỏ qua chỉ vì hạ nguồn đọc thấy thiếu hụt.

Cách xử lý xung đột giữa nguồn và prompt quyết định của phiên bản cũ xem tại [sourceMap.md](sourceMap.md).
