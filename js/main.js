/** Điều hướng theo phần sau dấu # nên chạy được ở mọi thư mục con, không cần cấu hình máy chủ. */
import { DRILLS, EARS, drillPiece, lessonById } from "./course/course.js";
import { nextStep } from "./course/path.js";
import { pieceById } from "./course/pieces.js";
import { offline } from "./offline.js";
import { updateBar } from "./view/app-section.js";
import { branchView } from "./view/branch-view.js";
import { earView } from "./view/ear-view.js";
import { homeView } from "./view/home-view.js";
import { lessonView } from "./view/lesson-view.js";
import { listenView } from "./view/listen-view.js";
import { placementView } from "./view/placement-view.js";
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
  else if (page === "nghe-hop-am" && EARS.some((e) => e.id === id)) dispose = earView(root, EARS.find((e) => e.id === id));
  else if (page === "nghe") dispose = listenView(root);
  else if (page === "chon-bai") dispose = placementView(root);
  else if (page === "huong-di") dispose = branchView(root);
  else dispose = homeView(root, redrawHome);
  const heading = root.querySelector("h1")?.textContent ?? "Tập piano";
  document.title = heading === "Tập piano" ? heading : `${heading} | Tập piano`;
  updateBar(Boolean(root.querySelector(".practice, .check")));
  offline.check();
  window.scrollTo(0, 0);
}
/** Vẽ lại trang đầu sau khi đổi nhánh hoặc nhập tiến độ, giữ nguyên chỗ đang cuộn. */
function redrawHome() {
  const { scrollY } = window;
  route();
  window.scrollTo(0, scrollY);
}

function practice(lesson, pieceId, hands) {
  // Gợi ý bước kế: tay tiếp theo của bài này, rồi mục kế trong bài học, rồi bài học sau
  const flat = lesson.play.flatMap(([p, list]) => list.map((k) => [p, k]));
  const at = flat.findIndex(([p, k]) => p === pieceId && k === hands);
  const after = flat[at + 1];
  const next = at >= 0 && after
    ? { href: `#/bai/${lesson.id}/${after[0]}/${after[1]}`, label: after[0] === pieceId ? (after[1] === "RL" ? "Ghép hai tay" : "Sang tay trái") : `Tiếp: ${pieceById(after[0]).title}` }
    : lesson.ears.length ? { href: `#/nghe-hop-am/${lesson.ears[0]}`, label: "Sang phần luyện nghe" } : nextStep(lesson);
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
offline.start();
