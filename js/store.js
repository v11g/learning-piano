/** Tiến độ và tùy chọn, chỉ nằm trong trình duyệt này (localStorage). */
const KEY = "tap-piano/v1";
const EMPTY = { version: 1, pieces: {}, drills: {}, ears: {}, tests: {}, settings: {}, days: {} };

let state = load();

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    if (saved?.version === 1) return { ...structuredClone(EMPTY), ...saved };
  } catch {
    /* trình duyệt chặn lưu trữ, hoặc dữ liệu hỏng */
  }
  return structuredClone(EMPTY);
}
/** @returns {boolean} đã lưu được hay chưa */
function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}

export const settings = new Proxy({}, {
  get: (_, name) => state.settings[name],
  set: (_, name, value) => {
    state.settings[name] = value;
    save();
    return true;
  },
});

const today = () => new Date().toLocaleDateString("sv"); // YYYY-MM-DD theo giờ máy

/**
 * Kết quả tốt nhất của mỗi bài, tách theo tay (R, L, RL) và chế độ.
 * @param {{hands:string, mode:"wait"|"tempo", accuracy:number, speed:number, passed?:boolean}} result passed: lượt này đạt, xem goodRun
 */
export function recordPiece(id, result) {
  const entry = (state.pieces[id] ??= { runs: 0, best: {} });
  entry.runs++;
  entry.last = Date.now();
  const key = `${result.hands}/${result.mode}`;
  const best = entry.best[key];
  const better = !best || result.accuracy > best.accuracy || (result.accuracy === best.accuracy && result.speed > best.speed);
  const earned = result.passed || best?.passed;
  if (better || (earned && !best.passed)) entry.best[key] = { ...(better ? { accuracy: result.accuracy, speed: result.speed } : best), ...(earned && { passed: true }) };
  state.days[today()] = (state.days[today()] ?? 0) + 1;
  save();
  return better;
}
export const pieceRecord = (id) => state.pieces[id] ?? null;

/** Đạt là đúng từ 90%. Bài chỉ có vài lượt bấm thì được vấp một lần, vì một lỗi đã là hơn 10%. */
export const goodRun = (right, total) => right / total >= 0.9 || (total >= 3 && total - right <= 1);

/** Một bài coi là xong khi chơi trọn (đủ các tay của bài) và đạt. */
export function pieceDone(id, hands) {
  const best = state.pieces[id]?.best ?? {};
  return ["wait", "tempo"].map((mode) => best[`${hands}/${mode}`]).some((b) => b && (b.passed || b.accuracy >= 0.9));
}

export function recordDrill(id, { seconds, correct, total }) {
  const entry = (state.drills[id] ??= { runs: 0, best: null });
  entry.runs++;
  if (correct === total && (!entry.best || seconds < entry.best)) entry.best = seconds;
  state.days[today()] = (state.days[today()] ?? 0) + 1;
  save();
}
export const drillRecord = (id) => state.drills[id] ?? null;

/** Luyện nghe hợp âm: giữ tỉ lệ đúng cao nhất. */
export function recordEar(id, share) {
  const entry = (state.ears[id] ??= { runs: 0, best: 0 });
  entry.runs++;
  entry.best = Math.max(entry.best, share);
  state.days[today()] = (state.days[today()] ?? 0) + 1;
  save();
}
export const earRecord = (id) => state.ears[id] ?? null;
export const earDone = (id) => (state.ears[id]?.best ?? 0) >= 0.8;

/** Bài kiểm tra cuối cấp: phần nào đã đạt thì giữ, không phải làm lại. */
export function recordTest(level, part) {
  (state.tests[level] ??= {})[part] ??= Date.now();
  save();
}
export const testRecord = (level) => state.tests[level] ?? {};

export const exportProgress = () => JSON.stringify(state, null, 1);
export function importProgress(text) {
  const data = JSON.parse(text);
  if (data?.version !== 1 || typeof data.pieces !== "object") throw new Error("Tệp này không phải tiến độ của ứng dụng.");
  state = { ...structuredClone(EMPTY), ...data };
  if (!save()) throw new Error("Trình duyệt không cho lưu dữ liệu.");
}
