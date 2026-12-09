# BÀI 5 – XÂY DỰNG RESTFUL API QUẢN LÝ CÔNG VIỆC CÁ NHÂN

## 1. Thông tin sinh viên

- **Họ và tên:** Rah Lan Thiên
- **Lớp:** CD-CNT18A
- **Bài học:** Bài 5 – Xây dựng ứng dụng web hướng máy chủ
- **Tên dự án:** THIÊN TASK API
- **Thư mục nộp:** `NodeJS/Bai05/QuanlyCV`

## 2. Giới thiệu ứng dụng

THIÊN TASK API là hệ thống RESTful API quản lý các công việc cá nhân, được xây dựng bằng Node.js, Express và MongoDB.

Ứng dụng cho phép thêm, xem, cập nhật, xóa và lọc công việc theo trạng thái hoặc mức độ ưu tiên.

Mỗi công việc bao gồm:

- Tiêu đề (`title`)
- Mô tả (`description`)
- Thời hạn (`dueDate`)
- Mức độ ưu tiên (`priority`)
- Trạng thái (`status`)

## 3. Công nghệ sử dụng

| Công nghệ | Chức năng |
|---|---|
| Node.js | Môi trường chạy JavaScript |
| Express | Xây dựng RESTful API |
| MongoDB | Lưu trữ dữ liệu công việc |
| Mongoose | Kết nối và quản lý dữ liệu MongoDB |
| dotenv | Quản lý biến môi trường |
| cors | Hỗ trợ kết nối từ các ứng dụng khác |
| Nodemon | Tự động khởi động lại server khi sửa code |
| Postman | Kiểm thử API |
| Render | Triển khai ứng dụng trực tuyến |
| MongoDB Atlas | Cơ sở dữ liệu MongoDB trên đám mây |

## 4. Cấu trúc thư mục

```text
QuanlyCV/
├── config/
│   └── db.js
├── controllers/
│   └── taskController.js
├── evidence/
│   ├── 01_GET_DanhSach.png
│   ├── 02_POST_ThemCongViec.png
│   ├── 03_GET_ChiTietCongViec.png
│   ├── 04_PUT_CapNhatCongViec.png
│   ├── 05_DELETE_XoaCongViec.png
│   ├── 06_GET_LocHoanThanh.png
│   ├── 07_GET_LocUuTienCao.png
│   ├── 08_POST_DuLieuKhongHopLe.png
│   ├── 09_GET_KhongTimThay.png
│   ├── 10_Server_MongoDB.png
│   ├── 11_Render_Deploy.png
│   └── 12_Render_API.png
├── middleware/
│   └── errorHandler.js
├── models/
│   └── Task.js
├── routes/
│   └── taskRoutes.js
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── server.js
└── Readme.md
```

## 5. Hướng dẫn cài đặt và chạy trên localhost

**Bước 1: Cài đặt Node.js và mở thư mục dự án trong VS Code.**

**Bước 2: Khởi tạo dự án và cài đặt thư viện.**

```bash
npm init -y
npm install express mongoose dotenv cors
npm install --save-dev nodemon
```

**Bước 3: Cấu hình cơ sở dữ liệu MongoDB.**

Tạo file `.env` trong thư mục dự án với nội dung ví dụ:

```env
PORT=3000
MONGO_URI=mongodb://127.0.0.1:27017/quanlycv
```

Có thể thay `MONGO_URI` bằng chuỗi kết nối MongoDB Atlas hợp lệ.

**Bước 4: Khởi động server.**

```bash
npm run dev
```

**Bước 5: Mở API trên trình duyệt hoặc Postman.**

- Trang chủ: http://localhost:3000
- Danh sách công việc: http://localhost:3000/api/tasks

Khi kết nối thành công, Terminal hiển thị:

```text
MongoDB connected successfully
THIEN TASK API ONLINE
```

## 6. Danh sách RESTful API

| Phương thức | Endpoint | Chức năng | HTTP |
|---|---|---|---|
| GET | `/api/tasks` | Lấy danh sách công việc | 200 |
| GET | `/api/tasks/:id` | Xem chi tiết công việc | 200 |
| POST | `/api/tasks` | Thêm công việc mới | 201 |
| PUT | `/api/tasks/:id` | Cập nhật công việc | 200 |
| DELETE | `/api/tasks/:id` | Xóa công việc | 200 |
| GET | `/api/tasks?status=completed` | Lọc công việc đã hoàn thành | 200 |
| GET | `/api/tasks?priority=high` | Lọc công việc ưu tiên cao | 200 |

Ứng dụng sử dụng các mã trạng thái HTTP:

- **200 OK:** Yêu cầu thành công.
- **201 Created:** Thêm công việc thành công.
- **400 Bad Request:** Dữ liệu hoặc ID không hợp lệ.
- **404 Not Found:** Không tìm thấy công việc hoặc đường dẫn.
- **500 Internal Server Error:** Lỗi máy chủ ngoài dự kiến.

## 7. Ví dụ dữ liệu JSON

### POST – Thêm công việc

**Endpoint:** `POST /api/tasks`

```json
{
  "title": "Hoan thanh bai tap NodeJS",
  "description": "Xay dung RESTful API quan ly cong viec",
  "dueDate": "2026-12-20",
  "priority": "high",
  "status": "pending"
}
```

Dữ liệu được kiểm tra trước khi lưu vào MongoDB.

Các mức độ ưu tiên:

- `low` – Thấp
- `medium` – Trung bình
- `high` – Cao

Các trạng thái:

- `pending` – Chưa thực hiện
- `in_progress` – Đang thực hiện
- `completed` – Hoàn thành

## 8. Hình ảnh minh chứng kiểm thử

### Ảnh 01 – GET danh sách công việc

Kiểm thử `GET /api/tasks`, trả về JSON và mã HTTP 200 OK.

![GET danh sách](evidence/01_GET_DanhSach.png)

### Ảnh 02 – POST thêm công việc

Gửi dữ liệu JSON bằng Postman, thêm thành công với mã HTTP 201 Created.

![POST thêm công việc](evidence/02_POST_ThemCongViec.png)

### Ảnh 03 – GET chi tiết công việc

Truy vấn công việc bằng MongoDB ObjectId và hiển thị dữ liệu chi tiết.

![GET chi tiết](evidence/03_GET_ChiTietCongViec.png)

### Ảnh 04 – PUT cập nhật công việc

Cập nhật tiêu đề, mô tả, mức độ ưu tiên và trạng thái công việc.

![PUT cập nhật](evidence/04_PUT_CapNhatCongViec.png)

### Ảnh 05 – DELETE xóa công việc

Xóa công việc dựa trên ID, trả về kết quả thành công.

![DELETE xóa công việc](evidence/05_DELETE_XoaCongViec.png)

### Ảnh 06 – Lọc công việc đã hoàn thành

Kiểm thử endpoint:

`GET /api/tasks?status=completed`

![Lọc hoàn thành](evidence/06_GET_LocHoanThanh.png)

### Ảnh 07 – Lọc công việc ưu tiên cao

Kiểm thử endpoint:

`GET /api/tasks?priority=high`

![Lọc ưu tiên cao](evidence/07_GET_LocUuTienCao.png)

### Ảnh 08 – Kiểm tra dữ liệu không hợp lệ

Kiểm thử POST với dữ liệu không đáp ứng điều kiện kiểm tra, hệ thống trả về HTTP 400 Bad Request.

![Dữ liệu không hợp lệ](evidence/08_POST_DuLieuKhongHopLe.png)

### Ảnh 09 – Kiểm tra công việc không tồn tại

Truy vấn ID không tồn tại, hệ thống trả về HTTP 404 Not Found.

![Không tìm thấy công việc](evidence/09_GET_KhongTimThay.png)

### Ảnh 10 – Server kết nối MongoDB trên localhost

Terminal hiển thị kết nối MongoDB thành công và máy chủ THIÊN TASK API đang hoạt động.

![Server MongoDB](evidence/10_Server_MongoDB.png)

## 9. Triển khai ứng dụng trên free hosting Render

### Các bước thực hiện

**Bước 1:** Đưa mã nguồn dự án lên GitHub.

**Bước 2:** Tạo MongoDB Atlas Cluster0 miễn phí.

**Bước 3:** Tạo tài khoản cơ sở dữ liệu và cấu hình IP Access List để dịch vụ Render có thể kết nối MongoDB.

**Bước 4:** Mở Render Dashboard và tạo Web Service kết nối với GitHub.

**Bước 5:** Cấu hình dịch vụ:

| Thuộc tính | Giá trị |
|---|---|
| Runtime | Node.js |
| Branch | main |
| Root Directory | `Bai05/QuanlyCV` |
| Build Command | `npm install` |
| Start Command | `npm start` |
| Environment Variable | `MONGO_URI` |

**Bước 6:** Nhập chuỗi kết nối MongoDB Atlas trong phần Environment trên Render.

**Bước 7:** Triển khai và kiểm tra Logs.

Kết quả triển khai:

```text
MongoDB connected successfully
THIEN TASK API ONLINE
Your service is live
```

### Ảnh 11 – Triển khai Render thành công

Render hiển thị trạng thái `Deploy succeeded | Live`.

![Render Deploy](evidence/11_Render_Deploy.png)

### Ảnh 12 – API hoạt động trên Render

Kiểm tra endpoint `/api/tasks` bằng đường link đã triển khai.

![Render API](evidence/12_Render_API.png)

## 10. Đường link ứng dụng

**Link trang chủ Render:**

https://nodejs-rahlanthien-1.onrender.com/

**Link RESTful API quản lý công việc:**

https://nodejs-rahlanthien-1.onrender.com/api/tasks

**Link mã nguồn GitHub:**

https://github.com/rahlanthien24-crypto/NodeJS-RahLanThien/tree/main/Bai05/QuanlyCV

## 11. Kết quả đạt được

- Xây dựng RESTful API với Node.js và Express.
- Tổ chức mã nguồn theo Models, Controllers và Routes.
- Sử dụng MongoDB để lưu trữ công việc.
- Hỗ trợ thêm, xem, sửa, xóa và lọc công việc.
- Kiểm tra tính hợp lệ của dữ liệu đầu vào.
- Trả dữ liệu dưới định dạng JSON.
- Xử lý các mã trạng thái HTTP phù hợp.
- Kiểm thử các API bằng Postman.
- Chạy ứng dụng trên localhost.
- Triển khai ứng dụng thành công trên Render.

## 12. Kết luận

Thông qua bài thực hành, em đã xây dựng được hệ thống RESTful API quản lý công việc cá nhân bằng Node.js, Express và MongoDB.

Em đã thực hành các thao tác CRUD, tổ chức mã nguồn, kiểm tra dữ liệu, xử lý lỗi, kiểm thử bằng Postman và triển khai ứng dụng lên Render.

Ứng dụng có thể truy cập thông qua đường link trực tuyến và tiếp tục được mở rộng trong tương lai.

---

**Sinh viên thực hiện: Rah Lan Thiên**

**Bài 5 – Xây dựng ứng dụng web hướng máy chủ**
