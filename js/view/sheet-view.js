/** Trang của một bài trong kho: cả bản nhạc, chọn mức, giọng, bản gọn hay cả bài, rồi tập hoặc in. */
import { levelById } from "../course/course.js";
import { SHEETS, SHEET_PAGES } from "../course/sheet-pages.js";
import { sectionName } from "../library/accompany.js";
import { LEVEL_IDS, aboutOf, easyKey, itemById, pieceOf, read, write } from "../library/catalog.js";
import { changeOwn, removeOwn } from "../library/own.js";
import { buildScore } from "../practice/score.js";
import { choice, h, icon } from "./dom.js";
import { drawLines } from "./sheet-lines.js";

const PAPER = 1080; // bề rộng một hàng khi in, tính bằng đơn vị vẽ
const KEY_NAMES = { C: "Đô", D: "Rê", E: "Mi", F: "Fa", G: "Sol", A: "La", B: "Si" };
export const keyName = (key) => `${KEY_NAMES[key[0]]}${key.includes("#") ? " thăng" : key.slice(1).includes("b") ? " giáng" : ""} ${key.endsWith("m") ? "thứ" : "trưởng"}`;

/** Phần riêng của một tệp người dùng mở: trang đã đọc thế nào, chọn bè, đổi tên, bỏ khỏi danh sách. */
function ownPanel(item, { back, redraw }) {
  const { report, parts, part } = item.read;
  const status = h("p.own-answer", { role: "status" });
  const unsaved = sessionStorage.getItem("ban-nhac-chua-luu") === item.id;
  const name = h("input", { type: "text", value: item.title, maxlength: "120", "aria-label": "Tên bài" });
  const rename = h("form.own-rename", { onsubmit: async (event) => {
    event.preventDefault();
    const title = name.value.trim();
    if (!title) return name.focus();
    await changeOwn(item.id, { title });
    redraw();
  } }, name, h("button", "Lưu tên"));
  const select = parts.length > 1 && h("select", { onchange: async () => {
    try {
      await changeOwn(item.id, { part: select.value === "" ? null : Number(select.value) });
      redraw();
    } catch (error) {
      status.className = "own-answer bad";
      status.textContent = error.message;
    }
  } }, h("option", { value: "" }, "Trang tự chọn"), parts.map((text, i) => h("option", { value: i, selected: item.record.part === i && part === i }, `${i + 1}. ${text}`.slice(0, 60))));
  const ask = h("div.own-remove", { hidden: true }, h("p", "Bỏ bài này khỏi trình duyệt? Tệp gốc trong máy bạn vẫn còn."),
    h("button.danger", { type: "button", onclick: async () => {
      await removeOwn(item.id);
      location.hash = back;
    } }, "Bỏ bài này"), h("button.text", { type: "button", onclick: () => (ask.hidden = true) }, "Giữ lại"));
  return h("section.own-panel",
    h("p", unsaved ? "Trình duyệt hết chỗ hoặc không cho lưu, nên bài này mất khi đóng trang." : "Bài này chỉ nằm trong trình duyệt này. Xóa dữ liệu trình duyệt thì bài cũng mất, nên hãy giữ tệp gốc."),
    report.length > 0 && h("details", { open: true }, h("summary", "Trang đã đọc tệp thế nào"), h("ul", report.map((line) => h("li", line)))),
    select && h("label.own-part", h("span", "Bè"), select),
    h("details", h("summary", "Đổi tên hoặc bỏ bài"), rename, h("button", { type: "button", onclick: () => (ask.hidden = false) }, icon("trash"), h("span", "Bỏ bài này")), ask), status);
}

/** @param {{item:object, text:string, back:string, rewrite:(hash:string)=>void}} options */
export function sheetView(root, { item, text, back, rewrite }) {
  if (item.type === "own") {
    try {
      void item.read;
    } catch (error) {
      root.replaceChildren(h("main.sheet-view", h("p.none", error.message), h("p", h("a", { href: back }, "Về danh sách bản nhạc"))));
      return null;
    }
  }
  const variant = read(item, text);
  const song = item.type === "song" ? item.data : null;
  // Bài chỉ có một vòng hợp âm ngắn: bản gọn quá ngắn để chơi cùng, nên mở luôn cả bài
  if (song && !text) variant.whole = false;
  const easy = item.type === "piece" || item.type === "own" ? { shift: 0 } : easyKey(item.data.key);
  const lines = h("div.sheet-paper");
  const about = h("p.sheet-about");
  const facts = h("p.sheet-facts");
  const shift = h("p.sheet-note");
  const practise = h("a.button.primary", icon("play"), h("span", "Tập bài này"));
  const abort = new AbortController();
  let score;
  let drawn = 0;
  let again = null; // trang vẽ lại sau khi đổi tên hoặc đổi bè
  const widthNow = () => {
    const room = lines.clientWidth || 900;
    return room < 520 ? 410 : room < 860 ? 660 : 940; // màn hình thì nốt to hơn trên giấy một chút
  };
  const draw = (width) => {
    if (width === drawn) return;
    drawn = width;
    drawLines(lines, score, { width, most: width < 500 ? 470 : width });
  };
  const show = () => {
    const piece = pieceOf(item, variant);
    score = buildScore(piece);
    const here = write(item, variant);
    practise.setAttribute("href", `#/ban-nhac/${item.id}/${here}/${Object.keys(score.hands).length > 1 ? "RL" : Object.keys(score.hands)[0]}`);
    about.textContent = item.type === "own" ? "" : item.type === "piece" ? `Bài ${item.lesson.number} trong lộ trình, ${levelById(item.lesson.level).title}.` : aboutOf(item, variant);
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
  const options = item.type === "piece" || item.type === "own" ? null : h("div.sheet-options",
    choice("Mức", item.levels.map((id) => [LEVEL_IDS.indexOf(id) + 1, levelById(id).title]), variant.level, (level) => pick({ level: Number(level) })),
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
  const credit = [item.credit, item.writers && !item.credit?.includes(item.writers) && `Sáng tác: ${item.writers}`, item.film && `Phim: ${item.film}`, item.borrowed && `Giai điệu gốc của: ${item.borrowed}`, item.year].filter(Boolean).join(" · ");
  root.replaceChildren(h("main.sheet-view",
    h("header.lesson-top", h("a.icon-button", { href: back, "aria-label": "Về danh sách bản nhạc" }, icon("back")),
      h("div", h("h1", item.title), item.also && h("p", item.also), credit && h("p", credit))),
    h("div.sheet-lead", about, song && h("p.sheet-note", `Đây là phần đệm theo vòng hợp âm, không có giai điệu của bài hát. Bạn hát, hoặc mở bản thu rồi chơi cùng.${song.loose ? " Bản thu có thể lặp một vài đoạn khác số lần ghi ở đây, nên cứ nghe theo bản thu." : ""}`)),
    item.type === "tune" && item.borrowed && h("p.sheet-note", "Nốt ở đây là của tác phẩm gốc, không phải của bài hát đã mượn giai điệu này."),
    item.licence && h("p.sheet-note.sheet-licence", `“${item.title}” của ${item.licence.by}, `, h("a", { href: item.licence.page, target: "_blank", rel: "noopener" }, "chính tác giả cho dùng"), " theo giấy phép ", h("a", { href: item.licence.url, target: "_blank", rel: "license noopener" }, item.licence.name), ". Ứng dụng đã soạn lại: rút gọn giai điệu và hợp âm, thêm phần tay trái và các mức."),
    item.type === "own" && ownPanel(item, { back, redraw: () => {
      leave();
      again = sheetView(root, { item: itemById(item.id), text, back, rewrite });
    } }),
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
  function leave() {
    abort.abort();
    observer.disconnect();
  }
  return () => (again ? again() : leave());
}
