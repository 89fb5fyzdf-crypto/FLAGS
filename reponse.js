// Vérification des réponses, avec indulgence sur l'orthographe.
const VIDES = new Set("le la les l de du des d et the ile iles cite".split(" "));

function normaliser(texte, vides = VIDES) {
  return texte.toLowerCase().replace(/œ/g, "oe").replace(/æ/g, "ae")
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z]+/g, " ").trim().split(" ")
    .map((m) => (m === "st" || m === "ste" || m === "sainte" ? "saint" : m))
    .filter((m) => !vides.has(m)).join("");
}

// Distance d'édition ; l'inversion de deux lettres voisines compte pour une seule faute.
function distance(a, b) {
  let avant = [], prec = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const ligne = [i];
    for (let j = 1; j <= b.length; j++) {
      ligne[j] = Math.min(prec[j] + 1, ligne[j - 1] + 1, prec[j - 1] + (a[i - 1] !== b[j - 1]));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1])
        ligne[j] = Math.min(ligne[j], avant[j - 2] + 1);
    }
    avant = prec; prec = ligne;
  }
  return prec[b.length];
}

const tolerance = (n) => (n <= 3 ? 0 : n <= 5 ? 1 : n <= 8 ? 2 : n <= 13 ? 3 : 4);

// Chaque nom est gardé avec et sans ses petits mots, pour tolérer une faute dans « Îles » ou « République du ».
const FORMES = Object.fromEntries(TOUS.map((c) =>
  [c, [...new Set([PAYS[c].nom, ...PAYS[c].alias].flatMap((n) => [normaliser(n), normaliser(n, new Set())]))]]));

// Pays dont un nom ressemble assez à `r`, avec leur distance. Le dernier calcul est gardé.
let dernier = { r: null, proches: null };
function paysProches(r) {
  if (dernier.r === r) return dernier.proches;
  const proches = {};
  for (const c of TOUS) for (const f of FORMES[c]) {
    const max = tolerance(f.length);
    if (Math.abs(r.length - f.length) > max) continue;  // la distance vaut au moins cet écart
    const d = distance(r, f);
    if (d <= max && d < (proches[c] ?? Infinity)) proches[c] = d;
  }
  dernier = { r, proches };
  return proches;
}

// { juste } si la réponse désigne bien `code` ; `autre` = pays nommé par erreur.
// Une faute n'est pardonnée que si aucun autre pays n'est aussi proche (Niger / Nigeria, Iran / Irak…).
function verifier(texte, code) {
  const r = normaliser(texte);
  if (!r) return { juste: false, vide: true };
  const proches = paysProches(r), cible = proches[code] ?? Infinity;
  let autre = null, dAutre = Infinity;
  for (const c in proches) if (c !== code && proches[c] < dAutre) { dAutre = proches[c]; autre = c; }
  if (cible < dAutre) return { juste: true };
  return { juste: false, autre: dAutre <= 1 && dAutre < cible ? autre : null };
}

// Validation sans appuyer sur Entrée : nom exact, et qui n'est pas le début d'un autre pays.
function evident(texte, code) {
  const r = normaliser(texte);
  return FORMES[code].includes(r) &&
    !TOUS.some((c) => c !== code && FORMES[c].some((f) => f.startsWith(r)));
}

// Réponse acceptable et tapée jusqu'au bout, à une lettre près.
function complet(texte, code) {
  const r = normaliser(texte);
  return verifier(texte, code).juste && FORMES[code].some((f) =>
    r.length >= f.length - 1 && Math.abs(r.length - f.length) <= tolerance(f.length) && distance(r, f) <= tolerance(f.length));
}
