/** Trang đầu: tập tiếp ngay, bật tiếng đàn, xem mình đang ở đâu. */
import { DRILLS, EARS, lessonsOf } from "../course/course.js";
import { PARTS, currentLesson, lessonProgress, partOf, startLesson } from "../course/path.js";
import { pieceById } from "../course/pieces.js";
import { drillRecord, earRecord, pieceDone, settings } from "../store.js";
import { h, icon } from "./dom.js";
import { installCard } from "./install.js";
import { instrumentCard } from "./instrument.js";

const HANDS = { R: "Tay phải", L: "Tay trái", RL: "Hai tay" };

export function homeView(root) {
  const lesson = currentLesson();
  const { started } = lessonProgress(lesson);
  const fresh = !started && !startLesson() && PARTS.every((p) => lessonsOf(p.branch).every((l) => !lessonProgress(l).started));
  const input = instrumentCard();
  const ask = !settings.instrument; // lần đầu thì hỏi loại đàn trước, vì cách nối quyết định trang nghe đúng tới đâu
  const install = installCard();
  const items = lesson.play.map(([id, hands]) => {
    const next = hands.find((k) => !pieceDone(id, k));
    return h("li", h("a", { href: `#/bai/${lesson.id}/${id}/${next ?? hands.at(-1)}` },
      icon(next ? "play" : "check"), h("span", pieceById(id).title), h("small", next ? HANDS[next] : "Đã xong")));
  });
  const drill = DRILLS.find((d) => !drillRecord(d.id)?.best) ?? DRILLS[0];
  const ear = EARS.find((e) => !earRecord(e.id)?.best) ?? EARS[0];

  root.replaceChildren(h("main.home",
    install,
    ask && input,
    h("section.hero",
      h("div.hero-text",
        h("p", `Bài ${lesson.number}, ${lesson.branch ? `nhánh ${partOf(lesson).title}` : "nền tảng"}`),
        h("h1", lesson.title), h("p.goal", lesson.goal),
        h("a.button.continue", { href: `#/bai/${lesson.id}` }, icon("play"), h("span", fresh ? "Bắt đầu" : "Tập tiếp")),
        h("a.find-start", { href: "#/chon-bai" }, startLesson() ? "Chọn lại bài bắt đầu" : "Đã biết chơi một chút? Kiểm tra để chọn bài bắt đầu")),
      h("ol.hero-items", items)),
    h("div.cards",
      !ask && input,
      h("section.card", h("h2", "Lộ trình"), h("ul.progress", PARTS.map((part) => {
        const lessons = lessonsOf(part.branch);
        const done = lessons.filter((l) => lessonProgress(l).complete).length;
        return h("li", h("a", { href: `#/lo-trinh/${part.id}` }, h("span", part.title), h("small", `${done}/${lessons.length} bài`),
          h("i.bar", h("i", { style: `width:${(100 * done) / lessons.length}%` }))));
      }))),
      h("section.card", h("h2", "Luyện nhanh"), h("ul.drills",
        h("li", h("a", { href: `#/doc-not/${drill.id}` }, h("span", drill.title), h("small", "Đọc nốt, một phút"))),
        h("li", h("a", { href: `#/nghe-hop-am/${ear.id}` }, h("span", ear.title), h("small", "Nghe hợp âm"))))))));
  return () => {
    input.dispose();
    install.dispose();
  };
}
