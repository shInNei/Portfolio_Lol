# Project Handoff — LoL Retirement Wrapped (`nvnhn#nvnhn`)

Tài liệu tóm tắt toàn bộ kiến trúc, dữ liệu, quy ước giao diện và kế hoạch mở rộng cho cuộc trò chuyện tiếp theo.

---

## 1. Tổng Quan Dự Án
- **Chủ sở hữu:** Nguyễn Hữu Huy Thịnh (`nvnhn#nvnhn`, server `VN2`, chơi ~2016–2026)
- **GitHub Repo:** `https://github.com/shInNei/Portfolio_Lol` (nhánh `main`)
- **Web Online (GitHub Pages):** `https://shinnei.github.io/Portfolio_Lol/`
- **Portfolio cá nhân (nút góc dưới bên phải):** `https://shinnei.github.io/`
- **Auto-Deploy CI/CD:** `.github/workflows/deploy.yml` — mỗi lần `git push origin main`, GitHub Actions tự động chạy `npm ci && npm run build` và deploy thư mục `dist/` lên GitHub Pages.
- **Tech Stack:** React 18 + Vite 5 + Tailwind CSS 3 + Framer Motion 11 + Lucide React.
- **Vite Base Path (`vite.config.js`):** Dùng `'/'` khi `dev`, và `'./'` khi `build` để vừa chạy tốt trên `http://localhost:5173/` vừa chạy chuẩn trên GitHub Pages subpath `/Portfolio_Lol/`.

---

## 2. Nguồn Dữ Liệu & Bảo Mật
- **`.env` và `nvnhn-nvnhn.zip` nằm trong `.gitignore`** — TUYỆT ĐỐI KHÔNG commit (chứa Riot Dev API key và thông tin cá nhân như email/IP/SĐT).
- **`src/data/career-data.json` (Static Snapshot):**
  - Lấy từ Riot Games API (`scripts/fetch-lol-data.mjs`) + Data Dragon `v16.24.1` + CommunityDragon (`vi_VN`, `en_US`, `ja_JP`).
  - Gồm: Profile (`Lv.904`, icon `7241`), All-Time Mastery (`8,179,132 pts`, `175/175` tướng, Top 12 mains với **12 skin tùy chọn riêng**), All-Time Riot Challenges (`18,015 pts`, `23` chỉ số ARAM với đủ tên 3 ngôn ngữ `nameVi / nameEn / nameJa`), và 149 trận gần nhất Match-V5 (từ 07/2026–12/2026 — giới hạn lưu trữ của Riot API).
- **`src/data/personal-notes.js`:**
  - **Tổng thời gian chơi (từ `wol.gg`):** `8,275 giờ` / `496,555 phút` / `344 ngày`, quy đổi: `1,034 sách`, `4,137 phim`, `33,103 km (4.1× châu Á)`, `7 ngoại ngữ`.
  - **Riot Privacy Export (`nvnhn-nvnhn.zip`, giai đoạn 01/2023–12/2026):** `1,335 ngày mở game` (19,863 lượt login), `575,000 VNĐ` nạp thật, `901,550 Tinh Hoa Lam`, `3,702 RP`, `175 skin`, `0 lần ban toxic` (4 LeaverBuster).
  - **All-Time Peak Rank:** `MASTER` (`Ranked Flex`).
  - **Top 6 Đồng Đội (từ `YearIn.LoL`):**
    1. `khoawawa#4532` — 1,767 trận, 54.4% WR, **Cướp 5 Penta**
    2. `Remonn#n9hq` — 1,121 trận, 58.8% WR, **Cướp 1 Penta**
    3. `Vitlee#duck` — 1,079 trận, 58.3% WR
    4. `varlungtung#vn2` — 435 trận, 55.4% WR, **Cướp 1 Penta**
    5. `Bennn#Nhan` — 123 trận, 56.1% WR
    6. `semaicho000#9960` — 85 trận, 58.8% WR
  - **LoL Esports (Invictus Gaming 2018–2019):**
    - Logo iG (`public/esports/ig.png`) + ảnh nâng cúp CKTG 2018 (`public/esports/ig-worlds-2018.jpg`).
    - 5 tuyển thủ đồng bộ bộ ảnh **Worlds 2018** (`public/esports/{theshy,ning,rookie,jackeylove,baolan}.png`), mỗi người gắn đúng skin CKTG 2018 (`iG Fiora`, `iG Camille`, `iG LeBlanc`, `iG Kai'Sa`, `iG Rakan`) và clip YouTube ngắn (34s – 1p59s, chuẩn 16:9).
  - **12 Skin tùy chọn cho Top 12 Tướng Tủ:**
    - Ezreal Quý Ông (`#7`), Renekton Băng Giá (`#18`), Jayce Học Viện Chiến Binh (`#5`), Jax Thần Trượng (`#13`), SKT T1 Jhin (`#3`), Aatrox Máy Móc (`#2`), iG Kai'Sa (`#16`), Lee Sin Tuyệt Vô Thần (`#11`), Siêu Phẩm: Lucian (`#6`), Thresh Cao Bồi (`#6`), Yasuo Quỷ Kiếm (`#9`), Viktor PsyOps (`#5`).
  - **12 Champion Pro Tips** đầy đủ 3 ngôn ngữ (`VI / EN / JP`).

---

## 3. Cấu Trúc 7 Chương Hiện Tại
1. **`HeroChapter.jsx`** — Avatar Lv.904, `nvnhn#nvnhn`, 4 pill (`8,275 giờ chơi`, `Cao Thủ Flex` + logo Master, `Thách Đấu ARAM` + logo Challenger vàng, `RETIRED • GG WP`).
2. **`CareerNumbersChapter.jsx`** — 3 thẻ lớn (1 dòng mô tả gọn), Alternative Reality, thẻ **All-Time Peak Rank `MASTER`** kèm logo Rank Riot chính chủ (không có nút chỉnh).
3. **`HallOfFameChapter.jsx`** — Top 12 tướng tủ bấm đổi nền skin động + DNA lối chơi + ô **Mẹo Chơi (Pro Tip)** động theo tướng đang chọn.
4. **`AramGodChapter.jsx`** — Danh hiệu `ARAM GOD` / `Thách Đấu ARAM` với logo Challenger/GM/Master chính chủ và 23 chỉ số ARAM trọn đời (3 ngôn ngữ).
5. **`SquadChapter.jsx`** — Top 6 đồng đội từ `YearIn.LoL` kèm badge *Cướp Penta* + lời cảm ơn.
6. **`EsportsChapter.jsx`** — Banner **Invictus Gaming (CKTG 2018)** + 5 nút thành viên hover/click chuyển chân dung, skin nền CKTG 2018, và màn hình highlight 16:9 ngắn; bấm logo iG quay lại nền ảnh nâng cúp CKTG 2018.
7. **`UninstallReceiptChapter.jsx`** — Trang **Lời Kết** tối giản (*“Cảm ơn vì 10 năm đáng nhớ. Hẹn gặp lại một ngày không xa — GG WP.”*) + nút **Đóng Dấu Giải Nghệ** (khóa 1 chiều — bấm 1 lần là đóng dấu `RETIRED`, muốn reset phải F5 tải lại trang) + nút **Xem lại từ đầu**.

---

## 4. Quy Ước Thiết Kế Người Dùng Yêu Cầu
- **3 ngôn ngữ đầy đủ:** `VI | EN | JP` ở góc trên bên phải (`LanguageContext.jsx`).
- **Typography:** `Be Vietnam Pro` + `Noto Sans JP` + `JetBrains Mono`, luôn bật `font-variant-numeric: lining-nums tabular-nums` (tránh số nhảy lên xuống).
- **Đồng nhất nền:** Mọi chương dùng chung `ChapterBackdrop.jsx` (`opacity: 0.36`, gradient `from-rift-950/92 via-rift-950/55 to-rift-950/95`).
- **Tối giản chữ:** Hạn chế đoạn văn dài, không hiện stat chỉ có 2026 (đã xóa `RecentWrappedChapter`, `TrophyRoomChapter`, `FinalGameChapter`), không dùng nút In/PDF, không dùng nút Chỉnh Peak Rank.
- **Hiệu ứng:** Giữ `once: true` để cuộn mượt không giật; mỗi chương đều có nút `NextChapterButton` mờ phía dưới.
- **Góc dưới bên phải:** Nút logo GitHub dẫn tới `https://shinnei.github.io/` (sau này có thể đặt cạnh nút mở Chatbot AI).

---

## 5. Kế Hoạch Tiếp Theo (Next Session Roadmap)

### A. Tích hợp Chatbot AI (RAG cơ bản) ở góc dưới bên phải — Host trên GitHub Pages
Mục tiêu: Khách vào web có thể hỏi về hồ sơ LoL của `nvnhn#nvnhn` (ví dụ: *"chơi bao nhiêu giờ?"*, *"ai cướp penta nhiều nhất?"*, *"tướng tủ là con gì?"*, *"trận năm 2018 KDA bao nhiêu?"*). Nếu câu hỏi **ngoài phạm vi dữ liệu** (VD: chi tiết trận đấu thời 2016–2025 không tồn tại trên API), bot trả lời trung thực là **không có dữ liệu**.

**2 phương án triển khai:**
1. **Option 1 — 100% Static Client-Side RAG (Miễn phí vĩnh viễn, không cần API key / backend):**
   - Tạo `src/data/knowledge-base.js` tách toàn bộ sự thật từ `career-data.json` + `personal-notes.js` thành ~25–30 chunks có cấu trúc (hỗ trợ VI / EN / JP).
   - Dùng thuật toán tìm kiếm BM25/keyword + intent matching chạy trực tiếp trên trình duyệt; nếu điểm khớp thấp → trả về câu *"Không có dữ liệu trong kho lưu trữ"*.
2. **Option 2 — True LLM RAG (Gemini Flash miễn phí qua Cloudflare Worker Proxy):**
   - Frontend thực hiện bước **Retrieve** (lọc top 4–5 chunks liên quan nhất từ `knowledge-base.js`).
   - Gửi câu hỏi + chunks tới **Cloudflare Worker** miễn phí (nơi giữ kín `GEMINI_API_KEY`, tuyệt đối không đặt key ở frontend GitHub Pages) với system prompt chặt: *"Chỉ trả lời dựa trên CONTEXT, không bịa đặt; thiếu dữ liệu thì nói rõ không có dữ liệu."*

### B. Ý tưởng nâng cấp sau khi bấm "Đóng Dấu Giải Nghệ" (Share lên MXH)
1. **Hiệu ứng pháo giấy (`canvas-confetti`) + Tải Thẻ Giải Nghệ (PNG):** Sau khi đóng dấu `RETIRED`, hiện nút **"Tải ảnh thẻ giải nghệ"** dùng `html-to-image` (hoặc HTML5 Canvas) xuất ảnh 1080×1350 hoặc 1200×630 sắc nét (Avatar Lv.904 + `8,275 Giờ` + `Master` + `Thách Đấu ARAM` + dấu đỏ `RETIRED — GG WP 2026`) để đăng thẳng lên Facebook / Instagram Story / Discord.
2. **Nút Chia Sẻ Nhanh (Web Share API / Copy Caption):** Copy sẵn lời tạm biệt + link `https://shinnei.github.io/Portfolio_Lol/` (trên mobile mở thẳng share sheet của Messenger/Facebook/Threads).
3. **Sticker / Reaction cảm ơn:** Cho bạn bè ghé thăm chọn thả sticker (`GG WP`, `🫡`, `🔥`, `Cảm ơn anh em`) bay lên màn hình khi xem trang Lời Kết.
