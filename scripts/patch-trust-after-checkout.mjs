import { readFileSync, writeFileSync } from "node:fs";

const file = "public/landing.html";
let html = readFileSync(file, "utf8");
const trustPattern = /<section class="confidence(?: confidence-compact)?">[\s\S]*?<\/section>/;
const pricingPattern = /<section class="pricing pricing-nova" id="inscricao">[\s\S]*?<\/section>/;

const trustSection = html.match(trustPattern)?.[0];
if (!trustSection) throw new Error("Bloco de confiança não encontrado");
if (!pricingPattern.test(html)) throw new Error("Checkout de Natal não encontrado");

const updatedTrust = trustSection
  .replace('class="confidence"', 'class="confidence confidence-compact"')
  .replace(/<strong>7 dias(?: de garantia)?<\/strong>/, "<strong>7 dias de garantia</strong>")
  .replace(/<span>(?:para experimentar antes da primeira cobrança\.|Mas tenho certeza que você não precisará disso!)<\/span>/,
    "<span>Mas tenho certeza que você não precisará disso!</span>");

if (!updatedTrust.includes("<strong>7 dias de garantia</strong>") ||
    !updatedTrust.includes("Mas tenho certeza que você não precisará disso!")) {
  throw new Error("Texto da garantia não foi atualizado corretamente");
}

html = html.replace(trustPattern, "");
html = html.replace(pricingPattern, (pricing) => pricing + updatedTrust);

if (!html.includes('id="discipulendo-confidence-compact-css"')) {
 const styles = [
  '<style id="discipulendo-confidence-compact-css">',
  'section.confidence.confidence-compact{padding:20px 16px 25px!important;background:#140b1e!important}',
  'section.confidence.confidence-compact .section-kicker{font-size:9px!important;letter-spacing:.15em!important;text-align:center!important;margin:0 0 12px!important}',
  'section.confidence.confidence-compact .confidence-grid{max-width:1040px!important;margin:0 auto!important;display:grid!important;grid-template-columns:repeat(4,minmax(0,1fr))!important;gap:10px!important}',
  'section.confidence.confidence-compact .confidence-grid article{padding:13px 15px!important;min-height:0!important;border-radius:12px!important;box-shadow:none!important}',
  'section.confidence.confidence-compact .confidence-grid article strong{display:block!important;font-size:clamp(13px,1.5vw,17px)!important;line-height:1.22!important;margin-bottom:6px!important}',
  'section.confidence.confidence-compact .confidence-grid article span{display:block!important;font-size:clamp(10px,1vw,12px)!important;line-height:1.45!important}',
  '@media(max-width:650px){section.confidence.confidence-compact{padding:16px 12px 20px!important}section.confidence.confidence-compact .confidence-grid{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:8px!important}section.confidence.confidence-compact .confidence-grid article{padding:11px!important}section.confidence.confidence-compact .confidence-grid article strong{font-size:14px!important}section.confidence.confidence-compact .confidence-grid article span{font-size:11px!important}}',
  '</style>'
 ].join("");
 if (!html.includes("</head>")) throw new Error("Fechamento do head não encontrado");
 html = html.replace("</head>", styles + "</head>");
}

const before = html.indexOf('<section class="pricing pricing-nova" id="inscricao">');
const after = html.indexOf('<section class="confidence confidence-compact">');
if (before < 0 || after < before) throw new Error("Ordem das seções inválida");
if ((html.match(/<section class="confidence confidence-compact">/g) || []).length !== 1)
  throw new Error("Bloco de confiança duplicado");

writeFileSync(file, html, "utf8");
console.log("Garantia de 7 dias e bloco compacto movido para abaixo do checkout.");
