"use strict";
const $ = (s, racine = document) => racine.querySelector(s);
const vue = $("#vue"), fiche = $("#fiche"), pause = $("#pause");
// `IMAGES` n'existe que dans la version en un seul fichier (outils/fichier-unique.js).
const image = (c) => (typeof IMAGES === "undefined" ? `drapeaux/${c}.svg` : IMAGES[c]);
const img = (c, alt = "") => `<img src="${image(c)}" alt="${alt}">`;
const echappe = (t) => t.replace(/[&<>"]/g, (x) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[x]));
const pluriel = (n, mot) => `${n} ${mot}${n > 1 ? "s" : ""}`;
const drapeaux = (n) => `${n} drapeau${n > 1 ? "x" : ""}`;

const ICONES = {
  fermer: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  clavier: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="6" width="19" height="12" rx="2.5"/><path d="M6.5 10h.01M10 10h.01M14 10h.01M17.5 10h.01M8 14h8"/></svg>',
  effacer: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5h10.500a2 2 0 012 2v10a2 2 0 01-2 2H9l-6.500-7zM12 9.500l5 5M17 9.500l-5 5"/></svg>',
  fanion: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2.500 1a.8.8 0 01.8.8V2h9.900l-2.400 3.500L13.200 9H3.300v6H1.700V1.800a.8.8 0 01.8-.8z"/></svg>',
};

/* ---------- Données gardées dans le navigateur ---------- */
const CLE = "drapeaux.v1";
// rates : sous-menu « À revoir », vidé par le bouton. histo : total de tous les ratés, jamais vidé (quiz Difficiles).
const etat = { rates: {}, histo: {}, partie: null, bilan: null, nombres: {}, clavier: true };
try { Object.assign(etat, JSON.parse(localStorage.getItem(CLE))); } catch {}
const garder = () => { try { localStorage.setItem(CLE, JSON.stringify(etat)); } catch {} };

/* ---------- Tirages ---------- */
function melanger(liste, poids = () => 1) {
  return liste.map((c) => [Math.random() ** (1 / poids(c)), c]).sort((a, b) => b[0] - a[0]).map((x) => x[1]);
}
const listeDifficile = () => [...new Set([...SOSIES.flat(), ...DIFFICILES, ...Object.keys(etat.histo)])].filter((c) => PAYS[c]);
const listeRates = () => Object.keys(etat.rates).filter((c) => PAYS[c]);
const aRetrouver = () => listeRates().filter((c) => !etat.rates[c].ok);
const sosies = (c) => [...new Set(SOSIES.filter((g) => g.includes(c)).flat())].filter((x) => x !== c);

function lancer(type, nombre) {
  let titre, liste;
  if (type === "monde") { titre = "Monde"; liste = melanger(TOUS).slice(0, nombre); }
  else if (type === "difficiles") {
    // Un drapeau déjà raté a jusqu'à quatre fois plus de chances de sortir.
    titre = "Difficiles"; liste = melanger(listeDifficile(), (c) => 1 + Math.min(3, etat.histo[c] || 0)).slice(0, nombre);
  }
  else if (type === "rates") { titre = "À revoir"; liste = melanger(listeRates()); }
  else if (type === "restants") { titre = "À revoir"; liste = melanger(aRetrouver()); }
  else { titre = CONTINENTS[type].nom; liste = melanger(CONTINENTS[type].codes); }
  if (!liste.length) return;
  etat.partie = { type, titre, liste, i: 0, passes: [] };
  garder(); aller("partie");
}
const aller = (h) => { if (location.hash === "#" + h) afficher(); else location.hash = h; };

/* ---------- Page Quiz ---------- */
function curseur(type, max, defaut) {
  const v = Math.min(max, Math.max(10, etat.nombres[type] || defaut));
  return `<div class="curseur" data-type="${type}" data-max="${max}">
    <output for="n-${type}"><b>${v}</b>drapeaux</output>
    <input type="range" id="n-${type}" min="10" max="${max}" value="${v}" aria-label="Nombre de drapeaux à deviner">
    <div class="choix">${[10, 25, 50, max].map((n) => `<button data-nombre="${n}">${n === max ? "Tous" : n}</button>`).join("")}</div>
    <button class="plein" data-lancer="${type}">Commencer</button></div>`;
}
function majCurseur(bloc, v) {
  const r = $("input", bloc); if (v) r.value = v;
  $("b", bloc).textContent = r.value;
  // La piste colorée s'arrête au centre du bouton, large de 42 px.
  const p = (r.value - r.min) / (r.max - r.min);
  r.style.setProperty("--p", `calc(${p * 100}% + ${21 - 42 * p}px)`);
  etat.nombres[bloc.dataset.type] = +r.value;
}
const MUR = "br jp za fr ca kr ke gr mx se in ar jm gb pt np ch tr vn us cu de et is id au cl lb es no kz ug it sc pg bt be ng pe fi mk ua co eg cz".split(" ");
const EVENTAILS = { afrique: "za ke dz", ameriques: "br ca jm", asie: "jp in kr", europe: "fr gr se", oceanie: "au pg ki" };

function vueQuiz() {
  const p = etat.partie, rates = listeRates(), reste = aRetrouver();
  vue.innerHTML = `
  <div class="mur"><div class="mur-fond" aria-hidden="true">${[...MUR, ...MUR.slice(0, 18)].map((c) => img(c)).join("")}</div>
    <div class="verre"><div class="entete"><h1>Tous les drapeaux du monde</h1><p>Un drapeau s'affiche, tu écris le nom du pays.</p></div>
    ${curseur("monde", TOUS.length, 25)}</div></div>
  <div class="page">
    ${p ? `<div class="reprise"><div><b>Quiz en pause : ${p.titre}</b><p class="gris">Drapeau ${p.i + 1} sur ${p.liste.length}</p></div><a class="bouton plein" href="#partie">Reprendre</a></div>` : ""}
    <section><h2>Par continent</h2><div class="continents">${Object.entries(CONTINENTS).map(([k, c]) => `
      <button data-lancer="${k}"><span class="eventail">${EVENTAILS[k].split(" ").map((x) => img(x)).join("")}</span>
      <span><b>${c.nom}</b><span class="gris petit">${drapeaux(c.codes.length)}</span></span></button>`).join("")}</div></section>
    <section class="bloc deux"><div class="pile" style="gap:24px"><div class="entete"><h2>Difficiles</h2>
      <p class="gris">Des drapeaux qui se ressemblent, des drapeaux peu connus, et ceux que tu rates le plus souvent.</p></div>
      <div class="duel"><figure>${img("td")}<figcaption>Tchad</figcaption></figure><figure>${img("ro")}<figcaption>Roumanie</figcaption></figure></div></div>
      ${curseur("difficiles", listeDifficile().length, 20)}</section>
    <section class="bloc" id="bloc-rates"><div class="entete"><h2>À revoir</h2><p class="gris">${rates.length
      ? `${drapeaux(rates.length)} raté${rates.length > 1 ? "s" : ""} lors de tes derniers quiz${reste.length < rates.length ? `, dont ${rates.length - reste.length} retrouvé${rates.length - reste.length > 1 ? "s" : ""} depuis` : ""}.`
      : "Les drapeaux que tu passes pendant un quiz seront rangés ici, pour t'entraîner dessus."}</p></div>
      ${rates.length ? `<div class="frise" aria-hidden="true">${rates.slice(0, 16).map((c) => img(c)).join("")}</div>
      <div class="rang"><button class="plein" data-lancer="rates">S'entraîner</button><a class="bouton" href="#a-revoir">Voir la liste</a></div>` : ""}</section>
  </div>`;
  vue.querySelectorAll(".curseur").forEach((b) => majCurseur(b));
}

/* ---------- Sous-menu À revoir ---------- */
function vueRates() {
  const rates = listeRates().sort((a, b) => etat.rates[a].ok - etat.rates[b].ok || etat.rates[b].n - etat.rates[a].n || PAYS[a].nom.localeCompare(PAYS[b].nom, "fr"));
  const reste = aRetrouver();
  vue.innerHTML = `<div class="page catalogue"><div class="entete"><h1>À revoir</h1><p class="gris">${rates.length
    ? "Les drapeaux ratés restent ici jusqu'à ce que tu vides la liste."
    : "Rien à revoir. Les drapeaux que tu passes pendant un quiz apparaîtront ici."}</p></div>
    <div class="rang">${rates.length ? `<button class="plein" data-lancer="rates">Quiz sur ${rates.length > 1 ? `les ${drapeaux(rates.length)}` : "ce drapeau"}</button>
      ${reste.length && reste.length < rates.length ? `<button data-lancer="restants">Seulement les ${reste.length} non retrouvés</button>`.replace("les 1 non retrouvés", "le dernier non retrouvé") : ""}
      <button class="danger" data-action="vider">Vider la liste</button>` : '<a class="bouton plein" href="#quiz">Choisir un quiz</a>'}</div>
    ${liste(rates, (c) => etat.rates[c].ok ? '<span class="badge oui">Retrouvé</span>' : `<span class="badge non">Raté ${etat.rates[c].n} fois</span>`)}</div>`;
}
const liste = (codes, fin = () => "", classe = () => "") => `<ul class="liste">${codes.map((c) => `<li class="${classe(c)}">
  <a href="#fiche-${c}"><span class="vignette">${img(c)}</span><span>${PAYS[c].nom}</span>${fin(c)}</a></li>`).join("")}</ul>`;

/* ---------- Partie ---------- */
const RANGEES = ["azertyuiop", "qsdfghjklm", "wxcvbn'-"];
let bloque = false, minuteur;

function vuePartie() {
  const p = etat.partie;
  if (!p) return aller(etat.bilan ? "resultats" : "quiz");
  document.body.classList.add("jeu");
  vue.innerHTML = `<div class="partie"><img class="halo" alt="">
    <div class="barre verre"><button class="rond" data-action="pause" aria-label="Mettre en pause">${ICONES.fermer}</button>
      <span>${p.titre}</span><div class="avance"><i></i></div><span id="compte"></span></div>
    <div class="scene"><img id="drapeau" alt="Drapeau à deviner"></div>
    <form class="pupitre verre"><p class="message" role="status"></p>
      <div class="saisie"><input id="reponse" type="text" placeholder="Nom du pays" aria-label="Nom du pays" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="done">
      <button type="button" class="rond" data-action="clavier">${ICONES.clavier}</button></div>
      <div class="touches">${RANGEES.map((r, i) => `<div>${[...r].map((t) => `<button type="button" tabindex="-1" data-touche="${t}">${t}</button>`).join("")}
        ${i === 2 ? `<button type="button" tabindex="-1" class="large" data-touche="effacer" aria-label="Effacer">${ICONES.effacer}</button>` : ""}</div>`).join("")}</div>
      <div class="actions"><button type="button" data-action="passer">Passer</button>
      <button type="button" tabindex="-1" class="espace" data-touche=" ">espace</button><button class="plein">Valider</button></div></form></div>`;
  $("form").addEventListener("submit", (e) => { e.preventDefault(); valider(); });
  $("#reponse").addEventListener("input", saisi);
  majClavier(); montrer();
}
function majClavier() {
  const champ = $("#reponse"), b = $("[data-action=clavier]");
  $(".touches").hidden = $(".espace").hidden = !etat.clavier;
  // Avec le clavier du site, celui du téléphone (et ses suggestions) reste fermé.
  champ.inputMode = etat.clavier ? "none" : "text";
  b.setAttribute("aria-label", etat.clavier ? "Masquer le clavier" : "Afficher le clavier");
}
function dire(texte, ton = "") { const m = $(".message"); m.textContent = texte; m.className = "message " + ton; }

function montrer() {
  const p = etat.partie, c = p.liste[p.i];
  bloque = false;
  $("#drapeau").src = $(".halo").src = image(c);
  $("#drapeau").alt = "Drapeau à deviner";
  $("#compte").textContent = `${p.i + 1} / ${p.liste.length}`;
  $(".avance i").style.width = `${(p.i / p.liste.length) * 100}%`;
  $("#reponse").value = ""; dire(""); $("#reponse").focus({ preventScroll: true });
  if (p.liste[p.i + 1]) new Image().src = image(p.liste[p.i + 1]);
}
function saisi() {
  if (bloque) return;
  const p = etat.partie; dire("");
  if (evident($("#reponse").value, p.liste[p.i])) trouve();
}
function valider() {
  if (bloque) return;
  const p = etat.partie, r = verifier($("#reponse").value, p.liste[p.i]);
  if (r.vide) return;
  if (r.juste) return trouve();
  dire(r.autre ? `Raté, ce n'est pas : ${PAYS[r.autre].nom}` : "Ce n'est pas ça, essaie encore", "non");
  const s = $(".saisie"); s.classList.remove("secoue"); void s.offsetWidth; s.classList.add("secoue");
  $("#reponse").select();
}
function trouve() {
  const p = etat.partie, c = p.liste[p.i];
  if (etat.rates[c]) etat.rates[c].ok = true;
  $("#reponse").value = PAYS[c].nom; dire("Bravo !", "oui"); suivant(650);
}
function passer() {
  if (bloque) return;
  const p = etat.partie, c = p.liste[p.i];
  p.passes.push(c);
  etat.rates[c] = { n: (etat.rates[c]?.n || 0) + 1, ok: false };
  etat.histo[c] = (etat.histo[c] || 0) + 1;
  $("#reponse").value = PAYS[c].nom;
  const s = p.type === "difficiles" ? sosies(c) : [];
  dire(s.length ? `À ne pas confondre avec : ${s.slice(0, 2).map((x) => PAYS[x].nom).join(", ")}` : `C'était : ${PAYS[c].nom}`, "non");
  suivant(1600);
}
// La progression est enregistrée tout de suite ; seul l'affichage attend.
function suivant(delai) {
  const p = etat.partie; bloque = true; p.i++;
  const fini = p.i >= p.liste.length;
  if (fini) cloturer();
  garder();
  minuteur = setTimeout(() => (fini ? aller("resultats") : montrer()), delai);
}
function cloturer() {
  const { type, titre, liste, i, passes } = etat.partie;
  etat.bilan = { type, titre, liste: liste.slice(0, i), passes, prevus: liste.length };
  etat.partie = null;
}

/* ---------- Résultats ---------- */
function vueResultats() {
  const b = etat.bilan;
  if (!b) return aller("quiz");
  const total = b.liste.length, bons = total - b.passes.length, passes = new Set(b.passes), taux = bons / total;
  const mot = taux === 1 ? "Sans faute." : taux >= .8 ? "Très belle partie." : taux >= .5 ? "Bien joué." : "Les fiches et l'entraînement sont là pour ça.";
  vue.innerHTML = `<div class="page catalogue" style="gap:44px"><div class="score"><h1>${b.titre}</h1>
    <strong aria-label="${bons} sur ${total}">${bons}<small> / ${total}</small></strong>
    <p>${mot} ${passes.size ? `${drapeaux(passes.size)} passé${passes.size > 1 ? "s" : ""}, un point de moins${passes.size > 1 ? " à chaque fois" : ""}.` : ""}${total < b.prevus ? ` Quiz arrêté avant la fin (${b.prevus} prévus).` : ""}</p>
    <div class="rang"><button class="plein" data-action="rejouer">Rejouer</button>
      ${passes.size ? '<a class="bouton" href="#a-revoir">Revoir les ratés</a>' : ""}<a class="bouton" href="#quiz">Autres quiz</a></div></div>
    ${liste(b.liste, (c) => passes.has(c) ? `<span class="badge non">${ICONES.fanion}Passé</span>` : '<span class="badge oui">Trouvé</span>', (c) => (passes.has(c) ? "rate" : ""))}</div>`;
}

/* ---------- Catalogue et fiches ---------- */
let rayon = "afrique", recherche = "";
function vueDrapeaux() {
  vue.innerHTML = `<div class="page catalogue"><div class="entete"><h1>Les drapeaux par continent</h1><p class="gris">Choisis un pays pour ouvrir sa fiche.</p></div>
    <div class="outils verre"><div class="menu">${Object.entries(CONTINENTS).map(([k, c]) => `<a href="#drapeaux-${k}">${c.nom}</a>`).join("")}</div>
    <input type="search" id="recherche" placeholder="Chercher un pays" aria-label="Chercher un pays" autocomplete="off" value="${echappe(recherche)}"></div>
    <div id="rayon"></div></div>`;
  $("#recherche").addEventListener("input", (e) => { recherche = e.target.value; majRayon(); });
  majRayon();
}
function codesVisibles() {
  const r = normaliser(recherche);
  return r ? TOUS.filter((c) => FORMES[c].some((f) => f.includes(r))).sort((a, b) => PAYS[a].nom.localeCompare(PAYS[b].nom, "fr")) : CONTINENTS[rayon].codes;
}
function majRayon() {
  const codes = codesVisibles(), cherche = !!normaliser(recherche);
  vue.querySelectorAll(".menu a").forEach((a) => {
    const ici = !cherche && a.hash === "#drapeaux-" + rayon;
    if (ici) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
  });
  $("#rayon").innerHTML = codes.length ? liste(codes) : "<p>Aucun pays ne correspond à cette recherche.</p>";
}
function ouvrirFiche(c) {
  const p = PAYS[c], f = FICHES[c], s = sosies(c), k = CONTINENTS[p.continent];
  fiche.innerHTML = `<header><div><h2 id="fiche-nom">${p.nom}</h2><p class="gris">${k.nom} · Capitale : ${p.capitale}</p></div>
    <button class="rond" data-action="fermer" aria-label="Fermer la fiche">${ICONES.fermer}</button></header>
    <img class="grand" src="${image(c)}" alt="Drapeau : ${p.nom}">
    ${f ? `${f.brouillon ? '<p class="brouillon">Brouillon à valider</p>' : ""}<p class="intro">${f.resume}</p>
    <div><h3>Origine</h3>${f.origine.map((t) => `<p>${t}</p>`).join("")}</div>
    <div><h3>Couleurs</h3><ul class="couleurs">${f.couleurs.map((x) => `<li><i style="background:${x.teinte}"></i><span><b>${x.nom}</b>${x.sens}</span></li>`).join("")}</ul></div>
    <dl class="reperes">${f.reperes.map(([d, t]) => `<div><dt>${d}</dt><dd>${t}</dd></div>`).join("")}</dl>
    <div><h3>Le détail à retenir</h3><p>${f.anecdote}</p></div>`
    : `<div><h3>Origine et couleurs</h3><p class="gris">Fiche à venir : l'histoire du drapeau et le sens de ses couleurs seront ajoutés ici.</p></div>`}
    ${s.length ? `<div><h3>À ne pas confondre avec</h3><div class="sosies">${s.map((x) => `<a href="#fiche-${x}">${img(x)}${PAYS[x].nom}</a>`).join("")}</div></div>` : ""}`;
  if (!fiche.open) fiche.showModal();
  fiche.scrollTop = 0;
}

/* ---------- Navigation ---------- */
let page = "";  // page affichée sous la fiche
function afficher() {
  const h = location.hash.slice(1) || "quiz", code = h.startsWith("fiche-") && h.slice(6);
  if (code && PAYS[code]) {
    if (!page || page === "partie") { rayon = PAYS[code].continent; page = "drapeaux"; quitterJeu(); vueDrapeaux(); marquer(); }
    return ouvrirFiche(code);
  }
  const retour = fiche.open && h === page;
  if (fiche.open) fiche.close();
  if (retour) return;  // on referme la fiche sans perdre la position dans la liste
  quitterJeu();
  const [base, k] = h.startsWith("drapeaux-") ? ["drapeaux", h.slice(9)] : [h];
  const memeRayon = base === "drapeaux" && page.startsWith("drapeaux") && $("#rayon");
  if (base === "drapeaux") { if (CONTINENTS[k]) { rayon = k; recherche = ""; } }
  page = h;
  if (memeRayon) { $("#recherche").value = recherche; majRayon(); return; }
  ({ drapeaux: vueDrapeaux, partie: vuePartie, resultats: vueResultats, "a-revoir": vueRates }[base] || vueQuiz)();
  marquer(); scrollTo({ top: 0, behavior: "instant" });
}
function quitterJeu() { clearTimeout(minuteur); document.body.classList.remove("jeu"); if (pause.open) pause.close(); }
function marquer() {
  const cat = page.startsWith("drapeaux");
  document.querySelectorAll("#nav a").forEach((a) => {
    if ((a.hash === "#drapeaux") === cat) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
  });
}
const fermerFiche = () => aller(page || "drapeaux");

const ACTIONS = {
  pause: () => pause.showModal(),
  continuer: () => { pause.close(); $("#reponse").focus(); },
  terminer: () => { if (etat.partie?.i) { cloturer(); garder(); } else if (etat.partie) { etat.partie = null; garder(); return aller("quiz"); } aller("resultats"); },
  quitter: () => aller("quiz"),
  passer, fermer: fermerFiche,
  clavier: () => { etat.clavier = !etat.clavier; garder(); majClavier(); $("#reponse").blur(); $("#reponse").focus(); },
  rejouer: () => {
    const b = etat.bilan, type = b.type === "restants" && !aRetrouver().length || b.type === "rates" && !listeRates().length ? null : b.type;
    if (type) lancer(type, b.prevus); else aller("a-revoir");
  },
  vider: (b) => {
    if (!b.dataset.sur) { b.dataset.sur = 1; b.textContent = "Confirmer : tout effacer"; return; }
    etat.rates = {}; garder(); vueRates();
  },
};
function taper(t) {
  if (bloque) return;
  const i = $("#reponse"), a = i.selectionStart, z = i.selectionEnd;
  if (t === "effacer") i.setRangeText("", a === z ? Math.max(0, a - 1) : a, z, "end"); else i.setRangeText(t, a, z, "end");
  i.focus({ preventScroll: true }); saisi();
}
// Les touches réagissent dès l'appui, pour suivre une frappe rapide.
document.addEventListener("pointerdown", (e) => {
  const t = e.target.closest("[data-touche]"); if (t) { e.preventDefault(); taper(t.dataset.touche); }
});
document.addEventListener("click", (e) => {
  if (e.target === fiche) return fermerFiche();
  const b = e.target.closest("button"); if (!b) return;
  const d = b.dataset;
  if (d.touche && e.detail === 0) taper(d.touche);
  else if (d.action) ACTIONS[d.action](b);
  else if (d.nombre) majCurseur(b.closest(".curseur"), d.nombre);
  else if (d.lancer) { const c = b.closest(".curseur"); lancer(d.lancer, c && +$("input", c).value); }
});
document.addEventListener("input", (e) => { if (e.target.type === "range") majCurseur(e.target.closest(".curseur")); });
fiche.addEventListener("cancel", (e) => { e.preventDefault(); fermerFiche(); });
addEventListener("hashchange", afficher);
afficher();
