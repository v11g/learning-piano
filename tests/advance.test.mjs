/** Tự sang bước kế: đi hết phần chung mà không chạm màn hình, dừng khi cần. */
import assert from "node:assert/strict";
import { beforeEach, test } from "node:test";
import { fakeBrowser } from "./fake-browser.mjs";

const { window, clock, run, settle } = fakeBrowser();
const app = window.document.getElementById("app");
const { hub } = await import("../js/input/hub.js");
const { fromKeys } = await import("../js/practice/match.js");
const { buildScore, stepsFor } = await import("../js/practice/score.js");
const { pieceById } = await import("../js/course/pieces.js");
const { LESSONS, lessonById, lessonsOf } = await import("../js/course/course.js");
const { lessonProgress, stepsOf } = await import("../js/course/path.js");
const { importProgress, recordPiece, settings } = await import("../js/store.js");
await import("../js/main.js");

const tick = async () => {
  for (let i = 0; i < 4; i++) await settle();
  run(0.1);
};
const go = async (hash) => {
  if (window.location.hash === hash) window.dispatchEvent(new window.Event("hashchange"));
  window.location.hash = hash;
  await tick();
};
const here = () => window.location.hash;
const heard = (midis) => hub.dispatchEvent(new CustomEvent("heard", { detail: fromKeys(clock.time, midis) }));
const $ = (selector) => app.querySelector(selector);
const button = (text) => [...app.querySelectorAll("button, a.button")].find((b) => b.textContent.includes(text));
const touch = (target = $("h2")) => target.dispatchEvent(new window.MouseEvent("pointerdown", { bubbles: true }));
const midisOf = (step) => [...new Set(step.notes.map((n) => n.midi))];
/** Chơi bài đang mở, cố ý bấm nhầm trước ở `slips` chỗ đầu. */
const play = (slips = 0) => {
  const [, , , id, hands] = here().split("/");
  stepsFor(buildScore(pieceById(id)), hands).forEach((step, i) => {
    clock.time += 0.3;
    if (i < slips) {
      heard([midisOf(step)[0] + 1]);
      clock.time += 0.3;
    }
    heard(midisOf(step));
  });
  run(0.1);
};
const wait = async (seconds) => {
  run(seconds);
  await tick();
};
/** Mục đầu của bài 2 đã xong, chỉ còn mục cuối. */
const lastOfLessonTwo = async () => {
  recordPiece("ba-truong-do", { hands: "R", mode: "wait", accuracy: 1, speed: 1 });
  await go("#/bai/do-dai-not/mary-phai/R");
};
beforeEach(() => importProgress('{"version":1,"pieces":{}}'));

test("đi hết phần chung Sơ cấp chỉ bằng tiếng đàn: từng tay, từng bài, từng bài học, tới chỗ chọn nhánh", async () => {
  const lessons = lessonsOf(null, "so-cap");
  const walked = [];
  await go(stepsOf(lessons[0])[0].href);
  for (let guard = 0; here().startsWith("#/bai/") && guard < 200; guard++) {
    if (here().split("/").length === 3) {
      assert.ok($(".opening"), here());
      await wait(21);
    } else {
      walked.push(here());
      play();
      assert.ok($(".result .go-next"), here());
      await wait(5.2);
    }
  }
  assert.equal(here(), "#/huong-di");
  assert.deepEqual(walked, lessons.flatMap((l) => stepsOf(l).map((s) => s.href)));
  assert.ok(lessons.every((l) => lessonProgress(l).complete));
});

test("hết một nhánh thì tới bài kiểm tra cuối cấp", async () => {
  settings.branch = "co-dien";
  const last = lessonsOf("co-dien").at(-1);
  for (const [id, hands] of last.play) for (const k of hands) recordPiece(id, { hands: k, mode: "wait", accuracy: 1, speed: 1 });
  await go(stepsOf(last).at(-1).href);
  play();
  await wait(5.2);
  assert.equal(here(), "#/kiem-tra/so-cap");
});

test("chưa tới 90% thì ở lại, đánh nốt đầu là chơi lại ngay và nốt đó được tính", async () => {
  await go("#/bai/do-dai-not/mary-phai/R");
  play(5);
  assert.equal($(".go-next"), null);
  assert.match($(".result").textContent, /Đúng từ 90% là sang bước kế/);
  await wait(30);
  assert.equal(here(), "#/bai/do-dai-not/mary-phai/R");
  heard([60]); // không phải nốt đầu
  assert.equal($(".result").hidden, false);
  heard([64]);
  assert.equal($(".result").hidden, true);
  assert.equal(app.querySelectorAll(".is-hit").length, 1);
});

test("tiếng ngân ngay sau nốt cuối không bị coi là chơi lại", async () => {
  await lastOfLessonTwo();
  play();
  clock.time += 0.5;
  heard([64]);
  assert.equal($(".result").hidden, false);
  await wait(6);
  assert.equal(here(), "#/bai/khoa-fa");
});

test("đang tự đi mà đánh nốt đầu thì chơi lại, không bị chuyển đi giữa chừng", async () => {
  await go("#/bai/do-dai-not/ba-truong-do/R");
  play();
  await wait(2);
  const [first] = stepsFor(buildScore(pieceById("ba-truong-do")), "R");
  heard(midisOf(first));
  assert.equal($(".result").hidden, true);
  await wait(20);
  assert.equal(here(), "#/bai/do-dai-not/ba-truong-do/R");
});

test("còn đánh đàn linh tinh thì chờ thêm", async () => {
  await lastOfLessonTwo();
  play();
  for (let i = 0; i < 8; i++) {
    await wait(1.4);
    heard([48]);
  }
  assert.equal(here(), "#/bai/do-dai-not/mary-phai/R");
  await wait(3.2);
  assert.equal(here(), "#/bai/khoa-fa");
});

test("Esc hay nút Ở lại thì dừng; nút đi tiếp vẫn còn", async () => {
  const stops = [() => window.dispatchEvent(new window.KeyboardEvent("keydown", { key: "Escape" })), () => button("Ở lại").click()];
  for (const stop of stops) {
    await go("#/bai/do-dai-not/ba-truong-do/R");
    play();
    await wait(1);
    stop();
    await wait(12);
    assert.equal(here(), "#/bai/do-dai-not/ba-truong-do/R");
    assert.equal(button("Ở lại").hidden, true);
  }
  touch($(".go-next"));
  $(".go-next").click();
  await tick();
  assert.equal(here(), "#/bai/do-dai-not/mary-phai/R");
});

test("chạm màn hình không làm mất phần tự đi, chỉ đếm lại từ đầu", async () => {
  await go("#/bai/do-dai-not/ba-truong-do/R");
  play();
  await wait(4);
  touch();
  await wait(4);
  assert.equal(here(), "#/bai/do-dai-not/ba-truong-do/R");
  await wait(1.5);
  assert.equal(here(), "#/bai/do-dai-not/mary-phai/R");
});

test("tiếng ồn liên tục trong phòng không giữ trang lại mãi", async () => {
  await lastOfLessonTwo();
  play();
  for (let i = 0; i < 30 && here() !== "#/bai/khoa-fa"; i++) {
    await wait(1);
    heard([48]);
  }
  assert.equal(here(), "#/bai/khoa-fa");
});

test("bấm Tập tiếp ở trang đầu: trang của bài tự vào phần tập; Bài sau cũng vậy", async () => {
  await go("#/");
  $(".continue").click();
  await tick();
  assert.equal(here(), "#/bai/nam-not-khoa-sol");
  assert.ok($(".opening .go-next"));
  await wait(21);
  assert.equal(here(), stepsOf(lessonById("nam-not-khoa-sol"))[0].href);
  await go("#/bai/nam-not-khoa-sol");
  assert.equal($(".go-next"), null);
  $(".lesson-next a").click();
  await tick();
  assert.equal(here(), "#/bai/do-dai-not");
  await wait(21);
  assert.equal(here(), stepsOf(lessonById("do-dai-not"))[0].href);
});

test("bài chỉ có vài lượt bấm: vấp một lần vẫn đạt và được đánh dấu xong, vấp hai lần thì chưa", async () => {
  await go("#/bai/ba-hop-am/ba-hop-am/L");
  play(2);
  assert.equal($(".go-next"), null);
  await go("#/bai/ba-hop-am");
  await go("#/bai/ba-hop-am/ba-hop-am/L");
  play(1);
  assert.ok($(".go-next"));
  assert.ok(stepsOf(lessonById("ba-hop-am"))[0].done);
});

test("nhạc lý: đúng hết câu hỏi thì tự mở chủ đề sau, làm lại từ đầu thì thôi", async () => {
  const solve = () => {
    for (const midi of [60, 67, 64, 69, 71]) {
      heard([midi]);
      button("Câu kế")?.click();
      clock.time += 0.3;
    }
  };
  await go("#/nhac-ly/bay-not");
  solve();
  button("Làm lại từ đầu").click();
  await wait(12);
  assert.equal(here(), "#/nhac-ly/bay-not");
  solve();
  await wait(5.2);
  assert.equal(here(), "#/nhac-ly/quang-tam");
});

test("trang của bài mới: có hình minh họa thì chờ 20 giây, chạm thì đếm lại, bấm Tập ngay thì vào luôn", async () => {
  await lastOfLessonTwo();
  play();
  await wait(5.2);
  assert.equal(here(), "#/bai/khoa-fa");
  assert.match($(".opening").textContent, /Xem hình minh họa/);
  await wait(10);
  touch($(".visual"));
  await wait(15);
  assert.equal(here(), "#/bai/khoa-fa");
  button("Tập ngay").click();
  await tick();
  assert.equal(here(), stepsOf(lessonById("khoa-fa"))[0].href);
  await go("#/bai/khoa-fa"); // tự mở từ danh sách thì chỉ có nút, không đếm
  assert.equal($(".opening .go-next"), null);
  assert.equal(button("Tập ngay").getAttribute("href"), stepsOf(lessonById("khoa-fa"))[0].href);
});

test("nhảy qua một mục thì cuối bài quay lại mục đó, rồi mới sang bài sau", async () => {
  const lesson = LESSONS.find((l) => l.play.length > 1 && l.play[0][1].length === 3 && !l.ears.length && l.level === "so-cap");
  await go(stepsOf(lesson).at(-1).href);
  play();
  await wait(5.2);
  assert.equal(here(), stepsOf(lesson)[0].href);
});

test("tắt trong Cài đặt thì không tự đi, nút bước kế vẫn đứng đầu", async () => {
  await go("#/cai-dat");
  button("Chờ tôi bấm").click();
  await go("#/bai/do-dai-not/ba-truong-do/R");
  play();
  assert.equal($(".go-next"), null);
  assert.match($(".result-actions").firstChild.textContent, /^Tiếp: /);
  await wait(20);
  assert.equal(here(), "#/bai/do-dai-not/ba-truong-do/R");
  $(".result-actions a").click();
  await tick();
  assert.equal(here(), "#/bai/do-dai-not/mary-phai/R");
});

test("kho bản nhạc và luyện đọc nốt không tự đi đâu", async () => {
  await go("#/ban-nhac/mary-phai/tap/R");
  for (let i = 0; i < 100 && !$(".practice"); i++) await new Promise((done) => setTimeout(done, 20));
  for (const step of stepsFor(buildScore(pieceById("mary-phai")), "R")) {
    clock.time += 0.3;
    heard(midisOf(step));
  }
  run(0.1);
  assert.equal($(".result").hidden, false);
  assert.equal($(".go-next"), null);
  await wait(20);
  assert.equal(here(), "#/ban-nhac/mary-phai/tap/R");
});

test("luyện nghe trong bài học: đạt thì đi tiếp; mở từ mục Luyện tập thì không", async () => {
  const lesson = LESSONS.find((l) => l.ears.length && l.level === "so-cap");
  const answerAll = async () => {
    button("Bắt đầu").click();
    for (let i = 0; i < 10; i++) {
      for (let k = 0; k < 20 && app.querySelector(".answer:disabled"); k++) await settle();
      // Không biết đáp án: bấm Trưởng, rồi ép kết quả bằng cách đọc lời báo
      app.querySelector(".answer").click();
      (button("Câu sau") ?? button("Xem kết quả")).click();
    }
  };
  const random = Math.random;
  Math.random = () => 0;
  try {
    await go("#/luyen");
    await go("#/nghe-hop-am/truong-thu");
    await answerAll();
    assert.match($("h2").textContent, /10\/10/);
    assert.equal($(".go-next"), null);
    await go(`#/bai/${lesson.id}`);
    await go("#/nghe-hop-am/truong-thu");
    await answerAll();
    assert.ok($(".go-next"));
    const before = here();
    await wait(5.2);
    assert.notEqual(here(), before);
  } finally {
    Math.random = random;
  }
});
