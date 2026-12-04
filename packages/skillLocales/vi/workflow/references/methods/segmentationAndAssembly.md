# Phân đoạn và lắp ghép

Dùng khi ước lượng thời lượng ở S0 và chia phân cảnh ở S4: một câu chuyện cần tạo bao nhiêu clip, mỗi clip chứa bao nhiêu cú máy, cắt ở giây nào, và cách nối giữa các clip. Cách quyết định hình ảnh của từng cú máy và sắp xếp các khối không thuộc bài này.

## 1. Xác định hình thái trước

Người dùng đưa ra bao nhiêu hành động: một = **đơn cú máy**; có đối đáp qua lại = **cảnh (scene)**; có mở - thừa - chuyển - hợp = **phân đoạn (sequence)**. Xác định sai hình thái thì phía sau đều phải làm lại.

## 2. Ước lượng thời lượng và số clip

**Thời lượng = cộng từng hạng mục + lấy lớn nhất cho phần song song + cộng dồn cho phần tuần tự**, không phải lấy số chữ nhân hệ số. Ước lượng riêng năm hạng mục: đọc xong lời thoại, hoàn thành hành động, nhận diện thông tin trong khung hình, khoảng ngừng phản ứng, chuyển cảnh. Đoạn vừa nói vừa làm được thì lấy thời lượng lớn nhất; đoạn bắt buộc xem xong mới phản ứng thì cộng lần lượt.

> Ví dụ tính: lời thoại mất 12 giây, vừa nói vừa dán kín thùng hết 8 giây, phần chồng lấn tính 12 giây; sau đó đọc niêm phong 4 giây, phản ứng 2 giây, chuyển cảnh 2 giây, tổng khoảng 20 giây. Nếu việc dán thùng phải đợi nói xong mới bắt đầu thì cộng tuần tự.

Khi mới có tóm tắt cốt truyện mà chưa có chi tiết, ước lượng theo khoảng nhịp nhìn thấy được (mỗi chỉ dẫn hành động `△` và mỗi lượt thoại tính một nhịp): 60 giây khoảng 12–24 nhịp, 90 giây khoảng 18–36 nhịp, 120 giây khoảng 24–48 nhịp; ghi rõ giả định.

Ghi riêng bốn loại thời lượng, không suy ngược lẫn nhau: thời lượng cần cho diễn biến truyện, giới hạn tối đa một lần tạo của mô hình, tổng thời lượng tư liệu tạo sinh, thời lượng bản dựng cuối cùng.

**Ra bảng phân cảnh trọn tập trước rồi mới gom clip.** Lần lượt từng cảnh ước lượng số giây của từng cú máy, viết thành bảng phân cảnh trọn tập, sau đó mới gom thành các clip theo giới hạn mỗi lần tạo; không định trước "6 clip × 15 giây" rồi nhồi nội dung cho đều vào đó.

**Viết xong bảng phân cảnh, cộng từng cú máy kiểm tra lại tổng thời lượng một lần.** Nếu lệch quá 10% so với thời lượng tập đã chốt thì cắt bớt hoặc gộp cú máy ngay tại chỗ, không kéo sang lúc viết prompt mới sửa. Chốt xong việc gom clip thì quay lại bảng tài nguyên cập nhật các hạng mục đang chờ theo số lượng clip.

**Số clip = ⌈Tổng thời lượng ÷ Giới hạn một lần tạo⌉.** Giới hạn một lần tạo tính theo năng lực của mô hình sử dụng (lấy theo giao diện nền tảng hoặc tài liệu mô hình); đổi mô hình thì chỉ đổi giới hạn, công thức giữ nguyên. Đây là công thức dự toán, không phải công thức chất lượng: nó chỉ trả lời "cần tạo mấy lần", không trả lời "nên cắt vụn đến mức nào".

- n−1 clip đầu điền sát giới hạn tối đa, clip cuối nhận phần dư; nếu phần dư ngắn hơn giới hạn tối thiểu một lần tạo của mô hình (thường là 4 giây) thì đổi sang chia đều.
- Chỉ tách tại điểm giới hạn tối đa: 70 giây với giới hạn 30 giây thì chia thành 30 + 30 + 10, không chia thành 25 + 25 + 20 — thêm một nhát cắt là thêm một lần tái tạo lại cả thế giới.
- Khi chưa chạm giới hạn thì lấp bằng nội dung thật: góc máy đối đáp, cú máy chèn chi tiết, khung cảnh môi trường, khoảng ngừng nhịp ngắn; không dựa vào việc làm chậm chuyển động.
- Đặt thời lượng tạo sinh đúng bằng độ dài thực tế mà clip này cần, việc chuyển cú máy viết thẳng trong phần mô tả chính, không dựa vào công tắc tự động chia đa cú máy của nền tảng.

| Tổng thời lượng | Giới hạn một lần | Số clip | Từng clip |
|---|---|---|---|
| 15 giây (3 cú máy 4 + 5 + 6 giây) | 15 giây | 1 | 15 giây, 3 cú máy với 2 lần cắt thẳng |
| 70 giây | 30 giây | 3 | 30 + 30 + 10 |
| 90 giây | 15 giây | 6 | 6 × 15 |

Tách ba cú máy của cùng một cảnh thành ba đoạn ngắn độc lập sẽ phải trả giá bằng ba lần khởi tạo lại, ba lần chỉnh sáng lại, ba lần đổi mặt lại.

## 3. Clip tạo sinh là đơn vị sản xuất, cú máy là đơn vị quan sát

Cảnh chứa mạch diễn liên tục; clip là một lần tạo sinh; cú máy là đơn vị quan sát nằm trong clip. Một clip có thể chứa nhiều cú máy, dùng chung một bản prompt, một nút video và một lần tạo sinh, không lập mỗi dòng trong bảng phân cảnh thành một nút riêng.

**Chọn ranh giới clip tại bốn điểm sau**: kết quả hành động, phản ứng lượt lời, tiết lộ thông tin, thay đổi mục tiêu giai đoạn. Không nhồi đầy máy móc theo giới hạn mô hình; cố gắng giữ trọn vẹn một cú trao nhận, tiếp xúc hoặc phản ứng quyết định trong cùng một lần tạo sinh.

> Ví dụ: Giáp đặt bức thư lên bàn, Ất đọc xong ngẩng mắt lên — kết thúc clip 1 ngay sau khi Ất đọc xong và ngẩng mắt, clip 2 bắt đầu từ trạng thái đã đạt được này. Nếu cắt đúng lúc "tay vừa chạm vào thư", rồi sang clip sau lại tự dưng thành đã đọc xong thì đó là cách làm sai.

**Bảng phân cảnh chỉ dừng ở chữ viết và số cú máy.** Đầu vào của chế độ tạo trực tiếp đa tham chiếu là ảnh tài nguyên cộng chữ viết, không cần ảnh khung hình đầu ở giữa; không tạo trước một ảnh khung hình đầu cho từng clip.

## 4. Thẻ cú máy: mỗi cú máy phải trả lời được điều gì

Một cú máy điền đủ bốn cột:

| Cột | Nội dung |
|---|---|
| Tư liệu | Địa điểm, nội/ngoại cảnh, thời gian, tất cả người trong khung hình và trạng thái, đạo cụ, hành động 1–3 câu, nguyên văn lời thoại, số giây |
| Dàn cảnh (Blocking) | Mục tiêu của cú máy này (một câu); nhiệm vụ (nhân vật làm gì để đạt điều mình muốn, một động từ: thẩm vấn, vạch trần, làm nhục); biến đổi (từ đầu đến cuối đã thay đổi gì); di chuyển vị trí; diễn xuất |
| Máy quay | Cỡ cảnh, tiêu cự, góc máy, chuyển động máy |
| Dựng phim | Số giây tại điểm cắt, quan hệ với cú máy trước và sau |

Tư liệu và máy quay chỉ cần nhìn tài liệu là điền được; **dàn cảnh điền không đầy mới là vấn đề thật sự** — thiếu một trong hai yếu tố mục tiêu hoặc nhiệm vụ thì chắc chắn không viết được prompt cho cú máy đó.

- **Mỗi cú máy phải trả lời được "đã thay đổi gì"**: một câu mở đầu, một câu kết thúc; hai câu giống nhau thì cắt bỏ cú máy này.
- **Một người nói một điểm chia cắt**: một cú máy một người một câu thoại, câu trả lời đưa sang cú máy tiếp theo. Hai người đối đáp đi theo góc máy đối đáp (shot/reverse-shot): hai góc máy viết vào bảng điểm cắt của cùng một clip, chứ không nhồi hai câu thoại vào cùng một cú máy.

## 5. Có những nội dung phải sửa ở kịch bản, không sửa ở prompt

Mô hình không quay nổi không phải do cách dùng từ chưa khéo. Bốn nhóm sau phải sửa ngay từ khâu phân cảnh:

- **Đổi hành động chuyển tiếp thành trạng thái**: "đang ném, cánh tay đã vung rộng, trọng tâm đã dồn sang chân trước" thì làm được; "thò tay vào túi, rút ra, vung lên" sẽ bị sụp.
- **Một cú máy có hai hành động lớn thì tách**: phá cửa đứng riêng một cú máy đặt ở đầu chuỗi hành động, bước lại gần tách sang một cú máy khác; nếu không nhân vật đi đến cửa sẽ bắt đầu lề mề.
- **Tổng lượng hành động không vượt quá thời lượng khả dụng**: nhồi 20 giây hành động vào 8 giây chắc chắn sẽ bị nén thành mớ hỗn loạn.
- **Cùng khung hình có hơn 15 người thì đổi cách viết**: làm đám đông thành một tài nguyên riêng, thêm vài nhân vật phụ ở tiền cảnh, viết "mép khung hình đều là thân người", không ghi số lượng cụ thể.

## 6. Đơn cú máy hay đa cú máy

Hỏi trước "một góc máy có quay hết được không". Nếu quay hết được và không có các lý do bên dưới thì giữ đơn cú máy.

Lý do chuyển sang đa cú máy: người dùng yêu cầu cắt dựng hoặc montage; cú máy chèn chi tiết, góc máy đối đáp; một góc máy không chứa nổi hành động đó; chi tiết then chốt cần đặc tả; hai phản ứng xảy ra đồng thời phải nhìn từ hai góc khác nhau; một cảnh cần đồng thời địa lý, phản ứng và chi tiết; dạng trailer, mảnh ghép, ký ức, giấc mơ, cú va đập, cắt đúng nhịp nhạc. "Muốn cắt cho đẹp" không phải lý do; ngay cả "va đập" hay "khớp nhịp" cũng phải chỉ ra được số giây và hành động cụ thể.

Đa cú máy viết trong cùng một clip, bên trong cắt thẳng, không tách thành nhiều lần tạo sinh — tách ra là mỗi lần một thế giới mới.

## 7. Kỷ luật điểm cắt

- **Liệt kê đầy đủ mọi điểm cắt, ghi theo số giây tuyệt đối**: "Cắt thẳng tại 0.0 giây / 3.5 giây / 6.5 giây". Mọi giây nằm ngoài bảng này mô hình đều sẽ tự bịa ra. Cuối phần mô tả thêm một câu khóa: "Mọi lần đổi góc máy đều nằm trong bảng điểm cắt này và thực hiện đúng theo số giây."
- **Cắt giữa lúc đang hành động, tại khung hình hành động chưa hoàn tất**; cắt ở chỗ đứng yên, khán giả sẽ thấy bị "khựng nhảy". Cú máy chốt điểm neo (hook) cuối tập của phim nhiều tập phải dừng ở đỉnh cao treo lơ lửng (ví dụ tay giơ giữa không trung chưa hạ xuống, sự thật vừa lộ một nửa, đồng tử co rút khựng lại, và giữ tư thế đó trong 0,5 giây trước khi hết clip để chừa biên độ dựng), không viết thêm nhịp hạ màn làm xì hơi; cú máy chốt hook quan trọng cuối tập nên tách clip riêng khỏi đoạn chuyển cảnh trước đó để tiện sửa riêng và mài sắc lực kéo người xem.
- **Đầu và cuối mỗi clip chừa 0,5 giây**: hành động chỉ bắt đầu sau 0,5 giây và hoàn tất trước khi kết thúc 0,5 giây để dành chỗ cho khâu dựng.
- Phần nội dung chính không dùng "sau đó / tiếp theo / ngay sau đó" để mô tả điểm cắt; mờ dần vào/ra, chồng hình, hiệu ứng chuyển cảnh tuyệt đối không viết cái nào, chỉ dùng cắt thẳng.

## 8. Trạng thái mở đầu: giây thứ 0 phải đủ quân số

Nếu không chốt cứng trạng thái mở đầu, mô hình sẽ tốn ngân sách quay trước một cảnh trống đẹp mắt rồi mới để nhân vật đến muộn và đứng ở vị trí ngẫu nhiên. Mỗi clip đều phải viết một đoạn **trạng thái mở đầu**: mọi người đã có mặt đúng vị trí, ai ở đâu, hướng về gì, trên tay cầm gì, điều gì đã đang diễn ra, rồi chốt một câu khóa: "Tất cả chủ thể đã vào vị trí, sau đó không còn ai bước vào khung hình." (Khi kịch bản yêu cầu có người bước vào khung hình, ghi rõ số giây bước vào và hướng bước vào.)

- Cú máy đầu tiên của clip đa cú máy có thể dành 0,5–1 giây để định vị không gian: cỡ cảnh rộng hơn, đủ mặt mọi người tại vị trí, không thoại, không hành động. Giây này không đặt lời thoại.
- Khi nối tiếp cảnh trước, đưa phần đuôi lời thoại của cảnh trước vào đầu đoạn này để khẩu hình và ngữ điệu khớp nối được với nhau.
- Khi chỉ có một người và không có phối hợp động tác thì chỉ cần chữ viết là đủ; khi nhiều người phối hợp và cần tái hiện lộ trình di chuyển, có thể xuất thêm một sơ đồ vị trí đứng nền trắng (chỉ vẽ nhân vật và chú giải, không vẽ lưới nền). Đó là sơ đồ minh họa, không phải khung hình đầu, không dùng làm tham chiếu bối cảnh.

## 9. Liên kết liên tục giữa các clip

**Mỗi clip là một hồ sơ niêm phong**: mô hình không có ký ức về clip trước đó. Khi tách thành nhiều clip, mỗi clip phải viết lại hướng sáng, góc máy, trang phục, vết thương, đạo cụ, phương hướng; tuyệt đối không viết các từ trỏ về trước như "nối clip trước", "như trên", "tiếp tục".

Trạng thái mở đầu của clip sau phải đối chiếu với **phần kết thực tế của clip đã duyệt** theo bảy hạng mục: vị trí, hướng mặt/hướng thân, vật cầm trên tay, tiến độ hành động, biến đổi trạng thái, thông tin đã biết, âm thanh đang kéo dài. Khi chưa có video thực tế, có thể viết trạng thái đầu - cuối dự kiến theo kịch bản trước và ghi chú rõ là kế hoạch.

**Mỗi nhát cắt phải bàn giao đủ sổ sách**, điền theo nhóm bị tác động:

| Nhóm | Hạng mục đối chiếu |
|---|---|
| Người | Nhân vật có mặt, mục tiêu đường nhìn, quan hệ trái - phải, tiến triển cảm xúc |
| Địa điểm | Địa lý bối cảnh, hướng màn hình, hướng ánh sáng |
| Vật và trạng thái | Trang phục, vết thương, đạo cụ, trạng thái bàn tay, máu/tuyết/bùn/mồ hôi/nước/lửa/khói, trạng thái vật thể |
| Cấm | Đặt lại hành động từ đầu, dịch chuyển tức thời, đổi khoảng cách tới mốc cố định không có động cơ, sau cắt tự nhiên thêm người thêm đồ |

Mỗi cú máy rà thêm năm câu khóa: chiếm chỗ khung hình đầu (ngay khung hình đầu tiên sau cắt thẳng đã có gì), ai đứng bên nào cách ai bao xa, hướng nhìn và hướng thân, khoảng cách tới mốc cố định, sau khi cắt điều gì bắt buộc không đổi. **Độ gần với mốc cố định phải viết riêng**: gắn người với khung cửa, cây cột, mép bàn sẽ giữ được cả nhân vật lẫn không gian không bị trôi.

Lấy khung hình cuối của clip trước làm khung hình đầu của clip sau (nối tiếp khung hình cuối) là giải pháp có điều kiện, không phải mặc định: chỉ dùng khi tách clip xong thật sự không nối được và điểm nối là cận cảnh; điểm nối là cảnh rộng thì đổi sang viết lại hướng sáng và hình học không gian.

## 10. Hằng số đi trước

Những thứ bắt buộc giống hệt nhau trong từ hai prompt trở lên phải được viết thành hằng số nguyên văn ở cấp dự án trước khi khởi công: mô tả ngoại hình, bản đồ không gian, quy ước ánh sáng, âm sắc, các câu khóa thường dùng (phong cách hình ảnh không đưa vào prompt video mà đi qua ảnh tham chiếu). Chỉ có một tiêu chuẩn duy nhất: nó phải hoàn toàn giống nhau ở từ hai cú máy trở lên. Không trả lời được câu này thì không đưa vào hằng số.

Hằng số viết ở một vị trí cố định — nút văn bản hằng số trên bảng làm việc (canvas) hoặc tệp trạng thái dự án, không viết vào `AGENTS.md` (nơi đó chỉ đặt phong cách hình ảnh và tùy chọn ưu tiên); sang từng cú máy chỉ sửa hành động, trục thời gian, góc máy, góc nhìn và các câu khóa riêng của cú máy đó, phần còn lại dán nguyên văn. Đổi cách diễn đạt đồng nghĩa với việc bảo mô hình lấy mẫu lại: hai cú máy liền kề mà trang phục, màu tóc, giọng vùng miền của cùng một nhân vật hơi khác đi một chút, khán giả không chỉ ra được lạ ở đâu, chỉ thấy "không phải cùng một bộ phim".
