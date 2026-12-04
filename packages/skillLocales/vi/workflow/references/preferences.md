# Tùy chọn

Tệp này cung cấp **các giá trị gợi ý và giải thích trường dữ liệu**, không phải tùy chọn đã có hiệu lực; thói quen cụ thể của từng dự án chỉ sau khi người dùng xác nhận từng mục mới được ghi vào `AGENTS.md` trong thư mục dự án. Quy tắc chung nằm ở `SKILL.md` và `references/sop/`.

## Lưu ở đâu

Tệp này chỉ chứa **giá trị gợi ý và giải thích trường dữ liệu**. Tùy chọn của dự án cụ thể được ghi vào **`AGENTS.md` trong thư mục dự án** (cùng cấp với canvas), không ghi ngược lại vào tệp này.

Trong `AGENTS.md` cố định bốn mục: Phong cách hình ảnh, Mô hình, Khung hình, Tùy chọn sản xuất.

```markdown
# AGENTS

## Phong cách hình ảnh
(Đoạn văn bản phong cách hình ảnh sau khi chốt, viết bằng tiếng Việt, dán nguyên văn; không đưa ảnh xác nhận vào)

## Mô hình
- Ảnh: (Chờ xác nhận)
- Video: (Chờ xác nhận)

## Khung hình
- Khung hình chính: (Chờ xác nhận)
- Tỷ lệ: (Chờ xác nhận)
- Biến thể: (Chờ xác nhận)

## Tùy chọn sản xuất
- Tổ chức canvas: (Chờ xác nhận)
- Kho tư liệu: (Chờ xác nhận)
- Đặt tên: (Chờ xác nhận)
- Duyệt phim: (Chờ xác nhận)
- Âm thanh video: Mặc định bật tạo âm thanh (tạo sinh cùng lượt khi mô hình hỗ trợ)
```

Giữ nguyên các nội dung khác mà người dùng đã viết sẵn trong `AGENTS.md`, chỉ sửa bốn mục này. **Bản thân bạn không tự mở thêm mục mới**: phần giới thiệu dự án, cốt truyện, danh mục, hay quyết định dùng một lần (ví dụ "lần này khoan hãy tạo sinh") thì ghi vào bản nháp làm việc hoặc tệp trạng thái trong thư mục dự án, không ghi vào `AGENTS.md`.

## Quy tắc mô hình và prompt

Mô hình gợi ý (hỏi người dùng trước, xác nhận xong mới ghi):

| Mục | Gợi ý |
|---|---|
| Mô hình ảnh | Mô hình "Ảnh đa năng" mới nhất từ nhà cung cấp ToonFlow, chọn mức độ phân giải thấp nhất |
| Mô hình video | Seedance mới nhất từ nhà cung cấp ToonFlow, chọn mức độ phân giải thấp nhất |

Mức phân giải thấp nhất là điểm xuất phát: khi làm thành phẩm cần chất lượng ảnh cao hơn mới nâng lên, không mặc định nâng sẵn.

## Khung hình và định dạng

Khung hình là tùy chọn kỹ thuật của dự án, không ghi trong SOP. Chốt trước khi khởi công:

| Mục | Ghi những gì |
|---|---|
| Dọc/ngang | Khung dọc, khung ngang, hay cần cả hai |
| Tỷ lệ chính | 9:16, 16:9, 6:7, 1:1 — mỗi dự án chỉ chốt một tỷ lệ chính |
| Biến thể | Có cần xuất thêm tỷ lệ cắt đoạn/chạy quảng cáo khác không |
| Mức độ phân giải | Gợi ý mức thấp nhất, cần thì nâng sau |

Các định dạng thường gặp (giá trị khởi đầu, không phải quy định cứng): khung dọc 9:16, 6:7; khung ngang 16:9; khung vuông 1:1. Chọn loại nào do tùy chọn dự án quyết định.

**Định dạng prompt đi theo mô hình đã chọn.** Video dùng Seedance thì đọc `references/methods/formatRules/seedance.md`, dùng MiniMax H3 thì đọc `references/methods/formatRules/minimaxH3.md`; ảnh tài nguyên thì đọc `references/methods/formatRules/assets.md`. Một bộ phim chỉ dùng một bộ định dạng video, không thực thi song song hai định dạng. Khi đổi sang mô hình khác mà chưa có tệp quy tắc tương ứng, hãy tham chiếu tệp gần giống nhất để viết, đồng thời báo cho người dùng biết mô hình này chưa có quy tắc định dạng sẵn, trước khi tạo sinh hàng loạt cần thử trước 1 đoạn.

## Cách sử dụng

- Trước khi khởi công đọc `AGENTS.md` của dự án; nếu chưa có thì tạo một bản mẫu **Chờ xác nhận**, không điền sẵn giá trị mặc định.
- **Không được tự ý mặc định trong im lặng.** Ba mục lớn gồm mô hình, khung hình, tài nguyên và canvas phải hỏi lần lượt từng mục, mỗi lần một mục; những gì người dùng đã nói rõ thì nhắc lại một lượt để họ xác nhận là coi như đã hỏi; xác nhận xong mục nào ghi mục đó, chưa xác nhận ghi "Chờ xác nhận". Chỉ khi họ nói "bạn tự quyết đi" mới điền giá trị gợi ý, đồng thời nêu rõ đã chọn gì và có thể đổi lại; câu này chỉ áp dụng cho mục đang hỏi hiện tại, mục tiếp theo vẫn hỏi bình thường.
- Mục nào thiếu hoặc chưa chắc chắn thì hỏi từng cái một, không ném ra năm câu hỏi cùng lúc.
- Thứ tự ưu tiên: điều người dùng nói rõ ngay tại chỗ > bảng tùy chọn này > mặc định của phương pháp luận.
- Khi người dùng đổi cách làm: làm theo cách mới trước, làm xong thì sửa lại dòng đó trong tùy chọn và ghi thêm ngày.
- Không ghi nội dung dự án, cốt truyện hay quyết định dùng một lần vào đây. Ở đây chỉ ghi những thói quen sẽ lặp lại xuyên suốt.

## 1. Tài nguyên và canvas

**Mặc định: đặt tất cả trong một canvas.** Tài nguyên, node phong cách hình ảnh, thẻ phân cảnh và node video của từng tập (hoặc từng đoạn) đều nằm trong cùng một canvas, tách theo từng khu vực. Khi hỏi về tổ chức canvas hãy đề xuất cách này trước; nếu người dùng nói "sao cũng được" hoặc "bạn tự quyết đi" thì chốt cách này.

| Cách tổ chức | Cách sắp xếp | Khi nào dùng |
|---|---|---|
| Tất cả trong một canvas (mặc định) | Khu tài nguyên, node phong cách hình ảnh và khu vực từng tập nằm chung một canvas | Đa số dự án; video đơn lẻ hay phim nhiều tập đều dùng được |
| Một canvas tài nguyên + mỗi tập một canvas | Tài nguyên gom hết vào một canvas, mỗi tập tách một canvas riêng và canvas tập tham chiếu tài nguyên từ đó | Chỉ dùng khi người dùng chọn, ví dụ số tập nhiều và họ muốn quản lý tách biệt |

Kho tư liệu: tài nguyên sau khi hoàn thiện được đưa vào kho tư liệu lưu một bản; trên canvas giữ bản tham chiếu, không nhân bản thành nhiều bản sao.

## 2. Bố cục canvas

- Node văn bản phong cách hình ảnh đặt ở trên cùng, khu tài nguyên nằm ngay bên dưới; mỗi tập là một khu vực, xếp theo số thứ tự tập từ trái sang phải, trong khu vực đó thẻ phân cảnh đặt bên trái, node video đặt bên phải. Khi tách thành nhiều canvas thì trong canvas từng tập vẫn đặt thẻ phân cảnh bên trái, node video bên phải.
- Nối dây: thẻ phân cảnh nối theo thứ tự vào node video; node phong cách hình ảnh đặt riêng, không nối dây.
- Khi nội dung nhiều lên thì phân chia theo khu vực và thu phóng để xem, không tự ý tách canvas; chỉ khi người dùng yêu cầu tách mới tách.
- Khi nào đưa lên canvas: chốt phong cách hình ảnh là tạo ngay node văn bản phong cách hình ảnh; chốt kịch bản, bảng tài nguyên là tạo ngay node văn bản tương ứng; chốt từng câu prompt là tạo ngay một node văn bản thẻ phân cảnh. Chỉ khi không ghi được lên canvas (công cụ báo lỗi, không có công cụ canvas) mới chỉ ghi bản nháp làm việc và báo một câu trong câu trả lời; lý do kiểu "chưa đến bước đó" hay "tạm lưu bằng chữ trước" không được tính là không ghi được. Khi dùng lại được thì chuyển lên ngay.

## 3. Quy tắc đặt tên

- Canvas: mặc định một canvas dùng tên dự án; các khu vực đặt tên là `Tài nguyên`, `Tập N`. Chỉ khi người dùng chọn tách riêng thì các canvas mới đặt là `Tên dự án - Tài nguyên`, `Tên dự án - Tập N`.
- Node: nhân vật dùng tên nhân vật, bối cảnh dùng tên bối cảnh, thẻ phân cảnh dùng mã cảnh.
- Tài nguyên: `Nhân vật-Trạng thái-Phiên bản`; trạng thái mới phải đặt tên mới, không ghi đè tệp cũ.
- Phiên bản: `v1`, `v2`; không viết kiểu `final`, `mới nhất`, `đã sửa xong`.

## 4. Kho tư liệu và tham chiếu

- Tài nguyên vượt qua mười lần kiểm thử mới đưa vào kho; chưa đạt thì không đưa vào kho.
- Trên canvas dùng tham chiếu, không nhân bản node; cùng một tài nguyên chỉ bảo trì một bản duy nhất.
- Trong prompt dùng mã số hoặc tên gọi trong kho, giữ đồng nhất hoàn toàn với kho tư liệu.
- Khi tài nguyên trong kho được chỉnh sửa phiên bản, làm lại các tập bị ảnh hưởng theo phạm vi tác động, không chạy lại cả phim.

## 5. Prompt và tạo sinh

- Phong cách hình ảnh: lấy `## Phong cách hình ảnh` trong `AGENTS.md` làm nguồn duy nhất, lấy nguyên văn, không viết lại, không gõ theo trí nhớ. Node văn bản phong cách hình ảnh trên canvas là bản sao nguyên văn của mục này; khi hai nơi không khớp nhau thì lấy `AGENTS.md` làm chuẩn và đồng bộ lại sang node. Đầu mỗi prompt ảnh tài nguyên phải dán nguyên văn đoạn này; prompt video không dán phong cách hình ảnh, phong cách khung hình được mang vào thông qua ảnh tham chiếu đã cố định; chỉ khi một đoạn video hoàn toàn không có ảnh tham chiếu nào thì mới dán văn bản phong cách hình ảnh vào phần mở đầu.
- Tài nguyên: lấy theo tham chiếu, không mô tả lại ngoại hình.
- Mô hình tạo sinh: theo mục "Quy tắc mô hình và prompt"; giọng đọc TTS, nguồn nhạc: chờ xác định, chốt xong mới ghi.
- **Tạo âm thanh cho video: mặc định bật** (tạo sinh âm thanh cùng lượt khi mô hình hỗ trợ). Trong prompt vẫn viết bình thường phần tiếng nền, sự kiện âm thanh kèm mốc giây và câu "Không viết nhạc nền", đừng vì mặc định bật mà lược bỏ khối âm thanh. Chỉ tắt tạm ở cảnh hát, và đây là biện pháp xử lý lỗi chứ không phải mặc định: thu âm trước rồi mới khóa khẩu hình — cách làm xem `references/methods/sound.md` mục 1.

## 6. Duyệt phim và bàn giao

- Gợi ý làm bản nháp thử trước, thành phẩm sau; nếu khách hàng yêu cầu ra thẳng thành phẩm thì làm theo khách hàng.
- Người duyệt phim, số vòng sửa tối đa: chờ xác định.
- Điền trả về node nào, xuất ra đâu, lưu trữ ở đâu: chờ xác định.

## 7. Tùy chọn gợi ý: Phim ngắn & truyện tranh chuyển thể (có hiệu lực sau khi xác nhận)

Dưới đây chỉ là gợi ý, chưa phải thiết lập đang có hiệu lực; sau khi hỏi từng điều và người dùng gật đầu mới ghi vào `AGENTS.md`:

1. Đặt tất cả trong một canvas: node phong cách hình ảnh ở trên, khu tài nguyên chia theo nhân vật, bối cảnh, đạo cụ, mỗi tập một khu vực riêng.
2. Tài nguyên làm xong đưa vào kho tư liệu trước, trên canvas giữ bản tham chiếu.
3. Khu vực mỗi tập chỉ đặt: thẻ phân cảnh của tập đó và node video.
4. Giữa các tập không sao chép node tài nguyên, chỉ dùng tham chiếu; tránh tình trạng cùng một nhân vật xuất hiện hai phiên bản khác nhau.
5. Chỉ khi người dùng muốn tách riêng việc quản lý tài nguyên và từng tập mới đổi sang "Một canvas tài nguyên + mỗi tập một canvas".

## 8. Các mục chờ xác nhận

Chưa chắc chắn thì hỏi trước, không tự ý quyết thay người dùng:

- Kho tư liệu có cho phép nhiều tập cùng lúc tham chiếu một tài nguyên hay không
- Khu vực mỗi tập đặt tên theo số tập hay tiêu đề tập
- Giọng đọc TTS, nguồn nhạc nền
- Giới hạn số vòng duyệt phim, vị trí lưu trữ khi bàn giao

## 9. Định dạng ghi chép

Trong `AGENTS.md` liệt kê bằng các câu ngắn, không kẻ bảng dài. Khi thay đổi thì bổ sung ngày vào cuối dòng:

```markdown
## Mô hình
- Ảnh: ToonFlow Ảnh đa năng mới nhất, độ phân giải thấp nhất
- Video: ToonFlow Seedance mới nhất, độ phân giải thấp nhất

## Khung hình
- Khung hình chính: Khung dọc / Khung ngang
- Tỷ lệ: 9:16 / 16:9 / 6:7 / 1:1 (dự án chốt một tỷ lệ chính)
- Biến thể: Có xuất thêm tỷ lệ cắt đoạn khác không

## Tùy chọn sản xuất
- Tổ chức canvas: Tất cả trong một canvas, khu tài nguyên chia theo nhân vật/bối cảnh/đạo cụ, mỗi tập một khu vực (xác nhận ngày 2026-11-26)
- Tạo âm thanh cho video: Mặc định bật (xác nhận ngày 2026-11-26)
```

## 10. Những thứ không ghi vào

- Cốt truyện cụ thể, lời thoại, tên khách hàng
- Quyết định dùng một lần (lần này làm thử 30 giây trước)
- Những suy đoán chưa được xác nhận
- Các quy tắc chung (những thứ đó nằm trong SKILL và SOP)
