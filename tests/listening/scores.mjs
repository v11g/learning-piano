/** Mọi mục tập, theo từng tay, dạng các bước: node scores.mjs scores.json */
import { PIECES } from "../../js/course/pieces.js";
import { LESSONS, STAGES } from "../../js/course/course.js";
import { buildScore, mainSteps, stepsFor } from "../../js/practice/score.js";
import { writeFileSync } from "node:fs";
const lessonOf = {};
LESSONS.forEach((l, i) =>
  l.play.forEach(([p, hs]) => {
    lessonOf[p] ??= { n: l.number ?? i + 1, hands: hs };
  }),
);
const out = [];
for (const p of PIECES) {
  const s = buildScore(p);
  const l = lessonOf[p.id];
  for (const h of l?.hands ?? [Object.keys(s.hands).join("")]) {
    const st = stepsFor(s, h);
    const main = new Map(p.listen === "main" || process.env.MAIN ? mainSteps(st).map((x) => [x.index, { need: x.notes.map((n) => n.midi), also: x.also.map((n) => n.midi) }]) : []);
    out.push({
      id: p.id,
      hands: h,
      lesson: l?.n ?? 99,
      tempo: s.tempo,
      beat: s.beat,
      steps: st.map((x) => ({
        start: x.start,
        ...(main.size && { main: main.get(x.index) ?? null }), // cách chấm nốt chính
        ring: s.pedal.find((span) => span.start <= x.start && x.start < span.end)?.end ?? null, // nhả pedal lúc nào
        notes: [...new Map(x.notes.map((n) => [n.midi, { midi: n.midi, ticks: n.ticks, hand: n.hand }])).values()],
      })),
    });
  }
}
writeFileSync(process.argv[2], JSON.stringify(out));
