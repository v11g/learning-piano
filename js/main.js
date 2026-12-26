/** Điều hướng theo phần sau dấu # nên chạy được ở mọi thư mục con, không cần cấu hình máy chủ. */
import { DRILLS, EARS, drillPiece, lessonById, lessonOfEar, levelById } from "./course/course.js";
import { firstStep, isOpen, stepAfter, stepsOf, unlocked } from "./course/path.js";
import { pieceById } from "./course/pieces.js";
import { hub } from "./input/hub.js";
import { offline } from "./offline.js";
import { updateBar } from "./view/app-section.js";
import { branchView } from "./view/branch-view.js";
import { LESSON_WAIT, PLAIN_LESSON_WAIT, autoNext } from "./view/advance.js";
import { h } from "./view/dom.js";
import { drillsView } from "./view/drills-view.js";
import { earView } from "./view/ear-view.js";
import { leaveFullscreen } from "./view/focus.js";
import { homeView } from "./view/home-view.js";
import { lessonView } from "./view/lesson-view.js";
import { lockedView } from "./view/level-view.js";
import { theoryIndex, theoryTopic } from "./view/theory-view.js";
import { topicById } from "./theory/topics.js";
import { listenView } from "./view/listen-view.js";
import { pathView } from "./view/path-view.js";
import { placementView } from "./view/placement-view.js";
import { PracticeView } from "./view/practice-view.js";
import { settingsView } from "./view/settings-view.js";
import { Shell } from "./view/shell.js";
import { testView } from "./view/test-view.js";

const shell = new Shell(document.getElementById("app"));
const root = shell.page;
let dispose = null;
let shown = null; // địa chỉ đang hiện
let origin = null; // trang danh sách hoặc bài học đã mở màn hình tập, để nút quay lại về đúng chỗ
let moving = false; // đang tự sang bước kế, chưa tới nơi
let arrived = false; // màn hình đang hiện là do tự sang
const scrolls = new Map(); // chỗ đang cuộn ở mỗi trang danh sách

/** Phần sau dấu hỏi là bộ lọc của trang danh sách. */
const read = (hash) => {
  const [path, query = ""] = hash.replace(/^#\/?/, "").split("?");
  return Object.assign(path.split("/").map((part) => {
    try {
      return decodeURIComponent(part);
    } catch {
      return part;
    }
  }), { query: new URLSearchParams(query) });
};
/** Đổi địa chỉ theo lựa chọn trên trang mà không mở trang mới. */
const rewrite = (hash) => {
  if (hash === shown) return;
  window.history.replaceState(null, "", hash);
  shown = hash;
};

// Kho bản nhạc chỉ nạp khi cần, để lần mở đầu tiên của ứng dụng vẫn nhẹ
let library = null;
const loadLibrary = async () => {
  const [catalog, list, sheet, own] = await Promise.all([import("./library/catalog.js"), import("./view/sheets-view.js"), import("./view/sheet-view.js"), import("./library/own.js")]);
  await own.loadOwn();
  library = { ...catalog, ...list, ...sheet };
};

/** Mỗi địa chỉ thuộc một nơi trong thanh điều hướng, và vẽ bằng một màn hình. */
function screenOf(address) {
  const [page, id, pieceId, hands] = address;
  const lesson = page === "bai" ? lessonById(id) : null;
  if (lesson && !isOpen(lesson)) return { place: "bai-hoc", exact: false, draw: () => lockedView(root, lesson.level, lesson) };
  if (lesson && pieceId && lesson.play.some(([p]) => p === pieceId)) return { place: "bai-hoc", screen: "practice", lesson, task: true, draw: () => practice(lesson, pieceId, hands) };
  if (lesson) return { place: "bai-hoc", exact: false, lesson, draw: () => lessonPage(lesson) };
  const drillOf = page === "doc-not" && DRILLS.find((d) => d.id === id);
  if (drillOf) return { place: "luyen", screen: "practice", task: true, draw: () => drill(drillOf) };
  const ear = page === "nghe-hop-am" && EARS.find((e) => e.id === id);
  if (ear && !isOpen(lessonOfEar(ear.id))) return { place: "luyen", exact: false, draw: () => lockedView(root, lessonOfEar(ear.id).level, lessonOfEar(ear.id)) };
  if (ear) return { place: "luyen", screen: "focus", exact: false, task: true, draw: () => listening(ear) };
  if (page === "lo-trinh") return { place: "bai-hoc", list: true, draw: () => pathView(root, id, redraw) };
  if (page === "luyen") return { place: "luyen", list: true, draw: () => drillsView(root) };
  if (page === "nhac-ly") return topicById(id) ? { place: "nhac-ly", exact: false, draw: () => theoryTopic(root, topicById(id), advanceTo) } : { place: "nhac-ly", list: true, draw: () => theoryIndex(root) };
  if (page === "ban-nhac" && id && hands) return { place: "ban-nhac", screen: "practice", task: true, draw: () => withLibrary(() => sheetPractice(id, pieceId, hands)) };
  if (page === "ban-nhac" && id) return { place: "ban-nhac", exact: false, draw: () => withLibrary(() => sheetPage(id, pieceId)) };
  if (page === "ban-nhac") return { place: "ban-nhac", list: true, draw: () => withLibrary(() => library.sheetsView(root, { query: address.query, rewrite: remember })) };
  if (page === "cai-dat") return { place: "cai-dat", list: true, draw: () => settingsView(root, redraw) };
  if (page === "nghe") return { place: "cai-dat", exact: false, draw: () => listenView(root) };
  if (page === "chon-bai") return { place: "bai-hoc", screen: "focus", exact: false, draw: () => placementView(root) };
  if (page === "huong-di") return { place: "bai-hoc", exact: false, draw: () => branchView(root, id) };
  if (page === "kiem-tra" && levelById(id)) {
    if (!unlocked(id)) return { place: "bai-hoc", exact: false, draw: () => lockedView(root, id) };
    return { place: "bai-hoc", screen: "focus", exact: false, test: id, draw: () => testView(root, id) };
  }
  return { place: "trang-dau", list: true, home: true, draw: () => homeView(root) };
}

/** Vẽ ngay nếu kho đã nạp, không thì nạp rồi vẽ, trừ khi người dùng đã sang trang khác. */
function withLibrary(draw) {
  if (library) return draw();
  let gone = false;
  let inner = null;
  root.replaceChildren(h("main.sheets-page", h("p.none", { role: "status" }, "Đang mở kho bản nhạc…")));
  loadLibrary().then(() => {
    if (gone) return;
    inner = draw();
    named();
    if (scrolls.has(shown)) window.scrollTo(0, scrolls.get(shown));
  }, () => gone || root.replaceChildren(h("main.sheets-page", h("p.none", "Chưa tải được kho bản nhạc. Kiểm tra mạng rồi mở lại trang này."))));
  return () => {
    gone = true;
    inner?.();
  };
}
let listed = "#/ban-nhac"; // danh sách với bộ lọc đang chọn, để quay về đúng chỗ
const remember = (hash) => {
  listed = hash;
  rewrite(hash);
};
function sheetPage(id, text) {
  const item = library.itemById(id);
  if (!item) return library.sheetsView(root, { query: new URLSearchParams(), rewrite: remember });
  return library.sheetView(root, { item, text, back: listed, rewrite });
}
function sheetPractice(id, text, hands) {
  const item = library.itemById(id);
  if (!item) return sheetPage(id);
  const variant = library.read(item, text);
  const next = item.type !== "piece" && item.type !== "own" && variant.level < 3
    ? { href: `#/ban-nhac/${id}/${library.write(item, { ...variant, level: variant.level + 1 })}/${hands}`, label: `Lên mức ${variant.level + 1}` } : { href: listed, label: "Chọn bài khác" };
  const view = new PracticeView(root, { piece: library.pieceOf(item, variant), hands, back: origin ?? `#/ban-nhac/${id}/${text}`, next });
  return () => view.dispose();
}

/** Đi tiếp trong lộ trình, tự động hoặc bằng nút ở bảng kết quả. */
function advanceTo(href) {
  moving = true;
  location.hash = href;
}

function route() {
  arrived = moving;
  moving = false;
  const hash = location.hash || "#/";
  const before = shown && screenOf(read(shown));
  if (before?.list) scrolls.set(shown, window.scrollY);
  const now = screenOf(read(hash));
  if (!now.task) origin = null;
  else if (before && !before.task) origin = before.screen ? null : shown;
  const deeper = before && !before.list; // vừa từ trong ra: về đúng chỗ đang cuộn
  shown = hash;
  render(now);
  window.scrollTo(0, now.list && deeper ? scrolls.get(hash) ?? 0 : 0);
  if (now.place === "bai-hoc" && now.list && !(deeper && scrolls.has(hash))) root.querySelector(".keys .current")?.scrollIntoView?.({ block: "nearest" });
  if (before) shell.focusPage();
}
function render(now) {
  dispose?.();
  shell.update(now); // xếp khung trước, để màn hình đo đúng bề rộng
  if (now.screen !== "practice" && !(arrived && now.lesson)) leaveFullscreen(); // sang bài kế thì ở nguyên toàn màn hình
  dispose = now.draw();
  named(now.home);
  updateBar(Boolean(now.screen));
  offline.check();
}
const named = (home) => {
  const heading = home ? null : root.querySelector("h1")?.textContent;
  document.title = heading ? `${heading} | Tập piano` : "Tập piano";
};
/** Vẽ lại sau khi đổi nhánh hoặc nhập tiến độ, giữ nguyên chỗ đang cuộn. */
function redraw() {
  const { scrollY } = window;
  render(screenOf(read(shown)));
  window.scrollTo(0, scrollY);
}

/** Trang của một bài. Đang đi theo lộ trình thì chờ người học xem hình minh họa rồi vào bước đầu tiên. */
function lessonPage(lesson) {
  const first = firstStep(lesson);
  if (!arrived || !autoNext()) return lessonView(root, lesson, { next: { href: first.href, label: "Tập ngay" }, note: `Bước tiếp theo: ${first.title}.` });
  return lessonView(root, lesson, { next: { href: first.href, label: "Tập ngay" }, seconds: lesson.look.length ? LESSON_WAIT : PLAIN_LESSON_WAIT, go: advanceTo });
}

function practice(lesson, pieceId, hands) {
  const at = stepsOf(lesson).findIndex((s) => s.id === pieceId && s.hands === hands);
  const view = new PracticeView(root, {
    piece: pieceById(pieceId), hands, names: lesson.names || undefined, back: origin ?? `#/bai/${lesson.id}`,
    next: (good) => stepAfter(lesson, at, good), go: advanceTo,
  });
  return () => view.dispose();
}

function listening(ear) {
  const back = origin ?? "#/luyen";
  const lesson = lessonOfEar(ear.id);
  const at = stepsOf(lesson).findIndex((s) => s.id === ear.id && s.hands === null);
  // Mở từ mục Luyện tập thì chỉ là luyện thêm, không dẫn đi đâu
  const flow = arrived || back.startsWith("#/bai/") ? { next: () => stepAfter(lesson, at), go: advanceTo } : null;
  return earView(root, ear, Math.random, back, flow, arrived && autoNext());
}

function drill(definition) {
  let view;
  const back = origin ?? "#/luyen";
  const start = () => {
    view?.dispose();
    view = new PracticeView(root, { piece: drillPiece(definition), drill: definition, back, next: { href: "#/luyen", label: "Bài luyện khác" }, again: start });
  };
  start();
  return () => view.dispose();
}

// "Tập tiếp", "Bài sau" cũng là đi theo lộ trình: bài mở ra tự vào phần tập, như khi trang tự sang
document.addEventListener("click", (event) => {
  if (event.button || event.ctrlKey || event.metaKey || event.shiftKey || !event.target.closest?.("a.go-on")) return;
  moving = event.target.closest("a.go-on").getAttribute("href") !== location.hash;
});
window.addEventListener("hashchange", route);
route();
// Mở ứng dụng mà bản mới đã tải sẵn từ lần trước thì thay luôn, khi người dùng chưa làm gì
let touched = false;
for (const name of ["pointerdown", "keydown"]) window.addEventListener(name, () => (touched = true), { once: true, capture: true });
offline.addEventListener("change", () => {
  if (offline.waiting && !touched && performance.now() < 8000 && !screenOf(read(shown)).screen) offline.update();
});
offline.start();
hub.reconnectMidi();
