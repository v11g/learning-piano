/** Tiếng đàn mẫu (Salamander Grand Piano) và tiếng gõ nhịp. */
import { audio } from "./engine.js";

const NAMES = ["C", "Ds", "Fs", "A"];
const SAMPLES = []; // {midi, url}
for (let octave = 2; octave <= 6; octave++) {
  NAMES.forEach((name, i) => SAMPLES.push({ midi: 12 * (octave + 1) + i * 3, url: `assets/piano/${name}${octave}.mp3` }));
}

let loading = null;
const buffers = new Map();
let output = null;
const playing = new Set();

export function loadPiano() {
  const ctx = audio();
  if (!output) {
    output = ctx.createGain();
    output.gain.value = 0.9;
    output.connect(ctx.destination);
  }
  loading ??= Promise.all(
    SAMPLES.map(async ({ midi, url }) => {
      const data = await (await fetch(url)).arrayBuffer();
      buffers.set(midi, await ctx.decodeAudioData(data));
    }),
  ).catch((error) => {
    loading = null; // cho phép thử lại
    throw error;
  });
  return loading;
}

/** @param {{midi:number, at:number, duration:number, gain?:number}} note at: giây theo đồng hồ âm thanh */
export function playNote({ midi, at, duration, gain = 0.7 }) {
  const ctx = audio();
  const root = [...buffers.keys()].reduce((a, b) => (Math.abs(b - midi) < Math.abs(a - midi) ? b : a), Infinity);
  if (!Number.isFinite(root)) return;
  const source = ctx.createBufferSource();
  source.buffer = buffers.get(root);
  source.playbackRate.value = 2 ** ((midi - root) / 12);
  const envelope = ctx.createGain();
  const start = Math.max(at, ctx.currentTime);
  envelope.gain.setValueAtTime(gain, start);
  envelope.gain.setValueAtTime(gain, start + duration);
  envelope.gain.setTargetAtTime(0, start + duration, 0.06);
  source.connect(envelope).connect(output);
  source.start(start);
  source.stop(start + duration + 0.5);
  playing.add(source);
  source.onended = () => playing.delete(source);
}

export function stopPlaying() {
  for (const source of playing) {
    try {
      source.stop();
    } catch {
      /* chưa kịp bắt đầu */
    }
  }
  playing.clear();
}

/**
 * Tiếng nhịp nằm trên 7 kHz: tai nghe rõ, còn bộ nghe nốt chỉ xét dưới 5,5 kHz
 * nên micro có thu lại cũng không bị nhầm là tiếng đàn.
 */
export function playClick(at, accent) {
  const ctx = audio();
  const osc = ctx.createOscillator();
  const envelope = ctx.createGain();
  osc.frequency.value = accent ? 9200 : 7800;
  const start = Math.max(at, ctx.currentTime);
  envelope.gain.setValueAtTime(0, start);
  envelope.gain.linearRampToValueAtTime(accent ? 0.5 : 0.3, start + 0.004);
  envelope.gain.setTargetAtTime(0, start + 0.014, 0.008);
  osc.connect(envelope).connect(ctx.destination);
  osc.start(start);
  osc.stop(start + 0.09);
  playing.add(osc);
  osc.onended = () => playing.delete(osc);
}
