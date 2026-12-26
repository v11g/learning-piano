/** Nhạc lý: mọi chủ đề mở được, hình và tiếng đúng, câu đố nhận đúng phím và báo phím sai. */
import assert from "node:assert/strict";
import { test } from "node:test";
import { fakeBrowser } from "./fake-browser.mjs";

const { window, clock, sounds, run, settle } = fakeBrowser();
const app = window.document.getElementById("app");
const { hub } = await import("../js/input/hub.js");
const { fromKeys } = await import("../js/practice/match.js");
const { DRILLS, lessonById } = await import("../js/course/course.js");
const { GROUPS, TOPICS } = await import("../js/theory/topics.js");
const { inTones, letterOf } = await import("../js/view/theory-visuals.js");
const { meets, targetsOf } = await import("../js/view/try-keys.js");
const { buildScore, midiName } = await import("../js/practice/score.js");
await import("../js/main.js");

const $ = (s) => app.querySelector(s);
const $$ = (s) => [...app.querySelectorAll(s)];
const button = (text, within = app) => [...within.querySelectorAll("button")].find((b) => b.textContent.includes(text));
const press = (midi) => hub.dispatchEvent(new CustomEvent("heard", { detail: { ...fromKeys(clock.time, [midi]), source: "midi" } }));
const wait = async (times) => {
  for (let i = 0; i < times; i++) await settle();
};
const open = async (hash) => {
  window.location.hash = hash;
  window.dispatchEvent(new window.Event("hashchange"));
  await wait(4);
};
const coach = () => $(".try .coach").textContent;

test("cung và chữ cái", () => {
  assert.deepEqual([1, 2, 3, 4].map(inTones), ["½", "1", "1½", "2"]);
  assert.deepEqual([60, 61, 70].map((m) => letterOf(m)), ["C", "C#", "A#"]);
  assert.deepEqual([61, 70].map((m) => letterOf(m, true)), ["Db", "Bb"]);
});

test("mã không trùng, số thứ tự theo chỗ đứng, bài tập có thật và thuộc sơ cấp", () => {
  assert.equal(new Set(TOPICS.map((t) => t.id)).size, TOPICS.length);
  assert.deepEqual(TOPICS.map((t) => t.number), TOPICS.map((_, i) => i + 1));
  for (const t of TOPICS) {
    t.lessons.forEach((id) => assert.ok(lessonById(id), `${t.id} ${id}`));
    assert.ok(t.lessons.some((id) => lessonById(id).level === "so-cap"), t.id); // luôn có bài không bị khóa
    t.drills.forEach((id) => assert.ok(DRILLS.some((d) => d.id === id), id));
  }
});

test("mục lục có đủ chủ đề, mỗi chủ đề một hình nhỏ", async () => {
  await open("#/nhac-ly");
  assert.equal($$(".topic").length, TOPICS.length);
  assert.equal($$("section h2").length, GROUPS.length);
  assert.equal($$(".thumb").filter((t) => !t.firstElementChild).length, 0);
});

test("mọi chủ đề mở được; mọi lựa chọn vẽ được và phát đúng nốt", async () => {
  for (const topic of TOPICS) {
    await open(`#/nhac-ly/${topic.id}`);
    assert.equal($("h1").textContent, topic.title);
    assert.ok($(".visuals").children.length, topic.id);
    for (const spec of topic.look.filter((l) => l.type === "keys")) {
      const sizes = [];
      const visual = $$(".theory-visual").find((v) => v.querySelector("figcaption").textContent === spec.caption);
      for (const [i, o] of spec.options.entries()) {
        if (i > 0) visual.querySelectorAll(".choice button")[i].click();
        await wait(6);
        if (button("Dừng", visual)) button("Dừng", visual).click();
        sounds.length = 0;
        button("Nghe", visual).click();
        await wait(6);
        const count = o.notes.length * (o.together ? 2 : 1);
        assert.equal(sounds.filter((s) => s.kind === "note").length, count, `${topic.id} ${o.label}`);
        assert.equal(visual.querySelectorAll(".note-key.chosen").length, o.notes.length, `${topic.id} ${o.label}`);
        sizes.push([...visual.querySelectorAll(".step text")].map((t) => t.textContent).join(" "));
      }
      if (topic.id === "gam-truong") sizes.forEach((s) => assert.equal(s, "1 1 ½ 1 1 1 ½"));
      if (topic.id === "gam-thu") assert.deepEqual(sizes.slice(0, 2), ["1 ½ 1 1 ½ 1 1", "1 ½ 1 1 ½ 1½ ½"]);
      if (topic.id === "hop-am") assert.deepEqual(sizes, ["4 3", "3 4", "4 3", "4 3", "3 4", "3 4"]);
    }
  }
});

test("tên nốt ghi trong lời là các nốt được tô", () => {
  const names = (o) => o.notes.map((m) => midiName(m, o.flats));
  const find = (id) => TOPICS.find((t) => t.id === id).look[0].options;
  for (const o of find("hop-am")) for (const n of names(o)) assert.ok(o.note.includes(n), `${o.label}: ${n}`);
  assert.deepEqual(names(find("gam-truong")[1]), ["Sol", "La", "Si", "Đô", "Rê", "Mi", "Fa thăng", "Sol"]);
  assert.deepEqual(names(find("gam-truong")[2]), ["Fa", "Sol", "La", "Si giáng", "Đô", "Rê", "Mi", "Fa"]);
  assert.deepEqual(names(find("gam-truong")[3]), ["Rê", "Mi", "Fa thăng", "Sol", "La", "Si", "Đô thăng", "Rê"]);
});

test("nốt mẫu trên khuông nằm gọn quanh khuông, không rơi xuống nhiều dòng kẻ phụ", () => {
  const demos = TOPICS.flatMap((t) => t.look.flatMap((l) => (l.type === "pick" ? l.options.map((o) => o[1]) : [l]))).filter((l) => l.type === "demo");
  assert.ok(demos.length >= 7);
  for (const { caption, piece } of demos) {
    const [low, high] = piece.R ? [60, 81] : [43, 62];
    for (const step of buildScore({ id: "x", ...piece }).steps) for (const n of step.notes) assert.ok(n.midi >= low && n.midi <= high, `${caption} ${n.midi}`);
  }
});

test("nốt đố trên khuông đúng là phím phải bấm", () => {
  for (const t of TOPICS) {
    for (const [, goal] of t.ask) {
      if (!goal.show) continue;
      const score = buildScore({ id: "x", ...goal.show });
      const midis = score.steps.flatMap((s) => s.notes.map((n) => n.midi));
      assert.deepEqual(midis, [goal.midi], t.id);
    }
  }
});

test("bậc vii° là hợp âm giảm", async () => {
  const { chordAt } = await import("../js/view/visuals.js");
  assert.deepEqual(["I", "V", "vi", "vii°"].map((d) => chordAt(["C", 0], d).name), ["C", "G", "Am", "Bdim"]);
  assert.equal(chordAt(["G", 7], "vii°").name, "F#dim");
});

test("đích: quãng tám nào cũng được, bước tương đối, hoặc đúng một phím", () => {
  assert.ok(meets(0, 48) && meets(0, 72) && !meets(0, 61));
  assert.ok(meets("+4", 64, 60) && !meets("+4", 63, 60));
  assert.ok(meets({ midi: 60 }, 60) && !meets({ midi: 60 }, 72));
  assert.deepEqual(targetsOf(7), [7]);
});

test("làm hết mọi câu đố bằng phím đúng", async () => {
  for (const topic of TOPICS.filter((t) => t.ask.length)) {
    await open(`#/nhac-ly/${topic.id}`);
    for (const [text, goal] of topic.ask) {
      assert.equal($(".try-ask").textContent, text);
      if (goal.chord) {
        const low = goal.low ?? goal.chord[0];
        for (const p of goal.chord) {
          press(60 + p + (p < low ? 12 : 0));
          run(0.3);
        }
      } else {
        let last = 60;
        for (const t of targetsOf(goal)) {
          last = typeof t === "string" ? last + Number(t) : (t.midi ?? 60 + t);
          press(last);
          run(0.3);
        }
      }
      assert.match(coach(), /^Đúng rồi/, `${topic.id}: ${text}`);
      if (text === topic.ask.at(-1)[0] && goal === topic.ask.at(-1)[1]) assert.match(coach(), /hết câu hỏi/);
      else button("Câu kế").click();
    }
  }
});

test("bấm sai thì nói đó là phím nào, sai ba lần thì chỉ phím", async () => {
  await open("#/nhac-ly/thang-giang");
  press(65);
  assert.match(coach(), /Đó là Fa\./);
  run(1);
  press(67);
  run(1);
  press(64);
  assert.match(coach(), /Fa thăng/);
  press(66);
  assert.match(coach(), /^Đúng rồi/);
});

test("hợp âm: thiếu nốt thì đếm, sai nốt thấp nhất thì nói", async () => {
  await open("#/nhac-ly/the-dao");
  press(60);
  press(64);
  assert.match(coach(), /2\/3/);
  press(67);
  assert.match(coach(), /thấp nhất đang là Đô/);
  press(64);
  press(67);
  press(72);
  assert.match(coach(), /^Đúng rồi/);
});

test("rời trang thì không còn nghe phím", async () => {
  await open("#/nhac-ly/bay-not");
  const old = $(".try .coach");
  await open("#/nhac-ly");
  const text = old.textContent;
  press(60);
  assert.equal(old.textContent, text);
});
