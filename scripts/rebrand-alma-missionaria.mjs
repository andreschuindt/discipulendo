import {readFileSync,writeFileSync} from "node:fs";
const file="public/landing.html";
let html=readFileSync(file,"utf8");
const oldUrl="https://99mais1.vercel.app/";
const newUrl="https://almamissionaria.vercel.app/";
if(!html.includes('id="patrocine-99mais1"'))throw Error("Bloco missionário não encontrado");
const replacements=[
[/https:\/\/99mais1\.vercel\.app\/?/gi,newUrl],
[/PROJETO 99\s*\+\s*1/gi,"Projeto Alma Missionária"],
[/Projeto 99\s*\+\s*1/g,"Projeto Alma Missionária"],
[/99\s*\+\s*1/g,"Projeto Alma Missionária"],
[/99\+1/g,"Projeto Alma Missionária"],
[/patrocine-99mais1/g,"patrocine-alma-missionaria"]
];
for(const [pattern,value] of replacements)html=html.replace(pattern,value);
const start=html.indexOf('<section class="s99-section"');
const end=html.indexOf("</section>",start);
if(start<0||end<0)throw Error("Bloco não encontrado para atualização visual");
let block=html.slice(start,end+10);
block=block.replace(/<div class="s99-number">[\s\S]*?<\/div>\s*<span class="s99-art-equals">[\s\S]*?<\/span>/,
'<div class="s99-mission-symbol" aria-label="Alma Missionária">✦</div><div class="s99-mission-name">ALMA<br>MISSIONÁRIA</div>');
block=block.replace('Simbolismo do Projeto Alma Missionária: ninguém fica para trás','Identidade do Projeto Alma Missionária: cuidado de missionários');
block=block.replace('Apoios recorrentes ao Projeto Alma Missionária podem sustentar','O apoio ao Projeto Alma Missionária pode ajudar a sustentar');
block=block.replace('não uma doação automaticamente destinada ao Projeto Alma Missionária','não uma doação automaticamente destinada ao Projeto Alma Missionária');
html=html.slice(0,start)+block+html.slice(end+10);
const extra='<style id="alma-missionaria-rebrand">.s99-section .s99-mission-symbol{font-size:48px;color:#f3cb84;margin-top:15px;line-height:1}.s99-section .s99-mission-name{font:700 clamp(27px,3.3vw,42px)/1.13 Georgia,serif;letter-spacing:.04em;text-align:center;color:#ffe0a3;margin:10px 0 12px;text-shadow:0 5px 24px rgba(248,197,103,.22)}.s99-section .s99-halo{min-height:280px}.s99-section .s99-art-top{line-height:1.5}</style>';
html=html.replace("</head>",extra+"</head>");
if(html.includes(oldUrl)||/99\s*\+\s*1/.test(html)||html.includes("99mais1"))throw Error("Referência antiga encontrada");
if(!html.includes(newUrl)||!html.includes("Projeto Alma Missionária"))throw Error("Referências novas ausentes");
writeFileSync(file,html);
console.log("Referências 99+1 substituídas por Projeto Alma Missionária; URL e arte simbólica atualizadas.");
