/**
 * Nốt nhạc của khóa học. Cú pháp: xem js/practice/score.js.
 * Bài tập tự soạn cho giáo trình PDF; bài có `source` là nhạc thuộc phạm vi công cộng.
 * `tempo` là số phách mỗi phút ở tốc độ gốc (phách = nốt đen, hoặc nốt đen chấm trong nhịp 6/8).
 */
import { CAO_CAP } from "./pieces-cao-cap.js";
import { TRUNG_CAP } from "./pieces-trung-cap.js";

const ly = String.raw;

export const PIECES = [
  {
    id: "nam-not-phai", title: "Năm nốt tay phải", key: "C", time: "4/4", tempo: 72,
    R: ly`
      c4-1 d-2 e-3 f-4 | g2-5 g | g4 f e d | c2 c | c4 e g e | c1 |`,
  },
  {
    id: "ba-truong-do", title: "Đen, trắng, tròn", key: "C", time: "4/4", tempo: 72, octaveR: 3,
    R: ly`
      c'4 c c2 | c4 c c c | c2 c | c1 |`,
  },
  {
    id: "mary-phai", title: "Mary Had a Little Lamb, tay phải", source: "Dân ca Mỹ", key: "C", time: "4/4", tempo: 84,
    R: ly`
      e4-3 d-2 c-1 d-2 | e-3 e e2 | d4-2 d d2 | e4-3 g-5 g2 | e4-3 d c d | e e e e | d d e d | c1 |`,
  },
  {
    id: "hot-cross-trai", title: "Hot Cross Buns, tay trái", source: "Đồng dao Anh", key: "C", time: "4/4", tempo: 76,
    L: ly`
      e4-3 d-4 c2-5 | e4-3 d c2 | c4-5 c d-4 d | e4-3 d c2 |`,
  },
  {
    id: "mary-trai", title: "Mary Had a Little Lamb, tay trái", source: "Dân ca Mỹ", key: "C", time: "4/4", tempo: 76,
    L: ly`
      e4-3 d-4 c-5 d | e e e2 | d4 d d2 | e4 g-1 g2 | e4 d c d | e e e e | d d e d | c1 |`,
  },
  {
    id: "nhip-ba-phai", title: "Nhịp 3/4, tay phải", key: "C", time: "3/4", tempo: 88,
    R: ly`
      c4-1 e-3 g-5 | g2. | f4-4 e-3 d-2 | e2 r4 | d4-2 e-3 f-4 | e2 c4-1 | d4 r d | c2. |`,
  },
  {
    id: "nhip-ba-trai", title: "Nhịp 3/4, tay trái", key: "C", time: "3/4", tempo: 80,
    L: ly`
      c4-5 e-3 g-1 | g2. | f4-2 e-3 d-4 | e2 r4 | d4-4 e-3 f-2 | e2 c4-5 | d4 r d | c2. |`,
  },
  {
    id: "noi-tiep", title: "Hai tay nối tiếp", key: "C", time: "4/4", tempo: 76,
    R: ly`
      c4-1 d e f | g2-5 g | R1 | R1 | g4-5 f e d | e2 c | R1 | c1-1 |`,
    L: ly`
      R1 | R1 | c4-5 d e f | g2-1 g | R1 | R1 | g4-1 f e d | c1-5 |`,
  },
  {
    id: "ode-ngan", title: "Ode to Joy, bản ngắn", source: "Beethoven, Giao hưởng số 9", key: "C", time: "4/4", tempo: 84,
    R: ly`
      e4-3 e f g-5 | g f e d | c-1 c d e | e2 d | e4 e f g | g f e d | c c d e | d2 c |`,
    L: ly`
      c1-5 | g'-1 | c, | g' | c, | g' | c, | g'2 c, |`,
  },
  {
    id: "moc-don", title: "Tiết tấu móc đơn", key: "C", time: "4/4", tempo: 72, octaveR: 3,
    R: ly`
      c'4 c c8 c c4 | c8 c c c c4 c | c4 c8 c c4 c8 c | c1 |`,
  },
  {
    id: "chay-moc-don", title: "Móc đơn hai tay", key: "C", time: "4/4", tempo: 72,
    R: ly`
      c8-1 d e f g4-5 e | f8 e d4 e c | c8 d e f g4 e | d8 d d d c2 | g'8-5 g e4 f8 f d4 | e8 e c4 d2 |
      c8 d e f g4 e | d8 e d4 c2 |`,
    L: ly`
      c2-5 g'-1 | g c, | c g' | g c, | c g' | c, g' | c, g' | g c, |`,
  },
  {
    id: "cham-doi", title: "Nốt đen chấm dôi", key: "C", time: "4/4", tempo: 72, octaveR: 3,
    R: ly`
      c'4 c8 c c2 | c4 c8 c c2 | c4. c8 c2 |`,
  },
  {
    id: "ode-du", title: "Ode to Joy, cả bài", source: "Beethoven, Giao hưởng số 9", key: "C", time: "4/4", tempo: 88,
    R: ly`
      e4-3 e f g | g f e d | c c d e | e4. d8 d2 | e4 e f g | g f e d | c c d e | d4. c8 c2 | d4-2 d e c |
      d e8 f e4 c | d e8 f e4 d | c d r2 | e4 e f g | g f e d | c c d e | d4. c8 c2 |`,
    L: ly`
      c1-5 | g'-1 | c, | g' | c, | g' | c, | g'2 c, | g' c, | g' c, | g'1 | c,2 g' | c,1 | g' | c, | g'2 c, |`,
  },
  {
    id: "nguoc-chieu", title: "Ngược chiều", key: "C", time: "4/4", tempo: 63, octaveL: 2,
    R: ly`
      c8-1 d e f g f e d | c1 |`,
    L: ly`
      c'8-1 b a g f-5 g a b | c1 |`,
  },
  {
    id: "cung-chieu", title: "Cùng chiều", key: "C", time: "4/4", tempo: 63,
    R: ly`
      c8-1 d e f g f e d | c1 |`,
    L: ly`
      c8-5 d e f g f e d | c1 |`,
  },
  {
    id: "ba-hop-am", title: "Hợp âm C, F, G", key: "C", time: "4/4", tempo: 66, chords: "C | F | G | C",
    L: ly`
      <c-5 e-3 g-1>1 | <f,-5 a-3 c-1> | <g-5 b-3 d-1> | <c e g> |`,
  },
  {
    id: "saints", title: "When the Saints Go Marching In", source: "Dân ca Mỹ", key: "C", time: "4/4", tempo: 92,
    R: ly`
      r4 c-1 e-3 f-4 | g1-5 | r4 c, e f | g1 | r4 c, e f | g2 e | c e | d1 | r4 e e d | c2. c4 | e2 g4 g |
      g f2. | r2 e4 f | g2 e | c d | c1 |`,
    L: ly`
      R1 | <c e g>1 | R1 | <c e g> | R1 | <c e g> | <c e g> | <g b d> | <g b d> | <c e g> | <c e g> | <f, a c> |
      <f a c> | <c' e g> | <c e g>2 <g b d> | <c e g>1 |`,
  },
  {
    id: "twinkle", title: "Twinkle, Twinkle, Little Star", source: "Giai điệu Pháp, thế kỷ 18", key: "C", time: "4/4", tempo: 80,
    R: ly`
      c4-1 c g'-4 g | a-5 a g2 | f4-4 f e-3 e | d-2 d c2-1 | g'4-5 g f-4 f | e-3 e d2-2 | g4 g f f | e e d2 |
      c4-1 c g'-4 g | a-5 a g2 | f4-4 f e e | d d c2 |`,
    L: ly`
      <c e g>1 | <f, a c>2 <c' e g> | <f, a c> <c' e g> | <g b d> <c e g> | <c e g> <f, a c> |
      <c' e g> <g b d> | <c e g> <f, a c> | <c' e g> <g b d> | <c e g>1 | <f, a c>2 <c' e g> |
      <f, a c> <c' e g> | <g b d> <c e g> |`,
  },
  {
    id: "luon-ngon", title: "Luồn ngón cái", key: "C", time: "4/4", tempo: 66,
    R: ly`
      c8-1 d-2 e-3 f-1 e-3 d-2 c4-1 | c8-1 d-2 e-3 f-1 e-3 d-2 c4-1 |`,
  },
  {
    id: "gam-do-phai", title: "Gam Đô trưởng, tay phải", key: "C", time: "4/4", tempo: 72,
    R: ly`
      c4-1 d-2 e-3 f-1 | g-2 a-3 b-4 c-5 | c-5 b-4 a-3 g-2 | f-1 e-3 d-2 c-1 |`,
  },
  {
    id: "gam-do-trai", title: "Gam Đô trưởng, tay trái", key: "C", time: "4/4", tempo: 72,
    L: ly`
      c4-5 d-4 e-3 f-2 | g-1 a-3 b-2 c-1 | c-1 b-2 a-3 g-1 | f-2 e-3 d-4 c-5 |`,
  },
  {
    id: "gam-do-nguoc", title: "Gam Đô trưởng, ngược chiều", key: "C", time: "4/4", tempo: 66, octaveL: 2,
    R: ly`
      c4-1 d-2 e-3 f-1 | g-2 a-3 b-4 c-5 | c b a g-2 | f-1 e-3 d c |`,
    L: ly`
      c'4-1 b-2 a-3 g-1 | f-2 e-3 d-4 c-5 | c d e f-2 | g-1 a-3 b c |`,
  },
  {
    id: "gam-do-hai-tay", title: "Gam Đô trưởng, hai tay", key: "C", time: "4/4", tempo: 60,
    R: ly`
      c4-1 d-2 e-3 f-1 | g-2 a-3 b-4 c-5 | c b a g-2 | f-1 e-3 d c |`,
    L: ly`
      c4-5 d-4 e-3 f-2 | g-1 a-3 b-2 c-1 | c b a-3 g-1 | f e-3 d c |`,
  },
  {
    id: "joy", title: "Joy to the World, câu mở đầu", source: "Lowell Mason, 1839", key: "C", time: "4/4", tempo: 76,
    R: ly`
      c'2-5 b4.-4 a8-3 | g2.-2 f4-1 | e2-3 d-2 | c2.-1 g'4-1 | a2.-2 a4 | b2.-3 b4 | c1-4~ | c |`,
    L: ly`
      <c e g>2 <g b d> | <c e g>1 | <c e g>2 <g b d> | <c e g>1 | <f, a c> | <g b d> | <c e g>~ | <c e g> |`,
  },
  {
    id: "nua-cung", title: "Dấu thăng và dấu giáng", key: "C", time: "4/4", tempo: 66,
    R: ly`
      f4-1 fis-3 f2-1 | b4-3 bes-2 b2-3 | c,4-1 cis-3 d-1 dis-3 | e2-1 r |`,
  },
  {
    id: "phim-den", title: "Đi trên phím đen", key: "C", time: "4/4", tempo: 69,
    R: ly`
      c4-1 cis-3 d-1 r | d-1 dis-3 e-1 r | f-1 fis-3 g-1 e-2 | c2-1 r | g'4-5 fis-4 f-3 e-2 | es-3 d-2 c-1 r |
      d8-2 e d4 g-5 d | c2-1 r |`,
    L: ly`
      c1-5 | g'-1 | f2-2 g-1 | c, r | c g' | c, g' | g g, | c r |`,
  },
  {
    id: "gam-sol", title: "Gam Sol trưởng, hai tay", key: "G", time: "4/4", tempo: 60,
    R: ly`
      g4-1 a-2 b-3 c-1 | d-2 e-3 fis-4 g-5 | g fis e d | c-1 b-3 a g |`,
    L: ly`
      g4-5 a-4 b-3 c-2 | d-1 e-3 fis-2 g-1 | g fis e-3 d-1 | c b a g |`,
  },
  {
    id: "amazing-grace", title: "Amazing Grace", source: "Giai điệu New Britain, 1829", key: "G", time: "3/4", tempo: 72, pickup: 1,
    R: ly`
      d4-1 | g2-2 b8-4 g | b2 a4-3 | g2 e4-1 | d2-1 d4 | g2-2 b8 g | b2 a4 | d2.-5~ | d2 b4-3 | d4.-5 b8 d b |
      g2-1 d4-1 | e4.-2 g8-4 g e | d2 d4 | g2-2 b8 g | b2 a4 | g2.~ | g2 |`,
    L: ly`
      r4 | <g-5 d'-1>2. | <g d'> | <c g'> | <g d'> | <g d'> | <e' b'> | <d a'> | <d a'> | <g, d'> | <g d'> |
      <c g'> | <g d'> | <g d'> | <d' a'> | <g, d'>~ | <g d'>2 |`,
  },
  {
    id: "gam-fa", title: "Gam Fa trưởng, hai tay", key: "F", time: "4/4", tempo: 60,
    R: ly`
      f4-1 g-2 a-3 bes-4 | c-1 d-2 e-3 f-4 | f e d c | bes-4 a g f |`,
    L: ly`
      f4-5 g-4 a-3 bes-2 | c-1 d-3 e-2 f-1 | f e d-3 c-1 | bes a g f |`,
  },
  {
    id: "auld-lang-syne", title: "Auld Lang Syne", source: "Dân ca Scotland", key: "F", time: "4/4", tempo: 80, pickup: 1,
    R: ly`
      c4-1 | f4.-2 f8 f4 a-4 | g4.-3 f8 g4 a | f4.-1 f8 a4-2 c-4 | d2.-5 d4 | c4.-4 a8 a4 f-1 | g4.-2 f8 g4 a |
      f4.-4 d8-2 d4 c | f2.-1 d'4-5 | c4.-4 a8 a4 f-1 | g4.-2 f8 g4 d'-5 | c4.-4 a8 a4 c | d2.-5 d4 |
      c4.-4 a8 a4 f-1 | g4.-2 f8 g4 a | f4.-4 d8 d4 c | f2. |`,
    L: ly`
      r4 | <f, c'>1 | <c' g'> | <f, c'> | <bes f'> | <f c'> | <c' g'> | <bes f'>2 <c g'> | <f, c'>1 | <f c'> |
      <c' g'> | <f, c'> | <bes f'> | <f c'> | <c' g'> | <bes f'>2 <c g'> | <f, c'>2. |`,
  },
  {
    id: "ba-the", title: "Ba thế của hợp âm C", key: "C", time: "4/4", tempo: 60, chords: "C | C/E | C/G",
    R: ly`
      <c-1 e-3 g-5>1 | <e-1 g-2 c-5> | <g-1 c-3 e-5> |`,
  },
  {
    id: "doi-hop-am-gan", title: "Đổi hợp âm bằng thể đảo", key: "C", time: "4/4", tempo: 60, chords: "C | F/C | C | G/B | C",
    R: ly`
      <c-1 e-3 g-5>1 | <c-1 f-3 a-5> | <c-1 e-3 g-5> | <b-1 d-2 g-5> | <c e g> |`,
    L: ly`
      <c-5 e-3 g-1>1 | <c-5 f-2 a-1> | <c-5 e-3 g-1> | <b-5 d-3 g-1> | <c e g> |`,
  },
  {
    id: "twinkle-the-dao", title: "Twinkle với thể đảo", source: "Giai điệu Pháp, thế kỷ 18", key: "C", time: "4/4", tempo: 84,
    R: ly`
      c4-1 c g'-4 g | a-5 a g2 | f4-4 f e e | d d c2 | g'4-5 g f f | e e d2 | g4 g f f | e e d2 |
      c4-1 c g'-4 g | a a g2 | f4-4 f e e | d d c2 |`,
    L: ly`
      <c e g>1 | <c f a>2 <c e g> | <c f a> <c e g> | <b d g> <c e g> | <c e g> <c f a> | <c e g> <b d g> |
      <c e g> <c f a> | <c e g> <b d g> | <c e g>1 | <c f a>2 <c e g> | <c f a> <c e g> | <b d g> <c e g> |`,
  },
  {
    id: "dem-ba", title: "Mẫu đệm nhịp 3/4", key: "C", time: "3/4", tempo: 92, chords: "C | G/B | F | C",
    L: ly`
      c4-5 <e-3 g-1> <e g> | b-5 <d-3 g-1> <d g> | f,-5 <a-3 c-1> <a c> | c-5 <e g> <e g> |`,
  },
  {
    id: "brahms", title: "Khúc hát ru", source: "Brahms, op. 49 số 4", key: "C", time: "3/4", tempo: 84, pickup: 1,
    R: ly`
      e8-1 e | g4.-3 e8 e4 | g2 e8-1 g-2 | c4-5 b4.-4 a8-3 | a4 g d8-1 e-2 | f4-3 d d8 e | f2 d8-1 f-2 |
      b-5 a g4-3 b-4 | c2-5 c,8-1 c | c'2-5 a8-3 f-1 | g2-2 e8-3 c-1 | f4-2 g-3 a-4 | g2-3 c,8-1 c |
      c'2-5 a8 f | g2 e8 c | f4-4 e-3 d-2 | c2 |`,
    L: ly`
      r4 | c-5 <e g> <e g> | c-5 <e g> <e g> | c-5 <e g> <e g> | b <d g> <d g> | b <d g> <d g> | b <d g> <d g> |
      g, <b d> <b d> | c-5 <e g> <e g> | f, <a c> <a c> | c-5 <e g> <e g> | f, <a c> <a c> | c-5 <e g> <e g> |
      f, <a c> <a c> | c-5 <e g> <e g> | g, <b d> <b d> | c <e g> |`,
  },
  {
    id: "alberti", title: "Mẫu đệm Alberti", key: "C", time: "4/4", tempo: 66, chords: "C | G/B | F/C | C",
    L: ly`
      c8-5 g'-1 e-3 g c, g' e g | b,-5 g'-1 d-3 g b, g' d g | c,-5 a'-1 f-2 a c, a' f a | c, g' e g c,2 |`,
  },
  {
    id: "hanschen", title: "Hänschen klein", source: "Đồng dao Đức", key: "C", time: "4/4", tempo: 72,
    R: ly`
      g'4-5 e e2 | f4 d d2 | c4-1 d e f | g g g2 | g4 e e2 | f4 d d2 | c4 e g g | c,1 | d4-2 d d d | d e f2 |
      e4-3 e e e | e f g2 | g4 e e2 | f4 d d2 | c4 e g g | c,1 |`,
    L: ly`
      c8 g' e g c, g' e g | b,8 g' d g b, g' d g | c,8 g' e g c, g' e g | c,8 g' e g c, g' e g |
      c,8 g' e g c, g' e g | b,8 g' d g b, g' d g | c,8 g' e g c, g' e g | c,8 g' e g c, g' e g |
      b,8 g' d g b, g' d g | b,8 g' d g b, g' d g | c,8 g' e g c, g' e g | c,8 g' e g c, g' e g |
      c,8 g' e g c, g' e g | b,8 g' d g b, g' d g | c,8 g' e g c, g' e g | c,8 g' e g c, g' e g |`,
  },
  {
    id: "hop-am-thu", title: "Hợp âm Am, Dm, Em", key: "C", time: "4/4", tempo: 60, chords: "Am | Dm | Em",
    R: ly`
      <a-1 c-3 e-5>1 | <d-1 f-3 a-5> | <e-1 g-3 b-5> |`,
  },
  {
    id: "vong-c-g-am-f", title: "Đệm C, G, Am, F: dạng khối", key: "C", time: "4/4", tempo: 72, chords: "C | G/B | Am/C | F/C",
    R: ly`
      <c-1 e-3 g-5>4 q q q | <b-1 d-2 g-5> q q q | <c-1 e-2 a-5> q q q | <c-1 f-3 a-5> q q q |`,
    L: ly`
      c1 | g' | a | f |`,
  },
  {
    id: "vong-tach", title: "Đệm C, G, Am, F: tách trầm và hợp âm", key: "C", time: "4/4", tempo: 72, chords: "C | G/B | Am/C | F/C",
    R: ly`
      r4 <c e g> r <c e g> | r <b d g> r <b d g> | r <c e a> r <c e a> | r <c f a> r <c f a> |`,
    L: ly`
      c2 c | g' g | a a | f f |`,
  },
  {
    id: "vong-rai", title: "Đệm C, G, Am, F: rải", key: "C", time: "4/4", tempo: 66, chords: "C | G/B | Am/C | F/C",
    R: ly`
      c8 e g e c e g e | b d g d b d g d | c e a e c e a e | c f a f c f a f |`,
    L: ly`
      c1 | g' | a | f |`,
  },
  {
    id: "blues", title: "Blues 12 ô nhịp", key: "C", time: "4/4", tempo: 92, chords: "C7 | C7 | C7 | C7 | F7 | F7 | C7 | C7 | G7 | F7 | C7 | C7",
    R: ly`
      c4-1 es8-2 e-3 g4-5 e | c2 r | c4 es8 e g4 e | c2 r | f4-1 as8-2 a-3 c4-5 a | f2 r | c4 es8 e g4 e |
      c2 r | g'4-1 bes8-2 b-3 d4-5 b | f4-1 as8 a c4 a | c,4-1 es8 e g4 e | c1 |`,
    L: ly`
      <c-5 g'-2>4 q <c a'-1> q | <c g'> q <c a'> q | <c g'> q <c a'> q | <c g'> q <c a'> q |
      <f, c'> q <f d'> q | <f c'> q <f d'> q | <c' g'> q <c a'> q | <c g'> q <c a'> q | <g d'> q <g e'> q |
      <f c'> q <f d'> q | <c' g'> q <c a'> q | <c g'>1 |`,
  },
  {
    id: "sau-tam", title: "Tiết tấu 6/8", key: "C", time: "6/8", tempo: 50, octaveR: 3,
    R: ly`
      c'8 c c c c c | c4 c8 c4. | c4. c4. | c2. |`,
  },
  {
    id: "row", title: "Row, Row, Row Your Boat", source: "Đồng dao Mỹ", key: "C", time: "6/8", tempo: 56,
    R: ly`
      c4.-1 c | c4 d8-2 e4.-3 | e4-3 d8 e4 f8-4 | g2.-5 | c8-5 c c g-3 g g | e-3 e e c-1 c c | g'4-5 f8 e4 d8 |
      c2. |`,
    L: ly`
      c2.-5 | c | <c e>4. <b g'> | <c e g>2. | c8-5 e-3 g-1 c,8 e g | c, e g c, e g | b,4.-5 g'-1 | <c, e g>2. |`,
  },
  {
    id: "staccato", title: "Nảy và ngân", key: "C", time: "4/4", tempo: 84,
    R: ly`
      c4-.-1 c-. g'-.-5 e-. | f-. f-. d2 | d4-. d-. f-. d-. | e-. e-. c2 | e4-3 f g a-5 | g2 e | f4-4 e d e |
      c1 |`,
    L: ly`
      c4-. r g'-. r | g-. r g2 | g4-. r g-. r | c,-. r c2 | c2 e | c1 | g'2 g, | c1 |`,
  },
  {
    id: "long-ago", title: "Long, Long Ago", source: "T. H. Bayly, 1833", key: "C", time: "4/4", tempo: 72,
    R: ly`
      c4-1 c8 d e4 e8 f | g4-4 a8 g e2 | g4 f8 e d2 | f4 e8 d c2 | c4-1 c8 d e4 e8 f | g4-4 a8 g e2 |
      g4 f8 e d2 | f4 e8 d c2 | g'4-5 f8 e d4 g,8-1 g | f'4-4 e8 d c2 | g'4 f8 e d4 g,8 g | f'4 e8 d c2 |
      c4-1 c8 d e4 e8 f | g4-4 a8 g e2 | g4 f8 e d2 | f4 e8 d c2 |`,
    L: ly`
      c8 g' e g c, g' e g | c,8 g' e g c, g' e g | b,8 g' d g b, g' d g | c,8 g' e g c, g' e g |
      c,8 g' e g c, g' e g | c,8 g' e g c, g' e g | b,8 g' d g b, g' d g | c,8 g' e g c, g' e g |
      b,8 g' d g b, g' d g | c,8 g' e g c, g' e g | b,8 g' d g b, g' d g | c,8 g' e g c, g' e g |
      c,8 g' e g c, g' e g | c,8 g' e g c, g' e g | b,8 g' d g b, g' d g | c,8 g' e g c, g' e g |`,
  },
  {
    id: "pedal", title: "Giữ pedal qua mỗi hợp âm", key: "C", time: "4/4", tempo: 60, chords: "C | F | G | C",
    R: ly`
      <c-1 e-3 g-5>1 | <c-1 f-3 a-5> | <b-1 d-2 g-5> | <c e g> |`,
    L: ly`
      c1 | f | g | c, |`,
  },
  {
    id: "silent-night", title: "Silent Night", source: "Franz Xaver Gruber, 1818", key: "C", time: "3/4", tempo: 84,
    R: ly`
      g'4.-2 a8 g4 | e2.-1 | g4. a8 g4 | e2. | d'2-5 d4 | b2.-3 | c2-4 c4 | g2.-1 | a2-2 a4 | c4.-4 b8 a4 |
      g4.-2 a8 g4 | e2. | a2-2 a4 | c4. b8 a4 | g4. a8 g4 | e2. | d'2-4 d4 | f4.-5 d8 b4-2 | c2.-3 | e2.-5 |
      c4-5 g-3 e-1 | g4.-4 f8 d4-1 | c2.~ | c2 r4 |`,
    L: ly`
      c4 e g | c,4 e g | c,4 e g | c,4 e g | b,4 d g | b,4 d g | c,4 e g | c,4 e g | c,4 f a | c,4 f a |
      c,4 e g | c,4 e g | c,4 f a | c,4 f a | c,4 e g | c,4 e g | b,4 d g | b,4 d g | c,4 e g | c,4 e g |
      c,4 e g | b,4 d g | c,4 e g | c,2 r4 |`,
  },
  {
    id: "gam-la-thu", title: "Gam La thứ hòa âm", key: "Am", time: "4/4", tempo: 60,
    R: ly`
      a4-1 b-2 c-3 d-1 | e-2 f-3 gis-4 a-5 | a gis f e | d-1 c-3 b a |`,
    L: ly`
      a4-5 b-4 c-3 d-2 | e-1 f-3 gis-2 a-1 | a gis f-3 e-1 | d c b a |`,
  },
  {
    id: "greensleeves", title: "Greensleeves", source: "Dân ca Anh, thế kỷ 16", key: "Am", time: "3/4", tempo: 96, pickup: 1, absolute: true,
    R: ly`
      a'4-1 | c''2-3 d''4 | e''4.-5 f''8 e''4 | d''2-4 b'4 | g'4.-1 a'8 b'4 | c''2-4 a'4 | a'4.-2 gis'8 a'4 |
      b'2-3 gis'4 | e'2-1 a'4-1 | c''2-3 d''4 | e''4.-5 f''8 e''4 | d''2-4 b'4 | g'4.-1 a'8 b'4 |
      c''4.-4 b'8 a'4 | gis'4.-3 fis'8 gis'4 | a'2.~ | a'2. | g''2.-5 | g''4. fis''8 e''4 | d''2-4 b'4 |
      g'4.-1 a'8 b'4 | c''2-4 a'4 | a'4.-2 gis'8 a'4 | b'2-3 gis'4 | e'2. | g''2.-5 | g''4. fis''8 e''4 |
      d''2-4 b'4 | g'4.-1 a'8 b'4 | c''4.-4 b'8 a'4 | gis'4.-3 fis'8 gis'4 | a'2.~ | a'2 |`,
    L: ly`
      r4 | a,4-5 e-2 a-1 | a,4 e a | g,4-5 d-2 g-1 | g,4 d g | a,4 e a | a,4 e a | e,4 b, e | e,4 b, e |
      a,4 e a | a,4 e a | g,4 d g | g,4 d g | a,4 e a | e,4 b, e | a,4 e a | a,4 e a | c4 g c' | c4 g c' |
      g,4 d g | g,4 d g | a,4 e a | a,4 e a | e,4 b, e | e,4 b, e | c4 g c' | c4 g c' | g,4 d g | g,4 d g |
      a,4 e a | e,4 b, e | a,4 e a | <a, e>2 |`,
  },
  {
    id: "moc-kep", title: "Móc kép", key: "C", time: "4/4", tempo: 56,
    R: ly`
      c16-1 d e f g-5 f e d c d e f g f e d | c d e f g f e d c4 r | f16-4 e d e f-4 e d e f4 d |
      e16-3 d c d e d c d e4 c | c16-1 d e f g f e d c d e f g f e d | e d c d e d c d g4-5 g |
      f16-4 e d e f e d e d4 g-5 | c,1-1 |`,
    L: ly`
      <c e g>1 | <c e g>1 | <b d g>2. b4 | <c e g>2. c4 | <c e g>1 | <c e g>2 <b d g> | <b d g>1 | <c e g>1 |`,
  },
  {
    id: "gam-do-2", title: "Gam Đô trưởng, hai quãng tám", key: "C", time: "4/4", tempo: 60,
    R: ly`
      c8-1 d-2 e-3 f-1 g-2 a-3 b-4 c-1 | d-2 e-3 f-1 g-2 a-3 b-4 c4-5 | c8 b a g f-1 e-3 d c-1 |
      b-4 a g f-1 e-3 d c4 |`,
    L: ly`
      c8-5 d e f g-1 a-3 b c-1 | d-4 e f g-1 a-3 b c4-1 | c8 b a-3 g-1 f-4 e d c-1 | b a-3 g-1 f e d c4 |`,
  },
  {
    id: "gam-sol-2", title: "Gam Sol trưởng, hai quãng tám", key: "G", time: "4/4", tempo: 60,
    R: ly`
      g8-1 a-2 b-3 c-1 d-2 e-3 fis-4 g-1 | a-2 b-3 c-1 d-2 e-3 fis-4 g4-5 | g8 fis e d c-1 b-3 a g-1 |
      fis-4 e d c-1 b-3 a g4 |`,
    L: ly`
      g8-5 a b c d-1 e-3 fis g-1 | a-4 b c d-1 e-3 fis g4-1 | g8 fis e-3 d-1 c-4 b a g-1 |
      fis e-3 d-1 c b a g4 |`,
  },
  {
    id: "chum-ba", title: "Chùm ba và hợp âm rải", key: "C", time: "4/4", tempo: 60, chords: "C | F | G/B | C",
    R: ly`
      \t { c8-1 e-2 g-3 c-5 g e } c2 | \t { c8-1 f-2 a-3 c-5 a f } c2 | \t { b8-1 d-2 g-4 b-5 g d } b2 |
      \t { c8-1 e-2 g-3 c-5 g e } c2 |`,
    L: ly`
      c2 \t { c8-5 e-4 g-2 c-1 g e } | f,2-5 \t { f8-5 a-4 c-2 f-1 c a } | g2-5 \t { g8-5 b-4 d-2 g-1 d b } |
      c2-5 \t { c8 e g c g e } |`,
  },
  {
    id: "petzold", title: "Menuet giọng Sol trưởng, phần một", source: "Christian Petzold, BWV Anh. 114", key: "G", time: "3/4", tempo: 92, octaveR: 5, octaveL: 4,
    R: ly`
      d4-5 g,8-1 a-2 b-3 c-4 | d4-5 g,-1 g-1 | e'-3 c8-1 d e fis | g4-5 g,-1 g | c4-4 d8-5 c b a |
      b4-3 c8-4 b a g | fis4-2 g8-1 a b g | a2.-2 | d4-5 g,8-1 a b c | d4 g, g | e'4-3 c8-1 d e fis |
      g4-5 g,-1 g | c4-4 d8 c b a | b4-3 c8 b a g | a4-3 b8-4 a g-2 fis-1 | g2.-2 |`,
    L: ly`
      <g b d>2 a4 | b2. | c2. | b2. | a2. | g2. | d'4-1 b-2 g-4 | d'-1 d,8-5 c'-1 b a | b2 a4 | g b g | c2. |
      b4-2 c8-1 b a g | a2 fis4 | g2 b4-2 | c-1 d d,-5 | g2-2 g,4-5 |`,
  },
  {
    id: "clementi", title: "Sonatina op. 36 số 1, phần trình bày", source: "Muzio Clementi", key: "C", time: "2/2", tempo: 56, octaveR: 5,
    R: ly`
      c4-2 e8-4 c g4-1 g | c-2 e8 c g4-1 g'-5 | f8-4 e d c b-1 c-2 b c | d-4 c b a g4-1 r | c-2 e8 c g4 g |
      e'-1 g8-3 e c4-1 e8-3 c | d-4 b-2 c-3 a-1 b-3 g-1 a-3 fis-2 | g-1 a b c-1 d e fis g | a,4-1 a'-5 a a |
      b,8-1 c d-1 e fis g a b | c,4-1 c'-5 c c | d,8-1 g-2 b-4 d-5 c b a g-1 |
      fis-2 e-1 g-3 fis a-4 g fis-3 e-2 | e-3 d-2 c-1 b-3 d-5 c b a | g2-1 r |`,
    L: ly`
      c4 r r2 | c4 r r2 | c4 r c r | g r g'8-1 f e d | c4 r r2 | c'4 r r fis,-3 | g c, d d, | g r r2 |
      fis'8-3 d'-1 a-2 d fis, d' a d | g,4 r r2 | a8-3 d-1 c-2 d a d c d | b4 r r2 | c4 r c, r | d r d, r |
      g8-5 b d g-1 g,4 r |`,
  },
  {
    id: "elise", title: "Für Elise, phần mở đầu", source: "Beethoven, WoO 59", key: "Am", time: "3/8", tempo: 108, pickup: 0.5, absolute: true,
    R: ly`
      e''16-5 dis''-4 | e'' dis'' e'' b'-2 d''-4 c''-3 | a'8-1 r16 c'-1 e'-2 a'-5 | b'8-5 r16 e'-1 gis'-2 b'-4 |
      c''8-5 r16 e'-1 e''-5 dis''-4 | e'' dis'' e'' b' d'' c'' | a'8 r16 c' e' a' | b'8 r16 e' c''-4 b'-3 |
      a'8-2 r16 b'-1 c''-2 d''-3 | e''8.-4 g'16-1 f''-5 e''-4 | d''8.-3 f'16-1 e''-4 d''-3 |
      c''8.-3 e'16-1 d''-4 c''-3 | b'8-2 r16 e'-1 e''-5 r | r e''-1 e'''-5 r r dis'' |
      e'' r r dis''-4 e''-5 dis'' | e'' dis'' e'' b' d'' c'' | a'8 r16 c' e' a' | b'8 r16 e' gis' b' |
      c''8 r16 e' e'' dis'' | e'' dis'' e'' b' d'' c'' | a'8 r16 c' e' a' | b'8 r16 e' c'' b' | a'4 r8 |`,
    L: ly`
      r8 | R4. | a,16-5 e-2 a-1 r r8 | e,16-5 e-2 gis-1 r r8 | a,16 e a r r8 | R4. | a,16 e a r r8 |
      e,16 e gis r r8 | a,16 e a r r8 | c16-5 g-2 c'-1 r r8 | g,16-5 g-2 b-1 r r8 | a,16-5 e-2 a-1 r r8 |
      e,16-5 e-1 e'-1 r r \clef treble e'-2 | e''-1 r r dis'' e'' r | r dis'' e'' r r8 | R4. | \clef bass a,16 e a r r8 |
      e,16 e gis r r8 | a,16 e a r r8 | R4. | a,16 e a r r8 | e,16 e gis r r8 | a,16 e a8 r |`,
  },
  {
    id: "doc-1", title: "Đọc lần đầu 1", key: "C", time: "4/4", tempo: 66,
    R: ly`
      g'4 e f d | e2 c | d4 e f d | c1 |`,
    L: ly`
      c1 | c2 e | g1 | c, |`,
  },
  {
    id: "doc-2", title: "Đọc lần đầu 2", key: "C", time: "4/4", tempo: 66,
    R: ly`
      c4 e g e | f8 e d4 e2 | g4 f8 e d4 g | e1 |`,
    L: ly`
      <c e g>1 | <b d g>2 <c e g> | <b d g>1 | <c e g> |`,
  },
  {
    id: "doc-3", title: "Đọc lần đầu 3", key: "G", time: "3/4", tempo: 72,
    R: ly`
      d4 g b | a4. g8 fis4 | g4 b d | g,2. |`,
    L: ly`
      g2. | d' | <g, d'> | g |`,
  },
  {
    id: "doc-4", title: "Đọc lần đầu 4", key: "F", time: "4/4", tempo: 60,
    R: ly`
      a'8 bes c a bes4 g | a8 f g a f2 | c'4 a bes8 a g f | f1 |`,
    L: ly`
      f8 c' a c c, bes' g bes | f c' a c f, c' a c | f, c' a c c, bes' g bes | <f a c>1 |`,
  },
  {
    id: "doc-5", title: "Đọc lần đầu 5", key: "Am", time: "3/4", tempo: 72,
    R: ly`
      a'4. b8 c4 | b4. a8 gis4 | a8 c e d c b | a2. |`,
    L: ly`
      a4 e' a | e, b' e | a, e' a | a,2. |`,
  },
  {
    id: "jingle-bells", title: "Jingle Bells, điệp khúc", source: "James Pierpont, 1857", key: "C", time: "4/4", tempo: 92, absolute: true, chords: "C | C | C | C | F | C | G | G | C | C | C | C | F | C | G | C",
    R: ly`
      e'4-3 e'4-3 e'2-3 | e'4-3 e'4 e'2 | e'4-3 g'4 c'4 d'4 | e'1-3 | f'4-4 f'4 f'4 f'4 | f'4-4 e'4 e'4 e'4 |
      e'4-3 d'4 d'4 e'4 | d'2-2 g'2 | e'4-3 e'4 e'2 | e'4-3 e'4 e'2 | e'4-3 g'4 c'4 d'4 | e'1-3 |
      f'4-4 f'4 f'4 f'4 | f'4-4 e'4 e'4 e'4 | g'4-5 g'4 f'4 d'4 | c'1-1 |`,
    L: ly`
      <c-5 e-3 g-1>1 | <c-5 e-3 g-1>1 | <c-5 e-3 g-1>1 | <c-5 e-3 g-1>1 | <f,-5 a,-3 c-1>1 | <c-5 e-3 g-1>1 |
      <g,-5 b,-3 d-1>1 | <g,-5 b,-3 d-1>1 | <c-5 e-3 g-1>1 | <c-5 e-3 g-1>1 | <c-5 e-3 g-1>1 | <c-5 e-3 g-1>1 |
      <f,-5 a,-3 c-1>1 | <c-5 e-3 g-1>1 | <g,-5 b,-3 d-1>1 | <c-5 e-3 g-1>1 |`,
  },
  {
    id: "vong-dem-hat", title: "Vòng đệm hát: C G Am F và C G F C", key: "C", time: "4/4", tempo: 66, absolute: true, chords: "C G | Am F | C G | F C | Am G | F C | C G | F C",
    R: ly`
      <c'-1 e'-3 g'-5>4 q <g'-1 b'-3 d''-5>4 q | <a'-1 c''-3 e''-5>4 q <f'-1 a'-3 c''-5>4 q |
      <c'-1 e'-3 g'-5>4 q <g'-1 b'-3 d''-5>4 q | <f'-1 a'-3 c''-5>4 q <c'-1 e'-3 g'-5>4 q |
      <a'-1 c''-3 e''-5>4 q <g'-1 b'-3 d''-5>4 q | <f'-1 a'-3 c''-5>4 q <c'-1 e'-3 g'-5>4 q |
      <c'-1 e'-3 g'-5>4 q <g'-1 b'-3 d''-5>4 q | <f'-1 a'-3 c''-5>4 q <c'-1 e'-3 g'-5>4 q |`,
    L: ly`
      c2-1 g,2-4 | a,2-3 f,2-5 | c2-1 g,2-4 | f,2-5 c2-1 | a,2-3 g,2-4 | f,2-5 c2-1 | c2-1 g,2-4 | f,2-5 c2-1 |`,
  },
  // ---------- Nhánh Đệm hát: đổi giọng, nghe hợp âm ----------
  {
    id: "vong-giong-sol", title: "Vòng I V vi IV ở giọng Sol", key: "G", time: "4/4", tempo: 66, absolute: true, chords: "G D | Em C | G D | C G",
    R: ly`
      <b-1 d'-2 g'-5>4 q <a-1 d'-3 fis'-5>4 q | <b-1 e'-3 g'-5>4 q <c'-1 e'-3 g'-5>4 q |
      <b-1 d'-2 g'-5>4 q <a-1 d'-3 fis'-5>4 q | <c'-1 e'-3 g'-5>4 q <b-1 d'-2 g'-5>4 q |`,
    L: ly`
      g,2-5 d2-1 | e2-1 c2-3 | g,2-5 d2-1 | c2-2 g,2-5 |`,
  },
  {
    id: "vong-giong-fa", title: "Vòng I V vi IV ở giọng Fa", key: "F", time: "4/4", tempo: 66, absolute: true, chords: "F C | Dm Bb | F C | Bb F",
    R: ly`
      <c'-1 f'-3 a'-5>4 q <c'-1 e'-3 g'-5>4 q | <d'-1 f'-3 a'-5>4 q <d'-1 f'-2 bes'-5>4 q |
      <c'-1 f'-3 a'-5>4 q <c'-1 e'-3 g'-5>4 q | <d'-1 f'-2 bes'-5>4 q <c'-1 f'-3 a'-5>4 q |`,
    L: ly`
      f,2-5 c2-1 | d2-1 bes,2-3 | f,2-5 c2-1 | bes,2-2 f,2-5 |`,
  },
  {
    id: "gam-re", title: "Gam Rê trưởng, hai tay", key: "D", time: "4/4", tempo: 60,
    R: ly`
      d4-1 e-2 fis-3 g-1 | a-2 b-3 cis-4 d-5 | d cis b a | g-1 fis-3 e d |`,
    L: ly`
      d4-5 e-4 fis-3 g-2 | a-1 b-3 cis-2 d-1 | d cis b-3 a-1 | g fis e d |`,
  },
  {
    id: "vong-giong-re", title: "Vòng I V vi IV ở giọng Rê", key: "D", time: "4/4", tempo: 66, absolute: true, chords: "D A | Bm G | D A | G D",
    R: ly`
      <a-1 d'-3 fis'-5>4 q <a-1 cis'-3 e'-5>4 q | <b-1 d'-3 fis'-5>4 q <b-1 d'-2 g'-5>4 q |
      <a-1 d'-3 fis'-5>4 q <a-1 cis'-3 e'-5>4 q | <b-1 d'-2 g'-5>4 q <a-1 d'-3 fis'-5>4 q |`,
    L: ly`
      d2-1 a,2-4 | b,2-3 g,2-5 | d2-1 a,2-4 | g,2-5 d2-1 |`,
  },
  {
    id: "dem-amazing-sol", title: "Amazing Grace, phần đệm ở giọng Sol", source: "Giai điệu New Britain, 1829", key: "G", time: "3/4", tempo: 72, absolute: true,
    chords: "G | G | C | G | G | Em | D | D | G | G | C | G | G | D | G | G",
    R: ly`
      r4 <b-1 d'-2 g'-5> q | r <b d' g'> q | r <c'-1 e'-3 g'-5> q | r <b-1 d'-2 g'-5> q |
      r <b d' g'> q | r <b-1 e'-3 g'-5> q | r <a-1 d'-3 fis'-5> q | r <a d' fis'> q |
      r <b-1 d'-2 g'-5> q | r <b d' g'> q | r <c'-1 e'-3 g'-5> q | r <b-1 d'-2 g'-5> q |
      r <b d' g'> q | r <a-1 d'-3 fis'-5> q | r <b-1 d'-2 g'-5> q | <b d' g'>2. |`,
    L: ly`
      g,2.-5 | g, | c-2 | g,-5 | g, | e-1 | d-1 | d | g,-5 | g, | c-2 | g,-5 | g, | d-1 | g,-5 | g, |`,
  },
  {
    id: "dem-amazing-re", title: "Amazing Grace, phần đệm ở giọng Rê", source: "Giai điệu New Britain, 1829", key: "D", time: "3/4", tempo: 72, absolute: true,
    chords: "D | D | G | D | D | Bm | A | A | D | D | G | D | D | A | D | D",
    R: ly`
      r4 <a-1 d'-3 fis'-5> q | r <a d' fis'> q | r <b-1 d'-2 g'-5> q | r <a-1 d'-3 fis'-5> q |
      r <a d' fis'> q | r <b-1 d'-3 fis'-5> q | r <a-1 cis'-3 e'-5> q | r <a cis' e'> q |
      r <a-1 d'-3 fis'-5> q | r <a d' fis'> q | r <b-1 d'-2 g'-5> q | r <a-1 d'-3 fis'-5> q |
      r <a d' fis'> q | r <a-1 cis'-3 e'-5> q | r <a-1 d'-3 fis'-5> q | <a d' fis'>2. |`,
    L: ly`
      d2.-1 | d | g,-5 | d-1 | d | b,-3 | a,-4 | a, | d-1 | d | g,-5 | d-1 | d | a,-4 | d-1 | d |`,
  },
  {
    id: "truong-thu", title: "Trưởng rồi thứ, đổi một nốt giữa", key: "C", time: "4/4", tempo: 60, absolute: true, chords: "C Cm | F Fm | G Gm | C",
    R: ly`
      <c'-1 e'-3 g'-5>2 <c' es' g'> | <f'-1 a'-3 c''-5>2 <f' as' c''> | <g'-1 b'-3 d''-5>2 <g' bes' d''> | <c' e' g'>1 |`,
  },
  {
    id: "bon-vong", title: "Bốn vòng hợp âm hay gặp", key: "C", time: "4/4", tempo: 66, absolute: true,
    chords: "C G | Am F | C Am | F G | Am F | C G | C F | G C",
    R: ly`
      <c'-1 e'-3 g'-5>2 <b-1 d'-2 g'-5> | <c'-1 e'-2 a'-5> <c'-1 f'-3 a'-5> | <c'-1 e'-3 g'-5> <c'-1 e'-2 a'-5> | <c'-1 f'-3 a'-5> <b-1 d'-2 g'-5> |
      <c'-1 e'-2 a'-5> <c'-1 f'-3 a'-5> | <c'-1 e'-3 g'-5> <b-1 d'-2 g'-5> | <c'-1 e'-3 g'-5> <c'-1 f'-3 a'-5> | <b-1 d'-2 g'-5> <c'-1 e'-3 g'-5> |`,
    L: ly`
      c2-1 g,-4 | a,-3 f,-5 | c-1 a,-3 | f,-5 g,-4 | a,-3 f,-5 | c-1 g,-4 | c-1 f,-5 | g,-4 c-1 |`,
  },
  // ---------- Nhánh Cổ điển: luyện ngón và thêm tác phẩm ----------
  {
    id: "ngon-1", title: "Luyện ngón 1: năm ngón đều", key: "C", time: "4/4", tempo: 72,
    R: ly`
      c8-1 d-2 e-3 f-4 g-5 f e d | d-1 e f g a-5 g f e | e-1 f g a b-5 a g f | f-1 g a b c-5 b a g |
      g-1 a b c d-5 c b a | f-1 g a b c-5 b a g | d-1 e f g a-5 g f e | c1-1 |`,
    L: ly`
      c8-5 d-4 e-3 f-2 g-1 f e d | d-5 e f g a-1 g f e | e-5 f g a b-1 a g f | f-5 g a b c-1 b a g |
      g-5 a b c d-1 c b a | f-5 g a b c-1 b a g | d-5 e f g a-1 g f e | c1-5 |`,
  },
  {
    id: "ngon-2", title: "Luyện ngón 2: ngón 3, 4, 5", key: "C", time: "4/4", tempo: 66,
    R: ly`
      g'8-5 f-4 e-3 f g f e f | a-5 g-4 f-3 g a g f g | b-5 a-4 g-3 a b a g a | c-5 b-4 a-3 b c2-5 |`,
    L: ly`
      c8-5 d-4 e-3 d c d e d | d-5 e-4 f-3 e d e f e | e-5 f-4 g-3 f e f g f | f-5 g-4 a-3 g c,2-5 |`,
  },
  {
    id: "ngon-3", title: "Luyện ngón 3: quãng ba rời", key: "C", time: "4/4", tempo: 66,
    R: ly`
      c8-1 e-3 d-2 f-4 e-3 g-5 f-4 d-2 | d-1 f-3 e-2 g-4 f-3 a-5 g-4 e-2 | e-1 g-3 f-2 a-4 g-3 b-5 a-4 f-2 | c'1-5 |`,
    L: ly`
      c8-5 e-3 d-4 f-2 e-3 g-1 f-2 d-4 | d-5 f-3 e-4 g-2 f-3 a-1 g-2 e-4 | e-5 g-3 f-4 a-2 g-3 b-1 a-2 f-4 | c'1-1 |`,
  },
  {
    id: "rai-quang-tam", title: "Hợp âm rải một quãng tám", key: "C", time: "4/4", tempo: 60, chords: "C | F | G | C",
    R: ly`
      c8-1 e-2 g-3 c-5 g e c4 | f8-1 a-2 c-3 f-5 c a f4 | g8-1 b-2 d-3 g-5 d b g4 | c,8-1 e-2 g-3 c-5 g e c4 |`,
    L: ly`
      c8-5 e-4 g-2 c-1 g e c4 | f8-5 a-4 c-2 f-1 c a f4 | g8-5 b-4 d-2 g-1 d b g4 | c,8-5 e-4 g-2 c-1 g e c4 |`,
  },
  {
    id: "gam-nua-cung", title: "Gam nửa cung, một quãng tám", key: "C", time: "4/4", tempo: 56,
    R: ly`
      c8-1 cis-3 d-1 dis-3 e-1 f-2 fis-3 g-1 | gis-3 a-1 ais-3 b-1 c2-2 | c8-2 b-1 bes-3 a-1 as-3 g-1 ges-3 f-2 | e-1 es-3 d-1 des-3 c2-1 |`,
    L: ly`
      c8-1 cis-3 d-1 dis-3 e-2 f-1 fis-3 g-1 | gis-3 a-1 ais-3 b-2 c2-1 | c8-1 b-2 bes-3 a-1 as-3 g-1 ges-3 f-1 | e-2 es-3 d-1 des-3 c2-1 |`,
  },
  {
    // Đối chiếu với bản LilyPond của Mutopia (id 647, theo bản in Peters); không chơi lặp lại
    id: "schumann-melodie", title: "Melodie", source: "Robert Schumann, op. 68 số 1", key: "C", time: "4/4", tempo: 88, octaveR: 5, octaveL: 4,
    R: ly`
      e4-5 d c b | a8-1 c-3 b-2 d-4 c4-3 g-1 | g'-5 f e c | b-1 <fis-2 a-3> g-1 r |
      d'-3 c b r | f'-3 e d r | a'-5 g f e | d8-1 f-3 e-2 g-5 <a,-1 f'-5>~ <c-2 f>~ <b-1 f'> d-3 | <c-2 e-4>4 d c b |
      a8-1 c-3 b-2 d-4 c4-3 g-1 | a'-5 g-4 <b,-1 f'-4> <c-2 e-5> | d8-3 f-5 b,-1 d-3 c4-2 r |
      d-3 c b r | f'-3 e d r | a'-5 g f e | d8-1 f-3 e-2 g-5 <a,-1 f'-5>~ <c-2 f>~ <b-1 f'> d-3 | <c-2 e-4>4 d c b |
      a8-1 c-3 b-2 d-4 c4-3 g-1 | a'-5 g-4 <b,-1 f'-4> <c-2 e-5> | d8-3 f-5 b,-1 d-3 c4-2 r |`,
    L: ly`
      \clef treble c8-5 g'-1 f-2 g e-3 g c,-5 e-3 | f-2 d g-1 f e f e d | e-3 g-1 d g c, g' e g | d g c, d b-5 d g,4 |
      f'8-2 g-1 e g d g fis g | d-4 g c,-5 g' b,-5 g' fis g | f-2 g e g d g c, g' | b,-5 g' c,-4 cis-3 d4 g | c,8-5 g'-1 f g e g c, e |
      f-2 d g f e f e c-5 | f-4 c'-1 e,-4 c' d,-5 g-2 c, g' | f a g f e g c, e |
      f-2 g e g d g fis g | d-4 g c,-5 g' b,-5 g' fis g | f-2 g e g d g c, g' | b,-5 g' c,-4 cis-3 d4 g | c,8-5 g'-1 f g e g c, e |
      f-2 d g f e f e c-5 | f-4 c'-1 e,-4 c' d,-5 g-2 c, g' | f a g f e g c,4-5 |`,
  },
  {
    id: "gam-sol-thu", title: "Gam Sol thứ hòa âm", key: "Gm", time: "4/4", tempo: 60,
    R: ly`
      g'4-1 a-2 bes-3 c-1 | d-2 es-3 fis-4 g-5 | g fis es d | c-1 bes-3 a g |`,
    L: ly`
      g'4-5 a-4 bes-3 c-2 | d-1 es-3 fis-2 g-1 | g fis es-3 d-1 | c bes a g |`,
  },
  {
    // Đối chiếu với bản khắc của Mutopia (id 76, theo Bach-Gesellschaft); bỏ dấu láy và dấu lặp
    id: "petzold-sol-thu", title: "Menuet giọng Sol thứ", source: "Christian Petzold, BWV Anh. 115", key: "Gm", time: "3/4", tempo: 92, octaveR: 5,
    R: ly`
      bes'4-5 a g | a-4 d,-1 d | g-5 g,8-1 a-2 bes-3 c-4 | d2.-5 | es4-4 f8-5 es d c-2 | d4-4 es8-5 d c bes-2 |
      c4-3 d8-4 c bes-2 c-3 | a2.-1 | bes'4-5 a g | a-4 d,-1 d | g-5 g,8-1 a-2 bes-3 c-4 | d2.-5 |
      f4-4 g8-5 f es d-2 | es4-4 f8-5 es d c-2 | d4-3 g-5 c,-2 | <d,-1 f-2 bes-5>2. | d'4-3 bes8-1 c-2 d-3 e-4 | f4-5 g-1 a-2 |
      bes-3 g8-1 a-2 bes-3 g-1 | a4-3 g8-2 a-3 f4-1 | f,8-1 g-2 a-3 bes-1 c-2 d-3 | es4-4 d c | f-5 bes,-2 a-1 | bes2.-2 |
      g4-1 d'8-4 c-3 d4-4 | g,-1 es'8-5 d es4 | g,8-1 d'-5 fis,-1 c'-4 g-1 bes-3 | a2-2 r4 | d,8-1 e-2 fis-3 g-1 a-2 bes-3 |
      c4-5 bes a | bes8-3 c16-4 d-5 g,4-2 fis-1 | <bes,-1 d-2 g-5>2. |`,
    L: ly`
      g'2.-1 | f-2 | es-4 | d4-5 d'8-1 c-2 bes-3 a-4 | <g-5 bes-3>2 a4-4 | bes2-2 g4-4 | a-2 fis-4 g-3 | d-5 d'8-1 c-2 bes-3 a-4 |
      g2.-1 | f-2 | es-4 | d4-5 d'8-1 c-2 b-3 a-4 | <b-3 d-1>2 g4-5 | c-1 a-3 f-5 | bes-1 es,-4 <f-3 a-1> | bes-1 bes,2-5 |
      bes'2.-1 | a4-1 g f | g-1 e-3 c-5 | f2-2 r4 | a4-1 g f | g-1 f es | d-4 es f-2 | bes,-5 d'-1 c-2 |
      <b-3 d-1>2. | c-2 | bes4-1 a g | d'-1 a8-1 g-2 fis-3 e-4 | d2-5 r4 | es4-1 d c | bes-4 c d-2 | g-1 g,2-5 |`,
  },
  {
    // Đối chiếu với bản LilyPond của Mutopia (id 79, theo Bach-Gesellschaft); viết liền phần quay lại đầu
    id: "musette", title: "Musette", source: "Sổ nhạc Anna Magdalena Bach, BWV Anh. 126", key: "D", time: "2/4", tempo: 76, octaveR: 5, octaveL: 2,
    R: ly`
      a'4-5 g16-4 fis e d | a'4-5 g16 fis e d | fis,16-1 g a8-3 g fis | e-2 a-5 fis-3 d-1 | a''4-5 g16-4 fis e d | a'4-5 g16 fis e d |
      fis,16-1 g a8-3 g fis | e-2 a-5 d,4-1 | cis'16-1 d e8-3 cis16 d e8 | a-5 e-2 e4 | a8-5 e a e | d16-4 cis b a b8-3 e,-1 |
      e'-5 dis-4 e,-1 d'-4~ | d cis-3 a'-5 gis | e-4 dis e,-1 d'-4~ | d cis-3 a'-5 gis | e16-4 dis cis dis e dis cis dis | e8-5 gis,-1 a-2 d-5 |
      cis16-3 d e8-5 a,-2 d,-1 | cis16-1 d e8-3 a,4-1 | a''4-5 g16-4 fis e d | a'4-5 g16 fis e d | fis,16-1 g a8-3 g fis | e-2 a-5 fis-3 d-1 |
      a''4-5 g16-4 fis e d | a'4-5 g16 fis e d | fis,16-1 g a8-3 g fis | e-2 a-5 d,4-1 |`,
    L: ly`
      d8-5 d'-1 d, d' | d, d' d, d' | fis16-3 g a8-1 g fis | e-4 a-1 fis-3 d-5 | d,-5 d'-1 d, d' | d, d' d, d' |
      fis16-3 g a8-1 g fis | e-4 a-1 d,4-5 | a8-5 a'-1 a, a' | a, a' a, a' | a, a' a, a' | a, a' e,-5 e'-1 |
      e, e' e, e' | e, e' e, e' | e, e' e, e' | e, e' e, e' | e, e' e, e' | e,-5 d'-1 cis-2 d-1 |
      e4-1 a,8-5 d-2 | cis16-3 d e8-1 a,4-5 | d,8-5 d'-1 d, d' | d, d' d, d' | fis16-3 g a8-1 g fis | e-4 a-1 fis-3 d-5 |
      d,-5 d'-1 d, d' | d, d' d, d' | fis16-3 g a8-1 g fis | e-4 a-1 d,4-5 |`,
  },
  {
    id: "chay-nam-not", title: "Chạy năm nốt rồi nhấc", key: "Am", time: "2/4", tempo: 60, octaveL: 4,
    R: ly`
      a'16-1 b c b a8-1-. r | a16-1 b c d e8-5-. r | R2 | R2 | d16-1 e f g a8-5-. r | a,16-1 b c d e8-5-. r | e,16-5 d c b a8-1-. r | <c e a>2 |`,
    L: ly`
      <a c e>4-. q-. | q-. q-. | a16-5 b c d e8-1-. r | gis,16-3 a b a gis8-3-. r | <a d f>4-. q-. | <a c e>4-. q-. | e16-1 d c b a8-5-. r | <a e'>2 |`,
  },
  {
    // Đối chiếu với bản khắc của Mutopia (id 203, theo bản in Litolff); đi thẳng khung 2, không chơi lặp lại
    id: "arabesque", title: "Arabesque", source: "Friedrich Burgmüller, op. 100 số 2", key: "Am", time: "2/4", tempo: 76, octaveL: 4,
    R: ly`
      R2 | R2 | a'16-1 b c b a8-1-. r | a16-1 b c d e8-5-. r | d16-1 e f g a8-5-. r | a16-1 b c d e8-5-. r | r8 e,-3-. e-3 f-4 |
      d-2-. r d4-2~ | d8 g-5 d-2 e-3 | c4-1 c'8-5-. r | e,4.-5 b8-2 | c4.-3 a8-1 | e'4.-5 b8-2 | c4.-3 a8-1 |
      a'4.-5 e8-2 | f4.-3 e8-2 | d8-4 c-3 b-2 a-1 | gis4-1 e'-5 | a,16-1 b c b a8-1-. r | a16-1 b c d e8-5-. r |
      d16-1 e f g a8-5-. r | a16-1 b c d e8-5-. r | r8 b,-2-. b-2 c-3 | a4-1 e'-5~ | e8 b-2-. b-2 c-3 |
      a16-1 b c b a8-1-. r | d16-1 e f g a8-5-. r | a16-1 b c b a8-1-. r | d16-1 e f g a8-5-. r | e,,16-5 d c b a8-1-. r | <c'-1 a'-5>2 |`,
    L: ly`
      <a-5 c-3 e-1>4-. q-. | q-. q-. | <a c e>4 q | q q | <a-5 d-2 f-1>4 q | <a-5 c-3 e-1>4 q | <g-5 c-3 e-1>4 q |
      <g-5 b-3 f'-1>4 q | q q | <c-3 e-1>4. r8 | gis16-3 a b a gis8-3-. r | a16-5 b c d e8-1-. r | gis,16-3 a b a gis8-3-. r | a16-5 b c d e8-1-. r |
      cis16-3 d e d cis8-3-. r | \clef treble d16-5 e f g a8-1-. g-2 | f8-1 e-2 d-3 dis-4 | e-1 d-2 c-3 b-4 | \clef bass <a-5 c-3 e-1>4 q | q q |
      <a-5 d-2 f-1>4 q | <a-5 c-3 e-1>4 q | <a-5 d-2 e-1>4 q | <a-5 c-3 e-1>4 q | <a-5 d-2 e-1>4 q |
      <a-5 c-3 e-1>4 q | <a-5 d-2 f-1>4 q | <a-5 c-3 e-1>4 q | <a-5 d-2 f-1>4 q | e16-1 d c b a8-5-. r | <a'-5 e'-1>2 |`,
  },
  ...TRUNG_CAP,
  ...CAO_CAP,
];

export const pieceById = (id) => PIECES.find((p) => p.id === id);
