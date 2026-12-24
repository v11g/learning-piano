/** Hỏi loại đàn, nối đàn điện qua một thiết bị MIDI giả, ghi lại một lượt tập. */
import assert from "node:assert/strict";
import { test } from "node:test";
import { fakeBrowser } from "./fake-browser.mjs";
import { readRecording } from "./listening/read-recording.mjs";

const { window, clock, run, settle } = fakeBrowser();
const app = window.document.getElementById("app");
const inputs = new Map();
const access = { inputs, onstatechange: null };
let asked = 0;
navigator.requestMIDIAccess = async () => (asked++, access);
let permission = "prompt";
Object.defineProperty(navigator, "permissions", { value: { query: async () => ({ state: permission }) }, configurable: true });

const { hub } = await import("../js/input/hub.js");
const { settings, pieceRecord } = await import("../js/store.js");
const { fromAudio } = await import("../js/practice/match.js");
await import("../js/main.js");

const go = async (hash) => {
  window.location.hash = hash;
  window.dispatchEvent(new window.Event("hashchange"));
  await settle();
  await settle();
  run(0.1);
  assert.doesNotMatch(app.textContent, /\b(null|undefined|NaN)\b/);
};
const button = (text) => [...app.querySelectorAll("main button")].find((b) => b.textContent.includes(text) && !b.hidden);
const plug = (name) => {
  const port = { name, state: "connected", onmidimessage: null };
  inputs.set(name, port);
  access.onstatechange?.();
  return port;
};
const key = (port, midi, on = true) => port.onmidimessage({ data: [on ? 0x90 : 0x80, midi, on ? 80 : 0], timeStamp: clock.time * 1000 });

test("lần đầu hỏi đàn điện hay đàn cơ, mỗi loại có cách nối riêng", async () => {
  await go("#/");
  const card = app.querySelector(".instrument");
  assert.match(card.querySelector("h2").textContent, /đàn điện hay đàn cơ/);
  assert.ok(card.compareDocumentPosition(app.querySelector(".hero")) & 4, "hỏi trước, nằm trên bài học");
  button("Đàn cơ").click();
  assert.match(card.textContent, /micro hướng về dây đàn/);
  assert.equal(button("Nối đàn điện"), undefined);
  button("Đàn điện").click();
  assert.match(card.textContent, /USB to Host/);
  assert.ok(button("Nối đàn điện").classList.contains("primary"));
  await go("#/cai-dat");
  assert.match(app.querySelector(".instrument h2").textContent, /Đàn của bạn/);
});

test("cổng ảo của hệ điều hành không bị coi là đàn", async () => {
  await go("#/");
  plug("Midi Through Port-0");
  button("Nối đàn điện").click();
  await settle();
  assert.equal(asked, 1);
  assert.equal(hub.source, null);
  assert.match(app.querySelector(".input-note").textContent, /Chưa thấy đàn nào/);
});

test("cắm đàn vào là nhận ngay, bấm phím thì hiện tên nốt, và chấm chặt từng phím", async () => {
  const piano = plug("Đàn thử P-1");
  assert.equal(hub.source, "midi");
  assert.match(app.querySelector(".linked").textContent, /Đã nối Đàn thử P-1/);
  key(piano, 60);
  assert.match(app.querySelector(".linked").textContent, /Vừa bấm Đô/);
  assert.equal(button("Bật micro"), undefined, "đã nối dây thì không cần micro");

  await go("#/bai/nam-not-khoa-sol/nam-not-phai/R");
  assert.match(app.querySelector(".input-status").textContent, /Đàn thử P-1/);
  const line = [60, 62, 64, 65, 67, 67, 67, 65, 64, 62, 60, 60, 60, 64, 67, 64, 60];
  for (const midi of line) {
    clock.time += 0.4;
    key(piano, midi);
    key(piano, midi, false);
  }
  run(0.1);
  assert.match(app.querySelector(".result h2").textContent, /Đúng cả 17 lượt bấm/);
  assert.equal(pieceRecord("nam-not-phai").best["R/wait"].accuracy, 1);

  button("Chơi lại").click();
  clock.time += 0.4;
  key(piano, 61);
  assert.match(app.querySelector(".coach").textContent, /vừa đánh/);

  inputs.get("Đàn thử P-1").state = "disconnected";
  access.onstatechange();
  assert.match(app.querySelector(".coach").textContent, /Mất kết nối đàn điện/);
});

test("lần sau mở lại, còn quyền thì tự nối, không hỏi", async () => {
  hub.midi = null;
  await hub.reconnectMidi();
  assert.equal(asked, 1, "chưa cho phép hẳn thì đợi người dùng bấm");
  permission = "granted";
  await hub.reconnectMidi();
  assert.equal(asked, 2);
});

test("ghi lại lượt chơi: chỉ khi bấm, tệp có tiếng và cách chấm", async () => {
  hub.midiNames = [];
  const calls = [];
  hub.mic = { close() {}, record: () => calls.push("ghi"), stopRecording: async () => ({ samples: new Int16Array(4800), start: 0, sampleRate: 48000, settings: { noiseSuppression: false } }) };
  await go("#/bai/nam-not-khoa-sol/nam-not-phai/R");
  assert.equal(calls.length, 0);
  button("Ghi lại lượt chơi").click();
  assert.equal(calls.length, 1);
  assert.match(app.querySelector(".coach").textContent, /không gửi đi đâu/);
  let saved;
  window.URL.createObjectURL = (blob) => ((saved = blob), "blob:tep");
  globalThis.URL.createObjectURL = window.URL.createObjectURL;
  const line = [60, 62, 64, 65, 67, 67, 67, 65, 64, 62, 60, 60, 60, 64, 67, 64, 60];
  for (const midi of line) {
    clock.time += 0.5;
    const probs = new Float32Array(73);
    probs[midi - 28] = 0.98;
    const event = { time: clock.time, probs, rises: new Float32Array(73).fill(20), glitch: false };
    hub.log?.push(event);
    hub.dispatchEvent(new CustomEvent("heard", { detail: { ...fromAudio(event, 28), source: "mic" } }));
  }
  await settle();
  const link = app.querySelector(".recording a");
  assert.equal(link.getAttribute("href"), "blob:tep");
  const { samples, details } = readRecording(new Uint8Array(await saved.arrayBuffer()));
  assert.equal(samples.length, 4800);
  assert.equal(details.piece, "nam-not-phai");
  assert.equal(details.heard.length, 17);
  assert.equal(details.judged.filter((j) => j.advanced).length, 17);
  assert.equal(details.steps.length, 17);
});
