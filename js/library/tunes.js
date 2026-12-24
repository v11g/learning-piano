/**
 * Giai điệu thuộc phạm vi công cộng: dân ca và nhạc của tác giả đã mất từ lâu. Nguồn nốt và lý do được dùng: docs/nguon-giai-dieu.md.
 * Chỉ có nốt, không có lời. Hợp âm và phần hai tay do ứng dụng soạn (tune.js). cut: số ô đầu dùng cho mức 1.
 */
const ly = String.raw;

export const TUNES = [
  {
    id: "beo-dat-may-troi", title: "Bèo dạt mây trôi", source: "Dân ca", country: "viet", kind: "dan-ca", key: "A", meter: "2/4", tempo: 60, pickup: 1,
    chords: "A | A | A | F#m | A | E | A | A | F#m | A | E | D | A | F#m | A | A | E | A",
    melody: ly`
      a'4 | a'4 e''8 cis''16 d'' | e''4 fis''8 e'' | e''4 cis'' | 
      cis''4 cis''16 b' cis'' e'' | a'4 a'16 cis'' b' a' | e'2 | e''8 a'' cis'' d'' | 
      e''4 cis'' | cis''4 cis''16 b' cis'' e'' | a'4 a'16 cis'' b' a' | e'2 | 
      fis'8 a' a' b'16 cis'' | cis''4. b'8 | cis''4 cis''8 b' | a'8. b'16 cis'' b' cis'' e'' | 
      a'8 e'4 a'8 | e'8 a' b' cis''16 b' | a'2 |`,
  },
  {
    id: "trong-com", title: "Trống cơm", source: "Dân ca quan họ Bắc Ninh", country: "viet", kind: "dan-ca", key: "C", meter: "2/4", tempo: 88, pickup: 0.5,
    chords: "C | C | C | C | C | C | C | C | C | G | Am | C | G | C | C | C | C | C | G | C | C | C | F | G | C | C | C | C",
    melody: ly`
      g'8 | g'8 c'' c'' c'' | g'8. g'16 g'8 c'' | c''8 c''16 c'' g'8 g'16 f' | 
      g'8 c''16 c'' g'8 g'16 f' | g'4. c''8 | c''8. d''16 c''8 d'' | e''4. c''8 | 
      c''8. d''16 c''8 d'' | e''8 e''16 e'' g'8 a' | g'8 a' g'16 a' g' a' | c''8 c''16 c'' a' g' a' c'' | 
      g'8 g'16 a' c''8 a' | g'4. g'16 g' | c''8 c''16 c'' g' a' g' a' | c''4. g'16 g' | 
      c''8 c''16 c'' g' a' g' a' | c''4. c''8 | c''8. d''16 c''8 c''16 d'' | g'4 g''8. a''16 | 
      g''8 g'' g'' e''16 d'' | e''4. e''16 d'' | e''8 g'' g'' e''16 d'' | c''8 a' c'' a' | 
      g'4. g''8 | e''8. g''16 e''8 d'' | c''4. g'8 | e'8. g'16 e'8 d' | 
      c'2 |`,
  },
  {
    id: "ly-ngua-o", title: "Lý ngựa ô", source: "Dân ca Nam Bộ", country: "viet", kind: "dan-ca", key: "C", meter: "2/4", tempo: 92, pickup: 1,
    chords: "Am | Dm | Dm | G | Am | Dm | G | C | C | G | C | Dm | G | Am | Am | Dm | G | Am | G | G | Am | C | G | Am | F | Dm | Dm | Dm | F | C | G | Am | F | Dm | Dm | Dm | F | G",
    melody: ly`
      g''8 e'' | a'8 c'' a' c'' | d''4. d''8 | d''4 d'' | 
      d''4 g''8 e'' | a'8 c'' a' c'' | d''4. a'16 c'' | d''4 e'' | 
      g''4. e''8 | g''8 e'' a' c'' | d''2 | e''8 d'' c'' e'' | 
      d''4. d''8 | d''4 g'' | a'4. g'8 | a'4 c'' | 
      d''4. d''8 | d''4 g'' | a'4. c''8 | d''8 c'' g'4 | 
      g''4 g''8 d''~ | d'' c'' a' c'' | g'4. a'8 | g'4 d' | 
      a'4 d''8 c''~ | c'' a'4 g'8 | d'4 d'8 a'~ | a' g' d'4~ | 
      d'4 a'8 g' | f' g' c'4 | g'4. a'8 | g'4 d' | 
      a'4 d''8 c''~ | c'' a'4 g'8 | d'4 d'8 a'~ | a' g' d'4~ | 
      d'4 a'8 g' | f' g' c'4 | g'2 |`,
  },
  {
    id: "qua-cau-gio-bay", title: "Qua cầu gió bay", source: "Dân ca quan họ Bắc Ninh", country: "viet", kind: "dan-ca", key: "Am", meter: "2/4", tempo: 66, pickup: 1,
    chords: "Dm | Am | Dm | Am | Am | Dm | G | Am | G | Am | Dm | Dm | Am | Dm | Am | Am",
    melody: ly`
      d''4 | d''4 c''8 d'' | e''8 d'' c'' e'' | d''8 c'' a' g' | 
      a'4. c''8 | a'4 c''16 e'' d'' c'' | f'8 a' d''16 c'' d'' e'' | d''4. g'8 | 
      a'8 c'' a' g' | d'4. g'8 | a'8 c'' a' g' | d'4. d'8 | 
      d'8 d' a'16 g' a' c'' | a'4. d'8 | d'8 d' a'16 g' a' c'' | a'2~ | 
      a'4 r |`,
  },
  {
    id: "co-la", title: "Cò lả", source: "Dân ca đồng bằng Bắc Bộ", country: "viet", kind: "dan-ca", key: "F", meter: "2/4", tempo: 66, pickup: 0.5,
    chords: "C | C | C | F | F | F | F | F | F | F | F | C | F | F | F | F",
    melody: ly`
      c''8 | g'4 g'8 c'' | g'8 c''16 d'' c''4 | g'8 c'' c'' a'16 g' | 
      a'4. a'16 g' | f'4 f'8 c' | c'8 f'16 g' c''8 a' | a'8. g'16 a' g' a' c'' | 
      f'4 f'8 g'16 c'' | a'8. g'16 a'8 g'16 c'' | f'4 g'8 f' | f'8 g'16 a' g'8 f' | 
      g'4 c'8 f'16 g' | a'4 g'16 c'' a' g' | f'4 c'8 f'16 g' | a'4 g'16 c'' a' g' | 
      f'2 |`,
  },
  {
    id: "ly-cay-da", title: "Lý cây đa", source: "Dân ca quan họ Bắc Ninh", country: "viet", kind: "dan-ca", key: "C", meter: "2/4", tempo: 84, pickup: 1,
    chords: "G | C | C | C | C | C | C | C | C | Dm | G | C | C | C | F | C | G | C | C | G",
    melody: ly`
      c''4 | d''4 d''8 c''16 d'' | e''4 d''8 c''16 d'' | e''8 e''16 d'' c''8 d'' | 
      c''8 c'' d'' c''16 d'' | e''8 e''16 d'' c''8 d'' | c''8 c'' d'' c''16 d'' | e''8 e''16 d'' c''8 d'' | 
      c''2~ | c''4 c''8 e'' | d''8. d''16 c''8 e'' | d''8 c'' g' g' | 
      r8 c'' c'' g' | g'4. c''8 | g'8. c''16 a'8 g' | f'8 f' a' g'16 a' | 
      c''8 c''16 a' g'8 a' | g'8 g' a' g'16 a' | c''8 c''16 a' g'8 a' | g'2~ | 
      g'4 r |`,
  },
  {
    id: "cay-truc-xinh", title: "Cây trúc xinh", source: "Dân ca quan họ Bắc Ninh", country: "viet", kind: "dan-ca", key: "Dm", meter: "2/4", tempo: 66,
    chords: "Dm | Dm | Dm | Dm | Dm | Dm | Dm | Dm | Dm | Dm | Dm | Dm | Gm | Dm | Dm | Dm | Gm | Dm",
    melody: ly`
      d''4. g''16 f'' | d''4. d''16 c'' | a'8 a'16 c'' d''8 d''16 c'' | a'2 | 
      d''4. f''16 d'' | a'8 c'' d'' c'' | d''2~ | d''8 r a' c'' | 
      d''4. d''16 c'' | a'8 a' a' b'16 a' | d''4 d''8 b'16 a' | d'4 a'8 g'16 a' | 
      d''4 b'16 a' g'8 | a'2 | d''4 d''8 b'16 a' | d'4 a'8 g'16 a' | 
      d''4 b'16 a' g'8 | a'2 |`,
  },
  {
    id: "bac-kim-thang", title: "Bắc kim thang", source: "Đồng dao Nam Bộ", country: "viet", kind: "dan-ca", key: "G", meter: "2/4", tempo: 96,
    chords: "G | G | G | Em | C | D | G | Em | G | D | G | G | G | G | Em | Am | Am | D | Em | D | G | Em | G | G | G",
    melody: ly`
      b'4 a' | g'4. d'8 | g'4 a'8 g' | e'2 | 
      e'4 g' | d'4. d'8 | d'4 g' | e'2 | 
      b'4 b' | d'4. e'8 | d'4 e' | b'2 | 
      b'4 b' | b'4. b'8 | e'4 e'8 g' | a'2 | 
      a'4 a' | a'4. b'8 | b'4 e'8 g' | d'2 | 
      g'4 d' | e'4 e'8 g' | d'4 b' | g'4 d' | 
      g'4 r |`,
  },
  {
    id: "mo-li-hua", title: "茉莉花", country: "hoa", kind: "dan-ca", key: "C", meter: "4/4", also: "Mạt lị hoa, Mo Li Hua, Hoa nhài", source: "Dân ca Trung Quốc, thế kỷ 18", tempo: 84, film: "The Good Earth (1937)",
    chords: "C | C | C | C | C | F C | C G | C | C G | C | G Am | C F | G Am | C",
    melody: ly`
      e'4 e'8 g'8 a'8 c''8 c''8 a'8 | g'4 g'8 a'8 g'2 | e'4 e'8 g'8 a'8 c''8 c''8 a'8 | g'4 g'8 a'8 g'2 | 
      g'4 g'4 g'4 e'8 g'8 | a'4 a'4 g'2 | e'4 d'8 e'8 g'4 e'8 d'8 | c'4 c'8 d'8 c'2 | 
      e'8 d'8 c'8 e'8 d'4. e'8 | g'4 a'8 c''8 g'2 | d'4 e'8 g'8 d'8 e'8 c'8 a8 | g2 a4 c'4 | 
      d'4. e'8 c'8 d'8 c'8 a8 | g2. r4 |`,
  },
  {
    id: "arirang", title: "아리랑", also: "Arirang", source: "Dân ca Hàn Quốc", country: "han", kind: "dan-ca", key: "G", meter: "3/4", tempo: 88,
    chords: "G | G | G | D | G | Em | C | G | Bm | G | G | D | G | Em | C | G",
    melody: ly`
      d'4. e'8 d'8 e'8 | g'4. a'8 g'8 a'8 | b'4 \t { a'8 b'8 a'8 } g'8 e'8 | d'4. e'8 d'8 e'8 | 
      g'4. a'8 g'8 a'8 | b'8 a'8 g'8 e'8 d'8 e'8 | g'4. a'8 g'4 | g'2. | 
      d''2 d''4 | d''4 b'4 a'4 | b'4 \t { a'8 b'8 a'8 } g'8 e'8 | d'4. e'8 d'8 e'8 | 
      g'4. a'8 g'8 a'8 | b'8 a'8 g'8 e'8 d'8 e'8 | g'4. a'8 g'4 | g'2. |`,
  },
  {
    id: "doraji", title: "도라지 타령", also: "Doraji Taryeong, Toraji", source: "Dân ca Hàn Quốc", country: "han", kind: "dan-ca", key: "G", meter: "3/4", tempo: 104,
    chords: "G | G | G | G | Em | G | C | G | G | G | G | G | Em | G | C | G | C | C | G | G",
    melody: ly`
      b'4 b' b' | b'4. a'8 g'4 | d''2 e''8 d'' | b'4. a'8 g'4 | 
      a'8 b' b'2 | a'8 b' a' g' e' d' | e'4 g'4. e'8 | d'2. | 
      b'4 b'2 | b'4 b' a'8 b' | d''2 e''8 d'' | b'4. a'8 g'4 | 
      a'8 b' b' b' b'4 | a'8 b' a' g' e' d' | e'4 g'4. e'8 | d'2. | 
      e'8 d' e' g' e' d' | e'8 d' e' g' e' d' | g'4 g'4. a'8 | g'2. |`,
  },
  {
    id: "sakura", title: "さくらさくら", also: "Sakura Sakura, Hoa anh đào", source: "Dân ca Nhật Bản, thời Edo", country: "nhat", kind: "dan-ca", key: "Am", meter: "4/4", tempo: 80,
    chords: "Am E | Am E | Am | Am Dm | Am | Am E | Am | Am Dm | Am | Am E | Am E | Am E | Am Dm | E",
    melody: ly`
      a'4 a' b'2 | a'4 a' b'2 | a'4 b' c'' b' | a'4 b'8 a' f'2 | 
      e'4 c' e' f' | e'4 e'8 c' b2 | a'4 b' c'' b' | a'4 b'8 a' f'2 | 
      e'4 c' e' f' | e'4 e'8 c' b2 | a'4 a' b'2 | a'4 a' b'2 | 
      e'4 f' b'8 a' f'4 | e'2. r4 |`,
  },
  {
    id: "kojo-no-tsuki", title: "荒城の月", country: "nhat", kind: "dan-ca", key: "Bm", meter: "4/4", also: "Kōjō no Tsuki, Trăng trên thành cổ", source: "瀧廉太郎 (Rentarō Taki), 1901", tempo: 52, film: "La La Land (qua bản jazz của Thelonious Monk)",
    chords: "Bm | Em F# | Bm | Em:1 F#7:1 Bm:2 | Bm:2 Em:1 Bm:1 | Em F# | Bm | Em:1 F#7:1 Bm:2",
    melody: ly`
      fis'8 fis'8 b'8 cis''8 d''8 cis''8 b'4 | g'8 g'8 fis'8 eis'8 fis'4 r4 | fis'8 fis'8 b'8 cis''8 d''8 cis''8 b'4 | g'8 e'8 fis'8. fis'16 b4 r4 | 
      d'8 d'8 cis'8 b8 g'8. g'16 fis'4 | e'8 fis'8 g'8. g'16 fis'4 r4 | fis'8 fis'8 b'8 cis''8 d''8 cis''8 b'4 | g'8 e'8 fis'8. fis'16 b4 r4 |`,
  },
  {
    id: "furusato", title: "故郷", country: "nhat", kind: "dan-ca", key: "G", meter: "3/4", also: "Furusato, Quê cũ", source: "岡野貞一 (Teiichi Okano), 1914", tempo: 84,
    chords: "G | D | G | G | C | G | D | G | D | G | C | G | G | G | D | G",
    melody: ly`
      g'4 g'4 g'4 | a'4. b'8 a'4 | b'4 b'4 c''4 | d''2. | 
      c''4 d''4 e''4 | b'4. c''8 b'4 | a'4 a'4 fis'4 | g'2. | 
      a'8 g'8 a'4 d'4 | g'8 a'8 b'4 b'4 | c''8 b'8 c''4. e''8 | d''8 c''8 b'2 | 
      d''4 d''4 d''4 | g'4. a'8 b'4 | c''4 c''4 a'4 | g'2. |`,
  },
  {
    id: "londonderry-air", title: "Danny Boy", country: "au-my", kind: "dan-ca", key: "C", meter: "4/4", pickup: 1.5, also: "Londonderry Air", source: "Dân ca Ireland, in năm 1855", tempo: 66,
    chords: "C | F | C Am | D7 G7 | C C7 | F G7 | C G7 | C G7 | C F | C G7 | C F | D7 G7 | C F | C F | C G7 | C",
    melody: ly`
      b8 c'8 d'8 | e'4. d'8 e'8 a'8 g'8 e'8 | d'8 c'8 a4 r8 c'8 e'8 f'8 | g'4. a'8 g'8 e'8 c'8 e'8 | 
      d'2 r8 b8 c'8 d'8 | e'4. d'8 e'8 a'8 g'8 e'8 | d'8 c'8 a4 r8 b8 c'8 d'8 | e'4. f'8 e'8 d'8 c'8 d'8 | 
      c'2 r8 g'8 a'8 b'8 | c''4. b'8 b'8 a'8 g'8 a'8 | g'8 e'8 c'4 r8 g'8 a'8 b'8 | c''4. b'8 b'8 a'8 g'8 e'8 | 
      d'2 r8 g'8 g'8 g'8 | e''4. d''8 d''8 c''8 a'8 c''8 | g'8 e'8 c'4 r8 b8 c'8 d'8 | e'8 a'8 g'8 e'8 d'8 c'8 a8 b8 | 
      c'2 r8 r4. |`,
  },
  {
    id: "scarborough-fair", title: "Scarborough Fair", country: "au-my", kind: "dan-ca", key: "Em", meter: "3/4", source: "Dân ca Anh", tempo: 100, film: "The Graduate",
    chords: "Em | Em | D | Em | Em | G | G:1 A:2 | Em | Em | Em | G | G | D | D | Em | D | D | Em | Em",
    melody: ly`
      e'2 e'4 | b'2 b'4 | fis'4. g'8 fis'4 | e'2.~ | 
      e'4 b'4 d''4 | e''2 d''4 | b'4 cis''4 a'4 | b'2.~ | 
      b'2 e''4 | e''2 e''4 | d''2 b'4 | b'4 a'4 g'4 | 
      fis'4 d'2~ | d'2. | e'2 b'4 | a'2 g'4 | 
      fis'4 e'4 d'4 | e'2.~ | e'2. |`,
  },
  {
    id: "pachelbel-canon", title: "Canon in D", country: "au-my", kind: "co-dien", key: "D", meter: "4/4", also: "Canon giọng Rê trưởng", source: "Johann Pachelbel, bè violin 1, ô 3 tới 14", tempo: 60, film: "Ordinary People", cut: 8,
    chords: "D A Bm F#m | G D G A | D A Bm F#m | G D G A | D A Bm F#m | G D G A | D A Bm F#m | G D G A | D A Bm F#m | G D G A | D A Bm F#m | G D G A",
    melody: ly`
      fis''4 e''4 d''4 cis''4 | b'4 a'4 b'4 cis''4 | d''4 cis''4 b'4 a'4 | g'4 fis'4 g'4 e'4 | 
      d'8 fis'8 a'8 g'8 fis'8 d'8 fis'8 e'8 | d'8 b8 d'8 a'8 g'8 b'8 a'8 g'8 | fis'8 d'8 e'8 cis''8 d''8 fis''8 a''8 a'8 | b'8 g'8 a'8 fis'8 d'8 d''8 d''8. cis''16 | 
      d''16 cis''16 d''16 d'16 cis'16 a'16 e'16 fis'16 d'16 d''16 cis''16 b'16 cis''16 fis''16 a''16 b''16 | g''16 fis''16 e''16 g''16 fis''16 e''16 d''16 cis''16 b'16 a'16 g'16 fis'16 e'16 g'16 fis'16 e'16 | d'16 e'16 fis'16 g'16 a'16 e'16 a'16 g'16 fis'16 b'16 a'16 g'16 a'16 g'16 fis'16 e'16 | d'16 b16 b'16 cis''16 d''16 cis''16 b'16 a'16 g'16 fis'16 e'16 b'16 a'16 b'16 a'16 g'16 |`,
  },
  {
    id: "blue-danube", title: "An der schönen blauen Donau", country: "au-my", kind: "co-dien", key: "C", meter: "3/4", pickup: 1, also: "Dòng Danube xanh, The Blue Danube", source: "Johann Strauss II, op. 314, van số 1", tempo: 150,
    chords: "C | C | C | C | C | G7 | G7 | G7 | G7 | G7 | G7 | G7 | G7 | C | C | C | C | C | C | C | C | Dm | Dm | Dm | Dm | G7 | G7 | C | C | F | G7 | C | C",
    melody: ly`
      c'4 | c'4 e'4 g'4 | g'2 g''4 | g''2 e''4 | 
      e''2 c'4 | c'4 e'4 g'4 | g'2 g''4 | g''2 f''4 | 
      f''2 b4 | b4 d'4 a'4 | a'2 a''4 | a''2 f''4 | 
      f''2 b4 | b4 d'4 a'4 | a'2 a''4 | a''2 e''4 | 
      e''2 c'4 | c'4 e'4 g'4 | c''2 c'''4 | c'''2 g''4 | 
      g''2 c'4 | c'4 e'4 g'4 | c''2 c'''4 | c'''2 a''4 | 
      a''2 d'4 | d'4 f'4 a'4 | a'2.~ | a'4 fis'4 g'4 | 
      e''2.~ | e''4 c''4 e'4 | e'2 d'4 | a'2 g'4 | 
      c'4. c''8 c''4 | c''4 r4 r4 |`,
  },
  {
    id: "swan-lake-scene", title: "Hồ thiên nga, Scène", country: "au-my", kind: "co-dien", key: "Dm", meter: "4/4", also: "Swan Lake", source: "Pyotr Ilyich Tchaikovsky, op. 20 số 10, dời sang Rê thứ", tempo: 76, cut: 8,
    chords: "Dm | Dm | Dm Bb | Dm | Dm | Dm | Dm Bb | Dm | C | F | Bb | A | C | F | Bb | Eb | A | Dm | Dm | Dm Bb | Dm",
    melody: ly`
      a''2 d''8 e''8 f''8 g''8 | a''4. f''8 a''4. f''8 | a''4. d''8 f''8 d''8 bes'8 f''8 | d''2 r8 g''8 f''8 e''8 | 
      a''2 d''8 e''8 f''8 g''8 | a''4. f''8 a''4. f''8 | a''4. d''8 f''8 d''8 bes'8 f''8 | d''2. d''4 | 
      e''4 f''4 g''4 a''8 bes''8 | c'''4. bes''8 a''4 bes''8 c'''8 | d'''4. c'''8 bes''4 c'''8 d'''8 | e'''4. d'''8 a''2 | 
      e''4 f''4 g''4 a''8 bes''8 | c'''4. bes''8 a''4 bes''8 c'''8 | d'''4. c'''8 bes''4 c'''8 d'''8 | ees'''4. bes''8 g''4 bes''8 ees'''8 | 
      e'''4. b''8 e'''4. a''8 | a''2 d''8 e''8 f''8 g''8 | a''4. f''8 a''4. f''8 | a''4. d''8 f''8 d''8 bes'8 f''8 | 
      d''2 r8 g''8 f''8 e''8 |`,
  },
  {
    id: "shchedryk", title: "Carol of the Bells", country: "au-my", kind: "co-dien", key: "Gm", meter: "3/4", also: "Shchedryk, Щедрик", source: "Mykola Leontovych, 1916", tempo: 150, cut: 16,
    chords: "Gm | Gm/F | Eb | Gm/D | Gm | Gm/F | Eb | Gm/D | Gm | Gm/F | Eb | Gm/D | Gm | Gm/F | Eb | Gm/D | Gm | Gm/F | Eb | Gm/D | Eb | Gm | Cm | Gm | D | Gm | D | Gm | Gm | Gm/F | Eb | Gm",
    melody: ly`
      bes'4 a'8 bes'8 g'4 | bes'4 a'8 bes'8 g'4 | bes'4 a'8 bes'8 g'4 | bes'4 a'8 bes'8 g'4 | 
      bes'4 a'8 bes'8 g'4 | bes'4 a'8 bes'8 g'4 | bes'4 a'8 bes'8 g'4 | bes'4 a'8 bes'8 g'4 | 
      bes'4 a'8 bes'8 g'4 | bes'4 a'8 bes'8 g'4 | bes'4 a'8 bes'8 g'4 | bes'4 a'8 bes'8 g'4 | 
      bes'4 a'8 bes'8 g'4 | bes'4 a'8 bes'8 g'4 | bes'4 a'8 bes'8 g'4 | bes'4 a'8 bes'8 g'4 | 
      d''4 c''8 d''8 bes'4 | d''4 c''8 d''8 bes'4 | d''4 c''8 d''8 bes'4 | d''4 c''8 d''8 bes'4 | 
      g''4 g''8 g''8 f''8 ees''8 | d''4 d''8 d''8 c''8 bes'8 | c''4 c''8 c''8 d''8 c''8 | g'4 g'8 g'8 g'4 | 
      d'8 e'8 fis'8 g'8 a'8 bes'8 | c''8 d''8 c''4 bes'4 | d'8 e'8 fis'8 g'8 a'8 bes'8 | c''8 d''8 c''4 bes'4 | 
      bes'4 a'8 bes'8 g'4 | bes'4 a'8 bes'8 g'4 | bes'4 a'8 bes'8 g'4 | bes'4 a'8 bes'8 g'4 |`,
  },
  {
    id: "wedding-march-mendelssohn", title: "Hành khúc đám cưới", country: "au-my", kind: "co-dien", key: "C", meter: "4/4", also: "Wedding March", source: "Felix Mendelssohn, op. 61 số 9", tempo: 120,
    chords: "NC | C | C | C | C | Am6 B7 | Em F | C G7 | C | Am6 B7 | Em F | C G | G7 C",
    melody: ly`
      r2 r4 \t { c'8 c'8 c'8 } | c'2 r4 \t { c'8 c'8 c'8 } | c'2 r4 \t { c'8 c'8 c'8 } | e'4 \t { e'8 e'8 e'8 } e'4 \t { e'8 e'8 e'8 } | 
      g'4 \t { g'8 g'8 g'8 } g'4 r4 | c'''2 b''4. fis''8 | a''4 g''4 f''4 d''4 | c''2 d''4 g'8. d''16 | 
      e''4 r4 r8 c''8 e''8 g''8 | c'''2 b''4. fis''8 | a''4 g''4 f''4 d''4 | c''2 e''4 d''8. e''16 | 
      d''2 c''4 r4 |`,
  },
  {
    id: "the-entertainer", title: "The Entertainer", country: "au-my", kind: "co-dien", key: "C", meter: "2/4", source: "Scott Joplin, 1902, đoạn mở đầu và đoạn A", tempo: 72, film: "The Sting",
    chords: "NC | NC | NC | G7 | C C7 | F C | C G7 | C | C C7 | F C | D7 | G7 | C C7 | F C | C G7 | C | C C7 | F Fm | C G7 | C",
    melody: ly`
      d'''16 e'''16 c'''16 a''16~ a''16 b''16 g''8 | d''16 e''16 c''16 a'16~ a'16 b'16 g'8 | d'16 e'16 c'16 a16~ a16 b16 a16 aes16 | g8 r8 g''8 d'16 dis'16 | 
      e'16 c''8 e'16 c''8 e'16 c''16~ | c''4~ c''16 c'''16 d'''16 dis'''16 | e'''16 c'''16 d'''16 e'''16~ e'''16 b''16 d'''8 | c'''4~ c'''8 d'16 dis'16 | 
      e'16 c''8 e'16 c''8 e'16 c''16~ | c''4~ c''8 a''16 g''16 | fis''16 a''16 c'''16 e'''16~ e'''16 d'''16 c'''16 a''16 | d'''4~ d'''8 d'16 dis'16 | 
      e'16 c''8 e'16 c''8 e'16 c''16~ | c''4~ c''16 c'''16 d'''16 dis'''16 | e'''16 c'''16 d'''16 e'''16~ e'''16 b''16 d'''8 | c'''4~ c'''8 c'''16 d'''16 | 
      e'''16 c'''16 d'''16 e'''16~ e'''16 c'''16 d'''16 c'''16 | e'''16 c'''16 d'''16 e'''16~ e'''16 c'''16 d'''16 c'''16 | e'''16 c'''16 d'''16 e'''16~ e'''16 b''16 d'''8 | c'''4~ c'''8 r8 |`,
  },
  {
    id: "mountain-king", title: "Trong sảnh Vua Núi", country: "au-my", kind: "co-dien", key: "Bm", meter: "4/4", also: "In the Hall of the Mountain King", source: "Edvard Grieg, op. 46 số 4", tempo: 120, cut: 8, film: "The Social Network",
    chords: "B5 | B5 | B5 | D | B5 | B5 | B5 | D | F# | F# | F# | F# | F# | F# | F# | F#",
    melody: ly`
      b8 cis'8 d'8 e'8 fis'8 d'8 fis'4 | eis'8 cis'8 eis'4 e'8 c'8 e'4 | b8 cis'8 d'8 e'8 fis'8 d'8 fis'8 b'8 | a'8 fis'8 d'8 fis'8 a'2 | 
      b8 cis'8 d'8 e'8 fis'8 d'8 fis'4 | eis'8 cis'8 eis'4 e'8 c'8 e'4 | b8 cis'8 d'8 e'8 fis'8 d'8 fis'8 b'8 | a'8 fis'8 d'8 fis'8 a'2 | 
      fis'8 gis'8 ais'8 b'8 cis''8 ais'8 cis''4 | d''8 ais'8 d''4 cis''8 ais'8 cis''4 | fis'8 gis'8 ais'8 b'8 cis''8 ais'8 cis''4 | d''8 ais'8 d''4 cis''2 | 
      fis'8 gis'8 ais'8 b'8 cis''8 ais'8 cis''4 | d''8 ais'8 d''4 cis''8 ais'8 cis''4 | fis'8 gis'8 ais'8 b'8 cis''8 ais'8 cis''4 | d''8 ais'8 d''4 cis''2 |`,
  },
  {
    id: "can-can", title: "Can-can", country: "au-my", kind: "co-dien", key: "F", meter: "2/4", also: "Galop infernal, Orpheus ở địa ngục", source: "Jacques Offenbach, 1858", tempo: 132,
    chords: "F | C7 | F | F | C7 | C7 | F | C7 | F | C7 | F | F | C7 | C7 | F C7 | F",
    melody: ly`
      f'2 | g'8 bes'8 a'8 g'8 | c''4 c''4 | c''8 d''8 a'8 bes'8 | 
      g'4 g'4 | g'8 bes'8 a'8 g'8 | f'8 f''8 e''8 d''8 | c''8 bes'8 a'8 g'8 | 
      f'2 | g'8 bes'8 a'8 g'8 | c''4 c''4 | c''8 d''8 a'8 bes'8 | 
      g'4 g'4 | g'8 bes'8 a'8 g'8 | f'8 c''8 g'8 a'8 | f'2 |`,
  },
  {
    id: "vivaldi-spring", title: "Mùa xuân", country: "au-my", kind: "co-dien", key: "E", meter: "4/4", pickup: 0.5, also: "Spring, La Primavera, Bốn mùa", source: "Antonio Vivaldi, op. 8 số 1, chương 1", tempo: 92,
    chords: "E | E | E B | E | E | E B | E:2 A:1 E:1 | E:2 A:1 E:1 | A:1 E:2 B:1 | E | A:1 E:3 | A:1 E:1 A:1 E:1 | E:1 B:1 E:2",
    melody: ly`
      e''8 | gis''8 gis''8 gis''8 fis''16 e''16 b''4. b''16 a''16 | gis''8 gis''8 gis''8 fis''16 e''16 b''4. b''16 a''16 | gis''8 a''16 b''16 a''8 gis''8 fis''8 dis''8 b'8 e''8 | 
      gis''8 gis''8 gis''8 fis''16 e''16 b''4. b''16 a''16 | gis''8 gis''8 gis''8 fis''16 e''16 b''4. b''16 a''16 | gis''8 a''16 b''16 a''8 gis''8 fis''4 r8 e''8 | b''8 a''16 gis''16 a''8 b''8 cis'''8 b''4 e''8 | 
      b''8 a''16 gis''16 a''8 b''8 cis'''8 b''4 e''8 | cis'''8 b''4 a''8 gis''8 fis''16 e''16 fis''4 | e''4 r8 e''8 b''8 a''16 gis''16 a''8 b''8 | cis'''8 b''4 e''8 b''8 a''16 gis''16 a''8 b''8 | 
      cis'''8 b''4 e''8 cis'''8 b''4 a''8 | gis''8 fis''16 e''16 fis''4 e''4 r4 |`,
  },
  {
    id: "jingle-bells-ca-bai", title: "Jingle Bells, cả bài", source: "James Lord Pierpont, 1857", country: "au-my", kind: "giang-sinh", key: "G", meter: "2/4", tempo: 168, cut: 16,
    chords: "G | G | G | C | Am | D7 | D7 | G | G | G | G | C | Am | D7 | D7 | G | G | G | G | G | C | G | A7 | D7 | G | G | G | G | C | G | D7 | G",
    melody: ly`
      d'8 b'8 a'8 g'8 | d'4. d'16 d'16 | d'8 b'8 a'8 g'8 | e'2 | 
      e'8 c''8 b'8 a'8 | fis'4. fis'8 | d''8 d''8 c''8 a'8 | b'4. d'8 | 
      d'8 b'8 a'8 g'8 | d'4. d'16 d'16 | d'8 b'8 a'8 g'8 | e'4. e'8 | 
      e'8 c''8 b'8 a'8 | d''8 d''8 d''8 d''8 | e''8 d''8 c''8 a'8 | g'4 r4 | 
      b'8 b'8 b'4 | b'8 b'8 b'4 | b'8 d''8 g'8. a'16 | b'2 | 
      c''8 c''8 c''8. c''16 | c''8 b'8 b'8 b'16 b'16 | b'8 a'8 a'8 b'8 | a'4 d''4 | 
      b'8 b'8 b'4 | b'8 b'8 b'4 | b'8 d''8 g'8. a'16 | b'2 | 
      c''8 c''8 c''8. c''16 | c''8 b'8 b'8 b'16 b'16 | d''8 d''8 c''8 a'8 | g'2 |`,
  },
  {
    id: "o-holy-night", title: "O Holy Night", source: "Adolphe Adam, 1847", country: "au-my", kind: "giang-sinh", key: "D", meter: "6/8", tempo: 58, also: "Cantique de Noël, Đêm thánh",
    chords: "D | D | G | D | D | D | A7 | D | D | D | G | D | F#m | F#m | C#7 | F#m | A7 | A7 | A7 | D | D | A7 | A7 | D | D | Bm | Bm | F#m | F#m | Em | Em | Bm | Bm | D | A7 | D | G | D | A7 | D | D | A7 | A7 | D | D A7 | D | G A7 | D | D",
    melody: ly`
      fis'4. fis'4 fis'8 | a'4.~ a'4 a'8 | b'4 b'8 g'4 b'8 | d''2. | 
      a'4 a'8 fis'4 e'8 | d'4. fis'4 g'8 | a'4. g'4 e'8 | d'2. | 
      fis'4. fis'4 fis'8 | a'4.~ a'4 a'8 | b'4 b'8 g'4 b'8 | d''2. | 
      a'4 a'8 gis'4 fis'8 | cis''4. a'4 b'8 | cis''4. d''4 cis''8 | fis'2. | 
      r4. r4 a'8 | a'4. b'4. | e'4. a'4. | b'4 a'8 d''4 fis'8 | 
      b'4. a'4 a'8 | a'4. b'4. | e'4. a'4. | b'4 a'8 d''4 fis'8 | 
      a'2. | d''2.~ | d''4. cis''4 b'8 | cis''2.~ | 
      cis''4. r4 cis''8 | e''2. | e''4 b'8 b'4 b'8 | d''2. | 
      d''4. r4 d''8 | fis''2. | e''4.~ e''4 a'8 | d''2.~ | 
      d''4. cis''4 b'8 | a'2.~ | a'4 a'8 b'4 a'8 | a'2.~ | 
      a'4 r4 r8 d''8 | e''2.~ | e''4.~ e''4 a'8 | fis''2.~ | 
      fis''4. e''4. | d''2.~ | d''4 cis''8 d''4 e''8 | d''2.~ | 
      d''2. |`,
  },
  {
    id: "joy-to-the-world", title: "Joy to the World", source: "Lowell Mason, 1839, theo ý nhạc Handel", country: "au-my", kind: "giang-sinh", key: "D", meter: "2/4", tempo: 92,
    chords: "D | D G | D A7 | D | G | A | D | D | D | D | D | D | D | D | A7 | A7 | D G | D G | D A7 | D",
    melody: ly`
      d''4 cis''8. b'16 | a'4. g'8 | fis'4 e'4 | d'4. a'8 | 
      b'4. b'8 | cis''4. cis''8 | d''2~ | d''4. d''8 | 
      d''8 cis''8 b'8 a'8 | a'8. g'16 fis'8 d''8 | d''8 cis''8 b'8 a'8 | a'8. g'16 fis'8 fis'8 | 
      fis'8 fis'8 fis'8 fis'16 g'16 | a'4. g'16 fis'16 | e'8 e'8 e'8 e'16 fis'16 | g'4. fis'16 e'16 | 
      d'8 d''4 b'8 | a'8. g'16 fis'8 g'8 | fis'4 e'4 | d'2 |`,
  },
  {
    id: "deck-the-halls", title: "Deck the Halls", source: "Dân ca xứ Wales, thế kỷ 16", country: "au-my", kind: "giang-sinh", key: "F", meter: "4/4", tempo: 132,
    chords: "F | F | C7 F | F:1 C7:1 F:2 | F | F | C7 F | F:1 C7:1 F:2 | C7 | F:3 C7:1 | F Dm | C:1 G7:1 C:2 | F | F | Bb F | F:1 C7:1 F:2",
    melody: ly`
      c''4. bes'8 a'4 g'4 | f'4 g'4 a'4 f'4 | g'8 a'8 bes'8 g'8 a'4. g'8 | f'4 e'4 f'2 | 
      c''4. bes'8 a'4 g'4 | f'4 g'4 a'4 f'4 | g'8 a'8 bes'8 g'8 a'4. g'8 | f'4 e'4 f'2 | 
      g'4. a'8 bes'4 g'4 | a'4. bes'8 c''4 g'4 | a'8 b'8 c''4 d''8 e''8 f''4 | e''4 d''4 c''2 | 
      c''4. bes'8 a'4 g'4 | f'4 g'4 a'4 f'4 | d''8 d''8 d''8 d''8 c''4. bes'8 | a'4 g'4 f'2 |`,
  },
  {
    id: "the-first-noel", title: "The First Noel", source: "Dân ca Anh, in năm 1833", country: "au-my", kind: "giang-sinh", key: "C", meter: "3/4", tempo: 96, pickup: 1,
    chords: "C | C | F | C | F | C:1 F:1 G:1 | C:2 G7:1 | C | C | C | F | C | F | C:1 F:1 G:1 | C:2 G7:1 | C | C | C:2 G:1 | F | C | F | C:1 F:1 G:1 | C:2 G7:1 | C",
    melody: ly`
      e'8 d'8 | c'4. d'8 e'8 f'8 | g'2 a'8 b'8 | c''4 b'4 a'4 | 
      g'2 a'8 b'8 | c''4 b'4 a'4 | g'4 a'4 b'4 | c''4 g'4 f'4 | 
      e'2 e'8 d'8 | c'4. d'8 e'8 f'8 | g'2 a'8 b'8 | c''4 b'4 a'4 | 
      g'2 a'8 b'8 | c''4 b'4 a'4 | g'4 a'4 b'4 | c''4 g'4 f'4 | 
      e'2 e'8 d'8 | c'4. d'8 e'8 f'8 | g'2 c''8 b'8 | a'2 a'4 | 
      g'2. | c''4 b'4 a'4 | g'4 a'4 b'4 | c''4 g'4 f'4 | 
      e'2 r4 |`,
  },
  {
    id: "hark-the-herald", title: "Hark! The Herald Angels Sing", source: "Felix Mendelssohn, 1840", country: "au-my", kind: "giang-sinh", key: "G", meter: "4/4", tempo: 108,
    chords: "G | G:3 D:1 | G | G:1 D:1 G:2 | G | G:3 D:1 | D | D:1 A7:1 D:2 | G | C:1 G:2 D:1 | G | C:1 G:2 D:1 | C:3 G:1 | Am:1 E7:1 Am:2 | D G | G:1 D:1 G:2 | C:3 G:1 | Am:1 E7:1 Am:2 | D G | G:1 D7:1 G:2",
    melody: ly`
      d'4 g'4 g'4. fis'8 | g'4 b'4 b'4 a'4 | d''4 d''4 d''4. c''8 | b'4 a'4 b'2 | 
      d'4 g'4 g'4. fis'8 | g'4 b'4 b'4 a'4 | d''4 a'4 a'4. fis'8 | fis'4 e'4 d'2 | 
      d''4 d''4 d''4 g'4 | c''4 b'4 b'4 a'4 | d''4 d''4 d''4 g'4 | c''4 b'4 b'4 a'4 | 
      e''4 e''4 e''4 d''4 | c''4 b'4 c''2 | a'4 b'8 c''8 d''4. g'8 | g'4 a'4 b'2 | 
      e''4 e''4 e''4 d''4 | c''4 b'4 c''2 | a'4 b'8 c''8 d''4. g'8 | g'4 a'4 g'2 |`,
  },
  {
    id: "we-wish-you", title: "We Wish You a Merry Christmas", source: "Dân ca Anh, thế kỷ 16", country: "au-my", kind: "giang-sinh", key: "G", meter: "3/4", tempo: 144, pickup: 1,
    chords: "G | C | A7 | D | B7 | Em | C:1 D7:2 | G | G | D | C | D | D | G | C:1 D7:2 | G",
    melody: ly`
      d'4 | g'4 g'8 a'8 g'8 fis'8 | e'4 e'4 e'4 | a'4 a'8 b'8 a'8 g'8 | 
      fis'4 d'4 d'4 | b'4 b'8 c''8 b'8 a'8 | g'4 e'4 e'8 e'8 | e'4 a'4 fis'4 | 
      g'2 d'4 | g'4 g'4 g'4 | fis'2 fis'4 | g'4 fis'4 e'4 | 
      d'2 b'4 | c''4 b'4 a'4 | d''4 d'4 d'8 d'8 | e'4 a'4 fis'4 | 
      g'2 r4 |`,
  },
  {
    id: "o-come-all-ye-faithful", title: "O Come, All Ye Faithful", source: "Bản in của John Francis Wade, 1751", country: "au-my", kind: "giang-sinh", key: "G", meter: "4/4", tempo: 104, pickup: 1, also: "Adeste Fideles",
    chords: "G | D | G:1 D:1 G:1 C:1 | G:2 D:1 G:1 | Em | D:1 G:1 D:1 G:1 | D A7 | D | G | C G | D7:1 G:1 Em:1 Am:1 | D:3 G:1 | G:1 D:1 G:1 D:1 | G | G:1 D:1 G:2 | G:2 D:1 G:1 | C:1 G:1 D:1 Em:1 | D:2 G:1 C:1 | G D7 | G",
    melody: ly`
      g'4 | g'2 d'4 g'4 | a'2 d'2 | b'4 a'4 b'4 c''4 | 
      b'2 a'4 g'4 | g'2 fis'4 e'4 | fis'4 g'4 a'4 b'4 | fis'2 e'4. d'8 | 
      d'2. r4 | d''2 c''4 b'4 | c''2 b'2 | a'4 b'4 g'4 a'4 | 
      fis'4. e'8 d'4 g'4 | g'4 fis'4 g'4 a'4 | g'2 d'4 b'4 | b'4 a'4 b'4 c''4 | 
      b'2 a'4 b'4 | c''4 b'4 a'4 g'4 | fis'2 g'4 c''4 | b'2 a'4. g'8 | 
      g'2. r4 |`,
  },
  {
    id: "god-rest-ye-merry", title: "God Rest Ye Merry, Gentlemen", source: "Dân ca Anh, in năm 1833", country: "au-my", kind: "giang-sinh", key: "Em", meter: "4/4", tempo: 120, pickup: 1,
    chords: "Em | Em:3 D:1 | C Am | B7 | Em | Em:3 D:1 | C Am | B7 | Am | G | Em | D | G | Em:3 B7:1 | Em | D | G | Em:3 B7:1 | Em",
    melody: ly`
      e'4 | e'4 b'4 b'4 a'4 | g'4 fis'4 e'4 d'4 | e'4 fis'4 g'4 a'4 | 
      b'2. e'4 | e'4 b'4 b'4 a'4 | g'4 fis'4 e'4 d'4 | e'4 fis'4 g'4 a'4 | 
      b'2. b'4 | c''4 a'4 b'4 c''4 | d''4 e''4 b'4 a'4 | g'4 e'4 fis'4 g'4 | 
      a'2 g'4 a'4 | b'2 c''4 b'4 | b'4 a'4 g'4 fis'4 | e'2 g'8 fis'8 e'4 | 
      a'2 g'4 a'4 | b'4 c''4 d''4 e''4 | b'4 a'4 g'4 fis'4 | e'2. r4 |`,
  },
  {
    id: "o-tannenbaum", title: "O Christmas Tree", source: "Dân ca Đức, thế kỷ 16", country: "au-my", kind: "giang-sinh", key: "G", meter: "3/4", tempo: 96, pickup: 1, also: "O Tannenbaum",
    chords: "G:2 D7:1 | G | Am:2 D7:1 | D7:1 G:2 | G:2 D7:1 | G | Am:2 D7:1 | D7:1 G:2 | G | D7 | D7 | G | G:2 D7:1 | G | Am:2 D7:1 | G",
    melody: ly`
      d'4 | g'8. g'16 g'4 a'4 | b'8. b'16 b'4. b'8 | a'8 b'8 c''4 fis'4 | 
      a'4 g'4 d'4 | g'8. g'16 g'4 a'4 | b'8. b'16 b'4. b'8 | a'8 b'8 c''4 fis'4 | 
      a'4 g'4 r8 d''8 | d''8 b'8 e''4. d''8 | d''8 c''8 c''4. c''8 | c''8 a'8 d''4. c''8 | 
      c''8 b'8 b'4 d'4 | g'8. g'16 g'4 a'4 | b'8. b'16 b'4. b'8 | a'8 b'8 c''4 fis'4 | 
      a'4 g'4 r4 |`,
  },
  {
    id: "all-through-the-night", title: "All Through the Night", source: "Dân ca xứ Wales, in năm 1784", country: "au-my", kind: "giang-sinh", key: "G", meter: "4/4", tempo: 80, also: "Ar Hyd y Nos",
    chords: "G Em | Am D | C D7 | G | G Em | Am D | C D7 | G | C | C G | Am:3 Em:1 | G:3 D7:1 | G Em | Am D | C D7 | G",
    melody: ly`
      g'4. fis'8 e'4 g'4 | a'4. g'8 fis'4 d'4 | e'2 fis'4. fis'8 | g'2. r4 | 
      g'4. fis'8 e'4 g'4 | a'4. g'8 fis'4 d'4 | e'2 fis'4. fis'8 | g'2. r4 | 
      c''4 b'4 c''4 d''4 | e''4 d''4 c''4 b'4 | c''4 b'4 a'4 g'4 | b'4. a'8 g'4 fis'4 | 
      g'4. fis'8 e'4 g'4 | a'4. g'8 fis'4 d'4 | e'2 fis'4. fis'8 | g'2. r4 |`,
  },
  {
    id: "it-came-upon-midnight-clear", title: "It Came Upon the Midnight Clear", source: "Richard Storrs Willis, 1850", country: "au-my", kind: "giang-sinh", key: "Bb", meter: "6/8", tempo: 56, pickup: 0.5,
    chords: "Bb Eb | Bb | Eb Bb | F | Bb Eb | Bb | Eb F7 | Bb | D7 | Gm | C7 | F | Bb Eb | Bb | Eb F7 | Bb",
    melody: ly`
      f'8 | d''4 a'8 c''8 bes'8 g'8 | f'4 g'8 f'4 f'8 | g'8 a'8 bes'8 bes'8 c''8 d''8 | 
      c''4.~ c''4 f'8 | d''4 a'8 c''8 bes'8 g'8 | f'4 g'8 f'4 f'8 | g'4 g'8 a'8 g'8 f'8 | 
      bes'4.~ bes'4 d''8 | d''4 d'8 d'8 e'8 fis'8 | g'4 a'8 bes'4 d''8 | c''8 bes'8 a'8 g'8 a'8 g'8 | 
      f'4.~ f'4 f'8 | d''4 a'8 c''8 bes'8 g'8 | f'4 g'8 f'4 f'8 | g'4 g'8 a'8 g'8 f'8 | 
      bes'4.~ bes'4 r8 |`,
  },
  {
    id: "home-on-the-range", title: "Home on the Range", source: "Daniel E. Kelley, khoảng 1873", country: "au-my", kind: "dan-ca", key: "G", meter: "3/4", tempo: 126, pickup: 1,
    chords: "G | G | C | C | G | A7 | D7 | D7 | G | G | C | C | G | D7 | G | G | G | D7 | G | G | Em | A7 | D7 | D7 | G | G | C | C | G | D7 | G | G",
    melody: ly`
      d'4 | d'4 g'4 a'4 | b'2 g'8 fis'8 | e'4 c''4 c''4 | 
      c''2 b'8 c''8 | d''4. g'8 g'4 | g'4 fis'4 g'4 | a'2.~ | 
      a'4 r4 d'8 d'8 | d'4 g'4 a'4 | b'2 g'8 fis'8 | e'4 c''4 c''4 | 
      c''2 c''8 c''8 | b'4. a'8 g'4 | fis'4 g'4 a'4 | g'2.~ | 
      g'4 r2 | d''2. | c''4 b'4. a'8 | b'2.~ | 
      b'4 r4 d'8 d'8 | g'4. g'8 g'4 | g'4 fis'4 g'4 | a'2.~ | 
      a'4 r4 d'8 d'8 | d'4 g'4 a'4 | b'2 g'8 fis'8 | e'4 c''4 c''4 | 
      c''2 c''8 c''8 | b'4. a'8 g'4 | fis'4 g'4 a'4 | g'2.~ | 
      g'4 r4 r4 |`,
  },
  {
    id: "oh-susanna", title: "Oh! Susanna", source: "Stephen Foster, 1848", country: "au-my", kind: "dan-ca", key: "D", meter: "2/4", tempo: 112, pickup: 0.5,
    chords: "D | D | D | A7 | D | D | D A7 | D | D | D | D | A7 | D | D | D A7 | D | G | G | D | A7 | D | D | D A7 | D",
    melody: ly`
      d''16 e''16 | fis''8 a''8 a''8 b''8 | a''8 fis''8 d''8. e''16 | fis''8 fis''8 e''8 d''8 | 
      e''4. d''16 e''16 | fis''8 a''8 a''8 b''8 | a''8 fis''8 d''8 e''8 | fis''8 fis''8 e''8 e''8 | 
      d''4. d''16 e''16 | fis''8 a''8 a''8 b''8 | a''8 fis''8 d''8. e''16 | fis''8 fis''8 e''8 d''8 | 
      e''4. d''16 e''16 | fis''8 a''8 a''8 b''8 | a''8 fis''8 d''8 e''8 | fis''8 fis''8 e''8 e''8 | 
      d''2 | g''4 g''4 | b''8 b''4 b''8 | a''8 a''8 fis''8 d''8 | 
      e''4. d''16 e''16 | fis''8 a''8 a''8 b''8 | a''8 fis''8 d''8 e''8 | fis''8 fis''8 e''8 e''8 | 
      d''4. r8 |`,
  },
  {
    id: "my-bonnie", title: "My Bonnie Lies over the Ocean", source: "Dân ca Scotland, in năm 1881", country: "au-my", kind: "dan-ca", key: "Bb", meter: "3/4", tempo: 138, pickup: 1,
    chords: "Bb | Eb | Bb | Bb | Bb | C7 | F7 | F7 | Bb | Eb | Bb | Bb | Cm | F7 | Bb | Bb | Bb | Bb | Eb | Eb | F7 | F7 | Bb | Bb | Bb | Bb | Eb | Cm | F7 | F7 | Bb | Bb",
    melody: ly`
      f'4 | d''4. c''8 bes'4 | c''4 bes'4 g'4 | f'4 d'2~ | 
      d'4 r4 f'4 | d''4. c''8 bes'4 | bes'4 a'4 bes'4 | c''2.~ | 
      c''2 f'4 | d''4. c''8 bes'4 | c''4 bes'4 g'4 | f'4 d'2~ | 
      d'4 r4 f'4 | g'4 c''4 bes'4 | a'4 g'4 a'4 | bes'2.~ | 
      bes'2 r4 | f'2. | bes'2. | g'2. | 
      bes'2. | a'4 a'4 a'4 | a'4 g'4 a'4 | bes'2 c''4 | 
      d''2. | f'2. | bes'2. | g'2. | 
      c''2 bes'4 | a'4 a'4 a'4 | a'4 g'4 a'4 | bes'2.~ | 
      bes'2 r4 |`,
  },
  {
    id: "yankee-doodle", title: "Yankee Doodle", source: "Dân ca Mỹ, thế kỷ 18", country: "au-my", kind: "dan-ca", key: "A", meter: "2/4", tempo: 100, pickup: 0.5,
    chords: "A | A E | A | A E | A | D | E7 | A | D | D | A | A | D | D | A E7 | A",
    melody: ly`
      e'8 | a'8 a'8 b'8 cis''8 | a'8 cis''8 b'8 e'8 | a'8 a'8 b'8 cis''8 | 
      a'4 gis'8 e'8 | a'8 a'8 b'8 cis''8 | d''8 cis''8 b'8. a'16 | gis'8 e'8 fis'8 gis'8 | 
      a'4 a'8 r8 | fis'8. gis'16 fis'8 e'8 | fis'8 gis'8 a'8 r8 | e'8. fis'16 e'8 d'8 | 
      cis'8. d'16 e'8 r8 | fis'8. gis'16 fis'8 e'8 | fis'8 gis'8 a'8 fis'8 | e'8 a'8 gis'8 b'8 | 
      a'4 a'8 r8 |`,
  },
  {
    id: "la-cucaracha", title: "La Cucaracha", source: "Dân ca Mexico", country: "au-my", kind: "dan-ca", key: "F", meter: "3/4", tempo: 138, pickup: 1.5,
    chords: "F | F | F | C7 | C7 | C7 | C7 | F | F | F | F | C7 | C7 | C7 | C7 | F",
    melody: ly`
      c'8 c'8 c'8 | f'4 a'8 c'8 c'8 c'8 | f'4 a'2 | f'8 f'8 e'8 e'8 d'8 d'8 | 
      c'4. c'8 c'8 c'8 | e'4 g'8 c'8 c'8 c'8 | e'4 g'2 | c''8 d''8 c''8 bes'8 a'8 g'8 | 
      f'2 r4 | c'8 c'8 f'8 f'8 a'8 a'8 | c''4 a'2 | c''8 d''8 c''8 bes'8 a'8 c''8 | 
      bes'4 g'2 | c'8 c'8 e'8 e'8 g'8 g'8 | bes'4 g'2 | c''8 d''8 c''8 bes'8 a'8 g'8 | 
      a'4 f'8 r4. |`,
  },
  {
    id: "santa-lucia", title: "Santa Lucia", source: "Dân ca Napoli, Teodoro Cottrau in năm 1849", country: "au-my", kind: "dan-ca", key: "C", meter: "3/4", tempo: 96,
    chords: "C | G7 | G7 | C | C | Dm | G7 | C | C | G7 | G7 | C | C | Dm | G7 | C | C | G7 | F | C | C | Dm | G7 | C | C | G7 | F | C | C | Dm | G7 | C",
    melody: ly`
      g'4 g'4. c''8 | c''8 b'8 b'2 | f'4 f'4. a'8 | a'8 g'8 g'2 | 
      e'4 a'4 g'4 | g'8 fis'8 f'2 | f'4 e'4 d'4 | a'4 g'2 | 
      g'4 g'4. c''8 | c''8 b'8 b'2 | f'4 f'4. a'8 | a'8 g'8 g'2 | 
      e'4 a'4 g'4 | g'8 fis'8 f'2 | f'4 e'4 d'4 | a'4 g'2 | 
      e''4 d''4 c''4 | b'8 a'8 d''2 | d''4 c''4 a'4 | fis'8 g'8 c''2 | 
      e''8 c''8 c''8 g'8 g'8 e'8 | f'8 d''8 d''2 | d''4 a'4. b'8 | d''4 c''2 | 
      e''4 d''4 c''4 | b'8 a'8 d''2 | d''4 c''4 a'4 | fis'8 g'8 c''2 | 
      e''8 c''8 c''8 g'8 g'8 e'8 | f'8 d''8 d''2 | d''4 e''4. d''8 | d''4 c''2 |`,
  },
  {
    id: "korobeiniki", title: "Коробейники", source: "Dân ca Nga, 1861", country: "au-my", kind: "dan-ca", key: "Em", meter: "2/4", tempo: 120, also: "Korobeiniki, nhạc trò chơi Tetris", cut: 16,
    chords: "B7 | B7 | Em | Em | B7 | B7 | Em | Em | Am | Am | Em | Em | B7 | B7 | Em | Em | Am | Am | Em | Em | B7 | B7 | Em | Em",
    melody: ly`
      b'4 fis'8 g'8 | a'4 g'8 fis'8 | e'4 e'8 g'8 | b'4 a'8 g'8 | 
      fis'4. g'8 | a'4 b'4 | g'4 e'4 | e'4 r4 | 
      a'4~ a'8 c''8 | e''4 d''8 c''8 | b'4. g'8 | b'4 a'8 g'8 | 
      fis'4 fis'8 g'8 | a'4 b'4 | g'4 e'4 | e'4 r4 | 
      a'4~ a'8 c''8 | e''4 d''8 c''8 | b'4. g'8 | b'4 a'8 g'8 | 
      fis'4 fis'8 g'8 | a'4 b'4 | g'4 e'4 | e'4 r4 |`,
  },
  {
    id: "kalinka", title: "Калинка", source: "Ivan Larionov, 1860", country: "au-my", kind: "dan-ca", key: "Em", meter: "2/4", tempo: 104, pickup: 1, also: "Kalinka, Cây kim ngân hoa",
    chords: "B7 | B7 | B7 | Em | B7 | B7 | B7 | Em | B7 | B7 | B7 | Em | B7 | B7 | B7 | Em | G | G | G | G | G | C | D | D | D | G | G | G | G | C | D | D | B7 | B7 | B7 | B7 | Em | B7 | B7 | B7 | Em",
    melody: ly`
      b'4 | a'4 fis'8 g'8 | a'4 fis'8 g'8 | a'4 g'8 fis'8 | 
      e'4 b'8 b'8 | a'8. g'16 fis'8 g'8 | a'4 fis'8 g'8 | a'4 g'8 fis'8 | 
      e'4 b'4 | a'4 fis'8 g'8 | a'4 fis'8 g'8 | a'4 g'8 fis'8 | 
      e'4 b'8 b'8 | a'8. g'16 fis'8 g'8 | a'4 fis'8 g'8 | a'4 g'8 fis'8 | 
      e'2 | d''2 | b'8 d''8 c''8 b'16 a'16 | g'4 d'4 | 
      b'8 d''8 c''8 b'16 a'16 | g'4 d'4 | e'4 e'8 fis'8 | a'8 g'8 fis'8 e'8 | 
      d'4 d'4 | d'4 d''4 | b'8 d''8 a'8 b'8 | g'4 d'4 | 
      b'8 d''8 a'8 b'8 | g'4 d'4 | e'4 e'8 fis'8 | a'8 g'8 fis'8 e'8 | 
      d''4 c''4 | b'2 | a'4 fis'8 g'8 | a'4 fis'8 g'8 | 
      a'4 g'8 fis'8 | e'4 b'8 b'8 | a'8. g'16 fis'8 g'8 | a'4 fis'8 g'8 | 
      a'4 g'8 fis'8 | e'2 |`,
  },
  {
    id: "dark-eyes", title: "Очи чёрные", source: "Florian Hermann, 1884", country: "au-my", kind: "dan-ca", key: "Em", meter: "3/4", tempo: 112, also: "Dark Eyes, Đôi mắt huyền",
    chords: "Em | B7 | B7 | Em | Em | B7 | B7 | Em | Em | Am | Am | Em | Em | B7 | B7 | Em",
    melody: ly`
      r4 ais'4 b'4 | c''4. b'8 b'4 | r4 ais'4 b'4 | c''4. b'8 b'4 | 
      r4 b'4 e''4 | e''4. dis''8 dis''4 | r4 fis''4 g''4 | fis''4. e''8 e''4 | 
      r4 e''4 g''4 | g''4. fis''8 c''4 | r4 g''4 fis''4 | fis''4. e''8 b'4 | 
      r4 ais'4 b'4 | c''4. b'8 b'4 | r4 fis'4 g'4 | fis'4. e'8 e'4 |`,
  },
  {
    id: "london-bridge", title: "London Bridge Is Falling Down", source: "Đồng dao Anh, thế kỷ 18", country: "au-my", kind: "dan-ca", key: "F", meter: "4/4", tempo: 116,
    chords: "F | F | C7 | F | F | F | C7 | F",
    melody: ly`
      c''4. d''8 c''4 bes'4 | a'4 bes'4 c''2 | g'4 a'4 bes'2 | a'4 bes'4 c''2 | 
      c''4. d''8 c''4 bes'4 | a'4 bes'4 c''2 | g'2 c''2 | a'4 f'2 r4 |`,
  },
  {
    id: "frere-jacques", title: "Frère Jacques", source: "Đồng dao Pháp, thế kỷ 18", country: "au-my", kind: "dan-ca", key: "G", meter: "4/4", tempo: 108, also: "Kìa con bướm vàng, Brother John",
    chords: "G | G | G | G | G | G | G:1 D:1 G:2 | G:1 D:1 G:2",
    melody: ly`
      g'4 a'4 b'4 g'4 | g'4 a'4 b'4 g'4 | b'4 c''4 d''2 | b'4 c''4 d''2 | 
      d''8 e''8 d''8 c''8 b'4 g'4 | d''8 e''8 d''8 c''8 b'4 g'4 | g'4 d'4 g'2 | g'4 d'4 g'2 |`,
  },
  {
    id: "happy-birthday", title: "Happy Birthday to You", source: "Mildred và Patty Hill, 1893", country: "au-my", kind: "dan-ca", key: "Ab", meter: "3/4", tempo: 100, pickup: 1, also: "Chúc mừng sinh nhật",
    chords: "Ab | Eb7 | Eb7 | Ab | Ab | Db | Ab:2 Eb7:1 | Ab",
    melody: ly`
      ees'8 ees'8 | f'4 ees'4 aes'4 | g'2 ees'8 ees'8 | f'4 ees'4 bes'4 | 
      aes'2 ees'8 ees'8 | ees''4 c''4 aes'4 | g'4 f'4 des''8 des''8 | c''4 aes'4 bes'4 | 
      aes'2 r4 |`,
  },
  {
    id: "when-johnny-comes-marching-home", title: "When Johnny Comes Marching Home", source: "Patrick Gilmore, 1863", country: "au-my", kind: "dan-ca", key: "Gm", meter: "6/8", tempo: 96, pickup: 0.5,
    chords: "Gm | Gm | F | F | Gm | Gm | Bb | Bb | Bb | F | Gm | D | Gm F | Eb D | Gm D | Gm",
    melody: ly`
      g'8 | d'4 g'8 g'4 a'8 | bes'4 a'8 bes'4 g'8 | f'4.~ f'4 d'8 | 
      f'4.~ f'4 g'8 | d'4 g'8 g'4 a'8 | bes'4 a'8 bes'4 c''8 | d''4.~ d''4 bes'8 | 
      d''4.~ d''4 bes'16 c''16 | d''4 d''8 d''8 c''8 bes'8 | c''4 c''8 c''4 a'8 | bes'4 bes'8 bes'8 a'8 g'8 | 
      a'4 a'8 a'8 bes'8 c''8 | d''4. c''4. | bes'4. a'4. | d'8 g'8 g'8 g'4 fis'8 | 
      g'4.~ g'4 r8 |`,
  },
  {
    id: "turkish-march-mozart", title: "Hành khúc Thổ Nhĩ Kỳ", source: "Wolfgang Amadeus Mozart, K. 331, chương 3, hai đoạn đầu", country: "au-my", kind: "co-dien", key: "Am", meter: "2/4", tempo: 108, pickup: 1, also: "Rondo alla Turca, Turkish March", cut: 16,
    chords: "Am | Am | Am | Am | Em | Em | Em B7 | Em | C | G | C | G | Am | E | Am | E | Am | Am | Am | F | Am E | Am Dm | Am E7 | Am | A | A | D | E | A | A | Bm:1 E7:1 | A | A | A | D | E | A | A | Bm:1 E7:1 | A",
    melody: ly`
      b'16 a'16 gis'16 a'16 | c''4 d''16 c''16 b'16 c''16 | e''4 f''16 e''16 dis''16 e''16 | b''16 a''16 gis''16 a''16 b''16 a''16 gis''16 a''16 | 
      c'''4 a''8 c'''8 | b''8 a''8 g''8 a''8 | b''8 a''8 g''8 a''8 | b''8 a''8 g''8 fis''8 | 
      e''4 e''8 f''8 | g''8 g''8 a''16 g''16 f''16 e''16 | d''4 e''8 f''8 | g''8 g''8 a''16 g''16 f''16 e''16 | 
      d''4 c''8 d''8 | e''8 e''8 f''16 e''16 d''16 c''16 | b'4 c''8 d''8 | e''8 e''8 f''16 e''16 d''16 c''16 | 
      b'4 b'16 a'16 gis'16 a'16 | c''4 d''16 c''16 b'16 c''16 | e''4 f''16 e''16 dis''16 e''16 | b''16 a''16 gis''16 a''16 b''16 a''16 gis''16 a''16 | 
      c'''4 a''8 b''8 | c'''8 b''8 a''8 gis''8 | a''8 e''8 f''8 d''8 | c''4 b'8 a'16 b'16 | 
      a'4 a''8 b''8 | cis'''4 a''8 b''8 | cis'''8 b''8 a''8 gis''8 | fis''8 gis''8 a''8 b''8 | 
      gis''8 e''8 a''8 b''8 | cis'''4 a''8 b''8 | cis'''8 b''8 a''8 gis''8 | fis''8 b''8 gis''8 e''8 | 
      a''4 a''8 b''8 | cis'''4 a''8 b''8 | cis'''8 b''8 a''8 gis''8 | fis''8 gis''8 a''8 b''8 | 
      gis''8 e''8 a''8 b''8 | cis'''4 a''8 b''8 | cis'''8 b''8 a''8 gis''8 | fis''8 b''8 gis''8 e''8 | 
      a''4 r4 |`,
  },
  {
    id: "eine-kleine-nachtmusik", title: "Dạ khúc nhỏ, chương 1", source: "Wolfgang Amadeus Mozart, K. 525, 10 ô đầu", country: "au-my", kind: "co-dien", key: "G", meter: "4/4", tempo: 112, also: "Eine kleine Nachtmusik, Serenade số 13",
    chords: "G | G | D7 | D7 | G | D7 | G | D7 | G | G",
    melody: ly`
      g'4 r8 d'8 g'4 r8 d'8 | g'8 d'8 g'8 b'8 d''4 r4 | c''4 r8 a'8 c''4 r8 a'8 | c''8 a'8 fis'8 a'8 d'4 r4 | 
      g'4 g'4. b'8 a'8 g'8 | g'8 fis'8 fis'4. a'8 c''8 a'8 | a'8 g'8 g'4. b'8 a'8 g'8 | g'8 fis'8 fis'4. a'8 c''8 fis'8 | 
      g'8 g'8 g'16 fis'16 e'16 fis'16 g'8 g'8 b'16 a'16 g'16 a'16 | b'8 b'8 d''16 c''16 b'16 c''16 d''4 r4 |`,
  },
  {
    id: "beethoven-symphony-5", title: "Giao hưởng số 5, chương 1", source: "Ludwig van Beethoven, op. 67, 21 ô đầu", country: "au-my", kind: "co-dien", key: "Cm", meter: "2/4", tempo: 168, also: "Symphony No. 5, Định mệnh",
    chords: "NC | NC | NC | NC | NC | Cm | Cm | Cm | Cm | G7 | G7 | G7 | G7 | G7 | Cm | G7 | Cm | G7 | Cm | Cm | G",
    melody: ly`
      r8 g'8 g'8 g'8 | ees'2 | r8 f'8 f'8 f'8 | d'2~ | 
      d'2 | r8 g'8 g'8 g'8 | ees'8 aes'8 aes'8 aes'8 | g'8 ees''8 ees''8 ees''8 | 
      c''2 | r8 g'8 g'8 g'8 | d'8 aes'8 aes'8 aes'8 | g'8 f''8 f''8 f''8 | 
      d''2 | r8 g''8 g''8 f''8 | ees''2 | d''8 g''8 g''8 f''8 | 
      ees''2 | d''8 g''8 g''8 f''8 | ees''4 r4 | c''4 r4 | 
      g''2 |`,
  },
  {
    id: "morning-mood", title: "Buổi sáng", source: "Edvard Grieg, Peer Gynt, op. 46 số 1, rút gọn", country: "au-my", kind: "co-dien", key: "E", meter: "6/8", tempo: 54, also: "Morning Mood",
    chords: "E | E | E C#m | E | E | E | E C#m | F#m | F#m | F#m | F#m D | B7 | E",
    melody: ly`
      b'8 gis'8 fis'8 e'8 fis'8 gis'8 | b'8 gis'8 fis'8 e'8 fis'16 gis'16 fis'16 gis'16 | b'8 gis'8 b'8 cis''8 gis'8 cis''8 | b'8 gis'8 fis'8 e'4. | 
      b'8 gis'8 fis'8 e'8 fis'8 gis'8 | b'8 gis'8 fis'8 e'8 fis'16 gis'16 fis'16 gis'16 | b'8 gis'8 b'8 cis''8 gis'8 cis''8 | cis''8 a'8 gis'8 fis'4. | 
      cis''8 a'8 gis'8 fis'8 gis'8 a'8 | cis''8 a'8 gis'8 fis'8 gis'16 a'16 gis'16 a'16 | cis''8 a'8 cis''8 dis''8 a'8 dis''8 | dis''8 b'8 dis''8 e''8 b'8 e''8 | 
      e''2. |`,
  },
  {
    id: "jesu-joy", title: "Jesu, Joy of Man's Desiring", source: "Johann Sebastian Bach, BWV 147, 8 ô đầu", country: "au-my", kind: "co-dien", key: "G", meter: "9/8", tempo: 66, also: "Jesus bleibet meine Freude",
    chords: "G:2 C:1 | G:2 G:1 | Am:1 G:1 Am:1 | D7:2 D7:1 | G:2 C:1 | G:2 G:1 | C:1 G:1 D7:1 | G:2 G:1",
    melody: ly`
      r8 g'8 a'8 b'8 d''8 c''8 c''8 e''8 d''8 | d''8 g''8 fis''8 g''8 d''8 b'8 g'8 a'8 b'8 | c''8 d''8 e''8 d''8 c''8 b'8 a'8 b'8 g'8 | fis'8 g'8 a'8 d'8 fis'8 a'8 c''8 b'8 a'8 | 
      b'8 g'8 a'8 b'8 d''8 c''8 c''8 e''8 d''8 | d''8 g''8 fis''8 g''8 d''8 b'8 g'8 a'8 b'8 | e'8 d''8 c''8 b'8 a'8 g'8 d'8 g'8 fis'8 | g'1~ g'8 |`,
  },
  {
    id: "la-donna-e-mobile", title: "La donna è mobile", source: "Giuseppe Verdi, Rigoletto, 1851", country: "au-my", kind: "co-dien", key: "Bb", meter: "3/4", tempo: 132,
    chords: "Bb | F7 | F7 | Bb | Bb | F7 | Eb | Bb | Bb | F7 | F7 | Bb | Bb | F7 | Eb | Bb | F7 | F7 | Bb | Gm | Bb | Eb | F7 | Bb",
    melody: ly`
      d''4 d''4 d''4 | f''8. ees''16 c''2 | c''4 c''4 c''4 | ees''8. d''16 bes'2 | 
      d''4 c''4 bes'4 | bes'8. a'16 a'2 | c''4 bes'4 g'4 | g'8. f'16 f'2 | 
      d''4 d''4 d''4 | f''8. ees''16 c''2 | c''4 c''4 c''4 | ees''8. d''16 bes'2 | 
      d''4 c''4 bes'4 | bes'8. a'16 a'2 | c''4 bes'4 g'4 | g'8. f'16 f'2 | 
      c''8. d''16 c''4 c''4 | f''8 r8 c''2 | d''8. ees''16 d''4 d''4 | g''8 r8 d''2 | 
      f''8. g''16 f''4 f''4 | g''2 f''4 | \t { ees''8 f''8 ees''8 } d''8 r8 c''8 r8 | bes'2 r4 |`,
  },
  {
    id: "skaters-waltz", title: "Điệu valse người trượt băng", source: "Émile Waldteufel, op. 183, 1882", country: "au-my", kind: "co-dien", key: "G", meter: "3/4", tempo: 150, also: "The Skaters' Waltz, Les Patineurs", cut: 16,
    chords: "G | G | D7 | D7 | D7 | D7 | G | G | Em | G | Am | Am | D | D7 | G | D7 | G | G | D7 | D7 | D7 | D7 | G | G | Em | G | Am | Am | D | D7 | G | G",
    melody: ly`
      b2. | d'2 e'4 | e'2.~ | e'2. | 
      c'2. | e'2 fis'4 | fis'2.~ | fis'2. | 
      a'2. | g'2 b4 | d'2. | c'2 b4 | 
      b2. | a2. | g4 e'4 d'4 | c'4 b4 a4 | 
      b2. | d'2 e'4 | e'2.~ | e'2. | 
      c'2. | e'2 fis'4 | fis'2.~ | fis'2. | 
      a'2. | g'2 b4 | d'2. | c'2 b4 | 
      b2. | a2. | g2.~ | g4 r2 |`,
  },
  {
    id: "good-king-wenceslas", title: "Good King Wenceslas", source: "Dân ca trong tập Piae Cantiones, 1582", country: "au-my", kind: "giang-sinh", key: "G", meter: "4/4", tempo: 120,
    chords: "G:1 Em:1 D7:2 | G D7 | C:1 G:1 C:1 D7:1 | G | G:1 Em:1 D7:2 | G D7 | C:1 G:1 C:1 D7:1 | G | G D7 | G:1 D7:1 Em:2 | C:1 G:1 C:1 D7:1 | G | G:2 C:1 B7:1 | Em D7 | G:2 C:1 D7:1 | Em C | G",
    melody: ly`
      g'4 g'4 g'4 a'4 | g'4 g'4 d'2 | e'4 d'4 e'4 fis'4 | g'2 g'2 | 
      g'4 g'4 g'4 a'4 | g'4 g'4 d'2 | e'4 d'4 e'4 fis'4 | g'2 g'2 | 
      d''4 c''4 b'4 a'4 | b'4 a'4 g'2 | e'4 d'4 e'4 fis'4 | g'2 g'2 | 
      d'4 d'4 e'4 fis'4 | g'4 g'4 a'2 | d''4 c''4 b'4 a'4 | g'2 c''2 | 
      g'1 |`,
  },
  {
    id: "we-three-kings", title: "We Three Kings", source: "John H. Hopkins Jr., 1857", country: "au-my", kind: "giang-sinh", key: "Em", meter: "6/8", tempo: 60,
    chords: "Em | B7 Em | Em | B7 Em | Em D | G | Am B7 | Em D7 | G | C G | G | C G | Em D | C D | G | C G",
    melody: ly`
      b'4 a'8 g'4 e'8 | fis'8 g'8 fis'8 e'4. | b'4 a'8 g'4 e'8 | fis'8 g'8 fis'8 e'4. | 
      g'4 g'8 a'4 a'8 | b'4 b'8 d''8 c''8 b'8 | a'8 b'8 a'8 g'4 fis'8 | e'4. fis'4 a'8 | 
      g'4 g'8 g'4 d'8 | g'4 e'8 g'4. | g'4 g'8 g'4 d'8 | g'4 e'8 g'4. | 
      g'4 g'8 a'4 b'8 | c''4 b'8 a'4 b'8 | g'4 g'8 g'4 d'8 | g'4 e'8 g'4. |`,
  },
  {
    id: "angels-we-have-heard", title: "Angels We Have Heard on High", source: "Dân ca Pháp", country: "au-my", kind: "giang-sinh", key: "F", meter: "4/4", tempo: 112, also: "Gloria in excelsis Deo",
    chords: "F Am | C7 F | F C F | C7 F | F Am | C7 F | F C F | C7 F | F D7 | Gm C7 | F Bb | C7 | F C F Bb | F C7 | F D7 | Gm C7 | F Bb | C7 | F C F Bb | F C7 | F",
    melody: ly`
      a'4 a'4 a'4 c''4 | c''4. bes'8 a'2 | a'4 g'4 a'4 c''4 | a'4. g'8 f'2 | 
      a'4 a'4 a'4 c''4 | c''4. bes'8 a'2 | a'4 g'4 a'4 c''4 | a'4. g'8 f'2 | 
      c''2 d''8 c''8 bes'8 a'8 | bes'2 c''8 bes'8 a'8 g'8 | a'2 bes'8 a'8 g'8 f'8 | g'4. c'8 c'2 | 
      f'4 g'4 a'4 bes'4 | a'2 g'2 | c''2 d''8 c''8 bes'8 a'8 | bes'2 c''8 bes'8 a'8 g'8 | 
      a'2 bes'8 a'8 g'8 f'8 | g'4. c'8 c'2 | f'4 g'4 a'4 bes'4 | a'2 g'2 | 
      f'1 |`,
  },
  {
    id: "away-in-a-manger", title: "Away in a Manger", source: "James R. Murray, 1887", country: "au-my", kind: "giang-sinh", key: "G", meter: "3/4", tempo: 96, pickup: 1,
    chords: "G | G | C | G | D7 | D7 | C:1 G:2 | G | G | G | C | G | D7 | G | Am:2 D7:1 | G",
    melody: ly`
      d''4 | d''4. c''8 b'4 | b'4. a'8 g'4 | g'4 fis'4 e'4 | 
      d'2 d'4 | d'4. e'8 d'4 | d'4 a'4 fis'4 | e'4 d'4 g'4 | 
      b'2 d''4 | d''4. c''8 b'4 | b'4. a'8 g'4 | g'4 fis'4 e'4 | 
      d'2 d'4 | c''4. b'8 a'4 | b'4 a'4 g'4 | a'4 e'4 fis'4 | 
      g'2 r4 |`,
  },
  {
    id: "o-little-town-of-bethlehem", title: "O Little Town of Bethlehem", source: "Lewis H. Redner, 1868", country: "au-my", kind: "giang-sinh", key: "G", meter: "4/4", tempo: 96, pickup: 1,
    chords: "G | Am | D7 | G | G E7 | Am | D7 | G | G Am | B7 | Em | B7 | G | Am C | G D7 | G",
    melody: ly`
      b'4 | b'4 b'4 ais'4 b'4 | d''4 c''4 e'4 a'4 | g'4 fis'8 g'8 a'4 d'4 | 
      b'2. b'4 | b'4 b'4 e''4 d''4 | d''4 c''4 e'4 a'4 | g'4 fis'8 g'8 b'4 a'4 | 
      g'2. b'4 | b'4 b'4 a'4 g'4 | fis'2 fis'4 fis'4 | e'4 fis'4 g'4 a'4 | 
      b'2. b'4 | b'4 b'4 ais'4 b'4 | d''4 c''4 e'4 e''4 | d''4 g'4 b'4. a'8 | 
      g'2. r4 |`,
  },
  {
    id: "jolly-old-st-nicholas", title: "Jolly Old Saint Nicholas", source: "Dân ca Mỹ, thế kỷ 19", country: "au-my", kind: "giang-sinh", key: "A", meter: "2/4", tempo: 104,
    chords: "A | E | F#m D | A | D | A | E | E | A | E | F#m D | A | D | A | E | A",
    melody: ly`
      cis''8 cis''8 cis''8 cis''8 | b'8 b'8 b'4 | a'8 a'8 a'8 a'8 | cis''2 | 
      fis'8 fis'8 fis'8 fis'8 | e'8 e'8 a'4 | b'8 a'8 b'8 cis''8 | b'2 | 
      cis''8 cis''8 cis''8 cis''8 | b'8 b'8 b'4 | a'8 a'8 a'8 a'8 | cis''2 | 
      fis'8 fis'8 fis'8 fis'8 | e'8 e'8 a'4 | b'8 a'8 b'8 cis''8 | a'2 |`,
  },
  {
    id: "coventry-carol", title: "Coventry Carol", source: "Dân ca Anh, thế kỷ 16", country: "au-my", kind: "giang-sinh", key: "Am", meter: "3/4", tempo: 92,
    chords: "Am:2 E7:1 | Am | Dm | E7 | Am | Dm:2 E7:1 | Am | Am | G:2 Am:1 | E7:2 Am:1 | Dm | E7 | Am | Dm:2 E7:1 | A | A",
    melody: ly`
      a'4 a'4 gis'4 | a'2 c''4 | b'2 a'4 | gis'2. | 
      a'4 b'4 c''4 | d''2 b'4 | a'2.~ | a'4 r4 e''4 | 
      d''2 c''4 | b'2 c''4 | b'2 a'4 | gis'2. | 
      a'4 gis'4 a'4 | d''2 b'4 | cis''2.~ | c''2 r4 |`,
  },
  {
    id: "when-the-saints", title: "When the Saints Go Marching In", source: "Thánh ca dân gian Mỹ", country: "au-my", kind: "dan-ca", key: "C", meter: "4/4", tempo: 132, pickup: 3,
    chords: "C | C | C | C | C | C | G | G | C | C | F | F | C | F G | C | C",
    melody: ly`
      c'4 e'4 f'4 | g'1 | r4 c'4 e'4 f'4 | g'1 | 
      r4 c'4 e'4 f'4 | g'2 e'2 | c'2 e'2 | d'1 | 
      r4 e'4 e'4 d'4 | c'1 | e'2 g'2 | g'4 f'2. | 
      r2 e'4 f'4 | g'2 e'2 | c'2 d'2 | c'1 | 
      r4 r2. |`,
  },
  {
    id: "red-river-valley", title: "Red River Valley", source: "Dân ca Bắc Mỹ, thế kỷ 19", country: "au-my", kind: "dan-ca", key: "G", meter: "4/4", tempo: 138, pickup: 2,
    chords: "G | G | G | G | G | G | D7 | D7 | G | G | C | C | D7 | D7 | G | G",
    melody: ly`
      d'4 g'4 | b'2 b'4 b'4 | b'2 a'4 b'4 | a'4 g'2.~ | 
      g'2 d'4 g'4 | b'2 g'4 b'4 | d''2 c''4 b'4 | a'1~ | 
      a'2 d''4 c''4 | b'2 b'4 a'4 | g'2 a'4 b'4 | d''4 c''2.~ | 
      c''2 fis'4 e'4 | d'2 fis'4 g'4 | a'2 b'4 a'4 | g'1~ | 
      g'2 r2 |`,
  },
  {
    id: "down-in-the-valley", title: "Down in the Valley", source: "Dân ca Mỹ", country: "au-my", kind: "dan-ca", key: "F", meter: "3/4", tempo: 108,
    chords: "F | F | F | F | F | C7 | C7 | C7 | C7 | C7 | C7 | C7 | C7 | F | F | F",
    melody: ly`
      c'4 f'4 g'4 | a'2. | f'2.~ | f'4 r2 | 
      a'4 g'4 f'4 | g'2.~ | g'2.~ | g'4 r2 | 
      c'4 e'4 g'4 | bes'2. | g'2.~ | g'4 r2 | 
      e'4 f'4 g'4 | f'2.~ | f'2.~ | f'4 r2 |`,
  },
  {
    id: "star-of-the-county-down", title: "Star of the County Down", source: "Dân ca Ireland", country: "au-my", kind: "dan-ca", key: "Em", meter: "4/4", tempo: 132, pickup: 1,
    chords: "Em | G D | Em | D | Em | G D | Em D | Em | G | D | Em | D | Em | G D | Em D | Em",
    melody: ly`
      b8 d'8 | e'4 e'4 e'4 d'8 e'8 | g'4 g'4 a'4 g'8 a'8 | b'4 a'8 g'8 e'4 b4 | 
      d'2. b8 d'8 | e'4 e'4 e'4 d'8 e'8 | g'4 g'4 a'4 g'8 a'8 | b'4 a'8 g'8 e'4 d'4 | 
      e'2. b'8 c''8 | d''4 b'4 b'4 a'8 g'8 | a'4 a'4 a'4 g'8 a'8 | b'4 a'8 g'8 e'4 e'4 | 
      d'2. b8 d'8 | e'4 e'4 e'4 d'8 e'8 | g'4 g'4 a'4 g'8 a'8 | b'4 a'8 g'8 e'4 d'4 | 
      e'2. r4 |`,
  },
  {
    id: "molly-malone", title: "Molly Malone", source: "Dân ca Ireland, in năm 1884", country: "au-my", kind: "dan-ca", key: "C", meter: "3/4", tempo: 112, pickup: 1, also: "Cockles and Mussels",
    chords: "C | Am | Dm | G7 | C | A7 | D7 | G7 | C | Am | Dm | G7 | C:2 F:1 | C:2 F:1 | C:2 G7:1 | C | C | Am | Dm | G7 | C:2 F:1 | C:2 F:1 | C:2 G7:1 | C",
    melody: ly`
      g4 | c'4 c'4. c'8 | c'8 e'4. c'4 | d'4 d'4. d'8 | 
      d'8 f'4. d'4 | e'4. d'8 c'4 | g'4. f'8 e'4 | e'8 d'4. c'4 | 
      d'2 g4 | c'4 c'4. c'8 | c'8 e'4. c'4 | d'4 d'4. d'8 | 
      d'8 f'4. d'8 d'8 | e'8 g'4. f'4 | e'8 g'4. f'4 | e'4. c'8 d'4 | 
      c'2 g4 | c'4. c'8 c'4 | c'8 e'4. c'4 | d'4. d'8 d'4 | 
      d'8 f'4. d'8 d'8 | e'8 g'4. f'4 | e'8 g'4. f'4 | e'4. c'8 d'4 | 
      c'2 r4 |`,
  },
  {
    id: "drunken-sailor", title: "Drunken Sailor", source: "Bài ca thủy thủ, thế kỷ 19", country: "au-my", kind: "dan-ca", key: "Am", meter: "4/4", tempo: 116,
    chords: "Am | Am | G | G | Am | Am | Em | Am",
    melody: ly`
      e''4 e''8 e''8 e''4 e''8 e''8 | e''4 a'4 c''4 e''4 | d''4 d''8 d''8 d''4 d''8 d''8 | d''4 g'4 b'4 d''4 | 
      e''4 e''8 e''8 e''4 e''8 e''8 | e''4 fis''4 g''4 a''4 | g''4 e''4 d''4 b'4 | a'2 a'2 |`,
  },
  {
    id: "whiskey-in-the-jar", title: "Whiskey in the Jar", source: "Dân ca Ireland", country: "au-my", kind: "dan-ca", key: "C", meter: "4/4", tempo: 132, pickup: 1,
    chords: "C | C | Am | Am | F | F | C | C | C | C | Am | Am | F | F | C | C | G7 | G7 | C | C | Am | F | C G | C | C",
    melody: ly`
      g'4 | g'2 g'4 a'4 | g'4 e'4 e'4 e'4 | a'2 a'4 c''4 | 
      a'4 e'2 a'4 | a'2 a'4 c''4 | c''4 c''4 b'4 a'4 | g'4 g'4 c''4 b'4 | 
      a'4 e'2. | g'4. g'8 g'4 a'4 | g'4 e'2 e'4 | a'4. a'8 a'4 b'4 | 
      a'4 e'4 e'4 e'4 | r4 a'4 a'4 b'4 | c''4 c''4 b'4 a'4 | g'4 g'4 c''4 b'4 | 
      a'4 e'4 g'4 g'4 | d'4 d'4 d'4 d'4 | d'2 r2 | r4 e'4 e'4. d'8 | 
      e'4 f'4 g'2 | r4 a'4 a'4. g'8 | a'4 b'4 c''4 c''4 | e'4 e'4 d'4 d'4 | 
      c'1~ | c'4 r2 r4 |`,
  },
  {
    id: "turkey-in-the-straw", title: "Turkey in the Straw", source: "Dân ca Mỹ, thế kỷ 19", country: "au-my", kind: "dan-ca", key: "G", meter: "2/4", tempo: 96, pickup: 0.5,
    chords: "G | G | G | A7 D7 | G | G | G D7 | G | G | G | C | C | G | G D7 | G Em | D7 G",
    melody: ly`
      b'16 a'16 | g'16 fis'16 g'16 a'16 g'8 b16 c'16 | d'16 e'16 d'16 b16 d'8 g'16 a'16 | b'8 b'8 b'16 a'16 g'16 a'16 | 
      b'8 a'8 a'8 b'16 a'16 | g'16 fis'16 g'16 a'16 g'8 b16 c'16 | d'16 e'16 d'16 b16 d'8 b'16 c''16 | b'16 a'16 b'16 c''16 d''16 b'16 g'16 a'16 | 
      b'8 g'8 g'8 g'16 a'16 | b'16 c''16 d''16 e''16 d''8 d''16 c''16 | b'16 c''16 d''16 e''16 d''8 d''16 b'16 | c''16 d''16 e''16 fis''16 e''8 e''16 d''16 | 
      c''16 d''16 e''16 fis''16 e''8 e''16 fis''16 | g''16 fis''16 g''16 e''16 e''16 d''16 b'16 d''16 | b'16 c''16 b'16 g'16 a'8 g'16 a'16 | b'8 b'16 g'16 a'16 g'16 e'16 g'16 | 
      d'8 g'8 g'8 r8 |`,
  },
  {
    id: "row-row-row-your-boat", title: "Row, Row, Row Your Boat", source: "Đồng dao Mỹ, 1881", country: "au-my", kind: "dan-ca", key: "D", meter: "2/4", tempo: 84,
    chords: "D | D | D | D | D | D | A7 | D",
    melody: ly`
      d'4 d'4 | d'8. e'16 fis'4 | fis'8. e'16 fis'8. g'16 | a'2 | 
      \t { d''8 d''8 d''8 } \t { a'8 a'8 a'8 } | \t { fis'8 fis'8 fis'8 } \t { d'8 d'8 d'8 } | a'8. g'16 fis'8. e'16 | d'2 |`,
  },
  {
    id: "old-macdonald", title: "Old MacDonald Had a Farm", source: "Dân ca Mỹ, đoạn đầu và đoạn cuối", country: "au-my", kind: "dan-ca", key: "F", meter: "4/4", tempo: 120,
    chords: "F | Bb F | G7 C7 | F | F | Bb F | G7 C7 | F",
    melody: ly`
      f'4 f'4 f'4 c'4 | d'4 d'4 c'2 | a'4 a'4 g'4 g'4 | f'2 r4 c'4 | 
      f'4 f'4 f'4 c'4 | d'4 d'4 c'2 | a'4 a'4 g'4 g'4 | f'2 r2 |`,
  },
  {
    id: "fengyang-huagu-2", title: "凤阳花鼓", source: "Dân ca An Huy", country: "hoa", kind: "dan-ca", key: "C", meter: "4/4", tempo: 92, also: "Phụng Dương hoa cổ, Fengyang Huagu",
    chords: "C | Am C | C Am | G C | C | G | C Am | G C | C | G C | C | C | C | C | Am C",
    melody: ly`
      g'8 e'8 d'8 e'8 g'2 | e'8 g'8 a'8 c''8 g'2 | g'8 g'4 c''8 a'4 g'8 e'8 | d'8 g'8 e'8 d'8 c'2 | 
      c'8 c'4 a8 g'4 g'8 e'8 | d'8 d'8 d'8 e'8 g'2 | g'8 g'4 c''8 a'4 g'8 e'8 | d'8 g'8 e'8 d'8 c'2 | 
      g'4 g'16 e'16 d'8 c'8 d'8 e'8 g'8 | d'8 c'8 a8 d'8 c'2 | g'4 e'8 d'8 c'8 a8 c'4 | g'4 e'8 d'8 c'8 a8 c'4 | 
      g'4 e'8 r8 g'4 e'8 r8 | g'8 c'8 g'8 c'8 c'8 a8 c'4 | c'8 c'8 c'8 a8 c'2 |`,
  },
  {
    id: "dvorak-largo", title: "Largo, Giao hưởng Thế giới mới", source: "Antonín Dvořák, op. 95, chương 2, chủ đề", country: "au-my", kind: "co-dien", key: "C", meter: "4/4", tempo: 88, also: "New World Symphony, Goin' Home",
    chords: "C | C | G7 | G7 | C | C | F G7 | C",
    melody: ly`
      e'4. g'8 g'2 | e'4. d'8 c'2 | d'4. e'8 g'4. e'8 | d'1 | 
      e'4. g'8 g'2 | e'4. d'8 c'2 | d'4. e'8 d'4. c'8 | c'1 |`,
  },
  {
    id: "pomp-and-circumstance-1", title: "Pomp and Circumstance số 1", source: "Edward Elgar, op. 39, đoạn trio, 1901", country: "au-my", kind: "co-dien", key: "G", meter: "4/4", tempo: 96, also: "Nhạc lễ tốt nghiệp, Land of Hope and Glory", cut: 8,
    chords: "G D7 | G | C G | Am D | G A7 | D Bm | Em A | D D7 | G D7 | G | C G | Am D | G A7 | D G | C D7 | G | C D7 | G Em | Am D7 | G",
    melody: ly`
      g'2 fis'8 g'8 a'4 | e'2 d'2 | c'2 b8 c'8 d'4 | a1 | 
      b2 cis'8 d'4 e'8 | a'2 d'2 | g'2 g'8 fis'4 e'8 | d'1 | 
      g''2 fis''8 g''8 a''4 | e''2 d''2 | c''2 b'8 c''8 d''4 | a'1 | 
      b'2 cis''8 d''4 e''8 | a''2 d''2 | c'''2 c'''8 b''4 a''8 | b''1 | 
      e''2 fis''8 g''4 a''8 | d''2 g''2 | g'2 c''8 b'4 a'8 | g'1 |`,
  },
  {
    id: "gymnopedie-1", title: "Gymnopédie số 1", source: "Erik Satie, 1888, 12 ô đầu của giai điệu", country: "au-my", kind: "co-dien", key: "D", meter: "3/4", tempo: 66,
    chords: "Gmaj7 | Dmaj7 | Gmaj7 | Dmaj7 | Gmaj7 | Dmaj7 | Gmaj7 | Dmaj7 | Gmaj7 | Dmaj7 | Gmaj7 | Dmaj7",
    melody: ly`
      r4 fis''4 a''4 | g''4 fis''4 cis''4 | b'4 cis''4 d''4 | a'2. | 
      fis'2.~ | fis'2.~ | fis'2.~ | fis'2. | 
      r4 fis''4 a''4 | g''4 fis''4 cis''4 | b'4 cis''4 d''4 | a'2. |`,
  },
];
