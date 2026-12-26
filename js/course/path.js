/** Đường đi của người học: cấp nào đang mở, bài bắt đầu, nhánh đã chọn, bài đang học và bước kế tiếp. */
import { earDone, earRecord, pieceDone, pieceRecord, settings, testRecord } from "../store.js";
import { BRANCHES, EARS, LESSONS, LEVELS, lessonAfter, lessonById, lessonsOf, levelById } from "./course.js";
import { LEVEL_TESTS } from "./level-tests.js";
import { pieceById } from "./pieces.js";

const handsOf = (piece) => (piece.R && piece.L ? "RL" : piece.R ? "R" : "L");

export function lessonProgress(lesson) {
  const done = lesson.play.filter(([id]) => pieceDone(id, handsOf(pieceById(id)))).length + lesson.ears.filter(earDone).length;
  const total = lesson.play.length + lesson.ears.length;
  const started = done > 0 || lesson.play.some(([id]) => pieceRecord(id)) || lesson.ears.some(earRecord);
  return { done, total, started, complete: done === total };
}
/** Mọi bước của một bài theo thứ tự nên tập: từng tay của từng mục, rồi các bài luyện nghe. */
export function stepsOf(lesson) {
  return [
    ...lesson.play.flatMap(([id, list]) => list.map((hands) => ({ id, hands, href: `#/bai/${lesson.id}/${id}/${hands}`, title: pieceById(id).title, done: pieceDone(id, hands) }))),
    ...lesson.ears.map((id) => ({ id, hands: null, href: `#/nghe-hop-am/${id}`, title: EARS.find((e) => e.id === id).title, done: earDone(id) })),
  ];
}
/** Bước nên bắt đầu khi mở một bài: bước đầu tiên của mục đầu tiên chưa xong. Xong hết thì từ đầu. */
export function firstStep(lesson) {
  const steps = stepsOf(lesson);
  const open = [...lesson.play.filter(([id]) => !pieceDone(id, handsOf(pieceById(id)))).map(([id]) => id), ...lesson.ears.filter((id) => !earDone(id))][0];
  return steps.find((s) => s.id === open && !s.done) ?? steps[0];
}
const labelOf = (step, before) => (step.hands === null ? "Sang phần luyện nghe" : step.id !== before?.id ? `Tiếp: ${step.title}` : { R: "Sang tay phải", L: "Sang tay trái", RL: "Ghép hai tay" }[step.hands]);
/**
 * Sau bước thứ `at`: bước kế trong bài; hết các bước thì quay lại mục còn bỏ dở, không còn mục nào thì sang bài sau.
 * @param {boolean} [good] lượt vừa rồi đạt hay chưa; chưa đạt thì chỉ chỉ đường, không gom việc bỏ dở
 */
export function stepAfter(lesson, at, good = true) {
  const steps = stepsOf(lesson);
  if (steps[at + 1]) return { href: steps[at + 1].href, label: labelOf(steps[at + 1], steps[at]) };
  if (good && !lessonProgress(lesson).complete) {
    const left = firstStep(lesson);
    if (left !== steps[at] && left.href !== steps[at]?.href) return { href: left.href, label: labelOf(left, steps[at]) };
  }
  return { ...nextStep(lesson), leaving: true };
}
const doneOf = (lessons) => ({ done: lessons.filter((l) => lessonProgress(l).complete).length, total: lessons.length });

/** Mỗi cấp có ba phần: phần chung và hai nhánh. `branch` là null ở phần chung. */
export const PARTS = LEVELS.flatMap((level) => [
  { id: level.id === "so-cap" ? "nen-tang" : level.id, title: level.common, branch: null, level: level.id },
  ...BRANCHES.map((b) => ({ id: level.id === "so-cap" ? b.id : `${level.id}-${b.id}`, title: b.title, about: level.branches?.[b.id] ?? b.about, branch: b.id, level: level.id })),
]);
export const partsOf = (level) => PARTS.filter((p) => p.level === level);
export const partOf = (lesson) => PARTS.find((p) => p.branch === lesson.branch && p.level === lesson.level);
export const lessonsOfPart = (part) => lessonsOf(part.branch, part.level);

export const branchById = (id) => BRANCHES.find((b) => b.id === id) ?? null;
export const chosenBranch = () => branchById(settings.branch);
export const startLesson = () => lessonById(settings.start) ?? null;

// ---------- Cấp ----------

export const levelBefore = (id) => LEVELS[LEVELS.findIndex((l) => l.id === id) - 1] ?? null;
export const levelAfter = (id) => LEVELS[LEVELS.findIndex((l) => l.id === id) + 1] ?? null;
export function testProgress(level) {
  const record = testRecord(level);
  return { done: LEVEL_TESTS[level].filter((p) => record[p.id]).length, total: LEVEL_TESTS[level].length };
}
/** Qua một cấp là đạt mọi phần của bài kiểm tra cuối cấp. Người đã biết chơi có thể làm thẳng bài này. */
export function passed(level) {
  const { done, total } = testProgress(level);
  return done === total || (levelAfter(level) !== null && passed(levelAfter(level).id));
}
export const unlocked = (level) => levelBefore(level) === null || passed(levelBefore(level).id);
export const isOpen = (lesson) => unlocked(lesson.level);

/** Những việc còn lại để qua một cấp: phần chung, một trong hai nhánh, rồi bài kiểm tra. */
export function requirements(level) {
  const branches = BRANCHES.map((b) => ({ branch: b, ...doneOf(lessonsOf(b.id, level)) }));
  const chosen = chosenBranch();
  const branch = branches.find((b) => b.branch === chosen) ?? branches.reduce((a, b) => (b.done > a.done ? b : a));
  return { common: doneOf(lessonsOf(null, level)), branch: { ...branch, chosen: branch.branch === chosen }, test: testProgress(level) };
}

// ---------- Bài đang học ----------

/** Bắt đầu từ một bài: các bài trước đó vẫn mở, chỉ là không được gợi ý nữa. */
export function startAt(lesson) {
  settings.start = lesson.id;
  if (lesson.branch) settings.branch = lesson.branch;
}
/** Bài thuộc phần đã được bỏ qua khi chọn bài bắt đầu, hoặc thuộc cấp đã qua? */
export function skipped(lesson) {
  if (passed(lesson.level) && (!lesson.branch || lesson.branch === chosenBranch()?.id)) return true;
  const start = startLesson();
  if (!start || start.level !== lesson.level) return false;
  return lesson.branch === start.branch ? lesson.number < start.number : lesson.branch === null;
}

const firstOpen = (list) => {
  const open = list.map((lesson) => ({ lesson, ...lessonProgress(lesson) })).filter((s) => !s.complete);
  return (open.find((s) => s.started) ?? open[0])?.lesson ?? null;
};

/**
 * Việc nên làm bây giờ. Trong cấp đang học: bài đang dở, rồi bài chưa xong đầu tiên của phần chung và nhánh đã chọn, rồi bài kiểm tra cuối cấp.
 * @returns {{lesson:object|null, test:string|null}}
 */
export function nextUp() {
  const branch = chosenBranch()?.id;
  for (const { id } of LEVELS) {
    if (passed(id)) continue;
    const chosen = [...lessonsOf(null, id), ...(branch ? lessonsOf(branch, id) : BRANCHES.flatMap((b) => lessonsOf(b.id, id)))];
    const lesson = firstOpen(chosen.filter((l) => !skipped(l)));
    return lesson ? { lesson, test: null } : { lesson: null, test: id };
  }
  // Đã qua mọi cấp: còn bài nào chưa học thì gợi ý, cấp cao trước
  const left = [...LEVELS].reverse().flatMap(({ id }) => LESSONS.filter((l) => l.level === id));
  return { lesson: firstOpen(left) ?? LESSONS[0], test: null };
}
export const currentLesson = () => nextUp().lesson;
/** Cấp đang học, để biết mở phần nào của lộ trình. */
export function currentLevel() {
  const { lesson, test } = nextUp();
  return lesson?.level ?? test;
}

/** Liên kết "bài sau" ở cuối một bài học. */
export function nextStep(lesson) {
  const next = lessonAfter(lesson.id, chosenBranch()?.id);
  if (next) return { href: `#/bai/${next.id}`, label: `Bài sau: ${next.title}` };
  const level = levelById(lesson.level);
  if (!lesson.branch) return { href: level.id === "so-cap" ? "#/huong-di" : `#/huong-di/${level.id}`, label: "Chọn hướng đi tiếp" };
  if (!passed(level.id)) return { href: `#/kiem-tra/${level.id}`, label: `Hết nhánh này, làm bài kiểm tra cuối ${level.title}` };
  const above = levelAfter(level.id);
  if (above) return { href: `#/bai/${lessonsOf(null, above.id)[0].id}`, label: `Sang ${above.title}` };
  return { href: `#/lo-trinh/${partOf(lesson).id}`, label: "Hết nhánh này, xem lại lộ trình" };
}
