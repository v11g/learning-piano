/** Lộ trình: chọn cấp, rồi mỗi lần một phần (phần chung, Đệm hát hoặc Cổ điển). Mỗi bài là một phím trắng của bàn phím dựng đứng. */
import { STAGES, lessonById, levelById, lessonsOf } from "../course/course.js";
import { PARTS, chosenBranch, currentLevel, lessonProgress, lessonsOfPart, levelAfter, nextUp, partOf, partsOf, passed, skipped, testProgress, unlocked } from "../course/path.js";
import { settings } from "../store.js";
import { branchCards } from "./branch-view.js";
import { h, icon } from "./dom.js";
import { levelTabs, lockedCard } from "./level-view.js";
import { overview } from "./trail.js";

export function pathView(root, partId, redraw) {
  const { lesson: current } = nextUp();
  const part = PARTS.find((p) => p.id === partId) ?? (current ? partOf(current) : partsOf(currentLevel())[0]);
  const level = levelById(part.level);
  const open = unlocked(level.id);
  const row = (lesson) => {
    if (!open) return h("li.locked", h("div.key", h("span.key-number", String(lesson.number)), h("span.key-title", lesson.title), h("span.key-state", icon("lock"), h("span.sr", "Còn khóa"))));
    const state = lessonProgress(lesson);
    const isCurrent = lesson.id === current?.id;
    const known = !state.complete && !state.started && !isCurrent && skipped(lesson);
    return h(`li${state.complete ? ".complete" : ""}${known ? ".known" : ""}${isCurrent ? ".current" : ""}`,
      h("a.key", { href: `#/bai/${lesson.id}`, "aria-current": isCurrent ? "step" : null },
        h("span.key-number", String(lesson.number)),
        h("span.key-title", lesson.title),
        h("span.key-state", state.complete ? [icon("check"), h("span.sr", "Đã xong")] : state.started ? `${state.done}/${state.total}` : known ? "Bỏ qua" : "")));
  };
  const octave = (stage) => h("section.octave", h("h2", stage.title), h("ol.keys", stage.lessons.map((l) => row(lessonById(l.id)))));
  const following = part.branch && chosenBranch()?.id === part.branch;
  const last = lessonsOf(null, level.id).at(-1);
  root.replaceChildren(h("main.path-page",
    h("header.page-top", h("h1", "Lộ trình"), level.id === "so-cap" ? h("a", { href: "#/chon-bai" }, "Kiểm tra để chọn bài bắt đầu") : null),
    overview(),
    levelTabs(level.id),
    !open && lockedCard(level.id),
    h("nav.segments", { "aria-label": `Phần của ${level.title}` }, partsOf(level.id).map((p) => {
      const lessons = lessonsOfPart(p);
      return h("a", { href: `#/lo-trinh/${p.id}`, "aria-current": p === part ? "page" : null }, h("span", p.title), h("small", open ? `${lessons.filter((l) => lessonProgress(l).complete).length}/${lessons.length}` : `${lessons.length} bài`));
    })),
    part.branch && open && h("div.follow", h("p", part.about),
      h(`button${following ? "" : ".primary"}`, { type: "button", "aria-pressed": String(following), onclick: () => {
        settings.branch = part.branch;
        redraw();
      } }, following ? icon("check") : null, h("span", following ? "Đang theo nhánh này" : `Theo nhánh ${part.title}`))),
    h("div.octaves", STAGES.filter((s) => (s.branch ?? null) === part.branch && (s.level ?? "so-cap") === level.id).map(octave)),
    !part.branch && open && h("section.fork", h("h2", `Sau bài ${last.number}, chọn hướng đi`), h("p", "Đổi lúc nào cũng được, nhánh kia vẫn mở."), branchCards(redraw, level.id)),
    open && testCard(level)));
  return null;
}

/** Bài kiểm tra cuối cấp, luôn làm được khi cấp đang mở. */
function testCard(level) {
  const { done, total } = testProgress(level.id);
  const above = levelAfter(level.id);
  const over = passed(level.id);
  return h("section.test-card", icon(over ? "check" : "medal"),
    h("div", h("h2", `Kiểm tra cuối ${level.title}`),
      h("p", over ? `Bạn đã qua ${level.title}.` : `${above ? `Đạt cả ${total} phần thì mở ${above.title}` : `Đạt cả ${total} phần là hoàn thành ${level.title}`}. Đã đạt ${done}/${total}.`)),
    h(`a.button${over ? "" : ".primary"}`, { href: `#/kiem-tra/${level.id}` }, over ? "Chơi lại" : done ? "Làm tiếp" : "Làm bài kiểm tra"));
}
