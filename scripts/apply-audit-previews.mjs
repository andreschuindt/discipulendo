import { readFileSync, writeFileSync } from "node:fs";

// Prévias da auditoria de 17/12/2026, aprovadas por André:
// 1) Abertura que vende (headline + botão com preço, sem caixa de vídeo vazia)
// 2) Confiança sem ficção (membros fundadores no lugar dos depoimentos fictícios)
// 3) Oferta clara (100 primeiros uma vez, incluídos alinhados, garantia em 1 frase)
const file = "public/landing.html";
let html = readFileSync(file, "utf8");

function replaceSection(id, replacement, label) {
  const re = new RegExp(`<section[^>]*id="${id}"[^>]*>[\\s\\S]*?</section>`);
  if (!re.test(html)) throw Error(`Seção ${label} (#${id}) não encontrada`);
  html = html.replace(re, replacement);
}

// ---- Prévia 1: abertura ----
const hero = `<section id="ds-vsl" aria-labelledby="ds-vsl-title" class="ds-extra ds-vsl ds-hero-audit"><div class="ds-container"><p class="ds-eyebrow">PARA QUEM AMA JESUS, LER E APRENDER</p><h1 id="ds-vsl-title">Você ama Jesus. Mas sente que sua fé entrou no <em>piloto automático?</em></h1><p class="ds-hero-sub">Uma jornada de formação cristã pela leitura: 2 aulas guiadas por mês, comunidade e prática — sem sobrecarga de conteúdo.</p><a class="ds-cta ds-hero-cta" href="#inscricao">Começar por R$ 12 no 1º mês →</a><p class="ds-hero-trust">Depois R$ 37/mês &nbsp;•&nbsp; Sem fidelização &nbsp;•&nbsp; 7 dias de garantia</p><div class="ds-vsl-block"><p class="ds-eyebrow">APRESENTAÇÃO EM VÍDEO</p><h2>Antes de continuar, ouça este convite.</h2><!-- Espaço reservado para a VSL do Discipulendo (13 slides): substituir este bloco pelo player/embed quando o vídeo estiver pronto. --><div class="ds-video" role="group" aria-label="Vídeo de apresentação do Discipulendo, em breve"><div class="ds-play" aria-hidden="true">▶</div><strong>Vídeo de apresentação em breve</strong><span>Uma mensagem do idealizador, André Schuindt.</span></div></div></div></section>`;
replaceSection("ds-vsl", hero, "abertura");

// ---- Prévia 2: membros fundadores ----
const founders = `<section id="ds-depoimentos" class="ds-extra ds-founders" aria-labelledby="ds-founders-title"><div class="ds-container"><p class="ds-eyebrow">MEMBROS FUNDADORES</p><h2 id="ds-founders-title">Você não entra numa plataforma pronta. Você ajuda a <em>fundar uma jornada.</em></h2><div class="ds-founder-grid"><article><strong>✦ Quem conduz</strong><p>André Schuindt — 20 anos de caminhada com Cristo; quase 10 anos como terapeuta e educador.</p></article><article><strong>✦ Primeiro livro da jornada</strong><p><em>O Ego Transformado</em>, de Timothy Keller, com aulas guiadas para ler, refletir e aplicar.</p></article><article><strong>✦ Bônus incluído</strong><p>O devocional <em>Conselhos de um mau pai — De: Pai, Para: Filha</em>.</p></article><article><strong>✦ E ainda</strong><p>Acesso completo ao Inspira Gente, materiais práticos e comunidade.</p></article></div><div class="ds-testimonials"><p class="ds-eyebrow">QUEM JÁ FAZ PARTE</p><h3>Pessoas reais, uma fé que <em>cria raízes.</em></h3><div class="ds-tslider"><button class="ds-tnav" type="button" data-step="-1" aria-label="Depoimento anterior">‹</button><div class="ds-tslides" aria-live="polite"><article class="ds-tcard active"><div class="ds-avatar" aria-hidden="true">CM</div><blockquote>“Minha rotina é tela, prazo e decisão o dia inteiro. Eu amava Jesus, mas minha vida espiritual estava no automático: ouvia muita coisa e absorvia pouco. No Discipulendo, a leitura guiada me obrigou a parar, pensar e aplicar. Não é mais conteúdo para consumir, é formação para viver.”</blockquote><strong>Chrystopher Mello</strong><span>CEO de Agência de Marketing</span><small>MEMBRO DISCIPULENDO</small></article><article class="ds-tcard" hidden><div class="ds-avatar" aria-hidden="true">PH</div><blockquote>“Trabalho cuidando da escuta e da linguagem dos outros, e percebi que eu também precisava ser cuidada na minha fé. As aulas e as leituras me ajudam a olhar para o meu coração com honestidade, sem culpa e sem pressa. É um tempo meu com Deus, com direção e com profundidade.”</blockquote><strong>Paula Holanda</strong><span>Fonoaudióloga</span><small>MEMBRO DISCIPULENDO</small></article><article class="ds-tcard" hidden><div class="ds-avatar" aria-hidden="true">CR</div><blockquote>“Eu lia a Bíblia de forma solta, quando sobrava tempo, e quase nunca conseguia manter constância. Com um livro guiado por vez e aplicação prática, comecei a entender melhor o que leio e a levar isso para o trabalho e para casa. Minha fé ficou menos teórica e mais presente no meu dia.”</blockquote><strong>Carlos Renato</strong><span>Comprador</span><small>MEMBRO DISCIPULENDO</small></article></div><button class="ds-tnav" type="button" data-step="1" aria-label="Próximo depoimento">›</button></div><div class="ds-tdots" aria-label="Selecionar depoimento"><button class="active" aria-label="Depoimento 1" aria-current="true"></button><button aria-label="Depoimento 2"></button><button aria-label="Depoimento 3"></button></div></div></div><script>(()=>{const root=document.querySelector(".ds-testimonials");if(!root)return;const cards=[...root.querySelectorAll(".ds-tcard")],dots=[...root.querySelectorAll(".ds-tdots button")];let i=0;function show(n){i=(n+cards.length)%cards.length;cards.forEach((c,k)=>{c.hidden=k!==i;c.classList.toggle("active",k===i)});dots.forEach((d,k)=>{d.classList.toggle("active",k===i);if(k===i)d.setAttribute("aria-current","true");else d.removeAttribute("aria-current")})}root.querySelectorAll("[data-step]").forEach(b=>b.addEventListener("click",()=>show(i+Number(b.dataset.step))));dots.forEach((d,k)=>d.addEventListener("click",()=>show(k)));})();</script></section>`;
replaceSection("ds-depoimentos", founders, "depoimentos");

// ---- Prévia 3: oferta clara (textos do card, sem repetir 100 primeiros) ----
const offerReplacements = [
  ["✦ OFERTA PROMOCIONAL POR TEMPO LIMITADO ✦", "✦ CONDIÇÃO PARA OS 100 PRIMEIROS ✦"],
  ["EXCLUSIVO PARA OS 100 PRIMEIROS ASSINANTES", "SEM FIDELIZAÇÃO"],
  ["Condição especial para os 100 primeiros assinantes", "Seu primeiro mês por"],
  ["Oferta para os 100 primeiros assinantes, por tempo limitado. Confira as condições no checkout.",
   "7 dias de garantia para conhecer a plataforma e decidir com tranquilidade."],
  ["<li>Aulas gravadas disponíveis imediatamente</li><li>Duas novas aulas guiadas por mês</li><li>Materiais, comunidade e acesso ao Inspira Gente</li>",
   "<li>2 aulas guiadas por mês + materiais práticos</li><li>Comunidade e acesso ao Inspira Gente</li><li>Devocional bônus incluído</li><li>Sua assinatura apoia o Alma Missionária</li>"],
];
let offerCount = 0;
for (const [from, to] of offerReplacements) {
  if (html.includes(from)) { html = html.replaceAll(from, to); offerCount++; }
  else console.log("Aviso: texto da oferta não encontrado: " + from.slice(0, 60));
}
// Remove o rótulo duplicado "Seu primeiro mês por" se ficar repetido em sequência
html = html.replace(
  /(<div class="natal-first-label">Seu primeiro mês por<\/div>)\s*<div class="natal-first-label">Seu primeiro mês por<\/div>/,
  "$1"
);

// Bloco "realidade" reestruturado a pedido de André (print de 17/12):
// sai o título repetido do hero, entra layout criativo no mesmo lugar.
{
  const realidade = `<section id="realidade" class="ds-extra ds-realidade" aria-labelledby="ds-realidade-title"><div class="ds-container"><p class="ds-eyebrow">TALVEZ ESTA SEJA A SUA REALIDADE</p><h2 id="ds-realidade-title">Talvez você se <em>reconheça aqui.</em></h2><p class="ds-realidade-intro">Você não está sozinho(a). Muita gente sincera deseja crescer, mas se perde entre a rotina, o cansaço e uma quantidade infinita de conteúdos. No silêncio do seu coração, você sabe que não quer continuar vivendo a fé no piloto automático.</p><div class="ds-realidade-grid"><article><span>01</span><strong>Falta de constância</strong><p>Você começa bem, mas a leitura vai ficando para depois — e a culpa ocupa o lugar da fome de Deus.</p></article><article><span>02</span><strong>Dificuldade para compreender</strong><p>Você lê a Bíblia, mas sente que as palavras não criam raízes nem mudam o seu dia a dia.</p></article><article><span>03</span><strong>Muito conteúdo, pouca formação</strong><p>Vídeos, posts e pregações sem fim — e, mesmo assim, a sensação de não estar crescendo.</p></article></div><p class="ds-realidade-close">Se você se reconheceu em pelo menos um desses pontos, <em>esta jornada foi pensada para você.</em></p></div></section>`;
  const marker = html.search(/talvez esta seja a sua realidade/i);
  if (marker < 0) throw Error("Bloco realidade não encontrado");
  const start = html.lastIndexOf("<section", marker);
  const end = html.indexOf("</section>", marker);
  if (start < 0 || end < 0) throw Error("Bloco realidade sem section");
  html = html.slice(0, start) + realidade + html.slice(end + "</section>".length);
}
html = html.replace("✦ CONDIÇÃO ESPECIAL DE LANÇAMENTO ✦", "✦ OFERTA DE LANÇAMENTO ✦");
// Imagem do bloco Livroterapia: foto real (mãos em oração sobre a Bíblia, Pexels)
// no lugar da árvore dourada com cara de IA, a pedido de André em 18/12/2026.
html = html.replaceAll("/discipulendo-arvore-livro.webp", "/images/maos-biblia-livroterapia.webp");
html = html.replaceAll(
  "Árvore dourada crescendo de um livro aberto, símbolo de conhecimento que cria raízes",
  "Mãos em oração sobre uma Bíblia aberta, em momento de leitura e devoção"
);
// Copy do quadro sobre a foto, coerente com as mãos em oração (pedido de André, 18/12/2026)
html = html.replace(
  "<small>Livroterapia</small><strong>Conhecimento que cria raízes.</strong>",
  "<small>Oração e leitura</small><strong>Mãos que oram. Coração que aprende.</strong>"
);

const css = `<style id="ds-audit-css">.antidote-art{padding:0!important;overflow:hidden!important}.antidote-art .art-ring{display:none!important}.antidote-art img.art-tree{width:100%!important;height:100%!important;max-width:none!important;object-fit:cover!important;object-position:center!important;display:block;margin:0!important}.antidote-art .art-kicker,.antidote-art .art-caption{z-index:3}.antidote-art .art-caption{transform:translateY(-52px);text-shadow:0 2px 14px rgba(0,0,0,.55)}.ds-testimonials{margin-top:72px}.ds-testimonials h3{font:normal clamp(30px,4vw,46px)/1.18 Georgia,serif;color:#fff0d7;margin:12px auto 34px;max-width:760px}.ds-testimonials h3 em{color:#eac67d}.ds-testimonials .ds-tslider{display:flex;align-items:center;justify-content:center;gap:16px}.ds-testimonials .ds-tslides{flex:1;max-width:720px}.ds-testimonials .ds-tcard{background:linear-gradient(155deg,#341a45,#21102f);border:1px solid #8a6a4a;border-radius:26px;padding:42px 40px 36px;box-shadow:0 24px 60px rgba(0,0,0,.35);text-align:center}.ds-testimonials .ds-tcard[hidden]{display:none}.ds-avatar{width:76px;height:76px;margin:0 auto 22px;border-radius:50%;display:grid;place-items:center;background:radial-gradient(circle at 30% 25%,#f4d894,#c9a04d);color:#2b1733;font:700 26px Georgia,serif;border:2px solid #eac67d}.ds-testimonials blockquote{font:italic clamp(18px,2.4vw,23px)/1.6 Georgia,serif;color:#f6e9d5;margin:0 auto 24px;max-width:600px}.ds-testimonials .ds-tcard strong{display:block;font-size:19px;color:#fff0d7}.ds-testimonials .ds-tcard span{display:block;color:#d8c4d7;margin-top:5px}.ds-testimonials .ds-tcard small{display:inline-block;margin-top:16px;padding:7px 14px;border:1px solid #c9a04d;border-radius:99px;color:#eac67d;font:700 10px Arial,sans-serif;letter-spacing:.16em}.ds-testimonials .ds-tnav{width:48px;height:48px;flex:0 0 auto;border-radius:50%;border:1px solid #c9a04d;background:transparent;color:#eac67d;font-size:30px;cursor:pointer}.ds-testimonials .ds-tdots{display:flex;justify-content:center;gap:10px;margin-top:22px}.ds-testimonials .ds-tdots button{width:11px;height:11px;border:0;border-radius:50%;background:#6b4a63;cursor:pointer;padding:0}.ds-testimonials .ds-tdots button.active{background:#eac67d}@media(max-width:640px){.ds-testimonials .ds-tcard{padding:32px 22px 28px}.ds-testimonials .ds-tnav{width:38px;height:38px;font-size:24px}.ds-testimonials .ds-tslider{gap:8px}}.ds-realidade{background:linear-gradient(180deg,#f6edda,#efe3cb);color:#2b1733}.ds-realidade .ds-eyebrow{color:#9a742f}.ds-realidade h2{color:#2b1733}.ds-realidade h2 em{color:#6b3a6e}.ds-realidade-intro{max-width:760px;margin:0 auto;color:#5c4a5e;font-size:clamp(16px,2vw,19px)}.ds-realidade-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px;max-width:1020px;margin:42px auto 0;text-align:left}.ds-realidade-grid article{background:#fffaf0;border:1px solid #e0cda6;border-top:4px solid #c9a04d;border-radius:20px;padding:28px 26px;box-shadow:0 14px 34px rgba(60,30,70,.08)}.ds-realidade-grid span{display:block;font:700 13px Arial,sans-serif;letter-spacing:.22em;color:#b98a3c;margin-bottom:14px}.ds-realidade-grid strong{display:block;font:700 clamp(20px,2.2vw,25px)/1.25 Georgia,serif;color:#341a40;margin-bottom:12px}.ds-realidade-grid p{margin:0;color:#5c4a5e}.ds-realidade-close{font:italic clamp(18px,2.4vw,24px)/1.5 Georgia,serif;color:#341a40;margin:40px auto 0;max-width:760px}.ds-realidade-close em{color:#6b3a6e}@media(max-width:820px){.ds-realidade-grid{grid-template-columns:1fr}}.ds-vsl-block{margin-top:64px}.ds-vsl-block h2{font:normal clamp(28px,3.6vw,42px)/1.18 Georgia,serif;color:#fff0d7;margin:12px auto 26px;max-width:760px}.ds-founders-note{color:#e8d8e6!important;font-size:17px!important}#inscricao .coupon-reminder span{color:#f0e2ef!important;font-size:14px!important}.ds-hero-audit{padding:84px 20px 76px}.ds-hero-audit h1{font:normal clamp(36px,5.4vw,64px)/1.14 Georgia,serif;margin:16px auto 22px;max-width:900px;color:#fff0d7}.ds-hero-audit h1 em{color:#eac67d}.ds-hero-sub{font-size:clamp(16px,2vw,20px);color:#e6d5e4;max-width:720px;margin:0 auto 34px}.ds-hero-cta{font-size:clamp(16px,2vw,19px);padding:18px 36px}.ds-hero-trust{margin-top:22px;font-weight:700;color:#e5b867;font-size:15px}.ds-founders{background:linear-gradient(160deg,#241033,#170a24)}.ds-founder-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;max-width:920px;margin:36px auto 0;text-align:left}.ds-founder-grid article{background:#2b1438;border:1px solid #6b4a63;border-radius:20px;padding:26px}.ds-founder-grid strong{display:block;color:#eac67d;font-size:18px;margin-bottom:10px}.ds-founder-grid p{margin:0;color:#f3e6d2}.ds-founders-note{font:italic 16px/1.6 Georgia,serif;color:#d8c4d7;margin-top:30px}@media(max-width:700px){.ds-founder-grid{grid-template-columns:1fr}.ds-hero-audit{padding:56px 16px 52px}}</style>`;
if (!html.includes('id="ds-audit-css"')) html = html.replace("</head>", css + "</head>");

for (const must of ["piloto automático?", "Começar por R$ 12 no 1º mês", "MEMBROS FUNDADORES", "fundar uma jornada", "APRESENTAÇÃO EM VÍDEO", "Vídeo de apresentação em breve", "Chrystopher Mello", "Paula Holanda", "Carlos Renato", "MEMBRO DISCIPULENDO"])
  if (!html.includes(must)) throw Error("Conteúdo novo ausente: " + must);
for (const gone of ["Em breve: uma mensagem do idealizador", "Personagem fictícia", "randomuser.me"])
  if (html.includes(gone)) throw Error("Conteúdo antigo ainda presente: " + gone);

{}
writeFileSync(file, html, "utf8");
console.log(`Prévias da auditoria aplicadas: abertura, fundadores e ${offerCount} ajuste(s) na oferta.`);
