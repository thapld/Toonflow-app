# Khởi tạo và lưu trữ dự án

Đầu vào là mục tiêu của người dùng, tiểu thuyết/câu chuyện/kịch bản sẵn có, dự án hiện tại và thư mục canvas. Đầu ra được ghi vào canvas kịch bản duy nhất; bước này xác nhận phạm vi dự án và vị trí lưu trữ, không tạo sinh cốt truyện hay media.

## Xác nhận phạm vi sản xuất

Đọc tệp thực tế và các canvas hiện có trước, chỉ bổ sung các mục chưa rõ ràng gồm: tên dự án, số tập mục tiêu, số tập xử lý lần này, thời lượng mỗi tập, phạm vi nguồn, tỷ lệ khung hình, thể loại câu chuyện và phong cách mỹ thuật. Các chương nguyên tác phải tồn tại thực tế; không thể thực hiện trực tiếp "Chương 1–10" trên đầu vào chỉ có 8 chương. Khi người dùng chưa biết chia tập thế nào, hãy đọc bản tóm lược nguồn trước rồi đưa ra phương án có căn cứ để người dùng lựa chọn.

Điểm khóa trả phí (paywall) chỉ xác nhận khi người dùng có kế hoạch làm phim ngắn thương mại, các dự án khác ghi "Không áp dụng". Mức 150 chữ/phút là ngưỡng ước tính thô của kế hoạch kịch bản phiên bản cũ, không phải cam kết thời lượng; khi quay và dựng storyboard vẫn cần tính lại thời gian dựa trên lời thoại, khoảng ngừng và hành động. Khi đã có sẵn kịch bản, chỉ đối chiếu phạm vi, tính đầy đủ và trạng thái bản chốt của kịch bản đó, không ép buộc viết bổ sung giai đoạn chuyển thể.

Với mô hình hình ảnh/video, ghi nhận trước lựa chọn sẵn có của người dùng; đến trước lần tạo sinh đầu tiên mới đối chiếu năng lực thực tế của node hiện tại và xác nhận tham số, không đặt trước nhà cung cấp hay ép buộc dùng Seedance. Khi chỉ cần kịch bản hoặc tài nguyên, không khởi chạy các giai đoạn sản xuất không liên quan ở phía sau.

## Chọn kiến thức dự án sẽ sử dụng

Đọc phần hướng dẫn lựa chọn và các mục phù hợp với ý định người dùng trong [Thể loại tự sự](knowledge/narrativeGenres.md) và [Phong cách mỹ thuật](knowledge/visualStyles.md). Phiên bản cũ tách chúng thành sổ tay đạo diễn và sổ tay mỹ thuật, skill này vẫn ghi nhận tách biệt: thể loại tự sự phụ trách cách nhả thông tin, nhịp độ, diễn xuất và mục đích cảnh quay; phong cách mỹ thuật phụ trách tạo hình, chất liệu, màu sắc, ánh sáng và chất cảm chuyển động.

Khi đã có thể loại hoặc ảnh tham chiếu chỉ định, hãy kế thừa trực tiếp chứ không bắt người dùng chọn lại từ đầu trong danh sách mẫu sẵn. Khi cần đề xuất, hãy dùng cảnh cụ thể trong nguồn để giải thích lý do chọn, ví dụ thể loại trinh thám/huyền nghi áp dụng thông tin cục bộ và manh mối truy ngược được, phong cách đất sét áp dụng bề mặt thủ công và nhịp dừng-chuyển có trọng lượng; đề xuất thể loại chính/phong cách chính cùng các hướng bổ trợ cần thiết rồi chờ người dùng xác nhận. Với thể loại/phong cách vẽ tùy chỉnh, hãy dùng phương pháp chung gần nhất và ghi rõ điểm sai lệch, không được giả danh kho cũ có sẵn thiết lập mẫu đó.

Trong "Cấu hình dự án", lưu lại `Thể loại tự sự và mục kiến thức tương ứng / Phong cách mỹ thuật và mục kiến thức tương ứng / Điểm cốt lõi áp dụng thực tế / Ghi đè tùy chỉnh của người dùng / Giới hạn của mẫu cũ không áp dụng`. Các giai đoạn sau đọc các quyết định này rồi mới vào tệp kiến thức lấy phương pháp cụ thể cho giai đoạn hiện tại; việc chọn phong cách vẽ không đồng nghĩa với cấp quyền thiết kế lại ngoại hình của tài nguyên đã có.

## Thiết lập thư mục canvas

Đọc trước [Thao tác trên canvas](canvasOperations.md), liệt kê các canvas và thư mục hiện có. Mặc định là `Canvas/KichBan.json`, `Canvas/TaiNguyen.json`; canvas từng tập đặt tại `Canvas/Tap/Tap001.json` theo tiến độ thực tế, không tạo sẵn toàn bộ các tập.

- Tái sử dụng các canvas đã có và đúng mục đích; với canvas trùng tên nhưng khác nội dung thì kiểm tra làm rõ trước, không ghi đè.
- Dự án mới tạo hai canvas trống là Kịch bản và Tài nguyên; nếu lần này chỉ làm kịch bản thì có thể đến giai đoạn tài nguyên mới tạo canvas tài nguyên. Tạo từng cái một và ghi lại ID trả về, không chuyển đổi song song.
- Khi công cụ hiện tại chưa thể tạo mới/điều phối di chuyển canvas vào trong thư mục, hãy liệt kê vị trí hiện tại và vị trí đích của các canvas trống đã tạo cho người dùng, rồi nhờ người dùng tạo thư mục qua cây tệp của không gian làm việc và đưa vào đúng vị trí. Nêu rõ giới hạn xuất phát từ năng lực công cụ hiện tại; sau khi người dùng phản hồi hoàn tất và mở lại canvas mục tiêu, kiểm tra lại danh sách tệp cùng ID canvas.
- Quy trình lưu trữ tương tự cũng áp dụng khi bước vào sản xuất lần đầu cho mỗi tập. Khi chưa đưa vào đúng vị trí thì không được bắt đầu điền nội dung vào canvas đó hoặc ghi trạng thái lưu trữ là hoàn tất. Không dùng `write` để tự ghép JSON canvas, không đưa dấu gạch chéo `/` vào `addCanvas.name`.
- Tệp tư liệu được host lưu tại vị trí trả về. `Canvas/TaiNguyen.json` là canvas quản lý tài nguyên, không phải thư mục chứa ảnh tạo sinh; không di chuyển tệp trong `assets/` để bắt chước cấu trúc thư mục canvas.

## Đầu ra trên canvas

Tạo mới hoặc cập nhật các node văn bản sau trên canvas kịch bản:

| Node | Nội dung |
| --- | --- |
| Cấu hình dự án | Tên tác phẩm, loại/đường dẫn đầu vào, phạm vi nguồn, tổng số tập và số tập đợt này, thời lượng mục tiêu, tỷ lệ khung hình, thể loại tự sự/phong cách mỹ thuật và kiến thức áp dụng, ràng buộc thương mại phù hợp |
| Chỉ mục canvas | Mục đích, đường dẫn tương đối thực tế, ID canvas mới nhất; chỉ thêm vào sau khi canvas tập đã tồn tại, không điền ID giả |
| Nhật ký giai đoạn | Phạm vi lần này, giai đoạn sẵn có/căn cứ xác nhận, điểm dừng hiện tại, tư liệu chờ bổ sung, bước tiếp theo |

Khi đã có kịch bản hoàn chỉnh bản chốt từ tệp ngoài hoặc được cung cấp trong khung chat, sau khi đưa tệp vào đúng thư mục hãy **ghi nguyên văn vào các node văn bản chính thức theo từng tập trên canvas kịch bản tổng**, ghi lại nguồn gốc ban đầu và căn cứ bản chốt của người dùng, rồi đọc lại toàn văn. Nếu đã có node chính thức tương ứng thì đối chiếu và tái sử dụng. Nhánh này không sáng tác lại kịch bản, không yêu cầu làm bổ sung khung sườn, cũng không xác nhận lại những nội dung bản chốt mà người dùng đã chỉ rõ; những tập không nằm trong phạm vi sản xuất lần này không khởi chạy hạ nguồn.

Ghi thông qua hàm của node, sau đó đọc lại cấu hình và chỉ mục, xác nhận đường dẫn thực sự tồn tại và không gộp việc sản xuất nhiều tập vào cùng một canvas. Trình bày cấu hình, thư mục và bước tiếp theo để người dùng xác nhận. Sau khi xác nhận, dự án có đầu vào tiểu thuyết chuyển sang [Nguồn và sự kiện chương](sourceEvents.md), dự án đã có kịch bản hoàn chỉnh bản chốt sau khi lưu xong node chính thức sẽ chuyển sang [Tài nguyên cơ bản](baseAssets.md) hoặc giai đoạn sản xuất được chỉ định.

Nguồn: `data/skills/script_agent_decision.md` và `src/routes/project/addProject.ts` của v1.1.8. Cách tổ chức canvas và thư mục là quy ước chuyển đổi của skill này, không phải cấu trúc lưu trữ của phiên bản cũ.
