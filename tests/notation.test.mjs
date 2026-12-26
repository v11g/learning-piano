/** Khuông nhạc: cắt sát nét vẽ để nốt to, nhưng không cắt mất gì và hai khuông không chạm nhau. */
import assert from "node:assert/strict";
import { test } from "node:test";
import { fakeBrowser } from "./fake-browser.mjs";

fakeBrowser();
const { Notation } = await import("../js/view/notation.js");
const { buildScore, voicesOf } = await import("../js/practice/score.js");
const { pieceById } = await import("../js/course/pieces.js");
const { LESSONS } = await import("../js/course/course.js");
const { drawLines } = await import("../js/view/sheet-lines.js");

const draw = (id, { width, height, names = false }) => {
  const score = buildScore(pieceById(id));
  const host = document.createElement("div");
  Object.defineProperty(host, "clientWidth", { value: width });
  Object.defineProperty(host, "clientHeight", { value: height });
  const notation = new Notation(host);
  notation.render(score, { hands: Object.keys(score.hands).length > 1 ? "RL" : Object.keys(score.hands)[0], names, fingers: "given", beat: 38 });
  return { score, host, notation };
};
// Mỗi bài dạy một bài hát là đủ đại diện, để kiểm thử không quá lâu
const pieces = [...new Set(LESSONS.filter((l) => l.play.length).map((l) => l.play.at(-1)[0]))];

test("mọi chữ, số ngón và nốt nằm trong khung cắt; chữ của hai khuông không chồng lên nhau", () => {
  for (const names of [false, true]) {
    for (const id of names ? pieces.filter((_, i) => i % 4 === 0) : pieces) {
      const { host, notation, score } = draw(id, { width: 390, height: 300, names });
      const [top, bottom] = [notation.y0, notation.y0 + notation.naturalHeight];
      for (const text of host.querySelectorAll("text")) {
        const y = Number(text.getAttribute("y"));
        assert.ok(y - 9 >= top && y <= bottom, `${id}: chữ ${text.textContent} ở ${y}, khung ${top} tới ${bottom}`);
      }
      if (!score.hands.R || !score.hands.L) continue;
      const gap = notation.staffY.L - notation.staffY.R;
      assert.ok(gap >= 88, id);
      for (const [beat, ink] of notation.near.R) {
        const under = notation.near.L.get(beat);
        if (under) assert.ok(ink.bottom <= gap + under.top, `${id}: hai khuông chạm nhau ở phách ${beat}`);
      }
      assert.equal(voicesOf(score.hands.R).length > 0, true);
    }
  }
});

test("điện thoại cầm dọc: một tay to gần gấp đôi cỡ gốc, hai tay từ cỡ gốc trở lên", () => {
  const scales = pieces.map((id) => {
    const { notation, score } = draw(id, { width: 390, height: Object.keys(score0(id)).length > 1 ? 340 : 281 });
    return { id, two: Object.keys(score.hands).length > 1, scale: notation.scale };
  });
  const middle = (list) => list.map((s) => s.scale).sort((a, b) => a - b)[list.length >> 1];
  assert.ok(middle(scales.filter((s) => !s.two)) >= 1.8);
  assert.ok(middle(scales.filter((s) => s.two)) >= 1.35);
  for (const s of scales) assert.ok(s.scale >= 0.9, `${s.id} ${s.scale}`);
});
const score0 = (id) => buildScore(pieceById(id)).hands;

test("bản nhạc xếp hàng trên điện thoại: mỗi hàng gọn trong bề ngang, đủ mọi ô", () => {
  for (const id of ["joy", "elise-tron", "clementi", "petzold"].filter((x) => pieceById(x))) {
    const host = document.createElement("div");
    const score = buildScore(pieceById(id));
    drawLines(host, score, { width: 290, most: 420 });
    const boxes = [...host.querySelectorAll("svg")].map((svg) => svg.getAttribute("viewBox").split(" ").map(Number));
    assert.ok(boxes.length > 1);
    for (const [, , width] of boxes) assert.ok(width <= 440, `${id}: hàng rộng ${width}`);
    assert.equal(host.querySelectorAll(".bar-zone").length, score.measures.length);
  }
});

test("đứng ở nốt đầu thì thấy cả khóa nhạc, và con trỏ luôn nằm trong màn hình khi đi tiếp", () => {
  const left = (el) => Number(/translate3d\((-?[\d.]+)px/.exec(el.style.transform)[1]);
  for (const id of ["petzold", "joy", "clair-de-lune", "ba-hop-am"]) {
    const { notation, score } = draw(id, { width: 390, height: 300 });
    notation.follow(notation.opening);
    if (notation.xAt(notation.opening) * notation.scale < 290) assert.ok(left(notation.scroller) >= 0, id);
    let before = Infinity;
    for (const { tick } of notation.anchors) {
      notation.follow(tick);
      assert.ok(left(notation.cursor) >= 0 && left(notation.cursor) <= 390, `${id} ở ${tick}: ${left(notation.cursor)}`);
      assert.ok(left(notation.scroller) <= before, `${id}: khuông không được chạy lùi`);
      before = left(notation.scroller);
    }
    assert.ok(score.measures.length > 0);
  }
});
