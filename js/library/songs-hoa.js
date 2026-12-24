/**
 * Vòng hợp âm từng đoạn, soát ở ít nhất hai nguồn (xem docs/nguon-hop-am.md). Chỉ có hợp âm: không giai điệu, không lời.
 * Mỗi chuỗi trong bars là một ô nhịp; "C G" chia đều ô, "C:1 G:3" ghi rõ số phách, "D@2" là ô chỉ có hai phách, "NC" là ô nghỉ.
 */
export const HOA = [
  {
    id: "qing-tian", title: "晴天", also: "Qing Tian", artist: "周杰伦 (Jay Chou)", writers: "周杰伦", year: 2003, key: "G", bpm: 68, loose: true,
    order: "intro verse pre chorus inter verse-2 pre chorus outro".split(" "),
    sections: {
      intro: { bars: "Em C | G:3 D/F#:1".split(" | "), times: 4 },
      verse: { bars: "Em C | G:3 D/F#:1".split(" | "), times: 7 },
      "verse-2": { bars: "Em C | G:3 D/F#:1".split(" | "), times: 4 },
      pre: { bars: "Em C | D".split(" | ") },
      chorus: { bars: "G | Em | C D | G | B7 | Em | C Am7 | D".split(" | "), times: 2 },
      inter: { bars: "G | C | Am | C D".split(" | ") },
      outro: { bars: "G | C | Am | C D | G | C | Am | C D | G".split(" | ") },
    },
  },
  {
    id: "qi-feng-le", title: "起风了", also: "Qi Feng Le, Mai La Jiao Ye Yong Quan", artist: "买辣椒也用券", writers: "高橋優, 米果", year: 2017, key: "F#", bpm: 77,
    order: "intro verse pre chorus intro verse pre chorus intro chorus chorus".split(" "),
    sections: {
      intro: { bars: "B C# | A#m D#m".split(" | "), times: 4 },
      verse: { bars: "F# | C# | E | B | G#m C# | D#m | B C# | F#".split(" | ") },
      pre: { bars: "B C# | A# D#m | B C# | F# | B C# | A# D#m | B C# | D#m".split(" | ") },
      chorus: { bars: "B C# | A#m D#m | B C# | F# A# | B C# | A#m D#m | B C# | D#m".split(" | ") },
    },
  },
  {
    id: "gao-bai-qi-qiu", title: "告白气球", also: "Gao Bai Qi Qiu, Khinh khí cầu tỏ tình", artist: "周杰伦 (Jay Chou)", writers: "周杰伦, 方文山", year: 2016, key: "B", bpm: 91, loose: true,
    order: "intro verse pre chorus inter verse pre chorus chorus outro".split(" "),
    sections: {
      intro: { bars: "E F# | B | E F# | B:3 D#:1 | G#m B | E B/D# | C#m7 | F#".split(" | ") },
      verse: { bars: "G#m | D#m7 | E | B F#/A# | G#m | D#m7 | C#m7 F# | B".split(" | ") },
      pre: { bars: "E | F#/E | D#m7 | G#m | C# | C#/F | F#sus4 | F#".split(" | ") },
      chorus: { bars: "B D#7 | G#m | E F# | B | B D#7 | G#m:2 F#m7:1 B7:1 | E F# | B".split(" | ") },
      inter: { bars: "B F#/A# | G#m F# | E F# | B".split(" | "), times: 2 },
      outro: { bars: "B D#7 | G#m:2 F#m7:1 B7:1 | E F# | B | B | B".split(" | ") },
    },
  },
  {
    id: "da-yu", title: "大鱼", also: "Da Yu", artist: "周深 (Zhou Shen)", writers: "钱雷, 尹约", year: 2016, film: "Đại Ngư Hải Đường (大鱼海棠)", key: "Bbm", bpm: 70, loose: true,
    order: "intro verse pre chorus inter verse pre chorus-2 bridge chorus outro".split(" "),
    sections: {
      intro: { bars: "Gb Ab | Bbm | Gb Ab | Bbm | Gb Ab | Bbm | Ebm7 Fm7 | Bbm".split(" | ") },
      verse: { bars: "Gbmaj7 | Fm | Gbmaj7 | Fm | Gbmaj7 | Fm | Ebm7 Fm7 | Bbm".split(" | ") },
      pre: { bars: "Gb Ab | Bbm | Gb Ab | Db | Cm7 F7 | Bbm | Ebm7 Fm7 | Bbm".split(" | ") },
      chorus: { bars: "Gb Ab | Bbm | Gb Ab | Bbm | Gb Ab | Bbm | Ebm7 Fm7 | Bbm".split(" | ") },
      inter: { bars: "Gb Ab | Bbm".split(" | "), times: 2 },
      "chorus-2": { bars: "Gb Ab | Bbm | Gb Ab | Bbm | Gb Ab | Bbm | Ebm7 Fm7".split(" | ") },
      bridge: { bars: "Gbmaj7 | Gbmaj7 | Fm | Fm | Gbmaj7 | Ab | Bbsus4 | Bb".split(" | ") },
      outro: { bars: "Gb Ab | Bbm | Gb Ab | Bbm | Gb Ab | Bbm | Ebm7 Fm7 | Bbm | Bbm | Bbm".split(" | ") },
    },
  },
  {
    id: "qi-li-xiang", title: "七里香", also: "Qi Li Xiang, Common Jasmine Orange", artist: "周杰伦 (Jay Chou)", writers: "周杰伦, 方文山", year: 2004, key: "Eb", bpm: 71,
    order: "intro verse verse chorus chorus chorus verse chorus chorus outro".split(" "),
    sections: {
      intro: { bars: "Cm Ab | Bb Eb | Cm Ab | Bb".split(" | ") },
      verse: { bars: "Cm Ab | Bb Eb | Cm Ab | Bb Eb | Cm Ab | Bb Eb | Cm Ab | Bb".split(" | ") },
      chorus: { bars: "Cm Ab | Bb Eb | Cm Ab | Bb Eb | Cm Ab | Bb Cm | Ab Bb | Eb".split(" | ") },
      outro: { bars: "Cm Ab | Bb Eb | Cm Ab | Bb | Cm".split(" | ") },
    },
  },
  {
    id: "bu-neng-shuo-de-mi-mi", title: "不能说的秘密", also: "Bu Neng Shuo De Mi Mi", artist: "周杰伦 (Jay Chou)", writers: "周杰伦, 方文山", year: 2007, film: "Bí mật không thể nói (不能说的秘密)", key: "G", bpm: 71, loose: true,
    order: "intro verse chorus inter verse chorus outro".split(" "),
    sections: {
      intro: { bars: "G".split(" | "), times: 4 },
      verse: { bars: "G | G | Em | Em | C | C | Dsus4 | D".split(" | "), times: 2 },
      chorus: { bars: "G | G | Em | Em | C | Bm E7 | Am | D".split(" | "), times: 2 },
      inter: { bars: "G | G | Em | Em | C | C | D | D".split(" | ") },
      outro: { bars: "G | G | Em | Em | C | C | D | D | G | G | G | G".split(" | ") },
    },
  },
  {
    id: "hua-hai", title: "花海", also: "Hua Hai", artist: "周杰伦 (Jay Chou)", year: 2008, key: "A", bpm: 76,
    order: "intro verse verse-2 chorus inter verse-2 chorus outro".split(" "),
    sections: {
      intro: { bars: "D E | A | D E | A | D C#7 | F#m | Bm E | A".split(" | ") },
      verse: { bars: "A | E | A7 | D | Dm | A F#m | Bm | E".split(" | ") },
      "verse-2": { bars: "A | E | A7 | D | Dm | C#m F#m | Bm E | A".split(" | ") },
      chorus: { bars: "D E | A | D E | A | D C#7 | F#m | Bm | E | D E | A | D E | A | D C#7 | F#m | Bm E | A".split(" | ") },
      inter: { bars: "D E | A | D E | A | D Dm | C#m F#m | Bm E | A".split(" | ") },
      outro: { bars: "D E | A | D E | A | D C#7 | F#m | Bm E | A".split(" | ") },
    },
  },
  {
    id: "fu-shi-shan-xia", title: "富士山下", also: "Fu Shi Shan Xia", artist: "陈奕迅 (Eason Chan)", writers: "泽日生 (Christopher Chak), 林夕", year: 2006, key: "F", bpm: 103, loose: true,
    order: "intro verse chorus link verse chorus chorus outro".split(" "),
    sections: {
      intro: { bars: "Dm | Am | Bb C | F | Dm | Am | Bb C | F | F".split(" | ") },
      verse: { bars: "F | C/E | Dm | Am | Bb | F/A | Gm | C | F | C/E | Dm | Am | Bb | F/A | Gm C | F".split(" | ") },
      chorus: { bars: "Dm | Am | Bb C | F | Dm | Gm | Bb | C | Dm | Am | Bb C | F | Dm | G | G | Bb | Gm C | F".split(" | ") },
      link: { bars: "C".split(" | ") },
      outro: { bars: "Bb | C | F | F".split(" | ") },
    },
  },
  {
    id: "liang-liang", title: "凉凉", also: "Liang Liang", artist: "张碧晨, 杨宗纬 (Zhang Bichen, Aska Yang)", writers: "谭旋, 刘畅", year: 2017, film: "Tam Sinh Tam Thế Thập Lý Đào Hoa (三生三世十里桃花)", key: "Em", bpm: 91, loose: true,
    order: "intro verse chorus inter verse chorus-2 bridge chorus-3 outro".split(" "),
    sections: {
      intro: { bars: "C | C | Em | Em | C | C | Em | Em | C | C | Em | D | C | C D | Em | D | C | C".split(" | ") },
      verse: { bars: "Em | Em | Bm | Bm | C | C | G | G | Em | Em | Bm | Bm | C | C | Bsus4 | B7".split(" | ") },
      chorus: { bars: "Em | C | D | G D/F# | Em | D | C D | Em | Em | Cmaj7 | D | G D/F# | Em | C | Am Bm | Em".split(" | ") },
      inter: { bars: "C D | D | Em | D | A/C# | C D | Em | D | C Am | B | B7".split(" | ") },
      "chorus-2": { bars: "Em | C | D | G D/F# | Em | D | C D | Em | Em | Cmaj7 | D | G D/F# | Em D | C Bm | Am G".split(" | ") },
      bridge: { bars: "F | F | G#dim | C#7".split(" | ") },
      "chorus-3": { bars: "F#m | D | E | A | F#m | E | B | D E | F#m | D | E | A:3 E/G#:1 | F#m | D A | Bm C#m | D".split(" | ") },
      outro: { bars: "D | D | D E | E | F#m | F#m E | D | D E | E | F# | F# | F#m | F#m | F#m".split(" | ") },
    },
  },
  {
    id: "shui-xing-ji", title: "水星记", also: "Shui Xing Ji", artist: "郭顶 (Guo Ding)", writers: "郭顶", year: 2016, key: "F", bpm: 67, loose: true,
    order: "intro verse chorus inter verse-2 chorus link bridge chorus-2 outro".split(" "),
    sections: {
      intro: { bars: "F | Faug | F | Faug".split(" | ") },
      verse: { bars: "F | Faug | Dm/F | F7 | Bb | Bbm | F | Faug | Dm/F | F7 | Bb | Bbm | F/A | Dm | Gm | C | F Faug | Dm/F F7".split(" | ") },
      chorus: { bars: "Bb | Bb | F | Dm | Bb | Bbm | F/A | Dm7 | Gm7 | C".split(" | ") },
      inter: { bars: "F | Faug | F".split(" | ") },
      "verse-2": { bars: "F | Faug | Dm/F | F7 | Bb | Bbm | F/A | Dm | Gm | C | F Faug | Dm/F F7".split(" | ") },
      link: { bars: "F | F F7".split(" | ") },
      bridge: { bars: "Ab | Abm | Ebm | Gbm | Fm | Db | C | C".split(" | ") },
      "chorus-2": { bars: "Bb | Bb | F | Dm | Bb | Bbm | F/A | Dm7 | Bb | Bbm | F | Dm | Gm7 | C".split(" | ") },
      outro: { bars: "F | Faug | Dm/F | Faug | F | F | F".split(" | ") },
    },
  },
  {
    id: "bai-yue-guang-yu-zhu-sha-zhi", title: "白月光与朱砂痣", also: "Bai Yue Guang Yu Zhu Sha Zhi", artist: "大籽 (Da Zi)", writers: "黄千芊, 田桂宇, 王佳滢", year: 2021, key: "B", bpm: 91, loose: true,
    order: "intro verse verse chorus verse intro chorus chorus verse outro".split(" "),
    sections: {
      intro: { bars: "G#m E | F# B".split(" | "), times: 2 },
      verse: { bars: "G#m E | F# B".split(" | "), times: 4 },
      chorus: { bars: "G#m E | F# B | G#m E | F# B | G#m E | F# B | G#m E | C#m F#".split(" | ") },
      outro: { bars: "G#m E | F# B | G#m E | F# | B".split(" | ") },
    },
  },
  {
    id: "xi-lian", title: "昔涟", also: "Xi Lian, Ripples of Past Reverie", artist: "张韶涵 (Angela Chang), HOYO-MiX", writers: "HOYO-MiX", year: 2025, film: "Honkai: Star Rail (trò chơi)", key: "Bb", bpm: 68,
    order: "verse pre chorus chorus bridge chorus chorus-2 chorus chorus outro".split(" "),
    sections: {
      verse: { bars: "Bb Eb | F Bb | Bb C | Eb F | Bb Eb | F Bb | Gm Dm | Eb F Bb | Bb@2".split(" | ") },
      pre: { bars: "Cm Dm | Eb D7 | Gm Dm | Eb F".split(" | ") },
      chorus: { bars: "Bb Eb | F D7 | Eb Bb | Cm F".split(" | ") },
      bridge: { bars: "Bb | Dm | Ab | Gm F | Eb | Dm | Ab | F".split(" | ") },
      "chorus-2": { bars: "Bb Eb | F D7 | Eb | F".split(" | ") },
      outro: { bars: "Eb Bb | Cm F | Bb | Bb".split(" | ") },
    },
  },
];
