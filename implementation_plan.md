# 🚀 Kế Hoạch Xây Dựng Web Portfolio Cá Nhân

## Tổng Quan

Xây dựng một web portfolio cá nhân hiện đại cho sinh viên IT năm cuối, sử dụng:
- **ReactJS** (JavaScript) — UI framework
- **Vite** — Build tool nhanh, hot reload tốt
- **Tailwind CSS v4** — Utility-first CSS
- **Framer Motion** — Animation đẹp, mượt
- **React Router DOM** — Điều hướng trang
- **React Markdown** — Render blog từ file `.md`
- **React Syntax Highlighter** — Highlight code trong blog
- **Lucide React** — Icon pack hiện đại

**Deploy:** Vercel (tự động CI/CD từ GitHub)

---

## 📁 Cấu Trúc Thư Mục

```
portfolio/
├── public/
│   ├── cv.pdf                          # File CV để download
│   └── favicon.ico
│
├── src/
│   ├── assets/                         # Ảnh tĩnh, logo, avatar
│   │   └── avatar.jpg
│   │
│   ├── data/                           # 📦 DỮ LIỆU JSON - dễ chỉnh sửa
│   │   ├── profile.json                # Thông tin cá nhân (tên, bio, contact...)
│   │   ├── experience.json             # Kinh nghiệm làm việc / thực tập
│   │   ├── projects.json               # Danh sách dự án
│   │   ├── skills.json                 # Kỹ năng (phân nhóm Frontend/Backend/Tools)
│   │   └── blog-meta.json              # Metadata bài blog (title, date, tags, slug)
│   │
│   ├── blog/                           # 📝 File Markdown cho blog
│   │   ├── hello-world.md
│   │   └── react-tips.md
│   │
│   ├── components/                     # 🧩 Các component tái sử dụng
│   │   ├── layout/
│   │   │   ├── Navbar.jsx              # Thanh điều hướng cố định trên cùng
│   │   │   └── Footer.jsx              # Chân trang
│   │   │
│   │   ├── ui/                         # Component UI chung
│   │   │   ├── Button.jsx              # Nút bấm custom (variants: primary, ghost)
│   │   │   ├── Badge.jsx               # Tag/label kỹ năng
│   │   │   ├── SectionTitle.jsx        # Tiêu đề mỗi section
│   │   │   └── AnimatedSection.jsx     # Wrapper animation scroll-in
│   │   │
│   │   ├── sections/                   # Các section trên trang chủ
│   │   │   ├── Hero.jsx                # Màn hình đầu tiên (tên, tagline, CTA)
│   │   │   ├── About.jsx               # Giới thiệu bản thân
│   │   │   ├── Experience.jsx          # Timeline kinh nghiệm
│   │   │   ├── Projects.jsx            # Lưới dự án
│   │   │   ├── Skills.jsx              # Bảng kỹ năng
│   │   │   └── Contact.jsx             # Link liên hệ + CV download
│   │   │
│   │   └── blog/
│   │       ├── BlogCard.jsx            # Card preview bài blog
│   │       └── BlogPost.jsx            # Render toàn bộ bài markdown
│   │
│   ├── pages/                          # Các trang route
│   │   ├── Home.jsx                    # Trang chủ (gộp tất cả sections)
│   │   ├── BlogList.jsx                # Trang danh sách blog
│   │   └── BlogDetail.jsx              # Trang đọc bài blog
│   │
│   ├── hooks/                          # Custom hooks
│   │   └── useScrollAnimation.js       # Hook detect scroll để trigger animation
│   │
│   ├── App.jsx                         # Root component + Router setup
│   ├── main.jsx                        # Entry point
│   └── index.css                       # Global styles + Tailwind directives
│
├── .gitignore
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── vercel.json                         # Config deploy Vercel (SPA routing)
```

---

## 📋 Các Trang & Section

### 1. Hero Section
- Ảnh avatar, tên đầy đủ, tagline nghề nghiệp
- Nút CTA: "Xem dự án" & "Tải CV"
- Particle/gradient animation nền
- Typing effect với `useEffect`

### 2. About — Giới thiệu bản thân
- Ảnh + đoạn mô tả cá nhân
- Thống kê nhỏ: số dự án, năm học, GPA...
- Dữ liệu từ `profile.json`

### 3. Experience — Kinh nghiệm
- Timeline dọc
- Mỗi item: tên công ty, vị trí, thời gian, mô tả
- Dữ liệu từ `experience.json`

### 4. Projects — Danh sách dự án
- Grid layout 2-3 cột
- Card: ảnh, tên, mô tả, tech tags, link GitHub + Demo
- Bộ lọc theo category (Web/Mobile/AI...)
- Dữ liệu từ `projects.json`

### 5. Skills — Kỹ năng
- Phân nhóm: Frontend / Backend / Database / Tools
- Progress bar hoặc icon grid
- Dữ liệu từ `skills.json`

### 6. Blog
- Trang list: Card xem trước các bài viết
- Trang detail: Render Markdown với syntax highlight
- Dữ liệu từ `blog-meta.json` + file `.md`

### 7. Contact & CV Download
- Icons + link: GitHub, Facebook, Email
- Nút download CV (file PDF trong `/public`)
- Dữ liệu từ `profile.json`

---

## 🎨 Design System

- **Theme:** Dark mode chính, accent màu cyan/violet gradient
- **Font:** Inter (Google Fonts)
- **Animation:** Framer Motion (fade-in khi scroll, hover card, typing effect)
- **Responsive:** Mobile → Tablet → Desktop

---

## 🔧 Các Bước Thực Hiện

1. `[x]` Lên kế hoạch
2. `[ ]` Khởi tạo dự án Vite + React
3. `[ ]` Cài Tailwind CSS v4, Framer Motion, React Router, React Markdown
4. `[ ]` Tạo file JSON dữ liệu mẫu
5. `[ ]` Tạo Layout (Navbar, Footer)
6. `[ ]` Xây dựng các Section: Hero → About → Experience → Projects → Skills → Contact
7. `[ ]` Xây dựng trang Blog (List + Detail)
8. `[ ]` Thêm animations Framer Motion
9. `[ ]` Config `vercel.json` để deploy SPA
10. `[ ]` Test & tối ưu

---

## 🚀 Deploy Vercel

File `vercel.json`:
```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

Build command: `npm run build`  
Output dir: `dist`
