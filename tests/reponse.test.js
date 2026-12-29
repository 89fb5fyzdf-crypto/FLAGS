// node --test tests/
const test = require("node:test"), assert = require("node:assert"), fs = require("fs"), path = require("path"), vm = require("vm");
const lire = (f) => fs.readFileSync(path.join(__dirname, "..", f), "utf8");
const ctx = vm.createContext({});
vm.runInContext(lire("data/pays.js") + lire("data/fiches.js") + lire("reponse.js") +
  ";this.x={PAYS,TOUS,CONTINENTS,SOSIES,DIFFICILES,FICHES,FORMES,verifier,evident,complet}", ctx);
const { PAYS, TOUS, CONTINENTS, SOSIES, DIFFICILES, FICHES, FORMES, verifier, evident, complet } = ctx.x;

test("197 pays, chacun avec son drapeau", () => {
  assert.equal(TOUS.length, 197);
  assert.deepEqual(Object.values(CONTINENTS).map((c) => c.codes.length), [54, 35, 48, 46, 14]);
  for (const c of TOUS) assert.ok(fs.existsSync(path.join(__dirname, "../drapeaux", c + ".svg")), c);
  assert.equal(fs.readdirSync(path.join(__dirname, "../drapeaux")).length, 197);
  for (const c of [...SOSIES.flat(), ...DIFFICILES, ...Object.keys(FICHES)]) assert.ok(PAYS[c], c);
});
test("aucun nom accepté n'appartient à deux pays", () => {
  const vus = {};
  for (const c of TOUS) for (const f of FORMES[c]) { assert.ok(!vus[f], f); vus[f] = c; }
});
test("le nom exact et chaque alias sont acceptés, et refusés pour les autres pays", () => {
  for (const c of TOUS) for (const n of [PAYS[c].nom, ...PAYS[c].alias]) for (const d of TOUS)
    assert.equal(verifier(n, d).juste, c === d, `${n} / ${d}`);
});
test("une lettre doublée ou inversée passe sur les noms de 6 lettres et plus", () => {
  for (const c of TOUS) { const n = PAYS[c].nom; if (n.length < 6) continue;
    assert.ok(verifier(n.slice(0, 3) + n[2] + n.slice(3), c).juste, n); }
});
test("fautes courantes", () => {
  for (const [t, c] of [["khirgistan", "kg"], ["azerbaidjan", "az"], ["philipines", "ph"], ["zimbaboué", "zw"], ["etat unis", "us"],
    ["st marin", "sm"], ["LA FRANCE", "fr"], ["nouvelle zelande", "nz"], ["kazakstan", "kz"], ["lichtenstein", "li"], ["vietnam", "vn"],
    ["ethopie", "et"], ["swazilande", "sz"], ["ile maurice", "mu"], ["mozanbique", "mz"], ["cote divoire", "ci"], ["tadjikstan", "tj"]])
    assert.ok(verifier(t, c).juste, t);
});
test("pays proches non confondus", () => {
  for (const [t, c] of [["niger", "ng"], ["nigeria", "ne"], ["irak", "ir"], ["ira", "ir"], ["slovenie", "sk"], ["autriche", "au"],
    ["dominique", "do"], ["guinee", "gw"], ["zambie", "gm"], ["congo", "cd"], ["coree", "kr"], ["soudan", "ss"], ["mali", "mw"], ["", "fr"]])
    assert.ok(!verifier(t, c).juste, `${t} / ${c}`);
  assert.equal(verifier("niger", "ng").autre, "ne");
});
test("validation automatique", () => {
  assert.ok(evident("France", "fr")); assert.ok(evident("nigeria", "ng"));
  assert.ok(!evident("niger", "ne")); assert.ok(!evident("guinée", "gn")); assert.ok(!evident("congo", "cg"));
});
test("chaque pays a une fiche complète", () => {
  for (const c of TOUS) { const f = FICHES[c]; assert.ok(f, c);
    assert.ok(f.resume && f.anecdote && f.origine.length && f.reperes.length && f.couleurs.length > 1, c);
    for (const x of f.couleurs) assert.match(x.teinte, /^#[0-9a-f]{6}$/, c); }
});
test("validation après une pause", () => {
  for (const [r, c] of [["khirgistan", "kg"], ["niger", "ne"], ["philipines", "ph"], ["republique tcheque", "cz"], ["franse", "fr"]]) assert.ok(complet(r, c), r);
  for (const [r, c] of [["fran", "fr"], ["rep", "cz"], ["niger", "ng"], ["autri", "at"], ["", "fr"]]) assert.ok(!complet(r, c), r);
});
