/** Các chặng của Trung cấp: phần chung, rồi hai nhánh. Cách viết giống course.js. */
import { BOTH, LEFT, RIGHT, beat, demo, ly } from "./course-parts.js";

export const TRUNG_CAP_STAGES = [
  {
    title: "Gam và giọng mới", level: "trung-cap",
    lessons: [
      {
        id: "gam-nhieu-thang", title: "Gam Rê, La, Mi trưởng hai tay",
        goal: "Hai quãng tám song song, hai tay cùng luồn ngón mà không khựng.",
        look: [demo("Ngón 4 tay phải luôn rơi vào nốt thứ bảy của gam: ở La trưởng là Sol thăng.", { key: "A", R: ly`a8-1 b-2 cis-3 d-1 e-2 fis-3 gis-4 a-5 |`, L: ly`a8-5 b-4 cis-3 d-2 e-1 fis-3 gis-2 a-1 |` })],
        play: [["gam-re-2", BOTH], ["gam-la-2", BOTH], ["gam-mi-2", BOTH]],
        also: [["gam-hai-quang-tam", "Gam Đô và Sol hai quãng tám, nếu cần ôn lại chỗ luồn ngón."]],
      },
      {
        id: "gam-giang", title: "Giọng Si giáng và Mi giáng",
        goal: "Ngón cái tránh phím đen, rồi chơi vòng hợp âm có dấu giáng.",
        look: [demo("Tay phải gam Si giáng: bắt đầu bằng ngón 2, ngón cái vào Đô và Fa.", { key: "Bb", R: ly`bes8-2 c-1 d-2 es-3 f-1 g-2 a-3 bes-4 |` })],
        play: [["gam-si-giang-2", BOTH], ["gam-mi-giang-2", BOTH], ["vong-si-giang", BOTH]],
      },
      {
        id: "ba-gam-thu", title: "Ba dạng gam thứ",
        goal: "Phân biệt gam thứ tự nhiên, hòa âm và giai điệu bằng tai và bằng tay.",
        look: [
          demo("Hòa âm: nâng bậc 7. Từ Fa lên Sol thăng là một quãng rộng dễ nhận ra.", { key: "Am", R: ly`a8-1 b-2 c-3 d-1 e-2 f-3 gis-4 a-5 |` }),
          demo("Giai điệu: đi lên nâng bậc 6 và 7, đi xuống trả về như gam tự nhiên.", { key: "Am", R: ly`a8-1 b-2 c-3 d-1 e-2 fis-3 gis-4 a-5 | a8-5 g-4 f-3 e-2 d-1 c-3 b-2 a-1 |` }),
        ],
        play: [["gam-la-thu-tu-nhien", BOTH], ["gam-la-thu-2", BOTH], ["gam-la-thu-giai-dieu", BOTH], ["gam-mi-thu", BOTH], ["gam-re-thu", BOTH]],
      },
    ],
  },
  {
    title: "Pedal, hợp âm rải, hợp âm bảy", level: "trung-cap",
    lessons: [
      {
        id: "pedal-noi", title: "Pedal nối",
        goal: "Tay xuống hợp âm mới, chân nhấc rồi nhấn lại ngay sau đó, tiếng không đứt và không đục.",
        look: [
          beat("Chân luôn đi sau tay một chút: hợp âm mới vang lên rồi mới đổi pedal.", 8, [["Tay", [4, 4]], ["Pedal", [-0.35, 3.65, -0.35, 3.65], "pedal"]], { bar: 4 }),
          demo("Nét gạch dưới khuông là lúc giữ pedal. Chỗ đứt là lúc nhấc chân.", { absolute: true, pedal: "2 2", R: ly`<e' g' c''>2 <f' a' c''> | <d' g' b'> <e' g' c''> |`, L: ly`c2 f, | g, c |` }),
        ],
        play: [["pedal-noi", BOTH], ["pedal-giai-dieu", BOTH]],
      },
      {
        id: "rai-hai-quang-tam", title: "Hợp âm rải hai quãng tám",
        goal: "Ngón cái luồn dưới ngón 3, cổ tay đưa theo, không xoay cùi chỏ.",
        look: [demo("Tay phải: 1 2 3 rồi luồn ngón cái sang Đô kế tiếp.", { R: ly`c8-1 e-2 g-3 c-1 e-2 g-3 c4-5 |` })],
        play: [["rai-hai-quang-tam", BOTH]],
      },
      {
        id: "hop-am-bay", title: "Hợp âm bảy",
        goal: "Nghe và bấm bốn màu: trưởng bảy, át bảy, thứ bảy, nửa giảm.",
        look: [demo("Chồng thêm một quãng ba lên hợp âm ba nốt. Hạ dần từng nốt là đổi màu.", { absolute: true, chords: "Cmaj7 C7 | Cm7 Cm7b5", R: ly`<c' e' g' b'>2 <c' e' g' bes'> | <c' es' g' bes'> <c' es' ges' bes'> |` })],
        play: [["bon-mau", RIGHT], ["bay-trong-gam", BOTH], ["vong-quang-nam", BOTH]], ears: ["mau-bay"],
      },
    ],
  },
  {
    title: "Nhịp, hai bè, câu nhạc", level: "trung-cap",
    lessons: [
      {
        id: "dao-phach", title: "Móc đơn chấm và đảo phách",
        goal: "Giữ phách đều ở tay trái trong khi tay phải vào trước hoặc sau phách.",
        look: [
          beat("Móc đơn chấm và móc kép: nốt ngắn vào sát phách kế, không kéo thành chùm ba.", 2, [["Móc kép", [0.25, 0.25, 0.25, 0.25, 0.25, 0.25, 0.25, 0.25]], ["Chấm, kép", [0.75, 0.25, 0.75, 0.25]]]),
          beat("Đảo phách: nốt dài bắt đầu ở chữ “và”, giữ qua phách sau.", 4, [["Phách", [1, 1, 1, 1]], ["Đảo phách", [0.5, 1, 1, 0.5, 1]]]),
        ],
        play: [["cham-doi-kep", BOTH], ["dao-phach", BOTH]],
      },
      {
        id: "hai-be", title: "Hai bè trong một tay",
        goal: "Ngón 4 và 5 hát giai điệu, các ngón còn lại đi nhỏ hơn bên dưới.",
        look: [demo("Đuôi nốt quay lên là bè trên, quay xuống là bè dưới. Bè trên giữ phím trong khi bè dưới đi tiếp.", { absolute: true, R: ly`e''2-5 d''-4 | c''1-5 |`, R2: ly`g'4-2 a'-3 f'-1 g'-2 | e'1-1 |` })],
        play: [["hai-be", BOTH], ["chaikovsky-bai-hat-phap", BOTH]],
      },
      {
        id: "cau-nhac", title: "Burgmüller: La candeur",
        goal: "Chạy móc đơn thật đều, mỗi câu lớn dần rồi nhẹ xuống.",
        look: [demo("p là nhẹ, mf vừa, f mạnh. cresc. là lớn dần, dim. là nhỏ dần.", { dyn: { 1: "p", 1.2: "cresc.", 2: "f", 2.2: "dim." }, R: ly`c4-1 d e f | g f e c |` })],
        play: [["candeur", BOTH]],
      },
      {
        id: "bach-prelude", title: "Bach: Prelude giọng Đô trưởng",
        goal: "Mỗi ô là một hợp âm rải. Đọc cả hợp âm một lần rồi để tay tự rải.",
        look: [demo("Bốn ô đầu bấm thành khối: Đô trưởng, Rê thứ bảy, Sol bảy, rồi về Đô.", { absolute: true, tempo: 60, R: ly`<g' c'' e''>1 | <a' d'' f''> | <g' d'' f''> | <g' c'' e''> |`, L: ly`<c' e'>1 | <c' d'> | <b d'> | <c' e'> |` })],
        play: [["bach-prelude-1", BOTH], ["bach-prelude-2", BOTH]],
      },
      {
        id: "doc-trung-cap", title: "Đọc bản nhạc lần đầu, bậc trung cấp",
        goal: "Nhìn hóa biểu và nhịp trước, chơi chậm một mạch từ đầu tới cuối.",
        look: [], play: [["doc-tc-1", ["RL"]], ["doc-tc-2", ["RL"]], ["doc-tc-3", ["RL"]], ["doc-tc-4", ["RL"]]],
      },
    ],
  },
  {
    title: "Hợp âm bảy và phần đệm", branch: "dem-hat", level: "trung-cap",
    lessons: [
      {
        id: "hai-nam-mot", title: "Vòng ii V I",
        goal: "Nối ba hợp âm bảy bằng những nốt gần nhau nhất, ở ba giọng.",
        look: [demo("Từ Dm7 sang G7 rồi Cmaj7, tay phải chỉ hạ từng nốt nửa cung hoặc một cung.", { absolute: true, chords: "Dm7 G7 | Cmaj7", R: ly`<c'-1 f'-3 a'-5>2 <b f' g'> | <b e' g'>1 |`, L: ly`d2 g, | c1 |` })],
        play: [["hai-nam-mot-khoi", BOTH]], ears: ["vong-hai-nam-mot"],
      },
      {
        id: "vo-hop-am", title: "Hai nốt cốt lõi ở tay trái",
        goal: "Tay trái chỉ cần nốt gốc với nốt bảy hoặc nốt ba, tay phải rảnh để chơi giai điệu.",
        look: [demo("Gốc và bảy, gốc và ba luân phiên: nốt trên chỉ nhích nửa cung.", { absolute: true, chords: "Dm7 | G7 | Cmaj7", L: ly`<d-5 c'-1>1 | <g-4 b-2> | <c-5 b-1> |` })],
        play: [["vo-hop-am", BOTH]],
      },
      {
        id: "jeanie", title: "Foster: Jeanie with the Light Brown Hair",
        goal: "Hát giai điệu bằng tay phải trên nền rải đều của tay trái.",
        look: [], play: [["jeanie", BOTH]],
        also: [["pedal-noi", "Đổi pedal theo mỗi hợp âm, hai phách một lần."]],
      },
      {
        id: "rai-ballad", title: "Rải móc kép kiểu ballad",
        goal: "Bốn móc kép đều nhau trên mỗi phách, nốt trầm ngân nhờ pedal.",
        look: [], play: [["rai-moc-kep", BOTH], ["believe-me", BOTH]],
      },
      {
        id: "nhip-day", title: "Nhịp đẩy và bossa nova",
        goal: "Hợp âm vào sớm nửa phách mà phách vẫn đứng yên.",
        look: [beat("Bossa nova: tay trái chấm dôi đều, tay phải xen vào giữa.", 4, [["Tay phải", [1, -0.5, 0.5, -1, 0.5, -0.5]], ["Tay trái", [1.5, 0.5, 1.5, 0.5]]], { together: true })],
        play: [["dem-don-nhip", BOTH], ["bossa", BOTH]],
      },
      {
        id: "bass-di", title: "Bè trầm biết đi",
        goal: "Nối các nốt gốc bằng nốt liền bậc: hợp âm gạch chéo, rồi bass đi bộ.",
        look: [demo("C/B nghĩa là hợp âm C với Si ở bè trầm. Bè trầm đi xuống từng bậc.", { absolute: true, chords: "C G/B | Am Am/G", R: ly`<e' g' c''>2 <d' g' b'> | <c' e' a'> q |`, L: ly`c2 b, | a, g, |` })],
        play: [["bass-gach-cheo", BOTH], ["bass-di-bo", BOTH]],
      },
      {
        id: "afton", title: "Hòa âm lại một bài dân ca",
        goal: "Thay hợp âm ba nốt bằng hợp âm bảy, thêm ii trước V.",
        look: [], play: [["afton", BOTH]],
      },
      {
        id: "sang-giong", title: "Lên giọng giữa bài",
        goal: "Dùng V7 của giọng mới để nâng cả bài lên một cung.",
        look: [demo("A7 là V7 của Rê. Nghe A7 là tai đã chờ Rê trưởng.", { absolute: true, chords: "C | Em7 A7 | D", R: ly`<e' g' c''>1 | <e' g' b'>2 <e' g' cis''> | <fis' a' d''>1 |`, L: ly`c1 | e2 a, | d1 |` })],
        play: [["sang-giong", BOTH]],
        also: [["bach-prelude", "Nghe Bach chuyển sang giọng Sol ở ô 5 tới 11."]],
      },
    ],
  },
  {
    title: "Tác phẩm trung cấp", branch: "co-dien", level: "trung-cap",
    lessons: [
      { id: "pastorale", title: "Burgmüller: La pastorale", goal: "Câu dài uyển chuyển trong nhịp 6/8, hợp âm lặp nhẹ như thở.", look: [], play: [["pastorale", BOTH]] },
      {
        id: "quang-doi", title: "Quãng ba đôi và quãng tám",
        goal: "Hai nốt xuống cùng lúc, cổ tay mềm, không ghì.",
        look: [demo("Quãng ba đôi: 1-3, 2-4, 3-5, cả bàn tay ngả theo hướng đi.", { R: ly`<c-1 e-3>4 <d-2 f-4> <e-3 g-5> <d f> | <c e>1 |` })],
        play: [["quang-ba-doi", BOTH], ["quang-tam", BOTH]],
      },
      { id: "dong-nuoc", title: "Burgmüller: Le courant limpide", goal: "Chùm ba chảy thật nhẹ, giai điệu nằm ở nốt đầu mỗi nhóm.", look: [], play: [["dong-nuoc", BOTH]] },
      { id: "satie", title: "Satie: Gymnopédie số 1", goal: "Nốt trầm, hợp âm và giai điệu là ba tầng tiếng. Chậm và lặng.", look: [], play: [["gymnopedie", BOTH], ["gymnopedie-ket", BOTH]], also: [["pedal-noi", "Mỗi ô một lần đổi pedal."]] },
      { id: "schumann-xu-la", title: "Schumann: Miền đất lạ", goal: "Chùm ba chuyền giữa hai tay mà nghe như một tay chơi.", look: [demo("Số 3 chung cho hai tay: hai nốt đầu ở tay trái, nốt thứ ba ở tay phải.", { absolute: true, key: "G", time: "2/4", tempo: 60, R: ly`b'4 g'' |`, R2: ly`\t { s8 s g' } \t { s8 s g' } |`, L: ly`g8 r cis r |`, L2: ly`\t { b8 d' s } \t { bes8 e' s } |` })], play: [["schumann-xu-la", BOTH]] },
      { id: "chopin-7", title: "Chopin: Prelude giọng La trưởng", goal: "Mười sáu ô, một câu hỏi và một câu trả lời lặp lại. Nốt trên cùng của hợp âm phải hát.", look: [], play: [["chopin-7", BOTH]] },
      { id: "chopin-4", title: "Chopin: Prelude giọng Mi thứ", goal: "Tay trái rất nhỏ và đều, hòa âm trượt xuống từng nửa cung bên dưới giai điệu.", look: [], play: [["chopin-4", BOTH]] },
    ],
  },
];
