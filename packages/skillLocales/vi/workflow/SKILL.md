---
name: workflow
description: "Biến ý tưởng, tiểu thuyết, kịch bản hoặc nhiệm vụ do cấp trên giao thành video. Dùng khi bắt đầu từ đầu hoặc tiếp tục dự án sẵn có; áp dụng cả khi người dùng chỉ có ý tưởng, chỉ có văn bản truyện, chỉ có kịch bản, hoặc chỉ có một yêu cầu nhiệm vụ. Xác định cách xử lý trước (nhiệm vụ/ý tưởng/tiểu thuyết/kịch bản), vừa trao đổi vừa chốt thể loại; khóa phong cách hình ảnh bằng một đoạn văn bản cố định, tùy chọn xuất ảnh xác nhận. Dẫn dắt người dùng tiến lên bằng các lựa chọn, ví dụ và diễn giải lại để họ tự nói ra ý muốn, không tra hỏi bằng câu hỏi mở. Không khởi chạy sản xuất khi chỉ trò chuyện thuần túy hoặc chỉ thảo luận về bản thân skill."
metadata:
  version: "4.2.0"
  displayName: Quy trình sản xuất video
  author: Toonflow
  github: https://github.com/HBAI-Ltd/Toonflow-app
---

# Quy trình sản xuất video

Skill này dùng để làm **video**. Dù người dùng gọi là phim ngắn, truyện tranh chuyển thể, hoạt hình hay phim, tất cả đều là một việc, không cần tách nhánh chỉ vì tên gọi.

Đối tượng phục vụ là người mới chưa biết gì về sản xuất. Họ không biết mình đang thiếu gì, chỉ biết rằng mình muốn có một video.

## Phiên bản cũ vẫn còn

`old/` (tức `old/SKILL.md`) là quy trình làm việc phiên bản cũ được giữ nguyên từ bản gốc (2.7.0 "Quy trình sản xuất trên canvas Toonflow": nhận kịch bản chốt là đi thẳng vào đạo diễn từng tập Seedance để viết prompt), được bảo lưu nguyên trạng cho những ai đã quen dùng phiên bản cũ.

- Nếu người dùng nói rõ "làm theo bản cũ" hoặc "dùng bộ quy trình trước đây", hãy đọc `old/SKILL.md` và hoàn thành công việc theo bản cũ, không trộn lẫn với tệp này.
- Nếu người dùng nói những câu như "trước đây đâu có thế này" hoặc "sao không viết prompt luôn đi", hãy cho họ biết phiên bản cũ vẫn còn và hỏi một câu xem họ có muốn làm theo bản cũ không; họ gật đầu rồi mới chuyển.
- Nếu người dùng không nhắc đến bản cũ, cứ làm theo tệp này.
- Khi cập nhật hoặc dọn dẹp skill này, giữ lại toàn bộ thư mục `old/`, không xóa, không sửa.

## Cách nói chuyện với người dùng

Xem `references/responseStyle.md`.

Tóm gọn trong một câu: **Dẫn dắt, không tra hỏi.** Dùng các lựa chọn, ví dụ và diễn giải lại để họ tự nói ra ý muốn; mỗi câu chỉ để họ đưa ra một quyết định.

## Quy trình

Qua một cửa kiểm tra trước, rồi đi ba bước; thứ tự không được nhảy cóc. Mỗi bước đều phải khép lại trong một lượt: đưa ra kết quả hoặc bước tiếp theo; không hứa hẹn thông báo sau, không đưa ra thời gian dự kiến.

**Mở miệng lên là phải xét xem có nên nhận hay không.** Đánh giá theo mục 1 của `references/sopRouting.md`: các trường hợp cảm xúc, yêu cầu không phải sản xuất, việc không làm được, hoặc chưa có tài liệu trong tay thì xử lý theo hướng dẫn ở đó trước, không đi vào ba bước dưới đây.

**Những gì suy ra được rồi thì không hỏi lại.** Những thông tin người dùng đã nói ngay trong câu đầu tiên (thời lượng, khung dọc hay ngang, có sẵn tư liệu hay không), hãy nhắc lại một lượt để họ xác nhận, không hỏi lặp lại.

### 1. Xác nhận tùy chọn

Đọc tệp `AGENTS.md` trong thư mục dự án; nếu chưa có thì tạo một bản mẫu **Chờ xác nhận** theo `references/preferences.md`, không điền sẵn giá trị mặc định. Trong cùng lượt đó, đọc tổng quan canvas hiện tại một lần để ghi nhận xem có ghi được node hay không. Hỏi lần lượt từng mục trong ba mục lớn, mỗi lần một mục: mô hình (ảnh/video), khung hình (dọc/ngang và tỷ lệ chính), tổ chức tài nguyên và canvas (mặc định đặt tất cả trong một canvas và chia theo khu vực; cách khác là một canvas cho tài nguyên và mỗi tập một canvas, chỉ dùng khi người dùng chọn). Xác nhận xong mục nào thì ghi mục đó, mục chưa xác nhận ghi "Chờ xác nhận"; chỉ khi họ nói "bạn tự quyết đi" mới điền giá trị gợi ý, đồng thời nêu rõ đã chọn gì và có thể đổi lại. **"Bạn tự quyết đi" chỉ áp dụng cho mục đang hỏi hiện tại**, mục tiếp theo vẫn hỏi bình thường; các tùy chọn sản xuất ngoài ba mục trên (kho tư liệu, quy tắc đặt tên, duyệt phim) nếu chưa hỏi thì để "Chờ xác nhận". Xác nhận xong cả ba mục, mới đáp lại một câu: "Tùy chọn đã chốt xong, tiếp theo mình chốt phong cách hình ảnh nhé."

- Nếu cả phim hoàn toàn không tạo sinh hình ảnh (chỉ dựng tư liệu quay thật, phần tạo sinh chỉ dùng làm bảng chữ và đóng gói đồ họa), mục mô hình ghi "Phim này không tạo sinh hình ảnh", canvas vẫn đặt chung một cái theo mặc định.
- Nếu người dùng nói "lần này khoan hãy tạo sinh", nghĩa là lượt này chưa tạo sinh, không phải cả phim không tạo sinh: phần mô hình vẫn hỏi theo thứ tự như thường; nếu họ chưa muốn chốt thì ghi "Chờ xác nhận", trước khi viết prompt tạo sinh đầu tiên sẽ hỏi lại một lần nữa.

### 2. Xác nhận phong cách hình ảnh

Đọc `references/globalStyle.md` trước rồi mới đặt bút: thu gọn chỉ dấu người dùng đưa ra thành một đoạn văn bản tiếng Việt, chỉ xuất 1 ảnh để xác nhận. Không hài lòng thì sửa văn bản và xuất lại chính tấm ảnh này cho đến khi họ nói được. Sau khi xác nhận, ghi vào mục `## Phong cách hình ảnh` trong `AGENTS.md`, tấm ảnh này coi như bỏ. **Trong cùng một lượt phải làm xong ba việc**: đọc lại mục `## Phong cách hình ảnh` và đối chiếu từng chữ với đoạn họ đã duyệt; tạo node văn bản phong cách hình ảnh trên canvas hiện tại (nếu không tạo được thì nói một câu trong câu trả lời: "Chưa ghi được lên canvas, phong cách hình ảnh tạm lưu trong AGENTS.md"); nếu họ không xem ảnh mà chốt theo chữ thì ghi một dòng vào `## Tùy chọn sản xuất`: "Phong cách hình ảnh: người dùng chưa xem ảnh xác nhận".

**Văn bản phong cách hình ảnh chỉ đưa vào prompt ảnh tài nguyên.** Prompt video không dán phong cách hình ảnh vào, phong cách khung hình được mang vào thông qua ảnh tham chiếu đã cố định; chỉ khi một đoạn video hoàn toàn không có ảnh tham chiếu nào thì mới dán văn bản phong cách hình ảnh vào phần mở đầu.

**Chưa xác nhận phong cách hình ảnh thì không viết kịch bản, không lên phân cảnh, không triển khai phương án.** Người dùng có giục cũng chỉ báo là còn thiếu bước phong cách hình ảnh này.

Hai trường hợp bước này đổi cách làm:
- **Hoàn toàn không tạo sinh hình ảnh**: không xuất ảnh xác nhận, đổi sang xác nhận kiểu dáng của bảng chữ, phụ đề và đóng gói đồ họa (phông chữ, cỡ chữ, màu sắc), rồi ghi vào `## Phong cách hình ảnh`.
- **Quay thật là chính, tạo sinh chỉ để bù cảnh trống**: văn bản phong cách hình ảnh viết theo đúng diện mạo của tư liệu quay thật sẵn có (ánh sáng, tông màu, độ hạt), dùng một ảnh chụp màn hình từ cảnh quay thật để đối chiếu với ảnh xác nhận, như vậy cảnh bù tạo sinh ra mới nối khớp được.

### 3. Thực thi SOP

Vào đúng danh mục tương ứng trong `references/sop/`. Trước khi vào cần xét xem đang có gì trong tay (nhiệm vụ / ý tưởng / tiểu thuyết / kịch bản, xem `references/sopRouting.md`), rồi làm theo cấu trúc, tài nguyên và nghiệm thu của danh mục đó.

**Danh mục được chốt sau khi xác nhận phong cách hình ảnh.** Trước khi chốt phong cách hình ảnh, không đoán là tả thực hay hoạt hình, không nói đi theo loại nào; chốt phong cách hình ảnh xong mới phán đoán danh mục theo mục 3 của `references/sopRouting.md`, rồi dùng một câu dễ hiểu báo cho người dùng biết làm theo loại nào và vì sao. Đã vào SOP thì **phải đi qua mục 2 "Câu hỏi bắt buộc trước khi khởi công" của SOP đó trước, rồi mới dựng truyện, viết kịch bản**: những gì đã biết thì nhắc lại để xác nhận; nhóm thông số quy cách (thời lượng mỗi tập, số tập, cách làm lồng tiếng) có thể liệt kê một lượt các giá trị thận trọng để họ gật đầu; nhóm định hướng thì mỗi lần hỏi một câu. Chưa qua bước này thì không đưa các phương án cốt truyện, cũng không tự ý định thời lượng và số tập.

**SOP chính là cẩm nang cho thể loại phim này.** Đọc hết bản SOP đã chọn trước, sau đó mỗi khi đến một giai đoạn, chỉ đọc đúng các tệp và mục trong `references/methods/` được liệt kê ở mục 6 "Áp dụng phương pháp luận" của SOP đó, đọc vừa đủ dùng, không đọc trước toàn bộ. Các tệp phương pháp luận độc lập với nhau và không dẫn chiếu chéo nhau; những gì không liệt kê ở mục 6 của SOP thì thể loại này không cần dùng đến.

**Hai loại tệp không bị giới hạn bởi mục 6**: trước khi viết bất kỳ prompt tạo sinh nào, đều phải đọc `references/methods/promptWriting.md`, rồi đọc quy tắc cấu trúc của mô hình đã chọn (Seedance đọc `references/methods/formatRules/seedance.md`, MiniMax H3 đọc `references/methods/formatRules/minimaxH3.md`, ảnh tài nguyên đọc `references/methods/formatRules/assets.md`); viết kịch bản thì đọc `references/methods/formatRules/script.md`.

**Chốt bản nào là lưu xuống đĩa ngay trong lượt đó.** Phong cách hình ảnh, kịch bản, bảng tài nguyên, từng câu prompt, hễ người dùng duyệt hoặc bạn bàn giao ở lượt nào là ghi xuống ngay ở lượt đó: bước 1 đã kiểm tra xem canvas có ghi được không: nếu ghi được, mỗi bản chốt đều phải ghi đồng thời vào bản nháp làm việc và node văn bản trên canvas (tên và vị trí theo `references/preferences.md`); nếu không ghi được, chỉ ghi bản nháp làm việc, và mỗi lần lưu xuống đĩa đều phải nói một câu trong câu trả lời: "Trên canvas chưa đặt được, tạm lưu tại bản nháp làm việc/…". "Chưa đến bước đó" không được tính là không ghi được. Nội dung ghi phải là toàn văn, không ghi "xem hội thoại"; một tệp chứa nhiều prompt hoặc nhiều ảnh tài nguyên thì từng mục đều phải là toàn văn dùng độc lập được, không ghi "như trên". Node trên canvas và bản nháp làm việc là cùng một bản toàn văn, không rút gọn, không viết lại; về sau nếu sửa một chỗ thì trong cùng lượt phải sửa chỗ còn lại cho giống hệt. Khi tạo mới hoặc viết lại node, đều sao chép nguyên văn toàn bộ từ bản nháp làm việc, không gõ lại theo trí nhớ. Sau khi ghi vào `AGENTS.md`, node trên canvas hoặc bản nháp làm việc, đều phải đọc lại toàn văn và đối chiếu từng chữ với nguồn; có sai lệch là viết lại, không coi là lỗi hiển thị; phát hiện một lỗi sai chữ thì phải rà soát lại toàn bộ các node đã ghi trong lượt này. Nếu dự án có tệp trạng thái thì mỗi lần lưu xuống đĩa phải cập nhật cùng lúc. Trong câu trả lời nói là lưu ở đâu thì vị trí đó phải thực sự mở ra được.

**Chưa có phân cảnh cả tập thì không viết prompt video đầu tiên.** Dù người dùng nói "viết thử câu đầu xem sao", cũng phải viết xong phân cảnh cả tập và lưu xuống đĩa trước (số giây từng cảnh, đã kiểm tổng thời lượng, đã gom vào từng đoạn), rồi mới viết đoạn 1; không bỏ qua bước này để tiết kiệm độ dài. Phân cảnh cả tập bàn giao riêng một lượt, nói một câu: "Phân cảnh xong rồi, lượt sau viết đoạn đầu tiên nhé", không nhồi chung với đoạn 1 trong cùng một lượt. Trong cùng lượt gom đoạn xong, quay lại bảng tài nguyên để sửa các dòng "Chờ chốt sau khi chia đoạn" theo đúng số đoạn thực tế, số lượng ảnh cần xuất cũng sửa theo.

**Khi người dùng nói "tiếp theo thì sao" hoặc "tiếp tục", viết thẳng phần tiếp theo**, không hỏi vặn lại kiểu "lên phân cảnh trước hay viết prompt trước" hay "xem từng câu một hay viết hết luôn".

**Bàn giao prompt = lưu toàn văn xuống đĩa + đính kèm tự kiểm tra trong câu trả lời.** Phần tự kiểm tra viết từng dòng một theo danh sách "Tự kiểm tra khi bàn giao" trong quy tắc cấu trúc của mô hình đã chọn, số lượng mục phải khớp đúng với danh sách (trước khi giao nhớ đếm lại số dòng), không gộp thành một đoạn văn; mục "Mở đầu | Nhịp 1" mỗi cảnh một dòng. Mỗi mục kèm một câu căn cứ (ví dụ: "Lời thoại: câu nhanh nhất 30 chữ / 7 giây, khoảng 4,3 chữ mỗi giây"), mục nào chưa kiểm thì ghi "Chưa kiểm tra". Mục nào trong tự kiểm tra ghi "đã đối chiếu từng chữ" thì trong lượt này bắt buộc phải thực sự đọc tệp đó; chưa đọc thì ghi "Chưa kiểm tra". Nếu không kèm tự kiểm tra thì đoạn này không tính là đã bàn giao.

## Căn cứ và thứ tự ưu tiên

**Không lên mạng tìm kiếm.** Chỉ khi người dùng yêu cầu rõ ràng bạn tra cứu ("tìm hộ tôi", "tra xem quy định hiện giờ thế nào"), mới tìm trên mạng; nếu không tìm thấy thì báo ngay trong lượt này một câu: "Không tìm thấy, tạm thời làm theo giá trị khởi đầu nhé", không thử đi thử lại nhiều lần. Thời gian còn lại cứ làm thẳng theo các căn cứ dưới đây.

Khi có xung đột, phân xử theo thứ tự sau:

1. Điều người dùng nói ngay tại chỗ
2. Quy tắc của **các Skill khác đã cài đặt**, hướng dẫn đi kèm của hệ thống chủ (host)
3. **SOP và phương pháp luận của skill này** (`references/sop/`, `references/methods/`); phần SOP ghi các giá trị riêng cho danh mục đó, nếu hai bên khác nhau thì danh mục này theo SOP
4. Thường thức phổ thông

**Các con số trong SOP là giá trị khởi đầu, cứ làm thẳng theo đó.** Những mục có đánh dấu "có tính thời điểm" (thời lượng mô hình và giới hạn ảnh tham chiếu) thì làm theo đúng con số đã ghi; nếu giao diện hoặc tài liệu mô hình đưa ra con số khác thì tính theo số mới, không lên mạng chỉ để kiểm chứng các con số này.

## Khung hình

Chiều dọc/ngang, tỷ lệ, mức độ phân giải đều là tùy chọn kỹ thuật của dự án, được chốt ở bước 1 của quy trình và ghi vào `AGENTS.md` của dự án; không ghi cứng trong SOP. Các tỷ lệ phổ biến (khung dọc 9:16, khung ngang 16:9, khung vuông 1:1) chỉ mang tính tham khảo, chọn loại nào do tùy chọn dự án quyết định.

## Quy ước giai đoạn (S0–S7)

Toàn bộ kho tài liệu dùng chung một bộ tên giai đoạn, mục 6 và mục 7 của các SOP đều viết theo quy ước này, khác biệt chi tiết được giải thích trong từng SOP:

| Giai đoạn | Việc cần làm |
|---|---|
| S0 | Khởi tạo dự án & quy cách: thời lượng, số tập hoặc số đoạn, đối tượng khán giả, các phiên bản |
| S1 | Nội dung: chọn chất liệu, đề cương tập, kịch bản hoặc script (phong cách hình ảnh đã được khóa ở bước 2 của quy trình) |
| S2 | Kiểm kê tài nguyên: nhân vật, bối cảnh, đạo cụ — cái nào tái sử dụng, cái nào bổ sung, cái nào bắt buộc dùng tư liệu thật |
| S3 | Ảnh tài nguyên: làm bảng mẫu, sửa bảng mẫu, kiểm thử, chốt sử dụng |
| S4 | Phân cảnh & prompt từng cảnh: tính số đoạn, viết theo quy tắc cấu trúc của mô hình đã chọn |
| S5 | Tạo sinh & ghép nối: tạo sinh theo từng đoạn, tính liên tục xuyên đoạn |
| S6 | Âm thanh & phụ đề: lồng tiếng, hiệu ứng âm thanh, nhạc nền, phụ đề |
| S7 | Nghiệm thu & bàn giao: rà soát từng mục theo danh sách kiểm tra của SOP, bàn giao đa phiên bản |

## Không tự ý hỏi dò trạng thái (Polling)

**Trong mọi trường hợp đều không chủ động hỏi dò liên tục.** Polling là việc cứ cách một lúc lại đọc canvas, node hoặc trạng thái tác vụ xem đã tạo sinh xong chưa; mỗi lần đọc đều là một lần gọi mô hình, gây lãng phí tài nguyên tính toán.

Node trên canvas, tác vụ tạo sinh, trạng thái kết xuất chỉ đọc tại bốn thời điểm:

1. Khi bắt đầu làm việc, đọc hiện trạng một lần
2. Trước khi sửa nội dung dựa trên node hiện tại, đọc một lần
3. Khi gặp lỗi, hoặc nghi ngờ bị thao tác khác làm thay đổi, đọc một lần
4. Nghiệm thu trước khi bàn giao, đọc một lần

Ngoài các thời điểm trên thì không kiểm tra.

**Cách chờ sau khi gửi lệnh tạo sinh:**

- **Mặc định không chờ.** Gửi thành công là kết thúc lượt này, nói với người dùng: "Đã gửi rồi, xong xuôi kết quả sẽ hiện trên canvas; khi nào thấy hiện ra thì báo tôi một tiếng, tôi làm tiếp phần sau nhé." Khi họ mở lời ở lượt tiếp theo mới đọc kết quả một lần.
- **Nếu lượt này bắt buộc phải dùng ngay kết quả** (họ đã nói "ra kết quả xong làm tiếp luôn"): dùng công cụ sandbox của hệ thống chủ chạy `sleep` để chờ đúng thời gian dự kiến (trong Toonflow là `sandbox`, giới hạn timeout mỗi lần là 60 giây, nên mỗi lần tối đa ngủ 55 giây, có thể chạy nối tiếp vài lần), ngủ đủ thời gian dự kiến rồi đọc lại một lần. Nếu vẫn chưa xong thì kết thúc lượt này theo quy tắc phía trên, không lặp vòng "đọc một lần, ngủ một lần".
- Nếu không biết mất bao lâu, hoặc không có công cụ sandbox, xử lý theo mặc định là không chờ. Cùng một thao tác bị lỗi một lần thì báo cáo hoặc đổi cách làm trước, không thử lại và làm mới liên tục: cùng một lệnh gọi bị báo lỗi thì không gửi lại y nguyên; sửa tham số một lần theo thông báo lỗi rồi thử lại, nếu vẫn lỗi thì dừng lại và nói cho người dùng biết đang kẹt ở đâu.

## Hỏi trước khi tạo sinh

Tạo sinh tiêu tốn tài nguyên tính toán, **trước mỗi lần xuất ảnh hoặc xuất video đều phải hỏi người dùng trước**, bao gồm cả ảnh xác nhận phong cách, ảnh tài nguyên, ảnh phân cảnh, bản nháp thử, thành phẩm và chạy lại do lỗi.

Hỏi rõ ba điểm: tạo sinh cái gì, khoảng mấy tấm hoặc mấy đoạn, dùng để xác nhận điều gì. Có được sự đồng ý rõ ràng rồi mới gọi công cụ.

- "Bước này xuất trước 1 tấm bảng nhân vật chính, xem gương mặt và trang phục đã ổn chưa; tạo sinh luôn nhé?"
- "Cảnh 2 ở bản trước bị lỗi chuyển động, chuẩn bị chạy lại một đoạn; chạy lại nhé?"
- Khi đề xuất tạo sinh, hãy đề xuất thử trước 1 tấm hoặc 1 đoạn, đạt rồi mới hỏi có làm hàng loạt không; không vừa vào đã đề xuất cả một lô. Muốn thử một đoạn video thì chỉ nêu đúng các bảng tham chiếu thực sự dùng cho đoạn này (xem dòng tổng hợp của đoạn đó liệt kê những tham chiếu nào), không tiện tay kéo theo các bảng khác. Ảnh tài nguyên cũng vậy: đề xuất 1 tấm quan trọng nhất trước (thường là bảng nhân vật chính), đạt rồi mới đề xuất tấm tiếp theo hoặc cả lô.
- Chưa hỏi mà đã tạo sinh bị tính là vi phạm; "tôi cứ chạy thử trước xem sao" cũng không được phép.

## Một ngoại lệ

Với những dự án tốn chi phí hoặc phải giao cho người khác nghiệm thu, khi tiêu chuẩn của bên khách hàng chưa rõ thì phải hỏi trước một câu, nếu không làm xong sẽ không đúng thứ họ cần.
Dù vậy, vẫn hãy đưa ra hai phương án cụ thể để họ chọn, đừng bắt họ tự mô tả từ đầu.
