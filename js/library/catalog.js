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
export const KINDS = [["nhac-moi", "Nhạc mới"], ["nhac-phim", "Nhạc phim"], ["dan-ca", "Dân ca, bài hát xưa"], ["giang-sinh", "Giáng sinh"], ["co-dien", "Tác phẩm cổ điển"], ["piano-moi", "Piano đương đại"], ["bai-tap", "Bài tập và gam"], ["cua-ban", "Của bạn"]];
/** Hai phần của kho: nhạc nằm trong bài học, và nhạc ngoài bài học. */
export const PARTS = [["mo-rong", "Nhạc mở rộng"], ["bai-hoc", "Nhạc trong bài học"]];
/** Kiểu chơi. Mỗi bài đúng một kiểu; "khac" gom phần còn lại, tên gọi tùy phần của kho. */
export const STYLES = { "mo-rong": [["dem-hat", "Đệm hát"], ["co-dien", "Cổ điển"], ["piano-moi", "Piano đương đại"], ["khac", "Dân ca, bài hát xưa"]], "bai-hoc": [["dem-hat", "Đệm hát"], ["co-dien", "Cổ điển"], ["khac", "Dân ca, bài tập chung"]] };
export const YEARS = [["2020", "Từ 2020"], ["2010", "2010 tới 2019"], ["2000", "2000 tới 2009"], ["1990", "1990 tới 1999"], ["truoc", "Trước 1990"]];
export const LEVEL_IDS = LEVELS.map((l) => l.id);
const FOLK = /Dân ca|Đồng dao|Giai điệu|Pierpont|Foster|Bayly|Mason|Gruber|Liliʻuokalani/;

export { plain };
const NOEL = /christmas|snowman|bai-thanh-ca-buon/; // nhạc mới hợp mùa Giáng sinh
const yearOf = (year) => (!year ? null : year >= 2020 ? "2020" : year >= 2010 ? "2010" : year >= 2000 ? "2000" : year >= 1990 ? "1990" : "truoc");
const keyOf = (item) => plain([item.title, item.also, item.credit, item.film, item.borrowed, item.writers].filter(Boolean).join(" "));

const songs = [["viet", VIET], ["hoa", HOA], ["han", HAN], ["nhat", NHAT], ["au-my", AU_MY]].flatMap(([country, list]) => list.map((song) => ({
  type: "song", id: song.id, title: song.title, also: song.also, credit: song.artist, writers: song.writers, film: song.film, year: song.year, decade: song.decade,
  country, kinds: ["nhac-moi", ...(song.film ? ["nhac-phim"] : []), ...(NOEL.test(song.id) ? ["giang-sinh"] : [])], levels: LEVEL_IDS, data: song,
})));
const tunes = TUNES.map((tune) => ({
  type: "tune", id: tune.id, title: tune.title, also: tune.also, credit: tune.source, film: tune.film, borrowed: tune.borrowed, licence: tune.licence,
  country: tune.country, kinds: [tune.kind, ...(tune.kind === "giang-sinh" ? ["dan-ca"] : []), ...(tune.id === "shchedryk" ? ["giang-sinh"] : []), ...(tune.film ? ["nhac-phim"] : [])], levels: LEVEL_IDS.slice((tune.from ?? 1) - 1), data: tune,
}));
/** Phim đã dùng và bài hát đã mượn giai điệu của tác phẩm trong bài học, để tìm theo tên quen. */
const HEARD = {
  "chopin-20": { borrowed: "Could It Be Magic (Barry Manilow, 1973; Take That, 1992)" },
  "chopin-4": { film: "The Notebook (2004)", borrowed: "Exit Music (Radiohead, 1997)" },
  "clair-de-lune": { film: "Ocean's Eleven (2001), Twilight (2008)" },
  elise: { film: "Immortal Beloved (1994)", borrowed: "I Can (Nas, 2002)" },
  "moonlight-1": { film: "The Pianist (2002)" },
  petzold: { borrowed: "A Lover's Concerto (The Toys, 1965)" },
};
const lessonOf = new Map();
for (const lesson of LESSONS) for (const [id] of lesson.play) if (!lessonOf.has(id)) lessonOf.set(id, lesson);
const pieces = PIECES.filter((piece) => lessonOf.has(piece.id)).map((piece) => ({
  type: "piece", id: piece.id, title: piece.title, credit: piece.source, ...HEARD[piece.id], lesson: lessonOf.get(piece.id),
  country: piece.source ? "au-my" : null, kinds: [!piece.source ? "bai-tap" : FOLK.test(piece.source) ? "dan-ca" : "co-dien", ...(/^(Silent Night|Jingle Bells)/.test(piece.title) ? ["giang-sinh"] : [])], levels: [lessonOf.get(piece.id).level], data: piece,
}));

/** Nhạc mới là phần đệm. Bài trong lộ trình theo nhánh của bài học; bài ở phần chung thì theo tác phẩm. */
const styleOf = (item) => (item.type === "song" ? "dem-hat" : item.lesson?.branch ?? ["co-dien", "piano-moi"].find((kind) => item.kinds.includes(kind)) ?? "khac");
const partOf = (item) => (item.type === "piece" ? "bai-hoc" : "mo-rong");

/** Thứ tự: bài quen trước, bài tập sau cùng. */
export const ITEMS = [...songs, ...tunes, ...pieces.filter((p) => p.credit), ...pieces.filter((p) => !p.credit)].map((item) => ({ ...item, part: partOf(item), style: styleOf(item), era: yearOf(item.year ?? item.decade), key: keyOf(item) }));
const byId = new Map(ITEMS.map((item) => [item.id, item]));
export const itemById = (id) => byId.get(id) ?? ownItem(id);

/** Bản mở đầu tiên của một bài ở một cấp. Bài chỉ có một vòng hợp âm ngắn thì mở luôn cả bài. */
const isShort = (item) => item.type === "song" && new Set(Object.values(item.data.sections).map((s) => s.bars.join())).size < 3 && Object.values(item.data.sections).every((s) => s.bars.length < 9);
export const variantFor = (item, level) => (item.type === "piece" || item.type === "own" ? "tap" : String(LEVEL_IDS.indexOf(item.levels.includes(level) ? level : item.levels[0]) + 1) + (isShort(item) ? "d" : ""));
/** Các lựa chọn của một bài. Chữ trong địa chỉ: số mức, "g" là giọng gốc, "d" là đủ cả bài. */
export function read(item, text) {
  if (item.type === "own") return { level: 3, original: true, whole: true };
  if (item.type === "piece") return { level: LEVEL_IDS.indexOf(item.levels[0]) + 1, original: true, whole: true };
  const variant = readVariant(text);
  if (!item.levels.includes(LEVEL_IDS[variant.level - 1])) variant.level = LEVEL_IDS.indexOf(item.levels[0]) + 1; // bài khó không có mức 1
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

/** @param {{phan?:string, tim?:string, kieu?:string, cap?:string, nuoc?:string, loai?:string, nam?:string}} filter */
export function search(filter) {
  const words = plain(filter.tim ?? "").split(/\s+/).filter(Boolean);
  return [...ownItems(), ...ITEMS].filter((item) => (!filter.phan || partOf(item) === filter.phan) && (!filter.kieu || item.style === filter.kieu) && (!filter.cap || item.levels.includes(filter.cap)) && (!filter.nuoc || item.country === filter.nuoc)
    && (!filter.loai || item.kinds.includes(filter.loai)) && (!filter.nam || item.era === filter.nam) && words.every((w) => item.key.includes(w)));
}
const STYLE_OF_KIND = { "nhac-moi": "dem-hat", "dan-ca": "khac", "co-dien": "co-dien" }; // trong nhạc mở rộng, ba loại này trùng với kiểu chơi
/** Bộ lọc khi sang phần kia: bỏ những ô mà phần đó không có. Nhạc trong bài học không chia theo nước và năm. */
export function filterFor(part, filter) {
  const lesson = part === "bai-hoc";
  if (!lesson && STYLE_OF_KIND[filter.loai]) filter = { ...filter, loai: undefined, kieu: STYLE_OF_KIND[filter.loai] }; // địa chỉ cũ: loai=nhac-moi, dan-ca, co-dien
  return { ...filter, phan: part, nuoc: lesson ? undefined : filter.nuoc, nam: lesson ? undefined : filter.nam, loai: kindsOf(part).some(([id]) => id === filter.loai) ? filter.loai : undefined };
}
export const kindsOf = (part) => KINDS.filter(([id]) => (part === "bai-hoc" ? ["dan-ca", "giang-sinh", "co-dien", "bai-tap"] : ["nhac-phim", "giang-sinh", "cua-ban"]).includes(id));
/** Địa chỉ không ghi phần (kể cả địa chỉ cũ) thì mở Nhạc mở rộng, trừ khi chỉ phần kia có bài khớp. */
export const partFor = (filter) => (PARTS.some(([id]) => id === filter.phan) ? filter.phan : !search({ ...filter, phan: "mo-rong" }).length && search({ ...filter, phan: "bai-hoc" }).length ? "bai-hoc" : "mo-rong");
