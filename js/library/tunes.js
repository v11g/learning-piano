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
    id: "pachelbel-canon", title: "Canon in D", country: "au-my", kind: "co-dien", key: "D", meter: "4/4", also: "Canon giọng Rê trưởng", source: "Johann Pachelbel, bè violin 1, ô 3 tới 14", tempo: 60, film: "Ordinary People (1980)", cut: 8, borrowed: "C U When U Get There (Coolio, 1997), Memories (Maroon 5, 2019)",
    chords: "D A Bm F#m | G D G A | D A Bm F#m | G D G A | D A Bm F#m | G D G A | D A Bm F#m | G D G A | D A Bm F#m | G D G A | D A Bm F#m | G D G A",
    melody: ly`
      fis''4 e''4 d''4 cis''4 | b'4 a'4 b'4 cis''4 | d''4 cis''4 b'4 a'4 | g'4 fis'4 g'4 e'4 | 
      d'8 fis'8 a'8 g'8 fis'8 d'8 fis'8 e'8 | d'8 b8 d'8 a'8 g'8 b'8 a'8 g'8 | fis'8 d'8 e'8 cis''8 d''8 fis''8 a''8 a'8 | b'8 g'8 a'8 fis'8 d'8 d''8 d''8. cis''16 | 
      d''16 cis''16 d''16 d'16 cis'16 a'16 e'16 fis'16 d'16 d''16 cis''16 b'16 cis''16 fis''16 a''16 b''16 | g''16 fis''16 e''16 g''16 fis''16 e''16 d''16 cis''16 b'16 a'16 g'16 fis'16 e'16 g'16 fis'16 e'16 | d'16 e'16 fis'16 g'16 a'16 e'16 a'16 g'16 fis'16 b'16 a'16 g'16 a'16 g'16 fis'16 e'16 | d'16 b16 b'16 cis''16 d''16 cis''16 b'16 a'16 g'16 fis'16 e'16 b'16 a'16 b'16 a'16 g'16 |`,
  },
  {
    id: "blue-danube", title: "An der schönen blauen Donau", country: "au-my", kind: "co-dien", key: "C", meter: "3/4", pickup: 1, also: "Dòng Danube xanh, The Blue Danube", source: "Johann Strauss II, op. 314, van số 1", tempo: 150, film: "2001: A Space Odyssey (1968)",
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
    id: "swan-lake-scene", title: "Hồ thiên nga, Scène", country: "au-my", kind: "co-dien", key: "Dm", meter: "4/4", also: "Swan Lake", source: "Pyotr Ilyich Tchaikovsky, op. 20 số 10, dời sang Rê thứ", tempo: 76, cut: 8, film: "Black Swan (2010)",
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
    id: "the-entertainer", title: "The Entertainer", country: "au-my", kind: "co-dien", key: "C", meter: "2/4", source: "Scott Joplin, 1902, đoạn mở đầu và đoạn A", tempo: 72, film: "The Sting (1973)",
    chords: "NC | NC | NC | G7 | C C7 | F C | C G7 | C | C C7 | F C | D7 | G7 | C C7 | F C | C G7 | C | C C7 | F Fm | C G7 | C",
    melody: ly`
      d'''16 e'''16 c'''16 a''16~ a''16 b''16 g''8 | d''16 e''16 c''16 a'16~ a'16 b'16 g'8 | d'16 e'16 c'16 a16~ a16 b16 a16 aes16 | g8 r8 g''8 d'16 dis'16 | 
      e'16 c''8 e'16 c''8 e'16 c''16~ | c''4~ c''16 c'''16 d'''16 dis'''16 | e'''16 c'''16 d'''16 e'''16~ e'''16 b''16 d'''8 | c'''4~ c'''8 d'16 dis'16 | 
      e'16 c''8 e'16 c''8 e'16 c''16~ | c''4~ c''8 a''16 g''16 | fis''16 a''16 c'''16 e'''16~ e'''16 d'''16 c'''16 a''16 | d'''4~ d'''8 d'16 dis'16 | 
      e'16 c''8 e'16 c''8 e'16 c''16~ | c''4~ c''16 c'''16 d'''16 dis'''16 | e'''16 c'''16 d'''16 e'''16~ e'''16 b''16 d'''8 | c'''4~ c'''8 c'''16 d'''16 | 
      e'''16 c'''16 d'''16 e'''16~ e'''16 c'''16 d'''16 c'''16 | e'''16 c'''16 d'''16 e'''16~ e'''16 c'''16 d'''16 c'''16 | e'''16 c'''16 d'''16 e'''16~ e'''16 b''16 d'''8 | c'''4~ c'''8 r8 |`,
  },
  {
    id: "mountain-king", title: "Trong sảnh Vua Núi", country: "au-my", kind: "co-dien", key: "Bm", meter: "4/4", also: "In the Hall of the Mountain King", source: "Edvard Grieg, op. 46 số 4", tempo: 120, cut: 8, film: "The Social Network (2010)",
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
    id: "eine-kleine-nachtmusik", title: "Dạ khúc nhỏ, chương 1", source: "Wolfgang Amadeus Mozart, K. 525, 10 ô đầu", country: "au-my", kind: "co-dien", key: "G", meter: "4/4", tempo: 112, also: "Eine kleine Nachtmusik, Serenade số 13", film: "Amadeus (1984)",
    chords: "G | G | D7 | D7 | G | D7 | G | D7 | G | G",
    melody: ly`
      g'4 r8 d'8 g'4 r8 d'8 | g'8 d'8 g'8 b'8 d''4 r4 | c''4 r8 a'8 c''4 r8 a'8 | c''8 a'8 fis'8 a'8 d'4 r4 | 
      g'4 g'4. b'8 a'8 g'8 | g'8 fis'8 fis'4. a'8 c''8 a'8 | a'8 g'8 g'4. b'8 a'8 g'8 | g'8 fis'8 fis'4. a'8 c''8 fis'8 | 
      g'8 g'8 g'16 fis'16 e'16 fis'16 g'8 g'8 b'16 a'16 g'16 a'16 | b'8 b'8 d''16 c''16 b'16 c''16 d''4 r4 |`,
  },
  {
    id: "beethoven-symphony-5", title: "Giao hưởng số 5, chương 1", source: "Ludwig van Beethoven, op. 67, 21 ô đầu", country: "au-my", kind: "co-dien", key: "Cm", meter: "2/4", tempo: 168, also: "Symphony No. 5, Định mệnh", film: "Saturday Night Fever (1977)", borrowed: "A Fifth of Beethoven (Walter Murphy, 1976)",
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
    id: "morning-mood", title: "Buổi sáng", source: "Edvard Grieg, Peer Gynt, op. 46 số 1, rút gọn", country: "au-my", kind: "co-dien", key: "E", meter: "6/8", tempo: 54, also: "Morning Mood", film: "Soylent Green (1973)",
    chords: "E | E | E C#m | E | E | E | E C#m | F#m | F#m | F#m | F#m D | B7 | E",
    melody: ly`
      b'8 gis'8 fis'8 e'8 fis'8 gis'8 | b'8 gis'8 fis'8 e'8 fis'16 gis'16 fis'16 gis'16 | b'8 gis'8 b'8 cis''8 gis'8 cis''8 | b'8 gis'8 fis'8 e'4. | 
      b'8 gis'8 fis'8 e'8 fis'8 gis'8 | b'8 gis'8 fis'8 e'8 fis'16 gis'16 fis'16 gis'16 | b'8 gis'8 b'8 cis''8 gis'8 cis''8 | cis''8 a'8 gis'8 fis'4. | 
      cis''8 a'8 gis'8 fis'8 gis'8 a'8 | cis''8 a'8 gis'8 fis'8 gis'16 a'16 gis'16 a'16 | cis''8 a'8 cis''8 dis''8 a'8 dis''8 | dis''8 b'8 dis''8 e''8 b'8 e''8 | 
      e''2. |`,
  },
  {
    id: "jesu-joy", title: "Jesu, Joy of Man's Desiring", source: "Johann Sebastian Bach, BWV 147, 8 ô đầu", country: "au-my", kind: "co-dien", key: "G", meter: "9/8", tempo: 66, also: "Jesus bleibet meine Freude", borrowed: "Lady Lynda (The Beach Boys, 1979)",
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
    id: "gymnopedie-1", title: "Gymnopédie số 1", source: "Erik Satie, 1888, 12 ô đầu của giai điệu", country: "au-my", kind: "co-dien", key: "D", meter: "3/4", tempo: 66, borrowed: "Someone to Call My Lover (Janet Jackson, 2001)",
    chords: "Gmaj7 | Dmaj7 | Gmaj7 | Dmaj7 | Gmaj7 | Dmaj7 | Gmaj7 | Dmaj7 | Gmaj7 | Dmaj7 | Gmaj7 | Dmaj7",
    melody: ly`
      r4 fis''4 a''4 | g''4 fis''4 cis''4 | b'4 cis''4 d''4 | a'2. | 
      fis'2.~ | fis'2.~ | fis'2.~ | fis'2. | 
      r4 fis''4 a''4 | g''4 fis''4 cis''4 | b'4 cis''4 d''4 | a'2. |`,
  },
  {
    id: "bach-air-suite-3", title: "Air on the G String", source: "Johann Sebastian Bach, BWV 1068, chương 2, trọn bài", country: "au-my", kind: "co-dien", key: "D", meter: "4/4", tempo: 40, also: "Khúc Air, Aria trên dây Sol", film: "Se7en (1995)", borrowed: "Everything's Gonna Be Alright (Sweetbox, 1997)", cut: 6,
    chords: "D D/C# Bm Bm/A | G E7/G# A A7/G | D/F# D/E B7/D# B7 | Em Em/D A7/C# A7 | D D/C# Bm E7/G# | A E7 A A7 | A A7/G B7/F# Em | B7/D# B7 Em Em/D | F#7/C# F#7 F#7/A# F#7 | Bm F#7 Bm Bm/A | E7/G# E7 E E/D | A/C# E7 A A7/G | D/F# G E7/G# A | F#7/A# Bm Em Em/D | A7/C# A7 D D7/C | G/B D7/A G D/F# | A7/E Em/D A7/C# D | D/A A7 D D",
    melody: ly`
      fis''1~ | fis''8 b''16 g''16 e''16 d''16 cis''16 d''16 cis''4 a'4 | a''2~ a''16 fis''16 c''16 b'16 e''16 dis''16 a''16 g''16 | g''2~ g''16 e''16 b'16 a'16 d''16 cis''16 g''16 fis''16 | 
      fis''4. gis''16 a''16 d''8 d''32 e''32 fis''16~ fis''16 e''16 e''16 d''16 | cis''16 b'16 b'32 cis''32 d''16~ d''8 cis''16 b'16 a'2 | cis''4~ cis''16 d''32 cis''32 b'32 cis''32 a'16 a''4. c''8 | b'8 b''8~ b''16 a''16 g''16 fis''16 g''4~ g''32 fis''32 e''32 d''32 cis''16 b'16 | 
      ais'16 b'16 cis''8~ cis''16 d''16 e''8~ e''16 fis''16 g''8~ g''8 fis''8 | e''16 d''16 cis''16 b'16 cis''16 d''32 e''32 d''8 b'2 | d''4~ d''16 fis''16 e''16 d''16 b''4~ b''8 a''16 gis''16 | e''16 a''16 a'8 b'8. cis''32 d''32 cis''8. b'16 a'4 | 
      d''4. fis''16 e''16 e''4. g''16 fis''16 | fis''4. a''16 g''16 g''2 | a'4~ a'16 cis''16 e''16 g''16 g''16 e''16 fis''8~ fis''8 fis''16 g''32 a''32 | d''4~ d''16 fis''16 a''16 c'''16 b''4. d''8 | 
      cis''16 e''16 g''8~ g''8 b'8 a'8 e''16 fis''32 g''32~ g''16 fis''8 e''16 | d''32 cis''32 b'8 cis''16 d''8 cis''16 d''16 d''2 |`,
  },
  {
    id: "chopin-nocturne-c-sharp-minor-posth", title: "Nocturne giọng Đô thăng thứ", source: "Frédéric Chopin, bản di cảo B. 49, chủ đề chính", country: "au-my", kind: "co-dien", key: "C#m", meter: "4/4", tempo: 58, also: "Nocturne in C-sharp minor, op. posth.", film: "The Pianist (2002)", cut: 8,
    chords: "C#m D#m7b5/C# | C#m | C#7 | F#m | G#7/B# | C#m D#m7b5/A | G#sus4 G# | G# | C#m D#m7b5/C# | C#m | C#7 | F#m | D/F# | D#dim7/F# A7 | C#m/G# G#7 | C#m",
    melody: ly`
      gis''2 fis''2 | gis''2 cis''2 | cis'''2 cis'''8. b''16 \t { cis'''8 b''8 a''8 } | a''2 r2 | 
      gis''2 dis''2 | e''2 fis''4 cis''4 | dis''2. dis''8 cis''8 | dis''2 r4 gis'4 | 
      gis''2 fis''2 | gis''2 cis''4 cis'''4 | \t { cis'''8 d'''8 b''8 } \t { a''8 gis''8 fis''8 } eis''16 d''16 \t { cis'''16 b''16 a''16 } \t { gis''16 fis''16 eis''16 } \t { d''16 cis''16 b'16 } | a'1 | 
      d'2 d''4. cis''8 | bis'4~ bis'8 b'32 c''32 cis''32 dis''32 e''4 dis''8 cis''8 | gis'8 r8 a'2 gis'4 | cis'2 r2 |`,
  },
  {
    id: "bach-goldberg-aria", title: "Goldberg Variations: Aria", source: "Johann Sebastian Bach, BWV 988", country: "au-my", kind: "co-dien", key: "G", meter: "3/4", tempo: 48, also: "Biến tấu Goldberg", film: "The Silence of the Lambs (1991)", cut: 16,
    chords: "G | D/F# | Em | D | G/B | C:1 Am/C:2 | C/E:1 D7:2 | G | G:2 A7/G:1 | A7/G:1 D/F#:2 | Em | A | D/F# | Em/G | D/A:1 A7:2 | D | D:2 D7/C:1 | G/B | C:2 Am:1 | B7 | Em:2 G/D:1 | C:2 Em/B:1 | F#m7b5/A:1 B7:2 | Em | C:1 Am/C:2 | G/B | Am | D7 | G:1 G7:1 Em:1 | C:2 Am:1 | D/F#:1 G:1 D7:1 | G",
    melody: ly`
      g''4 g''4 a''8. b''16 | a''8 fis''8 d''2 | g'4 g'4. fis'16 g'16 | a'32 g'32 fis'16 g'32 fis'32 e'16 d'2 | 
      d''4 d''4 e''8. f''16 | e''8 c''8 a'4. fis''8 | g''32 fis''16. a''32 g''16. fis''32 e''16. d''32 c''16. a''8. c''16 | b'32 g'16. fis'8 g'2 | 
      b'4 b'4 cis''8. d''16 | d''16 cis''16 b'16 a'16 d''2 | g''4 g''4. fis''16 g''16 | g''8 e''8 cis''4. e''8 | 
      a''16 g''16 fis''16 e''16 d''8 a'4~ a'32 b'32 c''16 | b'16 a'16 g'16 fis'16 e'8 cis''4~ cis''32 d''32 e''16 | d''16 cis''16 b'16 a'16 g''8 b'4 cis''8 | d''8~ d''32 e''32 d''32 cis''32 d''2 | 
      a'4 a'4~ a'16 a'32 b'32 c''32 d''32 e''16 | d''8 b'8 g'4. g''8 | e''8. fis''32 dis''32 e''4. a''32 b''32 a''32 g''32 | a''8. fis''16 dis''4. b'8 | 
      g''8. fis''16 e''4~ e''16 b'16 c''32 b'32 a'32 b'32 | g''32 e''16. fis''32 dis''16. e''4~ e''16 g'16 fis'16 e'16 | fis'8. e''16 dis''8 a''8 g''8 fis''8 | e''8. fis''32 dis''32 e''2 | 
      e''8 c''8 a'4. b'16 c''16 | d''32 c''32 b'16 c''32 b'32 a'16 g'4. a'16 b'16 | c''16 d''16 c''16 b'16 c''16 a'16 e'16 a'16 c''4~ | c''16 d''16 c''16 b'16 c''16 a'16 fis'16 a'16 c''16 e''16 d''16 c''16 | 
      b'16 c''16 b'16 a'16 b'16 g'16 d'16 g'16 b'16 g'16 c''16 d''16 | e''16 f''16 e''16 d''16 e''16 c''16 g'16 c''16 e''16 c''16 fis''16 g''16 | a''16 c''16 b'16 a'16 b'16 c''16 d''16 g'16 b'16 a'16 g'16 fis'16 | g'4~ g'16 d'16 g'16 fis'16 g'4 |`,
  },
  {
    id: "satie-gnossienne-1", title: "Gnossienne số 1", source: "Erik Satie, 1893, phần đầu", country: "au-my", kind: "co-dien", key: "Fm", meter: "4/4", tempo: 76, film: "The Painted Veil (2006)", cut: 13,
    chords: "Fm | Fm | Fm | Fm | Fm | Fm | Cm | Fm | Fm | Bbm | Bbm | Fm | Fm | Fm | Fm | Fm | Fm | Fm | Fm | Bbm | Bbm | Fm | Fm",
    melody: ly`
      r4 c''8 ees''8 d''4 c''4 | b'2 b'2 | r4 c''8 ees''8 d''4 c''4 | f''2 f''2 | 
      r4 c''8 ees''8 d''4 c''4 | b'2 g'2 | g'4 g'2~ g'8 r8 | g'4 f'2.~ | 
      f'1 | bes'2 g'2 | bes'2 g'2 | g'4 f'2.~ | 
      f'1 | r8 c''8 d''8 e''8 f''8 g''8 b''8 g''8 | f''4 f''2. | f''2 e''2 | 
      c''2 b'2 | g'4 f'2.~ | f'1 | bes'2 g'2 | 
      bes'2 g'2 | g'4 f'2.~ | f'1 |`,
  },
  {
    id: "mozart-lacrimosa", title: "Lacrimosa", source: "Wolfgang Amadeus Mozart, Requiem K. 626, tám ô đầu", country: "au-my", kind: "co-dien", key: "Dm", meter: "12/8", tempo: 44, also: "Requiem giọng Rê thứ", film: "Amadeus (1984)", borrowed: "Lacrymosa (Evanescence, 2006)",
    chords: "Dm Dm A7/E A7 | Dm Em7b5 Dm A7 | Dm Dm/F Em7b5 A7 | Dm Dm/F Em7b5 A7 | Dm A Dm C | F E Am G | Cm C7/Bb F/A D7 | G/B Bb7 Dm/A A",
    melody: ly`
      r8 cis''8 d''8 r8 a''8 bes''8 r8 d''8 cis''8 r8 c'''8 bes''8 | r8 a''8 d'''8 r8 bes''8 g''8 r8 e''8 f''8 r8 a''8 cis''8 | a'4.~ a'8 f''8 d''8 d''4. cis''8 r8 r8 | a'4.~ a'8 f''8 d''8 d''4. cis''8 r8 r8 | 
      d'8 r8 r8 e'8 r8 r8 f'8 r8 r8 g'8 r8 r8 | a'8 r8 r8 b'8 r8 r8 c''8 r8 r8 d''8 r8 r8 | ees''4. e''4. f''4. fis''4. | g''4. gis''4. a''4. a'8 r8 r8 |`,
  },
  {
    id: "bach-toccata-bwv565", title: "Toccata giọng Rê thứ", source: "Johann Sebastian Bach, BWV 565, phần mở đầu", country: "au-my", kind: "co-dien", key: "Dm", meter: "4/4", tempo: 72, also: "Toccata and Fugue in D minor", film: "Fantasia (1940)", cut: 9, tempo1: 56, unison: [0,1,2,5,6,7,8,9,10,11,12,13,14,15,16,17,18],
    chords: "NC | NC | NC | C#dim7 | C#dim7:2 D:2 | NC | Dm | Dm | Dm | NC | Dm | Dm | Dm | NC | Edim Dm | C Bb | Am Gm | F Edim | Dm A7 | C#dim7 | C#dim7 | A7 | Dm",
    melody: ly`
      a''4 r16 g''32 f''32 e''32 d''32 cis''16 d''8 r4. | a'4 r16 e'16 f'16 cis'16 d'8 r4. | a'4 r16 g'32 f'32 e'32 d'32 cis'16 d'8 r4. | cis'8 e'8 g'8 bes'8 cis''8 e''4.~ | 
      e''2 d''2 | r2. r8 cis'8 | \t { d'8 e'8 cis'8 } \t { d'8 e'8 cis'8 } \t { d'8 e'8 cis'8 } d'8 e'8 | \t { f'8 g'8 e'8 } \t { f'8 g'8 e'8 } \t { f'8 g'8 e'8 } f'8 g'8 | 
      \t { a'8 bes'8 g'8 } \t { a'8 bes'8 g'8 } \t { a'8 bes'8 g'8 } a'8 r8 | r2. r8 cis''8 | \t { d''8 e''8 cis''8 } \t { d''8 e''8 cis''8 } \t { d''8 e''8 cis''8 } d''8 e''8 | \t { f''8 g''8 e''8 } \t { f''8 g''8 e''8 } \t { f''8 g''8 e''8 } f''8 g''8 | 
      \t { a''8 bes''8 g''8 } \t { a''8 bes''8 g''8 } \t { a''8 bes''8 g''8 } a''8 r8 | r2. r8 a''8 | \t { g''8 bes''8 e''8 } \t { g''8 bes''8 e''8 } \t { f''8 a''8 d''8 } \t { f''8 a''8 d''8 } | \t { e''8 g''8 c''8 } \t { e''8 g''8 c''8 } \t { d''8 f''8 bes'8 } \t { d''8 f''8 bes'8 } | 
      \t { c''8 e''8 a'8 } \t { c''8 e''8 a'8 } \t { bes'8 d''8 g'8 } \t { bes'8 d''8 g'8 } | \t { a'8 c''8 f'8 } \t { a'8 c''8 f'8 } \t { g'8 bes'8 e'8 } \t { g'8 bes'8 e'8 } | \t { f'8 a'8 d'8 } \t { f'8 a'8 d'8 } \t { e'8 g'8 cis'8 } \t { e'8 g'8 cis'8 } | r2 cis'8 e'8 g'8 bes'8 | 
      bes'2~ bes'16 a'16 g'16 f'16 e'16 d'16 cis'16 b16 | cis'8 a8 cis'8 e'16 g'16 f'4. e'8 | f'1 |`,
  },
  {
    id: "vivaldi-winter-allegro", title: "Mùa đông, chương 1", source: "Antonio Vivaldi, op. 8 số 4, violin độc tấu và đoạn hòa tấu", country: "au-my", kind: "co-dien", key: "Fm", meter: "4/4", tempo: 80, also: "Winter, Bốn mùa, The Four Seasons", film: "Oldboy (2003)", from: 2,
    chords: "Cm | Cm | Cm | Cm | Cm | Cm | Cm | NC | Fm Bbm/F | Fm/Eb Bbm/Db | Bdim/D C7 | Fm Bbm7 | Eb7 Ab | Db Gm7b5 | C7 Fm",
    melody: ly`
      c''32 c'''32 c'''32 g''32 g''32 ees''32 ees''32 c''32 c''32 c'''32 c'''32 g''32 g''32 ees''32 ees''32 c''32 c''32 c'''32 bes''32 aes''32 g''32 f''32 ees''32 d''32 c''32 c'''32 bes''32 aes''32 g''32 f''32 ees''32 d''32 | c''32 g'32 c''32 ees''32 c''32 g'32 c''32 ees''32 c''32 g'32 c''32 ees''32 c''32 g'32 c''32 ees''32 c'2 | g'8 g'8 g'8 g'8 ees''32 ees'''32 ees'''32 c'''32 c'''32 g''32 g''32 ees''32 ees''32 ees'''32 ees'''32 c'''32 c'''32 g''32 g''32 ees''32 | ees''32 ees'''32 d'''32 c'''32 b''32 a''32 g''32 f''32 ees''32 ees'''32 d'''32 c'''32 b''32 a''32 g''32 f''32 ees''32 c''32 ees''32 g''32 ees''32 c''32 ees''32 g''32 ees''32 c''32 ees''32 g''32 ees''32 c''32 ees''32 g''32 | 
      ees'2 g'8 g'8 g'8 g'8 | g''32 g'''32 g'''32 ees'''32 ees'''32 c'''32 c'''32 g''32 g''32 g'''32 g'''32 ees'''32 ees'''32 c'''32 c'''32 g''32 g''32 g'''32 f'''32 ees'''32 d'''32 c'''32 b''32 a''32 g''32 g'''32 f'''32 ees'''32 d'''32 c'''32 b''32 a''32 | g''32 ees''32 g''32 c'''32 g''32 ees''32 g''32 c'''32 g''32 ees''32 g''32 c'''32 g''32 ees''32 g''32 c'''32 c''4 r4 | des''8 des''8 des''8 des''8 e''8 e''8 e''8 e''8 | 
      f''16 f'16 f'16 f'16 f'16 f'16 f'16 f'16 f'16 f'16 f'16 f'16 f'16 f'16 f'16 f'16 | f'16 f'16 f'16 f'16 f'16 f'16 f'16 f'16 f'16 f'16 f'16 f'16 f'16 f'16 f'16 f'16 | f'16 f'16 f'16 f'16 f'16 f'16 f'16 f'16 e'16 g''32 g''32 g''32 g''32 g''32 g''32 g''16 g''16 g''16 g''16 | aes''16 c''16 aes''16 c''16 aes''16 c''16 aes''16 c''16 des''16 des''32 des''32 des''32 des''32 des''32 des''32 des''16 des''16 des''16 des''16 | 
      g''16 des''16 g''16 des''16 g''16 des''16 g''16 des''16 c''16 c''32 c''32 c''32 c''32 c''32 c''32 c''16 c''16 c''16 c''16 | f''16 c''16 f''16 c''16 f''16 c''16 f''16 c''16 bes'16 bes'32 bes'32 bes'32 bes'32 bes'32 bes'32 bes'16 bes'16 bes'16 bes'16 | e''16 bes'16 e''16 bes'16 e''16 bes'16 e''16 bes'16 f''4 r4 |`,
  },
  {
    id: "vivaldi-winter-largo", title: "Mùa đông, chương 2", source: "Antonio Vivaldi, op. 8 số 4, Largo", country: "au-my", kind: "co-dien", key: "Eb", meter: "4/4", tempo: 36, also: "Winter Largo, Bốn mùa, The Four Seasons", borrowed: "River of Dreams (Hayley Westenra, 2003)", cut: 8,
    chords: "Eb:2 Bb:2 | Bb7:2 Eb:2 | Bb7/D:2 Cm:2 | Bb:1 Eb/Bb:1 Ab:1 F7/A:1 | Bb | Eb:2 F7/Eb:2 | Bb:2 F7sus4:2 | F:2 Bb:2 | Bb:2 F:2 | F7:2 Bb:2 | Bb7:2 Eb:2 | Ab:1 Fm/Ab:1 Bb:1 Gm/Bb:1 | Cm:1 Ab/C:1 Bb:2 | Bb:1 Eb/Bb:1 Bb:2 | Bb:1 Eb/Bb:1 Bb:2 | Eb:1 Bb7:1 Eb:2 | Eb",
    melody: ly`
      ees''8 bes''16 aes''16 g''8 f''16 ees''16 f''8 bes'8 r8 bes'8 | aes''16 g''16 f''16 ees''16 d''8 aes''8 aes''8 g''8 r8 g''8 | f''8 g''16 aes''16 bes''8 c'''16 d'''16 ees''8 f''16 g''16 aes''8 bes''16 c'''16 | d''8 ees''16 f''16 g''8 aes''16 bes''16 c''8 d''16 ees''16 f''8 g''16 ees''16 | 
      d''4~ d''16 bes'16 a'16 bes'16 f''4~ f''16 bes'16 a'16 bes'16 | g''4~ g''16 bes'16 a'16 bes'16 a''4~ a''16 f''16 ees''16 f''16 | bes''8 bes'8 r8 bes''8 bes''16 a''16 g''16 f''16 ees''16 d''16 c''16 bes'16 | c''4. bes'8 bes'4 r4 | 
      bes'8 f''16 ees''16 d''8 c''16 bes'16 c''8 f'8 r8 f'8 | ees''16 d''16 c''16 bes'16 a'8 ees''8 ees''8 d''8 r8 bes'8 | aes''16 g''16 f''16 ees''16 d''8 aes''8 aes''8 g''8 r8 g''8 | c''8 d''16 ees''16 f''8 g''16 aes''16 d''8 ees''16 f''16 g''8 aes''16 bes''16 | 
      ees''8 f''16 g''16 aes''8 bes''16 c'''16 d''4 r8 d''16 ees''16 | f''16 d''16 c''16 bes'16 g''16 aes''16 bes''16 g''16 f''8 bes'8 r8 d''16 ees''16 | f''16 d''16 c''16 bes'16 g''16 aes''16 bes''16 g''16 f''8 bes'8 r8 f''16 bes''16 | g''8 f''16 ees''16 d''8. ees''16 ees''2~ | 
      ees''1 |`,
  },
  {
    id: "beethoven-pathetique-adagio", title: "Sonata Pathétique, chương 2", source: "Ludwig van Beethoven, op. 13, chủ đề chính", country: "au-my", kind: "co-dien", key: "Ab", meter: "2/4", tempo: 60, also: "Pathétique, Adagio cantabile, Bi tráng", film: "The Man Who Wasn't There (2001)", borrowed: "This Night (Billy Joel, 1984)", cut: 8,
    chords: "Ab Eb7/Db | Ab/C Eb7/G | Ab Bb7/F | Eb | Eb7/Db | Ab/C F7 | Bbm Eb7 | Eb7 Ab | Ab Eb7/Db | Ab/C Eb7/G | Ab Bb7/F | Eb | Eb7/Db | Ab/C F7 | Bbm Eb7 | Eb7 Ab",
    melody: ly`
      c'4 bes4 | ees'4. des'8 | c'8 ees'8 aes'8 bes'8 | ees'4. e'8 | 
      f'4 bes8. c'32 des'32 | ees'4 a4 | des'4 c'16 bes16 aes16 g16 | bes4 aes8 r8 | 
      c''4 bes'4 | ees''4. des''8 | c''8 ees''8 aes''8 bes''8 | ees''4. e''8 | 
      f''4 bes'8. c''32 des''32 | ees''4 a'4 | des''4 c''16 bes'16 aes'16 g'16 | bes'4 aes'8 r8 |`,
  },
  {
    id: "clementi-sonatina-op36-5-rondo", title: "Sonatina op. 36 số 5, Rondo", source: "Muzio Clementi, chủ đề chương cuối", country: "au-my", kind: "co-dien", key: "G", meter: "2/4", tempo: 112, pickup: 1, borrowed: "A Groovy Kind of Love (Phil Collins, 1988)", cut: 8, tempo1: 63,
    chords: "G | D7 | G | D | D7/F# | G | D7 | G | G | D7/A | G | D | D7/F# | G | D7 | G",
    melody: ly`
      g''16 a''16 b''16 c'''16 | d'''4 c'''16 b''16 a''16 g''16 | fis''4 g''16 fis''16 e''16 d''16 | g''8 g''8 a''16 g''16 fis''16 g''16 | 
      a''4 a''16 b''16 c'''16 d'''16 | e'''4 d'''16 c'''16 b''16 a''16 | d'''8 d'''8 c'''16 b''16 a''16 g''16 | c'''8 c'''8 b''16 a''16 g''16 fis''16 | 
      g''8 r8 g'16 a'16 b'16 c''16 | d''4 c''16 b'16 a'16 g'16 | fis'4 g'16 fis'16 e'16 d'16 | g'8 g'8 a'16 g'16 fis'16 g'16 | 
      a'4 a'16 b'16 c''16 d''16 | e''4 d''16 c''16 b'16 a'16 | d''8 d''8 c''16 b'16 a'16 g'16 | c''8 c''8 b'16 a'16 g'16 fis'16 | 
      g'8 g'8 r4 |`,
  },
  {
    id: "brahms-symphony3-allegretto", title: "Giao hưởng số 3, chương 3", source: "Johannes Brahms, op. 90, Poco allegretto, chủ đề", country: "au-my", kind: "co-dien", key: "Cm", meter: "3/4", tempo: 84, pickup: 1, also: "Symphony No. 3", borrowed: "Love of My Life (Santana, 1999)",
    chords: "Cm | Fm | Cm | Fm | Bdim | Cm | Fm/Ab:2 G:1 | G:1 Cm:1 C7/Bb:1 | Fm/Ab:1 Bb/F:1 Fm/Ab:1 | Bb:1 Ebmaj7:1 Ddim/F:1 | Ab:1 Cm/G:1 D/F#:1 | G7/F:1 Cm/Eb:1 Ddim:1",
    melody: ly`
      c'8. d'16 | ees'2. | g'8. f'16 d'4 c'8. d'16 | ees'2. | 
      bes'8. aes'16 d'4 d'8. ees'16 | f'2 aes'8. g'16 | ees'2 g'8. f'16 | c'4. d'16 c'16 b8 c'8 | 
      d'4 ees'4 e'4 | f'4 bes'4. aes'8 | d'4 g'4. f'8 | \t { c'16 d'16 c'16 } b16 c'16 ees'4 d'4 | 
      g'2. |`,
  },
  {
    id: "tchaikovsky-symphony5-horn", title: "Giao hưởng số 5, chương 2", source: "Pyotr Ilyich Tchaikovsky, op. 64, giai điệu kèn cor", country: "au-my", kind: "co-dien", key: "D", meter: "12/8", tempo: 54, pickup: 1.5, also: "Symphony No. 5, Andante cantabile", borrowed: "Annie's Song (John Denver, 1974)", cut: 8,
    chords: "A7 | D | G | D | A7 | D | E7 | A | Em | A7 | D | D/A | Em | A7 | D | F#m",
    melody: ly`
      d'8 cis'8 b8 | d'4. cis'2. a8 b8 cis'8 | e'4. d'2. d'8 e'8 fis'8 | g'4. g'4 g'8 g'4.~ g'4 g'8 | 
      g'4. fis'4. r4. d'8 cis'8 b8 | d'4. cis'2. a8 b8 cis'8 | e'4. d'2. d'8 e'8 fis'8 | gis'4. gis'4 gis'8 gis'4.~ gis'4 gis'8 | 
      gis'8 b'8 a'8 a'2. fis'8 g'8 a'8 | a'4. b2. e'8 fis'8 g'8 | g'4. a2. d'8 e'8 fis'8 | fis'4. fis'4 fis'8 fis'4.~ fis'4 e'8 | 
      b'8. a'8.~ a'8 a8 b8 cis'8 d'8 e'8 fis'8 g'8 a'8 | a'4. b2. e'8 fis'8 g'8 | g'4. a2. d'8 e'8 fis'8 | fis'4. fis'4 fis'8 fis'4.~ fis'4 e'8 | 
      d'4. cis'4. r2. |`,
  },
  {
    id: "faure-pavane", title: "Pavane", source: "Gabriel Fauré, op. 50, chủ đề", country: "au-my", kind: "co-dien", key: "F#m", meter: "4/4", tempo: 72, borrowed: "Natural (S Club 7, 2000)", cut: 8,
    chords: "F#m D | E C#m | D Bm | C#7 | F#m | Bm7 E | A D | C#m C#7 | F#m D | E C#m | D Bm | C#7 | A A7 | F#m E | D C#7 | F#m",
    melody: ly`
      fis'4~ fis'8. gis'16 a'4~ a'8. b'16 | a'8 gis'8 a'8 fis'8 gis'4~ gis'8. a'16 | gis'8 fis'8 gis'8 e'8 fis'4. eis'8 | cis'1 | 
      cis''4~ cis''8. d''16 e''4~ e''8. fis''16 | e''8 d''8 e''8 cis''8 d''4~ d''8. e''16 | d''8 cis''8 d''8 b'8 cis''4. bis'8 | cis''2. r4 | 
      fis'4~ fis'8. gis'16 a'4~ a'8. b'16 | a'8 gis'8 a'8 fis'8 gis'4~ gis'8. a'16 | gis'8 fis'8 gis'8 e'8 fis'4. eis'8 | cis'1 | 
      a'4~ a'8. b'16 cis''4~ cis''8. d''16 | cis''8 b'8 cis''8 a'8 b'4~ b'8. cis''16 | a'8 gis'8 a'8 fis'8 fis'4 eis'4 | fis'2. r4 |`,
  },
  {
    id: "saint-saens-swan", title: "Thiên nga", source: "Camille Saint-Saëns, Lễ hội muông thú, rút gọn", country: "au-my", kind: "co-dien", key: "G", meter: "3/4", tempo: 80, also: "The Swan, Le Cygne",
    chords: "G | G | Gdim7 | F#7/G | F#7 | F#7 | Bm | Bm | G | G | Am/G | Am/G | Am/G | D7/G | G7/F | E7 | Am | D7/F# | G/B | Am7 | G/D | G/D | Em7/D | D7 | G | G",
    melody: ly`
      g''4 fis''4 b'4 | e''4 d''4 g'4 | ais'2~ ais'8 b'8 | cis''2. | 
      fis'4. gis'8 ais'8 b'8 | cis''8 d''8 e''8 fis''8 gis''8 ais''8 | d'''2.~ | d'''8 r2 r8 | 
      g''4 fis''4 b'4 | e''4 d''4 g'4 | a'2~ a'8 b'8 | c''2 r4 | 
      e'2 fis'8 g'8 | a'8 b'8 c''8 d''8 e''8 fis''8 | b''2.~ | b''2. | 
      b''4 a''4 e''4 | g''4 fis''4 c''4 | e''4 d''4 g'4 | a'4 b'4 g'4 | 
      b'2. | c''4 d''4 b'4 | e''2. | e''4 fis''4 d''4 | 
      g''2.~ | g''2. |`,
  },
  {
    id: "massenet-meditation-thais", title: "Méditation từ Thaïs", source: "Jules Massenet, phần đầu", country: "au-my", kind: "co-dien", key: "D", meter: "4/4", tempo: 60, also: "Meditation",
    chords: "D | D | D | G | Em | Em A7 | A7 G/B | A7/C# Bbdim/Db | D | D | D | C/E | B7 | Em | D/A Bm | Em/A | Em/A | Em7 A7 | D",
    melody: ly`
      fis''2~ fis''8 d''8 \t { a'8 d''8 fis''8 } | b''2 cis'''4 d'''4 | d''4. e''8 fis''16 g''16 fis''16 e''16 a''8 a'8 | b'2. cis''8 d''8 | 
      fis''8 e''8 g''4~ g''4 dis''8 e''8 | fis''8 g''8 a''8 b''8 b''4 b'4 | cis''2 d''4 e''16 d''16 cis''16 d''16 | e''2 f''2 | 
      fis''2~ fis''8 d''8 \t { a'8 d''8 fis''8 } | b''2 cis'''4 d'''4 | fis''2~ fis''8 d''8 a'16 d''16 fis''16 a''16 | c'''2 d'''4 e'''4 | 
      fis'''2~ fis'''8 dis'''8 \t { b''8 fis''8 dis''8 } | \t { a''8~ a''8 g''8 } \t { e''8 b'8 g'8 } \t { fis''8~ fis''8 e''8 } \t { b'8 g'8 e'8 } | \t { d''8~ d''8 a'8 } \t { fis'8 d'8 a8 } b4 cis'8 d'8 | e'2 fis'4 g'4 | 
      e'4 fis'4 b4 e'4 | d'2 cis'2 | d'1 |`,
  },
  {
    id: "mozart-symphony-40", title: "Giao hưởng số 40, chương 1", source: "Wolfgang Amadeus Mozart, K. 550, chủ đề đầu", country: "au-my", kind: "co-dien", key: "Gm", meter: "4/4", tempo: 200, pickup: 1, also: "Symphony No. 40", borrowed: "不想長大 (S.H.E, 2005)", cut: 8, tempo1: 112,
    chords: "Gm | Gm | Gm | Gm | Gm | D7/F# | D7 | Gm | D7/C | Gm/Bb | D7/C | Gm/Bb | Em7b5 | Eb7 | D",
    melody: ly`
      ees''8 d''8 | d''4 ees''8 d''8 d''4 ees''8 d''8 | d''4 bes''4 r4 bes''8 a''8 | g''4 g''8 f''8 ees''4 ees''8 d''8 | 
      c''4 c''4 r4 d''8 c''8 | c''4 d''8 c''8 c''4 d''8 c''8 | c''4 a''4 r4 a''8 g''8 | fis''4 fis''8 ees''8 d''4 d''8 c''8 | 
      bes'4 bes'4 r4 bes''8 a''8 | a''4 c'''4 fis''4 a''4 | g''4 d''4 r4 bes''8 a''8 | a''4 c'''4 fis''4 a''4 | 
      g''4 bes''4 a''8 g''8 f''8 ees''8 | d''1 | cis''1 | d''2 r4 r4 |`,
  },
  {
    id: "beethoven-symphony-7-allegretto", title: "Giao hưởng số 7, chương 2", source: "Ludwig van Beethoven, op. 92, Allegretto, chủ đề", country: "au-my", kind: "co-dien", key: "Am", meter: "2/4", tempo: 66, also: "Symphony No. 7", film: "The King's Speech (2010)", borrowed: "Figlio perduto (Sarah Brightman, 2000)", cut: 16,
    chords: "Am | E/G# | E | Am | Am | C/G | G | C | C | B | Bm | A Am | Am | E/G# Am | E | Am | Am | E/G# | E7 | Am | Am | C/G | G7 | C | C | B | Bm | A Am | Am | E/G# Am | E7 | Am",
    melody: ly`
      e'4 e'8 e'8 | e'4 e'4 | e'4 e'8 e'8 | e'4 e'4 | 
      e'4 e'8 fis'8 | g'4 g'4 | g'4 g'8 g'8 | g'4 r4 | 
      g'4 g'8 a'8 | b'4 b'4 | fis'4 fis'8 gis'8 | a'4 a'4 | 
      e'4 e'8 e'8 | e'4 e'4 | e'4 fis'8 gis'8 | a'4 r4 | 
      c''2 | b'2 | d''4. c''16 b'16 | b'8 c''8 c''4 | 
      c''4. c''16 d''16 | dis''8 e''8 e''8 e''8 | f''4. e''16 d''16 | d''8 e''8 e''4 | 
      e''2 | dis''2 | d''8 b'16 cis''16 d''8 e''16 d''16 | d''8 cis''8 c''4 | 
      c''2 | b'4 c''4 | d''4. c''16 b'16 | a'4 r4 |`,
  },
  {
    id: "bach-cello-suite-1-prelude", title: "Cello Suite số 1, Prélude", source: "Johann Sebastian Bach, BWV 1007, 10 ô đầu", country: "au-my", kind: "co-dien", key: "G", meter: "4/4", tempo: 66, film: "The Pianist (2002), Master and Commander (2003)", from: 2,
    chords: "G | C/G | D7/G | G | G:1 Em:3 | A7/C# | D | Em | A7 | D",
    melody: ly`
      g'16 d''16 b''16 a''16 b''16 d''16 b''16 d''16 g'16 d''16 b''16 a''16 b''16 d''16 b''16 d''16 | g'16 e''16 c'''16 b''16 c'''16 e''16 c'''16 e''16 g'16 e''16 c'''16 b''16 c'''16 e''16 c'''16 e''16 | g'16 fis''16 c'''16 b''16 c'''16 fis''16 c'''16 fis''16 g'16 fis''16 c'''16 b''16 c'''16 fis''16 c'''16 fis''16 | g'16 g''16 b''16 a''16 b''16 g''16 b''16 g''16 g'16 g''16 b''16 a''16 b''16 g''16 b''16 fis''16 | 
      g'16 e''16 b''16 a''16 b''16 g''16 fis''16 g''16 e''16 g''16 fis''16 g''16 b'16 d''16 cis''16 b'16 | cis''16 g''16 a''16 g''16 a''16 g''16 a''16 g''16 cis''16 g''16 a''16 g''16 a''16 g''16 a''16 g''16 | fis''16 a''16 d'''16 cis'''16 d'''16 a''16 g''16 a''16 fis''16 a''16 g''16 a''16 d''16 fis''16 e''16 d''16 | e'16 b'16 g''16 fis''16 g''16 b'16 g''16 b'16 e'16 b'16 g''16 fis''16 g''16 b'16 g''16 b'16 | 
      e'16 cis''16 d''16 e''16 d''16 cis''16 b'16 a'16 g''16 fis''16 e''16 d'''16 cis'''16 b''16 a''16 g''16 | fis''16 e''16 d''16 d'''16 a''16 d'''16 fis''16 a''16 d''16 e''16 fis''16 a''16 g''16 fis''16 e''16 d''16 |`,
  },
  {
    id: "delibes-flower-duet", title: "Song ca Hoa", source: "Léo Delibes, Lakmé, giai điệu bè cao", country: "au-my", kind: "co-dien", key: "B", meter: "6/8", tempo: 40, also: "Flower Duet, Lakmé", film: "The Hunger (1983)", cut: 8,
    chords: "B E | B E | B | G#m F#/A# | B E | B E | B | G#m B | F# | F#6 D#m | F# | F# | E | E | Em | Em | B | F#dim | C#m7 | C#m7/F# | B E | B E | B/F# | G#m F#7sus4 | B",
    melody: ly`
      r8 dis''4 dis''8 cis''16 dis''16 e''8 | r8 dis''4 dis''8 cis''16 dis''16 e''8 | r8 dis''16 e''16 dis''16 e''16 fis''16 gis''16 fis''16 e''16 dis''16 cis''16 | b'16 cis''16 b'16 cis''16 b'16 cis''16 ais'4. | 
      r8 dis''4 dis''8 cis''16 dis''16 e''8 | r8 dis''4 dis''8 cis''16 dis''16 e''8 | r8 dis''16 e''16 dis''16 e''16 fis''16 gis''16 fis''16 e''16 dis''16 cis''16 | b'16 cis''16 b'16 cis''16 b'16 cis''16 dis''4. | 
      r8 cis''4 cis''8 cis''16 fis''16 fis''16 cis''16 | r8 dis''4 dis''8 dis''16 ais'16 ais'16 dis''16 | r8 cis''4 cis''8 cis''16 fis''16 fis''16 cis''16 | r8 cis''16 fis''16 fis''16 cis''16 r8 fis''4 | 
      gis''4.~ gis''16 e''16 b'16 gis'16 b'16 e''16 | gis''8 b''4 gis''4 e''16 r16 | e''4.~ e''16 b'16 g'16 e'16 g'16 b'16 | e''8 g''4 e''4 b'8 | 
      dis''4. dis''8 gis''8 dis''8 | fis''4. fis''8 gis''8 dis''8 | fis''8 e''8 gis'8 r8 e''8 gis'8 | r8 e''8 gis'8 e''8 gis'8 e''8 | 
      r8 dis''4 dis''8 cis''16 dis''16 e''8 | r8 dis''4 dis''8 cis''16 dis''16 e''8 | r8 dis''16 e''16 dis''16 e''16 fis''16 gis''16 fis''16 e''16 dis''16 cis''16 | b'16 cis''16 b'16 cis''16 b'16 cis''16 b'8 cis''8 b'8 | 
      fis''2. |`,
  },
  {
    id: "puccini-o-mio-babbino-caro", title: "O mio babbino caro", source: "Giacomo Puccini, Gianni Schicchi", country: "au-my", kind: "co-dien", key: "Ab", meter: "6/8", tempo: 40, film: "A Room with a View (1985)",
    chords: "Ab | Fm7/C Ab/C | Ab Fm7 | Ab/C Ab | Eb Bbm7 | Fm7 | Bb7 | Eb Eb7 | Ab Ab/Eb | Fm7/C Ab/C | Ab Fm7 | Ab/C Ab | Db Eb7/Bb | Cm Fm | Db Bbm7 | Fm | Bbm7 Eb7 | Ab/C Db/F | Bbm7 | Bbm7 Eb7 | Ab",
    melody: ly`
      aes'8 aes'8 aes'8 c''4 g'8 | f'4. ees'4. | aes'8 bes'8 c''8 aes'4 aes''8 | ees''4. ees''4 c''8 | 
      ees''4 bes'8 des''4 c''8 | aes'4. aes'4. | aes'8 bes'8 c''8 aes'4 g'8 | bes'4. bes'4 ees'8 | 
      aes'4. c''8 aes'8 g'8 | f'4. ees'4. | aes'8 bes'8 c''8 aes'4 aes''8 | ees''4. ees''4 f''8 | 
      aes''4 f''8 ees''4 des''8 | ees''4. c''4. | aes'8 bes'8 c''8 aes'4 f'8 | aes'4. aes'8 r8 f''8 | 
      aes''4 f''8 ees''4 des''8 | aes''4 ees''8 des''4 c''8 | f''2.~ | f''4 des''8 c''4 bes'8 | 
      aes'4. r4. |`,
  },
  {
    id: "puccini-nessun-dorma", title: "Nessun dorma", source: "Giacomo Puccini, Turandot, rút gọn", country: "au-my", kind: "co-dien", key: "G", meter: "4/4", tempo: 56, film: "Bend It Like Beckham (2002), The Killing Fields (1984)", borrowed: "A Love So Beautiful (Roy Orbison, 1989)", cut: 9,
    chords: "G:3 Ebm6:1 | G:3 Ebm6:1 | G | G:3 Ebm6:1 | G:3 Ebm6:1 | G:2 Ebm6:2 | G:3 Ebm6:1 | G:3 Ebm6:1 | G | D:3 D/F#:1 | G | Em7:3 Gmaj7:1 | A:1 Bm7:1 A/C#:2 | D/F# | Em7 | D/A:2 A7sus4:1 A7:1 | G | A:1 Bm7:1 A/C#:2 | D/F# | Em7 | D/A:2 A7sus4:1 A7:1 | G | G | D",
    melody: ly`
      r2 r4 d''8. d''16 | d''4 d''4 r4 d'8. d'16 | d'4 d'4 r2 | r4 r8 d''8 d''8 d''8 d''8. c''16 | 
      b'4 b'4 \t { b'8 b'8 b'8 } bes'8. fis'16 | g'4 g'4 fis''4 fis''8. e''16 | d''4 d''8 d''8 d''8 d''8 d''8. c''16 | b'4 b'4~ b'8 b'8 bes'8. fis'16 | 
      g'4 g'4~ g'8 r8 r4 | r8 d''8 e''8 fis''8 e''8 d''8 e''8. cis''16 | b'1 | r8 e''8 fis''8 g''8 fis''8 e''8 fis''8. d''16 | 
      cis''4 d''4 e''8 e''8 fis''8 g''8 | a''2 a''4 a''8. fis''16 | fis''2~ fis''8 fis''8 fis''8. d''16 | a'2 a'4 e''8. cis''16 | 
      d''4~ d''8 r8 r2 | r2 r8 e''8 fis''8 g''8 | a''4 a''4 a''8 a''8 a''8. fis''16 | fis''4 fis''4 fis''8 fis''8 fis''8. d''16 | 
      a'4 a'8 a'8 a'8 a'8 e''8. cis''16 | d''2. b'8. d''16 | g''2. d''8. b''16 | a''1 |`,
  },
  {
    id: "offenbach-barcarolle", title: "Barcarolle", source: "Jacques Offenbach, Những câu chuyện của Hoffmann, rút gọn", country: "au-my", kind: "co-dien", key: "D", meter: "6/8", tempo: 50, also: "Belle nuit, ô nuit d'amour", film: "Life Is Beautiful (1997), Titanic (1997)", borrowed: "Tonight Is So Right for Love (Elvis Presley, 1960)", cut: 16,
    chords: "D | A7 | A7 | D | D | A7 | A7 | D | D | A | A7 D | D | D | A | A7 D | D | D | A7 | A7 | D | D | A7 | A7 | D",
    melody: ly`
      fis'4 g'8 g'4 fis'8 | fis'8 e'8 g'8 g'4 fis'8 | fis'8 e'8 g'8 g'4 fis'8 | fis'4.~ fis'4 r8 | 
      fis'4 g'8 g'4 fis'8 | fis'8 e'8 g'8 g'4 fis'8 | fis'8 e'8 g'8 g'4 fis'8 | fis'2. | 
      a'4 b'8 b'4 cis''8 | cis''4 d''8 d''4 cis''8 | cis''4 b'8 b'4 a'8 | a'4.~ a'4 r8 | 
      a'4 b'8 b'4 cis''8 | cis''4 d''8 d''4 cis''8 | cis''4 b'8 b'4 a'8 | a'4.~ a'4 r8 | 
      fis'4 g'8 g'4 fis'8 | fis'8 e'8 g'8 g'4 fis'8 | fis'8 e'8 g'8 g'4 fis'8 | fis'4.~ fis'4 r8 | 
      fis'4 g'8 g'4 fis'8 | fis'8 e'8 g'8 g'4 fis'8 | fis'8 e'8 g'8 g'4 fis'8 | fis'2. |`,
  },
  {
    id: "mozart-sullaria", title: "Sull'aria", source: "Wolfgang Amadeus Mozart, Đám cưới Figaro, giai điệu bè cao, rút gọn", country: "au-my", kind: "co-dien", key: "Bb", meter: "6/8", tempo: 56, also: "Letter Duet, Song ca viết thư", film: "The Shawshank Redemption (1994)", cut: 10,
    chords: "Bb F7 | Bb F7 | Bb | Bb F7 | Bb F7 | Bb | F7 | Bb | F7 Bb | F | F | C7 | Dm F | G7 C7 | F Gm | F C7 | F F7 | Bb F7 | Bb F7 | Bb F7 | Bb F7 | Bb | F7 Bb | F Cm | Bb F7 | Bb",
    melody: ly`
      bes'4. c''4. | d''8 bes'8 f''8 ees''8 c''8 a'8 | bes'8 d''8 bes'8 f'4. | bes'4. c''4. | 
      d''8 bes'8 f''8 ees''8 c''8 a'8 | bes'8 d''8 bes'8 f'4. | c''8 ees''8 c''8 f'4. | f''8 d''8 f''8 bes''4. | 
      ees''8 c''8 f''8 d''8 bes'8 f''8 | f''4 c''8 c''4 r8 | c''4.~ c''4 f''8 | f''8 e''8 d''8 d''8 c''8 bes'8 | 
      a'4. r4. | g'4.~ g'8 a'8 bes'8 | c''8 f''8 a'8 g'8 bes'8 d''8 | c''8 a'8 c''8 bes'8 a'8 g'8 | 
      f'4.~ f'8 g'8 a'8 | bes'4. c''4. | d''8 bes'8 f''8 ees''8 c''8 a'8 | bes'4. c''4. | 
      d''8 bes'8 f''8 ees''8 c''8 a'8 | bes'8 d''8 bes'8 f'8 d''8 f''8 | ees''8 c''8 f''8 d''8 bes'8 f''8 | f''4 c''8 c''8 ees''8 g''8 | 
      f''8 d''8 bes'8 f'8 g'8 a'8 | bes'4 r8 r4. |`,
  },
  {
    id: "mozart-clarinet-concerto-adagio", title: "Clarinet Concerto, chương 2", source: "Wolfgang Amadeus Mozart, K. 622, Adagio, chủ đề", country: "au-my", kind: "co-dien", key: "D", meter: "3/4", tempo: 50, film: "Out of Africa (1985)", cut: 8,
    chords: "D | A7:1 D:2 | D | A7:1 D:2 | A:2 D/A:1 | A:2 Bm/D:1 | A/E:2 E7:1 | A | D | G | Em7 | A | F#m:1 G:1 A:1 | Bm:1 A7/C#:1 D:1 | Em7/G:1 D/A:1 A7:1 | D",
    melody: ly`
      a'4 d''4. fis''8 | fis''8 e''8 d''4 r4 | a'4. d''8 fis''8 a''8 | a''8 g''8 fis''4 r4 | 
      e''4. a''8 fis''8 a''8 | e''4. a''8 b'8 fis''8 | a'2 b'8. a'16 | a'4 r4 r4 | 
      fis''4. e''8 d''8 cis''8 | b'4 r4 r4 | g''4. fis''8 e''8 d''8 | cis''4 r4 r4 | 
      a''4. g''8 fis''8 e''8 | d''8 g''8 g''4. fis''8 | fis''16 e''16 g''16 e''16 d''4 e''8. d''16 | d''4 r4 r4 |`,
  },
  {
    id: "mascagni-intermezzo", title: "Cavalleria rusticana: Intermezzo", source: "Pietro Mascagni, chủ đề chính", country: "au-my", kind: "co-dien", key: "F", meter: "3/4", tempo: 54, film: "The Godfather Part III (1990), Raging Bull (1980)", cut: 8,
    chords: "F:2 C/E:1 | Dm:2 F/C:1 | Bb:2 Gm7:1 | C7 | Gm:2 Bb:1 | F:2 Dm:1 | F/C:2 C7:1 | F | Bb:2 Gm7:1 | C7 | Bb/D:2 Gm/Bb:1 | C7sus4:2 C7:1 | Dm:1 F/C:1 Bb:1 | F/A:2 Gm7:1 | F/C:2 C7:1 | F:1 F/E:1 Dm:1 | F/C:1 Bb:1 Bb/A:1 | Gm7:2 Gm/Bb:1 | F/C:2 C7:1 | F:1 F/E:1 Dm:1 | F/C:1 Bb:1 Bb/A:1 | Gm7:2 Gm/Bb:1 | F/C:2 C7:1 | F:2 F/E:1 | Dm:2 F/C:1 | Bb:2 Gm7:1 | F",
    melody: ly`
      a'2 c''4 | f'2 a'4 | d'4 d''8 c''8 bes'8 f'8 | a'2 g'4 | 
      bes'2 d'4 | a'4 c''4 f'4 | a'2 g'4 | f'2. | 
      d''4 d''8 c''8 bes'8 f'8 | a'2 g'4 | bes'4 bes'8 a'8 g'8 d'8 | f'2 e'4 | 
      f'4 g'8 a'8 bes'16 c''16 d''16 e''16 | f''4. f''8 e''8 d''8 | a'4 c''4 e'4 | f'4. f''8 f''8 f''8 | 
      f''4. f''8 f''8 f''8 | f''4. f''8 e''8 d''8 | a'4 c''4 e'4 | f'4. f''8 f''8 f''8 | 
      f''4. f''8 f''8 f''8 | f''4. f''8 e''8 d''8 | a'4 c''4 e'4 | f'4. e'8 f'8 g'8 | 
      a'4. f'8 a'8 d''8 | d''4. bes'8 d''8 f''8 | a''2. |`,
  },
  {
    id: "handel-sarabande", title: "Sarabande", source: "George Frideric Handel, HWV 437, chủ đề", country: "au-my", kind: "co-dien", key: "Dm", meter: "3/4", tempo: 60, film: "Barry Lyndon (1975)",
    chords: "Dm | A | F | C:2 D/A:1 | Gm | Dm | Bbmaj7:1 Gm/Bb:2 | A | Dm | A | F | C:2 D/A:1 | Gm:1 C7:2 | F:2 Bb:1 | Em7b5/G:1 Dm/A:1 A7:1 | Dm",
    melody: ly`
      f'4 f'4 r8 g'8 | e'4 e'4 r4 | a'4 a'4 r8 bes'8 | g'4 g'4 r8 a'8 | 
      bes'4 bes'4 r8 c''8 | a'4 a'4 r8 a'8 | d''4 d''4 r8 e''8 | cis''4 cis''4 r4 | 
      f'4 f'4 r8 g'8 | e'4 e'4 r4 | a'4 a'4 r8 bes'8 | g'4 g'4 r8 a'8 | 
      bes'4 bes'4 r8 c''8 | a'4. a'8 d''8 cis''8 | d''8 e''8 f''4 e''8. d''16 | d''4 d''4 r4 |`,
  },
  {
    id: "handel-lascia-chio-pianga", title: "Lascia ch'io pianga", source: "George Frideric Handel, Rinaldo, phần đầu", country: "au-my", kind: "co-dien", key: "F", meter: "3/4", tempo: 66, film: "Farinelli (1994)", cut: 8,
    chords: "F | Gm | C7 | F:2 Dm:1 | Bb:1 Gm:2 | C7/Bb:1 F/A:2 | Bb:1 F/C:1 C7:1 | F | F:1 Dm:2 | G | G:1 C/E:2 | Am:1 F:2 | C/G:2 G7:1 | C | F | Gm | C7 | F:2 Dm:1 | Bb:1 Gm:2 | C7/Bb:1 F/A:2 | Bb:1 F/C:1 C7:1 | F",
    melody: ly`
      a'4 a'4 r8 a'8 | bes'4 bes'4 r4 | g'4 c''4. bes'8 | bes'4 a'4 r4 | 
      d''4 d''4 \t { e''8 f''8 g''8 } | c''4 c''4 r8 f''8 | a'8. g'16 a'4 g'8. f'16 | f'2. | 
      a'4 f''4. d''8 | b'4 b'4 r4 | d''4 g''4. e''8 | c''8 b'8 c''4 r8 f''8 | 
      e''8. d''16 e''4 d''8. c''16 | c''2. | a'4 a'4 r8 a'8 | bes'4 bes'4 r4 | 
      g'4 c''4. bes'8 | bes'4 a'4 r4 | d''4 d''4 \t { e''8 f''8 g''8 } | c''4 c''4 r8 f''8 | 
      a'8. g'16 a'4 g'8. f'16 | f'2. |`,
  },
  {
    id: "rossini-william-tell", title: "William Tell", source: "Gioachino Rossini, đoạn kết khúc mở màn", country: "au-my", kind: "co-dien", key: "E", meter: "2/4", tempo: 152, pickup: 0.5, also: "William Tell Overture", film: "A Clockwork Orange (1971)", cut: 8, tempo1: 80,
    chords: "E | E | E | B7 | E | E | B7 | E | C#m | C#m | C#m:1 G#7:1 | C#m | C#m | C#m | C#m:1 F#7:1 | B | C#m | C#m | C#m:1 G#7:1 | C#m | C#m | C#m | C#m:1 F#7:1 | B7 | E | E | E | B7 | E | E | B7 | E",
    melody: ly`
      b'16 b'16 | b'8 b'16 b'16 b'8 b'16 b'16 | e''8 fis''8 gis''8 b'16 b'16 | b'8 b'16 b'16 e''8 gis''16 gis''16 | 
      fis''8 dis''8 b'8 b'16 b'16 | b'8 b'16 b'16 b'8 b'16 b'16 | e''8 fis''8 gis''8 e''16 gis''16 | b''4~ b''16 a''16 gis''16 fis''16 | 
      e''8 gis''8 e''8 gis''16 gis''16 | gis''8 gis''16 gis''16 gis''8 gis''16 gis''16 | gis''8 cis'''8 gis''8 cis'''8 | gis''8 cis'''8 gis''8 fis''8 | 
      e''8 dis''8 cis''8 gis''16 gis''16 | gis''8 gis''16 gis''16 gis''8 gis''16 gis''16 | gis''8 cis'''8 gis''8 cis'''8 | gis''8 cis'''8 b''8 ais''8 | 
      b''8 ais''8 b''8 gis''16 gis''16 | gis''8 gis''16 gis''16 gis''8 gis''16 gis''16 | gis''8 cis'''8 gis''8 cis'''8 | gis''8 cis'''8 gis''8 fis''8 | 
      e''8 dis''8 cis''8 gis''16 gis''16 | gis''8 gis''16 gis''16 gis''8 gis''16 gis''16 | gis''8 cis'''8 gis''8 cis'''8 | gis''8 cis'''8 b''8 ais''8 | 
      b''8 r8 r8 b'16 b'16 | b'8 b'16 b'16 b'8 b'16 b'16 | e''8 fis''8 gis''8 b'16 b'16 | b'8 b'16 b'16 e''8 gis''16 gis''16 | 
      fis''8 dis''8 b'8 b'16 b'16 | b'8 b'16 b'16 b'8 b'16 b'16 | e''8 fis''8 gis''8 e''16 gis''16 | b''4~ b''16 a''16 gis''16 fis''16 | 
      e''8 gis''8 e''8 r8 |`,
  },
  {
    id: "bizet-habanera", title: "Habanera", source: "Georges Bizet, Carmen", country: "au-my", kind: "co-dien", key: "Dm", meter: "2/4", tempo: 72, pickup: 1, also: "L'amour est un oiseau rebelle", film: "Trainspotting (1996), Up (2009)", cut: 16,
    chords: "Dm | Dm | Dm | Gm6/D | Gm6/D | Gm/D | A7/D | Dm | Dm | Dm | Dm | Gm6/D | Gm6/D | Gm/D | A7/D | Dm | D | D | D | D | Em7/D | Em7/D | Em7/D | Em/D:1 A7/D:1 | D | D | D | D | Em7/D | Em7/D | Em7/D | A7/D | D",
    melody: ly`
      d''8 cis''8 | \t { c''8 c''8 c''8 } b'8 bes'8 | a'8 a'16 a'16 gis'8 g'8 | \t { f'16 g'16 f'16 } e'16 f'16 g'8 f'8 | 
      e'8 r8 d''8 cis''8 | \t { c''8 c''8 c''8 } b'8 bes'8 | a'16 a'16 r16 a'16 g'8 f'8 | \t { e'16 f'16 e'16 } d'16 e'16 f'8 e'8 | 
      d'4 d''8 cis''8 | \t { c''8 c''8 c''8 } b'8 bes'8 | a'16 a'16 r16 a'16 gis'8 g'8 | \t { f'16 g'16 f'16 } e'16 f'16 g'8 f'8 | 
      e'4 d''8 cis''8 | \t { c''8 c''8 c''8 } b'8 bes'8 | a'16 a'16 r16 a'16 g'8 f'8 | \t { e'16 f'16 e'16 } d'16 e'16 f'8 e'8 | 
      d'4. r8 | d'8. a'16 d'8 e'8 | fis'8. a'16 fis'8 e'8 | d'8. e'16 fis'8 g'8 | 
      a'16 a'16 a'16 a'16 b'8 a'8 | g'8. b'16 e'8 fis'8 | g'8. b'16 g'8 fis'8 | e'8. fis'16 g'8 a'8 | 
      b'16 b'16 b'16 b'16 cis''8 b'8 | a'8. a'16 d''8 e''8 | fis''8. a'16 fis'8 e'8 | d'8. e'16 fis'8 g'8 | 
      a'16 a'16 a'16 a'16 d''8 cis''8 | g'8. b'16 e''8 fis''8 | g''8. b'16 g'8 fis'8 | e'8. fis'16 g'8 a'8 | 
      cis''16 b'16 gis'16 a'16 fis''8 e''8 | d''4 r4 |`,
  },
  {
    id: "bizet-toreador", title: "Bài ca đấu sĩ", source: "Georges Bizet, Carmen, điệp khúc", country: "au-my", kind: "co-dien", key: "F", meter: "4/4", tempo: 108, also: "Toreador Song",
    chords: "F | F | Gm:1 C7:1 F:2 | Dm:1 G7:1 C:2 | Gm/Bb | Dm | Am:2 E7:2 | A | Gm7/Bb | F/C | F/C:2 F/C:1 C7:1 | F",
    melody: ly`
      c''4 d''8. c''16 a'4 a'4 | a'8. g'16 a'8. bes'16 a'4~ a'8 r8 | bes'4 g'8. c''16 a'4~ a'8 r8 | f'4 d'8. g'16 c'4~ c'8 r8 | 
      g'2 g'8 d''8 c''8 bes'8 | a'8 g'8 a'8 bes'8 a'4~ a'8 r8 | e'4 a'4 a'4 gis'8 b'8 | e''1~ | 
      e''8 \t { d''16 e''16 d''16 } cis''8 d''8 g'8 a'8 bes'4 | r8 \t { a'16 bes'16 a'16 } f'8 d''8 c''4~ c''8 r8 | r8 \t { f'16 g'16 f'16 } c'8 bes'8 a'4 g'4 | f'4~ f'8 r8 r2 |`,
  },
  {
    id: "elgar-nimrod", title: "Nimrod", source: "Edward Elgar, Enigma Variations, op. 36, rút gọn", country: "au-my", kind: "co-dien", key: "Eb", meter: "3/4", tempo: 52, film: "Dunkirk (2017)", cut: 8,
    chords: "Eb Ab/C Fm/C | Eb/G Bbsus4 Bb7 | Eb Cm F/C | Bb Eb/Bb Bb7 | Eb:2 F7/Eb:1 | Dm G7/D F7/C | Cm:1 F7/C:2 | Cm7 F7/C Bb7 | Eb Ab/C Fm/C | Eb/G Bbsus4 Bb7 | Eb Cm F/C | Bb Eb/Bb Bb7 | Eb:2 Ab/Eb:1 | Bb7/D Gm/D Ab/C | Bb7 Fm/Ab Bb7/Ab | Eb/G Cm7b5/Gb Bb7/F | Ab/Eb Bb7/D Bb7/F | Ab/Eb Bb7/D Bb7/F | Abm/Eb Bb7/D Cm7 | Bb Ab/Bb Bb7 | Eb Ab/C Fm/C | Eb/G Bbsus4 Bb7 | Eb | Eb",
    melody: ly`
      g'8 ees'8 aes'4 f'4 | bes'4 f'4 f'8 aes'8 | g'8 bes'8 ees''4 f'4 | d''4 ees'4 f'8 aes'8 | 
      g'8 bes'8 g''4 a'4 | f''4 g'4 a'8 c''8 | ees''8 c''8 a'4. bes'8 | bes'8 g'8 f'4. aes'8 | 
      g'8 ees'8 aes'4 f'4 | bes'4 f'4 f'8 aes'8 | g'8 bes'8 ees''4 f'4 | d''4 ees'4 f'8 aes'8 | 
      g'8 bes'8 g''4 aes'4 | f''4 g'4 aes'8 c''8 | d''8 f''8 c'''4 d''4 | bes''4 c''4 d''8 f''8 | 
      aes''8 c''8 bes'4 d''8 f''8 | aes''8 c''8 bes'4 d''8 f''8 | \t { aes''8 ees''8 ces''8 } bes'4. bes'8 | bes'2. | 
      g''8 ees''8 aes''4 f''4 | bes''4 f''4. aes''8 | g''2.~ | g''4 r4 r4 |`,
  },
  {
    id: "verdi-brindisi", title: "Brindisi", source: "Giuseppe Verdi, La traviata", country: "au-my", kind: "co-dien", key: "Bb", meter: "3/4", tempo: 180, pickup: 1, also: "Libiamo ne' lieti calici, Bài ca nâng cốc", cut: 20,
    chords: "Bb | Bb | Bb | Bb | Bb | Bb | F7 | F7 | Bb | Bb | Bb | Bb | Bb | Bb | Bb | Bb | F7 | F7 | Bb | Bb | Eb | Eb | Bb | Bb | F7 | F7 | Bb | Bb | Eb/G | Eb/G | F7/A | Dm/A | A | A | Dm | F7/C | Bb | Bb | Bb | Bb | Bb/F | Bb/F | Bb/F | F7 | Bb | Bb7/Ab:1 Bb/D:1 Eb:1 | Bb/F | F7 | Bb | Bb7/Ab:1 Bb/D:1 Eb:1 | Bb/F | F7 | Bb",
    melody: ly`
      f'4 | d''2.~ | d''4 f'4 d''4 | d''4 f'4 d''4 | 
      d''4 cis''4 d''4 | f''2.~ | f''4 ees''4 d''4 | c''4 c''8 b'8 c''8 d''8 | 
      c''4 c''8 b'8 c''8 d''8 | c''2 bes'4 | f'4 r4 f'4 | d''2.~ | 
      d''4 f'4 d''4 | d''4 f'4 d''4 | d''4 cis''4 d''4 | f''2.~ | 
      f''4 ees''4 d''4 | c''4 c''8 b'8 c''8 d''8 | c''4 c''8 b'8 c''8 d''8 | bes'2 r4 | 
      r2 bes'4 | ees''2 ees''4 | ees''4 ees''8 d''8 ees''8 f''8 | ees''2 d''4 | 
      d''2 f'4 | c''2 c''4 | c''4 c''8 b'8 c''8 d''8 | c''2. | 
      bes'4 r4 bes'4 | ees''2 ees''4 | ees''4 ees''8 d''8 ees''8 f''8 | ees''2. | 
      d''2 f''4 | a'2 a'4 | a'4 a'8 gis'8 a'8 bes'8 | a'2.~ | 
      a'4 c''4 f'4 | d''2.~ | d''4 f'4 d''4 | d''4 f'4 d''4 | 
      d''4 cis''4 d''4 | g''2.~ | g''4 f''4 ees''4 | d''4 d''8 cis''8 d''8 ees''8 | 
      c''4 c''8 b'8 c''8 d''8 | bes'4 d''2~ | d''4 f''4 ees''4 | d''4 d''8 cis''8 d''8 ees''8 | 
      c''4 c''8 b'8 c''8 d''8 | bes'4 d''2~ | d''4 f''4 ees''4 | d''4 d''8 cis''8 d''8 ees''8 | 
      c''4 c''8 b'8 c''8 d''8 | bes'2 r4 |`,
  },
  {
    id: "verdi-va-pensiero", title: "Va, pensiero", source: "Giuseppe Verdi, Nabucco, 16 ô đầu", country: "au-my", kind: "co-dien", key: "F#", meter: "4/4", tempo: 48, pickup: 1, also: "Hợp xướng nô lệ Do Thái", cut: 8,
    chords: "F# | C#7 | F#:2 G#m:1 G#7:1 | C#:3 C#7:1 | F# | C#7 | F# G#m F#/C# C#7 | F# | C#:2 G#:2 | C#:2 F#:2 | C#:2 G#7:2 | C#:3 C#7:1 | F# | C#7 | F# G#m F#/C# C#7 | F#",
    melody: ly`
      ais'8. gis'16 | fis'4 cis'8 r16 cis''16 cis''4 ais'8. fis'16 | \t { fis'8 eis'8 gis'8 } b'4 r4 cis'8. cis'16 | cis'4 fis'8. ais'16 ais'8. gis'16 ais'8. gis'16 | 
      fis'4 eis'4 r4 ais'8. gis'16 | fis'4 cis'8 r16 cis''16 cis''4 ais'8. fis'16 | \t { fis'8 eis'8 gis'8 } b'4 r4 cis'8. cis'16 | \t { cis'8 fis'8 ais'8 } \t { cis''8 b'8 gis'8 } fis'4 \t { eis'8 ais'8 gis'8 } | 
      fis'2 r4 ais'8. ais'16 | gis'4 \t { bis'8 ais'8 gis'8 } fis'4 \t { ais'8 gis'8 fis'8 } | eis'8. fis'16 gis'4 r4 ais'8. bis'16 | cis''4 bis'8. ais'16 \t { ais'8 gis'8 fisis'8 } \t { ais'8 gis'8 fis'8 } | 
      eis'8. dis'16 cis'2 ais'8. gis'16 | fis'4 cis'8 r16 cis''16 cis''4 ais'8. fis'16 | \t { fis'8 eis'8 gis'8 } b'4 r4 cis'8. cis'16 | \t { cis'8 fis'8 ais'8 } \t { cis''8 b'8 gis'8 } fis'4 \t { eis'8 ais'8 gis'8 } | 
      fis'2 r4 r4 |`,
  },
  {
    id: "boccherini-minuet", title: "Minuet", source: "Luigi Boccherini, ngũ tấu dây op. 11 số 5, không có trio", country: "au-my", kind: "co-dien", key: "A", meter: "3/4", tempo: 90, pickup: 1, also: "Menuet Boccherini", cut: 8,
    chords: "A | E7 | E7 | A | B7 | B7 | E:1 A:1 B7:1 | E:2 Am/E:1 | E7:2 Am:1 | E:2 Am/E:1 | E7:2 Am:1 | E:2 A/E:1 | A | E7 | E7 | A:2 D:1 | E7 | E7 | A:1 D:1 E7:1 | A",
    melody: ly`
      a''16 gis''16 a''16 b''16 | a''8 a'4 cis''4 e''8 | e''8 d''8 d''4 d''16 cis''16 d''16 e''16 | d''8 e'4 b'4 d''8 | 
      d''8 cis''8 cis''4 a''8. fis''16 | e''8 dis''8 dis''8 dis''8 a''8. fis''16 | e''8 dis''8 dis''8 dis''8 a''8. fis''16 | gis''8 e''8 cis''8 a''8 fis''4 | 
      e''4 e'8 r8 c''8. e'16 | b'8 e'8 e'8 e'8 a'8. e'16 | gis'8 e'8 e'8 e'8 c''8. e'16 | b'8 e'8 e'8 e'8 a'8. e'16 | 
      gis'8 e'8 e'8 e'8 a''16 gis''16 a''16 b''16 | a''8 a'4 cis''4 e''8 | e''8 d''8 d''4 d''16 cis''16 d''16 e''16 | d''8 e'4 b'4 d''8 | 
      d''8 cis''8 cis''4 d''8. b'16 | a'8 gis'8 gis'8 gis'8 d''8. b'16 | a'8 gis'8 gis'8 gis'8 d''8. b'16 | cis''8 a'8 fis'8 d''8 b'4 | 
      a'4 a'8 r8 r4 |`,
  },
  {
    id: "handel-halvorsen-passacaglia", title: "Passacaglia", source: "George Frideric Handel, HWV 432, theo bản của Johan Halvorsen, chủ đề và hai biến tấu", country: "au-my", kind: "co-dien", key: "Gm", meter: "4/4", tempo: 116, also: "Passacaille, Handel Halvorsen",
    chords: "Gm | Cm | F | Bb | Eb | Am7b5/C | D | Gm | Gm | Cm | F | Bb | Eb | Am7b5/C | D | Gm | Gm | Cm | F | Bb | Eb | Am7b5/C | D | Gm | Gm | Cm | F | Bb | Eb | Am7b5/C | D | Gm",
    melody: ly`
      d''4. ees''8 c''4. d''8 | ees''4. ees''8 d''4. ees''8 | c''4. f''8 ees''4. f''8 | d''4. d''8 c''4. d''8 | 
      bes'4. bes'8 a'4. bes'8 | c''4. c''8 bes'4. c''8 | a'4. d''8 c''4. d''8 | bes'4. a'8 g'2 | 
      bes'4 d''4 g''4 f''4 | ees''4 d''4 c''4 bes'4 | a'4 c''4 f''4 ees''4 | d''4 c''4 bes'4 a'4 | 
      g'4 bes'4 ees''4 d''4 | c''4 bes'4 a'4 g'4 | fis'4 a'4 d''4 c''4 | bes'4 a'4 g'2 | 
      r8 bes''8 a''8 bes''8 g''8 bes''8 f''8 bes''8 | ees''8 bes''8 d''8 bes''8 c''8 bes''8 bes'8 bes''8 | a'8 a''8 g''8 a''8 f''8 a''8 ees''8 a''8 | d''8 a''8 c''8 a''8 bes'8 a''8 a'8 a''8 | 
      g'8 g''8 f''8 g''8 ees''8 g''8 d''8 g''8 | c''8 g''8 bes'8 g''8 a'8 g''8 g'8 g''8 | a'8 g''8 fis''8 e''8 fis''8 g''8 e''8 fis''8 | g''2 r2 | 
      d''4. ees''8 c''4. d''8 | ees''4. ees''8 d''4. ees''8 | c''4. f''8 ees''4. f''8 | d''4. d''8 c''4. d''8 | 
      bes'4. bes'8 a'4. bes'8 | c''4. c''8 bes'4. c''8 | a'4. d''8 c''4. d''8 | bes'4. a'8 g'2 |`,
  },
  {
    id: "liszt-liebestraum-3", title: "Liebestraum số 3", source: "Franz Liszt, chủ đề chính", country: "au-my", kind: "co-dien", key: "Ab", meter: "3/4", tempo: 100, pickup: 1, also: "Giấc mơ tình yêu, Love Dream",
    chords: "Ab | Ab | C7/G | C7 | F7 | F7 | Bbm7b5 | Bb7 | Eb7 | Eb7 | Ab | Ab | Ab | Ab | C7/G | C7/Gb | F7 | F7 | Bb7 | Bb7 | Eb7 | Eb7 | Ab | Ab",
    melody: ly`
      ees'4 | c''2. | c''2. | c''2.~ | 
      c''2 c''4 | c''2 c''4 | des''2 c''4 | c''2. | 
      f'4 r4 f'4 | f'4 g'4 aes'4 | c''2 bes'4 | aes'2. | 
      r4 r4 ees'4 | c''2. | c''2. | c''2.~ | 
      c''2 c''4 | c''2 c''4 | des''2 c''4 | f''2. | 
      r4 r4 f'4 | f'4 g'4 aes'4 | c''2 bes'4 | aes'4 r4 r4 | 
      r4 r4 r4 |`,
  },
  {
    id: "schubert-serenade", title: "Serenade", source: "Franz Schubert, Ständchen, D. 957 số 4", country: "au-my", kind: "co-dien", key: "Dm", meter: "3/4", tempo: 66, also: "Dạ khúc, Ständchen",
    chords: "Dm | Gm6/Bb | A7 | Dm | Dm | Gm6/Bb | C7 | F | A7 | Dm | Bb | F | C7 | F | A7 | D | G | D | A7 | D",
    melody: ly`
      \t { a'8 bes'8 a'8 } d''4. a'8 | \t { g'8 a'8 g'8 } d''4 g'8 r8 | a'4. g'8 \t { g'8 f'8 e'8 } | f'2 r4 | 
      \t { a'8 bes'8 a'8 } f''4. a'8 | \t { g'8 a'8 g'8 } e''4. d''8 | c''4. bes'8 \t { bes'8 a'8 g'8 } | a'2 r4 | 
      a'8. cis''16 f''4. e''8 | d''8. a'16 f'4. d'8 | \t { bes'8 a'8 bes'8 } d''4. bes'8 | a'2. | 
      \t { g'8 fis'8 g'8 } bes'4. g'8 | f'2. | a'8. cis''16 f''4. e''8 | d''8. a'16 fis'4. d'8 | 
      \t { b'8 ais'8 b'8 } d''4. b'8 | a'2. | \t { e''8 dis''8 e''8 } g''4. cis''8 | d''2. |`,
  },
  {
    id: "schubert-ave-maria", title: "Ave Maria", source: "Franz Schubert, D. 839", country: "au-my", kind: "co-dien", key: "Bb", meter: "4/4", tempo: 40, film: "Fantasia (1940)", cut: 4,
    chords: "Bb Gm Bb/F F7 | Gm Gm Cm/Eb F7 | Bb Bb D/Bb Gm/Bb | A7 A7 D7 D7 | Gm Em7b5/G F/A G7/D | F/C C7 F F | F7 F7 Bb/F Bb/F | F7 F7 Gm Gm | F D7 Cm Cm | Cm/Eb Gdim7 F F7 | Bb Gm Bb/F F7 | Bb",
    melody: ly`
      bes'4. a'16 bes'16 d''4.~ d''16 c''16 | bes'4 r4 c''4 bes'16 a'16 g'16 a'16 | bes'4 r8 d''8 d''8. c''32 bes'32 a'16 g'16 d''16 e''16 | d''4 cis''8. a'16 c''8. bes'16 \t { a'16 c''16 d''16 } \t { ees''16 c''16 a'16 } | 
      bes'4. d''16 c''16 c''8. a'16 \t { g'16 b'16 d''16 } \t { f''16 d''16 b'16 } | c''4~ \t { c''16 g'16 a'16 } \t { bes'16 a'16 g'16 } f'4 r8 f'8 | c''8. c''16 c''16. b'32 c''16. d''32 c''16. d''32 bes'8 r8 bes'8 | c''8. c''16 \t { c''16 b'16 c''16 } \t { ees''16 d''16 c''16 } bes'4 r8 bes'8 | 
      c''8. c''16 d''16. d''32 \t { d''16 c''16 d''16 } ees''8 ees''8 r8. g'16 | c''8 c''8 \t { bes'16 a'16 bes'16 } \t { des''16 c''16 bes'16 } c''4. r8 | bes'4. a'16 bes'16 d''4.~ d''16 c''16 | bes'4 r2. |`,
  },
  {
    id: "chopin-etude-tristesse", title: "Étude Tristesse", source: "Frédéric Chopin, op. 10 số 3, chủ đề", country: "au-my", kind: "co-dien", key: "E", meter: "2/4", tempo: 50, pickup: 0.5, also: "Khúc luyện Buồn", borrowed: "Lemon Incest (Serge Gainsbourg, 1985)", cut: 8,
    chords: "E B7 | B7 E | E B7 | E B7 | B7 E | A | F#m7/A B7 | F#7/C# B7 | E B7 | B7 E | E B7 | E B7 | B7 E | E7 A | G#7 C#m | F#7/C# F#7 | E/B | B7 | G#m A | E | E",
    melody: ly`
      b8 | e'8 dis'16 e'16 fis'4~ | fis'16 gis'16 gis'16 fis'16 gis'4~ | gis'16 a'16 a'16 gis'16 cis''8. b'16 | 
      a'16 gis'16 dis'16 e'16 fis'4~ | fis'16 gis'16 gis'16 fis'16 e'4 | gis'16 a'16 fis'16 gis'16 a'16 b'16 gis'16 a'16 | cis''8 fis'4 gis'16 fis'16~ | 
      fis'8 gis'16 fis'16 b'4 | gis'8 dis'16 e'16 fis'4~ | fis'16 gis'16 gis'16 fis'16 gis'4~ | gis'16 a'16 a'16 gis'16 cis''8. b'16 | 
      a'16 gis'16 dis'16 e'16 fis'4~ | fis'16 gis'16 gis'16 fis'16 e'4 | b'16 cis''16 cis''16 b'16 a'16 b'16 gis'16 a'16 | dis''16 e''16 e''16 dis''16 cis''16 dis''16 bis'16 cis''16 | 
      e''16 fis''16 dis''16 e''16 fis''16 gis''16 e''16 fis''16 | gis''4~ gis''16 fis''16 e''16 cis''16 | dis''4 e''16 dis''16 cis''16 gis'16 | b'4 cis''16 b'16 a'16 e'16 | 
      gis'2 | e'4 r4 |`,
  },
  {
    id: "chopin-fantaisie-impromptu-theme", title: "Fantaisie-Impromptu, đoạn giữa", source: "Frédéric Chopin, op. 66", country: "au-my", kind: "co-dien", key: "Db", meter: "4/4", tempo: 80, borrowed: "I'm Always Chasing Rainbows (Perry Como, 1945)", cut: 8,
    chords: "Ab7 | Db | Ab7 Db/F | Ab Gb | Bb Bb7 | Ebm7 Gb | Db Eb7 | Ab Ab7 | Ab7 | Db | Ab7 Db/F | Ab Gb | Bb Bb7 | Ebm7 Gb | Db | Ab7/Db Db",
    melody: ly`
      aes'2 bes'8 aes'8 des''8 ees''8 | f''2 aes''2 | ges''4 f''4 ees''4 f''8. des''16 | aes'2 bes'2~ | 
      bes'2 ces''8 bes'8 ees''8 f''8 | ges''4 f''4 ees''4 f''4 | des''2 f''4. ees''8 | ees''1 | 
      aes'2 bes'8 aes'8 des''8 ees''8 | f''2 aes''2 | ges''4 f''4 ees''4 f''8. des''16 | aes'2 bes'2~ | 
      bes'2 ces''8 bes'8 ees''8 f''8 | ges''4 f''4 ees''4 f''4 | des''2 f''4. ees''8 | ees''2 des''4 r4 |`,
  },
  {
    id: "chopin-waltz-op64-2", title: "Waltz giọng Đô thăng thứ", source: "Frédéric Chopin, op. 64 số 2, chủ đề đầu", country: "au-my", kind: "co-dien", key: "C#m", meter: "3/4", tempo: 150, pickup: 1, also: "Waltz in C-sharp minor", cut: 16, tempo1: 96,
    chords: "C#m | D#7 | G#7 | C#m | A/E | Cdim7/E | E | A | G#7 | C#m:2 F#m/C#:1 | B7 | E:2 A#dim/E:1 | G#m/D# | D#7 | G#7 | G#7 | C#m | D#7 | G#7 | C#m | A/E | Cdim7/E | E | A | G#7 | C#7 | F#7 | B7 | E7:2 Fdim7:1 | F#m6 | C#m/G#:2 G#7:1 | C#m",
    melody: ly`
      gis'4 | e''2. | dis''2. | r8 gis'8 a'8 r16 gis'16 dis''4 | 
      r8 gis'8 a'8 r16 gis'16 cis''4 | cis''2. | bis'2. | r8 e'8 fis'8 r16 e'16 b'4 | 
      r8 e'8 fis'8 r16 e'16 a'4 | a'2 gis'4~ | gis'8 gis'8 gis'8 a'8 a'8 ais'8 | cis''2 b'4~ | 
      b'8 b'8 b'8 cis''8 cis''8 cisis''8 | cisis''8 dis''8 dis''8 gis''8 gis''8 fisis''8 | fisis''8 fis''8 fis''8 eis''8 eis''8 e''8 | e''8 dis''8 dis''8 cisis''8 cisis''8 cis''8 | 
      cis''8 bis'8 bis'8 b'8 b'8 a'8 | e''2. | dis''2. | r8 gis'8 a'8 r16 gis'16 dis''4 | 
      r8 gis'8 a'8 r16 gis'16 cis''4 | cis''2. | bis'2. | r8 e'8 fis'8 r16 e'16 b'4 | 
      r8 e'8 fis'8 r16 e'16 a'4 | a'2 gis'4~ | gis'8 ais'8 ais'8 b'8 b'8 bis'8 | dis''2 cis''4~ | 
      cis''8 fis'8 fis'8 gis'8 gis'8 a'8 | cis''2 b'4~ | b'8 a'8 gis'8 fis'8 e'8 fis'8 | fisis'8 gis'8 gis8 e'8 e'8 dis'8 | 
      cis'4 r2 |`,
  },
  {
    id: "brahms-hungarian-dance-5", title: "Vũ khúc Hungary số 5", source: "Johannes Brahms, chủ đề đầu", country: "au-my", kind: "co-dien", key: "Gm", meter: "2/4", tempo: 108, also: "Hungarian Dance No. 5", film: "The Great Dictator (1940)", tempo1: 66,
    chords: "Gm | Gm | D7 | Gm | Cm | Gm | D7 | Gm | Gm | Gm | D7 | Gm | Eb Bb/D | Cm Bb | D7 | Gm",
    melody: ly`
      d'4. g'8 | bes'4. g'8 | fis'4. g'16 a'16 | g'2 | 
      ees'4. f'16 g'16 | d'2 | c'16 bes16 bes16 a16 a8. d'16 | g2 | 
      d'4. g'16 bes'16 | d''4. bes'8 | a'4. bes'16 c''16 | bes'2 | 
      ees''16 f''16 g''16 ees''16 d''16 ees''16 f''16 d''16 | c''16 d''16 ees''16 c''16 bes'16 c''16 d''16 bes'16 | c''16 bes'16 bes'16 a'16 a'8. d''16 | g'4. r8 |`,
  },
  {
    id: "vivaldi-summer-presto", title: "Mùa hè, chương 3", source: "Antonio Vivaldi, op. 8 số 2, Presto", country: "au-my", kind: "co-dien", key: "Gm", meter: "3/4", tempo: 132, also: "Summer, Bốn mùa, The Four Seasons, Storm", from: 2,
    chords: "NC | NC | NC | NC | NC | NC | NC | NC | NC | D7 | Gm | Gm | Cm | Cm | Eb | Eb | Gm | D7 | Gm | Gm | D7 | D7 | Gm/D | D7 | D7 | D7 | Gm/D | D7 | Gm | Gm | Gm",
    melody: ly`
      g'16 g16 g16 g16 g16 g16 g16 g16 g16 g16 g16 g16 | f'16 g16 g16 g16 g16 g16 g16 g16 g16 g16 g16 g16 | ees'16 g16 g16 g16 g16 g16 g16 g16 g16 g16 g16 g16 | d'16 g16 g16 g16 g16 g16 g16 g16 g8 r8 | 
      r2. | d''16 d'16 d'16 d'16 d'16 d'16 d'16 d'16 d'16 d'16 d'16 d'16 | c''16 d'16 d'16 d'16 d'16 d'16 d'16 d'16 d'16 d'16 d'16 d'16 | bes'16 d'16 d'16 d'16 d'16 d'16 d'16 d'16 d'16 d'16 d'16 d'16 | 
      a'16 d'16 d'16 d'16 d'16 d'16 d'16 d'16 d'8 r8 | r16 d''16 c''16 bes'16 a'16 g'16 fis'16 e'16 d'16 c'16 bes16 a16 | g16 g16 g16 g16 g16 g16 g16 g16 g16 g16 g16 g16 | g16 g''16 f''16 ees''16 d''16 c''16 bes'16 a'16 g'16 f'16 ees'16 d'16 | 
      c'16 c'16 c'16 c'16 c'16 c'16 c'16 c'16 c'16 c'16 c'16 c'16 | c'16 bes''16 a''16 g''16 f''16 ees''16 d''16 c''16 bes'16 a'16 g'16 f'16 | ees'16 ees'16 ees'16 ees'16 ees'16 ees'16 ees'16 ees'16 ees'16 ees'16 ees'16 ees'16 | ees'16 d'''16 c'''16 bes''16 a''16 g''16 fis''16 e''16 d''16 c''16 bes'16 a'16 | 
      g'16 g'16 g'16 g'16 g'16 g'16 g'16 g'16 g'16 g'16 g'16 g'16 | g'16 d'''16 c'''16 bes''16 a''16 g''16 fis''16 e''16 d''16 c''16 bes'16 a'16 | g'16 g'16 g'16 g'16 g'16 g'16 g'16 g'16 g'16 g'16 g'16 g'16 | d''16 g'16 g'16 g'16 d''16 g'16 g'16 g'16 d''16 g'16 g'16 g'16 | 
      d'16 a'16 bes'16 c''16 d''16 e''16 fis''16 g''16 a''8 r8 | r16 a'16 bes'16 c''16 d''16 e''16 fis''16 g''16 a''8 r8 | r16 bes'16 c''16 d''16 ees''16 fis''16 g''16 a''16 bes''8 r8 | r16 d''16 e''16 fis''16 g''16 a''16 bes''16 c'''16 d'''8 r8 | 
      r16 d''16 e''16 fis''16 g''16 a''16 bes''16 c'''16 d'''8 r8 | r16 a'16 bes'16 c''16 d''16 e''16 fis''16 g''16 a''8 r8 | r16 bes'16 c''16 d''16 ees''16 fis''16 g''16 a''16 bes''8 r8 | r16 d''16 e''16 fis''16 g''16 a''16 bes''16 c'''16 d'''8 r8 | 
      bes''16 g''16 d''16 bes'16 bes''16 g''16 d''16 bes'16 bes''16 g''16 d''16 bes'16 | d''16 bes'16 g'16 d'16 d''16 bes'16 g'16 d'16 d''16 bes'16 g'16 d'16 | g'16 d'16 bes16 g16 g'16 d'16 bes16 g16 g'4 |`,
  },
  {
    id: "macleod-heartbreaking", title: "Heartbreaking", source: "Kevin MacLeod, theo bản chép của Kaesi Green", country: "au-my", kind: "piano-moi", key: "Am", meter: "4/4", tempo: 75, licence: {"name":"CC BY 4.0","url":"https://creativecommons.org/licenses/by/4.0/","by":"Kevin MacLeod","page":"https://incompetech.com/music/royalty-free/faq.html"}, cut: 8,
    chords: "Am | Am | Am/G | Am/G | F#m7b5 | F#m7b5 | Am/E | E7sus4 | Am | Am | Am/G | Am/G | F#m7b5 | F#m7b5 | Esus4 | Am/E | Am | Am | Am/G | Am/G | F#m7b5 | F#m7b5 | Fmaj7 | E7sus4 | Am | Am",
    melody: ly`
      a''8 e'8 a'8 e'8 e''8 e'8 d''8 e'8 | c''4 r2. | a''8 e'8 a'8 e'8 e''8 e'8 d''8 e'8 | c''4 r2. | 
      a''8 e'8 a'8 e'8 e''8 e'8 d''8 e'8 | c''4 r2. | a''8 e'8 a'8 e'8 e''8 e'8 d''8 e'8 | c''8 e'8 d''8 e'8 b'8 e'8 c''8 e'8 | 
      e''8 e'8 a'8 e'8 d''8 e'8 c''8 e'8 | b'8 e'8 r2 e'4 | e''8 e'8 a'8 e'8 d''8 e'8 c''8 e'8 | b'8 e'8 r2. | 
      e''8 e'8 a'8 e'8 d''8 e'8 c''8 e'8 | b'8 e'8 r2. | e''8 e'8 a'8 e'8 e''8 e'8 a'8 r8 | a''8 r8 e''8 r8 c'''8 r8 a''8 r8 | 
      e''8 e'8 a'8 e'8 b'8 e'8 c''8 e'8 | e''8 r8 r2. | e''8 d'8 e'8 a'8 b'8 e'8 c''8 e'8 | e''8 r8 r2. | 
      e''8 d'8 e'8 a'8 b'8 e'8 c''8 e'8 | e''8 r8 d''8 r8 a'8 r8 b'8 r8 | c''8 d'8 e'8 a'8 b'8 c''8 d''8 r8 | b'8 r8 r2. | 
      a'8 r8 a'8 b'8 c''8 e''8 c''8 b'8 | a'1 |`,
  },
  {
    id: "iliev-a-childs-wish", title: "A Child's Wish", source: "Grigor Iliev", country: "au-my", kind: "piano-moi", key: "Em", meter: "6/8", tempo: 46, licence: {"name":"CC BY 3.0","url":"https://creativecommons.org/licenses/by/3.0/","by":"Grigor Iliev","page":"https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=727"}, also: "Điều ước của một đứa trẻ", cut: 12,
    chords: "Em | F#m7b5 | D6 | B7 Am | B7 Em | B7 Em | Em | B7 | Am C | B7 | Em B7 | Em | E7 | E7 Am | D7 | D7 G | B7 | Em | B7 | Em",
    melody: ly`
      b''4.~ b''4 c'''8 | b''4.~ b''4 c'''8 | b''4.~ b''8 a''8 c'''8 | b''8 a''4~ a''4. | 
      fis''8 g''8 a''8 g''8 fis''8 g''8 | fis''4. e''4. | b''4.~ b''4 c'''8 | fis''4.~ fis''4 b''8 | 
      e''4.~ e''4 g''8 | fis''4 g''8 a''8 fis''8 b''8 | g''4 a''8 fis''4 g''8 | e''2. | 
      d'''4.~ d'''8 dis''8 e''8 | gis''8 a''8 ais''8 b''4 c'''8 | c'''4.~ c'''8 cis''8 d''8 | fis''8 g''8 a''8 ais''4 b''8 | 
      a''4.~ a''8 ais'8 b'8 | g''8 g''8 fis''8 g''4. | fis''8 fis''8 e''8 fis''4. | g''8 g''8 fis''8 e''4. |`,
  },
  {
    id: "macleod-music-box-theme", title: "Music Box Theme", source: "Kevin MacLeod, theo bản chép của Kaesi Green", country: "au-my", kind: "piano-moi", key: "C", meter: "3/4", tempo: 136, licence: {"name":"CC BY 4.0","url":"https://creativecommons.org/licenses/by/4.0/","by":"Kevin MacLeod","page":"https://incompetech.com/music/royalty-free/faq.html"}, also: "Hộp nhạc",
    chords: "C | C | G | G | Eb | Eb | Eb | D | C | C | G | G | Eb | Eb | G | G | Eb | Eb | G | G",
    melody: ly`
      e''4 f''4 g''4 | g''4 f''4 e''4 | d''4 r4 b''4 | g''4 r2 | 
      g''4 fis''4 g''4 | ais''4 a''4 g''4 | g''4 r4 e''4 | fis''4 r2 | 
      e''4 f''4 g''4 | g''4 f''4 e''4 | d''4 r4 b''4 | g''4 r2 | 
      g''4 r2 | g''4 r2 | g'4 r2 | d'''4 r2 | 
      g''4 r2 | g''4 r2 | g''4 g'4 g'4 | d''2. |`,
  },
  {
    id: "macleod-monkeys-spinning-monkeys", title: "Monkeys Spinning Monkeys", source: "Kevin MacLeod", country: "au-my", kind: "piano-moi", key: "C", meter: "4/4", tempo: 144, licence: {"name":"CC BY 4.0","url":"https://creativecommons.org/licenses/by/4.0/","by":"Kevin MacLeod","page":"https://incompetech.com/music/royalty-free/faq.html"}, also: "Nhạc nền video quen tai", cut: 8, tempo1: 96,
    chords: "C | C | C | C | C | C | C | C | F | F | C | C | D7 | D7 | G7 | C",
    melody: ly`
      g'4 aes'8 a'8 r8 aes'8 r8 fis'8 | g'4 ees'8 e'8 r8 g'8 a'8 e''8 | g'4 aes'8 a'8 r8 aes'8 r8 g'8 | e''4 b'8 c''8 r8 g''8 e''8 d''8 | 
      g'4 aes'8 a'8 r8 aes'8 r8 e'8 | fis'8 g'8 ees'8 e'8 r8 g'8 a'8 e''8 | g'4 aes'8 a'8 r8 aes'8 r8 g'8 | f'8 e'8 d'8 c'8 r2 | 
      r4 a'4 a'4 r8 aes'8 | a'8 aes'8 a'8 c''8 c'''8 b''8 a''8 g''8 | e''4 g'4 g'4 r8 fis'8 | g'8 fis'8 g'8 c''8 c'''8 b''8 a''8 g''8 | 
      fis''4 a'4 a'4 r8 aes'8 | a'8 aes'8 a'8 d''8 d'''8 c'''8 b''8 a''8 | b8 c'8 cis'8 d'8 e'8 f'8 g'8 b'8 | c''8 b'8 a'8 g'8 f'8 e'8 d'8 c'8 |`,
  },
  {
    id: "macleod-sneaky-snitch", title: "Sneaky Snitch", source: "Kevin MacLeod", country: "au-my", kind: "piano-moi", key: "Dm", meter: "4/4", tempo: 87, licence: {"name":"CC BY 4.0","url":"https://creativecommons.org/licenses/by/4.0/","by":"Kevin MacLeod","page":"https://incompetech.com/music/royalty-free/faq.html"}, also: "Nhạc nền video quen tai", cut: 8, tempo1: 63,
    chords: "Dm Em7b5 | Gm A7 | Dm Em7b5 | Gm A7 | Dm Em7b5 | Gm A7 | Dm Em7b5 | A7 Dm | Dm Em7b5 | Gm A7 | Dm Em7b5 | Gm A7 | Dm Em7b5 | Gm A7 | Dm Em7b5 | A7 Dm",
    melody: ly`
      r8 a''16 aes''16 a''8 f''8 e''8. f''16 g''4 | r4 r8 f''8 g''8. aes''16 a''8 e''8 | d''8 a''16 aes''16 a''8 f''8 e''8. f''16 g''8 aes''8 | aes''2 a''2 | 
      d''8 a''16 aes''16 a''8 f''8 e''8. f''16 g''4 | r4 r8 g''8 f''8 e''8 d''8 des''8 | r8 a''16 aes''16 a''8 f''8 d''8 bes''16 a''16 bes''8 a''8 | g''8 f''8 e''8 des''8 d''2 | 
      r8 a''16 aes''16 a''8 f''8 e''8. f''16 g''4 | r4 r8 f''8 g''8. aes''16 a''8 e''8 | d''8 a''16 aes''16 a''8 f''8 e''8. f''16 g''8 aes''8 | aes''2 a''2 | 
      d''8 a''16 aes''16 a''8 f''8 e''8. f''16 g''4 | r4 r8 g''8 f''8 e''8 d''8 des''8 | r8 a''16 aes''16 a''8 f''8 d''8 bes''16 a''16 bes''8 a''8 | g''8 f''8 e''8 des''8 d''2 |`,
  },
];
