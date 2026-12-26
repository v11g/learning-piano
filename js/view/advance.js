/**
 * Tự sang bước kế: đạt thì đếm ngược vài giây rồi đi tiếp, tay không phải rời phím đàn.
 * Chạm màn hình, cuộn, nhấn Esc hoặc Tab, hay chuyển sang trang khác đều dừng đếm; nút vẫn còn đó để đi khi muốn.
 */
import { hub } from "../input/hub.js";
import { settings } from "../store.js";
import { h } from "./dom.js";

export const autoNext = () => settings.auto !== false;
export const STEP_WAIT = 5; // giây, giữa hai bước trong một bài
export const LESSON_WAIT = 20; // giây, để xem hình minh họa của bài mới
export const PLAIN_LESSON_WAIT = 8; // giây, bài không có hình minh họa

/**
 * @param {{next:{href:string,label:string}, seconds:number, go:(href:string)=>void, signal:AbortSignal, quiet?:number, onStop?:()=>void}} options
 *   quiet: còn đang đánh đàn thì chờ thêm ít nhất chừng này giây
 * @returns {{nodes:HTMLElement[], link:HTMLElement, stop:()=>void, running:()=>boolean}}
 */
export function advance({ next, seconds, go, signal, quiet = 3, onStop }) {
  const controller = new AbortController();
  const bar = h("i", { "aria-hidden": "true" });
  const number = h("b", { "aria-hidden": "true" }, String(seconds));
  const link = h("a.button.primary.go-next", { href: next.href, onclick: (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    leave();
  } }, bar, h("span", next.label), number);
  const stay = h("button", { type: "button", onclick: () => stop() }, "Ở lại");
  let left = seconds;
  let last = performance.now();
  let frame = requestAnimationFrame(tick);

  function tick(time) {
    left -= Math.min(0.25, Math.max(0, (time - last) / 1000)); // máy khựng một lúc thì không nhảy cóc
    last = time;
    if (left <= 0) return leave();
    number.textContent = String(Math.ceil(left));
    bar.style.transform = `scaleX(${Math.min(1, 1 - left / seconds).toFixed(3)})`;
    frame = requestAnimationFrame(tick);
  }
  function end() {
    cancelAnimationFrame(frame);
    controller.abort();
  }
  function leave() {
    end();
    go(next.href);
  }
  function stop() {
    if (controller.signal.aborted) return;
    end();
    bar.remove();
    number.remove();
    stay.hidden = true;
    onStop?.();
  }

  const on = { signal: controller.signal, capture: true };
  document.addEventListener("pointerdown", ({ target }) => link.contains(target) || stop(), on);
  document.addEventListener("wheel", stop, { ...on, passive: true });
  window.addEventListener("keydown", ({ key }) => (key === "Escape" || key === "Tab") && stop(), on);
  document.addEventListener("visibilitychange", () => document.hidden && stop(), on);
  hub.addEventListener("heard", () => (left = Math.min(seconds, Math.max(left, quiet))), { signal: controller.signal });
  signal.addEventListener("abort", end, { once: true });
  return { nodes: [link, stay], link, stop, running: () => !controller.signal.aborted };
}
