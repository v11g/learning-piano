/** Tạo phần tử: h("button.primary", { onclick }, "Chơi") */
export function h(selector, props = {}, ...children) {
  if (props === null || typeof props !== "object" || props instanceof Node || Array.isArray(props)) {
    children.unshift(props);
    props = {};
  }
  const [tag, ...classes] = selector.split(".");
  const node = document.createElement(tag || "div");
  if (classes.length) node.className = classes.join(" ");
  for (const [name, value] of Object.entries(props)) {
    if (value === undefined || value === null || value === false) continue;
    if (name.startsWith("on")) node.addEventListener(name.slice(2), value);
    else if (name === "style") node.style.cssText = value;
    else node.setAttribute(name, value === true ? "" : value);
  }
  node.append(...children.flat().filter((c) => c !== null && c !== undefined && c !== false));
  return node;
}

const PATHS = {
  back: "M15 5l-7 7 7 7", play: "M8 5v14l11-7z", stop: "M7 7h10v10H7z", ear: "M8 10a4 4 0 118 0c0 3-3 3.5-3 6a2.5 2.5 0 01-5 .5",
  cable: "M9 3v5M15 3v5M7 8h10v3a5 5 0 01-10 0zM12 16v5",
  mic: "M12 4a2.5 2.5 0 012.5 2.5v5a2.5 2.5 0 01-5 0v-5A2.5 2.5 0 0112 4zM6.5 11.5a5.5 5.5 0 0011 0M12 17v3",
  // Kiểu xem: nốt rơi xuống phím, khuông nhạc trên phím, chỉ khuông nhạc
  falling: "M4 15h16v5H4zM9.300 15v5M14.700 15v5M7 4v4M12 7v5M17 3.500v6", both: "M4 4.500h16M4 7.500h16M4 10.500h16M4 15h16v5H4zM9.300 15v5M14.700 15v5",
  sheet: "M4 5h16M4 8.500h16M4 12h16M4 15.500h16M4 19h16",
  loop: "M5 12a5 5 0 015-5h7m0 0l-3-3m3 3l-3 3M19 12a5 5 0 01-5 5H7m0 0l3 3m-3-3l3-3", check: "M5 12.5l4.500 4.500L19 7.5", more: "M5 12h.01M12 12h.01M19 12h.01",
  click: "M8 20l3-15h2l3 15zM12 15l5-8",
  book: "M12 7C10 5.500 7 5 4 5v13c3 0 6 .5 8 2 2-1.500 5-2 8-2V5c-3 0-6 .5-8 2zM12 7v13",
  home: "M4 11l8-7 8 7v8a1 1 0 01-1 1h-4v-6H9v6H5a1 1 0 01-1-1z", path: "M4 4h16v16H4zM4 9.300h9M4 14.700h9",
  drill: "M4 10v4M7.500 7v10M16.500 7v10M20 10v4M7.500 12h9", side: "M4 5h16v14H4zM9.500 5v14",
  music: "M9 17.500V6l10-2v11.500M9 17.500a2.500 2.500 0 11-5 0 2.500 2.500 0 015 0zM19 15.500a2.500 2.500 0 11-5 0 2.500 2.500 0 015 0z",
  settings: "M4 8h7M17 8h3M4 16h3M13 16h7M14 5.500a2.500 2.500 0 110 5 2.500 2.500 0 010-5zM10 13.500a2.500 2.500 0 110 5 2.500 2.500 0 010-5z",
  share: "M12 14V3.500M8.500 7L12 3.500 15.500 7M8 10.500H5.500v10h13v-10H16", install: "M5 5h14v14H5zM12 9v6M9 12h6",
  lock: "M6 11h12v9H6zM8.500 11V8a3.500 3.500 0 017 0v3", medal: "M12 3.500a5.500 5.500 0 110 11 5.500 5.500 0 010-11zM8.500 13.500L7 21l5-2.500L17 21l-1.500-7.500",
  open: "M4 7V5h6l2 2.500h8V19H4zM12 11v5M9.500 13.500h5",
  trash: "M5 7h14M9 7V4.500h6V7M7 7l1 13h8l1-13M10.500 11v5M13.500 11v5",
  print: "M7 9V4h10v5M7 17H4.500V9h15v8H17M7 14h10v6H7z",
  close: "M6.500 6.500l11 11M17.500 6.500l-11 11", dots: "M12 5.500v.01M12 12v.01M12 18.500v.01", download: "M12 4v11M7.500 11l4.500 4.500 4.500-4.500M5 20h14",
};
export function icon(name) {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("class", `icon icon-${name}`);
  svg.setAttribute("aria-hidden", "true");
  const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
  path.setAttribute("d", PATHS[name]);
  svg.append(path);
  return svg;
}

/** Nhóm nút chọn một. */
export function choice(label, options, value, onchange) {
  const buttons = options.map(([key, text]) =>
    h("button", { type: "button", "aria-pressed": String(key === value), "data-key": key, onclick: () => pick(key) }, text));
  const pick = (key) => {
    buttons.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.key === String(key))));
    onchange(key);
  };
  return h("div.choice", { role: "group", "aria-label": label }, buttons);
}
