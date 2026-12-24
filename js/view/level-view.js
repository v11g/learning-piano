/** Những mảnh về cấp học: thanh chọn cấp, việc còn lại để qua một cấp, và trang của bài còn khóa. */
import { LEVELS, levelById } from "../course/course.js";
import { levelBefore, partOf, partsOf, passed, requirements, unlocked } from "../course/path.js";
import { h, icon } from "./dom.js";

export const levelHref = (level) => `#/lo-trinh/${partsOf(level)[0].id}`;

/** Ba cấp cạnh nhau: đã qua, đang học hay còn khóa. */
export function levelTabs(shown) {
  return h("nav.levels", { "aria-label": "Cấp học" }, LEVELS.map(({ id, title }) => {
    const open = unlocked(id);
    const done = passed(id);
    return h(`a${open ? "" : ".locked"}`, { href: levelHref(id), "aria-current": id === shown ? "page" : null },
      done ? icon("check") : open ? null : icon("lock"), h("span", title), h("small", done ? "Đã qua" : open ? "Đang mở" : "Còn khóa"));
  }));
}

/** Việc còn lại để qua `level`. `next` là cấp sẽ mở. */
export function levelGoal(level) {
  const { common, branch, test } = requirements(level);
  const title = levelById(level).title;
  const row = (href, text, { done, total }, unit) => h("li", h(`a${done === total ? ".done" : ""}`, { href },
    h("span", text), h("small", done === total ? [icon("check"), "Xong"] : `Còn ${total - done} ${unit}`),
    h("i.bar", h("i", { style: `width:${(100 * done) / total}%` }))));
  const [first, ...rest] = partsOf(level);
  const branchPart = rest.find((p) => p.branch === branch.branch.id);
  return h("ul.progress.goal-list",
    row(`#/lo-trinh/${first.id}`, `${first.title} ${title}`, common, "bài"),
    row(`#/lo-trinh/${branchPart.id}`, branch.chosen ? `Nhánh ${branchPart.title}` : "Một trong hai nhánh", branch, "bài"),
    row(`#/kiem-tra/${level}`, "Bài kiểm tra cuối cấp", test, "phần"));
}

/** Thẻ nói rõ vì sao một cấp còn khóa. */
export function lockedCard(level) {
  const before = levelBefore(level);
  const now = unlocked(before.id) ? before : levelBefore(before.id); // cấp gần nhất đang học
  return h("section.locked-card", icon("lock"),
    h("div", h("h2", `${levelById(level).title} mở khi bạn qua ${before.title}`),
      now === before
        ? h("p", "Đạt đủ các phần của bài kiểm tra cuối cấp là qua. Học hết phần chung và một nhánh thì bạn đã có đủ những gì bài kiểm tra hỏi.")
        : h("p", `Trước hết là ${now.title}, rồi tới ${before.title}.`),
      levelGoal(now.id),
      h("div.row", h("a.button.primary", { href: `#/kiem-tra/${now.id}` }, `Làm bài kiểm tra cuối ${now.title}`),
        h("p.locked-hint", "Đã biết chơi rồi thì làm luôn, không cần học hết các bài."))));
}

/** Địa chỉ của một bài còn khóa. */
export function lockedView(root, level, lesson = null) {
  const part = lesson && partOf(lesson);
  root.replaceChildren(h("main.lesson",
    h("header.lesson-top", h("a.icon-button", { href: part ? `#/lo-trinh/${part.id}` : levelHref(level), "aria-label": "Về danh sách bài" }, icon("back")),
      h("div", h("p", lesson ? `Bài ${lesson.number}, ${levelById(level).title}` : levelById(level).title), h("h1", lesson ? lesson.title : `Kiểm tra cuối ${levelById(level).title}`), lesson && h("p.goal", lesson.goal))),
    lockedCard(level)));
  return null;
}
