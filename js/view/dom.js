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
  mic: "M12 4a2.5 2.5 0 012.5 2.5v5a2.5 2.5 0 01-5 0v-5A2.5 2.5 0 0112 4zM6.5 11.5a5.5 5.5 0 0011 0M12 17v3",
  loop: "M5 12a5 5 0 015-5h7m0 0l-3-3m3 3l-3 3M19 12a5 5 0 01-5 5H7m0 0l3 3m-3-3l3-3", check: "M5 12.5l4.500 4.500L19 7.5", more: "M5 12h.01M12 12h.01M19 12h.01",
  click: "M8 20l3-15h2l3 15zM12 15l5-8",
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
