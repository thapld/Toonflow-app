# Mười một phong cách vẽ và quy tắc thị giác

Tài liệu này hợp nhất tiền tố phong cách, prompt mỹ thuật và quy tắc thị giác đạo diễn của v1.1.8 thành kiến thức có thể thực thi. Hãy đọc quy tắc chung trước, sau đó đọc tiểu mục tương ứng theo phong cách vẽ đã xác nhận; thiết kế tài sản cụ thể và mẫu prompt xem tại [assetDesign.md](assetDesign.md). Không cần truy cập kho lưu trữ cũ, dịch vụ prompt cũ hoặc mô hình cũ.

## Thiết lập quy ước thị giác của dự án trước

Lưu một bản “Quy ước thị giác dự án” tại `Canvas/tai-san.json`, ghi lại phong cách đã chọn và các quyết định sau đây, để tài sản và từng tập về sau cùng tham chiếu một phiên bản thống nhất.

| Chiều | Quyết định bắt buộc phải đưa ra |
|---|---|
| Thế giới tự sự | Thời đại, vùng miền, hiện thực hay hư cấu, trình độ công nghệ; những yếu tố này quyết định nhân vật và vật thể nào được phép xuất hiện |
| Chất liệu thể hiện | Cel-animation vẽ tay, mảng màu phẳng, 3D cách điệu, đất sét stop-motion hoặc quay người thật; không viết lẫn lộn các phương thức kết xuất (render) loại trừ lẫn nhau |
| Tạo hình | Tỷ lệ nhân vật và độ nhận diện khuôn mặt, độ dày mảnh của nét vẽ, ngôn ngữ đường bao, kiểu dáng trang phục; không thể áp cùng một màu da, chiều cao, khuôn mặt cho tất cả mọi người |
| Màu sắc | Màu nền chủ đạo, màu bổ trợ chính, một lượng nhỏ màu nhấn, cùng sự chuyển biến nóng-lạnh ở các phân đoạn then chốt |
| Ánh sáng-bóng đổ | Loại nguồn sáng chính, hướng sáng, độ gắt/mềm, tầng bậc sáng tối; ảnh thiết lập nhân vật và bối cảnh kịch bản được phép có cách đánh sáng riêng với mục đích rõ ràng |
| Chất liệu bề mặt | Da, tóc, trang phục, kiến trúc và đạo cụ thể hiện chất liệu trung gian đó như thế nào, dấu vết sử dụng có căn cứ câu chuyện hay không |
| Bố cục và chuyển động | Tầng bậc không gian, góc nhìn thường dùng, khí chất của chuyển động máy quay và động tác nhân vật; shot cụ thể vẫn phải phục tùng kịch bản |
| Độ rõ nét và mục cấm | Yêu cầu nhận diện chủ thể, có dùng hạt phim mịn hay không, tránh pha trộn chất liệu trung gian, chữ phủ đè hoặc trang trí thừa thãi |

Giá trị mã màu là tham chiếu phối màu, không phải điểm ảnh cố định cho mọi khung hình; nhiệt độ màu, tiêu cự, tỷ lệ sáng tối là cách diễn đạt ý đồ nhiếp ảnh hoặc mỹ thuật, không phải thông số chính xác giả định mô hình chắc chắn hỗ trợ. Trước tiên hãy viết hiệu ứng hữu hình như “ánh sáng cửa sổ bên trái chiếu sáng bức tường bên phải”, rồi mới bổ sung con số khi cần. Màu da, màu tóc, vóc dáng do thiết lập nhân vật và thiết kế đã xác nhận quyết định, không lấy máy móc từ bảng màu phong cách.

Cùng một địa điểm phải giữ nguyên vị trí trong thế giới của nguồn sáng chính, bài trí cố định và chất liệu. Khi đảo góc (reverse shot), quan hệ trái-phải của nguồn sáng trong khung hình có thể thay đổi, không thể coi “bên trái khung hình sáng” là quy luật bất biến cho mọi góc máy. Những thay đổi do khung giờ, thời tiết, bật đèn hay bước sang không gian khác phải có căn cứ.

Bối cảnh thường dùng khung tiền cảnh, chủ thể trung cảnh, chiều sâu hậu cảnh để giới thiệu không gian; phong cách phẳng dùng sự che khuất, kích thước và phân tầng mảng màu để biểu đạt, không gượng ép thêm xóa phông ống kính. Ảnh tài sản phải trình bày rõ danh tính và cấu trúc, còn cảnh quay điện ảnh mới chọn che khuất, độ sâu trường ảnh và khoảng trống theo tự sự.

Prompt khẳng định (positive) ưu tiên viết đối tượng hữu hình và đặc trưng chất liệu; prompt phủ định (negative) chỉ thiết lập riêng khi mô hình hiện tại hỗ trợ, nếu không thì viết lại thành ràng buộc khẳng định. Cấm đưa “cel-shading” vào đồng thời cả khẳng định lẫn phủ định, hoặc viết quay phim người thật thành kết xuất engine PBR. Chủ thể rõ nét không đồng nghĩa với việc cấm toàn bộ hạt nhiễu và nhòe chuyển động: cần phân biệt giữa kết cấu phim nhựa có chủ đích, độ sâu trường ảnh ống kính, vệt mờ chuyển động video với tình trạng nhiễu hạt mất kiểm soát, out nét hay bôi nhòe toàn khung hình.

Các mục trong mẫu cũ như cấm yếu tố hiện đại, cố định màu da chiều cao nhân vật, cố định vị trí ánh sáng, bắt buộc dùng một mô hình nào đó sẽ không làm quy tắc xuyên dự án. Lấy thiết lập thế giới, phong cách vẽ đã được người dùng xác nhận và năng lực mô hình hiện tại làm chuẩn. Biển hiệu, thư từ, chữ màn hình có tác dụng cốt truyện bên trong khung hình có thể giữ lại; phụ đề, watermark, thẻ tiêu đề hay chữ phủ ngoài khung hình chỉ xuất hiện khi có yêu cầu rõ ràng.

## 1. Anime Nhật Bản thập niên 90 · `2D_90s_japanese_anime`

**Chất liệu và tạo hình**: Tô mảng phẳng cel-animation vẽ tay, đường viền nét thanh mảnh mượt mà, mảng màu đồng đều phối hợp cùng một lượng nhỏ lớp bóng rõ ràng. Cảm giác hoài niệm, đời thường, dịu dàng đến từ cách phối màu và quan sát, chứ không dựa vào làm mờ toàn khung hình hay hạt nhiễu thô. Biểu cảm nhân vật tự nhiên, tránh mắt to vô căn cứ, trẻ hóa quá mức và tỷ lệ phóng đại.

**Bảng màu**: Vàng ấm `#F5E6D0`, trắng ngà `#F5F0E8` làm nền sinh hoạt; hồng `#F4D5D5`, xanh bầu trời `#87AEC9`, tím nhạt `#D0C4D6`, hổ phách `#C9A96E` dùng cho tầng bậc cảm xúc. Tổng thể độ bão hòa trung bình-thấp, màu nhấn chỉ chiếm cục bộ.

| Tình huống | Xử lý ánh sáng và màu sắc |
|---|---|
| Đời thường, học đường | Ánh sáng tự nhiên dịu nhẹ, cân bằng giữa vàng ấm/trắng ngà với xanh xám; giữ rõ bóng khung cửa sổ và bóng nhân vật |
| Rung động, hoàng hôn | Điểm xuyết sắc hồng hoặc cam nhạt, viền sáng ấm của nắng chiều, hậu cảnh có thể giữ lại một chút xanh lạnh |
| Ban đêm, một mình | Môi trường xanh nhạt/tím nhạt tạo khoảng cách với điểm sáng ấm từ cửa sổ hoặc đèn đường |
| Hồi ức | Màu sắc hơi nhạt đi, độ ấm tăng nhẹ, vẫn giữ khuôn mặt và đường nét dễ đọc |

**Chất liệu và tài sản**: Trang phục dùng nét gấp nếp và mảng màu để thể hiện vải cotton, len đan, đồng phục; vân gỗ, phản quang kim loại giản lược vừa phải thành họa tiết vẽ tay và nét sáng (highlight). Ảnh cơ bản có thể dùng nền trắng ngà ấm. Chọn đồng phục, áo sơ mi, áo len, trang phục đi làm theo niên đại đã xác nhận, không thể lấy cớ “hoài niệm” để tự ý xóa bỏ thiết bị cần thiết của kịch bản.

**Không gian và chuyển động**: Cửa sổ, hành lang, sân thượng, đường phố, tàu điện v.v. tạo nên không gian đời thường; gió thổi rèm cửa, lá cây, giọt mưa có thể gánh vác cảm xúc. Thường dùng quan sát ổn định, đẩy máy chậm, quay đầu và đổi ánh nhìn tự nhiên; động tác mạnh tăng thêm theo kịch bản, không ép mọi shot đều phải chậm.

**Từ neo khẳng định**: `Anime Nhật Bản thập niên 90, tô màu phẳng cel-animation vẽ tay, nét vẽ tinh tế mượt mà, tông màu ấm dịu nhẹ, chủ thể rõ nét, chất cảm đời thường hoài niệm`. Video có thể dùng `hand-drawn cel animation, soft warm tones, clean line art, nostalgic aesthetic`.

**Cần tránh**: Ảnh chụp tả thực, 3D nhựa, neon tràn lan, nét đứt thô ráp, chuyển sắc (gradient) phức tạp diện rộng, mảng đen nuốt chửng khuôn mặt. Không được dùng nhầm `no cel-shading` làm triệt tiêu phong cách này.

## 2. Anime 2D Quốc phong · `2D_chinese_guofeng`

**Chất liệu và tạo hình**: Kiểu dáng phương Đông và thẩm mỹ Quốc triều mới, kết hợp kết xuất cel-animation của hoạt hình Nhật Bản; nét bút tinh tế, đường nét sạch sẽ và mảng màu rõ ràng cùng tồn tại. Thần thái cổ điển chủ yếu thể hiện qua kiến trúc, phom dáng trang phục, màu sắc và tư thế, chứ không dựa vào nhồi nhét tùy tiện họa tiết mây và đồ trang sức vàng.

**Bảng màu**: Trắng ánh trăng `#E8EAF5`, xanh lục lam `#4A9B8A`, xanh chàm `#2B4C7E` cấu thành tầng bậc chính; đỏ son `#C93752`, vàng kim `#D4AF37`, yên chi `#A94A5F`, nâu thổ hoàng `#965E3E` làm điểm nhấn phân đoạn. Độ bão hòa trung bình, nét màu mực giữ lại chi tiết.

| Tình huống | Xử lý ánh sáng và màu sắc |
|---|---|
| Sân vườn đời thường, ấm áp | Nền trắng ánh trăng, điểm xuyết yên chi diện tích nhỏ, ánh sáng tạt ngang dịu hoặc ánh sáng cửa sổ |
| Núi rừng, tiên khí | Xanh lục lam/trắng ánh trăng, một ít viền sáng vàng kim, viễn cảnh sương nhẹ còn cận cảnh rõ nét |
| Cung điện, lễ hội | Đỏ son và vàng kim chủ đạo, xác định rõ nguồn sáng từ cửa/đèn nến, tránh rực vàng toàn khung hình |
| Đêm trăng, đối đầu | Xanh chàm, màu mực và trắng trăng lạnh, rìa nhân vật hoặc khuôn mặt có mảng sáng dễ đọc |

**Chất liệu và tài sản**: Lụa thể hiện qua mảng sáng tô phẳng và nếp gấp mềm mại, kim loại thể hiện bằng nét sáng ngắn và chính xác, ngọc bích dùng màu xuyên thấu và mảng màu dịu; không pha trộn lỗ chân lông tả thực hay thông số engine 3D. Nền trắng ánh trăng nhạt giúp tóc sẫm và tà áo dễ nhận diện.

**Không gian và chuyển động**: Bình phong, rèm voan, cửa sổ chạm trổ, mái đao cong, hành lang uốn lượn tạo thành sự che khuất và tầng lớp; tay áo, dải lụa, mưa hoa, lá trúc tăng thêm sự uyển chuyển. Góc máy có thể đẩy chậm hoặc lia nhẹ, động tác chú trọng tư thế và đường nét tạo hình then chốt, không để đồ trang trí nhấn chìm hành vi của nhân vật.

**Từ neo khẳng định**: `Anime 2D Quốc phong, thẩm mỹ Quốc triều mới, kiểu dáng phương Đông, tô phẳng cel-animation, nét bút tinh tế, đường nét rõ ràng, bóng đổ phân tầng cùng tông màu`.

**Cần tránh**: Ảnh người thật, 3D nhựa nặng nề, viền đen thô dày, bóng đổ đen bẩn, yếu tố kỳ ảo phương Tây hoặc cyberpunk vô căn cứ; trang phục không thể chỉ đổi màu rồi giả làm đã thay đồ.

## 3. Thiết kế phẳng 2D · `2D_flat_design`

**Chất liệu và tạo hình**: Mảng màu thuần túy, hình học và đường bao đều đặn rõ ràng, giản lược ngũ quan và cấu trúc. Không có bóng đổ tả thực, chuyển sắc (gradient), vân bề mặt vật liệu hay khối 3D; “phương án ánh sáng-bóng đổ” ở đây được chuyển dịch thành tổ hợp mảng màu và vùng quang độ, không thể đánh sáng tả thực.

**Bảng màu**: Xanh dương `#3B82F6`, cam `#F59E0B`, trắng, xám làm cơ bản; tím `#C084FC`, hồng `#FB7185`, vàng nhạt `#FDE047`, bạc hà `#5EEAD4` dùng làm trọng điểm. Có thể bão hòa khá cao, nhưng phải kiểm soát số lượng màu và diện tích mảng màu lớn.

| Tình huống | Phương án mảng màu |
|---|---|
| Đời thường, ấm áp | Cam và trắng ngà chiếm diện tích lớn, xanh dương làm bổ trợ |
| Rung động, tươi vui | Hồng kết hợp cam hoặc vàng nhạt, một ít trang trí hình học |
| Công sở, lý trí | Xanh dương, xám lạnh, trắng, hình chữ nhật tạo trật tự |
| Cảnh đêm, hồi ức | Xanh đậm/tím phối điểm vàng nhỏ; hồi ức có thể hạ độ bão hòa tổng thể |

**Chất liệu và tài sản**: Sự khác biệt giữa kim loại, gỗ, vải thể hiện qua đường bao, màu bản sắc và rất ít nét biểu trưng, không xuất hiện chuyển sắc highlight, vi sợi vải, lỗ chân lông hay khúc xạ trong suốt. Biến thể giữ nguyên ngôn ngữ hình học gốc, vết nứt vỡ dùng vài đường nứt rõ ràng, trạng thái ẩm ướt không tự động thêm ánh sáng khối.

**Bố cục**: Dựa vào xếp chồng, kích thước, phân vùng màu sắc và khoảng trống để phân biệt trước sau; hình tròn có thể tạo cảm giác thân thiện, hình tam giác chỉ phương hướng, hình chữ nhật tạo sự ổn định. Quan hệ đến từ bố cục cụ thể, không cần gán ý nghĩa cảm xúc cố định cho từng hình dạng.

**Chuyển động**: Dịch chuyển rõ ràng, biến đổi đường bao và động tác then chốt cô đọng; bố cục cố định hoặc lia ngang sẽ ổn định hơn. Tránh xóa phông ống kính tả thực vô căn cứ, quay vòng xuyên không gian và mô phỏng vật liệu trọng lực.

**Từ neo khẳng định**: `Thiết kế phẳng 2D, vector art, tạo hình hình học, tô màu thuần nhất, nét vẽ đều rõ ràng, phân vùng mảng màu, khoảng trống, không bóng đổ không chuyển sắc`.

**Cần tránh**: `3D rendering, photorealism, shadows, gradients, textures, realistic lighting`. Thời đại và vật dụng do dự án quyết định, không thể chỉ vì mẫu cũ thỉnh thoảng có chữ “cổ phong” mà viết lại thế giới hiện đại.

## 4. Hoạt hình ngôn tình đô thị trưởng thành · `2D_mature_urban_romance`

**Chất liệu và tạo hình**: Tỷ lệ nhân vật trưởng thành, tô màu cel-animation, nét mảnh rõ ràng và ánh sáng-bóng đổ kịch tính tông trầm (low-key). Gương mặt tinh tế và lớp lang chất liệu trang phục phục vụ cho kịch tính quan hệ đô thị, biểu cảm thể hiện qua biến đổi nhỏ của ánh mắt, khóe miệng, đường chân mày, không mặc định theo kiểu chibi hay hài hước phóng đại.

**Bảng màu**: Xanh nhạt `#B8D4E3`, xanh xám `#7A8B99`, màu mực `#1A1A2E`, bạc `#C0C7CE` làm nền lạnh; hồng phấn sữa `#F2D7D5`, hổ phách `#C9A96E`, trắng ngà làm điểm ấm cảm xúc. Độ bão hòa trung bình-thấp, tương phản sáng tối khá mạnh, vùng tối vẫn có tầng bậc.

| Tình huống | Xử lý ánh sáng và màu sắc |
|---|---|
| Rung động, thân mật | Ánh sáng tạt ngang/viền sáng ấm dịu nhẹ giữa nền lạnh, chú trọng ánh nhìn và phản ứng khuôn mặt |
| Công sở, kiềm chế | Ánh sáng cửa sổ và chất liệu xanh xám/bạc, phân tách rõ nhân vật và không gian kính |
| Đối đầu, nhẫn nhịn | Ánh sáng tạt ngang gắt, bóng đổ khá sâu, biến đổi căng thẳng ở đường môi hoặc ánh mắt |
| Hòa giải, hồi ức | Tăng dần sắc hổ phách và hồng, giữ nguyên tính liên tục màu sắc vốn có |

**Chất liệu và tài sản**: Áo vest, sơ mi, áo khoác măng tô, váy thể hiện nếp gấp và sự khác biệt chất liệu đúng với đường cắt may; kính, nội thất gỗ, kim loại thể hiện bằng kỹ thuật vẽ 2D, tránh nhét từ vựng chất liệu nhiếp ảnh/PBR chỉ để đòi “chi tiết cực hạn”.

**Không gian và chuyển động**: Trước cửa sổ căn hộ, vách ngăn văn phòng, quán cà phê, đường phố đêm mưa; khung cửa và hình ảnh phản chiếu tạo ra khoảng cách quan hệ. Đẩy máy chậm, phản ứng tĩnh, lệch pha ánh nhìn phù hợp cho đối thoại tinh tế, chuyển động nhẹ của tà áo và rèm cửa bổ trợ cảm xúc.

**Từ neo khẳng định**: `Hoạt hình ngôn tình đô thị trưởng thành, tô màu cel-animation, đường nét rõ ràng, bố cục điện ảnh, ánh sáng bóng đổ kịch tính tông trầm, nền lạnh điểm ấm, vi biểu cảm tiết chế`.

**Cần tránh**: Ảnh người thật, chất cảm nhựa 3D, huỳnh quang mất kiểm soát, khuôn mặt trẻ hóa quá mức, bịa đặt bối cảnh cổ đại. Máy tính, điện thoại hiện đại v.v. tồn tại theo kịch bản, không dùng lại các mục cấm tự mâu thuẫn với bối cảnh hiện đại từ mẫu cũ.

## 5. Kết xuất hoạt hình 3D · `3D_anime_render`

**Chất liệu và tạo hình**: 3D cách điệu có khối tích không gian chân thực, giữ lại đường bao rõ nét kiểu cel-animation, chất liệu chi tiết cao nhưng đã qua thiết kế thẩm mỹ. Cảm giác đời sống đô thị ấm áp song hành cùng tạo hình hoạt hình lập thể; tỷ lệ nhân vật lấy theo thiết kế đã xác nhận làm chuẩn, không thể vừa yêu cầu “tỷ lệ cách điệu” vừa “tuyệt đối cấm tỷ lệ hoạt hình”.

**Bảng màu**: Cam ấm `#F5A673`, xanh bầu trời `#87AEC9`, hồng `#F4D5D5`, bạc hà `#9DC2A5`, hổ phách và trắng ngà. Tươi sáng nhưng không chói huỳnh quang, chuyển tiếp sáng tối mềm mại, đường bao vẫn rõ nét.

| Tình huống | Xử lý ánh sáng và màu sắc |
|---|---|
| Sáng sớm, đời thường | Ánh sáng tự nhiên dịu nhẹ, vàng ấm/trắng ngà phối ánh sáng bầu trời lạnh |
| Quán cà phê, ở nhà | Ánh sáng tạt ngang ấm áp, vải vóc và bề mặt gỗ giữ tầng bậc lập thể |
| Công việc, trường học | Ánh sáng đỉnh trung tính và ánh sáng bù môi trường, tránh toàn cảnh quá ấm |
| Hoàng hôn, cảnh đêm | Ánh sáng viền hổ phách, điểm cục bộ hồng cam; đêm đèn ấm đối chiếu với không gian xanh |

**Chất liệu và tài sản**: Trang phục có nếp gấp đáng tin cậy, kim loại có highlight cách điệu, đồ ăn có bề mặt mọng ấm; da không làm lỗ chân lông cấp độ ảnh chụp hay bóng loáng như tượng sáp. Độ chính xác mô hình tập trung vào mặt, tay, mép trang phục và đường nét đạo cụ.

**Không gian và chuyển động**: Cửa ra vào cửa sổ, hành lang, cầu thang tạo chiều sâu lập thể; mây, đèn xe, rèm cửa có thể lay động nhẹ. Động tác tự nhiên mượt mà, trọng tâm hợp lý, di chuyển máy quay có lộ trình không gian, không áp nhịp giật cục kiểu stop-motion đất sét.

**Từ neo khẳng định**: `Kết xuất hoạt hình 3D, chất cảm cel-animation, đường bao rõ nét, chất liệu cách điệu chi tiết cao, ánh sáng điện ảnh tông ấm dịu nhẹ, không gian lập thể`.

**Cần tránh**: Ảnh tả thực, nhựa rẻ tiền, đa giác thấp (low-poly), bóng đổ đen chết, phẳng hoàn toàn; không dùng thuật ngữ chất liệu đè lên mô tả nhận diện nhân vật.

## 6. Quốc phong 3D · `3D_chinese_traditional`

**Chất liệu và tạo hình**: Dựng hình 3D độ chính xác cao, chất liệu PBR đáng tin cậy, bóng tiếp xúc (contact shadow) và chiều sâu không gian; kiểu dáng truyền thống phương Đông là bộ khung. Khí chất cổ điển đến từ cấu trúc, chế tác thủ công và ánh sáng, chứ không phải lấy tranh minh họa 2D gắn thêm độ sâu trường ảnh.

**Bảng màu**: Trắng ánh trăng `#E0E8F0`, xanh lục lam `#4A8C7E`, đỏ son `#B22222`, xanh chàm `#3B4B7C`, vàng kim `#D4AF37`, màu mực. Tổng thể độ bão hòa trung bình, đỏ vàng có thể lộng lẫy nhưng không được lấn át nhân vật và cấu trúc bối cảnh.

| Tình huống | Xử lý ánh sáng và màu sắc |
|---|---|
| Cung điện, lễ hội | Đỏ vàng và trắng ánh trăng, ánh sáng cửa sổ và ánh lửa phân tầng, highlight kim loại không bị cháy sáng |
| Núi rừng, tĩnh mịch | Xanh lục lam/trắng ánh trăng, tia sáng khối (volumetric light) mỏng nhẹ, phân biệt chất liệu cận cảnh và không khí viễn cảnh |
| Trong nhà ấm áp | Ánh sáng ấm yên chi/vàng kim cục bộ, gỗ, lụa, ngọc mỗi thứ có độ phản quang riêng |
| Đêm trăng, đe dọa | Nền lạnh xanh chàm/màu mực, một lượng nhỏ điểm ấm hoặc ánh sáng viền rõ ràng |

**Chất liệu và tài sản**: Lụa có độ bóng dệt và độ rủ; gỗ có vân và độ bóng thời gian hợp lý; kim loại có độ phản xạ và độ nhám khác nhau; ngọc bích ấm nhuận thấu quang; gốm sứ có lớp men. Chất liệu phải đa dạng, không thể đồng nhất thành nhựa. Nền thiết lập nhân vật có thể dùng xám trung tính, tránh làm biến mất đường bao của áo trắng.

**Không gian và chuyển động**: Mái đao, đấu củng, ngói, song cửa sổ có cấu tạo chuẩn xác; bình phong, màn voan tham gia cản và xuyên sáng. Tà áo, dải lụa, cây cỏ bay theo gió có nguồn gốc rõ ràng, đẩy kéo máy vững vàng hoặc quay vòng nhẹ để trình bày không gian, động tác kịch bản không bị giới hạn bởi “toàn bộ phải quay chậm”.

**Từ neo khẳng định**: `Quốc phong 3D, dựng hình độ chính xác cao, chất liệu vật lý PBR, màu sắc truyền thống Trung Hoa, kiểu dáng kiến trúc và trang phục phương Đông, ánh sáng khối, bóng tiếp xúc, chiều sâu không gian`.

**Cần tránh**: Mô hình thấp cấp (low-poly), vân bề mặt thô ráp, phản quang nhựa đồng đều, tranh minh họa phẳng, yếu tố cyberpunk hoặc kỳ ảo phương Tây vô căn cứ; ảnh người thật cũng không phải chất liệu mặc định của nhánh này.

## 7. Hoạt hình đất sét stop-motion · `3D_clay_stopmotion`

**Chất liệu và tạo hình**: Nhân vật đất sét nặn thủ công, bối cảnh thu nhỏ (miniature) và cảm giác quay từng khung hình (stop-motion). Đường nét bo tròn, vết ấn ngón tay nhỏ xíu, vết khắc dụng cụ và sự không hoàn hảo của chất liệu thuộc về phong cách, không nên coi là lỗi để làm phẳng mịn hoàn toàn.

**Bảng màu**: Kem `#F5E6D0`, đỏ đất nung `#C96E5A`, xanh bầu trời `#87AEC9`, tím nhạt `#D0C4D6`, hổ phách, bạc hà, trắng ngà. Ấm áp dịu nhẹ, màu sắc mang chất liệu của phẩm màu thủ công.

| Tình huống | Xử lý ánh sáng và màu sắc |
|---|---|
| Đời thường, trong nhà | Ánh sáng tạt ngang kiểu sân khấu dịu nhẹ, màu kem và đất nung, bóng đổ nhẹ nhưng nhìn thấy rõ |
| Thiên nhiên, kỳ ảo | Cây cối thu nhỏ và ánh sáng điểm ấm, điểm xuyết cục bộ chứ không phát sáng toàn cảnh |
| Cảnh đêm, hồi ức | Môi trường xanh nhạt với đèn ấm nhỏ, hồi ức có thể giảm bão hòa nhưng không xóa mất vân đất sét |

**Chất liệu và tài sản**: Tóc được nặn từ các bó đất sét có vết khắc, không tạo từng sợi tóc đơn lẻ cấp độ ảnh chụp. Mặt, chất liệu áo có thể giữ lại dấu vân tay nặn hình; vải vóc, gỗ, kim loại thật kích thước nhỏ có thể làm đạo cụ thu nhỏ, miễn là tỷ lệ và thế giới thủ công đồng nhất. Nền cơ bản có thể dùng màu kem ấm.

**Không gian và chuyển động**: Mặt bàn, chậu hoa, sách vở, tường gạch mang tỷ lệ mô hình thu nhỏ; độ sâu trường ảnh nông giúp nhấn mạnh mô hình tiểu cảnh, nhưng mắt, đường bao và đạo cụ then chốt của nhân vật chính bắt buộc phải rõ nét. Động tác có độ khựng nhẹ của stop-motion và cảm giác tinh chỉnh bằng tay, không thể biến hết thành 3D kỹ thuật số trơn tuột.

**Từ neo khẳng định**: `Hoạt hình đất sét stop-motion, nặn thủ công, vân đất sét rõ ràng, vết ấn ngón tay nhỏ, bối cảnh thu nhỏ, ánh sáng ấm dịu, độ sâu trường ảnh nông với chủ thể rõ nét`.

**Cần tránh**: Đồ chơi nhựa bóng láng, bề mặt kỹ thuật số quá hoàn hảo, vector phẳng, nét viền cel-animation, neon gắt, mờ nhòe toàn khung hình; cú máy quét tốc độ cao và xoay liên tục vô căn cứ tự sự sẽ phá hỏng khí chất quay thủ công.

## 8. Quốc phong Cyberpunk 3D · `3D_guofeng_cyber`

**Chất liệu và ranh giới**: 3D độ chính xác cao và chất liệu PBR, kiểu dáng Trung Hoa làm chủ thể, cấu trúc cơ năng và hiệu ứng ánh sáng công nghệ có công dụng cụ thể. Kiến thức cũ đồng thời bao gồm cả hai ngữ cảnh thiên về truyền thống và cyberpunk rõ ràng: khi không có manh mối công nghệ thì đừng tự ý lắp chi giả máy móc cho nhân vật hay treo đèn neon lên kiến trúc.

**Bảng màu**: Nền truyền thống như trắng ánh trăng, xanh lục lam, xanh chàm; đỏ son/vàng kim làm tầng nghi lễ; ánh sáng xanh lam lơ hoặc hồng tím làm điểm nhấn có kiểm soát. Trước tiên xác định màu chủ đạo của vật thể truyền thống, sau đó mới xác định màu sắc và độ sáng của linh kiện công nghệ; tránh để cả bức ảnh chỉ còn lại ánh sáng loang xanh tím.

| Tình huống | Cách kết hợp cấu trúc truyền thống và tầng công nghệ |
|---|---|
| Cung điện, nghi lễ | Cột kèo đỏ son kết hợp chi tiết kim loại/hologram cục bộ, bản thân cấu trúc vẫn nhận diện được |
| Vườn cảnh, nơi ở | Song cửa sổ, bình phong, chất liệu gỗ/ngọc mang theo thiết bị cảm biến hoặc máy chiếu nhỏ |
| Thương mại đô thị, giao thông | Vách kính Tân Trung Hoa, kết cấu kim loại kiểu mộng gỗ, sân ga và biển chỉ dẫn mang hình học Trung Hoa |
| Chợ đêm mưa, huyền nghi | Đường nét phố hẻm và biển hiệu Trung Hoa, dải đèn có kiểm soát phản chiếu trên mặt đường ướt, vùng tối giữ chất liệu thật |

**Chất liệu và tài sản**: Lụa có thể dệt xen mạch dẫn mảnh mịn, ngọc kết hợp titan, đồng thau kết hợp khớp cơ khí, mũ mão truyền thống kết hợp linh kiện chức năng nhỏ. Mỗi thiết kế bắt buộc phải giải thích vật mang, cách kết nối và công dụng; không được dán nổi những ký hiệu phát sáng không liên quan. Ở các góc độ khác nhau phải giữ liên tục cổng kết nối, vị trí phát sáng và tầng lớp trang phục.

**Mẫu nhận diện nhân vật**: `[Độ tuổi/thân phận], [hai hoặc ba đặc trưng khuôn mặt và đường chân tóc giúp phân biệt lẫn nhau], [khí chất nhân vật], [tư thế hình thể và kiểu dáng trang phục], 3D độ chính xác cao, biểu cảm trung tính, khuôn mặt rõ nét`. Tệp nhân vật cơ bản cũ chỉ cung cấp hạt giống đặc tả khuôn mặt; quy trình này bổ sung đầy đủ tư liệu nhận diện khuôn mặt cùng toàn thân chính diện/nghiêng/lưng, không nhầm lẫn ảnh đặc tả là tài sản nhân vật hoàn chỉnh.

**Ngoại lệ tư liệu bối cảnh**: Bối cảnh cơ bản và biến thể áp dụng thiết lập 4 hướng 2×2 cùng một tâm điểm: trên-trái phía trước, trên-phải bên phải, dưới-trái phía sau, dưới-phải bên trái. Bốn hướng dùng chung độ cao điểm nhìn, vị trí trong thế giới của kiến trúc và thiết bị, khung giờ thời tiết và nguồn sáng, bản biến thể kế thừa bố cục ảnh gốc; phương pháp và mẫu cụ thể xem tại [Thiết lập bốn hướng bối cảnh](assetDesign.md#thiet-lap-bon-huong-boi-canh-quoc-phong-cyberpunk). Đầu ra phân cảnh là khung hình đơn, không thể kế thừa bố cục bốn ô của ảnh thiết lập vào phim thành phẩm.

**Không gian và chuyển động**: Mái đao cong, cửa hoa, tạo hình sơn thủy cùng tồn tại với hình chiếu chức năng; có thao tác trước rồi mới có phản hồi thiết bị. Tay áo và linh kiện cơ khí đều có trọng lượng riêng, chuyển động máy quay vững vàng và biến đổi công nghệ phục vụ hành động, không rung lắc ngẫu nhiên, nhiễu glitch chớp màn hình hay phụt sáng.

**Từ neo khẳng định**: `Quốc phong Cyberpunk 3D, dựng hình độ chính xác cao, chất liệu PBR, lấy kiểu dáng Trung Hoa làm cốt lõi, kết hợp chất liệu truyền thống và cấu trúc cơ năng, tự phát sáng có kiểm soát, thống nhất màu nền truyền thống và điểm nhấn công nghệ`. Ngữ cảnh thuần truyền thống thì bỏ mô tả cyberpunk và phát sáng.

**Cần tránh**: Thành phố cyberpunk chung chung không có cấu trúc Trung Hoa, neon phủ kín màn hình, cháy sáng tràn viền che lấp chất liệu, phụ kiện bay lơ lửng, hiệu ứng năng lượng vô nhân quả. Tệp `prefix.md` cũ chỉ ghi “không cần bất kỳ tiền tố nào”, nên quy ước khả thi ở đây đến từ quy tắc mỹ thuật và đạo diễn cùng thư mục, chứ không phải tự bịa ra một tiền tố cũ.

## 9. Cổ trang người thật · `realpeople_ancient_chinese`

**Chất liệu và tạo hình**: Nhiếp ảnh điện ảnh người thật trong thế giới Trung Hoa cổ điển. Vân da tự nhiên, sợi tóc thật và trọng lực vải vóc thật, trang phục và kiến trúc tuân thủ thời đại hoặc thiết lập hư cấu đã xác nhận; mô tả bằng chất liệu và nguồn sáng có thể quay chụp được, tránh thuật ngữ engine 3D.

**Bảng màu và ánh sáng-bóng đổ**: Trắng ánh trăng, xanh chàm, màu mực, xám bạc tạo nền cổ điển, hổ phách/vàng/yên chi tăng nhiệt nhẹ. Dải nhiệt độ màu đưa ra trong tệp tiền tố và tệp đạo diễn cũ không hoàn toàn khớp nhau, nên không cố định một con số áp cho mọi cảnh; cụ thể lấy nguồn và hiệu quả của ánh sáng trời, ánh trăng, ánh sáng cửa sổ, ánh nến làm chuẩn.

| Tình huống | Xử lý ánh sáng và màu sắc |
|---|---|
| Sân vườn, ban ngày | Ánh sáng trời khuếch tán tự nhiên, tầng lớp giữa nhân vật và kiến trúc gỗ đá rõ ràng |
| Phòng riêng, ấm áp | Chiếu sáng tạt ngang từ nến ấm/cửa sổ, lụa và da không bị bóng loáng quá mức |
| Đêm trăng, một mình | Môi trường xanh chàm và viền trắng bạc, đèn ấm cục bộ, vùng tối vẫn còn đường nét |
| Nghi lễ, đối đầu | Chia mảng sáng tối qua bình phong hoặc song cửa sổ, tương phản khá mạnh và ánh nhìn rõ ràng |

**Chất liệu và tài sản**: Độ rủ và thớ dệt của lụa, gai, cotton khác nhau; độ phản quang của kim loại, ngọc, gốm sứ khác nhau; sau khi trang điểm vẫn giữ kết cấu da, không cà mặt mịn thành da silicon. Tuổi tác và dấu vết sử dụng do trải nghiệm của nhân vật và vật thể quyết định, không làm cũ đồng loạt.

**Không gian và chuyển động**: Rèm trướng, vòm cửa, hành lang, cây cỏ sân vườn tạo khung viền và chiều sâu. Tà tay áo, sợi tóc, giọt mưa có nguồn gốc vật lý; cảnh văn động tác hàm súc, cảnh võ tốc độ theo kịch bản, việc chọn góc máy giúp khán giả nhìn rõ động tác và quan hệ.

**Từ neo khẳng định**: `Nhiếp ảnh điện ảnh cổ trang người thật, chi tiết da tự nhiên, vải vóc và chất liệu thật, hướng nguồn sáng rõ ràng, không gian cổ điển phương Đông, chủ thể rõ nét, bố cục điện ảnh`.

**Cần tránh**: Da nhựa, cà mịn quá đà, nhân vật game 3D, anime 2D, vật dụng hiện đại trái thiết lập, cháy sáng mất kiểm soát và bộ lọc màu nặng nề. Ảnh thiết lập tài sản có thể đặt chính giữa, dùng ánh sáng dịu studio, không áp dụng quy tắc “cấm tuyệt đối đặt chính giữa hay ánh sáng studio” từ mẫu phân cảnh.

## 10. Điện ảnh đô thị người thật · `realpeople_modern_city`

**Chất liệu và nhân vật**: Phim điện ảnh đô thị Trung Quốc đương đại mang phong cách tiết chế, quan sát thực tế. Vẻ mộc mạc đời thường, dáng đứng bất đối xứng tự nhiên, vi biểu cảm và trọng tâm cơ thể quan trọng hơn tư thế người mẫu hoàn hảo. Giữ lại lỗ chân lông, nếp nhăn mảnh, nốt ruồi nhỏ, tóc con, vết nhàu quần áo đã mặc; đây là manh mối nhận diện, không thể vì “HD” mà xóa sạch hết.

**Nguồn sáng đi trước**: Màu sắc đến từ ánh nắng ban ngày thật và đèn chiếu sáng thực tế. Xám sương, trắng đô thị, xanh navy là nền phổ biến; nắng sớm, nắng chiều, đèn bàn, đèn đường có thể ấm; ánh sáng trời, đèn huỳnh quang, màn hình có thể lạnh. Trước tiên nói rõ nguồn sáng chính đến từ đâu, rồi mới viết phản xạ và ánh sáng bù, không áp bộ lọc xanh-cam (teal & orange) hay màu trà lên toàn cảnh.

| Tình huống | Công thức nguồn sáng khả thi |
|---|---|
| Văn phòng ban ngày, đời sống thư thả | Ánh sáng cửa sổ diện rộng được làm dịu qua rèm, màn hình hoặc đèn trong phòng chỉ làm sáng bù cục bộ |
| Gia đình ấm áp, hơi thở đời thường | Ánh sáng ấm từ đèn bàn/đèn treo/đèn đường chủ đạo, ánh sáng trắng lạnh của cửa hàng có thể đối trọng cục bộ |
| Đêm mưa một mình | Môi trường ánh sáng trời lạnh, đèn đường ấm tạo bóng phản chiếu trên mặt đường ướt, vệt mưa trên kính tán xạ điểm sáng |
| Huyền nghi, yếu lòng đêm khuya | Một nguồn sáng gắt một bên rõ ràng hoặc một ngọn đèn nhỏ, vùng tối giữ lại hình khối và chi tiết mờ nhạt |
| Hoàng hôn chuyển đêm | Nắng chiều tắt dần, bầu trời xanh tím và ánh đèn ấm mới bật cùng tồn tại, việc bật tắt đèn có logic thời gian |

**Ngữ pháp nhiếp ảnh**: 24–28mm có thể nhấn mạnh sự bao bọc của không gian, 35mm hợp để người và môi trường hòa làm một, 50mm hợp với cái nhìn khách quan, 85mm có thể nén hậu cảnh và tập trung cảm xúc, ống kính tiêu cự dài thể hiện khoảng cách quan sát từ xa; đây là gợi ý góc nhìn, không phải thông số bắt buộc phải có của mô hình hiện tại. Cho phép hơi thở cầm tay (handheld) nhẹ, bám theo bằng gimbal, quan sát cố định và chuyển nét (rack focus).

**Khác biệt tài sản**: Nhân vật là bộ ảnh ghi lại khuôn mặt và toàn thân chính diện/nghiêng/lưng trong cùng một buổi chụp studio, dáng đứng tự nhiên và nhất quán. Bối cảnh là một bức ảnh đơn chụp không gian không người, giữ lại vết mòn mặt sàn, dấu vân tay trên kính cửa sổ, nửa ly nước hay chiếc ghế đặt lệch mang dấu vết sinh hoạt. Đạo cụ là một bức ảnh tĩnh vật đơn, có mặt bàn thật hoặc phông giấy xám, bóng đổ tự nhiên có hướng rõ ràng; không mặc định trình diễn dựng hình lưới bốn ô.

**Chất liệu và môi trường**: Nếp nhăn nhỏ của vải cotton, độ bạc màu của jean, nếp gấp da thuộc, vết xước mảnh trên kim loại, vết ố nước trên bê tông, phản chiếu kính thể hiện sự sử dụng thực tế. Tính nhận diện địa phương thể hiện qua kiến trúc, đường phố, cây xanh, kiểu dáng vật dụng và biển hiệu tiếng địa phương cần thiết; không thể bắt mọi đạo cụ đều phải tự dưng hiện ra thương hiệu hay chữ dài chính xác. Khi kịch bản yêu cầu đồ mới mua thì cho phép trạng thái mới tinh.

**Chuyển động và hạt phim**: Từ dồn trọng tâm về trước đến đứng dậy, từ cầm cốc đến chạm bàn rồi buông ngón tay, phải viết rõ nhân quả động tác; gió lay rèm cửa, ánh đèn xe quét qua đều có nguồn gốc. Có thể giữ lại hạt phim điện ảnh mịn vừa phải và độ nhòe chuyển động tự nhiên của video, chủ thể vẫn nhận diện được, không được để mẫu “không nhiễu/không hạt” chung chung xóa mất.

**Từ neo khẳng định**: `Nhiếp ảnh điện ảnh đô thị người thật, đô thị Trung Quốc đương đại, ánh sáng tự nhiên và đèn bối cảnh thực tế, vân da thật, nếp gấp sử dụng quần áo, dấu vết sinh hoạt, vi biểu cảm tiết chế`. Bổ sung theo từng shot `handheld camera breathing`, `film grain texture` hoặc `smooth camera movement`, không chồng tất cả cùng lúc.

**Cần tránh**: CG/PBR/engine game, mặt giả nhựa, cà da mất lỗ chân lông, căn hộ mẫu mới tinh vô căn cứ, dáng đi catwalk người mẫu, neon tràn lan và bộ lọc rẻ tiền. Không được gộp nhánh này thành phong cách tả thực ngọt sủng trau chuốt bên dưới.

## 11. Tả thực ngọt sủng đô thị · `realpeople_urban_modern`

**Chất liệu và tạo hình**: Nhiếp ảnh tả thực người thật, đời sống ấm áp, biểu đạt quan hệ trực diện, tạo hình hiện đại tương đối trau chuốt và tương phản sáng tối mạnh. Giữ lại chi tiết da và chất liệu, hướng tới “chân thực nhưng đẹp mắt”; tách biệt khỏi cảm giác quan sát, ngẫu phát và đời thường thô mộc của nhánh trên.

**Bảng màu**: Trắng gạo `#F5F0E8`, xám sang trọng `#8A8A8A`, xanh lạnh `#5E7485` làm nền đô thị; hồng kem `#F4D7D5`, hổ phách `#C9A96E` dùng cho tâm điểm thân mật; bạc `#C0C7CE` và xám be dùng cho chất liệu hiện đại. Độ bão hòa trung bình-thấp, tương phản mạnh, nền lạnh điểm ấm, chứ không phải phong cách nhẹ nhàng tương phản thấp suốt từ đầu đến cuối.

| Tình huống | Xử lý ánh sáng và màu sắc |
|---|---|
| Lần đầu gặp gỡ, đời thường | Nền trắng gạo/xám, ánh sáng ấm cục bộ, chủ thể và hậu cảnh có phân tách sáng tối |
| Công việc, xung đột | Xám/xanh lạnh, ánh sáng môi trường trắng lạnh cùng bóng đổ sâu hơn, giữ chi tiết khuôn mặt |
| Rung động, hẹn hò | Ánh sáng tạt ngang ấm rọi vào tâm điểm quan hệ nhân vật, điểm xuyết hồng kem/hổ phách |
| Hòa giải, dạo đêm | Lạnh trước ấm sau; ánh sáng cửa sổ đêm hoặc điểm ấm đèn đường cùng tồn tại với nền lạnh |

**Chất liệu và tài sản**: Đường cắt may áo vest, chất vải sơ mi, phản chiếu kính, thiết bị kim loại, nội thất gỗ đều phải rõ ràng đáng tin cậy. Từng lớp tóc rõ nét nhưng không giả như tóc đội; màu da và tỷ lệ nhân vật vẫn do nhân vật cụ thể quyết định. Phụ kiện giúp tăng độ nhận diện, nhưng không thêm bớt tùy tiện theo từng shot.

**Không gian và chuyển động**: Căn hộ, văn phòng, quán cà phê, tàu điện ngầm, thang máy, hành lang thể hiện sự di chuyển đi làm và khoảng dừng; khung cửa sổ, kính và vòm cửa thể hiện khoảng cách nhân vật. Đẩy máy chậm dịu dàng, bám theo và shot phản ứng giúp củng cố quan hệ, động tác then chốt và hướng nhìn phải cụ thể hóa.

**Từ neo khẳng định**: `Nhiếp ảnh tả thực người thật đô thị hiện đại, độ tương phản mạnh, chi tiết da và vải vóc rõ nét, cắt may hiện đại, chất liệu thật, nền lạnh điểm ấm, biểu đạt quan hệ ấm áp`.

**Cần tránh**: Chất liệu hoạt hình/CG, cà mịn quá đà, làm mờ dịu tương phản thấp phủ lên mọi thứ, ô nhiễm neon gắt, trang phục kiến trúc cổ đại vô căn cứ. Cho phép biển đèn thành phố phục vụ kịch bản; không được chép nguyên xi câu tự mâu thuẫn trong tài liệu cũ khi vừa đưa phương án cảnh đêm neon lại vừa cấm mọi màu sắc hiện đại.

## Hiện thực hóa phong cách vào tài sản và phân cảnh

1. Chọn chất liệu thể hiện và quy tắc thị giác chính từ các nhánh trên; phong cách pha trộn phải nêu rõ đâu là chủ thể, pha trộn ở những chiều nào, và đưa thành đề xuất chờ xác nhận, không âm thầm tự ý trộn lẫn.
2. Ghi lại bảng màu cụ thể, ranh giới tạo hình nhân vật, nguồn sáng bối cảnh và biểu đạt chất liệu vào canvas tài sản; viết rõ “áp dụng quy tắc nào, điều chỉnh mục nào theo thiết lập phim này”, không thể chỉ ghi mỗi tên phong cách.
3. Prompt của mỗi tài sản chỉ lấy các quy tắc liên quan đến loại tài sản đó. Ảnh thiết lập nhân vật không nhồi nhét cả bộ từ vựng không gian đô thị; tài sản bối cảnh không trộn lẫn nhân vật; đạo cụ không trộn lẫn bàn tay diễn viên.
4. Phân cảnh kế thừa khuôn mặt, trang phục, không gian và ánh sáng-màu sắc cơ bản của tài sản đã xác nhận, chỉ điều chỉnh cỡ cảnh, góc máy, động tác và biểu cảm theo từng shot. Biến đổi màu sắc cảm xúc mà đạo diễn cần phải giải thích phân cảnh kích hoạt và tính liên tục.
5. Kiểm tra từ khẳng định và phủ định có xung đột không, tư liệu có bị lệch chất liệu không, chi tiết có che lấp đặc trưng nhận diện không; phải đọc lại hình ảnh thực tế rồi mới đánh giá phong cách đã thành hình, viết trong prompt không có nghĩa là kết quả tạo sinh đã làm được.
