/** Nhạc lý: mục lục có hình nhỏ, và trang của từng chủ đề. Tra cứu tự do, không khóa theo cấp, không tính tiến độ. */
import { DRILLS, lessonById } from "../course/course.js";
import { isOpen } from "../course/path.js";
import { GROUPS, TOPICS, topicById } from "../theory/topics.js";
import { STEP_WAIT, advance, autoNext } from "./advance.js";
import { h, icon } from "./dom.js";
import { theoryVisual, thumb } from "./theory-visuals.js";
import { tryKeys } from "./try-keys.js";

const hrefOf = (topic) => `#/nhac-ly/${topic.id}`;

export function theoryIndex(root) {
  root.replaceChildren(h("main.theory-index",
    h("header.page-top", h("h1", "Nhạc lý"), h("p", "Mỗi chủ đề một ý, có hình, có tiếng và chỗ bấm thử.")),
    GROUPS.map((group) => h("section", h("h2", group.title),
      h("ul.topics", group.topics.map(({ id }) => {
        const topic = topicById(id);
        return h("li", h("a.topic", { href: hrefOf(topic) }, thumb(topic.thumb), h("span.topic-name", h("small", `${topic.number}`), topic.title)));
      }))))));
  return null;
}

export function theoryTopic(root, topic, go) {
  const visuals = topic.look.map(theoryVisual);
  const [before, after] = [TOPICS[topic.number - 2], TOPICS[topic.number]];
  let going = null; // hết câu hỏi thì tự mở chủ đề sau; làm lại từ đầu thì thôi
  const onDone = (signal) => {
    going = after && autoNext() ? advance({ next: { href: hrefOf(after), label: `Tiếp: ${after.title}` }, seconds: STEP_WAIT, go, signal }) : null;
    return going?.nodes ?? [];
  };
  const quiz = topic.ask.length ? tryKeys(topic.ask, { onDone, onAgain: () => going?.stop() }) : null;
  const links = [
    ...topic.lessons.map(lessonById).filter(isOpen).map((l) => [`#/bai/${l.id}`, `Bài ${l.number}: ${l.title}`]),
    ...topic.drills.map((id) => DRILLS.find((d) => d.id === id)).map((d) => [`#/doc-not/${d.id}`, `Đọc nốt nhanh: ${d.title}`]),
  ];
  root.replaceChildren(h("main.theory",
    h("header.lesson-top", h("a.icon-button", { href: "#/nhac-ly", "aria-label": "Về mục lục nhạc lý" }, icon("back")),
      h("div", h("p", `Nhạc lý ${topic.number}, ${topic.group.toLowerCase()}`), h("h1", topic.title), h("p.theory-idea", topic.idea))),
    h("div.visuals", visuals),
    topic.more ? h("p.theory-more", topic.more) : null,
    quiz,
    links.length ? h("section.theory-links", h("h2", "Tập tiếp trên đàn"), h("div.row", links.map(([href, label]) => h("a.button", { href }, label)))) : null,
    h("nav.theory-turn", { "aria-label": "Chủ đề khác" },
      before ? h("a", { href: hrefOf(before) }, h("small", "Trước"), before.title) : h("span"),
      after ? h("a.after", { href: hrefOf(after) }, h("small", "Tiếp theo"), after.title) : h("span"))));
  return () => {
    visuals.forEach((v) => v.dispose());
    quiz?.dispose();
  };
}
