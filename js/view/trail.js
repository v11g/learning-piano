/** Lộ trình vẽ gọn: các bước của một bài, các bài của một phần, và cả ba cấp trên một hình. Mỗi bài là một phím trắng. */
import { LEVELS, levelById } from "../course/course.js";
import { chosenBranch, lessonProgress, lessonsOfPart, nextUp, partOf, partsOf, passed, skipped, stepsOf, testProgress, unlocked } from "../course/path.js";
import { h, icon } from "./dom.js";

const SHORT = { R: "Phải", L: "Trái", RL: "Hai tay", ear: "Nghe" };

/** Hàng phím của một phần. `here` là bài đang đứng, `next` là bài sắp tới. */
function keys(part, { here = null, next = null } = {}) {
  const lessons = lessonsOfPart(part);
  const open = unlocked(part.level);
  return h("span.mini-keys", { "aria-hidden": "true", style: `flex-grow:${lessons.length}` }, lessons.map((l) => {
    const done = open && lessonProgress(l).complete;
    return h(`i${done ? ".done" : open && skipped(l) ? ".known" : ""}${l === here ? ".here" : ""}${l === next ? ".next" : ""}`);
  }));
}

/** Chấm nhỏ trên đầu màn hình tập. */
export function stepDots(lesson, at) {
  const steps = stepsOf(lesson);
  return steps.length > 1 && steps.length <= 9 ? h("span.step-dots", { "aria-hidden": "true" }, steps.map((s, i) => h(`i${s.done ? ".done" : ""}${i === at ? ".here" : ""}`))) : null;
}

/**
 * Vừa xong một bước: đang ở đâu trong bài và trong lộ trình.
 * @param {number} at bước vừa chơi
 * @param {string} [nextHref] bước sắp tới, tô khác màu. Chưa đạt thì không có, và chỉ vẽ các bước của bài cho gọn
 */
export function trail(lesson, at, nextHref) {
  const steps = stepsOf(lesson);
  const groups = [];
  steps.forEach((step, i) => {
    if (groups.at(-1)?.id !== step.id) groups.push({ id: step.id, title: step.title, steps: [] });
    groups.at(-1).steps.push({ ...step, i });
  });
  const part = partOf(lesson);
  const lessons = lessonsOfPart(part);
  const next = lessons.find((l) => nextHref === `#/bai/${l.id}`) ?? null;
  const level = levelById(lesson.level);
  return h("section.trail", { "aria-label": "Lộ trình" },
    h("ol.trail-steps", groups.map((g) => h("li", h("span", g.title), h("span.trail-hands", g.steps.map((s) =>
      h(`b${s.done ? ".done" : ""}${s.i === at ? ".here" : ""}${s.href === nextHref ? ".next" : ""}`, s.done ? icon("check") : null, SHORT[s.hands ?? "ear"], s.done ? h("span.sr", ", đã đạt") : null)))))),
    nextHref && keys(part, { here: lesson, next }),
    nextHref && h("p.trail-where", h("span", `Bài ${lesson.number}: ${lesson.title}`), h("span", `Xong ${lessons.filter((l) => lessonProgress(l).complete).length}/${lessons.length} bài, ${part.title === level.title ? "" : `${part.title}, `}${level.title}`)));
}

/** Cả lộ trình trên một hình: ba cấp, mỗi cấp là phần chung rồi tách hai nhánh, cuối cấp là bài kiểm tra. */
export function overview() {
  const { lesson, test } = nextUp();
  const chosen = chosenBranch()?.id;
  const link = (part) => {
    const lessons = lessonsOfPart(part);
    const done = lessons.filter((l) => lessonProgress(l).complete).length;
    const aside = part.branch && chosen && part.branch !== chosen;
    return h(`a.run${aside ? ".aside" : ""}`, { href: `#/lo-trinh/${part.id}`, style: `flex-grow:${lessons.length}`, "aria-label": `${levelById(part.level).title}, ${part.title}, xong ${done} trên ${lessons.length} bài` },
      h("small", part.title), keys(part, { here: lesson }));
  };
  return h("section.overview", { "aria-labelledby": "overview-title" },
    h("h2", { id: "overview-title" }, test ? `Bạn đang ở bài kiểm tra cuối ${levelById(test).title}` : `Bạn đang ở bài ${lesson.number}: ${lesson.title}`),
    h("ol", LEVELS.map(({ id, title }) => {
      const [common, ...branches] = partsOf(id);
      const { done, total } = testProgress(id);
      const over = passed(id);
      const open = unlocked(id);
      return h(`li${open ? "" : ".locked"}${id === (lesson?.level ?? test) ? ".now" : ""}`,
        h("p", h("strong", title), h("small", over ? "Đã qua" : open ? "Đang học" : "Còn khóa")),
        h("div.road", link(common), h("div.fork-roads", { style: `flex-grow:${Math.max(...branches.map((b) => lessonsOfPart(b).length))}` }, branches.map(link)),
          h(`a.goal-test${over ? ".done" : ""}${test === id ? ".here" : ""}`, { href: open ? `#/kiem-tra/${id}` : `#/lo-trinh/${common.id}`, "aria-label": `Kiểm tra cuối ${title}, đạt ${done} trên ${total} phần`, title: "Kiểm tra cuối cấp" }, icon(open ? "medal" : "lock"))));
    })));
}
