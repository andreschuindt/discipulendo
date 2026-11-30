import { readFileSync, writeFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const officialUrl = "https://inspiragente.vercel.app/";
const oldUrls = [
  "https://inspira.greenn.club/vitrine",
  "https://projetoinspira.vercel.app/",
  "https://projetoinspira.vercel.app",
  "https://almacuidada.my.canva.site/vemser"
];
const extension = /\.(?:html|tsx?|jsx?|css|mdx?|json|txt|xml|webmanifest)$/i;
const sourceDirs = ["app", "components", "content", "data", "public"];
let changedFiles=0, oldNames=0, oldUrlsCount=0;
const names = [];
for(const dir of sourceDirs) collect(dir);

function collect(dir) {
  try {
    for(const name of readdirSync(dir)) {
      const path = join(dir,name);
      if(name === "node_modules" || name === ".next" || name === ".git") continue;
      if(statSync(path).isDirectory()) collect(path);
      else if(extension.test(name)) names.push(path);
    }
  } catch(error) {
    if(error.code !== "ENOENT") throw error;
  }
}

for(const path of names) {
  const original=readFileSync(path,"utf8");
  let edited=original;
  edited=edited.replace(/\bprojeto\s+inspira\b/gi, match =>
    match===match.toUpperCase() ? "PROGRAMA INSPIRA GENTE" : "Programa Inspira Gente");
  for(const oldUrl of oldUrls) {
    const hits=edited.split(oldUrl).length-1;
    oldUrlsCount+=hits;
    edited=edited.split(oldUrl).join(officialUrl);
  }
  if(edited !== original) {
    oldNames+=(original.match(/\bprojeto\s+inspira\b/gi)||[]).length;
    changedFiles++;
    writeFileSync(path,edited);
    console.log("Atualizado: "+path);
  }
}
const homepage=readFileSync("public/landing.html","utf8");
if(!homepage.includes("Programa Inspira Gente")) throw Error("Novo nome não aparece na página principal.");
if(!homepage.includes(officialUrl)) throw Error("Novo endereço não aparece na página principal.");
for(const path of names) {
  const contents=readFileSync(path,"utf8");
  if(/\bprojeto\s+inspira\b/i.test(contents)) throw Error("Marca anterior permanece em "+path);
  if(oldUrls.some(url=>contents.includes(url))) throw Error("Link anterior permanece em "+path);
}
console.log("Revisão final: "+oldNames+" menções restantes normalizadas, "+oldUrlsCount+" URLs anteriores trocadas em "+changedFiles+" arquivo(s).");
