/**
 * Nốt rơi trên cả màn hình: nhìn thẳng từ trên xuống, tên nốt ghi trên từng phím và từng khối.
 * Cùng các hàm công khai với Stage2D và Stage3D.
 */
import { NOTE_NAMES, QUARTER, midiName } from "../practice/score.js";
import { keyboardLayout } from "./keyboard-layout.js";
import { COLORS, Stage2D } from "./stage2d.js";

const FONT = '"Be Vietnam Pro", sans-serif';
const INK = "#15161d"; // chữ trên khối màu: đậm mới đọc rõ trên cả xanh, cam và xanh lá
const LEAST = 27; // bề rộng phím trắng nhỏ nhất còn đọc được tên; hẹp hơn thì màn hình trượt theo bài
const SIGN = { 1: "♯", 2: "𝄪", "-1": "♭", "-2": "♭♭" };

/** @returns {[string, string]} tên nốt và dấu hóa: "Fa", "♯" */
const nameOf = (note) => [NOTE_NAMES[note.step], SIGN[note.alter] ?? ""];
const nameOfKey = (midi, flats) => {
  const [name, sign] = midiName(midi, flats).split(" ");
  return [name, sign === "thăng" ? "♯" : sign === "giáng" ? "♭" : ""];
};

export class StageNames extends Stage2D {
  setScore(score, steps, range) {
    this.steps = steps;
    // Phím đen gọi theo cách bài hay viết nhất, để tên trên phím khớp tên trên khối
    const spelled = new Map();
    for (const note of steps.flatMap((s) => s.notes)) {
      const name = nameOf(note).join(" ");
      const seen = spelled.get(note.midi) ?? new Map();
      spelled.set(note.midi, seen.set(name, (seen.get(name) ?? 0) + 1));
    }
    const { keys } = keyboardLayout(...range);
    this.names = new Map(keys.map(({ midi, black }) => {
      const seen = black && spelled.get(midi); // phím trắng luôn giữ tên quen, dù bài viết Đô♭ cho phím Si
      return [midi, seen ? [...seen].sort((a, b) => b[1] - a[1])[0][0].split(" ") : nameOfKey(midi, score.fifths < 0)];
    }));
    this.left = null;
    super.setScore(score, steps, range);
  }

  /** Phím trắng rộng bao nhiêu điểm ảnh, và mép trái đang ở đâu. */
  measure(w, h) {
    const { layout, steps } = this;
    if (this.planned !== steps) {
      this.planned = steps;
      this.spans = steps.map((_, i) => {
        const xs = steps.slice(i, i + 4).flatMap((s) => s.notes.map((n) => layout.byMidi.get(n.midi).x));
        return [Math.min(...xs), Math.max(...xs)];
      });
      this.widest = Math.max(4, ...this.spans.map(([a, b]) => b - a));
    }
    const unit = Math.max(w / layout.width, Math.min(LEAST, w / (this.widest + 1.4)));
    return { unit, keyHeight: Math.min(h * 0.34, unit * 4.6) };
  }

  update({ tick, step = 0, targets, delta, held }) {
    const { g, layout } = this;
    if (!layout) return;
    const { clientWidth: w, clientHeight: h } = this.canvas;
    if (!w || !h) return;
    const { unit, keyHeight } = this.measure(w, h);
    const line = h - keyHeight;
    const seen = w / unit;
    const span = this.spans[Math.min(step, this.spans.length - 1)];
    const goal = span ? Math.min(layout.width - seen, Math.max(0, (span[0] + span[1] - seen) / 2)) : 0;
    this.left = this.left === null ? goal : this.left + (goal - this.left) * (1 - Math.exp(-delta * 5));
    this.view = { unit, keyHeight };
    const at = (key) => (key.x - this.left) * unit;
    const speed = line / (QUARTER * Math.min(7, Math.max(3.5, line / 80)));

    g.fillStyle = INK;
    g.fillRect(0, 0, w, h);
    g.textAlign = "center";
    g.textBaseline = "middle";
    // Đường dọc ở Đô và Fa, ranh giới hai nhóm phím đen; đường ngang ở đầu mỗi ô nhịp
    for (const key of layout.keys) {
      if (![0, 5].includes(key.midi % 12)) continue;
      g.fillStyle = key.midi % 12 ? "#262936" : "#3a3d4c";
      g.fillRect(Math.round(at(key) - unit / 2), 0, 1, line);
    }
    g.fillStyle = "#4a4e60";
    for (const { start } of this.score.measures) {
      const y = line - (start - tick) * speed;
      if (y > 0 && y < line) g.fillRect(0, Math.round(y), w, 1);
    }

    for (const { note, start, state } of this.notes) {
      const key = layout.byMidi.get(note.midi);
      const bottom = Math.min(line, line - (start - tick) * speed);
      const top = line - (start + note.ticks - tick) * speed;
      const x = at(key);
      if (top > line - 2 || bottom < 0 || x < -unit || x > w + unit) continue;
      const width = (key.black ? key.width : 0.86) * unit;
      const height = Math.max(8, bottom - top - 3);
      g.globalAlpha = state === "missed" ? 0.55 : start < tick - 1 && state !== "hit" ? 0.5 : 1;
      const color = COLORS[state ?? note.hand];
      g.fillStyle = color;
      this.block(x - width / 2, bottom - height - 1, width, height, Math.min(6, width / 4));
      // Khối đã bấm chỉ còn một mẩu ở mép phím thì thôi ghi tên, kẻo đè lên khối kế tiếp
      if (state !== "hit" || height > 18) this.label(nameOf(note), x, bottom, { width, height, color, narrow: key.black, finger: note.finger });
      g.globalAlpha = 1;
    }

    for (const flash of this.flashes) flash.life -= delta / (flash.kind === "wrong" ? 0.9 : 0.4);
    this.flashes = this.flashes.filter((f) => f.life > 0);
    for (const black of [false, true]) {
      for (const key of layout.keys) {
        if (key.black !== black) continue;
        const x = at(key);
        if (x < -unit || x > w + unit) continue;
        const flash = this.flashes.find((f) => f.midi === key.midi);
        const hand = targets.get(key.midi);
        const lit = Boolean(flash || hand);
        g.fillStyle = flash ? COLORS[flash.kind] : hand ? COLORS[hand] : held?.has(key.midi) ? (black ? "#5d6070" : "#c9ccd6") : black ? "#1c1d24" : "#f6f5f1";
        const width = key.width * unit - (black ? 0 : 1.5);
        const height = black ? keyHeight * 0.6 : keyHeight;
        g.fillRect(x - width / 2, line, width, height);
        if (black) {
          g.strokeStyle = INK;
          g.lineWidth = 1.5;
          g.strokeRect(x - width / 2, line, width, height);
        }
        const [name, sign] = this.names.get(key.midi);
        const middle = key.midi === 60;
        g.fillStyle = lit ? INK : black ? "#e3e5ec" : middle ? "#1b5fdc" : "#4b4f5c";
        const size = black ? Math.min(13, width * 0.56) : Math.min(15, unit * 0.44);
        g.font = `${lit || middle ? 800 : 600} ${size}px ${FONT}`;
        if (black) {
          g.fillText(name, x, line + height - size * 1.9);
          g.fillText(sign, x, line + height - size * 0.8);
        } else {
          const low = h - size * 0.95;
          g.fillText(name + sign, x, middle ? low - size * 0.75 : low);
          if (middle) {
            g.font = `700 ${size * 0.72}px ${FONT}`;
            g.fillText("giữa", x, low + size * 0.15);
          }
        }
        // Số ngón trên phím cần bấm
        const finger = hand && !flash ? this.fingerAt(key.midi, tick) : null;
        if (finger) {
          g.fillStyle = INK;
          g.font = `800 ${Math.min(24, width * 0.7)}px ${FONT}`;
          // Phím trắng: đứng ngay trên tên nốt; phím ngắn thì nhường chỗ cho tên, số ngón đã có trên khối
          const room = height * 0.4 - size * (middle ? 2.6 : 1.7);
          const tall = Math.min(24, width * 0.7);
          if (black) g.fillText(finger, x, line + height * 0.3);
          else if (room >= tall * 0.8) g.fillText(finger, x, h - size * (middle ? 2.6 : 1.7) - tall * 0.45);
          else {
            const small = Math.min(tall, height * 0.6 - 4, 14);
            g.font = `800 ${small}px ${FONT}`;
            g.fillText(finger, x, h - size * (middle ? 2.3 : 1.55) - small * 0.5);
          }
        }
        if (flash?.text) {
          g.fillStyle = "#ff8fa8";
          g.font = `800 20px ${FONT}`;
          g.fillText(flash.text, Math.min(w - 50, Math.max(50, x)), line - 18);
        }
      }
    }
  }

  block(x, y, width, height, radius) {
    const { g } = this;
    g.beginPath();
    if (g.roundRect) g.roundRect(x, y, width, height, radius);
    else g.rect(x, y, width, height);
    g.fill();
  }

  /** Tên nốt sát mép dưới của khối; khối ngắn hoặc hẹp thì chữ tràn ra ngoài, có viền cùng màu nên vẫn đọc được. */
  label([name, sign], x, bottom, { width, height, color, narrow, finger }) {
    const { g } = this;
    const size = Math.max(9, Math.min(17, width * (narrow ? 0.56 : 0.46)));
    const stacked = narrow && Boolean(sign) && height > size * 2.4;
    const lines = stacked ? [sign, name] : [name + sign];
    g.font = `800 ${size}px ${FONT}`;
    g.lineJoin = "round";
    g.lineWidth = 4;
    g.strokeStyle = color;
    const low = bottom - 2 - Math.min(height / 2, size * 0.75);
    lines.forEach((text, i) => {
      const y = low - i * size * 1.05;
      if (g.measureText(text).width > width - 2 || height < size) g.strokeText(text, x, y);
      g.fillStyle = INK;
      g.fillText(text, x, y);
    });
    // Còn chỗ thì thêm số ngón ở phía trên tên
    if (finger && height > size * (lines.length + 2)) {
      g.font = `600 ${size * 0.9}px ${FONT}`;
      g.fillText(finger, x, low - lines.length * size * 1.2);
    }
  }

  pick(event) {
    if (!this.view) return null;
    const box = this.canvas.getBoundingClientRect();
    const { unit, keyHeight } = this.view;
    const x = (event.clientX - box.left) / unit + this.left;
    const y = event.clientY - box.top - (box.height - keyHeight);
    if (y < 0) return null;
    const hit = (black) => this.layout.keys.find((k) => k.black === black && Math.abs(k.x - x) <= k.width / 2);
    return ((y < keyHeight * 0.6 && hit(true)) || hit(false))?.midi ?? null;
  }
}
