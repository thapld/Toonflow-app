# Thiết kế tài sản

Trần giới hạn độ nhất quán của video do tài sản quyết định, không phải do prompt quyết định. Tài liệu này quy định: **những thứ nào đáng làm thành tài sản, cách suy diễn thiết kế từ kịch bản, cách thiết kế bảng tài sản, cách phân công tài liệu tham chiếu, cách kiểm thử và cách chỉnh sửa**.

Tài sản chỉ quản lý màu bản thể và bề mặt: màu sắc cố hữu cùng kết cấu bề mặt của quần áo, lông tóc, tường vách, đạo cụ; ánh sáng chiếu vào và chỉnh màu trong từng cảnh quay không thuộc về tài sản.

Các trường hợp không cần đọc tài liệu này: tài sản hiện có đã đủ dùng để tái sử dụng trực tiếp; cảnh đơn lẻ, không dùng tham chiếu, không cần nhất quán xuyên cảnh; tạo video thuần từ văn bản. Phương pháp này không yêu cầu viết thêm tiểu sử nhân vật, sách concept, cũng không vẽ những góc nhìn không bao giờ dùng tới.

## 1. Nhận diện: Những gì cần làm thành tài sản

**Phải thỏa mãn đồng thời cả ba điều kiện mới làm**: thực sự xuất hiện trong khung hình, tham gia vào hành động hữu hình, và cần tái sử dụng hoặc dẫn chiếu riêng.

Không lập tài sản riêng cho: người hoặc vật chỉ được nhắc đến trong lời thoại; vật trang trí ngẫu nhiên, người qua đường làm nền; nhân vật thuần giọng nói (chỉ giữ bản sắc giọng nói, không làm chân dung); biểu cảm thoáng qua, động tác xoay người, cận cảnh cục bộ.

- **Đạo cụ chủ chốt do công năng quyết định, không do động tác quyết định.** Một chiếc cốc được nhấc lên không tự động trở thành tài sản; chỉ khi kịch bản dựa vào nó để truyền thông tin, kích hoạt sự kiện hoặc hoàn thành tương tác then chốt, và phía sau còn tái sử dụng tiếp, mới làm.
- **Khi nào tạo biến thể**: thay trang phục, vết thương kéo dài, bẩn/hư hại rõ rệt, biến đổi cơ thể, thất lạc vật dụng gắn liền — chỉ những gì ảnh hưởng tới việc nhận diện về sau mới lập biến thể. Ghi theo dòng kịch bản dạng "Trạng thái gốc → Sự kiện kích hoạt → Trạng thái mới → Khoảng thời gian duy trì". Cảm xúc nhất thời không lập biến thể.
- **Khi nào lập riêng địa điểm**: cùng một địa điểm dùng nhiều lần, khung hình lấy cận hơn, hoặc nhân vật di chuyển qua lại giữa các khu vực thì chỉ cần một bản gốc không gian kèm các tiểu khu vực; chỉ khi thực sự xảy ra hư hại, xê dịch bài trí hoặc thay đổi thời tiết mới ghi thêm trạng thái. Không gộp gượng ép chỉ vì nằm cùng một tòa nhà, cũng không làm lại từ đầu chỉ vì đổi góc máy.
- **Phân cấp quần chúng**: một nhân vật vô danh, một nhóm nhỏ có số lượng xác định, hay một đám đông số lượng lớn. Ghi tách bạch giữa số người trong kịch bản và số mẫu thiết kế.
- **Nhân vật một tập**: người chỉ xuất hiện trong một tập, có mặt có diễn, không đưa vào kho tài sản chính. Nếu xuất hiện từ hai đoạn trở lên, làm một ảnh tham chiếu riêng cho tập đó (đặt tên kèm số tập, ví dụ "KhachHang-Tap1") để bảo đảm các đoạn này dùng cùng một khuôn mặt; nếu chỉ xuất hiện trong một đoạn duy nhất thì không làm ảnh, chỉ mô tả rõ ngoại hình bằng chữ trong prompt. Số đoạn xuất hiện phải đợi chia đoạn xong mới đếm: nếu lập bảng tài sản trước khi chia đoạn, nhân vật một tập tạm ghi "Chờ xác định sau khi chia đoạn", sau khi chia đoạn xong phải quay lại bảng tài sản sửa thành số đoạn thực tế, không để lại chữ "chờ xác định". Người còn xuất hiện ở các tập sau không tính là nhân vật một tập, phải làm theo quy chuẩn nhân vật thường trực.
- **Các dãy số xuất hiện trong khung hình**: số điện thoại, biển số xe, số nhà, số tòa nhà, mã đơn hàng khi lọt vào khung hình phải dùng thống nhất một cách viết xuyên suốt kịch bản, bảng tài sản và prompt; viết bằng chữ và viết bằng chữ số Ả Rập cũng tính là hai cách viết khác nhau ("bốn linh ba" và "403"), chỉ được chọn một.
- **Nhân vật giọng nói**: nhân vật chỉ xuất hiện bằng giọng ngoài hình hoặc lời dẫn chuyện thì giữ lại bản sắc giọng nói, xuất xứ lời thoại và mô tả chất giọng (độ tuổi và chất giọng vùng miền, cao độ và âm sắc, tốc độ và cách nói, giọng biến đổi thế nào theo cảm xúc). Có lời thoại không đồng nghĩa bắt buộc phải có mẫu âm sắc ngoài: khi mô hình hỗ trợ giọng nói gốc, chỉ cần dùng mô tả chất giọng bằng chữ đã xác nhận là đủ.

## 2. Kiểm kê và Bảng tài sản

Khi kiểm kê cần làm luôn bốn việc: gộp các tên gọi khác nhau của cùng một danh tính; ghi rõ xuất xứ (cảnh, sự kiện, đoạn) và phạm vi áp dụng; đánh dấu phần nào có sẵn trong nguyên tác, phần nào là đề xuất bổ sung; đánh dấu ảnh cũ nào sẵn có dùng được. Ảnh cũ chân thực, đọc rõ và đủ dùng thì tái sử dụng trực tiếp, không làm lại chỉ để đồng bộ bố cục. Tuyệt đối không chỉ chuẩn bị xong cho đoạn đầu tiên rồi báo toàn bộ phim đã đủ tài sản.

Bảng tài sản có thể gộp vào tài liệu sản xuất hiện hành, mỗi mục giữ tối thiểu:

| Trường | Nội dung |
|---|---|
| Định danh & Tên gọi | ID ổn định, tên gọi |
| Loại & Trạng thái | Nhân vật / Bối cảnh / Đạo cụ; bản gốc hoặc biến thể |
| Xuất xứ & Phạm vi | Cảnh, sự kiện, đoạn, hoặc mục đích thiết kế được chỉ định |
| Điểm neo & Hạng mục giữ nguyên | Điểm neo ngoại hình hoặc cấu trúc; phần bắt buộc giữ nguyên, phần được phép thay đổi |
| Tệp hiện có | Vị trí thực tế; thiếu thì ghi thiếu |
| Xử lý đợt này | Tái sử dụng / Bổ sung ảnh / Tạo biến thể |
| Trạng thái | Chờ thiết kế / Chờ tạo sinh / Chờ nghiệm thu / Đã chọn dùng |

Mỗi mục thiết kế nén thành một câu: **danh tính đối tượng, điểm neo nhận diện, quan hệ cấu trúc, trạng thái hiện tại, phần được phép thay đổi**. Quá trình suy diễn giữ lại trong mục tài sản, không nhồi nguyên đoạn vào prompt tạo sinh.

## 3. Thiết kế: Suy diễn từ sự thật kịch bản

Điểm bắt đầu không phải là "điền cho kín các trường ngoại hình của mọi người", mà là **khán giả cần nhận ra điều gì và nhân vật thực sự phải làm gì**. Đi theo ba tầng:

| Tầng | Tìm từ tài liệu | Cách dùng |
|---|---|---|
| Sự thật | Tuổi tác, ngoại hình, trang phục, đồ vật, vết thương, không gian, sự kiện đã viết rõ | Kế thừa trực tiếp, giữ lại xuất xứ |
| Ràng buộc | Thời đại, vùng miền, phương tiện thể hiện, quan hệ thân phận, cách thức hành động, giới hạn năng lực | Loại bỏ phương án bất tương thích, không bịa thêm trải nghiệm mới |
| Đề xuất | Đường nét, cấu trúc, phối màu, chất liệu bắt buộc phải bổ sung để nhận diện, hành động hoặc sản xuất | Ghi rõ là đề xuất kèm lý do, không thêm năng lực, bí mật hay manh mối cốt truyện mới |

Mỗi mục thiết kế giữ lại một câu căn cứ ("Vạt áo ngắn: thuận tiện cho cảnh leo trèo đã viết trong kịch bản, đề xuất").

### Nhân vật

Trước tiên nói rõ bằng một câu vai trò chức năng của nhân vật trong cảnh hiện tại ("chịu trách nhiệm dẫn đường nhưng nhất quyết không giao chìa khóa"), không dùng "người tốt / kẻ xấu" để quyết định ngoại hình. Sau đó suy diễn theo thứ tự, bước sau phải giải thích được cho bước trước:

1. **Nhu cầu hành vi**: phải chạy, leo, trốn, ngồi lâu hay thao tác tinh vi; vạt áo, tay áo, giày dép và vị trí mang đồ có chịu tải được không
2. **Nhận diện từ xa**: tỷ lệ, hình khối bóng dáng (silhouette), kiểu tóc hoặc đặc điểm phần đầu có nhận ra ở các cỡ cảnh thường dùng không
3. **Nhận diện từ gần**: một lượng nhỏ đặc điểm ổn định trên khuôn mặt, bề mặt da hoặc lông tóc; không dựa vào việc chất đống trang sức và vết sẹo để tạo thân phận
4. **Thân phận & Môi trường**: lớp lang trang phục, kỹ thuật may, dấu vết sử dụng có khớp với thời đại, lối sống và môi trường bản địa không
5. **Quan hệ đồng khung**: những người hay đứng chung khung hình đặt cạnh nhau thì đường nét, khối lượng, độ sáng và mảng màu có bị lẫn vào nhau không
6. **Tương thích chất liệu thể hiện**: 2D giữ đường nét và mảng màu; 3D nhấn mạnh khối tích và khác biệt chất liệu; người thật xét độ thuyết phục của đường cắt may và cách mang mặc

Thông thường chỉ cần cải thiện yếu tố ảnh hưởng mạnh nhất tới khả năng nhận diện trước, không cần cùng lúc phóng to đường nét, đẩy độ bão hòa và gắn thêm phụ kiện. Tính cách chỉ ràng buộc lựa chọn, không đồng nhất với đặc điểm hình thể: người cẩn trọng không nhất thiết phải gầy gò, kẻ cứng rắn không nhất thiết phải mặt vuông. Sự căng thẳng tức thời, ánh nhìn giận dữ hay dáng khom lưng tại hiện trường thuộc về diễn xuất trên ống kính, không đưa vào tài sản.

- **Xuất hiện 3 giây đọc ngay ra thân phận**: nhân vật chính của phim ngắn nhiều tập và phim truyện tranh nhiều tập phải khiến người xem nhận ra hoàn cảnh và thân phận ngay trong 3 giây đầu xuất hiện nhờ dáng vóc bóng hình, cảm giác tầng lớp của trang phục, dấu vết nghề nghiệp hoặc một phụ kiện đặc trưng — không dựa vào dòng chữ chú thích giải thích.
- **Phân tầng tương phản trong–ngoài theo trạng thái**: khi nhân vật có "thân phận công khai vs quân bài tẩy ẩn giấu" hoặc sự tương phản trong–ngoài, bảng thường ngày chỉ vẽ ngoại hình của thân phận công khai, tối đa chừa một chi tiết phục bút không cướp điểm nhìn (vết chai cũ ở đốt ngón tay, nếp hằn ở cổ tay áo, món đồ cũ lệch tầng lớp); tạo hình sau khi lật bài tẩy phải lập biến thể riêng, không chồng cả hai tầng thân phận lên cùng một bảng thường ngày.
- **Phim truyện tranh tách màu chủ đạo, không đưa hiệu ứng vào bảng thường ngày**: phim truyện tranh/hoạt hình cách điệu phụ thuộc rất lớn vào màu tóc, mảng màu chính–phụ và dáng hình để nhận diện người, nên màu chủ đạo của các nhân vật thường trực không được trùng chọi nhau; ánh sáng phát ra khi kích hoạt năng lực, hào quang hay hiệu ứng kỹ xảo để dành cho từng cảnh quay cụ thể hoặc trạng thái biến thể, không vẽ vào bảng nhân vật thường ngày.

**Khi hai người trông giống nhau**, trước hết phải giải quyết "ai là ai": tách hai người ra bằng những khác biệt nhìn thấy được như thể hình, trang phục, vị trí đứng, đồng thời tuyên bố rõ trong cả tài sản lẫn prompt là không lẫn, không hoán đổi. Đây là chỗ dễ bị đổi mặt nhất.

**Động vật** phải thích ứng theo cấu trúc cơ thể và tư thế tự nhiên vốn có, không vì áp mẫu mà mọc thêm bộ phận thừa.

### Bối cảnh

Phải có **bản gốc không gian** trước rồi mới bàn tới góc lấy khung. Bản gốc cố định trọn vẹn ranh giới, cấu trúc và các mối quan hệ của địa điểm; tiểu khu vực chỉ cắt lấy một phần từ bản gốc đó.

1. Liệt kê toàn bộ các hành động vào, ở lại, tương tác, rời đi bắt buộc phải xảy ra trong cảnh để tìm ra nhiệm vụ mà không gian phải gánh vác
2. Dùng điểm neo ổn định để định hình không gian: lối vào, cửa sổ, quầy, cầu thang, ranh giới địa hình; nếu có nhiều cửa ra vào/cửa sổ phải đặt tên phân biệt rõ ràng
3. Viết rõ quan hệ liền kề, đối diện, thông nhau, chênh cao giữa các điểm neo rồi mới đặt đồ đạc thông thường, giữ đúng số lượng và kích thước cần thiết
4. Kiểm tra lộ trình hành động chính: đồ đạc không được chắn mất lối đi bắt buộc, cũng không được tự ý thêm cửa chỉ để tiện di chuyển máy quay
5. Đặt tên các phần cục bộ trong bản gốc thành tiểu khu vực, ghi rõ ranh giới, cấp cha và đồ đạc kế thừa
6. Chỉ khi thực sự hư hại, xê dịch đồ đạc hoặc chịu ảnh hưởng thời tiết mới ghi trạng thái riêng; các đồ vật nằm ngoài khung hình vẫn tiếp tục tồn tại

Mối quan hệ phải viết bằng điểm neo ("lối vào đối diện thẳng quầy thu ngân, dưới cửa sổ bên hông có bàn dài, khoảng cách giữa bàn và quầy đủ hai người tránh nhau"), hạn chế dùng "trái / phải" không có vật quy chiếu. Khi đổi góc lấy khung, tuyệt đối không biến chiếc bàn dài ban đầu thành bàn tròn chỉ vì lên hình đẹp hơn. **Một bức ảnh chỉ được phép chứa một địa điểm**; nếu địa điểm quá rộng phải khai báo "đoạn này chỉ xuất hiện phần không gian này".

### Đạo cụ

1. Trích xuất công năng đã định: khán giả cần nhận ra cái gì, nhân vật bắt buộc phải dùng thế nào, biến đổi trạng thái nào thúc đẩy tình tiết
2. Suy ngược cấu trúc từ động tác sử dụng: vị trí cầm nắm, cơ chế đóng mở, cách liên kết, vùng hiển thị thông tin, kích thước cần thiết
3. Chọn chất liệu và kỹ thuật chế tác tương thích với thời đại, môi trường và thao tác
4. Đặt dấu vết sử dụng vào những chỗ có lý do: nút bấm hay ấn, mép viền hay cầm; không rải vết xước đều khắp bề mặt
5. Viết rõ trạng thái nguyên vẹn và các trạng thái biến đổi cần thiết, phần còn lại giữ nhất quán

Kiểm tra trước xem đạo cụ đó đã từng xuất hiện trong tạo hình nhân vật hay bài trí bối cảnh chưa để kế thừa đúng cùng một thiết kế. Chỉ viết mật mã, văn khắc, con dấu khi kịch bản đã cung cấp; nội dung bên trong một bức thư chưa hé lộ không được để tổ mỹ thuật tự bịa thành đáp án. Mức độ nổi bật của đồ vật phải phục tùng thời điểm tiết lộ, không làm lộ sớm bằng chứng vốn đang phải giấu.

### Quần chúng

Trước tiên chốt các hạng mục chung: thân phận, niên đại trang phục, chất liệu chế tác, dải phối màu, quan hệ với nhân vật chính; sau đó chọn bộ mẫu bao phủ được các khác biệt thực tế (độ tuổi, vóc dáng, trang phục theo chức trách). Với nhóm nhỏ mà từng người cần được nhận diện liên tục, cấp dấu hiệu ổn định và tài sản cá nhân; với đám đông lớn chỉ định nghĩa dải ngoại hình được phép xuất hiện, tránh để ba mẫu thiết kế biến thành toàn bộ quân số của kịch bản.

## 4. Cách thiết kế bảng tài sản

Ba loại bảng mỗi loại phụ trách đúng một việc, trộn lẫn vào nhau sẽ gây nhiễu chéo: **bảng nhân vật chỉ bàn giao danh tính, bảng địa điểm chỉ bàn giao không gian, bảng đạo cụ chỉ bàn giao đồ vật.** Ảnh tài sản là tham chiếu dùng dài hạn xuyên suốt các cảnh quay, không phải khung hình đầu tiên của một cảnh nào đó; một bộ tài sản chỉ có một phiên bản cố định, mọi cảnh trong toàn phim đều dẫn chiếu cùng một ảnh đó.

### Bảng nhân vật

Bố cục mặc định: một bảng dàn ngang gồm cận cảnh đầu, toàn thân chính diện, toàn thân nghiêng phải 90°, toàn thân phía sau. Các điểm cốt lõi khi thiết kế:

- Nhiều ô hình phải là cùng một danh tính, cùng một trạng thái — đổi góc nhìn vẫn là cùng một con người.
- Cận cảnh cho hai tấm: một tấm không biểu cảm, một tấm mỉm cười, **cùng một hàm răng và xương hàm**, nếu không hễ cười là đổi thành người khác.
- Phong cách người thật và 3D dùng phông nền xám trung tính liền mạch, ánh sáng tán xạ dịu và đều; 2D dùng nền tô phẳng hợp phong cách. Không viết chữ "studio", tránh việc thiết bị đèn và đèn chính bị vẽ lọt vào hình.
- **Không đặt ánh sáng viền (rim light) trên bảng.** Vòng sáng đó sẽ bị mang theo vào từng cảnh quay, khiến nhân vật không còn phản ứng với nguồn sáng thật của bối cảnh nữa.
- **Hai bàn tay để trống.** Món đạo cụ nào sinh ra ngay trong bảng nhân vật sẽ vĩnh viễn dính trên tay không đặt xuống được; mỗi đạo cụ là một tài sản độc lập.
- Mẹo xử lý cá biệt khi đã xảy ra lỗi đổi mặt: bỏ phần đầu ở các ô toàn thân để tấm cận cảnh trở thành nguồn duy nhất quyết định khuôn mặt. Mặc định không làm vậy; nếu dùng phải ghi rõ ngoại lệ trong phần mô tả bố cục.

### Bảng địa điểm

- Dùng góc nhìn 3/4 rộng, không dùng góc chính diện; góc chính diện không đọc được khối tích, cứ đổi góc máy là đổi thành căn phòng khác.
- Chừa lại một điểm neo dễ bám víu (cột trụ, ngọn đèn, chiếc ghế đặt lệch) để việc sắp xếp di chuyển có chỗ neo vào.
- **Một logic ánh sáng duy nhất**: một nguồn sáng chính, một hướng đổ bóng.
- Không có người, không có vũ khí; bề mặt chân thực (gỉ sét, vết nứt, băng keo, vết dầu, vệt nước).

### Bảng đạo cụ

- Dùng ngôn ngữ ảnh chụp sản phẩm: phông nền xám trung tính, ánh sáng dịu đều, chất liệu chân thực.
- Chữ viết trên vật thể chỉ có hai cách xử lý hợp lệ: đưa câu chữ chính xác kèm phông chữ, độ đậm, màu sắc; hoặc viết rõ là để trống, không nhãn hiệu. Viết mơ hồ kiểu "thêm chữ" sẽ bị nhòe; nhắc tới tên thương hiệu thật sẽ bị vẽ lên vật thể.

### Bảng không sở hữu ánh sáng và chỉnh màu của cảnh quay

Bảng chỉ bàn giao danh tính, cấu trúc, màu bản thể của chất liệu và bề mặt. Kiểu sáng, ám màu và độ sâu trường ảnh trên bảng không được phép kế thừa vào cảnh quay — ánh sáng chụp sản phẩm của bảng đạo cụ không thể làm ánh sáng của bối cảnh. Ánh sáng và chỉnh màu để dành cho từng cảnh quay cụ thể.

### Ảnh viết ngắn, video viết dài

Ảnh tài sản là "một ca phẫu thuật chính xác", một prompt chỉ giải quyết một mục tiêu; prompt video mới là nơi đưa cả không gian, ánh sáng và diễn xuất vào. Dùng lối viết video cho ảnh tài sản sẽ làm loãng chỉ dẫn. Tỷ lệ khung hình do "cần hiển thị trọn vẹn cái gì" quyết định: bảng nhân vật chứa đủ toàn thân, bảng địa điểm chứa đủ khối tích không gian, bảng đạo cụ nhìn rõ cấu trúc. Lựa chọn mô hình tuân theo `AGENTS.md` của dự án; khi cần chữ trong khung hình, chỉnh sửa nhiều ảnh tham chiếu hoặc khung hình rộng, hãy kiểm tra trước xem mô hình hiện tại có hỗ trợ không.

## 5. Trách nhiệm và Thứ tự ưu tiên của tham chiếu

| Tham chiếu | Sở hữu | Không sở hữu |
|---|---|---|
| Nhân vật | Khuôn mặt, cơ thể, tuổi tác, tỷ lệ, trang phục, điểm neo đặc trưng | Góc máy, bố cục khung hình |
| Địa điểm | Kiến trúc, chất liệu, địa hình, mốc không gian, hướng sáng | Góc máy, khung lấy hình, cắt cúp |
| Đạo cụ | Hình dáng, kích thước, chất liệu, trạng thái | Đặt ở đâu trong khung hình, ai cầm |
| Phương tiện | Mẫu xe, lớp sơn, biển số, cửa xe, hư hại | Góc máy và chuyển động máy |
| Phong cách | Chất cảm, sắc độ sáng tối, hạt phim, chỉnh màu | Danh tính, di chuyển, hành động, quang học, ánh sáng |

Thứ tự ưu tiên đóng cứng: **Danh tính > Không gian & Hành động > Quang học & Ánh sáng > Phong cách**. Tham chiếu địa điểm không ghi đè góc máy của cảnh này; tham chiếu phong cách không ghi đè danh tính, di chuyển và ánh sáng.

**Ảnh tham chiếu là chân lý về danh tính, văn bản chỉ bổ sung những điểm neo cần cho cảnh này.** Đoạn mô tả ngoại hình dài dòng sẽ cạnh tranh với ảnh tham chiếu, cuối cùng mô hình lấy trung bình cộng — càng viết dài càng mất nét giống. Một khuôn mặt chỉ giữ duy nhất một nguồn quyết định.

## 6. Kiểm thử mười lần, Chọn dùng và Nghiệm thu

Một bảng tài sản đẹp mắt chẳng chứng minh được gì cả — tài sản sống sót được trong chuyển động mới tính là đạt.

**Kiểm thử mười lần**: hành động khác nhau, cỡ cảnh khác nhau, địa điểm khác nhau — tạo sinh mười lần, cả mười lần đều nhận ra là cùng một người. Đặt nhân vật cùng với địa điểm của họ vào kiểm thử chung. Riêng nhân vật cộng thêm bốn bài kiểm tra áp lực: **khóc, cười, nói chuyện, nghe điện thoại** — ảnh cận cảnh bình thản luôn giống nhất và cũng dễ đánh lừa nhất. Kiểm thử là tạo sinh tốn tài nguyên, mỗi đợt đều phải hỏi người dùng trước; có thể thử trước 3 lần, đạt rồi mới bổ sung cho đủ.

Hỏng thì sửa từ ngữ trước; **cùng một lỗi xuất hiện lần thứ hai mới dựng lại tài sản**.

Nghiệm thu tích từng mục:

- [ ] Danh tính và cấu trúc đúng
- [ ] Cơ thể trọn vẹn: không cắt đầu, không cụt thân, không xén chân
- [ ] Thứ tự các ô hoặc các góc nhìn nhất quán với trạng thái
- [ ] Bố cục không gian đi lại thông suốt
- [ ] Không lọt chủ thể chéo (trong bảng nhân vật không có căn phòng, trong bảng địa điểm không có người)
- [ ] Đối chiếu ngược kịch bản: nhân vật làm được hành động trong kịch bản, bối cảnh đi lại được, đạo cụ sử dụng được

Kiểm thử phải lưu nhật ký: hành động, cỡ cảnh, địa điểm, số lần đạt; kết luận chọn một trong ba: **Đạt / Sửa từ / Dựng lại**.

**Sau khi chọn dùng**: tách riêng bản đã chọn dùng và các bản ứng viên; video chỉ dẫn chiếu danh tính, không gian, cấu trúc và màu bản thể của tài sản, không tái hiện phông nền, ánh sáng, khung lưới và số lượng ô của bảng; ghi lại phiên bản và phạm vi ảnh hưởng để khi sửa phiên bản biết được những đoạn nào phải làm lại theo.

## 7. Sửa tài sản và Tạo biến thể

**Chỉ sửa phần thay đổi.** Kết xuất lại toàn bộ bảng sẽ khiến danh tính đi qua mô hình thêm một lượt nữa và bị thoái hóa; phiên bản thứ hai còn giống, tới phiên bản thứ năm đã thành người khác.

**Biến thể sửa từ trạng thái liền trước, không tạo lại từ bản gốc.** Bản gốc chỉ dùng để đối chiếu danh tính; thay đồ, vết thương, vết bẩn phải sửa từ ảnh của trạng thái gần nhất. Sự xuống cấp chỉ tích lũy chứ không quay ngược: vết thương, vết bẩn, hư hại của cảnh trước phải mang sang.

**Biến thể viết đối chiếu theo ảnh tham chiếu nào**: trước hết xác định ảnh tham chiếu đang dẫn chiếu nằm ở trạng thái nào, rồi viết đầy đủ toàn bộ khác biệt so với ảnh đó — những vết thương và hư hại trước đó còn hiệu lực bắt buộc phải viết vào, nếu không mô hình sẽ mặc định khôi phục nguyên trạng. Ví dụ: Cảnh 2 rách tay áo trái, Cảnh 4 rơi mất huy hiệu, Cảnh 6 thay đồ. Ở Cảnh 4–5 khi dẫn chiếu ảnh gốc phải viết "giữ nguyên vết rách tay áo trái, huy hiệu trước ngực đã mất"; nếu chỉ viết "bỏ huy hiệu", mô hình sẽ tiện tay vá lại luôn ống tay áo. Sang Cảnh 6 việc thay đồ xóa được hư hại quần áo, nhưng không chữa lành được vết thương trên mu bàn tay đang tồn tại cùng lúc. Một bức ảnh chỉ biểu thị một trạng thái; nếu hai trạng thái liền kề có ngoại hình giống hệt nhau thì gộp lại tái sử dụng.

**Sửa tới mức nào thì không còn gọi là chỉnh ảnh**: chỉ sửa một chỗ, phần còn lại bất biến → chỉnh ảnh; phải sửa từ hai chỗ trở lên, hoặc động tới bố cục, danh tính, cỡ cảnh → quay lại tạo sinh dựng lại toàn bộ bảng. Khi chỉnh ảnh viết đúng bốn dòng:

1. Mục tiêu một câu
2. Chỉ sửa: đúng một chỗ này, mô tả chính xác
3. Giữ nguyên tuyệt đối: khuôn mặt và danh tính, mái tóc, vị trí nốt ruồi và phụ kiện, tư thế, bố cục, trang phục đạo cụ, phông nền, hướng sáng, chỉnh màu, hạt phim
4. Nhắc lại một lần nữa đúng chỗ cần sửa đó, chốt câu "phần còn lại giống hệt hoàn toàn"

Mỗi lần chỉ sửa một chủ đề. **Khuôn mặt là vùng cấm chạm tới**: không nắn lại, không làm đẹp, không cà mịn da, không bóp mặt, không đổi tuổi, không đánh sáng lại — thay một chiếc áo khoác rồi tiện tay làm mịn da mặt là tai nạn phổ biến nhất.

**Trạng thái mới đặt tên mới, không ghi đè tệp cũ.** Quy tắc đặt tên theo `AGENTS.md` của dự án (mặc định `NhanVat-TrangThai-PhienBan`); ban ngày, ban đêm và trời mưa của cùng một không gian mỗi trạng thái là một tài sản riêng.
