/** Trang đầu: lộ trình vẽ như một bàn phím dựng đứng, mỗi bài học là một phím trắng. */
import { BRANCHES, DRILLS, EARS, LESSONS, STAGES, lessonById } from "../course/course.js";
import { chosenBranch, currentLesson, lessonProgress, skipped, startLesson } from "../course/path.js";
import { SHEETS } from "../course/sheet-pages.js";
import { drillRecord, earRecord, exportProgress, importProgress, settings } from "../store.js";
import { appSection } from "./app-section.js";
import { branchCards } from "./branch-view.js";
import { choice, h, icon } from "./dom.js";
import { inputBar } from "./input-bar.js";

export function homeView(root, redraw) {
  const states = new Map(LESSONS.map((lesson) => [lesson.id, lessonProgress(lesson)]));
  const complete = [...states.values()].filter((s) => s.complete).length;
  const started = [...states.values()].some((s) => s.started);
  const current = currentLesson();
  const input = inputBar();
  const app = appSection();
  const status = h("p.input-note", { hidden: true, role: "status" });
  const file = h("input", { id: "progress-file", type: "file", accept: "application/json,.json", hidden: true, onchange: async () => {
    status.hidden = false;
    try {
      importProgress(await file.files[0].text());
      redraw();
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

  const octave = (stage) => h("section.octave", h("h3", stage.title),
    h("ol.keys", stage.lessons.map((stageLesson) => {
      const lesson = lessonById(stageLesson.id);
      const state = states.get(lesson.id);
      const isCurrent = lesson.id === current.id;
      const known = !state.complete && !state.started && !isCurrent && skipped(lesson);
      return h(`li${state.complete ? ".complete" : ""}${known ? ".known" : ""}${isCurrent ? ".current" : ""}`,
        h("a", { href: `#/bai/${lesson.id}`, "aria-current": isCurrent ? "step" : null },
          h("span.key-number", String(lesson.number)),
          h("span.key-title", lesson.title),
          h("span.key-state", state.complete ? [icon("check"), h("span.sr", "Đã xong")] : state.started ? `${state.done}/${state.total}` : known ? "Bỏ qua" : "")));
    })));
  const chosen = chosenBranch();
  const branches = [...BRANCHES].sort((a, b) => (b.id === chosen?.id) - (a.id === chosen?.id));
  const path = [
    h("h2", "Nền tảng"), STAGES.filter((s) => !s.branch).map(octave),
    h("section.fork", h("h2", "Chọn hướng đi"), h("p", "Sau bài 16, đường học chia hai. Đổi lúc nào cũng được, nhánh kia vẫn mở."), branchCards(redraw)),
    branches.flatMap((branch) => [h("h2.branch-title", { id: `nhanh-${branch.id}` }, `Nhánh ${branch.title}`), STAGES.filter((s) => s.branch === branch.id).map(octave)]),
  ];

  root.replaceChildren(h("main.home",
    h("header.home-top",
      h("div.home-intro",
        h("h1", "Tập piano"),
        h("p", complete ? `${complete}/${LESSONS.length} bài đã xong.` : "Bấm trên đàn thật, trang nghe và báo đúng sai từng nốt."),
        h("a.button.primary.continue", { href: `#/bai/${current.id}` }, h("span", started || startLesson() ? "Tập tiếp" : "Bắt đầu"), h("strong", `Bài ${current.number}: ${current.title}`)),
        h("a.find-start", { href: "#/chon-bai" }, startLesson() ? "Chọn lại bài bắt đầu" : "Đã biết chơi một chút? Kiểm tra để chọn bài bắt đầu")),
      h("aside.home-listen", h("h2", "Tiếng đàn vào"), input, h("a", { href: "#/nghe" }, "Thử xem trang nghe đúng không"))),
    h("div.home-body",
      h("div.path", path.flat(2)),
      h("div.home-side",
        h("section", h("h2", "Luyện đọc nốt"), h("p", "Nốt hiện ra trên khuông, bạn bấm ngay. Mỗi lượt khoảng một phút."),
          h("ul.drills", DRILLS.map((d) => {
            const best = drillRecord(d.id)?.best;
            return h("li", h("a", { href: `#/doc-not/${d.id}` }, h("span", d.title), h("small", best ? `Nhanh nhất ${best} giây` : "")));
          }))),
        h("section", h("h2", "Luyện nghe hợp âm"), h("p", "Trang chơi hợp âm, bạn đoán bằng nút hoặc bấm lại trên đàn."),
          h("ul.drills", EARS.map((e) => {
            const best = earRecord(e.id)?.best;
            return h("li", h("a", { href: `#/nghe-hop-am/${e.id}` }, h("span", e.title), h("small", best ? `Tốt nhất ${Math.round(best * 100)}%` : "")));
          }))),
        h("section", h("h2", "Bản nhạc để in"), h("p", "Mọi bài trong một tệp PDF khổ A4, đủ hai tay và số ngón."),
          h("div.row", h("a.button", { href: SHEETS, download: "Bản nhạc tập piano.pdf" }, "Tải PDF"), h("a.button", { href: SHEETS, target: "_blank", rel: "noopener" }, "Mở để in"))),
        h("section", h("h2", "Bàn phím trên màn hình"), h("p", "Chọn 2D nếu máy chạy 3D bị giật."),
          choice("Bàn phím trên màn hình", [["3d", "3D"], ["2d", "2D"]], settings.view ?? "3d", (view) => (settings.view = view))),
        app,
        h("section", h("h2", "Tiến độ"), h("p", "Lưu trong trình duyệt này. Tải về nếu muốn chuyển sang máy khác."),
          h("div.row", h("button", { type: "button", onclick: save }, "Tải tiến độ về"), h("button", { type: "button", onclick: () => file.click() }, "Mở tiến độ đã tải"), file), status)))));
  return () => {
    input.dispose();
    app.dispose();
  };
}
