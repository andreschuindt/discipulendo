import { readFileSync, writeFileSync } from "node:fs";

const file = "public/landing.html";
let html = readFileSync(file, "utf8");
const targetUrl = "https://discipulendo.greenn.club/vitrine";
const oldLink = '<a class="text-link" href="#inscricao">Quero começar por esta jornada <span>→</span></a>';
const newLink = '<a class="text-link" href="' + targetUrl + '" target="_blank" rel="noopener noreferrer">Conheça a vitrine do Programa DISCIPULENDO <span>→</span></a>';
const bookIndex = html.indexOf("O primeiro livro");
const linkIndex = html.indexOf(oldLink);
if (bookIndex < 0 || linkIndex < bookIndex || linkIndex - bookIndex > 10000) {
  throw new Error("Botão do primeiro livro não foi encontrado no local esperado; nenhuma alteração feita.");
}
if (html.split(oldLink).length !== 2) {
  throw new Error("Botão do livro duplicado ou alterado; nenhuma alteração feita.");
}
html = html.replace(oldLink, newLink);

const start = html.indexOf('<div id="vitrine-discipulendo"');
if (start < 0 || start - linkIndex > 2000) {
  throw new Error("Bloco duplicado da vitrine ausente ou não está após o primeiro livro.");
}
const divs = /<\/?div\b[^>]*>/gi;
divs.lastIndex = start;
let nesting = 0;
let end = -1;
let match;
while ((match = divs.exec(html))) {
  if (/^<div\b/i.test(match[0])) nesting++;
  else nesting--;
  if (nesting === 0) {
    end = divs.lastIndex;
    break;
  }
  if (nesting < 0) throw new Error("Estrutura HTML inesperada ao localizar o bloco duplicado.");
}
if (end < 0 || end - start > 18000) {
  throw new Error("Não foi possível encontrar o fechamento do bloco duplicado com segurança.");
}
const removed = html.slice(start, end);
if (!removed.includes("Explore a vitrine oficial. Depois, comece sua jornada.")) {
  throw new Error("O trecho encontrado não corresponde ao bloco solicitado.");
}
html = html.slice(0, start) + html.slice(end);
if (!html.includes(newLink) || html.includes(oldLink) ||
    html.includes('id="vitrine-discipulendo"') ||
    html.includes("Explore a vitrine oficial. Depois, comece sua jornada.")) {
  throw new Error("A validação da alteração da vitrine falhou.");
}
if (!html.includes('id="inscricao"')) {
  throw new Error("A seção de assinatura foi alterada inesperadamente.");
}
writeFileSync(file, html);
console.log("OK: botão de O Ego Transformado redirecionado para a vitrine oficial.");
console.log("OK: bloco duplicado removido (" + removed.length + " caracteres).");
