/** Kho bản nhạc: mọi bài đều mở, tìm theo tên và lọc theo cấp, nước, loại, năm. Bộ lọc nằm trong địa chỉ nên gửi được cho người khác. */
import { levelById } from "../course/course.js";
import { SHEETS } from "../course/sheet-pages.js";
import { COUNTRIES, KINDS, LEVEL_IDS, YEARS, countAll, search, variantFor } from "../library/catalog.js";
import { ACCEPT, isLasting, openOwn } from "../library/own.js";
import { pieceRecord } from "../store.js";
import { h, icon } from "./dom.js";

const SHORT = { "so-cap": "Sơ", "trung-cap": "Trung", "cao-cap": "Cao" };
const NAMES = ["tim", "cap", "nuoc", "loai", "nam"];

const best = (id) => Math.max(0, ...Object.values(pieceRecord(id)?.best ?? {}).map((b) => b.accuracy));

function row(item, filter) {
  const level = filter.cap ?? item.levels[0];
  const small = [item.also, item.credit, item.film && !item.credit?.includes(item.film) && `Phim: ${item.film}`, item.lesson && !item.credit && `Bài ${item.lesson.number}`].filter(Boolean).join(" · ");
  const pills = !filter.cap && item.levels.length > 1;
  const played = item.type === "own" ? best(`cua-ban/${item.id}`) : item.type === "piece" ? best(item.id) : Math.max(...[1, 2, 3].flatMap((n) => ["", "g", "d", "gd"].map((x) => best(`kho/${item.id}/${n}${x}`))));
  return h("li",
    h("a.sheet-play", { href: `#/ban-nhac/${item.id}/${variantFor(item, level)}` }, icon("music"), h("span", item.title, small && h("small", small))),
    played > 0 && h("span.sheet-best", { "aria-label": `Đã tập, đúng ${Math.round(played * 100)}%` }, `${Math.round(played * 100)}%`),
    pills && h("span.sheet-levels", item.levels.map((id) => h("a", { href: `#/ban-nhac/${item.id}/${variantFor(item, id)}`, "aria-label": `${item.title}, ${levelById(id).title}` }, SHORT[id]))));
}

/** Nhóm theo cấp. Bài có đủ ba cấp thì xếp theo nước, chọn cấp ngay trên dòng. */
function groups(list, filter) {
  const all = [];
  const add = (title, items) => items.length && all.push([title, items]);
  add("Của bạn", list.filter((item) => item.type === "own"));
  const several = list.filter((item) => item.levels.length > 1);
  for (const [id, name] of COUNTRIES) add(filter.cap ? `${levelById(filter.cap).title}: ${name}` : name, several.filter((item) => item.country === id));
  for (const id of LEVEL_IDS) {
    const fixed = list.filter((item) => item.levels.length === 1 && item.levels[0] === id);
    add(`${levelById(id).title}: bản nhạc trong lộ trình`, fixed.filter((item) => item.credit));
    add(`${levelById(id).title}: bài tập và gam`, fixed.filter((item) => !item.credit));
  }
  return all;
}

/** @param {{query:URLSearchParams, rewrite:(hash:string)=>void}} options */
export function sheetsView(root, { query, rewrite }) {
  const filter = Object.fromEntries(NAMES.map((name) => [name, query.get(name) || undefined]));
  const list = h("div.sheet-list");
  const count = h("p.sheet-count", { role: "status" });
  const reset = h("button.text", { type: "button", onclick: () => {
    for (const name of NAMES) filter[name] = undefined;
    field.value = "";
    for (const select of selects) select.value = "";
    update();
    field.focus();
  } }, "Xóa bộ lọc");
  const update = () => {
    const found = search(filter);
    const on = NAMES.some((name) => filter[name]);
    count.textContent = on ? `${found.length} bài khớp` : `${countAll()} bài, bài nào cũng mở sẵn`;
    reset.hidden = !on;
    list.replaceChildren(...(found.length
      ? groups(found, filter).map(([title, items]) => h("section.sheet-group", h("h2", title, h("small", ` ${items.length}`)), h("ul.sheets", items.map((item) => row(item, filter)))))
      : [h("p.none", "Không có bài nào khớp. Thử tên ngắn hơn, hoặc bỏ bớt một ô lọc.")]));
    const text = new URLSearchParams(NAMES.filter((name) => filter[name]).map((name) => [name, filter[name]])).toString();
    rewrite(`#/ban-nhac${text ? `?${text}` : ""}`);
  };
  const field = h("input.search", { type: "search", placeholder: "Tìm tên bài, ca sĩ, tác giả, phim", "aria-label": "Tìm bản nhạc", value: filter.tim ?? "", enterkeyhint: "search", oninput: () => {
    filter.tim = field.value.trim() || undefined;
    update();
  } });
  const pick = (name, label, any, options) => {
    if (!options.some(([id]) => id === filter[name])) filter[name] = undefined; // địa chỉ gõ sai thì bỏ qua
    const select = h("select", { onchange: () => {
      filter[name] = select.value || undefined;
      update();
    } }, h("option", { value: "" }, any), options.map(([id, text]) => h("option", { value: id, selected: filter[name] === id }, text)));
    return select;
  };
  const selects = [
    pick("cap", "Cấp", "Mọi cấp", LEVEL_IDS.map((id) => [id, levelById(id).title])), pick("nuoc", "Nước", "Mọi nước", COUNTRIES),
    pick("loai", "Loại", "Mọi loại nhạc", KINDS), pick("nam", "Năm", "Mọi năm", YEARS),
  ];
  const answer = h("p.own-answer", { role: "status" });
  const input = h("input", { type: "file", accept: ACCEPT, hidden: true, onchange: async () => {
    const [file] = input.files;
    input.value = "";
    if (!file) return;
    answer.className = "own-answer";
    answer.textContent = "Đang đọc tệp…";
    try {
      const { id, saved } = await openOwn(file);
      if (!saved) sessionStorage.setItem("ban-nhac-chua-luu", id);
      if (answer.isConnected) location.hash = `#/ban-nhac/${id}`;
    } catch (error) {
      answer.className = "own-answer bad";
      answer.textContent = error.message;
    }
  } });
  const own = h("div.own-open", h("button", { type: "button", onclick: () => input.click() }, icon("open"), h("span", "Mở bản nhạc của bạn")), input,
    h("p", `Tệp MusicXML hoặc MIDI. Tệp chỉ được đọc trong trình duyệt này, không gửi đi đâu.${isLasting() ? "" : " Trình duyệt đang không cho lưu, nên bản nhạc sẽ mất khi đóng trang."}`), answer);
  const labels = ["Cấp", "Nước", "Loại", "Năm"];
  root.replaceChildren(h("main.sheets-page",
    h("header.page-top", h("h1", "Bản nhạc"), h("p", "Chọn bài nào cũng được, không cần qua cấp. Xem, in, hoặc tập có chấm từng nốt.")),
    own,
    h("div.sheet-tools", field, h("div.sheet-filters", selects.map((select, i) => h("label", h("span", labels[i]), select)))),
    h("div.sheet-status", count, reset),
    list,
    h("p.sheet-book", h("a", { href: SHEETS, target: "_blank", rel: "noopener" }, "Bản nhạc của cả lộ trình trong một tệp PDF"))));
  update();
  return null;
}
