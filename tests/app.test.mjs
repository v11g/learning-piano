/** Chạy cả ứng dụng trong trình duyệt giả: mọi màn hình, mọi bài, cả ba chế độ. */
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { test } from "node:test";
import { fakeBrowser } from "./fake-browser.mjs";

const browser = fakeBrowser();
const { window, clock, sounds, run, settle } = browser;
const app = window.document.getElementById("app");
const { hub } = await import("../js/input/hub.js");
const { LESSONS, DRILLS } = await import("../js/course/course.js");
const { PIECES, pieceById } = await import("../js/course/pieces.js");
const { buildScore, stepsFor } = await import("../js/practice/score.js");
const { fromKeys } = await import("../js/practice/match.js");
const { pieceRecord, settings } = await import("../js/store.js");
await import("../js/main.js");

const go = async (hash) => {
  window.location.hash = hash;
  window.dispatchEvent(new window.Event("hashchange"));
  await settle();
  await settle();
  run(0.1);
};
const heard = (midis, at = clock.time) => hub.dispatchEvent(new CustomEvent("heard", { detail: fromKeys(at, midis) }));
const button = (text) => [...app.querySelectorAll("button")].find((b) => b.textContent.includes(text));
const coach = () => app.querySelector(".coach").textContent;
const midisOf = (step) => [...new Set(step.notes.map((n) => n.midi))];

test("trang đầu liệt kê đủ bài", async () => {
  await go("#/");
  assert.equal(app.querySelectorAll(".keys li").length, LESSONS.length);
  assert.equal(app.querySelectorAll(".keys .current").length, 1);
});

test("mọi bài học mở được", async () => {
  for (const lesson of LESSONS) {
    await go(`#/bai/${lesson.id}`);
    assert.equal(app.querySelector("h1").textContent, lesson.title);
    assert.equal(app.querySelectorAll(".visual").length, lesson.look.length);
    for (const link of app.querySelectorAll(".piece-hands a")) assert.match(link.getAttribute("href"), /^#\/bai\/.+\/.+\/(R|L|RL)$/);
  }
});

test("chế độ chờ: chơi đúng hết mọi bài thì được ghi nhận", async () => {
  for (const lesson of LESSONS) {
    for (const [id, hands] of lesson.play) {
      const k = hands.at(-1);
      await go(`#/bai/${lesson.id}/${id}/${k}`);
      for (const step of stepsFor(buildScore(pieceById(id)), k)) {
        clock.time += 0.3;
        heard(midisOf(step));
      }
      run(0.1);
      assert.equal(app.querySelector(".result").hidden, false, id);
      assert.equal(pieceRecord(id).best[`${k}/wait`].accuracy, 1, id);
    }
  }
});

test("chế độ chờ: nốt sai được nói rõ và không cho qua", async () => {
  await go("#/bai/khoa-fa/mary-trai/L");
  heard([53]); // cần Mi (52), đánh Fa
  assert.match(coach(), /vừa đánh Fa\. Cần Mi/);
  assert.equal(app.querySelectorAll(".is-hit").length, 0);
  clock.time += 0.5;
  heard([52]);
  assert.equal(app.querySelectorAll(".is-hit").length, 1);
});

test("hợp âm gõ rải trong 1,2 giây vẫn được, thiếu nốt thì nói thiếu gì", async () => {
  await go("#/bai/ba-hop-am/ba-hop-am/L");
  heard([48]);
  clock.time += 0.1;
  heard([52]);
  assert.match(coach(), /Còn thiếu Sol/);
  clock.time += 0.1;
  heard([55]);
  assert.match(coach(), /Fa La Đô/);
});

test("theo nhịp: đếm đúng một ô, chấm đúng nhịp, sớm, trễ và bỏ sót", async () => {
  settings.speed = 1;
  for (const [route, id, k] of [["cung-luc", "ode-ngan", "RL"], ["giong-sol", "amazing-grace", "RL"], ["elise", "elise", "RL"], ["nhip-sau-tam", "row", "RL"]]) {
    await go(`#/bai/${route}/${id}/${k}`);
    button("Theo nhịp").click();
    sounds.length = 0;
    button("Bắt đầu").click();
    const score = buildScore(pieceById(id));
    const spt = 60 / score.tempo / score.beat;
    const begin = clock.time;
    run(0.02);
    // Mốc bắt đầu suy từ tiếng nhịp: các tiếng trước nốt đầu phải cách đều đúng một phách
    run(60 / score.tempo * (score.measure / score.beat) + 0.3);
    const clicks = sounds.filter((s) => s.kind === "click").map((s) => s.at);
    for (let i = 1; i < clicks.length; i++) assert.ok(Math.abs(clicks[i] - clicks[i - 1] - 60 / score.tempo) < 1e-6, `${id}: nhịp đều`);
    const origin = score.pickup ? score.measures[0].end : 0;
    const lead = Math.ceil((score.measure + origin) / score.beat);
    const zero = begin + 0.25 + (lead * score.beat - origin) * spt;
    assert.ok(Math.abs(clicks[0] - (begin + 0.25)) < 0.05, `${id}: tiếng đầu`);
    const queue = stepsFor(score, k).map((s, i) => ({ at: zero + s.start * spt + (i === 2 ? 0.14 : 0), midis: midisOf(s), skip: i === 4 }));
    run(score.length * spt + 3, (t) => {
      while (queue.length && queue[0].at <= t) {
        const q = queue.shift();
        if (!q.skip) heard(q.midis, q.at);
      }
    });
    const text = app.querySelector(".result").textContent;
    const total = stepsFor(score, k).reduce((a, s) => a + midisOf(s).length, 0);
    const skipped = midisOf(stepsFor(score, k)[4]).length;
    assert.equal(app.querySelector(".result").hidden, false, id);
    assert.ok(text.includes(`${total - skipped}/${total} nốt đúng`), `${id}: ${text}`);
    assert.match(text, / 0 sớm, [1-4] trễ/, id);
    assert.ok(app.querySelectorAll(".is-missed").length >= 1);
  }
});

test("nghe mẫu phát đủ nốt và micro bị tắt trong lúc đó", async () => {
  await go("#/bai/do-dai-not/mary-phai/R");
  sounds.length = 0;
  button("Nghe mẫu").click();
  await settle();
  await settle();
  await settle();
  run(0.2);
  assert.equal(sounds.filter((s) => s.kind === "note").length, stepsFor(buildScore(pieceById("mary-phai")), "R").length);
  assert.ok(button("Dừng nghe"));
  heard([64]);
  assert.equal(app.querySelectorAll(".is-hit").length, 0);
  run(60);
  assert.ok(button("Nghe mẫu"));
});

test("lặp một ô nhịp rồi tự quay lại", async () => {
  await go("#/bai/do-dai-not/mary-phai/R");
  app.querySelectorAll(".bar-zone")[1].dispatchEvent(new window.Event("click"));
  assert.ok(button("Lặp ô 2"));
  for (const midi of [64, 64, 64]) {
    clock.time += 0.4;
    heard([midi]);
  }
  assert.match(coach(), /Sạch cả đoạn/);
  await new Promise((r) => setTimeout(r, 1000));
  assert.match(coach(), /Mi/);
});

test("bài luyện đọc nốt chạy hết một lượt", async () => {
  for (const drill of DRILLS) {
    await go(`#/doc-not/${drill.id}`);
    // Không biết trước đề: thử lần lượt mọi nốt hoặc hợp âm trong bộ
    const pool = drill.pool ? drill.pool.map((m) => [m]) : Object.values(drill.chords);
    for (let guard = 0; app.querySelector(".result").hidden && guard < 400; guard++) {
      clock.time += 1.5;
      heard(pool[guard % pool.length]);
    }
    assert.equal(app.querySelector(".result").hidden, false, drill.id);
  }
});

test("trang thử tiếng đàn đi hết bốn phép thử", async () => {
  await go("#/nghe");
  for (const midis of [[60], [67], [48], [60, 64, 67]]) {
    clock.time += 1;
    heard(midis);
  }
  assert.equal(app.querySelectorAll(".tests .done").length, 4);
  assert.match(app.querySelector(".verdict").textContent, /nghe rõ/);
});

test("mỗi mục trong pieces.js đều được dùng trong khóa học", () => {
  const used = new Set(LESSONS.flatMap((l) => l.play.map(([id]) => id)));
  assert.deepEqual(PIECES.filter((p) => !used.has(p.id)).map((p) => p.id), []);
});

test("mỗi bài có trang trong tệp PDF, trang đầu và bài học dẫn tới đó", async () => {
  const { SHEETS, SHEET_PAGES } = await import("../js/course/sheet-pages.js");
  assert.ok(existsSync(new URL(`../${SHEETS}`, import.meta.url)));
  assert.deepEqual(Object.keys(SHEET_PAGES).sort(), PIECES.map((p) => p.id).sort());
  await go("#/");
  assert.ok(document.querySelector(`a[download][href="${SHEETS}"]`));
  await go("#/bai/elise");
  assert.equal(app.querySelector(".sheet-link").getAttribute("href"), `${SHEETS}#page=${SHEET_PAGES.elise}`);
});

test("khuông nhạc được phóng đúng tỉ lệ, con trỏ nằm trên nốt đầu", async () => {
  await go("#/bai/nam-not-khoa-sol/nam-not-phai/R");
  const svg = app.querySelector(".notation-strip svg");
  const natural = Number(svg.getAttribute("viewBox").split(/[ ,]+/)[2]);
  const scale = parseFloat(svg.style.width) / natural;
  const finger = Number(app.querySelector(".finger").getAttribute("x"));
  const shift = Number(app.querySelector(".notation-strip").style.transform.match(/-?[\d.]+(?=px)/)[0]);
  const cursor = Number(app.querySelector(".notation-cursor").style.transform.match(/-?[\d.]+(?=px)/)[0]);
  assert.ok(scale > 1);
  assert.ok(Math.abs(finger * scale + shift - cursor) < 6);
});

test("đã chơi bằng phím trên màn hình thì thôi nhắc bật micro", async () => {
  await go("#/bai/nam-not-khoa-sol/nam-not-phai/R");
  assert.match(coach(), /Bật micro/);
  hub.press(60);
  await settle();
  assert.equal(coach(), "Bấm Rê (ngón 2)");
});

test("theo nhịp mà không nghe thấy gì thì nhắc bật micro, không tính 0 điểm", async () => {
  await go("#/bai/ba-hop-am/ba-hop-am/L");
  button("Theo nhịp").click();
  button("Bắt đầu").click();
  await settle();
  run(60);
  assert.equal(app.querySelector(".result-card h2").textContent, "Chưa nghe thấy nốt nào");
  assert.equal(app.querySelectorAll(".trouble").length, 0);
  assert.equal(pieceRecord("ba-hop-am")?.best?.["L/tempo"], undefined);
});
