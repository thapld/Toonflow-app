# Cấu trúc prompt MiniMax H3

Định dạng và cách sử dụng prompt video cho MiniMax H3. H3 đọc prompt như một trục thời gian theo trình tự, đồng thời tạo sinh âm thanh và hình ảnh trong cùng một lượt. Cảm xúc luôn viết thành bộ phận cơ thể, trình tự và mức độ, không dùng từ chỉ cảm xúc trừu tượng.

**Tài liệu này là ngoại lệ của quy tắc "hoàn toàn dùng tiếng Việt"**: tên khóa, thẻ đánh dấu cảnh quay, thẻ nội tuyến, bảng từ vựng và mẫu câu cố định là cú pháp cố định của mô hình, bắt buộc dùng nguyên bản tiếng Anh, không dịch, không đổi chữ hoa/thường, không tự đặt từ mới. Phần tường thuật bên trong giá trị của khóa viết bằng tiếng Việt.

## I. Khi nào chọn H3

Sự khác biệt giữa hai bộ định dạng nằm ở vật chứa cấu trúc: H3 là "khóa + một trục thời gian liên tục", Seedance là "khối + vị trí phân tầng". Một video chỉ dùng một bộ.

| Nhu cầu | Chọn |
|---|---|
| Tạo âm thanh và hình ảnh cùng lượt, khớp khẩu hình, lời thoại đa ngôn ngữ | H3 |
| Ghi mức độ giữ lại cho từng tham chiếu (giữ hoàn toàn / giữ một phần / chỉ chuyển động tác) | H3 sáu khóa |
| Thời lượng một đoạn hoặc số lượng tham chiếu vượt quá giới hạn của H3 | Seedance |
| Địa lý không gian, quy ước chiếu sáng, vật lý từng chất liệu, khóa theo nhóm viết rất chi tiết | Seedance |

Đổi định dạng giữa chừng chắc chắn sẽ làm thất thoát thông tin, cần nhận rõ phần mất mát trước khi chuyển đổi:

| Hướng chuyển | Phần bị mất | Cách khắc phục |
|---|---|---|
| H3 → Seedance | Bốn cấp từ giữ lại không có từ tương đương | Viết vào câu trách nhiệm từng tham chiếu: "chỉ cung cấp X, phần còn lại do prompt quy định" |
| H3 → Seedance | Liên kết người nói, động tác kết thúc, câu khóa miệng | Đưa vào khối điều kiện lời thoại của Seedance |
| Seedance → H3 | Khóa thuận chiều, vật lý từng chất liệu, quy ước chiếu sáng, địa lý không gian | Nén thành văn xuôi và một ít câu phủ định, độ chính xác chắc chắn giảm |
| Seedance → H3 | Sáu kiểu cắt cảnh, hệ thống đánh số tham chiếu dùng chung | Đổi thành `[Shot N] At MM:SS.mmm`; chuyển sang bốn bộ thẻ Subject / Picture / Video / Audio |

## II. Dung lượng (có tính thời điểm)

Thực hiện theo các giá trị này; nếu người dùng hoặc giao diện nền tảng cung cấp con số khác thì tính theo số mới.

| Hạng mục | Giá trị xuất phát |
|---|---|
| Thời lượng | 4–15 giây nguyên |
| Độ phân giải | 768P hoặc 2K |
| Tốc độ khung hình | 24fps |
| Âm thanh | Tạo sinh cùng lượt với hình ảnh; hỗ trợ tiếng Trung, Anh, Pháp, Đức, Ý, Nhật, Hàn, Bồ Đào Nha, Nga, Tây Ban Nha, Ả Rập |
| Tỉ lệ khung hình | adaptive, 21:9, 16:9, 4:3, 1:1, 3:4, 9:16; tạo từ văn bản thuần túy bắt buộc phải chỉ định tỉ lệ cụ thể |
| Giới hạn tham chiếu | 9 ảnh / 3 video / 3 âm thanh, tổng một lần không quá 12 tệp; âm thanh không được là tham chiếu duy nhất |
| Loại trừ lẫn nhau giữa các chế độ | Neo đơn ảnh loại trừ lẫn nhau với "chủ thể tái sử dụng"; neo hai khung đầu-cuối chỉ dùng hai ảnh |
| Giới hạn độ dài prompt | 7000 ký tự |
| Bề mặt tham số | Không có seed, negative prompt, guidance; câu phủ định viết thành văn xuôi (xem mục IX); tham số node không đưa vào phần chính |

## III. Cấu trúc khóa

Thứ tự các khóa là cố định. Sự khác nhau giữa ba khóa và sáu khóa không phải độ chi tiết, mà là **có quan hệ tham chiếu hay không**.

**Ba khóa** (không có chủ thể tái sử dụng xuyên cảnh quay):

```
integrated_multimodal_description: {trục thời gian từng cảnh quay; người nói (S1) và <d>[Ngôn ngữ] lời thoại</d>; âm thanh đồng bộ theo cảnh quay cũng viết tại đây}
overall_soundscape: {âm thanh môi trường, âm thanh hành động, giọng người phi ngôn ngữ; quan hệ tham chiếu âm thanh}
non_diegetic_music: {nhạc cụ, tiết tấu, biến chuyển sắc thái; hoặc N/A}
```

**Sáu khóa** (nâng cấp ngay khi chạm một trong các điều kiện dưới đây): cùng một nhân vật, bối cảnh hoặc đạo cụ cần tái sử dụng xuyên cảnh quay; cần chuyển động tác; cần sao chép hoặc tham chiếu âm thanh; cần khai báo loại tác vụ trong summary; cần ghi rõ mức độ giữ lại cho từng tham chiếu.

```
subject_definitions:
<Subject 1> {nội dung}, lấy từ <Picture 1>, giữ lại {đặc trưng cụ thể}.
<Video 1> đảm nhận {vai trò chỉnh sửa / tiếp nối / cấu trúc} (nếu áp dụng).
<Audio 1> cung cấp copy hoặc reference cho <Subject 1> (S1) (nếu áp dụng).

summary:
{Nhãn loại tác vụ + quan hệ tham chiếu chính, một đoạn văn}

retention_analysis:
{Cách giữ lại của từng tham chiếu}

detailed_description:
{Viết từng cảnh quay theo đúng trình tự phát, thẻ tham chiếu đặt nội tuyến ngay tại vị trí phát huy tác dụng}

overall_soundscape:
{âm thanh môi trường, âm thanh hành động, giọng người phi ngôn ngữ; quan hệ tham chiếu âm thanh}

non_diegetic_music:
{Nhạc nền và quan hệ với âm thanh tham chiếu; hoặc N/A}
```

Giữ lại đầy đủ cả sáu khóa; xóa các dòng `<Video N>` / `<Audio N>` không dùng đến; không có nhạc nền thì viết `N/A`. Không viết `summary` và `retention_analysis` như mô tả hình ảnh, nếu không phần chính sẽ biến thành bản hướng dẫn và chiếm mất dung lượng ký tự.

## IV. Thẻ đánh dấu cảnh quay

| Vị trí | Cách viết |
|---|---|
| Cảnh quay đầu tiên | `[Shot 1]`, không kèm dấu thời gian |
| Mỗi cảnh quay tiếp theo | `[Shot N] At MM:SS.mmm` |
| Dấu thời gian | Tăng dần nghiêm ngặt, không vượt quá tổng thời lượng |

Thiếu dấu thời gian hoặc dấu thời gian không tăng dần sẽ khiến video bị cắt thành trình chiếu ảnh tĩnh. Thay đổi khoảng cách ưu tiên diễn đạt bằng chuyển động máy quay, không cắt cứng sang cảnh quay mới.

## V. Thẻ nội tuyến

| Thẻ | Ngữ nghĩa |
|---|---|
| `<Subject N>` | Nội dung tái sử dụng trích từ tài sản: người, vật, bối cảnh, trang phục, đạo cụ, giao diện, phong cách, động tác, hiệu ứng |
| `<Picture N>` | Bản thân bức ảnh đóng vai trò khung hình đầu, khung hình cuối, khung hình chính, điểm neo bố cục hoặc phương án phân cảnh |
| `<Video N>` | Video nguồn được chỉnh sửa / tiếp nối, hoặc cung cấp cảnh quay, nhịp điệu, cấu trúc định thời, hoặc đảm nhận chuyển động tác |
| `<Audio N>` | Âm thanh được sử dụng: sao chép, hoặc tham chiếu âm sắc, âm nhạc, nhịp phách |

- Khi ảnh chỉ dùng để định nghĩa nhân vật, sản phẩm, bối cảnh, trang phục thì viết trong phần định nghĩa của `<Subject N>`, không liệt kê riêng `<Picture N>`; chỉ liệt kê riêng khi bản thân bức ảnh neo một khung hình cụ thể.
- Một `<Subject N>` có thể đồng thời dẫn chiếu ảnh, video và âm thanh.
- Trong mẫu câu cố định viết tên trần `Image 1` / `Video 1`; mọi vị trí khác viết `<Picture N>` / `<Video N>`.

## VI. Lời thoại và khẩu hình

| Hình thức | Cách viết |
|---|---|
| Lời thoại một người | `(S1)：<d>[Ngôn ngữ] {nguyên văn}</d>` |
| Nhiều người nói cùng lúc | `(S1,S2)：<d>[Ngôn ngữ] {nguyên văn}</d>` |
| Thoại ngoài hình | Khai báo off-screen, nhân vật nhìn thấy trong khung hình khép kín môi |
| Nói tiếp qua chuyển cảnh | `<scenetrans>` |
| Bị ngắt giữa chừng | `<cutoff>` |
| Không lời thoại | Ghi rõ "Không có lời thoại, môi khép kín suốt cảnh" |
| Chữ trên màn hình | Dùng ngoặc kép tiếng Anh bọc nguyên văn: `hiển thị dòng chữ "{nguyên văn}"` |

Đánh số người nói theo thứ tự phát ra tiếng `(S1)`, `(S2)`, cùng một người ở các cảnh quay sau tái sử dụng đúng số hiệu đó; thân phận, ngữ khí và động tác viết bên ngoài thẻ.

**Khẩu hình phải cấp đúng ngay ở tầng tạo sinh, không để lại cho hậu kỳ**:

1. Mỗi cảnh quay trong `<d>` tối đa một câu thoại, câu dài phải tách cảnh quay — câu dài là nguyên nhân hàng đầu gây lệch khẩu hình.
2. Sau câu thoại phải nối tiếp bằng một động tác kết thúc (quay đầu, đặt cốc xuống, cụp mắt) và viết rõ môi khép lại; nếu không, nói xong miệng vẫn tiếp tục cử động.
3. Cỡ cảnh của cảnh quay có lời thoại phải từ trung cận trở vào, chủ thể quá nhỏ thì đừng đánh cược vào khẩu hình.
4. Mô tả giọng nói cần viết rõ ngữ khí và nhịp độ (nói trầm giọng, nói chậm rãi); mô tả âm sắc của cùng một nhân vật giữ nguyên từng chữ qua các cảnh quay.
5. Khi dùng tham chiếu âm thanh, hãy cắt đúng đoạn mục tiêu, chừa một chút khoảng lặng ở đầu và cuối, khớp độ dài với video.
6. Lời thoại bắt buộc phải nằm trong `<d>`; nếu không đưa vào trong thẻ, giọng nói sẽ biến thành thoại ngoài hình và miệng không cử động.

## VII. Bảng từ vựng cố định

**Loại tác vụ** (dùng cho `summary`, có thể ghép bằng `+`): `keyframe completion` / `reference generation` / `video editing` / `video continuation` / `audio reuse` / `audio reference`

**Từ giữ lại** (dùng cho `retention_analysis`):

- Thị giác: `fully_preserved` (liệt kê cụ thể các đặc trưng không đổi) / `partially_preserved` (ghi rõ phần nào đã sửa) / `attribute_transfer` / `weak_reference` (chỉ tương đồng về hạng mục)
- Âm thanh: `fully_copy` / `partially_copy` / `reference` / `weak_reference`

**Chuyển động máy quay**:

| Loại | Từ khóa |
|---|---|
| Thu phóng | Zoom In / Zoom Out |
| Tiến lùi theo trục sâu | Push In / Pull Out |
| Dịch ngang | Truck Left / Truck Right |
| Nâng hạ máy | Pedestal Up / Pedestal Down |
| Lia máy | Pan Left / Pan Right / Tilt Up / Tilt Down |
| Quay vòng quanh | Arc Shot |
| Bám theo | Tracking Shot |
| Góc nhìn chủ quan | POV |
| Xoay trục ống kính | Roll Clockwise / Roll Counterclockwise |
| Rung lắc | Shake Slightly / Shake Strongly |
| Tĩnh tại | Static Shot |

Từ bổ nghĩa đặt ngay sau từ khóa chuyển động máy quay: biên độ `with small amplitude` / `with large amplitude`, tốc độ `at slow speed` / `at fast speed` (mức trung bình không ghi). Chuyển động máy quay viết thành câu hoàn chỉnh, không dùng chỉ lệnh trong ngoặc đơn. Muốn khóa khung hình bắt buộc phải viết `Static Shot`.

## VIII. Mẫu câu cố định

Sử dụng nguyên văn, không thêm bớt từ. Câu căn chỉnh đứng riêng một dòng, viết trước các khóa nội dung chính.

```
Neo đơn ảnh (khung hình đầu):
For the target video, at 0.00 seconds, <Picture 1> from [Shot 1] is fully referenced.

Neo hai ảnh (khung hình đầu + khung hình cuối):
Picture 1 from [Shot 1] aligns to 0.00 seconds; Picture 2 from the actual final [Shot N] aligns to the exact S.SS-second end time.

Neo đơn ảnh (chỉ khung hình cuối):
<Picture 1> from the actual final [Shot N] aligns to the exact S.SS-second end time.

Neo khung hình giữa chừng:
At {MM:SS.mmm}, the composition aligns to <Picture N>.

Chuyển động tác:
Use Image 1 for the subject's appearance and identity.
Use Video 1 for the body movement only.
The subject from Image 1 performs the same movement as Video 1,
in a plain studio with soft even lighting, full body in frame.
```

Khi không neo bằng ảnh thì không có dòng căn chỉnh, phần chính bắt đầu từ `integrated_multimodal_description:`. Khai báo giữ lại của chuyển động tác viết vào `retention_analysis`: `Chuyển động cơ thể, nhịp điệu và đường di chuyển của Video 1 được attribute_transfer sang <Subject 1>, giữ lại trình tự thời gian diễn xuất nhưng không sao chép khung hình.`

## IX. Phủ định và ranh giới năng lực của tham chiếu

**Không có negative prompt, câu phủ định dạng văn xuôi là cách kiểm soát phủ định duy nhất**, viết ở cuối `detailed_description` hoặc thành một dòng riêng. Ba nhóm bắt buộc phải khóa:

- **Vật được nhắc trong lời thoại không đồng nghĩa xuất hiện trong khung hình**: lời thoại nói "Tôi nhớ khẩu súng đó", trong khung hình không được phép xuất hiện khẩu súng.
- **Không muốn nhạc nền thì ghi rõ "Không có nhạc nền"**; muốn có nhạc nền thì ghi nhạc cụ, tiết tấu, biến chuyển sắc thái, không đồng thời vừa mô tả vừa viết `N/A`.
- **Nhân vật hoặc đám đông không được xuất hiện viết thành một câu riêng.**

Tự kiểm tra từng mục: mô hình dễ vẽ thừa gì nhất, vẽ thiếu gì nhất, làm dịch chuyển đạo cụ nào, đổi món trang phục nào. Viết phủ định kiểu "không có thứ kỳ quái", mô hình sẽ không biết phải khóa cái gì.

**Chuyển động tác là bám theo ở cấp độ ngữ nghĩa, không phải khóa cứng theo khung xương**: câu chuyển đổi ghi rõ `body movement only`; `retention_analysis` dùng `attribute_transfer` và ghi "không sao chép khung hình"; mỗi động tác ghi rõ ai làm, làm gì, biên độ, tốc độ, trạng thái kết thúc; xoay vòng hoặc chuyển động máy quay phức tạp phải thêm neo khung hình giữa chừng; nhiều nhân vật cùng khung hình thì mỗi người một câu động tác độc lập. Chỉ viết "tham chiếu động tác của video" sẽ khiến ngoại hình bị kéo theo; mục giữ lại viết thành `fully_preserved` sẽ khiến cả đoạn hình ảnh bị sao chép nguyên xi.

**Góc máy phải viết thành quan hệ không gian**: máy quay ở đâu, quay về hướng nào, chủ thể xoay mặt về hướng nào, nền phía sau là gì — bốn yếu tố phải viết ít nhất hai. Nền phía sau là điểm neo để kiểm chứng góc máy; đổi góc máy thì mô tả nền phải đổi theo; hai cảnh quay đối đáp chính-phản phải có hướng ngược nhau, bên đặt máy tạo thành cặp đối xứng (A quay từ sau vai phải hướng về B, thì B quay từ sau vai trái hướng về A). Chỉ viết "quay qua vai" sẽ ra độ cao và hướng nhìn ngẫu nhiên.

## X. Cách rà soát khi sản phẩm bị hỏng

Đối chiếu từng lỗi với một dòng dưới đây, chỉ sửa đúng nguyên nhân gốc ở dòng đó.

| Hiện tượng | Nguyên nhân gốc | Cách sửa |
|---|---|---|
| Động tác sai, lộn thứ tự | Không viết theo trục thời gian, một cảnh quay có nhiều biến đổi chính | Viết từng cảnh quay, từng nhịp; mỗi cảnh quay một biến đổi chính kèm trạng thái kết thúc |
| Biểu cảm cứng đờ như tượng | Cảm xúc chưa được vật lý hóa, nhân vật không nói không có chỉ dẫn | Bổ sung ánh mắt, mí mắt, khóe miệng, hơi thở, bàn tay |
| Khẩu hình cử động loạn, bị lệch | Không thoại nhưng chưa khóa miệng, chưa gắn người nói, câu dài chưa tách, sau thoại không có động tác kết thúc | Áp dụng đủ sáu điều khẩu hình ở mục VI |
| Giọng nói biến thành thoại ngoài hình, miệng không nhúc nhích | Lời thoại chưa đưa vào `<d>` | Đưa lời thoại vào trong `<d>` |
| Nhân vật bị trôi diện mạo, tự đổi đồ | Mục giữ lại chưa liệt kê đặc trưng cụ thể, trạng thái trang phục chưa khai báo | Bổ sung định nghĩa `<Subject N>` và các đặc trưng giữ lại; nếu thay đồ phải đổi mô tả |
| Cảnh quay cắt loạn, thành trình chiếu ảnh | Thiếu dấu thời gian hoặc không tăng dần | Đặt dấu thời gian tăng dần, đổi khoảng cách bằng chuyển động máy quay |
| Muốn khóa khung hình nhưng lại bị chuyển động | Chưa viết `Static Shot` | Bổ sung `Static Shot` |
| Âm nhạc sai ý | Dùng từ trừu tượng viết nhạc nền, hoặc các khóa âm thanh mâu thuẫn nhau | Viết rõ nhạc cụ, tiết tấu, biến chuyển sắc thái, hoặc `N/A` |
| Nền bị lật ngược | Chuyển động máy quay xoay vòng nhưng chỉ đưa một ảnh nền tham chiếu | Bổ sung neo khung hình giữa chừng |

Một câu nghiệm thu cuối cùng: hình dung lại từng cảnh quay trong đầu, mỗi cảnh quay đều phải thấy rõ hình ảnh, nghe rõ âm thanh và biết máy quay chuyển động ra sao.

## XI. Tự kiểm tra trước khi bàn giao

Trước khi giao từng prompt, rà soát từng mục một. Báo cáo kết quả trong phần phản hồi, mỗi mục một dòng, mỗi mục ghi rõ căn cứ (ví dụ: "Số thứ tự tham chiếu: đoạn này đánh số liên tiếp 1–3, định nghĩa khớp với phần chính"); mục nào chưa chắc chắn thì ghi "Chưa kiểm", không viết chung chung "Đạt hết", không gộp thành một đoạn văn; không dán phần tự kiểm tra vào nội dung chính của prompt.

- [ ] Toàn bộ prompt đã được lưu đầy đủ: trong node văn bản thẻ cảnh quay trên canvas, hoặc tệp bản thảo làm việc trong thư mục dự án; không chỉ nằm trong khung hội thoại
- [ ] Một tệp viết nhiều đoạn thì mỗi đoạn đều phải là văn bản đầy đủ dùng độc lập được: không viết "như đoạn trên"
- [ ] Trong phần mô tả không dán mô tả phong cách hình ảnh, không nhắc lại phong cách hình ảnh (ảnh tham chiếu đã mang theo phong cách); chỉ khi đoạn này hoàn toàn không có ảnh tham chiếu mới đặt mô tả phong cách hình ảnh ở đầu khóa mô tả đầu tiên (`integrated_multimodal_description` với ba khóa, `detailed_description` với sáu khóa), và khớp từng chữ với mục `## Phong cách hình ảnh` trong `AGENTS.md`
- [ ] Tên khóa, thẻ, bảng từ vựng cố định viết bằng tiếng Anh theo tài liệu này, thứ tự khóa không thay đổi
- [ ] Phủ định chỉ xuất hiện dưới dạng văn xuôi ở cuối phần mô tả, toàn bộ phần còn lại viết ở trạng thái khẳng định
- [ ] Đối chiếu từng cảnh quay giữa mở đầu và nhịp đầu tiên: động tác đã làm xong ở mở đầu thì trong mô tả không làm lại lần nữa; vị trí và hướng quay của nhân vật (mặt, thân mình, đầu xe) nhất quán trước sau
- [ ] Chỉ diễn đúng hành động trong phạm vi phân cảnh của đoạn này: việc đoạn trước làm xong không làm lại, việc của đoạn sau không làm trước
- [ ] Kiểm tra lại theo phía đặt máy quay: người quay lưng về phía máy quay thì không thấy mặt, không viết ánh sáng và biểu cảm trên mặt; người và động vật có mặt ở đoạn trước thì đoạn này hoặc còn trong khung hình, hoặc ghi rõ hướng rời đi; một bàn tay tại cùng thời điểm chỉ cầm một vật
- [ ] Dấu thời gian tăng dần theo từng cảnh quay, tổng các cảnh quay bằng đúng thời lượng đoạn này; thời lượng đoạn này là số giây nguyên, nằm trong giới hạn một lần tạo sinh
- [ ] Toàn bộ lời thoại nằm trong `<d>`, khớp từng chữ với kịch bản; mỗi cảnh quay tối đa một câu trong `<d>`; cảnh quay không lời thoại có ghi rõ môi khép kín
- [ ] Cửa sổ thời gian của từng câu thoại đủ để đọc: số từ ÷ số giây cửa sổ thời gian không vượt quá 5; tính riêng từng câu rồi ghi vào phần tự kiểm tra, vượt mức thì tách cảnh quay hoặc kéo dài thời gian
- [ ] `<Subject N>`, `<Picture N>` đánh số liên tiếp từ 1, định nghĩa khớp với phần chính; tham chiếu chưa có ảnh thì ghi "Chờ bổ sung: {tên tài sản}", không coi như đã gắn kết
