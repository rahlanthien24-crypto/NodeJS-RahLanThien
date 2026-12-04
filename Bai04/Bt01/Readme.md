BÀI 4 – BT01: WEBSITE GIỚI THIỆU CÁ NHÂN
1. Thông tin sinh viên
Họ và tên: Rah Lan Thiên
Mã sinh viên: CDCNTT18A30
Lớp: CD-CNT18A
Môn học: Lập trình Node.js
Bài tập: Bài 4 – Bt01
2. Giới thiệu ứng dụng
Website giới thiệu cá nhân được xây dựng bằng Node.js, Express Framework, HTML và CSS.

Tên website: RAH LAN THIÊN – PERSONAL WEBSITE.

Website có giao diện đơn giản, hiện đại, menu điều hướng và các trang giới thiệu thông tin cá nhân.

3. Công nghệ sử dụng
Node.js
Express Framework
HTML5
CSS3
JavaScript
Visual Studio Code
4. Các chức năng
Đường dẫn	Chức năng
/	Trang chủ
/about	Giới thiệu bản thân
/skills	Kỹ năng lập trình
/hobbies	Sở thích cá nhân
/contact	Thông tin liên hệ
Đường dẫn không tồn tại	Hiển thị lỗi HTTP 404
5. Cấu trúc dự án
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

6. Hướng dẫn chạy trên localhost
6.1. Khởi tạo dự án
npm.cmd init -y

6.2. Cài đặt Express
npm.cmd install express

6.3. Khởi động Web Server
node app.js

6.4. Truy cập website
Địa chỉ: http://localhost:3000

Kết quả Terminal:

Server đang chạy tại http://localhost:3000

7. Hình ảnh minh chứng trên localhost
7.1. Giao diện trang chủ
Trang chủ

7.2. Giao diện giới thiệu
Giới thiệu

7.3. Giao diện kỹ năng
Kỹ năng

7.4. Giao diện sở thích
Sở thích

7.5. Giao diện liên hệ
Liên hệ

7.6. Xử lý lỗi HTTP 404
Lỗi 404

7.7. Mã nguồn app.js
Code App

7.8. Mã nguồn style.css
Code CSS

8. Khảo sát dịch vụ hosting
Ba dịch vụ được lựa chọn để khảo sát:

Render – https://render.com
Koyeb – https://www.koyeb.com
Vercel – https://vercel.com
Cần kiểm tra điều kiện gói miễn phí, khả năng hỗ trợ Express và giới hạn triển khai của từng dịch vụ.

Dịch vụ lựa chọn: Chưa xác nhận.

9. Triển khai website lên hosting
Trạng thái: Chưa triển khai.

Các bước dự kiến:

Đưa mã nguồn ứng dụng lên GitHub.
Kết nối repository với dịch vụ hosting.
Cấu hình lệnh cài đặt và khởi động.
Triển khai ứng dụng.
Truy cập và kiểm tra website trực tuyến.
Link website online: Bổ sung sau khi triển khai thành công.

10. Kết quả thực hiện
Website đã chạy thành công trên localhost.

Các chức năng đã kiểm tra:

Hiển thị trang chủ.
Hiển thị trang giới thiệu.
Hiển thị kỹ năng lập trình.
Hiển thị sở thích cá nhân.
Hiển thị thông tin liên hệ.
Hiển thị trang lỗi HTTP 404.
Phần triển khai hosting sẽ được cập nhật sau.

11. Kết luận
Website giới thiệu cá nhân được xây dựng bằng Node.js và Express, có đầy đủ các Route theo yêu cầu.

Ứng dụng hoạt động trên localhost với giao diện HTML/CSS và menu điều hướng.
