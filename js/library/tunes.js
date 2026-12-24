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
];
