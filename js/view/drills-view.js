/** Luyện tập: đọc nốt nhanh và nghe hợp âm, tập lúc nào cũng được, không theo thứ tự bài. */
import { DRILLS, EARS, lessonOfEar } from "../course/course.js";
import { isOpen } from "../course/path.js";
import { drillRecord, earRecord } from "../store.js";
import { h } from "./dom.js";

export function drillsView(root) {
  const list = (items) => h("ul.drills", items.map(([href, title, best]) => h("li", h("a", { href }, h("span", title), best ? h("small", best) : null))));
  root.replaceChildren(h("main.drills-page",
    h("header.page-top", h("h1", "Luyện tập")),
    h("div.cards",
      h("section.card", h("h2", "Đọc nốt"), h("p", "Nốt hiện ra trên khuông, bạn bấm ngay. Mỗi lượt khoảng một phút."),
        list(DRILLS.map((d) => [`#/doc-not/${d.id}`, d.title, drillRecord(d.id)?.best ? `Nhanh nhất ${drillRecord(d.id).best} giây` : ""]))),
      h("section.card", h("h2", "Nghe hợp âm"), h("p", "Trang chơi hợp âm, bạn đoán bằng nút hoặc bấm lại trên đàn."),
        list(EARS.filter((e) => isOpen(lessonOfEar(e.id))).map((e) => [`#/nghe-hop-am/${e.id}`, e.title, earRecord(e.id)?.best ? `Tốt nhất ${Math.round(earRecord(e.id).best * 100)}%` : ""]))))));
  return null;
}
