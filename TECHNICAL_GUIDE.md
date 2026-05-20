# HƯỚNG DẪN KỸ THUẬT PATTO DRIVE V2 (DÀNH CHO NGƯỜI MỚI)

Chào bạn! Đây là bản đồ giúp bạn hiểu cách hệ thống này vận hành mà không cần phải là chuyên gia lập trình.

## 1. Cấu trúc dự án (Giống như một ngôi nhà)

*   **src/app/**: Đây là "Bề ngoài" của ngôi nhà. Những gì bạn nhìn thấy trên màn hình (Trang chủ, Dashboard, Drive).
*   **src/components/**: Đây là "Nội thất". Các món đồ dùng đi dùng lại như Nút bấm, Bảng Kanban, Thanh Menu.
*   **src/lib/**: Đây là "Hệ thống điện nước". Nơi chứa các lệnh gửi dữ liệu đi và nhận dữ liệu về từ Google.
*   **src/backend-script/**: Đây là "Nhà kho trung tâm". Phần này sẽ nằm trên Google Apps Script để quản lý file và Sheets của bạn.

## 2. Luồng hoạt động (Dữ liệu đi đâu?)

1.  **Người dùng nhấn nút**: Ví dụ bạn nhấn "Lưu Task".
2.  **Frontend (React)**: Nhận lệnh, đóng gói thông tin vào một "chiếc hộp" (JSON).
3.  **ApiService (Cầu nối)**: Cầm "chiếc hộp" này gửi đến địa chỉ `GAS_WEB_APP_URL`.
4.  **Backend (Google Apps Script)**: Mở hộp ra, đọc thông tin và ghi vào file Google Sheet của bạn.
5.  **Phản hồi**: Google bảo "Xong rồi!", Web sẽ hiện thông báo thành công cho bạn.

## 3. Cách sửa các phần quan trọng

### Thay đổi giao diện (Màu sắc, Font chữ)
*   Mở: `src/app/globals.css`.
*   Tìm các dòng có chữ `--primary`, `--background`. Thay đổi mã màu ở đó sẽ thay đổi toàn bộ ứng dụng.

### Thay đổi cấu trúc Task (Thêm cột cho công việc)
1.  Sửa tệp `src/lib/api-service.ts`: Thêm tên cột mới vào phần `interface Task`.
2.  Sửa tệp `src/backend-script/Service_Sheet.gs`: Cập nhật hàm `createTask` để nó biết phải ghi thêm dữ liệu vào cột mới.

### Sửa thông báo Discord
*   Mở: `src/backend-script/Service_Notification.gs`.
*   Tìm phần `payload`: Bạn có thể đổi màu sắc hoặc icon của tin nhắn gửi sang Discord ở đây.

## 4. Giải thích các dòng code khó hiểu

*   `use client`: Dòng này báo cho máy tính biết "Đây là phần người dùng có thể tương tác (click, gõ)".
*   `useEffect`: Giống như một cái chuông báo thức. Nó sẽ tự chạy một hành động nào đó ngay khi bạn vừa mở trang web lên (ví dụ: Tự động tải danh sách Task).
*   `fetch()`: Giống như việc bạn gửi một lá thư đi. Nó dùng để gọi đến một địa chỉ web khác.
*   `props`: Cách các thành phần "nói chuyện" với nhau. Thành phần cha gửi thông tin cho thành phần con thông qua `props`.

---
*Hy vọng bản hướng dẫn này giúp bạn làm chủ được dự án của mình!*