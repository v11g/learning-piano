/** Mở tệp nén .mxl bằng bộ giải nén có sẵn trong trình duyệt. Có giới hạn cỡ để tệp hỏng không làm treo trang. */
const LIMIT = 24e6;
const BROKEN = "Tệp nén bị hỏng, không mở được.";

/** @returns {Map<string, () => Promise<Uint8Array>>} */
export function unzip(bytes) {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  let end = bytes.length - 22;
  while (end >= 0 && view.getUint32(end, true) !== 0x06054b50) end--;
  if (end < 0) throw new Error(BROKEN);
  const files = new Map();
  let at = view.getUint32(end + 16, true);
  for (let left = Math.min(200, view.getUint16(end + 10, true)); left > 0; left--) {
    if (at + 46 > bytes.length || view.getUint32(at, true) !== 0x02014b50) throw new Error(BROKEN);
    const method = view.getUint16(at + 10, true);
    const packed = view.getUint32(at + 20, true);
    const [name, extra, comment] = [28, 30, 32].map((offset) => view.getUint16(at + offset, true));
    const local = view.getUint32(at + 42, true);
    files.set(new TextDecoder().decode(bytes.subarray(at + 46, at + 46 + name)), async () => {
      if (local + 30 > bytes.length) throw new Error(BROKEN);
      const start = local + 30 + view.getUint16(local + 26, true) + view.getUint16(local + 28, true);
      const data = bytes.subarray(start, start + packed);
      if (method === 0) return data;
      if (method !== 8) throw new Error("Tệp nén kiểu lạ, không mở được. Thử xuất lại dạng .musicxml.");
      return inflate(data);
    });
    at += 46 + name + extra + comment;
  }
  return files;
}

async function inflate(data) {
  let stream;
  try {
    stream = new Blob([data]).stream().pipeThrough(new DecompressionStream("deflate-raw"));
  } catch {
    throw new Error("Trình duyệt này chưa mở được tệp .mxl. Xuất lại bản nhạc dạng .musicxml rồi thử lại.");
  }
  const parts = [];
  let size = 0;
  const reader = stream.getReader();
  for (;;) {
    const { done, value } = await reader.read().catch(() => { throw new Error(BROKEN); });
    if (done) break;
    size += value.length;
    if (size > LIMIT) {
      reader.cancel();
      throw new Error("Bản nhạc bên trong tệp quá lớn.");
    }
    parts.push(value);
  }
  const all = new Uint8Array(size);
  let offset = 0;
  for (const part of parts) {
    all.set(part, offset);
    offset += part.length;
  }
  return all;
}
