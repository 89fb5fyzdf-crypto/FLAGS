// Une ligne par pays : code | nom | capitale | autres noms acceptés (séparés par ;)
// 193 membres de l'ONU + Vatican, Palestine, Kosovo et Taïwan.
const CONTINENTS = {
  afrique: { nom: "Afrique", pays: `
dz|Algérie|Alger|
ao|Angola|Luanda|
bj|Bénin|Porto-Novo|
bw|Botswana|Gaborone|
bf|Burkina Faso|Ouagadougou|burkina
bi|Burundi|Gitega|
cm|Cameroun|Yaoundé|
cv|Cap-Vert|Praia|cabo verde
cf|République centrafricaine|Bangui|centrafrique;rca
km|Comores|Moroni|
cg|République du Congo|Brazzaville|congo;congo brazzaville
cd|République démocratique du Congo|Kinshasa|rdc;rd congo;congo kinshasa;congo rdc;congo democratique;zaire
ci|Côte d'Ivoire|Yamoussoukro|rci
dj|Djibouti|Djibouti|
eg|Égypte|Le Caire|
er|Érythrée|Asmara|
sz|Eswatini|Mbabane|swaziland
et|Éthiopie|Addis-Abeba|
ga|Gabon|Libreville|
gm|Gambie|Banjul|
gh|Ghana|Accra|
gn|Guinée|Conakry|guinee conakry
gw|Guinée-Bissau|Bissau|guinee bissao
gq|Guinée équatoriale|Malabo|
ke|Kenya|Nairobi|
ls|Lesotho|Maseru|
lr|Liberia|Monrovia|
ly|Libye|Tripoli|
mg|Madagascar|Antananarivo|
mw|Malawi|Lilongwe|
ml|Mali|Bamako|
ma|Maroc|Rabat|
mu|Maurice|Port-Louis|
mr|Mauritanie|Nouakchott|
mz|Mozambique|Maputo|
na|Namibie|Windhoek|
ne|Niger|Niamey|
ng|Nigeria|Abuja|
ug|Ouganda|Kampala|uganda
rw|Rwanda|Kigali|
st|Sao Tomé-et-Principe|São Tomé|sao tome
sn|Sénégal|Dakar|
sc|Seychelles|Victoria|
sl|Sierra Leone|Freetown|
so|Somalie|Mogadiscio|
sd|Soudan|Khartoum|
ss|Soudan du Sud|Djouba|sud soudan
za|Afrique du Sud|Pretoria|rsa
tz|Tanzanie|Dodoma|
td|Tchad|N'Djaména|
tg|Togo|Lomé|
tn|Tunisie|Tunis|
zm|Zambie|Lusaka|
zw|Zimbabwe|Harare|` },
  ameriques: { nom: "Amériques", pays: `
ag|Antigua-et-Barbuda|Saint John's|antigua
ar|Argentine|Buenos Aires|
bs|Bahamas|Nassau|
bb|Barbade|Bridgetown|
bz|Belize|Belmopan|
bo|Bolivie|Sucre|
br|Brésil|Brasilia|
ca|Canada|Ottawa|
cl|Chili|Santiago|
co|Colombie|Bogota|
cr|Costa Rica|San José|
cu|Cuba|La Havane|
do|République dominicaine|Saint-Domingue|rep dominicaine;saint domingue
dm|Dominique|Roseau|
ec|Équateur|Quito|
us|États-Unis|Washington|etats unis d amerique;usa;us;eu
gd|Grenade|Saint-Georges|
gt|Guatemala|Guatemala|
gy|Guyana|Georgetown|
ht|Haïti|Port-au-Prince|
hn|Honduras|Tegucigalpa|
jm|Jamaïque|Kingston|
mx|Mexique|Mexico|
ni|Nicaragua|Managua|
pa|Panama|Panama|
py|Paraguay|Asuncion|
pe|Pérou|Lima|
kn|Saint-Christophe-et-Niévès|Basseterre|saint kitts et nevis;saint christophe;saint kitts
lc|Sainte-Lucie|Castries|
vc|Saint-Vincent-et-les-Grenadines|Kingstown|saint vincent
sv|Salvador|San Salvador|el salvador
sr|Suriname|Paramaribo|surinam
tt|Trinité-et-Tobago|Port-d'Espagne|trinidad et tobago;trinite;trinidad
uy|Uruguay|Montevideo|
ve|Venezuela|Caracas|` },
  asie: { nom: "Asie", pays: `
af|Afghanistan|Kaboul|
sa|Arabie saoudite|Riyad|
am|Arménie|Erevan|
az|Azerbaïdjan|Bakou|
bh|Bahreïn|Manama|
bd|Bangladesh|Dacca|
bt|Bhoutan|Thimphou|
mm|Birmanie|Naypyidaw|myanmar
bn|Brunei|Bandar Seri Begawan|
kh|Cambodge|Phnom Penh|
cn|Chine|Pékin|
kp|Corée du Nord|Pyongyang|
kr|Corée du Sud|Séoul|
ae|Émirats arabes unis|Abou Dabi|emirats;eau;uae
ge|Géorgie|Tbilissi|
in|Inde|New Delhi|
id|Indonésie|Jakarta|
iq|Irak|Bagdad|
ir|Iran|Téhéran|
il|Israël|Jérusalem|
jp|Japon|Tokyo|
jo|Jordanie|Amman|
kz|Kazakhstan|Astana|
kg|Kirghizistan|Bichkek|kirghizstan;kirghizie
kw|Koweït|Koweït|kuwait
la|Laos|Vientiane|
lb|Liban|Beyrouth|
my|Malaisie|Kuala Lumpur|
mv|Maldives|Malé|
mn|Mongolie|Oulan-Bator|
np|Népal|Katmandou|
om|Oman|Mascate|
uz|Ouzbékistan|Tachkent|
pk|Pakistan|Islamabad|
ps|Palestine|Ramallah (siège administratif)|
ph|Philippines|Manille|
qa|Qatar|Doha|
sg|Singapour|Singapour|
lk|Sri Lanka|Sri Jayawardenapura Kotte|ceylan
sy|Syrie|Damas|
tj|Tadjikistan|Douchanbé|
tw|Taïwan|Taipei|
th|Thaïlande|Bangkok|
tl|Timor oriental|Dili|timor leste;timor;timor est
tm|Turkménistan|Achgabat|
tr|Turquie|Ankara|
vn|Viêt Nam|Hanoï|
ye|Yémen|Sanaa|` },
  europe: { nom: "Europe", pays: `
al|Albanie|Tirana|
de|Allemagne|Berlin|
ad|Andorre|Andorre-la-Vieille|
at|Autriche|Vienne|
be|Belgique|Bruxelles|
by|Biélorussie|Minsk|belarus
ba|Bosnie-Herzégovine|Sarajevo|bosnie
bg|Bulgarie|Sofia|
cy|Chypre|Nicosie|
hr|Croatie|Zagreb|
dk|Danemark|Copenhague|
es|Espagne|Madrid|
ee|Estonie|Tallinn|
fi|Finlande|Helsinki|
fr|France|Paris|
gr|Grèce|Athènes|
hu|Hongrie|Budapest|
ie|Irlande|Dublin|eire
is|Islande|Reykjavik|
it|Italie|Rome|
xk|Kosovo|Pristina|
lv|Lettonie|Riga|
li|Liechtenstein|Vaduz|
lt|Lituanie|Vilnius|
lu|Luxembourg|Luxembourg|
mk|Macédoine du Nord|Skopje|macedoine
mt|Malte|La Valette|
md|Moldavie|Chisinau|moldova
mc|Monaco|Monaco|
me|Monténégro|Podgorica|
no|Norvège|Oslo|
nl|Pays-Bas|Amsterdam|hollande
pl|Pologne|Varsovie|
pt|Portugal|Lisbonne|
ro|Roumanie|Bucarest|
gb|Royaume-Uni|Londres|grande bretagne;uk
ru|Russie|Moscou|
sm|Saint-Marin|Saint-Marin|san marino
rs|Serbie|Belgrade|
sk|Slovaquie|Bratislava|
si|Slovénie|Ljubljana|
se|Suède|Stockholm|
ch|Suisse|Berne|
cz|Tchéquie|Prague|republique tcheque
ua|Ukraine|Kiev|
va|Vatican|Cité du Vatican|saint siege` },
  oceanie: { nom: "Océanie", pays: `
au|Australie|Canberra|
fj|Fidji|Suva|
ki|Kiribati|Tarawa-Sud|
mh|Îles Marshall|Majuro|
fm|Micronésie|Palikir|etats federes de micronesie
nr|Nauru|Yaren|
nz|Nouvelle-Zélande|Wellington|
pw|Palaos|Ngerulmud|palau
pg|Papouasie-Nouvelle-Guinée|Port Moresby|papouasie
sb|Îles Salomon|Honiara|
ws|Samoa|Apia|
to|Tonga|Nuku'alofa|
tv|Tuvalu|Funafuti|
vu|Vanuatu|Port-Vila|` },
};

const PAYS = {};
for (const [cle, c] of Object.entries(CONTINENTS)) {
  c.codes = c.pays.trim().split("\n").map((ligne) => {
    const [code, nom, capitale, alias] = ligne.split("|");
    PAYS[code] = { code, nom, capitale, continent: cle, alias: alias ? alias.split(";") : [] };
    return code;
  });
  c.codes.sort((a, b) => PAYS[a].nom.localeCompare(PAYS[b].nom, "fr"));
}
const TOUS = Object.keys(PAYS);

// Drapeaux qui se ressemblent : utilisés par le quiz « Difficiles » et les fiches.
const SOSIES = [
  "td ro", "ad md", "id mc pl", "ie ci", "it mx", "nl lu", "py hr", "au nz", "fj tv",
  "si sk rs", "no is", "co ec ve", "sn ml gn cm", "hn ni sv", "ar gt",
  "qa bh", "jo ps sd", "ae kw", "eg iq ye", "be de", "hu bg", "ir tj",
  "us lr my", "bo gh et", "lv at", "pe ca", "jp bd pw", "tr tn",
  "th cr", "mh nr", "cg tz", "cz ph", "za vu", "bj gw", "lt mm", "in ne",
  "dk ch", "se ua", "fi gr", "gb is", "kn tt", "cn vn", "kg mk",
].map((g) => g.split(" "));

// Drapeaux réputés difficiles, sans sosie évident.
const DIFFICILES = ("km sc sb tl dm vc gd ki fm st gq ls sz bi mw bf tg er dj tm mr ga sl " +
  "ag bb lc sr gy bn bt lk mv uz kz az am by ba me li sm ws to pg zm mz zw na bw").split(" ");
