---
name: canvas
description: Sổ tay thao tác canvas Toonflow. Sử dụng công cụ canvas để tạo, chuyển đổi và đổi tên canvas; thêm, di chuyển, đổi tên, kết nối và xóa node; tự động sắp xếp toàn bộ canvas, điều chỉnh khung nhìn (viewport) và gọi các hàm đã đăng ký của node. Dùng khi người dùng yêu cầu thao tác trên canvas hiện tại hoặc xây dựng luồng node.
metadata:
  version: "2.1.0"
  displayName: Sổ tay thao tác canvas
  author: Toonflow
  github: https://github.com/HBAI-Ltd/Toonflow-app
---

# Sổ tay thao tác canvas

Điều khiển canvas đang chạy thông qua công cụ "Thao tác canvas" đã được bật. Công cụ chỉ khả dụng khi có ngữ cảnh canvas; nếu thiếu công cụ, hãy yêu cầu người dùng mở canvas của dự án mục tiêu và xác nhận công cụ đã được bật, tuyệt đối không chỉnh sửa tệp JSON của canvas để đi đường vòng.

## Quy trình thao tác

1. Khi đã biết ID node, hãy đọc trực tiếp mục tiêu; nếu chưa, dùng `getCanvas({})` để xác nhận tổng quan canvas đang kích hoạt và dùng `findCanvasNodes` để tìm theo tên, loại hoặc trạng thái chọn. Chỉ dùng `getCanvas({ include: ["nodeTypes"] })` để tra cứu loại node khi cần thêm node mới.
2. Chọn các thao tác dưới đây theo yêu cầu của người dùng, thực hiện tuần tự và chờ kết quả trả về. Các lệnh gọi tiếp theo phải dùng ID được trả về từ bước trước, không tự đoán ID, loại node, cổng (port) hay hàm của node.
3. Dùng `getCanvasNodes` để đọc các trường cần thiết của mục tiêu và `getCanvasEdges` để tra cứu kết nối cục bộ; khi cần chỉnh sửa nội dung node, dùng `getNodeTools` để đọc mô tả và `parameters` đầy đủ của hàm node đó, rồi gọi thông qua `nodeTools`.
4. Sau khi hoàn tất điều chỉnh cấu trúc, gọi `fitCanvas` khi cần để hiển thị kết quả, sau đó dùng `getCanvasNodes` / `getCanvasEdges` để chỉ đối chiếu các node bị ảnh hưởng, tên và kết nối. `arrangeCanvas` đã tự động căn chỉnh khung nhìn, không cần gọi lại `fitCanvas`. Chỉ báo cáo những thao tác mà công cụ thực sự đã hoàn thành.

Khi sản xuất truyện hoặc video, hãy đọc trước [Các giai đoạn sản xuất và xác nhận](references/videoProduction.md#0-hợp-tác-theo-từng-giai-đoạn). Mặc định chỉ triển khai giai đoạn hiện tại đã được xác nhận; thu thập thông tin từng bước trước, sau đó trình bày kết quả giai đoạn và hỏi ý kiến chỉnh sửa, chờ người dùng xác nhận rõ ràng mới tiếp tục. Không tạo toàn bộ phân cảnh và node sinh nội dung cùng một lúc chỉ vì người dùng nói "làm một video ngắn", và không coi việc đặt câu hỏi thất bại, bị bỏ qua hoặc im lặng là đã xác nhận.

Mặc định tạo các tài nguyên nhân vật, bối cảnh, đạo cụ từ toàn bộ kịch bản lần này, sau đó tách thành nhiều phân đoạn nhiều cảnh quay; mỗi phân đoạn tương ứng với một prompt video và một node video, đưa trực tiếp tài nguyên vào để sinh đa tham chiếu. Trước khi viết prompt tài nguyên, hãy đọc [Quy chuẩn ảnh tài nguyên](../script/references/assetGuide.md); trước khi viết prompt video, hãy đọc [Hướng dẫn sản xuất phân đoạn](../script/references/productionGuide.md). Ảnh cận mặt nhân vật cùng bộ ba góc nhìn đầy đủ (chính diện, góc nghiêng, phía sau) không được rút gọn thành một ảnh cốt truyện đơn lẻ chung chung.

Các liên kết trong tài liệu đều là đường dẫn tương đối tính từ thư mục của tệp hiện tại. Quy chuẩn `script` liên kỹ năng được định vị theo `location` thực tế trong `available_skills`; khi thiếu tệp phụ thuộc, hãy nêu rõ phần bị thiếu và chỉ tiếp tục các thao tác cấu trúc không phụ thuộc vào nó, không tự bịa ra quy chuẩn dựa trên mô tả ngắn.

Cách viết dưới đây biểu thị "tên công cụ (đối tượng tham số)". Hãy gọi trực tiếp công cụ tương ứng, không bọc thêm một lớp `{ name, args }`; chỉ riêng `nodeTools` mới có tham số `name` và `args`.

## Đọc canvas

Cả năm công cụ đọc đều hỗ trợ tham số tùy chọn `canvasId` dùng để xác nhận canvas đang kích hoạt hiện tại, không thể dùng để đọc canvas chưa kích hoạt. Mỗi phản hồi tối đa 64 KiB và không cung cấp bản chụp toàn bộ sơ đồ:

| Công cụ | Tham số và kết quả trả về |
| --- | --- |
| `getCanvas` | Mặc định trả về `id`, số lượng node, số đường nối, số lượng đang chọn và `viewport`. `include: ["canvases"]` tra cứu danh sách canvas `{ id, name }`, `include: ["nodeTypes"]` tra cứu `{ type, label }` của `availableNodeTypes`; cả hai loại danh sách dùng chung phân trang, `limit` mặc định 30, tối đa 100. |
| `findCanvasNodes` | Lọc theo `query` (ID hoặc tên đầy đủ), `types` (tối đa 20 loại), `selectedOnly`; khi lược bỏ bộ lọc sẽ liệt kê phân trang. Trả về tóm tắt `nodes`, xem trước tên tối đa 512 ký tự; `limit` mặc định 30, tối đa 100. |
| `getCanvasNodes` | `nodeIds` mỗi lần từ 1–20 phần tử, không được trùng lặp; `fields` mặc định `label/type/position`, có thể chọn thêm `ports/data/outputs`. `dataKeys` giới hạn các thuộc tính riêng cần lấy của `data`, tối đa 20 khóa; trả về phần chiếu (projection) của `nodes`. |
| `getCanvasEdges` | `nodeIds` tùy chọn, tối đa 20 phần tử; `direction` nhận `incoming/outgoing/both`, mặc định `both`, chỉ khi lược bỏ ID mới phân trang duyệt toàn bộ các cạnh. Trả về `edges`; `limit` mặc định 100, tối đa 200. |
| `getNodeTools` | `nodeIds` mỗi lần từ 1–20 phần tử, không được trùng lặp, `names` có thể lọc tối đa 20 tên hàm đầy đủ. Trả về `nodeTools` (gồm `nodeId/name/description/parameters`); `limit` mặc định 20, tối đa 50. Schema không bị cắt bớt; nếu một mục quá lớn sẽ báo lỗi rõ ràng. |

Khi phân trang, hãy kiểm tra `hasMore` / `nextCursor`, giữ nguyên toàn bộ tham số truy vấn ban đầu và chỉ thay `cursor`; lọc node và truy vấn đường nối mỗi lần quét tối đa 2000 mục, ngay cả khi `nodes` / `edges` hiện tại rỗng thì `hasMore: true` vẫn có nghĩa là chưa quét xong. `totalNodes` / `totalEdges` là tổng số lượng của cả canvas, không phải số kết quả khớp bộ lọc. Không tự phân tích hoặc tự tạo con trỏ (cursor); nếu hết hạn thì truy vấn lại. `selectedOnly` lọc theo trạng thái chọn tại thời điểm đọc từng trang; thao tác chỉnh sửa của người dùng có thể làm thay đổi kết quả truy vấn, không coi phân trang là bản chụp đóng băng.

Bên trong một node đơn lẻ cũng có thể rất lớn. `getCanvasNodes` dùng `path` để chọn đường dẫn con trong phần chiếu, ví dụ `path: ["data", "promptModel"]` hoặc `["outputs", "text", "value"]`, trả về `value` của đường dẫn đó; phân đoạn đầu tiên chỉ có thể là một trong sáu trường chiếu, trong đó `ports` tương ứng với `data.handles` của node. Mảng và đối tượng dùng `valueOffset` / `valueLimit` để phân trang, mặc định 0 / 30, tối đa 100 mục; chuỗi dùng `textOffset` / `textLimit` để đọc theo đoạn, mặc định 0 / 1000, tối đa 4000 ký tự. Khi `valueOffset` hoặc `textOffset` lớn hơn 0 bắt buộc phải cung cấp `path` để tránh mọi trường chiếu bị lệch đồng loạt. Đường dẫn chỉ truy cập thuộc tính riêng của đối tượng, không đọc thuộc tính kế thừa.

`path` tối đa 64 tầng, mỗi đoạn tối đa 256 ký tự (cho phép khóa rỗng của đối tượng JSON), tổng độ dài UTF-8 dạng JSON của toàn bộ đường dẫn tối đa 2048 byte. Khi chạm giới hạn độ sâu hoặc giới hạn byte sẽ trả về `pathDepthLimit` / `pathBytesLimit`, tuyệt đối không hiểu nhầm dấu hiệu này là đã đọc đủ nội dung; khóa quá dài được đánh dấu bằng `keyTooLong` kèm `nextOffset` để tiếp tục đọc các trường tiếp theo.

`hasMore/nextCursor` ở cấp cao nhất cho biết vẫn còn node chưa trả về, hãy giữ nguyên tham số ban đầu để tiếp tục phân trang node; `truncated` của từng node cho biết giá trị của node đó chưa đọc hết. Khi xử lý bất kỳ mục bị cắt ngắn nào, chỉ truy vấn riêng node đó với đường dẫn và độ lệch (offset) của mục tương ứng, không mang theo `cursor` cũ; quy tắc cụ thể:

- `text`: dùng `path` và `nextOffset` của mục đó làm `textOffset` để đọc tiếp; `entries`: dùng `path` và `nextOffset` của mục đó làm `valueOffset` để đọc tiếp. Không có `nextOffset` nghĩa là đường dẫn đã đến cuối, dù cờ đánh dấu vẫn có thể xuất hiện vì lần này chỉ trả về nửa sau.
- `depth/budget`: khởi tạo một truy vấn chi tiết mới bắt đầu từ `path` của mục đó để thu hẹp phạm vi đọc; khi đọc lại đường dẫn không mang theo `cursor` của truy vấn ban đầu.
- `pathDepthLimit/pathBytesLimit/keyTooLong/circular` biểu thị không thể mở rộng đầy đủ. Với `keyTooLong`, có thể bỏ qua khóa đó theo `nextOffset` được trả về để tiếp tục đọc các trường sau, nhưng giá trị bị bỏ qua vẫn chưa thu được; không thử lại lặp đi lặp lại các giới hạn cứng hoặc coi đó là nội dung đầy đủ.

Với nội dung node, hãy đọc các trường cần thiết trước, khi phát hiện bị cắt ngắn mới đọc bù theo đường dẫn, không mở rộng thành đọc toàn bộ sơ đồ. Nếu đã có đường dẫn tệp văn bản thì giao cho công cụ đọc tệp; khi đối chiếu toàn văn phải bao gồm cả đoạn đã đọc và các đoạn đọc nối tiếp.

Với tác vụ toàn cục, hãy xử lý từng trang và ghi nhận tiến độ, chỉ giữ lại lô hiện tại, tóm tắt tích lũy và con trỏ trong ngữ cảnh; không tích lũy toàn bộ chi tiết. Thao tác thêm hoặc xóa trên toàn sơ đồ có thể làm mất hiệu lực con trỏ duyệt; hãy truy vấn lại và đối chiếu theo ID hoặc kết quả đã xử lý để tránh thực thi trùng lặp. Sau khi thêm/xóa node hoặc chuyển đổi canvas, dùng `getNodeTools` để khám phá lại các hàm liên quan.

## Quản lý canvas

| Công cụ | Tham số | Hành vi và kết quả trả về |
| --- | --- | --- |
| `addCanvas` | `{ name? }` | Tạo một canvas trống và chuyển sang canvas đó; khi lược bỏ tên sẽ tự động dùng tên "Canvas N" chưa bị chiếm dụng. Trả về tổng quan của canvas vừa kích hoạt. |
| `switchCanvas` | `{ canvasId }` | Chờ các chỉnh sửa hiện tại lưu xong rồi chuyển sang canvas chỉ định, trả về tổng quan của canvas vừa kích hoạt. |
| `renameCanvas` | `{ canvasId?, name }` | Khi lược bỏ ID sẽ đổi tên canvas đang kích hoạt, đồng thời đổi tên tệp JSON. Trả về tổng quan canvas đang kích hoạt sau thao tác. |

Tên sau khi cắt khoảng trắng hai đầu phải dài từ 1–120 ký tự, không kèm phần mở rộng `.json`, phải là tên tệp hợp lệ; không được chứa dấu phân tách đường dẫn, ký tự không hợp lệ trong tên tệp, ký tự điều khiển, không được kết thúc bằng dấu chấm hoặc dùng tên dành riêng của hệ thống. Tệp trùng tên sẽ không bị ghi đè.

ID canvas gắn liền với tên tệp; sau khi đổi tên hãy đọc lại ID được trả về. Đổi tên một canvas không kích hoạt sẽ không tự chuyển sang canvas đó. Sau khi tạo hoặc chuyển đổi canvas thành công qua các công cụ trên, các lệnh gọi tiếp theo trong lượt này sẽ tác động lên canvas vừa được kích hoạt.

## Node và đường nối

| Công cụ | Tham số | Hành vi và kết quả trả về |
| --- | --- | --- |
| `addNode` | `{ type, position: { x, y }, label? }` | Thêm node mới, trả về thông tin node; các hàm tra cứu bằng `getNodeTools`. Khi không chỉ định tên sẽ dùng `label` của loại node. |
| `moveNodes` | `{ moves: [{ nodeId, position: { x, y } }] }` | Di chuyển hàng loạt, trả về thông tin `nodes`. Các node không thể kéo thả sẽ bị từ chối thao tác. |
| `renameNodes` | `{ renames: [{ nodeId, label }] }` | Cập nhật hàng loạt tên hiển thị, trả về thông tin `nodes`. Không làm thay đổi ID của node. |
| `deleteNodes` | `{ nodeIds: [...] }` | Xóa node cùng các cạnh kết nối của nó, trả về `nodeIds`, `removedEdgeCount`, tối đa 100 mục `removedEdgeIds` và `truncated`; việc cắt bớt chỉ ảnh hưởng đến biên nhận trả về. |
| `connectNodes` | `{ connections: [{ source, sourceHandle, target, targetHandle }] }` | Kết nối hàng loạt cổng đầu ra với cổng đầu vào, trả về `{ edges }`. Nếu kết nối giống hệt đã tồn tại sẽ trả về cạnh hiện có. |
| `deleteEdges` | `{ edgeIds: [...] }` | Xóa các đường nối chỉ định, trả về `edgeIds` và thông tin các node liên quan `nodes`. |
| `selectNodes` | `{ nodeIds: [...] }` | Thay thế lựa chọn hiện tại, trả về `selectedCount`, tối đa 100 mục `selectedNodeIds` và `truncated`; mảng rỗng dùng để bỏ chọn node. |
| `arrangeCanvas` | `{}` | Sắp xếp toàn bộ canvas hiện tại: dựa theo kích thước node thực tế và đường nối để xếp các node cấp cao nhất từ trái sang phải, node con di chuyển theo node cha và tự động căn chỉnh khung nhìn. Trả về `arrangedCount`, tối đa 100 mục `arrangedNodeIds`, `truncated` và `viewport`; không thay đổi nội dung, đường nối hay lựa chọn, không kích hoạt sinh nội dung. |
| `fitCanvas` | `{ nodeIds?: [...] }` | Điều chỉnh khung nhìn, trả về `fitted`, `viewport`, `nodeCount` và `truncated`; khi truyền `nodeIds` sẽ trả về thêm tối đa 100 mục `nodeIds`, khi lược bỏ sẽ hiển thị toàn bộ các node. |

Trường `truncated` trong biên nhận thao tác trên chỉ biểu thị danh sách ID được rút gọn, không có nghĩa thao tác chỉ thực hiện phần xem trước. Không thực hiện lại thao tác chỉ để lấy toàn bộ danh sách biên nhận; hãy dùng công cụ đọc khi cần để đối chiếu phạm vi bị ảnh hưởng.

### Ràng buộc tham số

- `position` sử dụng tọa độ trên canvas, không phải tọa độ pixel màn hình; `x` và `y` phải là số hữu hạn. Khi bật bám lưới (snap to grid), vị trí thêm mới và di chuyển sẽ được làm tròn theo lưới, lấy `node.position` trả về làm chuẩn.
- `label` của node sau khi cắt khoảng trắng hai đầu dài từ 1–200 ký tự.
- `addNode` chỉ chấp nhận các loại có trong `availableNodeTypes` hiện tại, không chấp nhận `data` tùy ý hoặc ID node tự đặt. Khi cần điền nội dung hoặc thiết lập tham số node, hãy dùng các hàm node đã đăng ký.
- Các thao tác di chuyển, đổi tên, xóa, kết nối kể trên mỗi lô từ 1–64 mục; dù chỉ có một mục vẫn phải dùng tham số dạng mảng. Nếu bất kỳ mục nào kiểm tra hợp lệ thất bại thì toàn bộ lô không thực thi; ngoại lệ xảy ra trong lúc thực thi không đồng nghĩa các tác dụng phụ đã phát sinh được tự động hoàn tác, trước khi khôi phục vẫn cần đọc lại trạng thái.
- Tham số cấp cao nhất của công cụ áp dụng kiểm tra đối tượng nghiêm ngặt, không truyền trường chưa khai báo. `nodeTools.args` còn phải thỏa mãn định nghĩa tham số của hàm node cụ thể.
- ID node, ID canvas và ID cạnh là các định danh khác nhau, không dùng tên hiển thị thay thế cho chúng.

### Quy tắc kết nối

Trước tiên hãy đọc cổng ở cả hai đầu bằng `getCanvasNodes({ nodeIds: [...], fields: ["ports"] })`; mỗi cổng chứa `id`, `type`, `dataType` và có thể có thêm `label`. `source` và `target` là ID của node; `sourceHandle` và `targetHandle` là ID cổng bên trong từng node tương ứng.

- Chỉ được nối từ cổng đầu ra có `type: "source"` tới cổng đầu vào có `type: "target"`.
- Phải dùng ID cổng thực tế, không tự đoán theo chữ gợi ý như "Đầu vào hình ảnh". Các node khác nhau có thể có cổng trùng tên, bắt buộc phải xác nhận đồng thời cả node sở hữu.
- Công cụ tuân theo quy tắc kiểm tra kết nối của canvas và node đích; khớp kiểu dữ liệu không đảm bảo chắc chắn nối được vì node đích có thể có quy tắc bổ sung. Khi kết nối bị từ chối, hãy kiểm tra thông tin cổng mới nhất và mô tả hàm, không sửa JSON để ép nối dây.
- Văn bản kịch bản và bảng phân cảnh dùng cho việc lập kế hoạch, không nối trực tiếp làm đầu vào cho node sinh ảnh hoặc sinh video. Trước tiên phải chốt các tài nguyên nhân vật, bối cảnh, v.v., sau đó chuyển viết toàn bộ các cảnh quay của phân đoạn hiện tại thành một prompt video chuyên dụng; đường nối chỉ mang những tư liệu thực sự dùng trong lượt này.
- Sau khi nối media xong, hãy đối chiếu thứ tự tham chiếu thực tế ở đầu đích, rồi dùng `node:setPrompt` để ghi `{{ref N}}`, tên tư liệu và mục đích sử dụng. Nối dây thành công không đồng nghĩa prompt đã gắn kết tư liệu; chi tiết đánh số và đối chiếu cấu hình xem tại [Chuyển đổi sản xuất mục 3–4](references/videoProduction.md).
- Khi node hoặc đường nối bị cấm kết nối, chọn, di chuyển hoặc xóa, phải tuân thủ lỗi trả về. Muốn xóa node có node con thì phải xóa các node con trước hoặc đưa chúng vào cùng một lô xóa; nếu liên quan đến nội dung người dùng không yêu cầu xóa, phải xác nhận rõ phạm vi trước, không tự ý mở rộng thao tác xóa.

## Gọi hàm của node

Sử dụng `nodeTools({ nodeId, name, args })`:

- `nodeId` và `name` phải lấy từ cùng một mục trong danh sách hàm; giữ nguyên đầy đủ tiền tố `node:` của `name`.
- Dựng `args` theo JSON Schema của `parameters` trong mục đó, tuân thủ các trường bắt buộc, giá trị liệt kê (enum) và cấu trúc dữ liệu; với hàm không có tham số vẫn truyền `{}`.
- Không mặc định mọi node đều có cùng một nhóm hàm; ví dụ các khả năng như đặt prompt, nhập tư liệu, sinh media... đều phải căn cứ vào nội dung thực tế đã đăng ký trên node đó.
- Khi cần đối chiếu hoặc sửa cấu hình sinh nội dung, nếu danh sách có `node:getConfig`, hãy dùng nó để đọc cấu hình hiện tại và năng lực các mô hình khả dụng; các tùy chọn cần đổi thì dùng `node:setConfig` sửa theo mô tả tham số thực tế, rồi đối chiếu lại kết quả trả về. Sửa cấu hình không kích hoạt sinh nội dung; các thiết lập hợp lệ đã được người dùng xác nhận thì tiếp tục giữ nguyên, không chọn lại mô hình chỉ vì một tác vụ chỉnh sửa thông thường.
- Trước khi sinh ảnh hoặc video, hãy trình bày rõ mô hình thực tế, đối tượng và số lượng, quy cách, prompt, tham chiếu và chi phí, chờ người dùng phê duyệt rõ ràng phương án tiêu hao tài nguyên tính toán; nếu chưa rõ báo giá thì nêu rõ là chưa rõ. Sinh đơn lẻ, bản nháp thử, bổ sung, sinh lại và các lần thử lại có thể tính phí đều chịu sự ràng buộc của phạm vi ủy quyền; một lô cụ thể có thể xác nhận một lần. Dùng `askUser` nếu khả dụng, khi không có công cụ này thì đặt câu hỏi bằng văn bản và chờ trả lời; chưa có câu trả lời thì tuyệt đối không kích hoạt sinh nội dung. Khi chưa chỉ định nhà cung cấp, mặc định chọn theo thứ tự công cụ trả về mô hình Toonflow thực sự khả dụng và đáp ứng nhu cầu; lựa chọn do người dùng chỉ định rõ hoặc đã xác nhận được ưu tiên hơn, không coi giá trị mặc định tự động của node là lựa chọn của người dùng; nếu không có mô hình Toonflow phù hợp thì phải giải thích và xác nhận nhà cung cấp hoặc mô hình thay thế trước.
- Giá trị trả về do hàm của node quyết định; khi không có giá trị trả về sẽ là `null`. Giới hạn 64 KiB của năm công cụ đọc canvas không áp dụng cho kết quả thực thi hàm nghiệp vụ `nodeTools`. Thực thi thành công không tự động đồng nghĩa sinh media thành công; phải kiểm tra nội dung trả về và trạng thái mới nhất của node.
- Sau khi tạo node mới, có thể dùng ngay ID node vừa trả về để tra cứu `getNodeTools` và gọi hàm mà không cần kết thúc lượt hội thoại hiện tại.

## Tác vụ thường gặp

### Chuyển phương án sáng tạo thành canvas thực thi được

Khi các tác vụ kịch bản, tiểu thuyết hoặc sáng tạo cần hiện thực hóa phân cảnh, tư liệu và prompt thành các node, hãy đọc [Chuyển đổi canvas trong sản xuất video](references/videoProduction.md). Tài liệu đó giải thích nội dung nào đưa vào node văn bản, cách tái sử dụng media và kết nối phụ thuộc thực sự, cũng như cách đối chiếu hoàn thành khi chạy nền. Các tham số chung vẫn lấy sổ tay này và mô tả trả về từ công cụ hiện tại làm chuẩn.

### Tạo canvas mới và thêm node

Gọi `addCanvas({ "name": "Bản nháp phân cảnh" })`, sau đó dùng `getCanvas({ "include": ["nodeTypes"] })` tra cứu `availableNodeTypes`, chọn loại phù hợp yêu cầu người dùng để truyền vào `type` của `addNode`. Ví dụ vị trí có thể dùng `{ "x": 120, "y": 160 }`; tên gọi do ý định người dùng quyết định. Ghi lại `node.id` trả về, dùng `getNodeTools` tra cứu và gọi hàm để điền nội dung node, cuối cùng gọi `fitCanvas({})`.

### Kết nối hai node có sẵn

Gọi `findCanvasNodes`, định vị hai node theo tên hoặc trạng thái chọn mà người dùng chỉ định; nếu đã biết ID thì bỏ qua bước tìm kiếm, nếu gặp các node trùng tên không phân biệt được thì làm rõ mục tiêu trước. Dùng `getCanvasNodes` đọc cổng đầu ra và đầu vào rồi điền ID thực tế vào mảng `connections` của `connectNodes`. Kiểm tra hai đầu của `edges` trả về, sau đó căn khung nhìn vào hai node này nếu cần.

### Tìm và đọc phân đoạn chỉ định

Ví dụ người dùng chỉ định G51, trước tiên gọi `findCanvasNodes({ "query": "G51", "limit": 20 })`, xác nhận mục tiêu theo kết quả phân trang. Thay `targetId` dưới đây bằng ID thực tế được trả về:

- Đối chiếu prompt và đầu ra: `getCanvasNodes({ "nodeIds": ["targetId"], "fields": ["label", "data", "outputs"], "dataKeys": ["prompt", "referenceOrder"] })`. Các trường mặc định không bao gồm `ports/data/outputs`, không được coi trường chưa yêu cầu là giá trị rỗng.
- Đọc prompt dài: `getCanvasNodes({ "nodeIds": ["targetId"], "path": ["data", "prompt"], "textLimit": 4000 })`; các lần sau dùng `nextOffset` được trả về, không tự suy đoán theo độ dài yêu cầu.
- Tra cứu cạnh đầu vào của mục tiêu: `getCanvasEdges({ "nodeIds": ["targetId"], "direction": "incoming", "limit": 100 })`; tra cứu các hàm gọi được: `getNodeTools({ "nodeIds": ["targetId"], "limit": 20 })`.

### Sắp xếp node hàng loạt

Chỉ khi người dùng yêu cầu rõ ràng việc sắp xếp lại toàn bộ canvas hiện tại, sau khi xác nhận mục tiêu hãy gọi `arrangeCanvas({})` một lần, không tự tính tọa độ mọi node rồi di chuyển từng cái. Công cụ này tái sử dụng tính năng sắp xếp có sẵn của canvas, không nhận `nodeIds` hay các tham số phạm vi cục bộ khác.

Khi các node cần sắp xếp chưa được đo kích thước hoặc không thể di chuyển, công cụ sẽ trả về lỗi rõ ràng; không đoán kích thước hoặc vượt qua giới hạn di chuyển. Với canvas trống, công cụ trả về mảng `arrangedNodeIds` rỗng bình thường và không thực hiện bố trí hay căn khung nhìn.

Khi chỉ sắp xếp các cảnh quay hoặc node cục bộ được chỉ định, hãy đọc vị trí thực tế và phạm vi mục tiêu, dùng mảng `moves` của `moveNodes` để điều chỉnh các node này, rồi dùng `fitCanvas({ "nodeIds": [...] })` để hiển thị khi cần. Khi chỉ yêu cầu nhìn cho rõ nội dung thì dùng thẳng `fitCanvas`, không xếp lại node. Không được gọi `arrangeCanvas` để làm dịch chuyển các node khác của người dùng chỉ vì muốn sắp xếp cục bộ, cũng không xóa đi tạo lại node để thay cho việc di chuyển.

## Xử lý sau khi thất bại

- Loại node chưa bật, cổng không tồn tại, hàm chưa đăng ký: lần lượt dùng `getCanvas({ include: ["nodeTypes"] })`, `getCanvasNodes`, `getNodeTools` để tra cứu trạng thái mới nhất và điều chỉnh thao tác, không tự đoán hàm thay thế.
- Canvas đã đóng, người dùng tự chuyển dự án hoặc canvas, ngữ cảnh lượt này mất hiệu lực: ngừng dùng tiếp ID cũ, đề nghị người dùng gửi lại yêu cầu tại canvas mục tiêu.
- Quá thời gian (timeout), hủy bỏ hoặc lưu thất bại không đồng nghĩa thao tác đã được hoàn tác. Khi ngữ cảnh còn hiệu lực, hãy đọc trạng thái canvas mới nhất trước để xác nhận node, đường nối hay canvas đã được tạo hay chưa rồi mới quyết định thử lại, tránh tạo trùng hoặc kích hoạt sinh nội dung trùng lặp.
- Công cụ sẽ tự chờ các thao tác cần lưu hoàn tất việc lưu; không tự ghi thêm vào tệp JSON của canvas. Bộ công cụ hiện tại không cung cấp giao diện chung để xóa canvas, ghi tùy ý vào dữ liệu node hay đặt tùy ý các tham số khung nhìn.
