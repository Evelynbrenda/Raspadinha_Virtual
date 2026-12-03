export const $ = id => document.getElementById(id);
export const show = id => document.querySelectorAll(".screen").forEach(s => s.classList.toggle("on", s.id === id));
