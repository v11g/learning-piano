/** Trang đầu: tập tiếp ngay, bật tiếng đàn, xem mình đang ở đâu. */
import { DRILLS, EARS, LESSONS, lessonOfEar, levelById } from "../course/course.js";
import { LEVEL_TESTS } from "../course/level-tests.js";
import { currentLevel, isOpen, lessonProgress, lessonsOfPart, levelAfter, nextUp, partOf, partsOf, startLesson, testProgress } from "../course/path.js";
import { pieceById } from "../course/pieces.js";
import { drillRecord, earRecord, pieceDone, settings, testRecord } from "../store.js";
import { h, icon } from "./dom.js";
import { installCard } from "./install.js";
import { instrumentCard } from "./instrument.js";
import { levelHref } from "./level-view.js";

const HANDS = { R: "Tay phải", L: "Tay trái", RL: "Hai tay" };

function testRow(level) {
  const { done, total } = testProgress(level);
  return h("li", h("a", { href: `#/kiem-tra/${level}` }, h("span", "Bài kiểm tra cuối cấp"), h("small", `${done}/${total} phần`), h("i.bar", h("i", { style: `width:${(100 * done) / total}%` }))));
}

export function homeView(root) {
  const { lesson, test } = nextUp();
  const level = levelById(currentLevel());
  const above = levelAfter(level.id);
  const fresh = !startLesson() && LESSONS.every((l) => !lessonProgress(l).started);
  const input = instrumentCard();
  const ask = !settings.instrument; // lần đầu thì hỏi loại đàn trước, vì cách nối quyết định trang nghe đúng tới đâu
  const install = installCard();
  const record = testRecord(level.id);
  const items = test ? LEVEL_TESTS[test].map((part) => h("li", h("a", { href: `#/kiem-tra/${test}` }, icon(record[part.id] ? "check" : "play"), h("span", part.title), h("small", record[part.id] ? "Đạt" : "")))) : lesson.play.map(([id, hands]) => {
    const next = hands.find((k) => !pieceDone(id, k));
    return h("li", h("a", { href: `#/bai/${lesson.id}/${id}/${next ?? hands.at(-1)}` },
      icon(next ? "play" : "check"), h("span", pieceById(id).title), h("small", next ? HANDS[next] : "Đã xong")));
  });
  const drill = DRILLS.find((d) => !drillRecord(d.id)?.best) ?? DRILLS[0];
  const ear = EARS.find((e) => isOpen(lessonOfEar(e.id)) && !earRecord(e.id)?.best) ?? EARS[0];

  root.replaceChildren(h("main.home",
    install,
    ask && input,
    h("section.hero",
      h("div.hero-text",
        test ? [
          h("p", `Hết các bài trên đường đã chọn, ${level.title}`), h("h1", `Kiểm tra cuối ${level.title}`),
          h("p.goal", above ? `Đạt cả ${LEVEL_TESTS[test].length} phần thì mở ${above.title}. Thử lại bao nhiêu lần cũng được.` : `Đạt cả ${LEVEL_TESTS[test].length} phần là hoàn thành ${level.title}.`),
          h("a.button.continue", { href: `#/kiem-tra/${test}` }, icon("play"), h("span", "Làm bài kiểm tra")),
        ] : [
          h("p", `Bài ${lesson.number}, ${lesson.branch ? `nhánh ${partOf(lesson).title}` : partOf(lesson).title.toLowerCase()}${lesson.level === "so-cap" ? "" : `, ${level.title}`}`),
          h("h1", lesson.title), h("p.goal", lesson.goal),
          h("a.button.continue.go-on", { href: `#/bai/${lesson.id}` }, icon("play"), h("span", fresh ? "Bắt đầu" : "Tập tiếp")),
        ],
        level.id === "so-cap" && h("a.find-start", { href: "#/chon-bai" }, startLesson() ? "Chọn lại bài bắt đầu" : "Đã biết chơi một chút? Kiểm tra để chọn bài bắt đầu")),
      h("ol.hero-items", items)),
    h("div.cards",
      !ask && input,
      h("section.card", h("h2", `Lộ trình ${level.title}`), h("ul.progress", partsOf(level.id).map((part) => {
        const lessons = lessonsOfPart(part);
        const done = lessons.filter((l) => lessonProgress(l).complete).length;
        return h("li", h("a", { href: `#/lo-trinh/${part.id}` }, h("span", part.title), h("small", `${done}/${lessons.length} bài`),
          h("i.bar", h("i", { style: `width:${(100 * done) / lessons.length}%` }))));
      }), testRow(level.id), above && h("li", h("a.locked", { href: levelHref(above.id) }, h("span", icon("lock"), above.title), h("small", "Còn khóa"))))),
      h("section.card", h("h2", "Luyện nhanh"), h("ul.drills",
        h("li", h("a", { href: `#/doc-not/${drill.id}` }, h("span", drill.title), h("small", "Đọc nốt, một phút"))),
        h("li", h("a", { href: `#/nghe-hop-am/${ear.id}` }, h("span", ear.title), h("small", "Nghe hợp âm"))))))));
  return () => {
    input.dispose();
    install.dispose();
  };
}
