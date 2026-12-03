import { NOME_MENINA, NOME_MENINO, VERSICULO, REFERENCIA, MENSAGEM_MENINA, MENSAGEM_MENINO } from "../config.js";
import { $, show } from "./dom.js";
import { girl } from "./game-logic.js";
import { surprise } from "./effects.js";

/* ---------- revelação ---------- */
export function startReveal() {
  const rv = $("reveal");
  rv.classList.toggle("menino", !girl);
  $("headline").textContent = girl ? "É Menina!" : "É Menino!";
  $("name").textContent = girl ? NOME_MENINA : NOME_MENINO;
  $("verse").textContent = `“${VERSICULO}”`;
  $("ref").textContent = REFERENCIA;
  $("message").textContent = girl ? MENSAGEM_MENINA : MENSAGEM_MENINO;
  show("reveal");
  setTimeout(() => { rv.classList.add("show"); surprise(); }, 1400);
}
