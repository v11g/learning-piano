/** Bài kiểm tra cuối cấp. Đạt phần nào ghi phần đó; đạt hết thì mở cấp sau. */
import { levelById, lessonsOf } from "../course/course.js";
import { LEVEL_TESTS } from "../course/level-tests.js";
import { levelAfter, passed, startAt } from "../course/path.js";
import { recordTest, testRecord } from "../store.js";
import { checkView } from "./check.js";
import { h, icon } from "./dom.js";

export function testView(root, levelId) {
  const level = levelById(levelId);
  const above = levelAfter(levelId);
  const parts = LEVEL_TESTS[levelId];
  const tries = new Map(); // số lần chưa đạt của từng phần trong lượt này
  const list = h("ol.test-parts");
  const waiting = (from) => {
    const record = testRecord(levelId);
    const order = [...parts.keys()].map((i) => (from + i) % parts.length);
    return order.find((i) => !record[parts[i].id]) ?? null;
  };
  let view;
  let now = waiting(0);

  function draw() {
    const record = testRecord(levelId);
    list.replaceChildren(...parts.map((part, i) => h("li", h(`button${record[part.id] ? ".done" : ""}`, { type: "button", "aria-current": i === now ? "step" : null, onclick: () => show(i) },
      record[part.id] ? icon("check") : h("b", String(i + 1)), h("span", part.title), h("small", record[part.id] ? "Đạt" : tries.get(part.id) ? "Chưa đạt" : "")))));
  }
  function show(index) {
    now = index;
    draw();
    view.open(index);
  }
  const later = (part) => {
    const next = waiting(parts.indexOf(part) + 1);
    return next === null || parts[next] === part ? [] : [h("button", { type: "button", onclick: () => show(next) }, "Để sau, sang phần khác")];
  };
  const spec = {
    parts, first: now, back: `#/lo-trinh/${levelId === "so-cap" ? "nen-tang" : levelId}`, backLabel: `Về lộ trình ${level.title}`,
    title: `Kiểm tra cuối ${level.title}`,
    goal: `Đạt cả ${parts.length} phần là qua ${level.title}. Mỗi phần tính riêng, thử lại bao nhiêu lần cũng được.`,
    waiting: later,
    earned(part) {
      recordTest(levelId, part.id);
      draw();
    },
    passed(part, index) {
      now = waiting(index + 1);
      draw();
      return now;
    },
    failed(part) {
      tries.set(part.id, (tries.get(part.id) ?? 0) + 1);
      draw();
      return [
        ...later(part),
        tries.get(part.id) > 1 && h("a.button", { href: "#/nghe" }, "Thử xem trang nghe thấy gì"),
      ].filter(Boolean);
    },
    finish(card) {
      now = null;
      draw();
      const first = above && lessonsOf(null, above.id)[0];
      card.replaceChildren(h("div.level-done", icon("medal"),
        h("h2", `Bạn đã qua ${level.title}`),
        h("p", above ? `${above.title} đã mở, từ bài ${first.number} tới bài ${lastOf(above.id)}. Các bài ${level.title} vẫn mở để ôn.` : "Đây là cấp cuối. Mọi bài vẫn mở để ôn và chơi thêm."),
        h("div.row", above
          ? h("button.primary", { type: "button", onclick: () => {
              startAt(first);
              location.hash = `#/bai/${first.id}`;
            } }, `Vào ${above.title}`)
          : h("a.button.primary", { href: "#/ban-nhac" }, "Xem các bản nhạc"),
        h("a.button", { href: `#/lo-trinh/${above?.id ?? levelId}` }, "Xem lộ trình"))));
    },
    manual: h("section.check-manual", h("h2", "Các phần"), list,
      h("p.input-note", passed(levelId) ? "Bạn đã qua cấp này. Bấm một phần để chơi lại." : "Nối đàn điện qua dây USB thì trang đọc đúng từng phím. Dùng micro thì để máy gần đàn, tắt tiếng khác trong phòng.")),
  };
  spec.ready = (v) => {
    view = v;
    draw();
  };
  return checkView(root, spec);
}
const lastOf = (level) => Math.max(...[null, "dem-hat", "co-dien"].flatMap((b) => lessonsOf(b, level)).map((l) => l.number));
