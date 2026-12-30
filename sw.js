/**
 * Giữ cả ứng dụng trong máy để chạy khi không có mạng.
 * Danh sách bên dưới do tools/make-offline.mjs ghi, kèm mã băm từng tệp. Tệp nào đổi thì mã đổi, sw.js đổi theo,
 * và trình duyệt nhận ra có bản mới. Bản mới tải ngầm, chờ người dùng bấm Cập nhật rồi mới thay bản đang chạy.
 */
// <danh-sach>
const VERSION = "0e83743";
const FILES = {
  "assets/icon.svg": "70582ef5e12f6a62",
  "assets/icons/apple-touch-icon.png": "ac4e52329663860c",
  "assets/icons/icon-192.png": "c601b7291e7c01fa",
  "assets/icons/icon-512.png": "8f490b1b00e9bf5a",
  "assets/icons/icon-maskable-512.png": "7e54259621346883",
  "assets/note-model.json": "5884e97b346cd2d7",
  "assets/piano/A2.mp3": "e6feb992e3d58eeb",
  "assets/piano/A3.mp3": "02cf4a824678ef31",
  "assets/piano/A4.mp3": "4417fd8910d22458",
  "assets/piano/A5.mp3": "01a729dc9dbfe4e1",
  "assets/piano/A6.mp3": "c3d3b765c79bfc0b",
  "assets/piano/C2.mp3": "9393b538fb7a9952",
  "assets/piano/C3.mp3": "619e8215dff5f7b0",
  "assets/piano/C4.mp3": "37db17475dbdaeb6",
  "assets/piano/C5.mp3": "b47c092429b4dfd3",
  "assets/piano/C6.mp3": "a59e14c4aca6b604",
  "assets/piano/Ds2.mp3": "30d62e3c35eb80c2",
  "assets/piano/Ds3.mp3": "61bac6cce5478f72",
  "assets/piano/Ds4.mp3": "d19a95f1c72fada5",
  "assets/piano/Ds5.mp3": "e1823345de5e4a9d",
  "assets/piano/Ds6.mp3": "af04b2be679cbe16",
  "assets/piano/Fs2.mp3": "8fd664ca5b03f943",
  "assets/piano/Fs3.mp3": "5fab86026b418855",
  "assets/piano/Fs4.mp3": "146c503d21a31e33",
  "assets/piano/Fs5.mp3": "58235e2a5760d430",
  "assets/piano/Fs6.mp3": "c56176a960ef50e7",
  "css/app.css": "b17a055a32a0e888",
  "css/fonts.css": "19f6eb4c6eb64cef",
  "index.html": "5567b39db639bf49",
  "js/audio/capture-worklet.js": "b1e8ec1f4c28027f",
  "js/audio/engine.js": "2c1074c7ab02b196",
  "js/audio/features.js": "a4f15c9a0e9f99e8",
  "js/audio/fft.js": "f96a52af6f75e5e7",
  "js/audio/listener-worker.js": "6e234755e47eded6",
  "js/audio/microphone.js": "a49eedf5ec247b8a",
  "js/audio/note-listener.js": "d4cb094b2af967a9",
  "js/audio/note-model.js": "4fc7b0a5aba0f39f",
  "js/audio/player.js": "5cb646181bef03a4",
  "js/audio/recording.js": "9a1a6919ddffe485",
  "js/course/course-cao-cap.js": "5cf6f367f4b74046",
  "js/course/course-parts.js": "3e36d0a632791fc9",
  "js/course/course-trung-cap.js": "8995b9f7cb981ad0",
  "js/course/course.js": "77eb941bd2be1a3f",
  "js/course/gam.js": "6cbcde095c650fd8",
  "js/course/level-tests.js": "2e091df6221fff8a",
  "js/course/path.js": "864859d1f2768f99",
  "js/course/pieces-cao-cap.js": "bfc693736791c0d5",
  "js/course/pieces-trung-cap.js": "a8774d076b95d36f",
  "js/course/pieces.js": "584770ced490aff5",
  "js/course/placement.js": "61025f96f2caee8b",
  "js/course/sheet-pages.js": "7f27efd6b5a70a3b",
  "js/input/computer-keys.js": "27795b3b61be48c5",
  "js/input/hub.js": "2fb7832b0d50c0ca",
  "js/library/accompany.js": "17f5afb7530544d8",
  "js/library/catalog.js": "43b7dad54dd7b3f2",
  "js/library/chords.js": "32c3f84775722616",
  "js/library/open/midi.js": "6f9413ff007cd708",
  "js/library/open/musicxml.js": "9637d9265b784f75",
  "js/library/open/write.js": "794272f639cc3286",
  "js/library/open/zip.js": "556191b4ea6a345f",
  "js/library/own.js": "4d9f73aec14e84c0",
  "js/library/songs-au-my.js": "7fff40daf410a7da",
  "js/library/songs-han.js": "68762fd32d6296ff",
  "js/library/songs-hoa.js": "2f61ce5381d642ca",
  "js/library/songs-nhat.js": "4d338922cc6da697",
  "js/library/songs-viet.js": "65de5f834993a3e9",
  "js/library/tune.js": "2c22c6522fe0b1b6",
  "js/library/tunes.js": "e538fa211e319888",
  "js/main.js": "15041257806c8c89",
  "js/offline.js": "a49078095099ab61",
  "js/practice/fingering.js": "78156f1abf1f09dc",
  "js/practice/match.js": "74f7b6e8b5a6d372",
  "js/practice/score.js": "dd04b15ab8f6d409",
  "js/store.js": "a61494988a70f023",
  "js/theory/topics.js": "2ae23b0421d3df0b",
  "js/view/advance.js": "59c6492e8403d35c",
  "js/view/app-section.js": "cfc5c92d3f36146e",
  "js/view/beat-visual.js": "f298c3aa1fcd499c",
  "js/view/branch-view.js": "e9825c75ea35eb60",
  "js/view/check.js": "3c47776e98821874",
  "js/view/dom.js": "ac9af12b64af756a",
  "js/view/drills-view.js": "9a16928e1183c43c",
  "js/view/ear-view.js": "de552cb25e5fca22",
  "js/view/focus.js": "4d1faed24d823561",
  "js/view/home-view.js": "3c72a204fb5f47a3",
  "js/view/input-bar.js": "d7ac3c94f964970d",
  "js/view/install.js": "bc9f8fdbf1ce50c0",
  "js/view/instrument.js": "6f3bf39bd8b65616",
  "js/view/keyboard-layout.js": "c8ff70c604869d65",
  "js/view/lesson-view.js": "8877655dfdfb3b7b",
  "js/view/level-view.js": "de0c5477b31960b3",
  "js/view/listen-view.js": "ed5f3b28b6644a1b",
  "js/view/notation.js": "3a609a1065ef9055",
  "js/view/path-view.js": "00ae2bb5b6b97faf",
  "js/view/placement-view.js": "2cb2f438ed54e0f2",
  "js/view/practice-view.js": "cd37f3f27043cbe8",
  "js/view/settings-view.js": "614d2a4a29fb697d",
  "js/view/sheet-lines.js": "fa20e05400b26ce0",
  "js/view/sheet-view.js": "ede6f252098cd27c",
  "js/view/sheets-view.js": "d4527aa8101c0be0",
  "js/view/shell.js": "ab103d2e8bd394ac",
  "js/view/stage-names.js": "08551580c2ff9a37",
  "js/view/stage2d.js": "b9fcd076a5ef8c85",
  "js/view/stage3d.js": "047a5265c0a96cd9",
  "js/view/test-view.js": "21de5c7781a95d85",
  "js/view/theory-view.js": "c56d506de95c63e4",
  "js/view/theory-visuals.js": "82eee82cd1c2db65",
  "js/view/try-keys.js": "e91a43200319cc1d",
  "js/view/visuals.js": "9a1260163ac36b32",
  "manifest.webmanifest": "5d0eafb16ed82fe0",
  "selftest.html": "6872c05044aa9e80",
  "sheets/ban-nhac-tap-piano.pdf": "49f5d84af41d185e",
  "vendor/fonts/OFL.txt": "0bd4db1cda123af9",
  "vendor/fonts/be-vietnam-pro-latin-400-normal.woff2": "03d1b589cff172e1",
  "vendor/fonts/be-vietnam-pro-latin-600-normal.woff2": "9503dec2a7c532c8",
  "vendor/fonts/be-vietnam-pro-latin-800-normal.woff2": "7c5d0871188c0933",
  "vendor/fonts/be-vietnam-pro-vietnamese-400-normal.woff2": "dc085e2fba3414e5",
  "vendor/fonts/be-vietnam-pro-vietnamese-600-normal.woff2": "97658c6f9a384f29",
  "vendor/fonts/be-vietnam-pro-vietnamese-800-normal.woff2": "26b241d1d5f489c8",
  "vendor/three.LICENSE.txt": "4c40a1ef62450b85",
  "vendor/three.module.min.js": "ecd9f6b9bc1a12ef",
  "vendor/vexflow-bravura.js": "32bc0a820abefb71",
  "vendor/vexflow.LICENSE.txt": "f5b8d8a302220da8"
};
// </danh-sach>

const CACHE = "tap-piano";
const scope = new URL(self.registration.scope);
const keyOf = (path) => new URL(`${path}?h=${FILES[path]}`, scope).href;

async function hash(bytes) {
  const digest = new Uint8Array(await crypto.subtle.digest("SHA-256", bytes));
  return [...digest.slice(0, 8)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

/** Tải các tệp chưa có. Tệp không đúng mã băm (máy chủ còn giữ bản cũ) thì bỏ lần cài này, lần sau thử lại. */
async function download() {
  const cache = await caches.open(CACHE);
  const queue = Object.keys(FILES);
  const worker = async () => {
    for (let path = queue.shift(); path; path = queue.shift()) {
      const key = keyOf(path);
      if (await cache.match(key)) continue;
      const response = await fetch(key, { cache: "reload" });
      if (!response.ok) throw new Error(`${path}: ${response.status}`);
      const bytes = await response.arrayBuffer();
      if ((await hash(bytes)) !== FILES[path]) throw new Error(`${path}: chưa phải bản mới`);
      await cache.put(key, new Response(bytes, { headers: { "Content-Type": response.headers.get("Content-Type") ?? "application/octet-stream" } }));
    }
  };
  await Promise.all(Array.from({ length: 6 }, worker));
}

async function clean() {
  const cache = await caches.open(CACHE);
  const wanted = new Set(Object.keys(FILES).map(keyOf));
  for (const request of await cache.keys()) if (!wanted.has(request.url)) await cache.delete(request);
}

self.addEventListener("install", (event) => event.waitUntil(download()));
self.addEventListener("activate", (event) => event.waitUntil(clean().then(() => self.clients.claim())));

self.addEventListener("fetch", (event) => {
  const { request } = event;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== scope.origin || !url.pathname.startsWith(scope.pathname)) return;
  let path = decodeURIComponent(url.pathname.slice(scope.pathname.length));
  if (path === "" || path.endsWith("/")) path += "index.html";
  if (!Object.hasOwn(FILES, path)) return;
  event.respondWith(caches.open(CACHE).then((cache) => cache.match(keyOf(path))).then((saved) => saved ?? fetch(request)));
});

self.addEventListener("message", (event) => {
  if (event.data === "cap-nhat") self.skipWaiting();
  else if (event.data === "phien-ban") event.ports[0]?.postMessage({ version: VERSION, files: Object.keys(FILES).length });
});
