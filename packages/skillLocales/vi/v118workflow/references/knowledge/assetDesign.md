# Thiết kế tài sản, biến thể và phương pháp viết prompt

Tài liệu này tổng hợp các quy chuẩn về nhân vật, bối cảnh, đạo cụ, ba loại tài sản phái sinh và các ràng buộc thị giác cho hình ảnh/video của các phong cách hình ảnh trong v1.1.8. Trước khi tiến hành trích xuất tài sản, hãy đọc mục "Cơ sở thiết kế và ghi chép trên Canvas"; khi thực hiện loại tài sản nào thì đọc tiếp chương, mẫu và tiêu chí nghiệm thu tương ứng. Việc lựa chọn và phân biệt các phong cách hình ảnh xem tại [visualStyles.md](visualStyles.md), thao tác công cụ Canvas thực tế xem tại [canvasOperations.md](../canvasOperations.md).

## Cơ sở thiết kế và ghi chép trên Canvas

Bản ghi chính duy nhất của mọi tài sản được lưu tại `Canvas/tài_sản.json`; `Canvas/kịch_bản.json` cung cấp nguồn sự thật gốc, còn Canvas sản xuất từng tập chỉ tham chiếu đến phiên bản đã được xác nhận. Tài liệu kiến thức cung cấp phương pháp thiết kế, không tự ý thêm nhân vật, đạo cụ hay tình tiết mới thay cho kịch bản.

Trước hết cần phân biệt rõ ba loại thông tin: sự thật được nêu rõ trong kịch bản, tài liệu tham khảo do người dùng cung cấp, và các lựa chọn mỹ thuật đang chờ xác nhận. Với kiểu tóc, trang phục hoặc cấu trúc chưa được nêu rõ, có thể đề xuất phương án cụ thể nhưng phải đánh dấu là đề xuất. Phong cách hình ảnh không thể thay thế cá tính nhân vật, càng không được áp đặt các giá trị mặc định về giới tính, chiều cao, màu da và ngũ quan từ mẫu cũ lên tất cả mọi nhân vật.

Mỗi node mô tả tài sản cần lưu tối thiểu thẻ thiết kế sau; đây là yêu cầu về mặt nội dung, không phải các trường node bịa đặt.

| Hạng mục | Nội dung ghi chép |
|---|---|
| Danh tính & nguồn gốc | Tên duy nhất/biệt danh, phân loại, tập/cảnh xuất hiện, căn cứ kịch bản hoặc tham khảo của người dùng |
| Đặc điểm nhận diện cốt lõi | Khuôn mặt/kiểu tóc/đường nét cơ thể của nhân vật, bố cục và điểm mốc của bối cảnh, hình dáng và công năng của đạo cụ |
| Quy ước thị giác | Phong cách sử dụng, bảng màu cụ thể, cách thể hiện chất liệu, phông nền và phương thức trình bày |
| Ánh sáng & bố cục | Hướng sáng cơ bản, độ cứng/mềm, tương quan sáng tối, góc nhìn/góc máy và các chi tiết cần thấy rõ |
| Sự thật & đề xuất | Những yếu tố nào đã xác nhận, những yếu tố nào là lựa chọn chờ xác nhận để bổ sung thông tin thị giác |
| Biến thể | Tham chiếu thực tới tài sản cha và ảnh cha, hạng mục bất biến, phần duy nhất được phép thay đổi, tập/cảnh áp dụng |
| Thực thi & lựa chọn | Prompt cuối cùng, đầu vào tham khảo thực tế, phạm vi tham số đã xác nhận, tham chiếu ảnh ứng viên và ảnh được chọn, trạng thái |

Hãy xác nhận thiết kế có thể tái sử dụng trước rồi mới viết prompt tạo ảnh. Việc thay đổi nhân vật cơ sở, bố cục không gian hoặc phong cách sẽ ảnh hưởng tới khâu hạ nguồn: cần ghi nhận các biến thể và bảng phân cảnh bị ảnh hưởng, quay lại đúng điểm xác nhận tương ứng để xử lý, tuyệt đối không ghi đè bản ghi chính rồi mặc định coi khâu hạ nguồn vẫn còn hiệu lực.

## Nhân vật: Nhận diện trước, tạo hình sau

### Xây dựng nhân vật cơ sở có sự khác biệt

Suy luận ngoại hình từ thân phận, giai đoạn tuổi tác, môi trường sống, tính cách và vai trò trong kịch bản; không dùng các từ như "xinh đẹp/tuấn tú/chất lượng cao" để thay cho thiết kế. Cần xác định ít nhất hai đến ba đặc điểm có thể nhận ra qua mọi góc độ, tránh việc các nhân vật khác nhau dùng chung một khuôn mặt mẫu.

| Chiều kích | Các lựa chọn có thể quan sát |
|---|---|
| Đường nét đầu và mặt | Dài/tròn/vuông, tương quan gò má và xương hàm, độ rộng trán, hình dáng cằm; không chỉ thay mỗi tên gọi |
| Cấu trúc ngũ quan | Dáng lông mày, độ mở và khoảng cách hai mắt, độ gãy sống mũi, dáng môi, vành tai; duy trì sự phối hợp tổng thể thay vì nhồi nhét từ "tinh xảo" |
| Đặc điểm da và tóc | Màu da do thiết lập quy định, đường chân tóc, màu tóc, độ dài, ngôi tóc, độ xoăn/thẳng, râu, nốt ruồi nhỏ hoặc vết sẹo |
| Hình thái cơ thể | Tương quan chiều cao, vóc dáng, vai cổ, trọng tâm và tư thế đứng tự nhiên; trẻ em, người cao tuổi... phải tuân theo đúng độ tuổi thực tế |
| Trang phục cơ bản | Bộ quần áo và giày dép hoàn chỉnh phù hợp thời đại, thân phận, nghề nghiệp và trạng thái thường ngày, thuận tiện cho việc thay trang phục về sau |
| Khí chất | Thể hiện qua ánh nhìn, độ thả lỏng của chân mày và khóe mắt, khóe miệng cùng dáng đứng; ảnh cơ sở chủ yếu dùng biểu cảm trung tính nhẹ |

Phim điện ảnh đô thị người thật có thể dùng các định hướng quan sát như thanh lạnh điềm tĩnh, dịu dàng lắng nghe, sắc sảo gọn gàng, trẻ trung bộc trực, từng trải đời thường: từ đó thay đổi cấu trúc xương mặt, ánh mắt, biểu cảm và dấu vết sinh hoạt tương ứng; không gắn cứng các định hướng này với một giới tính, màu da hay chiều cao cố định nào. Giữ lại kết cấu da tự nhiên, tóc con và độ bất đối xứng vừa phải, tránh biến mọi nhân vật thành người mẫu quảng cáo đã chỉnh sửa kỹ.

### Cận mặt kết hợp ba góc nhìn toàn thân hoàn chỉnh

Trong cùng một khung hình, hiển thị từ trái sang phải: cận cảnh khuôn mặt, toàn thân chính diện, toàn thân nhìn nghiêng, toàn thân phía sau. Ảnh cận cảnh lấy từ trọn vẹn đỉnh đầu đến ngang xương đòn, khuôn mặt đủ lớn; ba ảnh toàn thân phải đầy đủ từ đỉnh đầu đến lòng bàn chân, không cắt mất phụ kiện tóc, vạt áo hay giày. Góc nghiêng khoảng 90°, góc sau khoảng 180°, các đặc điểm trước sau trái phải phải khớp với nhau.

- Cùng một người, cùng một kiểu tóc, cùng một vóc dáng, cùng một bộ trang phục; vị trí cúc áo, vạt áo, hoa văn, túi áo, thắt lưng, giày và phụ kiện phải thống nhất.
- Phông nền đơn giản có độ chênh lệch sáng tối với chủ thể, ánh sáng đều nhưng vẫn giữ được khối cấu trúc. Thường dùng xám nhạt; hoạt hình Nhật Bản có thể dùng trắng ngà, 2D cổ phong có thể dùng trắng ánh trăng, đất sét có thể dùng kem ấm, phim điện ảnh đô thị người thật có thể dùng phông giấy xám trung tính.
- Nhánh người thật được hiểu là bốn góc chụp trong cùng một buổi chụp chân dung nhân vật tại studio, giữ trọng tâm tự nhiên, không đứng nghiêm cứng nhắc như ma-nơ-canh; 3D/2D sử dụng đúng cách diễn đạt của chất liệu tương ứng, không được trộn thuật ngữ nhiếp ảnh vào.
- Khung hình rộng thuận tiện cho việc xếp hàng ngang, nhưng chỉ chọn tỷ lệ mà mô hình hiện tại thực sự hỗ trợ. Nếu một lần xuất ảnh không thể chứa rõ ràng tất cả, hãy giải thích và xác nhận phương án tách ảnh trước, vẫn bảo đảm đầy đủ tư liệu khuôn mặt và chính diện/nghiêng/sau hoàn chỉnh.
- Mẫu cơ sở cổ phong cyberpunk cũ chỉ có đặc tả khuôn mặt; quy trình này giữ lại phương pháp "khuôn mặt có độ phân hóa riêng" của nó rồi bổ sung thống nhất đầy đủ tư liệu toàn thân, không thể coi một gương mặt đơn lẻ là bản thiết lập nhân vật hoàn chỉnh.

### Phân tầng tạo hình nhân vật và biến thể

| Tầng | Quyết định thiết kế | Ranh giới giữ nguyên |
|---|---|---|
| Danh tính cơ sở | Khuôn mặt, vóc dáng, điểm nhận diện da/tóc và dáng đứng chuẩn đã được xác nhận | Thay trang phục không được biến thành người khác; nếu có nhu cầu biến hình rõ rệt thì ghi riêng phần cấu trúc được phép thay đổi |
| Trang điểm | Mặt mộc, hằng ngày, theo dịp, lễ lớn hoặc trạng thái cốt truyện; thay đổi cụ thể ở mày mắt, gò má, môi | Đạo cụ, thời tiết, động từ hành động không tự động kích hoạt trang điểm đậm; sau khi trang điểm vẫn phải nhận ra nhân vật |
| Kiểu tóc / phụ kiện đầu | Chải, buộc, búi, tết và phụ kiện tóc cần thiết | Đường chân tóc, màu tóc và độ dài chưa được cấp phép không đổi; cấu trúc góc nghiêng và sau phải khớp với nhau |
| Áo mặc trong | Cổ áo, độ dài tay áo, chất liệu và màu sắc của lớp mặc sát người | Quan hệ giữa các lớp phải hợp lý, không xuyên thấu hay lơ lửng |
| Trang phục chính / áo khoác | Phom dáng và đường cắt may do thời đại, hoàn cảnh, nhiệt độ và thân phận quyết định | Chính diện, góc nghiêng và phía sau là cùng một bộ đồ; độ nặng và nếp gấp phù hợp chất liệu |
| Giày và phụ kiện | Giày dép đầy đủ, thắt lưng, trang sức, kính, mũ, túi xách | Không được thiếu giày; phụ kiện ôm sát cơ thể, không lơ lửng vô căn cứ hay lún vào da |

Buổi sáng mới ngủ dậy ở nhà có thể dùng mặt mộc và tóc xõa nhẹ; đi làm dùng trang phục gọn gàng vừa vặn; gặp mặt trang trọng tăng cường phom cắt may và trang điểm điểm nhấn; hôn lễ/lễ hội có thể trang điểm và tạo hình đầy đủ. Trên đây là phương pháp đề xuất, không tự động thêm lớp trang điểm hay phụ kiện cho mọi nhân vật. Phối đồ nhiều lớp hiện đại cần có lý do về thời tiết/hoàn cảnh; trang phục truyền thống chú trọng kiểu cổ áo, vạt áo, thắt lưng, váy áo/áo choàng và quy cách giày dép; biến thể cyberpunk phải nêu rõ vật mang truyền thống và bộ phận chức năng kết nối với nhau như thế nào.

Biến thể nhân vật lấy ảnh cha đã xác nhận làm đầu vào thực tế, ghi rõ hạng mục giữ nguyên và hạng mục thay đổi. Ảnh thiết lập trang phục không thêm hành động cầm điện thoại, cốc cà phê, vũ khí hay động tác cốt truyện nền; những thứ này được tích hợp thông qua đạo cụ độc lập và bảng phân cảnh. Sự biến hình rõ rệt có thể thay đổi cấu trúc cơ thể đã xác nhận, nhưng bắt buộc phải ghi nhận tính liên tục trong nhận diện và ranh giới mới.

## Bối cảnh: Xây dựng không gian có thể tái sử dụng

### Thiết kế bối cảnh cơ sở

Trước hết cần xác định công năng, thời đại, vùng miền, trong nhà hay ngoài trời, người sử dụng chính và lộ trình cốt truyện của địa điểm này, sau đó mới thiết kế cấu trúc. Đa số phong cách dùng một góc nhìn chính mang tính đại diện, nhìn rõ lối vào, lối ra, khu vực hoạt động chính và mốc kiến trúc cố định; riêng cổ phong cyberpunk dùng thiết lập bốn hướng nêu dưới đây, không được lấy một góc nhỏ đẹp mắt để thay thế cho toàn bộ không gian.

| Tầng | Nội dung thiết kế |
|---|---|
| Khung xương cố định | Vị trí và mối quan hệ của tường, cửa ra vào, cửa sổ, cầu thang, cột, đường đi, bờ nước...; đủ sức nâng đỡ việc di chuyển thực tế của nhân vật |
| Bài trí chính | Công dụng, chất liệu và hướng đặt của bàn, tủ, giường, bình phong, quầy bar, bàn làm việc... |
| Tiền - trung - hậu cảnh | Khung cửa/cành cây/mép nội thất làm tiền cảnh, khu vực hoạt động ở trung cảnh, hành lang/khung cảnh ngoài cửa sổ/núi xa làm hậu cảnh mở rộng |
| Nguồn sáng | Cửa sổ hướng nào, ngọn đèn nào, vị trí mặt trời và thời điểm trong ngày, nơi nào tạo bóng đổ và phản xạ |
| Môi trường | Mùa, thời tiết, thảm thực vật, trạng thái mặt đất; chủng loại cây cối phù hợp vùng miền và mùa |
| Dấu vết sinh hoạt / lịch sử | Độ mòn, vết vá sửa, cách sắp xếp, bụi bặm liên quan đến trải nghiệm của địa điểm; không mặc định toàn cảnh đều cũ nát |

Ảnh tài sản bối cảnh không xuất hiện nhân vật, bóng người, hình khối cơ thể hay bóng dáng người. Không gian trống vẫn có thể kể chuyện: một chiếc ghế chưa đẩy vào bàn, nửa cốc nước biểu thị vừa có người rời đi; những chiếc ghế xếp ngay ngắn cùng máy chiếu đang bật biểu thị sắp bắt đầu; móc treo trên tường và vết hằn cũ trên sàn biểu thị vừa chuyển đi. Chi tiết phải phù hợp với kịch bản, không tự ý ám chỉ sự kiện chưa xảy ra.

Nội thất hiện đại có thể chọn cấu trúc công năng từ căn hộ, văn phòng, phòng họp, quán cà phê, cửa hàng tiện lợi, bệnh viện, lớp học; ngoại cảnh chọn khung không gian từ đường phố, ngõ cũ, khu dân cư, sân thượng, cửa ga tàu điện ngầm, bờ sông... Không gian truyền thống chú trọng sân vườn, hành lang mái che, điện đường, khung cửa sổ hoa văn, mái hiên cong cùng kết cấu gỗ đá. Không gian cyberpunk trước tiên phải có kết cấu kiểu Trung Hoa dễ nhận biết rồi mới đưa hệ thống kỹ thuật vào, không dùng đèn neon để thay thế kiến trúc.

Bố cục bắt đầu từ góc nhìn ngang tầm mắt hoặc góc nhìn trình bày rõ mặt bằng bố trí. Phim điện ảnh đô thị người thật có thể dùng góc rộng/tiêu chuẩn kiểu 24–35mm với vùng nét rộng; phong cách mảng phẳng dùng sự che chắn bằng khối màu và tương quan tỷ lệ; đất sét dùng tiểu cảnh thu nhỏ với độ sâu trường ảnh vừa phải. Thông số ống kính là cách diễn đạt mỹ thuật, tham số thực tế tuân theo công cụ hiện tại.

### Thiết lập bốn hướng cho bối cảnh cổ phong cyberpunk

`3D_guofeng_cyber` là trường hợp đặc biệt về cách trình bày bối cảnh trong 11 phong cách hình ảnh phiên bản cũ: cả bối cảnh cơ sở và bối cảnh phái sinh đều lưu giữ tư liệu bốn hướng. 10 phong cách còn lại vẫn mặc định một khung hình đơn, không nhân rộng bố cục này cho mọi phong cách.

- Cùng một tâm điểm, cùng một độ cao điểm nhìn, chỉ thay đổi hướng quay: trên-trái hướng trước 0°, trên-phải hướng phải 90°, dưới-trái hướng sau 180°, dưới-phải hướng trái 270°, xếp thành lưới 2×2. Không phải đi vòng quanh bên ngoài công trình để chụp bốn mặt tiền.
- Không gian nhỏ có thể đặt ngang tầm mắt người, đô thị quy mô lớn có thể dùng điểm nhìn tâm trên cao đã xác nhận; một khi ảnh cha đã được xác nhận, biến thể phải kế thừa tâm điểm và độ cao đó, không được đột ngột hạ ảnh cha trên cao xuống mức mặc định 1,6 mét của mẫu phái sinh cũ.
- Công trình, lối vào, lối đi, thiết bị cyberpunk và đồ bài trí cố định có vị trí duy nhất trong cùng một thế giới; đường biên, chất liệu, mùa và thời tiết ở các hướng liền kề phải khớp nhau. Ánh sáng tự nhiên và nguồn sáng nhân tạo như đèn neon giữ nguyên vị trí trong không gian thế giới, vùng nhận sáng và bóng đổ thay đổi hợp lý theo hướng quan sát, không bắt buộc ô nào cũng phải sáng ở cùng một phía khung hình.
- Tỷ lệ 1:1 bản cũ phù hợp bố cục 2×2, còn tỷ lệ và độ phân giải thực tế phải được mô hình hỗ trợ và xác nhận. Nếu lưới bốn ô không thể thể hiện rõ ràng, hãy nêu rõ khoảng thiếu hụt và xác nhận tách thành bốn ảnh tư liệu của cùng một bối cảnh; bốn ảnh này cùng thuộc về một bối cảnh và một phiên bản trên Canvas tài sản, không được tuyên bố một ảnh đơn hướng đã hoàn thiện đủ tư liệu.
- Khi bảng phân cảnh tham chiếu đến, cần ghi rõ sử dụng hướng nào và mối quan hệ không gian của nó; đầu ra vẫn là một khung hình đơn cho cảnh quay đó, tuyệt đối không đưa bố cục bốn ô của tư liệu tài sản vào bảng phân cảnh hay video.

### Biến thể bối cảnh

| Biến thể | Bắt buộc giữ nguyên | Có thể thay đổi và tác động dây chuyền tương ứng |
|---|---|---|
| Thời điểm | Cấu trúc địa điểm, vị trí bài trí, góc máy và vết mòn đã có | Độ cao/hướng mặt trời, sắc độ nóng lạnh, độ dài bóng đổ, độ sáng ngoài cửa sổ, trạng thái bật/tắt đèn nhân tạo và phân tầng nguồn sáng |
| Thời tiết | Cùng một địa điểm, bố cục chính, vật thể không bị ảnh hưởng | Hạt mưa, vệt nước mưa trên kính, phản xạ mặt đất ướt, vị trí tuyết đọng, lớp sương mù xa gần; biến đổi bề mặt phù hợp chất liệu |
| Góc máy / tiêu cự | Cấu trúc thế giới, vị trí thực tế của đồ vật, thời điểm/thời tiết, nguồn sáng thế giới | Phạm vi lấy khung, phối cảnh và quan hệ che khuất, độ sâu trường ảnh; không thể biến việc đổi góc thành đổi địa điểm |
| Trạng thái cốt truyện rõ ràng | Khung xương không gian vẫn nhận diện được và manh mối liên tục | Chỉ phần sửa chữa, hư hại, trang trí, sắp đặt đã được xác nhận, kèm lý do và cảnh áp dụng |

SOP v1.1.8 mặc định tự động trích xuất biến đổi thời điểm tại cùng địa điểm; thời tiết, góc máy, hư hại... chỉ được đưa vào phạm vi thiết kế độc lập sau khi người dùng nêu rõ nhu cầu. Tài liệu kiến thức có sẵn các phương pháp này không đồng nghĩa với việc quy trình tự động mở rộng phạm vi. Biến thể kế thừa cách trình bày của bối cảnh cha: bối cảnh thông thường dùng một khung hình đơn, cổ phong cyberpunk dùng thiết lập bốn hướng; cả bốn hướng đồng bộ thay đổi theo trạng thái đã xác nhận, không thể một ô ban ngày còn ô khác ban đêm.

Chuyển từ ngày sang đêm không thể chỉ thay bầu trời: ánh sáng tự nhiên suy yếu, đèn đường/đèn nội thất trở thành nguồn sáng chính mới, phản xạ và bóng đổ thay đổi đồng bộ. Chuyển từ nắng sang mưa không thể chỉ vẽ thêm vệt mưa: mặt đất ẩm ướt, kính đọng nước, không khí và ánh sáng qua cửa sổ đều thay đổi. Khi đổi góc nhìn, phải giữ nguyên vị trí nguồn sáng trong không gian thế giới và tính lại hướng nhận sáng trong khung hình.

## Đạo cụ: Cấu trúc, chất liệu và trạng thái cốt truyện

### Đánh giá xem có lập mục riêng hay không và cách trình bày

Chỉ lập tài sản riêng khi đạo cụ có vai trò cốt truyện hoặc tác dụng thị giác độc lập; đồ đạc nền thông dụng có thể giữ lại trong bối cảnh. Cần ghi rõ công dụng, hình dáng, tương quan kích thước, khớp nối cấu trúc, chất liệu chính/phụ và trạng thái; không dùng cụm "đạo cụ tinh xảo" để thay thế thông tin có thể kiểm chứng.

| Phân loại | Thông tin nhận diện trọng tâm |
|---|---|
| Thiết bị liên lạc / điện tử | Đường nét thân máy, màn hình và phím bấm, cổng kết nối, ốp bảo vệ, trạng thái bật/tắt và giao diện cần thiết |
| Đồ dùng ăn uống | Miệng cốc, quai cốc, dung tích vật chứa, chất liệu, thứ đựng bên trong và hơi nước/vết cặn theo yêu cầu kịch bản |
| Đồ dùng văn phòng / học tập | Bìa, cách đóng gáy, mép trang, kẹp bút, thẻ nhân viên...; chữ viết chỉ thiết kế theo đúng nhu cầu kịch bản |
| Đồ dùng di chuyển / mang theo | Hình răng chìa khóa, nan ô và vải ô, kết cấu túi xách, dây đeo vai, mép thẻ |
| Trang sức / tín vật | Hoa văn, khảm nạm, móc khóa, vết khắc, vết sứt đặc trưng và lý do giúp nhận diện được vật đó |
| Đồ gia dụng / chăm sóc sức khỏe | Vật chứa, miệng mở, chất liệu, cấu trúc cần thiết cho cách sử dụng; không tự ý bịa thêm thông tin cá nhân thực |
| Vật phẩm truyền thống / kỳ ảo | Thủ công mỹ nghệ theo thời đại, vật liệu gỗ/kim loại/ngọc/gốm..., quy cách tạo hình và cơ chế/hiệu ứng đặc thù rõ ràng |

Đa số phong cách có thể dùng bố cục 2×2 gồm chính diện, góc nghiêng, phía sau cộng ảnh chi tiết, chủ thể đầy đủ, tỷ lệ nhất quán và cấu trúc các góc khớp nhau. Nếu một ảnh đơn đã đủ nhận diện hoặc người dùng đã xác nhận phương thức khác thì chọn theo nhu cầu. **Phim điện ảnh đô thị người thật `realpeople_modern_city` mặc định chụp tĩnh vật thực tế một ảnh đơn**: phông giấy xám, vân gỗ sáng hoặc mặt bàn trắng kem, có mặt đỡ thực tế, bóng tiếp xúc mềm mại, không áp dụng bố cục lưới bốn ô kiểu dựng hình.

Ảnh đạo cụ độc lập không xuất hiện nhân vật, bàn tay, người đeo hay động tác sử dụng; trang sức có thể đặt phẳng, vũ khí hoặc công cụ có thể đặt tĩnh an toàn. Phông nền đơn giản, đạo cụ lọt trọn vào khung hình, chi tiết bề mặt không bị độ sâu trường ảnh làm nhòe mất. Tên tài sản và công dụng ghi trong phần mô tả trên Canvas, không yêu cầu trình tạo ảnh vẽ nhãn chữ vào trong hình.

### Cách chất liệu thể hiện trạng thái

Trước tiên hãy xác định vật phẩm ở trạng thái mới, sử dụng hằng ngày, sử dụng lâu năm, hư hại hay niêm phong cất giữ, sau đó mới chọn dấu vết cụ thể. Sự lão hóa và hư tổn trên cùng một chất liệu tuân theo trình tự nhân quả; không viết gỉ sét cho đồ gốm hay viết vết lõm kim loại cho giấy.

| Chất liệu | Cảm quan bình thường | Dấu vết thời gian hoặc sử dụng | Hư tổn / biến đổi môi trường dễ đọc |
|---|---|---|---|
| Kim loại | Xước phay, rèn hoặc đánh bóng phản chiếu, điểm sáng ở cạnh | Vùng tiếp xúc mòn bóng, xước dăm nhỏ, oxy hóa nhẹ | Móp lõm, cong vênh, vết gãy, gỉ sét; nước mưa đọng giọt hoặc phủ màng nước |
| Ngọc / đá | Độ trong ấm hoặc vân đá, độ khác biệt khi mài bóng | Lớp bóng do cầm nắm lâu ngày, mòn cạnh góc | Vết nứt, sứt mẻ, bong mảnh, vẫn giữ danh tính vân gốc |
| Thủy tinh | Trong suốt, khúc xạ ở mép, phản chiếu thực | Dấu vân tay, vết nước khô, xước nông | Đường nứt, vỡ vụn, thiếu mảnh; độ ẩm tạo hơi ngưng tụ |
| Gốm sứ | Ánh men dịu, phân biệt phần xương gốm và men | Mòn miệng/đáy cốc, vết rạn men mảnh | Mẻ miệng, nứt rạn, mảnh vỡ, lộ xương gốm |
| Gỗ | Vân gỗ, khác biệt giữa mặt sơn và gỗ mộc | Độ bóng thời gian, mòn lớp sơn, màu sẫm lại | Nứt tách, đầu gãy, vết mọt hoặc vết cháy, chọn theo kịch bản |
| Giấy | Thớ sợi, nếp gấp, bề mặt hút sáng | Mép trang xơ nhẹ, ố vàng, dấu vết lật giở nhiều lần | Rách, mất góc, thấm nước nhăn nhúm, mực nhòe lan |
| Vải vóc | Kiểu dệt, độ xù nhẹ, độ rủ và nếp gấp chịu lực | Phai màu, xù lông, mòn mỏng ở vị trí chịu lực | Rách toạc, sút chỉ, thủng lỗ, ướt nặng bết dính hoặc vết bẩn cục bộ |
| Da thuộc | Vân da, độ mềm cứng, đường chỉ may và sơn viền | Nếp gãy khi uốn, bóng dầu thời gian, mòn mép | Nứt bề mặt, rách hở, bong lớp ngoài; phụ kiện kim loại biến đổi riêng |
| Nhựa / bảng điện tử | Đường ghép khuôn ép, bề mặt lì/bóng, phản sáng màn hình | Xước dăm, bạc màu, vùng phím bấm mòn bóng | Mẻ cạnh, nứt vỏ, biến dạng, vỡ màn hình, chảy mực hoặc lỗi hiển thị |

Các dấu vết vật lý nêu trên phải được chuyển dịch sang đúng chất liệu diễn đạt đã chọn: phong cách cel-shading dùng nét và mảng màu, thiết kế mảng phẳng dùng ký hiệu súc tích, 3D thể hiện bề mặt và độ phản xạ, đất sét giữ dấu nặn thủ công, còn tả thực người thật mô tả đặc tính vật liệu mà ống kính máy quay ghi nhận được. Không được gắn kết cấu sợi vải tả thực lên đạo cụ phong cách mảng phẳng.

Biến thể đạo cụ giữ nguyên đường nét bao ngoài, hoa văn cốt lõi và điểm neo cấu trúc, đồng thời giữ nguyên góc máy, phông nền và nguồn sáng trình bày. Biến đổi trạng thái phải nhìn phát nhận ra ngay và truy nguyên được nguyên nhân. Mảnh vỡ then chốt vẫn giữ phần có thể nhận diện; trạng thái "được trân trọng cất giữ" có thể thể hiện qua lớp bọc và dấu vết đóng mở lặp lại, "vật bất ly thân yêu thích" có thể thể hiện qua vị trí mòn bóng do tay hay vuốt chạm, không cần đưa bàn tay người giữ vào. Trạng thái mới tinh và hao mòn nặng loại trừ lẫn nhau; đèn/màn hình phát sáng bình thường cũng cần phân biệt với năng lượng ma pháp vô căn cứ.

SOP không tự động trích xuất tài sản phái sinh cho đạo cụ; chỉ áp dụng các phương pháp này khi người dùng có nhu cầu rõ ràng về trạng thái bổ sung và xác nhận riêng phạm vi thực hiện.

## Mẫu prompt có thể điền trực tiếp

Điền nội dung đã xác nhận vào trong dấu ngoặc vuông và xóa các mục không áp dụng; dưới đây là các mẫu ngữ nghĩa, không đòi hỏi công cụ hiện tại phải có các trường trùng tên. Tham chiếu bắt buộc phải gắn kết với đầu vào hình ảnh thực tế; chỉ viết "tham khảo đường dẫn X" không tạo thành ảnh tham chiếu. Chỉ sử dụng ký hiệu tham chiếu chuyên biệt khi mô hình đã chọn và công cụ hiện tại thực sự hỗ trợ.

### Nhân vật cơ sở

```text
Tư liệu thiết lập nhân vật theo [phong cách hình ảnh và chất liệu đã chọn], [tên nhân vật/thân phận/giai đoạn tuổi tác].
Nhận diện cốt lõi: [đường nét đầu mặt, tổ hợp ngũ quan, đường chân tóc, kiểu tóc và một ít đặc điểm riêng biệt]; [vóc dáng và dáng đứng tự nhiên đã xác nhận].
Mặc [bộ trang phục cơ bản và giày dép hoàn chỉnh, quy cách, màu sắc, chất liệu], biểu cảm trung tính tự nhiên.
Trong cùng một khung hình lần lượt là cận cảnh khuôn mặt, toàn thân chính diện, toàn thân nhìn nghiêng, toàn thân phía sau; khuôn mặt rõ nét, ba ảnh toàn thân đầy đủ từ đầu đến chân.
Bốn góc nhìn là cùng một nhân vật, cùng kiểu tóc, cùng trang phục và dáng đứng, cấu trúc góc nghiêng và phía sau khớp với nhau.
[Phông nền đơn giản], [ánh sáng trình bày phù hợp chất liệu]; không thêm bối cảnh cốt truyện hay đạo cụ cầm tay, không chèn chữ nhãn dán đè lên hình.
```

Với biến thể nhân vật, đổi phần mở đầu thành "Lấy ảnh cha đã liên kết làm tham chiếu danh tính", viết rõ từng mục "Giữ nguyên: [khuôn mặt/vóc dáng/màu tóc/dáng đứng]; Chỉ thay đổi: [trang điểm/kiểu tóc/áo mặc trong/trang phục chính/giày/phụ kiện]", rồi tái sử dụng quy chuẩn bố cục các góc nhìn. Không thay đổi lại toàn bộ tất cả các tầng.

### Bối cảnh cơ sở và biến thể bối cảnh

Dưới đây là mẫu bối cảnh khung hình đơn; phong cách cổ phong cyberpunk chuyển sang dùng mẫu bốn hướng ngay sau đó, không được trộn lẫn yêu cầu "một khung hình đơn/không ghép nhiều góc nhìn" với yêu cầu lưới bốn ô.

```text
[Phong cách hình ảnh và chất liệu đã chọn], [tên địa điểm và công năng], góc nhìn chính một khung hình duy nhất cho không gian, [thời đại vùng miền], [thời điểm/mùa/thời tiết].
Khung xương không gian: [vị trí lối vào, cửa sổ, lối đi và khu vực chính]; Bài trí cố định: [các đồ vật chính và vị trí tương đối].
Tiền cảnh [khung viền/vật che chắn], trung cảnh [khu vực hoạt động chính], hậu cảnh [phần không gian mở rộng], cấu trúc chủ thể rõ ràng.
Ánh sáng chính đến từ [vị trí và nguồn thực tế], [độ cứng mềm và sắc độ nóng lạnh]; [ánh sáng phụ, phản xạ và bóng đổ].
[Chất liệu và dấu vết sử dụng cần thiết]; không có người, không có bóng người hay hình khối cơ thể, không ghép thành nhiều góc nhìn, không thêm chữ ngoài khung hình.
```

Mẫu cổ phong cyberpunk:

```text
Thiết lập bốn hướng bối cảnh 3D cổ phong cyberpunk, [công năng địa điểm, thời đại vùng miền, kết cấu kiểu Trung Hoa và hệ thống kỹ thuật], [thời điểm/mùa/thời tiết thống nhất].
Cố định tâm điểm [vị trí] và độ cao điểm nhìn [độ cao đã xác nhận], chỉ xoay hướng quan sát; lưới 2×2 trong cùng một khung hình: trên-trái hướng trước 0°, trên-phải hướng phải 90°, dưới-trái hướng sau 180°, dưới-phải hướng trái 270°.
Khung xương không gian [vị trí tương đối của cửa ra vào, cửa sổ, lối đi, công trình và đồ bài trí trong thế giới]; đường biên bốn hướng và các mốc cố định khớp nối được với nhau, không đổi tâm điểm hay thu phóng riêng lẻ một ô nào.
Ánh sáng chính [vị trí trong thế giới và nguồn sáng], thiết bị cyberpunk [vị trí cố định và trạng thái phát sáng], độ nhận sáng, bóng đổ và phản xạ ở các góc nhìn tuân theo cùng một hệ thống nguồn sáng.
[Chất liệu PBR, quy cách kiểu Trung Hoa, bộ phận công nghệ cụ thể và dấu vết sử dụng cần thiết]; mùa và thời tiết bốn hướng đồng nhất, không có nhân vật, bóng người, hình khối người hay động vật, không thêm nhãn chữ hay watermark ngoài khung hình.
```

Biến thể bốn hướng lấy ảnh cha đã liên kết làm tham chiếu, khóa chặt bố cục bốn hướng, tâm điểm, độ cao, vị trí công trình và thiết bị, sau đó viết các thay đổi đã xác nhận về thời điểm/thời tiết diễn ra đồng bộ ở mọi hướng; thay đổi trạng thái không đồng nghĩa với việc tạo ra một địa điểm mới.

Ví dụ biến thể bối cảnh: Lấy ảnh cha "Sân viện · Cảnh ngày" đã liên kết làm tham chiếu, giữ nguyên cổng sân, cột hành lang, bàn đá, vị trí cây cối và cùng góc máy, chỉ chuyển sang cảnh đêm; ánh sáng bầu trời giảm thành môi trường xanh lạnh, hai chiếc đèn lồng đã bố trí bên cổng sáng lên, bóng đổ màu ấm trên bàn đá và mặt đất tuân theo vị trí đèn lồng; vẫn là cùng một sân viện không người. Nếu chưa xác nhận có mưa thì không tự ý thêm phản xạ mặt đất ướt.

### Đạo cụ cơ sở và biến thể đạo cụ

```text
[Phong cách hình ảnh và chất liệu đã chọn], tĩnh vật độc lập [tên/loại đạo cụ], [cấu trúc tương ứng công năng], [hình dáng và tương quan kích thước].
[Chất liệu chính/phụ, màu sắc, hoa văn cốt lõi, kỹ thuật chế tác], trạng thái hiện tại [trạng thái đã xác nhận và dấu vết nhìn thấy cụ thể].
[Bố cục một góc nhìn đã xác nhận hoặc chính diện/nghiêng/sau kèm chi tiết], cấu trúc khớp nhau, lọt trọn vào khung hình, không có người, không có tay, không có động tác đeo hay cầm nắm.
[Phông nền và bề mặt nâng đỡ], [ánh sáng và bóng đổ phù hợp chất liệu], chi tiết then chốt rõ ràng, không thêm nhãn chữ hay watermark.
```

Ví dụ biến thể đạo cụ: Lấy ảnh cha "Phong thư cũ" đã liên kết làm tham chiếu, giữ nguyên màu giấy, phần niêm phong, vị trí nếp gấp và cùng góc máy tĩnh vật, chỉ chuyển sang trạng thái sau khi dính mưa; mặt giấy thấm nước sẫm màu cục bộ, mép hơi cong lên, nét mực sẵn có hơi nhòe nhẹ nhưng vẫn giữ rõ nét chữ và kết cấu niêm phong; không tự ý thêm vết rách, vết cháy hay chữ viết mới.

### Lựa chọn ràng buộc phủ định

Trước tiên loại trừ các nội dung xung đột trực tiếp với nhiệm vụ hiện tại, sau đó mới thêm một số ít từ khóa lỗi thực sự có nguy cơ xảy ra. Không sao chép dán nguyên đoạn toàn bộ danh sách từ phủ định cũ.

| Nhiệm vụ | Hướng ràng buộc phù hợp | Không nên thêm máy móc |
|---|---|---|
| Thiết lập nhân vật | Ghép nhầm người khác, trôi nét mặt, thiếu góc nhìn, cắt mất đầu/chân, sai chi thể, trang phục biến đổi giữa các góc nhìn | Cấm tuyệt đối căn giữa/chụp studio, hoặc quy định mọi nhân vật cùng chiều cao và màu da |
| Tài sản bối cảnh | Nhân vật, bóng người, biến dạng cấu trúc, ánh sáng bóng đổ không rõ nguồn, chữ lớn đè kín không gian; nhánh một khung hình loại trừ thêm việc ghép nhiều góc nhìn | Cấm tư liệu bốn hướng đã xác nhận của cổ phong cyberpunk, hoặc cấm biển chỉ đường, thư từ, thiết bị nội thất cần cho cốt truyện |
| Đạo cụ độc lập | Bàn tay/nhân vật, cấu trúc lơ lửng, các góc nhìn không khớp, tự ý đổi chất liệu | Cấm màn hình/đèn vốn thực sự phát sáng, hoặc đồng thời yêu cầu vừa mới tinh vừa hao mòn |
| Phong cách hình ảnh | Từ ngữ nhiếp ảnh/3D/2D mâu thuẫn với chất liệu đã chọn, cụ thể theo đúng nhánh đó | Thêm "cấm cel-shading" cho phong cách cel-shading, hoặc cấm tuyệt đối hạt phim cho phim điện ảnh người thật |

Khi mô hình không hỗ trợ prompt phủ định độc lập, hãy chuyển các yêu cầu bắt buộc thành điều kiện khẳng định có thể quan sát được, ví dụ: "bốn góc nhìn của cùng một nhân vật, đầy đủ từ đầu đến chân, phông nền đơn giản, trang phục nhất quán". Độ phân giải và tỷ lệ sử dụng tham số thực tế đã xác nhận và được hỗ trợ; chữ "4K/8K" trong văn bản không đồng nghĩa với kích thước xuất thực tế.

## Kiểm tra trước khi tạo và nghiệm thu đối chiếu lại

Trước khi tạo, kiểm tra xem thẻ thiết kế, prompt, ảnh tham chiếu và tham số có thuộc cùng một phiên bản hay không; tuân theo phạm vi đã xác nhận, không tạo thêm đợt mới chưa được phê duyệt. Cần phân biệt rõ bản nháp thiết kế, đang xếp hàng, đang tạo, ảnh ứng viên và ảnh đã chọn; không được bỏ qua các điểm xác nhận trong quy trình chính.

- Nhân vật: phân biệt rõ với các nhân vật khác, cận mặt và các góc chính diện/nghiêng/sau là cùng một người, quần áo và giày dép đầy đủ, không tự ý sửa độ tuổi, vóc dáng hay điểm nhận diện da/tóc; chất liệu người thật, đất sét, mảng phẳng... đều tự đứng vững được về mặt thị giác.
- Bối cảnh: bố cục địa điểm dễ đọc và liền mạch, không lén xuất hiện bóng người; nguồn sáng lý giải được, không gian và chất liệu đúng phong cách, biến đổi thời điểm/thời tiết tạo ra tác động dây chuyền chuẩn xác. Riêng cổ phong cyberpunk phải đối chiếu thêm bố cục trước/phải/sau/trái, cùng tâm điểm và cùng độ cao, sự ăn khớp các mốc bốn hướng và trạng thái đồng nhất, không được chỉ nghiệm thu một ô.
- Đạo cụ: đường nét, cấu trúc và hoa văn then chốt dễ nhận biết, chất liệu/trạng thái hợp lý, không có bàn tay hay người cầm; ảnh tĩnh vật đơn của phim điện ảnh đô thị người thật có mặt đỡ và bóng đổ đáng tin cậy.
- Biến thể: đã sử dụng thực tế ảnh cha được xác nhận; chỉ thay đổi hạng mục được phép; hạng mục bất biến, khác biệt trạng thái và tập/cảnh áp dụng đều đọc đối chiếu lại được.
- Chung: prompt không chứa chỉ lệnh tự mâu thuẫn, ảnh thực tế truy cập được; xem kết quả thực tế rồi ghi nhận vấn đề và kết luận chọn ảnh, không lấy "công cụ báo thành công" thay cho nghiệm thu thị giác.

Chỉ sau khi đạt nghiệm thu và được người dùng xác nhận lựa chọn, mới ghi tham chiếu ảnh thực tế vào bản ghi chính của tài sản và các tập phim bị ảnh hưởng. Việc chỉnh sửa chỉ nhắm vào các mục chưa đạt, giữ lại ảnh đã xác nhận và ảnh ứng viên, không mặc định ghi đè toàn bộ tài sản.
