/**
 * Bài kiểm tra cuối mỗi cấp. Mỗi phần tính riêng: đạt phần nào được ghi phần đó, chưa đạt thì thử lại bao nhiêu lần cũng được.
 * Đề dựng ngẫu nhiên như phần kiểm tra đầu vào (placement.js). `slow` là số giây tối đa cho mỗi lần bấm.
 */
import { one, pick } from "./placement.js";
import { spell } from "./course.js";

const ly = String.raw;
const quarters = (midis, flats) => midis.map((m) => `${spell(m, flats)}4`).join(" ");
/** Số MIDI của một gam trưởng hoặc thứ trong khoảng cho trước. */
const scale = (tonic, steps, from, to) => {
  const list = [];
  for (let m = from; m <= to; m++) if (steps.includes((m - tonic + 120) % 12)) list.push(m);
  return list;
};
const MAJOR = [0, 2, 4, 5, 7, 9, 11];
/** Hai tay song song, móc đơn, `up` là các nốt tay phải đi lên. */
const together = (up, distance, flats, length = 8) => {
  const notes = [...up, ...up.slice(0, -1).reverse()];
  const text = (shift) => {
    let out = "";
    notes.forEach((m, i) => (out += `${spell(m + shift, flats)}${i === notes.length - 1 ? (length === 8 ? "4" : "2") : length} ${(i + 1) % (length === 8 ? 8 : 4) === 0 ? "| " : ""}`));
    return out;
  };
  return { R: text(0), L: text(-distance) };
};

export const LEVEL_TESTS = {
  "so-cap": [
    {
      id: "doc-not", title: "Đọc nốt ở cả hai khuông", kind: "read", slow: 4, ask: "Tay phải một ô, tay trái một ô. Nhìn hóa biểu trước.",
      make: (r) => one(r, [["G", 7, false, 66, 54], ["F", 5, true, 70, 58]].map(([key, tonic, flats, high, low]) => ({
        key,
        R: `${quarters(pick(scale(tonic, MAJOR, 64, 79), 4, r, high), flats)} | R1 |`,
        L: `R1 | ${quarters(pick(scale(tonic, MAJOR, 43, 60), 4, r, low), flats)} |`,
      }))),
    },
    {
      id: "hop-am", title: "Hợp âm ở thể gần nhau", kind: "read", slow: 6, ask: "Tay phải bấm ba nốt cùng lúc, tay trái bấm nốt gốc.",
      make: (r) => {
        const shapes = { C: [ly`<e' g' c''>2`, "c2"], F: [ly`<f' a' c''>2`, "f,2"], G: [ly`<d' g' b'>2`, "g,2"], Am: [ly`<e' a' c''>2`, "a,2"] };
        const order = one(r, [["C", "F", "G", "C"], ["C", "Am", "F", "G"], ["Am", "F", "C", "G"], ["F", "C", "G", "Am"]]);
        const line = (k) => `${shapes[order[0]][k]} ${shapes[order[1]][k]} | ${shapes[order[2]][k]} ${shapes[order[3]][k]} |`;
        return { R: line(0), L: line(1), chords: `${order[0]} ${order[1]} | ${order[2]} ${order[3]}` };
      },
    },
    {
      id: "nhip", title: "Móc đơn và chấm dôi", kind: "rhythm", ask: "Bấm phím Sol theo độ dài trên khuông. Trang đếm một ô rồi vào.",
      make: (r) => ({ absolute: false, R: one(r, [ly`g'4. g8 g g g4 | g8 g g4 g4. g8 | g2 r |`, ly`g'8 g g4 g4. g8 | g4. g8 g8 g g4 | g2 r |`, ly`g'4 g8 g g4. g8 | g8 g g g g4 g | g2 r |`]) }),
    },
    {
      id: "gam", title: "Gam một quãng tám, hai tay", kind: "read", slow: 3, ask: "Đi lên rồi đi xuống, hai tay cùng lúc. Chậm mà đều là được.",
      make: (r) => one(r, [
        { key: "G", ...together([67, 69, 71, 72, 74, 76, 78, 79], 12, false, 4) },
        { key: "F", ...together([65, 67, 69, 70, 72, 74, 76, 77], 12, true, 4) },
      ]),
    },
    {
      id: "hai-tay", title: "Đọc và chơi hai tay", kind: "read", slow: 4, ask: "Bốn ô, chơi một mạch, không dừng lại sửa.",
      make: (r) => one(r, [
        { key: "G", R: ly`b'4 a'8 b' g'4 d' | e'8 g' c''4 b'2 | a'4 d''8 c'' b'4 a' | g'1 |`, L: ly`g8 d' b d' g d' b d' | c' g e g g2 | fis4 d g fis | <g, d>1 |` },
        { key: "C", R: ly`g'4 e'8 f' g'4 c'' | b'8 a' g'4 e'2 | f'4 a'8 g' f'4 d' | c'1 |`, L: ly`c8 g e g c g e g | <e g>2 <c g> | <f a>4 q <g b> q | <c g>1 |` },
        { key: "F", R: ly`a'4 c'' bes'8 a' g'4 | a' f'2 r4 | g'8 a' bes'4 a' g' | f'1 |`, L: ly`f8 c' a c' <c e>2 | f8 c' a c' f2 | <bes, d>2 <c e> | <f, c>1 |` },
        { key: "Am", R: ly`e''4 d''8 c'' b'4 c'' | a'2 e' | f'4 a'8 b' c''4 b'8 gis' | a'1 |`, L: ly`a8 e' c' e' <e gis>2 | a8 e' c' e' a2 | <d f>2 <e gis> | <a, e>1 |` },
      ]),
    },
  ],
  "trung-cap": [
    {
      id: "doc-not", title: "Đọc nốt trong giọng nhiều dấu hóa", kind: "read", slow: 3.5, ask: "Tay phải một ô, tay trái một ô. Nhìn hóa biểu trước.",
      make: (r) => one(r, [["A", 9, false, 80, 56], ["Eb", 3, true, 80, 56], ["D", 2, false, 78, 54], ["Bb", 10, true, 75, 51]].map(([key, tonic, flats, high, low]) => ({
        key,
        R: `${quarters(pick(scale(tonic, MAJOR, 60, 82), 4, r, high), flats)} | R1 |`,
        L: `R1 | ${quarters(pick(scale(tonic, MAJOR, 41, 62), 4, r, low), flats)} |`,
      }))),
    },
    {
      id: "gam", title: "Gam hai quãng tám, hai tay", kind: "read", slow: 1.5, ask: "Đi lên rồi đi xuống, hai tay song song, đều hơn là nhanh.",
      make: (r) => one(r, [["D", 62, 0], ["A", 57, 0], ["Bb", 58, 1], ["Eb", 63, 1]].map(([key, low, flats]) => {
        const up = [0, 12].flatMap((o) => MAJOR.map((s) => low + o + s)).concat(low + 24);
        return { key, ...together(up, 12, Boolean(flats)) };
      })),
    },
    {
      id: "hop-am-bay", title: "Vòng ii V I với hợp âm bảy", kind: "read", slow: 6, ask: "Tay phải ba nốt, tay trái nốt gốc.",
      make: (r) => one(r, [
        { chords: "Dm7 G7 | Cmaj7", R: ly`<c' f' a'>2 <b f' g'> | <b e' g'>1 |`, L: ly`d2 g, | c1 |` },
        { chords: "Gm7 C7 | Fmaj7", key: "F", R: ly`<bes d' f'>2 <bes c' e'> | <a c' e'>1 |`, L: ly`g,2 c | f,1 |` },
        { chords: "Am7 D7 | Gmaj7", key: "G", R: ly`<g c' e'>2 <fis c' d'> | <fis b d'>1 |`, L: ly`a,2 d | g,1 |` },
      ]),
    },
    {
      id: "nhip", title: "Móc kép và đảo phách", kind: "rhythm", ask: "Bấm phím Sol theo độ dài trên khuông. Trang đếm một ô rồi vào.",
      make: (r) => ({ absolute: false, tempo: 66, R: one(r, [ly`g'8. g16 g4 g8 g4 g8 | g4 g8. g16 g2 |`, ly`g'8 g4 g8 g8. g16 g4 | g8. g16 g8 g g2 |`, ly`g'4 g8. g16 g8 g4 g8 | g8 g4 g8 g2 |`]) }),
    },
    {
      id: "rai", title: "Hợp âm rải hai quãng tám", kind: "read", slow: 1.8, ask: "Hai tay song song, ngón cái luồn dưới ngón 3.",
      make: (r) => one(r, [["C", 60, [0, 4, 7]], ["G", 55, [0, 4, 7]], ["F", 65, [0, 4, 7]], ["Am", 57, [0, 3, 7]]].map(([key, low, shape]) => (
        { key, ...together([...shape, ...shape.map((s) => s + 12), 24].map((s) => low + s), 24) }))),
    },
    {
      id: "hai-be", title: "Hai bè trong tay phải", kind: "read", slow: 4, ask: "Bè trên giữ phím, bè dưới đi tiếp.",
      make: (r) => one(r, [
        { R: ly`e''2 d'' | c''1 |`, R2: ly`g'4 a' f' g' | e' f' e'2 |`, L: ly`c2 g, | c1 |` },
        { R: ly`c''2 b' | a'1 |`, R2: ly`e'4 f' d' e' | c' d' c'2 |`, L: ly`a,2 e, | a,1 |` },
      ]),
    },
    {
      id: "hai-tay", title: "Đọc và chơi hai tay", kind: "read", slow: 3, ask: "Bốn ô, chơi một mạch, không dừng lại sửa.",
      make: (r) => one(r, [
        { key: "D", R: ly`fis'8 a' d''4 cis''8 b' a'4 | b'8. a'16 g'4 fis'2 | e'8 fis' g' a' b'4 cis'' | d''1 |`, L: ly`d8 a fis a a, e cis e | g, d b, d d a fis a | g,4 b, a, a | <d fis a>1 |` },
        { key: "Bb", R: ly`d''4 c''8 bes' f'4 bes' | es''8 d'' c'' bes' a'2 | g'8. a'16 bes'4 c'' a' | bes'1 |`, L: ly`bes,8 f d f bes, f d f | c g es g f c a, c | es4 g f f, | <bes, d f>1 |` },
        { key: "Em", R: ly`e''8 dis'' e'' b' g'4 b' | a'8 b' c'' a' b'2 | g'8. fis'16 e'4 fis' dis' | e'1 |`, L: ly`e8 b g b e b g b | a, e c e b, fis dis fis | c4 a, b, b | <e g b>1 |` },
      ]),
    },
  ],
  "cao-cap": [
    {
      id: "doc-not", title: "Đọc nốt trong giọng bốn, năm dấu hóa", kind: "read", slow: 3, ask: "Tay phải một ô, tay trái một ô, có cả nốt ngoài khuông.",
      make: (r) => one(r, [["E", 4, false, 87, 51], ["B", 11, false, 82, 58], ["Ab", 8, true, 85, 49], ["Db", 1, true, 78, 54]].map(([key, tonic, flats, high, low]) => ({
        key,
        R: `${quarters(pick(scale(tonic, MAJOR, 57, 88), 4, r, high), flats)} | R1 |`,
        L: `R1 | ${quarters(pick(scale(tonic, MAJOR, 36, 63), 4, r, low), flats)} |`,
      }))),
    },
    {
      id: "gam", title: "Gam nhiều phím đen, hai tay", kind: "read", slow: 1.2, ask: "Hai quãng tám, đi lên rồi đi xuống, hai tay song song.",
      make: (r) => one(r, [["B", 59, 0], ["E", 64, 0], ["Ab", 56, 1], ["Db", 61, 1]].map(([key, low, flats]) => {
        const up = [0, 12].flatMap((o) => MAJOR.map((s) => low + o + s)).concat(low + 24);
        return { key, ...together(up, 12, Boolean(flats)) };
      })),
    },
    {
      id: "rai-bay", title: "Rải hợp âm bảy hai quãng tám", kind: "read", slow: 1.5, ask: "Bốn nốt mỗi vị trí rồi luồn ngón cái, hai tay song song.",
      make: (r) => one(r, [["C", 55, "G7", [0, 4, 7, 10]], ["F", 60, "C7", [0, 4, 7, 10]], ["C", 62, "Dm7", [0, 3, 7, 10]], ["G", 57, "Am7", [0, 3, 7, 10]]].map(([key, low, chords, shape]) => (
        { key, chords, ...together([...shape, ...shape.map((s) => s + 12), 24].map((s) => low + s), 24, key === "F") }))),
    },
    {
      id: "nhip", title: "Chùm ba, móc đơn, móc kép", kind: "rhythm", ask: "Bấm phím Sol theo độ dài trên khuông. Phách đứng yên, chỉ cách chia đổi.",
      make: (r) => ({ absolute: false, tempo: 60, R: one(r, [
        ly`g'8 g \t { g g g } g4 \t { g8 g g } | g8 g g16 g g g g2 |`, ly`\t { g'8 g g } g8 g g16 g g g g4 | \t { g8 g g } g8 g g2 |`, ly`g'16 g g g g8 g \t { g g g } g4 | g8 g \t { g g g } g2 |`]) }),
    },
    {
      id: "hai-choi-ba", title: "Hai chọi ba", kind: "read", slow: 2, ask: "Một tay chùm ba, một tay móc đơn, rồi đổi vai.",
      make: (r) => one(r, [
        { R: ly`\t { c'8 d' e' f' e' d' } e'4 g' | e'8 f' g' a' g'2 |`, L: ly`c8 g e g c4 e | \t { c8 g e f, c a, } c2 |` },
        { key: "G", R: ly`b'8 a' g' a' b'4 d'' | \t { b'8 c'' d'' c'' b' a' } g'2 |`, L: ly`\t { g,8 d b, d a, fis, } g,4 b, | g,8 d d, d g,2 |` },
        { key: "Am", R: ly`\t { a'8 b' c'' d'' c'' b' } c''4 e'' | c''8 b' a' gis' a'2 |`, L: ly`a,8 e d gis a,4 c | \t { a,8 e c e, b, gis, } a,2 |` },
      ]),
    },
    {
      id: "ba-tang", title: "Ba tầng tiếng", kind: "read", slow: 3.5, ask: "Giai điệu giữ phím, bè giữa đi nhỏ, tay trái giữ nốt trầm.",
      make: (r) => one(r, [
        { key: "Eb", R: ly`g'2 f' | es'1 |`, R2: ly`s8 bes es' bes s bes d' bes | s bes g bes g2 |`, L: ly`es2 bes, | es1 |` },
        { key: "D", R: ly`a'2 g' | fis'1 |`, R2: ly`s8 d' fis' d' s cis' e' cis' | s d' a d' a2 |`, L: ly`d2 a, | d1 |` },
        { key: "Cm", R: ly`g'2 as' | g'1 |`, R2: ly`s8 c' es' c' s c' f' c' | s c' es' c' es'2 |`, L: ly`c2 f, | c1 |` },
      ]),
    },
    {
      id: "hai-tay", title: "Đọc và chơi hai tay", kind: "read", slow: 2.5, ask: "Bốn ô, chơi một mạch, không dừng lại sửa.",
      make: (r) => one(r, [
        { key: "Ab", R: ly`es''4 c''8 des'' es'' as'' g'' f'' | es''8. des''16 c''4 bes'2 | des''8 c'' bes' as' g' bes' es'' des'' | c''1 |`, L: ly`as,8 es c es as, es c es | as, es c es es, bes, g bes, | bes, f es as, es, bes, es g | <as, es as>1 |` },
        { key: "E", R: ly`gis'8 b' e'' dis'' cis'' b' a' gis' | fis'8. gis'16 a'4 b'2 | cis''8 b' a' gis' fis' a' dis' fis' | e'1 |`, L: ly`e,8 b, gis b, e, b, gis b, | b, fis dis fis e, b, gis b, | a, e cis' e b, fis a b, | <e, b, e>1 |` },
        { key: "Fm", R: ly`c''4 f''8 e'' f'' c'' as' f' | g'8. as'16 bes'4 c''2 | des''8 c'' bes' as' g' bes' e' g' | f'1 |`, L: ly`f,8 c as c f, c as c | c g e g f, c as c | bes, f des f c g e c | <f, c f>1 |` },
      ]),
    },
  ],
};
