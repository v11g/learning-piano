/**
 * So những gì nghe được với những nốt đang chờ.
 *
 * Hai loại đầu vào được chấm khác nhau:
 *   - Phím từ MIDI, màn hình, bàn phím máy tính là chính xác, nốt nào lạ là sai ngay.
 *   - Micro thì chỉ là phỏng đoán. Nốt đang chờ được nhận dễ dàng, còn "nốt lạ" mới chỉ là nghi ngờ:
 *     nó chỉ bị tính sai khi đủ rõ, thật sự to lên, và nốt đúng không tới ngay sau đó.
 *     Không chắc thì không trừ điểm.
 * Các ngưỡng được chọn trên dữ liệu thử, xem tests/listening/.
 */
export const THRESHOLDS = {
  hit: 0.3, // nốt đang chờ
  hitInChord: 0.12, // nốt còn thiếu của hợp âm khi các nốt kia đã rõ và không có nốt lạ
  hitOverlap: 0.03, // như trên, nhưng nốt đó trùng bồi âm với một nốt cùng hợp âm nên khó nghe tách
  wrong: 0.8, // nốt lạ
  wrongOverlap: 0.95, // nốt lạ trùng bồi âm của nốt đang chờ
  rise: 3, // nốt lạ phải to lên chừng này dB so với ngay trước đó
  riseGlitch: 20, // như trên, khi luồng tiếng vừa bị hụt
  riseAgain: 4, // nốt vừa chơi mấy bước trước, có thể còn ngân
  riseRepeat: 2, // nốt đang chờ mà cũng vừa chơi xong: phải là một lần gõ mới, không phải tiếng còn ngân
};
/** Nốt đúng tới trong khoảng này sau một nốt lạ thì nốt lạ được bỏ qua (giây). */
export const DOUBT = 0.35;
/** Nốt đã chơi trong khoảng này có thể còn ngân (giây). */
const RINGING = 4;
/** Khoảng cách (nửa cung) từ một nốt tới các bồi âm 2 đến 10 của nó. */
const OVERTONES = [12, 19, 24, 28, 31, 34, 36, 38, 40];

/**
 * @typedef {object} Heard
 * @property {number} time
 * @property {boolean} [exact] đến từ phím thật, không phải từ micro
 * @property {boolean} [glitch] luồng tiếng vừa bị hụt ở gần đó
 * @property {(midi:number)=>number} evidence 0 đến 1
 * @property {(midi:number)=>number} rise nốt to lên bao nhiêu dB
 * @property {(min:number)=>number[]} strong
 */

/** Kết quả của NoteListener → Heard */
export function fromAudio({ time, probs, rises, glitch = false }, lowest) {
  return {
    time,
    glitch,
    evidence: (midi) => probs[midi - lowest] ?? 0,
    rise: (midi) => rises?.[midi - lowest] ?? Infinity,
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
  return { time, exact: true, evidence: (m) => (set.has(m) ? 1 : 0), rise: () => Infinity, strong: () => [...set] };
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

/** Các nốt đã được chơi và lúc chơi, để biết nốt nào có thể còn ngân. */
class Played {
  #at = new Map();
  add(midi, time) {
    this.#at.set(midi, time);
  }
  since(midi, time) {
    return time - (this.#at.get(midi) ?? -Infinity);
  }
}

/** Nốt lạ này có đáng để nghi là gõ nhầm không, hay chỉ là tiếng ngân, tiếng nhả phím, tiếng hụt? */
function credible(heard, midi, played) {
  if (heard.exact) return true;
  const again = played.since(midi, heard.time) < RINGING;
  if (heard.glitch) return !again && heard.rise(midi) >= THRESHOLDS.riseGlitch;
  return heard.rise(midi) >= (again ? THRESHOLDS.riseAgain : THRESHOLDS.rise);
}

/** Nốt đang chờ trùng với nốt vừa chơi: nghe thấy tiếng ngân cũ thì chưa phải là đánh lại. */
function struckAgain(heard, midi, played) {
  if (heard.exact || played.since(midi, heard.time) >= RINGING) return true;
  return heard.rise(midi) >= (heard.glitch ? 9 : THRESHOLDS.riseRepeat);
}

/**
 * Hai nốt cách nhau một quãng tám trong cùng một lần bấm gần như chồng khít lên nhau, micro khó tách.
 * Nghe ra một nốt thì nhận luôn nốt kia. Phím từ MIDI thì vẫn đòi đủ.
 */
const octaves = (heard, need, hits) => (heard.exact ? [] : need.filter((m) => !hits.includes(m) && (hits.includes(m - 12) || hits.includes(m + 12))));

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
    this.played = new Played();
    this.doubt = null; // nốt lạ đang chờ xem có đúng là gõ nhầm: { time, midis }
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
  /** Những nốt có trong bản nhạc ở quanh đây mà không chấm, xem mainSteps. */
  get spare() {
    return [this.index - 1, this.index].flatMap((i) => (this.steps[i]?.also ?? []).map((n) => n.midi));
  }
  get missing() {
    return this.need.filter((m) => !this.got.has(m));
  }

  /**
   * Nốt lạ nghe được trước `time` hơn DOUBT giây mà nốt đúng vẫn chưa tới thì là gõ nhầm thật.
   * Màn hình tập gọi đều đặn, vì người chơi có thể dừng lại sau khi gõ nhầm.
   * @returns {number[]} các nốt vừa được kết luận là nhầm
   */
  settle(time) {
    if (!this.doubt || time - this.doubt.time < DOUBT) return [];
    return this.#charge(this.doubt.midis);
  }
  #charge(midis) {
    this.doubt = null;
    this.wrongCount += midis.length;
    if (midis.length) this.dirty = true;
    return midis;
  }

  /** @returns {{hits:number[], wrongs:number[], advanced:boolean, step:number, clean:boolean}} */
  hear(heard) {
    const step = this.index;
    if (this.done) return { hits: [], wrongs: [], advanced: false, step, clean: false };
    const settled = this.settle(heard.time);
    for (const [m, t] of this.got) if (heard.time - t > WaitSession.SPREAD) this.got.delete(m);
    const ignore = [...this.got.keys(), ...[...this.recent].filter(([, t]) => heard.time - t < 0.18).map(([m]) => m), ...this.spare];
    // Vẫn xét cả những nốt đã có: gõ lại cả hợp âm thì tính lần mới.
    const { hits, wrongs: strangers } = judge(heard, this.need, ignore);
    const fresh = hits.filter((m) => !(this.recent.has(m) && heard.time - this.recent.get(m) < 0.12) && (this.got.has(m) || struckAgain(heard, m, this.played)));
    const also = heard.exact ? [] : (this.steps[step].also ?? []).map((n) => n.midi).filter((m) => heard.evidence(m) >= THRESHOLDS.hit && struckAgain(heard, m, this.played));
    fresh.push(...octaves(heard, this.need, [...fresh, ...also]));
    for (const m of fresh) this.got.set(m, heard.time);
    const advanced = this.missing.length === 0;
    const suspects = strangers.filter((m) => credible(heard, m, this.played));
    for (const m of [...fresh, ...suspects]) this.played.add(m, heard.time);

    let wrongs = settled;
    if (heard.exact) wrongs = [...wrongs, ...this.#charge(suspects)];
    else if (advanced || fresh.length) this.doubt = null;
    else if (suspects.length) this.doubt = { time: heard.time, midis: [...new Set([...(this.doubt?.midis ?? []), ...suspects])] };

    const clean = !this.dirty;
    if (advanced) {
      if (clean) this.cleanSteps++;
      this.recent = new Map(this.got);
      this.got = new Map();
      this.doubt = null;
      this.dirty = false;
      this.index++;
    }
    return { hits: fresh, wrongs, advanced, step, clean };
  }
}

/** Nốt đúng nhưng lệch nhịp vẫn được nhận nếu chưa trễ hay sớm quá mức này. */
const reachOf = (beatSeconds) => Math.max(1, beatSeconds * 1.5);
const AHEAD = 3; // chỉ dò trong vài bước kế tiếp
const ROLL = 0.25; // các nốt của một hợp âm có thể vào rải trong khoảng này

const median = (values) => [...values].sort((a, b) => a - b)[(values.length - 1) >> 1] ?? 0;

/**
 * Chế độ theo nhịp: bản nhạc chạy, đúng nốt và đúng lúc được chấm riêng.
 * Trong lúc chơi, mỗi nốt được ghép ngay để hiện lên màn hình. Kết quả cuối cùng thì ghép lại
 * cả bài một lượt theo thứ tự, nên một chỗ khựng không kéo theo cả loạt nốt sau bị coi là sai.
 */
export class TempoSession {
  /**
   * @param {{time:number, notes:{midi:number}[]}[]} steps time tính bằng giây
   * @param {number} beatSeconds
   */
  constructor(steps, beatSeconds, inputDelay = 0) {
    this.inputDelay = inputDelay;
    this.onTime = Math.min(0.13, Math.max(0.07, beatSeconds * 0.16));
    this.loose = Math.max(this.onTime, beatSeconds * 0.4); // còn theo được nhịp
    this.reach = reachOf(beatSeconds);
    this.items = steps.map((step) => ({
      step, time: step.time,
      notes: new Map(unique(step.notes).map((m) => [m, null])), // midi → độ lệch (giây)
      also: unique(step.also ?? []),
      closed: false,
    }));
    this.at = 0; // bước xa nhất đã nghe được
    this.drift = 0; // người chơi đang trễ bao nhiêu so với bản nhạc
    this.heard = [];
    this.played = new Played();
  }

  get complete() {
    return this.items.every((it) => ![...it.notes.values()].includes(null));
  }

  /** @returns {{hits:{midi:number, step:number, offset:number}[], wrongs:number[]}} */
  hear(heard) {
    const t = heard.time - this.inputDelay;
    const open = [];
    for (let i = this.at; i < this.items.length && open.length < AHEAD; i++) {
      const it = this.items[i];
      if (Math.abs(t - it.time) <= this.reach && [...it.notes.values()].includes(null)) open.push(i);
    }
    const waiting = [...new Set(open.flatMap((i) => [...this.items[i].notes].filter(([, v]) => v === null).map(([m]) => m)))];
    const ignore = waiting.length ? [] : this.items.flatMap((it) => (Math.abs(t - it.time) < this.reach ? [...it.notes.keys()] : []));
    const spare = this.items.flatMap((it) => (it.also.length && Math.abs(t - it.time) < this.reach + 1 ? it.also : []));
    const recent = this.heard.at(-1)?.time > t - 0.2 ? this.heard.at(-1).hits : [];
    const { hits: possible, wrongs } = judge(heard, waiting, [...ignore, ...recent, ...spare]);
    const stale = new Set(possible.filter((m) => !struckAgain(heard, m, this.played)));
    const hits = possible.filter((m) => !stale.has(m));
    const suspects = hits.length ? [] : wrongs.filter((m) => credible(heard, m, this.played));
    const result = { hits: [], wrongs: suspects };
    for (const m of hits) {
      const step = open.filter((i) => this.items[i].notes.get(m) === null)
        .sort((a, b) => Math.abs(t - this.items[a].time - this.drift) - Math.abs(t - this.items[b].time - this.drift))[0];
      const offset = t - this.items[step].time;
      this.items[step].notes.set(m, offset);
      this.at = Math.max(this.at, step);
      result.hits.push({ midi: m, step, offset });
      const { notes } = this.items[step];
      for (const pair of octaves(heard, [...notes.keys()], [m])) {
        if (notes.get(pair) !== null || hits.includes(pair)) continue;
        notes.set(pair, offset);
        result.hits.push({ midi: pair, step, offset });
      }
    }
    if (result.hits.length) this.drift = 0.5 * this.drift + 0.5 * median(result.hits.map((h) => h.offset));
    for (const m of [...hits, ...suspects]) this.played.add(m, heard.time);
    this.heard.push({ time: t, heard, suspects, hits, stale });
    return result;
  }

  /** Các bước không còn cơ hội được chơi: đã bị vượt qua, hoặc trôi quá lâu. `now` đã trừ thời gian xử lý. */
  expire(now) {
    const missed = [];
    this.items.forEach((it, step) => {
      if (it.closed || (now < it.time + this.reach && !(step < this.at && now > it.time + this.loose))) return;
      it.closed = true;
      const midis = [...it.notes].filter(([, v]) => v === null).map(([m]) => m);
      if (midis.length) missed.push({ step, midis });
    });
    return missed;
  }

  /**
   * Ghép tất cả những lần nghe được với các bước, giữ đúng thứ tự, sao cho được nhiều nốt nhất
   * rồi mới tới ít lệch nhất.
   * @returns {{offsets:Map<number,number>[], used:Set<number>}} độ lệch theo từng bước; các lần nghe đã dùng
   */
  align(lag = 0) {
    const { items, heard } = this;
    const I = items.length;
    const J = heard.length;
    const width = J + 1;
    const best = new Float64Array((I + 1) * width);
    const from = new Int8Array((I + 1) * width); // -1 bỏ bước, -2 bỏ lần nghe, n: n lần nghe cho bước này
    const got = new Map();
    for (let i = 1; i <= I; i++) from[i * width] = -1;
    for (let j = 1; j <= J; j++) from[j] = -2;
    for (let i = 1; i <= I; i++) {
      const it = items[i - 1];
      const need = [...it.notes.keys()];
      for (let j = 1; j <= J; j++) {
        const here = i * width + j;
        best[here] = best[here - width];
        from[here] = -1;
        if (best[here - 1] > best[here]) {
          best[here] = best[here - 1];
          from[here] = -2;
        }
        const notes = new Map();
        for (let n = 1; n <= Math.min(4, j); n++) {
          const event = heard[j - n];
          if (heard[j - 1].time - event.time > ROLL || Math.abs(event.time - it.time - lag) > this.reach) break;
          const hits = judge(event.heard, need).hits.filter((m) => !event.stale.has(m));
          for (const m of [...hits, ...octaves(event.heard, need, hits)]) notes.set(m, event.time - it.time);
          if (!notes.size) continue;
          let gain = 0;
          for (const offset of notes.values()) gain += 1 - 0.3 * (Math.abs(offset - lag) / this.reach);
          const value = best[here - width - n] + gain;
          if (value > best[here] + 1e-9) {
            best[here] = value;
            from[here] = n;
            got.set(here, new Map(notes));
          }
        }
      }
    }
    const offsets = items.map(() => new Map());
    const used = new Set();
    for (let i = I, j = J; i > 0 || j > 0;) {
      const here = i * width + j;
      const step = from[here];
      if (step === -1) i--;
      else if (step === -2) j--;
      else {
        offsets[i - 1] = got.get(here);
        for (let n = 1; n <= step; n++) used.add(j - n);
        i--;
        j -= step;
      }
    }
    return { offsets, used };
  }

  summary() {
    const all = (r) => r.offsets.flatMap((m) => [...m.values()]);
    const lag = median(all(this.align()));
    const { offsets, used } = this.align(lag);
    const played = offsets.flatMap((m) => [...m.values()]);
    // Lệch đều một phía thường là độ trễ của máy, nên nhịp được chấm theo chính người chơi
    const middle = Math.min(0.35, Math.max(-0.06, median(played)));
    const sorted = played.map((o) => o - middle).sort((a, b) => a - b);
    const quarter = (q) => sorted[Math.floor(q * (sorted.length - 1))] ?? 0;
    const total = this.items.reduce((sum, it) => sum + it.notes.size, 0);
    const near = (time) => [...used].some((j) => Math.abs(this.heard[j].time - time) < 0.2);
    const strangers = this.heard.filter((e, j) => !used.has(j) && (e.heard.exact || (e.suspects.length && !near(e.time))));
    return {
      total,
      offsets: offsets.flatMap((m, step) => [...this.items[step].notes.keys()].map((midi) => m.get(midi) ?? null)),
      hit: played.length,
      missed: offsets.flatMap((m, step) => [...this.items[step].notes.keys()].filter((midi) => !m.has(midi)).map((midi) => ({ step, midi }))),
      onTime: sorted.filter((o) => Math.abs(o) <= this.onTime).length,
      early: sorted.filter((o) => o < -this.onTime).length,
      late: sorted.filter((o) => o > this.onTime).length,
      steady: sorted.filter((o) => Math.abs(o) <= this.loose).length,
      wrong: strangers.length,
      median: middle,
      spread: quarter(0.75) - quarter(0.25),
    };
  }
}
