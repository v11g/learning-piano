/** Mục "Ứng dụng" ở trang Cài đặt và thanh báo bản mới. */
import { offline } from "../offline.js";
import { h, icon } from "./dom.js";
import { installNow } from "./install.js";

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
  const root = h("section.card.app-section");
  const draw = () => {
    const { installed, saved, waiting } = offline;
    root.replaceChildren(
      h("h2", "Ứng dụng"),
      h("p", installed ? "Đang chạy như ứng dụng đã cài." : "Cài để có biểu tượng trên màn hình chính, mở toàn màn hình và dùng khi mất mạng."),
      h("div.row",
        waiting && h("button.primary", { type: "button", onclick: () => offline.update() }, "Cập nhật bản mới"),
        !installed && h("button", { type: "button", onclick: () => installNow() }, icon("install"), h("span", offline.prompt ? "Cài ứng dụng" : "Xem cách cài"))),
      h("p.app-version", saved ? `Đã lưu vào máy, mở được khi không có mạng. Bản ${saved.version}, ${saved.files} tệp.` : "Chưa lưu vào máy, cần mạng để mở."));
  };
  offline.addEventListener("change", draw);
  draw();
  root.dispose = () => offline.removeEventListener("change", draw);
  return root;
}
