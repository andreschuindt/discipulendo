import { readFileSync, writeFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const newCheckout = "https://payfast.greenn.com.br/52999/offer/C567JY?cupom=SOMOSDISCIPULOS&ch_id=145007";
const oldCheckout = "https://payfast.greenn.com.br/52999/offer/k4Cdeb";
const checkoutPattern = /https:\/\/payfast\.greenn\.com\.br\/\d+\/offer\/[a-zA-Z0-9]+(?:\?[^"'<>\s]*)?/g;
const allowedExt = /\.(?:html|tsx?|jsx?|json|mdx?|txt|xml)$/i;
const files = [];

function walk(dir) {
  try {
    for(const n of readdirSync(dir)) {
      if(["node_modules",".next",".git"].includes(n)) continue;
      const p=join(dir,n);
      if(statSync(p).isDirectory()) walk(p);
      else if(allowedExt.test(n)) files.push(p);
    }
  } catch(error) {
    if(error.code!=="ENOENT")throw error;
  }
}
for(const d of ["app","public","components","content","data"])walk(d);

let replacements=0, touched=0, checkoutReferences=0;
for(const p of files) {
  const original=readFileSync(p,"utf8");
  const matches=[...original.matchAll(checkoutPattern)].map(m=>m[0]);
  if(!matches.length)continue;
  checkoutReferences+=matches.length;
  replacements+=matches.filter(x=>x!==newCheckout).length;
  const updated=original.replace(checkoutPattern,newCheckout);
  if(original!==updated) {
    touched++;
    writeFileSync(p,updated);
    console.log("Checkout uniformizado em: "+p+" ("+matches.length+" link(s))");
  }
}
const landing = readFileSync("public/landing.html","utf8");
if(!landing.includes(newCheckout))throw Error("Novo checkout ausente da página principal.");
if(landing.includes(oldCheckout))throw Error("Checkout antigo ainda presente.");
for(const p of files){
 const contents=readFileSync(p,"utf8");
 const urls=[...contents.matchAll(checkoutPattern)].map(m=>m[0]);
 if(urls.some(x=>x!==newCheckout))throw Error("Checkout divergente em "+p);
}
console.log("Auditoria: "+checkoutReferences+" referência(s) ao checkout; "+replacements+" endereço(s) substituído(s) em "+touched+" arquivo(s).");
console.log("Checkout oficial: "+newCheckout);
