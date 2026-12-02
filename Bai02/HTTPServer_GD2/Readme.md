# THỰC HÀNH HTTP SERVER – KIỂM THỬ GĐ2

## 1. Thông tin sinh viên

- Họ và tên: Rah Lan Thiên
- Mã sinh viên: CD-CNTT18A30
- Lớp: CD-CNTT18A
- Môn học: Lập trình Node.js
- Bài 2: Ứng dụng Node.js đầu tiên
- Bài thực hành: HTTP Server – Kiểm thử GĐ2

## 2. Mục tiêu bài thực hành

Xây dựng ứng dụng HTTP Server bằng Node.js thuần,
sử dụng module http, chạy tại cổng 3000 và trả về
trang HTML chứa họ tên và mã sinh viên.

## 3. Nội dung thực hiện

- Sử dụng module http của Node.js.
- Khởi tạo máy chủ bằng http.createServer().
- Thiết lập server hoạt động tại cổng 3000.
- Trả về nội dung HTML khi truy cập trang chủ.
- Hiển thị họ tên và mã sinh viên.
- Thiết kế giao diện bằng HTML và CSS.
- Xử lý đường dẫn không tồn tại bằng HTTP 404.
- Đưa mã nguồn lên GitHub.

## 4. Công nghệ sử dụng

- Node.js
- JavaScript
- HTML
- CSS
- Visual Studio Code
- GitHub

## 5. Cấu trúc thư mục

```text
HTTPServer_GD2/
├── server.js
├── Readme.md
└── images/
    ├── 01_Server.png
    ├── 02_ChayServer.png
    ├── 03_GiaoDien.png
    └── 04_KiemThu404.png
```

## 6. Các lệnh và hàm sử dụng

### 6.1. Khai báo module HTTP

```javascript
const http = require('http');
const PORT = 3000;
```

Sử dụng module http có sẵn trong Node.js
và khai báo cổng hoạt động của server.

### 6.2. Khởi tạo máy chủ

```javascript
const server = http.createServer((req, res) => {
    // Xử lý yêu cầu từ trình duyệt
});
```

Hàm createServer() được sử dụng để tiếp nhận
và xử lý các yêu cầu HTTP.

### 6.3. Trả về nội dung HTML

```javascript
res.writeHead(200, {
    'Content-Type': 'text/html; charset=utf-8'
});
```

Mã trạng thái 200 thể hiện yêu cầu thành công.
UTF-8 giúp hiển thị tiếng Việt chính xác.

### 6.4. Xử lý lỗi 404

```javascript
res.writeHead(404, {
    'Content-Type': 'text/html; charset=utf-8'
});
```

Trả về mã trạng thái 404 khi người dùng
truy cập đường dẫn không tồn tại.

### 6.5. Khởi động server

```javascript
server.listen(PORT, () => {
    console.log('Server dang hoat dong!');
    console.log('http://localhost:3000');
});
```

## 7. Hướng dẫn chạy chương trình

### Bước 1: Mở thư mục dự án

Mở thư mục HTTPServer_GD2 bằng Visual Studio Code.

### Bước 2: Mở Terminal

```powershell
cd C:\HTTPServer_GD2
```

### Bước 3: Chạy chương trình

```bash
node server.js
```

### Bước 4: Truy cập trang chủ

http://localhost:3000

### Bước 5: Kiểm thử lỗi 404

http://localhost:3000/test

### Bước 6: Dừng server

Nhấn Ctrl + C trong Terminal.

## 8. Hình ảnh thực hành

### 8.1. Mã nguồn server.js

![MaNguon](images/01_Server.png)

### 8.2. Chạy HTTP Server thành công

![ChayServer](images/02_ChayServer.png)

### 8.3. Giao diện trang chủ

Giao diện hiển thị họ tên sinh viên,
mã sinh viên, lớp, cổng máy chủ
và trạng thái hoạt động của server.

![GiaoDien](images/03_GiaoDien.png)

### 8.4. Kiểm thử đường dẫn không tồn tại

Server trả về trang thông báo lỗi 404
và cung cấp liên kết quay về trang chủ.

![KiemThu404](images/04_KiemThu404.png)

## 9. Các trường hợp kiểm thử

| Đường dẫn | Kết quả mong đợi |
|---|---|
| localhost:3000/ | Hiển thị thông tin sinh viên |
| localhost:3000/test | Thông báo lỗi 404 |
| Quay về trang chủ | Hiển thị lại trang chủ |

## 10. Kết quả đạt được

- Khởi động thành công HTTP Server.
- Server hoạt động tại cổng 3000.
- Trang chủ hiển thị thông tin sinh viên.
- Xử lý đường dẫn không tồn tại.
- Có hình ảnh minh chứng thực hành.
- Không sử dụng thư viện bên ngoài.

## 11. Kết luận

Qua bài thực hành, sinh viên hiểu được cách
xây dựng HTTP Server bằng Node.js thuần,
xử lý yêu cầu HTTP, trả về nội dung HTML
và kiểm thử các đường dẫn của máy chủ.

Bài tập giúp củng cố kiến thức lập trình
máy chủ và phát triển ứng dụng web Node.js.