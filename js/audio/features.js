/**
 * Biến một đoạn âm thanh thành phổ theo cao độ (3 vạch mỗi nửa cung).
 * Phải khớp với tools/training/feats.py, vì mô hình được huấn luyện trên đúng các số này.
 */
import { MagnitudeFFT } from "./fft.js";

export const WINDOW = 2048; // ~128 ms ở 16 kHz
const NFFT = 4096;
const LOWEST = 26; // số MIDI của vạch đầu tiên
const PER_SEMITONE = 3;
export const BANDS = (111 - LOWEST) * PER_SEMITONE + 1;
/** Vạch phổ ứng với một nốt MIDI. */
export const bandOf = (midi) => (midi - LOWEST) * PER_SEMITONE;
const GAIN = 100;
const LOG_GAIN = Math.log(1 + GAIN);

/** Bộ lọc thông thấp 5,5 kHz (ở 48 kHz) dùng trước khi giảm tần số lấy mẫu. */
function lowpass(taps = 63, cutoff = 5500 / 48000) {
  const h = new Float64Array(taps);
  let sum = 0;
  for (let i = 0; i < taps; i++) {
    const n = i - (taps - 1) / 2;
    const sinc = n === 0 ? 1 : Math.sin(2 * Math.PI * cutoff * n) / (2 * Math.PI * cutoff * n);
    const w = 0.42 - 0.5 * Math.cos((2 * Math.PI * i) / (taps - 1)) + 0.08 * Math.cos((4 * Math.PI * i) / (taps - 1));
    h[i] = 2 * cutoff * sinc * w;
    sum += h[i];
  }
  return h.map((v) => v / sum);
}

/** Giảm tần số lấy mẫu theo dòng: 48000 → 16000, 44100 → 14700, 96000 → 16000. */
export class Decimator {
  constructor(sampleRate) {
    this.factor = Math.max(1, Math.round(sampleRate / 16000));
    this.outputRate = sampleRate / this.factor;
    this.fir = lowpass(63 * Math.max(1, Math.round(this.factor / 3)) | 1, 5500 / sampleRate);
    this.history = new Float32Array(this.fir.length);
    this.pos = 0;
    this.phase = 0;
    /** Độ trễ của bộ lọc, tính bằng mẫu đầu vào. */
    this.delay = (this.fir.length - 1) / 2;
  }
  push(input) {
    const { fir, history, factor } = this;
    const n = fir.length;
    const out = [];
    for (let i = 0; i < input.length; i++) {
      history[this.pos] = input[i];
      this.pos = (this.pos + 1) % n;
      if (this.phase === 0) {
        let acc = 0;
        for (let k = 0, p = this.pos; k < n; k++) {
          acc += history[p] * fir[k];
          if (++p === n) p = 0;
        }
        out.push(acc);
      }
      this.phase = (this.phase + 1) % factor;
    }
    return out;
  }
}

export class PitchSpectrum {
  constructor(rate) {
    this.fft = new MagnitudeFFT(NFFT);
    this.mag = new Float64Array(NFFT / 2 + 1);
    this.window = Float64Array.from({ length: WINDOW }, (_, i) => 0.5 - 0.5 * Math.cos((2 * Math.PI * i) / WINDOW));
    const binHz = rate / NFFT;
    this.bands = Array.from({ length: BANDS }, (_, b) => {
      const f = 440 * 2 ** ((LOWEST + b / PER_SEMITONE - 69) / 12);
      const centre = f / binHz;
      const radius = Math.max(binHz, f * (2 ** (1 / 36) - 1)) / binHz;
      const first = Math.max(0, Math.ceil(centre - radius));
      const last = Math.min(NFFT / 2, Math.floor(centre + radius));
      const weights = [];
      for (let k = first; k <= last; k++) weights.push(Math.max(0, 1 - Math.abs(k - centre) / radius));
      const sum = weights.reduce((a, w) => a + w, 0) || 1;
      return { first, weights: weights.map((w) => w / sum) };
    });
  }
  /** @param {(i:number)=>number} at mẫu thứ i của cửa sổ */
  compute(at) {
    const { window, mag } = this;
    this.fft.run((i) => (i < WINDOW ? at(i) * window[i] : 0), mag);
    return Float32Array.from(this.bands, ({ first, weights }) => {
      let acc = 0;
      for (let k = 0; k < weights.length; k++) acc += mag[first + k] * weights[k];
      return acc;
    });
  }
}

/** Ba kênh vào của mô hình: phổ sau khi gõ, phổ trước khi gõ, và phần mới xuất hiện. */
export function buildInput(post, pre) {
  const input = [new Float32Array(BANDS), new Float32Array(BANDS), new Float32Array(BANDS)];
  let peak = 0;
  let peakNew = 0;
  for (let b = 0; b < BANDS; b++) {
    peak = Math.max(peak, post[b]);
    peakNew = Math.max(peakNew, post[b] - pre[b]);
  }
  peak += 1e-9;
  peakNew += 1e-9;
  for (let b = 0; b < BANDS; b++) {
    input[0][b] = Math.log1p((GAIN * post[b]) / peak) / LOG_GAIN;
    input[1][b] = Math.log1p((GAIN * pre[b]) / peak) / LOG_GAIN;
    input[2][b] = Math.log1p((GAIN * Math.max(0, post[b] - pre[b])) / peakNew) / LOG_GAIN;
  }
  return input;
}
