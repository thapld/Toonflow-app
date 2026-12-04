# Bảng phân cảnh và rà soát từng tập

Chỉ chuyển kịch bản và kế hoạch đạo diễn đã được xác nhận thành bảng phân cảnh có thể thực thi. Thao tác xem [canvasOperations.md](canvasOperations.md).

Trước khi bắt đầu, đọc đầy đủ [Kiến thức thiết kế góc máy, diễn xuất và kiểm duyệt](knowledge/shotCraft.md) và thể loại đã xác nhận trong [Thể loại tự sự](knowledge/narrativeGenres.md), đọc lại phương pháp thể loại đã áp dụng trong kế hoạch đạo diễn, thực sự dùng các phương pháp về cỡ cảnh/góc máy/chuyển động máy quay, tính liên tục không gian, canh thời lượng lời thoại, nhả thông tin và phân cấp vấn đề để xử lý tập này. Khi liên quan đến thể hiện phong cách, chỉ tra cứu mục đã xác nhận trong [Phong cách thị giác](knowledge/visualStyles.md); không được thêm ví dụ trong tài liệu kiến thức thành tình tiết mới của kịch bản.

## Đầu vào và điểm lưu

- Kịch bản chính thức lấy từ `Canvas/Kịch bản.json`; kế hoạch đạo diễn lấy từ canvas tập hiện tại, ví dụ `Canvas/Tập/Tập 001.json`.
- Tài sản khả dụng và ảnh đã xác nhận lấy từ `Canvas/Tài sản.json`, đối chiếu tham chiếu nút thực tế, trạng thái cơ sở và trạng thái phái sinh.
- Toàn bộ bảng phân cảnh, các vấn đề rà soát và biên bản xác nhận lưu trong canvas tập hiện tại; không chỉnh sửa kịch bản chính thức hoặc tạo media tại bước này.
- Khi thiếu đầu vào có thể ảnh hưởng đến bước thực thi sau, ghi lại khoảng trống và quay về giai đoạn tương ứng; không được bịa ID tài sản hoặc coi chỗ thiếu ảnh là đã có ảnh.

Khi người dùng đã chọn tạo một phần hoặc bỏ qua phái sinh, phân biệt ảnh khả dụng với trạng thái chưa tạo theo [Quy tắc bàn giao tài sản phái sinh](deriveAssets.md). Có thể giữ bản nháp bảng phân cảnh đầy đủ cùng trạng thái cần dùng, nhưng trường tham chiếu chỉ điền phiên bản thực sự khả dụng; các shot bị ảnh hưởng đánh dấu là chờ tư liệu, không đánh giá toàn bộ bản nháp là đã sẵn sàng sản xuất, và cũng không tự ý khởi chạy lại lượt tạo đã bỏ qua.

Có thể truy vấn năng lực mô hình thông qua `node:getConfig` của nút video đã có. Khi chưa có năng lực để truy vấn, viết bản nháp quy hoạch theo chuẩn 15 giây và ghi rõ "chờ đối chiếu mô hình", không tạo trước hàng loạt nút media chỉ để kiểm tra tham số; trước khi chuyển thành nút sản xuất bắt buộc phải hoàn tất xác nhận mô hình/chế độ, nếu phát hiện xung đột về thời lượng hoặc giới hạn tham chiếu thì sửa lại các phân cảnh bị ảnh hưởng và xác nhận lại.

## Phương pháp tách phân cảnh

1. Bao phủ các cảnh và sự kiện then chốt theo đúng thứ tự kịch bản đã xác nhận, hiện thực hóa các khoảnh khắc cảm xúc, điểm neo nhất quán và chuyển cảnh đã xác nhận trong kế hoạch đạo diễn thành các shot.
2. Chia phân đoạn theo bước ngoặt cảm xúc, nhịp hành động hoặc sự chuyển đổi người nói; giới hạn tối đa mỗi phân đoạn lấy giá trị nhỏ hơn giữa mức 15 giây của v1.1.8 và giới hạn tối đa của mô hình hiện tại.
3. Khi tái hiện SOP v1.1.8, mặc định ước tính sơ bộ theo mức 4 chữ/giây của tầng thực thi, rồi cộng thêm khoảng dừng cần thiết và tổng khoảng dự phòng đầu-cuối khoảng 1 giây theo tiêu chuẩn rà soát cũ. Mức 3/2 chữ/giây trong kiến thức góc máy là phương pháp tùy chọn cho diễn xuất nhịp chậm; nếu người dùng đã có yêu cầu về tốc độ thoại/diễn xuất thì giữ nguyên theo đó, nếu chưa thì phải trình bày trước tác động của nó lên độ dài shot và số phân đoạn rồi mới xác nhận, không âm thầm thay đổi chuẩn mặc định. Nếu thực tế vẫn không đọc kịp thì phải báo ra và điều chỉnh phương án, không được cắt bớt lời hoặc bỏ qua khoảng dừng để nhồi ép vào thời lượng.
4. Khi lời thoại dài hoặc VO trong cùng một phân đoạn vượt quá 20 chữ, ưu tiên tách thành các shot liên tiếp theo điểm dừng ngữ nghĩa kèm thay đổi cỡ cảnh/góc nhìn, có thể dùng shot phản ứng của người nghe để nối âm thanh.
5. Ngữ nghĩa không thể cắt rời phải giữ nguyên vẹn, thể hiện qua tiến triển hành động hoặc chuyển động máy quay; nếu vượt quá sức chứa phân đoạn thì chia lại phân đoạn, không kéo dài thời lượng một cách tĩnh tại.
6. Chọn cỡ cảnh, góc quan sát và chuyển động máy quay dựa trên thông tin mà shot này cần truyền đạt, xác định rõ khung cắt, khung mở đầu, quỹ đạo và khung kết thúc; mô tả hình ảnh viết các hành động, tư thế, biểu cảm và biến đổi trạng thái nhìn thấy được, ngoại hình cố hữu của nhân vật do tài sản đã xác nhận đảm nhận.
7. Mỗi cảnh phải thiết lập chuẩn vị trí trái-phải-trước-sau, hướng quay mặt, hướng nhìn và vật cầm trên tay của nhân vật; khi di chuyển vị trí hoặc vượt trục phải viết rõ căn cứ thay đổi. Giữ điểm đặt hợp lý cho các nhân vật có mặt trong các shot hoặc phân đoạn liền kề, cận cảnh không nhồi ép toàn bộ nhân vật; giữa các phân đoạn liền kề phải viết rõ sự tiếp nối về hành động, cảm xúc, ánh nhìn hoặc âm thanh.
8. Giữ nguyên từng chữ cho lời thoại, OS, VO, thông báo hệ thống và văn bản trên màn hình cần truyền đạt, ghi rõ nguồn; không tự thêm lời thoại hoặc tình tiết ngoài kịch bản.
9. Hiệu ứng âm thanh viết cụ thể âm thanh môi trường và âm thanh hành động theo nhu cầu, không tự ý thêm nhạc nền; kế thừa ảnh bối cảnh, không viết thêm ánh sáng xung đột với ảnh bối cảnh đó.

## Định dạng đầu ra

Tổ chức theo cấu trúc "Cảnh → Phân đoạn → Shot", đặt tham chiếu tài sản ở cấp phân đoạn và sử dụng định danh canvas/nút thực tế của môi trường hiện tại.

```markdown
## Cảnh 1: Tên bối cảnh | Nhân vật tham gia: Nhân vật A, Nhân vật B
### Phân đoạn 1 (khoảng 10s)
Tên tài sản tham chiếu: Nhân vật A, Nhân vật B, Bối cảnh
Tài sản tham chiếu: Tham chiếu canvas/nút thực tế tương ứng
| STT | Mô tả hình ảnh | Thời lượng | Cỡ cảnh | Chuyển động máy | Lời thoại | Hiệu ứng âm thanh |
|---|---|---|---|---|---|---|
```

Hướng quay mặt, quan hệ không gian và hành động viết vào cột Mô tả hình ảnh, không yêu cầu các cột tách riêng đã bị loại bỏ ở phiên bản cũ.
Thời lượng mỗi shot là một con số rõ ràng, thời lượng phân đoạn bằng tổng thời lượng các shot bên trong, giữ số thứ tự shot liên tục và ranh giới cảnh rõ ràng.
Trong cùng một phân đoạn, cùng một nhân vật phải dùng trạng thái cơ sở hoặc trạng thái phái sinh khớp với cốt truyện, không được nhầm lẫn trạng thái cha-con thành hai người khác nhau.

Trong phần giải thích phân cảnh đã có của tập này, bổ sung các căn cứ thiết kế cần thiết: vì sao các shot then chốt chọn cỡ cảnh/chuyển động máy quay đó, thông tin sẵn có nào mà shot đó cho khán giả biết hoặc tạm thời chưa cho biết, nhịp thể loại được thể hiện ra sao, ước tính số chữ và tốc độ nói/khoảng dừng của lời thoại dài, chuẩn không gian và điểm thay đổi của từng cảnh, trạng thái kết thúc phân đoạn nối sang trạng thái bắt đầu phân đoạn kế tiếp. Các trạng thái cuối chưa tạo phải đánh dấu là quy hoạch; đây là phần giải thích để đọc, không thêm trường schema công cụ mới và không thay đổi cấu trúc bảng 7 cột.

## Rà soát sau khi ghi

1. Đọc lại bảng phân cảnh thực tế trên canvas và đối chiếu với kịch bản chính thức, kế hoạch đạo diễn và nguồn tài sản; không được chỉ rà soát bản tóm tắt trong khung chat.
2. Kiểm tra lời thoại không bị sửa hay cắt bớt, các cảnh và sự kiện được bao phủ đầy đủ, đúng thứ tự, mọi shot đều có đủ các trường bắt buộc.
3. Kiểm tra tham chiếu tài sản là thật, liên kết giữa nhân vật nhận diện được và bối cảnh là chính xác, việc dùng trạng thái phái sinh phù hợp với cốt truyện, không hư cấu ảnh khả dụng.
4. Kiểm tra tổng thời lượng các shot, giới hạn tối đa phân đoạn, sức chứa lời thoại, nhịp diễn xuất và tính liên tục không gian/hành động theo kiến thức góc máy; mọi mục vi phạm năng lực thực thi phải chỉ rõ, không được coi các mức kinh nghiệm cũ như shot đơn 8 giây hay shot dài 12 giây là cam kết của mô hình hiện tại.
5. Báo cáo chỉ liệt kê vấn đề, định vị từng mục theo mức độ Nghiêm trọng/Trung bình/Nhẹ kèm số cảnh/phân đoạn/shot, trích dẫn nguyên văn hoặc tham chiếu thực tế, nêu tác động và đề xuất chỉnh sửa; ghi báo cáo ngược lại vào tập này, không tự ý sửa kịch bản đã xác nhận. Bản tổng quan A/B/C/D kiểu cũ là tùy chọn, không thể thay thế bằng chứng hoặc xác nhận của người dùng.

## Điểm xác nhận

Trình bày bảng phân cảnh và báo cáo vấn đề cho người dùng, ghi nhận phạm vi cụ thể của "Thông qua / Chỉ định sửa / Làm lại".
Sau khi chỉnh sửa xong, đọc lại và kiểm tra các phần bị ảnh hưởng; sau khi người dùng xác nhận thì lưu biên bản rồi dừng giai đoạn này.
Khi bảng phân cảnh chưa được xác nhận, không tạo lô media thực thi và không khởi chạy tạo ảnh phân cảnh hay video.
Nguồn gốc và khác biệt với cấu trúc bảng cũ xem [sourceMap.md](sourceMap.md).
