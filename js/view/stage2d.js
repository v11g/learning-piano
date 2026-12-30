/** Bàn phím 2D cho máy không chạy được WebGL. Cùng các hàm công khai với Stage3D. */
import { QUARTER } from "../practice/score.js";
import { keyboardLayout } from "./keyboard-layout.js";

export const COLORS = { R: "#3b82f6", L: "#f08431", hit: "#2fbf7a", wrong: "#f0476f", missed: "#5d6070" };

export class Stage2D {
  constructor(canvas, { onKey } = {}) {
    this.canvas = canvas;
    this.g = canvas.getContext("2d");
    this.flashes = [];
    this.notes = [];
    if (onKey) {
      canvas.addEventListener("pointerdown", (event) => {
        const midi = this.pick(event);
        if (midi !== null) onKey(midi);
      });
    }
  }

  setScore(score, steps, range) {
    this.score = score;
    this.layout = keyboardLayout(...range);
    this.notes = steps.flatMap((step) => step.notes.map((note) => ({ note, start: step.start, step: step.index, state: null })));
    this.update({ tick: 0, targets: new Map(), delta: 0 });
  }
  setHandsVisible() {}

  resize() {
    const ratio = Math.min(2, window.devicePixelRatio || 1);
    const { clientWidth: w, clientHeight: h } = this.canvas;
    if (!w || !h) return;
    this.canvas.width = w * ratio;
    this.canvas.height = h * ratio;
    this.g.setTransform(ratio, 0, 0, ratio, 0, 0);
  }

  flash(midi, kind, text = "") {
    this.flashes = this.flashes.filter((f) => f.midi !== midi);
    this.flashes.push({ midi, kind, text, life: 1 });
  }
  markNote(step, midi, state) {
    for (const item of this.notes) if (item.step === step && item.note.midi === midi) item.state = state;
  }
  clearMarks() {
    for (const item of this.notes) item.state = null;
  }

  update({ tick, targets, delta, held }) {
    const { g, layout } = this;
    if (!layout) return;
    const { clientWidth: w = 800, clientHeight: h = 400 } = this.canvas;
    const unit = w / layout.width;
    const keyHeight = Math.min(h * 0.38, unit * 5);
    const line = h - keyHeight;
    const speed = line / (QUARTER * 6);
    g.fillStyle = "#15161d";
    g.fillRect(0, 0, w, h);
    g.textAlign = "center";
    g.textBaseline = "middle";

    for (const { start } of this.score.measures) {
      const y = line - (start - tick) * speed;
      if (y > 0 && y < line) {
        g.fillStyle = "#3a3d4c";
        g.fillRect(0, y, w, 1);
      }
    }
    for (const { note, start, state } of this.notes) {
      const key = layout.byMidi.get(note.midi);
      const bottom = Math.min(line, line - (start - tick) * speed);
      const top = line - (start + note.ticks - tick) * speed;
      if (top > line || bottom < 0) continue;
      const width = (key.black ? key.width : 0.84) * unit;
      g.globalAlpha = start < tick - 1 ? 0.45 : 1;
      g.fillStyle = COLORS[state ?? note.hand];
      g.beginPath();
      g.rect(key.x * unit - width / 2, top + 2, width, Math.max(6, bottom - top - 3));
      g.fill();
      if (note.finger && bottom - top > 12) {
        g.fillStyle = "#fff";
        g.font = `700 ${Math.min(18, width * 0.7)}px "Be Vietnam Pro", sans-serif`;
        g.fillText(note.finger, key.x * unit, bottom - Math.min(12, width * 0.45));
      }
      g.globalAlpha = 1;
    }

    for (const flash of this.flashes) flash.life -= delta / (flash.kind === "wrong" ? 0.9 : 0.4);
    this.flashes = this.flashes.filter((f) => f.life > 0);
    for (const black of [false, true]) {
      for (const key of layout.keys) {
        if (key.black !== black) continue;
        const flash = this.flashes.find((f) => f.midi === key.midi);
        const hand = targets.get(key.midi);
        g.fillStyle = flash ? COLORS[flash.kind] : hand ? COLORS[hand] : held?.has(key.midi) ? "#c9ccd6" : black ? "#1c1d24" : "#f6f5f1";
        const width = key.width * unit - (black ? 0 : 1.5);
        g.fillRect(key.x * unit - width / 2, line, width, black ? keyHeight * 0.62 : keyHeight);
        if (!black && key.midi === 60) {
          g.fillStyle = "#2468e5";
          g.beginPath();
          g.arc(key.x * unit, h - 9, 4, 0, Math.PI * 2);
          g.fill();
        }
        // Số ngón ngay trên phím cần bấm, vì khối nốt ngắn không đủ chỗ ghi số
        const finger = hand && !flash ? this.fingerAt(key.midi, tick) : null;
        if (finger) {
          g.fillStyle = "#fff";
          g.font = `800 ${Math.min(24, width * 0.62)}px "Be Vietnam Pro", sans-serif`;
          g.fillText(finger, key.x * unit, line + keyHeight * (black ? 0.48 : 0.78));
        }
        if (flash?.text) {
          g.fillStyle = "#ff8fa8";
          g.font = '800 22px "Be Vietnam Pro", sans-serif';
          g.fillText(flash.text, key.x * unit, line - 18);
        }
      }
    }
  }

  /** Số ngón của nốt gần thời điểm này nhất trên phím đó. */
  fingerAt(midi, tick) {
    let best = null;
    for (const item of this.notes) {
      if (item.note.midi === midi && (!best || Math.abs(item.start - tick) < Math.abs(best.start - tick))) best = item;
    }
    return best?.note.finger ?? null;
  }

  pick(event) {
    const box = this.canvas.getBoundingClientRect();
    const x = ((event.clientX - box.left) / box.width) * this.layout.width;
    const keyHeight = Math.min(box.height * 0.38, (box.width / this.layout.width) * 5);
    const y = event.clientY - box.top - (box.height - keyHeight);
    if (y < 0) return null;
    const hit = (black) => this.layout.keys.find((k) => k.black === black && Math.abs(k.x - x) <= k.width / 2);
    return ((y < keyHeight * 0.62 && hit(true)) || hit(false))?.midi ?? null;
  }
  dispose() {}
}
