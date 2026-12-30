# Tập piano

Trang tĩnh để tập piano: bấm trên đàn thật, trang nghe qua micro (hoặc nhận MIDI) rồi báo đúng sai từng nốt. Không có máy chủ, không tài khoản. Âm thanh được xử lý trong trình duyệt và không gửi đi đâu.

Dùng ngay: https://v11g.github.io/learning-piano/

97 bài học, 181 mục tập, chia theo cấp. Mỗi cấp có phần chung rồi hai nhánh, **Đệm hát** và **Cổ điển**:

- **Sơ cấp**: bài 1–16 chung, Đệm hát 17–23 và 34–38, Cổ điển 24–33 và 39–45.
- **Trung cấp**: bài 46–56 chung, Đệm hát 57–64, Cổ điển 65–71.
- **Cao cấp**: bài 72–81 chung, Đệm hát 82–89, Cổ điển 90–97.

Cấp sau mở khi đạt bài kiểm tra cuối cấp trước (`#/kiem-tra/so-cap`, `#/kiem-tra/trung-cap`). Bài kiểm tra hỏi những gì có trong phần chung và làm được lúc nào cũng được, nên người đã biết chơi không phải học lại từng bài. Mỗi phần tính riêng, đạt phần nào giữ phần đó, thử lại không giới hạn. Bài còn khóa vẫn hiện trong lộ trình kèm những việc còn lại. Khóa chỉ là để dẫn đường: tiến độ nằm trong trình duyệt của người học.

 Trang **Chọn bài bắt đầu** (`#/chon-bai`) cho chơi vài câu ngắn rồi đề nghị bài hợp trình độ. Số bài tính theo thứ tự trong `course.js` nên bài mới luôn thêm vào cuối, để số bài đã in ra giấy không đổi.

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

Sáu nơi: **Trang đầu** (`#/`), **Bài học** (`#/lo-trinh`, `#/lo-trinh/dem-hat`, `#/lo-trinh/co-dien`), **Nhạc lý** (`#/nhac-ly`), **Luyện tập** (`#/luyen`), **Bản nhạc** (`#/ban-nhac`), **Cài đặt** (`#/cai-dat`). Các địa chỉ cũ của bài học và mục tập giữ nguyên. `js/view/shell.js` chọn cách bày theo khung hình:

| Khung hình | Kiểu |
| --- | --- |
| Rộng từ 1100 px | Thanh bên có cả lộ trình, thu gọn được |
| 700 đến 1099 px, điện thoại nằm ngang | Dải hẹp bên trái |
| Dưới 700 px, cầm dọc | Hàng phím ở cạnh dưới |
| Màn hình tập, mọi cỡ | Không có điều hướng, nút quay lại về đúng chỗ đã mở |

Xem thử ở cỡ khác ngay trên máy tính: `tests/khung.html?rong=390&cao=844&may=android&nen=dark#/lo-trinh`. Khung này đổi được cỡ, nền tối và loại máy mà trang tưởng là đang chạy; nó không thay được một chiếc điện thoại thật.

## Ba kiểu xem khi tập

Nhóm nút **Kiểu xem** trên màn hình tập (điện thoại nằm ngang thì ở thanh dưới) đổi được cả giữa bài và được nhớ cho bài sau. Nghe và chấm thì như nhau ở cả ba:

| Kiểu | Trên màn hình | Dùng khi |
|---|---|---|
| **Nốt rơi** | Nốt rơi chiếm cả màn hình, tên nốt trên mọi phím và mọi khối (`js/view/stage-names.js`) | Tìm xem bài mới nằm ở đâu trên phím |
| **Cả hai** (mặc định) | Khuông nhạc ở trên, nốt rơi ở dưới | Tập hằng ngày |
| **Khuông nhạc** | Chỉ khuông nhạc, nốt to hơn khi điện thoại nằm ngang | Tập đọc |

- Ở **Khuông nhạc**, lời nhắc không nói tên nốt; vấp hai lần ở cùng một chỗ mới nói. Tên nốt mà các bài đầu khóa bật sẵn cũng ẩn, trừ khi người dùng tự bật **Tên nốt**.
- Ở **Nốt rơi**, màn hình hẹp thì trượt ngang theo bài để phím đủ rộng cho tên. Phím đen gọi thăng hay giáng theo cách bài viết. Kiểu này luôn vẽ 2D, vì nhìn thẳng thì khối thẳng hàng với phím và chữ dễ đọc.
- Bài luyện đọc nốt và các bài kiểm tra không có nút này.

Kiểm thử: `tests/looks.test.mjs`.

## Chế độ tập trung

Ở màn hình tập, nốt đúng đầu tiên làm mờ tiêu đề và các nút; khi chơi theo nhịp thì ẩn ngay lúc đếm nếu đã có tiếng đàn vào. Còn lại khuông nhạc, phím, lời nhắc nốt cần bấm, vạch tiến độ và chấm báo đang nghe. `js/view/focus.js` lo việc này:

- **Bắt đầu** xin toàn màn hình. Máy không cho (Safari trên iPhone) thì vẫn chơi và vẫn ẩn nút.
- Chạm ngoài phím đàn, di chuột, Esc, Tab hoặc hết bài thì nút hiện lại, nằm đè lên trên để khuông nhạc không xê dịch. Chơi tiếp khoảng ba giây thì ẩn lại.
- Phần đang ẩn mang thuộc tính `inert`, nên không nhận chạm hay phím Tab. Lần chạm gọi nút ra không bấm vào thứ gì.
- Mất micro hoặc đàn điện thì nút hiện ngay, kèm lời báo, và ở đó cho tới khi nối lại. Đang chạy theo nhịp thì dừng.
- Màn hình không tự tắt trong lúc tập (Screen Wake Lock).
- Tắt ở bảng lựa chọn của màn hình tập (**Tự ẩn nút khi chơi**) hoặc trong **Cài đặt → Trong lúc chơi**.

Bài đọc nốt và bài kiểm tra đầu vào dùng chung chế độ này; bài kiểm tra chỉ làm mờ nút, không mở toàn màn hình.

## Nhịp và phách

Mọi bài dạy nhịp dùng `js/view/beat-visual.js` (trong bài học: `beat(chú thích, số đếm, hàng, thêm)`): bóng chạm đất đúng từng số đếm, cú rơi vào phách mạnh cao hơn, thanh của mỗi nốt đầy dần theo thời gian, và phần Gõ theo chấm sớm hay trễ. Gõ bằng phím đàn (micro, USB MIDI), phím máy tính hoặc chạm vào hình. Lúc gõ theo trang chỉ phát tiếng nhịp để micro không nghe nhầm. Trễ đều qua micro được trừ đi.

- `unit: 8, group: 3` cho nhịp 6/8, 9/8: mỗi số đếm là một móc đơn, nhấn vào 1, 4, 7.
- `bar: 4` khi hình dài hơn một ô nhịp.
- `together: true` khi hai hàng là hai tay: thêm hàng Ghép, hai cao độ, chậm lại cho kịp gõ.
- Hàng có phần tử thứ ba là `"pedal"` chạy cùng hàng của tay, chỉ để xem, không chấm.

Kiểm thử: `tests/beat.test.mjs`.

## Nhạc lý

Phần tra cứu mở cho mọi người, không khóa theo cấp, không tính tiến độ. Toàn bộ nội dung nằm trong `js/theory/topics.js`: `GROUPS` là các nhóm, mỗi nhóm có danh sách chủ đề. Số thứ tự tính theo chỗ đứng, nên đổi thứ tự chỉ là dời dòng; `id` nằm trong địa chỉ `#/nhac-ly/<id>` thì giữ nguyên.

Mỗi chủ đề có một ý (`idea`), hình có tiếng (`look`), điều nên biết thêm (`more`), câu đố bấm phím (`ask`) và bài học để tập (`lessons`, ít nhất một bài sơ cấp vì sơ cấp không khóa). Đầu tệp ghi rõ các loại hình và cách viết câu đố. `js/view/theory-visuals.js` vẽ hình, `js/view/try-keys.js` lo phần bấm thử.

Kiểm thử: `tests/theory.test.mjs`.

## Tự đi tiếp

Đạt một bước (đúng từ 90%, bài ngắn được vấp một lần, chơi theo nhịp thì còn phải đều nhịp) là trang đếm 5 giây rồi tự mở bước kế, tay không phải rời phím đàn. `js/view/advance.js` lo phần đếm, `stepAfter` trong `js/course/path.js` chọn bước kế:

- Thứ tự: từng tay của một bản nhạc, bản kế trong bài, mục còn bỏ dở của bài đó, rồi bài học sau. Hết phần chung thì tới chỗ chọn nhánh, hết nhánh thì tới bài kiểm tra cuối cấp.
- Bấm **Tập tiếp** ở trang đầu, thanh bên, hoặc **Bài sau** cũng là đi theo lộ trình: trang của bài tự vào phần tập. Mở bài từ danh sách thì chỉ có nút **Tập ngay**.
- Sang bài học mới thì mở trang của bài, chờ 20 giây để xem hình minh họa (8 giây nếu bài không có hình), rồi vào bước đầu tiên.
- Chạm màn hình, cuộn hoặc chuyển sang ứng dụng khác thì đếm lại từ đầu. **Ở lại**, Esc và Tab mới dừng hẳn. Còn đánh đàn thì chờ thêm, cộng lại không quá 20 giây.
- Nhạc lý: đúng hết câu hỏi của một chủ đề thì tự mở chủ đề sau. Chủ đề không có câu hỏi thì bấm **Tiếp theo**.
- Dưới 90% thì ở lại. Ở bảng kết quả, đánh lại nốt đầu của bài là chơi lại, không cần chạm màn hình.
- Kho bản nhạc, luyện đọc nốt, và luyện nghe mở từ mục Luyện tập thì không tự đi đâu. Đang bật **Ghi lại lượt chơi** cũng vậy, để kịp lưu tệp.
- Tắt trong **Cài đặt → Khi đạt một bước**.

## Cấu trúc

Không có bước build. Trình duyệt nạp thẳng các module trong `js/`.

```
index.html              trang chính
selftest.html           tự kiểm tra trình duyệt và bộ nghe
js/main.js              điều hướng theo phần sau dấu #
js/course/course.js     lộ trình, lời dẫn, hình minh họa, bài luyện đọc nốt
js/course/pieces.js     nốt nhạc của Sơ cấp; pieces-trung-cap.js của Trung cấp; pieces-cao-cap.js của Cao cấp
js/course/course-trung-cap.js, course-cao-cap.js  lộ trình Trung cấp và Cao cấp
js/course/level-tests.js  bài kiểm tra cuối mỗi cấp
js/course/placement.js  các phần của bài kiểm tra đầu vào và cách chấm
js/course/path.js       cấp nào đang mở, bài bắt đầu, nhánh đã chọn, bài nên học tiếp
js/offline.js, sw.js    giữ tệp trong máy, báo bản mới, cài như ứng dụng
js/audio/               micro, bộ nhận nốt, tiếng đàn mẫu
js/input/hub.js         gom micro, MIDI, chuột, bàn phím thành một loại sự kiện
sheets/                 mọi bản nhạc trong một tệp PDF để in
js/practice/score.js    đọc nốt nhạc, chia ô nhịp, gộp hai tay thành từng bước
js/practice/fingering.js  điền số ngón còn thiếu
js/practice/match.js    so nốt nghe được với bản nhạc, chấm nhịp
js/theory/topics.js     nội dung phần nhạc lý
js/view/shell.js        khung điều hướng
js/view/                khuông nhạc (VexFlow), phím 3D (three.js), bản 2D dự phòng, các màn hình
js/store.js             tiến độ trong localStorage
tests/                  kiểm thử
tools/                  máy chủ thử, tạo PDF bản nhạc, đối chiếu LilyPond, huấn luyện bộ nhận nốt
```

### Tiếng đàn đi qua đâu

Trang đầu hỏi **đàn điện hay đàn cơ** (đổi lại được trong Cài đặt) rồi chỉ cách nối hợp với loại đàn.

**Đàn điện qua MIDI** là cách chắc nhất: trang nhận đúng từng phím. Web MIDI có trong Chrome, Edge, Opera, Firefox trên máy tính và Chrome, Samsung Internet trên Android; Safari, iPhone và iPad không có. Đã cho phép một lần thì các lần sau trang tự nối lại. Cổng ảo như *Midi Through* bị bỏ qua, vì nếu coi là đàn thì micro sẽ không được nghe.

**Micro**: `microphone.js` mở micro với khử vọng, lọc ồn và tự chỉnh âm lượng đều tắt → `capture-worklet.js` → `listener-worker.js` → `note-listener.js`. Bộ nghe tìm lúc phổ âm thanh tăng vọt, lấy 128 ms sau và trước lúc đó, rồi cho mạng nhỏ (~24 nghìn trọng số) đoán nốt nào *vừa* được gõ. Nó cũng đo từng nốt to lên bao nhiêu dB, và biết lúc luồng tiếng bị máy làm hụt. Tiếng nhịp nằm trên 7 kHz còn bộ nghe chỉ xét dưới 5,5 kHz, nên thu phải tiếng nhịp cũng không nhầm. Khi trang tự phát tiếng đàn mẫu thì micro bị bỏ qua.

### Cách chấm

`js/practice/match.js`. Phím từ MIDI được chấm chặt. Tiếng qua micro thì không chắc là không trừ điểm:

- **Chờ nốt đúng**: nốt đang chờ được nhận với ngưỡng thấp. Một nốt lạ mới chỉ là nghi ngờ; nó bị tính là gõ nhầm khi đủ rõ, thật sự to lên, và nốt đúng không tới trong 0,35 giây sau đó. Nốt cũ đang ngân không bị tính là sai, cũng không được tính là đã đánh lại.
- **Theo nhịp**: đúng nốt và đúng nhịp là hai con số riêng. Hết bài, trang ghép cả lượt chơi với bản nhạc theo thứ tự, nên khựng một chỗ không làm hỏng các nốt sau. Lệch đều một phía được coi là độ trễ của máy. Muốn đạt thì cần 90% nốt đúng và ba phần tư số nốt còn theo được nhịp.

### Khi trang nghe sai

Trong bảng lựa chọn của màn hình tập có nút **Ghi lại lượt chơi**, tắt sẵn. Bật lên rồi chơi hết bài, bảng kết quả có nút lưu một tệp `.wav`: tiếng thu từ micro, kèm những nốt trang nghe được và cách chấm. Tệp chỉ nằm trong máy người chơi. Đọc lại bằng `node tests/listening/read-recording.mjs tệp.wav`.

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

## Kho bản nhạc

`#/ban-nhac` mở mọi bài, không khóa theo cấp, và chỉ được nạp khi vào trang. Kho chia hai phần: **Nhạc mở rộng** (`#/ban-nhac`) và **Nhạc trong bài học** (`#/ban-nhac?phan=bai-hoc`). Trong mỗi phần lọc được theo kiểu chơi: `kieu=dem-hat`, `kieu=co-dien`, `kieu=piano-moi` cho piano đương đại có giấy phép Creative Commons (chỉ ở Nhạc mở rộng), hoặc `kieu=khac` cho dân ca, bài hát xưa và bài tập của phần chung. Bộ lọc nằm trong địa chỉ, ví dụ `#/ban-nhac?nuoc=viet&kieu=dem-hat`; địa chỉ cũ dùng `loai` vẫn mở đúng. Mỗi bài có trang riêng: `#/ban-nhac/lemon/3g` là bài Lemon, mức 3, giọng gốc; thêm `d` là đủ cả bài. Tập một bài trong kho không làm qua cấp nào.

- `js/library/songs-*.js`: nhạc mới, chỉ có **vòng hợp âm từng đoạn**. `accompany.js` dựng phần đệm hai tay ba mức từ ba mẫu chung. Không chép giai điệu, lời, câu dạo hay bè trầm của bài hát còn bản quyền. Nguồn: [docs/nguon-hop-am.md](docs/nguon-hop-am.md).
- `js/library/tunes.js`: giai điệu thuộc phạm vi công cộng. `tune.js` soạn hai tay ba mức. Nguồn và lý do được dùng: [docs/nguon-giai-dieu.md](docs/nguon-giai-dieu.md).
- `js/library/catalog.js`: gộp danh mục, tìm và lọc.
- `js/library/own.js` và `js/library/open/`: nút **Mở bản nhạc của bạn**, đọc MusicXML (`.musicxml`, `.xml`, `.mxl`) và MIDI ngay trong trình duyệt. Tệp gốc nằm trong IndexedDB của máy đó, không gửi đi đâu, không nằm trong tệp tiến độ tải về. Đoạn lặp được viết liền. Chỗ nào bị giản lược (nốt hoa mỹ, dấu quay lại D.C. và D.S., bè viết gộp, bản thu tay phải làm tròn) thì trang của bài nói rõ. Giới hạn: tệp 10 MB, 400 ô nhịp.
- Bài sắp thêm và tình trạng: [docs/danh-sach-cho.md](docs/danh-sach-cho.md).

## Kiểm thử

```
npm install
npm test
```

Lệnh này mở mọi màn hình và chơi hết mọi bài trong một trình duyệt giả lập. `tests/offline.test.mjs` thử `sw.js` với mạng bị ngắt và với hai bản nối nhau; `tests/old-progress.test.mjs` mở tiến độ lưu từ bản đầu. Đối chiếu nốt với LilyPond: `pip install lilypond mido`, rồi `python3 tools/check-with-lilypond.py`.

Đo bộ nghe trên trọn bài: `tests/listening/`, chạy `scores.mjs` → `runs.py` → (`glitch.py`) → `listen.mjs` → `score.mjs` và `tempo-audio.mjs`. Huấn luyện lại: `tools/training/`, chạy `decode.py`, `soundfont.mjs`, `bank.py` → `synth.py` + `train.py` (bản đầu) → `scenes.py` + `finetune.py` (học thêm) → `export.py`.

## Độ chính xác đã đo

Một số bài có hợp âm hay nốt trầm lặp liên tục, micro không tách được từng lần gõ lại (bài 71 sót 72% số lần). Với bài có `listen: "main"`, trang chấm giai điệu, nốt trầm và chỗ đổi hợp âm khi nghe bằng micro (sót 7%), còn nối MIDI thì chấm từng nốt. Đó là hai prelude của Chopin ở Trung cấp, và ở Cao cấp là Maple Leaf Rag, đệm gospel, prelude Đô thứ của Chopin, Für Elise từ đoạn nốt trầm lặp, Sonata Ánh trăng, Träumerei, Nocturne, Clair de lune.

Hai nốt cách nhau một quãng tám bấm cùng lúc thì trùng bồi âm. Khi bản nhạc yêu cầu cả hai, micro nghe ra một nốt là trang nhận luôn nốt kia; MIDI vẫn đòi đủ hai phím.

Đo trên **âm thanh dựng từ tiếng đàn thật thu sẵn**, chưa phải người thật chơi trước micro thật. Mỗi lượt là trọn một mục tập, chơi như người mới: tay không đều, giữ phím chồng lên nhau, có lúc khựng. Tiếng đi qua loa của đàn, phòng, micro laptop hoặc điện thoại, tạp âm 14 đến 45 dB, bộ khử ồn, tự chỉnh âm lượng, tai nghe Bluetooth. Chín cây đàn dùng để đo **không có trong dữ liệu huấn luyện**.

| 270 lượt, bài 1–16 | Trước: đánh đúng cả bài và được trọn điểm | Nay | Bắt được nốt nhầm thật |
| --- | --- | --- | --- |
| Đàn cơ | 85% | 100% | 98% |
| Đàn điện, tiếng piano | 91% | 100% | 100% |
| Đàn điện, tiếng piano điện | 88% | 100% | 96% |
| Đàn phím nhỏ | 84% | 100% | 98% |
| Cả bốn nhóm, máy bị hụt tiếng liên tục | 50% | 99,5% | 94% |
| Bài 17–45, nhiều hợp âm và hai tay | 76% | 99% | 94% |
| Bài 46–71 (Trung cấp), có cả pedal | chưa có | 100% | 95% |
| Bài 72–97 (Cao cấp), khoảng 40 lần gõ mỗi lượt | chưa có | 98% | 96% |

Khoảng 2% số lần gõ (6% ở các bài 17–45, 7% ở Trung cấp, 4% ở Cao cấp nhờ cách nhận quãng tám và nốt trầm lặp nói trên) trang chưa nghe ra và chờ bấm lại; chỗ đó không bị trừ điểm.

Theo nhịp, người chơi đúng mọi nốt nhưng lệch nhịp và đôi khi khựng: trước đây 84% số nốt được nhận, nay 98%.

So với thư viện có tiếng, cùng cách chấm mới, trên các bài một tay (34 lượt). Số trong bảng là phần trăm lượt đánh đúng được trọn điểm:

| | Bình thường | Máy bị hụt tiếng | Ghi chú |
| --- | --- | --- | --- |
| Bộ nghe này | 100% | 100% | 0,13 MB, báo sau khoảng 0,15 giây |
| [Basic Pitch](https://github.com/spotify/basic-pitch) của Spotify | 50% | 9% | gần như không sót nốt nào, nhưng hay thêm nốt không có; Apache-2.0 |
| [CREPE](https://github.com/marl/crepe) bản nhỏ | 56% | 6% | chỉ nghe được một nốt một lúc |
| [pitchy](https://github.com/ianprime0509/pitchy) | 65% | 6% | chỉ nghe được một nốt một lúc |

Basic Pitch được chạy trên cả bản thu, tức là được nghe trước cả phần sau, và dùng ngưỡng mặc định. Bộ nghe này có lợi thế là được huấn luyện cho đúng việc này. Onsets and Frames của Magenta chưa thử được vì không tải được mô hình.

Chỗ yếu đã biết: khi bản nhạc yêu cầu hai nốt cách nhau một quãng tám mà bạn chỉ bấm một, trang vẫn cho qua. Bè giữa của nhạc dày, đạp pedal thì nghe kém hơn hẳn. MIDI không có hai điểm yếu này.

## Giới hạn

- Trang chấm cao độ và thời điểm gõ, cả trong bài kiểm tra đầu vào. Nó không chấm độ dài giữ phím, độ mạnh nhẹ, legato hay pedal.
- Số ngón in trên khuông là do người soạn ghi. Số ngón còn lại trên phím 3D do máy suy ra, nên có chỗ chưa phải cách tốt nhất.
- Tám giai điệu quen (Mary Had a Little Lamb, Hot Cross Buns, Ode to Joy, When the Saints, Twinkle, Joy to the World, Hänschen klein, Row Your Boat) được chép theo hiểu biết chung, chưa đối chiếu bản in. Các tác phẩm Trung cấp đã được so từng nốt bằng máy với một bản khắc khác: Burgmüller, Tchaikovsky, Satie, Schumann, Chopin với bản của Mutopia, Bach với bản CC0 của Noctave; giai điệu Foster và dân ca với kho mẫu của music21. Ở Cao cấp, Bach BWV 847 và 855, Joplin, Mozart ô 1–12 đã so bằng máy với bản MusicXML; Chopin op. 28 số 20, Träumerei, Clair de lune so bằng máy với bản gõ lại từ mã nguồn của Mutopia; Invention số 1, Für Elise trọn bài, Sonata Ánh trăng ô 1–69 và Nocturne ô 1–8 cũng đã so bằng máy theo cách đó; Mozart ô 13–28 so từng ô với mã nguồn của Mutopia. Schumann Melodie, Menuet Sol thứ, Musette và Arabesque đã đối chiếu với bản khắc của Mutopia; dấu láy và phần chơi lặp lại được lược bớt.
- Micro tai nghe Bluetooth cắt mất nhiều dải âm, nên dùng micro của máy hoặc micro cắm dây.

Giấy phép của thư viện, phông và tiếng đàn: xem `LICENSES.md`.
