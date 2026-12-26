/** Chạy cả ứng dụng trong trình duyệt giả: mọi màn hình, mọi bài, cả ba chế độ. */
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { test } from "node:test";
import { fakeBrowser } from "./fake-browser.mjs";

const browser = fakeBrowser();
const { window, clock, sounds, run, settle } = browser;
const app = window.document.getElementById("app");
const { hub } = await import("../js/input/hub.js");
const { LESSONS, DRILLS } = await import("../js/course/course.js");
const { PIECES, pieceById } = await import("../js/course/pieces.js");
const { buildScore, stepsFor } = await import("../js/practice/score.js");
const { fromKeys } = await import("../js/practice/match.js");
const { pieceRecord, recordTest, settings } = await import("../js/store.js");
const { LEVEL_TESTS } = await import("../js/course/level-tests.js");
const { PARTS, isOpen } = await import("../js/course/path.js");
/** Coi như đã qua mọi bài kiểm tra cuối cấp, để mở hết các bài. Chuyện khóa và mở có kiểm thử riêng ở levels.test.mjs. */
const openAll = () => Object.entries(LEVEL_TESTS).forEach(([level, parts]) => parts.forEach((part) => recordTest(level, part.id)));
await import("../js/main.js");

const go = async (hash) => {
  window.location.hash = hash;
  window.dispatchEvent(new window.Event("hashchange"));
  await settle();
  await settle();
  run(0.1);
  noStrayWords();
};
const heard = (midis, at = clock.time) => hub.dispatchEvent(new CustomEvent("heard", { detail: fromKeys(at, midis) }));
const button = (text) => [...app.querySelectorAll("button")].find((b) => b.textContent.includes(text));
/** replaceChildren in thẳng null, false ra chữ: soát mọi màn hình đã qua. */
const noStrayWords = () => assert.doesNotMatch(app.textContent, /\b(null|undefined|NaN|false|true)\b/);
const coach = () => app.querySelector(".coach").textContent;
const midisOf = (step) => [...new Set(step.notes.map((n) => n.midi))];

test("lộ trình mọi cấp và thanh bên đều liệt kê đủ bài", async () => {
  await go("#/");
  let count = 0, current = 0;
  for (const part of PARTS) {
    await go(`#/lo-trinh/${part.id}`);
    count += app.querySelectorAll(".keys li").length;
    current += app.querySelectorAll(".keys .current").length;
  }
  assert.equal(count, LESSONS.length);
  assert.equal(current, 1);
  assert.equal(app.querySelectorAll(".side-keys li").length, LESSONS.filter(isOpen).length);
  assert.equal(app.querySelectorAll(".side-level").length, Object.keys(LEVEL_TESTS).length);
});

test("điều hướng: máy tính, máy tính bảng, điện thoại dọc và ngang, màn hình tập", async () => {
  const { navStyle } = await import("../js/view/shell.js");
  const style = (width, height, more = {}) => navStyle({ width, height, screen: "", folded: false, ...more });
  assert.equal(style(1440, 900), "full");
  assert.equal(style(1440, 900, { folded: true }), "rail");
  assert.equal(style(1024, 768), "rail");
  assert.equal(style(768, 1024), "rail");
  assert.equal(style(844, 390), "rail");
  assert.equal(style(667, 375), "rail");
  assert.equal(style(390, 844), "tabs");
  for (const [w, height] of [[1440, 900], [1024, 768], [844, 390], [390, 844]]) assert.equal(style(w, height, { screen: "practice" }), "none");
  assert.equal(style(390, 844, { screen: "focus" }), "none");
  assert.equal(style(1440, 900, { screen: "focus" }), "full");
});

test("điều hướng chỉ đúng nơi đang đứng, nút quay lại về chỗ đã mở", async () => {
  const place = () => app.querySelector(".place[aria-current]")?.textContent;
  const back = () => app.querySelector(".page .icon-button").getAttribute("href");
  for (const [hash, name] of [["#/", "Trang đầu"], ["#/lo-trinh", "Lộ trình"], ["#/luyen", "Luyện tập"], ["#/ban-nhac", "Bản nhạc"], ["#/cai-dat", "Cài đặt"], ["#/nghe", "Cài đặt"], ["#/huong-di", "Lộ trình"], ["#/chon-bai", "Lộ trình"], ["#/bai/elise", "Lộ trình"], ["#/khong-co", "Trang đầu"]]) {
    await go(hash);
    assert.equal(place(), name, hash);
    assert.equal(app.querySelectorAll("h1").length, 1, hash);
  }
  await go("#/bai/elise");
  assert.equal(back(), "#/lo-trinh/co-dien");
  assert.equal(app.querySelector(".side-keys [aria-current]").getAttribute("href"), "#/bai/elise");
  await go("#/bai/elise/elise/R");
  assert.equal(back(), "#/bai/elise");
  await go("#/bai/elise/elise/L"); // sang tay kia vẫn nhớ chỗ mở ban đầu
  assert.equal(back(), "#/bai/elise");
  await go("#/ban-nhac");
  await go("#/ban-nhac/elise/tap/R");
  assert.equal(back(), "#/ban-nhac");
  await go("#/luyen");
  await go("#/doc-not/sol-1");
  assert.equal(back(), "#/luyen");
  await go("#/");
  await go("#/nghe-hop-am/c-f-g");
  assert.equal(back(), "#/");
});

const loaded = async () => {
  for (let i = 0; i < 50 && /Đang mở kho/.test(app.textContent); i++) await new Promise((done) => setTimeout(done, 20));
};

test("kho bản nhạc: hai phần đủ mọi mục, tìm không cần gõ dấu, lọc và chia sẻ được bằng địa chỉ", async () => {
  await go("#/ban-nhac");
  await loaded();
  const rows = () => [...app.querySelectorAll(".sheets li")];
  const ids = () => new Set(rows().map((r) => r.querySelector("a").getAttribute("href").split("/")[2]));
  const tab = (name) => [...app.querySelectorAll(".segments a")].find((a) => a.textContent.startsWith(name));
  const here = () => app.querySelector(".segments [aria-current]").textContent;
  const chip = (name) => [...app.querySelectorAll(".chips button")].find((b) => b.textContent === name);
  const all = rows().length;
  const inPath = new Set(LESSONS.flatMap((l) => l.play.map(([id]) => id)));
  assert.match(here(), /^Nhạc mở rộng/);
  for (const id of ids()) assert.ok(!inPath.has(id), id);
  const type = (text) => {
    const search = app.querySelector(".search");
    search.value = text;
    search.dispatchEvent(new window.Event("input"));
    return rows().length;
  };
  assert.ok(type("beethoven") >= 1 && type("beethoven") < 20);
  assert.equal(type("noi nay co anh"), 1);
  assert.equal(type("weathering with you"), 1); // tìm theo phim
  assert.ok(type("さくら") >= 1);
  assert.equal(type("invention"), 0); // chỉ có ở phần kia thì chỉ sang đó
  assert.match(app.querySelector(".sheet-list").textContent, /Xem 1 bài khớp ở Nhạc trong bài học/);
  assert.equal(app.querySelector(".sheet-list a").getAttribute("href"), "#/ban-nhac?phan=bai-hoc&tim=invention");
  assert.equal(type("zzz"), 0);
  assert.match(app.querySelector(".none").textContent, /Thử tên ngắn hơn/);
  assert.equal(type(""), all);

  // Kiểu chơi: ba nhóm cộng lại đủ, không bài nào bị bỏ sót
  let sum = 0;
  for (const name of ["Đệm hát", "Cổ điển", "Piano đương đại", "Dân ca, bài hát xưa"]) {
    chip(name).click();
    assert.equal(chip(name).getAttribute("aria-pressed"), "true");
    sum += rows().length;
  }
  assert.equal(sum, all);
  chip("Đệm hát").click();
  assert.equal(window.location.hash, "#/ban-nhac?kieu=dem-hat");
  assert.ok(ids().has("lemon"));

  await go(tab("Nhạc trong bài học").getAttribute("href"));
  assert.equal(window.location.hash, "#/ban-nhac?phan=bai-hoc&kieu=dem-hat");
  sum = 0;
  for (const name of ["Đệm hát", "Cổ điển", "Dân ca, bài tập chung"]) {
    chip(name).click();
    sum += rows().length;
  }
  assert.equal(sum, inPath.size);
  chip("Tất cả").click();
  assert.deepEqual([...ids()].sort(), [...inPath].sort());
  assert.match(rows()[0].textContent, /Bài \d/);
  await go(rows()[0].querySelector("a").getAttribute("href"));
  assert.equal(app.querySelector(".lesson-top a").getAttribute("href"), "#/ban-nhac?phan=bai-hoc");

  // Địa chỉ cũ vẫn ra đúng bài
  for (const [hash, name, size] of [["#/ban-nhac?nuoc=viet&loai=dan-ca", /^Nhạc mở rộng/, 8], ["#/ban-nhac?loai=nhac-moi&tim=lemon", /^Nhạc mở rộng/, 1], ["#/ban-nhac?loai=bai-tap&tim=nam not tay phai", /^Nhạc trong bài học/, 1]]) {
    await go(hash);
    assert.match(here(), name, hash);
    assert.equal(rows().length, size, hash);
  }
  await go("#/ban-nhac?nuoc=viet&loai=dan-ca");
  assert.equal(window.location.hash, "#/ban-nhac?nuoc=viet&kieu=khac");
  const [level] = app.querySelectorAll(".sheet-filters select");
  level.value = "cao-cap";
  level.dispatchEvent(new window.Event("change"));
  assert.match(rows()[0].querySelector("a").getAttribute("href"), /\/3$/);
  await go(rows()[0].querySelector("a").getAttribute("href"));
  assert.equal(app.querySelector(".lesson-top a").getAttribute("href"), "#/ban-nhac?cap=cao-cap&nuoc=viet&kieu=khac");
  await go("#/ban-nhac?nuoc=viet&kieu=khac");
  [...app.querySelectorAll("button")].find((b) => b.textContent === "Xóa bộ lọc").click();
  assert.equal(rows().length, all);
});

test("trang một bài: đổi mức, giọng, độ dài rồi tập; mở bài Cao cấp không cần qua cấp", async () => {
  await go("#/ban-nhac/lemon/1");
  await loaded();
  assert.equal(app.querySelector("h1").textContent, "Lemon");
  assert.ok(app.querySelectorAll(".sheet-line svg").length > 5);
  const press = (text) => [...app.querySelectorAll(".sheet-options button")].find((b) => b.textContent.includes(text)).click();
  press("Giọng gốc");
  press("Đủ cả bài");
  press("Cao cấp");
  assert.equal(window.location.hash, "#/ban-nhac/lemon/3gd");
  const link = app.querySelector(".sheet-actions a").getAttribute("href");
  assert.equal(link, "#/ban-nhac/lemon/3gd/RL");
  await go(link);
  assert.equal(app.querySelector(".practice h1").textContent, "Lemon");
  assert.equal(app.querySelector(".practice-top a").getAttribute("href"), "#/ban-nhac/lemon/3gd");
  await go("#/ban-nhac/bach-prelude-1/tap/RL");
  assert.equal(app.querySelector(".practice h1").textContent, "Prelude giọng Đô trưởng, ô 1 đến 16");
  await go("#/ban-nhac/khong-co-bai-nay");
  assert.equal(app.querySelector("h1").textContent, "Bản nhạc");
});

test("mọi bài trong kho, mọi mức và giọng đều dựng được, tay trái không vượt lên trên tay phải quá vài chỗ", async () => {
  const { ITEMS, pieceOf } = await import("../js/library/catalog.js");
  const { buildScore } = await import("../js/practice/score.js");
  assert.equal(new Set(ITEMS.map((i) => i.id)).size, ITEMS.length);
  for (const item of ITEMS.filter((i) => i.type !== "piece")) for (const level of [1, 2, 3]) for (const original of [false, true]) for (const whole of [false, true]) {
    const piece = pieceOf(item, { level, original, whole });
    assert.doesNotMatch(`${piece.R}${piece.L}${piece.pedal ?? ""}${piece.chords}`, /undefined|NaN/, piece.id);
    const score = buildScore(piece);
    assert.equal(score.chords.split("|").length, score.measures.length - (score.pickup ? 1 : 0), piece.id);
    const midis = score.steps.flatMap((s) => s.notes.map((n) => n.midi));
    assert.ok(Math.min(...midis) >= 28 && Math.max(...midis) <= 96, piece.id);
    if (item.type === "song") assert.doesNotMatch(JSON.stringify(item.data), /"(melody|lyrics|ly)":/);
  }
});

test("kho: tìm tác phẩm gốc theo phim hoặc bài hát đã mượn, bài có giấy phép mở ghi đủ tên và giấy phép", async () => {
  const { ITEMS, itemById, pieceOf, read, search, variantFor } = await import("../js/library/catalog.js");
  const ids = (tim) => search({ tim }).map((item) => item.id);
  assert.ok(ids("sweetbox").includes("bach-air-suite-3"));
  assert.ok(ids("the pianist").includes("chopin-nocturne-c-sharp-minor-posth"));
  assert.ok(ids("could it be magic").includes("chopin-20"));
  await go("#/ban-nhac/bach-air-suite-3/1");
  assert.match(app.querySelector(".sheet-view").textContent, /Nốt ở đây là của tác phẩm gốc/);
  const open = ITEMS.filter((item) => item.licence);
  assert.deepEqual(open.map((item) => item.id).sort(), search({ phan: "mo-rong", kieu: "piano-moi" }).map((item) => item.id).sort());
  for (const item of open) {
    assert.match(item.licence.name, /^CC BY \d/);
    await go(`#/ban-nhac/${item.id}/1`);
    const note = app.querySelector(".sheet-licence");
    assert.ok(note.textContent.includes(item.licence.by));
    assert.deepEqual([...note.querySelectorAll("a")].map((a) => a.getAttribute("href")), [item.licence.page, item.licence.url]);
  }
  // Bài khó không có mức 1; địa chỉ ghi mức 1 thì mở mức 2
  const hard = itemById("vivaldi-winter-allegro");
  assert.equal(variantFor(hard, "so-cap"), "2");
  assert.equal(variantFor(hard, "cao-cap"), "3");
  assert.equal(read(hard, "1").level, 2);
  // Toccata: mức 2 hai tay cùng nốt, cách một quãng tám
  const score = buildScore(pieceOf(itemById("bach-toccata-bwv565"), { level: 2, original: true }));
  const first = score.steps[0].notes.map((n) => n.midi).sort((a, b) => a - b);
  assert.equal(first[1] - first[0], 12);
});

test("mời cài: hiện trên điện thoại tới khi cài hoặc bấm Để sau", async () => {
  const { offline } = await import("../js/offline.js");
  const card = () => app.querySelector(".install-card");
  await go("#/");
  assert.equal(card().hidden, true); // máy tính
  Object.defineProperty(offline, "android", { value: true, configurable: true });
  await go("#/");
  assert.equal(card().hidden, false);
  window.HTMLDialogElement.prototype.showModal ??= function () { this.open = true; };
  window.HTMLDialogElement.prototype.close ??= function () { this.dispatchEvent(new window.Event("close")); };
  card().querySelector(".primary").click(); // chưa có hộp cài của trình duyệt: chỉ cách làm
  const dialog = window.document.querySelector("dialog");
  assert.match(dialog.textContent, /ba chấm/);
  [...dialog.querySelectorAll("button")].at(-1).click();
  assert.equal(window.document.querySelector("dialog"), null);
  let asked = 0;
  offline.prompt = { prompt: async () => asked++, userChoice: Promise.resolve({ outcome: "dismissed" }) };
  card().querySelector(".primary").click();
  assert.equal(asked, 1);
  await settle();
  card().querySelector(".close").click();
  assert.equal(card().hidden, true);
  await go("#/cai-dat");
  assert.ok(button("Xem cách cài"));
  settings.installLater = undefined;
  settings.installed = true;
  await go("#/");
  assert.equal(card().hidden, true);
  settings.installed = undefined;
  delete offline.android;
});

test("mọi bài học mở được", async () => {
  openAll();
  for (const lesson of LESSONS) {
    await go(`#/bai/${lesson.id}`);
    assert.equal(app.querySelector("h1").textContent, lesson.title);
    assert.equal(app.querySelectorAll(".visual").length, lesson.look.length);
    for (const link of app.querySelectorAll(".piece-hands a")) assert.match(link.getAttribute("href"), /^#\/(bai\/.+\/.+\/(R|L|RL)|nghe-hop-am\/.+)$/);
  }
});

test("chế độ chờ: chơi đúng hết mọi bài thì được ghi nhận", async () => {
  for (const lesson of LESSONS) {
    for (const [id, hands] of lesson.play) {
      const k = hands.at(-1);
      await go(`#/bai/${lesson.id}/${id}/${k}`);
      for (const step of stepsFor(buildScore(pieceById(id)), k)) {
        clock.time += 0.3;
        heard(midisOf(step));
      }
      run(0.1);
      assert.equal(app.querySelector(".result").hidden, false, id);
      assert.equal(pieceRecord(id).best[`${k}/wait`].accuracy, 1, id);
    }
  }
});

test("chế độ chờ: nốt sai được nói rõ và không cho qua", async () => {
  await go("#/bai/khoa-fa/mary-trai/L");
  heard([53]); // cần Mi (52), đánh Fa
  assert.match(coach(), /vừa đánh Fa\. Cần Mi/);
  assert.equal(app.querySelectorAll(".is-hit").length, 0);
  clock.time += 0.5;
  heard([52]);
  assert.equal(app.querySelectorAll(".is-hit").length, 1);
});

test("hợp âm gõ rải trong 1,2 giây vẫn được, thiếu nốt thì nói thiếu gì", async () => {
  await go("#/bai/ba-hop-am/ba-hop-am/L");
  heard([48]);
  clock.time += 0.1;
  heard([52]);
  assert.match(coach(), /Còn thiếu Sol/);
  clock.time += 0.1;
  heard([55]);
  assert.match(coach(), /Fa La Đô/);
});

test("theo nhịp: đếm đúng một ô, chấm đúng nhịp, sớm, trễ và bỏ sót", async () => {
  settings.speed = 1;
  for (const [route, id, k] of [["cung-luc", "ode-ngan", "RL"], ["giong-sol", "amazing-grace", "RL"], ["elise", "elise", "RL"], ["nhip-sau-tam", "row", "RL"]]) {
    await go(`#/bai/${route}/${id}/${k}`);
    button("Theo nhịp").click();
    sounds.length = 0;
    button("Bắt đầu").click();
    const score = buildScore(pieceById(id));
    const spt = 60 / score.tempo / score.beat;
    const begin = clock.time;
    run(0.02);
    // Mốc bắt đầu suy từ tiếng nhịp: các tiếng trước nốt đầu phải cách đều đúng một phách
    run(60 / score.tempo * (score.measure / score.beat) + 0.3);
    const clicks = sounds.filter((s) => s.kind === "click").map((s) => s.at);
    for (let i = 1; i < clicks.length; i++) assert.ok(Math.abs(clicks[i] - clicks[i - 1] - 60 / score.tempo) < 1e-6, `${id}: nhịp đều`);
    const origin = score.pickup ? score.measures[0].end : 0;
    const lead = Math.ceil((score.measure + origin) / score.beat);
    const zero = begin + 0.25 + (lead * score.beat - origin) * spt;
    assert.ok(Math.abs(clicks[0] - (begin + 0.25)) < 0.05, `${id}: tiếng đầu`);
    const queue = stepsFor(score, k).map((s, i) => ({ at: zero + s.start * spt + (i === 2 ? 0.14 : 0), midis: midisOf(s), skip: i === 4 }));
    run(score.length * spt + 3, (t) => {
      while (queue.length && queue[0].at <= t) {
        const q = queue.shift();
        if (!q.skip) heard(q.midis, q.at);
      }
    });
    const text = app.querySelector(".result").textContent;
    const total = stepsFor(score, k).reduce((a, s) => a + midisOf(s).length, 0);
    const skipped = midisOf(stepsFor(score, k)[4]).length;
    assert.equal(app.querySelector(".result").hidden, false, id);
    assert.ok(text.includes(`${total - skipped}/${total} nốt đúng`), `${id}: ${text}`);
    assert.match(text, / 0 sớm, [1-4] trễ/, id);
    assert.ok(app.querySelectorAll(".is-missed").length >= 1);
  }
});

test("nghe mẫu phát đủ nốt và micro bị tắt trong lúc đó", async () => {
  await go("#/bai/do-dai-not/mary-phai/R");
  sounds.length = 0;
  button("Nghe mẫu").click();
  await settle();
  await settle();
  await settle();
  run(0.2);
  assert.equal(sounds.filter((s) => s.kind === "note").length, stepsFor(buildScore(pieceById("mary-phai")), "R").length);
  assert.ok(button("Dừng nghe"));
  heard([64]);
  assert.equal(app.querySelectorAll(".is-hit").length, 0);
  run(60);
  assert.ok(button("Nghe mẫu"));
});

test("lặp một ô nhịp rồi tự quay lại", async () => {
  await go("#/bai/do-dai-not/mary-phai/R");
  app.querySelectorAll(".bar-zone")[1].dispatchEvent(new window.Event("click"));
  assert.ok(button("Lặp ô 2"));
  for (const midi of [64, 64, 64]) {
    clock.time += 0.4;
    heard([midi]);
  }
  assert.match(coach(), /Sạch cả đoạn/);
  await new Promise((r) => setTimeout(r, 1000));
  assert.match(coach(), /Mi/);
});

test("bài luyện đọc nốt chạy hết một lượt", async () => {
  for (const drill of DRILLS) {
    await go(`#/doc-not/${drill.id}`);
    // Không biết trước đề: thử lần lượt mọi nốt hoặc hợp âm trong bộ
    const pool = drill.pool ? drill.pool.map((m) => [m]) : Object.values(drill.chords);
    for (let guard = 0; app.querySelector(".result").hidden && guard < 400; guard++) {
      clock.time += 1.5;
      heard(pool[guard % pool.length]);
    }
    assert.equal(app.querySelector(".result").hidden, false, drill.id);
  }
});

test("trang thử tiếng đàn đi hết bốn phép thử", async () => {
  await go("#/nghe");
  for (const midis of [[60], [67], [48], [60, 64, 67]]) {
    clock.time += 1;
    heard(midis);
  }
  assert.equal(app.querySelectorAll(".tests .done").length, 4);
  assert.match(app.querySelector(".verdict").textContent, /nghe rõ/);
});

test("mỗi mục trong pieces.js đều được dùng trong khóa học", () => {
  const used = new Set(LESSONS.flatMap((l) => l.play.map(([id]) => id)));
  assert.deepEqual(PIECES.filter((p) => !used.has(p.id)).map((p) => p.id), []);
});

test("mỗi bài có trang trong tệp PDF, trang Bản nhạc và bài học dẫn tới đó", async () => {
  const { SHEETS, SHEET_PAGES } = await import("../js/course/sheet-pages.js");
  assert.ok(existsSync(new URL(`../${SHEETS}`, import.meta.url)));
  assert.deepEqual(Object.keys(SHEET_PAGES).sort(), PIECES.map((p) => p.id).sort());
  await go("#/ban-nhac?phan=bai-hoc");
  await loaded();
  assert.ok(document.querySelector(`a[href="${SHEETS}"]`));
  await go("#/bai/elise");
  assert.equal(app.querySelector(".sheet-link").getAttribute("href"), `${SHEETS}#page=${SHEET_PAGES.elise}`);
});

test("khuông nhạc được phóng đúng tỉ lệ, con trỏ nằm trên nốt đầu", async () => {
  await go("#/bai/nam-not-khoa-sol/nam-not-phai/R");
  const svg = app.querySelector(".notation-strip svg");
  const natural = Number(svg.getAttribute("viewBox").split(/[ ,]+/)[2]);
  const scale = parseFloat(svg.style.width) / natural;
  const finger = Number(app.querySelector(".finger").getAttribute("x"));
  const shift = Number(app.querySelector(".notation-strip").style.transform.match(/-?[\d.]+(?=px)/)[0]);
  const cursor = Number(app.querySelector(".notation-cursor").style.transform.match(/-?[\d.]+(?=px)/)[0]);
  assert.ok(scale > 1);
  assert.ok(Math.abs(finger * scale + shift - cursor) < 6);
});

test("đã chơi bằng phím trên màn hình thì thôi nhắc bật micro", async () => {
  await go("#/bai/nam-not-khoa-sol/nam-not-phai/R");
  assert.match(coach(), /Bật micro/);
  hub.press(60);
  await settle();
  assert.equal(coach(), "Bấm Rê (ngón 2)");
});

test("theo nhịp mà không nghe thấy gì thì nhắc bật micro, không tính 0 điểm", async () => {
  await go("#/bai/ba-hop-am/ba-hop-am/L");
  button("Theo nhịp").click();
  button("Bắt đầu").click();
  await settle();
  run(60);
  assert.equal(app.querySelector(".result-card h2").textContent, "Chưa nghe thấy nốt nào");
  assert.equal(app.querySelectorAll(".trouble").length, 0);
  assert.equal(pieceRecord("ba-hop-am")?.best?.["L/tempo"], undefined);
});

// ---------- kiểm tra đầu vào, nhánh, luyện nghe ----------

const { PLACEMENT, placementPiece, keepsTime, readsWell } = await import("../js/course/placement.js");
const { currentLesson, skipped, startAt } = await import("../js/course/path.js");
const { lessonById, lessonAfter, lessonsOf, BRANCHES, EARS } = await import("../js/course/course.js");

test("mọi đề kiểm tra đầu vào đều dựng được, trong tầm phím và đủ nốt", () => {
  for (const part of PLACEMENT) {
    assert.ok(lessonById(part.lesson), part.id);
    for (let i = 0; i < 40; i++) {
      const score = buildScore(placementPiece(part));
      assert.ok(score.steps.length >= 3, part.id);
      for (const midi of score.steps.flatMap(midisOf)) assert.ok(midi >= 41 && midi <= 79, `${part.id}: ${midi}`);
      if (part.id === "phim-den") assert.ok(score.steps.some((s) => s.notes[0].alter !== 0));
    }
  }
  const order = PLACEMENT.map((p) => lessonById(p.lesson).number);
  assert.deepEqual(order, [...order].sort((a, b) => a - b));
});

test("chấm nhịp bỏ qua độ trễ đều, bắt được chỗ không đều", () => {
  const beat = 60 / 72;
  assert.ok(keepsTime([0.12, 0.13, 0.11, 0.12, 0.12], 0, beat));
  assert.ok(!keepsTime([0, 0.25, -0.2, 0.22, 0], 0, beat));
  assert.ok(!keepsTime([0, null, null, 0, 0], 0, beat));
  assert.ok(readsWell({ clean: 3, total: 4, seconds: 9 }));
  assert.ok(!readsWell({ clean: 2, total: 4, seconds: 9 }));
  assert.ok(!readsWell({ clean: 4, total: 4, seconds: 40 }));
});

test("kiểm tra đầu vào: chơi đúng hết thì qua mọi phần và được chọn nhánh", async () => {
  const random = Math.random;
  Math.random = () => 0; // đề tất định, để biết trước phải chơi gì
  settings.start = undefined;
  settings.branch = undefined;
  await go("#/chon-bai");
  for (const part of PLACEMENT) {
    assert.equal(app.querySelector(".check h2").textContent, part.title);
    const score = buildScore(placementPiece(part));
    if (part.kind === "read") {
      for (const step of score.steps) {
        clock.time += 0.9;
        heard(midisOf(step));
      }
    } else {
      button("Bắt đầu").click();
      const beat = 60 / score.tempo;
      const zero = clock.time + 0.25 + 4 * beat;
      const queue = score.steps.map((s) => zero + (s.start / score.beat) * beat + 0.06);
      run(12 * beat + 1.5, (t) => {
        while (queue.length && queue[0] <= t) heard([67], queue.shift());
      });
    }
    assert.match(coach(), /Ổn rồi/, part.id);
    button("Tiếp").click();
  }
  Math.random = random;
  assert.equal(app.querySelectorAll(".check .branch").length, 2);
  noStrayWords();
  button("Chọn Cổ điển").click();
  assert.equal(settings.branch, "co-dien");
  assert.equal(settings.start, "staccato");
  await go("#/lo-trinh/co-dien");
  assert.ok(button("Đang theo nhánh này"));
  assert.match(app.querySelector(".side-tree").textContent, /Cổ điểnđang theo/);
  await go("#/");
  assert.match(app.querySelector(".hero").textContent, /Bài \d+|Kiểm tra cuối/);
});

test("kiểm tra đầu vào: đọc nốt đúng thì sang phần sau, chưa học thì bắt đầu ở đó", async () => {
  const random = Math.random;
  Math.random = () => 0; // đề là Đô Rê Đô Rê
  await go("#/chon-bai");
  for (const midi of [60, 62, 60, 62]) {
    clock.time += 0.8;
    heard([midi]);
  }
  Math.random = random;
  assert.match(coach(), /Ổn rồi/);
  button("Tiếp").click();
  assert.equal(app.querySelector(".check h2").textContent, PLACEMENT[1].title);
  button("Chưa học phần này").click();
  assert.match(app.querySelector(".check h2").textContent, /Bắt đầu từ bài 2/);
  noStrayWords();
  button("Vào bài 2").click();
  assert.equal(settings.start, "do-dai-not");
});

test("kiểm tra đầu vào: nghe nhầm thì được thử lại, không bị kết luận", async () => {
  const random = Math.random;
  Math.random = () => 0;
  await go("#/chon-bai");
  for (const midi of [60, 62, 60, 62]) {
    clock.time += 0.8;
    heard([65]);
    clock.time += 0.8;
    heard([midi]);
  }
  Math.random = random;
  noStrayWords();
  assert.match(coach(), /0\/4 chỗ đúng ngay lần đầu\. Micro cũng có thể nghe nhầm/);
  assert.ok(button("Thử lại") && button("Phần này tôi biết rồi") && button("Học từ bài 1"));
});

test("tự chọn bài bắt đầu: trang đầu gợi ý từ đó, bài trước vẫn mở", async () => {
  settings.branch = undefined;
  await go("#/chon-bai");
  const select = app.querySelector("select");
  assert.equal(select.options.length, LESSONS.length);
  select.value = "doi-giong";
  button("Bắt đầu từ bài này").click();
  assert.equal(settings.branch, "dem-hat");
  assert.ok(skipped(lessonById("gam-do")) && skipped(lessonById("vong-dem")) && !skipped(lessonById("staccato")));
  startAt(lessonById("nam-not-khoa-sol"));
});

test("hai nhánh: số bài cũ không đổi, hết nền tảng thì theo nhánh đã chọn", async () => {
  assert.equal(lessonById("elise").number, 32);
  assert.equal(lessonById("doc-lan-dau").number, 33);
  for (const branch of BRANCHES) {
    let lesson = lessonAfter("giong-fa", branch.id);
    const seen = [];
    for (; lesson; lesson = lessonAfter(lesson.id, branch.id)) seen.push(lesson.id);
    assert.deepEqual(seen, lessonsOf(branch.id).map((l) => l.id));
  }
  settings.branch = undefined;
  await go("#/bai/giong-fa");
  assert.equal(app.querySelector(".lesson-next a").getAttribute("href"), "#/huong-di");
  await go("#/huong-di");
  button("Chọn Đệm hát").click();
  assert.equal(settings.branch, "dem-hat");
  await go("#/bai/giong-fa");
  assert.equal(app.querySelector(".lesson-next a").getAttribute("href"), "#/bai/vong-dem");
  await go("#/bai/vong-dem");
  assert.match(app.querySelector(".also").textContent, /Bài 25: Pedal vang \(nhánh Cổ điển\)/);
  assert.ok(currentLesson());
});

test("bảng đổi giọng gọi đúng tên hợp âm", async () => {
  const { chordAt } = await import("../js/view/visuals.js");
  const names = (key, pitch) => ["I", "V", "vi", "IV"].map((d) => chordAt([key, pitch], d).name).join(" ");
  assert.equal(names("C", 0), "C G Am F");
  assert.equal(names("G", 7), "G D Em C");
  assert.equal(names("F", 5), "F C Dm Bb");
  assert.equal(names("D", 2), "D A Bm G");
  assert.equal(names("E", 4), "E B C#m A");
  assert.equal(names("Bb", 10), "Bb F Gm Eb");
  await go("#/bai/doi-giong");
  [...app.querySelectorAll(".keys-visual .choice button")].find((b) => b.textContent === "G").click();
  assert.equal([...app.querySelectorAll(".degree b")].map((b) => b.textContent).join(" "), "G D Em C");
});

test("luyện nghe: đủ câu, chấm đúng, lưu kết quả, bấm lại trên đàn cũng được", async () => {
  const { earRecord } = await import("../js/store.js");
  const { earView } = await import("../js/view/ear-view.js");
  const SOUND = { C: [48, 60, 64, 67], G: [43, 59, 62, 67], Am: [45, 60, 64, 69], F: [41, 60, 65, 69] };
  for (const ear of EARS) {
    const host = window.document.createElement("div");
    // random = 0: luôn hỏi lựa chọn đầu; vòng thì xoay giữa hai vòng đầu
    const dispose = earView(host, ear, () => 0);
    const find = (text) => [...host.querySelectorAll("button")].find((b) => b.textContent === text);
    find("Bắt đầu").click();
    for (let round = 0; round < ear.rounds; round++) {
      await settle();
      await settle();
      clock.time += 8;
      if (ear.loops) for (const name of ear.loops[round % 2].split(" ")) find(name).click();
      else if (ear.pool && round === 1) heard(SOUND.C);
      else if (ear.pool && round === 2) {
        heard(SOUND.G); // chưa đúng, nhưng không bị trừ điểm vì có thể nghe nhầm
        assert.match(host.querySelector(".coach").textContent, /nghe ra G/);
        clock.time += 2;
        heard(SOUND.C);
      } else if (ear.kinds) find((round === 3 ? "Át " : "Trưởng ") + (ear.kinds[0] === "maj9" ? "chín" : "bảy")).click();
      else find(ear.pool ? (round === 3 ? "F" : "C") : round === 3 ? "Thứ" : "Trưởng").click();
      assert.doesNotMatch(host.textContent, /null|undefined|false/);
      (find("Câu sau") ?? find("Xem kết quả")).click();
    }
    assert.match(host.querySelector(".check h2").textContent, ear.loops ? /20\/20/ : new RegExp(`${ear.rounds - 1}/${ear.rounds}`), ear.id);
    assert.ok(earRecord(ear.id).best >= 0.9);
    dispose();
  }
});
