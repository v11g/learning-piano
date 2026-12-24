/**
 * Bản nhạc người dùng tự mở. Tệp được đọc ngay trong trình duyệt và cất trong IndexedDB của máy này, không gửi đi đâu.
 * Tệp là dữ liệu lạ: có giới hạn cỡ, chỉ lấy nốt và tên bài, chữ trong tệp luôn hiện ra dưới dạng chữ thường.
 */
import { buildScore } from "../practice/score.js";
import { readMidi } from "./open/midi.js";
import { parseXml, readMusicXml } from "./open/musicxml.js";
import { unzip } from "./open/zip.js";

export const plain = (text) => text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").normalize("NFC").replaceAll("đ", "d");
export const ACCEPT = ".musicxml,.xml,.mxl,.mid,.midi";
const LIMIT = 10e6;
const HELP = "Trang đọc được MusicXML (.musicxml, .xml, .mxl) và MIDI (.mid, .midi).";
const begins = (bytes, text) => [...text].every((c, i) => bytes[i] === c.charCodeAt(0));

/** Nhận loại tệp theo nội dung, không theo đuôi tệp. */
async function unpack(bytes) {
  if (begins(bytes, "MThd")) return { kind: "midi", bytes };
  if (begins(bytes, "%PDF") || begins(bytes, "\x89PNG") || begins(bytes, "\xff\xd8\xff")) throw new Error(`Đây là bản in hoặc ảnh chụp, bên trong không có nốt để đọc. ${HELP}`);
  if (begins(bytes, "PK")) {
    const files = unzip(bytes);
    const names = [...files.keys()];
    if (names.some((n) => n.endsWith(".mscx"))) throw new Error("Đây là tệp riêng của MuseScore. Mở bằng MuseScore, chọn Xuất, dạng MusicXML, rồi mở tệp đó ở đây.");
    const container = files.get("META-INF/container.xml");
    const listed = container && /full-path\s*=\s*["']([^"']+)["']/.exec(new TextDecoder().decode(await container()))?.[1];
    const inside = files.get(listed) ?? files.get(names.find((n) => /^[^/]+\.(musicxml|xml)$/i.test(n)));
    if (!inside) throw new Error(`Trong tệp nén này không có bản nhạc. ${HELP}`);
    return { kind: "xml", bytes: await inside() };
  }
  return { kind: "xml", bytes };
}

const decode = (bytes) => new TextDecoder(bytes[0] === 0xff && bytes[1] === 0xfe ? "utf-16le" : bytes[0] === 0xfe && bytes[1] === 0xff ? "utf-16be" : "utf-8").decode(bytes);

/** Đọc thành bản nhạc của ứng dụng. Ném lỗi có lời giải thích nếu tệp không dùng được. */
export function readScore({ kind, bytes }, part, name) {
  let result;
  if (kind === "midi") result = readMidi(bytes, part, name);
  else {
    const text = decode(bytes);
    if (!/<score-(partwise|timewise)/.test(text)) throw new Error(`Tệp này không phải bản nhạc. ${HELP}`);
    result = readMusicXml(parseXml(text), part, name);
  }
  const { piece } = result;
  piece.title = (piece.title || name).replace(/\s+/g, " ").trim().slice(0, 120);
  let score;
  try {
    score = buildScore({ ...piece, id: "tep-moi" });
  } catch (error) {
    console.warn("Không dựng được bản nhạc từ tệp:", error);
    throw new Error("Tệp có chỗ ghi nhịp mà trang chưa đọc được. Mở bằng MuseScore, xuất lại MusicXML, rồi thử lần nữa.");
  }
  if (score.steps.filter((step) => step.notes.length > 3).length > score.steps.length * 0.15) piece.listen = "main";
  return result;
}

// ---- Nơi cất ----
const memory = new Map(); // id → bản ghi. IndexedDB không dùng được thì chỉ còn chỗ này, mất khi đóng trang
let base = null;
let lasting = false;
const asked = (request) => new Promise((resolve, reject) => {
  request.onsuccess = () => resolve(request.result);
  request.onerror = () => reject(request.error);
});
const store = (mode) => base.transaction("ban-nhac", mode).objectStore("ban-nhac");

let loading = null;
/** Mở nơi cất, nạp danh sách vào bộ nhớ. Gọi nhiều lần cũng chỉ chạy một lần. */
export const loadOwn = () => (loading ??= (async () => {
  try {
    const request = indexedDB.open("tap-piano-ban-nhac", 1);
    request.onupgradeneeded = () => request.result.createObjectStore("ban-nhac", { keyPath: "id" });
    base = await asked(request);
    for (const record of await asked(store("readonly").getAll())) memory.set(record.id, record);
    lasting = true;
  } catch {
    base = null;
  }
})());
export const isLasting = () => lasting;

async function keep(record) {
  memory.set(record.id, record);
  if (!base) return false;
  try {
    await asked(store("readwrite").put(record));
    return true;
  } catch {
    return false; // hết chỗ: vẫn mở được cho tới khi đóng trang
  }
}

const cache = new Map(); // id → kết quả đọc
function itemOf(record) {
  return {
    type: "own", id: record.id, title: record.title, credit: `Tệp ${record.file}`, country: null, kinds: ["cua-ban"], levels: [], key: plain(`${record.title} ${record.file}`), record,
    get read() {
      if (!cache.has(record.id)) cache.set(record.id, readScore(record, record.part, record.title));
      return cache.get(record.id);
    },
    get data() {
      return { ...this.read.piece, id: `cua-ban/${record.id}`, title: record.title };
    },
  };
}
export const ownItems = () => [...memory.values()].sort((a, b) => b.added - a.added).map(itemOf);
export const ownItem = (id) => (memory.has(id) ? itemOf(memory.get(id)) : null);

/** @param {File} file @returns {Promise<{id:string, saved:boolean}>} */
export async function openOwn(file) {
  if (file.size > LIMIT) throw new Error("Tệp lớn hơn 10 MB nên trang không mở. Bản nhạc thường nhỏ hơn nhiều.");
  const content = await unpack(new Uint8Array(await file.arrayBuffer()));
  if (content.bytes.length > LIMIT * 2) throw new Error("Bản nhạc bên trong tệp quá lớn.");
  const name = file.name.replace(/\.[^.]+$/, "").replaceAll("_", " ").trim() || "Bản nhạc";
  const result = readScore(content, null, name);
  let number = Date.now();
  while (memory.has(`cua-ban-${number}`)) number++;
  const record = { id: `cua-ban-${number}`, title: result.piece.title, file: file.name.slice(0, 120), kind: content.kind, bytes: content.bytes.slice(), part: null, added: number };
  cache.set(record.id, result);
  return { id: record.id, saved: await keep(record) };
}
export async function changeOwn(id, change) {
  const record = { ...memory.get(id), ...change };
  if ("part" in change) {
    const result = readScore(record, record.part, record.title); // lỗi thì giữ bản cũ
    cache.set(id, result);
  }
  return keep(record);
}
export async function removeOwn(id) {
  memory.delete(id);
  cache.delete(id);
  if (base) await asked(store("readwrite").delete(id));
}
