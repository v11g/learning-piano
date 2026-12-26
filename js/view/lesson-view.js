import { EARS, STAGES, lessonById, levelById } from "../course/course.js";
import { branchById, nextStep, partOf } from "../course/path.js";
import { pieceById } from "../course/pieces.js";
import { SHEETS, SHEET_PAGES } from "../course/sheet-pages.js";
import { earDone, earRecord, pieceDone, pieceRecord } from "../store.js";
import { advance } from "./advance.js";
import { beatVisual } from "./beat-visual.js";
import { h, icon } from "./dom.js";
import { keepAwake } from "./focus.js";
import { demoVisual, keysVisual } from "./visuals.js";

const VISUALS = { demo: demoVisual, beat: beatVisual, keys: keysVisual };
const HANDS = { R: "Tay phải", L: "Tay trái", RL: "Hai tay" };

/** @param {{next:object, seconds:number, go?:function, note?:string}} [start] có `go` là đang đi theo lộ trình: đếm ngược rồi vào tập */
export function lessonView(root, lesson, start = null) {
  const controller = new AbortController();
  const visuals = lesson.look.map((v, i) => VISUALS[v.type](v, { input: lesson.look.findIndex((x) => x.type === "beat") === i })); // một trang chỉ cần một hàng nút micro
  const next = nextStep(lesson);
  const branch = branchById(lesson.branch);
  const items = lesson.play.map(([id, hands]) => {
    const piece = pieceById(id);
    const best = pieceRecord(id)?.best ?? {};
    return h("li",
      h("div.piece-name", h("h3", piece.title), piece.source && h("p", piece.source),
        piece.listen === "main" && h("p.listen-note", "Bài dày hợp âm. Dùng micro thì trang chấm giai điệu, nốt trầm và chỗ đổi hợp âm. Nối đàn điện qua dây USB thì chấm từng nốt."),
        SHEET_PAGES[id] && h("a.sheet-link", { href: `${SHEETS}#page=${SHEET_PAGES[id]}`, target: "_blank", rel: "noopener" }, `Bản in, trang ${SHEET_PAGES[id]}`)),
      h("div.piece-hands", hands.map((k) => {
        const top = Math.max(best[`${k}/wait`]?.accuracy ?? 0, best[`${k}/tempo`]?.accuracy ?? 0);
        const done = pieceDone(id, k);
        return h(`a.button${done ? ".done" : ""}`, { href: `#/bai/${lesson.id}/${id}/${k}` },
          done ? icon("check") : null, h("span", HANDS[k]), top > 0 ? h("small", `${Math.round(top * 100)}%`) : null);
      })));
  });
  const ears = lesson.ears.map((id) => {
    const best = earRecord(id)?.best;
    return h("li",
      h("div.piece-name", h("h3", `Luyện nghe: ${EARS.find((e) => e.id === id).title}`), h("p", "Trang chơi, bạn đoán")),
      h("div.piece-hands", h(`a.button${earDone(id) ? ".done" : ""}`, { href: `#/nghe-hop-am/${id}` },
        icon(earDone(id) ? "check" : "ear"), h("span", "Vào nghe"), best ? h("small", `${Math.round(best * 100)}%`) : null)));
  });
  const also = lesson.also.map(([id, why]) => {
    const other = lessonById(id);
    const where = other.branch !== null && other.branch !== lesson.branch ? ` (nhánh ${branchById(other.branch).title})` : "";
    return h("li", h("a", { href: `#/bai/${id}` }, `Bài ${other.number}: ${other.title}`), `${where}. ${why}`);
  });
  let opening = null;
  if (start && !start.go) opening = h("section.opening", h("p", start.note), h("div.row", h("a.button.primary", { href: start.next.href }, start.next.label)));
  else if (start) {
    const note = h("p", { role: "status" }, `Bài mới. ${visuals.length ? `Xem hình minh họa, ${start.seconds} giây nữa` : `${start.seconds} giây nữa`} trang tự mở phần tập. Chạm màn hình thì đếm lại từ đầu.`);
    const { nodes } = advance({ ...start, signal: controller.signal, quiet: 5, onStop: () => (note.textContent = "Cứ xem thoải mái, bấm Tập ngay khi sẵn sàng.") });
    opening = h("section.opening", note, h("div.row", nodes));
    keepAwake(controller.signal);
  }
  root.replaceChildren(h("main.lesson",
    h("header.lesson-top", h("a.icon-button", { href: `#/lo-trinh/${partOf(lesson).id}`, "aria-label": "Về danh sách bài" }, icon("back")),
      h("div", h("p", `Bài ${lesson.number}, ${branch ? `nhánh ${branch.title}` : STAGES[lesson.stage].title.toLowerCase()}${lesson.level === "so-cap" ? "" : `, ${levelById(lesson.level).title}`}`), h("h1", lesson.title), h("p.goal", lesson.goal))),
    opening,
    visuals.length ? h("div.visuals", visuals) : null,
    h("section.pieces", h("h2", "Tập"), h("ol", items, ears)),
    also.length ? h("section.also", h("h2", "Nên xem thêm"), h("ul", also)) : null,
    h("footer.lesson-next", h("a.go-on", { href: next.href }, next.label))));
  return () => {
    controller.abort();
    visuals.forEach((v) => v.dispose());
  };
}
