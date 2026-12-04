# Thao tác trên canvas

Mọi thao tác đều lấy công cụ và schema node thực tế được cung cấp trong lượt chạy này làm chuẩn. Dưới đây là cách dùng đã đối chiếu của môi trường host hiện tại; khi thiếu công cụ thì nêu rõ mục còn thiếu, không dùng XML phiên bản cũ, cơ sở dữ liệu cũ hay tự viết JSON canvas làm đường dẫn thực thi thay thế.

## Đọc và định vị

1. Dùng `getCanvas({ include: ["canvases"] })` để liệt kê canvas, khớp ID thực tế trong chỉ mục dự án theo kết quả phân trang. ID liên quan đến đường dẫn tệp, không đoán ID theo tiêu đề; dùng khả năng đọc tệp/liệt kê thư mục để đối chiếu đường dẫn tương đối thực tế.
2. Chỉ có thể thao tác trên canvas đang được kích hoạt/gắn kết trong lượt này. Để sang canvas khác, phải gọi `switchCanvas({ canvasId })` trước, chờ lưu xong và dùng ID mới trả về; `canvasId` trong năm công cụ đọc chỉ là mục tiêu kiểm chứng, không thể dùng nó để đọc trực tiếp canvas chưa kích hoạt.
3. Dùng `findCanvasNodes` để tìm các node sẵn có; khi đã biết ID thì gọi trực tiếp `getCanvasNodes({ nodeIds, fields: ["label", "data", "outputs", "ports"] })`. Mỗi lần lấy chi tiết tối đa 20 node, tránh kéo toàn bộ đồ thị.
4. `hasMore/nextCursor` biểu thị việc tiếp tục cùng một truy vấn. Khi giá trị node báo `truncated`, cần đọc phân đoạn theo `path/nextOffset` trả về, không được coi kịch bản hoặc prompt bị cắt cụt là toàn văn. Văn bản dài có thể đọc tiếp bằng `path: ["outputs", "text", "value"]` và offset trả về, căn cứ theo đầu ra node thực tế.

Sau khi công cụ tạo/chuyển đổi thành công, các lệnh gọi tiếp theo trong lượt này sẽ tự chuyển hướng sang canvas được trả về. Khi người dùng thao tác thủ công đổi dự án, dời tệp hoặc tải lại trang làm ngữ cảnh mất hiệu lực, hãy ngừng dùng tiếp ID cũ và mời người dùng gửi lại tin nhắn trong canvas mục tiêu. Việc chuyển màn hình hiển thị bình thường không đồng nghĩa với hủy tác vụ tạo sinh, vẫn cần truy vấn trạng thái thực tế.

## Tạo và lưu trữ canvas

`addCanvas({ name: "KichBan" })` tạo một canvas trống và chuyển sang đó; triển khai hiện tại ghi vào **thư mục gốc của không gian làm việc**. Tên không kèm `.json`, không được chứa dấu phân cách đường dẫn; không có tham số `path/directory`. `renameCanvas` chỉ đổi tên, không di chuyển được vào thư mục con, và sau khi đổi tên thì ID sẽ thay đổi.

Các công cụ không gian làm việc tích hợp hiện có khả năng đọc, liệt kê thư mục, ghi văn bản, v.v., nhưng chưa cung cấp công cụ di chuyển thư mục có đồng bộ với host của canvas. Công cụ `workspaceFiles.rename` gốc của MCP cũng không tương đương với thao tác di chuyển trên cây tệp: canvas vừa chuyển đi có thể vẫn còn trong bộ nhớ, đổi tên tệp trực tiếp sẽ không đồng bộ được ID/instance đang lưu của nó. **Nghiêm cấm dùng lệnh di chuyển tệp thô, shell hoặc ghi trực tiếp JSON để đi vòng qua host của canvas.**

Quy trình đáng tin cậy:

1. Kiểm tra trùng lặp trước rồi tạo các canvas trống cần cho giai đoạn này, ghi lại tệp ở thư mục gốc và ID do công cụ trả về.
2. Trình bày danh sách lưu trữ cụ thể, ví dụ `KichBan.json → Canvas/KichBan.json`, `TaiNguyen.json → Canvas/TaiNguyen.json`, `Tap001.json → Canvas/Tap/Tap001.json`.
3. Nếu trong lượt chạy này thực sự có sẵn khả năng lưu trữ công khai và phối hợp rõ ràng với instance/trạng thái lưu của canvas, hãy thao tác theo đúng schema của nó rồi kiểm chứng lại; khi công cụ tích hợp hiện tại chưa có khả năng này, hãy nhờ người dùng tạo thư mục từ menu thả xuống của canvas ở góc trên bên trái, chọn "Di chuyển tới" trong menu "Thêm" hoặc menu chuột phải của canvas, rồi mở canvas mục tiêu của giai đoạn này và phản hồi đã xong. Thao tác trên cây tệp sẽ chờ lưu xong và đồng bộ đường dẫn canvas.
4. Liệt kê lại thư mục, truy vấn lại danh sách canvas, ghi nhận đường dẫn và ID thực tế sau khi di chuyển rồi mới ghi node. Khi chưa xác minh được tệp đã vào đúng vị trí, giữ trạng thái khởi tạo là chưa hoàn tất, không tạo nội dung chính thức tạm thời hay âm thầm lùi về bố cục ở thư mục gốc.

Nếu đã có canvas nằm đúng vị trí thì tái sử dụng trực tiếp, không tạo thêm bộ mới cho quy trình này. Khi người dùng chỉ định rõ thư mục khác thì ghi nhận đúng cấu trúc thực tế; không coi `references/` của tài liệu skill là thư mục dự án.

## Thêm mới và điền nội dung node

Chỉ gọi `getCanvas({ include: ["nodeTypes"] })` khi cần tạo node mới để lấy đúng loại thực tế từ `availableNodeTypes`; dùng `addNode({ type, position: { x, y }, label })` để tạo và lưu lại ID node trả về.

Hãy gọi `getNodeTools({ nodeIds: [nodeId] })` để đọc định nghĩa hàm đầy đủ trước, sau đó mới gọi `nodeTools({ nodeId, name, args })`. Giữ nguyên tiền tố `node:` trả về, điền tham số đúng theo schema của hàm đó. Các năng lực phổ biến hiện tại như sau, không được mặc định node bên thứ ba cũng có những hàm này:

| Mục đích | Hàm sử dụng sau khi phát hiện được |
| --- | --- |
| Kịch bản, phương án, nhật ký giai đoạn | Node văn bản `node:setText`; đọc lại qua đầu ra văn bản, không thể chỉ đổi nhãn |
| Tham chiếu ảnh cùng không gian làm việc | Node tư liệu hình ảnh `node:setImage`, truyền `path` thực tế trong không gian làm việc và `mimeType` khớp loại tệp |
| Prompt hình ảnh/video | Node tạo sinh tương ứng `node:setPrompt` |
| Cấu hình và năng lực mô hình | `node:getConfig`, `node:setConfig`; sau khi thay đổi cần đối chiếu lại cấu hình |
| Khởi chạy và theo dõi tạo sinh | Ảnh `node:generateImage`, video `node:generateVideo`, trạng thái `node:getGenerationStatus`; chỉ gọi khi node đó thực sự cung cấp |

Tham số của hàm văn bản gốc là `{ text: "Toàn văn nội dung" }`, của hàm prompt là `{ prompt: "Prompt chuyên dụng" }`. Phản hồi của `node:setText` không chứa đường dẫn tệp; khi cần định vị tệp nội dung thì đọc lại `data.textPath` thực tế. Tra cứu năng lực mô hình thông qua `node:getConfig` của node tạo sinh có sẵn; lúc tạo sinh vẫn phải đối chiếu cấu hình thực tế của node mục tiêu. Trong cấu hình, `providerId/modelId` được thiết lập theo cặp; `mode`, thời lượng và độ phân giải dùng đúng giá trị được phản hồi thời gian thực hỗ trợ, không tự ghép tên chế độ.

Sau khi xác nhận kết quả ghi, dùng `fitCanvas({ nodeIds })` khi cần. Quy trình cục bộ chỉ sắp xếp các node trong đợt này, không tự động dọn lại toàn bộ canvas của người dùng; `arrangeCanvas` là thao tác sắp xếp toàn đồ thị, không nhận phạm vi node cục bộ.

## Tái sử dụng tài nguyên xuyên canvas

Canvas tài nguyên tổng là nguồn duy nhất cho thiết lập chính thức và phiên bản được chọn dùng. Trong từng tập chỉ tạo tham chiếu tư liệu để phục vụ nối dây:

1. Chuyển sang canvas tài nguyên, đọc `outputs` thực tế của node tài nguyên đã xác nhận để lấy đường dẫn không gian làm việc (thường nằm tại `outputs.image.value.url`) và MIME của ảnh đã chọn. Ghi lại đường dẫn/ID canvas nguồn, ID node tài nguyên, phiên bản, các tập sử dụng; mã số tài nguyên trong workflow chỉ là chỉ mục dạng chữ, không thể mạo danh ID node thực tế.
2. Chuyển về tập mục tiêu, tìm xem đã có tham chiếu cùng nguồn/phiên bản hay chưa. Khi cần tạo mới thì thêm node tư liệu hình ảnh, rồi gọi `node:setImage({ path, mimeType })` theo schema thực tế để trỏ tới cùng một tệp, không tạo lại hay sao chép thiết lập chính thức.
3. Đọc lại đầu ra hình ảnh của node tham chiếu trong tập này để xác nhận đường dẫn khớp với phiên bản đã chọn. Trong chỉ mục văn bản của tập này, ghi rõ `Tên tài nguyên chuẩn → Canvas tài nguyên/Node nguồn → Node tham chiếu trong tập này → Đường dẫn tệp`.
4. Với tư liệu bên ngoài, dùng khả năng nhập công khai của host trước. Nếu `import` từ thư viện toàn cục thông qua `assetOperator`, phải dùng **`workspacePath`** trả về làm đầu vào cho node; `path` trả về là nguồn của thư viện toàn cục, không thể dùng lẫn. Khi người dùng không yêu cầu chia sẻ toàn cục thì không tạo thêm bản sao trong thư viện toàn cục.

Kịch bản cũng tương tự: văn bản chính thức chỉ duy trì trên canvas kịch bản tổng; bản chụp làm việc của từng tập phải ghi rõ node nguồn, phiên bản và phạm vi. Khi sửa cục bộ cốt truyện, phải quay về kịch bản chính thức để xác nhận rồi mới cập nhật các bản chụp làm việc bị ảnh hưởng.

## Nối dây và thứ tự tham chiếu

Dùng `ports` của `getCanvasNodes` để lấy đúng cổng thực tế; `connectNodes({ connections: [{ source, sourceHandle, target, targetHandle }] })` chỉ nối từ cổng đầu ra sang cổng đầu vào trong cùng một canvas. Dùng `getCanvasEdges` để đọc lại kết nối, không thể tham chiếu node nguồn từ canvas khác để tạo cạnh nối.

Hãy nối các media thực sự dùng cho lần này trước, rồi đối chiếu chuỗi đầu vào thực tế của đích để viết prompt theo ánh xạ `{{ref N}}` thực tế. Thứ tự trên node tạo sinh gốc hiện tại có thể kiểm tra theo cách sau: đọc toàn bộ cạnh đi vào đích và lọc theo cổng đích thực tế; với mỗi cạnh, đọc `outputs[sourceHandle]` của node nguồn, dùng `encodeURIComponent(JSON.stringify([sourceId, sourceHandle]))` để lấy khóa tham chiếu, sắp xếp theo `data.referenceOrder[targetHandle]` của đích, các mục chưa đăng ký được nối thêm theo thứ tự cạnh đi vào. Các loại media khác nhau dùng chung đánh số của chuỗi đầu vào này; mục chưa sẵn sàng vẫn chiếm một vị trí đánh số và chặn quá trình tạo sinh.

Chỉ dùng khả năng điều chỉnh thứ tự khi công cụ thực tế có cung cấp theo đúng schema của nó; không được chỉ sửa số thứ tự trong prompt mà không đổi tham chiếu thực tế. Không được âm thầm lọc bỏ tham chiếu bị thiếu rồi tiếp tục dùng lại số thứ tự cũ. Node câu chuyện/kịch bản hoàn chỉnh chỉ dùng để thẩm định, không nối dài văn bản kịch bản vào đầu vào hình ảnh/video để thay thế prompt chuyên dụng; node tạo sinh hiện tại sẽ nối toàn văn chuỗi STRING được kết nối vào sau prompt.

## Tạo sinh và nghiệm thu

Trước khi tạo sinh, đọc lại cấu hình thực tế, prompt, đường dẫn và thứ tự tham chiếu, đồng thời kiểm tra lô hiện tại đã được xác nhận. Giá trị trả về `{ status: "generating" }` của `node:generateImage` / `node:generateVideo` chỉ biểu thị đã khởi chạy; phải truy vấn qua `node:getGenerationStatus` của chính node đó, trạng thái gồm `idle/running/succeeded/failed`, đồng thời trả về `outputs` và `error` nếu có. Sau khi hoàn tất phải đọc lại đầu ra thực tế và xem trực tiếp media. Khi không có hàm trạng thái thì kiểm tra theo đầu ra khả dụng thực tế hoặc trên giao diện, không tự đoán API.

Trạng thái có thể chỉ thuộc về phiên làm việc sau lần mở node hiện tại. Sau khi tải lại trang, `idle` không chứng minh chưa từng tạo sinh, và việc có sẵn đầu ra lịch sử cũng không chứng minh tác vụ lần này đã thành công; cần kết hợp trạng thái tác vụ, thời gian bắt đầu/kết thúc, đường dẫn đầu ra, yêu cầu hiện tại và lịch sử chọn dùng để phán đoán. Khi quá thời gian chờ, phải kiểm tra trạng thái trước để tránh gửi trùng; khi thất bại, giữ nguyên phiên bản đã chọn trước đó, báo rõ lỗi cụ thể và không lấy ảnh/video cũ làm kết quả mới.

Chỉ báo cáo đúng cấp độ đã xác minh: prompt sẵn sàng, đang tạo, tạo thành công chờ duyệt, đã chọn dùng, bàn giao phân đoạn hoặc bàn giao thành phẩm. Khi chưa có quá trình ghép nối thực tế và tệp thành phẩm, không được tuyên bố đã hoàn thành toàn bộ phim.
