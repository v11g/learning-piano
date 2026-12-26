/** Bóng nảy và gõ theo: chấm đúng, sớm, trễ, lỡ, gõ thừa; micro trễ đều thì không trách người gõ. */
import assert from "node:assert/strict";
import { beforeEach, test } from "node:test";
import { fakeBrowser } from "./fake-browser.mjs";

const { window, clock, sounds, run, settle } = fakeBrowser();
const app = window.document.getElementById("app");
const { hub } = await import("../js/input/hub.js");
const { fromKeys } = await import("../js/practice/match.js");
const { LESSONS } = await import("../js/course/course.js");
const { mixRows, onTime, placeTap } = await import("../js/view/beat-visual.js");
const { recordTest } = await import("../js/store.js");
const { LEVEL_TESTS } = await import("../js/course/level-tests.js");
Object.entries(LEVEL_TESTS).forEach(([level, parts]) => parts.forEach((part) => recordTest(level, part.id)));
await import("../js/main.js");

const BEAT = 0.8;
const $ = (s) => app.querySelector(s);
const button = (text) => [...app.querySelectorAll("button")].find((b) => b.textContent.includes(text));
const coach = () => $(".beat-coach").textContent;
const heard = (source) => hub.dispatchEvent(new CustomEvent("heard", { detail: { ...fromKeys(clock.time, [60]), source } }));
const open = async (id = "do-dai-not") => {
  window.location.hash = "#/";
  window.dispatchEvent(new window.Event("hashchange"));
  window.location.hash = `#/bai/${id}`;
  window.dispatchEvent(new window.Event("hashchange"));
  for (let i = 0; i < 4; i++) await settle();
  run(0.1);
};
/** Bấm Gõ theo rồi gõ ở những phách đã cho (cộng độ lệch, giây). */
const play = (beats, source, { beat = BEAT, lead = 4, length = 8 } = {}) => {
  button("Gõ theo").click();
  const zero = clock.time + 0.15 + lead * beat;
  const queue = beats.map(([at, offset = 0]) => zero + at * beat + offset).sort((a, b) => a - b);
  while (clock.time < zero + (length + 0.6) * beat) {
    const next = queue[0] ?? Infinity;
    if (next - clock.time <= 0.02) {
      clock.time = Math.max(clock.time, next);
      heard(source);
      queue.shift();
    } else run(Math.min(0.02, next - clock.time));
  }
};
const row = (name) => [...app.querySelectorAll(".beat-row")].find((r) => r.textContent.startsWith(name));
const all = [0, 1, 2, 3, 4, 5, 6, 7];
beforeEach(() => open());

test("xếp cái gõ vào nốt gần nhất, xa quá là gõ thừa", () => {
  assert.deepEqual(placeTap([1, 2, 3], new Map(), 2.1, 0.45).step, 1);
  assert.equal(placeTap([1, 3], new Map(), 2, 0.45), null);
  assert.equal(placeTap([1, 2], new Map([[1, 0]]), 2, 0.45), null);
  assert.ok(onTime(BEAT) > 0.1 && onTime(BEAT) < 0.14);
  assert.ok(onTime(0.22) < 0.22 / 3, "nốt dày thì chặt hơn, không nốt nào nhận nhầm nốt bên cạnh");
});

test("ba hàng cùng trục: tròn 1 thanh, trắng 2, đen 4", () => {
  assert.deepEqual([...app.querySelectorAll(".beat-row")].map((r) => r.querySelectorAll(".block").length), [1, 2, 4]);
  assert.equal(app.querySelectorAll(".numbers b").length, 4);
  assert.ok(row("Đen").classList.contains("chosen"));
  assert.equal(app.querySelectorAll(".target").length, 4);
});

test("nghe mẫu: đủ nốt, tiếng nhịp đều, bóng chạm đất đúng phách và thanh lấp đầy", async () => {
  sounds.length = 0;
  row("Trắng").click();
  for (let i = 0; i < 30 && !sounds.length; i++) await settle();
  const begin = clock.time + 0.15;
  assert.equal(sounds.filter((s) => s.kind === "note").length, 4);
  const clicks = sounds.filter((s) => s.kind === "click").map((s) => s.at);
  assert.equal(clicks.length, 8);
  clicks.forEach((at, i) => assert.ok(Math.abs(at - begin - i * BEAT) < 1e-6));
  run(begin + 2 * BEAT - clock.time);
  const y = () => Math.abs(Number(/,\s*(-?[\d.]+)px/.exec($(".ball:last-child").style.transform)?.[1] ?? 0)); // trình duyệt giả bỏ phần dọc khi bằng 0
  assert.ok(y() < 8, "chạm đất ở phách 3");
  run(BEAT / 2);
  assert.ok(y() > 45, "trên cao giữa hai phách");
  const fills = [...row("Trắng").querySelectorAll(".block > i")].map((i) => Number(i.style.transform.match(/[\d.]+/)[0]));
  assert.equal(fills[0], 1);
  assert.ok(Math.abs(fills[1] - 0.25) < 0.05);
  run(8 * BEAT);
  assert.equal($(".beat-visual").dataset.mode, undefined);
  assert.match(coach(), /Gõ theo/);
});

test("gõ đúng hết", () => {
  play(all.map((b) => [b, 0.02]));
  assert.match(coach(), /8\/8 nốt đúng lúc/);
  assert.equal(app.querySelectorAll(".tap.good").length, 8);
});

test("gõ sớm, gõ trễ và lỡ nốt được nói rõ", () => {
  play(all.map((b) => [b, -0.2]));
  assert.match(coach(), /0\/8 nốt đúng lúc\. Bạn hay vào sớm/);
  assert.equal(app.querySelectorAll(".tap.early").length, 8);
  play([[0], [1, 0.2], [2, 0.2], [3], [4], [5, 0.2]]);
  assert.match(coach(), /3\/8 nốt đúng lúc\. Bạn hay vào trễ/);
  play([[0], [1], [2]]);
  assert.match(coach(), /3\/8 nốt đúng lúc\. Còn 5 nốt chưa gõ/);
  play([]);
  assert.match(coach(), /Chưa thấy bạn gõ/);
});

test("nốt trắng mà gõ mỗi phách thì nhắc là nốt đang ngân", async () => {
  row("Trắng").click();
  await settle();
  button("Dừng")?.click();
  play(all.map((b) => [b]));
  assert.match(coach(), /4\/4 nốt đúng lúc\. Chỉ gõ khi có nốt mới/);
});

test("micro trễ đều thì vẫn là đúng lúc, trễ không đều thì không", () => {
  const source = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(hub), "source");
  Object.defineProperty(hub, "source", { get: () => "mic", configurable: true });
  play(all.map((b) => [b, 0.16]), "mic");
  assert.match(coach(), /8\/8/);
  play(all.map((b) => [b, b % 2 ? 0.3 : 0]), "mic");
  assert.doesNotMatch(coach(), /8\/8/);
  delete hub.source;
  assert.ok(source);
});

test("gõ bằng phím cách và chạm vào hình; rời trang giữa chừng thì dừng hẳn", async () => {
  button("Gõ theo").click();
  run(0.15 + 4 * BEAT);
  window.dispatchEvent(new window.KeyboardEvent("keydown", { key: " ", bubbles: true, cancelable: true }));
  run(BEAT);
  $(".beats").dispatchEvent(new window.MouseEvent("pointerdown", { bubbles: true, cancelable: true }));
  assert.equal(app.querySelectorAll(".tap.good").length, 2);
  window.location.hash = "#/luyen";
  window.dispatchEvent(new window.Event("hashchange"));
  for (let i = 0; i < 4; i++) await settle();
  run(10);
  heard();
  assert.equal($(".beat-visual"), null);
});

// ---------- mọi bài dạy nhịp ----------

const looks = LESSONS.flatMap((l) => l.look.filter((v) => v.type === "beat").map((v) => [l, v]));
const listenTo = async (name) => {
  sounds.length = 0;
  row(name).click();
  for (let i = 0; i < 30 && !sounds.length; i++) await settle();
  return { notes: sounds.filter((s) => s.kind === "note"), clicks: sounds.filter((s) => s.kind === "click"), zero: clock.time + 0.15 };
};

test("mười ba bài, hàng nào cũng đầy đúng số đếm", () => {
  assert.equal(new Set(looks.map(([l]) => l.id)).size, 13);
  for (const [lesson, { beats, rows, bar = beats, group = bar }] of looks) {
    assert.ok(beats % bar === 0 && bar % group === 0, lesson.id);
    for (const [name, lengths] of rows) assert.ok(Math.abs(lengths.reduce((a, d) => a + Math.abs(d), 0) - beats) < 1e-6, `${lesson.id} ${name}`);
  }
});

test("mỗi bài mở được, mỗi hàng nghe được, chỉ có một hàng nút micro", async () => {
  for (const lesson of new Set(looks.map(([l]) => l))) {
    await open(lesson.id);
    assert.equal(app.querySelectorAll(".beat-visual").length, lesson.look.filter((v) => v.type === "beat").length, lesson.id);
    assert.equal(app.querySelectorAll(".beat-input").length, 1, lesson.id);
    for (const node of app.querySelectorAll("button.beat-row")) {
      sounds.length = 0;
      node.click();
      for (let i = 0; i < 30 && !sounds.length; i++) await settle();
      const at = sounds.filter((s) => s.kind === "note").map((s) => s.at).sort((a, b) => a - b);
      assert.ok(at.length > 1, `${lesson.id} ${node.textContent}`);
      at.slice(1).forEach((t, i) => assert.ok(t - at[i] < 1e-6 || t - at[i] > 0.21, `${lesson.id}: nốt quá sát`));
      run(0.5);
    }
  }
});

test("móc đơn: có chữ “và”; đen chấm rồi móc vào đúng chữ “và” của phách 2", async () => {
  await open("moc-don");
  assert.equal(app.querySelectorAll(".numbers .part").length, 0);
  row("Móc đơn").click();
  await settle();
  assert.equal($(".numbers").textContent.replace(/[^v]/g, "").length, 4);
  await open("cham-doi");
  button("Dừng")?.click();
  row("Đen chấm, móc").click();
  for (let i = 0; i < 30 && !button("Dừng"); i++) await settle();
  button("Dừng").click();
  play([[0], [1.5], [2], [4], [5.5], [6]]);
  assert.match(coach(), /6\/6 nốt đúng lúc/);
});

test("lặng: gõ vào chỗ lặng thì nhắc là dấu lặng", async () => {
  await open("nhip-ba");
  row("Trắng, lặng").click();
  for (let i = 0; i < 30 && !button("Dừng"); i++) await settle();
  button("Dừng").click();
  button("Gõ theo").click();
  run(0.15 + 3 * BEAT);
  heard();
  run(2.5 * BEAT);
  heard();
  assert.match(coach(), /dấu lặng/);
});

test("6/8 đếm tới 6, nhấn vào 1 và 4; 9/8 có chùm hai", async () => {
  await open("nhip-sau-tam");
  assert.match(coach(), /1 và 4/);
  assert.equal(app.querySelectorAll(".numbers .first").length, 2);
  const { clicks } = await listenTo("Đen chấm");
  assert.ok(Math.abs(clicks[1].at - clicks[0].at - 0.5) < 1e-6);
  await open("debussy");
  assert.deepEqual([...row("Chùm hai").querySelectorAll(".tuplet")].map((t) => t.textContent), ["2", "2", "2"]);
  await open("chum-ba");
  assert.deepEqual([...row("Chùm ba").querySelectorAll(".tuplet")].map((t) => t.textContent), ["3", "3"]);
});

test("đa nhịp: hàng Ghép gộp hai tay, chậm lại đủ để gõ, hai tay hai cao độ", async () => {
  const third = 1 / 3;
  assert.deepEqual(mixRows([[third, third, third], [0.5, 0.5]], 1).map((b) => b.hands.join("")), ["01", "0", "1", "0"]);
  await open("da-nhip");
  const { notes, clicks } = await listenTo("Ghép");
  const slow = clicks[1].at - clicks[0].at;
  assert.ok(slow > 1.2, String(slow));
  assert.equal(new Set(notes.map((n) => n.rate)).size, 2);
  button("Dừng").click();
  const once = [0, third, 0.5, 2 * third, 1, 1 + third, 1.5, 1 + 2 * third];
  play([...once, ...once.map((b) => b + 2), ...once.map((b) => b + 4)].map((b) => [b]), undefined, { beat: slow, lead: 4, length: 6 });
  assert.match(coach(), /(\d+)\/\1 nốt đúng lúc/);
});

test("pedal: hàng của chân chỉ để xem, cùng chạy với tay", async () => {
  await open("pedal");
  assert.equal(row("Pedal").tagName, "DIV");
  await listenTo("Tay");
  run(0.15 + 0.6);
  const fill = row("Pedal").querySelectorAll(".block > i")[1].style.transform;
  assert.ok(Number(/[\d.]+/.exec(fill)[0]) > 0.2, fill);
});
