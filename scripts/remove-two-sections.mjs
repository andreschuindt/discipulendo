import {readFileSync,writeFileSync} from "node:fs";
const file="public/landing.html";let html=readFileSync(file,"utf8");
const targets=["Um caminho claro para","Como estará sua"];
for(const target of targets){
 const i=html.indexOf(target);
 if(i<0)throw Error("Título não encontrado: "+target);
 const start=html.lastIndexOf("<section",i);
 const end=html.indexOf("</section>",i);
 if(start<0||end<0||i-start>25000||end-i>35000)throw Error("Limites inseguros: "+target);
 const segment=html.slice(start,end+10);
 if(!segment.includes(target))throw Error("Seção incorreta: "+target);
 html=html.slice(0,start)+html.slice(end+10);
 console.log("Removida seção:",target);
}
if(targets.some(x=>html.includes(x)))throw Error("Restaram seções");
writeFileSync(file,html);
