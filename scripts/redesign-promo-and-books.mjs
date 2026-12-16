import {readFileSync,writeFileSync} from "node:fs";
const path="public/landing.html";
let html=readFileSync(path,"utf8");
const section=html.match(/<section class="pricing pricing-nova" id="inscricao">[\s\S]*?<\/section>/)?.[0];
if(!section)throw Error("Pricing missing");
const checkout=section.match(/<a class="button button-primary price-button"[^>]*href="([^"]+)"/)?.[1];
if(!checkout||!checkout.includes("payfast.greenn.com.br"))throw Error("Checkout missing");
let p=section;
p=p.replace(/<div class="pricing-copy">[\s\S]*?<\/div><div class="price-card natal-card">/,'<div class="pricing-copy"><p class="section-kicker">✦ CONDIÇÃO ESPECIAL DE LANÇAMENTO ✦</p><h2>Sua jornada de fé começa <em>agora.</em></h2><p>Leitura, formação bíblica e comunidade para aprofundar sua caminhada com Jesus — no seu ritmo.</p><div class="natal-impact"><strong>Seu crescimento também transforma outras vidas.</strong><p>Sua assinatura apoia o projeto Alma Missionária, dedicado ao cuidado de missionários em campo.</p></div></div><div class="price-card natal-card">');
p=p.replace(/<div class="natal-ribbon">[\s\S]*?<\/div>/,'<div class="natal-ribbon">✦ OFERTA PROMOCIONAL POR TEMPO LIMITADO ✦</div>');
p=p.replace(/<h3>Um presente para sua jornada com Jesus<\/h3>/,'<h3>Faça parte do DISCIPULENDO</h3>');
p=p.replace(/<div class="price-labels">[\s\S]*?<\/div>/,'<div class="price-labels"><span>EXCLUSIVO PARA OS 100 PRIMEIROS ASSINANTES</span></div>');
p=p.replace(/<div class="coupon-highlight">[\s\S]*?<\/div>/,'');
p=p.replace(/<div class="natal-first-label">Para os 100 primeiros membros fundadores<\/div>/,'<div class="natal-first-label">Condição especial para os 100 primeiros assinantes</div>');
p=p.replace(/<div class="natal-first-label">Primeiro mês por apenas<\/div>/,'<div class="natal-first-label">Seu primeiro mês por</div>');
p=p.replace(/<ul class="novos-beneficios">[\s\S]*?<\/ul>/,'<ul class="novos-beneficios"><li>Aulas gravadas disponíveis imediatamente</li><li>Duas novas aulas guiadas por mês</li><li>Materiais, comunidade e acesso ao Inspira Gente</li></ul>');
p=p.replace(/Quero receber meu presente de Natal/g,"Quero aproveitar a oferta");
p=p.replace(/COMPRA SEGURA · CUPOM JÁ INCLUÍDO/g,"COMPRA SEGURA · DESCONTO APLICADO");
p=p.replace(/Confira os valores e condições no checkout oficial antes de concluir\./g,"Oferta para os 100 primeiros assinantes, por tempo limitado. Confira as condições no checkout.");
if(p===section||p.includes("Neste Natal")||p.includes("PRESENTE ESPECIAL DE NATAL")||p.includes("presente de Natal"))throw Error("Christmas copy remains");
if(!p.includes("R$ 12,00")||!p.includes("R$ 37,00/mês")||!p.includes(checkout))throw Error("Offer changed");
html=html.replace(section,p);
if(!html.includes('class="book-section"')||!html.includes('class="ds-conselhos-art"'))throw Error("Book sections missing");
if(!html.includes('id="discipulendo-promo-redesign-css"')){
const css='<style id="discipulendo-promo-redesign-css">'+[
'#inscricao.pricing-nova{gap:clamp(28px,5vw,70px)!important;align-items:center!important}',
'#inscricao .pricing-copy h2{max-width:660px!important}',
'#inscricao .pricing-copy>p:not(.section-kicker){max-width:520px!important}',
'#inscricao .pricing-quote{display:none!important}',
'#inscricao .price-card{padding:clamp(24px,3vw,36px)!important}',
'#inscricao .natal-ribbon{font-size:10px!important;letter-spacing:.12em!important;margin-bottom:14px!important}',
'#inscricao .price-card h3{font-size:clamp(23px,2.3vw,31px)!important;margin-bottom:14px!important}',
'#inscricao .price-labels{margin:0 0 16px!important}',
'#inscricao .price-labels span{font-size:10px!important;font-weight:800!important;letter-spacing:.06em!important}',
'#inscricao .nova-promocao{padding:19px 16px!important}',
'#inscricao .natal-first-label{font-size:clamp(12px,1.3vw,15px)!important}',
'#inscricao .preco-valor{font-size:clamp(49px,5vw,68px)!important}',
'#inscricao .novos-beneficios{margin:17px 0 19px!important;gap:8px!important}',
'#inscricao .novos-beneficios li{font-size:12px!important;line-height:1.5!important}',
'.book-section{grid-template-columns:minmax(0,1.07fr) minmax(0,.93fr)!important;gap:clamp(30px,4vw,64px)!important}',
'.book-section .book-image-wrap{width:100%!important;max-width:none!important;min-width:0!important;display:flex!important;align-items:center!important;justify-content:center!important}',
'.book-section .book-image-wrap img{display:block!important;width:100%!important;max-width:none!important;height:auto!important;object-fit:contain!important}',
'.ds-conselhos-inner{grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr)!important;gap:clamp(30px,5vw,76px)!important;align-items:center!important}',
'.ds-conselhos-art{width:100%!important;max-width:470px!important;min-width:0!important;margin:0 auto!important;padding:clamp(10px,1.5vw,18px)!important}',
'.ds-conselhos-art img{width:100%!important;height:auto!important;max-width:none!important;display:block!important}',
'@media(max-width:760px){#inscricao.pricing-nova{gap:24px!important}.book-section,.ds-conselhos-inner{grid-template-columns:minmax(0,1fr)!important;gap:24px!important}.book-section .book-image-wrap{max-width:680px!important;margin:0 auto!important}.ds-conselhos-art{max-width:min(86vw,410px)!important;margin:0 auto!important}}'
].join('')+'</style>';
html=html.replace("</head>",css+"</head>");
}
writeFileSync(path,html,"utf8");
console.log("Promotional checkout and both book images resized.");
