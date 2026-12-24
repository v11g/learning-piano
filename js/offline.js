/** Chạy khi không có mạng, báo bản mới và cài như ứng dụng. Phần giữ tệp nằm ở sw.js. */
import { settings } from "./store.js";

const CHECK_EVERY = 30 * 60 * 1000;

class Offline extends EventTarget {
  saved = null; // {version, files} khi đã giữ đủ tệp trong máy
  waiting = null; // bản mới đã tải xong, chờ người dùng cho thay
  prompt = null; // lời mời cài của Chrome, Edge
  #registration = null;
  #checked = 0;
  #reloading = false;

  get installed() {
    return navigator.standalone === true || window.matchMedia?.("(display-mode: standalone)").matches === true;
  }
  get android() {
    return /Android/.test(navigator.userAgent);
  }
  get apple() {
    return /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  }
  #changed() {
    this.dispatchEvent(new Event("change"));
  }

  async start() {
    window.addEventListener("beforeinstallprompt", (event) => {
      event.preventDefault();
      this.prompt = event; // trình duyệt chỉ mời khi máy chưa cài
      if (settings.installed) settings.installed = false;
      this.#changed();
    });
    window.addEventListener("appinstalled", () => {
      this.prompt = null;
      settings.installed = true;
      this.#changed();
    });
    const workers = navigator.serviceWorker;
    // Trên máy lập trình thì tệp đổi liên tục, giữ bản cũ chỉ gây nhầm. Thêm ?sw để thử.
    if (!workers || (["localhost", "127.0.0.1"].includes(location.hostname) && !location.search.includes("sw"))) return;
    const replacing = Boolean(workers.controller);
    workers.addEventListener("controllerchange", () => {
      if (this.#reloading) location.reload();
      else if (replacing) this.#changed(); // một thẻ khác đã cập nhật
      this.#ask();
    });
    try {
      this.#registration = await workers.register("sw.js", { updateViaCache: "none" });
    } catch (error) {
      console.warn("Không bật được chế độ không mạng.", error);
      return;
    }
    this.#checked = Date.now();
    const watch = (worker) => worker?.addEventListener("statechange", () => this.#look());
    this.#registration.addEventListener("updatefound", () => watch(this.#registration.installing));
    watch(this.#registration.installing);
    this.#look();
    this.#ask();
    document.addEventListener("visibilitychange", () => document.hidden || this.check());
  }

  /** Hỏi máy chủ xem có bản mới không, không quá một lần mỗi nửa giờ. */
  check() {
    if (!this.#registration || Date.now() - this.#checked < CHECK_EVERY) return;
    this.#checked = Date.now();
    this.#registration.update().catch(() => {}); // không có mạng
  }
  #look() {
    const waiting = navigator.serviceWorker.controller ? this.#registration.waiting : null;
    if (waiting === this.waiting) return;
    this.waiting = waiting;
    this.#changed();
  }
  /** Hỏi bản đang chạy đã giữ bao nhiêu tệp. */
  async #ask() {
    const { active } = await navigator.serviceWorker.ready;
    const channel = new MessageChannel();
    channel.port1.onmessage = ({ data }) => {
      this.saved = data;
      this.#changed();
    };
    active.postMessage("phien-ban", [channel.port2]);
  }

  update() {
    this.#reloading = true;
    this.waiting?.postMessage("cap-nhat");
  }
  async install() {
    const { prompt } = this;
    this.prompt = null;
    await prompt.prompt();
    const { outcome } = await prompt.userChoice;
    if (outcome === "accepted") navigator.storage?.persist?.().catch(() => {});
    this.#changed();
  }
}
export const offline = new Offline();
