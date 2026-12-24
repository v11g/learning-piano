/** Hỏi đàn điện hay đàn cơ, rồi chỉ cách đưa tiếng đàn vào trang cho hợp loại đàn đó. */
import { hub } from "../input/hub.js";
import { midiName } from "../practice/score.js";
import { settings } from "../store.js";
import { choice, h } from "./dom.js";
import { inputBar } from "./input-bar.js";

const KINDS = [["dien", "Đàn điện"], ["co", "Đàn cơ"]];

const cable = () => [
  h("p", "Nối bằng dây thì trang nhận đúng từng phím bạn bấm, không cần micro."),
  h("ol.steps",
    h("li", "Cắm dây USB từ cổng ", h("b", "USB to Host"), " của đàn (thường là lỗ vuông) vào máy. Cổng USB dẹt để cắm thẻ nhớ thì không dùng được."),
    h("li", "Bật đàn, tắt ứng dụng nhạc khác đang dùng đàn."),
    h("li", "Bấm ", h("b", "Nối đàn điện"), " bên dưới, chọn Cho phép.")),
  h("details",
    h("summary", "Không thấy đàn, hoặc muốn nối Bluetooth"),
    h("ul",
      h("li", "Máy tính Windows: đàn đời cũ có thể cần cài driver USB-MIDI của hãng đàn. Bluetooth trên Windows hay lỗi, nên dùng dây."),
      h("li", "Mac: mở Audio MIDI Setup, vào MIDI Studio, bấm biểu tượng Bluetooth rồi chọn đàn."),
      h("li", "Điện thoại Android: cần đầu chuyển USB (OTG), và mở trang bằng Chrome."),
      h("li", "Bluetooth chỉ để phát nhạc thì không gửi được phím bấm. Đàn phải ghi rõ có Bluetooth MIDI."))),
];
const noMidi = () => [
  h("p", "Trình duyệt này không nhận được đàn nối dây. Muốn nối dây, mở trang bằng Chrome hoặc Edge trên máy tính, hoặc Chrome trên điện thoại Android. iPhone và iPad chưa hỗ trợ."),
  h("p", "Ở đây vẫn dùng được micro: vặn tiếng đàn to vừa phải, đặt máy cạnh loa của đàn, đừng cắm tai nghe vào đàn."),
];
const acoustic = () => [
  h("p", "Đặt máy trên nóc đàn hoặc giá nhạc, micro hướng về dây đàn. Tắt quạt và nhạc nền. Tai nghe Bluetooth làm tiếng đến trễ, nên bỏ ra khi tập."),
];

export function instrumentCard() {
  const input = inputBar();
  const help = h("div.instrument-help");
  const linked = h("p.linked", { hidden: true, role: "status" });
  const title = h("h2");
  const draw = () => {
    const kind = settings.instrument;
    title.textContent = kind ? "Đàn của bạn" : "Bạn chơi đàn điện hay đàn cơ?";
    help.replaceChildren(...(hub.source === "midi" || !kind ? [] : kind === "co" ? acoustic() : hub.midiSupported ? cable() : noMidi()));
    input.hidden = !kind && !hub.ready; // hỏi xong mới tới cách nối
    linked.hidden = hub.source !== "midi";
    if (hub.source === "midi" && !linked.dataset.name) linked.textContent = `Đã nối ${hub.midiNames.join(", ")}. Bấm thử một phím.`;
    linked.dataset.name = hub.source === "midi" ? hub.midiNames.join() : "";
  };
  const onKey = ({ detail }) => (linked.textContent = `Đã nối ${hub.midiNames.join(", ")}. Vừa bấm ${midiName(detail)}.`);
  const picker = choice("Loại đàn", KINDS, settings.instrument, (kind) => {
    settings.instrument = kind;
    input.refresh();
    draw();
  });
  hub.addEventListener("change", draw);
  hub.addEventListener("keydown", onKey);
  draw();
  const card = h("section.card.instrument", title, picker, help, linked, input, h("a", { href: "#/nghe" }, "Thử xem trang nghe đúng không"));
  card.dispose = () => {
    hub.removeEventListener("change", draw);
    hub.removeEventListener("keydown", onKey);
    input.dispose();
  };
  return card;
}
