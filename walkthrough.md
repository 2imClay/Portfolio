# 🚀 Hoàn Thành Web Portfolio Cá Nhân

Dự án Portfolio của bạn đã được khởi tạo và xây dựng thành công. Dưới đây là tổng kết chi tiết về những thành phần đã hoàn thành.

## 📁 Cấu Trúc Dự Án

- **Core Tech**: `ReactJS 19`, `Vite`, `Tailwind CSS v4`.
- **Dữ Liệu JSON (`src/data/`)**: Tách biệt hoàn toàn phần dữ liệu giúp bạn dễ dàng chỉnh sửa mà không cần can thiệp code (`profile.json`, `projects.json`, `experience.json`, `skills.json`...).
- **Cấu Trúc Tái Sử Dụng**:
  - `Layouts` (Navbar với responsive menu, Footer).
  - `UI Components` (SectionTitle, AnimatedSection).
  - `Sections` (Trang chủ bao gồm Hero, About, Experience, Projects, Skills, Contact).

## ✨ Tính Năng & Điểm Nhấn

1. **Giao Diện Hiện Đại (Dark Mode)**
   - Sử dụng các hiệu ứng Glassmorphism (lớp kính mờ) cho các thẻ bài `glass-card`.
   - Gradient đầy màu sắc (cyan - violet kết hợp Tailwind gradient).

2. **Animations (Framer Motion)**
   - Hiệu ứng gõ chữ (Typing Effect) tại phần mô tả công việc (tagline) ở `Hero`.
   - Card dự án (`Projects`) scale up hình ảnh khi hover.
   - Smooth Scroll & Fade-in Entry khi lăn chuột xuống dưới cho tất cả các phần.

3. **Blog Tích Hợp Markdown**
   - Viết thư mục blog trực tiếp qua file `.md` (`src/blog/*.md`).
   - Tự động compile file `.md` sang HTML thông qua `<ReactMarkdown />` và tích hợp `highlight.js` format style cho code.

4. **Sẵn Sàng Deploy Vercel (SPA)**
   - Đã cấu hình tệp tin `vercel.json` định tuyến lại SPA route để hỗ trợ React Router DOM hoạt động trơn tru.

## ⚙️ Hướng Dẫn Chạy & Deploy

*Để thay đổi nội dung (Contact form, dự án, blog hay kinh nghiệm)*: Mở thư mục `src/data/` và chỉnh sửa các file thuộc định dạng `.json` tương ứng hoặc thêm bài viết `.md` vào `src/blog/`.

### Chạy nội bộ:
```bash
npm run dev
```

### Triển khai Vercel:
1. Đảm bảo đẩy (Push) mọi code lên một Github repository.
2. Đăng nhập vào trang chủ [Vercel](https://vercel.com).
3. Import Github repository trên.
4. Tự động Vercel sẽ nhận định đây là thư mục `Vite` và tự động Build. Trang Web của bạn sẽ Live ngay lập tức!
