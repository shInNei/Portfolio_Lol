# LoL Retirement Wrapped (`nvnhn#nvnhn` • 2016–2026)

Web kể chuyện theo phong cách **Spotify Wrapped** lưu giữ trọn vẹn hành trình ~10 năm Liên Minh Huyền Thoại của **nvnhn#nvnhn (VN2)** trước khi giải nghệ.

## Dữ liệu tĩnh (Static Snapshot)
Toàn bộ thống kê thật từ Riot Games API đã được lưu cứng tại `src/data/career-data.json`, vì vậy web **không cần backend** và **không bao giờ lỗi khi Riot API Key hết hạn**.

## Chạy trên máy
```bash
npm install
npm run dev
```

## Chỉnh sửa kỷ niệm cá nhân
Mở file `src/data/personal-notes.js` để sửa tiêu đề, lời nhắn chia tay, hoặc ghi chú riêng cho từng tướng tủ.

## Cập nhật lại dữ liệu từ Riot API (nếu muốn)
1. Lấy Development API Key mới tại https://developer.riotgames.com/
2. Cập nhật `RIOT_API_KEY` trong file `.env`
3. Chạy:
```bash
npm run fetch-data
```

## Deploy miễn phí (lưu vĩnh viễn)
Chạy `npm run build` và đưa thư mục `dist/` (hoặc push repo lên GitHub, chú ý `.env` đã nằm trong `.gitignore`) lên **Vercel**, **Netlify**, hoặc **Cloudflare Pages**.
