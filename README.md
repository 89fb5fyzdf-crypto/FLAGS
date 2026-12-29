# Drapeaux du monde

Site en français pour apprendre les 197 drapeaux du monde : quiz (monde, continents, difficiles, à revoir) et fiches par pays.

Aucune installation : ouvrir `index.html`, ou déposer le dossier sur n'importe quel hébergement statique (GitHub Pages, par exemple).

| Fichier | Rôle |
| --- | --- |
| `data/pays.js` | Noms, capitales, noms acceptés, drapeaux qui se ressemblent |
| `data/fiches.js` | Textes des fiches ; un pays absent affiche « Fiche à venir » |
| `reponse.js` | Vérification des réponses et tolérance aux fautes |
| `app.js`, `style.css` | Interface |
| `outils/fichier-unique.js` | Assemble le site en un seul fichier HTML |

Tests : `node --test tests/reponse.test.js`

La progression et les drapeaux ratés sont gardés dans le navigateur (`localStorage`), sans compte ni serveur.

Drapeaux : [svg-country-flags](https://www.npmjs.com/package/svg-country-flags) (domaine public), avec les versions de [flag-icons](https://www.npmjs.com/package/flag-icons) (MIT) ou redessinées pour CR, FR, HN, KG, PE et SY.
