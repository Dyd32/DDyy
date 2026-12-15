# LingoMix: web tự học và dịch tiếng Anh, tiếng Trung

## Chạy lần đầu (Windows)

1. Cài **Node.js bản LTS** tại https://nodejs.org (nếu máy chưa có). Mở cmd, gõ `node -v` để kiểm tra.
2. Mở cmd và gõ:
   ```
   D:
   cd D:\lingomix
   npm install
   npm run dev
   ```
3. Trình duyệt tự mở http://localhost:5173. Nên dùng **Chrome hoặc Edge** để chế độ Nói (micro) hoạt động.

Từ lần sau chỉ cần nháy đúp file **`start.bat`**, hoặc chạy `npm run dev` trong thư mục này. Tắt server bằng `Ctrl + C` trong cmd.

> `npm install` tải thư viện vào thư mục `node_modules` (khoảng 60 MB, nằm ở ổ D). Nếu muốn npm lưu cache sang ổ D cho đỡ đầy ổ C, chạy một lần: `npm config set cache D:\npm-cache`

## Tính năng

**Học theo lộ trình:** trang **Hôm nay** hiện kế hoạch học của ngày (lộ trình TOEIC 650+ trong 20 tuần, 45–60 phút/ngày). Làm xong mục nào thì đánh dấu ✓. Trang **Lộ trình** cho xem toàn bộ 20 tuần và đổi ngày bắt đầu. **Bài học** gồm 12 bài ngữ pháp và 7 bài chiến thuật, có bài tập. **Từ vựng** có kho 300 từ TOEIC theo 12 chủ đề và từ HSK 1–3 cốt lõi.


| Trang | Làm được gì |
|---|---|
| **Dịch** | Dịch Anh ⇄ Việt, Trung ⇄ Việt, Anh ⇄ Trung. Tự hiện pinyin, nghe phát âm, bấm từng từ để lưu thẻ |
| **Ôn tập** | 5 chế độ, mỗi chế độ có lịch SM-2 riêng: 💭 Nghĩa · ✍️ Viết chữ Hán · 🎧 Nghe – gõ chính tả · 🎵 Thanh điệu · 🎙️ Nói |
| **Từ vựng** | Thêm nhanh từ (tự tra phiên âm/pinyin và nghĩa), tìm kiếm, sửa, xoá, xuất/nhập file sao lưu |
| **Luyện thi** | TOEIC L&R 2 đề × 200 câu + Đề trộn ngẫu nhiên (7 Part, có thi thử bấm giờ và luyện từng Part), TOEIC Speaking & Writing (ghi âm, hẹn giờ, tự chấm theo tiêu chí), HSK 1–3 theo cấu trúc HSK 3.0. Có giải thích tiếng Việt, sổ lỗi, lịch sử điểm |
| **Nghe chép** | Máy đọc câu Anh/Trung (3 mức), bạn gõ lại; so từng từ/chữ, từ sai đưa vào thẻ |
| **Nghe nhạc** | Dán link YouTube + lời bài hát, web đục lỗ theo độ khó (Dễ/Vừa/Khó), điền khi nghe, chấm điểm |
| **Tiến độ** | Chuỗi ngày học, số lượt ôn 14 ngày, mức thuộc theo từng kỹ năng |

**Tự thêm từ, không cần điền:** ở trang Dịch, bật công tắc *Tự lưu* thì bấm vào từ là lưu luôn, hoặc bấm *Lưu tất cả* để lưu mọi từ trong câu. Ở trang Từ vựng, dán nhiều từ cách nhau bằng dấu phẩy hoặc xuống dòng rồi bấm Thêm. Nghĩa và phiên âm được tra tự động.

Phím tắt khi ôn: `Space` để lật thẻ, `1` `2` `3` `4` để chấm Quên / Khó / Được / Dễ.

## Đưa lên mạng, cài app, đồng bộ (làm 1 lần)

> Sau bản cập nhật này nhớ chạy lại `npm install` (có thêm thư viện mới), rồi `npm run dev` như cũ.

**Bước 1 – Đưa code lên GitHub** (dùng GitHub Desktop có sẵn trên máy)
1. Mở GitHub Desktop → đăng nhập GitHub (chưa có thì tạo tại github.com, miễn phí).
2. *File → Add local repository…* → chọn `D:\lingomix` → khi được hỏi, bấm **create a repository** → **Create repository**.
3. Bấm **Publish repository** (có thể để Private) → Publish.

**Bước 2 – Đưa web lên Vercel** (miễn phí)
1. Vào vercel.com → **Sign up with GitHub**.
2. **Add New… → Project** → chọn repo `lingomix` → **Import**.
3. Vercel tự nhận Vite (Build: `npm run build`, Output: `dist`) → **Deploy**.
4. Xong sẽ có link dạng `https://lingomix-xxx.vercel.app`. Mở trên điện thoại được ngay.
5. Từ giờ mỗi lần bấm **Push origin** trong GitHub Desktop, Vercel tự cập nhật web sau khoảng 1 phút.

**Bước 3 – Bật đồng bộ đám mây** (Supabase, miễn phí)
1. Vào supabase.com → đăng nhập bằng GitHub → **New project** (Region: Singapore, đặt mật khẩu database bất kỳ và lưu lại).
2. Menu **SQL Editor → New query** → dán toàn bộ nội dung file `supabase.sql` → **Run**.
3. Menu **Authentication → URL Configuration**: *Site URL* = link Vercel của bạn; *Redirect URLs* thêm link Vercel và `http://localhost:5173`.
4. *(Khuyên dùng)* **Authentication → Emails → Magic Link**: thêm dòng `Mã đăng nhập: {{ .Token }}` vào nội dung email, để đăng nhập trong app đã cài bằng mã 6 số.
5. **Project Settings → API** (hoặc *Data API*): copy **Project URL** và **anon public key**.
6. Trên Vercel: **Project → Settings → Environment Variables** thêm `VITE_SUPABASE_URL` và `VITE_SUPABASE_ANON_KEY` → vào **Deployments** → **Redeploy**.
7. Muốn đồng bộ cả khi chạy trên máy (`npm run dev`): copy `.env.example` thành `.env` và điền 2 giá trị đó.
8. Mở web → **Tài khoản & app** → nhập email → bấm link/mã trong email là xong.

**Bước 4 – Cài thành app**: mở link Vercel → **Tài khoản & app** → làm theo hướng dẫn cho Android / iPhone / máy tính.

## Luyện thi

- Đề do LingoMix tự soạn theo đúng cấu trúc đề thật (không chép đề có bản quyền của ETS/IIG hay CTI). Điểm TOEIC quy đổi chỉ là ước lượng.
- Bài nghe dùng giọng đọc của trình duyệt. **Nên mở bằng Microsoft Edge** để có giọng "Natural" Anh–Mỹ–Úc–Trung giống người thật.
- Thêm đề mới: tạo file trong `src/exam/data/` theo mẫu `toeic1-*.js` hoặc `hsk1.js`, rồi khai báo trong `src/exam/registry.js`.

## Dữ liệu và mạng

- Thẻ và tiến độ lưu trong **trình duyệt** (localStorage). Dữ liệu không mất khi tắt máy, nhưng sẽ mất nếu xoá dữ liệu trình duyệt. Thỉnh thoảng hãy vào *Từ vựng → Cài đặt & sao lưu → Xuất file sao lưu*.
- Cần có mạng cho: dịch (MyMemory), từ điển Anh (dictionaryapi.dev), nét chữ Hán (Hanzi Writer tải từ jsDelivr), nhận dạng giọng nói (Chrome gửi giọng nói lên server Google để nhận dạng).
- MyMemory miễn phí nhưng giới hạn số lượt dịch mỗi ngày. Điền email ở *Cài đặt* để được thêm lượt.

## Dùng DeepL (tuỳ chọn, dịch hay hơn)

1. Đăng ký DeepL API Free và lấy key.
2. Copy file `.env.example` thành `.env` rồi điền key: `DEEPL_API_KEY=xxxx:fx`
3. Tắt rồi chạy lại `npm run dev`.

Nếu DeepL báo lỗi (ví dụ chưa hỗ trợ một cặp ngôn ngữ), web tự quay về MyMemory.

## Cấu trúc code

```
src/
  App.jsx                  khung trang, thanh tab, sáng/tối
  index.css                bảng màu, font, style chung
  pages/                   Dịch, Ôn tập, Từ vựng, Tiến độ
  components/
    ReviewModes.jsx        5 chế độ ôn + chấm điểm
    HanziPad.jsx           khung viết chữ Hán (ô ly 田字格)
    WordSaver.jsx          khung lưu từ ở trang Dịch
  lib/
    srs.js                 thuật toán SM-2, kỹ năng của từng thẻ
    translate.js           MyMemory / DeepL
    dict.js                từ điển Anh, tự điền nghĩa
    speech.js              đọc to và nhận dạng giọng nói
    text.js                tách từ, pinyin, so sánh chính tả, tạo đáp án thanh điệu
    store.js               lưu dữ liệu, xuất/nhập
```

Đổi màu ở `src/index.css` (các biến `--c-...` và `--color-lav/mint/peach`).
