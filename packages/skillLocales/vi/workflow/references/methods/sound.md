# Âm thanh

Âm thanh viết vào prompt video ở S4, cùng với lồng tiếng, hiệu ứng âm thanh, nhạc nền và phụ đề ở S6. Phần diễn xuất "lời thoại nói thế nào" không nằm trong bài này.

## 1. Âm thanh tạo sinh mặc định bật

Tùy chọn sản xuất trong `AGENTS.md` của dự án mặc định bật âm thanh đồng bộ cùng lượt tạo video. Bật không có nghĩa là không cần viết: trong prompt vẫn phải viết tiếng nền, các sự kiện âm thanh có số giây và "không nhạc nền" như bình thường, không vì mặc định bật mà bỏ qua khối âm thanh.

Chỉ tắt tạm thời ở cú máy hát, và đây là biện pháp xử lý lỗi chứ không phải mặc định: mô hình hát không tốt, dễ lệch khẩu hình hoặc từ chối thể hiện. Quy trình là thu trước track hát → tắt âm thanh tạo sinh ở cú máy này → viết khẩu hình theo track hát → hậu kỳ ghép track hát vào.

Trước khi tắt phải nói rõ tắt ở những cú máy nào, vì sao, và sau khi tắt thì đoạn này lấy tiếng từ đâu.

## 2. Bốn tầng: tiếng nền, sự kiện, xa gần, thu âm

Một đoạn âm thanh phải viết sao cho kiểm tra đánh dấu được từng mục:

- **Tiếng nền là danh sách nguồn âm**: tiếng dòng điện đèn huỳnh quang, tần số trầm của kết cấu căn phòng, tiếng mưa trên mái nhà. Viết ra được nguồn âm thì mô hình mới lấp đầy được; chỉ viết hai chữ "yên tĩnh" sẽ nhận lại một lớp trống rỗng.
- **Tối thiểu ba sự kiện âm thanh có gắn số giây**, mỗi sự kiện rơi vào thời điểm cụ thể, mỗi mục một sự kiện nghe thấy được, ngăn cách bằng dấu chấm phẩy, thứ tự viết chính là trình tự thời gian.
- **Ba tầng xa gần**: tiếng bước chân ở hành lang xa, tiếng ghế khẽ cọt kẹt ở trung cảnh, tiếng thở sát người. Chỉ viết một tầng thì âm thanh sẽ dính sát vào mặt.
- **Cả đoạn chỉ có một lần "tiếng lớn nhất"**, rơi đúng vào giây có hành động tương ứng.
- **Phần thu âm viết cách âm thanh rút đi**: "Mọi âm thanh rút xuống chỉ còn tiếng mưa và hơi thở."

## 3. Âm thanh và hình ảnh dùng chung một đồng hồ

Số giây của âm thanh và trục thời gian hành động lấy từ cùng một nguồn: tiếng giọt nước viết ở 15,7 giây thì hình ảnh cũng phải rơi giọt nước ở đúng 15,7 giây. Hai bên lệch nhau thì thứ khán giả nghe và thứ khán giả thấy không phải cùng một việc.

Mọi khoảng lặng đều phải gán vào một trong ba chức năng: **đánh giá, quyết định, từ chối trả lời** ("Khoảng lặng này là một nhịp đánh giá: anh ta nuốt lại câu trả lời, rồi mới mở miệng"). Khoảng lặng không gán được chức năng thì cắt bỏ luôn, nếu không trông sẽ giống như bị rớt khung hình.

## 4. Danh tính giọng nói: một khối âm sắc, không đổi qua từng cú máy

Mỗi nhân vật có lời thoại **chỉ có duy nhất một khối âm sắc**, dài một hai câu, giống từng chữ qua mọi cú máy. Không được thay đổi cao độ, giọng vùng miền hay tốc độ nói qua từng cú máy — cùng một nhân vật mà ba cảnh đổi giọng thì khán giả nghe ra ngay là đã đổi người. Viết đủ bốn yếu tố:

```text
[Độ tuổi] tuổi, [xuất thân / giọng vùng miền]. [Cao độ và âm sắc]; [tốc độ nói và cách nhả chữ]; [đặc điểm cảm xúc và cách biến đổi khi chịu áp lực].
```

> Giọng nam ngoài ba mươi tuổi, giọng địa phương bản xứ. Âm giọng trầm vừa, hơi khàn; nói chậm, cuối câu thường thu lại không nói hết; bình thường nén cảm xúc, khi bị dồn ép lại càng nói nhỏ và chậm hơn.

Phân công rõ: đoạn diễn xuất viết "cách nói thể hiện trong cảnh thế nào" (biến đổi nhịp điệu, thì thầm, nói nửa chừng thì dừng); khối âm sắc khóa "bản thân chất giọng", hai phần không đánh nhau. Ghi "nói một cách giận dữ" cạnh câu thoại sẽ xung đột với khối âm sắc — cảm xúc viết vào đoạn diễn xuất, không sửa khối âm sắc. Nhân vật có xuất hiện nhưng không nói thì không viết khối âm sắc.

## 5. Kỷ luật đối thoại

Khối lời thoại viết đủ bốn dữ kiện: **ai nói, khung thời gian nào, ai ngậm miệng, trộn âm nhường đường ra sao**.

- Người nói và khung thời gian: "Giáp (0,5–2,0 giây, nửa trái khung hình)".
- **Chỉ đọc đúng câu trong ngoặc kép**: khớp từng chữ theo kịch bản; ngoài lời thoại chỉ có tiếng thở và tiếng không gian. Không viết theo kiểu khiến mô hình tự thêm các từ ngoài kịch bản như "này", "khoan đã".
- **Người không nói môi phải đứng yên**, chỉ thở và chớp mắt, khép môi giữa các lượt thoại.
- Nếu vừa vào cú máy đã nói, phải bắt đầu câu trong vòng 0,3 giây kể từ khi hành động khởi phát (không tính phần biên độ dựng 0,5 giây ở đầu và cuối clip, nên câu thoại đầu tiên của một clip sớm nhất rơi vào 0,5–0,8 giây); nếu cần dư âm, chừa tối thiểu 1 giây trước và sau câu thoại. Hai giây đầu mà chất đầy hành động thì lời thoại sẽ bị dồn về cuối và bị cắt cụt.
- **Một cú máy một câu**, một người nói một điểm chia cắt, câu trả lời đưa sang cú máy tiếp theo. Có thể cướp lời, nhưng từ khóa phải giữ sạch sẽ.
- Phần trộn âm viết một câu thực thi được: "Tiếng môi trường hạ xuống nhường đường dưới lớp lời thoại; giọng người gần, sạch", rồi chọn một trong ba không gian âm học: vọng qua cánh cửa / sát micro gần như không có độ vang phòng / có độ vang ngắn của không gian lớn.
- Lời thoại giữ nguyên ngôn ngữ gốc và nguyên văn, không dịch, không hiển thị thành phụ đề trong hình, khớp khẩu hình.
- Muốn nối tiếp lời thoại của cú máy trước để bắt nhịp, chỉ dùng như ngữ cảnh âm thanh, không gọi tên người hay tên vật — gọi tên là sẽ bị vẽ vào hình.

## 6. Nhạc nền

- **Trong prompt cú máy mặc định không viết nhạc nền**, chỉ viết âm thanh hiện trường và giọng người trong khung hình; nhạc nền ghép đồng bộ ở S6, viết "nhạc thêm ở hậu kỳ".
- Khi trong khung hình có nguồn phát âm thanh thật (radio, người chơi nhạc đường phố), tách riêng "âm thanh có nguồn phát" và "nhạc nền": âm thanh có nguồn phát đưa vào sự kiện âm thanh, nhạc nền vẫn không viết.
- Khi nhạc nền đóng vai trò tự sự trong cú máy này (cắt theo nhịp, MV, bản có lời bài hát), chốt tên bản nhạc và điểm nhịp ở cấp dự án, trong cú máy chỉ viết sự đối khớp giữa hành động và nhịp điệu, không để mô hình tự sáng tác nhạc.
- Nguồn nhạc, giọng TTS được quy định trong phần tùy chọn sản xuất của `AGENTS.md` dự án; chưa quy định thì hỏi.

## 7. Cách chuyển ký hiệu nguồn âm trong kịch bản thành âm thanh

| Ký hiệu kịch bản | Viết trong prompt thế nào |
|---|---|
| Thoại nhân vật | Khối lời thoại: người nói, khung thời gian, nguyên văn; người khác môi đứng yên |
| `Tiếng ngoài hình` | Tuyên bố người nói không ở trong khung hình; nhân vật nhìn thấy trong khung hình khép môi |
| `Lời bình` / `Tiếng lòng` | Mặc định không đưa vào tạo sinh video, lồng ở hậu kỳ S6; nhân vật trong khung hình khép môi |
| `Tiếng đọc thư/sách` | Hình ảnh cho thấy văn kiện hoặc thư từ, âm thanh lồng ở hậu kỳ; không để mô hình tự đọc |
| `Âm thanh hệ thống` | Viết vào trục thời gian như một sự kiện âm thanh ("3,2 giây vang lên tiếng chuông thông báo phát thanh") |
| `Chữ trên màn hình` | Đưa vào mô tả hình ảnh, giữ nguyên văn trong ngoặc kép |

## 8. Mẫu viết có thể dùng ngay

**Khối âm thanh** (trải ra từng mục theo chất liệu, mốc thời gian viết theo thực tế cú máy này):

```text
Tiếng nền: tiếng mưa trên mái nhà, tần số trầm của kết cấu nhà gỗ, tiếng dòng điện đèn huỳnh quang, tiếng chó sủa hai tiếng ở xa rồi im bặt.
0,8 giây gió đẩy giấy cửa sổ khẽ rung một tiếng; 3,2 giây phía xa có xe cán qua đá ướt; 7,6 giây dòng nước từ mái hiên đứt quãng;
12,0 giây áo khoác ướt cọ vào lưng ghế; 15,7 giây một giọt nước rơi trúng giữa vũng nước trên mặt bàn;
21,4 giây tiếng lớn nhất cả đoạn: cánh cửa bị húc tung.
Xa gần: tiếng mưa và tiếng người trên phố ở xa, tiếng vải áo và gỗ ghế ở trung cảnh, tiếng thở sát người.
Thu âm: mọi âm thanh rút xuống chỉ còn tiếng mưa và hơi thở. Chỉ có âm thanh hiện trường và giọng người trong khung hình, nhạc thêm ở hậu kỳ.
```

**Hằng số chốt đoạn** (chọn một câu phù hợp với cú máy này, dán nguyên văn):

- Không đối thoại, không âm nhạc, chỉ có âm thanh môi trường hiện trường.
- Ngoài lời thoại đã viết, toàn bộ là âm thanh đồng bộ hiện trường, nhạc thêm ở hậu kỳ.
- Ngoài lời thoại không có giọng người khác.

## 9. S6: Lồng tiếng, hiệu ứng âm thanh, phụ đề

- **Lồng tiếng đi trước khẩu hình**: khi dùng lồng tiếng ngoài hoặc TTS, chốt thời lượng bản lồng tiếng trước rồi mới viết trục thời gian hành động theo nhịp giọng nói; nếu lệch khẩu hình thì chỉ chạy lại riêng clip đó, không làm lại cả đoạn.
- Khi dùng âm thanh gốc tạo sinh, S6 chỉ bổ sung những gì quá trình tạo sinh chưa có: lời bình, tiếng lòng, tiếng đọc thư/sách, nhạc nền, hiệu ứng âm thanh tăng lực.
- Hiệu ứng âm thanh đặt vào điểm va chạm và điểm kích hoạt quy tắc; âm lượng toàn phim đồng nhất, lời thoại luôn nằm đè trên nhạc nền và tiếng môi trường. Phim ngắn người thật lấy âm thanh đồng bộ hiện trường và màn đấu thoại làm chính, hiệu ứng âm thanh và nhạc nền tiết chế đặt ở cú lật kèo, đỉnh xung đột hoặc chỗ cắt hết tập; phim truyện tranh chuyển động (motion comic) dựa nhiều hơn vào độ căng của lồng tiếng, cú cắt nhạc đúng chỗ chuyển cảm xúc và hiệu ứng phản ứng hành động tần suất cao (tim ngừng đập đột ngột, rút vũ khí khỏi vỏ, âm nhấn đóng khung) để nâng đỡ lực va đập hình ảnh; khi trộn `tiếng lòng` và `lời bình` có thể tách nhẹ độ gần micro hoặc cảm giác không gian để chỉ cần nghe qua là phân biệt được lời nói ra miệng trong khung hình với độc thoại nội tâm.
- Phụ đề tránh mép dưới cùng và vùng mép phải khung hình, không che mặt; phụ đề phim truyện chỉ đặt lời thoại, không đặt giải thích thiết lập thế giới.

## 10. Các lỗi thường gặp

| Triệu chứng | Nguyên nhân | Cách sửa |
|---|---|---|
| Âm sắc trôi khác đi qua các cú máy | Khối âm sắc bị viết lại bằng từ đồng nghĩa | Đóng băng nguyên văn khối âm sắc, đổi một từ cũng tính là lỗi |
| Tiếng môi trường giữa các cú máy không khớp nhau | Mỗi cú máy viết một bộ không khí riêng | Dùng chung một lớp không khí, đặt trên nền tiếng nền liên tục |
| Cả đoạn chỉ có một lớp tiếng nền, chỗ cần vang lại im ắng | Chưa viết đủ bốn tầng | Bổ sung sự kiện âm thanh và ba tầng xa gần |
| Người không nên nói lại mấp máy môi | Không viết người khác môi đứng yên | Trong mỗi khối lời thoại ghi rõ ai ngậm miệng |
| Tự dưng thừa ra một câu không ai viết | Để mô hình tự do ứng biến | "Chỉ đọc đúng câu trong ngoặc kép" |
| Lời thoại bị cắt cụt | Phần đầu chất đống hành động | Bắt đầu câu trong vòng 0,3 giây hoặc tách cú máy |
| Muốn tiếng radio nhưng lại ra nhạc nền | Chưa tách âm thanh có nguồn phát với nhạc nền | Âm thanh có nguồn phát viết vào sự kiện âm thanh, nhạc nền ghi "thêm ở hậu kỳ" |
| Khẩu hình lạc nhịp, từ chối hát | Mô hình không biết hát | Thu track trước, tắt âm thanh tạo sinh, khóa khẩu hình, hậu kỳ ghép track |
