
# BÀI 4 – BT05: WEBSITE QUẢN LÝ THƯ VIỆN

## 1. Thông tin sinh viên

- Họ và tên: Rah Lan Thiên
- Mã sinh viên: CDCNTT18A30
- Lớp: CD-CNT18A
- Môn học: Lập trình Node.js
- Tên ứng dụng: THIÊN LIBRARY

## 2. Giới thiệu ứng dụng

THIÊN LIBRARY là website quản lý thư viện được xây dựng bằng Node.js, Express Framework và EJS, sử dụng mô hình MVC.

Ứng dụng giúp người dùng quản lý thông tin sách một cách đơn giản, trực quan và thuận tiện.

## 3. Chức năng chính

- Hiển thị danh sách 12 quyển sách.
- Xem thông tin chi tiết từng quyển sách.
- Thêm sách mới vào thư viện.
- Sửa thông tin sách.
- Xóa sách có xác nhận.
- Tìm kiếm theo mã, tên sách, tác giả hoặc thể loại.
- Kiểm tra dữ liệu đầu vào.
- Middleware ghi nhật ký truy cập.
- Middleware xử lý lỗi HTTP 404 và 500.

## 4. Công nghệ sử dụng

- Node.js
- Express Framework
- EJS Template Engine
- HTML5, CSS3
- JavaScript
- JSON File
- Visual Studio Code
- GitHub
- Render

## 5. Cấu trúc thư mục

```text
Bt05/
├── controllers/
│   └── bookController.js
├── data/
│   └── books.json
├── images/
├── middleware/
│   ├── errorHandler.js
│   └── logger.js
├── models/
│   └── bookModel.js
├── public/
│   └── style.css
├── routes/
│   └── bookRoutes.js
├── views/
│   ├── partials/
│   │   ├── footer.ejs
│   │   └── header.ejs
│   ├── detail.ejs
│   ├── error.ejs
│   ├── form.ejs
│   └── index.ejs
├── app.js
├── package.json
├── package-lock.json
└── Readme.md
```

## 6. Hướng dẫn cài đặt và chạy ứng dụng

### 6.1. Mở thư mục dự án

```powershell
cd C:\bt05
```

### 6.2. Cài đặt thư viện

```powershell
npm.cmd install
```

### 6.3. Khởi động ứng dụng

```powershell
node app.js
```

### 6.4. Kết quả Terminal

```text
THIÊN LIBRARY - QUẢN LÝ THƯ VIỆN
Server chạy tại http://localhost:3000
```

### 6.5. Truy cập website

http://localhost:3000/books

## 7. Các đường dẫn kiểm thử

| Chức năng | Đường dẫn |
|---|---|
| Danh sách sách | /books |
| Chi tiết sách | /books/S001 |
| Thêm sách | /books/new |
| Sửa sách | /books/S001/edit |
| Tìm kiếm | /books?q=Node.js |
| Sách không tồn tại | /books/S999 |
| Kiểm tra lỗi 404 | /khongtontai |

## 8. Hình ảnh minh chứng

### 8.1. Trang chủ

![Trang chủ](images/01_TrangChu.png)

### 8.2. Chi tiết sách

![Chi tiết sách](images/02_ChiTiet.png)

### 8.3. Giao diện thêm sách

![Thêm sách](images/03_ThemSach.png)

### 8.4. Thêm sách thành công

![Thêm thành công](images/04_ThemThanhCong.png)

### 8.5. Sửa sách

![Sửa sách](images/05_SuaSach.png)

### 8.6. Xóa sách

![Xóa sách](images/06_XoaSach.png)

### 8.7. Tìm kiếm sách

![Tìm kiếm](images/07_TimKiem.png)

### 8.8. Kiểm tra dữ liệu không hợp lệ

![Kiểm tra dữ liệu](images/08_KiemTraDuLieu.png)

### 8.9. Xử lý lỗi HTTP 404

![Lỗi 404](images/09_Loi404.png)

### 8.10. Middleware Logger

![Logger](images/10_Logger.png)

### 8.11. Cấu trúc mã nguồn MVC

![Cấu trúc MVC](images/11_CodeMVC.png)

### 8.12. Triển khai ứng dụng trên Render
![Hosting Render](images/12_HostingRender.png)

## 9. Kiểm thử với 3 bạn học

Phần này sẽ được cập nhật sau khi chia sẻ ứng dụng và nhận phản hồi thực tế.

| Người kiểm thử | Chức năng kiểm thử | Phản hồi | Cải tiến |
|---|---|---|---|
| Bạn học 1 | Chưa kiểm thử | Chưa có | Chưa có |
| Bạn học 2 | Chưa kiểm thử | Chưa có | Chưa có |
| Bạn học 3 | Chưa kiểm thử | Chưa có | Chưa có |

## 10. Triển khai website lên Render

### 10.1. Dịch vụ hosting

Render: https://render.com

### 10.2. Cấu hình triển khai

- Repository: NodeJS-RahLanThien
- Branch: main
- Root Directory: Bai04/Bt05
- Build Command: npm install
- Start Command: node app.js
- Instance Type: Free (nếu khả dụng)

### 10.3. Link website online

Chưa triển khai. Sẽ bổ sung sau khi Render hiển thị trạng thái Live.

### 10.4. Hình ảnh triển khai

Bổ sung ảnh sau khi website hoạt động online.

Tên ảnh: 12_HostingRender.png

## 11. Ghi chú

Ứng dụng sử dụng file JSON để lưu dữ liệu.

Trên Render Free, thay đổi dữ liệu có thể bị mất sau khi dịch vụ khởi động lại hoặc triển khai mới do hệ thống tệp không lưu trữ bền vững.

## 12. Kết luận

THIÊN LIBRARY được xây dựng bằng Node.js, Express và EJS theo mô hình MVC.

Ứng dụng có đầy đủ các chức năng quản lý sách cơ bản, hỗ trợ tìm kiếm, kiểm tra dữ liệu đầu vào, ghi nhật ký truy cập và xử lý lỗi.

Các kết quả kiểm thử với bạn học và triển khai hosting sẽ được bổ sung sau khi thực hiện.

---

**Sinh viên thực hiện:** Rah Lan Thiên  
**Mã sinh viên:** CDCNTT18A30  
**Lớp:** CD-CNT18A
