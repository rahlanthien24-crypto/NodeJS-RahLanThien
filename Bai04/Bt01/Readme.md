
# BÀI 4 – BT01: XÂY DỰNG WEBSITE GIỚI THIỆU CÁ NHÂN

## 1. Thông tin sinh viên

- **Họ và tên:** Rah Lan Thiên
- **Mã sinh viên:** CDCNTT18A30
- **Lớp:** CD-CNT18A
- **Môn học:** Lập trình Node.js
- **Bài học:** Bài 4 – Express Framework
- **Bài tập:** Bt01 – Website giới thiệu cá nhân

---

## 2. Giới thiệu ứng dụng

Website **RAH LAN THIÊN – PERSONAL WEBSITE** được xây dựng bằng Node.js, Express Framework, HTML và CSS.

Ứng dụng giới thiệu các thông tin cá nhân, kỹ năng lập trình, sở thích và thông tin liên hệ của sinh viên.

Website có giao diện đơn giản, dễ sử dụng, thanh menu điều hướng và xử lý đường dẫn không tồn tại.

### Mục tiêu

- Tìm hiểu cách khởi tạo dự án Node.js.
- Sử dụng Express để tạo Web Server.
- Xây dựng các Route với phương thức GET.
- Thiết kế giao diện HTML/CSS.
- Tạo menu điều hướng giữa các trang.
- Xử lý lỗi HTTP 404.
- Triển khai ứng dụng Node.js lên hosting miễn phí.

---

## 3. Công nghệ sử dụng

| Công nghệ | Mục đích |
|---|---|
| Node.js | Môi trường chạy JavaScript |
| Express | Xây dựng Web Server và Route |
| HTML5 | Xây dựng nội dung website |
| CSS3 | Thiết kế giao diện |
| JavaScript | Xử lý logic ứng dụng |
| Visual Studio Code | Soạn thảo mã nguồn |
| GitHub | Lưu trữ và quản lý mã nguồn |

---

## 4. Các chức năng đã xây dựng

| STT | Route | Chức năng |
|---|---|---|
| 1 | `/` | Hiển thị trang chủ |
| 2 | `/about` | Giới thiệu bản thân |
| 3 | `/skills` | Hiển thị kỹ năng lập trình |
| 4 | `/hobbies` | Hiển thị sở thích cá nhân |
| 5 | `/contact` | Hiển thị thông tin liên hệ |
| 6 | Route không tồn tại | Trả về HTTP 404 |

### Menu điều hướng

Website có 5 mục:

- Trang chủ
- Giới thiệu
- Kỹ năng
- Sở thích
- Liên hệ

Người dùng có thể chuyển đổi giữa các trang bằng menu ở đầu website.

---

## 5. Cấu trúc thư mục dự án

```text
Bt01/
├── app.js
├── package.json
├── package-lock.json
├── public/
│   └── style.css
├── images/
│   ├── 01_TrangChu.png
│   ├── 02_GioiThieu.png
│   ├── 03_KyNang.png
│   ├── 04_SoThich.png
│   ├── 05_LienHe.png
│   ├── 06_Loi404.png
│   ├── 07_CodeApp.png
│   └── 08_CodeCSS.png
└── Readme.md
```

### Giải thích

- `app.js`: Mã nguồn Express, khai báo Route và xử lý 404.
- `package.json`: Thông tin và thư viện của dự án.
- `package-lock.json`: Ghi nhận phiên bản các thư viện.
- `public/style.css`: Thiết kế giao diện website.
- `images/`: Lưu ảnh minh chứng.
- `Readme.md`: Tài liệu mô tả bài thực hành.

---

# PHẦN I – CHẠY ỨNG DỤNG TRÊN LOCALHOST

## 6. Các lệnh thực hiện

### 6.1. Khởi tạo dự án Node.js

Mở Terminal trong thư mục Bt01 và chạy:

```bash
npm.cmd init -y
```

**Kết quả:** Tạo thành công tập tin `package.json`.

### 6.2. Cài đặt Express

```bash
npm.cmd install express
```

**Kết quả:** Cài đặt Express và tạo thư mục `node_modules`.

### 6.3. Khởi động Web Server

```bash
node app.js
```

**Kết quả Terminal:**

```text
Server đang chạy tại http://localhost:3000
```

### 6.4. Truy cập website

Mở trình duyệt Chrome và nhập:

http://localhost:3000

Các đường dẫn kiểm tra:

| Trang | Đường dẫn |
|---|---|
| Trang chủ | http://localhost:3000/ |
| Giới thiệu | http://localhost:3000/about |
| Kỹ năng | http://localhost:3000/skills |
| Sở thích | http://localhost:3000/hobbies |
| Liên hệ | http://localhost:3000/contact |
| Lỗi HTTP 404 | http://localhost:3000/khongtontai |

**Lưu ý:** Cần giữ Terminal chạy `node app.js` khi kiểm tra localhost.

---

## 7. Hình ảnh minh chứng trên localhost

### 7.1. Giao diện trang chủ

Hiển thị tên Rah Lan Thiên, lời chào, thông tin sinh viên và menu điều hướng.

![Giao diện trang chủ](images/01_TrangChu.png)

### 7.2. Giao diện giới thiệu

Hiển thị thông tin cá nhân và định hướng học tập.

![Giao diện giới thiệu](images/02_GioiThieu.png)

### 7.3. Giao diện kỹ năng

Hiển thị các công nghệ đang học như HTML, CSS, JavaScript, Node.js, Express, MongoDB và React Native.

![Giao diện kỹ năng](images/03_KyNang.png)

### 7.4. Giao diện sở thích

Hiển thị các sở thích cá nhân gồm lập trình, nghe nhạc và trò chơi điện tử.

![Giao diện sở thích](images/04_SoThich.png)

### 7.5. Giao diện liên hệ

Hiển thị thông tin sinh viên và đường dẫn GitHub cá nhân.

![Giao diện liên hệ](images/05_LienHe.png)

### 7.6. Giao diện lỗi HTTP 404

Khi người dùng truy cập đường dẫn không tồn tại, website hiển thị thông báo lỗi 404 và nút quay về trang chủ.

![Giao diện lỗi 404](images/06_Loi404.png)

### 7.7. Mã nguồn app.js

Mã nguồn Express thực hiện các Route và xử lý HTTP 404.

![Mã nguồn app.js](images/07_CodeApp.png)

### 7.8. Mã nguồn style.css

Mã nguồn CSS sử dụng để thiết kế giao diện và menu điều hướng.

![Mã nguồn CSS](images/08_CodeCSS.png)

---

## 8. Kết quả kiểm thử trên localhost

| STT | Nội dung kiểm thử | Kết quả |
|---|---|---|
| 1 | Khởi động Web Server | Thành công |
| 2 | Truy cập `/` | Thành công |
| 3 | Truy cập `/about` | Thành công |
| 4 | Truy cập `/skills` | Thành công |
| 5 | Truy cập `/hobbies` | Thành công |
| 6 | Truy cập `/contact` | Thành công |
| 7 | Kiểm tra menu điều hướng | Thành công |
| 8 | Truy cập đường dẫn không tồn tại | Hiển thị trang 404 |
| 9 | Kiểm tra giao diện HTML/CSS | Hiển thị đúng |

**Kết luận phần localhost:** Website đã hoạt động đúng với các chức năng theo yêu cầu.

---

# PHẦN II – KHẢO SÁT VÀ TRIỂN KHAI HOSTING

## 9. Khảo sát dịch vụ hosting

Ba dịch vụ được lựa chọn để khảo sát:

| Dịch vụ | Website | Khả năng triển khai Node.js |
|---|---|---|
| Render | https://render.com | Hỗ trợ ứng dụng Node.js/Express |
| Koyeb | https://www.koyeb.com | Hỗ trợ triển khai ứng dụng Node.js |
| Vercel | https://vercel.com | Hỗ trợ Node.js dưới dạng Functions |

### 9.1. Render

- Có khả năng triển khai ứng dụng Express.
- Có thể kết nối với repository GitHub.
- Hỗ trợ cấu hình lệnh cài đặt và khởi động.
- Cần kiểm tra điều kiện và giới hạn gói miễn phí tại thời điểm triển khai.

### 9.2. Koyeb

- Hỗ trợ triển khai ứng dụng Node.js.
- Có thể triển khai từ mã nguồn GitHub.
- Hỗ trợ cấu hình môi trường chạy.
- Cần kiểm tra điều kiện tài khoản và gói miễn phí hiện hành.

### 9.3. Vercel

- Hỗ trợ Node.js Functions.
- Có thể kết nối với GitHub.
- Phù hợp với mô hình serverless.
- Ứng dụng Express sử dụng server chạy liên tục có thể cần điều chỉnh cấu trúc để triển khai.

### 9.4. Lựa chọn hosting

**Dịch vụ dự kiến lựa chọn:** Render.

**Lý do:** Phù hợp với cấu trúc ứng dụng Express hiện tại và hỗ trợ triển khai mã nguồn từ GitHub.

**Trạng thái lựa chọn:** Chờ kiểm tra và triển khai thực tế.

---

## 10. Hướng dẫn triển khai website

### 10.1. Đưa mã nguồn lên GitHub

Repository:

https://github.com/rahlanthien24-crypto/NodeJS-RahLanThien

Thư mục bài tập:

https://github.com/rahlanthien24-crypto/NodeJS-RahLanThien/tree/main/Bai04/Bt01

Các tập tin cần có:

- `app.js`
- `package.json`
- `package-lock.json`
- `public/style.css`
- `Readme.md`
- Thư mục `images`

**Lưu ý:** Không cần tải thư mục `node_modules` lên GitHub.

### 10.2. Kết nối với hosting

Các bước dự kiến:

1. Truy cập https://render.com.
2. Đăng nhập hoặc tạo tài khoản.
3. Tạo một Web Service mới.
4. Kết nối tài khoản GitHub.
5. Chọn repository `NodeJS-RahLanThien`.
6. Cấu hình đường dẫn thư mục ứng dụng.
7. Thiết lập lệnh cài đặt và khởi động.
8. Triển khai website.
9. Mở link được cấp để kiểm tra.

### 10.3. Cấu hình triển khai dự kiến

**Root Directory:**

```text
Bai04/Bt01
```

**Build Command:**

```bash
npm install
```

**Start Command:**

```bash
node app.js
```

Ứng dụng sử dụng biến môi trường `PORT` do hosting cung cấp.

### 10.4. Kiểm tra website sau triển khai

Các trang cần kiểm tra:

- Trang chủ `/`
- Trang giới thiệu `/about`
- Trang kỹ năng `/skills`
- Trang sở thích `/hobbies`
- Trang liên hệ `/contact`
- Trang lỗi 404

### 10.5. Đường link website đã triển khai

**Trạng thái:** Chưa triển khai thành công.

**Link hosting:** Chưa có, sẽ cập nhật sau khi triển khai.

---

## 11. Kết quả thực hiện

### Trên localhost

- Đã xây dựng website bằng Node.js và Express.
- Đã tạo đầy đủ 5 Route.
- Đã thiết kế giao diện HTML/CSS.
- Đã xây dựng menu điều hướng.
- Đã xử lý đường dẫn không tồn tại bằng HTTP 404.
- Đã chạy và kiểm tra website trên máy cá nhân.

### Trên hosting

- Đã chuẩn bị cấu trúc và hướng dẫn triển khai.
- Chưa xác nhận website online hoạt động thành công.
- Chưa có đường link hosting để nộp.

---

## 12. Kết luận

Thông qua bài thực hành, sinh viên đã xây dựng website giới thiệu cá nhân bằng Node.js và Express Framework.

Website hoạt động trên localhost, có đầy đủ các trang theo yêu cầu, menu điều hướng và chức năng xử lý lỗi HTTP 404.

Phần triển khai hosting và đường link website trực tuyến sẽ được bổ sung sau khi thực hiện thành công.

---

**Sinh viên thực hiện:** Rah Lan Thiên  
**Mã sinh viên:** CDCNTT18A30  
**Lớp:** CD-CNT18A
