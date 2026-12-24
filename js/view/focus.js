/**
 * Chế độ tập trung: khi đang chơi, tiêu đề và các nút mờ đi, chỉ còn khuông nhạc và phím.
 * Khi hiện lại, các thanh nằm đè lên trên, nên khuông nhạc không xê dịch giữa bài.
 */
import { settings } from "../store.js";

const REST = 3; // giây không chạm gì, rồi nốt đúng kế tiếp mới ẩn nút lại
const SHAKE = 24; // chuột đi quá chừng này điểm trong một nhịp ngắn mới tính là người dùng muốn xem nút
const seconds = () => performance.now() / 1000;

export const focusWanted = () => settings.focus !== false;

// ---------- toàn màn hình ----------

const page = () => document.documentElement;
const fullElement = () => document.fullscreenElement ?? document.webkitFullscreenElement ?? null;
/** iPhone không cho trang web chiếm toàn màn hình; cài thành ứng dụng thì có sẵn. */
export const canFullscreen = () => Boolean((page().requestFullscreen && document.fullscreenEnabled !== false) || page().webkitRequestFullscreen);
/** Chỉ gọi ngay trong một lần bấm. Bị từ chối thì thôi, vẫn chơi bình thường. */
export function enterFullscreen() {
  if (!focusWanted() || !canFullscreen() || fullElement()) return;
  try {
    const asked = page().requestFullscreen ? page().requestFullscreen({ navigationUI: "hide" }) : page().webkitRequestFullscreen();
    asked?.catch?.(() => {});
  } catch {
    /* trình duyệt cũ */
  }
}
export function leaveFullscreen() {
  if (!fullElement()) return;
  (document.exitFullscreen ?? document.webkitExitFullscreen).call(document)?.catch?.(() => {});
}

// ---------- giữ màn hình sáng ----------

/** Máy không tự tắt màn hình cho tới khi `signal` dừng. Hệ thống nhả khóa mỗi khi trang bị che, nên xin lại lúc quay về. */
export function keepAwake(signal) {
  if (!navigator.wakeLock) return;
  let lock = null;
  let asking = false;
  const ask = async () => {
    if (asking || document.hidden || signal.aborted || (lock && !lock.released)) return;
    asking = true;
    try {
      lock = await navigator.wakeLock.request("screen");
      if (signal.aborted) lock.release().catch(() => {});
    } catch {
      /* pin yếu hoặc trình duyệt không cho */
    }
    asking = false;
  };
  document.addEventListener("visibilitychange", ask, { signal });
  signal.addEventListener("abort", () => lock?.release().catch(() => {}), { once: true });
  ask();
}

// ---------- ẩn và hiện nút ----------

export class FocusMode {
  /**
   * @param {HTMLElement} root phần tử nhận lớp "focused" (đang chơi) và "bare" (nút đang ẩn)
   * @param {{bars:()=>HTMLElement[], busy?:()=>boolean, signal:AbortSignal}} options
   *   bars: những phần được ẩn; busy: đang mở bảng lựa chọn thì đừng ẩn
   */
  constructor(root, { bars, busy = () => false, signal }) {
    this.root = root;
    this.bars = bars;
    this.busy = busy;
    this.active = false;
    this.bare = false;
    this.held = false; // mất micro: giữ nút hiện cho tới khi nghe lại được
    this.byKeyboard = false;
    this.touched = -Infinity;
    this.keyed = -Infinity; // lần cuối bấm phím đàn trên màn hình
    this.#listen(signal);
  }

  /** Vừa đánh đúng một nốt. */
  played() {
    if (!focusWanted() || this.held || this.busy()) return;
    if (this.byKeyboard && this.bars().some((bar) => bar.contains(document.activeElement))) return;
    if (!this.active) this.enter();
    else if (!this.bare && seconds() - this.touched > REST) this.#hide();
  }
  enter() {
    if (!focusWanted() || this.held) return;
    this.active = true;
    this.root.classList.add("focused");
    this.#hide();
  }
  /** Hết bài hoặc dừng: trả lại bố cục đủ nút. */
  leave() {
    this.active = false;
    this.root.classList.remove("focused");
    this.#show();
  }
  /** Hiện nút, giữ nguyên chỗ đang chơi. */
  peek() {
    this.touched = seconds();
    this.#show();
  }
  /** Người dùng vừa bấm Bắt đầu: nốt đúng đầu tiên được ẩn nút ngay. */
  ready() {
    this.touched = -Infinity;
    this.byKeyboard = false;
  }
  hold(on) {
    this.held = on;
    if (on) this.peek();
  }

  #hide() {
    this.bare = true;
    this.root.classList.add("bare");
    // Người chơi bằng chuột trên phím màn hình vẫn cần thấy con trỏ
    this.root.classList.toggle("no-pointer", seconds() - this.keyed > 10);
    this.sync();
  }
  #show() {
    if (!this.bare) return;
    this.bare = false;
    this.root.classList.remove("bare", "no-pointer");
    this.sync();
  }
  /** Phần đang ẩn không nhận chạm, không nhận phím Tab, trình đọc màn hình cũng bỏ qua. */
  sync() {
    const hidden = this.bare ? this.bars() : [];
    if (hidden.some((bar) => bar.contains(document.activeElement))) {
      this.root.tabIndex = -1;
      this.root.focus({ preventScroll: true });
    }
    for (const bar of this.known ?? []) if (!hidden.includes(bar)) bar.removeAttribute("inert");
    for (const bar of hidden) bar.setAttribute("inert", "");
    this.known = hidden;
  }

  #listen(signal) {
    const { root } = this;
    let onKey = false;
    let swallow = false;
    let from = null;
    root.addEventListener("pointerdown", () => {
      onKey = false;
      swallow = false;
      this.byKeyboard = false;
    }, { signal, capture: true });
    // Phím đàn trên màn hình báo trước khi sự kiện nổi lên tới đây
    this.screenKey = () => {
      onKey = true;
      this.keyed = seconds();
      root.classList.remove("no-pointer");
    };
    root.addEventListener("pointerdown", () => {
      if (onKey) return;
      if (this.bare) swallow = true; // lần chạm này chỉ để gọi nút ra
      if (this.active) this.peek();
    }, { signal });
    root.addEventListener("click", (event) => {
      if (event.detail === 0 || !swallow) return;
      swallow = false;
      event.preventDefault();
      event.stopPropagation();
    }, { signal, capture: true });
    // Tọa độ theo màn hình, vì vào toàn màn hình thì trang dời chỗ dưới con trỏ đứng yên
    root.addEventListener("pointermove", (event) => {
      if (!this.active || event.pointerType !== "mouse") return;
      const at = seconds();
      if (at - this.keyed < 5 && event.target.closest?.("canvas, .flat-keyboard")) return;
      if (!from || at - from.last > 0.25) from = { x: event.screenX, y: event.screenY };
      from.last = at;
      if (Math.hypot(event.screenX - from.x, event.screenY - from.y) > SHAKE) {
        from = null;
        this.peek();
      }
    }, { signal });
    window.addEventListener("keydown", (event) => {
      if (event.key === "Tab") this.byKeyboard = true;
      if (this.active && (event.key === "Escape" || event.key === "Tab")) this.peek();
    }, { signal, capture: true });
    // Trong toàn màn hình, trình duyệt giữ phím Esc cho riêng nó và chỉ báo là đã thoát
    for (const name of ["fullscreenchange", "webkitfullscreenchange"]) {
      document.addEventListener(name, () => !fullElement() && this.active && this.peek(), { signal });
    }
  }
}
