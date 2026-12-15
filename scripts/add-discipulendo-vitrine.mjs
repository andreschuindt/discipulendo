import {readFileSync,writeFileSync} from "node:fs";
const file="public/landing.html";
let html=readFileSync(file,"utf8");
if(html.includes('id="vitrine-discipulendo"'))throw Error("Vitrine já existe");
const imgMatch=html.match(/<img\b[^>]*alt=["'][^"']*André Schuindt[^"']*["'][^>]*>/i);
let position=-1;
if(imgMatch){const i=html.indexOf(imgMatch[0]);const close=html.indexOf("</section>",i);if(close>=0)position=close+10;}
if(position<0){const guide=html.indexOf('id="quem-conduz"');if(guide>=0){const close=html.indexOf("</section>",guide);if(close>=0)position=close+10;}}
if(position<0)throw Error("Seção com foto do André não identificada; nenhuma alteração realizada.");
const checkout="https://payfast.greenn.com.br/52999/offer/C567JY?cupom=SOMOSDISCIPULOS&amp;ch_id=145007";
const section=`
<section id="vitrine-discipulendo" class="dv-section" aria-labelledby="dv-title">
 <div class="dv-wrap">
  <div class="dv-intro"><p class="dv-kicker">✦ CONHEÇA SUA NOVA JORNADA POR DENTRO</p>
   <h2 id="dv-title">A formação que você procura <em>já está esperando por você.</em></h2>
   <p>Depois de conhecer quem conduz a jornada, descubra o que você encontrará ao entrar na plataforma DISCIPULENDO: leitura com direção, aulas guiadas e uma comunidade para crescer em Cristo.</p>
  </div>
  <div class="dv-layout">
   <div class="dv-feature"><div class="dv-top"><span class="dv-dot"></span><span class="dv-dot"></span><span class="dv-dot"></span><small>PLATAFORMA DISCIPULENDO · SUA BIBLIOTECA DE FORMAÇÃO</small></div>
    <div class="dv-feature-inner"><span class="dv-tag">COMECE POR AQUI</span><span class="dv-book">✦</span><p class="dv-small">PRIMEIRA JORNADA</p><h3>O Ego<br><em>Transformado</em></h3><p>Uma leitura guiada a partir da obra de Timothy Keller, com reflexões bíblicas para cultivar a humildade que nasce do Evangelho.</p><span class="dv-feature-bottom">AULAS JÁ GRAVADAS · ACESSO IMEDIATO</span></div>
   </div>
   <div class="dv-cards">
    <article><span class="dv-icon">01</span><h3>Aulas que acompanham você</h3><p>Duas novas aulas guiadas por mês, para aprender no seu ritmo e com propósito.</p></article>
    <article><span class="dv-icon">02</span><h3>Leitura que vira prática</h3><p>Resumos, exercícios e reflexões para levar o que aprendeu à vida real.</p></article>
    <article><span class="dv-icon">03</span><h3>Comunidade para crescer junto</h3><p>Partilha e conexão com pessoas que também desejam amadurecer na fé.</p></article>
    <article class="dv-bonus"><span class="dv-icon">✦</span><h3>Um presente além da jornada</h3><p>Acesso à plataforma do Programa Inspira Gente como bônus da assinatura.</p></article>
   </div>
  </div>
  <div class="dv-footer"><div><span class="dv-overline">DÊ UMA OLHADA ANTES DE DECIDIR</span><h3>Explore a vitrine oficial. Depois, comece sua jornada.</h3><p>Conheça a plataforma e descubra se esta formação é para você.</p></div><div class="dv-actions"><a class="dv-outline" href="https://discipulendo.greenn.club/vitrine" target="_blank" rel="noopener noreferrer">Explorar a vitrine oficial ↗</a><a class="dv-primary" href="${checkout}" target="_blank" rel="noopener noreferrer">Quero começar minha jornada →</a><small>Cupom SOMOSDISCIPULOS já incluído · confira as condições no checkout</small></div></div>
 </div>
</section>`;
const css=`<style id="dv-style">
.dv-section{background:radial-gradient(ellipse at 12% 18%,#40194c 0%,transparent 42%),linear-gradient(145deg,#1c0d2a,#120a1c);padding:clamp(65px,7vw,108px) 20px;color:#f9eede;overflow:hidden}
.dv-section *{box-sizing:border-box}.dv-wrap{max-width:1170px;margin:auto}.dv-intro{max-width:790px;margin:0 auto 45px;text-align:center}.dv-kicker,.dv-overline{font-size:11px;letter-spacing:.18em;font-weight:800;color:#e5b965}.dv-intro h2{font:500 clamp(36px,5vw,66px)/1.08 Georgia,serif;letter-spacing:-.03em;margin:20px 0;color:#fff1d5}.dv-intro h2 em{color:#e7bc70}.dv-intro>p:last-child{font-size:16px;line-height:1.8;color:#d8c6d8}
.dv-layout{display:grid;grid-template-columns:1fr 1fr;gap:24px;align-items:stretch}.dv-feature{min-height:495px;border:1px solid #8b6a48;border-radius:24px;background:radial-gradient(circle at 65% 40%,#71406e,transparent 55%),linear-gradient(145deg,#4c2254,#1d102c 75%);box-shadow:0 22px 60px #08031066;overflow:hidden}.dv-top{height:43px;display:flex;gap:7px;align-items:center;padding:0 18px;border-bottom:1px solid #ffffff25;background:#180d28aa}.dv-dot{height:8px;width:8px;border-radius:50%;background:#d8ae69}.dv-top small{font-size:9px;letter-spacing:.09em;margin-left:8px;color:#cbb9c7}.dv-feature-inner{padding:34px clamp(22px,4vw,49px);position:relative}.dv-tag{display:inline-block;border:1px solid #d6b475;color:#ffe5a8;border-radius:99px;padding:9px 13px;font-size:10px;font-weight:800;letter-spacing:.1em}.dv-book{position:absolute;right:40px;top:66px;font-size:88px;color:#edc476;text-shadow:0 0 60px #f5bb77}.dv-small{margin:70px 0 10px;color:#dfb66d;font-size:11px;font-weight:800;letter-spacing:.17em}.dv-feature h3{font:500 clamp(42px,5vw,66px)/1.03 Georgia,serif;color:#fff0c9;margin:0 0 20px}.dv-feature h3 em{color:#edc477}.dv-feature-inner>p:not(.dv-small){max-width:440px;color:#ead8e4;line-height:1.7}.dv-feature-bottom{display:block;margin-top:29px;color:#f4cd83;font-size:11px;font-weight:800;letter-spacing:.08em}
.dv-cards{display:grid;grid-template-columns:1fr 1fr;gap:16px}.dv-cards article{border:1px solid #a47b5d55;border-radius:20px;background:#ffffff0b;padding:28px 22px;min-height:220px}.dv-icon{display:inline-grid;place-items:center;width:43px;height:43px;border-radius:13px;background:#e2b76d20;border:1px solid #e2b76d77;color:#ffdb9b;font:700 16px Georgia,serif}.dv-cards h3{font:500 24px/1.16 Georgia,serif;color:#fff1d7;margin:22px 0 11px}.dv-cards p{font-size:13px;line-height:1.7;color:#d4c5d4;margin:0}.dv-cards .dv-bonus{background:linear-gradient(140deg,#533055,#30203b);border-color:#e8c07e88}
.dv-footer{margin-top:24px;border:1px solid #e1bb7755;border-radius:24px;background:linear-gradient(115deg,#352039,#24132e);padding:clamp(25px,4vw,42px);display:flex;align-items:center;justify-content:space-between;gap:26px}.dv-footer h3{font:500 clamp(26px,3vw,36px)/1.15 Georgia,serif;color:#fff1d3;margin:12px 0}.dv-footer p{color:#d9c8d5;line-height:1.5}.dv-actions{min-width:min(100%,310px);display:flex;flex-direction:column;gap:11px}.dv-actions a{display:flex;align-items:center;justify-content:center;text-align:center;border-radius:100px;padding:16px 20px;min-height:52px;font-weight:800;font-size:13px;text-decoration:none!important;transition:transform .2s}.dv-actions a:hover{transform:translateY(-2px)}.dv-outline{border:1px solid #e2bc78;color:#ffe5ac!important}.dv-primary{background:linear-gradient(100deg,#ffe4a0,#d7a84f);color:#26132a!important}.dv-actions small{font-size:10px;text-align:center;color:#c9b5c8;line-height:1.5}.dv-actions a:focus-visible{outline:3px solid #fff;outline-offset:3px}
@media(max-width:900px){.dv-layout{grid-template-columns:1fr}.dv-feature{min-height:450px}.dv-footer{flex-direction:column;align-items:stretch}.dv-actions{width:100%}}@media(max-width:540px){.dv-section{padding:62px 14px}.dv-cards{grid-template-columns:1fr}.dv-cards article{min-height:0}.dv-feature-inner{padding:28px 22px}.dv-book{font-size:62px;right:25px}.dv-small{margin-top:55px}.dv-footer{padding:24px 19px}.dv-top small{font-size:8px}}@media(prefers-reduced-motion:reduce){.dv-actions a{transition:none}}
</style>`;
html=html.slice(0,position)+section+html.slice(position);
html=html.replace("</head>",css+"</head>");
if(html.indexOf('id="vitrine-discipulendo"')<html.indexOf('André Schuindt'))throw Error("Vitrine antes do perfil");
if(!html.includes('https://discipulendo.greenn.club/vitrine'))throw Error("Link da vitrine ausente");
writeFileSync(file,html);
console.log("Vitrine DISCIPULENDO inserida após a seção com foto do André.");
