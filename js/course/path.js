/** Đường đi của người học: bài bắt đầu, nhánh đã chọn, bài đang học và bước kế tiếp. */
import { earDone, earRecord, pieceDone, pieceRecord, settings } from "../store.js";
import { BRANCHES, LESSONS, lessonAfter, lessonById, lessonsOf } from "./course.js";
import { pieceById } from "./pieces.js";

const handsOf = (piece) => (piece.R && piece.L ? "RL" : piece.R ? "R" : "L");

export function lessonProgress(lesson) {
  const done = lesson.play.filter(([id]) => pieceDone(id, handsOf(pieceById(id)))).length + lesson.ears.filter(earDone).length;
  const total = lesson.play.length + lesson.ears.length;
  const started = done > 0 || lesson.play.some(([id]) => pieceRecord(id)) || lesson.ears.some(earRecord);
  return { done, total, started, complete: done === total };
}

/** Ba phần của lộ trình. `branch` là null ở phần nền tảng chung. */
export const PARTS = [{ id: "nen-tang", title: "Nền tảng", branch: null }, ...BRANCHES.map((b) => ({ ...b, branch: b.id }))];
export const partOf = (lesson) => PARTS.find((p) => p.branch === lesson.branch);

export const branchById = (id) => BRANCHES.find((b) => b.id === id) ?? null;
export const chosenBranch = () => branchById(settings.branch);
export const startLesson = () => lessonById(settings.start) ?? null;

/** Bắt đầu từ một bài: các bài trước đó vẫn mở, chỉ là không được gợi ý nữa. */
export function startAt(lesson) {
  settings.start = lesson.id;
  if (lesson.branch) settings.branch = lesson.branch;
}
/** Bài thuộc phần đã được bỏ qua khi chọn bài bắt đầu? */
export function skipped(lesson) {
  const start = startLesson();
  if (!start) return false;
  return lesson.branch === start.branch ? lesson.number < start.number : lesson.branch === null;
}

/** Bài nên học bây giờ: ưu tiên bài đang dở, rồi bài chưa xong đầu tiên trên đường đã chọn. */
export function currentLesson() {
  const branch = chosenBranch()?.id;
  const others = BRANCHES.filter((b) => b.id !== branch).flatMap((b) => lessonsOf(b.id));
  const chosen = [...lessonsOf(null), ...(branch ? lessonsOf(branch) : [])];
  const groups = [chosen.filter((l) => !skipped(l)), others, chosen];
  for (const list of groups) {
    const open = list.map((lesson) => ({ lesson, ...lessonProgress(lesson) })).filter((s) => !s.complete);
    if (open.length) return (open.find((s) => s.started) ?? open[0]).lesson;
  }
  return LESSONS[0];
}

/** Liên kết "bài sau" ở cuối một bài học. */
export function nextStep(lesson) {
  const next = lessonAfter(lesson.id, chosenBranch()?.id);
  if (next) return { href: `#/bai/${next.id}`, label: `Bài sau: ${next.title}` };
  return { href: "#/huong-di", label: lesson.branch ? "Hết nhánh này, xem nhánh kia" : "Chọn hướng đi tiếp" };
}
