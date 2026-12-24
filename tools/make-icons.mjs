/** Vẽ lại các biểu tượng trong assets/: node tools/make-icons.mjs. Mỗi loại máy cắt góc một kiểu nên cần nhiều bản. */
import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import canvas from "@napi-rs/canvas";

const root = fileURLToPath(new URL("../assets/", import.meta.url));
const EBONY = "#15161d", IVORY = "#f6f5f1", BLUE = "#3b82f6";
// Ba phím trắng thò xuống từ cạnh trên, hai phím đen; phím bên phải là phím đang bấm. Khung 64 x 64.
const key = (x, w, bottom, fill, r = 3) => ({ fill, d: `M${x} -2h${w}V${bottom - r}a${r} ${r} 0 0 1-${r} ${r}h-${w - 2 * r}a${r} ${r} 0 0 1-${r}-${r}z` });
const SHAPES = [key(8.5, 14.5, 53, IVORY), key(24.75, 14.5, 53, IVORY), key(41, 14.5, 56, BLUE), key(18.25, 11.25, 33, EBONY, 2), key(34.5, 11.25, 33, EBONY, 2)];

const svg = (radius) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><clipPath id="c"><rect width="64" height="64" rx="${radius}"/></clipPath><g clip-path="url(#c)"><path fill="${EBONY}" d="M0 0h64v64H0z"/>${SHAPES.map((s) => `<path fill="${s.fill}" d="${s.d}"/>`).join("")}</g></svg>\n`;

/** `radius` 0: để máy tự cắt góc. `scale`: thu hình vào giữa, cho bản mà máy có thể cắt thành hình tròn. */
function png(name, size, { radius = 0, scale = 1 }) {
  const surface = canvas.createCanvas(size, size);
  const c = surface.getContext("2d");
  c.scale(size / 64, size / 64);
  c.beginPath();
  c.roundRect(0, 0, 64, 64, radius);
  c.clip();
  c.fillStyle = EBONY;
  c.fillRect(0, 0, 64, 64);
  c.translate(32, 0);
  c.scale(scale, scale);
  c.translate(-32, 0);
  for (const s of SHAPES) {
    c.fillStyle = s.fill;
    c.fill(new canvas.Path2D(s.d));
  }
  writeFileSync(`${root}icons/${name}`, surface.toBuffer("image/png"));
}
writeFileSync(`${root}icon.svg`, svg(14));
png("icon-192.png", 192, { radius: 14 });
png("icon-512.png", 512, { radius: 14 });
png("apple-touch-icon.png", 180, {});
png("icon-maskable-512.png", 512, { scale: 0.82 });
