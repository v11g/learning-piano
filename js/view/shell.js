/**
 * Khung của ứng dụng: sáu nơi chính và lộ trình. Cùng một khối điều hướng, ba cách bày:
 * - full: thanh bên trên máy tính, có cả lộ trình; thu gọn được
 * - rail: dải hẹp bên trái cho máy tính bảng, điện thoại nằm ngang và khi đã thu gọn
 * - tabs: hàng phím ở cạnh dưới cho điện thoại cầm dọc
 * Màn hình tập không có điều hướng (none), chỉ có nút quay lại.
 */
import { LEVELS, levelById } from "../course/course.js";
import { chosenBranch, currentLevel, lessonProgress, lessonsOfPart, nextUp, partOf, partsOf, passed, skipped, testProgress, unlocked } from "../course/path.js";
import { offline } from "../offline.js";
import { settings } from "../store.js";
import { h, icon } from "./dom.js";
import { installNow, wantsInstall } from "./install.js";
import { levelHref } from "./level-view.js";

export const PLACES = [
  { id: "trang-dau", href: "#/", title: "Trang đầu", icon: "home" },
  { id: "bai-hoc", href: "#/lo-trinh", title: "Bài học", icon: "path" },
  { id: "nhac-ly", href: "#/nhac-ly", title: "Nhạc lý", icon: "book" },
  { id: "luyen", href: "#/luyen", title: "Luyện tập", icon: "drill" },
  { id: "ban-nhac", href: "#/ban-nhac", title: "Bản nhạc", icon: "music" },
  { id: "cai-dat", href: "#/cai-dat", title: "Cài đặt", icon: "settings" },
];
const SHORT = 500; // điện thoại nằm ngang thấp hơn mức này

export function navStyle({ width, height, screen, folded }) {
  const short = height <= SHORT && width > height;
  if (screen === "practice") return "none";
  if (screen === "focus" && (short || width < 700)) return "none";
  if (short) return "rail";
  if (width < 700) return "tabs";
  return width < 1100 || folded ? "rail" : "full";
}

export class Shell {
  #open = new Map(); // nhóm bài nào đang mở trong thanh bên
  #now = { place: "trang-dau", screen: "", lesson: null, exact: true };

  constructor(app) {
    this.app = app;
    this.page = h("div.page");
    this.links = PLACES.map((p) => h("a.place", { href: p.href }, icon(p.icon), h("span", p.title)));
    this.fold = h("button.side-fold", { type: "button", onclick: () => {
      settings.sidebar = settings.sidebar === "gon" ? "rong" : "gon";
      this.#arrange();
    } }, icon("side"));
    this.resume = h("a.side-resume.go-on", { href: "#/" });
    this.install = h("button.side-install", { type: "button", hidden: true, onclick: () => installNow() }, icon("install"), h("span", "Cài ứng dụng"));
    this.tree = h("div.side-tree");
    this.nav = h("nav.side", { "aria-label": "Điều hướng chính" },
      h("div.side-top", h("a.side-brand", { href: "#/", "aria-label": "Tập piano, về trang đầu" }, h("img", { src: "assets/icon.svg", alt: "", width: 32, height: 32 }), h("span", "Tập piano")), this.fold),
      this.resume, h("ul.places", this.links.map((a) => h("li", a))), this.tree, this.install);
    const skip = h("a.skip", { href: "#noi-dung", onclick: (event) => {
      event.preventDefault();
      this.focusPage();
    } }, "Tới nội dung");
    app.replaceChildren(skip, this.nav, this.page);
    window.addEventListener("resize", () => this.#arrange());
    offline.addEventListener("change", () => this.#showInstall());
  }

  /** @param {{place:string, screen?:""|"focus"|"practice", lesson?:object|null, exact?:boolean}} now */
  update(now) {
    this.#now = { screen: "", lesson: null, exact: true, ...now };
    PLACES.forEach((p, i) => {
      if (p.id === now.place) this.links[i].setAttribute("aria-current", this.#now.exact ? "page" : "true");
      else this.links[i].removeAttribute("aria-current");
    });
    const { lesson: next, test } = nextUp();
    this.resume.href = test ? `#/kiem-tra/${test}` : `#/bai/${next.id}`;
    this.resume.replaceChildren(h("small", "Tập tiếp"), h("strong", test ? `Kiểm tra cuối ${levelById(test).title}` : `Bài ${next.number}: ${next.title}`));
    this.resume.hidden = now.place === "trang-dau" || (test ? now.test === test : next.id === this.#now.lesson?.id);
    this.#arrange(); // trước khi vẽ lộ trình, để biết khung nhìn cao bao nhiêu mà cuộn tới bài đang mở
    this.#drawTree(next);
    this.#showInstall();
  }
  focusPage() {
    const main = this.page.querySelector("main");
    main?.setAttribute("tabindex", "-1");
    main?.focus({ preventScroll: true });
  }

  #showInstall() {
    this.install.hidden = !offline.prompt || !wantsInstall();
  }
  #arrange() {
    const folded = settings.sidebar === "gon";
    const style = navStyle({ width: window.innerWidth, height: window.innerHeight, screen: this.#now.screen, folded });
    this.app.dataset.nav = style;
    document.body.dataset.nav = style;
    this.fold.hidden = window.innerWidth < 1100 || window.innerHeight <= SHORT;
    this.fold.setAttribute("aria-expanded", String(style === "full"));
    this.fold.setAttribute("aria-label", style === "full" ? "Thu gọn thanh bên" : "Mở rộng thanh bên");
    this.fold.title = this.fold.getAttribute("aria-label");
  }

  #drawTree(next) {
    const { lesson, test } = this.#now;
    const shown = lesson ?? next;
    const at = this.tree.scrollTop;
    const group = (part) => {
      const lessons = lessonsOfPart(part);
      const states = lessons.map(lessonProgress);
      const details = h("details", { open: (lesson && part === partOf(lesson)) || (this.#open.get(part.id) ?? (shown && part === partOf(shown))) },
        h("summary", h("span", part.title), part.branch && part.branch === chosenBranch()?.id ? h("small", "đang theo") : "", h("small.count", `${states.filter((s) => s.complete).length}/${lessons.length}`)),
        h("ol.side-keys", lessons.map((l, i) => {
          const state = states[i];
          const known = !state.complete && !state.started && l !== next && skipped(l);
          return h(`li${state.complete ? ".complete" : ""}${known ? ".known" : ""}${l === next ? ".next" : ""}`,
            h("a", { href: `#/bai/${l.id}`, "aria-current": l === lesson ? "page" : null },
              h("b", String(l.number)), h("span", l.title),
              state.complete ? [icon("check"), h("span.sr", "Đã xong")] : state.started ? h("small", `${state.done}/${state.total}`) : null));
        })));
      details.firstChild.addEventListener("click", () => this.#open.set(part.id, !details.open)); // chỉ nhớ nhóm người dùng tự mở, tự đóng
      return details;
    };
    const active = lesson?.level ?? test ?? currentLevel();
    this.tree.replaceChildren(...LEVELS.flatMap(({ id, title }) => {
      if (!unlocked(id)) return h("a.side-level.locked", { href: levelHref(id) }, icon("lock"), h("span", title), h("small", "còn khóa"));
      const { done, total } = testProgress(id);
      const all = h("details.side-group", { open: this.#open.get(id) ?? id === active },
        h("summary.side-level", h("span", title), h("small", passed(id) ? "đã qua" : "")),
        partsOf(id).map(group),
        h("a.side-test", { href: `#/kiem-tra/${id}`, "aria-current": test === id ? "page" : null }, icon(passed(id) ? "check" : "medal"), h("span", "Kiểm tra cuối cấp"), h("small", `${done}/${total}`)));
      all.firstChild.addEventListener("click", () => this.#open.set(id, !all.open));
      return all;
    }));
    this.tree.scrollTop = at;
    // Bài đang mở nằm ngoài khung nhìn của thanh bên thì kéo vào
    const mark = this.tree.querySelector("[aria-current]") ?? this.tree.querySelector(".next a");
    if (mark && this.tree.clientHeight) {
      const top = mark.getBoundingClientRect().top - this.tree.getBoundingClientRect().top; // tính từ mép trên khung nhìn
      if (top < 44 || top > this.tree.clientHeight - 60) this.tree.scrollTop += top - this.tree.clientHeight / 3;
    }
  }
}
