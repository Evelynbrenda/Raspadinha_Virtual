import { $, show } from "./dom.js";
import { hearts } from "./effects.js";
import { paintBoard } from "./scratch-card.js";

/* ---------- abertura ---------- */
export function initEnvelope() {
  $("envelope").onclick = e => {
    const env = e.currentTarget;
    if (env.classList.contains("opened")) return;
    env.classList.add("opened");
    $("intro").classList.add("opening");
    hearts(env);
    setTimeout(() => { show("game"); paintBoard(); }, 2500);
  };
}
