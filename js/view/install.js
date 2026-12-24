/** Mời cài ứng dụng: thẻ trên trang đầu và bảng hướng dẫn cho từng loại máy. */
import { offline } from "../offline.js";
import { settings } from "../store.js";
import { h, icon } from "./dom.js";

export const wantsInstall = () => !offline.installed && !settings.installed;

/** Có hộp cài của trình duyệt thì mở luôn, không thì chỉ cách làm. */
export function installNow() {
  if (offline.prompt) return offline.install();
  return showSteps();
}

const STEPS = {
  apple: ["Cài trên iPhone, iPad", [
    ["share", "Mở trang này trong Safari, bấm nút Chia sẻ."],
    ["install", "Kéo xuống, chọn Thêm vào MH chính."],
    ["check", "Bấm Thêm. Biểu tượng Tập piano nằm trên màn hình chính."],
  ]],
  android: ["Cài trên điện thoại Android", [
    ["dots", "Mở trang này trong Chrome, bấm nút ba chấm ở góc trên."],
    ["install", "Chọn Cài đặt ứng dụng, hoặc Thêm vào màn hình chính."],
    ["check", "Bấm Cài đặt. Biểu tượng Tập piano nằm trên màn hình chính."],
  ]],
  other: ["Cài trên máy tính", [
    ["install", "Trong Chrome hoặc Edge, bấm biểu tượng cài đặt ở cuối thanh địa chỉ."],
    ["share", "Trong Safari trên Mac, mở menu Tệp, chọn Thêm vào Dock."],
  ]],
};

export function showSteps() {
  const [title, steps] = STEPS[offline.apple ? "apple" : offline.android ? "android" : "other"];
  const close = () => dialog.close();
  const dialog = h("dialog.sheet-dialog", { "aria-labelledby": "install-title", onclose: () => dialog.remove(), onclick: (event) => event.target === dialog && close() },
    h("div.sheet-body",
      h("h2", { id: "install-title" }, title),
      h("ol.install-steps", steps.map(([name, text]) => h("li", icon(name), h("span", text)))),
      h("p", "Nếu đang xem trong Zalo, Facebook hay ứng dụng khác, mở trang bằng trình duyệt trước."),
      offline.apple ? h("p", "Bản cài giữ tiến độ riêng. Đã tập rồi thì vào Cài đặt, tải tiến độ về, rồi mở lại trong ứng dụng.") : "",
      h("button.primary", { type: "button", onclick: close }, "Đã hiểu")));
  document.body.append(dialog);
  dialog.showModal();
}

/** Thẻ mời cài trên trang đầu của điện thoại. Hiện tới khi cài xong hoặc bấm Để sau. */
export function installCard() {
  const card = h("section.install-card");
  const draw = () => {
    card.hidden = !wantsInstall() || Boolean(settings.installLater) || !(offline.apple || offline.android);
    if (card.hidden) return;
    card.replaceChildren(
      h("img", { src: "assets/icons/icon-192.png", alt: "", width: 44, height: 44 }),
      h("div", h("h2", "Cài vào điện thoại"), h("p", "Có biểu tượng, tập được khi mất mạng")),
      h("button.primary", { type: "button", onclick: () => installNow(), "aria-label": "Cài ứng dụng" }, "Cài"),
      h("button.close", { type: "button", "aria-label": "Để sau", onclick: () => {
        settings.installLater = true;
        draw();
      } }, icon("close")));
  };
  offline.addEventListener("change", draw);
  draw();
  card.dispose = () => offline.removeEventListener("change", draw);
  return card;
}
