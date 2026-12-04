# Canvas và Bàn giao

Những điểm dễ mắc lỗi khi thực thi S5–S7 trên canvas của Toonflow: cách đọc canvas, cách xử lý dữ liệu bị cắt cụt, cách tách bạch xác nhận / ủy quyền / chọn dùng, cách quản lý prompt như tệp có phiên bản, và cách ghi sổ theo dõi cùng bàn giao.

Hai quy tắc tổng quát: **Không polling thăm dò liên tục** (chỉ đọc tại bốn thời điểm: lúc khởi động, trước khi sửa node, khi có lỗi hoặc nghi ngờ bị thay đổi, và trước khi bàn giao; sau khi gửi lệnh tạo sinh thì mặc định kết thúc lượt này, không kiểm tra trạng thái lặp đi lặp lại, khi bắt buộc phải đợi thì dùng một lần chờ dài thay cho nhiều lần đọc liên tiếp); **Luôn hỏi trước khi tạo sinh**. Việc tổ chức, đặt tên và bố cục của canvas và tài sản tuân theo `AGENTS.md` của dự án.

## 1. Cách đọc canvas

Không đọc toàn bộ ảnh chụp đồ thị. Khoan sâu bốn cấp, đọc vừa đủ dùng thì dừng:

1. Chỉ lấy **tổng quan** của canvas hiện tại.
2. **Định vị node mục tiêu** theo tên, loại hoặc trạng thái đang chọn.
3. Khi đã biết ID node thì **đọc thẳng các trường cần thiết**; đường nối chỉ kiểm tra cạnh vào hoặc cạnh ra cục bộ.
4. Khi cần sửa nội dung node mới đi kiểm tra các hàm của node và cấu trúc trường đầy đủ.

- Chi tiết node mặc định chỉ trả về nhãn, loại và vị trí; cổng, nội dung văn bản và đầu ra phải chọn tường minh, bộ lọc trường chỉ có hiệu lực khi đã chọn nhóm tương ứng. Loại node có thể mang tiền tố runtime, không ghi cứng.
- Tác vụ trên toàn đồ thị phải chia lô xử lý, trong ngữ cảnh chỉ giữ lô hiện tại, bản tóm tắt và con trỏ.
- Mặc định tái sử dụng dự án hiện tại và canvas hiện tại; khi có sổ theo dõi thì đối chiếu liên kết. Lệnh "tiếp tục" mơ hồ gặp nhiều mục tiêu khả dĩ thì phải hỏi rõ trước. Sau khi tạo mới, chuyển đổi hoặc đổi tên thành công, dùng ID mới được trả về, không dùng lại ID cũ.
- Nội dung văn bản của node văn bản được lưu thông qua hàm của node; đường dẫn tệp đọc từ trường thực tế do node trả về, không tự ghép chuỗi.
- Sau khi ghi xong phải đọc lại toàn văn của node và đối chiếu từng chữ với văn bản nguồn. Chuyển chép văn bản dài rất dễ sai chữ (như "dưới nách" viết nhầm thành "dưới não"); có sai lệch phải ghi lại node đó ngay, không được coi là lỗi hiển thị.

Tên công cụ và giới hạn có thể thay đổi theo phiên bản host; thứ tự thao tác và ranh giới này luôn giữ nguyên.

## 2. Dữ liệu bị cắt cụt không phải bằng chứng

Bị cắt cụt là phản hồi bình thường, không phải thất bại; nhưng nội dung bị cắt cụt không thể dùng làm bằng chứng đầy đủ, và biên nhận bị cắt cụt cũng không có nghĩa là chỉ mới thực thi được một nửa.

- Khi đọc phải tiếp tục phân trang theo `hasMore` / `nextCursor`; **kết quả rỗng nhưng `hasMore` vẫn là true thì vẫn phải tiếp tục**. Giữ nguyên các tham số truy vấn ban đầu, chỉ thay con trỏ; nếu con trỏ hết hiệu lực thì truy vấn lại từ đầu.
- Trường tổng số lượng là tổng số của cả canvas, không phải số kết quả khớp; trạng thái đang chọn là bộ lọc tại hiện trường, không phải ảnh chụp đóng băng.
- Khi trường bên trong node bị cắt cụt, chỉ truy vấn riêng node đó, dùng đường dẫn và offset của chính mục đó để đọc tiếp, không mang theo con trỏ cũ; không còn offset tiếp theo nghĩa là đã tới cuối.
- Thao tác hàng loạt phải khử trùng lặp trước, và chia lô theo giới hạn mỗi lô hiện tại của host (lấy mô tả công cụ làm chuẩn).
- Biên nhận ID của thao tác cấu trúc có thể bị rút gọn. Điều này chỉ ảnh hưởng đến danh sách trả về, không có nghĩa là chỉ hoàn thành một phần; **không thực hiện lại thao tác ghi chỉ để lấy biên nhận đầy đủ** (sẽ làm chạy hai lần), hãy dùng công cụ chỉ đọc để đối chiếu.

## 3. Tách bạch Xác nhận, Ủy quyền và Chọn dùng

Ba loại quyết định, bất kỳ hai loại nào cũng không thể thay thế loại thứ ba:

**Xác nhận nội dung**: trình bày thành quả thực chất của từng giai đoạn (kịch bản, phương án tài sản, phân cảnh) và hỏi có cần điều chỉnh không. Những nội dung và phạm vi sản xuất liên tục mà người dùng đã phê duyệt rõ ràng thì kế thừa trực tiếp, không biến mỗi lần gọi công cụ thành một câu hỏi.

**Ủy quyền tạo sinh**: trước khi tạo sinh phải chuẩn bị sẵn phương án có thể rà soát, đủ sáu hạng mục — **đối tượng & số lượng, mô hình, prompt đầy đủ, tham chiếu thực tế, quy cách, số lần thực thi**. Với người dùng thì nói ngắn gọn ba ý bằng ngôn ngữ dễ hiểu: tạo cái gì, bao nhiêu ảnh hoặc bao nhiêu đoạn, dùng để xác nhận điều gì, kèm thêm một câu "sẽ tiêu tốn tài nguyên tính toán" (tra được thì báo rõ bao nhiêu, không tra được thì nói "mức tiêu tốn tài nguyên tính toán chưa xác định"); các mục còn lại ghi vào sổ theo dõi, nếu người dùng muốn xem mới đưa, không đọc từng chữ tên mô hình và tham số. Cùng một phương án hoặc cùng một lô không hỏi lặp lại cho từng node; nếu tăng số lượng, đổi phương án hoặc chạy thử lại bổ sung thì đều phải xác nhận lại ủy quyền. Các phản hồi chung chung như "tiếp tục", im lặng, hoặc gửi biểu mẫu lỗi đều không được tính là ủy quyền mới.

**Chọn dùng kết quả**: ghi rõ "quyết định chọn dùng + phản hồi vấn đề + trạng thái kết thúc". Công cụ trả về thành công không đồng nghĩa với đạt nghiệm thu: khi đọc ảnh phải kiểm tra danh tính, số lượng, các góc nhìn cần thiết, trang phục và đồ vật, chữ đọc được. Đường dẫn tệp, trình phát, sự tồn tại của tệp hay một khung hình tĩnh đều không chứng minh được rằng đã xem hết toàn bộ video hay nghe hết âm thanh; phần nào không tự kiểm tra được phải nói thật với người dùng và mời người dùng xem trước rồi phản hồi.

**Đọc lại hiện trường một lần nữa trước khi thực thi**: sau khi người dùng trả lời ủy quyền và trước khi thực sự chạy lệnh, phải đọc lại canvas và cấu hình một lần nữa để đối chiếu đúng sáu hạng mục đã ủy quyền. Vẫn khớp thì mới thực thi; không khớp phải trình bày lại phần chênh lệch và xác nhận lại. Không được lấy "đã xác nhận" để chạy trên cấu hình mà giao diện vừa bị sửa đổi sau đó.

**Xác nhận gắn với ảnh chụp cố định (snapshot), không gắn với văn bản có thể thay đổi**: khi gửi duyệt phải lưu bản chụp độc lập của phiên bản này và hiển thị đúng phiên bản đó; nếu trong thời gian chờ nội dung văn bản bị sửa đổi, xác nhận ban đầu vẫn chỉ tương ứng với phiên bản đã gửi, và phải liệt kê rõ điểm khác biệt. Nếu bản gốc chưa có bản chụp cố định thì đánh dấu "căn cứ phiên bản chờ đối chiếu", không lấy tệp hiện tại giả làm bản cũ.

Sau khi tạo sinh thất bại mà không tìm nguyên nhân đã bấm chạy lại ngay là sai lầm đắt đỏ nhất — nó sẽ đốt trùng lặp tài nguyên tính toán. Trước tiên phải phán đoán lỗi nằm ở tầng nào (danh tính, quang học, ánh sáng, chuyển động, không gian, diễn xuất, âm thanh), rồi mới quyết định sửa prompt, sửa tham chiếu hay sửa tham số.

## 4. Prompt là tệp được quản lý phiên bản

Một prompt là một tài liệu hoàn chỉnh, không phải một câu viết ngẫu hứng. Bản nháp làm việc chia làm bốn đoạn, chỉ đoạn cuối cùng được đưa vào tạo sinh:

| Đoạn | Viết gì |
|---|---|
| Siêu dữ liệu | Cảnh này cần gì, mô hình và chế độ tham chiếu, các mục ngoài giao diện nền tảng (thời lượng, tỷ lệ khung hình, chế độ tham chiếu — không đưa vào nội dung chính), số phiên bản |
| Nhật ký lỗi | Mỗi dòng một lỗi: "v2 Lỗi 1: Triệu chứng. Cách sửa: đã sửa chính xác điều gì." |
| Nhật ký bản vá | Mỗi mục bắt đầu bằng tên khối: "Tham chiếu kích hoạt: đổi sang chỉ khóa mặt + ngoại hình đầy đủ"; cuối dòng ghi "các khối còn lại giữ nguyên từng chữ" |
| Bản chốt | Chỉ giữ lại đúng đoạn có thể dán thẳng vào chạy |

- **Mỗi lần chỉ sửa một dòng**: ngoài khối được chỉ tên, phiên bản tiếp theo phải giống từng chữ với phiên bản trước; sửa xong phải trả lời được "trước khi sửa là gì, sau khi sửa là gì".
- Ghi chú nhận xét và nhật ký lỗi tuyệt đối không được lẫn vào đoạn Bản chốt — mô hình sẽ hiểu nhầm ý kiến biên tập thành mô tả hình ảnh.
- Viết lại toàn bộ từ đầu là một kiểu thất bại khác: nó sẽ vứt bỏ luôn cả những phần trước đó vốn đang hoạt động đúng.

**Nhật ký phiên bản một cảnh một dòng**: số phiên bản, đã sửa gì, phán quyết (Đạt / Không đạt, không viết lời bình). Chỉ cần lấy Bản chốt của phiên bản trước cộng thêm một dòng thay đổi là khôi phục lại được bất kỳ phiên bản "Đạt" nào. Chỉ lưu bản mới nhất thì sẽ không quay lại được; nhật ký chỉ viết trong khung chat thì hễ đổi người tiếp quản là đứt mạch. Trong nhật ký phải ghi rõ lượt này là "tạo lại cùng prompt" hay "viết lại prompt", đếm tách bạch hai loại.

## 5. Sổ theo dõi và Bàn giao

Khi sản xuất kéo dài qua nhiều lượt, dùng một tệp trạng thái gọn nhẹ kết hợp một node tổng quan trên canvas để ghi sự thật và chỉ mục; nội dung chuyên môn vẫn nằm ở từng node riêng, không chép vào sổ theo dõi. Ưu tiên dùng tiếp sổ theo dõi sẵn có của dự án. Chỉ thêm bản ghi khi đã phát sinh thành quả thực tế, không tạo sẵn bảng trống.

| Bảng | Trường thông tin | Khi nào ghi |
|---|---|---|
| Thành quả | Định danh, mục đích / cảnh, phiên bản, canvas / node, đường dẫn văn bản hoặc media, phiên bản cố định được chọn dùng, phụ thuộc đầu vào, trạng thái & căn cứ xác nhận | Sau khi bất kỳ sản phẩm bàn giao nào được tạo ra |
| Lượt thử tạo sinh | Định danh lượt thử, tài sản / đoạn & node, ảnh chụp prompt, mô hình & tham số đầy đủ, tệp tham chiếu cùng thứ tự & mục đích, phạm vi ủy quyền & số lần còn lại, kết quả trả về & tệp thực tế | Trước và sau mỗi lần tạo sinh |
| Chọn dùng đoạn | Đoạn & phạm vi kịch bản, lượt thử tạo sinh đã dùng, quyết định chọn dùng & khoảng thời gian dự kiến dùng, trạng thái kết thúc thực tế, hạng mục đã kiểm tra / chưa kiểm tra, phụ thuộc kế tiếp | Mỗi khi quyết định chọn dùng |
| Bàn giao | Tệp bàn giao thực tế & chỉ mục, phạm vi đã tạo sinh / đã chọn dùng / đã ghép nối / đã gom tập hợp, hạng mục còn thiếu & đầu vào cần để tiếp tục | Khi báo hoàn thành hoặc bàn giao |

Đường dẫn được tuyên bố là tồn tại bắt buộc phải đến từ thao tác đọc, ghi hoặc giá trị trả về thực tế của node. Định danh lượt thử cục bộ chỉ là bản ghi chú, không được dùng thay cho ID tác vụ khi host không trả về.

**Khi bàn giao phải phân biệt rõ bốn trạng thái**: đoạn đã tạo sinh, đoạn đã được người dùng chọn dùng, thành phẩm đã ghép nối hoàn chỉnh, và bản sao đã gom tập hợp. Khi chưa có công cụ ghép nối hoặc xuất phim, phải bàn giao trung thực các thành quả hiện có cùng các mục còn thiếu, tuyệt đối không nói "đã hoàn thành phim thành phẩm". Trạng thái tạo sinh hiển thị "đang xử lý" chỉ có nghĩa là đã bắt đầu, không được tuyên bố hoàn thành; nếu lượt này chưa đợi xong được thì chốt theo nguyên tắc "một lượt một kết" để nêu rõ hiện trạng và điểm nối tiếp.

Bàn giao đa phiên bản (bản chính, bản cắt đoạn, bản dọc, bản không tiếng) phải nghiệm thu từng bản một, mỗi bản thành một tệp riêng và ghi nhận riêng.
