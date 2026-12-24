/** Mục "Ứng dụng" ở trang đầu và thanh báo bản mới. */
import { offline } from "../offline.js";
import { h } from "./dom.js";

const bar = h("aside.update-bar", { hidden: true, role: "status" },
  h("span", "Có bản mới."),
  h("button.primary", { type: "button", onclick: () => offline.update() }, "Cập nhật"),
  h("button", { type: "button", onclick: () => {
    later = true;
    show();
  } }, "Để sau"));
let later = false;
let quiet = false;
const show = () => (bar.hidden = quiet || later || !offline.waiting);
offline.addEventListener("change", show);

/** `busy`: đang tập hoặc đang kiểm tra thì không hiện, chờ người dùng ra ngoài. */
export function updateBar(busy) {
  if (!bar.isConnected) document.body.append(bar);
  quiet = busy;
  show();
}

export function appSection() {
  const root = h("section.app-section");
  const draw = () => {
    const { installed, prompt, apple, saved, waiting } = offline;
    root.hidden = !prompt && !saved && !(apple && !installed);
    root.replaceChildren(
      h("h2", "Ứng dụng"),
      h("p", saved ? "Đã lưu vào máy, mở được khi không có mạng." : "Cài để mở từ màn hình chính và dùng khi không có mạng."),
      h("div.row",
        waiting && h("button.primary", { type: "button", onclick: () => offline.update() }, "Cập nhật bản mới"),
        prompt && h("button", { type: "button", onclick: () => offline.install() }, "Cài ứng dụng")),
      apple && !installed ? h("ol.steps", h("li", "Mở trang này bằng Safari, bấm nút Chia sẻ."), h("li", "Chọn Thêm vào MH chính."), h("li", "Bản cài giữ tiến độ riêng: tải tiến độ về ở mục bên dưới, rồi mở lại trong ứng dụng.")) : "",
      saved ? h("p.app-version", `Bản ${saved.version}, ${saved.files} tệp`) : "");
  };
  offline.addEventListener("change", draw);
  draw();
  root.dispose = () => offline.removeEventListener("change", draw);
  return root;
}
