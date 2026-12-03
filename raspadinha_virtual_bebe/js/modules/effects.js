import { $ } from "./dom.js";
import { girl } from "./game-logic.js";

/* ---------- efeitos ---------- */
// coraçõezinhos saindo do selo do envelope
export function hearts(env) {
  for (let k = 0; k < 12; k++) {
    const h = document.createElement("i"), a = k / 12 * 2 * Math.PI;
    h.className = "pop"; h.textContent = "♥";
    h.style.setProperty("--c", ["#e48aa8", "#6f9fd2", "#d9b46a"][k % 3]);
    h.style.setProperty("--x", Math.cos(a) * 18 + "cqw");
    h.style.setProperty("--y", Math.sin(a) * 14 + "cqw");
    env.append(h);
  }
}

// confete, balões e explosão da revelação
export function surprise() {
  const fx = $("fx"), palette = girl ? ["#f4a9c6", "#e48aa8", "#f9d3df", "#e8c98b"] : ["#a9cdf0", "#6f9fd2", "#d3e6f7", "#e8c98b"];
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const add = (cls, html, vars) => {
    const el = document.createElement("i");
    el.className = cls; el.innerHTML = html;
    Object.entries(vars).forEach(([k, v]) => el.style.setProperty(k, v));
    fx.append(el);
  };
  add("burst", "", {});
  for (let k = 0; k < 70; k++) add("confetti", pick(["♥", "★", "✦", "●"]), {
    left: Math.random() * 100 + "%", color: pick(palette),
    "--x": (Math.random() - .5) * 30 + "cqw", "--r": Math.random() * 720 + "deg",
    "--t": 3 + Math.random() * 3 + "s", "--d": Math.random() * 1.5 + "s"
  });
  for (let k = 0; k < 9; k++) add("balloon", "", {
    left: 5 + Math.random() * 85 + "%", "--c": pick(palette),
    "--x": (Math.random() - .5) * 20 + "cqw", "--r": (Math.random() - .5) * 30 + "deg",
    "--t": 6 + Math.random() * 3 + "s", "--d": Math.random() * 2 + "s"
  });
}
