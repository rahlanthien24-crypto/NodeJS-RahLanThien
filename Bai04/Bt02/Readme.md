
# BÀI 4 – BT02: WEBSITE TRA CỨU SẢN PHẨM

## 1. Thông tin sinh viên

- **Họ và tên:** Rah Lan Thiên
- **Mã sinh viên:** CDCNTT18A30
- **Lớp:** CD-CNT18A
- **Môn học:** Lập trình Node.js
- **Bài tập:** Bài 4 – Bt02
- **Tên ứng dụng:** PRODUCT STORE

## 2. Giới thiệu ứng dụng

**PRODUCT STORE** là website tra cứu sản phẩm được xây dựng bằng Node.js, Express Framework, HTML5, CSS3 và JavaScript.

Ứng dụng sử dụng mảng dữ liệu gồm 12 sản phẩm công nghệ. Mỗi sản phẩm có mã, tên, giá, danh mục, biểu tượng và mô tả.

### Các chức năng chính

- Hiển thị danh sách 12 sản phẩm.
- Xem thông tin chi tiết của từng sản phẩm.
- Tìm kiếm sản phẩm theo tên.
- Lọc sản phẩm theo giá tối đa.
- Xử lý trường hợp không tìm thấy sản phẩm.
- Xử lý đường dẫn không tồn tại (HTTP 404).

Website sử dụng giao diện màu xanh dương và trắng, có menu điều hướng, các thẻ sản phẩm và bố cục responsive.

## 3. Công nghệ sử dụng

- Node.js
- Express Framework
- JavaScript
- HTML5
- CSS3
- Visual Studio Code
- Git và GitHub

**Dữ liệu:** Sử dụng mảng JavaScript trong file `products.js`, không sử dụng cơ sở dữ liệu.

## 4. Các chức năng của ứng dụng

| STT | Route | Chức năng |
|---|---|---|
| 1 | `/` | Hiển thị trang chủ |
| 2 | `/products` | Hiển thị danh sách 12 sản phẩm |
| 3 | `/products/:id` | Xem chi tiết sản phẩm |
| 4 | `/search?name=Laptop` | Tìm kiếm theo tên sản phẩm |
| 5 | `/filter?maxPrice=2000000` | Lọc sản phẩm theo giá |
| 6 | `/products/SP999` | Xử lý sản phẩm không tồn tại |
| 7 | `/search?name=XYZ123` | Xử lý tìm kiếm không có kết quả |
| 8 | `/filter?maxPrice=-100` | Kiểm tra giá không hợp lệ |
| 9 | `/khongtontai` | Hiển thị lỗi HTTP 404 |

### 4.1. Hiển thị danh sách sản phẩm

Trang `/products` hiển thị 12 sản phẩm từ `SP001` đến `SP012`.

Mỗi sản phẩm có mã, tên, giá, danh mục và nút xem chi tiết.

### 4.2. Xem chi tiết sản phẩm

Sử dụng Route `/products/:id` để tìm sản phẩm theo mã.

**Ví dụ:** `/products/SP001`

Thông tin hiển thị gồm:

- Mã sản phẩm.
- Tên sản phẩm.
- Giá sản phẩm.
- Danh mục.
- Mô tả sản phẩm.

### 4.3. Tìm kiếm theo tên

Sử dụng tham số `name` để tìm kiếm sản phẩm.

**Ví dụ:** `/search?name=Laptop`

**Kết quả:** Tìm thấy 2 sản phẩm Laptop.

### 4.4. Lọc sản phẩm theo giá

Sử dụng tham số `maxPrice` để lọc sản phẩm có giá nhỏ hơn hoặc bằng giá tối đa.

**Ví dụ:** `/filter?maxPrice=2000000`

**Kết quả:** Hiển thị 7 sản phẩm có giá không quá 2.000.000 VNĐ.

### 4.5. Xử lý lỗi

Khi truy cập mã sản phẩm không tồn tại, ứng dụng trả về HTTP 404 và thông báo phù hợp.

Khi truy cập đường dẫn không tồn tại, ứng dụng hiển thị trang lỗi 404.

## 5. Cấu trúc thư mục dự án

```text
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
```

### Giải thích các file

| File / Thư mục | Chức năng |
|---|---|
| `app.js` | Tạo Express Server và xử lý các Route |
| `products.js` | Chứa dữ liệu 12 sản phẩm |
| `public/style.css` | Thiết kế giao diện website |
| `package.json` | Khai báo thư viện của dự án |
| `package-lock.json` | Lưu thông tin phiên bản thư viện |
| `images/` | Chứa ảnh minh chứng |
| `Readme.md` | Mô tả bài tập và hướng dẫn chạy |

**Lưu ý:** Không cần tải thư mục `node_modules` lên GitHub.

Ảnh `10_HostingRender.png` sẽ được bổ sung sau khi triển khai Bt02 thành công lên Render.

## 6. Hướng dẫn chạy trên localhost

### 6.1. Yêu cầu môi trường

- Node.js
- npm
- Visual Studio Code
- Google Chrome hoặc trình duyệt tương đương

### 6.2. Khởi tạo dự án

Mở Terminal tại thư mục `Bt02`.

Chạy lệnh:

```bash
npm.cmd init -y
```

### 6.3. Cài đặt Express

```bash
npm.cmd install express
```

### 6.4. Khởi động ứng dụng

```bash
node app.js
```

**Kết quả Terminal:**

```text
Server đang chạy tại http://localhost:3000
```

### 6.5. Các đường dẫn kiểm thử

**Trang chủ:**

http://localhost:3000

**Danh sách 12 sản phẩm:**

http://localhost:3000/products

**Chi tiết sản phẩm SP001:**

http://localhost:3000/products/SP001

**Tìm kiếm Laptop:**

http://localhost:3000/search?name=Laptop

**Lọc giá tối đa 2 triệu:**

http://localhost:3000/filter?maxPrice=2000000

**Sản phẩm không tồn tại:**

http://localhost:3000/products/SP999

**Trang lỗi HTTP 404:**

http://localhost:3000/khongtontai

**Lưu ý:** Các đường dẫn localhost chỉ truy cập được khi Web Server đang chạy trên máy tính.

## 7. Hình ảnh minh chứng trên localhost

### 7.1. Giao diện trang chủ

Trang chủ PRODUCT STORE với menu điều hướng và thông tin ứng dụng.

![Trang chủ PRODUCT STORE](images/01_TrangChu.png)

### 7.2. Danh sách 12 sản phẩm

Hiển thị danh sách 12 sản phẩm, mỗi sản phẩm có mã, tên, danh mục, giá và nút xem chi tiết.

![Danh sách 12 sản phẩm](images/02_DanhSach.png)

### 7.3. Chi tiết sản phẩm

Trang chi tiết sản phẩm Laptop Dell Inspiron 15, mã SP001.

![Chi tiết sản phẩm SP001](images/03_ChiTiet.png)

### 7.4. Tìm kiếm sản phẩm

Tìm kiếm từ khóa Laptop và hiển thị 2 sản phẩm phù hợp.

![Tìm kiếm sản phẩm Laptop](images/04_TimKiem.png)

### 7.5. Lọc sản phẩm theo giá

Lọc sản phẩm có giá không quá 2.000.000 VNĐ, kết quả hiển thị 7 sản phẩm.

![Lọc giá tối đa 2 triệu](images/05_LocGia.png)

### 7.6. Xử lý sản phẩm không tồn tại

Kiểm tra mã sản phẩm SP999 không tồn tại trong hệ thống.

![Không tìm thấy sản phẩm](images/06_KhongTimThay.png)

### 7.7. Mã nguồn app.js

File `app.js` chứa Express Server và các Route xử lý chức năng.

![Mã nguồn app.js](images/07_CodeApp.png)

### 7.8. Mã nguồn CSS

File `public/style.css` dùng để thiết kế giao diện website.

![Mã nguồn CSS](images/08_CodeCSS.png)

### 7.9. Mã nguồn products.js

File `products.js` chứa dữ liệu 12 sản phẩm gồm mã, tên, giá, danh mục, biểu tượng và mô tả.

Sử dụng `module.exports` để xuất dữ liệu.

![Mã nguồn products.js](images/09_CodeProducts.png)

## 8. Kết quả kiểm thử

| STT | Chức năng | Kết quả |
|---|---|---|
| 1 | Khởi động Express Server | Thành công |
| 2 | Hiển thị 12 sản phẩm | Thành công |
| 3 | Xem chi tiết SP001 | Thành công |
| 4 | Tìm kiếm Laptop | Thành công – 2 sản phẩm |
| 5 | Lọc giá tối đa 2 triệu | Thành công – 7 sản phẩm |
| 6 | Xử lý sản phẩm SP999 | Chưa xác nhận trực tiếp |
| 7 | Xử lý đường dẫn HTTP 404 | Thành công |

### 8.1. Kết quả danh sách sản phẩm

Website hiển thị đầy đủ 12 sản phẩm từ SP001 đến SP012.

### 8.2. Kết quả tìm kiếm

Khi tìm kiếm từ khóa `Laptop`, website trả về:

| Mã sản phẩm | Tên sản phẩm | Giá |
|---|---|---|
| SP001 | Laptop Dell Inspiron 15 | 15.990.000 đ |
| SP002 | Laptop ASUS Vivobook | 13.490.000 đ |

### 8.3. Kết quả lọc giá

Khi nhập giá tối đa `2000000`, website hiển thị 7 sản phẩm phù hợp.

### 8.4. Kết quả kiểm tra HTTP 404

Đã kiểm tra đường dẫn:

`http://localhost:3000/khongtontai`

Website hiển thị:

- Mã lỗi 404.
- Thông báo "Không tìm thấy trang".
- Nút "Quay về trang chủ".
- Giao diện CSS hoạt động bình thường.

**Kết quả: Thành công.**

## 9. Triển khai website lên hosting miễn phí

### 9.1. Dịch vụ hosting lựa chọn

**Render**

Website: https://render.com

Render được lựa chọn để triển khai website sử dụng Node.js và Express Framework.

### 9.2. Thông tin GitHub

- **Tài khoản:** rahlanthien24-crypto
- **Repository:** NodeJS-RahLanThien
- **Branch:** main
- **Thư mục:** Bai04/Bt02

**Link mã nguồn:**

https://github.com/rahlanthien24-crypto/NodeJS-RahLanThien/tree/main/Bai04/Bt02

### 9.3. Hướng dẫn triển khai Render

**Bước 1:** Đưa mã nguồn và ảnh minh chứng lên GitHub.

**Bước 2:** Đăng nhập tại https://dashboard.render.com

**Bước 3:** Chọn `New` → `Web Service`.

**Bước 4:** Kết nối GitHub và chọn repository `NodeJS-RahLanThien`.

**Bước 5:** Cấu hình Web Service:

| Mục | Giá trị |
|---|---|
| Name | product-store-bt02 |
| Language | Node |
| Branch | main |
| Root Directory | Bai04/Bt02 |
| Build Command | npm install |
| Start Command | node app.js |
| Instance Type | Free (nếu khả dụng) |

**Bước 6:** Nhấn `Deploy Web Service`.

**Bước 7:** Kiểm tra trạng thái triển khai.

**Bước 8:** Khi trạng thái hiển thị `Live`, mở link website online do Render cung cấp.

**Bước 9:** Kiểm tra danh sách, chi tiết, tìm kiếm và lọc giá trên website online.

**Bước 10:** Chụp ảnh minh chứng và bổ sung link vào README.

### 9.4. Kết quả triển khai

- **Dịch vụ hosting:** Render
- **Trạng thái:** Chưa xác nhận Bt02 triển khai thành công.
- **Link website online:** Bổ sung sau khi triển khai.

### 9.5. Hình ảnh minh chứng Render

Sau khi triển khai thành công, lưu ảnh với tên:

`10_HostingRender.png`

Ảnh được đặt trong thư mục `images`.

Đường dẫn ảnh sẽ sử dụng:

`![Website PRODUCT STORE trên Render](images/10_HostingRender.png)`

## 10. Kết luận

Website **PRODUCT STORE** đã được xây dựng bằng Node.js, Express Framework, HTML5, CSS3 và JavaScript.

Ứng dụng có 12 sản phẩm với các chức năng:

- Hiển thị danh sách sản phẩm.
- Xem chi tiết sản phẩm theo mã.
- Tìm kiếm sản phẩm theo tên.
- Lọc sản phẩm theo giá.
- Xử lý sản phẩm không tồn tại.
- Xử lý đường dẫn HTTP 404.

Các chức năng chính đã được kiểm tra thành công trên localhost. Trang lỗi HTTP 404 đã hiển thị đúng.

Phần triển khai Render và link website online sẽ được cập nhật sau khi hoàn thành.

---

**Sinh viên thực hiện:** Rah Lan Thiên  
**Mã sinh viên:** CDCNTT18A30  
**Lớp:** CD-CNT18A
