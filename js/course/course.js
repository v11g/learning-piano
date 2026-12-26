/**
 * Lộ trình học. Mỗi bài có:
 *   look  hình minh họa có tiếng: demo (khuông nhạc + phím đàn), beat (độ dài nốt, bóng nảy, gõ theo)
 *   play  các mục tập, theo id trong pieces.js; `hands` là cách tập đề nghị theo thứ tự
 *   ears  các bài luyện nghe, theo id trong EARS
 *   also  bài của nhánh kia nên xem kèm: [id, lý do]
 * Chặng có `branch` thuộc một trong hai nhánh, không có thì thuộc phần chung. `level` là cấp, mặc định Sơ cấp. Số bài tính theo thứ tự trong tệp này,
 * nên chặng mới thêm vào cuối để số bài đã in ra giấy không đổi.
 */
import { BOTH, LEFT, RIGHT, beat, demo, ly } from "./course-parts.js";
import { TRUNG_CAP_STAGES } from "./course-trung-cap.js";
import { CAO_CAP_STAGES } from "./course-cao-cap.js";

/** Ba cấp, học lần lượt. Cấp sau mở khi đạt bài kiểm tra của cấp trước, xem levels.js. */
export const LEVELS = [
  { id: "so-cap", title: "Sơ cấp", common: "Nền tảng", about: "Đọc nốt, ghép hai tay, gam và hợp âm đầu tiên." },
  { id: "trung-cap", title: "Trung cấp", common: "Phần chung", about: "Nhiều giọng hơn, pedal nối, hợp âm bảy, hai bè trong một tay, rồi Bach, Burgmüller, Satie, Schumann, Chopin.",
    branches: {
      "dem-hat": "Vòng ii V I, vỏ hợp âm, rải và đệm dồn nhịp, bass đi, đàn giai điệu cùng hợp âm, sang giọng giữa bài.",
      "co-dien": "Burgmüller, Satie, Schumann và hai prelude của Chopin, thêm quãng ba đôi và quãng tám.",
    },
  },
  { id: "cao-cap", title: "Cao cấp", common: "Phần chung", about: "Gam ở mọi giọng, đa nhịp, quãng tám, ba tầng tiếng, rồi Chopin, Bach và Mozart.",
    branches: {
      "dem-hat": "Hợp âm chín, thay hợp âm, stride, ragtime, gospel, câu nối, ứng tác, và một bài soạn trọn vẹn.",
      "co-dien": "Für Elise trọn bài, Bach, Sonata Ánh trăng, Träumerei, Nocturne của Chopin, Clair de lune.",
    },
  },
];

export const BRANCHES = [
  { id: "dem-hat", title: "Đệm hát", about: "Đệm cho người hát bằng hợp âm: các kiểu đệm, đổi giọng cho vừa tầm hát, nghe đoán hợp âm." },
  { id: "co-dien", title: "Cổ điển", about: "Chơi tác phẩm viết cho piano: sắc thái, pedal, luyện ngón, rồi Petzold, Clementi, Schumann, Burgmüller." },
];

export const STAGES = [
  {
    title: "Đọc nốt, từng tay",
    lessons: [
      {
        id: "nam-not-khoa-sol", title: "Năm nốt đầu ở khóa Sol", names: true,
        goal: "Đọc Đô, Rê, Mi, Fa, Sol và bấm bằng năm ngón tay phải.",
        look: [demo("Khóa Sol đánh dấu dòng 2 là nốt Sol. Lên một dòng hoặc một khe là lên một bậc.", { R: ly`c4-1 d-2 e-3 f-4 | g1-5 |` })],
        play: [["nam-not-phai", RIGHT]],
      },
      {
        id: "do-dai-not", title: "Nốt đen, nốt trắng, nốt tròn", names: true,
        goal: "Giữ đúng 1, 2 và 4 phách.",
        look: [beat("Nốt tròn dài bằng hai nốt trắng, bằng bốn nốt đen.", 4, [["Tròn", [4]], ["Trắng", [2, 2]], ["Đen", [1, 1, 1, 1]]], { first: 2 })],
        play: [["ba-truong-do", RIGHT], ["mary-phai", RIGHT]],
      },
      {
        id: "khoa-fa", title: "Khóa Fa cho tay trái", names: true,
        goal: "Đọc năm nốt từ Đô trầm và bấm bằng tay trái.",
        look: [demo("Hai chấm của khóa Fa kẹp dòng 4, đó là nốt Fa. Tay trái: ngón 5 ở Đô, ngón 1 ở Sol.", { L: ly`c4-5 d-4 e-3 f-2 | g1-1 |` })],
        play: [["hot-cross-trai", LEFT], ["mary-trai", LEFT]],
      },
      {
        id: "nhip-ba", title: "Nhịp 3/4 và dấu lặng", names: true,
        goal: "Đếm ba phách một ô, nhấc tay ở dấu lặng.",
        look: [beat("Một ô 3/4 có ba phách. Dấu chấm cộng thêm nửa độ dài: trắng chấm là 3 phách.", 3, [["Trắng chấm", [3]], ["Trắng, lặng", [2, -1]], ["Đen", [1, 1, 1]]], { first: 2 })],
        play: [["nhip-ba-phai", RIGHT], ["nhip-ba-trai", LEFT]],
      },
    ],
  },
  {
    title: "Ghép hai tay",
    lessons: [
      {
        id: "noi-tiep", title: "Hai tay nối tiếp",
        goal: "Tay này dừng thì tay kia vào, không hở nhịp.",
        look: [demo("Khuông trên cho tay phải, khuông dưới cho tay trái. Đọc cả hai cùng lúc từ trái sang.", { R: ly`c4-1 d e f | R1 | c1-1 |`, L: ly`R1 | c4-5 d e f | c1 |` })],
        play: [["noi-tiep", BOTH]],
      },
      {
        id: "cung-luc", title: "Hai tay cùng lúc",
        goal: "Tay trái giữ nốt dài, tay phải chơi giai điệu.",
        look: [demo("Hai nốt thẳng hàng dọc thì bấm cùng lúc.", { R: ly`e4-3 e f g-5 | g f e d |`, L: ly`c1-5 | g'1-1 |` })],
        play: [["ode-ngan", BOTH]],
      },
      {
        id: "moc-don", title: "Nốt móc đơn",
        goal: "Chia đều một phách thành hai.",
        look: [beat("Đếm: 1 và 2 và 3 và 4 và. Phách không nhanh lên, chỉ có nhiều nốt hơn.", 4, [["Đen", [1, 1, 1, 1]], ["Móc đơn", [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5]]])],
        play: [["moc-don", RIGHT], ["chay-moc-don", BOTH]],
      },
      {
        id: "cham-doi", title: "Nốt đen chấm dôi",
        goal: "Chơi mẫu dài, ngắn: một phách rưỡi rồi nửa phách.",
        look: [beat("Móc đơn vào đúng chữ “và” của phách 2.", 4, [["Đếm", [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5]], ["Đen chấm, móc", [1.5, 0.5, 2]]])],
        play: [["cham-doi", RIGHT], ["ode-du", BOTH]],
      },
      {
        id: "chieu-tay", title: "Ngược chiều và cùng chiều",
        goal: "Hai tay cùng chạy móc đơn mà không lệch nhau.",
        look: [demo("Ngược chiều: hai tay dùng cùng số ngón, nên dễ hơn.", { R: ly`c4-1 d-2 e-3 f-4 | g1-5 |`, L: ly`c4-1 b-2 a-3 g-4 | f1-5 |` })],
        play: [["nguoc-chieu", BOTH], ["cung-chieu", BOTH]],
      },
      {
        id: "ba-hop-am", title: "Hợp âm C, F, G ở tay trái",
        goal: "Đổi giữa ba hợp âm mà giữ nguyên hình bàn tay 5-3-1.",
        look: [demo("Lấy một phím trắng, bỏ một phím, lấy một phím: Đô, Mi, Sol là hợp âm C.", { L: ly`c4-5 e-3 g-1 r | <c, e g>1 |` })],
        play: [["ba-hop-am", LEFT], ["saints", BOTH], ["jingle-bells", BOTH]],
      },
    ],
  },
  {
    title: "Di chuyển trên phím",
    lessons: [
      {
        id: "doi-the-tay", title: "Đổi thế tay",
        goal: "Dời bàn tay ở cuối câu nhạc mà không trễ nhịp.",
        look: [demo("Sau nốt trắng Sol, đặt ngón 4 vào Fa.", { R: ly`c4-1 c g'-4 g | a-5 a g2-4 | f4-4 f e-3 e | d-2 d c2-1 |` })],
        play: [["twinkle", BOTH]],
      },
      {
        id: "gam-do", title: "Luồn ngón và gam Đô trưởng",
        goal: "Chơi tám nốt liền bằng năm ngón.",
        look: [demo("Đi lên: sau ngón 3 ở Mi, ngón cái luồn dưới lòng bàn tay sang Fa.", { R: ly`c4-1 d-2 e-3 f-1 | g-2 a-3 b-4 c-5 |` }), demo("Tay trái đi lên: sau ngón 1 ở Sol, ngón 3 vắt qua sang La.", { L: ly`c4-5 d-4 e-3 f-2 | g-1 a-3 b-2 c-1 |` })],
        play: [["luon-ngon", RIGHT], ["gam-do-phai", RIGHT], ["gam-do-trai", LEFT], ["gam-do-nguoc", BOTH], ["gam-do-hai-tay", BOTH]],
      },
      {
        id: "joy", title: "Gam trong một giai điệu",
        goal: "Dùng gam Đô đi xuống trong một câu nhạc thật.",
        look: [], play: [["joy", BOTH]],
      },
      {
        id: "phim-den", title: "Dấu thăng, dấu giáng",
        goal: "Nhận ra dấu hóa và bấm đúng phím đen.",
        look: [demo("Dấu thăng lên nửa cung, dấu giáng xuống nửa cung. Dấu có hiệu lực tới hết ô nhịp.", { R: ly`f4-2 fis-3 g2-4 | b4-4 bes-3 a2-2 |` })],
        play: [["nua-cung", RIGHT], ["phim-den", BOTH]],
      },
      {
        id: "giong-sol", title: "Giọng Sol trưởng",
        goal: "Nhớ Fa thăng khi hóa biểu có một dấu thăng.",
        look: [demo("Dấu thăng ở đầu khuông áp dụng cho mọi nốt Fa trong bài.", { key: "G", R: ly`g4-1 a-2 b-3 c-1 | d-2 e-3 fis-4 g-5 |` })],
        play: [["gam-sol", BOTH], ["amazing-grace", BOTH]],
      },
      {
        id: "giong-fa", title: "Giọng Fa trưởng",
        goal: "Nhớ Si giáng, và ngón 4 ở Si giáng khi tay phải chạy gam.",
        look: [demo("Tay phải đi lên: 1 2 3 4 rồi mới luồn ngón cái sang Đô.", { key: "F", R: ly`f4-1 g-2 a-3 bes-4 | c-1 d-2 e-3 f-4 |` })],
        play: [["gam-fa", BOTH], ["auld-lang-syne", BOTH]],
      },
    ],
  },
  {
    title: "Hợp âm và phần đệm", branch: "dem-hat",
    lessons: [
      {
        id: "vong-dem", title: "Vòng C, G, Am, F để đệm hát",
        goal: "Đổi hợp âm hai phách một lần, tay trái giữ nốt trầm.",
        look: [demo("Tay phải bấm hợp âm, tay trái bấm nốt gốc.", { absolute: true, chords: "C G | Am F", R: ly`<c' e' g'>2 <g' b' d''> | <a' c'' e''> <f' a' c''> |`, L: ly`c2-1 g,-4 | a,-3 f,-5 |` })],
        play: [["vong-dem-hat", BOTH]],
        also: [["pedal", "Giữ tiếng liền khi đổi hợp âm."]],
      },
      {
        id: "the-dao", title: "Thể đảo của hợp âm",
        goal: "Đổi hợp âm mà tay chỉ nhích một, hai phím.",
        look: [demo("Cùng ba nốt Đô, Mi, Sol, đổi nốt thấp nhất là đổi thể.", { chords: "C | C/E | C/G", R: ly`<c-1 e-3 g-5>1 | <e-1 g-2 c-5> | <g-1 c-3 e-5> |` })],
        play: [["ba-the", RIGHT], ["doi-hop-am-gan", BOTH], ["twinkle-the-dao", BOTH]],
      },
      {
        id: "dem-ba-phach", title: "Đệm nhịp 3/4",
        goal: "Nốt trầm ở phách 1, hợp âm nhẹ ở phách 2 và 3.",
        look: [demo("Một nốt trầm, hai lần hợp âm.", { time: "3/4", L: ly`c4-5 <e-3 g-1> <e g> | b-5 <d-3 g-1> <d g> |` })],
        play: [["dem-ba", LEFT], ["brahms", BOTH]],
      },
      {
        id: "alberti", title: "Bè đệm Alberti",
        goal: "Rải hợp âm theo thứ tự thấp, cao, giữa, cao.",
        look: [demo("Hợp âm C rải thành: Đô, Sol, Mi, Sol.", { L: ly`c8-5 g'-1 e-3 g c, g' e g |` })],
        play: [["alberti", LEFT], ["hanschen", BOTH]],
      },
      {
        id: "hop-am-thu", title: "Hợp âm thứ và ba kiểu đệm",
        goal: "Chơi cùng một vòng hợp âm theo ba kiểu.",
        look: [demo("Hợp âm thứ: nốt giữa thấp hơn nửa cung. C là Đô Mi Sol, Am là La Đô Mi.", { absolute: true, chords: "C | Am", R: ly`<c'-1 e'-3 g'-5>1 | <a-1 c'-3 e'-5> |` })],
        play: [["hop-am-thu", RIGHT], ["vong-c-g-am-f", BOTH], ["vong-tach", BOTH], ["vong-rai", BOTH]],
        also: [["la-thu", "Các bài hát giọng thứ dùng gam này."]],
      },
      {
        id: "blues", title: "Blues 12 ô nhịp",
        goal: "Giữ tay trái đều trong khi tay phải chơi câu ngắn.",
        look: [demo("Tay trái luân phiên quãng 5 và quãng 6 trên cùng nốt gốc.", { L: ly`<c-5 g'-2>4 q <c a'-1> q |` })],
        play: [["blues", BOTH]],
      },
      {
        id: "nhip-sau-tam", title: "Nhịp 6/8",
        goal: "Cảm hai phách lớn, mỗi phách ba móc đơn.",
        look: [beat("Đếm 1 2 3 4 5 6, nhấn vào 1 và 4.", 6, [["Móc đơn", [1, 1, 1, 1, 1, 1]], ["Đen, móc", [2, 1, 2, 1]], ["Đen chấm", [3, 3]]], { unit: 8, group: 3 })],
        play: [["sau-tam", RIGHT], ["row", BOTH]],
      },
    ],
  },
  {
    title: "Sắc thái và pedal", branch: "co-dien",
    lessons: [
      {
        id: "staccato", title: "Nảy và ngân",
        goal: "Phân biệt nốt có chấm (nảy) và nốt giữ đủ độ dài.",
        look: [demo("Chấm nằm trên hoặc dưới đầu nốt: chạm rồi nhấc ngay.", { R: ly`c4-1-. c-. g'-5-. e-3-. | f2-4 d-2 |` })],
        play: [["staccato", BOTH], ["long-ago", BOTH]],
      },
      {
        id: "pedal", title: "Pedal vang",
        goal: "Thay pedal ngay sau khi hợp âm mới vang lên.",
        look: [beat("Tay bấm hợp âm trước, chân nhả rồi nhấn lại liền sau đó.", 8, [["Tay", [2, 2, 2, 2]], ["Pedal", [-0.25, 1.85, -0.15, 1.85, -0.15, 1.85, -0.15, 1.75], "pedal"]], { bar: 4 })],
        play: [["pedal", BOTH], ["silent-night", BOTH]],
        also: [["the-dao", "Bài tập pedal dùng hợp âm ở thể đảo."]],
      },
      {
        id: "la-thu", title: "Giọng La thứ",
        goal: "Nhớ Sol thăng của gam La thứ hòa âm.",
        look: [demo("La thứ dùng các phím trắng như Đô trưởng, chỉ nâng Sol lên Sol thăng.", { key: "Am", R: ly`a4-1 b-2 c-3 d-1 | e-2 f-3 gis-4 a-5 |` })],
        play: [["gam-la-thu", BOTH], ["greensleeves", BOTH]],
      },
    ],
  },
  {
    title: "Kỹ thuật và tác phẩm", branch: "co-dien",
    lessons: [
      {
        id: "moc-kep", title: "Nốt móc kép",
        goal: "Bốn nốt đều nhau trong một phách.",
        look: [beat("Bốn móc kép bằng hai móc đơn, bằng một nốt đen.", 2, [["Đen", [1, 1]], ["Móc đơn", [0.5, 0.5, 0.5, 0.5]], ["Móc kép", [0.25, 0.25, 0.25, 0.25, 0.25, 0.25, 0.25, 0.25]]])],
        play: [["moc-kep", BOTH]],
      },
      {
        id: "gam-hai-quang-tam", title: "Gam hai quãng tám",
        goal: "Luồn ngón sau 3, rồi sau 4, tay phải.",
        look: [], play: [["gam-do-2", BOTH], ["gam-sol-2", BOTH]],
      },
      {
        id: "chum-ba", title: "Chùm ba và hợp âm rải",
        goal: "Ba nốt đều nhau trong một phách.",
        look: [beat("Chùm ba chia một phách làm ba, có số 3 trên nhóm nốt.", 2, [["Đen", [1, 1]], ["Móc đơn", [0.5, 0.5, 0.5, 0.5]], ["Chùm ba", [1 / 3, 1 / 3, 1 / 3, 1 / 3, 1 / 3, 1 / 3]]])],
        play: [["chum-ba", BOTH]],
        also: [["the-dao", "Hợp âm G ở đây bắt đầu từ Si."]],
      },
      { id: "petzold", title: "Petzold: Menuet giọng Sol trưởng", goal: "Hai bè độc lập trong nhịp 3/4.", look: [], play: [["petzold", BOTH]] },
      { id: "clementi", title: "Clementi: Sonatina op. 36 số 1", goal: "Chạy gam móc đơn gọn và đều.", look: [], play: [["clementi", BOTH]] },
      { id: "elise", title: "Beethoven: Für Elise, phần mở đầu", goal: "Chuyển câu liền mạch từ tay này sang tay kia.", look: [], play: [["elise", BOTH]] },
      {
        id: "doc-lan-dau", title: "Đọc bản nhạc lần đầu",
        goal: "Chơi chậm từ đầu tới cuối, không dừng lại sửa.",
        look: [], play: [["doc-1", ["RL"]], ["doc-2", ["RL"]], ["doc-3", ["RL"]], ["doc-4", ["RL"]], ["doc-5", ["RL"]]],
      },
    ],
  },
  {
    title: "Đổi giọng và nghe hợp âm", branch: "dem-hat",
    lessons: [
      {
        id: "doi-giong", title: "Cùng một vòng, đổi giọng",
        goal: "Gọi hợp âm theo bậc I, V, vi, IV để chuyển cả bài sang giọng khác.",
        look: [{ type: "keys", caption: "Bậc là vị trí của nốt gốc trong gam. Đổi giọng thì tên hợp âm đổi, bậc giữ nguyên. Số thường (vi) là hợp âm thứ.", degrees: ["I", "V", "vi", "IV"] }],
        play: [["vong-giong-sol", BOTH], ["vong-giong-fa", BOTH]],
      },
      {
        id: "giong-re", title: "Giọng Rê trưởng",
        goal: "Nhớ Fa thăng và Đô thăng, rồi đệm vòng D, A, Bm, G.",
        look: [demo("Hóa biểu hai dấu thăng: Fa và Đô.", { key: "D", R: ly`d4-1 e-2 fis-3 g-1 | a-2 b-3 cis-4 d-5 |` })],
        play: [["gam-re", BOTH], ["vong-giong-re", BOTH]],
      },
      {
        id: "vua-tam-hat", title: "Chọn giọng vừa tầm hát",
        goal: "Hạ hoặc nâng cả bài để hát được nốt cao nhất mà không gắng.",
        look: [
          { type: "keys", caption: "Hai phím được tô là nốt thấp nhất và cao nhất của Amazing Grace. Hát thử nốt cao nhất ở từng giọng rồi chọn.", degrees: ["I", "IV", "V"], song: [-5, 7] },
          demo("Câu đầu ở giọng Rê, thấp hơn giọng Sol một quãng bốn.", { key: "D", time: "3/4", tempo: 72, pickup: 1, R: ly`a4 | d2 fis8 d | fis2 e4 | d2 b4 | a2 |` }),
        ],
        play: [["dem-amazing-sol", BOTH], ["dem-amazing-re", BOTH]],
      },
      {
        id: "nghe-truong-thu", title: "Nghe trưởng hay thứ",
        goal: "Phân biệt hợp âm trưởng và thứ, rồi nhận ra C, F, G.",
        look: [demo("Chỉ nốt giữa hạ nửa cung là trưởng thành thứ. Nghe hai hợp âm cạnh nhau.", { absolute: true, chords: "C Cm", R: ly`<c'-1 e'-3 g'-5>2 <c' es' g'> |` })],
        play: [["truong-thu", RIGHT]], ears: ["truong-thu", "c-f-g"],
      },
      {
        id: "nghe-vong", title: "Nghe cả vòng hợp âm",
        goal: "Nghe nốt trầm trước để đoán hợp âm trong một bài hát.",
        look: [demo("Nốt trầm thường là nốt gốc. Hát theo nốt trầm, tìm nó trên đàn, rồi thử trưởng hay thứ.", { absolute: true, chords: "C G | Am F", R: ly`<c' e' g'>2 <b d' g'> | <c' e' a'> <c' f' a'> |`, L: ly`c2-1 g,-4 | a,-3 f,-5 |` })],
        play: [["bon-vong", BOTH]], ears: ["c-f-g-am", "vong-bon"],
      },
    ],
  },
  {
    title: "Luyện ngón và thêm tác phẩm", branch: "co-dien",
    lessons: [
      {
        id: "luyen-ngon", title: "Luyện ngón",
        goal: "Năm ngón đều tiếng, nhất là ngón 4 và 5. Chơi chậm, cổ tay thả lỏng.",
        look: [demo("Hai tay ngược chiều: cả hai cùng dùng ngón 5, 4, 3.", { R: ly`g'8-5 f-4 e-3 f g f e f |`, L: ly`c8-5 d-4 e-3 d c d e d |` })],
        play: [["ngon-1", BOTH], ["ngon-2", BOTH], ["ngon-3", BOTH]],
      },
      {
        id: "rai-va-nua-cung", title: "Hợp âm rải và gam nửa cung",
        goal: "Mở rộng bàn tay tới quãng tám, rồi chạy đủ mười hai phím.",
        look: [demo("Gam nửa cung, tay phải: ngón 3 ở mọi phím đen, ngón 2 ở Fa và Đô.", { R: ly`c8-1 cis-3 d-1 dis-3 e-1 f-2 fis-3 g-1 | gis-3 a-1 ais-3 b-1 c2-2 |` })],
        play: [["rai-quang-tam", BOTH], ["gam-nua-cung", BOTH]],
      },
      {
        id: "schumann", title: "Schumann: Melodie",
        goal: "Giai điệu tay phải nổi rõ, móc đơn tay trái nhỏ hơn.",
        look: [], play: [["schumann-melodie", BOTH]],
        also: [["alberti", "Tay trái ở đây là hợp âm rải, tập mẫu này trước sẽ dễ hơn."]],
      },
      {
        id: "sol-thu", title: "Petzold: Menuet giọng Sol thứ",
        goal: "Hai dấu giáng ở hóa biểu, và Fa thăng ở chỗ về Sol.",
        look: [demo("Sol thứ hòa âm: Si giáng, Mi giáng, nâng Fa lên Fa thăng.", { key: "Gm", R: ly`g'4-1 a-2 bes-3 c-1 | d-2 es-3 fis-4 g-5 |` })],
        play: [["gam-sol-thu", BOTH], ["petzold-sol-thu", BOTH]],
      },
      {
        id: "musette", title: "Musette giọng Rê trưởng",
        goal: "Tay trái giữ quãng tám đều, tay phải gọn từng câu.",
        look: [], play: [["musette", BOTH]],
        also: [["giong-re", "Gam Rê trưởng, hai dấu thăng."]],
      },
      {
        id: "chay-nam-not", title: "Chạy năm nốt rồi nhấc",
        goal: "Bốn móc kép dẫn vào một nốt nảy, tay này rồi tay kia.",
        look: [], play: [["chay-nam-not", BOTH]],
      },
      { id: "arabesque", title: "Burgmüller: Arabesque", goal: "Câu chạy nhẹ và đều trên nền hợp âm nảy.", look: [], play: [["arabesque", BOTH]] },
    ],
  },
  ...TRUNG_CAP_STAGES,
  ...CAO_CAP_STAGES,
];

export const LESSONS = STAGES.flatMap((stage, i) => stage.lessons.map((lesson) => ({ ears: [], also: [], ...lesson, stage: i, branch: stage.branch ?? null, level: stage.level ?? "so-cap" })));
LESSONS.forEach((lesson, i) => (lesson.number = i + 1));
export const lessonById = (id) => LESSONS.find((l) => l.id === id);
export const levelById = (id) => LEVELS.find((l) => l.id === id);
/** Các bài của phần chung (branch = null) hoặc của một nhánh trong một cấp, theo thứ tự. */
export const lessonsOf = (branch, level = "so-cap") => LESSONS.filter((l) => l.branch === branch && l.level === level);
/** Bài kế tiếp trong cùng phần. Hết phần chung thì sang bài đầu của nhánh đã chọn, chưa chọn thì null. */
export function lessonAfter(id, branch = null) {
  const lesson = lessonById(id);
  const list = lessonsOf(lesson.branch, lesson.level);
  return list[list.indexOf(lesson) + 1] ?? (lesson.branch === null && branch ? lessonsOf(branch, lesson.level)[0] : null);
}

/** Luyện nghe hợp âm: trang chơi, người học đoán. `kinds` hỏi màu hợp âm, `pool` hỏi từng hợp âm, `loops` hỏi cả vòng. */
export const EARS = [
  { id: "truong-thu", title: "Trưởng hay thứ", rounds: 10 },
  { id: "c-f-g", title: "C, F hay G", pool: ["C", "F", "G"], rounds: 10 },
  { id: "c-f-g-am", title: "C, F, G hay Am", pool: ["C", "F", "G", "Am"], rounds: 10 },
  { id: "vong-bon", title: "Vòng bốn hợp âm", pool: ["C", "F", "G", "Am"], rounds: 5, loops: ["C G Am F", "C Am F G", "Am F C G", "C F G C", "C F C G", "F G C Am", "Am G F G", "C G F C"] },
  { id: "mau-bay", title: "Bốn màu hợp âm bảy", kinds: ["maj7", "7", "m7", "m7b5"], rounds: 12 },
  { id: "vong-hai-nam-mot", title: "Vòng hợp âm bảy", pool: ["Dm7", "G7", "Cmaj7", "Am7"], rounds: 5, loops: ["Dm7 G7 Cmaj7 Am7", "Cmaj7 Am7 Dm7 G7", "Am7 Dm7 G7 Cmaj7", "Dm7 G7 Am7 Cmaj7", "Cmaj7 Dm7 G7 Am7", "Dm7 Am7 G7 Cmaj7"] },
  { id: "mau-chin", title: "Bốn màu hợp âm chín", kinds: ["maj9", "9", "m9", "7b9"], rounds: 12 },
  { id: "vong-thay-the", title: "G7 hay Db7", pool: ["Dm7", "G7", "Db7", "Cmaj7", "Am7"], rounds: 5, loops: ["Am7 Dm7 G7 Cmaj7", "Am7 Dm7 Db7 Cmaj7", "Cmaj7 Am7 Dm7 G7", "Cmaj7 Am7 Dm7 Db7", "Dm7 G7 Cmaj7 Am7", "Dm7 Db7 Cmaj7 Am7"] },
];
export const lessonOfEar = (id) => LESSONS.find((l) => l.ears.includes(id));

/** Bài luyện đọc nốt: mỗi lượt là một dãy ngẫu nhiên. */
export const DRILLS = [
  { id: "sol-1", title: "Khóa Sol, Đô tới Sol", clef: "R", pool: [60, 62, 64, 65, 67] },
  { id: "sol-2", title: "Khóa Sol, cả khuông", clef: "R", pool: [60, 62, 64, 65, 67, 69, 71, 72, 74, 76, 77, 79] },
  { id: "fa-1", title: "Khóa Fa, Đô tới Sol", clef: "L", pool: [48, 50, 52, 53, 55] },
  { id: "fa-2", title: "Khóa Fa, cả khuông", clef: "L", pool: [41, 43, 45, 47, 48, 50, 52, 53, 55, 57, 59, 60] },
  { id: "hop-am-1", title: "Hợp âm C, F, G", clef: "R", chords: { C: [60, 64, 67], F: [65, 69, 72], G: [67, 71, 74] } },
  { id: "hop-am-2", title: "Thêm Am, Dm, Em", clef: "R", chords: { C: [60, 64, 67], F: [65, 69, 72], G: [67, 71, 74], Am: [69, 72, 76], Dm: [62, 65, 69], Em: [64, 67, 71] } },
];

/** Số MIDI → tên nốt theo cú pháp tuyệt đối của score.js. `flats`: phím đen viết là giáng. */
export function spell(midi, flats = false) {
  const name = (flats ? "c des d es e f ges g as a bes b" : "c cis d dis e f fis g gis a ais b").split(" ")[midi % 12];
  return name + (midi >= 48 ? "'".repeat(Math.floor(midi / 12) - 4) : ",".repeat(4 - Math.floor(midi / 12)));
}

/** Dựng một bài từ bài luyện: 12 nốt hoặc 8 hợp âm, không lặp lại liền nhau. */
export function drillPiece(drill, random = Math.random) {
  const names = drill.chords ? Object.keys(drill.chords) : drill.pool;
  const picks = [];
  while (picks.length < (drill.chords ? 8 : 12)) {
    const next = names[Math.floor(random() * names.length)];
    if (next !== picks.at(-1)) picks.push(next);
  }
  const text = drill.chords
    ? picks.map((name, i) => `<${drill.chords[name].map((m) => spell(m)).join(" ")}>2${i % 2 ? " |" : ""}`).join(" ")
    : picks.map((midi, i) => `${spell(midi)}4${i % 4 === 3 ? " |" : ""}`).join(" ");
  return {
    id: `drill-${drill.id}`, title: drill.title, key: "C", time: "4/4", tempo: 60, absolute: true, [drill.clef]: text,
    ...(drill.chords && { chords: Array.from({ length: 4 }, (_, i) => `${picks[i * 2]} ${picks[i * 2 + 1]}`).join(" | ") }),
  };
}
