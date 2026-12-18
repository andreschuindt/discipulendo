import { readFileSync, writeFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

// Pedido de André em 17/12/2026:
// 1) Botão fixo mobile: "Começar por R$ 37,00" -> "1º mês por R$ 12* (PROMOÇÃO)"
// 2) Card INSTAGRAM @andreschuindt do rodapé passa a apontar para o Linktree.
const oldCta = "Começar por R$ 37,00";
const newCta = "1º mês por R$ 12* (PROMOÇÃO)";
const instagramPattern = /https?:\/\/(?:www\.)?instagram\.com\/andreschuindt\/?/g;
const linktree = "https://linktr.ee/almacuidada";
const allowedExt = /\.(?:html|tsx?|jsx?|json|mdx?|txt|xml)$/i;
const files = [];

function walk(dir) {
  try {
    for (const n of readdirSync(dir)) {
      if (["node_modules", ".next", ".git"].includes(n)) continue;
      const p = join(dir, n);
      if (statSync(p).isDirectory()) walk(p);
      else if (allowedExt.test(n)) files.push(p);
    }
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
  }
}
for (const d of ["app", "public", "components", "content", "data"]) walk(d);

let ctaReplacements = 0;
let linkReplacements = 0;
for (const p of files) {
  const original = readFileSync(p, "utf8");
  let updated = original;
  const ctaCount = updated.split(oldCta).length - 1;
  if (ctaCount) {
    ctaReplacements += ctaCount;
    updated = updated.replaceAll(oldCta, newCta);
  }
  const linkMatches = updated.match(instagramPattern) || [];
  if (linkMatches.length) {
    linkReplacements += linkMatches.length;
    updated = updated.replace(instagramPattern, linktree);
  }
  if (updated !== original) {
    writeFileSync(p, updated, "utf8");
    console.log("CTA mobile/Linktree atualizado em: " + p);
  }
}

const landing = readFileSync("public/landing.html", "utf8");
if (!landing.includes(newCta)) throw Error("Novo texto do botão mobile ausente da página principal.");
if (landing.includes(oldCta)) throw Error("Texto antigo do botão mobile ainda presente.");
if (!landing.includes(linktree)) throw Error("Linktree ausente da página principal.");
if (/instagram\.com\/andreschuindt/.test(landing)) throw Error("Link antigo do Instagram ainda presente.");
console.log(
  "Botão mobile: " + ctaReplacements + " ocorrência(s) -> \"" + newCta + "\"; " +
  "Instagram -> Linktree: " + linkReplacements + " link(s) substituído(s)."
);
