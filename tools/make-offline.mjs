/** Ghi danh sách tệp và mã băm vào sw.js. Chạy trước mỗi lần đưa bản mới lên: node tools/make-offline.mjs */
import { createHash } from "node:crypto";
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const FOLDERS = ["assets", "css", "js", "sheets", "vendor"];
const hash = (data) => createHash("sha256").update(data).digest("hex").slice(0, 16);

export function listFiles() {
  const inside = FOLDERS.flatMap((folder) =>
    readdirSync(root + folder, { recursive: true, withFileTypes: true }).filter((f) => f.isFile()).map((f) => `${f.parentPath ?? f.path}/${f.name}`.slice(root.length)));
  const paths = ["index.html", "manifest.webmanifest", "selftest.html", ...inside].sort();
  return Object.fromEntries(paths.map((path) => [path, hash(readFileSync(root + path))]));
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const files = listFiles();
  const text = JSON.stringify(files, null, 2);
  const worker = readFileSync(`${root}sw.js`, "utf8");
  const logic = worker.replace(/\/\/ <danh-sach>[\s\S]*\/\/ <\/danh-sach>/, "");
  const block = `// <danh-sach>\nconst VERSION = "${hash(text + logic).slice(0, 7)}";\nconst FILES = ${text};\n// </danh-sach>`;
  writeFileSync(`${root}sw.js`, worker.replace(/\/\/ <danh-sach>[\s\S]*\/\/ <\/danh-sach>/, () => block));
  console.log(Object.keys(files).length, "tệp, bản", block.match(/VERSION = "(\w+)"/)[1]);
}
