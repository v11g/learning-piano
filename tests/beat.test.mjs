/** Bóng nảy và gõ theo: chấm đúng, sớm, trễ, lỡ, gõ thừa; micro trễ đều thì không trách người gõ. */
import assert from "node:assert/strict";
import { beforeEach, test } from "node:test";
import { fakeBrowser } from "./fake-browser.mjs";

const { window, clock, sounds, run, settle } = fakeBrowser();
const app = window.document.getElementById("app");
const { hub } = await import("../js/input/hub.js");
const { fromKeys } = await import("../js/practice/match.js");
const { onTime, placeTap } = await import("../js/view/beat-visual.js");
await import("../js/main.js");

const BEAT = 0.8;
const $ = (s) => app.querySelector(s);
const button = (text) => [...app.querySelectorAll("button")].find((b) => b.textContent.includes(text));
const coach = () => $(".beat-coach").textContent;
const heard = (source) => hub.dispatchEvent(new CustomEvent("heard", { detail: { ...fromKeys(clock.time, [60]), source } }));
const open = async () => {
  window.location.hash = "#/";
  window.dispatchEvent(new window.Event("hashchange"));
  window.location.hash = "#/bai/do-dai-not";
  window.dispatchEvent(new window.Event("hashchange"));
  for (let i = 0; i < 4; i++) await settle();
  run(0.1);
};
/** Bấm Gõ theo rồi gõ ở những phách đã cho (cộng độ lệch, giây). */
const play = (beats, source) => {
  button("Gõ theo").click();
  const zero = clock.time + 0.15 + 4 * BEAT;
  const queue = beats.map(([beat, offset = 0]) => zero + beat * BEAT + offset).sort((a, b) => a - b);
  while (clock.time < zero + 8.6 * BEAT) {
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
beforeEach(open);

test("xếp cái gõ vào nốt gần nhất, xa quá là gõ thừa", () => {
  assert.deepEqual(placeTap([1, 2, 3], new Map(), 2.1, 1).step, 1);
  assert.equal(placeTap([1, 3], new Map(), 2, 1), null);
  assert.equal(placeTap([1, 2], new Map([[1, 0]]), 2, 1), null);
  assert.ok(onTime(BEAT) > 0.1 && onTime(BEAT) < 0.14);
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
