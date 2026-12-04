# Kiến thức chế độ video, mẫu mô hình và âm thanh

Dùng cho chuẩn bị và nghiệm thu video. Trước tiên đọc bảng phân cảnh đã xác nhận, đơn vị sản xuất và tham chiếu thực tế, sau đó chỉ đọc các mẫu áp dụng cho lần này trong tài liệu này; phong cách dùng mục hiện đã xác nhận trong [Phong cách thị giác](visualStyles.md), còn góc máy, tính giờ và tính liên tục dùng [Kiến thức cảnh quay](shotCraft.md). Tài liệu này kế thừa bốn mẫu prompt mô hình của v1.1.8, không đưa vào luồng định tuyến Seedance hay mô hình mặc định của các workflow khác.

## Chọn chế độ đầu vào thực tế trước

| Năng lực và lộ trình đã xác nhận | Mẫu phiên bản cũ có thể áp dụng | Đơn vị sản xuất |
|---|---|---|
| Seedance 2.0, hỗ trợ thực tế đầu vào văn bản đa tham chiếu | Mẫu ba phần bên dưới | Một đoạn đã xác nhận, bao gồm toàn bộ các shot con vốn có |
| Wan 2.6, hỗ trợ thực tế khung hình đầu đơn ảnh | Mẫu tường thuật tiếng Anh khung hình đầu đơn ảnh bên dưới | Một shot đã xác nhận và một ảnh khung hình đầu |
| Đã xác nhận khung hình đầu / khung hình đầu-cuối, yêu cầu cú máy liên tục | Mẫu Visual/Motion/Camera/Audio/Narrative bên dưới | Một đơn vị hành động liên tục đã xác nhận; lộ trình khung hình đầu của quy trình này mặc định mỗi shot một đơn vị |
| Các chế độ đa tham chiếu khác khả dụng thực tế | Mẫu References/Instruction bên dưới | Một đoạn đã xác nhận; ảnh phân cảnh thực tế có thể có hoặc không |

Bảng này là bảng chọn mẫu nội dung, không phải danh sách trắng (whitelist) tương thích mô hình. Trước tiên phải kiểm tra loại/số lượng media, chế độ, thời lượng, độ phân giải, âm thanh mà mô hình hỗ trợ cùng cấu hình node hiện tại. Nếu chưa chỉ định mô hình thì phải xác nhận trước, không tự chọn Seedance chỉ vì thấy từ “phim ngắn”; phiên bản 2.5 hoặc các phiên bản khác không được mạo nhận là đã được mẫu v1.1.8 xác thực.

Thứ tự ưu tiên định tuyến thực tế của `generateVideoPrompt` cũ là: prompt mô hình tùy chỉnh đã gắn kết và đọc được trong cơ sở dữ liệu → tên mô hình chứa `wan` và `2.6` → tên khớp `Seedance 2.0`/`2-0` → `mode` liên quan đến khung hình đầu-cuối → `mode` đa tham chiếu dạng mảng chuỗi → cấu hình prompt chung dự phòng. Chú thích nhánh Wan ghi “khung hình đầu-cuối”, nhưng tệp được nạp thực tế và nội dung chính đều là khung hình đầu đơn ảnh, không thể dựa vào chú thích đó để đòi hỏi khung hình cuối. Đây là sự thật về định tuyến cũ, hiện tại không truy cập cơ sở dữ liệu cũ hay ghép chuỗi `mode` cũ; mẫu do người dùng chọn rõ ràng và schema hiện tại được ưu tiên.

Mẫu chung cũ giả định nhận được 12 trường `videoDesc`, cờ ảnh phân cảnh v.v., nhưng định tuyến thực tế cuối cùng chỉ đưa vào `videoDesc` và `duration`. Khi chuyển đổi, hãy đọc trực tiếp bảng phân cảnh đầy đủ, đầu ra node và nhật ký chọn dùng được lưu trong tập này, không cho rằng một trường nào đó thực sự tồn tại chỉ vì mẫu cũ từng viết tới nó.

## Ràng buộc nội dung dùng chung cho mọi mẫu

1. Trước tiên liệt kê nguồn đơn vị, thứ tự số shot gốc, lời thoại đầy đủ, âm thanh, trạng thái đầu-cuối của hành động, tham chiếu thực tế và tổng thời lượng; không phân nhóm lại, không gộp các shot đã xác nhận.
2. Một bản prompt chỉ phục vụ cho đơn vị sản xuất hiện tại. Phần mở đầu hoặc nội dung chính phải khớp với đầu vào thực tế; ảnh tài sản chịu trách nhiệm về danh tính/ngoại hình, ảnh phân cảnh chịu trách nhiệm về bố cục shot đó, không gọi bản vẽ ba góc nhìn nhân vật là ảnh khung hình đầu.
3. Hình ảnh, video, âm thanh bắt buộc phải là đầu vào media thật, không phải chuỗi URL, tên tệp hay mã số bịa đặt. Việc ánh xạ giữa chuỗi đầu vào thống nhất và yêu cầu phân loại theo nhà cung cấp được đối chiếu theo [Thực thi Canvas](../canvasOperations.md); khi không thể chứng minh được ánh xạ thì dừng ở trạng thái chờ xác nhận, không tự ý đổi mã số.
4. Khi trong mẫu xuất hiện `{{ref N}}`, đó chỉ là chỗ giữ chỗ tham chiếu thực thi của hệ thống chủ (host), mã số phải được điền sau khi đọc lại. Không chép nguyên xi kiểu `@ẢnhN / @HìnhẢnhN` cũ; đặc biệt không được dùng theo mẫu cũ gọi âm thanh là “hình ảnh”.
5. Người nói và quyền sở hữu âm thanh phải rõ ràng. Đối thoại thông thường có khẩu hình tương ứng; OS/VO không để nhân vật trên màn hình mấp máy môi theo, shot phản ứng của người nghe cũng không chuyển đổi người nói. Mọi lời thoại giữ nguyên ngôn ngữ gốc và từng câu chữ gốc.
6. Hành động viết rõ quá trình hữu hình, tốc độ và trạng thái kết thúc, cảm xúc thể hiện qua tư thế/ánh mắt/hơi thở; không tự ý thêm lời thoại, động cơ, địa điểm, nhân vật hoặc sự kiện trang trí.
7. Kế thừa ánh sáng bối cảnh và phong cách thị giác đã chọn dùng; không dựa vào ví dụ tiếng Anh cũ để tự tạo hoàng hôn, tông lạnh, trang phục hay hướng gió. Đoạn ánh sáng-bóng đổ của mẫu cũ chỉ giữ lại khi đầu vào đã xác nhận thực sự có thông tin tương ứng.
8. Mặc định chỉ dùng âm thanh môi trường và âm thanh hành động thực tế, không tự ý ghép nhạc nền. Chữ trong khung hình tách biệt với phụ đề ngoài khung hình; không được vì mặc định “không chữ” mà xóa bỏ thư từ, biển hiệu, thông tin màn hình trong kịch bản hoặc nhu cầu phụ đề rõ ràng của người dùng.
9. Thời lượng bắt buộc phải rõ ràng trong cấu hình canvas và dung lượng lời thoại, ngay cả khi mẫu viết được chọn không ghi số giây vào nội dung prompt thì cũng không được giao cho mô hình tự ý suy đoán. Giới hạn trên của đơn vị là giá trị nhỏ hơn giữa 15 giây của quy trình này và năng lực mô hình thực tế; nếu không tương thích thì quay lại bước phân cảnh để xác nhận.

## Seedance 2.0 văn bản đa tham chiếu

Kế thừa “cấu trúc ba phần” của mẫu cũ: trước tiên định nghĩa chủ thể/bối cảnh/đạo cụ, sau đó viết toàn bộ các shot theo đúng số shot gốc, cuối cùng đưa ra ràng buộc ngắn gọn về phong cách và độ ổn định. Chỉ áp dụng khi lần này xác nhận dùng mô hình và chế độ đầu vào này; không ép các mô hình khác phải đổi sang bộ cú pháp này.

### Cách điền

- Đoạn đầu tiên gắn mỗi tham chiếu thực tế với hai hoặc ba đặc trưng ổn định đã xác minh, nhân vật dùng `<Chủ thể 1>`, bối cảnh dùng `<Bối cảnh 1>`, đạo cụ dùng `<Đạo cụ 1>`; ba loại nhãn đánh số riêng biệt. Nhãn là định danh nội bộ trong prompt, không phải ID của node.
- Nếu cùng cảnh đã có giải thích tiếp nối được xác nhận, đặt nguyên văn ngay sau phần định nghĩa làm trạng thái khởi đầu của shot đầu tiên. Đoạn đầu tiên của một cảnh mới không gượng ép viết tiếp nối; khi đầu ra của đoạn trước thực tế chưa được chọn dùng thì chỉ ghi trạng thái dự kiến.
- Một shot tương ứng một dòng của bảng phân cảnh gốc, không nhảy shot, không đảo thứ tự. Mỗi shot tổ chức theo trình tự “Cỡ cảnh và chuyển động máy chính → Hành động/Biểu cảm → Vị trí và hướng mặt → Lời thoại/Hiệu ứng âm thanh”.
- Một shot dùng một chuyển động máy chính; nội dung chính dùng số shot gốc, không viết trục thời gian tuyệt đối. Mẫu cũ cho rằng cách diễn đạt số giây chính xác kém ổn định nên dùng cách viết này; thời lượng thực tế vẫn cấu hình trên node và lưu trong ghi chú đơn vị.
- Lời thoại đặt trong ngoặc nhọn `{}`, hiệu ứng âm thanh đặt trong ngoặc góc `<>`; không nhét ID tài sản nội bộ, lệnh gọi công cụ hay ghi chú kiểm duyệt vào prompt thực thi.

~~~text
Định nghĩa [các đặc trưng danh tính ổn định đã xác minh] trong {{ref 1}} là <Chủ thể 1> (Nhân vật A);
Định nghĩa [các điểm neo không gian đã xác nhận] trong {{ref 2}} là <Bối cảnh 1> (Tên bối cảnh);
Định nghĩa [các đặc trưng cấu trúc đã xác nhận] trong {{ref 3}} là <Đạo cụ 1> (Tên đạo cụ).

[Nếu có thì giữ nguyên từng chữ: giải thích đã xác nhận tiếp nối từ shot trước]

Shot 1: [Cỡ cảnh + một chuyển động máy chính]. <Chủ thể 1> ở [vị trí] trong <Bối cảnh 1>, mặt hướng về [hướng],
[diễn biến hữu hình của hành động và biểu cảm đã xác nhận], [tương tác thực tế] với <Đạo cụ 1>.
<Chủ thể 1> nói {Lời thoại gốc}, âm sắc: [đặc trưng giọng nói đã xác nhận hoặc tham chiếu âm thanh thực tế]. <[Nguồn âm thanh cụ thể]>.
Shot 2: [Shot tiếp theo trong bảng phân cảnh gốc, giữ nguyên danh tính, quyền sở hữu đạo cụ và trạng thái kết thúc của shot trước].
[Shot không có lời thoại chỉ ghi Không có lời thoại cùng hiệu ứng âm thanh thực tế; OS/VO dùng chú thích tương ứng và giữ nhân vật không nhép môi]

[Các nhãn ngắn cần thiết của phong cách hiện đã xác nhận]; danh tính chủ thể và khuôn mặt ổn định, hành động liền mạch,
duy trì sự khác biệt nhân vật và quan hệ không gian rõ ràng, không có phân thân vô căn cứ, watermark hoặc chữ phủ ngoài hình.
~~~

Âm sắc chỉ sắp xếp khi có giọng nói. Khi đã có mẫu âm thanh được xác nhận và mô hình hỗ trợ đầu vào đó, gắn âm thanh thật của nhân vật đó; không có mẫu thì không ép người dùng cung cấp. Có thể đề xuất phương án giọng nói ngắn gọn theo các chiều “cảm giác độ tuổi, cao độ, chất giọng trong trẻo/khàn..., độ dày mỏng, phát âm, hơi thở, tốc độ nói, đặc trưng cảm xúc”, khi chưa được xác nhận không được coi giọng mặc định theo giới tính/vai phản diện trong bảng cũ là sự thật. Không cần nhồi đủ cả chín chiều, cũng không được hứa hẹn kiểm soát âm sắc cho mô hình không có năng lực âm thanh.

~~~text
Đối thoại thông thường: <Chủ thể 1> nói {Lời thoại gốc}, âm sắc: [mô tả đã xác nhận]; chỉ người nói này khớp khẩu hình.
Độc thoại nội tâm: <Chủ thể 1> nội tâm OS {Lời thoại gốc}, âm sắc: [mô tả đã xác nhận]; miệng không đóng mở theo âm thanh.
Thuyết minh ngoài hình: Thuyết minh ngoài hình VO {Lời thoại gốc}, [nêu rõ nguồn âm thanh]; nhân vật trong khung hình không nhép môi theo lời thuyết minh.
Không có lời thoại: Không có lời thoại, <[âm thanh môi trường hoặc âm thanh hành động cần thiết]>.
~~~

Gói ràng buộc chỉ thêm những mục đơn vị này cần. Cảnh nhiều chủ thể thông thường có thể nêu rõ số người và đặc trưng nhận diện để chống nhân bản; khi kịch bản thực sự có song sinh thì không được áp dụng quy tắc cũ “cấm nhân vật ngoại hình giống nhau” để xóa nhân vật. Không được vì ví dụ chuyển động nhiều người ở mẫu cũ viết “máy cố định” mà ghi đè lên cảnh quay bám theo đã được người dùng xác nhận.

## Wan 2.6 khung hình đầu đơn ảnh

Đầu vào là một ảnh khung hình đầu đã chọn dùng và một shot đã xác nhận. Dùng đoạn tường thuật tiếng Anh: Tông phong cách → Hành động chủ thể và môi trường → Kết thúc bằng máy quay. Không có khung hình cuối, không dùng mã số tham chiếu; khung hình đầu vẫn truyền vào qua đầu vào ảnh thực tế.

Nhân vật chỉ viết một số ít đặc trưng nhận diện được xác minh từ khung hình đầu, trọng tâm đặt vào việc tiếp theo sẽ chuyển động thế nào. Cảm xúc gợi qua hành động, ví dụ “ánh mắt cụp xuống, đôi vai từ từ hạ thấp” phải là diễn xuất đã xác nhận, không được dùng mẫu để tự ý thêm vào. Không nhồi nhét lặp đi lặp lại các từ như `4K`, `cinematic`, `high quality`, không dịch tiếng Anh để thay đổi ngôn ngữ lời thoại.

~~~text
[A concise sentence expressing the approved visual style.]
[Character name and a few verified identity features] begins in [the exact adopted first-frame state],
then [the confirmed action, pace and emotional progression], ending in [the confirmed end state].
[The verified setting, relevant object and spatial relationship; no invented scenery.]
[Only an already approved and consistent lighting constraint, if necessary.]
"[Nguyên văn lời thoại đầy đủ bằng ngôn ngữ gốc]" — [Speaker] (dialogue / inner monologue, OS / voiceover, VO).
[Specific environmental and action sounds, or No dialogue where applicable.]
Captured in [starting shot size and angle], [the confirmed camera movement and endpoint],
as one continuous shot.
~~~

Khi không có lời thoại thì xóa dòng lời thoại, viết `No dialogue`; khi có OS/VO thì làm rõ nhân vật `silent lips`. Nội dung chính của mẫu không ghi số giây, trường `duration` của node vẫn dùng giá trị đã xác nhận. Định tuyến cũ khớp theo tên không thể chứng minh node Wan ngày nay hỗ trợ âm thanh hay thời lượng tương tự, khi gặp xung đột năng lực thì điều chỉnh phương án và xác nhận trước.

## Mẫu năm phần dùng chung cho khung hình đầu / đầu-cuối

Dùng cho cú máy liên tục đã được người dùng xác nhận: khung hình đầu cung cấp trạng thái khởi đầu, khung hình cuối chỉ dùng khi chế độ hiện tại hỗ trợ và thực sự cần thiết. Mô tả chủ thể bằng văn bản thuần túy, không đánh số tham chiếu khung hình trong nội dung chính; vị trí khung hình đầu-cuối do chế độ/đầu vào thực tế gắn kết.

~~~text
[Visual]
[Character A]: [verified identity anchors], [starting position and posture], [speaking/silent].
[Character B, if present]: [verified identity anchors], [position], [speaking/silent].
[Confirmed setting, relevant prop and approved style.]

[Motion]
0s-[t1]s: [The first confirmed action and state change].
[t1]s-[total]s: [The subsequent confirmed action ending in the adopted end-frame state if supplied].

[Camera]
[Starting size and angle], [one continuous camera path and final framing],
single continuous take, no cuts.

[Audio]
[Actual planned interval]: "[Nguyên văn lời thoại đầy đủ bằng ngôn ngữ gốc]" — [speaker] (dialogue, lip-sync active).
[OS/VO, if present, with silent lips; other characters remain silent].
[Specific environmental and action sounds].

[Narrative]
[The existing dramatic beat and its relation to this confirmed unit; no added event].
~~~

Trục thời gian chỉ dùng khi mẫu này và chế độ thực tế phù hợp, mỗi đoạn tối thiểu 1 giây, phủ liên tục tổng thời lượng đã xác nhận; số giây cần phân bổ theo dung lượng đối thoại và hành động, không chia đều thành các khối bằng nhau, không bịa đặt cam kết kiểm soát chính xác. Trạng thái nói có thể thay đổi theo từng khoảng; khi các nhân vật khác nhau đều có thoại thì ghi rõ ai `speaking` vào lúc nào, các khoảng khác `silent`, không gắn nhãn `silent` vĩnh viễn cho nhân vật.

Khung hình đầu-cuối không được thể hiện dịch chuyển/biến dạng không thể hoàn thành trong thời lượng cho trước, cũng không được dùng “không cắt cảnh” để gộp gượng hai cảnh vốn riêng biệt thành một không gian. Ví dụ của mẫu cũ chứa nhiều phân cảnh nhỏ, nhưng nội dung chính của nó lại yêu cầu một cú máy liên tục; nếu đơn vị đã xác nhận hiện tại có chứa chuyển cảnh cắt thật, hãy quay lại xác nhận ở khâu chế độ/phân cảnh, không tự ý xóa shot để ép vừa mẫu.

## Mẫu đa tham chiếu dùng chung References/Instruction

Áp dụng cho các chế độ đa tham chiếu khác thực sự khả dụng. Giữ lại cấu trúc “Danh sách công dụng tham chiếu + Hướng dẫn thực thi tiếng Anh”, danh tính hình ảnh do tham chiếu thực tế đảm nhận; lời thoại giữ nguyên văn, thời lượng ghi rõ trong cấu hình node.

~~~text
[References]
{{ref 1}}: [Character A identity reference].
{{ref 2}}: [Confirmed scene reference].
[Only list other real inputs; describe their actual type and purpose.]

[Instruction]
[Approved visual style in a short phrase].
Shot [original number]: [Shot size and camera move].
The character from {{ref 1}} [confirmed action and expression],
[explicit screen position, facing direction and interaction],
in the environment of {{ref 2}}.
"[Nguyên văn lời thoại đầy đủ bằng ngôn ngữ gốc]" — [speaker] (dialogue / inner monologue, OS / voiceover, VO).
[Specific physical sounds; other characters' lip-sync state when needed].
Shot [next original number]: [Next confirmed shot with matching continuity].
[Retain the confirmed ending state and exclude only unrequested overlays or duplicates].
~~~

Nếu thực tế có nối vào ảnh phân cảnh đã chọn dùng của shot này, có thể thêm `Use {{ref N}} as the composition reference for shot K`; nếu thiếu ảnh phân cảnh thì không viết câu này và không cấp mã số giả, các tham chiếu tài sản vẫn có hiệu lực. Nếu toàn bộ đơn vị thực sự không có đầu vào media và mô hình cho phép, hãy dùng lộ trình văn bản thuần túy đã xác nhận cùng tên chủ thể dễ đọc, không giả vờ có tồn tại tham chiếu đa nguồn.

Tệp chung cũ vừa viết “một dòng phân cảnh không làm xuyên shot” nhưng lại dùng ví dụ xuyên phân cảnh, đồng thời cấm mọi tham chiếu khi không có ảnh phân cảnh; khi chuyển đổi hãy giữ lại cách viết tách biệt phần tham chiếu và phần nội dung chính, lấy đơn vị đã xác nhận của tập này và đầu vào thực tế làm chuẩn. Đa shot chỉ dùng khi mô hình/chế độ hiện tại và phân nhóm đã xác nhận cho phép, không thể từ mẫu này suy diễn rằng mọi mô hình đa tham chiếu đều hỗ trợ chuyển cảnh quay.

## Từ vựng hành động, âm thanh và góc máy

Thuật ngữ góc máy phải diễn đạt chính xác khung hình, chứ không áp dụng máy móc bảng ánh xạ cũ. Viễn cảnh cực đại dùng `extreme wide shot`, viễn cảnh dùng `wide shot`, toàn cảnh dùng `full shot`, trung cảnh dùng `medium shot`, cận trung dùng `medium close-up`, cận cảnh dùng `close-up`, đặc tả dùng `extreme close-up`. Cận trung không được dịch nhất loạt thành cận mặt (`face close-up`), khi bộ phận bố cục có thể gây hiểu nhầm phải viết rõ điểm cắt khung.

Máy cố định là `static camera`; đẩy vào là `push in`/`dolly in`; kéo ra là `pull back`/`dolly out`; quay bám là `tracking shot`; quay lia phải ghi rõ `pan left`/`right` hoặc `tilt`; nâng hạ là `crane up`/`down`; quay vòng là `orbit around` và nêu rõ hướng. Các động từ không gian như `holding`, `standing beside`, `following behind`, `sitting in` phải nhất quán với khung hình và quyền sở hữu đạo cụ. `handheld`, `slow motion`, `Dutch angle` chỉ xuất hiện khi phân cảnh đã xác nhận có yêu cầu.

Câu mô tả trong mẫu tiếng Anh có thể dùng tiếng Anh, nhưng nguyên văn lời thoại không được dịch. Thời gian đối thoại có thể vắt qua shot phản ứng của người nghe, âm thanh vẫn thuộc về người nói; mối quan hệ có tiếng và không nhép môi của OS/VO phải được làm rõ đồng thời. Việc đọc thành tiếng thông tin thuần chữ, làm sáng từng dòng hoặc thêm tiếng thông báo đều thuộc về phương án trình bày cần xác nhận, không mặc định thêm vào theo mẫu cũ.

## Ghi chép của tập, đối chiếu trước khi thực thi và nghiệm thu

Lưu vào ghi chú sản xuất / nhật ký giai đoạn sẵn có của tập này:

- Mẫu được chọn dùng và lý do, mô hình/chế độ thực tế hiện tại, phạm vi đoạn hoặc shot, thời lượng mục tiêu và quy cách.
- Các đoạn prompt tương ứng với toàn bộ số shot gốc, lời thoại đầy đủ cùng người nói/OS/VO, nguồn âm thanh và yêu cầu khẩu hình.
- Loại tham chiếu thực tế, thứ tự, công dụng, phiên bản tài sản nguồn và node hiện tại; khung hình đầu-cuối ghi rõ vai trò đầu và cuối, các mục chưa sẵn sàng không được xóa bỏ rồi đánh số lại.
- Trạng thái bắt đầu của shot đầu tiên, kết quả đã chọn dùng hoặc căn cứ lập kế hoạch của đoạn trước, trạng thái kết thúc và cách kết nối với đoạn tiếp theo.
- Toàn văn prompt thực thi và phạm vi người dùng đã xác nhận; nội dung chính của mẫu không trộn lẫn báo cáo kiểm duyệt, ý kiến kiểm duyệt lưu ở phần ghi chú dễ đọc.

Sau khi ghi xong, dùng hàm node đọc lại prompt, cấu hình, dây nối và đường cơ sở đầu ra để xác nhận thứ người dùng phê duyệt chính là phương án thực tế này. Trạng thái tạo sinh tuân thủ [Thực thi Canvas](../canvasOperations.md); trạng thái `generating`, `idle` sau khi reload hoặc đầu ra cũ không thể chứng minh lần tạo sinh này đã thành công.

Khi nghiệm thu, phải xem xét trong media thực tế: danh tính, tiếp xúc hành động/đạo cụ, vị trí trái-phải và ánh nhìn của nhân vật, thứ tự shot, tính trọn vẹn của đối thoại, nguồn âm thanh và khẩu hình, đoạn cuối có bị cắt cụt hay không, cũng như trạng thái tiếp giáp thực tế giữa đoạn trước và đoạn sau. Ghi rõ từng mục bằng chứng đã xem và vị trí vấn đề. Khi công cụ hiện tại không thể phát/hiểu video hoặc đọc rãnh âm thanh, người dùng sẽ xem trước và báo cáo lại, ghi nhận trạng thái “Chờ người dùng xác minh”; đường dẫn tệp và trạng thái thành công không thể mạo nhận là đã xem, đã nghe. Trước khi người dùng chọn dùng, video tạo sinh thành công vẫn chỉ là bản ứng cử.

Căn cứ `data/modelPrompt/video/seedance2Multi-parameterMode.md`, `wan2.6Single-imageFirstFrameMode.md`, `universalFirstAndLastFrameMode.md`, `universalMulti-parameterMode.md` và `src/routes/production/workbench/generateVideoPrompt.ts` trong v1.1.8 (cd3e7c4). Cú pháp và hiệu quả được mô tả trong các mẫu cũ không phải là cam kết hiệu năng thực tế đối với các mô hình hiện tại.
