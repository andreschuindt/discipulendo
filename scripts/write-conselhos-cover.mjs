import { readFileSync, statSync, existsSync } from "node:fs";
const file = "public/images/conselhos-de-um-mau-pai-732x980.webp";
if (!existsSync(file)) throw new Error("Capa original de alta qualidade ausente. A publicação foi bloqueada para evitar imagem borrada.");
const buf = readFileSync(file);
if (statSync(file).size < 30000 || buf.subarray(0,4).toString() !== "RIFF" || buf.subarray(8,12).toString() !== "WEBP") throw new Error("Arquivo de capa incorreto ou comprimido demais.");
console.log("Capa original preservada, sem recompressão:", buf.length, "bytes");
