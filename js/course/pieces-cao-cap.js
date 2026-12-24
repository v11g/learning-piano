/** Bài của Cao cấp, cùng cách viết với pieces-trung-cap.js. */
import { gam } from "./gam.js";

const ly = String.raw;

/** Gam nửa cung hai quãng tám: ngón 3 vào phím đen, ngón 2 vào chỗ hai phím trắng liền nhau. `first` là ngón của nốt thấp nhất. */
const CHROMATIC = "c cis d dis e f fis g gis a ais b".split(" ");
const chromatic = (home, first, fingers) => {
  const up = Array.from({ length: 25 }, (_, i) => [CHROMATIC[i % 12] + (home + Math.floor(i / 12) > 3 ? "'".repeat(home + Math.floor(i / 12) - 3) : ""), i ? fingers[i % 12] : first]);
  const all = [...up, ...up.slice(0, -1).reverse()];
  return all.map(([note, finger], i) => `${note}${i === 48 ? "1" : i ? "" : "8"}-${finger}${i % 8 === 7 || i === 48 ? " |" : ""}`).join(" ");
};

// ---------- Beethoven, op. 27 số 2, chương 1: mỗi ô là [giai điệu, bốn chùm ba, bè trầm] ----------
const x2 = (group) => `${group} ${group}`;
const x4 = (group) => x2(x2(group));
const MOON = [
  ["", x4("gis cis' e'"), "<cis, cis>1"],
  ["", x4("gis cis' e'"), "<b,, b,>1"],
  ["", `${x2("a cis' e'")} ${x2("a d' fis'")}`, "<a,, a,>2 <fis,, fis,>"],
  ["", "gis bis fis' gis cis' e' gis cis' dis' fis bis dis'", "<gis,, gis,>2 q"],
  ["r2 r4 gis'8. gis'16", `e gis cis' ${x2("gis cis' e'")} gis cis' e'`, "<cis, gis, cis>1"],
  ["gis'2. gis'8. gis'16", x4("gis dis' fis'"), "<bis,, gis, bis,>1"],
  ["gis'2 a'", `${x2("gis cis' e'")} ${x2("a cis' fis'")}`, "<cis, cis>2 <fis,, fis,>"],
  ["gis'2 fis'4 b'", `${x2("gis b e'")} ${x2("a b dis'")}`, "<b,, b,>2 q"],
  ["e'4 r r2", x4("gis b e'"), "<e, e>1"],
  ["r2 r4 g'8. g'16", x4("g b e'"), "<e, e>1"],
  ["g'2. g'8. g'16", x4("g b f'"), "<d, d>1"],
  ["g'2. fis'4", "g c' e' g b e' g cis' e' fis cis' e'", "<c, c>4 <b,, b,> <ais,, ais,>2"],
  ["fis'2 g'4 e'", `${x2("fis b d'")} g b cis' e b cis'`, "<b,, b,>2 e,4 g,"],
  ["fis'2 fis'", `${x2("fis b d'")} ${x2("fis ais cis'")}`, "fis,2 <fis,, fis,>"],
  ["b4 r r b'", `${x2("b d' fis'")} ${x2("b dis' fis'")}`, "<b,, b,>1~"],
  ["c''2. ais'4", x4("b e' g'"), "<b,, b,>4 <e, e> <g, g> <e, e>"],
  ["b'2. b'4", x4("b dis' fis'"), "<b,, b,>1~"],
  ["c''2. ais'4", x4("b e' g'"), "<b,, b,>4 <e, e> <g, g> <e, e>"],
  ["b'2 b'", `${x2("b dis' fis'")} ${x2("b d' eis'")}`, "<b,, b,>2 <gis,, gis,>"],
  ["b'2 a'", `${x2("b cis' gis'")} ${x2("a cis' fis'")}`, "<eis,, eis,>2 <fis,, fis,>"],
  ["g'2 fis'", `${x2("g b d'")} ${x2("fis a dis'")}`, "<b,, b,>2 <bis,, bis,>"],
  ["cis'2 cis'4 cis'", `${x2("cis fis a")} cis fis gis cis eis gis`, "cis,2 cis,"],
  ["r2 r4 cis''8. cis''16", `fis a cis' a cis' fis' ${x2("cis' fis' a'")}`, "<fis,, cis, fis,>1"],
  ["cis''2. cis''8. cis''16", x4("cis' gis' b'"), "<eis, cis eis>1"],
  ["cis''2 bis'4 cis''", `${x2("cis' fis' a'")} bis fis' a' cis' fis' a'`, "<fis, fis>2 <dis, dis>4 <cis, cis>"],
  ["dis''2. dis''4", x4("dis' fis' gis'"), "<bis,, gis, bis,>2. q4"],
  ["e''2 dis''4 cis''", `${x2("e' gis' cis''")} dis' fis' a' cis' e' ais'`, "<cis, gis, cis>2 <fis,, fis,>4 <fisis,, fisis,>"],
  ["", "bis' bis dis' gis' bis dis' a' bis dis' fis' bis dis'", "<gis,, gis,>1"],
  ["", "r bis dis' gis bis dis' a bis dis' fis bis dis'", "<gis,, gis,>1"],
  ["", "e e' gis' cis'' e' gis' e'' e' gis' cis'' e' gis'", "<gis,, gis,>1"],
  ["", ly`\clef bass r e gis cis' e gis e' e gis cis' e gis`, "<gis,, gis,>1"],
  ["", ly`dis a fis \clef treble bis a dis' bis fis' dis' a' fis' bis'`, "<gis,, gis,>1"],
  ["", ly`\clef bass e cis' gis \clef treble e' cis' gis' e' cis'' gis' e'' cis'' gis'`, "<gis,, gis,>1"],
  ["", "cis' fisis' e' ais' fisis' cis'' ais' e'' cis'' fisis'' e'' ais''", "<gis,, gis,>1"],
  ["", "fis' bis' a' dis'' bis' fis'' dis'' a'' fis'' bis'' a'' dis'''", "<gis,, gis,>1~"],
  ["", "bis'' fis'' a'' dis'' fis'' bis' dis'' a' bis' fis' a' dis'", "<gis,, gis,>1~"],
  ["", ly`fis' bis dis' \clef bass a bis fis a dis fis cis fis a`, "<gis,, gis,>1"],
  ["", "bis, fis gis a gis fis dis fis a cis fis a", "<gis,, gis,>1"],
  ["", "bis, fis gis a gis fis d fis a cis fis a", "<gis,, gis,>1"],
  ["", `bis, fis gis a gis fis ${x2("cis e cis'")}`, "<gis,, gis,>2 <a,, a,>"],
  ["", `${x2("dis a cis'")} dis gis bis dis fis bis`, "<fis,, fis,>2 <gis,, gis,>"],
  ["r2 r4 gis'8. gis'16", ly`e gis cis' \clef treble ${x2("gis cis' e'")} gis cis' e'`, "<cis, gis, cis>1"],
  ["gis'2. gis'8. gis'16", x4("gis dis' fis'"), "<bis,, gis, bis,>1"],
  ["gis'2 a'", `${x2("gis cis' e'")} ${x2("a cis' fis'")}`, "<cis, cis>2 <fis,, fis,>"],
  ["gis'2 fis'4 b'", `${x2("gis b e'")} ${x2("a b dis'")}`, "<b,, b,>2 q"],
  ["e'4 r r b'8. b'16", `gis b e' ${x2("b e' gis'")} b e' gis'`, "<e, e>1"],
  ["b'2. b'8. b'16", x4("b fis' a'"), "<dis, dis>1"],
  ["b'2 bis'4 cis''", `${x2("b e' gis'")} bis fis' gis' cis' e' gis'`, "<e, e>2 <dis, dis>4 <cis, cis>"],
  ["dis''2 e''", `${x2("dis' fis' gis'")} ${x2("e' gis' cis''")}`, "<bis,, gis, bis,>2 <cis, gis, cis>"],
  ["d''2 bis'", `${x2("d' fis' a'")} ${x2("bis fis' gis'")}`, "<fis,, fis,>2 <gis,, gis,>"],
  ["cis''2. cis''4", `${x2("cis' e' gis'")} ${x2("cis' eis' gis'")}`, "<cis, cis>1~"],
  ["d''2. bis'4", x4("cis' fis' a'"), "<cis, cis>4 <fis, fis> <a, a> <fis, fis>"],
  ["cis''2. cis''4", x4("cis' eis' gis'"), "<cis, cis>1~"],
  ["d''2. bis'4", x4("cis' fis' a'"), "<cis, cis>4 <fis, fis> <a, a> <fis, fis>"],
  ["cis''2 cis''", `${x2("cis' eis' gis'")} ${x2("cis' fis' a'")}`, "<cis, cis>2 <fis,, fis,>"],
  ["b'2. b'4", `${x2("b fis' a'")} b fis' a' b e' gis'`, "<dis, dis>2. <e, e>4"],
  ["a'4 a' gis' gis'", "a e' gis' a dis' fis' gis dis' fis' gis cis' e'", "<cis, cis>4 <dis, dis> <bis,, bis,> <cis, cis>"],
  ["fis'2 gis'4 a'", `${x2("fis cis' dis'")} gis cis' dis' a cis' dis'`, "<a,, a,>2 <gis,, gis,>4 <fis,, fis,>"],
  ["gis'2 gis'", `${x2("gis cis' e'")} ${x2("fis bis dis'")}`, "<gis,, gis,>2 q"],
  ["cis'4 r r2", `e gis cis' ${x2("gis cis' e'")} gis cis' e'`, "cis,1", 1],
  ["", x4("gis dis' fis'"), "bis,,1", 1],
  ["", "gis e' cis' gis' e' cis'' gis' e'' cis'' gis'' e'' cis''", "cis,1", 1],
  ["", ly`bis' dis'' a' bis' fis' a' \clef bass dis' fis' a~ <a bis> gis fis`, "gis,,1", 1],
  ["", ly`<e cis'> \clef treble e' cis' gis' e' cis'' gis' e'' cis'' gis'' e'' cis''`, "cis,1", 1],
  ["", ly`bis' dis'' a' bis' fis' a' \clef bass dis' fis' a~ <a bis> gis fis`, "gis,,1", 1],
  ["", "<e cis'> gis cis' e' cis' gis r e gis cis' gis e", "cis,1~", 2],
  ["", "r cis e gis e cis r r r r r r", "cis,1", 3],
  ["", "r r r r r r <e gis cis'>4*", "cis,2 <cis, gis, cis>", 4],
  ["", "<e gis cis'>1*", "<cis, gis, cis>1", 4],
];
const TENOR = [`s1`, "gis,2. gis,8. gis,16", "gis,2 cis", ly`gis,2 \t { gis,8 cis gis, e, gis, e, }`, "s1"];
const moon = (from, to) => {
  const bars = MOON.slice(from - 1, to);
  const run = (text) => {
    if (text.startsWith("<e gis cis'>1")) return "<e gis cis'>1";
    if (text.startsWith("r r r r r r <")) return "r2 <e gis cis'>";
    if (text.startsWith("r cis e gis")) return ly`\t { r8 cis e gis e cis } r2`;
    return ly`\t { ${text.replace(/^((?:\\clef \w+ )?)(<[^>]*>|\S+)/, "$1$28")} }`;
  };
  return {
    R: bars.map(([top, thirds]) => top || run(thirds)).join(" | ") + " |",
    R2: bars.map(([top, thirds]) => (top ? run(thirds) : "s1")).join(" | ") + " |",
    L: bars.map(([, , bass]) => bass).join(" | ") + " |",
    ...(bars.some((b) => b[3]) && { L2: bars.map((b) => TENOR[b[3] ?? 0]).join(" | ") + " |" }),
  };
};

// ---------- Beethoven, WoO 59: các đoạn của Für Elise ----------
const ELISE = {
  up: ["e''16-5 dis''-4", "r8"],
  first: ["e''16 dis'' e'' b'-2 d''-4 c''-3", "R4."],
  a: [
    ly`a'8-1 r16 c'-1 e'-2 a'-5 | b'8-5 r16 e'-1 gis'-2 b'-4 | c''8-5 r16 e'-1 e''-5 dis''-4 | e'' dis'' e'' b' d'' c'' | a'8 r16 c' e' a' | b'8 r16 e' c''-4 b'-3 |
      a'8-2 r16 b'-1 c''-2 d''-3 | e''8.-4 g'16-1 f''-5 e''-4 | d''8.-3 f'16-1 e''-4 d''-3 | c''8.-3 e'16-1 d''-4 c''-3 | b'8-2 r16 e'-1 e''-5 r | r e''-1 e'''-5 r r dis'' |
      e'' r r dis''-4 e''-5 dis'' | e'' dis'' e'' b' d'' c'' | a'8 r16 c' e' a' | b'8 r16 e' gis' b' | c''8 r16 e' e'' dis'' | e'' dis'' e'' b' d'' c'' | a'8 r16 c' e' a' | b'8 r16 e' c'' b'`,
    ly`a,16-5 e-2 a-1 r r8 | e,16-5 e-2 gis-1 r r8 | a,16 e a r r8 | R4. | a,16 e a r r8 | e,16 e gis r r8 |
      a,16 e a r r8 | c16-5 g-2 c'-1 r r8 | g,16-5 g-2 b-1 r r8 | a,16-5 e-2 a-1 r r8 | e,16-5 e-1 e'-1 r r \clef treble e'-2 | e''-1 r r dis'' e'' r |
      r dis'' e'' r r8 | R4. | \clef bass a,16 e a r r8 | e,16 e gis r r8 | a,16 e a r r8 | R4. | a,16 e a r r8 | e,16 e gis r r8`,
  ],
  b: [
    ly`a'8 r16 <e' c''> <f' c''> <e' g' c''> | c''4 f''16. e''32 | e''8 d'' bes''16. a''32 | a''16 g'' f'' e'' d'' c'' | bes'8 a' a'32 g' a' bes' | c''4 d''16 dis'' | e''8. e''16 f'' a' |
      c''4 d''16. b'32 | c'' g'' g' g'' a' g'' b' g'' c'' g'' d'' g'' | e'' g'' c''' b'' a'' g'' f'' e'' d'' g'' f'' d'' | c'' g'' g' g'' a' g'' b' g'' c'' g'' d'' g'' |
      e'' g'' c''' b'' a'' g'' f'' e'' d'' g'' f'' d'' | e'' f'' e'' dis'' e'' b' e'' dis'' e'' b' e'' dis'' | e''8. b'16 e'' dis'' | e''8. b'16 e'' dis'' | e'' dis'' e'' dis'' e'' dis''`,
    ly`a,16 e a <bes c'> <a c'> <g bes c'> | f a c' a c' a | f bes d' bes d' bes | f e' <f g bes> e' <f g bes> e' | f a c' a c' a | f a c' a c' a | e a c' a <d d'> f |
      g e' g e' g f' | \clef treble <c' e'>8 r16 <f' g'> <e' g'> <d' f' g'> | <c' e' g'>8 \clef bass <f a> <g b> | \clef treble c'8 r16 <f' g'> <e' g'> <d' f' g'> |
      <c' e' g'>8 \clef bass <f a> <g b> | <gis b>8 r r | R4. | R4. | R4.`,
  ],
  c: [
    ly`a'8 r r | <e' g' bes' cis''>4. | <f' a' d''>4 <cis'' e''>16 <d'' f''> | <gis' d'' f''>4 q8 | <a' c'' e''>4. | <f' d''>4 <e' c''>16 <d' b'> | <c' fis' a'>4 <c' a'>8 | q <e' c''> <d' b'> |
      <c' a'>4. | <e' g' bes' cis''>4. | <f' a' d''>4 <cis'' e''>16 <d'' f''> | <d'' f''>4 q8 | q4. | <g' es''>4 <f' d''>16 <es' c''> | <d' f' bes'>4 <d' f' a'>8 | <d' f' gis'>4 q8 |
      <c' e' a'>4 r8 | <e' b'> r r | \t { a16 c' e' a' c'' e'' d'' c'' b' } | \t { a' c'' e'' a'' c''' e''' d''' c''' b'' } | \t { a'' c''' e''' a''' c'''' e'''' d'''' c'''' b''' } |
      \t { bes''' a''' gis''' g''' fis''' f''' e''' dis''' d''' } | \t { cis''' c''' b'' bes'' a'' gis'' g'' fis'' f'' }`,
    ly`${Array(5).fill("a,16 a, a, a, a, a,").join(" | ")} | <d, a,>16 q q q q q | <dis, a,> q q q q q | <e, a,> q q q <e, gis,> q | <a,, a,> a, a, a, a, a, |
      ${Array(3).fill("a, a, a, a, a, a,").join(" | ")} | ${Array(3).fill("bes, bes, bes, bes, bes, bes,").join(" | ")} | b, b, b, b, b, b, | c4 r8 | <e gis>8 r r |
      a,, r <a c' e'> | q r q | q r q | q r r | R4.`,
  ],
};
const elise = (names, end) => Object.fromEntries(["R", "L"].map((hand, i) => [hand, [...names.map((n) => ELISE[n][i]), end[i]].join(" | ") + " |"]));

export const CAO_CAP = [
  // ---------- Phần chung: kỹ thuật ----------
  gam("gam-si-2", "Gam Si trưởng, hai quãng tám", "B", "b cis dis e fis gis ais b cis dis e fis gis ais b", "123123412312345", "432143213214321", { tempo: 76, octaveR: 4, octaveL: 3 }),
  gam("gam-re-giang-2", "Gam Rê giáng trưởng, hai quãng tám", "Db", "des es f ges as bes c des es f ges as bes c des", "231234123123412", "321432132143212", { tempo: 76 }),
  gam("gam-la-giang-2", "Gam La giáng trưởng, hai quãng tám", "Ab", "as bes c des es f g as bes c des es f g as", "341231234123123", "321432132143212", { tempo: 76 }),
  gam("gam-sol-giang-2", "Gam Sol giáng trưởng, hai quãng tám", "Gb", "ges as bes ces des es f ges as bes ces des es f ges", "234123123412312", "432132143213212", { tempo: 76 }),
  gam("gam-do-thu-2", "Gam Đô thứ hòa âm, hai quãng tám", "Cm", "c d es f g as b c d es f g as b c", "123123412312345", "543213214321321", { tempo: 76 }),
  gam("gam-fa-thu-2", "Gam Fa thứ hòa âm, hai quãng tám", "Fm", "f g as bes c des e f g as bes c des e f", "123412312341234", "543213214321321", { tempo: 76 }),
  gam("gam-fa-thang-thu-2", "Gam Fa thăng thứ hòa âm, hai quãng tám", "F#m", "fis gis a b cis d eis fis gis a b cis d eis fis", "341231234123123", "432132143213212", { tempo: 76 }),
  gam("gam-do-thang-thu-2", "Gam Đô thăng thứ hòa âm, hai quãng tám", "C#m", "cis dis e fis gis a bis cis dis e fis gis a bis cis", "341231234123123", "321432132143212", { tempo: 76 }),
  {
    id: "gam-nua-cung-2", title: "Gam nửa cung, hai quãng tám", key: "C", time: "4/4", tempo: 72, absolute: true,
    R: chromatic(4, 1, [2, 3, 1, 3, 1, 2, 3, 1, 3, 1, 3, 1]), L: chromatic(3, 1, [1, 3, 1, 3, 2, 1, 3, 1, 3, 1, 3, 2]),
  },
  {
    id: "gam-nguoc-chieu", title: "Gam Mi trưởng ngược chiều", key: "E", time: "4/4", tempo: 76, absolute: true,
    R: ly`
      e'8-1 fis'-2 gis'-3 a'-1 b'-2 cis''-3 dis''-4 e''-1 | fis''-2 gis''-3 a''-1 b''-2 cis'''-3 dis'''-4 e'''4-5 |
      e'''8-5 dis'''-4 cis'''-3 b''-2 a''-1 gis''-3 fis''-2 e''-1 | dis''-4 cis''-3 b'-2 a'-1 gis'-3 fis'-2 e'4-1 |`,
    L: ly`
      e'8-1 dis'-2 cis'-3 b-1 a-2 gis-3 fis-4 e-1 | dis-2 cis-3 b,-1 a,-2 gis,-3 fis,-4 e,4-5 |
      e,8-5 fis,-4 gis,-3 a,-2 b,-1 cis-3 dis-2 e-1 | fis-4 gis-3 a-2 b-1 cis'-3 dis'-2 e'4-1 |`,
  },
  {
    id: "rai-bay", title: "Rải hợp âm bảy, hai quãng tám", key: "C", time: "4/4", tempo: 66, absolute: true, chords: "G7 | G7 | Bdim7 | Bdim7 | C",
    R: ly`
      g8-1 b-2 d'-3 f'-4 g'-1 b'-2 d''-3 f''-4 | g''-5 f''-4 d''-3 b'-2 g'-1 f'-4 d'-3 b-2 | b-1 d'-2 f'-3 as'-4 b'-1 d''-2 f''-3 as''-4 |
      b''-5 as''-4 f''-3 d''-2 b'-1 as'-4 f'-3 d'-2 | <c'-1 e'-2 g'-3 c''-5>1 |`,
    L: ly`
      g,8-5 b,-4 d-3 f-2 g-1 b-4 d'-3 f'-2 | g'-1 f'-2 d'-3 b-4 g-1 f-2 d-3 b,-4 | b,-5 d-4 f-3 as-2 b-1 d'-4 f'-3 as'-2 |
      b'-1 as'-2 f'-3 d'-4 b-1 as-2 f-3 d-4 | <c-5 g-2 c'-1>1 |`,
  },
  {
    id: "ba-choi-hai", title: "Ba nốt tay phải, hai nốt tay trái", key: "C", time: "4/4", tempo: 54, absolute: true, chords: "C | G | C G | G C",
    R: ly`\t { c'8-1 d' e' f' e' d' e' f' g' a' g' f' } | \t { g' a' b' c'' b' a' } g'2 | \t { e'8 f' g' a' g' f' d' e' f' g' f' e' } | \t { d' e' f' e' d' b } c'2 |`,
    L: ly`c8-5 g-1 e g c g e g | g,-5 d-2 b-1 d g, d b d | c g e g g, d b d | g, d f d c g c4 |`,
  },
  {
    id: "hai-choi-ba", title: "Hai nốt tay phải, ba nốt tay trái", key: "C", time: "4/4", tempo: 54, absolute: true, chords: "C F | G C | Am G | C G",
    R: ly`g'8 e' f' g' a' f' g' a' | b' g' a' b' c''2 | c''8 a' b' c'' d'' b' c'' d'' | e'' c'' d'' b' c''2 |`,
    L: ly`\t { c8-5 g-1 e-2 c g e f,-5 c-2 a,-3 f, c a, } | \t { g, d b, g, d b, c g e c g e } | \t { a, e c a, e c g, d b, g, d b, } | \t { c g e g, d b, c g e } c4 |`,
  },
  {
    id: "bon-choi-ba", title: "Bốn nốt tay phải, ba nốt tay trái", key: "C", time: "4/4", tempo: 42, absolute: true, chords: "C G Am Em | F C G C",
    R: ly`c''16 e'' d'' c'' b' d'' c'' b' a' c'' b' a' g' b' a' g' | f' a' g' f' e' g' f' e' d' f' e' d' c'4 |`,
    L: ly`\t { c8-5 g-1 e-2 g, d b, a, e c e, b, g, } | \t { f, c a, c g e g, d b, } c4 |`,
  },
  {
    id: "hop-am-bon-not", title: "Hợp âm bốn nốt và quãng tám tay trái", key: "C", time: "4/4", tempo: 66, absolute: true, chords: "C | F | G | C | Am | Dm | G7 | C",
    R: ly`
      <c' e' g' c''>4 <e' g' c'' e''> <g' c'' e'' g''> <e' g' c'' e''> | <c' f' a' c''> <f' a' c'' f''> <a' c'' f'' a''> <f' a' c'' f''> | <b d' g' b'> <d' g' b' d''> <g' b' d'' g''> <d' g' b' d''> |
      <e' g' c'' e''>2 <c' e' g' c''> | <c' e' a' c''>4 <e' a' c'' e''> <a' c'' e'' a''> <e' a' c'' e''> | <d' f' a' d''> <f' a' d'' f''> <a' d'' f'' a''> <f' a' d'' f''> |
      <d' f' g' b'> <f' g' b' d''> <g' b' d'' f''> <b d' f' g'> | <c' e' g' c''>1 |`,
    L: ly`<c, c>2 <e, e> | <f, f> <a, a> | <g, g> <b, b> | <c c'> <c, c> | <a, a> <c c'> | <d d'> <f, f> | <g, g>4 <a, a> <b, b> <g, g> | <c, c>1 |`,
  },
  {
    id: "quang-tam-lien", title: "Giai điệu quãng tám liền tiếng", key: "Am", time: "3/4", tempo: 84, absolute: true, pedal: "2.", chords: "Am | Am | Am | E | F | Dm E | E7 | Am",
    R: ly`
      <e' e''>4 <a' a''> <gis' gis''> | <a' a''>2 <b' b''>4 | <c'' c'''> <b' b''> <a' a''> | <e' e''>2. | <f' f''>4 <a' a''> <c'' c'''> | <b' b''> <a' a''> <gis' gis''> | <b' b''> <c'' c'''> <gis' gis''> | <a' a''>2. |`,
    L: ly`a,8-5 e-2 a-1 c'-2 a e | a, e a c' a e | a, e a c' a e | e,-5 b,-2 e-1 gis-2 e b, | f, c f a f c | d a f a e b | e b gis d' e b | <a, e a>2. |`,
  },
  {
    id: "ba-tang", title: "Giai điệu, bè giữa, nốt trầm", key: "Eb", time: "4/4", tempo: 58, absolute: true, pedal: "2 2", chords: "Eb Bb7 | Bb Cm | Ab Bb7 | Eb | Ab Eb/G | Cm Fm7 | Bb7 | Eb", dyn: { 1: "p", 3: "cresc.", 5: "mf", 7: "dim.", 8: "p" },
    R: ly`g'2-5 as'4 g' | f'2 es'4 d' | es'2 bes'4-5 as' | g'1 | c''2-5 bes'4 as' | g'2 f'4 es' | f'4 g' f' d' | es'1 |`,
    R2: ly`
      s8 bes-1 es'-2 bes s d'-1 f' d' | s bes-1 d'-2 bes s c' s bes | s as c' as s d' f' d' | s bes es' bes s g bes g | s c' es' c' s es' s d' | s c' es' c' s c' s c' | s as s bes s as s as | s g bes g es'2 |`,
    L: ly`es2 bes, | d c | as, bes, | es es, | as, g, | c f, | bes, bes, | es,1 |`,
  },
  {
    // Đối chiếu với bản khắc thuộc phạm vi công cộng (Mutopia id 472, theo Peters)
    id: "chopin-20", title: "Prelude giọng Đô thứ", listen: "main", source: "Frédéric Chopin, op. 28 số 20", key: "Cm", time: "4/4", tempo: 42, absolute: true, dyn: { 1: "ff", 5: "p", 9: "pp", 11: "cresc." }, pedal: "4 4 4 4",
    R: ly`
      \clef bass <g c' es' g'>4 <as c' es' as'> <es' g'>8. <d' f'>16 <es g c' es'>4 | <es as c' es'> <f as des' f'> <c' es'>8. <bes des'>16 <c es as c'>4 |
      <d f b d'> <e g bes c' e'> g'8. f'16 <g c' es'>4 | <fis c' d'> <g b d' g'> \clef treble b'8. a'16 <b d' g'>4 |
      <es' g' es''> <es' as' es''> <d' d''> <d' g' d''> | <c' g' c''> <c' d' fis' d''> <d' g' b'>8. <c' a'>16 <b d' g'>4 | <c' g' c''> <as c' as'> g'8. f'16 <g c' es'>4 | \clef bass <es as c' es'> <f as des' f'> es'8. d'16 <es g c'>4 |
      \clef treble <es' g' es''> <es' as' es''> <d' d''> <d' g' d''> | <c' g' c''> <c' d' fis' d''> <d' g' b'>8. <c' a'>16 <b d' g'>4 | <c' g' c''> <as c' as'> g'8. f'16 <g c' es'>4 | \clef bass <es as c' es'> <f as des' f'> es'8. d'16 <es g c'>4 |
      \clef treble <c' es' g' c''>1 |`,
    R2: ly`
      s2 <g b>4 s | s2 <des es g>4 s | s2 <as c'>4 s | s2 <c' d' fis'>4 s | s2 as'8. fis'16 s4 | s1 | s2 <g d'>4 s | s2 <f g b>4 s | s2 as'8. fis'16 s4 | s1 | s2 <g d'>4 s | s2 <f g b>4 s | s1 |`,
    L: ly`
      <c, c>4 <f,, f,> <g,, g,> <c, g, c> | <as,, as,> <des,, des,> <es,, es,> <as,, as,> | <g,, g,> <c,, c,> <f,, f,> <c, c> | <d, a, d> <g,, g,> <d,, d,> <g,, g,> |
      <c, c> <c c'> <b, b> <bes, bes> | <a, a> <as, as> <g, g> <f, f> | <es, es> <f, f> <b,, b,> <c, c> | <as,, as,> <des,, des,> <g,, g,> <c,, c,> |
      <c, c> <c c'> <b, b> <bes, bes> | <a, a> <as, as> <g, g> <f, f> | <es, es> <f, f> <b,, b,> <c, c> | <as,, as,> <des,, des,> <g,, g,> <c,, c,> | <c g>1 |`,
  },
  {
    // Đối chiếu với bản LilyPond của Mutopia (BWV 772); bỏ láy
    id: "invention-1", title: "Invention số 1", source: "J. S. Bach, BWV 772", key: "C", time: "4/4", tempo: 66,
    R: ly`
      r16 c-1 d-2 e-3 f-4 d e c g'8-5 c b c | d16 g,-1 a b c a b g d'8 g f g | e16 a g f e g f a g f e d c e d f | e d c b a c b d c b a g fis a g b |
      a8 d, c'8. d16 b a g fis e g fis a | g b a c b d c e d b32 c d16 g b,8 a16 g | g8 r r4 r16 g a b c a b g | fis8 r r4 r16 a b c d b c a |
      b8 r r4 r16 d c b a c b d | c8 r r4 r16 e d c b d cis e | d8 cis d e f a, b! cis | d fis, gis a b c d4~ |
      d16 e, fis gis a fis gis e e' d c e d c b d | c a' gis b a e f d gis, f' e d c8 b16 a | a a' g f e g f a g2~ | g16 e f g a f g e f2~ |
      f16 g f e d f e g f2~ | f16 d e f g e f d e2~ | e16 c d e f d e c d e f g a f g e | f g a b c a b g c8 g e d16 c |
      c bes a g f a g bes a b c e, d c' f, b | <c g e>1 |`,
    L: ly`
      r2 r16 c-5 d-4 e-3 f-2 d e c | g'8 g, r4 r16 g' a b c a b g | c8 b c d e g, a b | c e, fis g a b c4~ |
      c16 d, e fis g e fis d g8 b, c d | e fis g e b8. c16 d8 d, | r16 g a b c a b g d'8 g fis g | a16 d, e fis g e fis d a'8 d c d |
      g,16 \clef treble g' f e d f e g f8 e f d | e16 a g f e g f a g8 f g e | f16 bes a g f a g bes a g f e d f e g | f e d c b d c e d c b a gis b a c |
      \clef bass b8 e, d'8. e16 c b a g! fis a gis b | a c b d c e d f e8 a, e' e, | a a, r4 r16 e'' d c b d cis e | d2~ d16 a b c d b c a |
      b2~ b16 d c b a c b d | c2~ c16 g a bes c a bes g | a8 bes a g f d' c bes | a f' e d e16 d, e f g e f d |
      e8 c d e f16 d e f g8 g, | <c c,>1 |`,
  },
  {
    // Đối chiếu với kho mẫu của music21 và bản khắc của Mutopia (id 998); bỏ láy và nốt hoa mỹ
    id: "mozart-545-1", title: "Sonata Đô trưởng, chủ đề một", source: "W. A. Mozart, K. 545, chương 1, ô 1 tới 12", key: "C", time: "4/4", tempo: 96, absolute: true, dyn: { 1: "p", 5: "p", 11: "f" },
    R: ly`
      c''2-1 e''4-3 g''-5 | b'4.-1 c''16 d'' c''4 r | a''2-3 g''4 c''' | g''-3 f''8 e''16 f'' e''4 r |
      a'8-1 b'16 c'' d''-1 e'' f'' g'' a'' g'' f'' e'' d'' c''-4 b' a' | g'8 a'16 b' c''-1 d'' e'' f'' g'' f'' e'' d'' c'' b'-4 a' g' |
      f'8 g'16 a' b'-1 c'' d'' e'' f'' e'' d'' c'' b' a'-4 g' f' | e'8 f'16 g' a'-1 b' c'' d'' e'' d'' c'' b' a' g'-4 f' e' |
      d'8 e'16 f' g'-1 a' b' cis'' d'' a' b' cis'' d''-1 e'' f'' g'' | a'' b'' c''' b'' a'' g'' f''-3 e'' f'' g'' a'' g'' f'' e'' d'' c''-2 | b'8-1 g'' e''-3 c'' d''-2 g'' e'' c'' | d''4 <b' d'' g''> g'-2 r |`,
    L: ly`
      \clef treble c'8-5 g'-1 e'-3 g' c' g' e' g' | d'-4 g'-1 f'-2 g' c' g' e' g' | c' a'-1 f'-2 a' c' g' e' g' | b-5 g'-1 d'-3 g' c' g' e' g' | f'4 r r \clef bass <f c'> | <e c'> r r q |
      <d b> r r q | <c c'> r r <c e> | <f a>1 | f4. g8 a4. fis8 | g,16-5 b,-4 d-2 g-1 g, c-3 e-2 g g, b, d g g, c e g | g,4 g g, r |`,
  },
  {
    id: "mozart-545-2", title: "Sonata Đô trưởng, chủ đề hai", source: "W. A. Mozart, K. 545, chương 1, ô 13 tới 28", key: "C", time: "4/4", tempo: 96, absolute: true, dyn: { 2: "p", 6: "mf", 10: "p", 12: "f" },
    R: ly`
      R1 | d'''8-5 b''-3 g''4.-1 a''16 b'' a''8 g'' | g''8.-3 fis''16-2 fis''4-3 r2 | d'''8 b'' g''4. a''16 b'' a''8 g'' | g''8. fis''16 fis''4 r2 |
      d'''4-5 r16 d'''-5 b''-4 g''-2 e''4-1 r16 e''-1 g''-2 e'' | c'''4 r16 c''' a'' fis'' d''4 r16 d'' fis'' d'' | b''4-5 r16 b'' g'' e'' c''4 r16 c'' e'' c'' | a''4 r16 a'' fis'' d'' b'4 r16 g''-5 d''-3 b'-2 |
      a'2 c''4-3 e''-3 | a''4. b''32 a'' gis'' a'' c'''8-5 a''-3 c''' a'' | b''-3 g''-1 d'''2-5 c'''16 b'' a'' g'' | a''1 |
      g''4 g''16-2 d''-1 g'' b''-4 d'''-5 b'' g'' b'' c'''-5 a''-3 fis''-2 a''-4 | g''4 g'16 d' g' b' d'' b' g' b' c'' a' fis' a' | g'4 <d'' b''> <b' g''> r |`,
    L: ly`
      cis'16-2 d'-1 cis' d' cis' d' cis' d' c'-2 d' c' d' c' d' c' d' | b-3 d' b d' b d' b d' b d' b d' b d' b d' | c' d' b d' a d' b d' c' d' b d' c' d' a d' |
      b d' b d' b d' b d' b d' b d' b d' b d' | c' d' b d' a d' b d' c' d' b d' c' d' a d' | \clef treble r16 b-5 d'-4 g'-2 b'4-1 r16 c' e' g' c''4 |
      r16 a c' fis' a'4 r16 b d' fis' b'4 | r16 g b e' g'4 r16 a c' e' a'4 | r16 fis a d' fis'4 r16 g b d' g'4 | <c' e'>8 q q q q q q q | <c' e'> q q q q q q q |
      d'16-5 b'-1 g'-2 b' d' b' g' b' d' b' g' b' d' b' g' b' | d' c'' fis' c'' d' c'' fis' c'' d' c'' fis' c'' d' c'' fis' c'' | <g' b'>4 r r <d' a' c''> | <g' b'> r r \clef bass <d a c'> | <g b> <g, g> q r |`,
  },
  {
    id: "doc-cc-1", title: "Đọc lần đầu, giọng Rê giáng", key: "Db", time: "4/4", tempo: 60, absolute: true,
    R: ly`as'4 f'8 ges' as'4 des'' | c''8 bes' as' ges' f'2 | ges'4 bes'8 as' ges'4 es' | f'8 ges' es' c' des'2 |`,
    L: ly`des8 as f as des as f as | as, ges es ges des as f as | es bes ges bes ges, des bes, des | as,4 as, <des as>2 |`,
  },
  {
    id: "doc-cc-2", title: "Đọc lần đầu, giọng Si thứ", key: "Bm", time: "3/4", tempo: 76, absolute: true,
    R: ly`fis'4 b' cis'' | d''8 cis'' b' a' g' fis' | e'4 g' b' | ais'2 fis'4 | b'8 cis'' d'' b' e''4 | d''8 cis'' b' ais' b' g' | fis'4 g'8 e' cis' ais | b2. |`,
    L: ly`b,8 fis d' fis d' fis | g, d b d b d | e, b, g b, g b, | fis, cis ais cis ais cis | b, fis d' fis g4 | fis8 d' fis, cis g, d | fis, cis e cis ais, e | <b, fis>2. |`,
  },
  {
    id: "doc-cc-3", title: "Đọc lần đầu, giọng Đô thứ", key: "Cm", time: "6/8", tempo: 52, absolute: true,
    R: ly`g'8 c'' es'' d''4 c''8 | b' c'' d'' g'4. | as'8 c'' f'' es''4 d''8 | c'' b' c'' es''4. | as'8 g' f' c''4 as'8 | g' f' es' d'4 g'8 | es' d' c' b4 d'8 | c'4. r |`,
    L: ly`c8 g es' g es' g | g, d b d b d | f, c as c as c | c g es' c4. | f,8 c as f4. | c8 g es' g,4. | g,8 es g g,4. | <c, c>4. r |`,
  },
  {
    id: "doc-cc-4", title: "Đọc lần đầu, giọng La trưởng", key: "A", time: "4/4", tempo: 72, absolute: true,
    R: ly`e''4 cis''8 d'' e'' a'' gis'' fis'' | e''4. d''8 cis''2 | b'8 cis'' d'' b' gis' a' b' d'' | cis''4 a' e'2 | fis'8 a' d'' cis'' b'4 a' | gis'8. a'16 b'4 e'' d'' | cis''8 e'' a' cis'' b' a' gis' b' | a'1 |`,
    L: ly`a,8 e cis' e a, e cis' e | e, b, gis d a, e cis' e | e, b, gis b, e, b, gis b, | a, e cis' e cis e a e | d a fis a d a fis a | e, b, gis b, e, b, gis b, | a, e cis' e e, b, gis d | <a, e a>1 |`,
  },
  // ---------- Đệm hát ----------
  {
    id: "bo-goc", title: "ii V I không nốt gốc, bốn giọng", key: "C", time: "4/4", tempo: 66, absolute: true, chords: "Dm9 G13 | Cmaj9 | Gm9 C13 | Fmaj9 | Am9 D13 | Gmaj9 | Cm9 F13 | Bbmaj9",
    R: ly`
      <f'-1 a'-2 c''-3 e''-5>2 <f' a' b' e''> | <e' g' b' d''>1 | <f' a' bes' d''>2 <e' a' bes' d''> | <e' g' a' c''>1 |
      <g' b' c'' e''>2 <fis' b' c'' e''> | <fis' a' b' d''>1 | <es' g' bes' d''>2 <es' g' a' d''> | <d' f' a' c''>1 |`,
    L: ly`d2 g, | c1 | g,2 c | f,1 | a,2 d | g,1 | c2 f, | bes,1 |`,
  },
  {
    id: "bo-goc-nhip", title: "Thế tay ấy, vào nhịp swing", key: "C", time: "4/4", tempo: 92, absolute: true, chords: "Dm9 | G13 | Cmaj9 | Cmaj9 | Gm9 | C13 | Fmaj9 | Fmaj9",
    R: ly`
      <f' a' c'' e''>4. q8 r2 | <f' a' b' e''>4. q8 r2 | <e' g' b' d''>4. q8 r2 | r4 q8-. r r q r4 |
      <f' a' bes' d''>4. q8 r2 | <e' a' bes' d''>4. q8 r2 | <e' g' a' c''>4. q8 r2 | q1 |`,
    L: ly`d4-3 f-1 a, d | g,-4 b, d f | c-5 e g a | g e d c | g,-4 bes, d f | c-5 e g bes | f,-5 a, c d | f,1 |`,
  },
  {
    id: "the-ba-cung", title: "Đường vòng nửa cung", key: "C", time: "4/4", tempo: 66, absolute: true, chords: "Dm9 Db9 | Cmaj9 | Dm7b5 G7b9 | Cm9 | Em7 Eb9 | Dm9 Db9 | Cmaj9",
    R: ly`<f' a' c'' e''>2 <f' as' ces'' es''> | <e' g' b' d''>1 | <f' as' c'' d''>2 <f' as' b' d''> | <es' g' bes' d''>1 | <g' b' d'' e''>2 <g' bes' des'' f''> | <f' a' c'' e''> <f' as' ces'' es''> | <e' g' b' d''>1 |`,
    L: ly`d2 des | c1 | d2 g, | c1 | e2 es | d des | c1 |`,
  },
  {
    id: "stride", title: "Tay trái stride", key: "C", time: "4/4", tempo: 84, absolute: true, chords: "C | C | F | C | D7 | G7 | C A7 | D7 G7 | C",
    R: ly`
      r8 g'-1 c'' e''-4~ e'' c'' g'4 | a'8 g' e' c' d' e'4. | r8 a' c'' f''~ f'' c'' a'4 | g'8 e' g' c''~ c''2 | r8 fis' a' d''~ d'' a' fis'4 | f'8 g' a' b' d''4 b' |
      c''8 g' e' c'' cis'' a' e'4 | d''8 c'' a' fis' g' b' d''4 | c'' <e' g' c''> <c' e' g' c''> r |`,
    L: ly`
      c,4-5 <g c' e'> g,-5 <g c' e'> | c, <g c' e'> e, <g c' e'> | f, <a c' f'> c <a c' f'> | c, <g c' e'> g, <g c' e'> | d, <fis a c'> a, <fis a c'> | g, <f b d'> d <f b d'> |
      c <g c' e'> a, <g cis' e'> | d <fis c'> g, <f b> | c <g c' e'> <c, c> r |`,
  },
  {
    // Theo kho mẫu của music21 (bản in 1899); không chơi lặp lại
    id: "maple-leaf-1", title: "Maple Leaf Rag, phần đầu", listen: "main", source: "Scott Joplin, 1899", key: "Ab", time: "2/4", tempo: 66, pickup: 0.5, absolute: true, dyn: { 1: "f", 7: "p", 9: "f" },
    R: ly`
      r8 | r16 as' <es' es''> as' c'' <es' es''>8 g'16 | <es' es''>16 g' bes' <es' es''>~ <es' es''>4 | r16 as' <es' es''> as' c'' <es' es''>8 g'16 |
      <es' es''>16 g' bes' <es' es''>~ <es' es''>8 r16 <es' es''> | r16 as' ces'' <fes' fes''> r <es' es''> r <es' es''> |
      r16 as' ces'' <fes' fes''> r <es' es''> r8 | r2 | r16 as' ces'' as'' r as'' ces''' as''' |
      <as'' as'''>8 <as'' as'''> <as'' as'''> <as'' as'''>16 <as'' as'''>~ | <as'' as'''>16 es''' f''' c''' es''' <as'' f'''>8 <fes'' as''>16~ |
      <fes'' as''>16 bes'' <fes'' ces'''> as'' bes'' <es'' c'''>8 as''16 | <es'' c'''>16 as'' <es'' bes''>8 <es'' as''> r16 <as' as''>~ |
      <as' as''>8 <as' as''> <as' as''> <as' as''>16 <as' as''>~ | <as' as''>16 es'' <as' f''> c'' es'' <as' f''>8 <fes' as'>16~ |
      <fes' as'>16 bes' <fes' ces''> as' bes' <es' c''>8 as'16 | <es' c''>16 as' <es' bes'>8 <es' as'> r |`,
    L: ly`
      <es, es>8 | <as, as>8 <es as c'> <es as c'> <a, a> | <bes, bes>8 <es g des'> <es g des'> <es, es> | <as, as>8 <es as c'> <es as c'> <a, a> |
      <bes, bes>8 <es g des'> <es g des'> <es, es> | <fes, fes>4 <es, es>8 <es, es> | <fes, fes>4 <es, es>8 r | as,,16 as, ces as as, as ces' as' | as8 r as' r |
      \clef treble <d' f' as' b'>8 <d' f' as' b'> <d' f' as' b'> <d' f' as' b'> | <es' as' c''>8 <es' as' c''> <es' as' c''> <es' as' c''> |
      <fes' as' ces''>8 <fes' as' ces''> <es' as' c''> <es' as' c''> | <es' as' c''>8 <es' g' des''> <as' c''> r |
      \clef bass <d f as b>8 <d f as b> <d f as b> <d f as b> | <es as c'>8 <es as c'> <es as c'> <es as c'> | <fes as ces'>8 <fes as ces'> <es as c'> <es as c'> |
      <es g c'>8 <es g des'> <as c'> r |`,
  },
  {
    id: "maple-leaf-2", title: "Maple Leaf Rag, phần hai", listen: "main", source: "Scott Joplin, 1899", key: "Ab", time: "2/4", tempo: 66, absolute: true, dyn: { 1: "mf" },
    R: ly`
      r16 g'' <es'' es'''> g'' bes'' <d'' d'''>8 g''16 | <des'' des'''>16 g'' bes'' <c'' c'''>~ <c'' c'''> es'' <bes' bes''> es'' |
      r16 c'' <as' as''> c'' es'' <f' f''>8 c''16 | <as' as''>16 c'' es'' <f' f''>~ <f' f''> c'' <f' f''>8 | r16 es'' <g' g''> bes' des'' <f' f''>8 es''16 |
      <g' g''>16 bes' des'' <f' f''>~ <f' f''> des'' <f' f''>8 | r16 c'' <as' as''> c'' es'' <f' f''>8 c''16 |
      <as' as''>16 c'' es'' <f' f''>~ <f' f''> c'' <f' f''>8 | r16 g'' <es'' es'''> g'' bes'' <d'' d'''>8 g''16 |
      <des'' des'''>16 g'' bes'' <c'' c'''>~ <c'' c'''> es'' <bes' bes''> es'' | r16 c'' <as' as''> c'' es'' <f' f''>8 c''16 |
      <as' as''>8 <as' as''> <g' g''> <ges' ges''> | r16 f' a' c'' f'' c'' a' f' | r16 f' bes' des'' <f' f''>8 <f' bes' des''> |
      <d' f' as' c''>8 r16 <d' f' as' c''> r <des' bes'>8 es'16 | r16 as' c'' es'' <as' as''>8 r |`,
    L: ly`
      <bes, bes>16 r <es g des'>8 <es, es> <es g des'> | <bes, bes>8 <es g des'> <es, es> <g, g> | <as, as>8 <es as c'> <es, es> <es as c'> |
      <as, as>8 <es as c'> <as, as> <a, a> | <bes, bes>8 <es g des'> <es, es> <es g des'> | <bes, bes>8 <es g des'> <bes, bes> <b, b> |
      <c c'>8 <es as c'> <es, es> <es as c'> | <as, as>8 <es as c'> <as, as> <a, a> | <bes, bes>8 <es g des'> <es, es> <es g des'> |
      <bes, bes>8 <es g des'> <es, es> <g, g> | <as, as>8 <es as c'> <es, es> <es as c'> | <as, as>8 <as, as> <g, g> <ges, ges> | <f, f>8 <f, f> <a, a> <a, a> |
      <bes, bes>8 <f bes des'> <f bes des'> <f bes des'> | <bes, f bes>8 <bes, f bes> <es, es> <g, g> | <as, as>8 <as c' es'> <as c' es'> r |`,
  },
  {
    id: "hop-am-luot", title: "Hợp âm lướt nối từng nửa cung", key: "C", time: "4/4", tempo: 60, absolute: true, chords: "C C#dim7 | Dm7 D#dim7 | C/E F | F#dim7 C/G | A7 D7 | G7sus4 G7 | C F/C | C",
    R: ly`
      <e' g' c''>2 <e' g' bes'> | <f' a' c''> <fis' a' c''> | <g' c'' e''> <a' c'' f''> | <a' c'' es''> <g' c'' e''> | <g' cis'' e''> <fis' c'' d''> | <f' c'' d''> <f' b' d''> | <e' g' c''> <f' a' c''> | <e' g' c''>1 |`,
    L: ly`<c, c>2 <cis, cis> | <d, d> <dis, dis> | <e, e> <f, f> | <fis, fis> <g, g> | <a, a> <d, d> | <g, g> q | <c c'> q | <c, c>1 |`,
  },
  {
    id: "gospel", title: "Đệm gospel nhịp 12/8", listen: "main", key: "C", time: "12/8", tempo: 56, absolute: true, chords: "C F/C | C C7 | F F#dim7 | C/G G7 | C F/C | C",
    R: ly`
      <e' g' c''>8 q q q q q <f' a' c''> q q <e' g' c''> q q | <e' g' c''> q q q q q <e' bes' c''> q q q q q | <f' a' c''> q q q q q <fis' a' c''> q q <es' a' c''> q q |
      <e' g' c''> q q q q q <f' g' b'> q q q q q | <e' g' c''> q q q q q <f' a' c''> q q <e' g' c''> q q | <e' g' c''>1. |`,
    L: ly`
      c4-1 c8 g,4 g,8 f,4 f,8 c4 c8 | c4 c8 g,4 g,8 c4 c8 d4 e8 | f4 f8 c4 c8 fis4 fis8 fis4 fis8 | g4 g8 e4 e8 g,4 g,8 b,4 b,8 | c4 c8 g,4 g,8 f,4 f,8 c4 c8 | <c, c>1. |`,
  },
  {
    id: "cau-noi", title: "Câu nối giữa hai câu hát", key: "C", time: "4/4", tempo: 66, absolute: true, pedal: "2 2", chords: "C | Am7 | F | G7 | C | Am7 | F G | C",
    R: ly`
      <e' g' c''>2 g''8-5 e'' d'' c'' | <e' a' c''>2 r8 e''-1 g''-2 a''-3 | <a' c'' f''>2 c'''8-5 a'' g'' f'' | <f' b' d''>2 r8 g'-1 b'-2 d''-3 |
      <e' g' c''>2 e''16-1 g''-2 a''-3 c'''-5 a'' g'' e'' c'' | <e' a' c''>2 a''16-5 g'' e'' d'' c'' a' g' e' | <f' a' c''>2 <d' g' b'>8 g'16-1 a' b' c''-1 d'' e'' | <e' g' c'' e''>1 |`,
    L: ly`c8-5 g-2 e'-1 g <c g>2 | a,8 e c' e <a, e>2 | f,8 c a c <f, c>2 | g,8 d b d <g, d>2 | c8 g e' g <c g>2 | a,8 e c' e <a, e>2 | f,8 c a c g, d b d | <c, g, c>1 |`,
  },
  {
    id: "cau-ii-v-i", title: "Câu ứng tác trên ii V I", key: "C", time: "4/4", tempo: 84, absolute: true, chords: "Dm7 | G7b9 | Cmaj7 | C6 | Gm7 | C7b9 | Fmaj7 | F6",
    R: ly`
      d''8 f'' a'' f'' e'' d'' c'' a' | b' c'' d'' f'' as'' f'' d'' b' | c'' e'' g'' e'' d'' c'' b' a' | g'2 r | g'8 bes' d'' f'' e'' d'' c'' bes' | a' bes' c'' e'' des'' bes' g' e' | f' a' c'' a' g' f' e' d' | c'2 r |`,
    L: ly`<d c'>1 | <g, f> | <c b> | <c a> | <g, f> | <c bes> | <f, e> | <f, d> |`,
  },
  {
    id: "blues-do", title: "Một vòng blues ứng tác", key: "C", time: "4/4", tempo: 88, absolute: true, chords: "C7 | F7 | C7 | C7 | F7 | F7 | C7 | A7 | Dm7 | G7 | C7 A7 | C7",
    R: ly`
      g'8 bes' c'' es'' e'' c'' bes' g' | f' a' c'' es'' c'' a' f'4 | r8 c'' es'' e'' g'' e'' c'' bes' | g'2 r8 c'' d'' es'' | f'' es'' c'' a' c'' es'' f''4 | as''8 f'' es'' c'' a'4 r |
      g'8 a' bes' c'' es'' e'' g''4 | e''8 cis'' bes' a' g'2 | f'8 a' c'' e'' d'' c'' a' f' | b' d'' f'' as'' g'' f'' d'' b' | c'' es'' e'' g'' a'' g'' e'' cis'' | g'' es'' c'' bes' c''2 |`,
    L: ly`
      <c e bes>4. q8 r2 | <f a es'>4. q8 r2 | <c e bes>4. q8 r2 | q4. q8 r2 | <f a es'>4. q8 r2 | q4. q8 r2 | <c e bes>4. q8 r2 | <e g cis'>4. q8 r2 | <d f c'>4. q8 r2 | <g, f b>4. q8 r2 | <c e bes>2 <e g cis'> | <c e bes>1 |`,
  },
  {
    // Giai điệu đối chiếu với kho mẫu của music21; hòa âm và phần đệm tự soạn
    id: "aloha-oe", title: "Aloha ʻOe, trọn bài", source: "Liliʻuokalani, 1878, soạn lại cho piano", key: "G", time: "4/4", tempo: 66, pickup: 1, absolute: true, pedal: "2 2",
    chords: "G C | G | D7 | D7 | G C | G Em7 | Am7 D7 | G G7 | C Am7 | G/D Em7 | A9 D7 | G G7 | C | G/B Em7 | Am7 D7 | G", dyn: { 1: "mp", 9: "f", 13: "mf", 15: "dim.", 16: "p" },
    R: ly`
      d'8 g' | b'4. a'8 g' fis' g' e' | d'2 r4 b' | a'4. gis'8 a' a' c'' b' | a'2. d'8 g' | b'4. a'8 g' fis' g' e' | d'2 r4 d' | e'4 a'8 g' fis' b' a' fis' | g'2 r8 g' g' fis' |
      <g' c'' e''>4 <c'' g''> <e'' c'''>8 e'' e'' e'' | <b' d''>4 <d'' g''> <d'' g'' b''> g''8 g'' | <cis'' fis''> fis'' fis'' g'' <c'' a''> gis'' a'' c''' | <d'' b''>2 <b' f'' g''>4 r8 fis'' |
      <b' e''>4 <e'' g''> <e'' c'''>4. e''8 | <b' d''>8 d'' <d'' g''> g'' <d'' g'' b''>4. g''8 | <c'' fis''>4. g''8 <c'' b''> a''4 <c'' fis''>8 | <b' d'' g''>1 |`,
    L: ly`
      r4 | g,8 d b d c g e' g | g, d b d g,4 r | d8 a c' a fis a c' a | d a c' a d4 r | g,8 d b d c g e' g | g, d b d e b d' b | a, e c' e d a c' a | g, d b d g, d f d |
      c g e' g a, e c' e | d g b g e b d' b | a, g cis' g d a c' a | g, d b d g, d f d | c g e' g c g e' g | b, g d' g e b d' b | a, e c' g d a c' a | <g, d g>1 |`,
  },
  // ---------- Cổ điển ----------
  {
    id: "lay-dai", title: "Láy dài bằng hai cặp ngón", key: "C", time: "4/4", tempo: 48, absolute: true, chords: "G7 | C | G7 | C",
    R: ly`
      d''16-2 e''-3 d'' e'' d'' e'' d'' e'' d'' e'' d'' e'' d'' e'' c''-1 d''-2 | c''2-1 r | b'16-3 c''-4 b' c'' b' c'' b' c'' b' c'' b' c'' b' c'' a'-2 b'-3 | c''2-4 r |`,
    L: ly`g,4-5 <b,-3 f-1> <b, d f> <b, f> | <c-5 e-3 g-1>2 r | g,4 <b, f> <b, d f> <b, f> | <c e g>2 r |`,
  },
  {
    id: "lay-ngan", title: "Láy ngắn trên giai điệu", key: "G", time: "3/4", tempo: 60, absolute: true, chords: "G | D | G | D7 | G",
    R: ly`d''4 g'8 a' b' c'' | c''32-3 b'-2 a'8. d'4 d' | b'32-3 a'-2 g'8. a'8 b' c'' d'' | d''32-4 c''-3 b'8. a'4 fis' | g'2. |`,
    L: ly`g8 b d' b g4 | fis8 a d' a d4 | g8 b e4 fis | g d d, | <g, d g>2. |`,
  },
  {
    // Đối chiếu với bản khắc thuộc phạm vi công cộng của Mutopia (id 931, theo Breitkopf 1888); bỏ nốt hoa mỹ
    id: "elise-2", title: "Für Elise, đoạn Fa trưởng", source: "Beethoven, WoO 59", key: "Am", time: "3/8", tempo: 100, absolute: true,
    ...elise(["b"], [ly`e'' dis'' e'' b' d'' c'' | a'4 r8`, ly`R4. | a,16 e a8 r`]),
  },
  {
    id: "elise-3", title: "Für Elise, đoạn nốt trầm lặp", listen: "main", source: "Beethoven, WoO 59", key: "Am", time: "3/8", tempo: 100, absolute: true,
    ...elise(["c"], [ly`e''16 dis'' e'' b' d'' c'' | a'4 r8`, ly`R4. | a,16 e a8 r`]),
  },
  {
    id: "elise-tron", title: "Für Elise, trọn bài", listen: "main", source: "Beethoven, WoO 59, không chơi lặp lại", key: "Am", time: "3/8", tempo: 100, pickup: 0.5, absolute: true,
    ...elise(["up", "first", "a", "b", "first", "a", "c", "first", "a"], ["a'4 r8", "<a,, a,>4 r8"]),
  },
  {
    // Theo bản MusicXML thuộc phạm vi công cộng của Noctave (Mutopia id 550), khớp với tệp MIDI của Mutopia
    id: "bach-prelude-do-thu", title: "Prelude giọng Đô thứ", source: "J. S. Bach, BWV 847", key: "Cm", time: "4/4", tempo: 72, absolute: true, dyn: { 28: "Presto", 34: "Adagio", 35: "Allegro" },
    R: ly`
      c''16 es' d' es' c' es' d' es' c'' es' d' es' c' es' d' es' | as'16 f' e' f' c' f' e' f' as' f' e' f' c' f' e' f' |
      b'16 f' es' f' d' f' es' f' b' f' es' f' d' f' es' f' | c''16 g' f' g' es' g' f' g' c'' g' f' g' es' g' f' g' |
      es''16 as' g' as' es' as' g' as' es'' as' g' as' es' as' g' as' | d''16 fis' e' fis' d' fis' e' fis' d'' fis' e' fis' d' fis' e' fis' |
      d''16 g' fis' g' d' g' fis' g' d'' g' fis' g' d' g' fis' g' | c''16 e' d' e' c' e' d' e' c'' e' d' e' c' e' d' e' |
      c''16 f' e' f' c' f' e' f' c'' f' e' f' c' f' e' f' | bes'16 f' es' f' d' f' es' f' bes' f' es' f' d' f' es' f' |
      bes'16 g' f' g' es' g' f' g' bes' g' f' g' es' g' f' g' | as'16 g' f' g' es' g' f' g' as' g' f' g' es' g' f' g' |
      as'16 d' c' d' bes d' c' d' as' d' c' d' bes d' c' d' | g'16 bes as bes es' bes as bes g' bes as bes es' bes as bes |
      f'16 c' bes c' a c' bes c' f' c' bes c' a c' bes c' | f'16 d' c' d' b d' c' d' f' d' c' d' b d' c' d' | f'16 d' c' d' b d' c' d' f' d' c' d' b d' c' d' |
      es'16 c' b c' g c' b c' es' c' b c' g c' b c' | f16 es' d' es' f' es' d' es' f es' d' es' f' es' d' es' | fis16 c' b c' es' c' b c' fis c' b c' es' c' b c' |
      es'16 c' b c' g c' b c' es' c' b c' g c' b c' | fis'16 c' b c' a c' b c' fis' c' b c' a c' b c' | g'16 c' b c' d' c' b c' g' c' b c' d' c' b c' |
      as'16 c' b c' d' c' b c' as' c' b c' d' c' b c' | R1 | r2 es'16 c' g' es' r4 | r8. c'16 es' c' b c' fis' c' a' fis' es' c' b c' |
      r16 d'' c'' d'' es'' c'' b' c'' a' c'' b' c'' d'' b' a' b' | g'16 b' a' b' c'' a' g' a' fis' a' g' a' b' g' fis' g' |
      d'16 g'' f'' g'' as'' f'' es'' f'' d'' f'' es'' f'' g'' es'' d'' es'' | c''16 es'' d'' es'' f'' d'' c'' d'' b' d'' c'' d'' es'' c'' b' c'' |
      g'16 c'' b' c'' as' f'' es'' f'' g' es'' d'' es'' f' d'' c'' d'' | es'16 c'' b' c'' as' f' es' f' g' es' d' es' f' d' c' d' |
      e'8~ e'32 c' d' e' f'64 g' as' bes' c'' bes' as' g' f'16 g'32 e' f'8~ f'32 g' f' e' f' g' as' g' f'64 es' d' es' f' d' es' f' | R1 | R1 | R1 |
      r16 c' f' d' f' as' c'' b' c'' g' f' d' e'4 |`,
    L: ly`
      c16 g f g es g f g c g f g es g f g | c16 as g as f as g as c as g as f as g as | c16 as g as f as g as c as g as f as g as |
      c16 es d es g es d es c es d es g es d es | c16 c' bes c' as c' bes c' c c' bes c' as c' bes c' | c16 a g a fis a g a c a g a fis a g a |
      bes,16 bes a bes g bes a bes bes, bes a bes g bes a bes | bes,16 g f g e g f g bes, g f g e g f g | as,16 as g as f as g as as, as g as f as g as |
      as,16 d c d f d c d as, d c d f d c d | g,16 es d es g es d es g, es d es g es d es | c16 es d es as es d es c es d es as es d es |
      d16 f es f as f es f d f es f as f es f | es16 g f g as g f g es g f g as g f g | es16 a g a f a g a es a g a f a g a |
      d16 f es f as f es f d f es f as f es f | c16 f e f as f e f c f e f as f e f | c16 es d es f es d es bes, es d es f es d es |
      as,16 c b, c d c b, c as, c b, c d c b, c | a,16 es d es c es d es a, es d es c es d es | g,16 es d es f es d es g, es d es f es d es |
      g,16 es d es c es d es g, es d es c es d es | g,16 es d es f es d es g, es d es f es d es | g,16 es d es f es d es g, es d es f es d es |
      g,16 b, d f as f e f b f d' b as f e f | g,16 c es g c' g fis g s4 c'16 as g as | g,16 a, fis r r4 r2 | g,1~ | g,16 d' c' d' es' c' b c' a c' b c' d' b a b |
      g16 b a b c' as g a f a g a b g f g | es16 \clef treble g' f' g' as' f' es' f' d' f' es' f' g' es' d' es' |
      \clef treble c'16 es' d' es' f' d' c' d' es' c' b c' d' \clef bass b a b | c'16 es' d' es' f d' c' d' es c' b c' d b a b | <c g bes c'>4 r <c f as c'> r |
      b16 c, b, d f as g f b f d' f b as g f | e16 des' bes g c' as f as g bes g e as f d f | e16 g e c f d b, d c, g, c d e g bes g | as16 r8. r4 r2 |`,
  },
  {
    // Theo bản MusicXML thuộc phạm vi công cộng của Noctave (Mutopia id 546)
    id: "bach-fugue-mi-thu", title: "Fugue hai bè giọng Mi thứ", source: "J. S. Bach, BWV 855", key: "Em", time: "3/4", tempo: 80, absolute: true,
    R: ly`
      e'16 g' b' e'' dis'' e'' d'' e'' cis'' e'' c'' e'' | b'16 e'' dis'' e'' ais' cis'' g' fis' g' ais' fis' e' |
      d'8 b' r16 fis'' g'' fis'' e'' d'' cis'' e'' | d''4~ d''16 cis'' b' ais' b' cis'' ais' b' |
      cis''16 fis' ais' cis'' e'' ais' cis'' e'' g'' fis'' e'' g'' | fis''16 e'' d'' cis'' b' ais' gis' fis' d''4~ |
      d''16 e' gis' b' d'' gis' b' d'' f'' e'' d'' f'' | e''16 d'' c'' b' a' gis' fis' e' c''4~ | c''16 a' d' e' fis' g' a' b' c'' d'' e'' fis'' |
      g''16 fis'' a'' g'' fis'' e'' d'' c'' b' g'' a' fis'' | g'16 b' d'' g'' fis'' g'' f'' g'' e'' g'' es'' g'' |
      d''16 g'' fis'' g'' cis'' e'' bes' a' bes' cis'' a' g' | fis'8 d'' r16 a'' b'' a'' g'' fis'' e'' g'' | fis''4~ fis''16 e'' d'' cis'' d'' e'' cis'' d'' |
      e''16 d'' cis'' b' a' gis' e'' d'' cis'' b' a' g' | fis'8 d' fis' a' d'' fis' | d''16 c'' b' a' g' fis' d'' c'' b' a' g' f' | e'8 c' e' g' c'' e' |
      e''16 d'' c'' b' a' gis' e'' d'' c'' b' a' gis' | a'16 c'' e'' a'' r e'' f'' e'' d'' c'' b' d'' | c''4~ c''16 b' a' gis' a' fis' dis' b' |
      e'16 g' b' e'' dis'' e'' d'' e'' cis'' e'' c'' e'' | b'16 e'' dis'' e'' ais' cis'' g' fis' g' ais' fis' e' |
      dis'8 b' r16 b'' c''' b'' a'' g'' fis'' a'' | g''4~ g''16 fis'' e'' dis'' e'' fis'' d'' e'' | cis''8 a'' r16 a'' bes'' a'' g'' f'' e'' g'' |
      f''4~ f''16 e'' d'' cis'' d'' e'' c'' d'' | b'8 g'' r16 a' b' c'' d'' e'' f'' d'' | e''16 d'' g'' f'' e'' d'' cis'' bes' a' bes' g' a' |
      f'8 d'' r16 a'' bes'' a'' g'' f'' e'' g'' | f''4~ f''16 e'' d'' c'' d'' c'' d'' e'' | a'16 c'' e'' a'' gis'' a'' g'' a'' fis'' a'' f'' a'' |
      e''16 a'' gis'' a'' dis'' fis'' c'' b' c'' dis'' b' a' | gis'8 e' gis' b' e'' gis' | e''16 d'' cis'' b' a' gis' e'' d'' cis'' b' a' g' |
      fis'8 d' fis' a' d'' fis' | d''16 c'' b' a' g' fis' d'' c'' b' a' g' fis' | b'16 a' g' fis' e' dis' b' a' g' fis' e' dis' |
      e'16 g' b' e'' dis'' e'' d'' e'' cis'' e'' c'' e'' | b'16 a' g' c'' b' a' b' gis' a' g' a' fis' | g'16 fis' g' a' dis' fis' c' b c' dis' b a |
      gis32 b e'16 r8 r4 r |`,
    L: ly`
      r2. | r2. | b,16 d fis b ais b a b gis b g b | fis16 b ais b eis gis d cis d eis cis b, | ais,8 fis r16 fis' g' fis' e' d' cis' e' |
      d'4~ d'16 cis' b ais b cis' a b | gis,8 e r16 e' f' e' d' c' b d' | c'4~ c'16 b a gis a b g a | fis,8 d r16 e fis g a b c' a |
      b16 a c' b a g fis e d e c d | b,8 g r16 d' e' d' c' b a c' | b4 b16 a g fis g fis g a | d16 fis a d' cis' d' c' d' b d' bes d' |
      a16 d' cis' d' gis b f e f gis e d | cis8 a, cis e a cis | a16 g fis e d cis a g fis e d c | b,8 g, b, d g b, | g16 f e d c b, g f e d c b, |
      e16 d c b, a, gis, e d c b, a, gis, | a,16 c e a gis a g a fis a f a | e16 a gis a dis fis c b, c dis b, a, | g,8 e r16 b c' b a g fis a |
      g4~ g16 fis e dis e fis dis e | fis16 b, dis fis a dis fis a c' b a c' | b16 a g fis e dis cis b, g4~ | g16 a, cis e g cis e g bes a g bes |
      a16 g f e d cis b, a, f4~ | f16 d g, a, b, c d e f g a b | c'16 b e' d' cis' bes a g f d' e cis' | d16 f a d' cis' d' c' d' b d' bes d' |
      a16 d' cis' d' gis b f e f gis e d | c8 a r16 e' f' e' d' c' b d' | c'4~ c'16 b a gis a fis dis fis | b16 a gis fis e dis b a gis fis e d |
      cis8 a, cis e a cis | a16 g fis e d cis a g fis e d c | b,8 g, b, d g b, | b16 a g fis e dis b a g fis e dis | e16 b, g, e, r b c' b a g a fis |
      g16 fis e e' dis' e' d' e' cis' e' c' e' | b8 a b r b, r | e,8 r r4 r |`,
  },
  {
    // Đối chiếu với bản khắc của Mutopia (id 276) và bản cho hai guitar (phạm vi công cộng)
    id: "moonlight-1", title: "Sonata Ánh trăng, ô 1 tới 27", listen: "main", source: "Beethoven, op. 27 số 2, chương 1", key: "C#m", time: "4/4", tempo: 54, absolute: true, dyn: { 1: "pp", 25: "cresc.", 27: "dim." }, pedal: "1 | 1 | 2 2 | 2 2 | 1",
    ...moon(1, 27),
  },
  {
    id: "moonlight-2", title: "Sonata Ánh trăng, ô 28 tới 42", listen: "main", source: "Beethoven, op. 27 số 2, chương 1", key: "C#m", time: "4/4", tempo: 54, absolute: true, dyn: { 1: "p", 13: "dim.", 15: "pp" },
    ...moon(28, 42),
  },
  {
    id: "moonlight-3", title: "Sonata Ánh trăng, ô 43 tới hết", listen: "main", source: "Beethoven, op. 27 số 2, chương 1", key: "C#m", time: "4/4", tempo: 54, absolute: true, dyn: { 1: "pp", 6: "cresc.", 9: "dim.", 16: "cresc.", 17: "p", 24: "dim.", 26: "pp" },
    ...moon(43, 69),
  },
  {
    // Đối chiếu với bản khắc thuộc phạm vi công cộng của Mutopia (id 504, Leichte Stücke, 1900); bỏ nốt hoa mỹ
    id: "traumerei", title: "Träumerei (Mơ màng)", listen: "main", source: "Robert Schumann, op. 15 số 7", key: "F", time: "4/4", tempo: 60, pickup: 1, absolute: true,
    dyn: { 1: "p", 10: "cresc.", 12: "p", 16: "rit.", 17: "p", 22: "rit.", 24: "p" },
    R: ly`
      c'4-2 | f'2-5~ f'8 e' f' a' | c'' f'' f''2 e''8 d'' | c'' f'' g' a' bes' d'' f' <e' g'> | <f' a'> c'' <e' g'>2 c'4 | f'2~ f'8 e' f' a' | c'' a'' a''4. g''8 f'' e'' | f'' a'' d'' f'' e''4. es''8 |
      d''4 e'' c'' r8 c' | f'2~ f'8 e' f' a' | c'' es'' es''2 d''8 c'' | bes' d'' g' a' bes'4. a'8 | g'4. d'8~ d'4 r8 f' | bes'2~ bes'8 a' bes' d'' | f'' bes'' bes''2 a''8 g'' | f'' a'' d'' e'' f''4. e''8 |
      d''4. a'8~ a'4 g' | f'2~ f'8 e' f' a' | c'' f'' f''2 e''8 d'' | c'' f'' g' a' bes' d'' f' <e' g'> | <f' a'> c'' <e' g'>2 c'4 | f'2~ f'8 e' f' a' | c'' a'' a''4. g''8 f'' d'' |
      c'' f'' g' a' bes' d'' g' <fis' a'> | <g' bes'> d'' d' <c' e'>~ <c' f'>2 |`,
    R2: ly`
      s4 | s4 <f c'>2. | s4 f'2.~ | f'4 e'2 c'4~ | c' c'2 s4 | s4 <f c'>2. | s4 <g' a'>2.~ | a'4. as'8 g' c'' e' fis' | f'2 e'4 s | s4 <f c'>2. | s8 bes' a'4. fis'8 a'4 | g'4. es'8 d' g' bes c' | s4. c'8 bes4 s |
      s4 <bes f'>2. | s4 e''4. cis''8 e''4 | d''4. bes'8 a' d'' f' g' | f' a' s g' f'4 e' | s4 <f c'>2. | s4 f'2.~ | f'4 e'2 c'4~ | c' c'2 s4 | s4 <f c'>2. | s4 <f' g' d''>2.~ | f'4 e'2 d'4~ | d' bes a2 |`,
    L: ly`
      r4 | f, <c a>2.~ | q4 <bes, f>2. | c4 c2 a,8 c | f4 c8 d c bes, g, a, | f,4 <c a>2.~ | q4 <cis a>2.~ | <d a>4. <f c'>8~ <g c'>4. a8 | g2 c8 d bes, g, | f,4 <c a>2. | r8 c d2~ d8 fis | g4. <c fis>8 <d g>4. es8 |
      d4. d8~ d g g, a, | bes,,4 <f d'>2. | r8 g a2~ a8 cis' | d'4. <g cis'>8 <a d'>4. bes8 | a2 a8 bes~ bes c | f,4 <c a>2.~ | q4 <bes, f>2. | c4 c2 a,8 c | f4 c8 d c bes, g, a, | f,4 <c a>2.~ | q4 <g, b, b>2. |
      <c a c'>4 c2 <bes, g>8 <d a> | <g bes>4 c8 c, f,2 |`,
    L2: ly`
      s4 | s1 | s4 d'2 c'8 bes | a4 bes8 a g4 f8 g | a4 g2 s4 | s1 | s4 e'2. | d'4. s8 s4. c'8 | b g' a b c' s s4 | s1 | s8 g fis a d'2~ | d'4. s8 s2 | bes8 d' g a~ a g s4 | s1 | s8 d' cis' e' a'2~ |
      a'4. s8 s2 | s4 d'8 <cis' e'> d'4 c'8 s | s1 | s4 d'2 c'8 bes | a4 bes8 a g4 f8 g | a4 g2 s4 | s1 | s1 | s4 bes8 a g4 s | s4 <c g>4 s2 |`,
  },
  {
    // Đối chiếu với bản khắc của Mutopia (id 1590, theo Schirmer 1881); bỏ láy và nốt hoa mỹ, ô 8 khép lại thay vì đi tiếp
    id: "nocturne", title: "Nocturne giọng Mi giáng, tám ô đầu", listen: "main", source: "Frédéric Chopin, op. 9 số 2", key: "Eb", time: "12/8", tempo: 44, pickup: 0.5, absolute: true, pedal: "4. 4. 4. 4.",
    dyn: { 1: "p", 4: "f", 5: "p", 6: "cresc.", 8: "f" },
    R: ly`
      bes'8-1 | g''4.-5~ g''8 f''-3 g''-4 f''4.-3 es''4-2 bes'8-1 | g''4-5 c''8-1 c'''4-5 g''8-2 bes''4.-4 as''4-3 g''8-2 | f''4.-1 g''4-3 d''8-1 es''4.-2 c''-1 | bes'8-1 d'''-5 c'''-4 bes''16-3 as'' g'' as''-4 c''-1 d'' es''4. r4 bes'8 |
      g''4.-5 f''16-3 g'' f'' e'' f'' g'' f''8 es''4-2~ es''16 f'' es'' d'' es'' f'' | g''-4 b' c'' des''-3 c''-1 f''-2 e''-1 as''-3 g''-1 des'''-4 c''' g'' bes''4.-3 as''4 g''8 | f''4.-2 g''8-3 g''-4 d''-1 es''4.-2 c''-1 | bes'8-1 d'''-5 c''' bes''16-3 as'' g'' as'' c'' d'' es''2. |`,
    L: ly`
      r8 | es,8 <g es'> <bes es' g'> es <as d'> <ces' d' as'> es, <g es'> <bes es' g'> d, <g es'> <bes es' g'> | c, <g e'> <bes e' g'> c <g e'> <c' e' bes'> f, <f des'> <bes des' e'> f, <f c'> <as c' f'> |
      bes, <f d'> <bes d' as'> b, <g f'> <d' f' g'> c <g es'> <c' es' g'> a, <ges es'> <c' es' ges'> | bes, <f es'> <bes es' as'> bes,, <f d'> <bes as'> es, <g es'> <bes es' g'> es <g es'> <bes es' g'> |
      es <g es'> <bes es' g'> es <as d'> <ces' d' as'> es <g es'> <bes es' g'> d <g es'> <bes es' g'> | c <g e'> <bes e' g'> c <g e'> <c' e' bes'> f, <f des'> <bes des' e'> f, <f c'> <as c' f'> |
      bes, <f d'> <bes d' as'> b, <g f'> <d' f' g'> c <g es'> <c' es' g'> a, <ges es'> <c' es' ges'> | bes, <f es'> <bes es' as'> bes,, <f d'> <bes as'> es, <g es'> <bes es' g'> <es bes g'>4. |`,
  },
  {
    // Đối chiếu với bản khắc thuộc phạm vi công cộng của Mutopia (theo bản in 1905)
    id: "clair-de-lune", title: "Clair de lune, ô 1 tới 14", listen: "main", source: "Claude Debussy, 1905", key: "Db", time: "9/8", tempo: 42, absolute: true, dyn: { 1: "pp" }, pedal: "2.~ 4.",
    R: ly`
      r4 <f'' as''>8~ q4. <des'' f''>~ | q8 <c'' es''> <des'' f''> <c'' es''>2.~ | q8 <bes' des''> <c'' es''> \d { des'' f''~ } \d { f'' des''~ } | des'' <as' c''> <bes' des''> <as' c''>2. |
      c''8 bes' c'' bes' es'' bes' as' bes' as'~ | as' ges' as' ges'4. f'~ | f'8 f' ges' f' bes' f' es' f' es'~ | es' des' es' des'4. c' | r8 <f as>4 <f'' as''>4. <des'' f''>~ |
      q8 es'' f'' es''2.~ | es''8 <des' des''> <es' es''> <as' des'' as''>4. <f' des'' f''>~ | f''8 es'' f'' es''4. des''~ | des''8 <des' des''> <es' es''> \d { <bes' bes''> <as' as''>~ } \d { q <f' f''> } | f'' es'' f'' \d { es'' des''~ } \d { des'' bes' } |`,
    R2: ly`
      s2. s4. | s2. s4. | s4. bes'2.~ | bes'8 s4 s2. | ges'2. ges'4. | es'2. es'4. | des'2.~ des'4. | bes2. as4. | s2. s4. | s8 <ges' bes'>4~ q2. | s8 as'4 s2. | s8 <ges' bes'>4~ q2. | s8 as'4 f''2. | s8 <f' bes'>4~ q2. |`,
    L: ly`
      \clef treble r8 <f' as'>4~ q2. | <ges' beses'>2.~ q4. | <f' as'>2.~ q4. | <es' ges'>2.~ q4. | des'2. c'4. | \clef bass bes2. a4. | as2. ges4. | f2. \d { es8 as,~ } | <des, as,>8 r \clef treble <f' as'>~ q2. |
      \clef bass <ges, des>2. r4. | <f, des>2. r4. | <ges, des>2. r4. | as,2.~ as,4. | bes,8 <f bes>4~ q2. |`,
    L2: ly`
      s2. s4. | s2. s4. | s2. s4. | s2. s4. | es'2. es'4. | des'2. c'4. | bes2.~ bes4. | as2. ges4. | s2. s4. | s8 <des ges bes des'>4~ q2. | s8 <f as>4 <des' f'>4. <as des'> | s8 <des ges bes des'>4~ q2. | s8 <f ces'>4 <ces' des' f'>4.~ q8 s4 |
      s8 es'4~ \d { es'8 des'~ } des'4. |`,
  },
];
