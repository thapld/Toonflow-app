# Tạo sinh và Sửa lỗi

Dùng ở S5: trước khi bấm tạo sinh phải chốt ngân sách và tiêu chuẩn đạt; khi một cảnh chưa ổn thì quy lỗi về tầng nào, động vào chỗ nào trước, và khi nào phải cắt lỗ. Cách sửa chi tiết nằm ở từng tài liệu phương pháp tương ứng, tài liệu này phụ trách phân loại chẩn đoán và kỷ luật vận hành.

Mỗi lần tạo sinh đều phải hỏi người dùng trước: tạo cái gì, bao nhiêu ảnh hoặc bao nhiêu đoạn, và dùng để xác nhận điều gì.

## 1. Trước khi tạo sinh: Ngân sách và Tiêu chuẩn đạt

Trước khi chạy phải viết rõ "chạy tối đa mấy lần, thế nào thì tính là đạt", đừng chạy đến nửa đường rồi quyết định theo cảm tính. Khi xin ủy quyền từ người dùng, nói rõ cả hai điều này cùng lúc.

| Loại cảnh | Ngân sách |
|---|---|
| Cảnh chủ đạo (hero shot) | 4–8 lần, quá mức này thì phải sửa prompt |
| Cảnh chuyển tiếp, cảnh giới thiệu | 2–3 lần |
| Cảnh đông người, đối thoại nhiều người, bàn tay phức tạp, mặt gương và mặt nước | 6–12 lần, tách cảnh trước để hạ độ khó |
| Chạy thử độ phân giải thấp | 2–4 lần |

Viết rõ phân bổ mục đích rồi mới bắt tay làm: "Ngân sách cảnh này 6 lần: 3 lần giữ nguyên prompt, 2 lần đổi hướng sáng, 1 lần đổi góc máy". Cảnh chủ đạo chỉ chạy 2 lần trong khi cảnh chuyển tiếp lại đốt tới 8 lần là lỗi phân bổ ngân sách phổ biến nhất.

**Chấm 1–5 điểm cho từng hạng mục trong năm tiêu chí**:

| Tiêu chí | 1 điểm (loại ngay) | 5 điểm (điều cảnh chủ đạo cần) |
|---|---|---|
| Khuôn mặt | Đổi sang người khác, ngũ quan trôi lệch, mắt chết | Dưới biểu cảm cực đoan vẫn là cùng một người, ánh mắt có vi hành vi |
| Ánh sáng | Ánh sáng phẳng, mặt bị bù sáng, không có vùng tối thật sự, ngược hướng sáng | Một nguồn sáng có động cơ duy nhất, tỷ lệ sáng tối đếm được, điểm sáng cao chỉ xuất hiện ở chỗ được phép |
| Không gian | Vượt trục (180°), dịch chuyển tức thời, nội thất trôi vị trí, chiều sâu xẹp phẳng | Góc máy và trục hành động đúng hết, khoảng cách điểm mốc khớp với tham chiếu |
| Chuyển động | Trôi lơ lửng, xuyên vật thể, biến dạng không thành hình | Chuyển trọng lượng, điểm tiếp xúc, độ trễ vải vóc đều có đủ |
| Diễn xuất | Gồng ép biểu cảm, chờ lệnh mới động, mặt đơ | Hành vi liên tục, phản ứng đi trước lời thoại, có một lựa chọn bất ngờ nhưng chân thực |

Loại và Đạt: bất kỳ tiêu chí nào bị 1 điểm là loại ngay; Khuôn mặt, Ánh sáng hoặc Không gian có mục nào dưới 3 điểm là loại; cảnh chủ đạo tổng điểm ≥ 17 và Diễn xuất ≥ 4 mới đạt; cảnh chuyển tiếp tổng điểm ≥ 12 và Khuôn mặt ≥ 3 là đạt. Tạo sinh xong chỉ tích chọn và xếp hạng, không bàn lùi nữa.

**Chạy 20 đoạn không chọn nổi một đoạn là do chưa viết tiêu chuẩn, không phải do số lượng chưa đủ.** Đánh giá một prompt viết tốt hay không là nhìn vào "trong 5 lần trúng được mấy lần", không nhìn vào "lần này có trúng hay không".

## 2. Phân loại chẩn đoán: Ghim đúng tầng trước, rồi mới leo thang

Trước khi sửa phải ghim triệu chứng vào đúng một tầng:

| Điều nhìn thấy | Tầng | Kiểm tra gì trước |
|---|---|---|
| Sang cảnh sau bị đổi người, đổi mặt | Danh tính | Có phải chỉ gắn một ảnh tham chiếu danh tính không; mô tả ngoại hình có đang tranh chấp với ảnh tham chiếu không; đã viết khóa danh tính chưa |
| Ống kính trượt về trung cảnh, chỗ cần nén không nén, mặt bị méo | Quang học | Một cảnh có khóa chặt một góc nhìn duy nhất chưa; đã viết góc nhìn + khoảng cách + kết quả chưa; có viết "siêu góc rộng quay cận mặt" không |
| Khung hình phẳng, mặt bị bù sáng, không có vùng tối thật sự | Ánh sáng | Đã viết rõ ưu tiên phơi sáng, điểm sáng cao được phép, tỷ lệ sáng tối và hướng sáng chưa |
| Động tác bay bổng, đạo cụ không có trọng lượng, trông như game engine | Chuyển động & Vật lý | Đã viết điểm tiếp xúc, chuyển trọng lượng, trạng thái đang diễn ra chưa; tổng lượng động tác có vượt quá thời lượng không |
| Đổi góc máy là không gian vỡ nát, vượt trục, dịch chuyển tức thời, đạo cụ nhân đôi thành hai cái | Không gian & Tỷ lệ | Mỗi cảnh có một bản đồ không gian bất biến chưa; đã viết trục, khoảng cách mốc và số lượng đồ vật chưa |
| Chỉ có mặt đang diễn, cơ thể nghỉ ngơi, mắt chết, quần chúng đồng bộ | Diễn xuất | Có mục tiêu và chiến thuật chưa; phản ứng có sớm hơn khi dứt câu thoại không; mỗi 1–2 giây có vi sự kiện nhìn thấy được không |
| Thoại, khẩu hình, chất giọng trôi lệch qua các cảnh | Thoại & Âm thanh | Khối mô tả chất giọng có nhất quán từng chữ không; người không nói đã viết môi khép yên chưa |
| Người hoặc vật từ cảnh trước lẫn vào cảnh này, thừa ra một người | Ngữ cảnh | Trong nội dung chính có dùng "trước đó, như trên, tiếp nối cảnh trước" không; tham chiếu có chỉ gắn những gì xuất hiện trong cảnh này không |
| Càng cấm lại càng xuất hiện | Phủ định | Trong đoạn mô tả trực quan có viết "không được có X" không; đổi sang trạng thái khẳng định |
| Ánh sáng viền hoặc ánh sáng studio trên bảng tràn vào mọi cảnh quay | Ranh giới bảng và cảnh quay | Trên bảng tài sản có ánh sáng viền hoặc ánh sáng studio không; bảng chỉ bàn giao danh tính, cấu trúc và màu bản thể |

Sau đó đi theo năm bậc, **mỗi lần chỉ lên một bậc**:

1. **Sửa từ ngữ**: mô tả, đơn vị, góc nhìn, câu khóa. Rẻ nhất — thất bại lần đầu chỉ được phép động vào bậc này.
2. **Sửa tham chiếu hoặc tài sản**: cùng một chỗ hỏng lần thứ hai mới được phép động vào tài sản. Mới hỏng một lần đã làm lại bảng thì bạn sẽ làm lại một bảng tốt tới ba lần trong khi lỗi vẫn nằm trong prompt.
3. **Sửa tham số**: đổi số lượng đoạn, đổi thời lượng, đổi góc nhìn, cảnh hát tạm tắt tạo sinh âm thanh.
4. **Sửa nội dung**: động tác không làm hết trong thời lượng hoặc động tác phức tạp đặt ở giữa đoạn thì quay lại phân cảnh sửa: chuyển động tác quá độ thành trạng thái đã đạt tới, tách một cảnh có hai động tác lớn thành hai cảnh.
5. **Chỉ có thể đi vòng**: tiên nghiệm của mô hình, xem mục 4.

Ba kỷ luật: **Chỉ vá đúng đoạn bị lỗi**, không viết lại cả prompt — viết lại sẽ làm mất luôn phần đang đúng và phiên bản sau cũng không còn cơ sở để so sánh. **Đọc lại tư liệu tham chiếu, không đọc lại prompt phiên bản trước** — nhiều phiên bản liên tiếp đánh trượt cùng một chỗ thường là do mô tả đã tách rời khỏi tư liệu gốc. **Nói ra được lỗi nằm ở tầng nào rồi mới sửa**; nếu tự kiểm tra văn bản đã đạt mà kết quả vẫn lệch thì ghi nhận là sai lệch tạo sinh, không suy ngược để sửa kịch bản, cũng không hứa hẹn rằng sửa vài câu chắc chắn sẽ thành công.

## 3. Tạo lại cùng prompt hay Sửa

| Nhóm | Ví dụ | Cách xử lý |
|---|---|---|
| Tạo lại sẽ ra | Bố cục lệch nhẹ, tỷ lệ sáng tối hơi lệch, vị trí tay cao thấp, tốc độ động tác nhanh chậm, chi tiết ngẫu nhiên của diễn xuất | Tạo lại cùng prompt |
| Tạo lại không ra | Trôi danh tính, vượt trục dịch chuyển tức thời, trôi lơ lửng xuyên vật thể, tính cách ống kính sai, bị kế thừa bố cục của ảnh tham chiếu, nổi chữ hoặc watermark, quần chúng đồng bộ | Sửa prompt / Sửa tham chiếu |
| Vùng xám | Bàn tay phức tạp, đối thoại nhiều người, mặt gương mặt nước, đám đông chật chội | Tách cảnh hạ độ khó trước, rồi mới cấp ngân sách nhỏ |

Bốn kỷ luật:

1. **Một lượt chỉ đổi một biến số**: seed, một câu diễn đạt, một ảnh tham chiếu, đổi mô hình — mỗi lần chỉ động đúng một thứ.
2. **2–3 lần đầu chạy lại bằng prompt gốc** để loại trừ yếu tố ngẫu nhiên trước khi bàn tới việc sửa chữ.
3. **Cùng một prompt ba lần không đạt thì dừng**, đổi sang sửa prompt, sửa tham chiếu hoặc tách cảnh, rồi đếm lại ba lần mới. Tuyệt đối không chạy tới lần thứ chín trên cùng một prompt.
4. **Trúng rồi thì lưu trữ ngay**, ghi rõ nó đang neo giữ được cái gì: khuôn mặt, ánh sáng, hình học hay bố cục.

Chọn được ở độ phân giải thấp không có nghĩa là đạt thành phẩm: ghi lại tham số → nâng độ phân giải với cùng prompt chạy lại → chấm lại điểm khuôn mặt một lần nữa. Nếu nâng độ phân giải lên mà mặt vỡ, da bóng như sáp, chứng tỏ prompt này chỉ đứng vững ở độ phân giải thấp.

## 4. Những thứ không sửa được: Tiên nghiệm của mô hình

Sửa liền hai phiên bản vẫn y nguyên một triệu chứng thì tra bảng này để phân định trước. Nếu khớp bảng thì đổi cấu trúc, không nhồi thêm mô tả nữa.

| Điều nhìn thấy | Nguyên nhân gốc | Cách xử lý |
|---|---|---|
| Ánh sáng phẳng, mặt bị bù sáng | Tiên nghiệm bù sáng | Sửa được một phần: viết cứng ưu tiên phơi sáng ngược sáng, cho phép mặt chìm vào bóng tối sâu; vẫn phẳng thì đổi sang bố cục ngược sáng lệch bên hoặc cảnh đêm |
| Càng cấm càng xuất hiện | Câu phủ định bơm chính khái niệm đó vào khung hình | Sửa được: đổi sang câu khẳng định, kẹp chặt từ hai đầu |
| Trên 15 người sụp xuống còn 3–5 người | Đám đông bị xử lý như các cá thể đếm được | Đi vòng: coi đám đông như một tài sản + vai phụ tiền cảnh, mô tả cơ thể ở rìa khung chứ không viết số người |
| Viết "siêu góc rộng" quay mặt là méo | Lấy khuôn mẫu cực đoan rộng nhất | Đi vòng: viết số độ góc nhìn kèm khoảng cách |
| Chuyển động máy kép bị lấy trung bình | Một cảnh có hai kiểu chuyển động máy | Đi vòng: chỉ giữ lại một trục chính |
| Miệng nhép vào khoảng không, từ chối hát | Thiếu năng lực mô hình | Đi vòng: thu âm trước, tắt tạo sinh âm thanh, khóa khẩu hình, hậu kỳ ghép nhạc vào |
| Tính từ không có lực ràng buộc | Từ trang trí làm phình không gian lấy mẫu | Sửa được: đổi sang sự thật có thể kiểm chứng |
| Đoạn cuối chỉ còn một hai giây | Cơ chế chia thời lượng | Đi vòng: sắp xếp lại số đoạn, đổi sang chia đều |
| Từ ngữ về thiết bị máy quay gần như vô tác dụng | Mô hình video không hiểu tên thiết bị | Đi vòng: video viết kết quả nhìn thấy, từ thiết bị chỉ dùng cho ảnh |

Mục nào đã phán định là "đi vòng", ghi ngay cách đi vòng vào tệp trạng thái của dự án để phiên bản sau áp dụng thẳng.

## 5. Cắt lỗ: Xem lỗi có đồng dạng hay không

- **Lần nào cũng hỏng đúng một chỗ (đồng dạng)** → chỉ sửa đúng dòng prompt đó, đừng động vào cấu trúc.
- **Mỗi lần hỏng một kiểu khác nhau (dị dạng)** → đơn giản hóa cảnh quay, không đơn giản hóa câu chữ: tách làm đôi, bỏ bớt một động tác, đổi góc máy.
- Cùng một cảnh đổi tới mười mấy phiên bản vẫn chưa qua thì đổi luôn cảnh quay, không sửa câu chữ nữa. Tới bước này nghĩa là nó đã nằm ngoài giới hạn năng lực mô hình, cố đánh tiếp chỉ là chi phí chìm.
- Đã qua vạch cắt lỗ thì không gửi lại câu chữ cũ nữa. Chỉ xóa bớt tính từ không có ích gì — bản thân cảnh quay không chứa nổi, xóa chữ không cứu được.

> Ví dụ: húc cửa thế nào cũng không bung, diễn viên loay hoay ở cửa rồi đứng đơ. Cách giải là viết thẳng "đang ở giữa pha phá cửa" vào đầu đoạn này, còn quá trình tiến lại gần tách thành một cảnh riêng.

## 6. Lỗi trước hết quy về một từ

Khi làm lại phải tự hỏi trước: lần thất bại này có quy về được **một từ** không? Nếu có, ghi vào sổ theo dõi từ kích hoạt của dự án và dọn sạch theo cả họ từ, không dọn từng từ đơn lẻ:

| Từ kích hoạt (họ từ) | Mô hình thực sự làm gì | Đổi thành gì |
|---|---|---|
| mềm, dịu nhẹ, khẽ khàng | sáng mềm tán xạ, nhòe nét (soft focus), bóng đổ mềm | thấp, nhẹ, nhỏ, yếu ớt |

Nếu chỉ ghi nhận hiện tượng kiểu "mắt trông rất giả" thì lần sau không tra cứu được và sẽ mắc lại y nguyên; nếu chỉ ghi một từ đơn mà không ghi cả họ từ, những từ như "nhẹ nhàng dịu êm" sẽ bị lọt lưới.

## 7. Đóng rắn phán đoán thành quy tắc

Kho quy tắc là sổ ghi vết sẹo, không phải tuyên ngôn mỹ học: chỉ những phán đoán "từng vì không viết nó mà làm hỏng mất một cảnh quay" mới đáng đóng rắn thành quy tắc. Trước khi viết phải qua ba câu hỏi:

1. Nó có lặp lại xuyên suốt nhiều cảnh không? Lỗi ngẫu nhiên chỉ ghi vào nhật ký.
2. Có gắn được vào một khối hoặc một khe cụ thể không? Không trả lời được "sửa vào đâu" thì không viết.
3. Nó chỉ đúng trong bộ phim này thôi phải không? Nếu đúng thì ghi vào tệp trạng thái dự án hoặc node quy tắc trên canvas; chỉ khi đúng xuyên suốt mọi bộ phim mới đề xuất cập nhật vào phương pháp luận của skill này.

Mỗi mục quy tắc đều viết theo cấu trúc ba phần: **Triệu chứng → Cách sửa → Đặt vào khối nào**. Gặp bẫy mới thì nối thêm mục mới vào sau, không sắp xếp lại hay xóa mục cũ. Viết quy tắc ra không đồng nghĩa với việc quy tắc đang được tuân thủ: định kỳ lấy vài prompt đã được duyệt ra kiểm tra ngược lại, thấy quy tắc chưa được thực thi thì bổ sung ngay, đừng nhầm lẫn giữa "đã ghi vào tài liệu" với "đã có hiệu lực".
