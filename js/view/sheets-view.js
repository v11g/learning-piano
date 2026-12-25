/** Kho bản nhạc, chia hai phần: nhạc mở rộng và nhạc trong bài học. Mọi bài đều mở, tìm theo tên, lọc theo kiểu chơi, cấp, nước, loại, năm. Bộ lọc nằm trong địa chỉ nên gửi được cho người khác. */
import { levelById } from "../course/course.js";
import { SHEETS } from "../course/sheet-pages.js";
import { COUNTRIES, LEVEL_IDS, PARTS, STYLES, YEARS, filterFor, kindsOf, partFor, search, variantFor } from "../library/catalog.js";
import { ACCEPT, isLasting, openOwn } from "../library/own.js";
import { pieceRecord } from "../store.js";
import { h, icon } from "./dom.js";

const SHORT = { "so-cap": "Sơ", "trung-cap": "Trung", "cao-cap": "Cao" };
const NAMES = ["tim", "cap", "nuoc", "loai", "nam", "kieu"];
const ABOUT = { "mo-rong": "Bài hát và tác phẩm ngoài bài học, mỗi bài có đủ ba mức.", "bai-hoc": "Bản nhạc và bài tập của lộ trình, theo thứ tự bài học." };

const best = (id) => Math.max(0, ...Object.values(pieceRecord(id)?.best ?? {}).map((b) => b.accuracy));

function row(item, filter) {
  const level = filter.cap ?? item.levels[0];
  const small = [item.lesson && `Bài ${item.lesson.number}`, item.also, item.credit, item.film && !item.credit?.includes(item.film) && `Phim: ${item.film}`, item.borrowed && `Giai điệu gốc của: ${item.borrowed}`, item.licence?.name].filter(Boolean).join(" · ");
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
    const fixed = list.filter((item) => item.lesson?.level === id).sort((a, b) => a.lesson.number - b.lesson.number);
    add(`${levelById(id).title}: bản nhạc`, fixed.filter((item) => item.credit));
    add(`${levelById(id).title}: bài tập và gam`, fixed.filter((item) => !item.credit));
  }
  return all;
}

/** @param {{query:URLSearchParams, rewrite:(hash:string)=>void}} options */
export function sheetsView(root, { query, rewrite }) {
  const asked = Object.fromEntries(["phan", ...NAMES].map((name) => [name, query.get(name) || undefined]));
  const part = partFor(asked);
  const filter = filterFor(part, asked);
  const lesson = part === "bai-hoc";
  const list = h("div.sheet-list");
  const count = h("p.sheet-count", { role: "status" });
  const reset = h("button.text", { type: "button", onclick: () => {
    for (const name of NAMES) filter[name] = undefined;
    field.value = "";
    for (const [select] of selects) select.value = "";
    update();
    field.focus();
  } }, "Xóa bộ lọc");
  const addressOf = (f) => {
    const text = new URLSearchParams([...(f.phan === "bai-hoc" ? [["phan", f.phan]] : []), ...NAMES.filter((name) => f[name]).map((name) => [name, f[name]])]).toString();
    return `#/ban-nhac${text ? `?${text}` : ""}`;
  };
  const tabs = PARTS.map(([id, name]) => {
    const number = h("small");
    return { id, name, number, link: h("a", { href: "#/ban-nhac", "aria-current": id === part ? "page" : null }, name, number) };
  });
  const update = () => {
    const found = search(filter);
    const on = NAMES.some((name) => filter[name]);
    count.textContent = on ? `${found.length} bài khớp` : `${found.length} bài, bài nào cũng mở sẵn`;
    reset.hidden = !on;
    let there = null;
    for (const tab of tabs) {
      const target = tab.id === part ? filter : filterFor(tab.id, filter);
      const matches = tab.id === part ? found.length : search(target).length;
      tab.link.setAttribute("href", addressOf(target));
      tab.number.textContent = `${matches} bài`;
      if (tab.id !== part && matches) there = { ...tab, matches, href: addressOf(target) };
    }
    for (const chip of chips) chip.setAttribute("aria-pressed", String(chip.value === (filter.kieu ?? "")));
    const picked = selects.filter(([select]) => select.value).length;
    more.textContent = `Lọc theo ${selects.map(([, label]) => label.toLowerCase()).join(", ")}${picked ? ` (${picked} đang chọn)` : ""}`;
    list.replaceChildren(...(found.length
      ? groups(found, filter).map(([title, items]) => h("section.sheet-group", h("h2", title, h("small", ` ${items.length}`)), h("ul.sheets", items.map((item) => row(item, filter)))))
      : [h("p.none", "Không có bài nào khớp. Thử tên ngắn hơn, hoặc bỏ bớt một ô lọc."), there && h("p", h("a", { href: there.href }, `Xem ${there.matches} bài khớp ở ${there.name}`))].filter(Boolean)));
    rewrite(addressOf(filter));
  };
  const field = h("input.search", { type: "search", placeholder: "Tìm tên bài, ca sĩ, tác giả, phim", "aria-label": "Tìm bản nhạc", value: filter.tim ?? "", enterkeyhint: "search", oninput: () => {
    filter.tim = field.value.trim() || undefined;
    update();
  } });
  const styles = STYLES[part];
  if (!styles.some(([id]) => id === filter.kieu)) filter.kieu = undefined;
  const chips = [["", "Tất cả"], ...styles].map(([id, text]) => h("button", { type: "button", value: id, onclick: () => {
    filter.kieu = id || undefined;
    update();
  } }, text));
  const pick = (name, label, any, options) => {
    if (!options.some(([id]) => id === filter[name])) filter[name] = undefined; // địa chỉ gõ sai thì bỏ qua
    const select = h("select", { onchange: () => {
      filter[name] = select.value || undefined;
      update();
    } }, h("option", { value: "" }, any), options.map(([id, text]) => h("option", { value: id, selected: filter[name] === id }, text)));
    return [select, label];
  };
  const selects = [
    pick("cap", "Cấp", "Mọi cấp", LEVEL_IDS.map((id) => [id, levelById(id).title])), ...(lesson ? [] : [pick("nuoc", "Nước", "Mọi nước", COUNTRIES)]),
    pick("loai", "Loại", "Mọi loại nhạc", kindsOf(part)), ...(lesson ? [] : [pick("nam", "Năm", "Mọi năm", YEARS)]),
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
    h("p", `Tệp MusicXML hoặc MIDI, chỉ nằm trên máy bạn.${isLasting() ? "" : " Trình duyệt đang không cho lưu, nên bản nhạc sẽ mất khi đóng trang."}`), answer);
  const filters = h("div.sheet-filters", selects.map(([select, label]) => h("label", h("span", label), select)));
  // Khung hẹp: các ô chọn nằm sau một nút, để bài đầu tiên hiện ngay trong màn hình.
  const more = h("button.more-filters", { type: "button", "aria-expanded": "false", onclick: () => more.setAttribute("aria-expanded", String(filters.classList.toggle("open"))) });
  if (selects.some(([select]) => select.value)) more.click();
  const book = h("p.sheet-book", h("a", { href: SHEETS, target: "_blank", rel: "noopener" }, "Bản nhạc của cả lộ trình trong một tệp PDF"));
  root.replaceChildren(h("main.sheets-page",
    h("header.page-top", h("h1", "Bản nhạc"), h("p", "Chọn bài nào cũng được, không cần qua cấp. Xem, in, hoặc tập có chấm từng nốt.")),
    h("nav.segments.two", { "aria-label": "Phần của kho bản nhạc" }, tabs.map((tab) => tab.link)),
    h("p.sheet-about", ABOUT[part]),
    lesson ? book : own,
    h("div.sheet-tools", field, h("div.chips", { role: "group", "aria-label": "Kiểu chơi" }, chips), more, filters),
    h("div.sheet-status", count, reset),
    list));
  update();
  return null;
}
