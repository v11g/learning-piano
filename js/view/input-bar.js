/** Nút bật micro hoặc MIDI, kèm trạng thái nghe. Dùng chung ở mọi màn hình cần tiếng đàn. */
import { hub } from "../input/hub.js";
import { settings } from "../store.js";
import { h, icon } from "./dom.js";

const REASONS = {
  insecure: "Trình duyệt chỉ cho dùng micro ở địa chỉ https hoặc localhost. Hãy mở trang này qua một trong hai cách đó.",
  unsupported: "Trình duyệt này không cho trang web nghe micro. Hãy dùng bản mới của Chrome, Edge, Firefox hoặc Safari.",
  denied: "Micro đang bị chặn. Bấm biểu tượng ổ khóa cạnh địa chỉ trang, cho phép micro, rồi bấm lại.",
  missing: "Máy chưa có micro nào. Cắm micro hoặc tai nghe có micro rồi bấm lại.",
  busy: "Micro đang bị ứng dụng khác giữ. Tắt ứng dụng đó rồi bấm lại.",
  failed: "Chưa mở được micro. Tải lại trang rồi thử lần nữa.",
};

export function inputBar({ compact = false } = {}) {
  const meter = h("i");
  const status = h("span.input-status", { role: "status" });
  const note = h("p.input-note", { hidden: true });
  const micButton = h("button.primary", { type: "button", onclick: openMic }, icon("mic"), h("span", "Bật micro"));
  const midiButton = h("button", { type: "button", onclick: openMidi, hidden: !hub.midiSupported }, icon("cable"), h("span", "Nối đàn điện"));
  const bar = h(`div.input-bar${compact ? ".compact" : ""}`, h("div.input-row", micButton, midiButton, h("span.meter", { "aria-hidden": "true" }, meter), status), note);

  function say(text) {
    note.textContent = text;
    note.hidden = !text;
  }
  async function openMic() {
    micButton.disabled = true;
    say("");
    try {
      if (hub.mic) hub.closeMicrophone();
      else await hub.openMicrophone();
    } catch (error) {
      say(REASONS[error.reason] ?? REASONS.failed);
      console.error(error.cause ?? error);
    }
    micButton.disabled = false;
  }
  async function openMidi() {
    say("");
    try {
      const names = await hub.openMidi();
      if (!names.length) say("Chưa thấy đàn nào. Cắm dây vào cổng USB to Host của đàn rồi bật đàn, trang sẽ tự nhận.");
    } catch {
      say("Trình duyệt đang chặn quyền dùng thiết bị MIDI. Bấm biểu tượng cạnh địa chỉ trang, cho phép MIDI, rồi bấm lại.");
    }
  }
  function refresh() {
    // Đàn điện thì nút nối dây là nút chính, đàn cơ thì không cần nút đó
    const wired = settings.instrument === "dien" && hub.midiSupported;
    midiButton.hidden = !hub.midiSupported || settings.instrument === "co" || hub.midiNames.length > 0;
    bar.classList.toggle("wired", wired);
    midiButton.classList.toggle("primary", wired && !hub.ready);
    bar.classList.toggle("is-ready", hub.ready);
    bar.classList.toggle("is-mic", Boolean(hub.mic) && !hub.midiNames.length);
    micButton.classList.toggle("primary", !hub.ready && !wired);
    micButton.hidden = hub.midiNames.length > 0;
    micButton.lastChild.textContent = hub.mic ? "Tắt micro" : "Bật micro";
    if (hub.midiNames.length) say("");
    status.textContent = hub.midiNames.length ? `Đã nối ${hub.midiNames.join(", ")}` : hub.quiet ? "Micro đang bị máy tạm ngắt" : hub.mic ? "Đang nghe" : "";
  }
  const onLevel = ({ detail }) => (meter.style.transform = `scaleX(${Math.min(1, Math.sqrt(detail) * 2.2)})`);
  hub.addEventListener("change", refresh);
  hub.addEventListener("level", onLevel);
  refresh();
  bar.refresh = refresh;
  bar.dispose = () => {
    hub.removeEventListener("change", refresh);
    hub.removeEventListener("level", onLevel);
  };
  return bar;
}
