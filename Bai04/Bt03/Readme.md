# BÀI 4 – BT03: XÂY DỰNG HỆ THỐNG GIÁM SÁT TRUY CẬP

## 1. Thông tin sinh viên

- **Họ và tên:** Rah Lan Thiên
- **Mã sinh viên:** CDCNTT18A30
- **Lớp:** CD-CNT18A
- **Môn học:** Lập trình Node.js
- **Bài tập:** Bài 4 – BT03
- **Tên ứng dụng:** THIÊN ACCESS MONITOR

## 2. Giới thiệu ứng dụng

THIÊN ACCESS MONITOR là website giám sát truy cập được xây dựng bằng Node.js và Express Framework.

Ứng dụng cho phép theo dõi số lượng yêu cầu gửi đến máy chủ, ghi nhật ký truy cập, thống kê các trạng thái HTTP và kiểm soát truy cập trang quản trị bằng mã giả lập.

Giao diện được thiết kế theo phong cách Dashboard với tông màu xanh đen, giúp người dùng theo dõi hoạt động của hệ thống một cách trực quan.

## 3. Mục tiêu bài thực hành

- Xây dựng website sử dụng Express Framework.
- Tạo đầy đủ bốn trang `/`, `/news`, `/admin`, `/stats`.
- Sử dụng Middleware ghi nhật ký truy cập.
- Đếm tổng số yêu cầu gửi đến server.
- Kiểm tra quyền truy cập bằng mã quản trị giả lập.
- Xử lý trạng thái HTTP 200, 403 và 404.
- Hiển thị thống kê truy cập trên website.
- Theo dõi Server Logs trên localhost và hosting Render.
- Lưu mã nguồn, ảnh minh chứng và README trên GitHub.

## 4. Chức năng chính

### 4.1. Trang chủ – Dashboard

**Đường dẫn:** `/`

Hiển thị các thông tin:
- Tổng số yêu cầu HTTP.
- Số yêu cầu thành công.
- Số yêu cầu bị từ chối.
- Số yêu cầu đến đường dẫn không tồn tại.
- Các nút điều hướng đến trang chức năng.

### 4.2. Trang tin tức

**Đường dẫn:** `/news`

Hiển thị các thông báo minh họa về hoạt động giám sát truy cập, thống kê HTTP và kiểm soát quyền quản trị.

### 4.3. Trang quản trị

**Đường dẫn:** `/admin`

Trang quản trị sử dụng mã truy cập giả lập để kiểm tra quyền truy cập.

- **Mã kiểm thử đúng:** `123456`
- Nhập đúng mã: HTTP 200.
- Nhập sai mã: HTTP 403.

Đây chỉ là cơ chế mô phỏng phục vụ bài thực hành, không phải hệ thống xác thực bảo mật thực tế.

### 4.4. Trang thống kê

**Đường dẫn:** `/stats`

Hiển thị:
- Tổng số yêu cầu HTTP.
- Số lượng HTTP 200.
- Số lượng HTTP 403.
- Số lượng HTTP 404.
- Nhật ký truy cập gần đây.
- Thời gian, phương thức, URL và thời gian xử lý.

### 4.5. Middleware Logger

Middleware ghi nhận:
- Thời gian truy cập.
- Phương thức GET hoặc POST.
- Đường dẫn truy cập.
- Mã trạng thái HTTP.
- Thời gian xử lý yêu cầu.

### 4.6. Middleware Counter

Hệ thống sử dụng biến đếm `monitor.total` và các bộ đếm tương ứng với trạng thái HTTP để thống kê hoạt động truy cập.

Dữ liệu thống kê được lưu trong RAM và bắt đầu lại khi server khởi động lại.

## 5. Công nghệ sử dụng

| Công nghệ | Mục đích |
|---|---|
| Node.js | Chạy JavaScript phía máy chủ |
| Express | Xây dựng Routes và Middleware |
| JavaScript | Xử lý chức năng ứng dụng |
| HTML5 | Xây dựng giao diện |
| CSS3 | Thiết kế giao diện |
| Visual Studio Code | Viết mã nguồn |
| GitHub | Lưu trữ và nộp bài |
| Render | Hosting website Node.js |

## 6. Cấu trúc thư mục dự án

    Bt03/
    ├── images/
    │   ├── 01_TrangChu.png
    │   ├── 02_TrangNews.png
    │   ├── 03_TrangAdmin.png
    │   ├── 04_AdminThanhCong.png
    │   ├── 05_Loi403.png
    │   ├── 06_TrangStats.png
    │   ├── 07_Loi404.png
    │   ├── 08_ServerLogs.png
    │   ├── 09_CodeMiddleware.png
    │   ├── 10_HostingRender.png
    │   └── 11_RenderLogs.png
    ├── public/
    │   └── style.css
    ├── app.js
    ├── package.json
    ├── package-lock.json
    └── Readme.md

**Ghi chú:** Thư mục `node_modules` được tạo khi cài thư viện và không cần tải lên GitHub.

## 7. Hướng dẫn cài đặt và chạy localhost

### 7.1. Mở thư mục dự án

Mở Visual Studio Code và chọn thư mục:

`C:\Bt03`

### 7.2. Khởi tạo dự án

Mở Terminal và chạy:

    npm.cmd init -y

### 7.3. Cài đặt Express

    npm.cmd install express

### 7.4. Khởi động ứng dụng

    node app.js

### 7.5. Kết quả khởi động

    ========================================
    THIÊN ACCESS MONITOR - BT03
    Server: http://localhost:3000
    Admin demo code: 123456
    ========================================

### 7.6. Các đường dẫn localhost

| Chức năng | Đường dẫn |
|---|---|
| Trang chủ | http://localhost:3000/ |
| Trang News | http://localhost:3000/news |
| Trang Admin | http://localhost:3000/admin |
| Trang Stats | http://localhost:3000/stats |
| Trang lỗi 404 | http://localhost:3000/khongtontai |

## 8. Kiểm thử ứng dụng

### 8.1. HTTP 200 – Thành công

**Thực hiện:** Mở trang chủ, News, Stats hoặc xác thực Admin với mã đúng.

**Kết quả:** Server trả về HTTP 200.

### 8.2. HTTP 403 – Truy cập bị từ chối

**Thực hiện:**
1. Mở `/admin`.
2. Nhập mã sai `111111`.
3. Nhấn nút xác thực.

**Kết quả:** Hiển thị thông báo truy cập bị từ chối với HTTP 403.

### 8.3. HTTP 404 – Không tìm thấy

**Thực hiện:** Truy cập `/khongtontai`.

**Kết quả:** Hiển thị trang lỗi HTTP 404.

### 8.4. Kiểm thử Middleware Logger

Sau khi thực hiện các thao tác truy cập, Terminal ghi nhận:
- GET `/` – HTTP 200.
- GET `/news` – HTTP 200.
- GET `/stats` – HTTP 200.
- POST `/admin` với mã sai – HTTP 403.
- GET `/khongtontai` – HTTP 404.

### 8.5. Kiểm thử Middleware Counter

Mỗi yêu cầu được gửi đến máy chủ làm tăng bộ đếm tổng yêu cầu.

Khi mở trang `/stats`, hệ thống hiển thị các thống kê được ghi nhận từ khi server khởi động.

## 9. Hình ảnh minh chứng localhost

### 9.1. Ảnh 01 – Trang chủ Dashboard

![Trang chủ](images/01_TrangChu.png)

### 9.2. Ảnh 02 – Trang tin tức

![Trang News](images/02_TrangNews.png)

### 9.3. Ảnh 03 – Trang quản trị

![Trang Admin](images/03_TrangAdmin.png)

### 9.4. Ảnh 04 – Xác thực thành công

![Admin thành công](images/04_AdminThanhCong.png)

### 9.5. Ảnh 05 – Truy cập bị từ chối HTTP 403

![HTTP 403](images/05_Loi403.png)

### 9.6. Ảnh 06 – Thống kê truy cập

![Trang Stats](images/06_TrangStats.png)

### 9.7. Ảnh 07 – Xử lý HTTP 404

![HTTP 404](images/07_Loi404.png)

### 9.8. Ảnh 08 – Server Logs trên localhost

![Server Logs trên localhost](images/08_ServerLogs.png)

Ảnh minh chứng nhật ký truy cập với thời gian, phương thức HTTP, đường dẫn và mã trạng thái.

### 9.9. Ảnh 09 – Code Middleware

![Code Middleware](images/09_CodeMiddleware.png)

Ảnh minh chứng đoạn mã Middleware ghi nhật ký và đếm số lượng yêu cầu trong file `app.js`.

## 10. Triển khai website lên Render

### 10.1. Dịch vụ hosting

Sử dụng Render để triển khai ứng dụng Node.js và Express Framework.

**Website Render:** https://render.com

### 10.2. Repository GitHub

**Repository:** NodeJS-RahLanThien

**Link GitHub:**

https://github.com/rahlanthien24-crypto/NodeJS-RahLanThien

**Link bài tập BT03:**

https://github.com/rahlanthien24-crypto/NodeJS-RahLanThien/tree/main/Bai04/Bt03

### 10.3. Cấu hình triển khai

| Nội dung | Cấu hình |
|---|---|
| Runtime | Node |
| Branch | main |
| Region | Oregon (US West) |
| Root Directory | Bai04/Bt03 |
| Build Command | npm install |
| Start Command | node app.js |
| Instance Type | Free – $0/month |

### 10.4. Các bước triển khai

1. Tải mã nguồn BT03 lên GitHub.
2. Truy cập Render Dashboard.
3. Chọn New → Web Service.
4. Kết nối repository `NodeJS-RahLanThien`.
5. Nhập Root Directory `Bai04/Bt03`.
6. Cấu hình Build Command `npm install`.
7. Cấu hình Start Command `node app.js`.
8. Chọn gói Free.
9. Nhấn Deploy web service.
10. Kiểm tra kết quả triển khai và trạng thái dịch vụ.
11. Mở website online khi Render xác nhận Live.

### 10.5. Kết quả triển khai

- **Hosting:** Render
- **Trạng thái:** Cần xác nhận Live
- **Đường link website online:** [BỔ SUNG LINK `.onrender.com` THỰC TẾ]

### 10.6. Ảnh 10 – Hosting Render

![Website trên Render](images/10_HostingRender.png)

Ảnh minh chứng quá trình triển khai hoặc giao diện website trên Render. Để hoàn thiện bài nộp, ảnh cần thể hiện website hoạt động trực tuyến.

### 10.7. Ảnh 11 – Server Logs trên Render

**Đây là ảnh minh chứng quan trọng theo yêu cầu quan sát Server Logs trên hosting của giáo viên.**

Các bước kiểm tra:

1. Mở website BT03 đã triển khai trên Render.
2. Truy cập các trang `/`, `/news`, `/admin`, `/stats`.
3. Thử nhập sai mã quản trị để tạo HTTP 403.
4. Truy cập đường dẫn không tồn tại để tạo HTTP 404.
5. Mở Render Dashboard → chọn Web Service BT03.
6. Chọn **Logs**.
7. Quan sát nhật ký của các yêu cầu GET, POST và mã trạng thái HTTP.
8. Chụp màn hình và lưu ảnh `11_RenderLogs.png`.

**Hình ảnh minh chứng:**

![Nhật ký truy cập trên Render](images/11_RenderLogs.png)

**Kết quả quan sát:** Cần đối chiếu ảnh Logs thực tế để xác nhận HTTP 200, 403 và 404 đã được ghi nhận trên hosting.

## 11. Đánh giá kết quả thực hiện

| STT | Yêu cầu giáo viên | Kết quả |
|---|---|---|
| 1 | Xây dựng `/`, `/news`, `/admin`, `/stats` | Đã lập trình và kiểm tra localhost |
| 2 | Middleware ghi thời gian, phương thức và URL | Đã lập trình và có nhật ký |
| 3 | Middleware đếm số yêu cầu | Đã lập trình |
| 4 | Kiểm soát Admin bằng mã giả lập | Đã kiểm tra HTTP 403 |
| 5 | Xử lý HTTP 200, 403, 404 | Đã ghi nhận trên localhost |
| 6 | Quan sát Server Logs trên hosting | Cần xác nhận bằng ảnh Render Logs |
| 7 | Nộp mã nguồn và README trên GitHub | Đã có thư mục BT03 và README |
| 8 | Link ứng dụng triển khai thành công | Cần cập nhật URL Render thực tế |

## 12. Ghi chú

- Dữ liệu giám sát được lưu tạm trong RAM.
- Khi khởi động lại server, bộ đếm được đặt lại.
- Nhật ký Terminal và Render hỗ trợ theo dõi hoạt động HTTP.
- Mã truy cập `123456` chỉ phục vụ bài thực hành.
- Việc kiểm soát truy cập bằng mã giả lập không thay thế hệ thống bảo mật thực tế.

## 13. Kết luận

Qua bài thực hành, tôi đã xây dựng website THIÊN ACCESS MONITOR bằng Node.js và Express Framework.

Ứng dụng có bốn trang chức năng, Middleware ghi nhật ký truy cập, Middleware đếm số yêu cầu và cơ chế kiểm soát quyền quản trị bằng mã giả lập.

Tôi đã kiểm thử ứng dụng trên localhost và ghi nhận các trạng thái HTTP 200, 403, 404.

Phần kết quả triển khai hosting và Server Logs trên Render sẽ được hoàn thiện dựa trên kết quả hoạt động thực tế.

---

**Sinh viên thực hiện:** Rah Lan Thiên  
**Mã sinh viên:** CDCNTT18A30  
**Lớp:** CD-CNT18A
