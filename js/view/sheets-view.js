/** Bản nhạc: tệp PDF để in và danh sách mọi mục tập, tìm được theo tên. */
import { levelById } from "../course/course.js";
import { PARTS, isOpen, lessonsOfPart } from "../course/path.js";
import { pieceById } from "../course/pieces.js";
import { SHEETS, SHEET_PAGES } from "../course/sheet-pages.js";
import { h, icon } from "./dom.js";

const plain = (text) => text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replaceAll("đ", "d");

export function sheetsView(root) {
  const seen = new Set();
  const groups = PARTS.map((part) => {
    const rows = lessonsOfPart(part).flatMap((lesson) => lesson.play.filter(([id]) => !seen.has(id) && seen.add(id)).map(([id, hands]) => {
      const piece = pieceById(id);
      const name = h("span", piece.title, h("small", `Bài ${lesson.number}${piece.source ? `, ${piece.source}` : ""}`));
      const row = h("li",
        isOpen(lesson) ? h("a.sheet-play", { href: `#/bai/${lesson.id}/${id}/${hands.at(-1)}` }, icon("play"), name) : h("div.sheet-play.locked", icon("lock"), name),
        SHEET_PAGES[id] ? h("a.sheet-page", { href: `${SHEETS}#page=${SHEET_PAGES[id]}`, target: "_blank", rel: "noopener", "aria-label": `${piece.title}, bản in trang ${SHEET_PAGES[id]}` }, `Trang ${SHEET_PAGES[id]}`) : "");
      row.key = plain(`${piece.title} ${piece.source ?? ""} ${lesson.title} bai ${lesson.number}`);
      return row;
    }));
    return { rows, node: h("section.sheet-group", h("h2", part.level === "so-cap" ? part.title : `${levelById(part.level).title}: ${part.title[0].toLowerCase()}${part.title.slice(1)}`), h("ul.sheets", rows)) };
  });
  const none = h("p.none", { hidden: true, role: "status" }, "Không có bản nào khớp. Thử tên ngắn hơn.");
  const search = h("input.search", { type: "search", placeholder: "Tìm tên bản nhạc, tác giả", "aria-label": "Tìm bản nhạc", oninput: () => {
    const words = plain(search.value).split(/\s+/).filter(Boolean);
    for (const { rows, node } of groups) {
      for (const row of rows) row.hidden = !words.every((w) => row.key.includes(w));
      node.hidden = rows.every((row) => row.hidden);
    }
    none.hidden = groups.some(({ node }) => !node.hidden);
  } });
  root.replaceChildren(h("main.sheets-page",
    h("header.page-top", h("h1", "Bản nhạc"), h("p", `${seen.size} bản trong một tệp PDF khổ A4, đủ hai tay và số ngón.`)),
    h("div.sheet-tools", h("a.button.primary", { href: SHEETS, download: "Bản nhạc tập piano.pdf" }, icon("download"), h("span", "Tải PDF")),
      h("a.button", { href: SHEETS, target: "_blank", rel: "noopener" }, "Mở để in"), search),
    groups.map((g) => g.node), none));
  return null;
}
