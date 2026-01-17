# SEO & Performance Review Report

## 1. SEO On-page

### Status: ✅ Good Start
- **Metadata**: Title and Description are correctly configured in `src/app/layout.tsx`.
- **Open Graph**: OG tags for sharing on social media (Facebook, Zalo) are present.
- **Language**: `html lang="vi"` is correctly set.

### Recommendations:
- [ ] Add `keywords` to metadata.
- [ ] Add `robots: "index, follow"` to explicitly allow indexing.
- [ ] Add `alternates` (canonical URL) to avoid duplicate content issues.

## 2. Heading Structure (H1-H6)

### Status: ✅ Sound Hierarchy
- **H1**: Present in Hero section ("Tuyệt Tác Nâng Tầm Vị Giác"). **Correct usage (only one H1).**
- **H2**: Used for major sections ("Được Giới Sành Vang Săn Đón", "Hành Trình...", "Quà Tặng Doanh Nghiệp"). **Correct.**
- **H3**: Used for product names ("Chateau Dalat Signature"). **Correct.**
- **H4**: Used in Footer ("Sản Phẩm", "Hỗ Trợ"...). **Correct.**

### Recommendations:
- Maintain this hierarchy as content expands. do not skip levels (e.g. going from H2 to H4).

## 3. Performance (Core Web Vitals)

### Status: ⚠️ Needs Optimization
- **Images**: Currently using placeholders or text instead of `next/image` in some spots.
    - *Risk*: High LCP (Largest Contentful Paint) if heavy images are loaded without optimization.
    - *Risk*: CLS (Cumulative Layout Shift) if dimensions aren't specified.
- **Fonts**: Using `next/font/google` is **excellent**. It automatically optimizes and serves fonts locally (no external requests to Google Fonts).

### Recommendations:
- [ ] **Critical**: Replace all `div` image placeholders with `next/image` components.
- [ ] Add `priority` prop to the Hero background image/video to improve LCP.
- [ ] Use `sizes` prop on `next/image` for responsive image sizing.

## 4. Accessibility (A11y)

### Status: ⚠️ Improvements Needed
- **Color Contrast**:
    - Gold text on White background (or vice versa) can sometimes have low contrast.
    - *Check*: Text `#D4AF37` on `#1C1C1C` is ~5.6:1 (Pass AA).
    - *Check*: Text `#F5F5F5` on `#4A0404` is ~11:1 (Pass AAA).
    - *Warning*: Use of `text-white/40` or `text-white/20` might be too faint.
- **Alt Text**: Image placeholders currently have text content, but real images must have descriptive `alt` attributes.
- **Focus States**: Tailwind's default focus ring is good, but custom buttons like "KHÁM PHÁ NGAY" need to ensure outline is visible when tabbed.

### Recommendations:
- [ ] Ensure `aria-label` is added to icon-only buttons (Search, User, Cart icons in Header).
- [ ] Audit low-opacity text colors to ensure they meet 4.5:1 ratio for body text.

---

## Action Plan
1.  **Fix SEO**: Add Canonical & Robots tags.
2.  **Fix Accessibility**: Add `aria-label` to Header buttons.
3.  **Fix Performance**: Note to developer to strictly use `next/image`.
