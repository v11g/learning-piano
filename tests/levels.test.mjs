/** Khóa và mở cấp: bài còn khóa không mở được, đạt bài kiểm tra cuối cấp thì mở, tiến độ cũ giữ nguyên. */
import assert from "node:assert/strict";
import { test } from "node:test";
import { fakeBrowser } from "./fake-browser.mjs";

const { window, clock, run, settle } = fakeBrowser();
const app = window.document.getElementById("app");
const best = (accuracy) => ({ runs: 1, best: { "RL/wait": { accuracy, speed: 1 } }, last: 1 });
window.localStorage.setItem("tap-piano/v1", JSON.stringify({ version: 1, pieces: { joy: best(1) }, settings: { branch: "co-dien" } }));
const { hub } = await import("../js/input/hub.js");
const { LESSONS, LEVELS, lessonsOf, lessonById } = await import("../js/course/course.js");
const { LEVEL_TESTS } = await import("../js/course/level-tests.js");
const { placementPiece } = await import("../js/course/placement.js");
const { currentLesson, isOpen, nextStep, nextUp, passed, requirements, unlocked } = await import("../js/course/path.js");
const { fromKeys } = await import("../js/practice/match.js");
const { buildScore, stepsFor } = await import("../js/practice/score.js");
const { exportProgress, importProgress, recordEar, recordPiece, testRecord } = await import("../js/store.js");
await import("../js/main.js");

const go = async (hash) => {
  window.location.hash = hash;
  window.dispatchEvent(new window.Event("hashchange"));
  await settle();
  await settle();
  run(0.1);
  assert.doesNotMatch(app.textContent, /\b(null|undefined|NaN|false|true)\b/);
};
const heard = (midis, at = clock.time) => hub.dispatchEvent(new CustomEvent("heard", { detail: fromKeys(at, midis) }));
const button = (text) => [...app.querySelectorAll("button")].find((b) => b.textContent.includes(text));
const coach = () => app.querySelector(".coach").textContent;
const midisOf = (step) => [...new Set(step.notes.map((n) => n.midi))];

/** Chơi đúng cả phần đang mở. Math.random phải cố định để biết đề. */
function play(part, { spoil = 0 } = {}) {
  const score = buildScore(placementPiece(part));
  if (part.kind === "read") {
    stepsFor(score, Object.keys(score.hands).join("")).forEach((step, i) => {
      clock.time += 0.7;
      if (i < spoil) {
        heard([100]);
        clock.time += 0.7;
      }
      heard(midisOf(step));
    });
    return;
  }
  button("Bắt đầu").click();
  const beat = 60 / score.tempo;
  const zero = clock.time + 0.25 + score.beats * beat;
  const queue = score.steps.map((s) => zero + (s.start / score.beat) * beat + 0.06);
  run((score.length / score.beat + score.beats) * beat + 1.5, (t) => {
    while (queue.length && queue[0] <= t) heard([67], queue.shift());
  });
}

test("người mới: Trung cấp còn khóa, thấy đủ bài và thấy còn thiếu gì", async () => {
  assert.ok(unlocked("so-cap") && !unlocked("trung-cap"));
  await go("#/lo-trinh/trung-cap");
  assert.equal(app.querySelectorAll(".keys .locked").length, lessonsOf(null, "trung-cap").length);
  assert.equal(app.querySelectorAll(".keys a").length, 0);
  const card = app.querySelector(".locked-card").textContent;
  assert.match(card, /Trung cấp mở khi bạn qua Sơ cấp/);
  assert.match(card, /Còn 15 bài/);
  assert.match(card, /Nhánh Cổ điểnCòn 17 bài/);
  assert.match(card, new RegExp(`Còn ${LEVEL_TESTS["so-cap"].length} phần`));
});

test("mở thẳng địa chỉ của bài còn khóa thì nói cần làm gì, không vào được màn hình tập", async () => {
  for (const hash of ["#/bai/bach-prelude", "#/bai/bach-prelude/bach-prelude-1/RL", "#/nghe-hop-am/mau-bay", "#/kiem-tra/trung-cap"]) {
    await go(hash);
    assert.ok(app.querySelector(".locked-card"), hash);
    assert.equal(app.querySelector(".practice"), null, hash);
  }
  await go("#/luyen");
  assert.doesNotMatch(app.textContent, /Bốn màu hợp âm bảy/);
  await go("#/ban-nhac?phan=bai-hoc");
  for (let i = 0; i < 50 && /Đang mở kho/.test(app.textContent); i++) await new Promise((done) => setTimeout(done, 20));
  assert.ok([...app.querySelectorAll("a.sheet-play")].some((a) => a.getAttribute("href").includes("bach-prelude")), "kho bản nhạc không khóa bài nào");
  assert.match(app.querySelector("main").textContent, /Prelude giọng Đô trưởng/);
});

test("bài kiểm tra: chưa đạt thì thử lại, phần đạt được ghi ngay và giữ lại", async () => {
  const random = Math.random;
  Math.random = () => 0;
  const [first] = LEVEL_TESTS["so-cap"];
  await go("#/kiem-tra/so-cap");
  play(first, { spoil: 4 });
  assert.match(coach(), /chỗ đúng ngay lần đầu/);
  assert.deepEqual(testRecord("so-cap"), {});
  button("Thử lại").click();
  play(first, { spoil: 1 }); // vấp một chỗ vẫn đạt: micro cũng có thể nghe nhầm
  assert.match(coach(), /Ổn rồi/);
  assert.ok(testRecord("so-cap")[first.id]);
  await go("#/"); // rời trang giữa chừng
  await go("#/kiem-tra/so-cap");
  Math.random = random;
  assert.equal(app.querySelector(".check h2").textContent, LEVEL_TESTS["so-cap"][1].title);
  assert.equal(app.querySelectorAll(".test-parts .done").length, 1);
  button("Để sau").click();
  assert.equal(app.querySelector(".check h2").textContent, LEVEL_TESTS["so-cap"][2].title);
});

test("người đã biết chơi: đạt hết bài kiểm tra thì mở cấp sau, không cần học từng bài", async () => {
  const random = Math.random;
  Math.random = () => 0;
  for (const level of LEVELS) {
    assert.ok(unlocked(level.id) && !passed(level.id));
    await go(`#/kiem-tra/${level.id}`);
    for (const part of LEVEL_TESTS[level.id]) {
      if (testRecord(level.id)[part.id]) continue;
      assert.equal(app.querySelector(".check h2").textContent, part.title);
      play(part);
      assert.match(coach(), /Ổn rồi/, `${level.id}/${part.id}`);
      button("Tiếp").click();
    }
    assert.match(app.querySelector(".level-done").textContent, new RegExp(`Bạn đã qua ${level.title}`));
    assert.ok(passed(level.id));
  }
  Math.random = random;
  assert.ok(LESSONS.every(isOpen));
});

test("Cao cấp chỉ mở khi qua cả Sơ cấp lẫn Trung cấp", async () => {
  const saved = exportProgress();
  const all = JSON.parse(saved);
  importProgress(JSON.stringify({ ...all, tests: { "so-cap": all.tests["so-cap"] } }));
  assert.ok(unlocked("trung-cap") && !unlocked("cao-cap"));
  for (const hash of ["#/bai/anh-trang", "#/bai/ragtime/maple-leaf-1/RL", "#/nghe-hop-am/mau-chin", "#/kiem-tra/cao-cap"]) {
    await go(hash);
    assert.match(app.querySelector(".locked-card").textContent, /Cao cấp mở khi bạn qua Trung cấp/, hash);
  }
  importProgress(saved);
  assert.ok(unlocked("cao-cap"));
});

test("tiến độ cũ và tệp cũ không có bài kiểm tra vẫn dùng được", async () => {
  assert.equal(JSON.parse(exportProgress()).pieces.joy.runs, 1);
  importProgress(JSON.stringify({ version: 1, pieces: { joy: best(1) }, settings: { branch: "dem-hat" } }));
  assert.ok(!unlocked("trung-cap"));
  assert.equal(currentLesson().id, "nam-not-khoa-sol");
});

test("học hết phần chung và nhánh thì tới bài kiểm tra; qua rồi thì tới bài đầu của cấp sau", async () => {
  const finish = (lessons) => lessons.forEach((l) => {
    l.play.forEach(([id, hands]) => recordPiece(id, { hands: hands.at(-1), mode: "wait", accuracy: 0.95, speed: 1 }));
    l.ears.forEach((e) => recordEar(e, 0.9));
  });
  finish(lessonsOf(null));
  assert.equal(nextUp().lesson.id, "vong-dem");
  finish(lessonsOf("dem-hat"));
  assert.deepEqual(nextUp(), { lesson: null, test: "so-cap" });
  const { common, branch } = requirements("so-cap");
  assert.deepEqual([common.done, branch.done, branch.branch.id], [16, 12, "dem-hat"]);
  assert.equal(nextStep(lessonById("nghe-vong")).href, "#/kiem-tra/so-cap");
  await go("#/");
  assert.match(app.querySelector(".hero").textContent, /Kiểm tra cuối Sơ cấp/);
  await go("#/lo-trinh/trung-cap");
  assert.match(app.querySelector(".locked-card").textContent, /Nhánh Đệm hátXong/);
  const saved = JSON.parse(exportProgress());
  saved.tests = { "so-cap": Object.fromEntries(LEVEL_TESTS["so-cap"].map((p) => [p.id, 1])) };
  importProgress(JSON.stringify(saved));
  assert.equal(nextUp().lesson.id, "gam-nhieu-thang");
  await go("#/");
  assert.match(app.querySelector(".hero").textContent, /Bài 46, phần chung, Trung cấp/);
});

test("đề kiểm tra nào cũng dựng được, tay phải và tay trái khớp nhau", () => {
  for (const parts of Object.values(LEVEL_TESTS)) for (const part of parts) for (let i = 0; i < 80; i++) assert.ok(buildScore(placementPiece(part)).steps.length > 1);
});
