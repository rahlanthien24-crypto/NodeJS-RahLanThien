# HTTP SERVER ĐẦU TIÊN

## 1. Thông tin sinh viên

- Họ và tên: Rah Lan Thiên
- Mã sinh viên: CD-CNTT18A30
- Lớp: CD-CNTT18A
- Môn học: Lập trình Node.js
- Bài 2: Ứng dụng Node.js đầu tiên
- Tên bài tập: HTTP Server đầu tiên

## 2. Mục tiêu bài thực hành

Xây dựng HTTP Server bằng Node.js thuần,
chạy tại địa chỉ localhost:3000 và trả về
trang HTML chứa thông tin sinh viên.

## 3. Yêu cầu bài thực hành

- Tạo HTTP Server bằng Node.js thuần.
- Sử dụng module http.
- Server hoạt động tại cổng 3000.
- Trả về trang HTML cho trình duyệt.
- Hiển thị họ tên và mã sinh viên.
- Đẩy mã nguồn lên GitHub.

## 4. Công nghệ sử dụng

- Node.js
- JavaScript
- HTML
- CSS
- Visual Studio Code
- GitHub

## 5. Cấu trúc thư mục

```text
HTTPServer/
├── server.js
├── Readme.md
└── images/
    ├── 01_Server.png
    ├── 02_ChayServer.png
    └── 03_GiaoDien.png
```

## 6. Các lệnh và hàm thực hiện

### 6.1. Sử dụng module HTTP

```javascript
const http = require('http');
```

Sử dụng module http có sẵn trong Node.js
để xây dựng máy chủ web.

### 6.2. Khởi tạo HTTP Server

```javascript
const server = http.createServer((req, res) => {
    res.writeHead(200, {
        'Content-Type': 'text/html; charset=utf-8'
    });

    res.end('<h1>Rah Lan Thiên</h1>');
});
```

Sử dụng createServer() để tạo máy chủ,
writeHead() để thiết lập thông tin phản hồi
và end() để trả về nội dung HTML.

Đoạn mã trên minh họa cách trả về HTML.
Mã nguồn đầy đủ nằm trong tập tin server.js.

### 6.3. Thiết lập cổng 3000

```javascript
server.listen(3000, () => {
    console.log('HTTP Server đang hoạt động!');
    console.log('Truy cập: http://localhost:3000');
});
```

Server lắng nghe các yêu cầu tại cổng 3000.

## 7. Hướng dẫn chạy chương trình

### Bước 1: Mở thư mục bài tập

Mở thư mục HTTPServer bằng Visual Studio Code.

### Bước 2: Mở Terminal

Chọn Terminal và thực hiện lệnh:

```bash
node server.js
```

### Bước 3: Truy cập website

Mở trình duyệt và truy cập:

http://localhost:3000

### Bước 4: Kiểm tra kết quả

Website hiển thị thông tin:

- Họ tên: Rah Lan Thiên
- Mã sinh viên: CD-CNTT18A30
- Lớp: CD-CNTT18A
- Môn học: Lập trình Node.js
- Thông báo server đang hoạt động thành công.

## 8. Hình ảnh thực hành

### 8.1. Mã nguồn server.js

![MaNguon](images/01_Server.png)

### 8.2. Chạy HTTP Server thành công

![ChayServer](images/02_ChayServer.png)

### 8.3. Giao diện website localhost:3000

![GiaoDien](images/03_GiaoDien.png)

## 9. Kết quả đạt được

- Tạo thành công HTTP Server bằng Node.js thuần.
- Server hoạt động tại cổng 3000.
- Trình duyệt nhận và hiển thị nội dung HTML.
- Hiển thị đầy đủ thông tin sinh viên.
- Giao diện được thiết kế bằng HTML và CSS.
- Không sử dụng Express hoặc thư viện bên ngoài.

## 10. Kết luận

Qua bài thực hành, sinh viên hiểu được cách
sử dụng module http trong Node.js để xây dựng
HTTP Server và trả về nội dung HTML cho trình duyệt.

Bài tập giúp củng cố kiến thức về lập trình
máy chủ và làm nền tảng để phát triển
các ứng dụng web bằng Node.js.
