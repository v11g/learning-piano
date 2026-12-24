/** Cách chấm: công bằng với tiếng nghe qua micro, chặt với phím nhận thẳng từ đàn. */
import assert from "node:assert/strict";
import test from "node:test";
import { NoteListener } from "../js/audio/note-listener.js";
import { compactLog, wavFile } from "../js/audio/recording.js";
import { TempoSession, WaitSession, fromAudio, fromKeys } from "../js/practice/match.js";
import { readRecording } from "./listening/read-recording.mjs";

const LOWEST = 28;
/** Một lần nghe qua micro: { nốt: [chắc bao nhiêu, to lên bao nhiêu dB] } */
function mic(time, notes, extra = {}) {
  const probs = new Float32Array(73);
  const rises = new Float32Array(73);
  for (const [midi, [p, rise]] of Object.entries(notes)) {
    probs[midi - LOWEST] = p;
    rises[midi - LOWEST] = rise;
  }
  return fromAudio({ time, probs, rises, ...extra }, LOWEST);
}
const steps = (...midis) => midis.map((m) => ({ notes: [m].flat().map((midi) => ({ midi })) }));

test("chờ nốt qua micro: nốt lạ chỉ bị tính khi nốt đúng không tới ngay sau", () => {
  const s = new WaitSession(steps(60, 62));
  assert.deepEqual(s.hear(mic(1, { 61: [0.99, 20] })).wrongs, [], "mới nghi, chưa kết luận");
  const right = s.hear(mic(1.2, { 60: [0.99, 20] }));
  assert.ok(right.advanced && right.clean, "nốt đúng tới ngay thì bỏ qua");
  s.hear(mic(2, { 63: [0.99, 20] }));
  assert.deepEqual(s.settle(2.2), []);
  assert.deepEqual(s.settle(2.4), [63], "chờ mãi không thấy nốt đúng thì là gõ nhầm");
  assert.equal(s.hear(mic(3, { 62: [0.99, 20] })).clean, false);
  assert.equal(s.cleanSteps, 1);
});

test("chờ nốt qua micro: nốt đang ngân, tiếng hụt không bị coi là gõ nhầm", () => {
  const s = new WaitSession(steps(60, 62, 64));
  s.hear(mic(1, { 60: [0.99, 30] }));
  s.hear(mic(1.8, { 60: [0.95, 2] })); // nhả phím, Đô còn ngân bị nghe lại
  assert.deepEqual(s.settle(3), []);
  s.hear(mic(3.1, { 62: [0.99, 25] }));
  s.hear(mic(3.6, { 70: [0.99, 12] }, { glitch: true }));
  assert.deepEqual(s.settle(5), []);
  s.hear(mic(5.1, { 64: [0.99, 25] }));
  assert.equal(s.cleanSteps, 3);
  assert.equal(s.wrongCount, 0);
});

test("chờ nốt: bấm nhầm phím MIDI thì tính ngay", () => {
  const s = new WaitSession(steps(60, 62));
  assert.deepEqual(s.hear(fromKeys(1, [61])).wrongs, [61]);
  assert.equal(s.hear(fromKeys(1.1, [60])).clean, false);
});

const line = [60, 62, 64, 65, 67, 67, 67, 65, 64, 62, 60, 60, 60, 64, 67, 64, 60];
const timed = (midis, beat = 0.8) => midis.map((midi, i) => ({ time: 1 + i * beat, notes: [{ midi }] }));

test("theo nhịp: khựng lại vài chỗ vẫn đủ nốt, chỉ là trễ nhịp", () => {
  const s = new TempoSession(timed(line), 0.8);
  let behind = 0;
  line.forEach((midi, i) => {
    if (i === 4 || i === 9) behind = 0.7;
    s.hear(fromKeys(1 + i * 0.8 + behind, [midi]));
    behind *= 0.5;
  });
  const r = s.summary();
  assert.equal(r.hit, 17);
  assert.equal(r.wrong, 0);
  assert.ok(r.late >= 2);
});

test("theo nhịp: tiếng tới trễ đều 0,3 giây như loa Bluetooth vẫn đúng nhịp", () => {
  const s = new TempoSession(timed(line), 0.8);
  line.forEach((midi, i) => s.hear(fromKeys(1.3 + i * 0.8, [midi])));
  const r = s.summary();
  assert.equal(r.hit, 17);
  assert.equal(r.onTime, 17);
});

test("theo nhịp: bỏ sót và gõ nhầm vẫn bị thấy", () => {
  const s = new TempoSession(timed(line), 0.8);
  line.forEach((midi, i) => {
    if (i === 3) return; // bỏ một nốt
    s.hear(fromKeys(1 + i * 0.8, [i === 7 ? midi + 1 : midi]));
  });
  const r = s.summary();
  assert.equal(r.hit, 15);
  assert.equal(r.wrong, 1);
  assert.deepEqual(r.missed.map((m) => m.step), [3, 7]);
});

test("bộ nghe đánh dấu chỗ luồng tiếng bị hụt, còn im lặng dài thì không", () => {
  const model = { lowest: LOWEST, predict: () => new Float32Array(73) };
  const strike = (gapFrom, gapTo) => {
    const listener = new NoteListener({ sampleRate: 16000, model });
    const audio = Float32Array.from({ length: 32000 }, (_, i) => (i > 16000 ? 0.3 * Math.sin(i * 0.17) * Math.exp(-(i - 16000) / 8000) : 0.001 * Math.sin(i)) + 1e-5);
    audio.fill(0, gapFrom, gapTo);
    return listener.push(audio).filter((e) => Math.abs(e.time - 1) < 0.1);
  };
  assert.deepEqual(strike(0, 0).map((e) => e.glitch), [false]);
  assert.ok(strike(16300, 16420).every((e) => e.glitch));
  assert.ok(strike(4000, 15990).every((e) => !e.glitch));
});

test("tệp ghi một lượt tập: nghe được và đọc lại được", () => {
  const samples = Int16Array.from({ length: 4801 }, (_, i) => 1000 * Math.sin(i / 10));
  const probs = new Float32Array(73);
  probs[32] = 0.9;
  const heard = compactLog([{ time: 5.5, probs, rises: new Float32Array(73).fill(12), glitch: false }], 5);
  const back = readRecording(wavFile({ samples, sampleRate: 48000 }, { piece: "nam-not-phai", heard, note: "Đô" }));
  assert.equal(back.sampleRate, 48000);
  assert.equal(back.samples.length, 4801);
  assert.deepEqual(back.details, { piece: "nam-not-phai", heard: [{ t: 0.5, notes: [[60, 0.9, 12]] }], note: "Đô" });
});

test("bài dày hợp âm: micro chấm giai điệu và chỗ đổi hợp âm, hợp âm lặp không bị đòi và không bị coi là sai", async () => {
  const { buildScore, mainSteps, stepsFor } = await import("../js/practice/score.js");
  const { fromKeys, WaitSession } = await import("../js/practice/match.js");
  const score = buildScore({ id: "x", time: "4/4", absolute: true, R: "b'2 c''", L: "<g b e'>4 q <fis a e'> q" });
  const all = stepsFor(score, "RL");
  const main = mainSteps(all);
  assert.equal(all.length, 4);
  assert.deepEqual(main.map((s) => s.notes.map((n) => n.midi)), [[71, 55, 59], [72, 54, 57]]);
  assert.deepEqual(main.map((s) => s.index), [0, 2]);
  const session = new WaitSession(main);
  assert.ok(session.hear(fromKeys(1, [71, 55, 59, 64])).advanced);
  assert.deepEqual(session.hear(fromKeys(2, [55, 59, 64])).wrongs, []); // hợp âm lặp lại
  assert.ok(session.hear(fromKeys(3, [72, 54, 57, 64])).advanced);
  assert.equal(session.cleanSteps, 2);
});

test("quãng tám bấm cùng lúc: micro nghe ra một nốt là đủ, MIDI vẫn đòi cả hai", async () => {
  const { fromAudio, fromKeys, TempoSession, WaitSession } = await import("../js/practice/match.js");
  const step = [{ notes: [{ midi: 60 }, { midi: 72 }] }];
  const mic = (time, midis) => fromAudio({ time, probs: Array.from({ length: 60 }, (_, i) => (midis.includes(i + 40) ? 0.95 : 0)) }, 40);
  assert.ok(new WaitSession(step).hear(mic(1, [72])).advanced);
  assert.ok(!new WaitSession([{ notes: [{ midi: 60 }, { midi: 67 }] }]).hear(mic(1, [67])).advanced);
  assert.ok(!new WaitSession(step).hear(fromKeys(1, [72])).advanced);
  for (const [heard, missed] of [[mic(1, [60]), 0], [fromKeys(1, [60]), 1]]) {
    const tempo = new TempoSession([{ time: 1, ...step[0] }], 1);
    tempo.hear(heard);
    assert.equal(tempo.summary().missed.length, missed);
  }
});

test("nốt trầm gõ dồn trên một phím: micro chỉ chấm lần đầu, giai điệu lặp thì vẫn chấm đủ", async () => {
  const { buildScore, mainSteps, stepsFor } = await import("../js/practice/score.js");
  const main = mainSteps(stepsFor(buildScore({ id: "x", time: "3/8", absolute: true, R: "e''8 e'' e'' |", L: "a,16 a, a, a, a, a, |" }), "RL"));
  assert.deepEqual(main.map((s) => s.notes.map((n) => n.midi)), [[76, 45], [76], [76]]);
});

test("chùm hai chia đều ba móc đơn, nốt móc bốn được nhận", async () => {
  const { buildScore, QUARTER } = await import("../js/practice/score.js");
  const { steps, measures } = buildScore({ id: "x", time: "3/8", absolute: true, R: "\\d { c'8 e' } | c'8. d'64 e' f' g' a' b' c'' d'' r16 |" });
  assert.deepEqual(steps.slice(0, 3).map((s) => s.start / QUARTER), [0, 0.75, 1.5]);
  assert.equal(steps[4].start - steps[3].start, QUARTER / 16);
  assert.equal(measures.length, 2);
});
