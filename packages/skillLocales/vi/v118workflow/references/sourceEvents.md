# Nguyên tác và sự kiện theo chương

Giai đoạn này sắp xếp tiểu thuyết hoặc câu chuyện do người dùng cung cấp thành một bảng sự kiện có thể truy vết, làm căn cứ cho khung truyện.

## Đầu vào

- Cấu hình dự án đã xác nhận, cùng phạm vi chuyển thể và các giới hạn như bám sát nguyên tác hay phần nội dung được phép điều chỉnh.
- Văn bản nguyên tác theo chương, văn bản câu chuyện hoặc kịch bản có sẵn do người dùng cung cấp; giữ nguyên nguồn thực tế và đánh số gốc.
- Chỉ mục nguyên tác, bảng sự kiện và biên bản xác nhận đã có trên canvas kịch bản; các nội dung đã được xác nhận trước đó tiếp tục được kế thừa.

## Tài liệu bắt buộc đọc trước khi thực hiện

- Bắt buộc đọc phần "Thứ tự áp dụng" và "Phán đoán sự kiện và ba loại mật độ" trong [Phương pháp biên kịch](knowledge/scriptCraft.md) trước khi trích xuất nguyên tác; không được dùng đề xuất chuyển thể để thay thế sự thật trong nguyên tác.
- Khi thể loại đã được xác nhận, bắt buộc đọc phần "Sử dụng và đưa lên canvas" cùng thể loại tương ứng trong [Thể loại tự sự](knowledge/narrativeGenres.md) để nhận diện các chi tiết sinh hoạt đời thường, khoảng lặng, quan hệ, manh mối hoặc hành động cần giữ lại; khi chưa chốt thể loại thì chỉ trích xuất sự thật và ghi nhận các ứng viên, không tự ý ấn định tông điệu.

## Phương pháp thực hiện

1. Đọc không gian làm việc và canvas kịch bản theo [Thao tác canvas](canvasOperations.md) để định vị các thành quả đã có.
2. Đối chiếu nguyên tác thực sự đọc được và phạm vi chương; nếu thiếu chương hoặc tệp đính kèm không đọc được, nêu rõ khoảng trống và bổ sung đầy đủ đầu vào bắt buộc của giai đoạn này trước.
3. Khi dung lượng nguyên tác lớn, xử lý theo từng chương, giữ lại đường dẫn nguồn và chỉ mục chương; không được chỉ dựa vào tóm tắt mà tuyên bố đã đọc toàn bộ nguyên tác.
4. Với đầu vào dạng tiểu thuyết, tuân theo thứ tự chương gốc, mỗi chương đúng một dòng sự kiện tóm tắt; trích xuất sự kiện ảnh hưởng lớn nhất đến nhân vật chính và tuyến chính, các sự kiện khác chỉ giữ lại quan hệ nhân quả, quan hệ nhân vật hoặc chi tiết cài cắm cần thiết. Chi tiết nhiều sự kiện viết riêng ở phần giải thích bổ sung của chương đó, không tăng số dòng của bảng tóm tắt và không gộp các chương khác nhau.
5. Sự kiện cốt lõi viết rõ "ai thực hiện hành động gì, dẫn đến kết quả gì", khoảng 30–60 chữ; không thuật lại cả đoạn hội thoại.
6. Thống nhất cách gọi chính cho cùng một nhân vật và ghi lại các tên gọi khác/biệt danh; không coi biệt danh là nhân vật mới.
7. Ghi chú quan hệ với tuyến chính, mật độ thông tin, cảm xúc và thời lượng có thể chuyển thể dự kiến. Kế thừa mức ước tính tham khảo cũ: mật độ cao và cảm xúc mạnh khoảng 45–60 giây, trung bình khoảng 35–45 giây, mật độ thấp khoảng 25–35 giây; mỗi dòng ghi giá trị ước tính cụ thể kèm "giây", cảm xúc dùng nhãn chữ nối bằng "+". Giá trị này là ước tính chuyển thể của nội dung chương, không đồng nghĩa một chương là một tập, và cũng không phải thời lượng yêu cầu video ở bước sau.
8. Khi người dùng chỉ cung cấp ý tưởng câu chuyện nguyên bản, có thể sắp xếp theo các đoạn hoặc đơn vị tình tiết đã xác nhận; nội dung sáng tác thêm phải đánh dấu rõ là đề xuất, không được ngụy trang thành sự thật của nguyên tác.

## Ghi vào canvas kịch bản

Vị trí mặc định trong không gian làm việc là `Canvas/Kịch bản.json`; đường dẫn thực tế và thao tác nút tuân theo [Thao tác canvas](canvasOperations.md).

- Lưu nguồn, phạm vi bao phủ, tiêu đề chương và tình trạng thiếu hụt vào nút "Chỉ mục nguyên tác".
- Lưu bảng sự kiện vào nút "Bảng sự kiện theo chương"; khi nội dung dài thì nhóm theo chương thực tế nhưng vẫn đặt trong cùng một canvas kịch bản.
- Dòng tóm tắt giữ cố định 7 trường dưới đây; các chi tiết về mục tiêu/trở ngại, thông tin mới và người biết thông tin, đạo cụ quan trọng, biến chuyển quan hệ và chi tiết cài cắm được đính kèm riêng ở phần giải thích bổ sung của chương, giữ nguyên nguồn thực tế. Phần giải thích bổ sung và bản tóm tắt chương tương ứng lưu trong cùng một nút; khi đọc sự kiện chương ở các bước sau phải đọc cả hai cùng lúc, không chỉ đọc bảng 7 trường. Các đề xuất tăng cường mật độ hoặc cách thể hiện thể loại viết riêng vào nút văn bản "Ứng viên chuyển thể", không sửa trực tiếp bảng sự thật.
- Khi nguyên tác đã có tệp đọc được, ưu tiên đăng ký nguồn và cách định vị, tránh chất đống lặp lại toàn văn.
- Cập nhật vào nút tương ứng đã có; không được vì vào lại giai đoạn này mà tạo trùng lặp canvas kịch bản hoặc cả bộ bảng sự kiện mới.

Bảng tóm tắt sự kiện tiểu thuyết cố định 7 trường, một chương một dòng; có thể thêm hàng tiêu đề để dễ đọc trên canvas. Khi ý tưởng nguyên bản không có chương gốc, chia một đơn vị một dòng theo đơn vị tình tiết đã xác nhận và nêu rõ không phải chương nguyên tác:

| Chương/đoạn nguồn | Nhân vật liên quan | Sự kiện cốt lõi | Quan hệ với tuyến chính & lý do | Mật độ thông tin | Thời lượng dự kiến (giây) | Cảm xúc |
|---|---|---|---|---|---|---|
| Số thứ tự & tiêu đề thực tế | Tên gọi chuẩn hóa | Hành động và kết quả | Mạnh/Trung bình/Yếu (lý do ngắn gọn) | Cao/Trung bình/Thấp | Ước tính cụ thể như 50 giây | Nhãn chữ như Xung đột+Bước ngoặt |

## Cổng chất lượng và xác nhận

- Mỗi dòng đều định vị được về nguồn đã đọc; không tồn tại chương hư cấu hoặc nội dung vượt quá phạm vi đã xác nhận.
- Phạm vi đã xác nhận không bị bỏ sót; số dòng tóm tắt tiểu thuyết bằng đúng số chương đã xử lý, số thứ tự đối ứng từng mục một, không được tách 3 chương thành nhiều dòng sự kiện rồi tuyên bố vẫn là định dạng tóm tắt phiên bản cũ. Các chương không đọc được hoặc chưa xử lý phải ghi rõ là chưa hoàn thành, không bịa sự kiện để lấp đủ số dòng.
- Sự kiện trung thành với nguyên tác; cách gọi nhân vật nhất quán; mức độ mạnh/yếu với tuyến chính có căn cứ; trích xuất hội thoại phải chốt được kết quả.
- Đối chiếu kiểm tra lại theo phương pháp đã đọc: có nhầm lẫn "sự việc xảy ra" thành tình tiết có biến chuyển nhân quả hay không, có vì một dòng gắn nhãn tuyến chính yếu mà bỏ lỡ sinh hoạt cảm xúc, manh mối hoặc thông tin bối cảnh quan trọng của thể loại đó hay không.
- Sau khi ghi xong phải đọc lại nút để đối chiếu chắc chắn bảng sự kiện và chỉ mục nguồn thực sự tồn tại và đầy đủ nội dung.
- Trình bày cho người dùng phạm vi bao phủ, tóm tắt sự kiện và các khoảng trống cần quyết định, chờ xác nhận rõ ràng.
- Khi người dùng yêu cầu chỉnh sửa, chỉ sửa các chương liên quan và kiểm tra lại; không chạy lại các chương khác đã được xác nhận.

Sau khi xác nhận, chuyển sang [Khung truyện](storySkeleton.md); không được coi việc trích xuất sự kiện hoàn tất là khung truyện đã được chấp thuận.

## Căn cứ phiên bản cũ

`src/routes/novel/event/generateEvents.ts`, `src/utils/cleanNovel.ts`, và `eventExtraction` trong `src/lib/initDB.ts`.
