# Tài Liệu Đặc Tả (Specification): Ứng Dụng Quản Lý Thời Gian & Năng Suất

## 1. Mục Tiêu Sản Phẩm
Xây dựng một công cụ All-in-one giúp người dùng:
- Lên kế hoạch công việc hiệu quả.
- Tập trung sâu (Deep Work) vào các nhiệm vụ.
- Theo dõi và đánh giá năng suất cá nhân.
- Hoạt động mượt mà, độc lập mà không cần kết nối mạng internet liên tục (offline-first).

## 2. Các Tính Năng Cốt Lõi (Core Features)

### A. Quản lý Công việc (Task Management) Nâng Cao
- **Các thao tác cơ bản (CRUD)**: Tạo (Create), Đọc (Read), Sửa (Update), Xóa (Delete) công việc.
- **Chi tiết công việc**:
  - Hỗ trợ công việc phụ (Sub-tasks).
  - Thanh tiến độ (Progress bar) tự động cập nhật dựa trên số sub-tasks đã hoàn thành.
- **Phân loại & Tổ chức**:
  - Phân chia theo Dự án (Project).
  - Gắn thẻ (Tags).
  - Mức độ ưu tiên (Priority): Low (Thấp), Medium (Trung bình), High (Cao), Urgent (Khẩn cấp).
- **Trạng thái (Status)**: To-Do (Cần làm), In Progress (Đang làm), Done (Đã xong).
- **Lịch trình**:
  - Thiết lập Ngày đến hạn (Due date).
  - Công việc lặp lại (Recurring tasks) theo chu kỳ: hàng ngày, hàng tuần, hàng tháng.

### B. Đồng hồ Pomodoro & Theo dõi thời gian (Time Tracking)
- **Bộ đếm Pomodoro**: Tùy chỉnh được thời gian (Mặc định: 25 phút làm việc, 5 phút nghỉ ngắn, 15 phút nghỉ dài).
- **Liên kết Task**: Có khả năng gắn một phiên Pomodoro hoặc bộ đếm giờ (timer) trực tiếp vào một Task cụ thể.
- **Âm thanh cảnh báo**: Hỗ trợ chuông báo khi kết thúc phiên làm việc hoặc giờ nghỉ.
- **Ghi nhận thủ công (Manual time log)**: Cho phép người dùng nhập thời gian làm việc bằng tay nếu quên bật đồng hồ.

### C. Bảng Điều Khiển (Dashboard) & Thống Kê (Analytics)
- **Tổng quan trong ngày**: Hiển thị nhanh số lượng công việc cần làm, đang làm và đã hoàn thành trong ngày hôm nay.
- **Biểu đồ trực quan**: Sử dụng Bar chart / Pie chart để hiển thị tỷ lệ thời gian đã dành cho từng Dự án hoặc Tag trong tuần/tháng.
- **Bản đồ nhiệt (Heatmap)**: Biểu đồ dạng lưới tương tự GitHub contributions để theo dõi chuỗi ngày làm việc liên tục (Streak), giúp duy trì động lực.

### D. Giao Diện & Trải Nghiệm (UI/UX)
- **Bảng Kanban**: Giao diện trực quan hóa trạng thái công việc, hỗ trợ thao tác Kéo & Thả (Drag & Drop) mượt mà để chuyển đổi trạng thái (từ To-Do sang In Progress, v.v.).
- **Thiết kế Responsive**: Tối ưu hiển thị, hoạt động tốt trên cả màn hình Desktop và thiết bị Mobile.
- **Chủ đề (Theme)**: Hỗ trợ chế độ Sáng/Tối (Light/Dark mode) và chuyển đổi mượt mà.
- **Phím tắt (Keyboard shortcuts)**: Tăng tốc độ thao tác cho người dùng chuyên nghiệp:
  - Vd: bấm phím `N` để mở form tạo task mới.
  - Vd: bấm `Space` để dừng/chạy đồng hồ Pomodoro.

### E. Quản Lý Dữ Liệu (Data Management)
- **Kiến trúc Local-first**: Lưu trữ dữ liệu an toàn trực tiếp trên trình duyệt của người dùng (thông qua `LocalStorage` hoặc `IndexedDB`).
- **Sao lưu & Đồng bộ**: Tích hợp tính năng Export/Import dữ liệu dưới định dạng JSON/CSV, cho phép người dùng tự sao lưu và di chuyển dữ liệu giữa các thiết bị khác nhau một cách dễ dàng.

## 3. Yêu Cầu Phi Chức Năng (Non-Functional Requirements)
- **Hiệu năng cực cao (Instant load)**: Ứng dụng phải tải lên ngay lập tức, không có độ trễ (zero latency) khi điều hướng hoặc thực hiện thao tác.
- **Không rào cản truy cập**: Không bắt buộc người dùng phải tạo tài khoản hoặc đăng nhập mới có thể trải nghiệm và sử dụng các tính năng cơ bản của ứng dụng.
