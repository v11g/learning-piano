# Tập piano

Trang tĩnh để tập piano: bấm trên đàn thật, trang nghe qua micro (hoặc nhận MIDI) rồi báo đúng sai từng nốt. Không có máy chủ, không tài khoản. Âm thanh được xử lý trong trình duyệt, không ghi lại và không gửi đi đâu.

## Chạy trên máy

```
node tools/serve.mjs
```

Mở http://localhost:8080. Mở thẳng `index.html` bằng `file://` sẽ không chạy, vì trình duyệt chặn module và micro ở đó. Không có Node thì dùng `python3 -m http.server 8080`.

Lần đầu trên một máy hoặc trình duyệt mới, mở `http://localhost:8080/selftest.html` và bấm **Chạy kiểm tra**.

## Đưa lên GitHub Pages

1. Tạo một repository và đẩy toàn bộ thư mục này lên nhánh `main`.
2. Vào **Settings → Pages**, chọn **Deploy from a branch**, nhánh `main`, thư mục `/ (root)`.
3. Mở `https://<tên>.github.io/<repository>/`.

Mọi đường dẫn đều tương đối nên chạy được ở thư mục con. Trang có HTTPS nên micro dùng được. Tệp `.nojekyll` có sẵn để Pages phục vụ nguyên trạng. Máy chủ tĩnh nào khác cũng được, miễn có HTTPS.

## Cấu trúc

Không có bước build. Trình duyệt nạp thẳng các module trong `js/`.

```
index.html              trang chính
selftest.html           tự kiểm tra trình duyệt và bộ nghe
js/main.js              điều hướng theo phần sau dấu #
js/course/course.js     lộ trình, lời dẫn, hình minh họa, bài luyện đọc nốt
js/course/pieces.js     nốt nhạc của 64 mục tập
js/audio/               micro, bộ nhận nốt, tiếng đàn mẫu
js/input/hub.js         gom micro, MIDI, chuột, bàn phím thành một loại sự kiện
sheets/                 mọi bản nhạc trong một tệp PDF để in
js/practice/score.js    đọc nốt nhạc, chia ô nhịp, gộp hai tay thành từng bước
js/practice/fingering.js  điền số ngón còn thiếu
js/practice/match.js    so nốt nghe được với bản nhạc, chấm nhịp
js/view/                khuông nhạc (VexFlow), phím 3D (three.js), bản 2D dự phòng, các màn hình
js/store.js             tiến độ trong localStorage
tests/                  kiểm thử
tools/                  máy chủ thử, tạo PDF bản nhạc, đối chiếu LilyPond, huấn luyện bộ nhận nốt
```

### Tiếng đàn đi qua đâu

`microphone.js` mở micro với khử vọng, lọc ồn và tự chỉnh âm lượng đều tắt → `capture-worklet.js` → `listener-worker.js` → `note-listener.js`. Bộ nghe tìm lúc phổ âm thanh tăng vọt, lấy 128 ms sau và trước lúc đó, rồi cho mạng nhỏ (~24 nghìn trọng số) đoán nốt nào *vừa* được gõ. `match.js` biết bản nhạc đang chờ nốt gì nên dùng ngưỡng thấp cho nốt đang chờ và ngưỡng cao cho nốt lạ.

Tiếng nhịp nằm trên 7 kHz còn bộ nghe chỉ xét dưới 5,5 kHz, nên micro thu phải tiếng nhịp cũng không nhầm. Khi trang tự phát tiếng đàn mẫu thì micro bị bỏ qua.

## Thêm bài

Thêm một mục vào `js/course/pieces.js`, rồi thêm id của nó vào `play` của một bài trong `js/course/course.js`:

```js
{
  id: "vi-du", title: "Ví dụ", key: "C", time: "4/4", tempo: 72,
  R: ly`c4-1 d e f | g2-5 g |`,
  L: ly`<c e g>1 | <c e g> |`,
}
```

Cú pháp là phần nhỏ của LilyPond `\relative`, mô tả ở đầu `js/practice/score.js`. Vạch nhịp lệch hoặc hai tay dài khác nhau sẽ báo lỗi ngay. Chỉ thêm nhạc bạn có quyền dùng.

Sau khi thêm hoặc sửa bài, tạo lại tệp PDF để in bằng `python3 tools/make-sheets.py` (cần `pip install lilypond pymupdf fonttools brotli`).

## Kiểm thử

```
npm install
npm test
```

Lệnh này mở mọi màn hình và chơi hết mọi bài trong một trình duyệt giả lập. Đối chiếu nốt với LilyPond: `pip install lilypond mido`, rồi `python3 tools/check-with-lilypond.py`.

Đo bộ nghe: xem các tệp trong `tests/listening/` (`make-performances.mjs` → `render.py` → `measure.mjs`). Huấn luyện lại: `tools/training/`, chạy theo thứ tự `decode.py`, `synth.py`, `train.py`, `export.py`.

## Độ chính xác đã đo

Đo trên âm thanh giả lập: 1.364 lần gõ lấy từ chính các bài trong khóa, dựng bằng một bộ tiếng piano không dùng lúc huấn luyện, có vang phòng, tạp âm, lệch dây và chỗ đánh nhầm cố ý. **Chưa đo với đàn thật trong phòng thật.** Trang đã được mở thử trong Chromium trên GitHub Pages, bản 2D; bản 3D mới được dựng thử ngoài trình duyệt.

| Điều kiện | Nốt đơn | Đủ mọi nốt của hợp âm hoặc hai tay | Đánh đúng mà bị báo sai | Bắt được nốt đánh nhầm |
| --- | --- | --- | --- | --- |
| Khô, gần micro | 100% | 99,2% | 0,2% | 100% |
| Phòng có vang | 99,9% | 98,3% | 0,9% | 100% |
| Phòng ồn (SNR 18 dB) | 96,6% | 95,6% | 0,4% | 96,5% |
| Micro laptop, đàn lệch 22 cent | 99,9% | 98,0% | 0,7% | 100% |

Trong bốn điều kiện, không có nốt đánh nhầm nào được tính là nốt đúng. Kết quả hiện ra khoảng 0,15 đến 0,17 giây sau khi gõ.

Chỗ yếu đã biết: khi bản nhạc yêu cầu hai nốt cách nhau một quãng tám mà bạn chỉ bấm một, trang vẫn cho qua khoảng 9 đến 16% số lần, vì hai nốt đó trùng bồi âm. MIDI không có điểm yếu này.

## Giới hạn

- GitHub Pages cho trình duyệt giữ tệp cũ khoảng 10 phút, nên sau khi đẩy bản mới có thể phải chờ rồi tải lại trang.
- Trang chấm cao độ và thời điểm gõ. Nó không chấm độ dài giữ phím, độ mạnh nhẹ, legato hay pedal.
- Số ngón in trên khuông là do người soạn ghi. Số ngón còn lại trên phím 3D do máy suy ra, nên có chỗ chưa phải cách tốt nhất.
- Tám giai điệu quen (Mary Had a Little Lamb, Hot Cross Buns, Ode to Joy, When the Saints, Twinkle, Joy to the World, Hänschen klein, Row Your Boat) được chép theo hiểu biết chung, chưa đối chiếu bản in.
- Safari không có Web MIDI. Micro tai nghe Bluetooth cắt mất nhiều dải âm, nên dùng micro của máy hoặc micro cắm dây.

Giấy phép của thư viện, phông và tiếng đàn: xem `LICENSES.md`.
