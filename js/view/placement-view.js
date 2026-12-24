/** Kiểm tra đầu vào: chơi vài câu ngắn để chọn bài bắt đầu. Bỏ qua phần nào, thử lại hay tự chọn bài đều được. */
import { LESSONS, LEVELS, STAGES, lessonById, lessonsOf } from "../course/course.js";
import { isOpen, passed, startAt, startLesson } from "../course/path.js";
import { PLACEMENT } from "../course/placement.js";
import { branchCards } from "./branch-view.js";
import { checkView } from "./check.js";
import { h } from "./dom.js";

export function placementView(root) {
  const lessonOf = (part) => lessonById(part.lesson);
  const go = (lesson) => {
    startAt(lesson);
    location.hash = `#/bai/${lesson.id}`;
  };
  const again = (view) => h("button", { type: "button", onclick: () => view.open(0) }, "Làm lại từ đầu");
  const startHere = (lesson) => (card, view) => card.replaceChildren(
    h("h2", `Bắt đầu từ bài ${lesson.number}: ${lesson.title}`), h("p", lesson.goal),
    lesson.number > 12 ? h("p", h("a", { href: "#/bai/gam-do" }, "Bài 12"), " dạy luồn ngón. Trang không nghe được số ngón, nên xem qua nếu bạn chưa quen.") : "",
    h("div.row", h("button.primary", { type: "button", onclick: () => go(lesson) }, `Vào bài ${lesson.number}`), again(view)));
  const allKnown = (card, view) => card.replaceChildren(
    h("h2", `Bạn đã nắm phần nền tảng, ${lessonsOf(null).length} bài đầu`), h("p", "Chọn một nhánh để bắt đầu. Các bài trước vẫn mở khi cần xem lại."),
    branchCards((branch) => go(lessonsOf(branch.id)[0])),
    passed("so-cap") ? "" : h("p", "Đã chơi quen cả hợp âm và gam hai tay? ", h("a", { href: "#/kiem-tra/so-cap" }, "Làm bài kiểm tra cuối Sơ cấp"), " để mở thẳng Trung cấp."),
    h("div.row", again(view)));

  const open = LESSONS.filter(isOpen);
  const many = new Set(open.map((l) => l.level)).size > 1;
  const select = h("select", { id: "start-lesson" }, STAGES.map((stage, s) => [stage, open.filter((l) => l.stage === s)]).filter(([, list]) => list.length)
    .map(([stage, list]) => h("optgroup", { label: many ? `${LEVELS.find((l) => l.id === list[0].level).title}: ${stage.title}` : stage.title },
      list.map((l) => h("option", { value: l.id, selected: l.id === (startLesson()?.id ?? LESSONS[0].id) }, `Bài ${l.number}: ${l.title}`)))));
  return checkView(root, {
    parts: PLACEMENT, back: "#/", backLabel: "Về trang đầu",
    title: "Chọn bài bắt đầu", goal: "Chơi vài câu ngắn. Trang dừng ở phần đầu tiên bạn chưa quen và bắt đầu từ đó.",
    waiting: (part, view) => [
      h("button", { type: "button", onclick: view.pass }, "Phần này tôi biết rồi"),
      h("button", { type: "button", onclick: () => view.finish(startHere(lessonOf(part))) }, "Chưa học phần này")],
    failed: (part, view) => [
      h("button", { type: "button", onclick: view.pass }, "Phần này tôi biết rồi"),
      h("button", { type: "button", onclick: () => view.finish(startHere(lessonOf(part))) }, `Học từ bài ${lessonOf(part).number}`)],
    passed: (part, index) => (index + 1 < PLACEMENT.length ? index + 1 : null),
    finish: allKnown,
    manual: h("section.check-manual", h("h2", "Hoặc tự chọn"), h("div.row", h("label.sr", { for: "start-lesson" }, "Bài bắt đầu"), select,
      h("button", { type: "button", onclick: () => go(lessonById(select.value)) }, "Bắt đầu từ bài này"))),
  });
}
