/** Tạo các "buổi chơi" có đáp án từ chính các bài trong khóa: node make-performances.mjs out.json [seed] */
import { writeFileSync } from "node:fs";
import { PIECES } from "../../js/course/pieces.js";
import { QUARTER, buildScore } from "../../js/practice/score.js";

let state = Number(process.argv[3] ?? 7);
const random = () => ((state = (state * 1103515245 + 12345) % 2147483648) / 2147483648);
const normal = () => Math.sqrt(-2 * Math.log(random() + 1e-9)) * Math.cos(2 * Math.PI * random());

const SKIP = new Set(["ba-truong-do", "moc-don", "cham-doi", "sau-tam", "nam-not-phai", "luon-ngon"]);
const out = [];
for (const piece of PIECES) {
  if (SKIP.has(piece.id)) continue;
  const score = buildScore(piece);
  // người mới chơi chậm hơn tốc độ gốc
  const seconds = 60 / (score.tempo * 0.75) / score.beat;
  const steps = score.steps.slice(0, 32);
  const notes = [];
  const truth = [];
  let shift = 0.8;
  for (const step of steps) {
    let t = shift + step.start * seconds + normal() * 0.02;
    const midis = [...new Map(step.notes.map((n) => [n.midi, n])).values()];
    let wrong = null;
    if (random() < 0.06) {
      // gõ nhầm sang phím kế bên, khựng lại, rồi gõ đúng
      const target = midis[Math.floor(random() * midis.length)].midi;
      wrong = target + (random() < 0.5 ? -1 : 1) * (random() < 0.6 ? 2 : 1);
      if (midis.some((n) => n.midi === wrong)) wrong = null;
      else {
        notes.push({ t, midi: wrong, dur: 0.35, vel: -4 });
        truth.push({ t, midis: [wrong], step: step.index, wrong: true });
        shift += 0.8;
        t += 0.8;
      }
    }
    const loud = -random() * 10;
    for (const n of midis) {
      const roll = midis.length > 1 ? Math.abs(normal()) * 0.012 : 0;
      notes.push({ t: t + roll, midi: n.midi, dur: Math.max(0.12, n.ticks * seconds * (0.8 + random() * 0.18)), vel: loud + normal() * 1.5 - (n.hand === "L" ? 2 : 0) });
    }
    truth.push({ t, midis: midis.map((n) => n.midi), step: step.index, wrong: false });
  }
  out.push({ id: piece.id, notes, truth });
}
writeFileSync(process.argv[2], JSON.stringify(out));
console.log(out.length, "bài", out.reduce((a, p) => a + p.truth.length, 0), "lần gõ");
