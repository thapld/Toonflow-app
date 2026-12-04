# Mẫu SOP

Khi thêm mới hoặc chỉnh sửa SOP của một danh mục, hãy viết theo bản mẫu này. Khi thực hiện sản xuất thực tế không cần đọc tệp này.

SOP chỉ viết **giá trị cụ thể và điểm khác biệt của danh mục này**. Mọi cách làm chung đều dẫn chiếu tới `references/methods/`, không nhắc lại: trên bảng không để ánh sáng viền, thử nghiệm mười lần, điều kiện nối tiếp khung hình cuối, cách viết phủ định, bậc thang cắt lỗ…… những thứ này đã viết đầy đủ trong phần phương pháp luận rồi, SOP chỉ viết "ở đây danh mục này lấy giá trị nào, chỗ nào khác với cách làm chung".

## Cấu trúc cố định

```markdown
# {Tên danh mục con}

{Hai ba câu: loại này bàn giao thứ gì; tiêu chí đánh giá một câu.}

## 1. Phù hợp / Không phù hợp

- Phù hợp: ……
- Không phù hợp: …… → sang SOP nào; nếu không thuộc phạm vi skill này thì ghi rõ
- **Tiêu chí một câu**: ……

## 2. Câu hỏi bắt buộc trước khi khởi công

Hỏi từng câu một theo thứ tự, bỏ qua những câu đã biết; tối đa năm câu, sau mỗi câu ghi "——quyết định điều gì". Chỉ hỏi những câu ảnh hưởng đến nội dung, cấu trúc và khâu sản xuất của phim.
Câu cuối cùng: giá trị an toàn chốt lại khi khách không trả lời được, và nói rõ có thể điều chỉnh lại. Giá trị an toàn chỉ áp dụng cho các thông số quy cách (thời lượng, tỷ lệ, số lượng, phiên bản); còn định hướng xem đây là bộ phim gì (câu chuyện, luận điểm, phong cách hình ảnh) mà không hỏi ra được thì đưa ra hai phương án để người dùng chọn, không tự ý chốt thay họ.

## 3. Quy cách

| Hạng mục | Giá trị khởi điểm | Ghi chú |
Chỉ viết những con số quyết định cấu trúc: thời lượng, số tập hoặc số clip, số đoạn, số chữ, các phiên bản.
Không viết cứng giới hạn thời lượng và số lượng tham chiếu của mô hình (dẫn chiếu phần "dung lượng" trong quy tắc định dạng); không viết cứng khổ khung hình (khổ khung hình theo sở thích dự án, chỉ viết yêu cầu của danh mục này đối với khổ khung hình, ví dụ "bản dọc phải lấy lại bố cục").

## 4. Cấu trúc

| Đoạn | Thời lượng | Tỷ lệ | Đoạn này cần hoàn thành điều gì |
Một bảng theo thời lượng chuẩn, các khoảng thời gian nối tiếp đầu đuôi từ 0 đến 100%; các thời lượng khác gói gọn trong một câu quy đổi theo tỷ lệ.
Ba ràng buộc cứng.

## 5. Danh mục tài sản

| Loại | Số lượng | Bắt buộc làm bảng | Ghi chú |
Viết rõ trong một câu: phần nào sinh tạo AI, phần nào dùng tư liệu thật, phần nào tuyệt đối không sinh tạo AI.

## 6. Triệu gọi phương pháp luận

Các tệp dưới đây đều nằm trong `references/methods/`.
| Giai đoạn | Đọc | Cách dùng cho danh mục này |
Liệt kê theo S1 / S2–S3 / S4 / S5 / S6; cột "Đọc" ghi rõ tới từng mục, cột "Cách dùng" chỉ viết giá trị cụ thể hoặc điểm khác biệt của danh mục này.
Câu cuối cùng: các phương pháp không dùng tới trong danh mục này.

## 7. Quy trình sản xuất

| Giai đoạn | Danh mục này làm gì | Đầu ra |
Phải có đủ tám hàng S0–S7. Nếu một giai đoạn nào đó danh mục này không làm, ghi "Không làm" và lý do.

## 8. Danh sách kiểm tra nghiệm thu

- [ ] Các mục có thể kiểm chứng được; con số phải nhất quán với mục 3 và mục 4

## 9. Lỗi thường gặp và cách sửa

| Triệu chứng | Nguyên nhân | Cách sửa |
Chỉ viết những lỗi đặc thù của danh mục này; các lỗi phổ biến chung (trôi mặt, vượt trục 180 độ, ánh sáng bẹt, lệch khẩu hình……) không viết lại ở đây, xem [Sinh tạo và chỉnh sửa](../methods/generationAndRevision.md) 2.

## 10. Ví dụ minh họa

Câu mở đầu: Ví dụ chỉ minh họa cách dùng, không phải khuôn mẫu; nội dung dự án viết theo thực tế.
- Yêu cầu: một câu nguyên văn của người dùng
- Chốt thông số: quy cách được định ra sau khi hỏi xong mục 2
- Một câu tóm tắt: tiêu chí đánh giá của danh mục này áp vào ví dụ này cụ thể là gì
- Triển khai cấu trúc: theo thời lượng chuẩn ở mục 4, viết từng đoạn xem clip này thực tế đặt hình ảnh và âm thanh gì
- Đầu ra đầu tiên: sản phẩm then chốt của danh mục này ở S1 hoặc S4 (phần mở đầu prompt, thẻ cú máy, bảng bằng chứng, bảng điểm phách, thẻ bước……), chỉ viết một đoạn ngắn
- Chỗ dễ sai nhất: chỗ dễ hỏng nhất trong ví dụ này và cách xử lý
```

## Quy tắc viết

1. **Không nhắc lại phương pháp luận.** Khi định viết một quy tắc chung, hãy kiểm tra xem nó đã nằm trong phần phương pháp luận chưa; nếu có, dẫn chiếu ở mục 6; nếu chưa, bổ sung vào phần phương pháp luận trước rồi mới dẫn chiếu.
2. **Một con số chỉ có một giá trị.** Con số của cùng một hạng mục ở mục 3, 4, 7, 8 phải khớp nhau; các khoảng mã thời gian phải nối tiếp đầu đuôi liền mạch.
3. **Tách bạch cái thật và cái sinh tạo.** Các danh mục ưu tiên tính chân thực như tài liệu, quảng bá, thương mại điện tử, sự kiện thể thao phải viết rõ khâu sinh tạo AI chỉ bù đắp phần nào; không dùng khuôn mặt, số liệu đo, hiện trường sinh tạo bằng AI để giả mạo người thật, việc thật.
4. **Ví dụ phải khớp con số với toàn bài.** Mã thời gian ở mục 10 phải rơi đúng vào khoảng của mục 4, quy cách phải nằm trong phạm vi của mục 3; các prompt xuất hiện trong ví dụ phải tuân thủ quy tắc định dạng của mô hình được chọn.
5. **Viết bằng ngôn ngữ tự nhiên cho người làm nghề.** Viết theo văn phong của `references/responseStyle.md` để người thực thi đọc dễ hiểu, không dùng các từ sáo rỗng kiểu "giải pháp này", "chiều kích", "chuỗi khép kín".
