# dusiTool - Liquid Glass Resource Hub 🚀

**dusiTool** là nền tảng web chia sẻ tài nguyên, tool đồ họa, script tự động và tiện ích số 1 được thiết kế với phong cách **Liquid Glass (Glassmorphism)** hiện đại bậc nhất. 

Trang bị trình phát nhạc nền tích hợp Soundwave visualizer, hệ thống quản trị phân quyền Passcode, lưu trữ và đồng bộ hóa Supabase PostgreSQL & Storage.

---

## ✨ Tính Năng Nổi Bật

1. **Liquid Glass UI / UX**:
   - Giao diện siêu hiện đại, tối ưu Dark Mode với hiệu ứng kính mờ `backdrop-blur-xl`, viền neon phát sáng (Cyan / Purple / Indigo).
   - Hiệu ứng chuyển động mượt mà bằng **Framer Motion** (Staggered Grid, Card Hover-lift, Modal Transition, Ripple CTA).

2. **Liquid Music Player Bar**:
   - Tích hợp trực tiếp trên thanh điều hướng với file nhạc nền `/public/music.mp3` (*Tìm Em Remix - Chuẩn Hot TikTok*).
   - **Soundwave Visualizer** tương tác theo tần số âm thanh (nhảy múa khi phát, co lại khi dừng).
   - Điều khiển Play/Pause, Tắt/Bật tiếng và thanh trượt âm lượng mượt mà.
   - Tự động nhận diện và xử lý chống chặn Autoplay từ trình duyệt.

3. **Homepage (`/`) - Bộ Sưu Tập Tài Nguyên**:
   - Tìm kiếm thời gian thực (Fuzzy search theo tiêu đề, mô tả, danh mục).
   - Bộ lọc danh mục dạng viên thuốc kính lỏng ("Tất cả", "Tool Đồ Họa", "Code/Script", "Tài Nguyên Design", "Tiện Ích", "Khác").
   - Thẻ hiển thị tỷ lệ chuẩn 16:9 với lazy loading, fallback ảnh mượt mà, huy hiệu đếm lượt click trực tiếp.
   - Nút hành động CTA **"Lấy Link Ngay"** hiệu ứng phát sáng neon, tự động đếm click và mở link an toàn trong tab mới.

4. **Admin Dashboard (`/admin`) - Quản Trị Hệ Thống**:
   - Bảo vệ an toàn bằng **Mã bảo mật Passcode** (mặc định: `dusiTool2026`).
   - Thống kê tổng quan: Tổng số link, Link hoạt động, Tổng lượt click.
   - Bảng quản lý tài nguyên với tìm kiếm, lọc danh mục, bật/tắt hiển thị (`is_active`), Chỉnh sửa & Xóa có xác nhận.
   - Modal Thêm/Sửa dạng Glassmorphism: Hỗ trợ **Tải ảnh trực tiếp lên Supabase Storage** hoặc dán link ảnh ngoài.
   - Chế độ **Local Mock Sync**: Sử dụng mượt mà ngay cả khi chưa kết nối Supabase.

---

## 🛠 Hướng Dẫn Cài Đặt & Chạy Dự Án

### 1. Cài đặt thư viện:
```bash
npm install
```

### 2. Cấu hình biến môi trường (`.env.local`):
Tạo hoặc chỉnh sửa file `.env.local`:
```env
# Cấu hình Supabase (Tùy chọn - nếu chưa có, hệ thống tự kích hoạt chế độ Mock Data đầy đủ)
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-supabase-service-role-key

# Mật khẩu truy cập trang Quản trị (/admin)
NEXT_PUBLIC_ADMIN_PASSCODE=dusiTool2026
```

### 3. Thiết lập cơ sở dữ liệu Supabase:
Vào **Supabase Dashboard** -> **SQL Editor**, dán toàn bộ nội dung trong file [supabase/schema.sql](file:///d:/thai/Ac++/tonghoplink/supabase/schema.sql) và nhấn **Run**.

Script sẽ tự động:
- Tạo bảng `public.resources`
- Tạo hàm đếm click an toàn `increment_resource_clicks`
- Kích hoạt chính sách bảo mật RLS
- Tạo bucket lưu trữ ảnh `resource-thumbnails`
- Nạp sẵn các tài nguyên mẫu ban đầu.

### 4. Chạy môi trường Development:
```bash
npm run dev
```
Mở trình duyệt truy cập: [http://localhost:3000](http://localhost:3000)

### 5. Build Production:
```bash
npm run build
npm start
```
