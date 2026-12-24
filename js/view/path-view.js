/** Lộ trình, mỗi lần một phần: Nền tảng, Đệm hát hoặc Cổ điển. Mỗi bài là một phím trắng của bàn phím dựng đứng. */
import { STAGES, lessonById, lessonsOf } from "../course/course.js";
import { PARTS, chosenBranch, currentLesson, lessonProgress, partOf, skipped } from "../course/path.js";
import { settings } from "../store.js";
import { branchCards } from "./branch-view.js";
import { h, icon } from "./dom.js";

export function pathView(root, partId, redraw) {
  const current = currentLesson();
  const part = PARTS.find((p) => p.id === partId) ?? partOf(current);
  const octave = (stage) => h("section.octave", h("h2", stage.title),
    h("ol.keys", stage.lessons.map((stageLesson) => {
      const lesson = lessonById(stageLesson.id);
      const state = lessonProgress(lesson);
      const isCurrent = lesson.id === current.id;
      const known = !state.complete && !state.started && !isCurrent && skipped(lesson);
      return h(`li${state.complete ? ".complete" : ""}${known ? ".known" : ""}${isCurrent ? ".current" : ""}`,
        h("a", { href: `#/bai/${lesson.id}`, "aria-current": isCurrent ? "step" : null },
          h("span.key-number", String(lesson.number)),
          h("span.key-title", lesson.title),
          h("span.key-state", state.complete ? [icon("check"), h("span.sr", "Đã xong")] : state.started ? `${state.done}/${state.total}` : known ? "Bỏ qua" : "")));
    })));
  const following = part.branch && chosenBranch()?.id === part.branch;
  root.replaceChildren(h("main.path-page",
    h("header.page-top", h("h1", "Bài học"), h("a", { href: "#/chon-bai" }, "Kiểm tra để chọn bài bắt đầu")),
    h("nav.segments", { "aria-label": "Phần của lộ trình" }, PARTS.map((p) => {
      const lessons = lessonsOf(p.branch);
      return h("a", { href: `#/lo-trinh/${p.id}`, "aria-current": p === part ? "page" : null }, h("span", p.title), h("small", `${lessons.filter((l) => lessonProgress(l).complete).length}/${lessons.length}`));
    })),
    part.branch && h("div.follow", h("p", part.about),
      h(`button${following ? "" : ".primary"}`, { type: "button", "aria-pressed": String(following), onclick: () => {
        settings.branch = part.branch;
        redraw();
      } }, following ? icon("check") : null, h("span", following ? "Đang theo nhánh này" : `Theo nhánh ${part.title}`))),
    h("div.octaves", STAGES.filter((s) => (s.branch ?? null) === part.branch).map(octave)),
    !part.branch && h("section.fork", h("h2", "Sau bài 16, chọn hướng đi"), h("p", "Đổi lúc nào cũng được, nhánh kia vẫn mở."), branchCards(redraw))));
  return null;
}
