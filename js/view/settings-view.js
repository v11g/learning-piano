/** Cài đặt: tiếng đàn vào, bàn phím, ứng dụng, tiến độ. */
import { exportProgress, importProgress, settings } from "../store.js";
import { appSection } from "./app-section.js";
import { choice, h } from "./dom.js";
import { canFullscreen } from "./focus.js";
import { instrumentCard } from "./instrument.js";

let opened = false; // vừa mở một tệp tiến độ, để báo trên màn hình vẽ lại

export function settingsView(root, redraw) {
  const input = instrumentCard();
  const app = appSection();
  const status = h("p.input-note", { hidden: true, role: "status" });
  const say = (text) => {
    status.hidden = false;
    status.textContent = text;
  };
  const file = h("input", { id: "progress-file", type: "file", accept: "application/json,.json", hidden: true, onchange: async () => {
    try {
      importProgress(await file.files[0].text());
      opened = true;
      redraw();
    } catch (error) {
      say(error instanceof SyntaxError ? "Tệp này không phải tiến độ của ứng dụng." : error.message);
    }
    file.value = "";
  } });
  const save = () => {
    const url = URL.createObjectURL(new Blob([exportProgress()], { type: "application/json" }));
    h("a", { href: url, download: "tien-do-piano.json" }).click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  root.replaceChildren(h("main.settings-page",
    h("header.page-top", h("h1", "Cài đặt")),
    h("div.cards",
      app,
      input,
      h("section.card", h("h2", "Bàn phím trên màn hình"), h("p", "Chọn 2D nếu máy chạy 3D bị giật."),
        choice("Bàn phím trên màn hình", [["3d", "3D"], ["2d", "2D"]], settings.view ?? "3d", (view) => (settings.view = view))),
      h("section.card", h("h2", "Trong lúc chơi"),
        h("p", `Tiêu đề và các nút mờ đi khi bạn đánh đúng nốt đầu tiên. Chạm màn hình, di chuột hoặc nhấn Esc để hiện lại.${canFullscreen() ? " Bấm Bắt đầu thì mở toàn màn hình." : ""}`),
        choice("Trong lúc chơi", [["on", "Tự ẩn nút"], ["off", "Luôn hiện nút"]], settings.focus === false ? "off" : "on", (key) => (settings.focus = key === "on"))),
      h("section.card", h("h2", "Khi đạt một bước"),
        h("p", "Đúng từ 90% thì trang đếm 5 giây rồi tự mở bước kế trong lộ trình, tay không phải rời phím đàn. Bài chỉ có vài lượt bấm thì được vấp một lần. Muốn dừng thì bấm Ở lại."),
        choice("Khi đạt một bước", [["on", "Tự đi tiếp"], ["off", "Chờ tôi bấm"]], settings.auto === false ? "off" : "on", (key) => (settings.auto = key === "on"))),
      h("section.card", h("h2", "Tiến độ"), h("p", "Lưu trong máy này. Tải về nếu muốn chuyển sang máy khác, hoặc từ Safari sang ứng dụng đã cài. Tệp này không gồm các bản nhạc bạn tự mở, nên sang máy khác thì mở lại từ tệp gốc."),
        h("div.row", h("button", { type: "button", onclick: save }, "Tải tiến độ về"), h("button", { type: "button", onclick: () => file.click() }, "Mở tiến độ đã tải"), file), status))));
  if (opened) say("Đã mở tiến độ.");
  opened = false;
  return () => {
    input.dispose();
    app.dispose();
  };
}
