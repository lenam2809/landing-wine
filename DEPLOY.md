# Hướng Dẫn Deploy với Docker

## Yêu cầu
- Docker installed
- Docker Compose installed

## Các Bước Triển Khai

1.  **Build Image:**
    ```bash
    docker-compose build
    ```

2.  **Khởi chạy Container:**
    ```bash
    docker-compose up -d
    ```
    `-d` để chạy ngầm (detached mode).

3.  **Kiểm tra:**
    Truy cập [http://localhost:3000](http://localhost:3000).

4.  **Dừng Container:**
    ```bash
    docker-compose down
    ```

5.  **Xem Logs:**
    ```bash
    docker-compose logs -f
    ```

## Lưu ý Production
- Đảm bảo `next.config.ts` có dòng `output: "standalone"`.
- Nếu có biến môi trường (API Key, Database URL), tạo file `.env` và thêm vào `docker-compose.yml`:
    ```yaml
    env_file:
      - .env
    ```
