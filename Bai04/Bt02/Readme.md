BÀI 4 – BT02: WEBSITE TRA CỨU SẢN PHẨM
1. Thông tin sinh viên
Họ và tên: Rah Lan Thiên
Mã sinh viên: CDCNTT18A30
Lớp: CD-CNT18A
Môn học: Lập trình Node.js
Bài tập: Bài 4 – Bt02
Tên ứng dụng: PRODUCT STORE
2. Giới thiệu ứng dụng
PRODUCT STORE là website tra cứu sản phẩm được xây dựng bằng Node.js, Express Framework, HTML5, CSS3 và JavaScript.

Ứng dụng sử dụng mảng dữ liệu gồm 12 sản phẩm công nghệ với các thông tin: mã sản phẩm, tên sản phẩm, giá và danh mục.

Website cung cấp các chức năng:

Hiển thị danh sách sản phẩm.
Xem chi tiết từng sản phẩm.
Tìm kiếm sản phẩm theo tên.
Lọc sản phẩm theo mức giá tối đa.
Xử lý trường hợp không tìm thấy sản phẩm.
Xử lý đường dẫn không tồn tại với HTTP 404.
Giao diện được thiết kế với tông màu xanh dương và trắng, có thanh điều hướng, thẻ sản phẩm và bố cục phù hợp với các kích thước màn hình.

3. Công nghệ sử dụng
Node.js
Express Framework
JavaScript
HTML5
CSS3
Visual Studio Code
Git và GitHub
Dữ liệu được lưu trong mảng JavaScript tại file products.js, không sử dụng cơ sở dữ liệu.

4. Các chức năng của ứng dụng
STT	Route	Chức năng
1	/	Hiển thị trang chủ
2	/products	Hiển thị danh sách 12 sản phẩm
3	/products/:id	Xem chi tiết theo mã sản phẩm
4	/search?name=Laptop	Tìm kiếm sản phẩm theo tên
5	/filter?maxPrice=2000000	Lọc sản phẩm theo giá tối đa
6	/products/SP999	Xử lý mã sản phẩm không tồn tại
7	/search?name=XYZ123	Xử lý tìm kiếm không có kết quả
8	/filter?maxPrice=-100	Kiểm tra dữ liệu giá không hợp lệ
9	/khongtontai	Hiển thị lỗi HTTP 404
4.1. Danh sách sản phẩm
Sử dụng dữ liệu từ products.js để hiển thị 12 sản phẩm.

Mỗi sản phẩm có:

Mã sản phẩm.
Tên sản phẩm.
Giá sản phẩm.
Danh mục.
Biểu tượng minh họa.
Mô tả sản phẩm.
4.2. Chi tiết sản phẩm
Sử dụng tham số :id trong Express để tìm sản phẩm tương ứng.

Ví dụ:

/products/SP001

Trang chi tiết hiển thị mã, tên, danh mục, mô tả và giá sản phẩm.

4.3. Tìm kiếm sản phẩm
Sử dụng tham số truy vấn name để tìm kiếm sản phẩm theo tên.

Ví dụ:

/search?name=Laptop

Kết quả dự kiến: 2 sản phẩm Laptop.

4.4. Lọc sản phẩm theo giá
Sử dụng tham số truy vấn maxPrice để lọc các sản phẩm có giá nhỏ hơn hoặc bằng giá tối đa.

Ví dụ:

/filter?maxPrice=2000000

Kết quả dự kiến: 7 sản phẩm có giá không quá 2.000.000 VNĐ.

4.5. Xử lý không tìm thấy
Khi mã sản phẩm không tồn tại, chương trình trả về HTTP 404 và hiển thị thông báo phù hợp.

Các đường dẫn không tồn tại cũng được xử lý bằng trang lỗi 404.

5. Cấu trúc thư mục dự án
Bt02/
├── app.js
├── products.js
├── package.json
├── package-lock.json
├── public/
│   └── style.css
├── images/
│   ├── 01_TrangChu.png
│   ├── 02_DanhSach.png
│   ├── 03_ChiTiet.png
│   ├── 04_TimKiem.png
│   ├── 05_LocGia.png
│   ├── 06_KhongTimThay.png
│   ├── 07_CodeApp.png
│   ├── 08_CodeCSS.png
│   ├── 09_CodeProducts.png
│   └── 10_HostingRender.png
└── Readme.md

Ghi chú:

app.js: Xử lý các Route và khởi động Express Server.
products.js: Chứa dữ liệu 12 sản phẩm.
public/style.css: Thiết kế giao diện website.
images/: Lưu ảnh minh chứng.
Readme.md: Hướng dẫn thực hiện và kết quả bài tập.
package.json: Khai báo dự án và các thư viện.
package-lock.json: Ghi nhận các phiên bản thư viện đã cài đặt.
Thư mục node_modules được tạo khi cài đặt thư viện, không cần đưa lên GitHub.

Ảnh 10_HostingRender.png sẽ được bổ sung sau khi triển khai website thành công lên Render.

6. Hướng dẫn chạy ứng dụng trên localhost
6.1. Yêu cầu môi trường
Máy tính cần cài đặt:

Node.js
npm
Visual Studio Code
Trình duyệt Google Chrome hoặc tương đương
6.2. Khởi tạo dự án Node.js
Mở Terminal tại thư mục Bt02, chạy:

npm.cmd init -y

Lệnh sẽ tạo file package.json.

6.3. Cài đặt Express
npm.cmd install express

Kết quả: Express được cài đặt và tạo thư mục node_modules.

Khi tải dự án từ GitHub về máy khác, chỉ cần chạy npm install để cài đặt các thư viện đã khai báo trong package.json.

6.4. Khởi động Web Server
node app.js

Kết quả Terminal:

Server đang chạy tại http://localhost:3000

6.5. Các đường dẫn kiểm thử
Trang chủ:

http://localhost:3000

Danh sách sản phẩm:

http://localhost:3000/products

Chi tiết sản phẩm SP001:

http://localhost:3000/products/SP001

Tìm kiếm Laptop:

http://localhost:3000/search?name=Laptop

Lọc giá tối đa 2 triệu đồng:

http://localhost:3000/filter?maxPrice=2000000

Sản phẩm không tồn tại:

http://localhost:3000/products/SP999

Đường dẫn không tồn tại:

http://localhost:3000/khongtontai

Lưu ý: Các đường dẫn localhost chỉ truy cập được khi máy tính đang chạy Web Server.

7. Hình ảnh minh chứng trên localhost
7.1. Giao diện trang chủ
Trang chủ PRODUCT STORE với menu điều hướng và thông tin ứng dụng.

Trang chủ

7.2. Danh sách 12 sản phẩm
Hiển thị các sản phẩm có mã, tên, danh mục, giá và nút xem chi tiết.

Danh sách 12 sản phẩm

7.3. Chi tiết sản phẩm
Hiển thị thông tin sản phẩm Laptop Dell Inspiron 15, mã SP001.

Chi tiết sản phẩm

7.4. Tìm kiếm sản phẩm theo tên
Nhập từ khóa Laptop, kết quả hiển thị 2 sản phẩm phù hợp.

Tìm kiếm Laptop

7.5. Lọc sản phẩm theo giá
Nhập mức giá tối đa 2.000.000 VNĐ, kết quả hiển thị 7 sản phẩm.

Lọc giá

7.6. Xử lý sản phẩm không tồn tại
Truy cập /products/SP999 để kiểm tra trường hợp không tìm thấy sản phẩm.

Không tìm thấy sản phẩm

7.7. Mã nguồn app.js
File app.js chứa các Route Express và các chức năng xử lý yêu cầu.

Code app.js

7.8. Mã nguồn CSS
File public/style.css chứa các quy tắc định dạng giao diện.

Code style.css

7.9. Mã nguồn dữ liệu sản phẩm
File products.js chứa 12 sản phẩm gồm mã, tên, giá, danh mục, biểu tượng và mô tả.

Dữ liệu được xuất bằng module.exports để sử dụng trong app.js.

Code products.js

8. Kết quả kiểm thử
STT	Chức năng	Kết quả
1	Khởi động Express Server	Thành công
2	Hiển thị 12 sản phẩm	Thành công
3	Xem chi tiết sản phẩm SP001	Thành công
4	Tìm kiếm Laptop	Hiển thị 2 sản phẩm
5	Lọc giá tối đa 2 triệu	Hiển thị 7 sản phẩm
6	Xử lý SP999 không tồn tại	Chưa xác nhận kết quả
7	Xử lý Route HTTP 404	Chưa xác nhận kết quả
8.1. Kết quả danh sách sản phẩm
Website đã hiển thị đầy đủ 12 sản phẩm từ SP001 đến SP012.

8.2. Kết quả tìm kiếm
Khi nhập từ khóa Laptop, website trả về:

Mã	Tên sản phẩm	Giá
SP001	Laptop Dell Inspiron 15	15.990.000 đ
SP002	Laptop ASUS Vivobook	13.490.000 đ
8.3. Kết quả lọc giá
Khi nhập 2000000, website trả về 7 sản phẩm có giá không quá 2.000.000 đ.

8.4. Kiểm tra xử lý lỗi
Ứng dụng đã được lập trình để xử lý mã sản phẩm không tồn tại và đường dẫn HTTP 404.

Cần kiểm tra trực tiếp trên localhost để xác nhận kết quả cuối cùng.

9. Triển khai website lên hosting miễn phí
9.1. Dịch vụ hosting lựa chọn
Render

Website: https://render.com

Render được lựa chọn để triển khai Web Service sử dụng Node.js và Express Framework.

9.2. Thông tin repository GitHub
Tài khoản: rahlanthien24-crypto
Repository: NodeJS-RahLanThien
Branch: main
Thư mục dự án: Bai04/Bt02
Link bài tập trên GitHub:

https://github.com/rahlanthien24-crypto/NodeJS-RahLanThien/tree/main/Bai04/Bt02

9.3. Hướng dẫn triển khai Render
Bước 1: Đưa các file mã nguồn và ảnh minh chứng lên GitHub tại thư mục Bai04/Bt02.

Bước 2: Truy cập https://dashboard.render.com và đăng nhập.

Bước 3: Chọn New → Web Service.

Bước 4: Kết nối tài khoản GitHub.

Bước 5: Chọn repository NodeJS-RahLanThien.

Bước 6: Cấu hình Web Service:

Mục	Giá trị
Name	product-store-bt02
Language	Node
Branch	main
Root Directory	Bai04/Bt02
Build Command	npm install
Start Command	node app.js
Instance Type	Free (nếu khả dụng)
Bước 7: Nhấn Deploy Web Service.

Bước 8: Kiểm tra trạng thái triển khai.

Khi xuất hiện trạng thái Deploy succeeded và Live, mở địa chỉ website được Render cung cấp.

Bước 9: Kiểm tra các chức năng trên website online.

Bước 10: Chụp ảnh minh chứng và bổ sung link website vào README.

9.4. Kết quả triển khai
Trạng thái: Chưa xác nhận triển khai Bt02 thành công.
Dịch vụ lựa chọn: Render.
Link website online: Bổ sung sau khi triển khai thành công.
9.5. Hình ảnh minh chứng triển khai Render
Ảnh chụp website PRODUCT STORE hoạt động trên tên miền Render.

Website PRODUCT STORE trên Render

Ảnh số 10 sẽ được bổ sung sau khi website hoạt động online.

10. Kết luận
Website PRODUCT STORE đã được xây dựng bằng Node.js và Express Framework, sử dụng HTML, CSS và JavaScript để thiết kế giao diện và xử lý dữ liệu.

Ứng dụng đáp ứng các chức năng chính:

Quản lý dữ liệu mẫu gồm 12 sản phẩm.
Hiển thị danh sách sản phẩm.
Hiển thị chi tiết sản phẩm theo mã.
Tìm kiếm sản phẩm theo tên.
Lọc sản phẩm theo giá.
Có xử lý trường hợp sản phẩm không tồn tại và đường dẫn HTTP 404.
Các chức năng danh sách, chi tiết, tìm kiếm và lọc giá đã được kiểm tra thành công trên localhost.

Phần triển khai lên Render và link website online sẽ được cập nhật sau khi hoàn thành.

Sinh viên thực hiện: Rah Lan Thiên
Mã sinh viên: CDCNTT18A30
Lớp: CD-CNT18A
