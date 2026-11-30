import { readFileSync, writeFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const replacements = [
  ["A contratação é processada pela Greenn e poderá aparecer com o nome Alma Cuidada, plataforma que hospeda a jornada DISCIPULENDO.", "A contratação é processada pela Greenn. Confira a identificação da cobrança no checkout e no comprovante. A jornada DISCIPULENDO integra o Programa Inspira Gente."],
  ["Conheça mais a Plataforma Alma Cuidada", "Conheça a plataforma do Programa Inspira Gente"],
  ["Conheça a Plataforma Alma Cuidada", "Conheça a plataforma do Programa Inspira Gente"],
  ["no ecossistema Alma Cuidada", "no ecossistema do Programa Inspira Gente"],
  ["ao ecossistema Alma Cuidada", "ao ecossistema do Programa Inspira Gente"],
  ["do ecossistema Alma Cuidada", "do ecossistema do Programa Inspira Gente"],
  ["à Plataforma Alma Cuidada", "à plataforma do Programa Inspira Gente"],
  ["da Plataforma Alma Cuidada", "da plataforma do Programa Inspira Gente"],
  ["na Plataforma Alma Cuidada", "na plataforma do Programa Inspira Gente"],
  ["pela Plataforma Alma Cuidada", "pela plataforma do Programa Inspira Gente"],
  ["para a Plataforma Alma Cuidada", "para a plataforma do Programa Inspira Gente"],
  ["com a Plataforma Alma Cuidada", "com a plataforma do Programa Inspira Gente"],
  ["Plataforma Alma Cuidada", "Plataforma do Programa Inspira Gente"],
  ["pela Alma Cuidada", "pelo Programa Inspira Gente"],
  ["da Alma Cuidada", "do Programa Inspira Gente"],
  ["na Alma Cuidada", "no Programa Inspira Gente"],
  ["à Alma Cuidada", "ao Programa Inspira Gente"],
  ["a Alma Cuidada", "o Programa Inspira Gente"],
  ["A Alma Cuidada", "O Programa Inspira Gente"],
  ["ALMA CUIDADA", "PROGRAMA INSPIRA GENTE"],
  ["alma cuidada", "Programa Inspira Gente"],
  ["Alma Cuidada", "Programa Inspira Gente"]
];

const targets = [];
function collect(dir) {
  try {
    for (const entry of readdirSync(dir)) {
      const p=join(dir,entry);
      if (entry==="node_modules" || entry===".next" || entry===".git") continue;
      if (statSync(p).isDirectory()) collect(p);
      else if (/\.(?:tsx?|jsx?|html|md|mdx|json|css|txt|xml|webmanifest)$/i.test(entry)) targets.push(p);
    }
  } catch(err) {
    if(err.code!=="ENOENT")throw err;
  }
}
collect("app");
collect("components");
collect("data");
collect("content");
collect("public");
let total=0, changed=0;
for(const p of targets){
 let source=readFileSync(p,"utf8");
 if(!/alma\s+cuidada/i.test(source))continue;
 let result=source;
 for(const [before,after] of replacements)result=result.split(before).join(after);
 // A remaining literal is a visible or editorial occurrence needing review.
 const rest=result.match(/alma[\s\u00a0]+cuidada/ig);
 if(rest)throw new Error("Não foi possível corrigir completamente: "+p+" => "+rest.length+" ocorrências");
 if(result!==source) {
   const count=(source.match(/alma[\s\u00a0]+cuidada/ig)||[]).length;
   total+=count;changed++;
   writeFileSync(p,result);
   console.log("Programa Inspira Gente em "+p+": "+count+" alteração(ões)");
 }
}
if(total===0) throw Error("Nenhuma ocorrência encontrada nos arquivos do site; revisar geração da página.");
if(!readFileSync("public/landing.html","utf8").includes("Programa Inspira Gente")) throw Error("Landing não contém marca nova.");
if(readFileSync("public/landing.html","utf8").includes("Alma Cuidada"))throw Error("Landing ainda contém marca antiga.");
console.log("Substituições concluídas: "+total+" ocorrências em "+changed+" arquivo(s), com concordância e preposições ajustadas.");
