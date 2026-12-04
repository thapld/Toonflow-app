# Xác định phong cách

**Phong cách không phải là một từ khóa, mà là một tập hợp các giá trị trên nhiều trục.** Việc xác định phong cách chỉ có một nhiệm vụ duy nhất: dịch những gì người dùng đưa ra thành một điểm cụ thể, viết thành một đoạn văn bản cố định, rồi đóng băng nó lại.

Mọi quy tắc dưới đây đều được suy ra từ câu này, không phải chắp vá từng điều một.

## 1. Mô hình: Phong cách là một không gian trục

Bất kỳ khung hình nào cũng có một vị trí trên mười bốn trục sau đây:

Chất liệu & kỹ thuật thể hiện / Dấu ấn thời đại / Tạo hình & đường nét / Mức độ tả thực / Bảng màu / Ánh sáng & bóng đổ / Kết cấu & bề mặt vật liệu / Tỷ lệ hình thể / Không gian & bố cục / Mật độ thông tin / Ngôn ngữ ống kính / Tông điệu / Độ hoàn thiện / Ranh giới

Trục **Ranh giới** kiểm soát "dễ bị lệch về phía nào nhất", nhưng phải viết theo lối khẳng định: nói rõ phía này phải trông như thế nào, không viết "không được X". Đoạn văn này sẽ được dán nguyên văn lên đầu prompt của mọi ảnh tài nguyên; viết "không 3D", "không rực rỡ" sẽ kéo cả 3D và sự rực rỡ vào ảnh tham chiếu, rồi từ ảnh tham chiếu đi theo vào từng đoạn video.

Trục **Ngôn ngữ ống kính** chỉ ghi thói quen góc nhìn và cỡ cảnh của toàn phim (chủ yếu ngang tầm mắt, nhiều cận cảnh, máy đặt ngang tầm mắt người), không viết chuyển động trong cảnh: đẩy, kéo, lia, di chuyển máy đều chốt riêng trong từng prompt và còn phải tuân theo quy tắc của mô hình đã chọn.

**Một bộ phim cụ thể là một điểm trong không gian này.** Một từ khóa phong cách là một vùng rất rộng trong không gian đó. Một câu "cần cảm giác sang trọng cao cấp" là một vùng còn chẳng rõ phương hướng.

Bất kỳ thứ gì người dùng đưa ra — từ khóa, tên tác phẩm, hình ảnh, tính từ, một câu "cứ kiểu cảm giác đó đấy" — **tất cả đều chỉ là chỉ dấu, không phải giá trị cụ thể.**

Vậy nên nhiệm vụ đã được chốt chặt: **dựa theo chỉ dấu, thu hẹp vùng đó thành một điểm, rồi viết điểm đó thành văn bản.**

Bước này không cần viết quy tắc riêng cho việc "người dùng đưa ảnh" hay "người dùng đưa tên đạo diễn". Độ chính xác của chỉ dấu khác nhau, nhưng cách đọc giống hệt nhau.

## 2. Ba bất biến

**Quy luật đơn trị.** Mỗi trục chỉ được chọn một giá trị. Chọn hai giá trị nghĩa là chưa chốt. Số ước chừng cũng tính là hai giá trị: "tỷ lệ 7–8 đầu" phải chốt thành "tỷ lệ 7 đầu".

**Quy luật khả quan sát.** Mỗi giá trị đều phải kiểm chứng được trên hình ảnh — nói ra được nó trông như thế nào. Không nói ra được nghĩa là chưa chốt xong. "Độ tinh tế điện ảnh", "nhìn dễ chịu", "chất hoạt hình Trung Quốc" đều không diễn tả được trông ra sao, phải đổi thành ánh sáng từ đâu tới, bảng màu gồm mấy màu, khuôn mặt vẽ thế nào.

**Quy luật khử chỉ dấu.** Văn bản chốt sau khi bỏ hẳn chỉ dấu ban đầu đi vẫn phải đứng vững được. Bỏ đi mà vỡ vụn, chứng tỏ thứ bạn viết là chỉ dấu chứ không phải giá trị.

Ba bất biến này chi phối toàn bộ phần phía sau. Nếu thật sự gặp đầu vào chưa từng thấy, cứ đem ba quy luật này ra áp vào, nhanh hơn lật danh mục nhiều.

## 3. Bốn bước chuyển dịch

**1. Đọc thông số.** Lần theo chỉ dấu, đọc ra những gì đọc được trong mười bốn trục. Chỉ dấu càng cụ thể thì đọc được càng nhiều: ảnh đọc được nhiều hơn tên tác phẩm, tên tác phẩm đọc được nhiều hơn từ khóa, tính từ thì gần như không đọc được gì.

**2. Điền chỗ trống.** Những trục không đọc ra được thì hoặc dựa vào phán đoán chuyên môn để điền giá trị an toàn, khả thi nhất, hoặc hỏi lại (tiêu chuẩn hỏi xem mục tiếp theo).

**3. Hội tụ.** Ghép các chỉ dấu còn hiệu lực, các giá trị đọc được và các giá trị vừa bổ sung thành một điểm thống nhất. Ghép xong phải đọc lại một lượt: mười bốn giá trị này đặt cạnh nhau có cùng tồn tại hợp lý được không.

**4. Khử chỉ dấu.** Xóa sạch từ khóa, tên tác phẩm, hình ảnh, tên đạo diễn khỏi văn bản, rồi đọc lại một lượt. Nếu vẫn đứng vững thì coi như chuyển dịch hoàn tất.

Đọc thông số là chép lại đúng bản chất, điền chỗ trống là phán đoán, hội tụ là tổng hợp, khử chỉ dấu là nghiệm thu. Thiếu một trong bốn bước, thứ ra lò chắc chắn sẽ là một mớ trung bình cộng hoặc tạp nham.

## 4. Hỏi những gì

**Chỉ hỏi một loại câu hỏi: trục không đọc ra được, và nếu trả lời sai sẽ biến thành một bộ phim khác hẳn.**

Tiêu chuẩn phán đoán chỉ có một: **trục này mà chốt sai thì nó trở thành "một bộ phim khác", hay chỉ là "một chi tiết khác"?**

- Là một bộ phim khác → Hỏi
- Chỉ khác biệt về chi tiết → Tự quyết

Vì vậy "làm cho ai xem" phải hỏi — phim cho trẻ em và phim cho khách hàng doanh nghiệp là hai bộ phim khác nhau. "Màu thứ 3 trong bảng màu là nâu đất hay đỏ gạch" không cần hỏi — đó là chi tiết.

Tiêu chuẩn này không phụ thuộc vào tên trục. Sau này có thêm hay đổi trục thì tiêu chuẩn vẫn không cần sửa.

**Tả thực hay phi tả thực gần như luôn biến thành một bộ phim khác.** Nếu người dùng chưa nói, hãy đưa ra hai phương án trên trục này (một bản tả thực, một bản phi tả thực), không tự ý đoán thay họ trước khi chốt phong cách hình ảnh.

Nhịp độ hỏi và các ngoại lệ (mặc định mỗi lần một câu, ba trường hợp có thể liệt kê ba mục một lúc, cùng một mục hỏi hai lần không chốt thì tự đặt giá trị) xem trong `references/responseStyle.md`.

**Cùng một trục hỏi hai lần vẫn trả lời "sao cũng được": nếu là trục chỉ ảnh hưởng chi tiết thì chốt giá trị an toàn, khả thi nhất, giải thích lý do và báo họ có thể đổi lại; nếu là trục làm biến thành bộ phim khác thì viết hai phiên bản văn bản khác nhau, mỗi bản dùng một câu mô tả xem lên hình trông giống thế nào để họ chọn một, chọn xong rồi mới xuất 1 ảnh xác nhận đó.** Không hỏi dồn lần thứ ba: hỏi đến lần thứ ba không còn là lấy thông tin nữa, mà là làm khó họ.

## 5. Hai kiểu thất bại, hai loại thuốc

Làm hỏng phong cách chỉ có hai kiểu:

**Rung lắc.** Cùng một đoạn văn chạy vài lần cho ra kết quả khác nhau. Đây là lỗi về độ ổn định.

**Sai lệch.** Chạy vài lần đều ra giống nhau, nhưng không giống thứ người dùng muốn. Đây là lỗi về độ trung thực.

Cả hai đều phải kiểm tra, chỉ kiểm tra một kiểu chắc chắn sẽ sót.

**Nguyên nhân gây rung lắc cũng chỉ có hai:**

- Có trục vẫn đang bỏ trống → **Bổ sung giá trị**
- Có trục đang chứa hai giá trị → **Xóa bớt một**

Phân biệt thế nào? **Nhìn vào biên độ thay đổi.** Chi tiết thay đổi (tông màu hơi lệch chút, độ hạt nhiều ít) là thiếu mục; hệ quy chuẩn thay đổi (tấm này tả thực tấm kia hoạt hình) là xung đột.

Đơn thuốc cho xung đột là phép trừ. Bù thêm chỉ khiến hai giá trị càng xung khắc, rung lắc càng dữ dội.

## 6. Xung đột và hòa trộn là cùng một việc

Vì phong cách là không gian trục, nên:

**Xung đột** = cùng một trục có hai giá trị. Cách xử lý mặc định là chọn một; không chọn được thì đi theo ba đường chia để trị bên dưới.

**Hòa trộn** = lấy giá trị riêng cho từng trục khác nhau, rồi chốt trục chủ đạo và tỷ lệ. Không phải "ghép hai phong cách lại", mà là **phân bổ nguồn cho từng trục**.

Cả hai đều không cần phương pháp luận riêng, chúng là hệ quả trực tiếp của mô hình "không gian trục".

**Hòa trộn bắt buộc phải ghi rõ tỷ lệ.** Cùng một bộ trục, đèn neon chiếm một nửa và đèn neon chỉ xuất hiện trên biển hiệu là hai bộ phim khác nhau. Tỷ lệ phải viết thành câu có thể quan sát được, không dùng ký hiệu trọng số.

**Việc phân bổ theo từng trục phải lưu xuống đĩa.** Trục nào lấy từ nguồn nào thì ghi vào cùng một tệp, quản lý phiên bản cùng với văn bản phong cách. Không lưu xuống đĩa thì đến cảnh sau lại phải nhớ bằng trí nhớ, mà trí nhớ thì sẽ trôi lệch.

**Không dung hòa được thì chia để trị.** Ba con đường, từ rẻ đến đắt:

- Tách đoạn: theo thời gian (đoạn A / đoạn B) hoặc theo yếu tố (nhân vật / bối cảnh), mỗi phần tự thành một đoạn riêng
- Phân tầng: phong cách chính một đoạn, các số cảnh chỉ định thì dán thêm đoạn ngoại lệ riêng, tuyệt đối không trộn đoạn ngoại lệ vào đoạn chính
- Hai phiên bản: khác biệt quá lớn thì làm hai bản để người dùng chọn, không gượng ép ghép thành thứ thứ ba

## 7. Viết ra trông như thế nào

"Disney" sau khi chuyển dịch ra sẽ đại khái thành một đoạn như thế này. Mọi mục đều chốt vào giá trị cụ thể, không còn chỉ dấu, cũng không có câu phủ định (bốn mục Tông điệu, Dấu ấn thời đại, Mức độ tả thực và Mật độ thông tin ở đây chưa viết vào, khi bàn giao thực tế cần bổ sung theo phim):

**Luôn viết bằng tiếng Việt.** Văn bản chốt chỉ dùng tiếng Việt: không chèn thuật ngữ tiếng Anh, prompt tiếng Anh, tên mô hình hay tên nền tảng. Tên tác phẩm đã bị xóa trong quá trình chuyển dịch; mọi yêu cầu về hình ảnh đều phải diễn đạt rõ ràng bằng tiếng Việt.

```
Hoạt hình vẽ tay 2D cổ điển, tô màu kiểu cel-shading. Đường viền đen khép kín, nét đều đặn, góc bo tròn, đường nét liền mạch.
Một nguồn sáng chính chiếu từ phía trên bên trái chếch 45 độ; vùng tối chuyển sắc mềm mại, điểm tối nhất dừng ở xám trung tính, viền nhân vật có ánh sáng viền tông ấm.
Bảng màu: nền chủ đạo là hổ phách ấm và màu kem (chiếm khoảng 70% khung hình), xanh ngọc lam làm điểm nhấn giữ dưới 5%; màu da sáng nhẹ và đồng đều.
Nhân vật: đôi mắt chiếm khoảng một phần ba khuôn mặt, mỗi tròng mắt có hai điểm bắt sáng, mũi nhỏ và tròn, đường nét tay chân mềm mại và giản lược,
biên độ biểu cảm phóng đại khoảng gấp đôi người thật; động vật nhân hóa, đứng thẳng, bàn tay là tay người. Tỷ lệ cơ thể 6,5 đầu.
Bối cảnh vẽ theo lối màu nước dịu nhẹ, chia hai lớp độ sâu (tiền cảnh rõ nét, hậu cảnh mờ sương), bố cục sắp đặt phẳng kiểu sân khấu.
Ống kính: góc ngang, chính diện, máy đặt ngang tầm mắt người, chủ yếu dùng trung cảnh và cận cảnh.
Độ hoàn thiện: sạch sẽ, đường nét đơn rõ ràng, mảng màu phẳng mịn, mép hình gọn gàng.
Ranh giới: luôn là tranh vẽ phẳng hai chiều; bề mặt da tô mảng phẳng; màu sắc bão hòa và tươi sáng; ngũ quan khuôn mặt giản lược theo tỷ lệ hoạt hình;
nét cọ mượt mà; tương phản sáng tối ôn hòa, vùng tối vẫn trong trẻo.
```

Trong cả đoạn không hề có chữ "Disney" nào, cũng không có những từ kiểu "kinh điển" hay "cao cấp" — đã vượt qua quy luật khử chỉ dấu. Những ý ban đầu định viết như "không 3D, không độ bão hòa thấp" đều đã đổi thành "luôn là tranh vẽ phẳng hai chiều" và "màu sắc bão hòa và tươi sáng".

Đoạn này chỉ tương ứng với con đường vẽ tay. Nếu muốn làm 3D thì phải thay toàn bộ đoạn văn, chứ không phải sửa vài từ.

## 8. Kiểm chứng

**Độ ổn định (tùy chọn).** Chạy cùng đoạn văn đó hai đến ba lần xem có ra cùng một điểm phong cách không; nếu không ổn định thì quay lại sửa văn bản, chứ không bấm tạo nhiều lần để cầu may.

**Một tấm ảnh để xác nhận.** Sau khi chốt văn bản, chỉ xuất 1 tấm cho họ xem. Không hài lòng thì sửa văn bản rồi xuất lại đúng tấm này cho đến khi họ nói được; không xuất nhiều tấm một lúc để họ chọn, cũng không đổi ảnh tham chiếu.

**Xuất như thế nào.** Cùng một đoạn văn bản, cùng một chủ thể, xuất 1 tấm. Sửa một lượt thì chỉ sửa văn bản, không tự đổi ảnh chủ thể.

**Sau khi họ xem tấm ảnh này.** Đồng ý thì đóng băng lại; nếu họ chỉ ra chỗ chưa giống thì **sửa văn bản và xuất lại chính tấm này, không đổi sang ảnh khác**; nếu họ không nói rõ được thì nhờ họ chỉ ra một chỗ thấy chưa ổn, rồi sửa lại một câu tương ứng.

**Có thể bỏ qua.** Nếu họ nói khỏi cần xem, đang vội, hoặc tin tưởng bạn, thì cứ làm tiếp theo bản văn bản, nói rõ "sau này nhìn thấy ảnh có chỗ nào chưa ưng cứ bảo bất cứ lúc nào", rồi ghi một dòng vào `## Tùy chọn sản xuất` trong `AGENTS.md` hoặc bản nháp làm việc của dự án: "Phong cách hình ảnh: người dùng chưa xem ảnh xác nhận"; không ghi dòng này vào `## Phong cách hình ảnh`, vì mục đó sẽ được dán nguyên văn vào từng prompt.

**Loại bỏ nhiễu trước khi phán đoán.** Thống nhất trước độ phức tạp của cảnh và tính ngẫu nhiên rồi mới kết luận xem có phải lỗi ở prompt hay không.

## 9. Đóng băng

Sau khi đã chốt, đoạn văn bản này là hằng số của toàn bộ phim. Mỗi lần xuất ảnh tài nguyên đều dán nguyên văn lên đầu, không sửa lấy một chữ; prompt video không dán đoạn này, phong cách hình ảnh được đưa vào thông qua ảnh tham chiếu đã cố định.

Việc viết lại bằng từ đồng nghĩa sẽ làm ràng buộc bị trôi lệch, không đáng để đánh cược cả bộ phim.

**"Cùng một đoạn văn" chỉ đảm bảo bạn không sửa nó, chứ không đảm bảo bản thân đoạn văn đó có đơn trị hay không.**
Trong một đoạn mà có hai đáp án thì có dán nguyên xi cùng một đoạn vẫn rung lắc như thường, thậm chí rung lắc ở cấp độ toàn bộ cảnh quay. Tính đơn trị được bảo đảm bởi quy luật đơn trị, không phải bởi việc đóng băng.

Hai ngôn ngữ thì chỉ thực thi một bản. Dán song song cả hai ra chẳng khác nào viết lại văn bản ở từng cảnh một.

## 10. Lưu xuống đĩa: ghi vào AGENTS.md trong thư mục dự án

Sau khi chốt, văn bản phong cách hình ảnh được ghi cố định vào **`AGENTS.md` trong thư mục dự án** (cùng cấp với canvas), không để rải rác trong prompt hay thẻ phân cảnh.

- Mở một mục `## Phong cách hình ảnh` trong `AGENTS.md`, phần thân chỉ đặt duy nhất đoạn văn bản đã chốt này; không viết cốt truyện, lời thoại, phân cảnh, tài nguyên, lời giải thích, cũng không ghi ngày xác nhận, nguyên văn lời người dùng hay ghi chú kiểu "đã xác nhận bằng chữ".
- Phong cách hình ảnh chỉ lưu văn bản: ảnh dùng để xác nhận không đưa vào `AGENTS.md`, không treo lên canvas, không làm ảnh tham chiếu, không đưa vào kho tư liệu.
- Mỗi dự án chỉ lưu ở một nơi. Nếu đã có `## Phong cách hình ảnh` thì thay thế mục đó, không mở trùng thêm mục mới.
- Bản lưu xuống đĩa phải chính là đoạn họ đã xem và đồng ý, không sửa dù chỉ một chữ. Trước khi lưu mà muốn sửa một câu, phải đưa toàn văn bản đã sửa cho họ xem, họ gật đầu mới ghi. Ghi xong phải đọc lại `## Phong cách hình ảnh`, đối chiếu từng chữ với đoạn họ đã duyệt, sai một chữ là viết lại.
- Với phim hoàn toàn không tạo sinh hình ảnh, mục này ghi kiểu dáng của bảng chữ, phụ đề và đóng gói đồ họa (phông chữ, cỡ chữ, màu sắc, vị trí), không xuất ảnh xác nhận.
- Với phim quay thật là chính, tạo sinh chỉ để bù cảnh trống, đoạn văn này viết theo đúng tư liệu quay thật sẵn có (ánh sáng, tông màu, độ hạt, chất lượng ống kính), khi xác nhận thì đặt tấm ảnh vừa tạo sinh cạnh một ảnh chụp màn hình quay thật để đối chiếu song song.
- Giữ nguyên các nội dung khác trong `AGENTS.md` (mô hình, khung hình, tùy chọn sản xuất và các nội dung người dùng tự viết), chỉ sửa mục phong cách hình ảnh này.
- Đây là nguồn duy nhất cho toàn bộ phim: mọi prompt ảnh tài nguyên đều sao chép nguyên văn từ mục này, không lưu riêng bản khác, không viết lại. Prompt video không dán phong cách hình ảnh, phong cách được đưa vào từ ảnh tham chiếu đã cố định; chỉ khi một đoạn video hoàn toàn không có ảnh tham chiếu nào thì mới dán văn bản phong cách hình ảnh vào phần mở đầu.
- Muốn đổi phong cách thì chỉ sửa mục này, rồi làm lại theo phạm vi bị ảnh hưởng; đừng đi vào hàng chục prompt để sửa từng từ một.
- Trước khi lưu xuống đĩa kiểm tra sáu điều: đây đã là bản chốt chưa; có còn sót chỉ dấu nào không (tên tác phẩm, tên đạo diễn, ảnh tham chiếu, những từ như "chất hoạt hình Trung Quốc"); có bị lẫn phân cảnh hay lời thoại vào không; có câu phủ định nào không (những câu bắt đầu bằng "không, vô, đừng, tránh, không được" đều đổi sang lối khẳng định); có giá trị nước đôi hay từ ngữ không tả rõ được hình dáng không ("tỷ lệ 7–8 đầu", "cảm giác điện ảnh"); có gọi tên địa điểm, đạo cụ hay nhân vật cụ thể của bộ phim này không ("cửa cuốn", "xe máy điện", "lông mèo") — phong cách hình ảnh viết về cách vẽ, không viết vẽ cái gì; chất liệu thì viết theo cách nói chung như "kim loại có vết gỉ và trầy xước"; thời tiết (mưa, tuyết), loại địa điểm (cảnh đường phố, cửa hàng nhỏ ven đường), đồ vật cụ thể (thùng carton, màn hình điện thoại, hộp đèn) đều tính là "vẽ cái gì", ghi vào bối cảnh và prompt, không đưa vào phong cách hình ảnh.

## 11. Những việc không làm

- Không viết nguyên chỉ dấu vào prompt (từ khóa, tên tác phẩm, tên đạo diễn, tên nền tảng, tên tệp)
- Không để một trục có hai giá trị
- Không viết câu phủ định trong văn bản phong cách hình ảnh (nó sẽ được dán nguyên văn vào prompt của từng ảnh tài nguyên)
- Không viết chuyển động trong cảnh vào phong cách hình ảnh (đẩy, kéo, lia, di chuyển máy chốt riêng trong từng prompt)
- Không sửa xung đột bằng cách điền thêm giá trị
- Không dùng hình ảnh thay cho đoạn văn bản đó (hình ảnh chỉ để lấy bằng chứng và nghiệm thu, không phải vật mang quy chuẩn)
- Không lấy "cùng một đoạn văn" thay cho "đơn trị"
- Không thực thi song song hai ngôn ngữ
- Không dựa vào việc tạo đi tạo lại nhiều lần để cầu may
- Không viết phong cách hình ảnh phân tán vào từng thẻ phân cảnh (trên canvas chỉ lưu một bản, khi xuất ảnh tài nguyên thì sao chép từ node phong cách hình ảnh)
- Không viết từ khóa phong cách hay prompt tiếng Anh (phải diễn đạt rõ được bằng tiếng Việt); cú pháp tiếng Anh cố định do mô hình yêu cầu (như tên khóa, thẻ tag, bảng từ của MiniMax H3) không tính là từ khóa phong cách, hãy viết theo đúng yêu cầu của mô hình
- Không cam kết giống nhau 100%
