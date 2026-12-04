
# BÀI TẬP 05 – TÌM KIẾM, CẬP NHẬT VÀ SẮP XẾP MONGODB

## 1. Thông tin sinh viên

- Họ tên: Rah Lan Thiên
- Mã sinh viên: CDCNTT18A30
- Lớp: CD-CNT18A
- Môn học: Node.js
- Bài 3 – Bài tập 05

## 2. Mục tiêu bài tập

Sử dụng Node.js kết nối MongoDB và thực hiện:

- Tìm sinh viên có điểm từ 7 trở lên.
- Sắp xếp danh sách sinh viên theo điểm giảm dần.
- Cập nhật điểm sinh viên theo mã sinh viên.
- Hiển thị thông tin sau khi cập nhật.

## 3. Công nghệ sử dụng

- Node.js
- MongoDB
- MongoDB Node.js Driver
- Visual Studio Code

**Database:** `qlsinhvien`

**Collection:** `students`

## 4. Các lệnh thực hiện

### 4.1. Khởi tạo dự án

```bash
npm.cmd init -y
```

### 4.2. Cài đặt thư viện MongoDB

```bash
npm.cmd install mongodb
```

### 4.3. Chạy chương trình

```bash
node bai05.js
```

**Lưu ý:** Cần khởi động MongoDB trước khi chạy.

## 5. Kết quả thực hiện

### 5.1. Kết nối MongoDB

Kết nối MongoDB thành công.

### 5.2. Tìm kiếm sinh viên

Sử dụng `find()` và `$gte` để tìm sinh viên có điểm >= 7.

### 5.3. Sắp xếp giảm dần

Sử dụng `sort({ diem: -1 })`.

Kết quả trước khi cập nhật:

| Họ tên | Điểm |
|---|---|
| Trần Hoàng Nam | 9 |
| Rah Lan Thiên | 8.5 |
| Nguyễn Minh Anh | 7.5 |

### 5.4. Cập nhật điểm

Sử dụng `updateOne()` và `$set`.

- Mã sinh viên trong MongoDB: CD-CNTT18A30
- Họ tên: Rah Lan Thiên
- Điểm trước cập nhật: 8.5
- Điểm sau cập nhật: 9
- Số sinh viên được cập nhật: 1

## 6. Hình ảnh minh chứng

### 6.1. Code chương trình

![Code bai05.js](images/01_Code.png)

### 6.2. Kết nối MongoDB

![Kết nối MongoDB](images/02_KetNoi.png)

### 6.3. Tìm kiếm sinh viên

![Tìm kiếm sinh viên](images/03_TimKiem.png)

### 6.4. Sắp xếp điểm giảm dần

![Sắp xếp điểm](images/04_SapXep.png)

### 6.5. Cập nhật điểm

![Cập nhật điểm](images/05_CapNhat.png)

## 7. Kết luận

Chương trình đã thực hiện thành công các thao tác tìm kiếm, sắp xếp và cập nhật dữ liệu MongoDB bằng Node.js theo yêu cầu bài tập.

