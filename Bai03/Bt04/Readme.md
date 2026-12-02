# BÀI 4 – THÊM VÀ HIỂN THỊ DỮ LIỆU MONGODB

## 1. Thông tin sinh viên

- Họ và tên: Rah Lan Thiên
- Mã sinh viên: CD-CNTT18A30
- Lớp: CD-CNTT18A
- Môn học: Lập trình Node.js
- Bài 3: Module, File System và cơ sở dữ liệu

## 2. Mục tiêu bài thực hành

Sử dụng Node.js kết nối MongoDB, thêm dữ liệu
sinh viên và hiển thị danh sách sinh viên trên Terminal.

## 3. Nội dung thực hiện

- Kết nối MongoDB tại localhost:27017.
- Sử dụng database qlsinhvien.
- Sử dụng collection students.
- Thêm 3 sinh viên bằng insertMany().
- Mỗi sinh viên gồm masv, hoten, tuoi, diem.
- Sử dụng find() để hiển thị danh sách sinh viên.
- Kiểm tra trùng mã sinh viên trước khi thêm.
- Đóng kết nối sau khi hoàn thành.

## 4. Công nghệ sử dụng

- Node.js
- JavaScript
- MongoDB Community Server
- MongoDB Compass
- Visual Studio Code
- GitHub

## 5. Cấu trúc thư mục

```text
Bt04/
├── bai04.js
├── package.json
├── package-lock.json
├── Readme.md
└── images/
    ├── 01_Code.png
    ├── 02_CaiDatMongoDB.png
    ├── 03_KetNoiMongoDB.png
    ├── 04_ThemSinhVien.png
    ├── 05_DanhSachSinhVien.png
    ├── 06_MongoDBCompass.png
    └── 07_KetQua.png
```

## 6. Hướng dẫn chạy chương trình

### 6.1. Khởi tạo dự án Node.js

```bash
npm.cmd init -y
```

### 6.2. Cài đặt thư viện MongoDB

```bash
npm.cmd install mongodb
```

### 6.3. Kết nối MongoDB

Mở MongoDB Compass và kết nối:

```text
mongodb://localhost:27017
```

### 6.4. Chạy chương trình

```bash
node bai04.js
```

### 6.5. Kiểm tra dữ liệu

Mở MongoDB Compass và chọn:

- Database: qlsinhvien
- Collection: students

## 7. Danh sách sinh viên mẫu

| Mã sinh viên | Họ tên | Tuổi | Điểm |
|---|---|---|---|
| CD-CNTT18A30 | Rah Lan Thiên | 20 | 8.5 |
| CD-CNTT18A31 | Nguyễn Minh Anh | 19 | 7.5 |
| CD-CNTT18A32 | Trần Hoàng Nam | 20 | 9.0 |

## 8. Hình ảnh thực hành

### 8.1. Mã nguồn bai04.js

![MaNguon](images/01_Code.png)

### 8.2. Cài đặt thư viện MongoDB

![CaiDatMongoDB](images/02_CaiDatMongoDB.png)

### 8.3. Kết nối MongoDB thành công

![KetNoiMongoDB](images/03_KetNoiMongoDB.png)

### 8.4. Thêm thành công 3 sinh viên

![ThemSinhVien](images/04_ThemSinhVien.png)

### 8.5. Hiển thị danh sách sinh viên

![DanhSachSinhVien](images/05_DanhSachSinhVien.png)

### 8.6. Kiểm tra dữ liệu trong MongoDB Compass

![MongoDBCompass](images/06_MongoDBCompass.png)

### 8.7. Kết quả cuối cùng

![KetQua](images/07_KetQua.png)

## 9. Các hàm sử dụng

| Hàm | Chức năng |
|---|---|
| MongoClient() | Khởi tạo kết nối |
| connect() | Kết nối MongoDB |
| db() | Chọn database |
| collection() | Chọn collection |
| findOne() | Kiểm tra trùng sinh viên |
| insertMany() | Thêm nhiều sinh viên |
| find() | Truy vấn danh sách sinh viên |
| toArray() | Chuyển kết quả thành mảng |
| console.table() | Hiển thị dữ liệu dạng bảng |
| close() | Đóng kết nối |

## 10. Kết quả đạt được

- Kết nối MongoDB thành công.
- Thêm thành công 3 sinh viên.
- Hiển thị đầy đủ thông tin sinh viên trên Terminal.
- Dữ liệu được lưu trong MongoDB.
- Kiểm tra thành công bằng MongoDB Compass.
- Đóng kết nối sau khi hoàn thành.

## 11. Kết luận

Qua bài thực hành, sinh viên hiểu được cách
kết nối Node.js với MongoDB, thêm dữ liệu
bằng insertMany(), truy vấn bằng find()
và đóng kết nối sau khi hoàn thành.

Bài tập đáp ứng đầy đủ yêu cầu thực hành.
