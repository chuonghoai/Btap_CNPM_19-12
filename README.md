# Backend API - Trung tâm Đào tạo Tin học (CNPM_19-12)

Backend REST API xây dựng bằng **NestJS** + **MongoDB (Mongoose)** theo yêu cầu bài tập `BTTRIENKHAIWEB.pdf`.

## 1. Cấu trúc dữ liệu (MongoDB)

- **Database**: `CNPM_19-12`
- **URI mặc định**: `mongodb://127.0.0.1:27017/CNPM_19-12`

### Collection `centers`
| Thuộc tính | Kiểu | Mô tả |
| :--- | :--- | :--- |
| `name` | `String` | Tên trung tâm |
| `address` | `String` | Địa chỉ trung tâm |
| `phone` | `String` | Số điện thoại liên hệ |
| `email` | `String` | Email liên hệ |

### Collection `courses`
| Thuộc tính | Kiểu | Mô tả |
| :--- | :--- | :--- |
| `id` | `Number` | Mã khóa học (unique) |
| `courseName` | `String` | Tên khóa học |
| `duration` | `Number` | Thời lượng (giờ) |
| `tuition` | `Number` | Học phí |
| `description` | `String` | Mô tả khóa học |
| `status` | `Boolean` | Trạng thái mở lớp (`true`: đang mở, `false`: đã đóng) |

Khi khởi động lần đầu với database trống, hệ thống tự động seed 1 bản ghi trung tâm và 8 khóa học mẫu (gồm 6 khóa đang mở, 2 khóa đã đóng, trong đó có 2 khóa chứa từ khóa `React`).

## 2. Danh sách API Endpoint

| Chức năng | Method | Endpoint | Mô tả |
| :--- | :--- | :--- | :--- |
| Kiểm tra Server | `GET` | `/health` | Trả về trạng thái server, database và kết nối MongoDB |
| Thông tin trung tâm | `GET` | `/api/center` | Trả về tên, địa chỉ, số điện thoại, email |
| Cập nhật trung tâm | `PUT` | `/api/center` | Cập nhật thông tin trung tâm |
| Danh sách khóa học | `GET` | `/api/courses` | Lấy toàn bộ khóa học |
| Lọc khóa học đang mở | `GET` | `/api/courses?status=true` | Lọc theo trạng thái (`status=true/false/open/closed/1/0`, `open=true`, `isOpen=true`) |
| Tìm kiếm theo tên | `GET` | `/api/courses/search?name=React` | Tìm kiếm không phân biệt hoa/thường theo `courseName` (hỗ trợ kèm `&status=true`) |
| Chi tiết khóa học | `GET` | `/api/courses/:id` | Tra cứu theo mã `id` (số) hoặc Mongo `_id` |
| Thêm khóa học | `POST` | `/api/courses` | Tạo mới khóa học (tự tăng `id` nếu không truyền) |
| Cập nhật khóa học | `PUT` / `PATCH` | `/api/courses/:id` | Cập nhật thông tin khóa học |
| Xóa khóa học | `DELETE` | `/api/courses/:id` | Xóa khóa học theo `id` hoặc `_id` |

## 3. Cài đặt & chạy local

```bash
cd Btap_19-12/backend
npm install
npm run build
npm run start:dev
```

File cấu hình môi trường `.env`:
```env
PORT=3000
MONGO_URI=mongodb://127.0.0.1:27017/CNPM_19-12
```

## 4. Kiểm thử bằng Postman

Import file `CNPM_19-12.postman_collection.json` vào Postman. Biến môi trường mặc định:
- `baseUrl`: `http://localhost:3000` (đổi sang URL Render khi kiểm thử trên Internet).

## 5. Triển khai lên Render

1. Đẩy mã nguồn `Btap_19-12/backend` lên GitHub.
2. Tạo MongoDB cluster miễn phí trên **MongoDB Atlas** và lấy chuỗi kết nối `MONGO_URI` (ví dụ: `mongodb+srv://<user>:<password>@<cluster>.mongodb.net/CNPM_19-12`).
3. Trên **Render**, tạo **New Web Service** kết nối repo GitHub:
   - **Root Directory**: `Btap_19-12/backend` (nếu repo chứa cả thư mục môn học)
   - **Build Command**: `npm install && npm run build`
   - **Start Command**: `npm run start:prod`
4. Cấu hình **Environment Variables** trên Render:
   - `MONGO_URI`: chuỗi kết nối MongoDB Atlas (database `CNPM_19-12`)
   - `PORT`: Render tự động cấp (ứng dụng đã bind `0.0.0.0` và đọc `process.env.PORT`)
5. Kiểm tra các endpoint bằng URL public từ Render (`/health`, `/api/center`, `/api/courses`, `/api/courses/search?name=React`, `/api/courses/1`).
