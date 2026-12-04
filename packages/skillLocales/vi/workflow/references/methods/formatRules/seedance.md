# Cấu trúc prompt Seedance

Định dạng prompt video cho Seedance: thứ tự khối, nhãn, gắn kết tham chiếu, thẻ đánh dấu cảnh quay, câu khóa, dung lượng và ghép nối nhiều đoạn. Tài liệu này chỉ quy định định dạng, không quyết định nội dung hình ảnh từng cảnh quay.

## I. Quy ước trình bày

| Phần | Quy tắc |
|---|---|
| Ngôn ngữ nội dung | Tiếng Việt |
| Nhãn khối | Tiếng Việt đặt trong dấu `【】`: `【Bối cảnh cảnh quay】`; nhất quán toàn bài. Nếu dự án đã có mẫu tiếng Anh thì có thể dùng tiếp nhãn tiếng Anh, nhưng một video chỉ dùng một loại |
| Phong cách hình ảnh | Không viết. Phong cách hình ảnh được đưa vào qua ảnh tham chiếu (ảnh tài sản đã được xuất sẵn và cố định theo phong cách hình ảnh); chỉ khi đoạn này hoàn toàn không có ảnh tham chiếu mới thêm một khối `【Phong cách hình ảnh】` ở đầu tiên, nội dung là nguyên văn mô tả phong cách hình ảnh trong `AGENTS.md`, không tính vào 13 khối dưới đây |
| Lời thoại, lời bài hát, chữ trên màn hình | Giữ nguyên ngôn ngữ và nguyên văn gốc, không dịch |
| Con số, thời gian, tỉ lệ | Viết nguyên dạng: `47°`, `0:00–0:03`, `2.39:1` |
| Tham số tạo sinh | Độ phân giải, mô hình thiết lập trên nền tảng, không đưa vào phần chính |

## II. Thứ tự khối (13 khối)

13 khối viết đúng theo thứ tự, khối nào không dùng thì xóa trọn khối, không để lại tiêu đề trống. Phía sau thứ tự này là bốn tầng lớp: trước tiên xác lập danh tính (ai, ở đâu, quay thế nào), tiếp theo viết quang học và cơ thể (nhìn thế nào, cử động thế nào, sáng thế nào), tiếp theo viết mô phỏng (vật lý và âm thanh), cuối cùng là cưỡng chế (khóa và ràng buộc).

| # | Khối | Viết gì | Khi nào có thể bỏ qua |
|---|---|---|---|
| 1 | Bối cảnh cảnh quay | Hai câu: chuyện gì đang xảy ra + đoạn này cần bàn giao điều gì | Không bỏ qua |
| 2 | Tham chiếu kích hoạt | Tổng hợp tham chiếu + trách nhiệm từng tham chiếu (xem mục IV) | Bỏ qua khi không có tham chiếu |
| 3 | Chế độ quay | Bao nhiêu cảnh quay, cắt ở giây nào, tổng thời lượng; tỉ lệ khung hình xem bên dưới | Không bỏ qua |
| 4 | Địa lý không gian | Chín mục bản đồ: vị trí máy quay, hướng quay, tiền-trung-hậu cảnh, mốc định vị, vị trí nhân vật, đường di chuyển, hướng sáng | Có thể viết gọn khi là một không gian khép kín duy nhất và không có di chuyển |
| 5 | Trạng thái mở đầu | Mỗi cảnh quay một đoạn: vị trí từng người, hướng quay (mặt, thân mình quay về phía nào của khung hình; các vật có hướng như xe, cửa quay về phía nào), trên tay cầm gì, trọng tâm cơ thể; câu khóa vào vị trí "Tất cả chủ thể đã vào vị trí, sau đó không có thêm ai bước vào khung hình" | Không bỏ qua |
| 6 | Ống kính quang học | Góc nhìn từng cảnh quay + khoảng cách máy quay + kết quả nhìn thấy được + khóa ống kính | Bỏ qua khi không có yêu cầu ngôn ngữ ống kính |
| 7 | Phong cách | Giá trị đặc thù của đoạn này: tỉ lệ màu sắc, chất cảm của cảnh này; không nhắc lại phong cách hình ảnh, không viết lại những gì ảnh tham chiếu đã mang vào | Bỏ qua khi ảnh tham chiếu đã bao phủ đủ |
| 8 | Chuyển động máy quay | Chuyển động máy quay từng cảnh quay (mỗi cảnh quay một trục chính), hoặc "Máy quay cố định" | Không bỏ qua |
| 9 | Trục thời gian hành động | Mỗi cảnh quay một đoạn trọn vẹn: đầu đoạn khóa máy quay, trong đoạn có 2–5 vi sự kiện kèm số giây, điểm cắt đứng riêng một dòng | Không bỏ qua |
| 10 | Ánh sáng | Tám mục: nguồn sáng chính, hướng sáng, máy quay ở phía nào của ánh sáng, vùng sáng tối trên chủ thể, độ sáng nền, ưu tiên phơi sáng, điểm sáng gắt cho phép, độ tương phản sáng tối | Không bỏ qua |
| 11 | Vật lý | Câu hành vi cho từng chất liệu: viết tách biệt ướt và khô, điểm tiếp xúc, trọng lượng, hệ quả để lại cho cảnh quay tiếp theo | Có thể bỏ qua với cảnh tĩnh vật không có người |
| 12 | Âm thanh | Tiếng ồn nền + sự kiện âm thanh kèm số giây + xa gần + phần kết | Không bỏ qua (không có tiếng động cũng phải viết âm thanh hiện trường) |
| 13 | Khóa thuận chiều | Phòng ngừa lỗi của đoạn này, 10–20 câu ngắn, ngăn cách bằng dấu `·` | Không bỏ qua | Xem mục VI, VII |

**Có viết tỉ lệ khung hình không**: chỉ viết vào chế độ quay khi chắc chắn dòng này luôn khớp với tham số đầu ra trên nền tảng (đặt thành hằng số dự án, sửa đồng bộ với cài đặt nền tảng); không chắc chắn thì xóa đi, viết sai còn tệ hơn không viết.

## III. Khối điều kiện

Chèn thêm theo nhu cầu cảnh quay, không có thì không viết:

| Khối điều kiện | Khi nào thêm | Chèn ở đâu |
|---|---|---|
| Ai là ai | Hai nhân vật trông giống nhau, dễ bị hoán đổi | Trước Trạng thái mở đầu |
| Nhiệm vụ diễn xuất | Trong khung hình có người thật: mục tiêu / trở ngại / chiến thuật / ẩn ý | Sau Trạng thái mở đầu |
| Lời thoại | Có người nói: ai nói, cửa sổ thời gian, nguyên văn, khối âm sắc, ai khép miệng | Sau Trục thời gian hành động (hoặc gộp điểm rơi lời thoại vào Trục thời gian hành động) |
| Chi tiết khuôn mặt | Đôi mắt, chớp mắt, vi biểu cảm trong cận cảnh | Sau Trục thời gian hành động |
| Bố cục | Bố cục có yêu cầu cứng (đối xứng, che chắn tiền cảnh, khoảng trống) | Sau Ống kính quang học |
| Chất liệu | Đoạn này có chất liệu hoặc chất phim nhựa cần nhấn mạnh | Trước Vật lý |
| Tính liên tục | Kế thừa trạng thái trang phục, vết thương, đạo cụ từ đoạn trước | Trước Khóa thuận chiều |
| Khóa một cú máy liền mạch | Một cảnh quay duy nhất không cắt | Sau Chuyển động máy quay |
| Phủ định | Chỉ dùng khi cùng một lỗi lặp lại từ ba cảnh quay trở lên | Cuối toàn bài |

## IV. Gắn kết tham chiếu

- Mỗi tham chiếu viết `{{ref N}}`; ảnh, video và âm thanh **dùng chung một bộ đánh số**, đánh số liên tiếp theo thứ tự gắn kết, mỗi số chỉ dùng một lần. Mỗi đoạn tự đánh số lại từ `{{ref 1}}`, không dùng tiếp số thứ tự trong bảng tài sản toàn phim.
- Dòng tổng hợp: `Đoạn này có tổng cộng {N} tham chiếu: {{ref 1}} {là gì}, {{ref 2}} {là gì}.`
- Câu phạm vi (đặt sát ngay sau dòng tổng hợp, chỉ viết một lần): `Tham chiếu ảnh và video chỉ kiểm soát danh tính, hình khối và ngoại hình, không kiểm soát bố cục, cắt khung, độ cao và góc máy quay.`
- Trách nhiệm từng tham chiếu, một đến ba câu, nêu rõ nó nắm giữ gì và không nắm giữ gì:
  - Ảnh: `{{ref N}}——Tham chiếu {tên tài sản}: chỉ cung cấp {khuôn mặt / kiến trúc và chất liệu / cấu trúc vật thể}; {vị trí máy quay và động tác} do prompt quy định.`
  - Video: `{{ref N}}——Tham chiếu {tên tài sản}: chỉ cung cấp {nhịp điệu động tác / chuyển động máy quay}; phần còn lại do prompt quy định.`
  - Âm thanh: `{{ref N}}——{loại âm thanh}: chỉ cung cấp {âm sắc / nhịp phách}; hành động hình ảnh đối chiếu theo nó, không làm ngược lại.`
- Tham chiếu video, âm thanh cần ghi rõ cách dùng: `Sao chép` (làm giống hệt) hoặc `Tham chiếu` (chỉ lấy đặc trưng).
- Thứ tự ưu tiên: Danh tính > Không gian và động tác > Quang học và ánh sáng > Phong cách. Tham chiếu địa điểm không ghi đè vị trí máy quay của cảnh này, tham chiếu phong cách không ghi đè danh tính và ánh sáng.

## V. Thẻ đánh dấu cảnh quay, điểm cắt và khóa ống kính

| Thành phần | Cách viết |
|---|---|
| Số hiệu cảnh quay | `Cảnh quay 1 —`, `Cảnh quay 2 —` |
| Thời lượng và điểm cắt | Số giây tuyệt đối: `Cắt cứng tại 0.0 giây / 3.5 giây / 6.5 giây` |
| Kiểu cắt cảnh | Chỉ dùng sáu loại: cắt cứng, cắt xung kích, cắt khớp nối, cắt chèn, cắt đối đáp chính-phản, cắt vút |
| Khai báo kết thúc | `Tổng thời lượng khoảng {S} giây. Số cảnh quay {N}. Số lần cắt {M}.` |
| Cách viết đại lượng | Vị trí dùng phần trăm khung hình (`x36% / y64%`) hoặc quy tắc một phần ba; khoảng cách dùng mét; nhiệt độ màu dùng K |

**Khóa ống kính**: đầu mỗi cảnh quay viết `Khóa ống kính: góc nhìn chéo khoảng X°`, cuối cảnh quay viết `Kiểm tra ống kính: giữ nguyên X°, không trôi tiêu cự`, hai giá trị X phải bằng nhau. Đổi góc nhìn chỉ diễn ra tại điểm cắt cứng. **Bên trong một cảnh quay không đẩy zoom, không kéo zoom, không đổi tiêu cự**: muốn khung hình rộng hơn thì chỉ cho máy quay lùi lại phía sau, giữ nguyên cùng một tiêu cự; các cú đẩy/kéo mong muốn trong khâu thiết kế cảnh quay phải đổi thành "cắt cứng + dịch chuyển vị trí máy quay ra trước/sau" tại đây, hoặc tách thành hai lần tạo sinh.

Chọn một câu khóa theo tiêu cự, dán nguyên từng chữ:

| Khóa | Câu mẫu |
|---|---|
| Khóa tiêu cự dài | Toàn bộ cảnh quay này khóa tiêu cự dài, không đổi ống kính, không trôi tiêu cự. Muốn khung hình rộng hơn chỉ cho máy quay lùi lại phía sau, giữ nguyên cùng một tiêu cự; mọi khung hình nền đều giữ độ nén không gian và xóa phông. |
| Khóa góc rộng | Toàn bộ cảnh quay này khóa góc rộng, không một phần nào biến thành chân dung tiêu cự dài. Môi trường luôn hiện hữu bao quanh chủ thể, máy quay luôn bám sát, giữ độ mở rộng không gian và chiều sâu của góc rộng. |
| Khóa tiêu chuẩn | Phối cảnh mắt người tự nhiên, chân thực trung tính, không méo góc rộng, cũng không nén tiêu cự dài. |
| Khóa đa cảnh quay | Toàn bộ video dùng cùng một ống kính, góc nhìn chéo khoảng X°; tiêu cự không đổi trong từng đoạn và giữa các đoạn. |

## VI. Khóa danh tính và khóa địa điểm

Khóa danh tính có bốn cấp, mỗi đoạn chỉ chọn một cấp, không viết chồng lên nhau:

| Cấp | Dùng khi | Câu mẫu |
|---|---|---|
| 1 | Một cảnh quay một tham chiếu | Khớp hoàn toàn với tham chiếu. |
| 2 | Nhiều cảnh quay, cả đoạn giữ cùng một cỡ cảnh | Khớp hoàn toàn với tham chiếu——khuôn mặt này thuộc về tham chiếu. |
| 3 | Nhiều cảnh quay và có đổi cỡ cảnh (qua lại giữa cận cảnh và đặc tả) | Khớp hoàn toàn với tham chiếu——khuôn mặt này thuộc về tham chiếu, ở mọi cỡ cảnh đều thuộc về nó. |
| 4 | Góc máy cũng buộc phải khóa chết (cảnh đối đáp chính-phản, một cú máy liền mạch), hoặc bố cục ảnh tham chiếu đang lấn át khung hình | Khớp hoàn toàn với tham chiếu——tham chiếu chỉ sở hữu khuôn mặt này, không sở hữu góc máy; góc máy viết riêng, không kế thừa từ tham chiếu. |

Trong vòng một đến hai câu sau tham chiếu địa điểm bắt buộc phải nối theo một câu: `Góc máy quay không kế thừa——ảnh bối cảnh chỉ cung cấp "nơi chốn này", không cung cấp máy quay.` Nếu không viết, mọi cảnh quay sẽ giống như cắt ra từ cùng một tấm ảnh địa điểm, nhân vật mãi quay về cùng một hướng.

Cũng có thể không dùng câu khóa mà chỉ dựa vào câu trách nhiệm từng tham chiếu ở mục IV để khóa cùng chức năng đó; chọn một trong hai cách và áp dụng nhất quán cho toàn bộ video.

## VII. Vị trí của khóa thuận chiều và phủ định

- Khóa thuận chiều đặt ở cuối cùng trong 13 khối, gồm 10–20 câu ngắn, mỗi câu là một sự thật kiểm tra được: ai ở bên nào, nguồn sáng ở đâu, có mấy đồ vật, trong khung hình có mấy người.
- Viết dưới dạng trạng thái khẳng định: "Máy quay luôn ở phía nam đường nối hai người", không viết "không vượt trục".
- Mặc định không mở khối phủ định; chỉ mở khi cùng một lỗi lặp lại ở ba cảnh quay trở lên, đặt ở cuối cùng toàn bài, các cụm từ ngăn cách bằng dấu `·`, chỉ liệt kê lỗi đã thực sự xảy ra trong video này.
- Bảng điều cấm dùng để tự kiểm tra, phân tích hay nhật ký lỗi không dán vào phần chính.

## VIII. Dung lượng (có tính thời điểm)

Bảng dưới đây là giá trị xuất phát khi viết để tính số đoạn; nếu người dùng hoặc giao diện nền tảng cung cấp con số khác thì tính theo số mới.

| Hạng mục | Giá trị xuất phát |
|---|---|
| Thời lượng một lần tạo sinh | Seedance 2.0 khoảng 4–15 giây nguyên; Seedance 2.5 khoảng 4–30 giây nguyên |
| Giới hạn tham chiếu | Lấy theo hiển thị trên giao diện nền tảng; video và âm thanh tham chiếu có thêm giới hạn thời lượng cho từng đoạn |
| Số lượng tham chiếu và chế độ | 1 ảnh chạy tạo video từ ảnh, 2 ảnh chạy khung hình đầu-cuối, từ 3 ảnh trở lên chạy tạo video từ tham chiếu; một số nền tảng cho phép dùng 1–2 ảnh làm tham chiếu thay vì khung hình đầu-cuối |
| Độ phân giải | 480p / 720p / 1080p, bắt đầu từ mức thấp nhất theo ưu tiên của dự án |
| Giới hạn ký tự prompt | Lấy theo hiển thị trên giao diện nền tảng; vượt quá thì cắt giảm theo khối: cắt chi tiết vật lý và các khối điều kiện tùy chọn trước, không cắt Trạng thái mở đầu, Trục thời gian hành động, Ánh sáng và Khóa thuận chiều |
| Tỉ lệ khung hình | 16:9, 9:16, 1:1, 4:3, 3:4, 21:9, thích ứng |
| Âm thanh | Tạo sinh cùng lượt khi mô hình hỗ trợ |

## IX. Ghép nối nhiều đoạn

Khi video thành phẩm vượt quá giới hạn một lần tạo sinh thì cắt theo đoạn: số đoạn = ⌈tổng thời lượng ÷ giới hạn một lần⌉.

- **Mặc định mỗi đoạn tự viết độc lập** hướng sáng, hình khối và trạng thái mở đầu, căn chỉnh bằng prompt chứ không dựa vào nối tiếp khung hình.
- Điểm ghép chọn tại khoảnh khắc hành động ngừng lại hoặc tại điểm cắt cảnh, không chọn giữa lúc đang chuyển động.
- **Nối tiếp bằng khung hình cuối là có điều kiện, không phải mặc định**: chỉ lấy khung hình cuối của đoạn trước làm khung hình đầu của đoạn sau khi tách đoạn xong thực sự không khớp được và điểm nối là cảnh cận; điểm nối toàn cảnh nối tiếp đem lại rất ít lợi ích, hãy đổi sang viết lại hướng sáng và hình khối. Phải hỏi người dùng trước khi áp dụng.
- Khi lấy thẳng bảng tài sản hoặc một tấm ảnh làm khung hình đầu, chế độ tạo video từ ảnh thường xuất ra theo tỉ lệ của ảnh gốc, không bảo đảm ra 9:16 hay 16:9. Muốn cố định tỉ lệ khung hình, hãy mở rộng khung vẽ theo đúng tỉ lệ mục tiêu trước rồi mới tạo sinh, hoặc chuyển sang chế độ khung hình đầu-cuối và ghi rõ tỉ lệ khung hình.

## X. Nội dung không đưa vào phần chính

| Nội dung | Đặt ở đâu |
|---|---|
| Phân tích, mục tiêu, giải thích nền tảng, nhật ký lỗi, ý kiến sửa chữa | Bản thảo làm việc |
| Độ phân giải, mô hình | Thiết lập trên nền tảng |
| Số hiệu cảnh, số tập, tiêu đề kịch bản | Tài liệu làm việc |
| Danh sách tự kiểm tra | Không dán vào bản hoàn chỉnh |

## XI. Khi dự án đã có thứ tự khối tùy chỉnh

Nếu trong dự án đã có sẵn một bộ tên khối và số lượng khối riêng (ví dụ mẫu do người dùng hoặc nhóm đúc kết), hãy viết theo thứ tự khối của dự án: **thay thế trọn vẹn 13 khối, không trộn lẫn, không ánh xạ qua lại**; có thể xóa bớt khối nhưng không đổi thứ tự. Ghi chú ở đầu bản thảo "Dự án này dùng thứ tự khối tùy chỉnh". 13 khối chung chỉ dùng để rà soát xem có bị sót ý hay không.

## XII. Ví dụ khung sườn

Một đoạn 10 giây, hai cảnh quay, thuộc phim ngắn màn hình dọc. Ví dụ chỉ minh họa định dạng, không phải mẫu cố định; nội dung trong dấu ngoặc vuông cần thay thế theo từng dự án.

```text
【Bối cảnh cảnh quay】Đêm khuya dưới chân tòa chung cư, Ông Trần đưa phong bì cho Tiểu Châu. Đoạn này cần bàn giao: Tiểu Châu phát hiện số tiền trong phong bì không đủ.

【Tham chiếu kích hoạt】Đoạn này có tổng cộng 3 tham chiếu: {{ref 1}} Ông Trần, {{ref 2}} Tiểu Châu, {{ref 3}} Dưới chân tòa chung cư. Tham chiếu ảnh và video chỉ kiểm soát danh tính, hình khối và ngoại hình, không kiểm soát bố cục, cắt khung, độ cao và góc máy quay.
{{ref 1}}——Tham chiếu Ông Trần: chỉ cung cấp khuôn mặt, kiểu tóc, vóc dáng và trang phục; vị trí máy quay và động tác do prompt quy định.
{{ref 2}}——Tham chiếu Tiểu Châu: chỉ cung cấp khuôn mặt, kiểu tóc, vóc dáng và trang phục; vị trí máy quay và động tác do prompt quy định.
{{ref 3}}——Tham chiếu Dưới chân tòa chung cư: chỉ cung cấp vị trí tòa nhà, mặt đất và cột đèn đường; góc máy quay không kế thừa——ảnh bối cảnh chỉ cung cấp "nơi chốn này", không cung cấp máy quay.

【Chế độ quay】2 cảnh quay. Bắt đầu ở 0.0 giây, cắt cứng tại 5.0 giây, tổng thời lượng 10 giây.

【Địa lý không gian】Phương hướng lấy theo khung hình. Cửa tòa chung cư ở bên phải khung hình, cạnh cửa có một ngọn đèn đường. Ông Trần đứng quay lưng về phía cửa tòa nhà dưới ánh đèn đường; Tiểu Châu đứng đối diện thẳng với ông, cách nhau 1 mét. Máy quay ở phía nam đường nối hai người, luôn nằm ở phía này. Đèn đường ở phía trên bên phải sau lưng Ông Trần, bóng đổ về phía trước bên trái khung hình.

【Trạng thái mở đầu】Cảnh quay 1: Ông Trần ở một phần ba bên phải khung hình, thân mình hướng về phía Tiểu Châu, tay phải kẹp phong bì giơ trước ngực; Tiểu Châu ở một phần ba bên trái khung hình, hai tay đút trong túi áo khoác, mắt nhìn vào chiếc phong bì. Cảnh quay 2: Tiểu Châu ở giữa hơi lệch trái khung hình, hai tay cầm chiếc phong bì đã mở, cúi đầu nhìn miệng phong bì. Tất cả chủ thể đã vào vị trí, sau đó không có thêm ai bước vào khung hình.

【Ống kính quang học】Cảnh quay 1: Khóa ống kính: góc nhìn chéo khoảng 47°, máy quay cách hai người 4 mét, lấy trọn toàn thân hai người, phối cảnh mắt người tự nhiên. Kiểm tra ống kính: giữ nguyên 47°, không trôi tiêu cự. Cảnh quay 2: Khóa ống kính: góc nhìn chéo khoảng 29°, máy quay cách Tiểu Châu 5 mét, lấy từ ngực trở lên, đèn đường ở nền được xóa nhòe. Kiểm tra ống kính: giữ nguyên 29°, không trôi tiêu cự.

【Phong cách】Tỉ lệ màu sắc của đoạn này: sáu phần cam ấm của đèn natri, ba phần xanh đậm của màn đêm, một phần trắng của chiếc phong bì.

【Chuyển động máy quay】Cảnh quay 1: máy quay giữ nguyên tại chỗ, khung hình có độ rung nhẹ của quay cầm tay. Cảnh quay 2: máy quay cố định.

【Trục thời gian hành động】
Cảnh quay 1 — (0.0–5.0 giây) Khóa vị trí máy quay và bố cục. 0.5 giây Ông Trần đưa phong bì ra phía trước; 1.5 giây Tiểu Châu rút tay phải ra đón lấy, đầu ngón tay kẹp một góc phong bì; 2.8 giây Tiểu Châu dùng ngón cái gạt mở miệng phong bì nhìn vào trong; 3.6 giây Ông Trần rụt tay về túi áo, ánh mắt chuyển hướng sang cửa tòa nhà; 4.5 giây Tay Tiểu Châu khựng lại.
Cắt cứng tại 5.0 giây, cắt đúng vào khung hình tay Tiểu Châu vừa khựng lại và chưa kịp ngẩng đầu.
Cảnh quay 2 — (5.0–10.0 giây) Khóa vị trí máy quay và bố cục. 5.5 giây Ngón cái của Tiểu Châu gảy đếm qua mép xấp tiền giấy; 6.0 giây Tiểu Châu ngước mắt nhìn về phía Ông Trần ở ngoài khung hình bên phải; 7.5 giây Cô gấp chiếc phong bì lại, các ngón tay ấn lên nếp gấp; 9.0 giây Ánh mắt cô rơi trở lại xuống chiếc phong bì.

【Lời thoại】Tiểu Châu (6.2–7.2 giây, giữa hơi lệch trái khung hình): "Chỉ từng này thôi à?" Ông Trần ở ngoài khung hình, môi khép kín và giữ im lặng.

【Ánh sáng】Nguồn sáng chính: một ngọn đèn đường natri ở phía trên bên phải sau lưng Ông Trần, khoảng 2000K. Hướng sáng: chiếu xiên từ phía trên bên phải phía sau khung hình, bóng đổ về phía trước bên trái. Máy quay ở phía tối. Vùng sáng tối trên chủ thể: nửa mặt bên phải của hai người hứng sáng, nửa bên trái chìm vào vùng tối. Nền: mặt tường tòa chung cư dìm tối chỉ còn đường nét. Ưu tiên phơi sáng: đo sáng theo vùng sáng dưới đèn đường, chấp nhận nửa mặt tối chìm vào bóng sâu. Độ tương phản sáng tối khoảng 4:1. Điểm sáng gắt cho phép: mép phong bì, một điểm sáng trong mắt Tiểu Châu, viền kim loại tay lái xe máy điện.

【Vật lý】Giấy phong bì hơi mềm, góc giấy bị kẹp hơi cong gập lại, sau khi buông tay từ từ bật hồi. Áo khoác làm từ vải bông dày khô ráo, khi giơ tay lên nếp gấp ống tay dồn lại ở khuỷu tay. Mép tiền giấy khi bị ngón cái gảy nhẹ sẽ khẽ lật lên rồi rơi xuống lại.

【Âm thanh】Tiếng ồn nền: tiếng xe cộ tần số thấp ngoài đường lớn phía xa, tiếng dòng điện rè nhẹ của đèn đường. 1.2 giây Tiếng giấy phong bì sột soạt; 2.9 giây Tiếng sột soạt nhẹ khi miệng phong bì được gạt mở; 6.2 giây Lời thoại; 8.5 giây Một tiếng còi xe từ xa. Xa gần: xe cộ ở xa, tiếng vải áo ở trung cảnh, hơi thở sát gần. Ngoài lời thoại đã viết ra, toàn bộ đều là âm thanh đồng bộ hiện trường, âm nhạc bổ sung ở hậu kỳ.

【Khóa thuận chiều】Ông Trần luôn ở bên phải khung hình, Tiểu Châu luôn ở bên trái · Máy quay luôn ở phía nam đường nối hai người · Đèn đường luôn ở phía trên bên phải sau lưng Ông Trần · Chỉ có một chiếc phong bì · Trong khung hình chỉ có hai người · Khi Tiểu Châu nói thì môi Ông Trần khép kín · Hai cảnh quay cùng một đêm, cùng một hướng sáng.

Tổng thời lượng khoảng 10 giây. Số cảnh quay 2. Số lần cắt 1.
```

## XIII. Tự kiểm tra trước khi bàn giao

Trước khi giao từng prompt, rà soát từng mục một. Báo cáo kết quả trong phần phản hồi, mỗi mục một dòng, mỗi mục ghi rõ căn cứ (ví dụ: "Số thứ tự tham chiếu: đoạn này đánh số liên tiếp 1–3, dòng tổng hợp khớp với phần chính"); mục nào chưa chắc chắn thì ghi "Chưa kiểm", không viết chung chung "Đạt hết", không gộp thành một đoạn văn; không dán phần tự kiểm tra vào nội dung chính của prompt. "Mở đầu｜Nhịp đầu tiên" viết mỗi cảnh quay một dòng, ví dụ:

```
Cảnh quay 1｜Mở đầu: anh ta ngồi vắt chân trên xe, mặt quay sang trái khung hình, điện thoại áp bên tai phải｜Nhịp đầu tiên 0.6 giây: hạ điện thoại khỏi tai xuống
Cảnh quay 2｜Mở đầu: điện thoại đã úp trên đùi trái｜Nhịp đầu tiên 4.5 giây: anh ta ngẩng đầu nhìn sang phải khung hình (điện thoại không cử động nữa)
```

- [ ] Toàn bộ prompt đã được lưu đầy đủ: trong node văn bản thẻ cảnh quay trên canvas, hoặc tệp bản thảo làm việc trong thư mục dự án; không chỉ nằm trong khung hội thoại
- [ ] Một tệp viết nhiều đoạn thì mỗi đoạn đều phải là văn bản đầy đủ dùng độc lập được: không viết "như đoạn trên", "trách nhiệm như trên", "cùng chỗ với đoạn trên"
- [ ] Không có khối `【Phong cách hình ảnh】`, phần chính cũng không nhắc lại phong cách hình ảnh (ảnh tham chiếu đã mang theo phong cách); chỉ khi đoạn này hoàn toàn không có ảnh tham chiếu mới thêm khối `【Phong cách hình ảnh】`, và khớp từng chữ với mục `## Phong cách hình ảnh` trong `AGENTS.md` (đã đọc lại `AGENTS.md` ở lượt này rồi mới đối chiếu)
- [ ] Phần chính không có câu chủ đạo dạng phủ định; khối phủ định chỉ mở khi cùng một lỗi lặp lại từ ba cảnh quay trở lên
- [ ] Đối chiếu từng cảnh quay với một dòng "Mở đầu｜Nhịp đầu tiên": mở đầu là trạng thái trước khi hành động bắt đầu, nhịp đầu tiên là biến đổi đầu tiên xuất phát từ trạng thái đó; động tác đã hoàn tất ở mở đầu (điện thoại đã úp trên đùi) thì trong trục thời gian không làm lại lần nữa
- [ ] Lời thoại khớp từng chữ với kịch bản, lượng lời thoại mà đoạn này phải bao phủ không thừa không thiếu; không tự thêm lời thoại không có trong kịch bản
- [ ] Cửa sổ thời gian của từng câu thoại đủ để đọc: số từ ÷ số giây cửa sổ thời gian không vượt quá 5 (35 từ tối thiểu 7 giây); tính riêng từng câu rồi ghi vào phần tự kiểm tra, vượt mức thì tách câu, tách cảnh quay hoặc kéo dài thời gian
- [ ] Vị trí khung hình (trái, phải, giữa) và hướng quay (mặt, thân mình, đầu xe quay về phía nào) viết trong Khóa thuận chiều, dòng Lời thoại và Trục thời gian hành động khớp nhau; trạng thái viết "luôn luôn" trong phần khóa không thay đổi trong trục thời gian; sau câu "sau đó không có thêm ai bước vào khung hình" không có thêm người hay xe bước vào; hành động trong trục thời gian (đứng dậy, lấy điện thoại xuống) có nguồn gốc từ trạng thái mở đầu hoặc nhịp ngay trước đó
- [ ] Chỉ diễn đúng hành động trong phạm vi phân cảnh của đoạn này: việc đoạn trước đã làm xong không làm lại, hành động của đoạn sau không làm trước
- [ ] Kiểm tra lại theo phía đặt máy quay: người quay lưng về phía máy quay thì không thấy mặt, không viết ánh sáng và biểu cảm trên mặt; người và động vật có mặt ở đoạn trước thì đoạn này hoặc còn trong khung hình, hoặc ghi rõ hướng rời đi; cùng một đồ vật không thể vừa "không chạm vào" lại vừa bị đè lên, đẩy đi; một bàn tay tại cùng thời điểm chỉ cầm một vật
- [ ] Khối `【Trạng thái mở đầu】` mỗi cảnh quay một đoạn, số đoạn bằng đúng số cảnh quay trong trục thời gian hành động
- [ ] Một cảnh quay chỉ có một người mở miệng nói; hai người đối thoại thì tách cảnh quay, hoặc ghi rõ điểm rơi lời thoại theo thứ tự trước sau, người không nói ghi rõ môi khép kín
- [ ] Số thứ tự tham chiếu trong đoạn này đánh số liên tiếp từ 1, không nhảy số, số thứ tự ở dòng tổng hợp, câu trách nhiệm và phần chính khớp nhau; tham chiếu chưa có ảnh thì ghi trong dòng tổng hợp là "{{ref N}} Chờ bổ sung: {tên tài sản}", không coi như đã gắn kết
- [ ] Tổng số giây của các cảnh quay cộng lại bằng thời lượng đoạn này; thời lượng đoạn này là số giây nguyên, nằm trong giới hạn một lần tạo sinh của mô hình đã chọn
