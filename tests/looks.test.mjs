/** Ba kiểu xem khi tập: chỉ nốt rơi, cả hai, chỉ khuông nhạc. Đổi giữa bài không mất gì, và nghe chấm như nhau. */
import assert from "node:assert/strict";
import { beforeEach, test } from "node:test";
import { fakeBrowser } from "./fake-browser.mjs";

const { window, clock, run, settle } = fakeBrowser();
const { document } = window;
const app = document.getElementById("app");
const { hub } = await import("../js/input/hub.js");
const { fromKeys } = await import("../js/practice/match.js");
const { settings } = await import("../js/store.js");
const { StageNames } = await import("../js/view/stage-names.js");
const { buildScore, stepsFor } = await import("../js/practice/score.js");
const { pieceById } = await import("../js/course/pieces.js");
const { rangeFor } = await import("../js/view/keyboard-layout.js");
await import("../js/main.js");

const go = async (hash) => {
  window.location.hash = hash;
  window.dispatchEvent(new window.Event("hashchange"));
  await settle();
  await settle();
  run(0.1);
};
const heard = (...midis) => {
  hub.dispatchEvent(new CustomEvent("heard", { detail: fromKeys(clock.time, midis) }));
  run(0.4);
};
const ready = () => {
  hub.midiNames = ["Đàn thử"];
  hub.dispatchEvent(new CustomEvent("change"));
  run(0.1);
};
const main = () => app.querySelector("main");
const pick = async (look) => {
  app.querySelector(`[data-look="${look}"][aria-pressed]`).click();
  await settle();
  run(0.1);
};
const coach = () => app.querySelector(".coach").textContent;
const hits = () => app.querySelectorAll(".notation .is-hit").length;
const MARY = "#/bai/do-dai-not/mary-phai/R"; // Mi Rê Đô Rê Mi Mi Mi
const HANDS = "#/bai/ba-hop-am/ba-hop-am/L"; // hợp âm C, F, G

beforeEach(async () => {
  settings.look = undefined;
  settings.names = undefined;
  settings.focus = undefined;
  await go("#/");
  hub.midiNames = [];
});

test("mặc định là cả hai; chọn kiểu nào thì bài sau vẫn kiểu đó", async () => {
  await go(MARY);
  assert.equal(main().dataset.look, "both");
  assert.equal(app.querySelectorAll(".looks button").length, 3);
  assert.equal(app.querySelector(".stage canvas").hidden, false);
  await pick("keys");
  assert.equal(main().dataset.look, "keys");
  assert.deepEqual([...app.querySelectorAll(".stage canvas")].map((c) => [c.className, c.hidden]), [["", true], ["falling", false]]);
  await go("#/bai/nam-not-khoa-sol/nam-not-phai/R");
  assert.equal(main().dataset.look, "keys");
  assert.equal(app.querySelector('[data-look="keys"][aria-pressed]').getAttribute("aria-pressed"), "true");
  settings.look = "gì đó lạ";
  await go(MARY);
  assert.equal(main().dataset.look, "both");
});

test("đổi kiểu xem giữa bài: giữ chỗ đang chơi, chơi tiếp tới hết và được ghi điểm", async () => {
  await go(MARY);
  ready();
  heard(64);
  heard(62);
  assert.equal(hits(), 2);
  await pick("keys");
  heard(60);
  await pick("sheet");
  assert.equal(hits(), 3);
  heard(62);
  await pick("both");
  assert.equal(hits(), 4);
  for (const midi of [64, 64, 64, 62, 62, 62, 64, 67, 67, 64, 62, 60, 62, 64, 64, 64, 64, 62, 62, 64, 62, 60]) heard(midi);
  assert.match(app.querySelector(".result h2").textContent, /^Đúng cả 26 lượt bấm/);
});

test("chỉ khuông nhạc: lời nhắc không nói tên nốt, vấp hai lần cùng một chỗ mới nói", async () => {
  settings.look = "sheet";
  await go(MARY);
  ready();
  assert.match(coach(), /^Đọc nốt đang sáng/);
  assert.equal(app.querySelectorAll(".notation .note-name").length, 0, "bài đầu khóa bật sẵn tên nốt, nhưng ở đây thì ẩn");
  heard(65);
  run(1);
  assert.match(coach(), /Bạn vừa đánh Fa\. Đọc lại nốt đang sáng\./);
  heard(65);
  run(1);
  assert.match(coach(), /Cần Bấm Mi|Cần Mi/);
  heard(64);
  assert.match(coach(), /^Đọc nốt đang sáng/);
  [...app.querySelectorAll("button")].find((b) => b.textContent === "Tên nốt").click();
  assert.ok(app.querySelectorAll(".notation .note-name").length > 0, "tự bật thì vẫn hiện");
  await pick("both");
  assert.match(coach(), /Rê/);
});

test("chỉ khuông nhạc: thiếu nốt trong hợp âm thì chỉ báo thiếu mấy nốt", async () => {
  settings.look = "sheet";
  await go(HANDS);
  ready();
  heard(48);
  assert.match(coach(), /^Còn thiếu 2 nốt\./);
});

test("chỉ nốt rơi: vẫn nhắc tên nốt, và chỉ cách chọn ô lặp khi khuông nhạc đang ẩn", async () => {
  settings.look = "keys";
  await go(MARY);
  ready();
  assert.match(coach(), /Mi/);
  [...app.querySelectorAll("button")].find((b) => b.textContent === "Chọn ô để lặp").click();
  assert.match(coach(), /Chuyển sang Cả hai hoặc Khuông nhạc/);
});

test("bài luyện đọc nốt giữ nguyên, không có nút chọn kiểu xem", async () => {
  settings.look = "keys";
  await go("#/doc-not/sol-1");
  assert.equal(app.querySelector(".looks"), null);
  assert.equal(main().dataset.look, "both");
});

/** Vẽ một bài ở cỡ cho trước và ghi lại mọi chữ đã viết. */
const paint = (id, hands, width, height, step = 0) => {
  const canvas = document.createElement("canvas");
  Object.defineProperty(canvas, "clientWidth", { value: width });
  Object.defineProperty(canvas, "clientHeight", { value: height });
  const stage = new StageNames(canvas);
  const score = buildScore(pieceById(id));
  const steps = stepsFor(score, hands);
  stage.resize();
  stage.setScore(score, steps, rangeFor(score.steps.flatMap((s) => s.notes.map((n) => n.midi))));
  const texts = [];
  const real = stage.g.fillText.bind(stage.g);
  stage.g.fillText = (text, x, y) => {
    texts.push({ text: String(text), x, y, size: Number(/([\d.]+)px/.exec(stage.g.font)[1]) });
    real(text, x, y);
  };
  stage.left = null;
  stage.update({ tick: steps[step].start, step, targets: new Map(steps[step].notes.map((n) => [n.midi, n.hand])), delta: 0.1 });
  return { stage, texts, steps, score };
};

test("tên nốt có trên mọi phím đang thấy và mọi khối đang rơi, chữ không nhỏ quá", () => {
  for (const [width, height] of [[844, 390], [390, 640], [1400, 700]]) {
    const { stage, texts, steps } = paint("petzold", "RL", width, height);
    const { unit, keyHeight } = stage.view;
    assert.ok(unit >= 25, `phím rộng ${unit}`);
    const line = height - keyHeight;
    const seen = stage.layout.keys.filter((k) => (k.x - stage.left) * unit > 0 && (k.x - stage.left) * unit < width);
    for (const key of seen) {
      const x = (key.x - stage.left) * unit;
      const names = texts.filter((t) => t.y > line && Math.abs(t.x - x) < 1 && /^(Đô|Rê|Mi|Fa|Sol|La|Si)/.test(t.text));
      assert.equal(names.length, 1, `phím ${key.midi} ở ${width}`);
      assert.ok(names[0].size >= 8, `chữ ${names[0].size} ở ${width}`);
    }
    // Bước đầu: mỗi nốt sắp bấm có tên ngay trên vạch
    for (const note of steps[0].notes) {
      const x = (stage.layout.byMidi.get(note.midi).x - stage.left) * unit;
      assert.ok(texts.some((t) => t.y < line && t.y > line - 40 && Math.abs(t.x - x) < 1), `khối ${note.midi}`);
    }
  }
});

test("phím đen gọi theo bản nhạc: giọng có dấu giáng thì ghi giáng", () => {
  const flat = paint("clair-de-lune", "RL", 844, 390);
  assert.equal(flat.stage.names.get(61).join(""), "Rê♭");
  assert.equal(flat.stage.names.get(59).join(""), "Si", "phím trắng giữ tên quen");
  const sharp = paint("petzold", "RL", 844, 390);
  assert.equal(sharp.stage.names.get(66).join(""), "Fa♯");
});

test("điện thoại cầm dọc, bài rộng: màn hình trượt theo, nốt cần bấm lúc nào cũng thấy", () => {
  const { stage, steps } = paint("clair-de-lune", "RL", 390, 640);
  steps.forEach((step, i) => {
    stage.left = null;
    stage.update({ tick: step.start, step: i, targets: new Map(), delta: 0.1 });
    for (const note of step.notes) {
      const x = (stage.layout.byMidi.get(note.midi).x - stage.left) * stage.view.unit;
      assert.ok(x > 5 && x < 385, `bước ${i}, nốt ${note.midi} ở ${x}`);
    }
  });
});

test("bấm phím trên màn hình trúng đúng phím, kể cả khi đang trượt", () => {
  const { stage } = paint("petzold", "RL", 390, 640);
  stage.canvas.getBoundingClientRect = () => ({ left: 0, top: 0, width: 390, height: 640 });
  const { unit, keyHeight } = stage.view;
  for (const key of stage.layout.keys) {
    const x = (key.x - stage.left) * unit;
    if (x < 2 || x > 388) continue;
    assert.equal(stage.pick({ clientX: x, clientY: 640 - keyHeight * (key.black ? 0.7 : 0.1) }), key.midi);
  }
  assert.equal(stage.pick({ clientX: 100, clientY: 100 }), null);
});
