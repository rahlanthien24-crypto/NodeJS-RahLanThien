
# BÀI 4 – BT03: XÂY DỰNG HỆ THỐNG GIÁM SÁT TRUY CẬP

## 1. Thông tin sinh viên

- Họ tên: Rah Lan Thiên
- Mã sinh viên: CDCNTT18A30
- Lớp: CD-CNT18A
- Môn học: Lập trình Node.js
- Bài tập: Bài 4 – Bt03
- Tên ứng dụng: THIÊN ACCESS MONITOR

## 2. Giới thiệu ứng dụng

THIÊN ACCESS MONITOR là website giám sát truy cập
được xây dựng bằng Node.js và Express Framework.

Ứng dụng hỗ trợ theo dõi số lượng yêu cầu HTTP,
ghi nhật ký truy cập và kiểm soát quyền quản trị
bằng mã truy cập giả lập.

## 3. Chức năng

- Trang chủ `/`.
- Trang tin tức `/news`.
- Trang quản trị `/admin`.
- Trang thống kê `/stats`.
- Middleware ghi nhật ký truy cập.
- Middleware đếm số lượng request.
- Kiểm tra mã quản trị giả lập.
- Xử lý HTTP 200, 403 và 404.
- Hiển thị nhật ký truy cập.
- Ghi log trong Terminal và trên hosting Render.

## 4. Công nghệ sử dụng

- Node.js
- Express Framework
- JavaScript
- HTML5
- CSS3
- GitHub
- Render

## 5. Cấu trúc thư mục

    Bt03/
    ├── public/
    │   └── style.css
    ├── images/
    ├── app.js
    ├── package.json
    ├── package-lock.json
    └── Readme.md

## 6. Hướng dẫn chạy localhost

### 6.1. Mở thư mục

    cd C:\Bt03

### 6.2. Cài đặt thư viện

    npm.cmd install

### 6.3. Chạy ứng dụng

    node app.js

### 6.4. Địa chỉ localhost

http://localhost:3000

### 6.5. Các trang

| Chức năng | Đường dẫn |
|---|---|
| Trang chủ | `/` |
| Tin tức | `/news` |
| Quản trị | `/admin` |
| Thống kê | `/stats` |
| Lỗi 404 | `/khongtontai` |

Mã quản trị giả lập phục vụ kiểm thử: `123456`.

## 7. Kiểm thử HTTP

### 7.1. HTTP 200

Mở trang chủ, trang tin tức, trang thống kê
hoặc nhập đúng mã quản trị.

### 7.2. HTTP 403

Mở `/admin`, nhập sai mã và gửi biểu mẫu.

Kết quả mong đợi: Truy cập bị từ chối.

### 7.3. HTTP 404

Mở `/khongtontai`.

Kết quả mong đợi: Không tìm thấy trang.

## 8. Hình ảnh minh chứng

### 8.1. Trang chủ
![Trang chủ](images/01_TrangChu.png)

### 8.2. Trang News
![Trang tin tức](images/02_TrangNews.png)

### 8.3. Trang Admin
![Trang quản trị](images/03_TrangAdmin.png)

### 8.4. Xác thực thành công
![Admin thành công](images/04_AdminThanhCong.png)

### 8.5. HTTP 403
![HTTP 403](images/05_Loi403.png)

### 8.6. Thống kê yêu cầu
![Thống kê](images/06_TrangStats.png)

### 8.7. HTTP 404
![HTTP 404](images/07_Loi404.png)

### 8.8. Middleware Logger
![Server Logs](images/08_ServerLogs.png)

### 8.9. Code Middleware
![Middleware](images/09_CodeMiddleware.png)

## 9. Triển khai trên Render

### 9.1. Hosting

Render: https://render.com

### 9.2. Repository GitHub

https://github.com/rahlanthien24-crypto/NodeJS-RahLanThien/tree/main/Bai04/Bt03

### 9.3. Cấu hình triển khai

- Repository: NodeJS-RahLanThien
- Branch: main
- Root Directory: Bai04/Bt03
- Language: Node
- Build Command: npm install
- Start Command: node app.js
- Instance Type: Free nếu khả dụng

### 9.4. Link ứng dụng online

Chưa triển khai.

Bổ sung đường link chính thức sau khi Render
hiển thị trạng thái Live.

### 9.5. Hình ảnh hosting

Bổ sung sau khi hoàn thành.

Tên ảnh: `10_HostingRender.png`

### 9.6. Quan sát Server Logs

Sau khi triển khai thành công:
- Truy cập website online.
- Mở các đường dẫn `/`, `/news`, `/admin`, `/stats`.
- Kiểm tra mã HTTP 200, 403 và 404.
- Mở Render Dashboard, chọn dịch vụ và mục Logs.
- Chụp log ghi nhận các lượt truy cập.

Tên ảnh: `11_RenderLogs.png`

## 10. Ghi chú

Dữ liệu thống kê được lưu trong bộ nhớ RAM.
Khi server khởi động lại, số lượt truy cập
được tính từ đầu.

Mã quản trị 123456 chỉ để minh họa chức năng
kiểm soát truy cập trong bài học,
không phải hệ thống xác thực bảo mật thực tế.

## 11. Kết luận

Ứng dụng minh họa việc sử dụng Express Middleware
để ghi nhật ký, thống kê yêu cầu và kiểm tra
quyền truy cập.

Các kết quả kiểm thử localhost và triển khai
hosting sẽ được xác nhận bằng ảnh thực tế.

---

Sinh viên: Rah Lan Thiên
Mã sinh viên: CDCNTT18A30
Lớp: CD-CNT18A
