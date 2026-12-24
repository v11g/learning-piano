/** Trang của một bài trong kho: cả bản nhạc, chọn mức, giọng, bản gọn hay cả bài, rồi tập hoặc in. */
import { levelById } from "../course/course.js";
import { SHEETS, SHEET_PAGES } from "../course/sheet-pages.js";
import { sectionName } from "../library/accompany.js";
import { LEVEL_IDS, aboutOf, easyKey, pieceOf, read, write } from "../library/catalog.js";
import { buildScore } from "../practice/score.js";
import { choice, h, icon } from "./dom.js";
import { drawLines } from "./sheet-lines.js";

const PAPER = 1080; // bề rộng một hàng khi in, tính bằng đơn vị vẽ
const KEY_NAMES = { C: "Đô", D: "Rê", E: "Mi", F: "Fa", G: "Sol", A: "La", B: "Si" };
export const keyName = (key) => `${KEY_NAMES[key[0]]}${key.includes("#") ? " thăng" : key.slice(1).includes("b") ? " giáng" : ""} ${key.endsWith("m") ? "thứ" : "trưởng"}`;

/** @param {{item:object, text:string, back:string, rewrite:(hash:string)=>void}} options */
export function sheetView(root, { item, text, back, rewrite }) {
  const variant = read(item, text);
  const song = item.type === "song" ? item.data : null;
  // Bài chỉ có một vòng hợp âm ngắn: bản gọn quá ngắn để chơi cùng, nên mở luôn cả bài
  if (song && !text) variant.whole = false;
  const easy = item.type === "piece" ? { shift: 0 } : easyKey(item.data.key);
  const lines = h("div.sheet-paper");
  const about = h("p.sheet-about");
  const facts = h("p.sheet-facts");
  const shift = h("p.sheet-note");
  const practise = h("a.button.primary", icon("play"), h("span", "Tập bài này"));
  const abort = new AbortController();
  let score;
  let drawn = 0;
  const widthNow = () => {
    const room = lines.clientWidth || 900;
    return room < 520 ? 470 : room < 860 ? 760 : PAPER;
  };
  const draw = (width) => {
    if (width === drawn) return;
    drawn = width;
    drawLines(lines, score, { width });
  };
  const show = () => {
    const piece = pieceOf(item, variant);
    score = buildScore(piece);
    const here = write(item, variant);
    practise.setAttribute("href", `#/ban-nhac/${item.id}/${here}/${Object.keys(score.hands).length > 1 ? "RL" : Object.keys(score.hands)[0]}`);
    about.textContent = item.type === "piece" ? `Bài ${item.lesson.number} trong lộ trình, ${levelById(item.lesson.level).title}.` : aboutOf(item, variant);
    facts.textContent = `Giọng ${keyName(piece.key ?? "C")} · nhịp ${piece.time ?? "4/4"} · ${piece.tempo ?? 72} phách mỗi phút · ${score.measures.length} ô`;
    shift.hidden = !(easy.shift && !variant.original && song);
    if (!shift.hidden) shift.textContent = `Bản thu ở giọng ${keyName(song.key)}. Muốn đệm theo bản thu bằng giọng dễ này thì chỉnh Transpose trên đàn điện ${easy.shift > 0 ? "+" : "−"}${Math.abs(easy.shift)}. Lúc tập có chấm thì để Transpose về 0.`;
    drawn = 0;
    draw(widthNow());
    rewrite(`#/ban-nhac/${item.id}/${here}`);
  };
  const pick = (change) => {
    Object.assign(variant, change);
    show();
  };
  const options = item.type === "piece" ? null : h("div.sheet-options",
    choice("Mức", LEVEL_IDS.map((id, i) => [i + 1, levelById(id).title]), variant.level, (level) => pick({ level: Number(level) })),
    easy.shift !== 0 && choice("Giọng", [["", `Giọng dễ: ${easy.key}`], ["g", `Giọng gốc: ${item.data.key}`]], variant.original ? "g" : "", (key) => pick({ original: key === "g" })),
    song && choice("Độ dài", [["", "Mỗi đoạn một lần"], ["d", "Đủ cả bài"]], variant.whole ? "d" : "", (key) => pick({ whole: key === "d" })));
  const order = song && h("details.sheet-order", h("summary", "Thứ tự các đoạn"), h("ol", song.order.map((id) => {
    const times = song.sections[id].times ?? 1;
    return h("li", sectionName(id) + (times > 1 ? `, ${times} lần` : ""));
  })));
  const print = () => {
    draw(PAPER);
    window.print();
  };
  const credit = [item.credit, item.writers && !item.credit?.includes(item.writers) && `Sáng tác: ${item.writers}`, item.film && `Phim: ${item.film}`, item.year].filter(Boolean).join(" · ");
  root.replaceChildren(h("main.sheet-view",
    h("header.lesson-top", h("a.icon-button", { href: back, "aria-label": "Về danh sách bản nhạc" }, icon("back")),
      h("div", h("h1", item.title), item.also && h("p", item.also), credit && h("p", credit))),
    h("div.sheet-lead", about, song && h("p.sheet-note", `Đây là phần đệm theo vòng hợp âm, không có giai điệu của bài hát. Bạn hát, hoặc mở bản thu rồi chơi cùng.${song.loose ? " Bản thu có thể lặp một vài đoạn khác số lần ghi ở đây, nên cứ nghe theo bản thu." : ""}`)),
    options,
    h("div.row.sheet-actions", practise, h("button", { type: "button", onclick: print }, icon("print"), h("span", "In hoặc lưu PDF")),
      item.type === "piece" && SHEET_PAGES[item.id] && h("a.button", { href: `${SHEETS}#page=${SHEET_PAGES[item.id]}`, target: "_blank", rel: "noopener" }, `Trong tệp PDF, trang ${SHEET_PAGES[item.id]}`)),
    facts, shift, order, lines,
    h("p.sheet-foot", "Tập piano")));
  show();
  window.addEventListener("beforeprint", () => draw(PAPER), { signal: abort.signal });
  window.addEventListener("afterprint", () => draw(widthNow()), { signal: abort.signal });
  const observer = new ResizeObserver(() => draw(widthNow()));
  observer.observe(lines);
  return () => {
    abort.abort();
    observer.disconnect();
  };
}
