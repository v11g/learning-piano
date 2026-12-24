/** Danh mục kho bản nhạc: gộp bài trong lộ trình, giai điệu cũ và phần đệm nhạc mới. Chỉ nạp khi mở trang Bản nhạc. */
import { ownItem, ownItems, plain } from "./own.js";
import { LESSONS, LEVELS } from "../course/course.js";
import { PIECES } from "../course/pieces.js";
import { LEVEL_ABOUT, accompany, readVariant, variantId } from "./accompany.js";
import { easyKey } from "./chords.js";
import { AU_MY } from "./songs-au-my.js";
import { HAN } from "./songs-han.js";
import { HOA } from "./songs-hoa.js";
import { NHAT } from "./songs-nhat.js";
import { VIET } from "./songs-viet.js";
import { TUNE_ABOUT, arrange } from "./tune.js";
import { TUNES } from "./tunes.js";

export const COUNTRIES = [["viet", "Việt Nam"], ["hoa", "Trung Quốc"], ["han", "Hàn Quốc"], ["nhat", "Nhật Bản"], ["au-my", "Âu Mỹ"]];
export const KINDS = [["nhac-moi", "Nhạc mới"], ["nhac-phim", "Nhạc phim"], ["dan-ca", "Dân ca, bài hát xưa"], ["giang-sinh", "Giáng sinh"], ["co-dien", "Cổ điển"], ["bai-tap", "Bài tập và gam"], ["cua-ban", "Của bạn"]];
export const YEARS = [["2020", "Từ 2020"], ["2010", "2010 tới 2019"], ["2000", "2000 tới 2009"], ["1990", "1990 tới 1999"], ["truoc", "Trước 1990"]];
export const LEVEL_IDS = LEVELS.map((l) => l.id);
const FOLK = /Dân ca|Đồng dao|Giai điệu|Pierpont|Foster|Bayly|Mason|Gruber|Liliʻuokalani/;

export { plain };
const NOEL = /christmas|snowman|bai-thanh-ca-buon/; // nhạc mới hợp mùa Giáng sinh
const yearOf = (year) => (!year ? null : year >= 2020 ? "2020" : year >= 2010 ? "2010" : year >= 2000 ? "2000" : year >= 1990 ? "1990" : "truoc");
const keyOf = (item) => plain([item.title, item.also, item.credit, item.film, item.writers].filter(Boolean).join(" "));

const songs = [["viet", VIET], ["hoa", HOA], ["han", HAN], ["nhat", NHAT], ["au-my", AU_MY]].flatMap(([country, list]) => list.map((song) => ({
  type: "song", id: song.id, title: song.title, also: song.also, credit: song.artist, writers: song.writers, film: song.film, year: song.year, decade: song.decade,
  country, kinds: ["nhac-moi", ...(song.film ? ["nhac-phim"] : []), ...(NOEL.test(song.id) ? ["giang-sinh"] : [])], levels: LEVEL_IDS, data: song,
})));
const tunes = TUNES.map((tune) => ({
  type: "tune", id: tune.id, title: tune.title, also: tune.also, credit: tune.source, film: tune.film,
  country: tune.country, kinds: [tune.kind, ...(tune.id === "shchedryk" ? ["giang-sinh"] : []), ...(tune.film ? ["nhac-phim"] : [])], levels: LEVEL_IDS, data: tune,
}));
const lessonOf = new Map();
for (const lesson of LESSONS) for (const [id] of lesson.play) if (!lessonOf.has(id)) lessonOf.set(id, lesson);
const pieces = PIECES.filter((piece) => lessonOf.has(piece.id)).map((piece) => ({
  type: "piece", id: piece.id, title: piece.title, credit: piece.source, lesson: lessonOf.get(piece.id),
  country: piece.source ? "au-my" : null, kinds: [!piece.source ? "bai-tap" : FOLK.test(piece.source) ? "dan-ca" : "co-dien", ...(/^(Silent Night|Jingle Bells)/.test(piece.title) ? ["giang-sinh"] : [])], levels: [lessonOf.get(piece.id).level], data: piece,
}));

/** Thứ tự: bài quen trước, bài tập sau cùng. */
export const ITEMS = [...songs, ...tunes, ...pieces.filter((p) => p.credit), ...pieces.filter((p) => !p.credit)].map((item) => ({ ...item, era: yearOf(item.year ?? item.decade), key: keyOf(item) }));
const byId = new Map(ITEMS.map((item) => [item.id, item]));
export const itemById = (id) => byId.get(id) ?? ownItem(id);
export const countAll = () => ITEMS.length + ownItems().length;

/** Bản mở đầu tiên của một bài ở một cấp. Bài chỉ có một vòng hợp âm ngắn thì mở luôn cả bài. */
const isShort = (item) => item.type === "song" && new Set(Object.values(item.data.sections).map((s) => s.bars.join())).size < 3 && Object.values(item.data.sections).every((s) => s.bars.length < 9);
export const variantFor = (item, level) => (item.type === "piece" || item.type === "own" ? "tap" : String(Math.max(0, item.levels.indexOf(level)) + 1) + (isShort(item) ? "d" : ""));
/** Các lựa chọn của một bài. Chữ trong địa chỉ: số mức, "g" là giọng gốc, "d" là đủ cả bài. */
export function read(item, text) {
  if (item.type === "own") return { level: 3, original: true, whole: true };
  if (item.type === "piece") return { level: LEVEL_IDS.indexOf(item.levels[0]) + 1, original: true, whole: true };
  const variant = readVariant(text);
  if (easyKey(item.data.key).shift === 0) variant.original = false; // giọng gốc đã là giọng dễ
  return variant;
}
export const write = (item, variant) => (item.type === "piece" || item.type === "own" ? "tap" : variantId(item.id, variant).split("/").at(-1));
export function pieceOf(item, variant) {
  if (item.type === "song") return accompany(item.data, variant);
  if (item.type === "tune") return arrange(item.data, variant);
  return item.data;
}
export const aboutOf = (item, { level }) => (item.type === "song" ? LEVEL_ABOUT : TUNE_ABOUT)[level];
export { easyKey };

/** @param {{tim?:string, cap?:string, nuoc?:string, loai?:string, nam?:string}} filter */
export function search(filter) {
  const words = plain(filter.tim ?? "").split(/\s+/).filter(Boolean);
  return [...ownItems(), ...ITEMS].filter((item) => (!filter.cap || item.levels.includes(filter.cap)) && (!filter.nuoc || item.country === filter.nuoc)
    && (!filter.loai || item.kinds.includes(filter.loai)) && (!filter.nam || item.era === filter.nam) && words.every((w) => item.key.includes(w)));
}
