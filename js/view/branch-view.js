/** Chọn hướng đi sau phần nền tảng. Nhánh không chọn vẫn mở. */
import { BRANCHES, lessonsOf } from "../course/course.js";
import { chosenBranch, lessonProgress } from "../course/path.js";
import { settings } from "../store.js";
import { h, icon } from "./dom.js";

/** Hai thẻ nhánh. `onpick(branch)` chạy sau khi đã lưu lựa chọn. */
export function branchCards(onpick) {
  return h("div.branches", BRANCHES.map((branch) => {
    const lessons = lessonsOf(branch.id);
    const done = lessons.filter((l) => lessonProgress(l).complete).length;
    const chosen = chosenBranch()?.id === branch.id;
    return h(`section.branch${chosen ? ".chosen" : ""}`,
      h("h3", branch.title), h("p", branch.about),
      h("p.branch-count", `${lessons.length} bài${done ? `, đã xong ${done}` : ""}`),
      h(`button${chosen ? "" : ".primary"}`, { type: "button", "aria-pressed": String(chosen), onclick: () => {
        settings.branch = branch.id;
        onpick(branch);
      } }, chosen ? icon("check") : null, h("span", chosen ? "Đang theo nhánh này" : `Chọn ${branch.title}`)));
  }));
}

export function branchView(root) {
  root.replaceChildren(h("main.listen.branch-page",
    h("header.lesson-top", h("a.icon-button", { href: "#/lo-trinh", "aria-label": "Về danh sách bài" }, icon("back")),
      h("div", h("h1", "Chọn hướng đi"), h("p.goal", "Mười sáu bài đầu dùng chung cho cả hai. Đổi nhánh lúc nào cũng được, tiến độ giữ nguyên."))),
    branchCards((branch) => {
      const next = lessonsOf(branch.id).find((l) => !lessonProgress(l).complete) ?? lessonsOf(branch.id)[0];
      location.hash = `#/bai/${next.id}`;
    })));
  return null;
}
