# Kiến thức prompt ảnh phân cảnh và khung hình đầu tiên

Dùng cho lộ trình khung hình đầu tiên hoặc đơn vị sản xuất được người dùng xác nhận cần ảnh phân cảnh. Đầu vào là bảng phân cảnh đã xác nhận và các ảnh tài sản đã được chọn dùng; đây là bước chuyển cùng một khung hình đó thành mô tả mà mô hình có thể thực thi, không phải sáng tác lại cốt truyện lần thứ hai. Trước tiên đọc tài liệu này; khi liên quan đến phong cách thì chỉ đọc mục đã xác nhận trong [Phong cách hình ảnh](visualStyles.md); nếu thiết kế tài sản nhân vật/bối cảnh bị thiếu mục thì quay lại [Thiết kế tài sản](assetDesign.md) và giai đoạn tài sản.

## Đầu vào và ranh giới mô hình

Kỹ thuật viết prompt chung của v1.1.8 cung cấp hai bộ mẫu ảnh tham chiếu: đoạn văn bản (vốn viết bằng tiếng Trung) cho Seedream và JSON tiếng Anh cho Nanobanana/Gemini, với điều kiện tiên quyết là đã có ảnh tham chiếu thực tế. Đây là các mẫu viết phiên bản cũ, không bảo đảm mô hình cùng tên hiện nay hỗ trợ y hệt kiểu đầu vào, trường prompt phủ định hay tham số như vậy.

Hãy lựa chọn theo đúng mô hình của node hiện tại và schema đầy đủ: Seedream có thể áp dụng mẫu đoạn văn dưới đây; Nanobanana/Gemini có thể áp dụng mẫu có cấu trúc; các mô hình tạo ảnh khác đã được xác nhận vẫn giữ nguyên các ràng buộc về khung hình và tính nhất quán, chỉ điều chỉnh sang cách diễn đạt prompt mà mô hình đó hỗ trợ. Khi chưa chỉ định mô hình, cần đối chiếu các lựa chọn khả dụng trước, không mặc nhiên áp dụng "mặc định Seedream" của tài liệu cũ; tuyệt đối không vì thiếu ảnh mà lén chuyển quy trình sản xuất giữ nhất quán theo tham chiếu thành tạo ảnh từ văn bản thuần túy.

Ảnh tham chiếu phải được truyền vào thực tế thông qua node tư liệu và đường nối trong [Thực thi trên Canvas](../canvasOperations.md). Các ký hiệu cũ như `@ảnhN`, `reference_images`, `ControlNet` chỉ là phần giải thích thích ứng của tài liệu cũ, không thêm thủ công các tham số này vào yêu cầu Canvas hiện tại. Ví dụ dưới đây dùng `{{ref N}}` thường gặp ở hệ thống chủ; số thứ tự chính thức bắt buộc phải lấy từ kết nối và thứ tự sắp xếp thực tế hiện tại, nếu bộ điều hợp thực tế dùng cú pháp khác thì phải xác minh ánh xạ trước.

## Từ phân cảnh đến một khung hình đơn

Giữ lại trọn vẹn chủ thể, đồ vật then chốt, tầng lớp không gian, mối quan hệ và cảm xúc trong khung hình; về mặt thời gian chỉ lấy đúng trạng thái mà một khung hình này có thể biểu đạt, còn động tác tiếp theo vẫn giữ lại trong phần mô tả video. Khi bị giới hạn độ dài từ, hãy cắt giảm từ bổ nghĩa trước, tuyệt đối không được xóa các thông tin tự sự như bức thư, biển chỉ dẫn, quan hệ tiếp xúc.

| Tính chất đầu vào | Xử lý cho khung hình đơn | Phần mô tả video giữ lại gì |
|---|---|---|
| Khoảnh khắc tĩnh: dừng bước ngước nhìn, đứng sững chăm chú, cười lạnh, cúi đầu viết trên bàn | Giữ nguyên trực tiếp trạng thái đó, không đổi thành "sắp sửa" | Chỉ viết diễn tiến động tác khi phía sau có thay đổi |
| Quá trình liên tục: đi qua hành lang dài, vung kiếm chém xuống, quay người rời đi | Lấy trạng thái cô đọng khởi đầu thực tế của động tác đã xác nhận, không vẽ trạng thái kết quả hay tư thế chuẩn bị trừu tượng | Toàn bộ quỹ đạo, tốc độ, trạng thái kết thúc và trình tự thời gian |
| Biến đổi cỡ cảnh: toàn cảnh→trung cảnh, cận cảnh→đặc tả | Lấy chính xác cỡ cảnh khởi đầu bên trái; toàn cảnh không được tự ý nâng thành đại toàn cảnh | Toàn bộ đường chuyển động máy quay và điểm dừng khung |
| Mờ dần từ màn hình đen, hòa chuyển | Phân biệt chuyển cảnh với ảnh nội dung khả dụng đầu tiên; khi mô hình cần tham chiếu nhận diện rõ ràng thì không lấy ảnh đen toàn bộ làm tham chiếu danh tính ổn định | Vị trí diễn ra chuyển cảnh đã xác nhận; khi xung đột năng lực thì hỏi phương án xử lý |
| Đã xác định khung hình cuối | Dùng trạng thái kết thúc đã xác nhận của đơn vị đó, giữ nhất quán danh tính/không gian với khung hình đầu | Những thay đổi thực sự diễn ra giữa khung đầu và khung cuối |

Chỉ khi bảng phân cảnh thực sự mô tả "thanh kiếm đã giơ lên quá đầu rồi chém xuống", khung hình đầu tiên mới chọn trạng thái giơ kiếm; không thể chỉ dựa vào từ "vung kiếm" mà tự bịa ra cách cầm sai, hướng mũi kiếm hay mục tiêu tấn công. Việc chuyển đổi không phải là đẩy mọi động từ lùi về trạng thái chưa bắt đầu.

### Ánh xạ trường thông tin

| Thông tin phân cảnh | Vị trí đặt trong prompt ảnh |
|---|---|
| Bối cảnh, chủ thể, đồ vật và mô tả khung hình | Đoạn chính khung hình / `scene_and_framing` + `subject_and_action`, giữ lại từng mục |
| Cỡ cảnh, góc máy | Nêu rõ bố cục, phạm vi cắt khung, hướng quan sát; từ vựng xem tại [Kiến thức góc máy](shotCraft.md) |
| Động tác, tư thế, hướng quay, không gian | Dựa theo phán đoán khung hình đầu để giữ trạng thái khoảnh khắc đó, đồng thời ghi rõ ai ở bên trái/phải, nhìn ai, cầm vật gì |
| Cảm xúc | Biểu cảm, ánh mắt, cơ mặt hoặc tư thế đã xác nhận, không đổi sang cảm xúc khác |
| Ánh sáng và phong cách bối cảnh đã chọn | Kế thừa từ tham chiếu thực tế, không tự tạo phương án chữ mâu thuẫn |
| Chuyển động máy, lời thoại, hiệu ứng âm thanh | Giữ lại ở phần mô tả video của tập này, không viết thành phụ đề trên ảnh, ảnh ghép chuyển động hay chữ mô tả âm thanh |
| Nguồn tài sản | Đầu vào media thực tế tương ứng với công dụng; văn bản trên Canvas ghi rõ node nguồn/phiên bản/node tham chiếu của tập này |

Kỹ thuật chung cũ yêu cầu ba đoạn "Khung hình→Ánh sáng→Phong cách", nhưng tài liệu bảng điều khiển cuối cùng lại loại trừ thiết kế ánh sáng độc lập. Ở đây giữ lại nguyên tắc ưu tiên khung hình cùng ràng buộc phong cách ngắn gọn, mặc định ánh sáng do ảnh bối cảnh đã chọn đảm nhận; chỉ bổ sung khi người dùng/bảng phân cảnh đã xác nhận yêu cầu rõ ràng ràng buộc bằng chữ và khớp với tham chiếu, không tự ý điền bù các trường ánh sáng của mẫu cũ.

## Vị trí và danh tính

Đọc điểm chuẩn của cảnh hiện tại và các điểm thay đổi từ bảng phân cảnh đã xác nhận, kế thừa vị trí trái/phải, trước/sau, hướng quay và quyền sở hữu đạo cụ. Khi thiếu hướng quay rõ ràng, có thể đề xuất phương án dựa trên đối tượng tương tác, tuyệt đối không quyết định ngẫu nhiên độc lập ở từng ảnh; các thiếu sót ảnh hưởng đến tính liên tục phải quay lại bảng phân cảnh để xác nhận trước.

Hai nhân vật đối thoại có thể viết là "`{{ref 1}}` ở phía trước bên trái, mặt xoay 3/4 chính diện hướng sang phải nhìn về phía `{{ref 2}}`; `{{ref 2}}` ở phía sau bên phải, mặt hướng sang trái"; không thể chỉ viết "hai người đối thoại" để mô hình tự ý tráo đổi danh tính. Cảnh qua vai phải nêu rõ nhân vật nào là vai lưng ở tiền cảnh, nhân vật nào ở vị trí tiêu điểm. Nhân vật chỉ được đổi hướng tại điểm thay đổi đã có trong bảng phân cảnh, sau đó tiếp tục kế thừa trạng thái mới.

Giữ lại nguồn gốc riêng và đặc điểm nhận diện ổn định cho từng nhân vật khác nhau; tránh tạo bản sao giống hệt nhau, nhưng không được xóa bỏ nhân vật giống nhau nếu cốt truyện thực sự yêu cầu. Hình ảnh trong gương hoặc mặt nước vẫn thuộc về nhân vật gốc, tuân thủ [Không gian và tính liên tục](shotCraft.md#khong-gian-va-tinh-lien-tuc), không vì "ảnh gương" mà thêm một người thật, cũng không lật ngược máy móc mọi hình phản chiếu.

## Mẫu tham chiếu dạng đoạn văn cho Seedream

Chỉ điền một phiên bản cho một cảnh quay hiện tại; mọi số thứ tự, chủ thể và nội dung đều phải được thay thế bằng đầu vào đã xác minh. Dưới đây là mẫu nội dung prompt, không phải tham số API:

~~~text
{{ref 1}} là tham chiếu nhân vật A, {{ref 2}} là tham chiếu nhân vật B, {{ref 3}} là tham chiếu bối cảnh này.

[Khung hình] Trong không gian đã xác nhận của {{ref 3}}, [cỡ cảnh khởi đầu và góc máy].
{{ref 1}} đứng ở [vị trí rõ ràng], mặt hướng về [hướng/đối tượng], [động tác và biểu cảm tại khoảnh khắc đó];
{{ref 2}} đứng ở [vị trí rõ ràng], [trạng thái và quan hệ tương tác].
[Các đồ vật then chốt khác, tầng lớp không gian và thông tin nhìn thấy được trong bảng phân cảnh, không lược bớt và không thêm mới].

[Phong cách & Tính nhất quán] [Các điểm neo ngắn gọn cần thiết của phong cách đang được xác nhận].
Giữ nguyên khuôn mặt, kiểu tóc, trang phục và trạng thái đã định của từng nhân vật tham chiếu; kế thừa không gian và ánh sáng đã định từ tham chiếu bối cảnh.
Chủ thể rõ nét, [yêu cầu chất lượng nét vẽ/chất liệu phù hợp phong cách hiện tại]; không có phụ đề ngoài khung hình, watermark hay chữ giao diện đè lên ảnh.
~~~

Các chủ thể trong phần nội dung phải liên kết rõ ràng thông qua ký hiệu tham chiếu thực tế và tên gọi tương ứng, không thể chỉ liệt kê tham chiếu ở phần mở đầu rồi trong nội dung lại viết mơ hồ là "anh ấy/cô ấy". Không chèn thêm một bản diễn đạt lại bằng tiếng Anh khiến mô hình tạo ra hai khung hình khác nhau. Mẫu cũ không có đoạn từ phủ định riêng; hiện tại nếu chỉ lộ ra một chuỗi `prompt` duy nhất thì hãy viết các hạng mục cần loại trừ trực tiếp vào nội dung, không tự bịa ra tham số `negativePrompt`.

## Mẫu tham chiếu có cấu trúc cho Nanobanana/Gemini

Đây là văn bản có cấu trúc được truyền vào `prompt`; các trường JSON là cách tổ chức khi viết, không đồng nghĩa với việc API của mô hình hiện tại thực sự tồn tại các tham số này. Ảnh tham chiếu vẫn cần được kết nối thực tế, không thể chỉ ghi URL vào bên trong JSON.

~~~json
{
  "role": "Create the confirmed storyboard frame while preserving the identities and spatial continuity of the supplied references.",
  "character_reference": [
    {
      "image": 1,
      "ref": "{{ref 1}}",
      "description": "Two or three verified identity and wardrobe features of character A."
    }
  ],
  "continuity_rules": [
    "Preserve the confirmed face, hairstyle, wardrobe and prop ownership.",
    "Keep the adopted environment and its established lighting.",
    "Change only the framing, pose and expression specified by this shot.",
    "Do not introduce additional characters."
  ],
  "shot": {
    "scene_and_framing": "Verified scene reference, starting shot size, camera angle and visible spatial layers.",
    "subject_and_action": "Every confirmed visible subject and object; exact starting or static state, screen position, facing direction, eye line and expression.",
    "style": "Only the approved style anchors and appropriate image quality description."
  },
  "negative": "Unrequested subtitles, watermark, UI overlays, identity drift, extra characters, incorrect prop ownership."
}
~~~

Phần tham chiếu nhân vật có thể có nhiều mục, số thứ tự phải giữ nguyên theo chuỗi đầu vào tổng thể thực tế, không được đánh số lại đầu vào thứ 3 toàn cục thành "Nhân vật 1". Tham chiếu bối cảnh/đạo cụ trong `shot` phải trỏ rõ tới số thứ tự thực tế, không mạo danh nhân vật. Khi thực sự cần ràng buộc ánh sáng bằng chữ đã xác nhận thì có thể thêm trường `lighting`; nếu không có nhu cầu đó thì không thiết kế thêm chỉ để lấp đầy mẫu cũ. Trường `negative` chỉ là mục loại trừ bằng văn bản trong prompt; việc có hỗ trợ tham số phủ định độc lập hay không vẫn phải căn cứ theo schema của node.

## Ví dụ chuyển đổi khung hình đơn

Bảng phân cảnh đã xác nhận là: "Lối ra sảnh ga, biển chỉ dẫn bên phải; Nhân vật A đeo ba lô dừng bước ngước nhìn, tay nắm chặt vé tàu, vị trí trước bên trái, mặt xoay 3/4 chính diện hướng sang phải; toàn cảnh cố định; căng thẳng nhưng đã hạ quyết tâm." Đầu vào thực tế là bốn ảnh tham chiếu: nhân vật, ba lô, vé tàu và sảnh ga.

Có thể viết như sau:

~~~text
{{ref 1}} là nhân vật A, {{ref 2}} là ba lô, {{ref 3}} là vé tàu, {{ref 4}} là sảnh ga.
[Khung hình] Bố cục toàn cảnh lối ra của {{ref 4}}, bên phải giữ nguyên biển chỉ dẫn đã xác nhận. {{ref 1}} dừng bước ở vị trí trước bên trái, thân người xoay 3/4 chính diện hướng sang phải, ngước nhìn biển chỉ dẫn bên phải, vai đeo {{ref 2}}, tay nắm chặt {{ref 3}}; ánh mắt căng thẳng nhưng kiên định. Giữ nguyên quan hệ không gian trước sau của sảnh ga.
[Phong cách & Tính nhất quán] Kế thừa phong cách đã xác nhận cùng hình tượng tham chiếu và trạng thái bối cảnh; chủ thể rõ nét, không có thêm phụ đề, watermark hay chữ giao diện đè lên ảnh.
~~~

Không được đổi "dừng bước ngước nhìn" thành "sắp ngẩng đầu lên", không được làm sót vé tàu, không được thêm cánh hoa rơi chỉ để ảnh đẹp hơn, cũng không được viết đám đông hay màu đèn chưa xác nhận thành sự thật. Lời thoại và âm thanh môi trường nhà ga trong video được giữ riêng ở phần mô tả video, không xuất hiện trong prompt của khung hình đơn.

## Kiểm tra chất lượng và độ trung thực

- Đối chiếu ngược từng mục với bảng phân cảnh: chủ thể/đồ vật then chốt đã đầy đủ chưa, bối cảnh có đúng cùng một địa điểm không, cỡ cảnh/góc máy khởi đầu đã chuẩn xác chưa, ngữ nghĩa động tác và cảm xúc có nhất quán không, hướng quay có bám sát điểm chuẩn không.
- Từ ngữ phong cách và chất lượng ảnh chỉ mang tính bổ trợ; tránh nhồi nhét từ ngữ làm lấn át chủ thể khung hình. Kỹ thuật cũ liệt kê `film grain`, làm mờ mềm (soft focus), mất nét (out of focus)... là rủi ro giảm chất lượng; khi người dùng xác nhận sử dụng hạt phim, phối cảnh khí quyển hoặc làm mềm mang tính phong cách thì giữ lại ý đồ đó, đồng thời nêu rõ chủ thể/chi tiết then chốt phải rõ ràng, không được đánh giá bản thân phong cách là lỗi.
- Độ sâu trường ảnh có thể viết `background bokeh, subject in sharp focus`, không để làm mờ hậu cảnh lan thành mất nét toàn khung hình; sương mù, khói và méo phản xạ chỉ xuất hiện khi bảng phân cảnh thực sự có nhu cầu.
- Mặc định loại trừ phụ đề ngoài khung hình, watermark, UI; nhưng nếu bảng hiệu, thư từ, màn hình tin nhắn và chữ trên đạo cụ trong thế giới câu chuyện là thông tin đã xác nhận thì nguyên văn và cách thức tồn tại của chúng phải được giữ lại, không thể dùng `"no text"` để xóa sạch cùng lúc. Khi khả năng tạo chữ không đáng tin cậy, ghi nhận lại nội dung cần người dùng kiểm tra đối chiếu.
- Xử lý tuần tự từng cảnh trong cùng một phân đoạn, không nhảy dòng, không gộp bừa; điểm neo danh tính/bối cảnh giữ nhất quán, biểu cảm, động tác và bố cục thay đổi theo từng cảnh quay; khi thay đổi mô hình/chế độ cần kiểm tra xem xác nhận ban đầu có còn bao phủ được hay không.

## Ghi vào Canvas của tập phim hiện tại

Mỗi đơn vị thực tế cần tạo ảnh phải lưu giữ: nguồn bảng phân cảnh và phiên bản, lý do chọn khung hình đầu/khung hình cuối, cỡ cảnh và trạng thái khởi đầu, mẫu/mô hình hiện tại, prompt thực thi đầy đủ, ánh xạ tham chiếu thực tế. Prompt được ghi thông qua hàm của node, còn mô tả có cấu trúc được ghi vào node văn bản sẵn có của tập này; các trường của node tuân theo schema.

Ghi lại kết quả từng mục và các mục chưa được giải quyết trong phần "Kiểm tra chuyển đổi hình ảnh", đọc kiểm tra lại `prompt` và tham chiếu trên node tạo ảnh. Sau khi tạo thành công còn phải xem ảnh thực tế để xác nhận danh tính, bàn tay, quan hệ tiếp xúc, vị trí hướng quay và chữ viết then chốt, tuyệt đối không lấy việc kiểm tra prompt thay cho nghiệm thu hình ảnh. Khi không có khả năng xem hình ảnh, giữ ở trạng thái chờ người dùng xem trước.

Căn cứ theo `production_skills/storyboard_prompt_techniques.md` và `production_execution_storyboard_panel.md` của v1.1.8 (`cd3e7c4`). Thuật ngữ cỡ cảnh và quan hệ phản chiếu được hiệu chỉnh theo bố cục thực tế; mẫu mô hình cũ, ký hiệu tham chiếu cũ và xung đột trường ánh sáng được chuyển đổi theo các ranh giới nêu trên.
