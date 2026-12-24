/** Chế độ tập trung: nút ẩn khi chơi, hiện khi cần, không mất chỗ đang chơi, và báo ngay khi mất tiếng đàn vào. */
import assert from "node:assert/strict";
import { beforeEach, test } from "node:test";
import { fakeBrowser } from "./fake-browser.mjs";

const { window, clock, run, settle } = fakeBrowser();
const { document } = window;
const app = document.getElementById("app");

const full = { asked: 0, left: 0, element: null, refuse: false };
document.documentElement.requestFullscreen = async () => {
  full.asked++;
  if (full.refuse) throw new Error("không cho");
  full.element = document.documentElement;
};
Object.defineProperty(document, "fullscreenElement", { get: () => full.element });
document.exitFullscreen = async () => {
  full.left++;
  full.element = null;
};
Object.defineProperty(document, "hidden", { get: () => false });
const locks = [];
window.navigator.wakeLock = { request: async () => {
  const lock = { released: false, release: async () => void (lock.released = true) };
  locks.push(lock);
  return lock;
} };

const { hub } = await import("../js/input/hub.js");
const { fromKeys } = await import("../js/practice/match.js");
const { settings } = await import("../js/store.js");
await import("../js/main.js");

const go = async (hash) => {
  window.location.hash = hash;
  window.dispatchEvent(new window.Event("hashchange"));
  await settle();
  await settle();
  run(0.1);
};
const heard = (...midis) => hub.dispatchEvent(new CustomEvent("heard", { detail: fromKeys(clock.time, midis) }));
const change = (names) => {
  hub.midiNames = names;
  hub.dispatchEvent(new CustomEvent("change"));
};
const button = (text) => [...app.querySelectorAll("button")].find((b) => b.textContent.includes(text));
const main = () => app.querySelector("main");
const bare = () => main().classList.contains("bare");
const bars = () => [app.querySelector(".practice-top"), app.querySelector(".controls")];
const inert = () => bars().every((bar) => bar.hasAttribute("inert"));
const pointer = (type, target, init = {}) => {
  const event = new window.MouseEvent(type, { bubbles: true, cancelable: true, detail: 1, ...init });
  Object.defineProperty(event, "pointerType", { value: init.pointerType ?? "touch" });
  target.dispatchEvent(event);
  return event;
};
const key = (name) => window.dispatchEvent(new window.KeyboardEvent("keydown", { key: name, bubbles: true }));
const coach = () => app.querySelector(".coach").textContent;
const hits = () => app.querySelectorAll(".is-hit").length;
const MARY = "#/bai/do-dai-not/mary-phai/R"; // Mi Rê Đô Rê Mi Mi Mi
const NOTES = [64, 62, 60, 62, 64, 64, 64];

beforeEach(async () => {
  settings.focus = undefined;
  Object.assign(full, { asked: 0, left: 0, element: null, refuse: false });
  hub.midiNames = [];
  await go("#/");
});

test("chờ nốt: Bắt đầu mở toàn màn hình, nốt đúng đầu tiên ẩn nút, nốt sai thì không", async () => {
  await go(MARY);
  assert.equal(full.asked, 0);
  button("Bắt đầu").click();
  assert.equal(full.asked, 1);
  assert.equal(bare(), false);
  heard(61);
  assert.equal(bare(), false);
  clock.time += 0.5;
  heard(64);
  assert.ok(bare() && inert());
  assert.ok(app.querySelector(".coach") && !app.querySelector(".sheet").hasAttribute("inert"));
  run(30); // dừng lại suy nghĩ: vẫn ẩn
  assert.ok(bare());
});

test("máy không cho toàn màn hình thì vẫn chơi và vẫn ẩn nút", async () => {
  full.refuse = true;
  await go(MARY);
  button("Bắt đầu").click();
  await settle();
  heard(64);
  assert.ok(bare());
});

test("chạm để hiện nút: không bấm nhầm thứ gì, không mất chỗ, chơi tiếp thì ẩn lại", async () => {
  await go(MARY);
  heard(64);
  const zone = app.querySelectorAll(".bar-zone")[1];
  pointer("pointerdown", zone);
  assert.ok(!bare() && !inert());
  assert.ok(main().classList.contains("focused"), "khuông nhạc giữ nguyên chỗ");
  pointer("click", zone);
  assert.ok(button("Chọn ô để lặp"), "lần chạm gọi nút không được chọn ô nhịp");
  assert.equal(hits(), 1);
  clock.time += 1;
  heard(62);
  assert.equal(bare(), false, "vừa chạm xong thì chưa ẩn");
  clock.time += 3;
  heard(60);
  assert.ok(bare());
  assert.equal(hits(), 3);
});

test("bấm phím đàn trên màn hình là chơi, không gọi nút ra", async () => {
  await go(MARY);
  heard(64);
  const canvas = app.querySelector("canvas");
  const play = () => hub.press(62);
  canvas.addEventListener("pointerdown", play, { once: true });
  pointer("pointerdown", canvas);
  assert.ok(bare());
  assert.equal(hits(), 2);
});

test("chuột rung không gọi nút, đưa chuột đi thì có", async () => {
  await go(MARY);
  heard(64);
  const sheet = app.querySelector(".sheet");
  const move = (x, y = 100) => pointer("pointermove", sheet, { pointerType: "mouse", screenX: x, screenY: y });
  for (let i = 0; i < 40; i++) {
    clock.time += 0.02;
    move(100 + (i % 2) * 4);
  }
  assert.ok(bare());
  clock.time += 1;
  for (const x of [100, 110, 122, 140]) {
    clock.time += 0.02;
    move(x);
  }
  assert.equal(bare(), false);
});

test("Esc, thoát toàn màn hình và phím Tab đều hiện nút, giữ chỗ đang chơi", async () => {
  await go(MARY);
  button("Bắt đầu").click();
  heard(64);
  key("Escape");
  assert.equal(bare(), false);
  clock.time += 4;
  heard(62);
  assert.ok(bare());
  full.element = null;
  document.dispatchEvent(new window.Event("fullscreenchange"));
  assert.equal(bare(), false);
  clock.time += 4;
  heard(60);
  assert.ok(bare());
  key("Tab");
  assert.ok(!inert());
  button("Nghe mẫu").focus();
  clock.time += 4;
  heard(62);
  assert.equal(bare(), false, "đang dùng bàn phím để tới một nút thì đừng ẩn nút đó");
  assert.equal(hits(), 4);
});

test("hết bài thì mọi nút trở lại, chỗ đứng của bàn phím không nằm ở nút đang ẩn", async () => {
  await go(MARY);
  button("Bắt đầu").focus();
  heard(64);
  assert.ok(document.activeElement === main());
  const all = (await import("../js/practice/score.js")).buildScore((await import("../js/course/pieces.js")).pieceById("mary-phai")).steps;
  for (const step of all.slice(1)) {
    clock.time += 0.4;
    heard(...step.notes.map((n) => n.midi));
  }
  assert.equal(app.querySelector(".result").hidden, false);
  assert.ok(!bare() && !inert() && !main().classList.contains("focused"));
});

test("theo nhịp: có tiếng đàn vào thì ẩn ngay lúc đếm, dừng thì hiện lại", async () => {
  await go(MARY);
  button("Theo nhịp").click();
  button("Bắt đầu").click();
  assert.equal(bare(), false, "chưa có micro thì để nút micro ở đó");
  button("Dừng").click();
  change(["Đàn"]);
  button("Bắt đầu").click();
  assert.ok(bare());
  run(1);
  pointer("pointerdown", app.querySelector(".sheet"));
  button("Dừng").click();
  assert.ok(!bare() && !main().classList.contains("focused"));
});

test("mất tiếng đàn vào thì báo ngay và giữ nút cho tới khi nối lại", async () => {
  await go(MARY);
  change(["Đàn"]);
  heard(64);
  assert.ok(bare());
  assert.equal(app.querySelector(".listening").dataset.source, "midi");
  change([]);
  assert.equal(bare(), false);
  assert.match(coach(), /Mất kết nối đàn điện/);
  assert.equal(app.querySelector(".coach").dataset.tone, "wrong");
  clock.time += 10;
  heard(62);
  assert.equal(bare(), false);
  change(["Đàn"]);
  clock.time += 10;
  heard(60);
  assert.ok(bare());
  assert.equal(hits(), 3);
});

test("mất tiếng đàn khi đang chạy theo nhịp thì dừng, không chấm tiếp", async () => {
  await go(MARY);
  change(["Đàn"]);
  button("Theo nhịp").click();
  button("Bắt đầu").click();
  run(1);
  change([]);
  assert.match(coach(), /Mất kết nối/);
  run(30);
  assert.ok(app.querySelector(".result").hidden);
  assert.ok(button("Bắt đầu"));
});

test("tắt trong bảng lựa chọn hoặc Cài đặt, và được nhớ", async () => {
  await go(MARY);
  button("Tự ẩn nút khi chơi").click();
  assert.equal(settings.focus, false);
  button("Bắt đầu").click();
  assert.equal(full.asked, 0);
  heard(64);
  assert.equal(bare(), false);
  await go("#/cai-dat");
  assert.equal(button("Luôn hiện nút").getAttribute("aria-pressed"), "true");
  button("Tự ẩn nút").click();
  await go(MARY);
  heard(64);
  assert.ok(bare());
});

test("vạch tiến độ chạy theo bài", async () => {
  await go(MARY);
  const line = () => Number(app.querySelector(".progress-line i").style.transform.match(/[\d.]+/)[0]);
  assert.equal(line(), 0);
  for (const midi of NOTES) {
    clock.time += 0.4;
    heard(midi);
  }
  run(0.1);
  assert.ok(line() > 0.1 && line() < 1);
});

test("giữ màn hình sáng: xin lại khi quay về trang, nhả khi rời màn hình tập", async () => {
  await go(MARY);
  const lock = locks.at(-1);
  assert.equal(lock.released, false);
  lock.released = true; // hệ thống nhả khi trang bị che
  document.dispatchEvent(new window.Event("visibilitychange"));
  await settle();
  assert.notEqual(locks.at(-1), lock);
  button("Bắt đầu").click();
  await go("#/");
  assert.ok(locks.at(-1).released);
  assert.equal(full.left, 1);
});

test("đọc nốt và kiểm tra đầu vào cũng ẩn nút", async () => {
  await go("#/doc-not/sol-1");
  for (let midi = 60; midi <= 67 && !bare(); midi++) {
    clock.time += 1;
    heard(midi);
  }
  assert.ok(bare() && inert());
  const random = Math.random;
  Math.random = () => 0;
  await go("#/chon-bai");
  heard(60);
  Math.random = random;
  const actions = app.querySelector(".check > .row");
  assert.ok(bare() && actions.hasAttribute("inert"));
  assert.ok(!app.querySelector(".check").hasAttribute("inert"));
  key("Escape");
  assert.ok(!bare() && !actions.hasAttribute("inert"));
});
