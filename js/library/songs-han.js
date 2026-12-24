/**
 * Vòng hợp âm từng đoạn, soát ở ít nhất hai nguồn (xem docs/nguon-hop-am.md). Chỉ có hợp âm: không giai điệu, không lời.
 * Mỗi chuỗi trong bars là một ô nhịp; "C G" chia đều ô, "C:1 G:3" ghi rõ số phách, "D@2" là ô chỉ có hai phách, "NC" là ô nghỉ.
 */
export const HAN = [
  {
    id: "golden", title: "Golden", artist: "HUNTR/X", writers: "EJAE (Kim Eun-jae), Mark Sonnenblick, Joong Gyu Kwak, Yu Han Lee, Hee Dong Nam, Jeong Hoon Seo, Teddy Park", year: 2025, film: "KPop Demon Hunters", key: "G", bpm: 123,
    order: "intro verse pre chorus chorus bridge chorus chorus chorus outro".split(" "),
    sections: {
      intro: { bars: "C | G | D | Em | C | G | D | D".split(" | ") },
      verse: { bars: "C | G | D | Em".split(" | "), times: 4 },
      pre: { bars: "C | G | D | Em | C | G | D | D".split(" | ") },
      chorus: { bars: "C | D | G D/F# | Em".split(" | "), times: 2 },
      bridge: { bars: "Em | D | C | C | G | D | C | C | Em | D | Bm | C | Em | Bm | C | D".split(" | ") },
      outro: { bars: "C | G | D | Em | C | G | D | D".split(" | ") },
    },
  },
  {
    id: "everytime", title: "Everytime", artist: "CHEN (첸), Punch (펀치)", writers: "Rocoberry, Cho Young-soo, earattack, Ji Hoon, Gaemi", year: 2016, film: "Hậu duệ mặt trời (Descendants of the Sun)", key: "Bb", bpm: 91,
    order: "intro rest chorus chorus turn verse pre chorus verse-2 chorus chorus outro".split(" "),
    sections: {
      intro: { bars: "Eb | Gm | Ab | Abm".split(" | "), times: 2 },
      chorus: { bars: "Bb | Dm | Eb | Ebm".split(" | "), times: 2 },
      turn: { bars: "Eb F".split(" | ") },
      verse: { bars: "Bb | Dm | Eb | Ebm".split(" | "), times: 2 },
      pre: { bars: "Gm | Dm | Eb | F".split(" | ") },
      "verse-2": { bars: "Gm | D | Bb | C | Eb | F | F | Eb F".split(" | ") },
      outro: { bars: "Bb | Bb".split(" | ") },
      rest: { bars: "NC | NC".split(" | ") },
    },
  },
  {
    id: "cheot-nun-cheoreom", title: "첫눈처럼 너에게 가겠다", also: "I Will Go to You Like the First Snow", artist: "에일리 (Ailee)", year: 2017, film: "Yêu tinh (Goblin)", key: "Fm", bpm: 67, loose: true,
    order: "intro verse chorus inter verse chorus bridge chorus-2 outro".split(" "),
    sections: {
      intro: { bars: "Bbm Eb | Ab Db | Bbm C | Fsus4 F".split(" | ") },
      verse: { bars: "Bbm Eb | Ab Db | Bbm C | Fsus4 F | Bbm Eb | Ab Db | Bbm C | Fm".split(" | ") },
      chorus: { bars: "Bbm Eb | Ab Db | Bbm C | Fsus4 F | Bbm Eb | Ab Db | Bbm C | Fm".split(" | ") },
      inter: { bars: "Bbm Eb | Ab Db | Bbm C | Fm".split(" | ") },
      bridge: { bars: "Db Dbm | Cm Fm | Bbm Eb | Ab | Db C | Fm Bb | Db | C | Db".split(" | ") },
      "chorus-2": { bars: "Bm E | A D | Bm C# | F#sus4 F# | Bm E | A D | Bm C# | F#m".split(" | ") },
      outro: { bars: "Bm E | A D | Bm C# | F#sus4 F# | F#m".split(" | ") },
    },
  },
  {
    id: "modeun-nal-modeun-sungan", title: "모든 날, 모든 순간", also: "Every Day, Every Moment", artist: "폴킴 (Paul Kim)", year: 2018, film: "Should We Kiss First", key: "Ab", bpm: 67, loose: true,
    order: "intro verse pre chorus verse pre chorus bridge chorus".split(" "),
    sections: {
      intro: { bars: "Ab Eb/G | Fm Eb | Db Eb | Ab Eb".split(" | ") },
      verse: { bars: "Ab Eb/G | Fm Eb | Db Eb | Ab Eb".split(" | "), times: 2 },
      pre: { bars: "Db | Fm | Gb | Eb".split(" | ") },
      chorus: { bars: "Ab Eb/G | Fm Eb | Db Eb | Ab Eb".split(" | "), times: 2 },
      bridge: { bars: "Db | Cm Fm | Bbm | Eb | Eb".split(" | ") },
    },
  },
  {
    id: "spring-day-bts", title: "봄날", also: "Bom Nal, Spring Day", artist: "방탄소년단 (BTS)", year: 2017, key: "Eb", bpm: 107,
    order: "intro verse pre chorus verse-2 pre chorus bridge chorus".split(" "),
    sections: {
      intro: { bars: "Eb | Gm | Cm | Ab".split(" | "), times: 2 },
      verse: { bars: "Eb | Gm | Cm | Ab".split(" | "), times: 3 },
      "verse-2": { bars: "Eb | Gm | Cm | Ab".split(" | "), times: 2 },
      pre: { bars: "Eb | Gm | Ab | Abm | Fm | Eb/G | Ab | Abm".split(" | ") },
      chorus: { bars: "Eb | Gm | Ab | Abm | Cm | Gm | Ab | Ab".split(" | "), times: 3 },
      bridge: { bars: "Ab | Bb | Gm | Ab | Ab | Bb | Gm | Bb".split(" | ") },
    },
  },
  {
    id: "reason", title: "Reason", artist: "정일영 (Jung Il-young)", year: 2000, film: "Trái tim mùa thu (Autumn in My Heart, 가을동화)", key: "A", bpm: 75, loose: true,
    order: "verse verse pre chorus pre chorus".split(" "),
    sections: {
      verse: { bars: "A | E | F#m | C#m | D | A | G | E".split(" | ") },
      pre: { bars: "Em | F# | Bm | E | Em | F# | Bm | E | E".split(" | ") },
      chorus: { bars: "A | Bm | C#m F#m | Bm E | A | Bm | C#m F#m | Bm | E | Dm | A | Dm E | A".split(" | ") },
    },
  },
  {
    id: "neoui-modeun-sungan", title: "너의 모든 순간", also: "Every Moment of You", artist: "성시경 (Sung Si-kyung)", year: 2014, film: "Vì sao đưa anh tới (My Love from the Star)", key: "Bb", bpm: 70, loose: true,
    order: "intro verse pre chorus inter pre-2 chorus-2 outro".split(" "),
    sections: {
      intro: { bars: "Eb Dm | Eb Dm | Ab Db | Fsus4 F".split(" | ") },
      verse: { bars: "Bb Cm | Dm | Edim F | Dm Gm | Cm Dbdim | Dm G7 | Cm F | Bb".split(" | ") },
      pre: { bars: "Edim Ebm | Dm G7 | Cm | F".split(" | ") },
      chorus: { bars: "Bb | F/A | Gm | F Bb | Edim Ebm | Bb/D Dbdim | Cm | F | Bb | F/A | Gm Ebm | Bb | Eb F | Dm Dbdim | Cm | F".split(" | ") },
      inter: { bars: "Eb Dm | Eb Dm | B E | Fsus4 F".split(" | ") },
      "pre-2": { bars: "Edim Ebm | Dm G7 | Cm | F Gb".split(" | ") },
      "chorus-2": { bars: "B | F#/A# | G#m Em | F# B | E F# | D#m Ddim | C#m | F# | B | F#/A# | G#m Em | B | E F# | D#m Ddim | C#m | F#".split(" | ") },
      outro: { bars: "G#m C# | E F# | E D#m | E D#m | C F | B".split(" | ") },
    },
  },
  {
    id: "good-goodbye", title: "Good Goodbye", artist: "HWASA (화사)", writers: "Hwasa, Park Woo-sang, An Shin-ae", year: 2025, key: "E", bpm: 100, loose: true,
    order: "intro verse pre chorus chorus turn verse-2 pre chorus chorus bridge chorus chorus turn".split(" "),
    sections: {
      intro: { bars: "E".split(" | "), times: 2 },
      verse: { bars: "E".split(" | "), times: 12 },
      "verse-2": { bars: "E".split(" | "), times: 8 },
      pre: { bars: "A | B | E | E".split(" | ") },
      chorus: { bars: "A | B | E B | C#m".split(" | "), times: 2 },
      turn: { bars: "A | B".split(" | ") },
      bridge: { bars: "F#m | F#m B | F#m | F#m B | F#m | G#m | A | B".split(" | ") },
    },
  },
  {
    id: "swim", title: "SWIM", artist: "BTS (방탄소년단)", year: 2026, key: "A", bpm: 94,
    order: "chorus verse pre chorus verse chorus verse outro".split(" "),
    sections: {
      chorus: { bars: "D | D | C#m | C#m".split(" | "), times: 2 },
      verse: { bars: "D | D | C#m | C#m".split(" | "), times: 2 },
      pre: { bars: "D | D F#m | C#m | C#m".split(" | ") },
      outro: { bars: "Bm | F#m | E | E | Bm | A | E | E".split(" | ") },
    },
  },
  {
    id: "drowning-woodz", title: "Drowning", artist: "우즈 (WOODZ)", year: 2023, key: "Ab", bpm: 111, loose: true,
    order: "intro verse pre chorus inter verse-2 pre chorus bridge outro".split(" "),
    sections: {
      intro: { bars: "Ab | Ab | Cm | Cm | Fm | Eb | Db | NC".split(" | ") },
      verse: { bars: "Ab | Ab | Cm | Cm | Fm | Eb | Db | Db".split(" | "), times: 2 },
      pre: { bars: "Bbm | Bbm | Eb | NC".split(" | ") },
      chorus: { bars: "Ab | Ab | Cm | Cm | Fm | Eb | Db | Dbm".split(" | "), times: 2 },
      inter: { bars: "Ab | Ab | Cm | Cm | Fm | Eb | Db | Db".split(" | ") },
      "verse-2": { bars: "Ab | Ab | Cm | Cm | Fm | Eb | Db | Dbm".split(" | "), times: 2 },
      bridge: { bars: "Ab | Ab | C7 | C7 | Fm | Eb | Db | Dbm".split(" | "), times: 2 },
      outro: { bars: "Ab".split(" | ") },
    },
  },
  {
    id: "time-of-our-life-day6", title: "한 페이지가 될 수 있게", also: "Han peijiga doel su itge, Time of Our Life", artist: "데이식스 (DAY6)", year: 2019, key: "Eb", bpm: 176, loose: true,
    order: "intro verse pre chorus inter verse pre chorus bridge chorus outro".split(" "),
    sections: {
      intro: { bars: "Ab Bb | Cm Eb | Ab Bb | Eb".split(" | "), times: 4 },
      verse: { bars: "Ab | Ab | Gm | Gm | Fm | Fm | Eb | Eb | Ab | Ab | Gm | Gm | Fm | Bb | Eb | Eb".split(" | ") },
      pre: { bars: "B | Db | Eb | Eb | B | Db | Ab | Bb".split(" | ") },
      chorus: { bars: "Gm | Cm | Fm | G | Cm | Gm | Ab | Bb | Gm | Cm | Fm | G | Cm | Bb | Ab | Gm | Fm | Bb".split(" | ") },
      inter: { bars: "Ab Bb | Cm Eb | Ab Bb | Eb".split(" | "), times: 2 },
      bridge: { bars: "Ab Bb | Cm Eb | Ab Bb | Eb".split(" | "), times: 2 },
      outro: { bars: "Ab Bb | Cm Eb | Ab Bb | Eb | Ab Bb | Cm Eb | Ab Bb | Eb | Eb".split(" | ") },
    },
  },
];
