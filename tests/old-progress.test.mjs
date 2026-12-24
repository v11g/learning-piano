/** Tiến độ lưu từ bản đầu tiên (chưa có nhánh, chưa có luyện nghe) vẫn mở được. */
import assert from "node:assert/strict";
import { test } from "node:test";
import { fakeBrowser } from "./fake-browser.mjs";

const { window, settle, run } = fakeBrowser();
const done = { runs: 1, best: { "R/wait": { accuracy: 1, speed: 1 }, "RL/wait": { accuracy: 0.95, speed: 1 } }, last: 1 };
window.localStorage.setItem("tap-piano/v1", JSON.stringify({
  version: 1, pieces: { "nam-not-phai": done, elise: done }, drills: { "sol-1": { runs: 2, best: 31 } }, settings: { speed: 0.8, view: "2d" }, days: { "2026-12-24": 3 },
}));
await import("../js/main.js");
const { exportProgress, importProgress, recordEar } = await import("../js/store.js");
const app = window.document.getElementById("app");

test("trang đầu giữ các bài đã xong và gợi ý bài kế", async () => {
  await settle();
  run(0.1);
  const complete = [...app.querySelectorAll(".side-keys .complete a > span:not(.sr)")].map((n) => n.textContent);
  assert.deepEqual(complete, ["Năm nốt đầu ở khóa Sol", "Beethoven: Für Elise, phần mở đầu"]);
  assert.equal(app.querySelector(".continue").textContent, "Tập tiếp");
  assert.match(app.querySelector(".hero").textContent, /Bài 2, nền tảng/);
  assert.equal(app.querySelectorAll(".side-keys .known").length, 0);
  window.location.hash = "#/luyen";
  window.dispatchEvent(new window.Event("hashchange"));
  assert.match(app.querySelector(".drills").textContent, /Nhanh nhất 31 giây/);
});

test("luyện nghe ghi thêm được vào bản lưu cũ, tệp cũ nhập lại được", () => {
  recordEar("c-f-g", 0.9);
  const saved = JSON.parse(window.localStorage.getItem("tap-piano/v1"));
  assert.equal(saved.ears["c-f-g"].best, 0.9);
  assert.equal(saved.pieces.elise.runs, 1);
  importProgress(JSON.stringify({ version: 1, pieces: { elise: done } }));
  assert.equal(JSON.parse(exportProgress()).pieces.elise.runs, 1);
});
