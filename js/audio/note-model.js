/**
 * Mạng nơ-ron rất nhỏ (~24 nghìn số) cho biết nốt nào VỪA được gõ.
 * Cùng một bộ trọng số chạy cho mọi nốt: lớp 1 nhìn các bồi âm của nốt đó,
 * lớp 2 nhìn thêm các nốt hay bị nhầm (cách quãng 8, quãng 5...).
 * Huấn luyện: tools/training/. Kiến trúc phải khớp train.py.
 */
import { BANDS } from "./features.js";

const SLOPE = 0.1;

export class NoteModel {
  /** @param {object} json nội dung assets/note-model.json */
  constructor(json) {
    this.lowest = json.lowest;
    this.count = json.count;
    this.offsets = json.offsets;
    this.context = json.context;
    this.first = json.firstBand; // vạch phổ của nốt thấp nhất
    const bytes = Uint8Array.from(atob(json.weights), (c) => c.charCodeAt(0));
    const all = new Float32Array(bytes.buffer);
    let at = 0;
    const take = (n) => all.subarray(at, (at += n));
    const [h1, h2] = json.hidden;
    this.h1 = h1;
    this.h2 = h2;
    this.w1 = take(h1 * this.offsets.length * 3);
    this.b1 = take(h1);
    this.w2 = take(h2 * h1 * this.context.length);
    this.b2 = take(h2);
    this.w3 = take(h2);
    this.b3 = take(1);
  }

  /** @returns {Float32Array} xác suất từng nốt, chỉ số 0 ứng với nốt `lowest` */
  predict(input) {
    const { count, offsets, context, h1, h2, w1, b1, w2, b2, w3, b3 } = this;
    const inputs = offsets.length * 3;
    const x = new Float32Array(inputs);
    const hidden = new Float32Array(count * h1);
    for (let p = 0; p < count; p++) {
      const base = this.first + p * 3;
      for (let c = 0, i = 0; c < 3; c++) {
        for (let o = 0; o < offsets.length; o++, i++) {
          const band = base + offsets[o];
          x[i] = band >= 0 && band < BANDS ? input[c][band] : 0;
        }
      }
      for (let j = 0; j < h1; j++) {
        let acc = b1[j];
        for (let i = 0, w = j * inputs; i < inputs; i++, w++) acc += w1[w] * x[i];
        hidden[p * h1 + j] = acc > 0 ? acc : acc * SLOPE;
      }
    }
    const out = new Float32Array(count);
    for (let p = 0; p < count; p++) {
      let logit = b3[0];
      for (let j = 0; j < h2; j++) {
        let acc = b2[j];
        const row = j * h1 * context.length;
        for (let c = 0; c < context.length; c++) {
          const q = p + context[c];
          if (q < 0 || q >= count) continue;
          const w = row + c * h1;
          for (let i = 0; i < h1; i++) acc += w2[w + i] * hidden[q * h1 + i];
        }
        logit += w3[j] * (acc > 0 ? acc : acc * SLOPE);
      }
      out[p] = 1 / (1 + Math.exp(-logit));
    }
    return out;
  }
}
