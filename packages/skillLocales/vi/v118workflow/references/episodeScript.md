# Kịch bản từng tập

Giai đoạn này viết kịch bản có thể đưa vào sản xuất theo từng tập; kịch bản chính thức của mọi tập được lưu thống nhất trên canvas kịch bản tổng.

## Đầu vào

- Cấu hình dự án, khung sườn câu chuyện, đề cương từng tập và chiến lược chuyển thể đã xác nhận.
- Nguyên văn và sự kiện tương ứng của tập hiện tại, cùng kịch bản đã xác nhận và trạng thái nhân vật ở cuối tập trước.
- Số tập được chỉ định xử lý rõ ràng trong lần này; kịch bản hiện có của tập này, ý kiến chỉnh sửa của người dùng và ghi chép xác nhận.

## Tài liệu bắt buộc đọc trước khi thực hiện

- Bắt buộc đọc các mục "Cảm xúc, hành động và lời thoại từng tập", "Mẫu thành quả điền trực tiếp", "Phương pháp rà soát và phân cấp vấn đề" trong [Phương pháp biên kịch](knowledge/scriptCraft.md), đồng thời đọc lại các quyết định về chênh lệch thông tin/cú lật đã áp dụng cho tập này.
- Bắt buộc đọc quy tắc chung và thể loại chính/phụ sử dụng cho tập này trong [Thể loại tự sự](knowledge/narrativeGenres.md). Chuyển hóa nhịp điệu, diễn xuất, cách nhả thông tin, âm thanh và điều cấm kỵ của thể loại thành các cảnh cụ thể, không thể chỉ viết chung chung "áp dụng phong cách thể loại X".

## Phương pháp thực hiện

1. Đọc lại đầu vào và tiến độ hiện tại theo [Thao tác trên canvas](canvasOperations.md), định vị tập chỉ định còn cần viết hoặc chỉnh sửa.
2. Mỗi lần tập trung vào một tập, trích xuất nguồn, chức năng kịch bản, hạt nhân cảnh, quyết định cắt gọt và điểm kết thúc của tập đó; tập cuối phải khép lại theo đúng kết cục đã xác nhận, không gượng ép tạo điểm móc (hook) sang tập tiếp theo.
3. Nối tiếp thời gian, địa điểm, quan hệ nhân vật, ngoại hình và trạng thái đạo cụ then chốt từ tập trước; không tạo lại toàn bộ các kịch bản đã hoàn thành.
4. Tổ chức các cảnh cụ thể để hành động, đối thoại và thay đổi bối cảnh thúc đẩy cốt truyện; chuyển miêu tả tâm lý thành hành vi biểu đạt được hoặc OS/VO cần thiết.
5. Ghi rõ số cảnh, địa điểm, thời gian/nội-ngoại cảnh, nhân vật trong cảnh, hành động và biểu cảm, lời thoại, âm thanh cần thiết và chuyển cảnh.
6. Ước lượng thời lượng theo cấu hình; mức khoảng 150 chữ/phút chỉ dùng làm tham chiếu cho lời thoại, hành động và khoảng ngừng phải tính riêng, không thể coi quy đổi số chữ là thời lượng đo thực tế.
7. Kiểm tra thông tin mới, biến chuyển xung đột và kỳ vọng ở cuối tập; phần thiết kế kỹ thuật cảnh quay để lại cho giai đoạn đạo diễn và storyboard sau này.
8. Khi chỉnh sửa tập này, chỉ cập nhật nội dung được chỉ định và kiểm tra lại sự kết nối với tập trước cùng đề cương tập sau.
9. Cảnh hành động làm rõ mục tiêu/trở ngại/lựa chọn/kết quả; cảnh sinh hoạt, chuyển tiếp và khoảng lặng ghi rõ tác dụng thực tế về quan hệ, thời gian, thông tin hoặc cảm xúc, không gượng ép bịa ra trở ngại và lựa chọn. Chọn kênh biểu đạt cảm xúc và viết ra hành động diễn được; kiểm tra lời nói bề mặt với ý đồ thật của thoại, ai biết gì, lúc nào nhả thông tin, giữ lại những khoảng lặng và nhịp sinh hoạt có chức năng thể loại.

## Ghi vào canvas kịch bản

Vị trí mặc định là `Canvas/KichBan.json` trong không gian làm việc; mỗi tập có một node kịch bản chính thức rõ ràng, dễ định vị.

- Tiêu đề node nên đặt là "Kịch bản tập 001 | Tiêu đề tập", tiêu đề trong nội dung giữ nguyên tên tác phẩm, số tập và tiêu đề tập.
- Khi đã có sẵn node của tập đó thì sửa trực tiếp tại chỗ; không được tạo trùng thành một tập mới dưới danh nghĩa "bản sửa" hay "bản chốt".
- Node kịch bản đã xác nhận đóng vai trò là nguồn sản xuất của tập đó; về sau `Canvas/Tap/Tap001.json` sẽ ghi nhận định vị nguồn thực tế của nó.
- Giai đoạn này không chuyển kịch bản chính thức sang canvas đơn tập, cũng không tạo kho tài nguyên mới cho riêng từng tập.
- Trong node văn bản "Quyết định sáng tác tập 001" trên cùng canvas, lưu lại nhịp thể loại của tập này, biến đổi cảm xúc/thông tin theo từng cảnh, cách trả chi tiết gài cắm, thay đổi khoảng cách quan hệ/quyền lực, âm thanh then chốt và căn cứ ước tính thời lượng; tham chiếu các quyết định sẵn có, không nhồi phân tích và tham số mô hình vào trong nội dung kịch bản.
- Kịch bản chính thức hiện thực hóa các quyết định trên thành hành động, đối thoại, khoảng lặng, âm thanh cần thiết và chuyển cảnh; phương án đạo diễn từng tập về sau sẽ đọc quyết định sáng tác rồi mới thiết kế cảnh quay, không thể chỉ dựa vào nhãn thể loại để viết lại cốt truyện.

Nội dung kịch bản tối thiểu phải bao gồm:

```text
TenTacPham EP001: TieuDeTap
Thời lượng mục tiêu / Tỷ lệ khung hình / Phong cách
Tóm tắt cốt truyện: Xung đột chính, bước ngoặt then chốt và biến chuyển cảm xúc của tập này
1-1 Tên bối cảnh Ngày/Nội
Nhân vật: Các nhân vật thực sự xuất hiện trong cảnh này
△ Môi trường, hành động, biểu cảm cụ thể và đạo cụ cần thiết
Tên nhân vật: Lời thoại
OS/VO: Độc thoại nội tâm hoặc lời thoại ngoài hình cần thiết
Chuyển cảnh sang cảnh tiếp theo; Điểm kết thúc tập này
```

## Cổng chất lượng và xác nhận

- Tập hiện tại nhất quán với đề cương và chiến lược đã xác nhận; không tự ý thêm, bỏ sót hay viết lại các tập khác.
- Số cảnh, nhân vật, thời gian và địa điểm rõ ràng; hành động diễn xuất được; lời thoại giữ đúng giọng điệu nhân vật; không có bước nhảy cốt truyện vô căn cứ.
- Thời lượng dự kiến phù hợp mục tiêu; trạng thái nhân vật, đạo cụ và sự nối tiếp giữa các tập liền mạch; chuyển cảnh và âm thanh cần thiết không bị thiếu sót.
- Kiểm tra nội dung bằng các điểm kiểm định cụ thể của thể loại đã đọc: ví dụ hài kịch có phần dẫn/cú tung/phản ứng không, trinh thám có manh mối truy ngược được không, tình cảm gia đình/ấm áp có thể hiện sự quan tâm bằng hành động không; không thể chỉ kiểm tra định dạng chung chung.
- Sau khi ghi xong, đọc lại toàn văn nội dung, kiểm tra không bị cắt cụt và đúng vị trí node, rồi mới trình bày tóm tắt tập này cùng các vấn đề tồn đọng.
- Sau khi hoàn thành thành quả mỗi tập, chờ người dùng xác nhận rõ ràng rồi mới chuyển sang tập tiếp theo hoặc giai đoạn hạ nguồn; nếu đã có ủy quyền theo lô rõ ràng thì thực hiện đúng phạm vi đó.
- Không coi thông báo hoàn thành, sự im lặng của người dùng hay việc tự kiểm tra nội bộ đạt yêu cầu là đã xác nhận.

Kịch bản đã xác nhận có thể chuyển sang [Danh sách tài nguyên cơ bản](baseAssets.md); các tập còn lại tiếp tục quy trình này theo phạm vi đã được cấp phép.

## Cơ sở từ phiên bản cũ

`data/skills/script_execution_script.md`, `data/skills/script_agent_decision.md`, `src/agents/scriptAgent/index.ts`.
