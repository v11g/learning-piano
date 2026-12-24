/**
 * Nghe luồng âm thanh và báo mỗi lần có phím được gõ.
 *
 * Mỗi lần gõ đi qua hai bước:
 *   1. Tìm thời điểm: phổ ngắn (32 ms) tăng vọt so với vài khung trước.
 *   2. Tìm nốt: so phổ 128 ms sau thời điểm đó với 128 ms trước, đưa vào NoteModel.
 * Vì phải nghe đủ 128 ms, kết quả tới sau khi gõ khoảng 140 ms, nhưng `time`
 * vẫn là lúc phím được gõ nên chấm nhịp không bị ảnh hưởng.
 *
 * Mỗi kết quả còn kèm `rises`: từng nốt to lên bao nhiêu dB so với ngay trước lúc gõ. Một nốt cũ
 * đang ngân thì không to lên, nhờ vậy phân biệt được với một lần gõ thật. `glitch` báo rằng luồng
 * tiếng vừa bị hụt ở gần đó, lúc ấy nốt lạ nghe được không đáng tin.
 *
 * Lớp này không dùng API trình duyệt, chạy được trong Worker lẫn Node.
 */
import { Decimator, PitchSpectrum, WINDOW, bandOf, buildInput } from "./features.js";
import { MagnitudeFFT } from "./fft.js";

const HOP = 128; // 8 ms
const FRAME = 512; // 32 ms
const FIRST_BIN = 2; // ~62 Hz
const LAST_BIN = 160; // ~5 kHz
const HISTORY = 1 << 14; // ~1 giây
const GAP_AFTER = 64; // bỏ 4 ms đầu của tiếng gõ
const GAP_BEFORE = 96;
const ONSET_SHIFT = 80; // từ cuối khung có đỉnh lùi về mốc đặt cửa sổ nghe, chọn trên dữ liệu thử
const TIME_BIAS = 0.021; // mốc đó trễ hơn lúc gõ thật bấy nhiêu giây (trung vị)
const REFRACTORY = 6; // 48 ms
// Giây toàn số 0 nằm giữa tiếng thật: máy bị hụt tiếng. Dài hơn nữa là bộ lọc ồn của máy tắt tiếng lúc im.
const DROPOUT = [0.0005, 0.06];
const PARTIALS = [0, 36, 57, 72]; // vị trí họa âm 1 đến 4, tính bằng vạch phổ

export const DEFAULTS = { fluxDelta: 0.03, fluxRatio: 1.3, minLevel: 0.0006 };

export class NoteListener {
  constructor({ sampleRate, model, ...options }) {
    Object.assign(this, DEFAULTS, options);
    this.model = model;
    this.decimator = new Decimator(sampleRate);
    this.rate = this.decimator.outputRate;
    this.latency = this.decimator.delay / sampleRate;
    this.spectrum = new PitchSpectrum(this.rate);
    this.fft = new MagnitudeFFT(FRAME);
    this.hann = Float64Array.from({ length: FRAME }, (_, i) => 0.5 - 0.5 * Math.cos((2 * Math.PI * i) / FRAME));
    this.buffer = new Float32Array(HISTORY);
    this.written = 0; // tổng số mẫu 16 kHz đã nhận
    this.frames = 0;
    this.logs = []; // vài khung phổ gần nhất
    this.flux = [];
    this.levels = [];
    this.peak = 0;
    this.floor = 0.001;
    this.lastOnset = -Infinity;
    this.pending = [];
    this.level = 0;
    this.zeros = 0;
    this.sounding = false;
    this.dropout = DROPOUT.map((seconds) => Math.max(16, Math.round(sampleRate * seconds)));
    this.lastGlitch = -Infinity; // tính bằng mẫu 16 kHz
  }

  /**
   * @param {Float32Array} block mẫu âm thanh mới ở tần số gốc
   * @returns {{time:number, probs:Float32Array, level:number}[]} time tính bằng giây từ mẫu đầu tiên
   */
  push(block) {
    const found = [];
    this.#watchDropouts(block);
    for (const v of this.decimator.push(block)) {
      this.buffer[this.written++ & (HISTORY - 1)] = v;
      if (this.written % HOP === 0 && this.written >= FRAME) this.#frame();
      while (this.pending.length && this.written >= this.pending[0] + GAP_AFTER + WINDOW) {
        const event = this.#identify(this.pending.shift());
        if (event) found.push(event);
      }
    }
    return found;
  }

  /** Máy bận quá thì luồng micro có những đoạn toàn số 0 xen giữa tiếng thật. */
  #watchDropouts(block) {
    for (let i = 0; i < block.length; i++) {
      if (block[i] === 0) this.zeros++;
      else {
        if (this.sounding && this.zeros >= this.dropout[0] && this.zeros <= this.dropout[1]) this.lastGlitch = this.written + i / this.decimator.factor;
        this.zeros = 0;
        this.sounding = true;
      }
    }
  }

  #frame() {
    const { buffer, hann } = this;
    const start = this.written - FRAME;
    let energy = 0;
    const mag = this.fft.run((i) => {
      const v = buffer[(start + i) & (HISTORY - 1)];
      energy += v * v;
      return v * hann[i];
    }, new Float64Array(FRAME / 2 + 1));
    this.level = Math.sqrt(energy / FRAME);

    let top = 0;
    for (let k = FIRST_BIN; k <= LAST_BIN; k++) top = Math.max(top, mag[k]);
    this.peak = Math.max(top, this.peak * 0.995);
    const ref = 0.012 * this.peak + 0.004;
    const log = new Float32Array(LAST_BIN + 2);
    for (let k = FIRST_BIN - 1; k <= LAST_BIN + 1; k++) log[k] = Math.log1p(mag[k] / ref);

    let flux = 0;
    if (this.logs.length === 3) {
      const past = this.logs[0]; // cách 3 khung
      for (let k = FIRST_BIN; k <= LAST_BIN; k++) {
        const d = log[k] - Math.max(past[k - 1], past[k], past[k + 1]);
        if (d > 0) flux += d;
      }
      flux /= LAST_BIN - FIRST_BIN + 1;
      this.logs.shift();
    }
    this.logs.push(log);
    this.frames++;
    this.flux.push(flux);
    this.levels.push(this.level);
    if (this.flux.length > 48) {
      this.flux.shift();
      this.levels.shift();
    }
    this.#pick();
  }

  /** Chọn đỉnh: khung cách đây 2 khung là đỉnh cục bộ và vượt nền. */
  #pick() {
    const f = this.flux;
    const i = f.length - 3;
    if (i < 3) return;
    const v = f[i];
    if (v < f[i - 1] || v < f[i - 2] || v <= f[i + 1] || v <= f[i + 2]) return;
    const sorted = f.slice(0, i).sort((a, b) => a - b);
    const median = sorted[sorted.length >> 1] || 0;
    if (v < this.fluxDelta + median * this.fluxRatio) return;
    if (Math.max(this.levels[i], this.levels[i + 1]) < this.minLevel) return;
    const frame = this.frames - 3;
    if (frame - this.lastOnset < REFRACTORY) return;
    this.lastOnset = frame;
    this.pending.push(this.written - 2 * HOP - ONSET_SHIFT);
  }

  #identify(onset) {
    const read = (from) => (i) => (from + i < 0 ? 0 : this.buffer[(from + i) & (HISTORY - 1)]);
    const post = this.spectrum.compute(read(onset + GAP_AFTER));
    const pre = this.spectrum.compute(read(onset - GAP_BEFORE - WINDOW));
    const probs = this.model.predict(buildInput(post, pre));
    const rises = Float32Array.from(probs, (_, i) => rise(post, pre, i + this.model.lowest));
    const glitch = this.lastGlitch > onset - GAP_BEFORE - WINDOW;
    return { time: onset / this.rate - this.latency - TIME_BIAS, probs, rises, glitch, level: this.level };
  }
}

/** Nốt `midi` to lên bao nhiêu dB, cộng bốn họa âm đầu. */
function rise(post, pre, midi) {
  let after = 1e-7;
  let before = 1e-7;
  for (const offset of PARTIALS) {
    const b = bandOf(midi) + offset;
    if (b >= post.length) break;
    after += post[b];
    before += pre[b];
  }
  return 20 * Math.log10(after / before);
}
