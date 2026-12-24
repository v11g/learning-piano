/**
 * Bài của Trung cấp, cùng cách viết với pieces.js. Thêm:
 *   R2, L2   bè thứ hai của một tay (bè dưới của tay phải, bè trên của tay trái)
 *   pedal    pedal vang theo từng ô, xem pedalSpans trong score.js
 *   listen   "main": nghe bằng micro thì chỉ chấm nốt chính, xem mainSteps trong score.js
 *   dyn      sắc thái: số ô → chữ; 5.2 là phách thứ ba của ô 5
 */
import { gam } from "./gam.js";

const ly = String.raw;
const RIGHT_WHITE = "123123412312345";
const LEFT_WHITE = "543213214321321";

/** Lặp lại một hợp âm móc đơn `n` lần. */
const x = (chord, n) => `${chord}8${" q".repeat(n - 1)}`;

// Bach, BWV 846: mỗi ô là một hợp âm rải năm nốt, chơi hai lần. Nốt viết ở quãng tám của khóa Fa.
const BACH_RIGHT = "g c' e'|a d' f'|g d' f'|g c' e'|a e' a'|fis a d'|g d' g'|e g c'|e g c'|d fis c'|d g b|e g cis'|d a d'|d f b|c g c'|a, c f|a, c f|g, b, f|g, c e|bes, c e|a, c e|a, c es|b, c d|g, b, d|g, c e|g, c f|g, b, f|a, c fis|g, c g|g, c f|g, b, f|g, bes, e".split("|");
const BACH_LEFT = "c' e'|c' d'|b d'|c' e'|c' e'|c' d'|b d'|b c'|a c'|d a|g b|g bes|f a|f as|e g|e f|d f|g, d|c e|c g|f, f|fis, c|as, f|g, f|g, e|g, d|g, d|g, es|g, e|g, d|g, d|c, c".split("|");
const up8 = (n) => (n.endsWith(",") ? n.slice(0, -1) : `${n}'`);
const twice = (bar) => `${bar} ${bar}`;
const bachBars = (from, to) => {
  const right = BACH_RIGHT.slice(from, to).map((bar) => {
    const [a, b, c] = bar.split(" ").map(up8);
    return twice(`r8 ${a}16 ${b} ${c} ${a} ${b} ${c}`);
  });
  const left = BACH_LEFT.slice(from, to).map((bar) => bar.split(" "));
  return { R: right.join(" | "), L: left.map(([low]) => `${low}2 ${low}`).join(" | "), L2: left.map(([, high]) => twice(`r16 ${high}8.~ ${high}4`)).join(" | ") };
};
const BACH_A = bachBars(0, 16);
const BACH_B = bachBars(16, 32);

// Satie: hợp âm vào ở phách 2
const second = (chords) => chords.split("|").map((c) => `r4 <${c}>2`).join(" | ");
const long = (notes) => notes.split(" ").map((n) => `${n}2.`).join(" | ");
const skip = (count) => Array(count).fill("s2.").join(" | ");

// Schumann, op. 15 số 1: hai nốt đầu của mỗi chùm ba ở khuông dưới, nốt thứ ba ở khuông trên
const SCHUMANN = "b d' g'|bes e' g'|a d' fis'|c' d' a'|b d' g'|bes e' g'|a d' fis'|c' d' a'|b d' g'|g d' g'|g e' g'|g c' g'|g c' g'|fis c' fis'|d b g'|g b g'|e b e'|a, a e'|d a d'|b, g d'|c g c'|fis, fis c'|b, fis b|g, g b|c g c'|d a d'|b, g d'|g, a d'|b d' g'|bes e' g'|a d' fis'|c' d' a'|b d' g'|bes e' g'|a d' fis'|c' d' a'|b d' g'|g d' g'|g e' g'|g c' g'|g c' g'|fis c' fis'|d b g'|b b g'".split("|").map((t) => t.split(" "));
const schumann = (pick) => SCHUMANN.map((t, i) => `\\t { ${pick(t)} }${i % 2 ? " |" : ""}`).join(" ");

const LIMPID = ly`
      \t { b8-1 g'-5 d-2 b g' d c-1 a'-5 d,-2 a-1 fis'-4 d-2 } | \t { b8-1 g'-5 d-2 b g' d d-1 b'-5 g-3 g-1 d'-5 b-3 } |`;

export const TRUNG_CAP = [
  // ---------- Phần chung: gam và hợp âm ----------
  gam("gam-re-2", "Gam Rê trưởng, hai quãng tám", "D", "d e fis g a b cis d e fis g a b cis d", RIGHT_WHITE, LEFT_WHITE),
  gam("gam-la-2", "Gam La trưởng, hai quãng tám", "A", "a b cis d e fis gis a b cis d e fis gis a", RIGHT_WHITE, LEFT_WHITE),
  gam("gam-mi-2", "Gam Mi trưởng, hai quãng tám", "E", "e fis gis a b cis dis e fis gis a b cis dis e", RIGHT_WHITE, LEFT_WHITE),
  gam("gam-si-giang-2", "Gam Si giáng trưởng, hai quãng tám", "Bb", "bes c d es f g a bes c d es f g a bes", "212312341231234", "321432132143213"),
  gam("gam-mi-giang-2", "Gam Mi giáng trưởng, hai quãng tám", "Eb", "es f g as bes c d es f g as bes c d es", "312341231234123", "321432132143213"),
  {
    id: "vong-si-giang", title: "Vòng hợp âm giọng Si giáng", key: "Bb", time: "4/4", tempo: 66, absolute: true, chords: "Bb Gm | Eb F | Dm Gm | Cm F | Bb Gm | Eb F | Gm F | Bb",
    R: ly`
      <d'-1 f'-2 bes'-5>2 <d' g' bes'> | <es' g' bes'> <f' a' c''> | <f' a' d''> <g' bes' d''> | <es' g' c''> <f' a' c''> |
      <f'-1 bes'-3 d''-5> <g' bes' d''> | <g' bes' es''> <f' a' c''> | <d' g' bes'> <c' f' a'> | <d' f' bes'>1 |`,
    L: ly`
      bes,2-2 g,-4 | es-1 f-1 | d-2 g,-5 | c-2 f,-5 | bes,-2 g,-3 | es,-5 f,-4 | g,-3 f,-4 | bes,1-2 |`,
  },
  gam("gam-la-thu-tu-nhien", "Gam La thứ tự nhiên", "Am", "a b c d e f g a b c d e f g a", RIGHT_WHITE, LEFT_WHITE),
  gam("gam-la-thu-2", "Gam La thứ hòa âm, hai quãng tám", "Am", "a b c d e f gis a b c d e f gis a", RIGHT_WHITE, LEFT_WHITE),
  gam("gam-la-thu-giai-dieu", "Gam La thứ giai điệu", "Am", "a b c d e fis gis a b c d e fis gis a", RIGHT_WHITE, LEFT_WHITE, { down: "a b c d e f g a b c d e f g a" }),
  gam("gam-mi-thu", "Gam Mi thứ hòa âm", "Em", "e fis g a b c dis e fis g a b c dis e", RIGHT_WHITE, LEFT_WHITE),
  gam("gam-re-thu", "Gam Rê thứ hòa âm", "Dm", "d e f g a bes cis d e f g a bes cis d", RIGHT_WHITE, LEFT_WHITE),
  {
    id: "pedal-noi", title: "Pedal nối", key: "C", time: "4/4", tempo: 60, absolute: true, chords: "C | Am | F | G | Em | Am | Dm G | C", pedal: "1 | 1 | 1 | 1 | 1 | 1 | 2 2 | 1",
    R: ly`<e'-1 g'-2 c''-5>1 | <e' a' c''> | <f' a' c''> | <d' g' b'> | <e' g' b'> | <e' a' c''> | <f' a' d''>2 <d' g' b'> | <e' g' c''>1 |`,
    L: ly`c1-1 | a,-3 | f,-5 | g,-4 | e,-5 | a,-3 | d2-1 g,-4 | c1-1 |`,
  },
  {
    id: "pedal-giai-dieu", title: "Giai điệu trên nền rải", key: "C", time: "4/4", tempo: 66, absolute: true, chords: "C | Am | F | G | C | Am | F G | C", pedal: "1 | 1 | 1 | 1 | 1 | 1 | 2 2 | 1",
    dyn: { 1: "mp", 5: "mf", 7: "dim." },
    R: ly`
      e''2-3 d''4-2 c''-1 | c''2.-2 b'4-1 | a'2-1 b'4-2 c''-3 | d''2.-4 r4 | e''2-3 g''4-5 e''-3 | c''2.-1 e''4-3 | d''-2 c''-1 b'-2 d''-4 | c''1-3 |`,
    L: ly`
      c8-5 g-2 e'-1 g c g e' g | a,-5 e-2 c'-1 e a, e c' e | f,-5 c-2 a-1 c f, c a c | g,-5 d-2 b-1 d g, d b d |
      c-5 g-2 e'-1 g c g e' g | a,-5 e-2 c'-1 e a, e c' e | f,-5 c-2 a-1 c g,-5 d-2 b-1 d | c-5 g-2 e'-1 g c2-5 |`,
  },
  {
    id: "rai-hai-quang-tam", title: "Hợp âm rải hai quãng tám", key: "C", time: "4/4", tempo: 66, chords: "C | C | Am | Am | F | F | G | G", octaveL: 2,
    R: ly`
      c8-1 e-2 g-3 c-1 e-2 g-3 c-5 g-3 | e-2 c-1 g-3 e-2 c2-1 | a8-1 c-2 e-3 a-1 c-2 e-3 a-5 e-3 | c-2 a-1 e-3 c-2 a2-1 |
      f'8-1 a-2 c-3 f-1 a-2 c-3 f-5 c-3 | a-2 f-1 c-3 a-2 f2-1 | g8-1 b-2 d-3 g-1 b-2 d-3 g-5 d-3 | b-2 g-1 d-3 b-2 g2-1 |`,
    L: ly`
      c8-5 e-4 g-2 c-1 e-4 g-2 c-1 g-2 | e-4 c-1 g-2 e-4 c2-5 | a'8-5 c-4 e-2 a-1 c-4 e-2 a-1 e-2 | c-4 a-1 e-2 c-4 a2-5 |
      f8-5 a-4 c-2 f-1 a-4 c-2 f-1 c-2 | a-4 f-1 c-2 a-4 f2-5 | g8-5 b-4 d-2 g-1 b-4 d-2 g-1 d-2 | b-4 g-1 d-2 b-4 g2-5 |`,
  },
  {
    id: "bon-mau", title: "Bốn màu hợp âm bảy", key: "C", time: "4/4", tempo: 56, absolute: true, chords: "Cmaj7 | C7 | Cm7 | Cm7b5",
    R: ly`<c'-1 e'-2 g'-3 b'-5>1 | <c' e' g' bes'> | <c' es' g' bes'> | <c' es' ges' bes'> |`,
  },
  {
    id: "bay-trong-gam", title: "Hợp âm bảy trong gam Đô", key: "C", time: "4/4", tempo: 60, absolute: true, chords: "Cmaj7 Dm7 | Em7 Fmaj7 | G7 Am7 | Bm7b5 Cmaj7",
    R: ly`<c'-1 e'-2 g'-3 b'-5>2 <d' f' a' c''> | <e' g' b' d''> <f' a' c'' e''> | <g' b' d'' f''> <a' c'' e'' g''> | <b' d'' f'' a''> <c'' e'' g'' b''> |`,
    L: ly`c2-5 d-4 | e-3 f-2 | g-1 a-3 | b-2 c'-1 |`,
  },
  {
    id: "vong-quang-nam", title: "Vòng quãng năm với hợp âm bảy", key: "Am", time: "4/4", tempo: 72, absolute: true, chords: "Am7 | Dm7 | G7 | Cmaj7 | Fmaj7 | Bm7b5 | E7 | Am",
    R: ly`
      <c'-1 e'-2 g'-5>2. q4 | <c' f' a'>2. q4 | <b f' g'>2. q4 | <b e' g'>2. q4 | <a c' e'>2. q4 | <a d' f'>2. q4 | <gis d' e'>2. q4 | <a c' e'>1 |`,
    L: ly`a,1-2 | d-1 | g,-4 | c-1 | f,-5 | b,-2 | e,-5 | a,-2 |`,
  },
  {
    id: "cham-doi-kep", title: "Móc đơn chấm, móc kép", key: "C", time: "4/4", tempo: 69, absolute: true, chords: "C | F G | Em G | C",
    R: ly`
      c''8.-5 b'16-4 a'8.-3 g'16-2 c''4-5 g'-1 | a'8.-3 g'16-2 f'8.-1 e'16-2 d'2-1 | e'8.-1 f'16-2 g'8.-3 a'16-4 b'8.-5 c''16-3 d''4-4 | c''1-3 |`,
    L: ly`<c-5 e-3 g-1>2 q | <f, a, c> <g, b, d> | <e, g, b,>4 q <g, b, d> q | <c e g>1 |`,
  },
  {
    id: "dao-phach", title: "Đảo phách", key: "C", time: "4/4", tempo: 80, absolute: true, chords: "C | Am | F G | C",
    R: ly`
      c''8-5 c''4 a'8-3~ a' g'-2 a'4-3 | c''8-5 c''4 b'8-4~ b'2 | a'8-3 c''4-5 b'8-4~ b' a'-3 g'4-2 | e'8-1 g'4-3 c''8-5~ c''2 |`,
    L: ly`c4-5 g-1 c g | a,-5 e-2 a, e | f,-5 c-2 g,-4 d-1 | c-5 g-1 c2 |`,
  },
  {
    id: "hai-be", title: "Hai bè trong tay phải", key: "C", time: "4/4", tempo: 60, absolute: true, chords: "C G7 | Am | Dm G7 | C",
    R: ly`e''2-5 d''-4 | c''1-5 | d''2-5 b'-4 | c''1-5 |`,
    R2: ly`g'4-2 a'-3 f'-1 g'-2 | e'-1 f'-2 g'-3 e'-1 | f'-1 a'-3 g'-2 f'-1 | e'1-1 |`,
    L: ly`c2-1 g,-4 | a,1-3 | d2-1 g,-4 | c1-1 |`,
  },
  {
    // Theo bản LilyPond của Mutopia (id 2080, theo bản in Schirmer 1904)
    id: "chaikovsky-bai-hat-phap", title: "Bài hát Pháp cổ", source: "Pyotr Ilyich Tchaikovsky, op. 39 số 16", key: "Gm", time: "2/4", tempo: 72, pickup: 0.5, absolute: true,
    dyn: { 1: "p", 9: "pp", 17: "p", 20: "cresc.", 22: "mf", 24: "p" },
    R: ly`
      d'8-1 | g'-1 a'-2 bes'-3 c''-4 | d''4.-5 d''8 | c''-3 d''-4 es''-5 c''-3 | d''4.-4 d''8 | c''-3 d''-4 es''-5 c''-3 | d'' es''16 d'' c''8 bes' | a'4..-2 g'16-1 | g'4. d'8 |
      g'-1 a'-2 bes'-3 c''-4 | d''4.-5 d''8 | c''-3 d''-4 es''-5 c''-3 | d''4.-4 d''8 | c''-3 d''-4 es''-5 c''-3 | d'' es''16 d'' c''8 bes' | a'4..-2 g'16-1 | g'2 |
      g'4-1 g'8 a'-2 | bes'4.-3 bes'8 | c''4-4 c'' | a'4.-2 a'8 | d''4.-4 d''8 | es''-5 f''16 es'' d''8 c'' | bes'4-2 a'8 g' | <fis'-1 a'-3>4. d'8-1 |
      g'-1 a'-2 bes'-3 c''-4 | d''4.-5 d''8 | c''-3 d''-4 es''-5 c''-3 | d''4.-4 d''8 | c''-3 d''-4 es''-5 c''-3 | d'' es''16 d'' c''8 bes' | a'4..-3 g'16-2 | g'2-2 |`,
    R2: ly`
      s8 | s2 | s | s | s | s | s | s | s | s | s | s | s | s | s | s | s | s | s | s | s | s | s | s | s | s | s | s | s | s | s | es'4-1 d'-1 | bes2-1 |`,
    L: ly`
      r8 | g2-5~ | g4 g~ | g2~ | g4 g~ | g2~ | g4 g | fis4-5 d-5 | g-5 g,-5-. |
      g2-5~ | g4 g~ | g2~ | g4 g~ | g2~ | g4 g | fis4-5 d-5 | g2-5 |
      c8-5-. g-2-. c'-1-. es'-. | g,-5-. g-1-. c'-. es'-. | c-5-. g-2-. c'-1-. es'-. | d-5-. a-2-. c'-1-. fis'-. | <g-5 bes-3>8 d'-2 g'-1 r | <c'-5 es'-3 g'-1>2 | <d'-2 g'-1>4 r | d'4-1 d-5 |
      g2-5~ | g4 g~ | g2~ | g4 g~ | g2~ | g4 g | c4-5 d-4 | g,2-5 |`,
    L2: ly`
      s8 | bes8-3 c'-2 d'-1 c' | bes2 | es'4-1 c'-2 | bes-3 g-4 | es'-1 c'-2 | bes g | c'2-1 | bes4-3 s |
      bes8-3 c'-2 d'-1 c' | bes2 | es'4-1 c'-2 | bes-3 g-4 | es'-1 c'-2 | bes g | c'2-1 | bes2-3 |
      s2 | s | s | s | s | s | s | s |
      bes8-3 c'-2 d'-1 c' | bes2 | es'4-1 c'-2 | bes-3 g-4 | es'-1 c'-2 | bes g | g-1 fis-2 | d2-1 |`,
  },
  {
    // Đối chiếu từng nốt với bản CC0 của Noctave
    id: "bach-prelude-1", title: "Prelude giọng Đô trưởng, ô 1 đến 16", source: "Johann Sebastian Bach, BWV 846", key: "C", time: "4/4", tempo: 66, absolute: true, pedal: "1",
    dyn: { 1: "p" }, ...BACH_A,
  },
  {
    id: "bach-prelude-2", title: "Prelude giọng Đô trưởng, ô 17 đến 35", source: "Johann Sebastian Bach, BWV 846", key: "C", time: "4/4", tempo: 66, absolute: true, pedal: "1",
    dyn: { 1: "p", 8: "cresc.", 13: "f", 16: "dim.", 18: "p" },
    R: ly`${BACH_B.R} | \clef bass r8 f16 a c' f' c' a c' a f a f d f d | r8 \clef treble g'16 b' d'' f'' d'' b' d'' b' g' b' d' f' e' d' | <e'-1 g'-2 c''-5>1 |`,
    L: ly`${BACH_B.L} | c,1 | c, | <c, c>1 |`,
    L2: ly`${BACH_B.L2} | r16 c8.~ c4~ c2 | r16 b,8.~ b,4~ b,2 | s1 |`,
  },
  {
    // Theo bản LilyPond của Mutopia (id 202, theo bản in Litolff); không chơi lặp lại, đi thẳng khung 2
    id: "candeur", title: "La candeur (Sự trong trẻo)", source: "Friedrich Burgmüller, op. 100 số 1", key: "C", time: "4/4", tempo: 92, octaveR: 6,
    dyn: { 1: "p", 5: "cresc.", 9: "p", 13: "f", 15: "p", 20.2: "p", 21: "dim.", 22: "pp" },
    R: ly`
      g8-5 e-3 d c g' e d c | c'-5 a g f c' a g f | g-5 e d c b-2 c-1 e-3 f | g e d c b-2 c-1 d e |
      g f e d g f e d | f-4 e d c f e d c | b-3 a c-4 b d c b a | g b c d g4 r |
      f8-5 d c b f' d c b | <c-2 e-4>1 | f8-5 d c b f' d c b | <c-2 e-4>1 |
      g'2-5 fis | a8-5 g c,-1 d f-5 e g,-1 a | c-4 b g a c-4 b-1 e-5 d | c-3 b c-3 d e f g c,-1 |
      f-5 d c b f' d c b | c-3 b c-1 d e f g c, | f-5 d c b f' d c b | c4 r r2 | <g c e>2 r | <e c'>1 |`,
    R2: ly`
      s1 | s | s | s | s | s | s | s | s | s | s | s | r8 es,-3 d c-1 r es d c | s1 | s | s | s | s | s | s | s | s |`,
    L: ly`
      <c-5 e-3 g-1>1 | <c-5 f-2 a-1> | <c e g>~ | <c e g> | <b f' g> | <c e g> | <d fis c'> | <g b>2. r4 |
      g8-5 b c d g, b c d | g,-5 a b c d c-2 e-1 c-2 | g-5 b c d g, b c d | g,-5 a b c d c-2 e-1 c-2 |
      a2 <a c> | <g c e>1 | \clef treble <g f'>2 <g f'> | <c e>2 r | <c f as> <c f as> | <c e g>1 | <c f as>2 <c f as> |
      <c e g>4 r \clef bass c,8-5 e f g | c,2 c8 e f g~ | <c, g'>1 |`,
  },
  {
    id: "doc-tc-1", title: "Đọc lần đầu 1: Rê trưởng", key: "D", time: "4/4", tempo: 66, absolute: true,
    R: ly`fis'4 a' d'' cis''8 b' | a'4. g'8 fis'4 e' | d' fis' b' a'8 g' | fis'2 e' | fis'4 a' d'' fis'' | e''8 d'' cis'' b' a'4 g' | fis' e'8 fis' g'4 cis' | d'1 |`,
    L: ly`d2 fis | g, a, | b, g, | a, a,4 g, | fis,2 b, | g, a, | d4 b, a, a, | d1 |`,
  },
  {
    id: "doc-tc-2", title: "Đọc lần đầu 2: Si giáng trưởng", key: "Bb", time: "3/4", tempo: 80, absolute: true,
    R: ly`d''4 bes' f' | g' a'8 bes' c''4 | d'' es''8 d'' c'' bes' | a'2. | bes'4 d'' f'' | es'' c'' a' | bes'8 a' g' f' es' c' | bes2. |`,
    L: ly`<bes, f>2. | <es bes>2 <f a>4 | bes,4 g, es | f c f, | <bes, d>2. | <c g>2 <f es'>4 | g4 es f | <bes, d>2. |`,
  },
  {
    id: "doc-tc-3", title: "Đọc lần đầu 3: Mi thứ", key: "Em", time: "4/4", tempo: 69, absolute: true,
    R: ly`b'8 e'' dis'' e'' b'4 g' | a'8 b' c'' a' b'2 | g'8. a'16 b'4 e'' d'' | c''8 b' a' g' fis'4 b' | e''8. dis''16 e''4 g''8 fis'' e'' d'' | c''4 b'8 a' g'4 fis' | e'1 |`,
    L: ly`<e g b>2 q | <c e a> <b, dis a> | <e g b> <g, b, d> | <a, c e> <b, dis a>4 r | <e g b>2 <c e g> | <a, c e>4 q <b, e> <b, dis a> | <e g>1 |`,
  },
  {
    id: "doc-tc-4", title: "Đọc lần đầu 4: Mi giáng trưởng", key: "Eb", time: "6/8", tempo: 54, absolute: true,
    R: ly`g'4 as'8 bes'4 es''8 | d''4 c''8 bes'4. | c''8 bes' as' g' as' f' | g'4. bes' | g'4 as'8 bes'4 g''8 | f'' es'' d'' c''4 as'8 | g' f' es' d' f' bes | es'2. |`,
    L: ly`es8 g bes es g bes | bes, f as bes, f as | as, es c' as, d bes | es g bes es4. | es8 g bes es g bes | as, es c' as, es c' | bes, es g bes, d as | es2. |`,
  },
  // ---------- Đệm hát ----------
  {
    id: "hai-nam-mot-khoi", title: "Vòng ii V I ở ba giọng", key: "C", time: "4/4", tempo: 72, absolute: true, chords: "Dm7 G7 | Cmaj7 | Gm7 C7 | Fmaj7 | Am7 D7 | Gmaj7 | Dm7 G7 | Cmaj7",
    R: ly`<c'-1 f'-3 a'-5>2 <b f' g'> | <b-1 e'-3 g'-5>1 | <bes d' f'>2 <bes c' e'> | <a c' e'>1 | <g c' e'>2 <fis c' d'> | <fis b d'>1 | <f a c'>2 <f g b> | <e g b>1 |`,
    L: ly`d2-1 g,-4 | c1-1 | g,2-4 c-1 | f,1-5 | a,2-2 d-1 | g,1-4 | d2-1 g,-4 | c1-1 |`,
  },
  {
    id: "vo-hop-am", title: "Hai nốt cốt lõi ở tay trái", key: "C", time: "4/4", tempo: 72, absolute: true, chords: "Dm7 | G7 | Cmaj7 | Am7 | Dm7 | G7 | Cmaj7 | C6",
    R: ly`a'4-3 c''-5 a' f'-1 | b'4.-4 a'8 g'2-2 | e'4-1 g'-2 b'-4 c''-5 | a'2.-3 r4 | f'4-1 a'-3 c''-5 a' | g'4. a'8 b'2-4 | c''4-5 b' g' e' | a'1-3 |`,
    L: ly`<d-5 c'-1>1 | <g-4 b-2> | <c-5 b-1> | <a,-5 g-1> | <d-5 c'-1> | <g-4 b-2> | <c-5 b-1> | <c-5 a-1> |`,
  },
  {
    // Giai điệu và hợp âm gốc đối chiếu với bản trong kho mẫu của music21; phần đệm tự soạn, rút gọn hai câu
    id: "jeanie", title: "Jeanie with the Light Brown Hair, hai câu", source: "Stephen Foster, 1854", key: "F", time: "4/4", tempo: 76, pickup: 2, absolute: true, pedal: "2 2",
    chords: "F | Bb | F C7 | F | F | Bb | F G7 | C7 | F | Bb | F C7 | F | Bb | F Bb | F C7 | F", dyn: { 1: "mp", 6: "mf", 9: "mp", 13: "mf", 15: "p" },
    R: ly`
      d''2-5 | c''2.-4 a'4-2 | bes'-4 a' g' f'-1 | a'2-3 c'4-1 d'-2 | f'1-4 | f'2-1 g'4 a' | f''2-5 d''-3 | c''4.-4 a'8 g'4 f' | g'2.-2 d''4-5 |
      c''2.-4 a'4-2 | bes'-4 a' g' f'-1 | a'2-3 c'4-1 d'-2 | f'1-4 | g'4-1 a' f''4.-5 d''8 | c''4-4 d'' f'4.-1 g'8 | a'2-3 a'4 g' | f'1-1 |`,
    L: ly`
      r2 | f,8-5 c-2 a-1 c f, c a c | bes,-5 f-2 d'-1 f bes, f d' f | f,-5 c-2 a-1 c c-5 g-3 bes-2 g | f,-5 c-2 a-1 c f, c a c | f,-5 c-2 a-1 c f, c a c | bes,-5 f-2 d'-1 f bes, f d' f | f,-5 c-2 a-1 c g,-5 d-3 f-2 d | c-5 g-3 bes-2 g c g bes g |
      f,8-5 c-2 a-1 c f, c a c | bes,-5 f-2 d'-1 f bes, f d' f | f,-5 c-2 a-1 c c-5 g-3 bes-2 g | f,-5 c-2 a-1 c f, c a c | bes,-5 f-2 d'-1 f bes, f d' f | f,-5 c-2 a-1 c bes,-5 f-2 d'-1 f | f,-5 c-2 a-1 c c-5 g-3 bes-2 g | f,-5 c-2 a-1 c f,2 |`,
  },
  {
    id: "rai-moc-kep", title: "Rải móc kép kiểu ballad", key: "C", time: "4/4", tempo: 56, absolute: true, pedal: "1", chords: "Am | F | C | G | Am | F | G | C",
    R: ly`
      a16-1 c'-2 e'-3 a'-5 e' c' a c' a c' e' a' e' c' a c' | a-1 c'-2 f'-4 a'-5 f' c' a c' a c' f' a' f' c' a c' |
      g-1 c'-2 e'-3 g'-5 e' c' g c' g c' e' g' e' c' g c' | g-1 b-2 d'-3 g'-5 d' b g b g b d' g' d' b g b |
      a16-1 c'-2 e'-3 a'-5 e' c' a c' a c' e' a' e' c' a c' | a-1 c'-2 f'-4 a'-5 f' c' a c' a c' f' a' f' c' a c' |
      g-1 b-2 d'-3 g'-5 d' b g b g b d' g' d' b g b | <g c' e'>1 |`,
    L: ly`a,2-2 e,-5 | f,-5 c-2 | c-1 g,-3 | g,-4 d,-5 | a,2-2 e,-5 | f,-5 c-2 | g,-4 g,, | c,1 |`,
  },
  {
    // Giai điệu đối chiếu với tuyển tập Aird (thế kỷ 18) trong kho mẫu của music21; phần đệm tự soạn
    id: "believe-me", title: "Believe Me, If All Those Endearing Young Charms", source: "Dân ca Ireland, tuyển tập Aird", key: "D", time: "6/8", tempo: 60, pickup: 0.5, absolute: true, pedal: "2.",
    chords: "D | G | D | A7 | D | G | D A7 | D | D | G | D | A7 | D | G | D A7 | D", dyn: { 1: "mp", 9: "mf", 13: "mp" },
    R: ly`
      fis'16-3 e' | d'8-1 e' d' d' fis' a'-5 | b'4.-3 d''4-5 b'8 | a'4-5 fis'8-3 d' e' fis' | e'-2 e' e' e'4 fis'16-3 e' |
      d'8-1 e' d' d' fis' a'-5 | b'4.-3 d''4-5 b'8 | a'-5 g' fis' e' d' e' | d'-1 d' d' d'4 a'8-1 |
      a'-1 b' cis'' d''4-4 cis''8 | b'4.-2 d''4-4 b'8 | a'-5 g' fis' e' fis' d' | e'-2 e' e' e' fis' e' |
      d'8-1 e' d' d' fis' a'-5 | b'4.-3 d''4-5 b'8 | a'-5 g' fis' e' d' e' | d'2.-1 |`,
    L: ly`
      r8 | d,8-5 a,-2 fis-1 a, fis a, | g,-5 d-2 b-1 d b d | d,8-5 a,-2 fis-1 a, fis a, | a,-5 e-2 g-1 e g e |
      d,8-5 a,-2 fis-1 a, fis a, | g,-5 d-2 b-1 d b d | d,-5 a,-2 fis-1 a,-5 e-2 g-1 | d,8-5 a,-2 fis-1 a, fis4 |
      d,8-5 a,-2 fis-1 a, fis a, | g,-5 d-2 b-1 d b d | d,8-5 a,-2 fis-1 a, fis a, | a,-5 e-2 g-1 e g e |
      d,8-5 a,-2 fis-1 a, fis a, | g,-5 d-2 b-1 d b d | d,-5 a,-2 fis-1 a,-5 e-2 g-1 | <d,-5 a,-2 fis-1>2. |`,
  },
  {
    id: "dem-don-nhip", title: "Đệm có nhịp đẩy", key: "C", time: "4/4", tempo: 88, absolute: true, chords: "C | G | Am | F | C | G | Am F | C",
    R: ly`
      <e'-1 g'-2 c''-5>4. q8~ q4 q | <d' g' b'>4. q8~ q4 q | <e' a' c''>4. q8~ q4 q | <f' a' c''>4. q8~ q4 q |
      <e' g' c''>4. q8~ q4. <d' g' b'>8~ | q4. q8~ q4. <e' a' c''>8~ | q4. <f' a' c''>8~ q4. <e' g' c''>8~ | q1 |`,
    L: ly`c4.-1 c8 g,2-4 | g,4.-1 g,8 d,2-5 | a,4.-1 a,8 e,2-5 | f,4.-5 f,8 c2-1 | c4.-1 c8 g,2-4 | g,4.-1 g,8 d,2-5 | a,4.-1 a,8 f,2-3 | c1-1 |`,
  },
  {
    id: "bossa", title: "Đệm bossa nova", key: "C", time: "4/4", tempo: 100, absolute: true, chords: "Dm7 | G7 | Cmaj7 | Am7 | Dm7 | G7 | Cmaj7 | Cmaj7",
    R: ly`
      <f'-1 a'-3 c''-5>4-. r8 q-. r4 q8-. r | r8 <f' g' b'>4-. q8-. r4 q4-. | <e' g' b'>4-. r8 q-. r4 q8-. r | r8 <e' g' c''>4-. q8-. r4 q4-. |
      <f' a' c''>4-. r8 q-. r4 q8-. r | r8 <f' g' b'>4-. q8-. r4 q4-. | <e' g' b'>4-. r8 q-. r4 q8-. r | <e' g' b'>1 |`,
    L: ly`
      d4.-5 a8-1 a4. d8 | g,4.-5 d8-1 d4. g,8 | c4.-5 g8-1 g4. c8 | a,4.-5 e8-1 e4. a,8 |
      d4.-5 a8-1 a4. d8 | g,4.-5 d8-1 d4. g,8 | c4.-5 g8-1 g4. c8 | c1 |`,
  },
  {
    id: "bass-gach-cheo", title: "Bè trầm đi xuống", key: "C", time: "4/4", tempo: 72, absolute: true, chords: "C G/B | Am Am/G | F C/E | Dm G | C | C G/B | Am Am/G | F C/E | Dm G | C",
    R: ly`
      <e'-1 g'-2 c''-5>2 <d' g' b'> | <c' e' a'> q | <c' f' a'> <c' e' g'> | <d' f' a'> <b d' g'> | <c' e' g'>1 |
      c''8-5 g' e' g' b' g' d' g' | a'-5 e' c' e' a' e' c' e' | a'-5 f' c' f' g' e' c' e' | a'-5 f' d' f' g' d' b d' | <c' e' g'>1 |`,
    L: ly`c2-1 b,-2 | a,-3 g,-4 | f,-5 e, | d, g,-2 | c1-1 | c2-1 b,-2 | a,-3 g,-4 | f,-5 e, | d, g,-2 | c1-1 |`,
  },
  {
    id: "bass-di-bo", title: "Blues với bass đi bộ", key: "C", time: "4/4", tempo: 100, absolute: true, chords: "C7 | F7 | C7 | C7 | F7 | F7 | C7 | A7 | Dm7 | G7 | C7 A7 | Dm7 G7 | C7",
    R: ly`
      r4 <e'-1 bes'-4>8-. r r4 q8-. r | r4 <es' a'>8-. r r4 q8-. r | r4 <e' bes'>8-. r r4 q8-. r | r4 <e' bes'>8-. r r4 q8-. r |
      r4 <es' a'>8-. r r4 q8-. r | r4 <es' a'>8-. r r4 q8-. r | r4 <e' bes'>8-. r r4 q8-. r | r4 <g' cis''>8-. r r4 q8-. r |
      r4 <f' c''>8-. r r4 q8-. r | r4 <f' b'>8-. r r4 q8-. r | r4 <e' bes'>8-. r r4 <g' cis''>8-. r | r4 <f' c''>8-. r r4 <f' b'>8-. r | <e' bes'>1 |`,
    L: ly`
      c4-5 e-3 g-1 a-2 | f,-5 a,-3 c-2 d-1 | c-5 e-3 g-1 a-2 | bes-1 a-2 g-3 e-5 | f,-5 a,-3 c-2 d-1 | es-1 d-2 c-3 a,-5 | c-5 e-3 g-1 a-2 | a,-5 cis-3 e-2 g-1 |
      d-5 f-3 a-1 f-3 | g-1 f-2 d-3 b,-5 | c-4 e-2 a,-5 cis-3 | d-2 f-1 g-1 b,-4 | c1-3 |`,
  },
  {
    // Giai điệu đối chiếu với tuyển tập Aird trong kho mẫu của music21; hòa âm tự soạn
    id: "afton", title: "Afton Water, đệm bằng hợp âm bảy", source: "Dân ca Scotland, tuyển tập Aird", key: "G", time: "3/4", tempo: 84, pickup: 1, absolute: true, pedal: "2 4",
    chords: "G | Am7 D7 | G Em7 | D7 | G | Am7 | G D7 | G | G7 | Cmaj7 | G Em7 | D7 | G | Am7 | G D7 | G", dyn: { 1: "mp", 9: "mf", 13: "mp" },
    R: ly`
      d'4-1 | g'-1 b'-3 a'8 g' | a'-2 b' c''4 b'8 a' | g'4-1 b'-3 a'8 g' | fis'2-2 d'4-1 | g'-1 b'-3 a'8 g' | a'-1 b' c''4 g''8-5 e'' | d''4-4 c''8 b' a' b' | g'2-1 d''8-1 e''-2 |
      f''4-3 g''8 f'' e'' d'' | d''4-1 e'' g''-4 | g'-1 b'-3 a'8 g' | g'4-3 fis' d'-1 | g'-1 b'-3 a'8 g' | a'-1 b' d''4-3 g''8-5 e'' | d''4-4 c''8 b' a' b' | g'2.-1 |`,
    L: ly`
      r4 | g,4-5 <b-2 d'-1> q | a,-5 <g-2 c'-1> <fis c'> | g,-5 <b-2 d'-1> <g b> | d-5 <a-3 c'-1> q | g,-5 <b-2 d'-1> q | a,-5 <g-2 c'-1> q | g,-5 <b-2 d'-1> <fis c'> | g,-5 <b-2 d'-1> r |
      g,4-5 <b-2 f'-1> q | c-5 <g-2 b-1> q | g,-5 <b-2 d'-1> <g b> | d-5 <a-3 c'-1> q | g,-5 <b-2 d'-1> q | a,-5 <g-2 c'-1> q | g,-5 <b-2 d'-1> <fis c'> | <g,-5 d-2 b-1>2. |`,
  },
  {
    id: "sang-giong", title: "Lên một cung giữa bài", key: "C", time: "4/4", tempo: 76, absolute: true, chords: "C Am | Dm7 G7 | C Am | Em7 A7 | D Bm | Em7 A7 | D Bm | G A7 | D", dyn: { 1: "mp", 4: "cresc.", 5: "f" },
    R: ly`
      <e'-1 g'-2 c''-5>2 <e' a' c''> | <f' a' c''> <f' g' b'> | <e' g' c''> <e' a' c''> | <e' g' b'> <e' g' cis''> |
      <fis' a' d''> <fis' b' d''> | <g' b' d''> <g' a' cis''> | <fis' a' d''> <fis' b' d''> | <g' b' d''> <g' a' cis''> | <fis' a' d''>1 |`,
    L: ly`c2-1 a,-3 | d-1 g,-4 | c-1 a,-3 | e-1 a,-5 | d-1 b,-2 | e-1 a,-5 | d-1 b,-2 | g,-5 a,-4 | d1-1 |`,
  },
  // ---------- Cổ điển ----------
  {
    // Theo bản LilyPond của Mutopia (id 218, theo bản in Litolff); bỏ nốt láy, không chơi lặp lại
    id: "pastorale", title: "La pastorale (Khúc đồng quê)", source: "Friedrich Burgmüller, op. 100 số 3", key: "G", time: "6/8", tempo: 60, octaveR: 5, octaveL: 4,
    dyn: { 1: "p", 9: "cresc.", 11: "mf", 16: "dim.", 19: "p", 23: "cresc.", 25: "dim.", 28: "pp" },
    R: ly`
      g8-1 b-2 c d b-1 e-3 | d g-5 e-3 d b c-2 | d4. b8-1 d-2 e | d4. g8 d b-1 | a4.-2 c8 a b | g4. g8-1 b-2 c |
      d4. b8-1 d-2 e | d4. d8 b g' | fis4. e8 fis e | d4. d'4 r8 | a4. c,8-1 e-4 d | b4.-1 d8 cis d-1 | a'4. c,8-1 e-4 d | b4. d8 e d |
      cis2.-2 | d8 es-3 es es d c | b-2 c-1 d fis-4 e c-1 | b4.-2 a8-1 d-4 d-3 | d4. b8 d e | d4. g8 d b | a4.-2 c8 a b | g4. g8-1 b-2 c |
      d4.-4 b8-1 d-2 e | d4. c8 e g | g d b-1 b4 a8 | g4. a8 e fis | g4. a8 e fis | g-1 b-2 d-3 g-1 b d | g4 r8 r4 r8 |`,
    L: ly`
      R2. | R2. | <g-5 b-3 d-1>8 q q q4. | <g b d>8 q q q4. | <g c d>8 q q q4. | <g b d>8 q q q4. |
      <g b d>8 q q q4. | <g b d>8 q q q4. | \clef treble a8 a' a g a g | fis a fis d4 r8 | \clef bass <fis,-5 c'-2>2. | <g b> | <fis c'> | <g b> |
      \clef treble r8 bes'-2 bes bes a-1 g | fis2. | g4. <c, e> | d4.~ d4 r8 | \clef bass <g,-5 b-3 d-1>8 q q q4. | <g b d>8 q q q4. | <g c d>8 q q q4. | <g b d>8 q q q4. |
      <f g b d>8 q q q4. | <e g c>8 q q q4. | <d g b>4. d8 d' c | <g b>8 <g b d> q <g c d>4. | <g b d>8 q q <g c d>4. | <g b d>4 r8 q4 r8 | g,4 r8 r4 r8 |`,
    L2: ly`
      s2. | s | s | s | s | s | s | s | s | s | r8 d-1 d d4. | r8 d d d4. | r8 d d d4. | r8 d d d4. | s2. | s | s | r8 g g fis4 r8 | s2. | s | s | s | s | s | s | s | s | s | s |`,
  },
  {
    id: "quang-ba-doi", title: "Quãng ba đôi", key: "C", time: "4/4", tempo: 60,
    R: ly`<c-1 e-3>8 <d-2 f-4> <e-3 g-5> <d-2 f-4> <c-1 e-3> <d f> <e g> <d f> | <e-1 g-3> <f-2 a-4> <g-3 b-5> <f a> <e g> <f a> <g b> <f a> | <g-1 b-3> <a-2 c-4> <b-3 d-5> <a c> <g b> <f a> <e g> <d f> | <c e>1 |`,
    L: ly`<c-5 e-3>8 <d-4 f-2> <e-3 g-1> <d-4 f-2> <c-5 e-3> <d f> <e g> <d f> | <e-5 g-3> <f-4 a-2> <g-3 b-1> <f a> <e g> <f a> <g b> <f a> | <g-5 b-3> <a-4 c-2> <b-3 d-1> <a c> <g b> <f a> <e g> <d f> | <c e>1 |`,
  },
  {
    id: "quang-tam", title: "Quãng tám gọn cổ tay", key: "G", time: "4/4", tempo: 76, absolute: true,
    R: ly`<g'-1 g''-5>4-. q-. <a' a''>-. q-. | <b' b''>-. <a' a''>-. <g' g''>2 | <e' e''>4-. <fis' fis''>-. <g' g''>-. <a' a''>-. | <g' g''>1 |`,
    L: ly`<g,-5 g-1>4-. q-. <fis, fis>-. q-. | <g, g>-. <d, d>-. <g, g>2 | <c c'>4-. <b, b>-. <a, a>-. <d, d>-. | <g, g>1 |`,
  },
  {
    // Theo bản LilyPond của Mutopia (id 216, theo bản in Litolff); chơi hết rồi quay lại đầu, không chơi lặp trong đoạn
    id: "dong-nuoc", title: "Le courant limpide (Dòng nước trong)", source: "Friedrich Burgmüller, op. 100 số 7", key: "G", time: "4/4", tempo: 88,
    dyn: { 1: "pp", 9: "p", 14: "cresc.", 16: "dim.", 17: "pp" },
    R: ly`${LIMPID} b4-1 b c a | b b g \t { d8 a' g } |${LIMPID.replace("b8-1", "b,8-1")} b4-1 b c a | \t { b8 d g-5 g-1 b d } g4 r |
      \t { r8 fis,-5 a,-1 r fis' a, r fis' a, r fis' a, } | \t { r8 g' a, r e' a, r cis a r d a } | \t { r8 e' a, r fis' a, r g' a, r e' a, } | \t { r8 fis' a, r e' a, r d a r e' a, } |
      \t { r8 fis' a, r fis' a, r e' a, r fis' a, } | \t { r8 g' a, r e' a, r cis a r d a } | \t { r8 e' a, r fis' a, r g' a, r cis a } | \t { d8-4 e d c b a g-4 fis e d cis-3 c } |
      ${LIMPID} b4-1 b c a | b b g \t { d8 a' g } |${LIMPID.replace("b8-1", "b,8-1")} b4-1 b c a | \t { b8 d g-5 g-1 b d } g4 r |`,
    R2: ly`
      s1 | s | \t { b'8 g' d b g' d c a' d, a fis' d } | \t { b8 g' d b e d g,-1 c-5 b } d,4-1 | s1 | s | \t { b'8 g' d b g' d c a' d, a fis' d } | s1 |
      s1 | s | s | s | s | s | s | s |
      s1 | s | \t { b8 g' d b g' d c a' d, a fis' d } | \t { b8 g' d b e d g,-1 c-5 b } d,4-1 | s1 | s | \t { b'8 g' d b g' d c a' d, a fis' d } | s1 |`,
    L: ly`
      g4-5 d'-1 g, d' | g, d' g, d' | g, d' g, d' | g, d' g, d' | g, d' g, d' | g, d' g, d' | g, d' g, d' | g, d' g, r |
      d''-2 a-5 cis-3 d | e cis a b | cis d e cis | d-2 g-1 fis e-1 | d-2 a-5 cis-3 d | e cis a b | cis d e-1 g-2 | fis-3 r r2 |
      g,,4-5 d'-1 g, d' | g, d' g, d' | g, d' g, d' | g, d' g, d' | g, d' g, d' | g, d' g, d' | g, d' g, d' | g, d' g, r |`,
  },
  {
    // Đối chiếu với bản của Mutopia (id 37); viết tới hết khung 1
    id: "gymnopedie", title: "Gymnopédie số 1, lượt đầu", source: "Erik Satie, 1888", key: "D", time: "3/4", tempo: 69, absolute: true, pedal: "2.",
    dyn: { 1: "pp", 9: "f", 13: "pp", 22: "p" },
    R: ly`
      R2. | R2. | R2. | R2. | r4 fis''-2 a''-4 | g'' fis'' cis'' | b' cis'' d'' | a'2. | fis'~ | fis'~ | fis'~ | fis' |
      r4 fis''-2 a'' | g'' fis'' cis'' | b' cis'' d'' | a'2. | cis'' | fis'' | e'~ | e'~ | e' |
      a'4-1 b' c'' | e'' d'' b' | d'' c'' b' | d''2.~ | d''2 d''4 | e'' f'' g'' | a'' c'' d'' | e'' d'' b' | d''2.~ | d''2 d''4 |
      g''2. | fis'' | b'4 a' b' | cis'' d'' e'' | cis'' d'' e'' | fis'2. | <c' e' a' c''> | <d' fis' a' d''> |`,
    R2: ly`${second("b d' fis'|a cis' fis'|b d' fis'|a cis' fis'|b d' fis'|a cis' fis'|b d' fis'|a cis' fis'|b d' fis'|a cis' fis'|b d' fis'|a cis' fis'|b d' fis'|a cis' fis'|b d' fis'|a cis' fis'|a cis' fis'|b d' fis'")} |
      ${skip(13)} | ${second("b e' g'|a cis' fis'|b d' fis'|cis' e' a'|a cis' fis' a'")} | r4 <a d'> <b d' g'> | s2. | s |`,
    L: ly`${long("g, d, g, d, g, d, g, d, g, d, g, d, g, d, g, d, fis, b,, e, e, d, a,, d, d, d, d, d, d, d, d, d,")} | ${long("e, fis, b,, e, e, e,")} | <a, g>2. | <d, a, d> |`,
    L2: ly`${skip(18)} | ${second("g b|b d' g'|f a d'|a c' e'|g b e'|d g b e'|c e a d'|c fis a d'|a c' f'|a c' e'|d g b e'|c e a d'|c fis a d'")} | ${skip(5)} | r4 b, e | s2. | s |`,
  },
  {
    id: "gymnopedie-ket", title: "Gymnopédie số 1, câu kết", source: "Erik Satie, 1888", key: "D", time: "3/4", tempo: 69, absolute: true, pedal: "2.", dyn: { 1: "p", 6: "dim.", 7: "pp" },
    R: ly`g''2.-5 | f'' | b'4-1 c'' f'' | e'' d'' c'' | e'' d'' c'' | f'2. | <c' e' a' c''> | <d' f' a' d''> |`,
    R2: ly`${second("b e' g'|a d' f' a'|a c' f'|c' e' a'|a c' f' a'")} | r4 <a d'> <b d' g'> | s2. | s |`,
    L: ly`${long("e, e, e, e, e, e,")} | <a, g>2. | <d, a, d> |`,
    L2: ly`${skip(5)} | r4 b, e | s2. | s |`,
  },
  {
    // Đối chiếu với bản LilyPond của Mutopia (id 354); không chơi lặp lại
    id: "schumann-xu-la", title: "Von fremden Ländern und Menschen (Miền đất lạ)", source: "Robert Schumann, op. 15 số 1", key: "G", time: "2/4", tempo: 66, absolute: true, pedal: "4 4",
    dyn: { 1: "p", 9: "p", 13: "rit.", 15: "p", 21: "dim." },
    R: ly`
      b'4-2 g''-5 | fis''8.-4 e''16 d''4-3 | b'-2 g''-5 | fis''8.-4 e''16 d''4-3 | b'-2 g''-5 | e''8.-4 d''16 c''4-3 | a'-2 d''-5 | b'2-4 |
      <g'-2 b'-4>4 <a' c''> | <fis' a'> <g' b'> | <e' g'> <e' a'> | <dis' fis'> <d' g'> | e'-2 fis' | g'8. a'16 b'8. c''16 |
      d''4 g''-5 | fis''8.-4 e''16 d''4-3 | b'-2 g''-5 | fis''8.-4 e''16 d''4-3 | b'-2 g''-5 | e''8.-4 d''16 c''4-3 | a'-2 d''-5 | b'2-4 |`,
    R2: schumann(([, , c]) => `s8 s ${c}`),
    L: ly`
      g8 r cis r | d r fis r | g r cis r | d r fis r | g r b, r | c r e r | d r d r | g, r g r |
      e4 a, | d8. c16 b,4 | c fis, | b,8. a,16 g,4 | c c | <b,-4 d-2>8. a,16 g,4 |
      g8 r cis r | d r fis r | g r cis r | d r fis r | g r b, r | c r e r | d r d r | <g, d>2 |`,
    L2: schumann(([a, b]) => `${a}8 ${b} s`),
  },
  {
    // Đối chiếu với bản khắc thuộc phạm vi công cộng (Mutopia id 470, theo Peters)
    id: "chopin-7", title: "Prelude giọng La trưởng", listen: "main", source: "Frédéric Chopin, op. 28 số 7", key: "A", time: "3/4", tempo: 76, pickup: 1, absolute: true,
    pedal: "2.~ | 2 -4 | 2.~ | 2 -4 | 2.~ | 2 -4 | 2.~ | 2 -4 | 2.~ | 2 -4 | 2. | 2 -4 | 2. | 2 -4 | 2.~ | 2 -4", dyn: { 1: "p", 9: "cresc.", 11: "f", 13: "dim.", 15: "p" },
    R: ly`
      e'4-1 | cis''8.-4 d''16-5 <d'-1 gis'-2 b'-4>4 q | q2 <d'' fis''>4 | <bis' dis''>8. <cis'' e''>16 <cis''-2 a''-5>4 q | q2 <e'-1 cis''-5>4 |
      <cis' ais'>8. <d' b'>16 <fis' d''>4 q | q2 <d' gis'>4 | <d' gis'>8. <cis' a'>16 <cis' cis''>4 q | q2 e'4 |
      cis''8. d''16 <d' gis' b'>4 q | q2 <d'' fis''>4 | <bis' dis''>8. <cis'' e''>16 <a'' cis'''>4 q | <ais' cis'' e'' ais'' cis'''>2 <ais' cis''>4 |
      <ais' cis''>8. <b' d''>16 <b' fis''>4 <a' fis''> | <gis' fis''>2 <d' gis'>4 | <d' b'>8. <cis' a'>16 <cis'' a''>4 q | q2 r4 |`,
    R2: ly`s4 | s2. | s | s | s | s4 d'2~ | d' s4 | s2. | s | <e' gis'>4 s2 | s2. | s4 <cis'' e''>2 | s2. | s | s | s4 a'2~ | a' s4 |`,
    L: ly`
      r4 | e,4-5 <e-2 e'-1> q | q2 r4 | a,-5 <a-3 e'-1> q | q2 r4 | e,-5 <e-2 b-1> q | q2 r4 | a,,-5 <e-3 a-2 e'-1> q | q2 r4 |
      e,-5 <e-2 e'-1> q | q2 r4 | a,-5 <a-3 e'-2 a'-1> q | <fis cis' e' fis'>2 r4 | b,,-5 <fis-3 d'-1> <fis b d'> | <e b d'>2 r4 | a,,-5 <e a e'> <a e'> | q2 r4 |`,
  },
  {
    // Đối chiếu với bản khắc thuộc phạm vi công cộng (Mutopia id 921, theo Peters); bỏ nốt láy và nốt hoa mỹ
    id: "chopin-4", title: "Prelude giọng Mi thứ", listen: "main", source: "Frédéric Chopin, op. 28 số 4", key: "Em", time: "2/2", tempo: 50, pickup: 1, absolute: true,
    dyn: { 1: "p", 9: "cresc.", 10: "p", 16: "cresc.", 17: "f", 18: "dim.", 19: "p", 21: "dim.", 24: "pp" },
    R: ly`
      b8.-1 b'16-5 | b'2.-4 c''4-5 | b'2. c''4 | b'2. c''4 | b'2. bes'4-3 | a'2.-4 b'4-5 | a'2. b'4 | a'2. b'8.-5 a'16-4 | a'2. gis'4-3~ |
      gis' a'8 b' d'' c'' e' a' | fis'2. a'4 | fis'2. a'4 | g'8 fis' c' b dis' fis' \t { d'' c'' b' } | b'2.-4 c''4-5 | b'2. c''4 | b'2. c''4 |
      b'8. ais'16 ais'4 g'' fis''8. e''16 | e''8 dis'' c''' dis'' dis'' e'' g'' b' | d'' c'' \t { e'' e' a' } fis'4. a'8 | fis'2. a'4 | fis'2.~ fis'8. e'16 |
      e'2. fis'4 | e'2. fis'4 | e'2 r | e' dis' | e'2. |`,
    L: [
      "r4", x("<g b e'>", 8), `${x("<fis a e'>", 4)} ${x("<fis a es'>", 4)}`, `${x("<f a es'>", 4)} ${x("<f a d'>", 2)} ${x("<f gis d'>", 2)}`,
      `${x("<e gis d'>", 4)} ${x("<e g d'>", 2)} ${x("<e g cis'>", 2)}`, `${x("<e g c'>", 4)} ${x("<e fis c'>", 4)}`, `${x("<e fis c'>", 4)} ${x("<dis fis c'>", 4)}`,
      x("<d fis c'>", 8), `${x("<d f c'>", 4)} ${x("<d f b>", 4)}`, `${x("<c e b>", 2)} ${x("<c e a>", 6)}`, `${x("<b, e a>", 2)} ${x("<b, dis a>", 2)} ${x("<c e a>", 4)}`,
      `${x("<b, dis a>", 4)} ${x("<c e a>", 4)}`, "<b, dis a>4 r r2", x("<g b e'>", 8), `${x("<fis a e'>", 4)} ${x("<f a es'>", 4)}`, `${x("<f as es'>", 2)} ${x("<f as d'>", 2)} ${x("<e gis d'>", 4)}`,
      `${x("<e g d'>", 2)} ${x("<e g cis'>", 2)} ${x("<cis e ais>", 2)} ${x("<c e a>", 2)}`, "<b,, b,>8 <a c' fis' a'> q q <g b dis' fis'> <g b e'> q q", "<a c' e'>8 q a, <e fis c'> <b, e b> q <c e a> q",
      `${x("<b, e b>", 4)} ${x("<c e a>", 4)}`, `${x("<b, e b>", 4)} ${x("<b, dis b>", 2)} ${x("<b, dis a>", 2)}`, `${x("<c g>", 4)} ${x("<c bes>", 2)} ${x("<c e a>", 2)}`,
      `${x("<b, e a>", 2)} ${x("<b, e gis>", 2)} ${x("<b, e g>", 4)}`, "<bes, c g>2 r", "<b,, b,>2 <b,, fis, b,>", "<e,, e,>2.",
    ].join(" | ") + " |",
    L2: ly`s4 | ${Array(23).fill("s1").join(" | ")} | <e fis b>2 <dis fis b> | <e g b>2. |`,
  },
];
