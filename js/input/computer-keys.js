/** Hàng phím chữ của máy tính thay cho một quãng tám rưỡi, bắt đầu từ Đô giữa ở phím A. */
import { hub } from "./hub.js";

const ROW = "awsedftgyhujkolp";

export function pressFromComputer(event) {
  if (event.repeat || event.ctrlKey || event.metaKey || event.altKey || event.key.length !== 1) return;
  if (event.target.closest?.("input, select, textarea")) return;
  const index = ROW.indexOf(event.key.toLowerCase());
  if (index >= 0) hub.press(60 + index);
}
