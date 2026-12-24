/** Trang đầu: lộ trình vẽ như một bàn phím dựng đứng, mỗi bài học là một phím trắng. */
import { DRILLS, LESSONS, STAGES, lessonById } from "../course/course.js";
import { pieceById } from "../course/pieces.js";
import { SHEETS } from "../course/sheet-pages.js";
import { drillRecord, exportProgress, importProgress, pieceDone, pieceRecord, settings } from "../store.js";
import { choice, h, icon } from "./dom.js";
import { inputBar } from "./input-bar.js";

const handsOf = (piece) => (piece.R && piece.L ? "RL" : piece.R ? "R" : "L");
export function lessonProgress(lesson) {
  const done = lesson.play.filter(([id]) => pieceDone(id, handsOf(pieceById(id)))).length;
  const started = done > 0 || lesson.play.some(([id]) => pieceRecord(id));
  return { done, total: lesson.play.length, started, complete: done === lesson.play.length };
}

export function homeView(root) {
  const states = LESSONS.map((lesson) => ({ lesson, ...lessonProgress(lesson) }));
  const complete = states.filter((s) => s.complete).length;
  const current = (states.find((s) => s.started && !s.complete) ?? states.find((s) => !s.complete) ?? states[0]).lesson;
  const input = inputBar();
  const status = h("p.input-note", { hidden: true, role: "status" });
  const file = h("input", { id: "progress-file", type: "file", accept: "application/json,.json", hidden: true, onchange: async () => {
    status.hidden = false;
    try {
      importProgress(await file.files[0].text());
      homeView(root);
      return;
    } catch (error) {
      status.textContent = error instanceof SyntaxError ? "Tệp này không phải tiến độ của ứng dụng." : error.message;
    }
    file.value = "";
  } });
  const save = () => {
    const url = URL.createObjectURL(new Blob([exportProgress()], { type: "application/json" }));
    h("a", { href: url, download: "tien-do-piano.json" }).click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  let row = 0;
  const path = STAGES.map((stage, s) => h("section.octave", { "aria-labelledby": `stage-${s}` },
    h("h2", { id: `stage-${s}` }, stage.title),
    h("ol.keys", stage.lessons.map((stageLesson) => {
      const lesson = lessonById(stageLesson.id);
      const state = states[row++];
      const isCurrent = lesson.id === current.id;
      return h(`li${state.complete ? ".complete" : ""}${isCurrent ? ".current" : ""}`,
        h("a", { href: `#/bai/${lesson.id}`, "aria-current": isCurrent ? "step" : null },
          h("span.key-number", String(lesson.number)),
          h("span.key-title", lesson.title),
          h("span.key-state", state.complete ? [icon("check"), h("span.sr", "Đã xong")] : state.started ? `${state.done}/${state.total}` : "")));
    }))));

  root.replaceChildren(h("main.home",
    h("header.home-top",
      h("div.home-intro",
        h("h1", "Tập piano"),
        h("p", complete ? `${complete}/${LESSONS.length} bài đã xong.` : "Bấm trên đàn thật, trang nghe và báo đúng sai từng nốt."),
        h("a.button.primary.continue", { href: `#/bai/${current.id}` }, h("span", complete || states.some((s) => s.started) ? "Tập tiếp" : "Bắt đầu"), h("strong", `Bài ${current.number}: ${current.title}`))),
      h("aside.home-listen", h("h2", "Tiếng đàn vào"), input, h("a", { href: "#/nghe" }, "Thử xem trang nghe đúng không"))),
    h("div.home-body",
      h("div.path", path),
      h("div.home-side",
        h("section", h("h2", "Luyện đọc nốt"), h("p", "Nốt hiện ra trên khuông, bạn bấm ngay. Mỗi lượt khoảng một phút."),
          h("ul.drills", DRILLS.map((d) => {
            const best = drillRecord(d.id)?.best;
            return h("li", h("a", { href: `#/doc-not/${d.id}` }, h("span", d.title), h("small", best ? `Nhanh nhất ${best} giây` : "")));
          }))),
        h("section", h("h2", "Bản nhạc để in"), h("p", "Mọi bài trong một tệp PDF khổ A4, đủ hai tay và số ngón."),
          h("div.row", h("a.button", { href: SHEETS, download: "Bản nhạc tập piano.pdf" }, "Tải PDF"), h("a.button", { href: SHEETS, target: "_blank", rel: "noopener" }, "Mở để in"))),
        h("section", h("h2", "Bàn phím trên màn hình"), h("p", "Chọn 2D nếu máy chạy 3D bị giật."),
          choice("Bàn phím trên màn hình", [["3d", "3D"], ["2d", "2D"]], settings.view ?? "3d", (view) => (settings.view = view))),
        h("section", h("h2", "Tiến độ"), h("p", "Lưu trong trình duyệt này. Tải về nếu muốn chuyển sang máy khác."),
          h("div.row", h("button", { type: "button", onclick: save }, "Tải tiến độ về"), h("button", { type: "button", onclick: () => file.click() }, "Mở tiến độ đã tải"), file), status)))));
  return () => input.dispose();
}
