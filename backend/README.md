# Backend - Wine Landing Page

Backend đơn giản cho landing page bán rượu vang.

## Công nghệ
- Node.js + Express
- TypeScript
- Prisma ORM
- SQLite
- Swagger API Docs

## Cài đặt

1.  Cài đặt dependencies:
    ```bash
    cd backend
    npm install
    ```

2.  Cấu hình Database:
    Đã cấu hình sẵn SQLite tại `./dev.db`.
    Chạy migration:
    ```bash
    npx prisma migrate dev --name init
    ```

3.  Chạy server (Development):
    ```bash
    npm run dev
    ```
    Server sẽ chạy tại `http://localhost:4000`.

4.  Xem tài liệu API (Swagger):
    Truy cập: `http://localhost:4000/api-docs`

## Authentication

API `GET /api/orders` được bảo vệ. Cần gửi kèm header:
`x-admin-token: admin-secret-123`

(Token mặc định là `admin-secret-123`, có thể thay đổi trong file `.env`)

## API Endpoints

-   `POST /api/orders`: Tạo đơn hàng mới
-   `GET /api/orders`: Xem danh sách đơn hàng (Cần Admin Token)
-   `GET /api/orders/:id`: Xem chi tiết đơn hàng

## Build Production

```bash
npm run build
npm start
```
