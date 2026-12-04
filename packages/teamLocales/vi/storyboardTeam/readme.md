# Nhóm sáng tạo bảng phân cảnh

Ví dụ nhóm cục bộ: `director` điều phối, `writer` viết và `reviewer` rà soát. Các thành viên có thể phân công công việc thông qua khả năng ủy quyền nội bộ của nhóm; mọi thành viên chỉ sử dụng quyền đọc đã được cấp, ví dụ này không thực thi tác vụ sinh media tiêu hao tài nguyên tính toán và không tự động ghi vào không gian làm việc.

`team.json` khai báo thành viên, quan hệ ủy quyền và phạm vi truy cập tài nguyên. `members` lưu prompt, `skills/storyboard` lưu kỹ năng riêng của nhóm và `knowledge` lưu tri thức riêng. "Riêng" có nghĩa là không được đăng ký vào danh mục tài nguyên của các nhóm khác, không có nghĩa nội dung được bảo mật trước người dùng trên máy cục bộ.

Chạy `bun run build` để tạo thư mục `build/agents/storyboardTeam` và tệp `storyboardTeam.agent.zip`. Trong môi trường phát triển, lần build đầu tiên có thể cài đặt vào `data/agents/storyboardTeam`; khi thư mục này đã tồn tại thì mặc định giữ lại mọi thay đổi bên trong. Khi xác nhận muốn dùng mã nguồn thay thế toàn bộ bản cài đặt phát triển, sử dụng `NODE_ENV=dev bun run build --sync`; lệnh này sẽ xóa các tệp trong bản cài đặt không còn thuộc về mã nguồn.

Truy cập A2A ra bên ngoài do máy chủ lưu trú (host) cung cấp địa chỉ, xác thực, mô hình và không gian làm việc. Bản thân gói nhóm không chứa khóa bí mật và không lắng nghe cổng mạng.
