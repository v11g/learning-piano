/**
 * So những gì nghe được với những nốt đang chờ.
 *
 * Bản nhạc cho biết nốt nào sắp tới, nên ngưỡng chấp nhận một nốt ĐANG CHỜ thấp hơn
 * nhiều so với ngưỡng để kết luận người chơi gõ một nốt LẠ. Ngưỡng được chọn trên
 * dữ liệu thử, xem tests/listening/.
 */
export const THRESHOLDS = {
  hit: 0.3, // nốt đang chờ
  hitInChord: 0.12, // nốt còn thiếu của hợp âm khi các nốt kia đã rõ và không có nốt lạ
  hitOverlap: 0.03, // như trên, nhưng nốt đó trùng bồi âm với một nốt cùng hợp âm nên khó nghe tách
  wrong: 0.8, // nốt lạ
  wrongOverlap: 0.95, // nốt lạ trùng bồi âm của nốt đang chờ
};
/** Khoảng cách (nửa cung) từ một nốt tới các bồi âm 2 đến 10 của nó. */
const OVERTONES = [12, 19, 24, 28, 31, 34, 36, 38, 40];

/**
 * @typedef {{time:number, evidence:(midi:number)=>number, strong:(min:number)=>number[]}} Heard
 */

/** Kết quả của NoteListener → Heard */
export function fromAudio({ time, probs }, lowest) {
  return {
    time,
    evidence: (midi) => probs[midi - lowest] ?? 0,
    strong: (min) => {
      const list = [];
      probs.forEach((p, i) => p >= min && list.push(i + lowest));
      return list;
    },
  };
}

/** Phím từ MIDI, bàn phím máy tính hoặc chuột → Heard */
export function fromKeys(time, midis) {
  const set = new Set(midis);
  return { time, exact: true, evidence: (m) => (set.has(m) ? 1 : 0), strong: () => [...set] };
}

/**
 * @param {Heard} heard
 * @param {number[]} waiting nốt đang chờ
 * @param {number[]} ignore nốt vừa gõ xong, còn ngân nên không tính là sai
 */
export function judge(heard, waiting, ignore = []) {
  const T = THRESHOLDS;
  const hits = waiting.filter((m) => heard.evidence(m) >= T.hit);
  const near = [...waiting, ...ignore];
  const wrongs = heard.strong(T.wrong).filter((m) => {
    if (near.includes(m)) return false;
    if (heard.exact) return true;
    const overlaps = near.some((n) => OVERTONES.includes(m - n) || m - n === -12);
    // Nốt đúng đã vang thì "nốt lạ" ở chỗ bồi âm của nó gần như chắc là bồi âm.
    return !overlaps || (hits.length === 0 && heard.evidence(m) >= T.wrongOverlap);
  });
  if (wrongs.length === 0) {
    const sure = [...hits, ...ignore];
    for (const m of waiting) {
      if (hits.includes(m)) continue;
      const hidden = sure.some((n) => OVERTONES.includes(Math.abs(m - n)) && waiting.includes(n));
      if (hidden ? heard.evidence(m) >= T.hitOverlap : hits.length >= 2 && heard.evidence(m) >= T.hitInChord) hits.push(m);
    }
  }
  return { hits, wrongs };
}

const unique = (notes) => [...new Set(notes.map((n) => n.midi))];

/** Chế độ chờ: đứng yên ở một bước cho tới khi đủ nốt đúng. */
export class WaitSession {
  /** Các nốt của một hợp âm được phép vào lệch nhau tối đa bấy nhiêu giây. */
  static SPREAD = 1.2;

  constructor(steps, from = 0, to = steps.length) {
    this.steps = steps;
    this.from = from;
    this.to = to;
    this.restart();
  }
  restart() {
    this.index = this.from;
    this.got = new Map(); // midi → lúc nghe được
    this.recent = new Map();
    this.wrongCount = 0;
    this.cleanSteps = 0;
    this.dirty = false;
  }
  get done() {
    return this.index >= this.to;
  }
  get need() {
    return this.done ? [] : unique(this.steps[this.index].notes);
  }
  get missing() {
    return this.need.filter((m) => !this.got.has(m));
  }

  /** @returns {{hits:number[], wrongs:number[], advanced:boolean, step:number, clean:boolean}} */
  hear(heard) {
    const step = this.index;
    if (this.done) return { hits: [], wrongs: [], advanced: false, step, clean: false };
    for (const [m, t] of this.got) if (heard.time - t > WaitSession.SPREAD) this.got.delete(m);
    const ignore = [...this.got.keys(), ...[...this.recent].filter(([, t]) => heard.time - t < 0.18).map(([m]) => m)];
    // Vẫn xét cả những nốt đã có: gõ lại cả hợp âm thì tính lần mới.
    const { hits, wrongs } = judge(heard, this.need, ignore);
    const fresh = hits.filter((m) => !(this.recent.has(m) && heard.time - this.recent.get(m) < 0.12));
    for (const m of fresh) this.got.set(m, heard.time);
    if (wrongs.length) {
      this.wrongCount += wrongs.length;
      this.dirty = true;
    }
    const advanced = this.missing.length === 0;
    const clean = !this.dirty;
    if (advanced) {
      if (clean) this.cleanSteps++;
      this.recent = new Map(this.got);
      this.got = new Map();
      this.dirty = false;
      this.index++;
    }
    return { hits: fresh, wrongs, advanced, step, clean };
  }
}

/** Chế độ theo nhịp: bản nhạc chạy, mỗi nốt được chấm đúng cao độ và đúng lúc. */
export class TempoSession {
  /**
   * @param {{time:number, notes:{midi:number}[]}[]} steps time tính bằng giây
   * @param {number} beatSeconds
   */
  constructor(steps, beatSeconds, inputDelay = 0) {
    this.inputDelay = inputDelay;
    this.onTime = Math.min(0.13, Math.max(0.07, beatSeconds * 0.16));
    this.items = steps.map((step, i) => {
      const before = i ? step.time - steps[i - 1].time : Infinity;
      const after = i < steps.length - 1 ? steps[i + 1].time - step.time : Infinity;
      return {
        step, time: step.time,
        early: Math.min(0.28, before * 0.5), late: Math.min(0.32, after * 0.6),
        notes: new Map(unique(step.notes).map((m) => [m, null])), // midi → độ lệch (giây)
        closed: false,
      };
    });
    this.wrongs = [];
    this.recent = new Map();
  }

  /** @returns {{hits:{midi:number, step:number, offset:number}[], wrongs:number[]}} */
  hear(heard) {
    const t = heard.time - this.inputDelay;
    const open = this.items.filter((it) => t >= it.time - it.early && t <= it.time + it.late);
    const waiting = [];
    for (const it of open) for (const [m, v] of it.notes) if (v === null && !waiting.some((w) => w.midi === m)) waiting.push({ midi: m, it });
    const ignore = [...this.recent].filter(([, time]) => t - time < 0.2).map(([m]) => m);
    const { hits, wrongs } = judge({ ...heard, time: t }, waiting.map((w) => w.midi), ignore);
    const result = { hits: [], wrongs };
    for (const m of hits) {
      const { it } = waiting.find((w) => w.midi === m);
      it.notes.set(m, t - it.time);
      this.recent.set(m, t);
      result.hits.push({ midi: m, step: this.items.indexOf(it), offset: t - it.time });
    }
    for (const m of wrongs) this.wrongs.push({ midi: m, time: t });
    return result;
  }

  /** Các bước đã trôi qua mà còn thiếu nốt. `now` đã trừ thời gian xử lý. */
  expire(now) {
    const missed = [];
    this.items.forEach((it, step) => {
      if (it.closed || now < it.time + it.late) return;
      it.closed = true;
      const midis = [...it.notes].filter(([, v]) => v === null).map(([m]) => m);
      if (midis.length) missed.push({ step, midis });
    });
    return missed;
  }

  summary() {
    const offsets = this.items.flatMap((it) => [...it.notes.values()]);
    const played = offsets.filter((o) => o !== null);
    const sorted = [...played].sort((a, b) => a - b);
    const at = (q) => sorted[Math.floor(q * (sorted.length - 1))] ?? 0;
    return {
      total: offsets.length,
      hit: played.length,
      onTime: played.filter((o) => Math.abs(o) <= this.onTime).length,
      early: played.filter((o) => o < -this.onTime).length,
      late: played.filter((o) => o > this.onTime).length,
      wrong: this.wrongs.length,
      median: at(0.5),
      spread: at(0.75) - at(0.25),
    };
  }
}
