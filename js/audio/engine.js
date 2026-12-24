/** AudioContext dùng chung. `now()` là đồng hồ của cả ứng dụng: micro, MIDI, đàn mẫu, máy đếm nhịp. */
let context = null;

/** Phải gọi lần đầu trong một cú bấm chuột hoặc chạm, nếu không trình duyệt chặn âm thanh. */
export function audio() {
  if (!context) {
    const Context = window.AudioContext ?? window.webkitAudioContext;
    context = new Context({ latencyHint: "interactive" });
  }
  if (context.state !== "running") context.resume().catch(() => {});
  return context;
}
export const now = () => context?.currentTime ?? 0;

/** Đổi mốc thời gian của sự kiện (performance.now) sang đồng hồ âm thanh. */
export const fromEventTime = (stamp) => now() - Math.max(0, performance.now() - stamp) / 1000;
