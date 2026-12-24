/** Dựng từng phím của một bộ tiếng .sf2/.sf3 bằng FluidSynth: node soundfont.mjs tệp.sf2 bank/ 0:0:tên ... (không có tên thì liệt kê). Cần npm install js-synthesizer. */
import { createRequire } from "node:module";
import { readFileSync, writeFileSync } from "node:fs";
const require = createRequire(import.meta.url);
const Mod = require("js-synthesizer/externals/libfluidsynth-2.4.6-with-libsndfile.js");
const JS = require("js-synthesizer");
JS.Synthesizer.initializeWithFluidSynthModule(Mod);
await JS.waitForReady();
const [, , file, prefix, ...presets] = process.argv;
const SR = 48000;
const syn = new JS.Synthesizer();
syn.init(SR, { reverbActive: false, chorusActive: false, gain: 0.6, polyphony: 64 });
const id = await syn.loadSFont(readFileSync(file).buffer.slice(0));
if (!presets.length) {
  const sf = syn.getSFontObject(id);
  for (const p of sf.getPresetIterable()) if (p.num < 8 || p.name.match(/piano/i)) console.log(p.bankNum, p.num, p.name);
  process.exit();
}
for (const spec of presets) {
  const [bank, prog, name] = spec.split(":");
  const meta = [];
  const parts = [];
  let off = 0;
  syn.midiProgramSelect(0, id, +bank, +prog);
  for (let n = 24; n <= 106; n += +process.env.STEP || 2)
    for (const v of [38, 72, 108]) {
      const dur = n < 60 ? 4.5 : n < 84 ? 3 : 1.5;
      const L = Math.round(dur * SR),
        R = Math.round(0.4 * SR);
      const buf = new Float32Array(L + R);
      const run = (a, b) => {
        for (let o = a; o < b; o += 4096) {
          const k = Math.min(4096, b - o);
          const l = new Float32Array(k),
            r = new Float32Array(k);
          syn.render([l, r]);
          for (let i = 0; i < k; i++) buf[o + i] = (l[i] + r[i]) / 2;
        }
      };
      syn.midiNoteOn(0, n, v);
      run(0, L);
      syn.midiNoteOff(0, n);
      run(L, L + R);
      syn.midiAllSoundsOff(0);
      const t = new Float32Array(4800);
      syn.render([t, t.slice()]);
      parts.push(buf);
      meta.push([n, v, off, L, R]);
      off += buf.length;
    }
  const all = new Float32Array(off);
  let o = 0;
  for (const p of parts) {
    all.set(p, o);
    o += p.length;
  }
  writeFileSync(`${prefix}${name}.f32`, Buffer.from(all.buffer));
  writeFileSync(`${prefix}${name}.json`, JSON.stringify(meta));
  console.log(name, (off / SR) | 0, "s");
}
process.exit();
