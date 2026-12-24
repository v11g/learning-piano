/** Chọn hướng đi sau phần nền tảng. Nhánh không chọn vẫn mở. */
import { BRANCHES, LEVELS, lessonsOf } from "../course/course.js";
import { chosenBranch, lessonProgress } from "../course/path.js";
import { settings } from "../store.js";
import { h, icon } from "./dom.js";

/** Hai thẻ nhánh. `onpick(branch)` chạy sau khi đã lưu lựa chọn. */
export function branchCards(onpick, level = "so-cap") {
  return h("div.branches", BRANCHES.map((branch) => {
    const lessons = lessonsOf(branch.id, level);
    const done = lessons.filter((l) => lessonProgress(l).complete).length;
    const chosen = chosenBranch()?.id === branch.id;
    return h(`section.branch${chosen ? ".chosen" : ""}`,
      h("h3", branch.title), h("p", LEVELS.find((l) => l.id === level).branches?.[branch.id] ?? branch.about),
      h("p.branch-count", `${lessons.length} bài${done ? `, đã xong ${done}` : ""}`),
      h(`button${chosen ? "" : ".primary"}`, { type: "button", "aria-pressed": String(chosen), onclick: () => {
        settings.branch = branch.id;
        onpick(branch);
      } }, chosen ? icon("check") : null, h("span", chosen ? "Đang theo nhánh này" : `Chọn ${branch.title}`)));
  }));
}

export function branchView(root, levelId) {
  const level = LEVELS.find((l) => l.id === levelId) ?? LEVELS[0];
  const common = lessonsOf(null, level.id).length;
  root.replaceChildren(h("main.listen.branch-page",
    h("header.lesson-top", h("a.icon-button", { href: "#/lo-trinh", "aria-label": "Về danh sách bài" }, icon("back")),
      h("div", h("h1", "Chọn hướng đi"), h("p.goal", `${common} bài đầu của ${level.title} dùng chung cho cả hai. Đổi nhánh lúc nào cũng được, tiến độ giữ nguyên.`))),
    branchCards((branch) => {
      const lessons = lessonsOf(branch.id, level.id);
      location.hash = `#/bai/${(lessons.find((l) => !lessonProgress(l).complete) ?? lessons[0]).id}`;
    }, level.id)));
  return null;
}
