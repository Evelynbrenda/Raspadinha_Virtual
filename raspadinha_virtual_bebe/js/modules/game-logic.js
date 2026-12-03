import { SEXO_DO_BEBE } from "../config.js";

export const sex = ["menina", "menino"].includes(SEXO_DO_BEBE.toLowerCase()) ? SEXO_DO_BEBE.toLowerCase() : "menino";
if (sex !== SEXO_DO_BEBE.toLowerCase()) console.warn('SEXO_DO_BEBE não configurado, usando "menina".');
export const girl = sex === "menina";
const other = girl ? "menino" : "menina";
export const COLOR = { menina: "#e48aa8", menino: "#6f9fd2", estrela: "#d9b46a" };
export const LINES = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];

/* O tabuleiro é decidido enquanto se raspa: cada círculo recebe seu conteúdo no primeiro toque,
   escolhido de forma que, em QUALQUER ordem, as 3 roupinhas do sexo certo só se completam
   no último círculo e nada mais forma 3 em linha. A estrela é neutra e torna isso sempre possível. */
const SYMBOLS = [sex, other, "estrela"];
const lineOf = (b, s) => LINES.filter(l => l.every(i => b[i] === s));
const finalOk = (b, last) => { const w = lineOf(b, sex); return w.length > 0 && w.every(l => l.includes(last)) && !lineOf(b, other).length && !lineOf(b, "estrela").length; };
const memo = new Map();
function canFinish(b) { // para todo próximo círculo existe um símbolo que mantém o jogo possível
  const k = b.join();
  if (!memo.has(k)) memo.set(k, b.every((v, c) => v !== null || SYMBOLS.some(s => fits(b, c, s))));
  return memo.get(k);
}
function fits(b, c, s) { const n = b.slice(); n[c] = s; return n.includes(null) ? canFinish(n) : finalOk(n, c); }
// sorteia (no primeiro toque) o símbolo do círculo i entre os que mantêm o jogo possível
export function assign(i) {
  if (!board[i]) {
    const opts = SYMBOLS.filter(s => fits(board, i, s));
    const pool = opts.flatMap(s => s === "estrela" ? [s] : [s, s, s]); // roupinhas aparecem mais que estrelas
    board[i] = pool[Math.floor(Math.random() * pool.length)];
  }
  return board[i];
}
export const board = Array(9).fill(null), revealed = new Set();
