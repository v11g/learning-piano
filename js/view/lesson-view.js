import { STAGES, lessonAfter } from "../course/course.js";
import { pieceById } from "../course/pieces.js";
import { SHEETS, SHEET_PAGES } from "../course/sheet-pages.js";
import { pieceDone, pieceRecord } from "../store.js";
import { h, icon } from "./dom.js";
import { demoVisual, rhythmVisual } from "./visuals.js";

const HANDS = { R: "Tay phải", L: "Tay trái", RL: "Hai tay" };

export function lessonView(root, lesson) {
  const visuals = lesson.look.map((v) => (v.type === "demo" ? demoVisual(v) : rhythmVisual(v)));
  const next = lessonAfter(lesson.id);
  const items = lesson.play.map(([id, hands]) => {
    const piece = pieceById(id);
    const best = pieceRecord(id)?.best ?? {};
    return h("li",
      h("div.piece-name", h("h3", piece.title), piece.source && h("p", piece.source),
        SHEET_PAGES[id] && h("a.sheet-link", { href: `${SHEETS}#page=${SHEET_PAGES[id]}`, target: "_blank", rel: "noopener" }, `Bản in, trang ${SHEET_PAGES[id]}`)),
      h("div.piece-hands", hands.map((k) => {
        const top = Math.max(best[`${k}/wait`]?.accuracy ?? 0, best[`${k}/tempo`]?.accuracy ?? 0);
        const done = pieceDone(id, k);
        return h(`a.button${done ? ".done" : ""}`, { href: `#/bai/${lesson.id}/${id}/${k}` },
          done ? icon("check") : null, h("span", HANDS[k]), top > 0 ? h("small", `${Math.round(top * 100)}%`) : null);
      })));
  });
  root.replaceChildren(h("main.lesson",
    h("header.lesson-top", h("a.icon-button", { href: "#/", "aria-label": "Về lộ trình" }, icon("back")),
      h("div", h("p", `Bài ${lesson.number}, ${STAGES[lesson.stage].title.toLowerCase()}`), h("h1", lesson.title), h("p.goal", lesson.goal))),
    visuals.length ? h("div.visuals", visuals) : null,
    h("section.pieces", h("h2", "Tập"), h("ol", items)),
    next && h("footer.lesson-next", h("a", { href: `#/bai/${next.id}` }, `Bài sau: ${next.title}`))));
  return () => visuals.forEach((v) => v.dispose());
}
