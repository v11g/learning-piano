/** Các chặng của Cao cấp: phần chung, rồi hai nhánh. Cách viết giống course.js. */
import { BOTH, LEFT, RIGHT, beat, demo, ly } from "./course-parts.js";

export const CAO_CAP_STAGES = [
  {
    title: "Gam ở mọi giọng", level: "cao-cap",
    lessons: [
      {
        id: "gam-phim-den", title: "Gam Si, Rê giáng, La giáng, Sol giáng",
        goal: "Ngón dài nằm trên phím đen, ngón cái chờ sẵn ở phím trắng.",
        look: [demo("Rê giáng trưởng, tay phải: ngón cái chỉ chạm Fa và Đô, hai phím trắng duy nhất của gam.", { key: "Db", R: ly`des8-2 es-3 f-1 ges-2 as-3 bes-4 c-1 des-2 |` })],
        play: [["gam-si-2", BOTH], ["gam-re-giang-2", BOTH], ["gam-la-giang-2", BOTH], ["gam-sol-giang-2", BOTH]],
      },
      {
        id: "gam-thu-nhieu-dau", title: "Gam thứ hòa âm nhiều dấu hóa",
        goal: "Đô thứ, Fa thứ, Fa thăng thứ, Đô thăng thứ, hai tay hai quãng tám.",
        look: [demo("Fa thăng thứ hòa âm: bậc 7 là Mi thăng, bấm cùng phím với Fa.", { key: "F#m", R: ly`fis8-3 gis-4 a-1 b-2 cis-3 d-1 eis-2 fis-3 |` })],
        play: [["gam-do-thu-2", BOTH], ["gam-fa-thu-2", BOTH], ["gam-fa-thang-thu-2", BOTH], ["gam-do-thang-thu-2", BOTH]],
      },
      {
        id: "nua-cung-nguoc-chieu", title: "Gam nửa cung và gam ngược chiều",
        goal: "Hai tay chạy đủ mười hai phím, rồi tách ra hai phía từ cùng một phím.",
        look: [demo("Ngược chiều: hai tay dùng cùng một ngón ở mỗi lúc, nên dễ hơn chạy song song.", { key: "E", absolute: true, R: ly`e'8-1 fis'-2 gis'-3 a'-1 b'4-2 r |`, L: ly`e'8-1 dis'-2 cis'-3 b-1 a4-2 r |` })],
        play: [["gam-nua-cung-2", BOTH], ["gam-nguoc-chieu", BOTH]],
        also: [["rai-va-nua-cung", "Gam nửa cung một tay, nếu cần ôn lại ngón."]],
      },
    ],
  },
  {
    title: "Rải dài, đa nhịp, quãng tám", level: "cao-cap",
    lessons: [
      {
        id: "rai-hop-am-bay", title: "Rải hợp âm bảy hai quãng tám",
        goal: "Bốn nốt mỗi vị trí, tay chuyển vị trí trong khi vẫn liền tiếng.",
        look: [demo("Tay phải 1 2 3 4 rồi luồn ngón cái sang Sol kế tiếp.", { absolute: true, chords: "G7", R: ly`g8-1 b-2 d'-3 f'-4 g'-1 b'-2 d''-3 f''-4 |` })],
        play: [["rai-bay", BOTH]],
      },
      {
        id: "da-nhip", title: "Hai chọi ba, bốn chọi ba",
        goal: "Mỗi tay chia phách một kiểu mà cả hai vẫn gặp nhau ở đầu phách.",
        look: [
          beat("Hai chọi ba: nốt móc đơn thứ hai rơi đúng giữa nốt hai và nốt ba của chùm ba.", 2, [["Chùm ba", [1 / 3, 1 / 3, 1 / 3, 1 / 3, 1 / 3, 1 / 3]], ["Móc đơn", [0.5, 0.5, 0.5, 0.5]]], { together: true }),
          beat("Bốn chọi ba: chỉ nốt đầu trùng nhau. Tập từng tay cho đều rồi mới ghép.", 2, [["Móc kép", [0.25, 0.25, 0.25, 0.25, 0.25, 0.25, 0.25, 0.25]], ["Chùm ba", [1 / 3, 1 / 3, 1 / 3, 1 / 3, 1 / 3, 1 / 3]]], { together: true }),
        ],
        play: [["ba-choi-hai", BOTH], ["hai-choi-ba", BOTH], ["bon-choi-ba", BOTH]],
      },
      {
        id: "quang-tam-hop-am", title: "Quãng tám và hợp âm bốn nốt",
        goal: "Lực rơi từ cánh tay, cổ tay nhả ra sau mỗi hợp âm. Thấy mỏi cẳng tay thì dừng. Micro nghe ra một trong hai nốt quãng tám là trang nhận, nối MIDI thì chấm đủ cả hai.",
        look: [demo("Cùng một hợp âm Đô, mỗi thể đều có quãng tám ở hai ngón ngoài.", { absolute: true, R: ly`<c'-1 e'-2 g'-3 c''-5>4 <e' g' c'' e''> <g' c'' e'' g''>2 |` })],
        play: [["hop-am-bon-not", BOTH], ["quang-tam-lien", BOTH]],
      },
      {
        id: "ba-tang-tieng", title: "Ba tầng tiếng, và Chopin: Prelude giọng Đô thứ",
        goal: "Giai điệu rõ nhất, nốt trầm vừa, bè giữa nhỏ nhất.",
        look: [demo("Ngón 5 giữ giai điệu, ngón 1 và 2 cùng tay ấy đi bè giữa.", { absolute: true, key: "Eb", pedal: "2 2", R: ly`g'2-5 as'4 g' |`, R2: ly`s8 bes-1 es'-2 bes s d'-1 f' d' |`, L: ly`es2 bes, |` })],
        play: [["ba-tang", BOTH], ["chopin-20", BOTH]],
      },
    ],
  },
  {
    title: "Bach, Mozart, đọc tại chỗ", level: "cao-cap",
    lessons: [
      {
        id: "bach-invention", title: "Bach: Invention số 1",
        goal: "Hai tay ngang hàng. Tay trái nhắc lại đúng câu tay phải vừa nói.",
        look: [demo("Cả bài dựng từ bảy nốt này, lúc xuôi, lúc lật ngược.", { R: ly`r16 c-1 d-2 e-3 f-4 d-2 e-3 c-1 g'4-5 r |` })],
        play: [["invention-1", BOTH]],
      },
      {
        id: "mozart-545", title: "Mozart: Sonata Đô trưởng K. 545",
        goal: "Gam móc kép đều và trong, không pedal, câu nào cũng có chỗ thở.",
        look: [], play: [["mozart-545-1", BOTH], ["mozart-545-2", BOTH]],
      },
      {
        id: "doc-cao-cap", title: "Đọc bản nhạc lần đầu, bậc cao cấp",
        goal: "Nhìn trước một ô so với chỗ tay đang chơi, và không dừng khi sai.",
        look: [], play: [["doc-cc-1", ["RL"]], ["doc-cc-2", ["RL"]], ["doc-cc-3", ["RL"]], ["doc-cc-4", ["RL"]]],
      },
    ],
  },
  {
    title: "Hòa âm dày và ứng tác", branch: "dem-hat", level: "cao-cap",
    lessons: [
      {
        id: "hop-am-chin", title: "Hợp âm chín, bỏ nốt gốc",
        goal: "Tay trái lo nốt gốc, tay phải chơi nốt ba, năm, bảy, chín.",
        look: [demo("Từ Dm9 sang G13, tay phải chỉ hạ một nốt: Đô xuống Si.", { absolute: true, chords: "Dm9 G13 | Cmaj9", R: ly`<f'-1 a'-2 c''-3 e''-5>2 <f' a' b' e''> | <e' g' b' d''>1 |`, L: ly`d2 g, | c1 |` })],
        play: [["bo-goc", BOTH], ["bo-goc-nhip", BOTH]], ears: ["mau-chin"],
      },
      {
        id: "thay-hop-am", title: "Thay hợp âm cách ba cung",
        goal: "Đổi G7 thành Db7 để bè trầm đi xuống từng nửa cung về Đô.",
        look: [demo("G7 và Db7 có chung Fa và Si, hai nốt tạo lực hút về Đô.", { absolute: true, chords: "G7 Db7 | Cmaj7", R: ly`<f' b' d''>2 <f' as' ces''> | <e' g' b'>1 |`, L: ly`g,2 des | c1 |` })],
        play: [["the-ba-cung", BOTH]], ears: ["vong-thay-the"],
      },
      {
        id: "tay-trai-stride", title: "Tay trái stride",
        goal: "Nốt trầm ở phách 1 và 3, hợp âm ở phách 2 và 4, mắt nhìn trước chỗ sắp nhảy.",
        look: [demo("Tập riêng tay trái, chậm, không nhìn phím khi đã quen khoảng nhảy.", { absolute: true, chords: "C", L: ly`c,4-5 <g-3 c'-2 e'-1> g,-5 <g c' e'> |` })],
        play: [["stride", BOTH]],
      },
      {
        id: "ragtime", title: "Joplin: Maple Leaf Rag",
        goal: "Tay trái đều như máy đếm, tay phải đảo phách lên trên. Joplin dặn đừng chơi nhanh.",
        look: [], play: [["maple-leaf-1", BOTH], ["maple-leaf-2", BOTH]],
        also: [["dao-phach", "Đảo phách chậm, từng tay."]],
      },
      {
        id: "gospel", title: "Hợp âm lướt và đệm gospel",
        goal: "Chèn hợp âm giảm bảy giữa hai hợp âm cách nhau một cung.",
        look: [demo("Bè trầm C, C#, D: hợp âm giảm bảy lấp đúng phím ở giữa.", { absolute: true, chords: "C C#dim7 | Dm7", R: ly`<e' g' c''>2 <e' g' bes'> | <f' a' c''>1 |`, L: ly`<c, c>2 <cis, cis> | <d, d>1 |` })],
        play: [["hop-am-luot", BOTH], ["gospel", BOTH]],
      },
      {
        id: "cau-noi", title: "Câu nối giữa hai câu hát",
        goal: "Lúc người hát nghỉ hơi thì đàn trả lời, vẫn trong hợp âm đang vang.",
        look: [demo("Gam ngũ cung của giọng Đô: Đô, Rê, Mi, Sol, La. Câu nối nào ở đây cũng lấy từ năm nốt này.", { absolute: true, R: ly`c''8-1 d''-2 e''-3 g''-1 a''-2 c'''-4 r4 |` })],
        play: [["cau-noi", BOTH]],
      },
      {
        id: "ung-tac", title: "Ứng tác trên vòng hợp âm",
        goal: "Học thuộc hai câu mẫu, rồi đổi từng nốt một cho tới khi thành câu của mình.",
        look: [demo("Gam blues Đô: Mi giáng và Mi bình nằm cạnh nhau, đó là chỗ nghe ra chất blues.", { absolute: true, R: ly`c''8-1 es''-2 f''-3 fis''-4 g''-1 bes''-2 c'''4-3 |` })],
        play: [["cau-ii-v-i", BOTH], ["blues-do", BOTH]],
      },
      {
        id: "aloha", title: "Liliʻuokalani: Aloha ʻOe",
        goal: "Tay phải vừa hát giai điệu vừa đỡ hợp âm, tay trái rải đều, phần điệp khúc lên một quãng tám.",
        look: [], play: [["aloha-oe", BOTH]],
        also: [["ba-tang-tieng", "Ba tầng tiếng, nếu giai điệu bị phần đệm lấn."]],
      },
    ],
  },
  {
    title: "Tác phẩm cao cấp", branch: "co-dien", level: "cao-cap",
    lessons: [
      {
        id: "not-lay", title: "Láy dài và láy ngắn",
        goal: "Láy bằng ngón nhẹ và đều, đầu láy rơi đúng phách.",
        look: [demo("Láy trên Rê: Rê và Mi thay nhau, kết bằng Đô Rê rồi về Đô.", { absolute: true, tempo: 44, R: ly`d''16-2 e''-3 d'' e'' d'' e'' c''-1 d''-2 c''2-1 |` })],
        play: [["lay-dai", BOTH], ["lay-ngan", BOTH]],
      },
      {
        id: "elise-ca-bai", title: "Beethoven: Für Elise, trọn bài",
        goal: "Tập hai đoạn còn lại, rồi ghép cả bài. Giữ một nhịp chung cho cả ba đoạn.",
        look: [], play: [["elise-2", BOTH], ["elise-3", BOTH], ["elise-tron", BOTH]],
        also: [["elise", "Phần mở đầu, đã học ở Sơ cấp."]],
      },
      { id: "bach-do-thu", title: "Bach: Prelude giọng Đô thứ", goal: "Móc kép hai tay đều như một. Mỗi nửa ô là một thế tay, đổi hợp âm mới đổi thế.", look: [], play: [["bach-prelude-do-thu", BOTH]] },
      {
        id: "bach-fugue", title: "Bach: Fugue hai bè giọng Mi thứ",
        goal: "Nhận ra chủ đề mỗi lần nó trở lại, ở tay nào cũng nghe rõ.",
        look: [], play: [["bach-fugue-mi-thu", BOTH]],
        also: [["bach-invention", "Invention số 1, cũng hai bè nhưng chậm và ngắn hơn."]],
      },
      { id: "anh-trang", title: "Beethoven: Sonata Ánh trăng, chương 1", goal: "Chùm ba thật nhỏ và đều, giai điệu ngón 5 vang lên trên, nốt trầm giữ bằng pedal.", look: [], play: [["moonlight-1", BOTH], ["moonlight-2", BOTH], ["moonlight-3", BOTH]] },
      { id: "schumann-traumerei", title: "Schumann: Träumerei", goal: "Bốn bè, câu nhạc chuyền từ bè này sang bè kia. Hợp âm rộng thì rải nhanh từ dưới lên.", look: [], play: [["traumerei", BOTH]] },
      {
        id: "chopin-nocturne", title: "Chopin: Nocturne giọng Mi giáng",
        goal: "Tay trái là nhịp, tay phải là người hát, được phép co giãn một chút.",
        look: [demo("Tay trái nhảy từ nốt trầm lên hai hợp âm, pedal giữ cả ba.", { absolute: true, key: "Eb", time: "12/8", tempo: 40, pedal: "4. 4. 4. 4.", L: ly`es,8 <g es'> <bes es' g'> es <as d'> <ces' d' as'> es, <g es'> <bes es' g'> d, <g es'> <bes es' g'> |` })],
        play: [["nocturne", BOTH]],
      },
      { id: "debussy", title: "Debussy: Clair de lune, phần mở đầu", goal: "Rất nhẹ, không vội. Số 2 trên nhóm nốt là hai nốt chia đều ba móc đơn.", look: [beat("Chùm hai trong nhịp 9/8: hai nốt chiếm chỗ của ba.", 9, [["Móc đơn", [1, 1, 1, 1, 1, 1, 1, 1, 1]], ["Chùm hai", [1.5, 1.5, 1.5, 1.5, 1.5, 1.5]]], { unit: 8, group: 3 })], play: [["clair-de-lune", BOTH]] },
    ],
  },
];
