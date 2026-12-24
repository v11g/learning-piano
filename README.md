# Tập piano

Trang tĩnh để tập piano: bấm trên đàn thật, trang nghe qua micro (hoặc nhận MIDI) rồi báo đúng sai từng nốt. Không có máy chủ, không tài khoản. Âm thanh được xử lý trong trình duyệt, không ghi lại và không gửi đi đâu.

Dùng ngay: https://v11g.github.io/learning-piano/

45 bài học, 83 mục tập. 16 bài đầu là nền tảng chung, sau đó chia hai nhánh: **Đệm hát** (bài 17–23, 34–38) và **Cổ điển** (bài 24–33, 39–45). Trang **Chọn bài bắt đầu** (`#/chon-bai`) cho chơi vài câu ngắn rồi đề nghị bài hợp trình độ. Số bài tính theo thứ tự trong `course.js` nên bài mới luôn thêm vào cuối, để số bài đã in ra giấy không đổi.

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

## Cài như ứng dụng, chạy không cần mạng

`manifest.webmanifest` và `sw.js` biến trang thành ứng dụng cài được. Lần mở đầu tiên, `sw.js` tải toàn bộ tệp (khoảng 3 MB, có tiếng đàn, bộ nghe nốt, phông và PDF) vào máy; từ đó trang mở được khi mất mạng.

- Điện thoại: trang đầu có thẻ **Cài vào điện thoại**, hiện tới khi cài xong hoặc bấm đóng. Chrome trên Android mở hộp cài của máy; chỗ nào không có hộp đó thì hiện từng bước. Mục này luôn có trong **Cài đặt → Ứng dụng**.
- Máy tính, Chrome hoặc Edge: nút **Cài ứng dụng** ở cuối thanh bên và trong Cài đặt.
- iPhone, iPad: mở bằng Safari, bấm Chia sẻ, chọn **Thêm vào MH chính**. Bản cài giữ tiến độ riêng với Safari, nên tải tiến độ về trước rồi mở lại trong ứng dụng.

**Trước mỗi lần đẩy bản mới**, chạy:

```
node tools/make-offline.mjs
```

Lệnh này ghi lại danh sách tệp và mã băm trong `sw.js`. Người dùng cũ sẽ thấy thanh **Có bản mới** khi không ở màn hình tập hay bài kiểm tra, không bao giờ bị tải lại giữa lúc đang tập. Quên chạy thì `npm test` báo lỗi. Máy chủ còn giữ tệp cũ thì lần cài đó bị bỏ và thử lại sau, nên không trộn hai bản. Khi chạy ở `localhost`, chế độ này tắt; thêm `?sw` vào địa chỉ để thử.

Biểu tượng do `node tools/make-icons.mjs` vẽ (cần `npm install`): bản bo góc sẵn cho trình duyệt, bản tràn viền cho iPhone, bản thu hình vào giữa cho Android vì mỗi máy cắt một kiểu.

## Điều hướng

Năm nơi: **Trang đầu** (`#/`), **Bài học** (`#/lo-trinh`, `#/lo-trinh/dem-hat`, `#/lo-trinh/co-dien`), **Luyện tập** (`#/luyen`), **Bản nhạc** (`#/ban-nhac`), **Cài đặt** (`#/cai-dat`). Các địa chỉ cũ của bài học và mục tập giữ nguyên. `js/view/shell.js` chọn cách bày theo khung hình:

| Khung hình | Kiểu |
| --- | --- |
| Rộng từ 1100 px | Thanh bên có cả lộ trình, thu gọn được |
| 700 đến 1099 px, điện thoại nằm ngang | Dải hẹp bên trái |
| Dưới 700 px, cầm dọc | Hàng phím ở cạnh dưới |
| Màn hình tập, mọi cỡ | Không có điều hướng, nút quay lại về đúng chỗ đã mở |

Xem thử ở cỡ khác ngay trên máy tính: `tests/khung.html?rong=390&cao=844&may=android&nen=dark#/lo-trinh`. Khung này đổi được cỡ, nền tối và loại máy mà trang tưởng là đang chạy; nó không thay được một chiếc điện thoại thật.

## Chế độ tập trung

Ở màn hình tập, nốt đúng đầu tiên làm mờ tiêu đề và các nút; khi chơi theo nhịp thì ẩn ngay lúc đếm nếu đã có tiếng đàn vào. Còn lại khuông nhạc, phím, lời nhắc nốt cần bấm, vạch tiến độ và chấm báo đang nghe. `js/view/focus.js` lo việc này:

- **Bắt đầu** xin toàn màn hình. Máy không cho (Safari trên iPhone) thì vẫn chơi và vẫn ẩn nút.
- Chạm ngoài phím đàn, di chuột, Esc, Tab hoặc hết bài thì nút hiện lại, nằm đè lên trên để khuông nhạc không xê dịch. Chơi tiếp khoảng ba giây thì ẩn lại.
- Phần đang ẩn mang thuộc tính `inert`, nên không nhận chạm hay phím Tab. Lần chạm gọi nút ra không bấm vào thứ gì.
- Mất micro hoặc đàn điện thì nút hiện ngay, kèm lời báo, và ở đó cho tới khi nối lại. Đang chạy theo nhịp thì dừng.
- Màn hình không tự tắt trong lúc tập (Screen Wake Lock).
- Tắt ở bảng lựa chọn của màn hình tập (**Tự ẩn nút khi chơi**) hoặc trong **Cài đặt → Trong lúc chơi**.

Bài đọc nốt và bài kiểm tra đầu vào dùng chung chế độ này; bài kiểm tra chỉ làm mờ nút, không mở toàn màn hình.

## Cấu trúc

Không có bước build. Trình duyệt nạp thẳng các module trong `js/`.

```
index.html              trang chính
selftest.html           tự kiểm tra trình duyệt và bộ nghe
js/main.js              điều hướng theo phần sau dấu #
js/course/course.js     lộ trình, lời dẫn, hình minh họa, bài luyện đọc nốt
js/course/pieces.js     nốt nhạc của 83 mục tập
js/course/placement.js  các phần của bài kiểm tra đầu vào và cách chấm
js/course/path.js       bài bắt đầu, nhánh đã chọn, bài nên học tiếp
js/offline.js, sw.js    giữ tệp trong máy, báo bản mới, cài như ứng dụng
js/audio/               micro, bộ nhận nốt, tiếng đàn mẫu
js/input/hub.js         gom micro, MIDI, chuột, bàn phím thành một loại sự kiện
sheets/                 mọi bản nhạc trong một tệp PDF để in
js/practice/score.js    đọc nốt nhạc, chia ô nhịp, gộp hai tay thành từng bước
js/practice/fingering.js  điền số ngón còn thiếu
js/practice/match.js    so nốt nghe được với bản nhạc, chấm nhịp
js/view/shell.js        khung điều hướng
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

Lệnh này mở mọi màn hình và chơi hết mọi bài trong một trình duyệt giả lập. `tests/offline.test.mjs` thử `sw.js` với mạng bị ngắt và với hai bản nối nhau; `tests/old-progress.test.mjs` mở tiến độ lưu từ bản đầu. Đối chiếu nốt với LilyPond: `pip install lilypond mido`, rồi `python3 tools/check-with-lilypond.py`.

Đo bộ nghe: xem các tệp trong `tests/listening/` (`make-performances.mjs` → `render.py` → `measure.mjs`). Huấn luyện lại: `tools/training/`, chạy theo thứ tự `decode.py`, `synth.py`, `train.py`, `export.py`.

## Độ chính xác đã đo

Đo trên âm thanh giả lập: 1.364 lần gõ lấy từ 64 mục tập đầu tiên, dựng bằng một bộ tiếng piano không dùng lúc huấn luyện, có vang phòng, tạp âm, lệch dây và chỗ đánh nhầm cố ý. **Chưa đo với đàn thật trong phòng thật.** Trang đã được mở thử trong Chromium trên GitHub Pages, bản 2D; bản 3D mới được dựng thử ngoài trình duyệt.

| Điều kiện | Nốt đơn | Đủ mọi nốt của hợp âm hoặc hai tay | Đánh đúng mà bị báo sai | Bắt được nốt đánh nhầm |
| --- | --- | --- | --- | --- |
| Khô, gần micro | 100% | 99,2% | 0,2% | 100% |
| Phòng có vang | 99,9% | 98,3% | 0,9% | 100% |
| Phòng ồn (SNR 18 dB) | 96,6% | 95,6% | 0,4% | 96,5% |
| Micro laptop, đàn lệch 22 cent | 99,9% | 98,0% | 0,7% | 100% |

Trong bốn điều kiện, không có nốt đánh nhầm nào được tính là nốt đúng. Kết quả hiện ra khoảng 0,15 đến 0,17 giây sau khi gõ.

19 mục tập thêm sau được đo riêng (504 lần gõ, cùng bốn điều kiện): nốt đơn 91,3 đến 100%, đủ nốt của hợp âm hoặc hai tay 95,0 đến 97,5%, đánh đúng mà bị báo sai 0,6 đến 1,7%.

Khi hai tay chạy song song cách nhau đúng quãng tám, thỉnh thoảng trang không tách được hai nốt và chờ bạn bấm lại.

Chỗ yếu đã biết: khi bản nhạc yêu cầu hai nốt cách nhau một quãng tám mà bạn chỉ bấm một, trang vẫn cho qua khoảng 9 đến 16% số lần, vì hai nốt đó trùng bồi âm. MIDI không có điểm yếu này.

## Giới hạn

- Trang chấm cao độ và thời điểm gõ, cả trong bài kiểm tra đầu vào. Nó không chấm độ dài giữ phím, độ mạnh nhẹ, legato hay pedal.
- Số ngón in trên khuông là do người soạn ghi. Số ngón còn lại trên phím 3D do máy suy ra, nên có chỗ chưa phải cách tốt nhất.
- Tám giai điệu quen (Mary Had a Little Lamb, Hot Cross Buns, Ode to Joy, When the Saints, Twinkle, Joy to the World, Hänschen klein, Row Your Boat) được chép theo hiểu biết chung, chưa đối chiếu bản in. Schumann, Menuet Sol thứ, Musette và Arabesque đã đối chiếu với bản khắc của Mutopia; dấu láy và phần chơi lặp lại được lược bớt.
- Safari không có Web MIDI. Micro tai nghe Bluetooth cắt mất nhiều dải âm, nên dùng micro của máy hoặc micro cắm dây.

Giấy phép của thư viện, phông và tiếng đàn: xem `LICENSES.md`.
