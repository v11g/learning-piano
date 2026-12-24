/** Điều hướng theo phần sau dấu # nên chạy được ở mọi thư mục con, không cần cấu hình máy chủ. */
import { DRILLS, drillPiece, lessonAfter, lessonById } from "./course/course.js";
import { pieceById } from "./course/pieces.js";
import { homeView } from "./view/home-view.js";
import { lessonView } from "./view/lesson-view.js";
import { listenView } from "./view/listen-view.js";
import { PracticeView } from "./view/practice-view.js";

const root = document.getElementById("app");
let dispose = null;

function route() {
  dispose?.();
  dispose = null;
  const [page, id, pieceId, hands] = location.hash.replace(/^#\/?/, "").split("/").map(decodeURIComponent);
  const lesson = page === "bai" ? lessonById(id) : null;
  if (lesson && pieceId && lesson.play.some(([p]) => p === pieceId)) dispose = practice(lesson, pieceId, hands);
  else if (lesson) dispose = lessonView(root, lesson);
  else if (page === "doc-not" && DRILLS.some((d) => d.id === id)) dispose = drill(DRILLS.find((d) => d.id === id));
  else if (page === "nghe") dispose = listenView(root);
  else dispose = homeView(root);
  const heading = root.querySelector("h1")?.textContent ?? "Tập piano";
  document.title = heading === "Tập piano" ? heading : `${heading} | Tập piano`;
  window.scrollTo(0, 0);
}

function practice(lesson, pieceId, hands) {
  // Gợi ý bước kế: tay tiếp theo của bài này, rồi mục kế trong bài học, rồi bài học sau
  const flat = lesson.play.flatMap(([p, list]) => list.map((k) => [p, k]));
  const at = flat.findIndex(([p, k]) => p === pieceId && k === hands);
  const after = flat[at + 1];
  const following = lessonAfter(lesson.id);
  const next = at >= 0 && after
    ? { href: `#/bai/${lesson.id}/${after[0]}/${after[1]}`, label: after[0] === pieceId ? (after[1] === "RL" ? "Ghép hai tay" : "Sang tay trái") : `Tiếp: ${pieceById(after[0]).title}` }
    : following ? { href: `#/bai/${following.id}`, label: `Bài sau: ${following.title}` } : null;
  const view = new PracticeView(root, { piece: pieceById(pieceId), hands, names: lesson.names || undefined, back: `#/bai/${lesson.id}`, next });
  return () => view.dispose();
}

function drill(definition) {
  let view;
  const start = () => {
    view?.dispose();
    view = new PracticeView(root, { piece: drillPiece(definition), drill: definition, back: "#/", next: { href: "#/", label: "Về lộ trình" }, again: start });
  };
  start();
  return () => view.dispose();
}

window.addEventListener("hashchange", route);
route();
