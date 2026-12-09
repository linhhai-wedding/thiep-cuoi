# Thiệp Mời Cưới Online (Classic Dark Red & Cream)

Website thiệp mời cưới một trang (SPA) mang phong cách đỏ trầm (`#511419`) & giấy kem ấm (`#fff7eb`), tích hợp nhạc nền, Album ảnh 3D + Lightbox, Đếm ngược + Lịch cưới, Bản đồ chỉ đường, Hộp quà mừng VietQR và **Sổ Lưu Bút lưu trữ thực tế**.

---

## 1. Danh sách `[PENDING]` cần cập nhật trước khi phát hành

Toàn bộ nội dung cặp đôi, media và thông tin mừng cưới được tập trung tại **`src/config/wedding.ts`** và thư mục **`public/assets/`**.

### Nhóm 1 — Thông tin sự kiện (`src/config/wedding.ts` & `index.html`)
- [ ] `couple`: Họ tên đầy đủ và tên gọi thân mật của Cô Dâu (`bride`, `brideShort`) & Chú Rể (`groom`, `groomShort`).
- [ ] `parents`: Họ tên Ông/Bà và địa chỉ Nhà Gái (`brideSide`) & Nhà Trai (`groomSide`).
- [ ] `ceremony`:
  - `title` (`LỄ VU QUY` / `LỄ THÀNH HÔN` / `LỄ CƯỚI`)
  - `solarDateISO` (định dạng ISO có múi giờ, ví dụ `2027-01-17T11:00:00+07:00` — dùng để tự tính Đếm ngược, Lịch tháng và Link Google Calendar)
  - `displayTime`, `receptionTime`, `lunarDateText`
- [ ] `venue`: Tên nhà hàng (`name`), địa chỉ (`address`), ghi chú sảnh/gửi xe (`note`), đường dẫn `googleMapsUrl` và tọa độ `lat`, `lng`.
- [ ] `index.html`: Cập nhật `<title>`, `meta[name="description"]`, `og:title`, `og:description`, `og:image` để link chia sẻ qua Zalo/Messenger hiển thị đẹp.

### Nhóm 2 — Hình ảnh, Nhạc nền & VietQR (`public/assets/` + `src/config/wedding.ts`)
- [ ] **Ảnh bìa Polaroid**: Đặt ảnh tại `public/assets/photos/hero.webp` (hoặc `.jpg`) và cập nhật `media.heroPhoto`.
- [ ] **Album ảnh cưới (6–15 ảnh)**: Đặt ảnh tại `public/assets/photos/gallery-01.webp` ... và cập nhật mảng `media.galleryPhotos`.
  - *Khuyến nghị tối ưu tải nhanh trên 4G*: nén ảnh sang `.webp`, chiều rộng tối đa `1600px`, dung lượng mỗi ảnh `<= 300KB`.
- [ ] **Nhạc nền (.mp3)**: Đặt file nhạc tại `public/assets/audio/bgm.mp3` và cập nhật `media.musicUrl: 'assets/audio/bgm.mp3'` cùng `media.musicTitle`.
- [ ] **Hộp quà mừng (VietQR)**: Cập nhật `gifts.accounts[]` gồm `bankId` (mã ngân hàng VietQR như `VCB`, `TCB`, `MB`, `ACB`, `BIDV`...), `bankName`, `accountNumber`, `name` (tên chủ tài khoản không dấu). Tuỳ chọn: lưu ảnh QR tĩnh vào `public/assets/qr/` và điền `qrImageUrl`.

---

## 2. Cấu hình Sổ Lưu Bút thực tế với Supabase (3 phút)

Khi chưa cấu hình biến môi trường, Sổ Lưu Bút chạy ở chế độ xem trước (`localStorage`). Để mọi khách mời đều gửi và xem được lời chúc thật:

1. Tạo project miễn phí tại [supabase.com](https://supabase.com).
2. Vào **SQL Editor**, dán toàn bộ nội dung file [`supabase/schema.sql`](./supabase/schema.sql) và bấm **Run**.
3. Vào **Project Settings → API**, sao chép **Project URL** và **anon public key**.
4. Tạo file `.env` ở thư mục gốc (theo mẫu `.env.example`):
   ```env
   VITE_SUPABASE_URL=https://your-project-ref.supabase.co
   VITE_SUPABASE_ANON_KEY=your-anon-key
   ```
5. Khởi động lại server dev hoặc cấu hình 2 biến trên vào GitHub Secrets / Vercel Environment Variables khi deploy.

*(Bảo mật: RLS trên bảng `wishes` chỉ cho phép `SELECT` và `INSERT` với giới hạn độ dài hợp lệ; không cấp quyền `UPDATE`/`DELETE` cho khách. Bạn có thể kiểm duyệt/xoá lời chúc trong Supabase Table Editor.)*

---

## 3. Chạy thử & Deploy

```bash
# Cài đặt thư viện
npm install

# Chạy môi trường phát triển
npm run dev

# Kiểm tra TypeScript & build bản tĩnh vào dist/
npm run typecheck
npm run build
npm run preview
```

### Deploy lên GitHub Pages
Repo đã kèm sẵn workflow tại [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml) và cấu hình `base: './'` trong `vite.config.ts`.
1. Push mã nguồn lên GitHub (nhánh `main`).
2. Vào **Settings → Pages**, chọn **Source: GitHub Actions**.
3. (Nếu dùng Supabase) vào **Settings → Secrets and variables → Actions** thêm `VITE_SUPABASE_URL` và `VITE_SUPABASE_ANON_KEY`.

### Deploy lên Vercel / Cloudflare Pages
- Build command: `npm run build`
- Output directory: `dist`
- Thêm `VITE_SUPABASE_URL` và `VITE_SUPABASE_ANON_KEY` vào Environment Variables của project.
