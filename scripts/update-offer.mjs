import { readFileSync, writeFileSync } from "node:fs";
const file = "public/landing.html";
const checkout = "https://payfast.greenn.com.br/52999/offer/C567JY?cupom=SOMOSDISCIPULOS&ch_id=145007";
let html = readFileSync(file, "utf8");
const offer = [
'<section class="pricing pricing-nova" id="inscricao">',
'<div class="pricing-copy"><p class="section-kicker">✦ UM PRESENTE QUE CONTINUA TRANSFORMANDO VIDAS ✦</p><h2>Neste Natal, presenteie sua fé com <em>um novo começo.</em></h2><p>Comece uma jornada de leitura, fé e comunidade. Seu presente de Natal também alcança quem serve longe de casa.</p><div class="natal-impact"><strong>Sua assinatura também cuida de quem cuida.</strong><p>Ao entrar no DISCIPULENDO, você se torna patrocinador(a) do Projeto Cuidado Missionário, que oferece acolhimento e terapia em grupo a missionários no campo.</p></div><div class="pricing-quote">“O melhor presente é aquele que floresce em você e alcança outras vidas.”</div></div>',
'<div class="price-card natal-card"><div class="natal-ribbon">✦ PRESENTE ESPECIAL DE NATAL ✦</div><h3>Um presente para sua jornada com Jesus</h3><div class="price-labels"><span>100 PRIMEIROS MEMBROS FUNDADORES</span><span>SEM FIDELIZAÇÃO</span></div>',
'<div class="coupon-highlight"><small>Seu cupom de R$ 10 de desconto já está incluso</small><strong>SOMOSDISCIPULOS</strong><span>De R$ 47,00 por R$ 37,00/mês</span></div>',
'<div class="nova-promocao"><div class="natal-first-label">Para os 100 primeiros membros fundadores</div><div class="natal-first-label">Primeiro mês por apenas</div><div class="preco-por"><span class="preco-valor">R$ 12,00</span><span class="preco-periodo">1º MÊS</span></div><div class="natal-following">A partir do 2º mês: <strong>R$ 37,00/mês</strong></div><div class="natal-cancel">✓ Cancele quando quiser. Sem fidelização.</div></div>',
'<ul class="novos-beneficios"><li>Acesso imediato às aulas já gravadas</li><li>Duas novas aulas guiadas por mês</li><li>Materiais práticos e comunidade exclusiva</li><li>Acesso à plataforma do Programa Inspira Gente</li><li>Você também apoia o cuidado de missionários no campo</li></ul>',
'<a class="button button-primary price-button" data-track="checkout_pricing" href="'+checkout+'" target="_blank" rel="noopener noreferrer">Quero receber meu presente de Natal <span aria-hidden="true">→</span></a>',
'<p class="coupon-reminder"><strong>COMPRA SEGURA • CUPOM JÁ INCLUSO</strong><span>Confira os valores e condições no checkout oficial antes de concluir.</span></p></div></section>'
].join("");
const pricingSection = /<section class="pricing(?: pricing-nova)?" id="inscricao">[\s\S]*?<\/section>/;
if(!pricingSection.test(html)) throw Error("Seção de preços não encontrada");
html=html.replace(pricingSection,offer);
html=html.replace(/https:\/\/payfast\.greenn\.com\.br\/75450\/offer\/JCF2ZL(?:\?[^"'<>\s]*)?/g,checkout);
html=html.replaceAll("a primeira mensalidade fica por R$ 18,50 e as seguintes por R$ 37,00/mês, sem fidelização.","a mensalidade promocional fica por R$ 37,00/mês, sem fidelização.");
html=html.replaceAll("Começar por R$ 18,50","Começar por R$ 37,00");
const styles = [
'<style id="discipulendo-oferta-revisada">',
'#inscricao.pricing-nova .price-card{background:radial-gradient(circle at 100% 0,#58315d,transparent 40%),linear-gradient(152deg,#3c1a47,#210d30 75%);color:#f6ebdd}',
'#inscricao.pricing-nova .price-labels{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:24px}',
'#inscricao.pricing-nova .price-labels span{font-size:10px;letter-spacing:.06em;padding:8px 11px;border-radius:50px;background:#533154;color:#ead6e8;font-weight:700}',
'#inscricao.pricing-nova .price-labels span:first-child{background:#60405b;color:#f9dc99}',
'#inscricao.pricing-nova .coupon-highlight{border:1px dashed #d4ac59;border-radius:18px;background:#210f2d;padding:20px 11px;text-align:center;display:block}',
'#inscricao.pricing-nova .coupon-highlight small{display:block;color:#ecdae8;font-size:clamp(12px,2.5vw,15px);text-transform:none;letter-spacing:0;font-weight:400}',
'#inscricao.pricing-nova .coupon-highlight strong{font-family:Georgia,serif;color:#ffe6a7;font-size:clamp(24px,3.7vw,32px);font-weight:700;letter-spacing:.015em;line-height:1.2;display:block;overflow-wrap:anywhere;margin:8px 0}',
'#inscricao.pricing-nova .coupon-highlight span{font-size:12px;color:#eedbe6;font-weight:600}',
'#inscricao.pricing-nova .nova-promocao{background:linear-gradient(140deg,#4b2a55,#3c1c49);border-radius:20px;text-align:center;margin:22px 0 27px;padding:24px 13px 22px}',
'#inscricao.pricing-nova .preco-de{font:400 clamp(21px,4vw,30px)/1.2 Georgia,serif;color:#f3e5e6}',
'#inscricao.pricing-nova .preco-de del{text-decoration-color:#e7a0ad;text-decoration-thickness:2px}',
'#inscricao.pricing-nova .preco-por{font:700 clamp(34px,6vw,70px)/1.17 Georgia,serif;letter-spacing:-.045em;color:#ffe6a6;margin:6px 0 16px;white-space:nowrap;display:flex;align-items:center;justify-content:center;gap:clamp(6px,1.4vw,12px)}',
'#inscricao.pricing-nova .preco-por .preco-valor{display:inline-block;min-width:0}',
'#inscricao.pricing-nova .preco-por .preco-periodo{display:inline-block;flex:0 0 auto;border:1px solid rgba(245,214,146,.65);background:linear-gradient(135deg,rgba(241,193,103,.15),rgba(89,47,96,.35));border-radius:99px;padding:6px 10px;color:#ffe3a3;font:800 11px/1.2 Arial,sans-serif;letter-spacing:.045em;box-shadow:0 0 14px rgba(236,183,90,.12)}',
'#inscricao.pricing-nova .cupom-aplicado{display:inline-block;max-width:100%;box-sizing:border-box;background:linear-gradient(105deg,#f8df9e,#d5a54e);color:#2c1136;font-family:Georgia,serif;font-size:clamp(13px,2.5vw,16px);font-weight:700;padding:11px 17px;border-radius:50px}',
'#inscricao.pricing-nova .novos-beneficios{list-style:none;padding:0;margin:20px 0 32px}',
'#inscricao.pricing-nova .novos-beneficios li{display:flex;align-items:baseline;gap:13px;color:#f9eeda;font-size:15px;line-height:1.5;margin:17px 0}',
'#inscricao.pricing-nova .novos-beneficios li::before{content:"✦";font-size:15px;color:#e7bf6d;flex:0 0 auto}',
'#inscricao.pricing-nova .price-button{width:100%;box-sizing:border-box;display:flex;align-items:center;justify-content:center;gap:20px;border-radius:50px;min-height:57px;text-align:center;background:linear-gradient(105deg,#f8df9b,#caa04d);color:#27132d;font-weight:800}',
'#inscricao.pricing-nova .coupon-reminder{text-align:center;margin-top:18px}',
'#inscricao.pricing-nova .coupon-reminder strong{display:block;font-size:11px;letter-spacing:.04em;color:#f7da99}',
'#inscricao.pricing-nova .coupon-reminder span{display:block;font:italic 13px/1.45 Georgia,serif;color:#e3cee1;margin-top:5px}',
'@media(max-width:600px){#inscricao.pricing-nova .price-card{padding:21px 16px}#inscricao.pricing-nova .coupon-highlight strong{font-size:clamp(22px,6vw,30px)}#inscricao.pricing-nova .preco-por{font-size:clamp(32px,9vw,52px);gap:7px}#inscricao.pricing-nova .preco-periodo{font-size:10px;padding:5px 8px}#inscricao.pricing-nova .novos-beneficios li{font-size:14px}}',
'@media(max-width:360px){#inscricao.pricing-nova .preco-por{font-size:clamp(29px,9vw,35px);gap:6px}#inscricao.pricing-nova .preco-periodo{font-size:9px;padding:5px 6px}}',
'#inscricao.pricing-nova{position:relative}#inscricao.pricing-nova .natal-card{border:1px solid rgba(255,213,141,.7);background:radial-gradient(circle at 100% 0,rgba(180,93,94,.38),transparent 42%),linear-gradient(145deg,#482049,#200c2d);box-shadow:0 22px 60px rgba(0,0,0,.25)}#inscricao.pricing-nova .natal-ribbon{text-align:center;color:#ffe3a0;font-size:11px;font-weight:800;letter-spacing:.12em;margin-bottom:19px}#inscricao.pricing-nova .natal-card h3{font:700 clamp(25px,3vw,34px)/1.18 Georgia,serif;color:#ffe6a7;text-align:center;margin:0 0 22px}#inscricao.pricing-nova .natal-impact{margin:26px 0;padding:24px;border-radius:18px;border:1px solid rgba(234,193,113,.45);background:linear-gradient(135deg,rgba(109,62,68,.35),rgba(50,20,60,.5));color:#f7e4dc}#inscricao.pricing-nova .natal-impact strong{display:block;font:700 22px/1.3 Georgia,serif;color:#ffe1a0}#inscricao.pricing-nova .natal-impact p{font-size:14px;line-height:1.7;margin:10px 0 0}#inscricao.pricing-nova .natal-first-label{color:#ffe5b2;font:italic clamp(16px,2.3vw,21px)/1.5 Georgia,serif;margin:7px 0}#inscricao.pricing-nova .natal-following{color:#f6e4d6;font-size:17px;line-height:1.5;margin-top:12px}#inscricao.pricing-nova .natal-following strong{color:#ffe0a0}#inscricao.pricing-nova .natal-cancel{color:#d6efd6;font-size:12px;margin-top:12px}#inscricao.pricing-nova .preco-por{margin:10px 0;white-space:normal;flex-wrap:wrap}#inscricao.pricing-nova .preco-valor{font-size:clamp(45px,6vw,75px)}#inscricao.pricing-nova .price-button{background:linear-gradient(100deg,#ffe4a3,#d9a44c);min-height:62px}@media(max-width:600px){#inscricao.pricing-nova .natal-impact{padding:17px}#inscricao.pricing-nova .natal-card h3{font-size:25px}#inscricao.pricing-nova .natal-following{font-size:15px}#inscricao.pricing-nova .preco-valor{font-size:clamp(43px,11vw,64px)}}',
'</style>'
].join("");
if(!html.includes('id="discipulendo-oferta-revisada"'))html=html.replace("</head>",styles+"</head>");
for(const must of ["SOMOSDISCIPULOS","R$ 37,00",checkout,"Seu cupom de R$ 10 de desconto já está incluso"])if(!html.includes(must))throw Error("Falta conteúdo: "+must);
if(html.includes("18,50")||html.includes("50% OFF"))throw Error("Preço promocional antigo permanece");
writeFileSync(file,html);
console.log("Página oficial corrigida: "+file+" ("+html.length+" caracteres)");
