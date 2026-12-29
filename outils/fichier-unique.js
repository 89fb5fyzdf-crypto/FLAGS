// Assemble tout le site dans un seul fichier HTML, à ouvrir ou à partager : node outils/fichier-unique.js sortie.html
const fs = require("fs"), path = require("path");
const racine = path.join(__dirname, ".."), lire = (f) => fs.readFileSync(path.join(racine, f), "utf8");
const svgs = Object.fromEntries(fs.readdirSync(path.join(racine, "drapeaux")).map((f) => [f.slice(0, -4), lire("drapeaux/" + f)]));
const images = `const SVGS = ${JSON.stringify(svgs).replace(/<\//g, "<\\/")};
const IMAGES = Object.fromEntries(Object.entries(SVGS).map(([c, s]) => [c, URL.createObjectURL(new Blob([s], { type: "image/svg+xml" }))]));`;
const html = lire("index.html")
  .replace(/<link rel="(icon|apple-touch-icon|manifest)"[^>]*>\n/g, "")
  .replace("</title>", `</title>\n<meta name="claude:search" content="Quiz et fiches illustrées en français sur les 197 drapeaux du monde. On écrit le nom du pays ou on choisit le drapeau parmi quatre, par continent, pour le monde entier ou sur des drapeaux difficiles, puis on revoit ses erreurs. Style verre translucide clair ou sombre. Aussi appelé jeu de drapeaux, flag quiz.">`)
  .replace(/<link rel="stylesheet"[^>]*>/, () => `<style>\n${lire("style.css")}</style>`)
  .replace('<script src="data/pays.js">', () => `<script>${images}</script>\n<script src="data/pays.js">`)
  .replace(/<script src="([^"]+)"><\/script>/g, (_, f) => `<script>\n${lire(f)}</script>`);
fs.writeFileSync(process.argv[2], html);
