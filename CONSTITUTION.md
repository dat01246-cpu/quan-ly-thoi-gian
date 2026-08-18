# Hiến pháp Dự án: Ứng dụng Quản lý Thời gian

Tài liệu này xác định các nguyên tắc cốt lõi và tiêu chuẩn kỹ thuật cho việc phát triển Ứng dụng Quản lý Thời gian, đảm bảo tính nhất quán, khả năng bảo trì và trải nghiệm người dùng chất lượng cao.

## 1. Công nghệ (Tech Stack)
- **Công nghệ web hiện đại**: Ưu tiên sử dụng các công nghệ web hiện đại (Vanilla JS/HTML/CSS cho mức độ cơ bản, hoặc Vite/React/Next.js nếu ứng dụng phức tạp).
- **Giao diện sạch và trực quan**: Thiết kế UI tối giản, loại bỏ các chi tiết thừa (không lạm dụng viền màu, bóng đổ hay các hiệu ứng rối mắt). Đảm bảo tính thẩm mỹ, khoảng cách (whitespace) hợp lý và typography dễ đọc.

## 2. Cấu trúc Mã nguồn
- **Tách bạch Logic và UI**: 
  - **State/Storage**: Các module quản lý trạng thái, xử lý dữ liệu và tương tác với bộ nhớ phải được tách riêng (ví dụ: thư mục `store/`, `services/`, hoặc `hooks/`).
  - **UI Components**: Các thành phần giao diện chỉ nhận dữ liệu và hiển thị, không chứa logic nghiệp vụ phức tạp.
- **Khả năng tái sử dụng**: Xây dựng các component độc lập và dễ dàng tái sử dụng.

## 3. Trải nghiệm Người dùng (UX)
- **Phản hồi tức thì (Instant Feedback)**: Mọi thao tác của người dùng (thêm, sửa, xóa công việc) phải được phản hồi ngay lập tức trên giao diện (sử dụng kỹ thuật Optimistic UI) cùng với các micro-animations tinh tế.
- **Lưu trữ dữ liệu bền vững**: Ưu tiên tiếp cận **local-first** (sử dụng `localStorage` hoặc `IndexedDB`) để đảm bảo ứng dụng hoạt động mượt mà và offline. Nếu cần đồng bộ, sử dụng các giải pháp database gọn nhẹ (như Firebase, Supabase hoặc SQLite).

## 4. Quy tắc Viết Code
- **Dễ bảo trì**: Mã nguồn phải tuân thủ các nguyên tắc Clean Code (đặt tên biến rõ ràng, hàm ngắn gọn, chỉ làm một việc duy nhất).
- **Xử lý lỗi đầy đủ**: Mọi luồng dữ liệu hoặc tương tác có rủi ro thất bại đều phải có khối `try/catch` hoặc xử lý lỗi tương ứng. Giao diện phải thông báo lỗi một cách thân thiện cho người dùng.
- **Chú thích (Comments)**: 
  - Phải chú thích rõ ràng bằng **tiếng Việt** cho các đoạn logic phức tạp, API, hoặc các quyết định kiến trúc quan trọng.
  - Tránh chú thích những điều hiển nhiên mà code đã tự giải thích được.
