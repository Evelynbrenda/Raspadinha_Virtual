import { $ } from "./dom.js";
import { sex, COLOR, LINES, board, revealed, assign } from "./game-logic.js";
import { startReveal } from "./reveal.js";

/* ---------- raspadinha ---------- */
// centro dos círculos dourados da arte (px na imagem 1024x1536)
const CX = [308, 517, 725], CY = [677, 886, 1092];
let done = false, pending = null;

export function buildBoard() {
  board.forEach((s, i) => {
    const cell = document.createElement("div");
    cell.className = "cell";
    cell.style.left = CX[i % 3] / 10.24 + "%";
    cell.style.top = CY[Math.floor(i / 3)] / 15.36 + "%";
    cell.innerHTML = `<svg class="icon"><use href="#onesie"/></svg>
      <canvas tabindex="0" aria-label="Círculo ${i + 1}: raspe para revelar (Enter)"></canvas>`;
    $("board").append(cell);
    setupScratch(cell.querySelector("canvas"), i);
  });
}

export const paintBoard = () => board.forEach((_, i) => paintCell(i));

function paintCell(i) {
  const c = $("board").children[i].querySelector("canvas"), r = c.getBoundingClientRect(), d = devicePixelRatio || 1;
  c.width = r.width * d; c.height = r.height * d;
  const ctx = c.getContext("2d", { willReadFrequently: true }), w = c.width, h = c.height;
  const g = ctx.createRadialGradient(w * .35, h * .3, 0, w / 2, h / 2, w * .7);
  g.addColorStop(0, "#ecd29b"); g.addColorStop(.6, "#d4ae6a"); g.addColorStop(1, "#b98c45");
  ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  for (let k = 0; k < 900; k++) { // textura de "folha dourada"
    ctx.fillStyle = Math.random() < .5 ? "#fff3d455" : "#8a632a33";
    ctx.fillRect(Math.random() * w, Math.random() * h, d * 1.5, d * 1.5);
  }
  ctx.strokeStyle = "#b5863e"; ctx.lineWidth = 2 * d;
  ctx.beginPath(); ctx.arc(w / 2, h / 2, w / 2 - 4 * d, 0, 7); ctx.stroke();
}

// decide o conteúdo do círculo i e desenha o ícone por baixo da camada dourada
function fill(i) {
  const s = assign(i), svg = $("board").children[i].querySelector("svg");
  svg.style.color = COLOR[s];
  svg.firstElementChild.setAttribute("href", s === "estrela" ? "#star" : "#onesie");
}

function setupScratch(c, i) {
  let down = false, last = null, moves = 0;
  const pt = e => { const r = c.getBoundingClientRect(), k = c.width / r.width; return { x: (e.clientX - r.left) * k, y: (e.clientY - r.top) * k }; };
  const draw = e => {
    if (!down || done) return;
    e.preventDefault();
    const ctx = c.getContext("2d"), p = pt(e);
    ctx.globalCompositeOperation = "destination-out";
    ctx.lineWidth = c.width * .22; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(last.x, last.y); ctx.lineTo(p.x + .1, p.y); ctx.stroke();
    last = p;
    if (++moves % 6 === 0 && cleared(c) > .5) uncover(c, i);
  };
  c.addEventListener("pointerdown", e => {
    if (done || revealed.has(i)) return;
    // começou outro círculo: o anterior meio raspado se revela, assim a ordem de revelação é a ordem dos toques
    if (pending !== null && pending !== i) uncover($("board").children[pending].querySelector("canvas"), pending);
    if (done) return;
    fill(i); pending = i;
    down = true; last = pt(e); c.setPointerCapture?.(e.pointerId); draw(e);
  });
  c.addEventListener("pointermove", draw);
  const up = () => { down = false; if (cleared(c) > .5) uncover(c, i); };
  c.addEventListener("pointerup", up);
  c.addEventListener("pointercancel", up);
  c.addEventListener("keydown", e => {
    if (e.key !== "Enter" && e.key !== " ") return;
    e.preventDefault();
    if (pending !== null && pending !== i) uncover($("board").children[pending].querySelector("canvas"), pending);
    fill(i); uncover(c, i);
  });
}

// fração raspada, contando só pixels dentro do círculo (amostragem)
function cleared(c) {
  const { data } = c.getContext("2d").getImageData(0, 0, c.width, c.height), w = c.width, r = w / 2;
  let tot = 0, clear = 0;
  for (let y = 0; y < w; y += 6) for (let x = 0; x < w; x += 6) {
    if ((x - r) ** 2 + (y - r) ** 2 > r * r) continue;
    tot++; if (data[(y * w + x) * 4 + 3] < 50) clear++;
  }
  return clear / tot;
}

function uncover(c, i) {
  if (revealed.has(i) || done) return;
  c.classList.add("gone");
  revealed.add(i);
  if (pending === i) pending = null;
  const left = 9 - revealed.size;
  $("progress").textContent = left === 1 ? "Só falta\num círculo! 💛" : `Faltam ${left}\ncírculos ✨`;
  const line = LINES.find(l => l.every(j => revealed.has(j) && board[j] === sex));
  if (line) win(line);
}

function win(line) {
  done = true;
  document.querySelectorAll("canvas").forEach(c => c.classList.add("gone")); // mostra o resto
  $("card").style.setProperty("--theme", COLOR[sex]);
  line.forEach(j => $("board").children[j].classList.add("win"));
  $("progress").textContent = "Três roupinhas\niguais! 🎉";
  setTimeout(startReveal, 700);
}

