# Vinoy - Premium Wine Landing Page

Dự án Landing Page bán rượu vang cao cấp, tối ưu chuyển đổi và trải nghiệm người dùng.

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS v4
- **Language**: TypeScript
- **Icons**: Lucide React
- **Font**: Playfair Display (Serif) & Inter (Sans-serif) via `next/font`

## Getting Started

1.  **Cài đặt dependencies**:
    ```bash
    npm install
    ```

2.  **Chạy server development**:
    ```bash
    npm run dev
    ```

3.  **Truy cập**:
    Mở [http://localhost:3000](http://localhost:3000) trên trình duyệt.

## Project Structure

- `src/app/globals.css`: Cấu hình Tailwind v4 theme, colors, animations.
- `src/app/layout.tsx`: Cấu hình font chữ, metadata SEO, Header global.
- `src/components/layout/Header.tsx`: Navigation bar với hiệu ứng glassmorphism.
- `src/components/sections/Hero.tsx`: Banner chính với CTA nổi bật.
- `src/app/page.tsx`: Trang chủ chứa các sections (Bestsellers, Story, Trust...).

## Design System

- **Colors**:
    - Primary: Wine Red (`#4A0404`)
    - Accent: Gold (`#D4AF37`)
    - Background: Rich Black (`#1C1C1C`)
    - Text: Off-white (`#F5F5F5`)

- **Typography**:
    - Headings: *Playfair Display* (Sang trọng, cổ điển)
    - Body: *Inter* (Hiện đại, dễ đọc)
