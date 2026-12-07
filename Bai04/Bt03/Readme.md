# BÀI 4 – BT03: XÂY DỰNG HỆ THỐNG GIÁM SÁT TRUY CẬP

## 1. Thông tin sinh viên

- **Họ và tên:** Rah Lan Thiên
- **Mã sinh viên:** CDCNTT18A30
- **Lớp:** CD-CNT18A
- **Môn học:** Lập trình Node.js
- **Bài học:** Bài 4 – Xây dựng web với nền tảng Express
- **Bài tập:** BT03 – Xây dựng hệ thống giám sát truy cập
- **Tên ứng dụng:** THIÊN ACCESS MONITOR

## 2. Giới thiệu ứng dụng

THIÊN ACCESS MONITOR là website giám sát truy cập được xây dựng bằng Node.js và Express Framework.

Ứng dụng giúp theo dõi số lượng yêu cầu gửi đến máy chủ, ghi lại nhật ký truy cập và kiểm soát quyền truy cập vào trang quản trị thông qua mã truy cập giả lập.

Giao diện được thiết kế theo phong cách hiện đại với tông màu xanh đen, thể hiện các thông số giám sát hệ thống và trạng thái hoạt động.

Qua bài thực hành, tôi đã vận dụng Express Middleware để theo dõi các yêu cầu HTTP, thống kê lượt truy cập, xử lý lỗi và triển khai ứng dụng lên hosting.

## 3. Mục tiêu bài thực hành

- Xây dựng ứng dụng web bằng Node.js và Express Framework.
- Tạo bốn trang `/`, `/news`, `/admin` và `/stats`.
- Sử dụng Middleware ghi nhật ký truy cập.
- Xây dựng Middleware đếm số lượng yêu cầu gửi đến máy chủ.
- Kiểm tra quyền truy cập trang quản trị bằng mã giả lập.
- Xử lý các trạng thái HTTP 200, 403 và 404.
- Theo dõi nhật ký truy cập trên localhost.
- Triển khai ứng dụng lên hosting miễn phí.
- Quan sát Server Logs trên Render.
- Lưu mã nguồn, README và ảnh minh chứng trên GitHub.

## 4. Các chức năng chính

### 4.1. Trang chủ Dashboard

Đường dẫn: `/`

Trang chủ hiển thị giao diện tổng quan của hệ thống THIÊN ACCESS MONITOR.

Các thành phần chính:
- Tên ứng dụng.
- Trạng thái máy chủ.
- Tổng số yêu cầu HTTP.
- Số lượt truy cập thành công.
- Số yêu cầu bị từ chối.
- Số đường dẫn không tồn tại.
- Các nút điều hướng đến những trang khác.

### 4.2. Trang tin tức

Đường dẫn: `/news`

Hiển thị các nội dung thông báo về hệ thống:
- Hoạt động giám sát.
- Kiểm soát quyền truy cập.
- Thống kê các trạng thái HTTP.

### 4.3. Trang quản trị

Đường dẫn: `/admin`

Người dùng nhập mã truy cập giả lập để xác thực.

**Mã dùng để kiểm thử:** `123456`

- Nhập đúng mã: HTTP 200.
- Nhập sai mã: HTTP 403.
- Mã quản trị chỉ phục vụ mục đích thực hành, không phải cơ chế đăng nhập bảo mật thực tế.

### 4.4. Trang thống kê

Đường dẫn: `/stats`

Trang thống kê hiển thị:
- Tổng số request.
- Số yêu cầu HTTP 200.
- Số yêu cầu HTTP 403.
- Số yêu cầu HTTP 404.
- Danh sách nhật ký truy cập gần đây.
- Phương thức HTTP.
- Đường dẫn truy cập.
- Thời gian xử lý yêu cầu.

### 4.5. Middleware ghi nhật ký

Middleware ghi lại các thông tin:
- Thời gian truy cập.
- Phương thức GET hoặc POST.
- Đường dẫn URL.
- Mã trạng thái HTTP.
- Thời gian xử lý tính bằng mili giây.

### 4.6. Middleware đếm yêu cầu

Ứng dụng sử dụng biến thống kê trong bộ nhớ RAM để theo dõi tổng số yêu cầu và phân loại theo trạng thái HTTP.

Dữ liệu được tính từ lúc khởi động server và sẽ được đặt lại khi server khởi động lại.

### 4.7. Xử lý mã trạng thái HTTP

| Mã HTTP | Ý nghĩa | Trường hợp kiểm thử |
|---|---|---|
| 200 | Thành công | Truy cập trang hợp lệ hoặc nhập đúng mã quản trị |
| 403 | Từ chối truy cập | Nhập sai mã quản trị |
| 404 | Không tìm thấy | Truy cập đường dẫn không tồn tại |

## 5. Công nghệ sử dụng

| Công nghệ | Vai trò |
|---|---|
| Node.js | Môi trường chạy JavaScript phía server |
| Express | Xây dựng Web Server, Routes và Middleware |
| JavaScript | Xử lý logic ứng dụng |
| HTML5 | Xây dựng cấu trúc giao diện |
| CSS3 | Thiết kế và định dạng giao diện |
| Visual Studio Code | Viết và quản lý mã nguồn |
| GitHub | Lưu trữ và nộp bài |
| Render | Triển khai website trực tuyến |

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

**Lưu ý:** Ảnh `11_RenderLogs.png` được bổ sung sau khi thu thập nhật ký trên Render. Thư mục `node_modules` chỉ sử dụng tại máy cá nhân, không đưa lên GitHub.

## 7. Hướng dẫn cài đặt và chạy ứng dụng trên localhost

### 7.1. Mở thư mục dự án

Mở Visual Studio Code và chọn thư mục:

`C:\Bt03`

Mở Terminal trong VS Code.

### 7.2. Khởi tạo dự án Node.js

    npm.cmd init -y

Lệnh này tạo file `package.json`.

### 7.3. Cài đặt Express Framework

    npm.cmd install express

Lệnh này cài đặt Express và các thư viện phụ thuộc, đồng thời tạo `package-lock.json`.

### 7.4. Khởi động ứng dụng

    node app.js

### 7.5. Kết quả khởi động server

    ========================================
    THIÊN ACCESS MONITOR - BT03
    Server: http://localhost:3000
    Admin demo code: 123456
    ========================================

### 7.6. Địa chỉ truy cập

**Trang chủ:** http://localhost:3000/

**Các trang chức năng:**

| Chức năng | Đường dẫn |
|---|---|
| Trang chủ Dashboard | http://localhost:3000/ |
| Trang tin tức | http://localhost:3000/news |
| Trang quản trị | http://localhost:3000/admin |
| Trang thống kê | http://localhost:3000/stats |
| Kiểm tra lỗi 404 | http://localhost:3000/khongtontai |

## 8. Kiểm thử ứng dụng trên localhost

### 8.1. Kiểm thử trang chủ

Truy cập `http://localhost:3000/`.

Kết quả mong đợi:
- Website hiển thị Dashboard.
- Có các thông số giám sát.
- Các nút điều hướng hoạt động.
- Server trả về HTTP 200.

### 8.2. Kiểm thử trang News

Truy cập `http://localhost:3000/news`.

Kết quả mong đợi:
- Hiển thị các thông báo hệ thống.
- Giao diện hiển thị bình thường.
- Server trả về HTTP 200.

### 8.3. Kiểm thử trang Admin

Truy cập `http://localhost:3000/admin`.

Kết quả mong đợi:
- Hiển thị biểu mẫu nhập mã truy cập.
- Có nút xác thực quyền quản trị.

### 8.4. Kiểm thử xác thực thành công

Nhập mã:

`123456`

Nhấn nút xác thực.

Kết quả mong đợi:
- Hiển thị thông báo xác thực thành công.
- Server trả về HTTP 200.

### 8.5. Kiểm thử truy cập bị từ chối

Nhập mã sai:

`111111`

Nhấn nút xác thực.

Kết quả mong đợi:
- Hiển thị thông báo truy cập bị từ chối.
- Server trả về HTTP 403.

### 8.6. Kiểm thử trang Stats

Truy cập `http://localhost:3000/stats`.

Kết quả mong đợi:
- Hiển thị tổng số yêu cầu HTTP.
- Thống kê các trạng thái HTTP 200, 403, 404.
- Hiển thị nhật ký truy cập gần đây.

### 8.7. Kiểm thử HTTP 404

Truy cập `http://localhost:3000/khongtontai`.

Kết quả mong đợi:
- Hiển thị thông báo không tìm thấy trang.
- Server trả về HTTP 404.

### 8.8. Kiểm thử Middleware Logger

Mở các trang website, sau đó quay lại Terminal.

Các dòng nhật ký đã được ghi nhận trong quá trình kiểm thử localhost, bao gồm các phương thức GET và POST cùng trạng thái HTTP 200, 403, 404.

## 9. Hình ảnh minh chứng thực hiện trên localhost

### 9.1. Ảnh 01 – Trang chủ Dashboard

![Trang chủ THIÊN ACCESS MONITOR](images/01_TrangChu.png)

### 9.2. Ảnh 02 – Trang tin tức

![Trang News](images/02_TrangNews.png)

### 9.3. Ảnh 03 – Giao diện trang quản trị

![Trang Admin](images/03_TrangAdmin.png)

### 9.4. Ảnh 04 – Xác thực quản trị thành công

![Xác thực thành công HTTP 200](images/04_AdminThanhCong.png)

### 9.5. Ảnh 05 – Truy cập bị từ chối

![HTTP 403 Forbidden](images/05_Loi403.png)

### 9.6. Ảnh 06 – Thống kê yêu cầu

![Trang thống kê truy cập](images/06_TrangStats.png)

### 9.7. Ảnh 07 – Xử lý lỗi HTTP 404

![Trang lỗi HTTP 404](images/07_Loi404.png)

### 9.8. Ảnh 08 – Server Logs trên localhost

![Nhật ký truy cập trên Terminal](images/08_ServerLogs.png)

Ảnh minh chứng Middleware đã ghi nhận thời gian truy cập, phương thức HTTP, đường dẫn URL và mã trạng thái.

### 9.9. Ảnh 09 – Code Middleware

![Code Middleware ghi nhật ký và đếm yêu cầu](images/09_CodeMiddleware.png)

Ảnh minh chứng phần Middleware được xây dựng trong file `app.js`, bao gồm bộ đếm request và ghi nhật ký khi yêu cầu hoàn tất.

## 10. Triển khai website trên Render

### 10.1. Dịch vụ hosting

Website được chuẩn bị triển khai trên Render.

**Trang chủ:** https://render.com

### 10.2. Repository GitHub

**Tên repository:** NodeJS-RahLanThien

**Link repository:**

https://github.com/rahlanthien24-crypto/NodeJS-RahLanThien

**Link thư mục bài tập:**

https://github.com/rahlanthien24-crypto/NodeJS-RahLanThien/tree/main/Bai04/Bt03

### 10.3. Cấu hình Render

| Mục | Nội dung |
|---|---|
| Source Code | NodeJS-RahLanThien |
| Branch | main |
| Language | Node |
| Root Directory | Bai04/Bt03 |
| Build Command | npm install |
| Start Command | node app.js |
| Region | Oregon (US West) |
| Instance Type | Free – $0/month, nếu khả dụng |

### 10.4. Các bước thực hiện

1. Đưa mã nguồn và README lên GitHub trong thư mục `Bai04/Bt03`.
2. Mở https://dashboard.render.com.
3. Chọn New → Web Service.
4. Kết nối repository `NodeJS-RahLanThien`.
5. Điền thông tin dịch vụ.
6. Nhập Root Directory `Bai04/Bt03`.
7. Nhập Build Command `npm install`.
8. Nhập Start Command `node app.js`.
9. Chọn gói Free nếu khả dụng.
10. Nhấn Deploy web service.
11. Kiểm tra trạng thái triển khai.
12. Mở địa chỉ website online khi Render thông báo thành công.

### 10.5. Kết quả triển khai

**Trạng thái:** Chưa xác nhận triển khai thành công.

**Đường link website online:** Bổ sung link `.onrender.com` thực tế sau khi dịch vụ hiển thị trạng thái Live.

### 10.6. Ảnh 10 – Hosting Render

![Website chạy trên Render](images/10_HostingRender.png)

Ảnh cần thể hiện website THIÊN ACCESS MONITOR đang hoạt động trực tuyến cùng đường link hosting Render.

### 10.7. Ảnh 11 – Server Logs trên Render

Sau khi triển khai website thành công:

1. Truy cập website online.
2. Mở lần lượt các trang `/`, `/news`, `/admin`, `/stats`.
3. Nhập sai mã quản trị để tạo trạng thái HTTP 403.
4. Truy cập đường dẫn không tồn tại để tạo HTTP 404.
5. Quay lại Render Dashboard.
6. Chọn dịch vụ BT03 và mở mục Logs.
7. Kiểm tra nhật ký ghi nhận các yêu cầu HTTP.
8. Chụp màn hình và lưu tên `11_RenderLogs.png`.

**Ảnh minh chứng:**

![Nhật ký Server Logs trên Render](images/11_RenderLogs.png)

Ảnh và kết quả quan sát thực tế sẽ được bổ sung sau khi hoàn thành triển khai.

## 11. Đánh giá mức độ đáp ứng yêu cầu

| STT | Yêu cầu của giáo viên | Kết quả |
|---|---|---|
| 1 | Xây dựng `/`, `/news`, `/admin`, `/stats` | Đã lập trình và kiểm thử truy cập localhost |
| 2 | Middleware ghi thời gian, phương thức, đường dẫn | Đã ghi nhận trong nhật ký localhost |
| 3 | Middleware đếm số lượng yêu cầu | Đã xây dựng trong mã nguồn |
| 4 | Kiểm soát trang Admin bằng mã giả lập | Đã xây dựng và ghi nhận HTTP 403 |
| 5 | Xử lý HTTP 200, 403, 404 | Đã ghi nhận trong Server Logs |
| 6 | Quan sát Server Logs trên hosting | Chưa xác nhận thực tế |
| 7 | Nộp mã nguồn và README trên GitHub | Cần xác nhận toàn bộ file đã được tải lên |
| 8 | Đường link website triển khai thành công | Chưa xác nhận thực tế |

## 12. Ghi chú

Ứng dụng lưu dữ liệu thống kê trong bộ nhớ RAM của tiến trình Node.js.

Khi server khởi động lại, các bộ đếm và danh sách nhật ký trong giao diện được tính lại từ đầu.

Mã quản trị `123456` chỉ được sử dụng cho mục đích mô phỏng trong bài thực hành, không phải cơ chế bảo mật sử dụng trong môi trường thực tế.

Nhật ký được ghi vào Terminal trên máy cá nhân và đầu ra server khi triển khai trên Render.

## 13. Kết luận

Qua bài thực hành, tôi đã xây dựng website THIÊN ACCESS MONITOR bằng Node.js và Express Framework.

Ứng dụng có bốn trang chức năng, Middleware ghi nhật ký, Middleware đếm số lượng yêu cầu và cơ chế kiểm tra mã quản trị giả lập.

Tôi đã thực hành kiểm thử các trạng thái HTTP 200, 403 và 404, quan sát hoạt động của server thông qua nhật ký truy cập.

Phần triển khai hosting, link website online và minh chứng Server Logs trên Render sẽ được cập nhật theo kết quả triển khai thực tế.

---

**Sinh viên thực hiện:** Rah Lan Thiên  
**Mã sinh viên:** CDCNTT18A30  
**Lớp:** CD-CNT18A
