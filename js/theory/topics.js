/**
 * Nhạc lý: mỗi chủ đề một ý, một hình có tiếng, và vài chỗ bấm thử trên đàn.
 * Số thứ tự tính theo chỗ đứng trong danh sách, nên đổi thứ tự hoặc chuyển nhóm chỉ là dời dòng.
 *
 * Chủ đề: id, title, idea (ý chính), thumb (hình nhỏ ở mục lục), look (hình), more (điều nên biết thêm),
 *   ask (câu đố bấm phím), lessons (bài để tập), drills (bài đọc nốt nhanh)
 * look:  keys   phím đàn có tên nốt, mỗi lựa chọn là một nhóm nốt; steps ghi khoảng cách ("cung" hoặc "semi"),
 *        words viết thêm chữ "nửa cung"
 *        demo   khuông nhạc + phím đàn      beat  nhịp      degrees  hợp âm theo bậc
 *        pick   chọn một trong nhiều hình   phrase  tốc độ và độ mạnh      session  các phần của một buổi tập
 * ask:   [câu hỏi, đích]. Đích là một nốt hoặc nhiều nốt lần lượt: số 0-11 là tên nốt ở quãng tám nào cũng được
 *        (0 = Đô), "+4" là cao hơn nốt vừa bấm 4 nửa cung, { midi } là đúng phím đó; { chord: [...] } là bấm đủ các nốt.
 *        Phần tử thứ ba, nếu có, là khoảng phím hiện trên màn hình.
 */
import { beat, ly } from "../course/course-parts.js";

const demo = (caption, piece) => ({ type: "demo", caption, names: true, piece: { key: "C", time: "4/4", tempo: 80, ...piece } });
const scale = (label, from, steps, note, flats = false) => {
  let at = from;
  return { label, notes: [at, ...steps.map((s) => (at += s))], note, flats };
};
const MAJOR = [2, 2, 1, 2, 2, 2, 1];
const chord = (label, root, minor, note, flats = false) => ({ label, notes: [root, root + (minor ? 3 : 4), root + 7], note, flats, together: true });
const interval = (label, size, note, flats = false) => ({ label, notes: [60, 60 + size], note, flats, together: true });
/** Một nốt trên khuông để đố: đọc rồi bấm đúng phím. */
const staff = (hand, note, key = "C") => ({ key, time: "4/4", tempo: 80, absolute: true, [hand]: `${note}1 |` });

export const GROUPS = [
  {
    title: "Nốt và phím đàn",
    topics: [
      {
        id: "bay-not", title: "Bảy nốt nhạc", thumb: { keys: [60, 62, 64, 65, 67, 69, 71] },
        idea: "Phím trắng mang bảy tên: Đô, Rê, Mi, Fa, Sol, La, Si. Hết Si lại tới Đô.",
        look: [{ type: "keys", caption: "Chữ cái là tên quốc tế của cùng nốt đó, hay gặp nhất ở tên hợp âm.", options: [scale("Bảy nốt", 60, MAJOR)] }],
        more: "Tìm Đô rất nhanh: đó là phím trắng nằm ngay bên trái cụm hai phím đen.",
        ask: [["Bấm một phím Đô.", 0], ["Bấm phím Sol.", 7], ["Bấm phím Mi.", 4], ["Bấm phím La.", 9], ["Bấm phím Si.", 11]],
        lessons: ["nam-not-khoa-sol"],
      },
      {
        id: "quang-tam", title: "Quãng tám", thumb: { keys: [60, 72], to: 74 },
        idea: "Từ một nốt tới nốt cùng tên kế tiếp là một quãng tám. Hai nốt nghe rất giống nhau, chỉ khác cao thấp.",
        look: [{ type: "keys", caption: "Các nốt cùng tên lặp lại đều đặn dọc bàn phím.", steps: "semi", from: 48, to: 72, options: [
          { label: "Đô", notes: [48, 60, 72], note: "Phím Đô ở giữa hình là Đô giữa, mốc chung của hai tay." }, { label: "Fa", notes: [53, 65] }, { label: "La", notes: [57, 69] },
        ] }],
        more: "Một quãng tám gồm 12 nửa cung, tính cả phím trắng lẫn phím đen. Dây của nốt trên rung nhanh gấp đôi nốt dưới.",
        ask: [["Bấm một phím Đô, rồi phím Đô kế tiếp cao hơn.", [0, "+12"], [48, 72]], ["Bấm một phím Sol, rồi phím Sol kế tiếp thấp hơn.", [7, "-12"], [48, 72]]],
        lessons: ["gam-hai-quang-tam"],
      },
      {
        id: "cung", title: "Nửa cung và một cung", thumb: { keys: [64, 65], arc: "½" },
        idea: "Nửa cung là hai phím sát nhau, kể cả phím đen. Một cung bằng hai nửa cung.",
        look: [{ type: "keys", caption: "Nhìn xem giữa hai phím có phím nào bị bỏ qua không.", steps: "cung", pairs: true, from: 60, to: 72, options: [
          { label: "Nửa cung", notes: [60, 61, 64, 65, 71, 72], note: "Mi với Fa, Si với Đô không có phím đen ở giữa, nên chỉ cách nhau nửa cung." },
          { label: "Một cung", notes: [60, 62, 64, 66, 67, 69], note: "Giữa hai phím luôn có đúng một phím bị bỏ qua." },
        ] }],
        ask: [["Bấm Mi, rồi lên nửa cung.", [4, "+1"]], ["Bấm Đô, rồi lên một cung.", [0, "+2"]], ["Bấm Sol, rồi lên nửa cung.", [7, "+1"]], ["Bấm Mi, rồi lên một cung.", [4, "+2"]]],
        lessons: ["gam-do"],
      },
      {
        id: "thang-giang", title: "Dấu thăng, dấu giáng", thumb: { keys: [61, 63, 66, 68, 70] },
        idea: "Dấu thăng nâng nốt lên nửa cung, dấu giáng hạ xuống nửa cung. Dấu bình trả nốt về như cũ.",
        look: [{ type: "keys", caption: "Một phím đen có hai tên, tùy bạn đi tới nó từ bên nào.", from: 60, to: 71, options: [
          { label: "Gọi theo thăng", notes: [61, 63, 66, 68, 70], note: "Đô thăng là phím sát bên phải Đô. Viết tắt bằng dấu #: C#, D#, F#, G#, A#." },
          { label: "Gọi theo giáng", notes: [61, 63, 66, 68, 70], flats: true, note: "Rê giáng là phím sát bên trái Rê, cũng chính là Đô thăng. Viết tắt bằng chữ b: Db, Eb, Gb, Ab, Bb." },
        ] }],
        more: "Dấu viết trước một nốt có hiệu lực tới hết ô nhịp đó.",
        ask: [["Bấm Fa thăng.", 6], ["Bấm Si giáng.", 10], ["Bấm Đô thăng.", 1], ["Bấm Mi giáng.", 3]],
        lessons: ["phim-den"],
      },
    ],
  },
  {
    title: "Đọc khuông nhạc",
    topics: [
      {
        id: "khoa-sol", title: "Khuông nhạc và khóa Sol", thumb: { staff: "R" },
        idea: "Khuông có năm dòng, đếm từ dưới lên. Nốt càng nằm cao thì tiếng càng cao.",
        look: [demo("Khóa Sol cuộn quanh dòng 2: nốt trên dòng đó là Sol. Từ một dòng sang khe kế bên là một bậc.", { R: ly`c4 d e f | g a b c |` })],
        more: "Đô giữa nằm dưới khuông nên cần một vạch ngắn riêng, gọi là dòng kẻ phụ.",
        ask: [["Nốt này là phím nào?", { midi: 67, show: staff("R", "g'") }], ["Nốt này là phím nào?", { midi: 64, show: staff("R", "e'") }], ["Nốt này là phím nào?", { midi: 60, show: staff("R", "c'") }], ["Nốt này là phím nào?", { midi: 71, show: staff("R", "b'") }]],
        lessons: ["nam-not-khoa-sol"], drills: ["sol-1", "sol-2"],
      },
      {
        id: "khoa-fa", title: "Khóa Fa", thumb: { staff: "L" },
        idea: "Khóa Fa dành cho nốt thấp, thường là tay trái. Hai chấm của khóa kẹp dòng 4, đó là nốt Fa.",
        look: [demo("Cùng một vị trí trên khuông nhưng khác khóa thì khác nốt, nên luôn nhìn khóa trước.", { L: ly`c4 d e f | g a b c |` })],
        more: "Đô giữa nằm ngay trên khuông khóa Fa và ngay dưới khuông khóa Sol. Hai khuông gặp nhau ở đó.",
        ask: [["Nốt này là phím nào?", { midi: 53, show: staff("L", "f") }], ["Nốt này là phím nào?", { midi: 48, show: staff("L", "c") }], ["Nốt này là phím nào?", { midi: 55, show: staff("L", "g") }], ["Nốt này là phím nào?", { midi: 60, show: staff("L", "c'") }]],
        lessons: ["khoa-fa"], drills: ["fa-1", "fa-2"],
      },
    ],
  },
  {
    title: "Nhịp",
    topics: [
      {
        id: "do-dai", title: "Độ dài của nốt", thumb: { bars: [[4], [2, 2], [1, 1, 1, 1]] },
        idea: "Vị trí trên khuông cho biết nốt nào, hình của nốt cho biết giữ bao lâu.",
        look: [beat("Mỗi hàng dưới chia đôi hàng trên. Phách vẫn đi đều, chỉ có nhiều nốt hơn.", 4, [["Tròn", [4]], ["Trắng", [2, 2]], ["Đen", [1, 1, 1, 1]], ["Móc đơn", Array(8).fill(0.5)], ["Móc kép", Array(16).fill(0.25)]], { first: 2 })],
        lessons: ["do-dai-not", "moc-don", "moc-kep"],
      },
      {
        id: "cham-lang", title: "Dấu chấm và dấu lặng", thumb: { bars: [[3, 1], [1, -1, 1, -1]] },
        idea: "Dấu chấm sau nốt cộng thêm nửa độ dài của nó. Dấu lặng là khoảng im, vẫn phải đếm đủ.",
        look: [beat("Trắng là 2 phách, thêm chấm thành 3. Đen là 1 phách, thêm chấm thành 1 rưỡi.", 4, [["Trắng chấm, đen", [3, 1]], ["Đen chấm, móc", [1.5, 0.5, 1.5, 0.5]], ["Đen, lặng", [1, -1, 1, -1]]])],
        lessons: ["nhip-ba", "cham-doi"],
      },
      {
        id: "so-nhip", title: "Ô nhịp và số chỉ nhịp", thumb: { time: [3, 4] },
        idea: "Vạch nhịp chia bản nhạc thành từng ô đều nhau. Hai con số ở đầu khuông cho biết mỗi ô có gì.",
        look: [{ type: "pick", label: "Số chỉ nhịp", options: [
          ["2/4", { type: "time", top: 2, bottom: 4, means: ["hai phách trong một ô", "nốt đen là một phách"], beat: beat("Một mạnh một nhẹ, như bước đi đều.", 2, [["Đen", [1, 1]]]) }],
          ["4/4", { type: "time", top: 4, bottom: 4, means: ["bốn phách trong một ô", "nốt đen là một phách"], beat: beat("Mạnh ở phách 1. Đây là nhịp hay gặp nhất.", 4, [["Đen", [1, 1, 1, 1]]]) }],
          ["3/4", { type: "time", top: 3, bottom: 4, means: ["ba phách trong một ô", "nốt đen là một phách"], beat: beat("Mạnh ở phách 1 rồi hai phách nhẹ, như điệu valse.", 3, [["Đen", [1, 1, 1]]]) }],
          ["6/8", { type: "time", top: 6, bottom: 8, means: ["sáu móc đơn trong một ô", "đếm bằng móc đơn"], beat: beat("Mạnh ở 1 và 4, nghe thành hai nhóm ba.", 6, [["Móc đơn", Array(6).fill(1)]], { unit: 8, group: 3 }) }],
        ] }, demo("Vạch đứng trên khuông là vạch nhịp. Qua mỗi vạch lại đếm từ 1.", { time: "3/4", R: ly`c'4 e g | f a c |`, absolute: true })],
        lessons: ["nhip-ba", "nhip-sau-tam"],
      },
      {
        id: "sac-thai", title: "Tốc độ và sắc thái", thumb: { sizes: [5, 7, 10, 13, 16] },
        idea: "Cùng những nốt ấy, đánh nhanh hay chậm, nhẹ hay mạnh sẽ thành hai câu nhạc khác nhau.",
        look: [{ type: "phrase", caption: "Chấm càng to là càng mạnh, càng thưa là càng chậm." }],
        more: "Số BPM là số phách trong một phút: 60 BPM là mỗi giây một phách.",
        lessons: ["dem-ba-phach", "cau-nhac"],
      },
    ],
  },
  {
    title: "Gam và giọng",
    topics: [
      {
        id: "gam-truong", title: "Gam trưởng", thumb: { keys: [67, 69, 71, 72, 74, 76, 78, 79], from: 67, to: 79 },
        idea: "Gam trưởng luôn đi theo một công thức: 1, 1, ½, 1, 1, 1, ½ cung. Bắt đầu từ nốt nào thì gam mang tên nốt đó.",
        look: [{ type: "keys", caption: "Đổi nốt bắt đầu, giữ nguyên các bước. Phím đen xuất hiện vì phải giữ đúng công thức.", steps: "cung", options: [
          scale("Đô", 60, MAJOR, "Đô trưởng chỉ dùng phím trắng."), scale("Sol", 67, MAJOR, "Sol trưởng cần Fa thăng để bước cuối chỉ còn nửa cung."),
          scale("Fa", 65, MAJOR, "Fa trưởng cần Si giáng để bước thứ ba chỉ còn nửa cung.", true), scale("Rê", 62, MAJOR, "Rê trưởng cần Fa thăng và Đô thăng."),
        ] }],
        ask: [["Đi lên gam Đô trưởng, bắt đầu từ Đô.", [0, 2, 4, 5, 7, 9, 11, 0]], ["Đi lên gam Sol trưởng, bắt đầu từ Sol.", [7, 9, 11, 0, 2, 4, 6, 7]]],
        lessons: ["gam-do", "giong-sol", "giong-fa"],
      },
      {
        id: "hoa-bieu", title: "Hóa biểu", thumb: { staff: "R", key: "D" },
        idea: "Dấu thăng hoặc giáng ở đầu khuông áp dụng cho mọi nốt cùng tên trong cả bài, khỏi viết lại từng chỗ.",
        look: [{ type: "pick", label: "Giọng", options: [
          ["Đô", demo("Không có dấu nào: toàn phím trắng.", { R: ly`c4 d e f | g a b c |` })],
          ["Sol", demo("Một dấu thăng nằm trên dòng Fa: mọi nốt Fa đều bấm Fa thăng.", { key: "G", R: ly`g'4 a b c | d e fis g |` })],
          ["Rê", demo("Hai dấu thăng: Fa và Đô.", { key: "D", R: ly`d4 e fis g | a b cis d |` })],
          ["Fa", demo("Một dấu giáng nằm trên dòng Si: mọi nốt Si đều bấm Si giáng.", { key: "F", R: ly`f4 g a bes | c d e f |` })],
        ] }],
        more: "Với dấu thăng, giọng trưởng nằm trên dấu cuối nửa cung: dấu cuối là Đô thăng thì bài ở giọng Rê trưởng, hoặc giọng thứ đi cùng nó là Si thứ.",
        ask: [["Nhìn hóa biểu. Nốt này là phím nào?", { midi: 66, show: staff("R", "fis'", "G") }], ["Nhìn hóa biểu. Nốt này là phím nào?", { midi: 70, show: staff("R", "bes'", "F") }], ["Nhìn hóa biểu. Nốt này là phím nào?", { midi: 73, show: staff("R", "cis''", "D") }]],
        lessons: ["giong-sol", "giong-fa"],
      },
      {
        id: "gam-thu", title: "Gam thứ", thumb: { keys: [69, 71, 72, 74, 76, 77, 79, 81], from: 69, to: 81 },
        idea: "Gam thứ nghe tối hơn gam trưởng, chủ yếu vì nốt thứ ba thấp hơn nửa cung.",
        look: [{ type: "keys", caption: "Cùng bắt đầu từ La, nghe ba gam cạnh nhau.", steps: "cung", options: [
          scale("Thứ tự nhiên", 69, [2, 1, 2, 2, 1, 2, 2], "La thứ dùng đúng bảy phím trắng của Đô trưởng, chỉ khác nốt bắt đầu."),
          scale("Thứ hòa âm", 69, [2, 1, 2, 2, 1, 3, 1], "Nâng Sol lên Sol thăng để câu nhạc bị hút về La. Từ Fa tới Sol thăng rộng 1½ cung."),
          scale("Trưởng", 69, MAJOR, "La trưởng: nốt thứ ba là Đô thăng thay vì Đô."),
        ] }],
        ask: [["Đi lên gam La thứ tự nhiên, bắt đầu từ La.", [9, 11, 0, 2, 4, 5, 7, 9]], ["Giờ là La thứ hòa âm: nâng Sol lên nửa cung.", [9, 11, 0, 2, 4, 5, 8, 9]]],
        lessons: ["la-thu"],
      },
    ],
  },
  {
    title: "Hợp âm",
    topics: [
      {
        id: "quang", title: "Quãng", thumb: { keys: [60, 67], arc: "5" },
        idea: "Quãng là khoảng cách giữa hai nốt, gọi theo số tên nốt đi qua, đếm cả nốt đầu và nốt cuối.",
        look: [{ type: "keys", caption: "Chọn quãng, nghe từng nốt rồi nghe hai nốt cùng lúc.", steps: "semi", words: true, from: 60, to: 72, options: [
          interval("2", 2, "Đô, Rê là hai tên nốt: quãng hai trưởng."), interval("3 thứ", 3, "Đô, Rê, Mi giáng: ba tên nốt, 3 nửa cung.", true),
          interval("3 trưởng", 4, "Đô, Rê, Mi: ba tên nốt, 4 nửa cung."), interval("4", 5, "Đô, Rê, Mi, Fa: quãng bốn đúng."),
          interval("5", 7, "Đô tới Sol: quãng năm đúng, nghe rỗng và vững."), interval("6", 9, "Đô tới La: quãng sáu trưởng."), interval("8", 12, "Đô tới Đô: quãng tám đúng."),
        ] }],
        ask: [["Bấm Đô, rồi lên một quãng ba trưởng.", [0, "+4"]], ["Bấm Đô, rồi lên một quãng năm đúng.", [0, "+7"]], ["Bấm La, rồi lên một quãng ba thứ.", [9, "+3"]]],
        lessons: ["ba-hop-am"],
      },
      {
        id: "hop-am", title: "Hợp âm trưởng và thứ", thumb: { keys: [60, 64, 67] },
        idea: "Lấy một nốt, bỏ một nốt, lấy một nốt: ba nốt như vậy là một hợp âm. Nốt giữa quyết định trưởng hay thứ.",
        look: [{ type: "keys", caption: "Trưởng: 4 rồi 3 nửa cung. Thứ: 3 rồi 4 nửa cung.", steps: "semi", options: [
          chord("C", 60, false, "Đô trưởng: Đô, Mi, Sol."), chord("Cm", 60, true, "Đô thứ: Đô, Mi giáng, Sol. So với C chỉ hạ nốt giữa nửa cung.", true),
          chord("F", 65, false, "Fa trưởng: Fa, La, Đô."), chord("G", 67, false, "Sol trưởng: Sol, Si, Rê."), chord("Am", 69, true, "La thứ: La, Đô, Mi."), chord("Dm", 62, true, "Rê thứ: Rê, Fa, La."),
        ] }],
        more: "Chữ hoa đứng một mình là hợp âm trưởng, thêm chữ m là hợp âm thứ.",
        ask: [["Bấm hợp âm C.", { chord: [0, 4, 7] }], ["Bấm hợp âm Cm.", { chord: [0, 3, 7] }], ["Bấm hợp âm G.", { chord: [7, 11, 2] }], ["Bấm hợp âm Am.", { chord: [9, 0, 4] }]],
        lessons: ["ba-hop-am", "hop-am-thu", "nghe-truong-thu"],
      },
      {
        id: "the-dao", title: "Thể đảo", thumb: { keys: [64, 67, 72] },
        idea: "Vẫn ba nốt ấy nhưng đổi nốt thấp nhất. Tên hợp âm giữ nguyên, tay di chuyển ít hơn khi đổi hợp âm.",
        look: [{ type: "keys", caption: "Hợp âm C ở ba thể. Nhìn nốt thấp nhất.", from: 60, to: 79, options: [
          { label: "Thể gốc", notes: [60, 64, 67], together: true, note: "Đô thấp nhất. Viết là C." }, { label: "Đảo một", notes: [64, 67, 72], together: true, note: "Mi thấp nhất. Viết là C/E." },
          { label: "Đảo hai", notes: [67, 72, 76], together: true, note: "Sol thấp nhất. Viết là C/G." },
        ] }],
        ask: [["Bấm hợp âm C với Mi thấp nhất.", { chord: [0, 4, 7], low: 4 }], ["Bấm hợp âm C với Sol thấp nhất.", { chord: [0, 4, 7], low: 7 }]],
        lessons: ["the-dao"],
      },
      {
        id: "bac", title: "Hợp âm trong một giọng", thumb: { text: "I V vi IV" },
        idea: "Mỗi nốt của gam dựng được một hợp âm, đánh số theo bậc. Đổi giọng thì tên đổi, còn bậc giữ nguyên.",
        look: [{ type: "degrees", caption: "Số hoa là hợp âm trưởng, số thường là thứ, vii° là hợp âm giảm. Đổi giọng rồi bấm lại để so.", degrees: ["I", "ii", "iii", "IV", "V", "vi", "vii°"], all: "Nghe lần lượt" }],
        more: "Nhiều bài hát chỉ xoay quanh I, V, vi, IV. Ở giọng Đô đó là C, G, Am, F.",
        ask: [["Ở giọng Đô, bấm hợp âm bậc V.", { chord: [7, 11, 2] }], ["Ở giọng Đô, bấm hợp âm bậc vi.", { chord: [9, 0, 4] }], ["Ở giọng Sol, bấm hợp âm bậc IV.", { chord: [0, 4, 7] }]],
        lessons: ["vong-dem", "doi-giong"],
      },
    ],
  },
  {
    title: "Đưa vào buổi tập",
    topics: [
      {
        id: "bai-tap", title: "Ba bài tập khởi đầu", thumb: { text: "C G Am F" },
        idea: "Một bài cho tai, một bài cho nhịp, một bài cho tay. Mỗi bài dùng lại những điều đã đọc ở các chủ đề trước.",
        look: [
          { type: "keys", caption: "1. Tai: nghe từng nốt của gam Đô, hát lại tên nốt, rồi mới bấm.", options: [scale("Gam Đô", 60, MAJOR)] },
          beat("2. Nhịp: đếm thành tiếng 1 2 3 4 và gõ theo, phách 1 mạnh hơn.", 4, [["Đen", [1, 1, 1, 1]]]),
          { type: "keys", caption: "3. Tay: đổi lần lượt C, G, Am, F, mỗi hợp âm giữ bốn phách.", from: 60, to: 72, options: [
            chord("C", 60, false), { label: "G", notes: [62, 67, 71], together: true }, { label: "Am", notes: [60, 64, 69], together: true }, { label: "F", notes: [60, 65, 69], together: true },
          ] },
        ],
        more: "G, Am và F ở đây là thể đảo, nên tay gần như đứng yên khi đổi hợp âm.",
        ask: [["Bấm hợp âm C.", { chord: [0, 4, 7] }], ["Đổi sang G.", { chord: [7, 11, 2] }], ["Đổi sang Am.", { chord: [9, 0, 4] }], ["Đổi sang F.", { chord: [5, 9, 0] }]],
        lessons: ["vong-dem", "nghe-vong"],
      },
      {
        id: "buoi-tap", title: "Một buổi tập gồm gì", thumb: { bars: [[1, 1, 1, 3]] },
        idea: "Tập ngắn mà đều mỗi ngày tốt hơn dồn vào một buổi dài. Mỗi phần nhắm một việc, phần dài nhất dành cho bài đang học.",
        look: [{ type: "session", caption: "Đi từ trên xuống. Bấm vào một phần để mở chỗ tập.", parts: [
          ["Khởi động", "Gam và năm ngón, chậm và đều.", "#/bai/luyen-ngon", 1],
          ["Hợp âm", "Đổi hợp âm mà không dừng nhịp.", "#/bai/vong-dem", 1],
          ["Đọc nốt", "Nhìn nốt, bấm ngay phím.", "#/luyen", 1],
          ["Bài đang học", "Từng tay, chỗ khó trước, rồi ghép hai tay.", "#/lo-trinh", 3],
        ] }],
        more: "Chỗ nào vấp thì chậm lại tới khi đúng, rồi mới tăng tốc độ. Tập nhanh mà sai là tay nhớ luôn chỗ sai.",
        lessons: ["luyen-ngon"],
      },
    ],
  },
];

export const TOPICS = GROUPS.flatMap((g) => g.topics.map((t) => ({ more: "", ask: [], lessons: [], drills: [], ...t, group: g.title }))).map((t, i) => ({ ...t, number: i + 1 }));
export const topicById = (id) => TOPICS.find((t) => t.id === id);
