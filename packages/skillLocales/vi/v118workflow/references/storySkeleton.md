# Khung truyện và đề cương từng tập

Giai đoạn này xác định tuyến truyện, vòng cung nhân vật và phương án phân tập; phiên bản cũ gộp chung các phần này trong khung truyện.

## Đầu vào

- Cấu hình dự án đã xác nhận: tổng số tập, thời lượng mỗi tập, phạm vi nguồn, tỷ lệ khung hình, phong cách và các giới hạn chuyển thể.
- Chỉ mục nguyên tác và bảng sự kiện theo chương đã xác nhận, cùng khung truyện và biên bản xác nhận đã có trên canvas kịch bản.
- Nhân vật trọng tâm, tình tiết cần giữ lại, hướng kết thúc và kế hoạch phát hành áp dụng do người dùng yêu cầu rõ ràng.

## Tài liệu bắt buộc đọc trước khi thực hiện

- Bắt buộc đọc các mục mật độ, hạt nhân câu chuyện, nhân vật, chênh lệch thông tin và cú lật, mẫu thành quả và kiểm duyệt trong [Phương pháp biên kịch](knowledge/scriptCraft.md); khi áp dụng nhịp phim ngắn thương mại thì đọc thêm phần tham chiếu định lượng của tài liệu đó.
- Bắt buộc đọc quy tắc chung và thể loại chính đã xác nhận trong [Thể loại tự sự](knowledge/narrativeGenres.md); nếu thực sự có kết hợp thể loại thì đọc thêm thể loại phụ. Sắp xếp khung truyện theo nhịp tương ứng, không áp đặt tuyến đơn, số lượng cú lật hay nhịp nhanh cho mọi đề tài.

## Phương pháp thực hiện

1. Đọc lại các nút thực tế theo [Thao tác canvas](canvasOperations.md); nếu đã có khung truyện thì đọc hiểu trước rồi mới chỉnh sửa cục bộ.
2. Xác định hạt nhân câu chuyện bằng một câu: mục tiêu của nhân vật chính, trở ngại cốt lõi và mâu thuẫn hấp dẫn nhất của câu chuyện.
3. Viết vòng cung nhân vật của nhân vật chính từ trạng thái ban đầu, qua biến cố then chốt, đến sự thay đổi cuối cùng; với các nhân vật cốt lõi, ghi rõ thân phận, đặc trưng, hoàn cảnh, hành động và hướng kết cục.
4. Sắp xếp cấu trúc ba hồi gồm thiết lập, phát triển, cao trào và thu kết, nêu rõ chức năng từng hồi, nguồn bao phủ, các tập tương ứng và bước ngoặt cuối hồi.
5. Bố cục từng tập theo đúng tổng số tập đã xác nhận; mỗi tập nêu rõ kế thừa nhân quả, biến chuyển xung đột/quan hệ/cảm xúc, thông tin mới và điểm kết thúc. Tập thông thường tạo kỳ vọng cho tập sau; tập cuối hiện thực hóa kết cục đã xác nhận, chỉ giữ lại tình tiết bỏ ngỏ cho phần tiếp theo khi người dùng yêu cầu kết mở hoặc mùa tiếp theo.
6. Nêu rõ căn cứ cho từng chỗ giữ lại, nén, gộp hoặc lược bỏ, tránh chỉ chia đều các chương vào số tập.
7. Đăng ký thông tin cài cắm trước và vị trí bùng nổ cho các cú lật then chốt; khi tiết lộ phải có căn cứ tiền đề, không được sửa đổi thiết lập nhân vật khi chưa được phép.
8. Nếu dự án thực sự có yêu cầu về điểm thu phí hoặc điểm ngắt phát hành thì thiết kế theo cấu hình đã xác nhận; nếu không yêu cầu thì không áp đặt nhịp marketing.

## Ghi vào canvas kịch bản

Vị trí mặc định trong không gian làm việc là `Canvas/Kịch bản.json`; toàn bộ khung truyện và đề cương của tất cả các tập đều nằm trên canvas tổng này.

- Nút "Khung truyện": hạt nhân câu chuyện, khát vọng và trở ngại, các sự kiện then chốt của vòng cung nhân vật, tiểu sử ngắn 5 yếu tố, giới hạn năng lực/cái giá phải trả, cách nói chuyện, thiết kế xuất hiện, cấu trúc ba hồi.
- Nút "Đề cương từng tập" hoặc các nút nhóm theo tập: xử lý nguồn, mục tiêu/trở ngại/lựa chọn/kết quả, biến chuyển cảm xúc, thông tin mới cùng chênh lệch thông tin giữa khán giả và nhân vật, kỳ vọng cuối tập.
- Nút "Hồ sơ quyết định chuyển thể": căn cứ lược bỏ tổng thể, nguồn chi tiết cài cắm và vị trí gieo/tiết lộ, các điểm ngắt phát hành áp dụng.
- Nút "Quyết định phương pháp tự sự": thể loại chính/phụ, nhịp phân đoạn được chọn, biến chuyển quan hệ hoặc quyền lực, hành động diễn xuất cụ thể, ý đồ âm thanh cùng các mẫu bị loại bỏ và lý do; không được chỉ ghi nhãn thể loại.
- Cập nhật các nút đã có tương ứng và giữ nguyên định vị nút thực tế theo [Thao tác canvas](canvasOperations.md).

Đề cương từng tập tối thiểu phải bao gồm:

| Số tập | Tiêu đề tập | Phạm vi nguồn | Chức năng kịch tính | Trọng tâm bối cảnh | Xử lý nguồn & lý do | Điểm kết thúc & kỳ vọng/thu kết |
|---|---|---|---|---|---|---|
| Một số nguyên | Tiêu đề tập này | Chương/đoạn thực tế | Vai trò của tập này | Xung đột chính & biến chuyển | Giữ lại/Nén/Gộp/Lược bỏ | Kỳ vọng bước tiếp theo hoặc hiện thực hóa ở tập cuối |

Khi tổng số tập nhiều, viết phần tổng quan trước, sau đó triển khai chi tiết tập đầu, các tập bước ngoặt cuối hồi, tập cao trào và các tập do người dùng chỉ định; phần tổng quan vẫn phải đảm bảo một dòng một tập, không dùng dòng gộp khoảng nhiều tập để thay thế.

## Cổng chất lượng và xác nhận

- Số lượng tập khớp chính xác với cấu hình, không nhảy số, không trùng lặp; khi tách một chương thành nhiều tập phải ghi rõ phân đoạn được dùng ở từng tập.
- Toàn bộ nguồn đều có điểm đến rõ ràng, bao gồm cả nội dung bị lược bỏ; không có chương không tồn tại hoặc tình tiết mới chưa được cho phép.
- Động cơ và sự thay đổi của nhân vật có sức thuyết phục; quan hệ nhân quả ba hồi liền mạch; mỗi tập có sự thúc đẩy thực chất và điểm kết thúc phù hợp với dự án này.
- Dung lượng dự kiến phù hợp với thời lượng mục tiêu; hồ sơ lược bỏ nhất quán với nội dung phân tập; cú lật truy vết được về căn cứ đã cài cắm trước.
- Định vị vấn đề theo các chiều kiểm duyệt của phương pháp biên kịch: khát vọng và trở ngại có đứng vững không, lựa chọn của nhân vật có dẫn đến hệ quả không, mỗi tập có bổ sung thông tin/cảm xúc/quan hệ mới không, nhịp thể loại có thực sự được đưa vào từng tập và từng cảnh không.
- Sau khi ghi xong phải đọc lại thành quả, tự kiểm tra độc lập các vấn đề trên, rồi trình bày cho người dùng bản tóm tắt phương án, các vấn đề cụ thể và đề xuất.
- Chờ người dùng xác nhận rõ ràng thông qua, chỉ định chỉnh sửa hoặc làm lại; điểm đánh giá hay việc tự kiểm tra nội bộ đạt yêu cầu đều không thể thay thế xác nhận của người dùng.
- Khi chỉnh sửa cục bộ, chỉ cập nhật các tập, nhân vật hoặc quyết định bị ảnh hưởng, đồng thời kiểm tra tính liền mạch với tập trước/tập sau và tuyến chính.

Sau khi xác nhận, chuyển sang [Chiến lược chuyển thể](adaptationStrategy.md).

## Căn cứ phiên bản cũ

`data/skills/script_execution_skeleton.md`, `data/skills/script_agent_supervision.md`, `data/skills/script_agent_decision.md`.
