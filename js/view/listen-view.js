/** Kiểm tra micro: nốt nghe được hiện ngay trên phím, kèm bốn phép thử ngắn. */
import { hub } from "../input/hub.js";
import { WaitSession, judge } from "../practice/match.js";
import { midiName } from "../practice/score.js";
import { h, icon } from "./dom.js";
import { inputBar } from "./input-bar.js";
import { flatKeyboard } from "./visuals.js";

const TESTS = [
  { label: "Đô giữa", hint: "Phím Đô gần giữa đàn nhất", notes: [60] },
  { label: "Sol, phía trên Đô giữa", hint: "Bốn phím trắng về bên phải", notes: [67] },
  { label: "Đô trầm của tay trái", hint: "Bảy phím trắng về bên trái Đô giữa", notes: [48] },
  { label: "Hợp âm Đô Mi Sol", hint: "Ba phím cùng lúc, từ Đô giữa", notes: [60, 64, 67] },
];

export function listenView(root) {
  const input = inputBar();
  const heardText = h("p.heard-note", { role: "status" }, "Chưa nghe thấy nốt nào");
  const octaveText = h("p.heard-more", "Bật micro rồi bấm thử một phím.");
  const keyboard = flatKeyboard(41, 84, { onKey: (midi) => hub.press(midi) });
  const list = h("ol.tests");
  const verdict = h("p.verdict", { hidden: true });
  let index = 0;
  let misses = 0;
  let session = new WaitSession([{ notes: TESTS[0].notes.map((midi) => ({ midi })) }]);

  function draw() {
    list.replaceChildren(...TESTS.map((test, i) => h(`li${i < index ? ".done" : i === index ? ".now" : ""}`,
      h("span.test-mark", i < index ? icon("check") : String(i + 1)), h("span", h("strong", test.label), h("small", test.hint)),
      i === index && h("button", { type: "button", onclick: () => advance(false) }, "Bỏ qua"))));
    verdict.hidden = index < TESTS.length;
    verdict.textContent = misses === 0
      ? "Trang nghe rõ đàn của bạn. Vào bài được rồi."
      : `Có ${misses} phép thử chưa nghe được. Đặt micro gần đàn hơn, tắt quạt hoặc nhạc nền, rồi tải lại trang này để thử lại.`;
  }
  function advance(ok) {
    if (!ok) misses++;
    index++;
    if (index < TESTS.length) session = new WaitSession([{ notes: TESTS[index].notes.map((midi) => ({ midi })) }]);
    draw();
  }
  function onHeard({ detail }) {
    const expected = TESTS[index]?.notes ?? [];
    const { hits, wrongs } = judge(detail, expected);
    // Không có đề bài thì chỉ tin những nốt thật rõ, bỏ các bồi âm
    const free = detail.strong(0.7).filter((m, _, all) => detail.exact || !all.some((n) => n < m && [12, 19, 24, 28, 31, 34, 36].includes(m - n)));
    const notes = [...new Set([...hits, ...(hits.length ? wrongs : free)])].sort((a, b) => a - b);
    if (!notes.length) return;
    heardText.textContent = notes.map((m) => midiName(m)).join(" ");
    octaveText.textContent = notes.length === 1 ? where(notes[0]) : `${notes.length} nốt cùng lúc`;
    keyboard.show(new Map(notes.map((m) => [m, { hand: m < 60 ? "L" : "R" }])));
    if (index < TESTS.length && session.hear(detail).advanced) advance(true);
  }
  const where = (midi) => {
    const octave = Math.floor(midi / 12) - 5;
    return octave === 0 ? "Quãng tám bắt đầu từ Đô giữa" : octave > 0 ? `Cao hơn ${octave} quãng tám` : `Thấp hơn ${-octave} quãng tám`;
  };
  hub.addEventListener("heard", onHeard);
  draw();
  root.replaceChildren(h("main.listen",
    h("header.lesson-top", h("a.icon-button", { href: "#/cai-dat", "aria-label": "Về cài đặt" }, icon("back")), h("div", h("h1", "Thử tiếng đàn"), h("p.goal", "Âm thanh được xử lý ngay trong trình duyệt, không ghi lại và không gửi đi đâu."))),
    input,
    h("section.heard", heardText, octaveText, keyboard.root),
    h("section", h("h2", "Bốn phép thử"), list, verdict)));
  return () => {
    hub.removeEventListener("heard", onHeard);
    input.dispose();
  };
}
