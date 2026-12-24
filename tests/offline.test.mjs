/** sw.js trong một trình duyệt giả: giữ đủ tệp, chạy khi mất mạng, và chuyển từ bản cũ sang bản mới. */
import assert from "node:assert/strict";
import { webcrypto, createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import vm from "node:vm";
import { listFiles } from "../tools/make-offline.mjs";

const root = fileURLToPath(new URL("..", import.meta.url));
const source = readFileSync(`${root}sw.js`, "utf8");
const SCOPE = "https://example.test/learning-piano/";
const hash = (text) => createHash("sha256").update(text).digest("hex").slice(0, 16);

/** Kho lưu dùng chung giữa hai bản, như trong trình duyệt thật. */
function makeCaches() {
  const store = new Map();
  const cache = {
    match: async (key) => store.get(key.url ?? key)?.clone(),
    put: async (key, response) => void store.set(key, response),
    keys: async () => [...store.keys()].map((url) => ({ url })),
    delete: async (request) => store.delete(request.url),
  };
  return { store, open: async () => cache };
}
function worker({ code = source, caches, server }) {
  const handlers = {};
  const fetched = [];
  const self = { registration: { scope: SCOPE }, clients: { claim: async () => {} }, skipped: false, skipWaiting() { this.skipped = true; }, addEventListener: (type, fn) => (handlers[type] = fn) };
  const fetch = async (request) => {
    const path = new URL(request.url ?? request).pathname.slice("/learning-piano/".length);
    fetched.push(path);
    return server(path);
  };
  vm.runInNewContext(code, { self, caches, fetch, URL, Response, crypto: webcrypto, Uint8Array });
  const wait = async (type) => {
    let promise;
    handlers[type]({ waitUntil: (p) => (promise = p) });
    await promise;
  };
  const get = async (path, method = "GET") => {
    let answer = null;
    handlers.fetch({ request: { url: new URL(path, SCOPE).href, method }, respondWith: (p) => (answer = p) });
    return answer && (await answer);
  };
  return { self, handlers, fetched, install: () => wait("install"), activate: () => wait("activate"), get };
}
const disk = (path) => new Response(readFileSync(root + path), { headers: { "Content-Type": "text/plain" } });
const dead = () => { throw new TypeError("mất mạng"); };
const small = (files) => source.replace(/const FILES = \{[\s\S]*?\n\};/, () => `const FILES = ${JSON.stringify(Object.fromEntries(Object.entries(files).map(([k, v]) => [k, hash(v)])))};`);

test("danh sách trong sw.js khớp với tệp trên đĩa (nếu lỗi: chạy node tools/make-offline.mjs)", () => {
  const written = JSON.parse(source.match(/const FILES = (\{[\s\S]*?\n\});/)[1]);
  assert.deepEqual(written, listFiles());
  for (const path of ["index.html", "js/main.js", "js/view/stage3d.js", "assets/note-model.json", "assets/piano/C4.mp3", "sheets/ban-nhac-tap-piano.pdf"]) {
    assert.ok(path in written, path);
  }
});

test("manifest đủ điều kiện cài đặt, mọi đường dẫn tương đối", () => {
  const manifest = JSON.parse(readFileSync(`${root}manifest.webmanifest`, "utf8"));
  assert.equal(new URL(manifest.start_url, `${SCOPE}manifest.webmanifest`).href, SCOPE);
  assert.equal(new URL(manifest.scope, `${SCOPE}manifest.webmanifest`).href, SCOPE);
  for (const size of ["192x192", "512x512"]) assert.ok(manifest.icons.some((i) => i.sizes === size && !i.purpose));
  assert.ok(manifest.icons.some((i) => i.purpose === "maskable"));
  for (const { src, sizes, type } of manifest.icons) {
    assert.ok(existsSync(root + src), src);
    if (type === "image/png") assert.equal(`${readFileSync(root + src).readUInt32BE(16)}x${readFileSync(root + src).readUInt32BE(20)}`, sizes);
  }
  const html = readFileSync(`${root}index.html`, "utf8");
  for (const [, href] of html.matchAll(/(?:href|src)="([^"]+)"/g)) assert.ok(existsSync(root + href), href);
});

test("cài xong thì mở được mọi tệp khi mất mạng", async () => {
  const caches = makeCaches();
  await worker({ caches, server: disk }).install();
  const offline = worker({ caches, server: dead });
  for (const path of ["", "index.html", ...Object.keys(listFiles())]) assert.equal((await offline.get(path)).status, 200, path);
  assert.deepEqual(offline.fetched, []);
  assert.equal(await offline.get("README.md"), null); // ngoài danh sách thì để trình duyệt tự lo
  assert.equal(await offline.get("index.html", "POST"), null);
});

test("bản mới chỉ tải tệp đã đổi, bản cũ vẫn chạy tới khi được cho phép", async () => {
  const caches = makeCaches();
  const v1 = { "index.html": "một", "js/a.js": "a", "js/bo.js": "bỏ" };
  const v2 = { "index.html": "hai", "js/a.js": "a", "js/moi.js": "mới" };
  const serve = (files) => (path) => new Response(files[path]);
  const old = worker({ code: small(v1), caches, server: serve(v1) });
  await old.install();
  await old.activate();
  const next = worker({ code: small(v2), caches, server: serve(v2) });
  await next.install();
  assert.deepEqual(next.fetched.sort(), ["index.html", "js/moi.js"]);
  assert.equal(next.self.skipped, false);
  assert.equal(await (await old.get("")).text(), "một"); // đang tập dở vẫn là bản cũ
  assert.equal(await (await old.get("js/bo.js")).text(), "bỏ");
  next.handlers.message({ data: "cap-nhat" });
  assert.equal(next.self.skipped, true);
  await next.activate();
  assert.equal(await (await next.get("")).text(), "hai");
  assert.equal(caches.store.size, 3);
});

test("máy chủ còn giữ tệp cũ thì bỏ lần cài đó, không trộn hai bản", async () => {
  const caches = makeCaches();
  const next = worker({ code: small({ "index.html": "hai" }), caches, server: () => new Response("một") });
  await assert.rejects(next.install(), /chưa phải bản mới/);
  assert.equal(caches.store.size, 0);
});
