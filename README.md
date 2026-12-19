# Tiếng Trung AnnaNguyen — Thi thử tiếng Trung HSK 1 → 9

Website tĩnh (HTML + CSS + JavaScript thuần, **không cần build, không cần backend**) của **Tiếng Trung AnnaNguyen** để luyện thi và thi thử tiếng Trung theo 9 cấp độ HSK. Chỉ cần đẩy lên GitHub và bật GitHub Pages là chạy.

## Tính năng

- **9 cấp độ HSK** (HSK 1 → HSK 9), mỗi cấp có bộ câu hỏi riêng theo độ khó và từ vựng tương ứng.
- **Nhiều dạng bài tập ở mọi cấp độ**:
  - 听力 Nghe hiểu — audio đọc bằng giọng tiếng Trung (Web Speech API, không cần file mp3)
  - 拼音 Pinyin — chọn phiên âm đúng
  - 汉字 Chữ Hán — nhận diện chữ Hán
  - 词汇 Từ vựng — điền từ vào chỗ trống
  - 语法 Ngữ pháp — trật tự câu, cấu trúc trọng tâm
  - 阅读 Đọc hiểu — đoạn văn kèm câu hỏi
  - 成语 Thành ngữ, 近义词 Phân biệt gần nghĩa
  - 病句 Sửa lỗi câu
  - 翻译 Dịch thuật (Việt ↔ Trung)
  - 写作 Viết luận (có bài mẫu để tự chấm)
- **Đề thi thử tổng hợp** cho từng cấp, đếm ngược thời gian như thi thật, tự nộp khi hết giờ.
- **Chấm điểm tức thì**: điểm %, kết quả theo từng dạng bài, nhận xét Đạt/Chưa đạt (ngưỡng 60%).
- **Xem lại đáp án**: giải thích chi tiết từng câu, lọc câu sai / câu đúng, transcript câu nghe.
- **Luyện lại câu sai** chỉ với những câu làm sai trong lần vừa rồi.
- **Lưu tiến độ** (điểm cao nhất, lịch sử làm bài) trong `localStorage` — không cần tài khoản, không gửi dữ liệu đi đâu.
- **Giao diện sáng/tối**, **bật/tắt phiên âm**, điều hướng bằng bàn phím (`1–4` chọn đáp án, `←` `→` chuyển câu, `P` nghe lại), responsive trên điện thoại.

## Nội dung hiện có

Tổng cộng **263 câu hỏi** (257 câu trắc nghiệm tự chấm + 6 bài viết tự luận có bài mẫu), **11 dạng bài**.

| Cấp độ | Từ vựng | Câu hỏi | Các bộ đề |
| --- | --- | --- | --- |
| HSK 1 | 150 | 29 | Nghe · Từ vựng (Pinyin, Hán tự) · Ngữ pháp · Đọc hiểu |
| HSK 2 | 300 | 29 | Nghe · Từ vựng (Pinyin, Hán tự) · Ngữ pháp · Đọc hiểu |
| HSK 3 | 600 | 29 | Nghe · Từ vựng (Pinyin, Hán tự) · Ngữ pháp · Đọc hiểu |
| HSK 4 | 1 200 | 30 | Nghe · Từ vựng · Ngữ pháp · Đọc hiểu · **Viết** |
| HSK 5 | 2 500 | 31 | Nghe · Từ vựng (thành ngữ, gần nghĩa) · Ngữ pháp (sửa lỗi câu) · Đọc hiểu · **Dịch** · **Viết** |
| HSK 6 | 5 000 | 31 | Nghe · Từ vựng (thành ngữ, gần nghĩa) · Ngữ pháp (sửa lỗi câu) · Đọc hiểu · **Dịch** · **Viết** |
| HSK 7 | 7 000 | 28 | Nghe · Từ vựng (thành ngữ, gần nghĩa) · Ngữ pháp (sửa lỗi câu) · Đọc hiểu · **Dịch** · **Viết luận** |
| HSK 8 | 9 000 | 28 | Nghe · Từ vựng (thành ngữ, gần nghĩa) · Ngữ pháp (sửa lỗi câu) · Đọc hiểu · **Dịch** · **Viết luận** |
| HSK 9 | 11 000 | 28 | Nghe · Từ vựng (thành ngữ, gần nghĩa) · Ngữ pháp (sửa lỗi câu) · Đọc hiểu · **Dịch** · **Viết luận** |

> Mỗi cấp còn có thêm bộ **Thi thử tổng hợp** (tính giờ, gom toàn bộ câu trắc nghiệm của cấp + bài viết nếu có).

## Chạy thử trên máy

Không cần cài gì. Mở trực tiếp `index.html` bằng trình duyệt, hoặc chạy một static server bất kỳ:

```bash
# Python 3
python -m http.server 8000
# rồi mở http://localhost:8000
```

> Lưu ý: giọng đọc tiếng Trung phụ thuộc vào giọng TTS có sẵn trên thiết bị (Chrome/Edge trên Windows, macOS, Android thường có sẵn). Nếu máy không có giọng Trung, câu nghe sẽ tự hiện chữ Hán để đọc thay.

## Đưa lên GitHub Pages

### Cách 1 — Dùng giao diện web GitHub

1. Tạo repository mới trên GitHub, ví dụ `tieng-trung-annanguyen`.
2. Ở trang repo chọn **Add file → Upload files**, kéo thả toàn bộ thư mục dự án (gồm `index.html`, `level.html`, `exam.html`, thư mục `assets/`, file `.nojekyll`…). Lưu ý file `.nojekyll` là file ẩn, nếu trang web tải không đúng hãy tạo lại bằng tay (nội dung để trống).
3. Vào **Settings → Pages**.
4. Mục **Build and deployment → Source** chọn **Deploy from a branch**.
5. Chọn branch `main`, thư mục `/ (root)` → **Save**.
6. Sau 1–2 phút, website sẽ có tại `https://<tên-tài-khoản>.github.io/tieng-trung-annanguyen/`.

### Cách 2 — Dùng Git (dòng lệnh)

```bash
git init
git add .
git commit -m "Tieng Trung AnnaNguyen: static site for HSK 1-9 mock tests"
git branch -M main
git remote add origin https://github.com/<tên-tài-khoản>/tieng-trung-annanguyen.git
git push -u origin main
```

Sau đó bật Pages như bước 3–6 ở trên.

> Nếu đặt repo tên `<tên-tài-khoản>.github.io` thì web sẽ chạy ngay ở địa chỉ gốc. Tất cả đường dẫn trong dự án đều là đường dẫn tương đối nên chạy được ở cả hai trường hợp.

## Cấu trúc thư mục

```
.
├── index.html              # Trang chủ: chọn cấp độ, dạng bài, lịch sử
├── level.html              # Trang chi tiết một cấp độ: các bộ đề
├── exam.html               # Trình làm bài (intro → làm bài → kết quả)
├── assets/
│   ├── css/style.css       # Toàn bộ giao diện, responsive, dark mode
│   ├── js/
│   │   ├── core.js         # Tiện ích chung: storage, theme, TTS, header/footer, metadata
│   │   ├── home.js         # Trang chủ
│   │   ├── level.js        # Trang cấp độ
│   │   └── exam.js         # Bộ máy thi: đếm giờ, chấm điểm, xem lại, luyện câu sai
│   └── data/
│       └── hsk1.js … hsk9.js   # Ngân hàng câu hỏi từng cấp độ
├── .nojekyll               # Bỏ qua Jekyll khi deploy GitHub Pages
├── LICENSE                 # MIT
└── README.md
```

## Thêm / sửa câu hỏi

Mỗi cấp độ nằm trong một file `assets/data/hskN.js`. Cấu trúc:

```js
window.HSK_DATA = window.HSK_DATA || {};
window.HSK_DATA[1] = {
  passages: {                    // đoạn văn dùng chung, tham chiếu bằng '@tên'
    p1: { zh: '…', py: '…phiên âm…' }
  },
  sets: {
    listening: { questions: [ /* … */ ] },
    vocab:     { questions: [ /* … */ ] },
    grammar:   { questions: [ /* … */ ] },
    reading:   { questions: [ /* … */ ] },
    translation: {},             // tuỳ cấp độ
    writing:   {}                // tuỳ cấp độ
  }
};
```

Các trường của một câu hỏi:

| Trường | Ý nghĩa |
| --- | --- |
| `t` | Loại câu: `listen`, `pinyin`, `hanzi`, `vocab`, `grammar`, `reading`, `idiom`, `synonym`, `translation`, `error`, `writing` |
| `q` | Đề bài (cho phép HTML, ví dụ `<span class="zh">…</span>`) |
| `o` | Mảng đáp án (có thể chứa HTML) |
| `k` | Chỉ số đáp án đúng (bắt đầu từ 0) |
| `e` | Giải thích đáp án |
| `a` | Câu tiếng Trung dùng cho audio (`listen`) |
| `p` | Đoạn văn: chuỗi trực tiếp hoặc `'@p1'` trỏ tới `passages.p1` |
| `pp` | Phiên âm đoạn văn (khi `p` là chuỗi trực tiếp) |
| `py` | Phiên âm của câu hỏi (hiện khi bật 拼音) |
| `m` | `1` nếu là câu tự luận (không tự chấm, không tính điểm) |
| `sample`, `min`, `ph` | Bài mẫu, yêu cầu độ dài, gợi ý cho câu `writing` |

Thêm bộ đề mới: thêm khóa vào `sets` (các khóa được hỗ trợ sẵn: `listening`, `vocab`, `grammar`, `reading`, `translation`, `writing`, và `full` luôn được tự sinh từ tất cả các bộ). Đáp án trắc nghiệm được đảo thứ tự ngẫu nhiên mỗi lần làm bài.

Meta cấp độ (tên, mô tả, màu, số từ vựng) nằm ở đầu `assets/js/core.js` trong `LEVELS`; thời gian làm đề tổng hợp nằm ở `FULL_MINUTES` trong `assets/js/exam.js`.

## Ghi chú kỹ thuật

- **Không phụ thuộc thư viện ngoài**, không gọi mạng, không analytics — chạy tốt offline, kể cả mở bằng `file://`.
- **Audio** dùng `window.speechSynthesis` với giọng `zh-CN`; tự chọn giọng Trung nếu máy có nhiều giọng.
- **Dữ liệu người dùng** chỉ nằm trong `localStorage` của trình duyệt (khóa `hsk.best.v1`, `hsk.history.v1`, `hsk.prefs.v1`). Nút “Xóa dữ liệu” ở trang chủ sẽ xóa toàn bộ.
- Nội dung câu hỏi được biên soạn theo khung từ vựng – ngữ pháp từng cấp HSK; đây là tài liệu luyện tập tham khảo, không phải đề thi chính thức.

## Giấy phép

MIT — xem [LICENSE](LICENSE).
