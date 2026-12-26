/** Trình duyệt giả cho kiểm thử: jsdom + canvas + đồng hồ âm thanh điều khiển được. */
import { readFileSync } from "node:fs";
import vm from "node:vm";
import canvas from "@napi-rs/canvas";
import { JSDOM } from "jsdom";

export function fakeBrowser({ width = 1200, height = 760 } = {}) {
  const dom = new JSDOM('<!doctype html><html lang="vi"><body><div id="app"></div></body></html>', { url: "http://localhost:8080/", pretendToBeVisual: false });
  const { window } = dom;
  const clock = { time: 1, frames: new Map(), id: 0 };
  const sounds = [];

  window.HTMLCanvasElement.prototype.getContext = function (type) {
    if (type !== "2d") return null;
    if (!this.surface || this.surface.width !== this.width || this.surface.height !== this.height) {
      this.surface = canvas.createCanvas(this.width, this.height);
    }
    return this.surface.getContext("2d");
  };
  Object.defineProperty(window.HTMLElement.prototype, "clientWidth", { get() { return width; }, configurable: true });
  Object.defineProperty(window.HTMLElement.prototype, "clientHeight", { get() { return this.className === "notation" ? height * 0.36 : height * 0.45; }, configurable: true });
  window.scrollTo = () => {};
  window.URL.createObjectURL ??= () => "blob:x";
  window.URL.revokeObjectURL ??= () => {};

  class FakeAudioContext {
    state = "running"; sampleRate = 48000; destination = {};
    get currentTime() { return clock.time; }
    resume() { return Promise.resolve(); }
    #param() { return { value: 0, setValueAtTime() {}, setTargetAtTime() {}, linearRampToValueAtTime() {} }; }
    createGain() { return { gain: this.#param(), connect: (x) => x }; }
    createOscillator() { return { frequency: this.#param(), connect: (x) => x, start: (at) => sounds.push({ kind: "click", at }), stop() {} }; }
    createBufferSource() { const rate = this.#param(); return { playbackRate: rate, connect: (x) => x, start: (at) => sounds.push({ kind: "note", at, rate: rate.value }), stop() {} }; }
    decodeAudioData() { return Promise.resolve({}); }
  }
  window.AudioContext = FakeAudioContext;
  const globals = {
    window, document: window.document, Node: window.Node, HTMLElement: window.HTMLElement, localStorage: window.localStorage, sessionStorage: window.sessionStorage, DOMParser: window.DOMParser, location: window.location,
    ResizeObserver: class { observe() {} disconnect() {} },
    requestAnimationFrame: (fn) => { clock.frames.set(++clock.id, fn); return clock.id; },
    cancelAnimationFrame: (id) => clock.frames.delete(id),
    performance: { now: () => clock.time * 1000 },
    fetch: async () => ({ arrayBuffer: async () => new ArrayBuffer(8) }),
    AbortController: window.AbortController, EventTarget: window.EventTarget, CustomEvent: window.CustomEvent, Event: window.Event,
  };
  for (const [name, value] of Object.entries(globals)) Object.defineProperty(globalThis, name, { value, configurable: true, writable: true });
  Object.defineProperty(globalThis, "navigator", { value: window.navigator, configurable: true });

  globalThis.self = globalThis;
  vm.runInThisContext(readFileSync(new URL("../vendor/vexflow-bravura.js", import.meta.url), "utf8")); // như thẻ <script>, gắn vào window.Vex
  globalThis.Vex = window.Vex;

  /** Cho thời gian trôi, vẽ lại mỗi 1/30 giây. */
  const run = (seconds, each) => {
    for (const end = clock.time + seconds; clock.time < end - 1e-9; ) {
      clock.time = Math.min(end, clock.time + 1 / 30);
      const frames = [...clock.frames.values()];
      clock.frames.clear();
      frames.forEach((fn) => fn(clock.time * 1000));
      each?.(clock.time);
    }
  };
  const settle = () => new Promise((resolve) => setTimeout(resolve, 0));
  return { dom, window, clock, sounds, run, settle };
}
