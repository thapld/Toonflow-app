# Chiến lược chuyển thể

Giai đoạn này chuyển khung sườn câu chuyện đã xác nhận thành các nguyên tắc chọn lọc và biểu đạt mà biên kịch có thể tuân theo trực tiếp.

## Đầu vào

- Cấu hình dự án, sự kiện theo chương, khung sườn câu chuyện và đề cương từng tập hoàn chỉnh đã xác nhận.
- Yêu cầu của người dùng về mức độ trung thành với nguyên tác, phạm vi được phép chỉnh sửa, phong cách, nhân vật, kết cục và đối tượng khán giả mục tiêu.
- Chiến lược chuyển thể và ghi chép xác nhận sẵn có; giữ lại các quyết định vẫn còn hiệu lực.

## Tài liệu bắt buộc đọc trước khi thực hiện

- Bắt buộc đọc các mục "Lựa chọn chuyển thể và thế giới quan", "Chênh lệch thông tin, điểm móc (hook) và cú lật", "Phương pháp rà soát và phân cấp vấn đề" trong [Phương pháp biên kịch](knowledge/scriptCraft.md), và xem lại phương pháp về nhân vật cùng mật độ khi cần.
- Bắt buộc đọc quy tắc chung và thể loại chính/phụ đã xác nhận trong [Thể loại tự sự](knowledge/narrativeGenres.md), dùng các phương pháp nhả thông tin, diễn xuất, âm thanh và khoảng lặng của thể loại đó để xây dựng phương án chuyển đổi phương tiện thể hiện cụ thể; không thể chỉ làm qua loa bằng cách rút gọn lời thoại.

## Phương pháp thực hiện

1. Đọc lại khung sườn, sự kiện và chiến lược hiện có theo [Thao tác trên canvas](canvasOperations.md), kiểm tra xem các xác nhận tiền đề đã hoàn tất chưa.
2. Đúc kết 3–5 nguyên tắc chuyển thể cốt lõi, mỗi nguyên tắc ghi rõ mức độ ưu tiên, hướng dẫn thực thi tích cực và ranh giới không được vượt qua.
3. Các nguyên tắc phải phục vụ hạt nhân câu chuyện, động cơ nhân vật và tuyến phát triển nhân vật đã xác nhận, không dùng những câu chung chung như "tăng nhịp độ" để thay cho cách làm cụ thể.
4. Chuyển phần tự sự, miêu tả tâm lý và thông tin nền trong nguyên tác thành hành động nhìn thấy được, tình huống, đối thoại cần thiết hoặc OS/VO súc tích.
5. Liệt kê các nội dung dự kiến xóa bỏ, nén gọn hoặc gộp lại, kèm lý do và tác động lên tuyến chính, đồng thời đối chiếu từng mục với quyết định của khung sườn.
6. Thiết kế cách bộc lộ thế giới quan theo từng bước: mỗi thiết lập then chốt xuất hiện lúc nào, do ai dẫn ra và lúc đó khán giả cần biết đến mức độ nào.
7. Giữ tính nhất quán về ngôn ngữ, hành vi và nhận diện ngoại hình của nhân vật, đồng thời cân nhắc tỷ lệ khung hình, thời lượng và mức độ khả thi khi AI tạo sinh.
8. Khi người dùng yêu cầu trung thành với nguyên tác, chỉ thực hiện chuyển đổi phương tiện thể hiện trong phạm vi được phép; nếu liên quan đến thiết lập mới, gộp nhân vật hoặc đổi kết cục thì tách riêng thành mục chờ xác nhận.

## Ghi vào canvas kịch bản

Vị trí mặc định là `Canvas/KichBan.json` trong không gian làm việc; chiến lược và toàn bộ kịch bản dùng chung canvas này.

- Cập nhật node "Chiến lược chuyển thể", bao gồm nguyên tắc cốt lõi, quyết định cắt gọt, cách thể hiện thế giới quan và ràng buộc biểu đạt thị giác.
- Việc chọn giữ/bỏ áp theo mẫu kiến thức để điền tới chương/cảnh nguồn, ba loại mật độ hoặc chức năng thể loại, phương án thay thế và nhân vật/chi tiết gài cắm bị ảnh hưởng; phần thế giới quan ghi rõ lần xuất hiện đầu tiên, bằng chứng qua hành động, mức độ giải thích, nhân vật neo, điểm nhìn khán giả và phần bổ sung về sau.
- Cập nhật node "Quyết định phương pháp tự sự", ghi lại các nhịp cảm xúc, chênh lệch hiểu biết, hành động then chốt/ẩn ý lời thoại, khoảng lặng và ý đồ âm thanh được áp dụng cụ thể; với tương tác phức tạp thì giữ nguyên mục tiêu kịch bản, còn phương án tạo sinh sẽ xác nhận riêng theo năng lực hiện tại.
- Khi chỉnh sửa gây ảnh hưởng đến khung sườn đã xác nhận, phải đánh dấu xung đột cụ thể trước và nêu rõ các node cần điều chỉnh; không được âm thầm ghi đè khung sườn.
- Các quyết định mới chờ xác nhận phải đánh dấu tách biệt với các nguyên tắc đã xác nhận để tránh biên kịch dùng nhầm ở bước sau.
- Việc đọc ghi và định vị node thực hiện theo [Thao tác trên canvas](canvasOperations.md).

Mẫu nguyên tắc cốt lõi:

| Mức ưu tiên | Nguyên tắc | Cách thực hiện cụ thể | Ranh giới phủ định |
|---|---|---|---|
| Cao/Trung bình/Thấp | Vấn đề chuyển thể cần giải quyết | Nhân vật, bối cảnh hoặc cách biểu đạt tương ứng | Nội dung không được xóa hoặc thay đổi |

Mẫu chọn giữ/bỏ: `Nguồn → Giữ nguyên/Nén gọn/Gộp/Xóa bỏ → Lý do → Tác động đến tuyến chính và tuyến phát triển nhân vật → Số tập tương ứng`.

## Cổng chất lượng và xác nhận

- Mỗi nguyên tắc đều có cách thực hiện cụ thể và ranh giới rõ ràng, không trái với yêu cầu của người dùng.
- Các nội dung đã đánh dấu giữ lại ở khung sườn không bị chiến lược tự ý xóa bỏ; các lựa chọn cắt gọt mới nêu rõ xung đột và phạm vi ảnh hưởng.
- Phần giải thích thế giới quan được lồng ghép tự nhiên vào diễn biến kịch bản, không phụ thuộc vào những đoạn giải thích dài dòng mới hiểu được các thiết lập bắt buộc.
- Hành vi nhân vật, tông cảm xúc, chi tiết gài cắm và cú lật nhất quán với khung sườn; không phá vỡ logic nhân quả chỉ để chạy theo kịch tính.
- Đối chiếu phương pháp và điều cấm kỵ của thể loại đã đọc để kiểm tra xem việc cắt gọt có xóa nhầm bước đệm cần thiết, nhịp sinh hoạt lặp lại, khoảng lặng, phản ứng then chốt hay cái giá nhân tính không; mỗi phương án thay thế vẫn phải hoàn thành đúng chức năng của cảnh gốc.
- Cách sắp xếp hình ảnh và đối thoại phù hợp với tỷ lệ khung hình và thời lượng mỗi tập đã xác nhận, không mặc định chỉ được làm khung dọc hay khuôn mẫu phim ngắn cố định.
- Sau khi ghi xong, đọc lại chiến lược, kiểm tra mối tương ứng cụ thể với khung sườn rồi mới trình bày tóm tắt và các quyết định còn chờ chốt.
- Chờ người dùng xác nhận rõ ràng rồi mới viết kịch bản; khi người dùng yêu cầu sửa, chỉ xử lý đúng nguyên tắc được chỉ định và các nội dung chịu ảnh hưởng.

Sau khi xác nhận, chuyển sang [Kịch bản từng tập](episodeScript.md).

## Cơ sở từ phiên bản cũ

`data/skills/script_execution_adaptation.md`, `data/skills/script_agent_supervision.md`, `data/skills/script_agent_decision.md`.
