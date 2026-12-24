/**
 * Bàn phím 3D: nốt trượt trên mặt phẳng nghiêng về phía phím, đầu nốt chạm vạch sáng là lúc bấm.
 * Hai bàn tay cách điệu đứng sẵn trên phím; ngón cần dùng sáng lên và ấn xuống.
 * Bản 2D (stage2d.js) có cùng các hàm công khai để thay thế khi máy không chạy được WebGL.
 */
import * as THREE from "../../vendor/three.module.min.js";
import { QUARTER } from "../practice/score.js";
import { keyboardLayout } from "./keyboard-layout.js";

const WHITE_LENGTH = 4.5; // ngắn hơn phím thật một chút để nhường chỗ cho đường nốt
const BLACK_LENGTH = 2.8;
const LANE = 26; // chiều dài đường nốt chạy, tính bằng bề rộng phím
export const HAND_COLORS = { R: 0x3b82f6, L: 0xf08431 };
const HIT = 0x2fbf7a;
const WRONG = 0xf0476f;
const REACH = [0, 0, 1, 2, 3, 4]; // vị trí ngón tính theo phím trắng, so với ngón cái

/** Ảnh chữ dùng làm vật liệu, tạo một lần cho mỗi nhãn. */
const labels = new Map();
function labelTexture(text, color = "#fff", size = 88) {
  const key = `${text}|${color}|${size}`;
  if (!labels.has(key)) {
    const canvas = document.createElement("canvas");
    const width = text.length > 4 ? 320 : 128; // tên như "Sol thăng" cần khung dài hơn
    canvas.width = width;
    canvas.height = 128;
    const g = canvas.getContext("2d");
    g.fillStyle = color;
    g.font = `800 ${size}px "Be Vietnam Pro", sans-serif`;
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.fillText(text, width / 2, 70);
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 4;
    labels.set(key, texture);
  }
  return labels.get(key);
}

function roundedBox(width, height, depth, radius) {
  const shape = new THREE.Shape();
  const [w, d, r] = [width / 2, depth / 2, Math.min(radius, width / 2, depth / 2)];
  shape.moveTo(-w + r, -d);
  shape.lineTo(w - r, -d);
  shape.quadraticCurveTo(w, -d, w, -d + r);
  shape.lineTo(w, d - r);
  shape.quadraticCurveTo(w, d, w - r, d);
  shape.lineTo(-w + r, d);
  shape.quadraticCurveTo(-w, d, -w, d - r);
  shape.lineTo(-w, -d + r);
  shape.quadraticCurveTo(-w, -d, -w + r, -d);
  const bevel = Math.min(0.05, height / 3);
  const geometry = new THREE.ExtrudeGeometry(shape, { depth: height - bevel * 2, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelOffset: -bevel, bevelSegments: 2, curveSegments: 4 });
  geometry.rotateX(-Math.PI / 2);
  geometry.translate(0, bevel, 0);
  return geometry;
}

export class Stage3D {
  /** @param {HTMLCanvasElement} canvas @param {{onKey?:(midi:number)=>void, renderer?:object}} options */
  constructor(canvas, { onKey, renderer } = {}) {
    this.canvas = canvas;
    this.renderer = renderer ?? new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "low-power" });
    this.renderer.setClearColor(0x15161d);
    this.renderer.localClippingEnabled = true;
    // Nốt đã chạm vạch thì biến mất dần sau vạch, không tràn lên phím
    this.clip = [new THREE.Plane(new THREE.Vector3(0, 0, -1), -0.3)];
    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.Fog(0x15161d, 17, 33);
    this.camera = new THREE.PerspectiveCamera(38, 2, 0.1, 100);
    this.scene.add(new THREE.HemisphereLight(0xffffff, 0x3a3a48, 1.9));
    const sun = new THREE.DirectionalLight(0xffffff, 1.7);
    sun.position.set(-6, 12, 8);
    this.scene.add(sun);
    this.board = new THREE.Group();
    this.lane = new THREE.Group();
    this.scene.add(this.board, this.lane);
    this.flashes = [];
    this.notes = [];
    this.hands = {};
    if (onKey) {
      canvas.addEventListener("pointerdown", (event) => {
        const midi = this.#pick(event);
        if (midi !== null) onKey(midi);
      });
    }
  }

  /**
   * @param {[number, number]} range
   * @param {ReturnType<import("../practice/score.js").stepsFor>} steps
   */
  setScore(score, steps, range, { names = true } = {}) {
    this.score = score;
    this.steps = steps;
    this.names = names;
    for (const group of [this.board, this.lane]) {
      group.traverse((node) => node.geometry?.dispose());
      group.clear();
    }
    this.layout = keyboardLayout(...range);
    this.half = this.layout.width / 2;
    this.speed = LANE / (QUARTER * (score.compound ? 8 : 8)); // 8 nốt đen nhìn trước được
    this.#buildKeys();
    this.#buildLane(score);
    this.#buildNotes(steps);
    this.#buildHands(steps);
    this.#planPan(steps);
    this.frameCamera();
    this.update({ tick: 0, targets: new Map(), delta: 1 });
  }

  #x(midi) {
    return this.layout.byMidi.get(midi).x - this.half;
  }

  #buildKeys() {
    this.keys = new Map();
    const white = roundedBox(0.95, 0.8, WHITE_LENGTH, 0.1);
    const black = roundedBox(this.layout.keys.find((k) => k.black)?.width ?? 0.58, 0.72, BLACK_LENGTH, 0.1);
    for (const key of this.layout.keys) {
      const pivot = new THREE.Group(); // bản lề ở đầu trong của phím
      pivot.position.set(key.x - this.half, key.black ? 0.42 : 0, 0);
      const material = new THREE.MeshStandardMaterial({ color: key.black ? 0x1c1d24 : 0xf6f5f1, roughness: key.black ? 0.35 : 0.45 });
      const mesh = new THREE.Mesh(key.black ? black : white, material);
      mesh.position.z = (key.black ? BLACK_LENGTH : WHITE_LENGTH) / 2;
      mesh.userData.midi = key.midi;
      pivot.add(mesh);
      if (key.midi % 12 === 0) {
        const tag = this.#tag("Đô", key.midi === 60 ? "#2468e5" : "#a3a7b2", key.midi === 60 ? 62 : 46);
        tag.position.set(0, 0.83, WHITE_LENGTH - 0.42);
        tag.scale.setScalar(key.midi === 60 ? 1 : 0.8); // Đô giữa: xanh và to hơn
        pivot.add(tag);
      }
      this.board.add(pivot);
      this.keys.set(key.midi, { pivot, mesh, material, black: key.black, rest: material.color.clone(), press: 0, color: null });
    }
    // Dải nỉ đỏ và thành đàn phía sau phím
    const felt = new THREE.Mesh(new THREE.BoxGeometry(this.layout.width + 0.3, 0.22, 0.24), new THREE.MeshStandardMaterial({ color: 0x9c2036, roughness: 1 }));
    felt.position.set(0, 0.8, -0.14);
    const slip = new THREE.Mesh(new THREE.BoxGeometry(this.layout.width + 1.4, 0.7, 0.8), new THREE.MeshStandardMaterial({ color: 0x23242d, roughness: 0.3 }));
    slip.position.set(0, -0.1, WHITE_LENGTH + 0.5);
    this.board.add(felt, slip);
    for (const side of [-1, 1]) {
      const cheek = new THREE.Mesh(roundedBox(0.6, 1.5, WHITE_LENGTH + 1.1, 0.12), slip.material);
      cheek.position.set(side * (this.half + 0.38), -0.45, WHITE_LENGTH / 2 + 0.3);
      this.board.add(cheek);
    }
  }

  #tag(text, color, size) {
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.9), new THREE.MeshBasicMaterial({ map: labelTexture(text, color, size), transparent: true, depthWrite: false }));
    mesh.rotation.x = -Math.PI / 2;
    return mesh;
  }

  #buildLane(score) {
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(this.layout.width, LANE), new THREE.MeshBasicMaterial({ color: 0x1b1d26 }));
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(0, 0.78, -LANE / 2 - 0.26);
    this.lane.add(floor);
    // Vệt tối dưới phím đen, để nhìn thẳng xuống biết nốt rơi vào phím nào
    for (const key of this.layout.keys) {
      if (!key.black) continue;
      const strip = new THREE.Mesh(new THREE.PlaneGeometry(key.width, LANE), new THREE.MeshBasicMaterial({ color: 0x14151b }));
      strip.rotation.x = -Math.PI / 2;
      strip.position.set(key.x - this.half, 0.785, -LANE / 2 - 0.26);
      this.lane.add(strip);
    }
    for (let i = 0, x = -this.half; i <= this.layout.width; i++, x++) {
      const key = this.layout.keys.find((k) => !k.black && Math.abs(k.x - 0.5 - i) < 0.01);
      if (!key || ![0, 5].includes(key.midi % 12)) continue; // kẻ ở Đô và Fa: ranh giới hai nhóm phím đen
      const line = new THREE.Mesh(new THREE.PlaneGeometry(0.03, LANE), new THREE.MeshBasicMaterial({ color: key.midi % 12 ? 0x2c2f3c : 0x4a4e60 }));
      line.rotation.x = -Math.PI / 2;
      line.position.set(x, 0.79, -LANE / 2 - 0.26);
      this.lane.add(line);
    }
    this.moving = new THREE.Group();
    this.lane.add(this.moving);
    for (const { start } of score.measures) {
      const bar = new THREE.Mesh(new THREE.PlaneGeometry(this.layout.width, 0.05), new THREE.MeshBasicMaterial({ color: 0x4a4e60 }));
      bar.rotation.x = -Math.PI / 2;
      bar.position.set(0, 0.795, -start * this.speed);
      this.moving.add(bar);
    }
    this.gate = new THREE.Mesh(new THREE.PlaneGeometry(this.layout.width, 0.12), new THREE.MeshBasicMaterial({ color: 0xffffff }));
    this.gate.rotation.x = -Math.PI / 2;
    this.gate.position.set(0, 0.81, -0.32);
    this.lane.add(this.gate);
  }

  #buildNotes(steps) {
    this.notes = [];
    for (const step of steps) {
      for (const note of step.notes) {
        const key = this.layout.byMidi.get(note.midi);
        const length = Math.max(0.42, note.ticks * this.speed - 0.14);
        const width = key.black ? key.width : 0.84;
        const material = new THREE.MeshStandardMaterial({ color: HAND_COLORS[note.hand], roughness: 0.35, emissive: HAND_COLORS[note.hand], emissiveIntensity: key.black ? 0.05 : 0.22, transparent: true, clippingPlanes: this.clip });
        const mesh = new THREE.Mesh(roundedBox(width, 0.3, length, 0.16), material);
        mesh.position.set(this.#x(note.midi), key.black ? 0.95 : 0.82, -step.start * this.speed - length / 2 - 0.32);
        if (note.finger) {
          const tag = this.#tag(String(note.finger), "#fff", 92);
          tag.position.set(0, 0.32, length / 2 - 0.38);
          tag.scale.setScalar(key.black ? 0.7 : 0.86);
          tag.material.clippingPlanes = this.clip;
          mesh.add(tag);
        }
        this.moving.add(mesh);
        this.notes.push({ mesh, material, step: step.index, note, state: null });
      }
    }
  }

  /** Bàn tay: năm ngón là năm viên nang, đặt theo nốt có số ngón gần nhất. */
  #buildHands(steps) {
    this.hands = {};
    for (const hand of ["R", "L"]) {
      if (!steps.some((s) => s.notes.some((n) => n.hand === hand && n.finger))) continue;
      const group = new THREE.Group();
      const skin = new THREE.MeshStandardMaterial({ color: HAND_COLORS[hand], roughness: 0.6, transparent: true, opacity: 0.34, depthWrite: false });
      const fingers = [null];
      for (let f = 1; f <= 5; f++) {
        const material = skin.clone();
        const reach = [0, 2.1, 3, 3.2, 3.1, 2.6][f];
        const mesh = new THREE.Mesh(new THREE.CapsuleGeometry(f === 1 ? 0.3 : 0.25, reach, 6, 12), material);
        const holder = new THREE.Group();
        mesh.position.y = -reach / 2 - 0.2; // đầu ngón ở gốc tọa độ của holder khi xoay
        holder.add(mesh);
        const badge = new THREE.Sprite(new THREE.SpriteMaterial({ map: labelTexture(String(f), "#fff", 96), transparent: true, depthTest: false }));
        badge.scale.setScalar(0.95);
        badge.renderOrder = 5;
        group.add(holder, badge);
        fingers.push({ holder, mesh, material, badge, reach, x: null, z: 4, lift: 1.5 });
      }
      this.board.add(group);
      // Vị trí bàn tay ở mỗi bước: tọa độ x của ngón cái suy ra từ các nốt có số ngón
      const seats = steps.map((step) => {
        const mine = step.notes.filter((n) => n.hand === hand && n.finger);
        if (!mine.length) return null;
        const side = hand === "R" ? 1 : -1;
        const thumb = mine.reduce((a, n) => a + this.#x(n.midi) - side * REACH[n.finger], 0) / mine.length;
        return { thumb, notes: mine };
      });
      for (let i = seats.length - 1, next = null; i >= 0; i--) seats[i] ? (next = seats[i]) : (seats[i] = next && { thumb: next.thumb, notes: [] });
      for (let i = 0, prev = null; i < seats.length; i++) seats[i] ? (prev = seats[i]) : (seats[i] = prev && { thumb: prev.thumb, notes: [] });
      this.hands[hand] = { group, fingers, seats };
    }
  }

  setHandsVisible(visible) {
    this.handsVisible = visible;
  }

  #poseHands(stepIndex, targets, ease) {
    for (const [hand, { group, fingers, seats }] of Object.entries(this.hands)) {
      const seat = seats[Math.min(stepIndex, seats.length - 1)];
      const show = this.handsVisible !== false && Boolean(seat);
      group.visible = show;
      const side = hand === "R" ? 1 : -1;
      let middle = 0;
      for (let f = 1; f <= 5; f++) {
        const finger = fingers[f];
        if (!show) continue;
        const note = seat.notes.find((n) => n.finger === f);
        const black = note && this.keys.get(note.midi).black;
        const x = note ? this.#x(note.midi) : seat.thumb + side * REACH[f];
        const active = Boolean(note) && targets.has(note.midi);
        const z = black ? 2.05 : f === 1 || f === 5 ? 3.6 : 3.4;
        finger.x = finger.x === null ? x : finger.x + (x - finger.x) * ease;
        finger.z += (z - finger.z) * ease;
        finger.lift += ((active ? 0.98 : 1.5) + (black ? 0.35 : 0) - finger.lift) * ease;
        middle += finger.x / 5;
        finger.active = active;
        finger.material.opacity = active ? 0.95 : 0.3;
        finger.material.depthWrite = active;
        finger.material.emissive.setHex(active ? HAND_COLORS[hand] : 0);
        finger.material.emissiveIntensity = active ? 0.35 : 0;
      }
      if (!show) continue;
      for (let f = 1; f <= 5; f++) {
        const finger = fingers[f];
        // Ngón nối từ đầu ngón (trên phím) về phía lòng bàn tay
        const tip = new THREE.Vector3(finger.x, finger.lift, finger.z);
        const knuckle = new THREE.Vector3(0, 2.3, 6.9);
        // Phối cảnh làm phần gần mắt xòe ra; kéo khớp ngón về để ngón trông thẳng với phím nó bấm
        const near = knuckle.distanceTo(this.camera.position) / tip.distanceTo(this.camera.position);
        knuckle.x = (finger.x + (middle - finger.x) * 0.14) * near;
        const direction = knuckle.clone().sub(tip);
        const length = direction.length();
        finger.holder.position.copy(tip);
        finger.holder.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), direction.normalize());
        finger.mesh.position.y = finger.reach / 2 + 0.25;
        finger.mesh.scale.set(1, Math.min(1.25, length / (finger.reach + 0.6)), 1);
        finger.badge.position.set(tip.x + (knuckle.x - tip.x) * 0.16, tip.y + 0.3, tip.z + 0.5);
        finger.badge.material.opacity = finger.active ? 1 : 0.55;
      }
    }
  }

  /** Khung hẹp không đủ chỗ cho bàn phím rộng: tính sẵn tâm cần nhìn ở mỗi bước (gồm ba bước sau). */
  #planPan(steps) {
    this.widest = 0;
    this.centres = steps.map((_, i) => {
      const xs = steps.slice(i, i + 4).flatMap((s) => s.notes.map((n) => this.#x(n.midi)));
      const [min, max] = [Math.min(...xs), Math.max(...xs)];
      this.widest = Math.max(this.widest, max - min);
      return (min + max) / 2;
    });
  }

  #pan(step, ease) {
    const room = Math.max(0, this.half - this.visible / 2);
    const goal = this.centres.length && room ? Math.min(room, Math.max(-room, this.centres[Math.min(step, this.centres.length - 1)])) : 0;
    this.camera.position.x += (goal - this.camera.position.x) * Math.min(1, ease * 0.35);
  }

  frameCamera() {
    const { clientWidth: w = 800, clientHeight: h = 400 } = this.canvas;
    const aspect = Math.max(0.4, w / Math.max(1, h));
    this.camera.aspect = aspect;
    this.visible = aspect < 1.1 ? Math.min(this.layout.width, Math.max(15, this.widest + 4)) : this.layout.width;
    const spread = this.visible + 1.6;
    const fov = THREE.MathUtils.degToRad(this.camera.fov);
    // Lùi máy quay vừa đủ để phần cần thấy lọt khung ngang
    const byWidth = spread / 2 / (Math.tan(fov / 2) * aspect);
    const distance = Math.max(byWidth + 3.6, 13);
    const narrow = aspect < 1.1;
    this.camera.position.set(0, distance * (narrow ? 0.9 : 0.78), WHITE_LENGTH + distance * (narrow ? 0.52 : 0.58));
    // Ngắm sao cho mép trước của phím nằm sát đáy khung, phần còn lại dành cho nốt đang tới
    const front = new THREE.Vector3();
    let [far, near] = [-24, 6];
    for (let i = 0; i < 18; i++) {
      const middle = (far + near) / 2;
      this.camera.lookAt(0, 0, middle);
      this.camera.updateMatrixWorld();
      this.camera.updateProjectionMatrix();
      if (front.set(0, 0, WHITE_LENGTH + 1.1).project(this.camera).y < -0.9) far = middle;
      else near = middle;
    }
    this.scene.fog.near = distance + 6;
    this.scene.fog.far = distance + LANE * 0.9;
    this.camera.updateProjectionMatrix();
  }

  resize() {
    const { clientWidth: w, clientHeight: h } = this.canvas;
    if (!w || !h) return;
    this.renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
    this.renderer.setSize(w, h, false);
    if (this.layout) this.frameCamera();
  }

  /** Nháy một phím: "hit" xanh lá, "wrong" đỏ, kèm tên nốt vừa đánh nhầm. */
  flash(midi, kind, text = "") {
    const key = this.keys?.get(midi);
    if (!key) return;
    this.flashes = this.flashes.filter((f) => f.midi !== midi || !f.sprite);
    const flash = { midi, kind, life: 1 };
    if (text) {
      const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: labelTexture(text, "#ff8fa8", 54), transparent: true, depthTest: false }));
      sprite.scale.set(text.length > 4 ? 6.5 : 2.6, 2.6, 1);
      sprite.renderOrder = 6;
      sprite.position.set(this.#x(midi), 2.4, 1.9);
      this.scene.add(sprite);
      flash.sprite = sprite;
    }
    this.flashes.push(flash);
  }

  /** @param {number} step @param {number} midi @param {"hit"|"missed"|null} state */
  markNote(step, midi, state) {
    for (const item of this.notes) if (item.step === step && item.note.midi === midi) item.state = state;
  }
  clearMarks() {
    for (const item of this.notes) item.state = null;
  }

  /**
   * @param {{tick:number, step?:number, targets:Map<number,string>, delta:number, held?:Set<number>}} frame
   *   targets: phím đang chờ → tay; delta: giây từ khung trước
   */
  update({ tick, step = 0, targets, delta, held }) {
    const ease = 1 - Math.exp(-delta * 12);
    this.moving.position.z = tick * this.speed;
    for (const { mesh, material, note, state } of this.notes) {
      const z = mesh.position.z + this.moving.position.z;
      const length = note.ticks * this.speed;
      mesh.visible = z < length / 2 + 0.2 && z > -LANE - 4;
      if (!mesh.visible) continue;
      const color = state === "hit" ? HIT : state === "missed" ? 0x5d6070 : HAND_COLORS[note.hand];
      material.color.setHex(color);
      material.emissive.setHex(color);
      const passed = z + length / 2 > 0.1; // phần đã qua vạch thì mờ đi
      material.opacity = state === "missed" ? 0.4 : passed ? Math.max(0.12, 0.9 - (z + length / 2) * 0.5) : 1;
    }

    for (const flash of this.flashes) {
      flash.life -= delta / (flash.kind === "wrong" ? 0.9 : 0.4);
      if (flash.sprite) {
        flash.sprite.material.opacity = Math.max(0, Math.min(1, flash.life * 2));
        flash.sprite.position.y += delta * 0.5;
        if (flash.life <= 0) {
          this.scene.remove(flash.sprite);
          flash.sprite.material.dispose();
        }
      }
    }
    this.flashes = this.flashes.filter((f) => f.life > 0);

    for (const [midi, key] of this.keys) {
      const flash = this.flashes.find((f) => f.midi === midi);
      const hand = targets.get(midi);
      const down = flash || held?.has(midi) ? 1 : 0;
      key.press += (down - key.press) * Math.min(1, delta * 30);
      key.pivot.rotation.x = key.press * 0.045;
      key.material.color.copy(key.rest);
      key.material.emissive.setHex(0);
      if (flash) {
        key.material.color.setHex(flash.kind === "wrong" ? WRONG : HIT);
        key.material.emissive.setHex(flash.kind === "wrong" ? WRONG : HIT);
        key.material.emissiveIntensity = 0.35 * flash.life;
      } else if (hand) {
        key.material.color.setHex(HAND_COLORS[hand]);
        key.material.emissive.setHex(HAND_COLORS[hand]);
        key.material.emissiveIntensity = 0.25;
      }
    }
    this.#poseHands(step, targets, ease);
    this.#pan(step, ease);
    this.renderer.render(this.scene, this.camera);
  }

  #pick(event) {
    if (!this.keys) return null;
    const box = this.canvas.getBoundingClientRect();
    const point = new THREE.Vector2(((event.clientX - box.left) / box.width) * 2 - 1, -((event.clientY - box.top) / box.height) * 2 + 1);
    const ray = new THREE.Raycaster();
    ray.setFromCamera(point, this.camera);
    const [first] = ray.intersectObjects([...this.keys.values()].map((k) => k.mesh), false);
    return first?.object.userData.midi ?? null;
  }

  dispose() {
    this.scene.traverse((node) => {
      node.geometry?.dispose();
      if (node.material) [node.material].flat().forEach((m) => m.dispose());
    });
    this.renderer.dispose();
  }
}

/** Máy có chạy được WebGL không. */
export function webglAvailable() {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2") ?? canvas.getContext("webgl"));
  } catch {
    return false;
  }
}
