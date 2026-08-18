---
description: "Quy tắc cốt lõi cho dự án FocusApp: Luôn giao tiếp và xây dựng UI bằng Tiếng Việt, sử dụng IndexedDB, CSS thuần."
trigger: "always_on"
---

# FocusApp - Quy tắc làm việc (Learned Rules)

Khi làm việc trong dự án này, AI Agent phải tuân thủ nghiêm ngặt các quy tắc sau (được học từ các cuộc hội thoại trước):

## 1. Ngôn ngữ & Giao tiếp (Rất quan trọng)
- **Giao tiếp:** LUÔN LUÔN giao tiếp với người dùng bằng Tiếng Việt.
- **Giao diện (UI):** Toàn bộ giao diện người dùng (labels, buttons, placeholders, alerts, tooltips) PHẢI được viết bằng Tiếng Việt 100%. Tuyệt đối không để sót các chuỗi tiếng Anh mặc định (như "Title", "Dashboard", "Submit").
- **Code Comments:** Chú thích code (comments) cũng phải được viết rõ ràng bằng Tiếng Việt.

## 2. Công nghệ (Tech Stack)
- **Frontend:** Sử dụng React + Vite + TypeScript.
- **Styling:** Sử dụng thuần CSS Variables (`.css`), TUYỆT ĐỐI KHÔNG sử dụng TailwindCSS hay các thư viện giao diện nặng nề trừ khi có yêu cầu.
- **Lưu trữ dữ liệu:** Dự án đi theo hướng Local-first (hoạt động 100% offline). Mọi dữ liệu phải được lưu trữ bền vững vào `IndexedDB` (thông qua thư viện `idb`). Không yêu cầu tạo tài khoản hay kết nối mạng.

## 3. Kiến trúc mã nguồn
- Tách bạch hoàn toàn giữa xử lý logic (đặt trong các thư mục `hooks/`, `store/`, `services/`) và giao diện hiển thị (`components/`).
- Viết code dễ bảo trì, xử lý lỗi đầy đủ và an toàn (đặc biệt khi thao tác với JSON import/export hoặc IndexedDB).
- Phải đảm bảo tính năng kéo thả (Dnd-kit) và các biểu đồ tự viết bằng CSS hoạt động trơn tru.
