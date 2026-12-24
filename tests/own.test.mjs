/** Bản nhạc người dùng tự mở: đọc MusicXML, MXL, MIDI, và giao diện mở, đổi tên, bỏ. */
import assert from "node:assert/strict";
import { test } from "node:test";
import { deflateRawSync } from "node:zlib";
import { fakeBrowser } from "./fake-browser.mjs";

const { window, settle, run } = fakeBrowser();
const app = window.document.getElementById("app");
const { buildScore, QUARTER } = await import("../js/practice/score.js");
const { parseXml, playOrder, readMusicXml } = await import("../js/library/open/musicxml.js");
const { readMidi } = await import("../js/library/open/midi.js");
const { spell, pitchText } = await import("../js/library/open/write.js");
const own = await import("../js/library/own.js");

const note = (step, octave, duration, type, more = "") => `<note><pitch><step>${step[0]}</step>${step[1] ? `<alter>${step[1] === "#" ? 1 : -1}</alter>` : ""}<octave>${octave}</octave></pitch><duration>${duration}</duration>${more.includes("<voice>") ? "" : "<voice>1</voice>"}<type>${type}</type>${more}</note>`;
const head = (time = [4, 4], fifths = 0, more = "") => `<attributes><divisions>12</divisions><key><fifths>${fifths}</fifths></key><time><beats>${time[0]}</beats><beat-type>${time[1]}</beat-type></time>${more}</attributes>`;
const file = (measures, { title = "Bài thử", parts = [""] } = {}) => `<?xml version="1.0"?><!DOCTYPE score-partwise PUBLIC "-//Recordare//DTD MusicXML 3.1 Partwise//EN" "http://www.musicxml.org/dtds/partwise.dtd"><score-partwise><work><work-title>${title}</work-title></work><part-list>${parts.map((name, i) => `<score-part id="P${i}"><part-name>${name}</part-name></score-part>`).join("")}</part-list>${parts.map((_, i) => `<part id="P${i}">${measures.map((m, k) => `<measure number="${k + 1}">${m}</measure>`).join("")}</part>`).join("")}</score-partwise>`;
const open = (text, part = null) => {
  const result = readMusicXml(parseXml(text), part, "Tên tệp");
  const score = buildScore({ ...result.piece, id: "thu" });
  return { ...result, score, notes: score.steps.flatMap((s) => s.notes.map((n) => `${s.start / QUARTER}:${n.midi}`)) };
};
const whole = (step, octave = 4) => note(step, octave, 48, "whole");

test("đọc nhịp lấy đà, chùm ba, dấu nối, bỏ nốt hoa mỹ và báo lại", () => {
  const { piece, notes, report, score } = open(file([
    `${head([3, 4], 1)}${note("D", 4, 12, "quarter")}`,
    `${[["G", 4], ["A", 4], ["B", 4]].map(([s, o]) => note(s, o, 4, "eighth", "<time-modification><actual-notes>3</actual-notes><normal-notes>2</normal-notes></time-modification>")).join("")}<note><grace/><pitch><step>C</step><octave>5</octave></pitch><voice>1</voice><type>eighth</type></note>${note("F#", 4, 24, "half", '<tie type="start"/>')}`,
    `${note("F#", 4, 36, "half", '<tie type="stop"/><dot/>')}`,
  ]));
  assert.equal(piece.pickup, 1);
  assert.equal(piece.key, "G");
  assert.equal(score.measures.length, 3);
  assert.deepEqual(notes.map((n) => n.replace(/(\.\d\d)\d+/, "$1")), ["0:62", "1:67", "1.33:69", "1.66:71", "2:66"]);
  assert.ok(report.some((r) => r.startsWith("Bỏ 1 nốt hoa mỹ")));
});

test("đoạn lặp và ô kết được viết liền, dấu lặp hỏng thì không làm sót ô nào", () => {
  const forward = '<barline location="left"><repeat direction="forward"/></barline>';
  const end = (n, repeat) => `<barline location="right"><ending number="${n}" type="stop"/>${repeat ? '<repeat direction="backward"/>' : ""}</barline>`;
  const start = (n) => `<barline location="left"><ending number="${n}" type="start"/></barline>`;
  const { notes, report } = open(file([head() + whole("C"), forward + whole("D"), start(1) + whole("E") + end(1, true), start(2) + whole("F") + end(2), whole("G")]));
  assert.deepEqual(notes, ["0:60", "4:62", "8:64", "12:62", "16:65", "20:67"]);
  assert.ok(report.includes("Các đoạn lặp được viết liền ra."));
  const bar = (o = {}) => ({ start: false, end: 0, endings: null, ...o });
  // Ngoặc kết 1 ngắn hơn đoạn kết thật
  assert.deepEqual(playOrder([bar(), bar({ endings: [1] }), bar({ end: 2 }), bar({ endings: [2] }), bar()]), [0, 1, 2, 0, 3, 4]);
  assert.equal(playOrder([bar(), bar({ endings: [2] }), bar()]), null);
});

test("hai khuông vào hai tay, nhiều bè vẫn đủ nốt, nhạc cụ dời giọng ra đúng phím", () => {
  const voice = (n, staff) => `<voice>${n}</voice><staff>${staff}</staff>`;
  const back = "<backup><duration>48</duration></backup>";
  const { piece, notes } = open(file([`${head([4, 4], 0, "<staves>2</staves>")}${note("E", 5, 48, "whole", voice(1, 1))}${back}${note("C", 5, 24, "half", voice(2, 1))}${note("B", 4, 24, "half", voice(2, 1))}${back}${note("G", 4, 24, "half", voice(3, 1))}${note("G", 4, 24, "half", voice(3, 1))}${back}${note("C", 3, 48, "whole", voice(5, 2))}`]));
  assert.ok(piece.L.includes("c1"));
  assert.deepEqual([...notes].sort(), ["0:48", "0:67", "0:72", "0:76", "2:67", "2:71"]);
  const clarinet = open(file([`${head([4, 4], 2, "<transpose><diatonic>-1</diatonic><chromatic>-2</chromatic></transpose>")}${whole("D", 5)}`]));
  assert.deepEqual(clarinet.notes, ["0:72"]);
  assert.equal(clarinet.piece.key, "C");
});

test("đổi nhịp, đổi giọng, ô thiếu phách", () => {
  const { score } = open(file([head() + whole("C"), head([3, 4], -3) + note("E", 4, 36, "half", "<dot/>"), note("E", 4, 12, "quarter")]));
  assert.deepEqual(score.measures.map((m) => [m.start / QUARTER, m.meter.beats, m.meter.key]), [[0, 4, "C"], [4, 3, "Eb"], [7, 3, "Eb"]]);
});

test("tên nốt theo giọng", () => {
  assert.deepEqual([[61, 2], [61, -4], [66, 0], [70, 0], [59, -6]].map(([m, f]) => pitchText(spell(m, f))), ["cis'", "des'", "fis'", "bes'", "ces'"]);
});

const midi = (events, { tempo = 500000 } = {}) => {
  const body = [0, 0xff, 0x51, 3, tempo >> 16, (tempo >> 8) & 255, tempo & 255];
  let at = 0;
  for (const [tick, ...bytes] of events) {
    const wait = tick - at;
    body.push(...(wait > 127 ? [128 | (wait >> 7), wait & 127] : [wait]), ...bytes);
    at = tick;
  }
  body.push(0, 0xff, 0x2f, 0);
  const size = (n) => [n >> 24, n >> 16, n >> 8, n].map((x) => x & 255);
  return new Uint8Array([..."MThd"].map((c) => c.charCodeAt(0)).concat(size(6), [0, 0, 0, 1, 0, 96], [..."MTrk"].map((c) => c.charCodeAt(0)), size(body.length), body));
};
test("MIDI: chia hai tay, làm tròn bản thu tay và nói rõ", () => {
  const list = [];
  [[0, 48, 90], [0, 72, 40], [52, 74, 44], [99, 76, 90], [195, 43, 180], [190, 71, 92], [290, 67, 90]].forEach(([at, key, length]) => list.push([at, 0x90, key, 80], [at + length, 0x80, key, 0]));
  const { piece, report } = readMidi(midi(list.sort((a, b) => a[0] - b[0])), null, "Thu tay");
  const score = buildScore({ ...piece, id: "thu" });
  assert.deepEqual(score.steps.map((s) => [s.start / QUARTER, s.notes.map((n) => n.midi).sort()]), [[0, [48, 72]], [0.5, [74]], [1, [76]], [2, [43, 71]], [3, [67]]]);
  assert.deepEqual([...new Set(score.steps.flatMap((s) => s.notes.filter((n) => n.hand === "L").map((n) => n.midi)))], [48, 43]);
  assert.equal(piece.tempo, 120);
  assert.ok(report.some((r) => r.includes("bản thu tay")));
});

const zip = (name, text) => {
  const files = [["META-INF/container.xml", `<container><rootfiles><rootfile full-path="${name}"/></rootfiles></container>`], [name, text]];
  const chunks = [];
  const central = [];
  let at = 0;
  for (const [path, body] of files) {
    const data = deflateRawSync(Buffer.from(body));
    const local = Buffer.alloc(30);
    local.writeUInt32LE(0x04034b50, 0);
    local.writeUInt16LE(8, 8);
    local.writeUInt16LE(path.length, 26);
    const entry = Buffer.alloc(46);
    entry.writeUInt32LE(0x02014b50, 0);
    entry.writeUInt16LE(8, 10);
    entry.writeUInt32LE(data.length, 20);
    entry.writeUInt16LE(path.length, 28);
    entry.writeUInt32LE(at, 42);
    chunks.push(local, Buffer.from(path), data);
    central.push(entry, Buffer.from(path));
    at += 30 + path.length + data.length;
  }
  const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0);
  end.writeUInt16LE(2, 10);
  end.writeUInt32LE(at, 16);
  return Buffer.concat([...chunks, ...central, end]);
};
const upload = (name, data) => ({ name, size: data.length, arrayBuffer: async () => new Uint8Array(Buffer.from(data)).buffer });

test("tệp lạ bị từ chối bằng lời giải thích", async () => {
  await own.loadOwn();
  const says = (name, data, pattern) => assert.rejects(own.openOwn(upload(name, data)), pattern);
  await says("a.pdf", "%PDF-1.4", /bản in hoặc ảnh chụp/);
  await says("a.xml", "<html></html>", /không phải bản nhạc/);
  await says("a.xml", '<!DOCTYPE x [<!ENTITY a "b">]><score-partwise/>', /khai báo lạ/);
  await says("a.xml", "<score-partwise><part>", /hỏng/);
  await says("a.mid", "MThd1234", /MIDI/);
  await says("a.mxl", "PK\x03\x04xxxxxxxxxxxxxxxxxxxxxxxxxxxx", /hỏng/);
  await says("a.xml", file([head()]), /không có nốt/);
  assert.equal(own.ownItems().length, 0);
});

test("mở, xem, tập, đổi tên và bỏ một tệp, chữ trong tệp không thành mã trang", async () => {
  const go = async (hash) => {
    window.location.hash = hash;
    window.dispatchEvent(new window.Event("hashchange"));
    await wait();
  };
  const wait = async () => {
    for (let i = 0; i < 12; i++) await settle();
    run(0.1);
  };
  await import("../js/main.js");
  await go("#/ban-nhac");
  await wait();
  const input = app.querySelector(".own-open input");
  const choose = async (data) => {
    Object.defineProperty(input, "files", { value: [data], configurable: true });
    input.dispatchEvent(new window.Event("change"));
    await wait();
  };
  await choose(upload("x.pdf", "%PDF"));
  assert.match(app.querySelector(".own-answer").textContent, /bản in/);
  const until = async (ready) => {
    for (let i = 0; i < 300 && !ready(); i++) await new Promise((done) => setTimeout(done, 10));
  };
  await choose(upload("bai cua toi.mxl", zip("bai.xml", file([head() + whole("C"), whole("E")], { title: "&lt;img src=x onerror=alert(1)&gt;", parts: ["Hát", "Đàn", "Trống"] }))));
  await until(() => window.location.hash.includes("cua-ban"));
  assert.match(window.location.hash, /^#\/ban-nhac\/cua-ban-\d+/);
  await go(window.location.hash);
  assert.equal(app.querySelector("h1").textContent, "<img src=x onerror=alert(1)>");
  assert.equal(app.querySelector("main img"), null);
  assert.ok(app.querySelectorAll(".sheet-line").length >= 1);
  const select = app.querySelector(".own-part select");
  assert.equal(select.options.length, 4);
  select.value = "1";
  select.dispatchEvent(new window.Event("change"));
  await wait();
  assert.match(app.querySelector(".own-panel ul").textContent, /đang lấy bè "Đàn"/);
  app.querySelector(".own-rename input").value = "Bài mẫu";
  app.querySelector(".own-rename").dispatchEvent(new window.Event("submit", { cancelable: true }));
  await wait();
  assert.equal(app.querySelector("h1").textContent, "Bài mẫu");
  const practice = app.querySelector(".sheet-actions a").getAttribute("href");
  const page = window.location.hash;
  await go(practice);
  assert.ok(app.querySelector(".notation"));
  await go("#/ban-nhac?loai=cua-ban");
  assert.equal(app.querySelectorAll(".sheets li").length, 1);
  assert.equal(app.querySelector(".sheet-group h2").textContent, "Của bạn 1");
  await go(page);
  app.querySelector(".own-remove .danger").click();
  await wait();
  assert.equal(own.ownItems().length, 0);
});
