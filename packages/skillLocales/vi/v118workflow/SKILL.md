---
name: v118workflow
description: "Kết hợp phương pháp biên kịch của Toonflow v1.1.8, 12 kỹ thuật tự sự, 11 phong cách mỹ thuật cùng kiến thức về tài nguyên, storyboard, prompt hình ảnh và video để sản xuất và xác nhận tiểu thuyết hoặc kịch bản theo từng giai đoạn. Quản lý thống nhất canvas kịch bản, canvas tài nguyên và canvas sản xuất từng tập; dùng để tái hiện quy trình phiên bản cũ, sản xuất theo tập hoặc làm tiếp dự án, không khởi chạy sản xuất khi chỉ thảo luận hoặc chỉnh sửa chính skill này."
metadata:
  version: "1.1.0"
  displayName: Quy trình sản xuất theo tập v1.1.8
  author: Toonflow
  github: https://github.com/HBAI-Ltd/Toonflow-app
---

# Quy trình sản xuất theo tập v1.1.8

Chuyển đổi bộ ba "Quy trình biên kịch + Quy trình sản xuất + Bàn làm việc video" của phiên bản cũ sang thao tác trên canvas của Toonflow hiện tại. Thứ tự thực hiện ở mỗi bước là: **Đọc đầu vào đã xác nhận → Hoàn thành giai đoạn hiện tại → Lưu vào canvas chỉ định → Đọc lại và kiểm tra → Trình bày kết quả → Chờ người dùng xác nhận**. Tóm tắt trong khung chat không thể thay thế thành quả trên canvas, và việc khởi chạy tác vụ không đồng nghĩa với việc tạo media thành công.

Skill này bao gồm cả các quy trình con và kiến thức chuyên môn cần thiết để hoàn thành chúng. Hãy đọc tệp `reference` của giai đoạn hiện tại trước, sau đó đọc phương pháp chung cùng thể loại/phong cách đã chọn trong `references/knowledge/` theo đúng yêu cầu; không được chỉ điền vài dòng tóm tắt theo bảng quy trình rồi tuyên bố hoàn thành, cũng không áp dụng cùng lúc toàn bộ thể loại và phong cách. Cơ sở từ phiên bản cũ và các điều chỉnh khi chuyển đổi xem tại [Ánh xạ nguồn](references/sourceMap.md); không gọi cơ sở dữ liệu phiên bản cũ, ghi XML hay API chuyên dụng cho sub-agent, và không tự động áp dụng định tuyến mô hình của các workflow khác.

Việc nghiệm thu giai đoạn phải đối chiếu nội dung, số lượng, ánh xạ nguồn và trạng thái theo [Đối chiếu hợp đồng đầu ra theo giai đoạn](references/sourceMap.md#đối-chiếu-hợp-đồng-đầu-ra-theo-giai-đoạn). Ở đây giữ nguyên các sản phẩm cốt lõi và hai lộ trình sản xuất của phiên bản cũ, còn việc lưu trữ trên canvas, xác nhận từng bước và nghiệm thu đầu ra tạo sinh là yêu cầu bắt buộc khi chuyển đổi; không được coi việc trùng tên giai đoạn hoặc đã tạo tệp là đầu ra khớp nhau, và cũng không cam kết hai lần AI tạo sinh sẽ giống hệt nhau từng chữ hay từng khung hình.

## Xác định tiến độ và canvas trước tiên

1. Xác nhận dự án hiện tại, mục tiêu lần này của người dùng, đầu vào đã có và kết quả đã xác nhận. Khi đã có kịch bản hoàn chỉnh bản chốt, trước tiên lưu nguyên văn vào các node chính thức trong canvas kịch bản tổng theo bước khởi tạo, rồi mới chuyển sang giai đoạn tài nguyên cơ bản hoặc sản xuất tập mục tiêu, không suy ngược ra tiểu thuyết hư cấu, bảng sự kiện hay khung sườn; khi làm tiếp dự án, tiếp tục từ giai đoạn chưa được xác nhận đầu tiên.
2. Đọc trước [Khởi tạo và lưu trữ dự án](references/projectSetup.md) và [Thao tác trên canvas](references/canvasOperations.md) để kiểm tra công cụ, vị trí tệp và các node hiện có. Kế thừa cấu hình đã xác nhận, chỉ bổ sung các mục còn thiếu ảnh hưởng đến bước hiện tại.
3. Mọi canvas đều nằm trong **không gian làm việc dự án do người dùng chọn**, không phải thư mục cài đặt skill. Cấu trúc mặc định như sau; dự án có sẵn có thể tiếp tục dùng thư mục và tên đã được người dùng xác nhận, nhưng vẫn phải duy trì một canvas kịch bản tổng, một canvas tài nguyên tổng và mỗi tập một canvas sản xuất.

```text
ThuMucDuAn/
└─ Canvas/
   ├─ KichBan.json
   ├─ TaiNguyen.json
   └─ Tap/
      ├─ Tap001.json
      ├─ Tap002.json
      └─ …
```

| Canvas | Nội dung chính thức duy nhất |
| --- | --- |
| Kịch bản | Cấu hình dự án, chỉ mục nguồn, sự kiện theo chương, khung sườn câu chuyện và đề cương từng tập, chiến lược chuyển thể, kịch bản chính thức từng tập, chỉ mục đường dẫn canvas |
| Tài nguyên | Tài nguyên cơ bản và phái sinh toàn phim, quan hệ cha-con, thiết lập thị giác, prompt, ảnh đã chọn, các tập sử dụng |
| Tập N | Nguồn kịch bản/bản chụp làm việc của tập này, kế hoạch đạo diễn, bảng storyboard, node tư liệu tham chiếu, ảnh storyboard, video, lịch sử chọn dùng và bàn giao |

Hình ảnh trong canvas từng tập là tham chiếu cục bộ trỏ tới cùng một tệp tài nguyên, không phải một kho tài nguyên chính thức riêng biệt. Không thể nối dây trực tiếp xuyên canvas; hãy chuyển sang đọc đầu ra tài nguyên thực tế trước, rồi mới tạo node tham chiếu trong tập hiện tại. Tệp tư liệu giữ nguyên tại vị trí do host trả về, không di chuyển kết quả tạo sinh trong `assets/` chỉ để sắp xếp lại thư mục canvas.

Hiện tại `addCanvas` không có tham số thư mục. Bắt buộc phải hoàn tất việc đưa tệp vào đúng cây thư mục, phát hiện lại đường dẫn/ID thực tế theo [Cách tạo và lưu trữ canvas](references/canvasOperations.md#tạo-và-lưu-trữ-canvas) rồi mới điền thành quả, không thể để toàn bộ canvas ở thư mục gốc mà đã tuyên bố lưu trữ hoàn tất.

## Quy trình chính và các cổng xác nhận

Mỗi dòng là một giai đoạn độc lập; trước khi thực hiện phải đọc `reference` của dòng đó và kiến thức được chỉ định. Đầu ra đã được xác nhận rõ ràng có thể tái sử dụng và ghi rõ nguồn; việc "bỏ qua" phải có lý do phù hợp và lựa chọn rõ ràng từ người dùng. Khi dự án không liên quan đến chuyển thể nguyên tác, có thể rút gọn hoặc bỏ qua phần sự kiện chương, khung sườn hoặc chiến lược tùy theo đầu vào sẵn có, không tự ý bịa thêm tình tiết.

| Bước | Quy trình con | Điểm lưu kết quả và kết quả cần xác nhận lần này |
| --- | --- | --- |
| 0 | [Khởi tạo dự án](references/projectSetup.md) | Canvas kịch bản: cấu hình dự án, phạm vi, thư mục và chỉ mục canvas |
| 1 | [Nguồn và sự kiện chương](references/sourceEvents.md) | Canvas kịch bản: các chương và bảng sự kiện thực tế; xác nhận độ phủ nguồn và sự kiện |
| 2 | [Khung sườn câu chuyện](references/storySkeleton.md) | Canvas kịch bản: hạt nhân câu chuyện, tuyến phát triển nhân vật, đề cương từng tập, ghi chép cắt gọt; xác nhận phương án chia tập |
| 3 | [Chiến lược chuyển thể](references/adaptationStrategy.md) | Canvas kịch bản: nguyên tắc và ranh giới chuyển thể; xác nhận các lựa chọn giữ/bỏ |
| 4 | [Kịch bản từng tập](references/episodeScript.md) | Canvas kịch bản: kịch bản hoàn chỉnh của tập này; mặc định xác nhận từng tập một rồi mới quyết định viết tiếp tập nào |
| 5 | [Trích xuất tài nguyên cơ bản](references/baseAssets.md) | Canvas tài nguyên: nhân vật/bối cảnh/đạo cụ và các tập xuất hiện; xác nhận tái sử dụng, tạo mới và thiết lập thị giác |
| 6 | [Tạo ảnh tài nguyên](references/generateAssets.md) | Canvas tài nguyên: prompt và ảnh tài nguyên cơ bản; xác nhận phương án tạo sinh trước, rồi xác nhận ảnh được chọn dùng |
| 7 | [Kế hoạch đạo diễn](references/directorPlan.md) | Canvas tập hiện tại: chia cảnh, thống kê lời thoại, cảm xúc, chuyển cảnh và lưu ý |
| 8 | [Phân tích tài nguyên phái sinh](references/deriveAssets.md) | Canvas tài nguyên: danh sách phái sinh của tập này và tài nguyên cha; xác nhận toàn bộ, một phần, điều chỉnh hoặc bỏ qua |
| 9 | [Tạo ảnh tài nguyên](references/generateAssets.md) | Canvas tài nguyên: ảnh phái sinh đã chọn; ghi rõ bỏ qua nếu không có nhu cầu phái sinh |
| 10 | [Bảng storyboard](references/storyboardTable.md) | Canvas tập hiện tại: cảnh → phân đoạn → shot, ánh xạ tài nguyên thực tế và kết quả kiểm tra |
| 11 | [Đặt node trên panel storyboard](references/storyboardPanel.md) | Canvas tập hiện tại: tạo node văn bản, tham chiếu, hình ảnh/video theo chế độ thực tế; xác nhận số lượng, thời lượng và nối dây |
| 12 | [Ảnh storyboard](references/storyboardImages.md) | Canvas tập hiện tại: ảnh storyboard cho chế độ khung hình đầu; có thể bỏ qua ở chế độ thuần văn bản đa tham chiếu nhưng phải ghi rõ lý do |
| 13 | [Video và bàn giao](references/videoProduction.md) | Canvas tập hiện tại: prompt/cấu hình video → kết quả tạo sinh → chọn dùng và bàn giao, gồm ba cổng xác nhận độc lập |

Các bước 7–13 lặp lại theo từng tập. Sau khi xong tập này, hãy để người dùng chọn tiếp tục tập nào; không hiểu nhầm "xong một tập" là "hoàn thành toàn bộ phim". Tài nguyên cơ bản có thể bổ sung theo từng đợt dựa trên kịch bản đã xác nhận, và xuyên suốt các tập vẫn quản lý trên cùng một canvas tài nguyên.

## Cách sử dụng kiến thức theo quy trình

| Nội dung công việc | Kiến thức bắt buộc phải đọc | Thành quả bắt buộc phải cụ thể hóa |
| --- | --- | --- |
| Khung sườn câu chuyện, chuyển thể, kịch bản từng tập | [Phương pháp biên kịch](references/knowledge/scriptCraft.md) + thể loại của dự án trong [Thể loại tự sự](references/knowledge/narrativeGenres.md) | Canvas kịch bản: khát vọng và trở ngại của nhân vật, tuyến phát triển nhân vật, nhịp đẩy cảm xúc, cách nhả thông tin, cú lật/chi tiết gài cắm và các lựa chọn chuyển thể cụ thể |
| Thiết kế tài nguyên cơ bản/phái sinh và prompt | [Thiết kế tài nguyên](references/knowledge/assetDesign.md) + phong cách đã chọn trong [Phong cách mỹ thuật](references/knowledge/visualStyles.md) | Canvas tài nguyên: điểm neo nhận diện nhân vật, không gian và ánh sáng màu sắc bối cảnh, cấu trúc đạo cụ, khác biệt biến thể, prompt thực thi được và phiên bản chọn dùng |
| Kế hoạch đạo diễn và storyboard | [Thiết kế cảnh quay](references/knowledge/shotCraft.md) + thể loại tự sự của dự án; đọc thêm phong cách mỹ thuật đã chọn khi liên quan đến biểu đạt thị giác | Canvas tập hiện tại: ý đồ cảnh quay, phạm vi thông tin hiển thị, vị trí đứng và trục nhìn, nhịp độ và tính liên tục, đưa vào kế hoạch đạo diễn và từng shot cụ thể |
| Prompt ảnh storyboard và nghiệm thu | [Prompt hình ảnh](references/knowledge/imagePromptCraft.md) + phong cách mỹ thuật đã chọn | Canvas tập hiện tại: trạng thái khung hình đầu, cỡ cảnh/hướng nhìn, ánh xạ tham chiếu thực tế, prompt tương thích với mô hình và kết quả kiểm tra |
| Prompt video và nghiệm thu | [Prompt video](references/knowledge/videoPromptCraft.md) + phương pháp thể hiện video của phong cách mỹ thuật đã chọn | Canvas tập hiện tại: trình tự thời gian/hành động/âm thanh viết theo chế độ đã chọn, gắn kết tham chiếu thực tế, tính liên tục chuyển động và nghiệm thu từng đoạn |

Thể loại tự sự quyết định cách tổ chức thông tin, cảm xúc và góc máy, còn phong cách mỹ thuật quyết định tạo hình, chất liệu, ánh sáng màu sắc và cách thức thể hiện; hai yếu tố này được chọn độc lập, không đánh đồng "trinh thám/huyền nghi" thành phong cách vẽ hay coi "đất sét" là thể loại cốt truyện. Nếu người dùng đã chỉ định rõ thì dùng theo lựa chọn đó; nếu chưa chọn, hãy đề xuất phương án có căn cứ dựa trên nội dung rồi ghi vào cấu hình dự án sau khi được xác nhận.

Kiến thức không phải là quyền tự ý sửa thêm cốt truyện. Ở giai đoạn biên kịch, có thể dùng các phương pháp cấu trúc và tạo cú lật trong phạm vi chuyển thể được người dùng cho phép; sau khi kịch bản đã chốt, kỹ thuật thể loại chỉ dùng để hướng dẫn cách thể hiện các sự kiện đã xác nhận, không được thêm cá trích đỏ (manh mối giả), sửa kết cục, hoán đổi thứ tự sự kiện hay tự ý thêm tình tiết. Ví dụ minh họa của phong cách cũng không được ghi đè lên thân phận nhân vật, thế giới quan và ảnh tham chiếu đã xác nhận.

Khi phương pháp chung, ngoại lệ của thể loại và mẫu mô hình lịch sử xung đột nhau, hãy ưu tiên đáp ứng nội dung người dùng đã xác nhận và năng lực thực tế của công cụ hiện tại trước, sau đó mới áp dụng phương pháp phù hợp với dự án. Các mẫu cũ như nhịp nhanh đơn tuyến, thời lượng shot cố định hay mẫu màu da/chiều cao không áp đặt cứng nhắc cho mọi dự án; điều kiện áp dụng cho phim ngắn thương mại, phim đa tuyến nhân vật, khoảng lặng và các biến thể đặc biệt xem tại từng tệp kiến thức.

Mỗi lần chỉ ghi **phương pháp thực tế dự án sử dụng và kết quả tương ứng** vào canvas đích: ví dụ cảnh này giấu manh mối nào, vì sao nhân vật giữ tư thế quay nghiêng, nguồn sáng chính của bối cảnh đến từ đâu, những đặc điểm nào của ảnh cha giữ nguyên. Không sao chép cả tài liệu kiến thức thành một node, cũng không chỉ ghi chung chung "đã tham khảo skill X" mà thiếu quyết định sản xuất có thể thẩm định được.

## Cách xác nhận ở mỗi bước

- Ghi đầy đủ kết quả có thể thẩm định của giai đoạn hiện tại vào canvas trước, dùng công cụ đọc lại để xác nhận đã lưu; nếu văn bản dài có thể tách node theo chương, tập, cảnh nhưng không được cắt xén nội dung chính thức. Dùng `fitCanvas` để hiển thị kết quả lần này.
- Trong node văn bản "Nhật ký giai đoạn" của canvas hiện tại, ghi rõ giai đoạn/số tập, phiên bản đầu vào, ID các node đầu ra, kết quả kiểm tra, trạng thái và các mục chờ quyết định. Trạng thái phân biệt rõ: `Bản nháp`, `Chờ xác nhận`, `Đã xác nhận`, `Đang tạo`, `Thất bại`, `Chờ rà soát lại`, `Đã bỏ qua`.
- Trình bày tên canvas cùng đường dẫn tương đối, tóm tắt thành quả, các vấn đề cụ thể và nội dung bước tiếp theo. Dùng `askUser` (nếu khả dụng) để người dùng chọn "Xác nhận chuyển sang bước tiếp theo / Sửa mục chỉ định / Làm lại bước hiện tại"; khi không có công cụ hỏi thì đặt câu hỏi trong cuộc hội thoại và chờ. Kết thúc giai đoạn hiện tại trước khi người dùng phản hồi, không tạo trước node sản xuất của giai đoạn sau hoặc kích hoạt tạo media.
- Sau khi người dùng trả lời, ghi lại quyết định của họ. Chỉ sửa đúng mục người dùng chỉ định, đọc lại kết quả chỉnh sửa rồi mới xác nhận tiếp; không coi việc tự kiểm tra đạt, hủy hộp thoại hỏi, bỏ qua hỏi đáp, hết thời gian chờ hay im lặng là đã phê duyệt. Câu lệnh "tiếp tục" chỉ đẩy sang giai đoạn tiếp theo đang chờ xác nhận hiện tại.
- Các cấu hình, tài nguyên hoặc lô tạo sinh cụ thể đã được người dùng xác nhận rõ ràng vẫn tiếp tục có hiệu lực, không hỏi xin lại cùng một quyền. Nếu người dùng ủy quyền rõ ràng cho một lô nhiều tập ở cùng một giai đoạn, có thể thực hiện theo phạm vi đó và trình bày tập trung; khi không có ủy quyền như vậy, vẫn xác nhận từng tập một và không coi mục tiêu cả dự án là thông qua toàn bộ quy trình.
- Phương án tạo sinh phải nêu rõ mô hình/chế độ thực tế, đối tượng và số lượng, prompt, tham chiếu, thời lượng/khung hình/độ phân giải và chi phí đã biết; nếu chưa rõ chi phí thì ghi rõ là chưa rõ. Chỉ gọi tạo sinh sau khi phạm vi lô hiện tại đã được xác nhận. Khi thất bại, kiểm tra lại trạng thái thực tế trước; mọi phương án ứng viên bổ sung, đổi mô hình hoặc thử lại có tính phí không được vượt quá phạm vi đã xác nhận.

## Làm tiếp, chỉnh sửa và xử lý lỗi

Mỗi lần làm tiếp phải lấy nội dung trên canvas và ghi chép xác nhận của người dùng làm chuẩn, không chỉ dựa vào trí nhớ hội thoại. Khi đã có kết quả nhưng thiếu xác nhận, trình bày kết quả sẵn có để xác nhận bổ sung trước, không tạo lại từ đầu.

Sau khi chỉnh sửa thượng nguồn, đánh dấu rõ phần hạ nguồn thực sự bị ảnh hưởng: thay đổi kịch bản thì kiểm tra kế hoạch đạo diễn/storyboard/video của tập đó; thay đổi phiên bản tài nguyên thì kiểm tra storyboard/video có tham chiếu tài nguyên ấy. Đánh dấu chúng là `Chờ rà soát lại`, giữ nguyên thành quả cũ và lịch sử chọn dùng, không tự động làm lại cả bộ phim. Các xác nhận không bị ảnh hưởng vẫn tiếp tục có hiệu lực.

Khi thiếu nguồn, thư mục chưa đưa về đúng vị trí, thiếu công cụ hoặc ghi thất bại, hãy nêu rõ mục chưa hoàn thành cụ thể và các bước khôi phục. Không được đánh tráo văn bản trong khung chat, node rỗng, đường dẫn tệp giả, đầu ra cũ hoặc trạng thái mới khởi chạy tác vụ thành đã hoàn thành giai đoạn. Chỉ xử lý phạm vi người dùng yêu cầu lần này; không tạo dự án sản xuất khi người dùng chỉ hỏi tư vấn hoặc chỉnh sửa skill.
