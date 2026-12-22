/* Spieldaten: Zutaten, Techniken, Themen, Jury, Gegner. Keine Logik, kein DOM. */
const ACHSEN=['Süß','Salzig','Sauer','Bitter','Umami','Scharf'];
const AX={suess:0,salzig:1,sauer:2,bitter:3,umami:4,scharf:5};

/* id | Bild | Name | Wortstamm | Geschmack süß,salz,sauer,bitter,umami,scharf | Fett | Merkmale | Techniken | Farbe innen, außen | Form | ab Rang | rohe Textur */
const ZUTATEN=`
tomate|1f345|Tomate|Tomaten|2,0,2,0,3,0|0|mediterran sommer rot gemuese garten|rbkpegsh|e2402c,c72a1e|spalte|1|saftig
aubergine|1f346|Aubergine|Auberginen|1,0,0,2,2,0|1|mediterran orient gemuese dunkel|bkpfch|d9c08a,4b2a63|scheibe|1|zart
avocado|1f951|Avocado|Avocado|1,0,0,0,1,0|3|mexiko fruehstueck gruen gemuese trend|rpsbh|c3d46a,5f8a35|spalte|1|zart
brokkoli|1f966|Brokkoli|Brokkoli|1,0,0,2,1,0|0|gruen gemuese garten asien|bkpfch|4f9a48,2f7a3c|roeschen|1|knackig
karotte|1f955|Karotte|Karotten|3,0,0,0,0,0|0|gemuese orange garten rustikal herbst|rbkpfecgs|f28a2b,e06d17|scheibe|1|knackig
mais|1f33d|Mais|Mais|3,0,0,0,1,0|0|gelb mexiko sommer street gemuese|bkpfcs|f8cf3a,eab020|korn|1|knackig
chili|1f336-fe0f|Chili|Chili|0,0,0,0,0,5|0|scharf rot mexiko asien street|rfceg|df2a22,b5151a|ring|1|knackig
gurke|1f952|Gurke|Gurken|1,0,1,0,0,0|0|gruen frisch sommer gemuese garten nordisch|resg|bfdc8c,3f8a3f|scheibe|1|knackig
knoblauch|1f9c4|Knoblauch|Knoblauch|1,0,0,0,2,2|0|mediterran asien wuerze|bpfcs|f6ecd2,e8d9b4|scheibe|1|knackig
zwiebel|1f9c5|Zwiebel|Zwiebel|2,0,1,0,1,1|0|rustikal gemuese street herbst|rbkpfecg|f3e3cf,c98b4a|ring|1|knackig
nuss|1f95c|Erdnuss|Erdnuss|1,1,0,0,2,0|3|asien street kino nuss|bpcs|e0b376,b9824a|nuss|1|knusprig
kartoffel|1f954|Kartoffel|Kartoffel|1,0,0,0,1,0|0|rustikal heimat winter gemuese alm|bkpfcs|f3d98b,c79a55|wuerfel|1|zart
erbse|1fadb|Erbse|Erbsen|2,0,0,0,1,0|0|gruen gemuese garten fruehling heimat|rkpfcs|8cc63f,5da02c|kugeln|1|knackig
zitrone|1f34b|Zitrone|Zitronen|1,0,5,1,0,0|0|sauer gelb mediterran frisch sommer frucht|regshc|ffe14a,f5c81e|scheibe|1|saftig
apfel|1f34f|Apfel|Apfel|3,0,2,0,0,0|0|frucht herbst heimat gruen alm|rbkpfecgsh|f4ecc0,8fc642|spalte|1|knackig
erdbeere|1f353|Erdbeere|Erdbeer|4,0,2,0,0,0|0|frucht suess rot sommer romantik kinder|rpgesh|ef3340,d01c33|spalte|1|saftig
blau|1fad0|Heidelbeere|Heidelbeer|3,0,2,0,0,0|0|frucht suess wald dunkel fruehstueck alm nordisch|rpgeskc|5b4a9c,37307a|kugeln|1|saftig
garnele|1f990|Garnele|Garnelen|1,2,0,0,3,0|0|meer asien luxus haupt street|rbkfh|ff9d76,f0683f|garnele|1|zart
fisch|1f41f|Kabeljau|Kabeljau|0,2,0,0,3,0|1|meer haupt nordisch heimat|rbkfhe|fdf6ea,e9dcc6|filet|1|zart
keule|1f357|Hähnchen|Hähnchen|0,1,0,0,3,0|1|fleisch haupt heimat street kinder|bkfh|f1cfa0,c07a35|filet|1|zart
speck|1f953|Speck|Speck|0,4,0,0,4,0|3|fleisch rustikal heimat fruehstueck alm|bfch|d9553f,f3c9b0|streifen|1|zart
kaese|1f9c0|Bergkäse|Käse|0,3,0,0,4,0|3|kaese rustikal alm gelb fruehstueck|rpcfshk|ffd45c,f0b429|wuerfel|1|zart
ei|1f95a|Ei|Eigelb|0,1,0,0,3,0|2|fruehstueck gelb heimat kater|bkspe|ffb52e,ffb52e|eigelb|1|cremig
brot|1f35e|Sauerteig|Brot|1,1,1,0,1,0|0|rustikal heimat fruehstueck kater street|bcfs|c98f4e,8a5527|wuerfel|1|knusprig
kraut|1f33f|Basilikum|Basilikum|1,0,0,1,0,0|0|kraut mediterran gruen frisch garten sommer|rpfgs|3f9e3c,2c7a2f|blatt|1|frisch
honig|1f36f|Honig|Honig|5,0,0,0,0,0|0|suess gelb fruehstueck weihnacht alm|gcs|f5a81c,e08a10|tropfen|1|cremig
schoko|1f36b|Schokolade|Schoko|3,0,0,4,1,0|3|suess dunkel weihnacht romantik kinder luxus|rgcsp|5b3423,3d2015|splitter|1|knackig
butter|1f9c8|Butter|Nussbutter|1,1,0,0,1,0|4|rustikal heimat gelb fruehstueck|gsc|f8d35c,efc040|tropfen|1|cremig
pilz|1f344|Waldpilz|Pilz|0,0,0,1,4,0|0|wald herbst rustikal dunkel gemuese|rbkpfecs|d9b48a,94643c|pilz|2|zart
ingwer|1fada|Ingwer|Ingwer|1,0,1,0,0,3|0|asien scharf wuerze frisch weihnacht|regscf|f2d68c,d9a857|scheibe|2|knackig
melone|1f349|Wassermelone|Melonen|4,0,1,0,0,0|0|frucht sommer rot frisch party suess|rbegsh|f2485a,e0354a|wuerfel|2|saftig
brezel|1f968|Laugenbrezel|Brezel|1,4,0,1,1,0|0|rustikal heimat street party kino|cbfs|b96a2c,7d3f17|splitter|2|knusprig
suess|1f360|Süßkartoffel|Süßkartoffel|4,0,0,0,1,0|0|orange gemuese herbst mexiko street|bkpfcs|f58233,d8611d|wuerfel|2|zart
paprika|1fad1|Grüne Paprika|Paprika|2,0,1,1,0,0|0|gruen gemuese sommer mexiko mediterran|rbkpfeg|79b63c,4f8f2b|streifen|2|knackig
olive|1fad2|Olive|Oliven|0,4,1,3,2,0|2|mediterran gruen party|rpfcgs|8aa03c,68802a|ring|3|saftig
steak|1f969|Rinderfilet|Rinder|0,1,0,0,5,0|2|fleisch haupt luxus rot feuer|rbkhf|b5403a,6b3524|filet|3|zart
mango|1f96d|Mango|Mango|4,0,2,0,0,0|0|frucht tropen orange asien suess|rbpgesh|ffb02e,f59313|wuerfel|3|saftig
kokos|1f965|Kokosnuss|Kokos|2,0,0,0,0,0|4|tropen asien weiss suess|rpgcsf|fffaf0,e9e0d0|splitter|3|knackig
bohne|1fad8|Kidneybohne|Bohnen|1,0,0,0,2,0|0|mexiko rustikal rot gemuese|kpfcb|8e2f35,6d2027|kugeln|4|zart
kirsche|1f352|Kirsche|Kirsch|3,0,3,0,0,0|0|frucht rot romantik suess wald weihnacht|rgepksh|c2163a,8f0f2c|kugeln|4|saftig
kastanie|1f330|Marone|Maronen|3,0,0,0,1,0|1|wald herbst weihnacht nuss winter|bkpcsf|e6c288,8d5a34|nuss|4|zart
salat|1f96c|Grünkohl|Grünkohl|0,0,0,3,1,0|0|gruen gemuese winter heimat nordisch|rbkpfc|4f8f3a,336b2a|blatt|5|knackig
auster|1f9aa|Auster|Austern|1,4,0,0,4,0|0|meer luxus romantik|rfsgh|e9e3d6,b7b0a2|filet|5|saftig
ananas|1f34d|Ananas|Ananas|4,0,3,0,0,0|0|frucht tropen gelb suess party|rbgpesch|ffd84d,f0b92c|wuerfel|5|saftig
reis|1f35a|Reis|Reis|1,0,0,0,0,0|0|asien weiss|kcfbs|fffdf6,efe8d8|korn|6|zart
squid|1f991|Tintenfisch|Tinten|1,3,0,0,3,0|0|meer mediterran haupt asien|rbkfhg|fbeef0,e7c5d0|ring|6|zart
birne|1f350|Birne|Birnen|4,0,1,0,0,0|0|frucht herbst suess alm|rbkpegsh|f3efc6,c2c94a|spalte|6|saftig
krabbe|1f980|Krabbe|Krabben|2,2,0,0,4,0|0|meer luxus haupt nordisch rot|rbkfpsh|ff7a5c,e94f3a|filet|7|zart
kaffee|2615|Espresso|Espresso|0,0,1,5,1,0|0|dunkel fruehstueck kater italien|gscp|4a2c1d,2f1a10|tropfen|7|cremig
traube|1f347|Traube|Trauben|4,0,2,0,0,0|0|frucht herbst dunkel suess alm|rgekhs|7c4fa6,54307c|kugeln|7|saftig
feige|1f351|Pfirsich|Pfirsich|4,0,2,0,0,0|0|frucht sommer orange suess romantik|rbkpegsh|ffb469,f58a5c|spalte|8|saftig
hummer|1f99e|Hummer|Hummer|2,2,0,0,5,0|1|meer luxus haupt rot romantik|rbkfsh|ff6b4a,d93a26|garnele|9|zart
kiwi|1f95d|Kiwi|Kiwi|3,0,4,0,0,0|0|frucht gruen tropen sauer frisch|rgepsc|a4cf3f,7ba52c|scheibe|9|saftig
sake|1f376|Sake-Miso|Miso|1,4,0,0,5,0|0|asien luxus wuerze|gsc|c98a3e,9c6324|tropfen|10|cremig
`.trim().split('\n').map((z,i)=>{const [id,bild,name,stamm,g,fett,tags,tech,farbe,form,rang,roh]=z.split('|');return{i,id,bild:'img/z/'+id+'.webp',name,stamm,g:g.split(',').map(Number),fett:+fett,tags:tags.split(' '),tech:[...tech],farbe:farbe.split(',').map(c=>'#'+c),form,rang:+rang,roh}});
const Z=Object.fromEntries(ZUTATEN.map(z=>[z.id,z]));

/* Techniken: Schritte, Ergebnisform, Textur, Geschmacksänderung */
const TECHNIKEN={
 r:{name:'Roh',kurz:'roh',txt:'Purer Geschmack, schnell fertig',schritte:['schneiden'],form:'stueck',tex:null,f:1,plus:[0,0,0,0,0,0],fett:0,titel:z=>z.name+' roh'},
 b:{name:'Braten',kurz:'gebraten',txt:'Röstaromen, mehr Umami',schritte:['schneiden','braten'],form:'stueck',tex:'zart',f:1,plus:[.2,.4,0,.3,1.2,0],fett:.6,titel:z=>z.name+' gebraten'},
 k:{name:'Garen',kurz:'gegart',txt:'Mild und zart',schritte:['schneiden','kochen'],form:'stueck',tex:'zart',f:.95,plus:[.6,.2,0,-.5,.3,0],fett:0,titel:z=>z.name+' gegart'},
 h:{name:'Flämmen',kurz:'geflämmt',txt:'Rauch und feine Bitterkeit',schritte:['schneiden','flaemmen'],form:'stueck',tex:'zart',f:1,plus:[.4,0,0,1,.8,0],fett:0,titel:z=>z.name+' geflämmt'},
 p:{name:'Püree',kurz:'als Püree',txt:'Seidige Basis zum Aufstreichen',schritte:['kochen','mixen'],form:'nocke',tex:'cremig',f:.9,plus:[.3,.2,0,-.3,.1,0],fett:.8,titel:z=>z.stamm+'püree'},
 g:{name:'Gel',kurz:'als Gel',txt:'Intensive Tupfen, etwas süßer',schritte:['kochen','ruehren'],form:'tropfen',tex:'saftig',f:1.15,plus:[.8,0,0,0,0,0],fett:0,titel:z=>z.stamm+'gel'},
 s:{name:'Schaum',kurz:'als Schaum',txt:'Luftig, dezenter Geschmack',schritte:['mixen','ruehren'],form:'schaum',tex:'luftig',f:.7,plus:[0,.2,0,0,0,0],fett:.6,titel:z=>z.stamm+'schaum'},
 f:{name:'Frittieren',kurz:'frittiert',txt:'Knusprig, salzig, fettig',schritte:['schneiden','fritteuse'],form:'chips',tex:'knusprig',f:.9,plus:[.2,1,0,.2,.4,0],fett:1.3,titel:z=>z.stamm+'chips'},
 c:{name:'Crunch',kurz:'als Crunch',txt:'Aus dem Ofen, grob zerstoßen',schritte:['ofen','moersern'],form:'crunch',tex:'knusprig',f:.8,plus:[.2,.5,0,.5,.3,0],fett:.2,titel:z=>z.stamm+'crunch'},
 e:{name:'Einlegen',kurz:'eingelegt',txt:'Bringt Säure ins Spiel',schritte:['schneiden','einlegen'],form:'pickel',tex:'knackig',f:.85,plus:[.6,.5,2.6,0,0,0],fett:-.3,titel:z=>z.name+' eingelegt'}
};
const TK=Object.keys(TECHNIKEN);
for(const z of ZUTATEN)z.tech.sort((a,b)=>TK.indexOf(a)-TK.indexOf(b));
const SCHRITTE={
 schneiden:{name:'Schneiden',aktiv:1},zupfen:{name:'Zupfen',aktiv:1},mixen:{name:'Mixen',aktiv:1},ruehren:{name:'Aufschlagen',aktiv:1},moersern:{name:'Mörsern',aktiv:1},flaemmen:{name:'Flämmen',aktiv:1},abschmecken:{name:'Würzen',aktiv:1},
 /* passiv: ideale Zeit (s), Breite der perfekten Zone (s), Spielraum bis verbrannt */
 braten:{name:'Braten',t:5.5,zone:2.4,rand:3.2,wenden:1,platz:1},kochen:{name:'Garen',t:9,zone:4,rand:5,platz:1},fritteuse:{name:'Frittieren',t:6,zone:2,rand:2.8,platz:1},ofen:{name:'Backen',t:11,zone:3.4,rand:4.5,platz:1},einlegen:{name:'Einlegen',t:10,zone:99,rand:99}
};

/* Klassische Paarungen fürs Rezeptbuch */
const PAARE=`tomate kraut Caprese-Gefühl|tomate olive Riviera|tomate knoblauch Pizzeria|tomate aubergine Parmigiana|speck ei Hotelfrühstück|speck kartoffel Bratkartoffel-Glück|speck erbse Landpartie|kaese birne Käsebrett deluxe|kaese apfel Almabtrieb|kaese honig Hüttenzauber|kaese brot Brotzeit|kaese traube Weinprobe|fisch zitrone Hafenkante|fisch gurke Nordlicht|fisch kartoffel Fish and Chips|garnele knoblauch Tapasbar|garnele mango Phuket|garnele chili Garküche|garnele avocado Cocktailstunde|garnele zitrone Strandlokal|keule nuss Satay-Spieß|keule zitrone Taverne|keule mais Grillfest|steak pilz Jagdhaus|steak zwiebel Rostbraten|steak brokkoli Wokfeuer|schoko chili Aztekengold|schoko kirsche Schwarzwald|schoko erdbeere Rosenabend|schoko kaffee Mokka|schoko birne Belle Hélène|schoko nuss Schokoriegel|erdbeere kraut Sommernacht|kokos ananas Piña Colada|kokos mango Lagune|kokos reis Milchreis-Insel|karotte ingwer Wintersuppe|suess ingwer Goldene Stunde|mais chili Elote|mais butter Kinosaal|avocado ei Brunchklub|avocado chili Guacamole|melone olive Ägäis|pilz ei Waldfrühstück|pilz butter Pfifferlingspfanne|pilz kastanie Laubteppich|apfel zwiebel Himmel un Ääd|apfel honig Bratapfel|brezel butter Oktobermorgen|salat speck Grünkohlfahrt|bohne chili Chili-Topf|bohne mais Cantina|auster zitrone Champagnerlaune|hummer butter Maine|krabbe ei Büsumer Frühstück|blau honig Skyr-Morgen|sake steak Omakase|sake aubergine Nasu Dengaku|gurke ingwer Sushi-Theke|honig nuss Baklava|squid knoblauch Calamari|squid zitrone Sizilien|kiwi kokos Südsee|feige kraut Provence|kartoffel butter Omas Stampf|kaffee honig Barista`.split('|').map((p,i)=>{const [a,b,...n]=p.split(' ');return{i,a,b,name:n.join(' ')}});
const ZOFF=[['schoko','fisch'],['schoko','knoblauch'],['schoko','olive'],['schoko','zwiebel'],['schoko','krabbe'],['erdbeere','fisch'],['erdbeere','knoblauch'],['kaffee','fisch'],['kaffee','garnele'],['auster','schoko'],['auster','honig'],['kiwi','kaese'],['kiwi','ei'],['blau','fisch'],['blau','zwiebel'],['kokos','speck'],['melone','speck_'],['banane','x'],['kirsche','fisch'],['kirsche','garnele'],['brezel','kiwi'],['auster','kaffee'],['schoko','salat'],['erdbeere','salat_'],['ananas','pilz'],['schoko','squid'],['erdbeere','zwiebel']];

/* Themen: gesuchte Merkmale, optional Geschmacksziel */
const THEMEN=[
 {id:'mittelmeer',name:'Urlaub am Mittelmeer',txt:'Sonne auf der Haut, Salz in der Luft.',tags:['mediterran','meer','sommer'],f:'#1f7fb0'},
 {id:'asien',name:'Garküche in Bangkok',txt:'Laut, heiß, süß, sauer, scharf.',tags:['asien','street','scharf'],ziel:'scharf',f:'#c43a2b'},
 {id:'oma',name:'Sonntag bei Oma',txt:'Es wird gegessen, bis nichts mehr da ist.',tags:['heimat','rustikal'],f:'#9a6b3c'},
 {id:'wald',name:'Spaziergang im Herbstwald',txt:'Laub, Moos und ein bisschen Nebel.',tags:['wald','herbst','nuss'],ziel:'umami',f:'#7a5a2c'},
 {id:'nordsee',name:'Steife Brise',txt:'Nordseeküste, Windstärke acht.',tags:['meer','nordisch'],ziel:'salzig',f:'#3b6f86'},
 {id:'rot',name:'Alles auf Rot',txt:'Eine Farbe, volle Wirkung.',tags:['rot'],f:'#c92a2a'},
 {id:'gruen',name:'Grüner wird’s nicht',txt:'Der Garten zieht auf den Löffel.',tags:['gruen'],f:'#4f8f2b'},
 {id:'kino',name:'Kinoabend',txt:'Licht aus, Film ab, Finger klebrig.',tags:['kino','street','party','suess'],ziel:'salzig',f:'#8a2340'},
 {id:'date',name:'Das erste Date',txt:'Verführe die Jury mit einem Bissen.',tags:['romantik','luxus'],f:'#b8324f'},
 {id:'markt',name:'Fischmarkt, fünf Uhr früh',txt:'Frischer kommt’s nicht mehr.',tags:['meer','frisch'],ziel:'umami',f:'#2e7f8c'},
 {id:'feuer',name:'Feuer frei',txt:'Es darf brennen. Nur nicht anbrennen.',tags:['scharf','feuer','fleisch','mexiko'],ziel:'scharf',f:'#d6451b'},
 {id:'suesssalz',name:'Süß küsst salzig',txt:'Zwei Gegensätze, ein Löffel.',tags:['suess','frucht','kaese','kino'],ziel:'suess',ziel2:'salzig',f:'#c9772b'},
 {id:'bett',name:'Frühstück im Bett',txt:'Krümel sind heute erlaubt.',tags:['fruehstueck'],f:'#d99a2b'},
 {id:'weihnacht',name:'Weihnachtsmarkt',txt:'Kalte Hände, warme Seele.',tags:['weihnacht','winter','nuss','suess'],ziel:'suess',f:'#a02a2a'},
 {id:'tropen',name:'Gestrandet auf der Insel',txt:'Palmen, Kokosnüsse, kein Empfang.',tags:['tropen','frucht','meer'],f:'#1c9a86'},
 {id:'sauer',name:'Sauer macht lustig',txt:'Die Jury will das Gesicht verziehen.',tags:['sauer','frucht','frisch'],ziel:'sauer',f:'#a8a81c'},
 {id:'umami',name:'Umami-Bombe',txt:'Der fünfte Geschmack bekommt die Hauptrolle.',tags:['asien','kaese','fleisch','wald'],ziel:'umami',f:'#6e4a2a'},
 {id:'dessert',name:'Nachtisch, aber anders',txt:'Süß ist Pflicht, langweilig ist verboten.',tags:['suess','frucht'],ziel:'suess',f:'#b74a78'},
 {id:'kater',name:'Der Morgen danach',txt:'Rette die Jury nach einer langen Nacht.',tags:['kater','fruehstueck','street'],ziel:'salzig',f:'#6d6a5a'},
 {id:'garten',name:'Omas Schrebergarten',txt:'Eben noch im Beet, jetzt auf dem Löffel.',tags:['garten','gemuese','gruen'],f:'#5f8f35'},
 {id:'mexiko',name:'Fiesta Mexicana',txt:'Mariachi im Mund.',tags:['mexiko','scharf','party'],ziel:'scharf',f:'#cf5a1d'},
 {id:'alm',name:'Almhütte',txt:'1.800 Meter über Kalorientabelle.',tags:['alm','rustikal','kaese'],f:'#6f8a4a'},
 {id:'kinder',name:'Kindergeburtstag',txt:'Sei wieder acht Jahre alt.',tags:['kinder','suess','party','kino'],ziel:'suess',f:'#d9558a'},
 {id:'luxus',name:'Geld spielt keine Rolle',txt:'Der teuerste Löffel des Abends.',tags:['luxus'],ziel:'umami',f:'#8a6d2a'},
 {id:'nacht',name:'Schwarze Stunde',txt:'Dunkel, tief, geheimnisvoll.',tags:['dunkel'],ziel:'bitter',f:'#3a3350'},
 {id:'sommer',name:'33 Grad im Schatten',txt:'Eine Abkühlung, bitte.',tags:['sommer','frisch','frucht'],ziel:'sauer',f:'#e07b2a'},
 {id:'gelb',name:'Gelbe Welle',txt:'Sonnenschein zum Löffeln.',tags:['gelb','orange'],f:'#dda51c'}
];
/* Sonderregeln: pruef(gericht) → erfüllt? */
const REGELN=[
 {id:'keine',name:'Freie Küche',txt:'Keine Sonderregel. Koch, was du willst.'},
 {id:'crunch',name:'Crunch-Pflicht',txt:'Mindestens zwei knusprige Komponenten.',p:g=>g.tex.knusprig>=2},
 {id:'purist',name:'Weniger ist mehr',txt:'Höchstens vier Komponenten.',p:g=>g.n<=4&&g.n>=3},
 {id:'fuelle',name:'Volles Programm',txt:'Mindestens fünf Komponenten auf den Löffel.',p:g=>g.n>=5},
 {id:'veggie',name:'Heute ohne Tier',txt:'Kein Fleisch, kein Fisch.',p:g=>!g.k.some(c=>['fleisch','meer'].some(t=>c.z.tags.includes(t)))},
 {id:'creme',name:'Cremig, bitte',txt:'Mindestens ein Püree und ein Schaum.',p:g=>g.tex.cremig>=1&&g.tex.luftig>=1},
 {id:'saeure',name:'Säurekick',txt:'Säure muss deutlich zu schmecken sein.',p:g=>g.v[2]>=3.2},
 {id:'schaerfe',name:'Schärfeprobe',txt:'Es muss spürbar brennen.',p:g=>g.v[5]>=1.9},
 {id:'klassik',name:'Klassiker gesucht',txt:'Mindestens eine klassische Paarung.',p:g=>g.paare.length>=1},
 {id:'vielfalt',name:'Technikschule',txt:'Mindestens vier verschiedene Techniken.',p:g=>new Set(g.k.map(c=>c.t)).size>=4},
 {id:'pflicht',name:'Pflichtzutat',txt:'',p:(g,s)=>g.k.some(c=>c.z.id===s.pflicht)},
 {id:'kurz',name:'Eilbestellung',txt:'20 Sekunden weniger Kochzeit, dafür zwei Punkte geschenkt.',p:()=>true,zeit:-20}
];
/* Jury: Gewichte Geschmack, Handwerk, Thema, Optik und Vorlieben */
const JURY=[
 {id:'rosalie',name:'Rosalie Brandt',rolle:'Die Strenge',w:[.3,.42,.13,.15],mag:'Präzises Handwerk',haut:'#f2c9a8',haar:'#6b2f1e',frisur:'dutt',brille:1,kleid:'#7a1f2b',lippe:'#b8262f',fn:g=>(g.hand>.86?.6:0)-(g.hand<.6?.8:0)},
 {id:'enzo',name:'Enzo Caruso',rolle:'Der Genießer',w:[.5,.18,.17,.15],mag:'Säure und klassische Paarungen',haut:'#e0a77c',haar:'#2a1c16',frisur:'locken',bart:'schnurr',kleid:'#1f5a43',fn:g=>Math.min(.7,g.paare.length*.35)+(g.v[2]>=2.5?.3:-.3)},
 {id:'mei',name:'Mei-Lin Zhao',rolle:'Die Analytikerin',w:[.55,.2,.1,.15],mag:'Umami und viele Texturen',haut:'#f0c8a0',haar:'#17161c',frisur:'bob',kleid:'#1d4e6b',lippe:'#c4474f',fn:g=>(g.v[4]>=4?.3:-.2)+(g.ntex>=4?.5:g.ntex<3?-.5:0)},
 {id:'bjoern',name:'Björn Haldor',rolle:'Der Purist',w:[.42,.26,.17,.15],mag:'Rohes, Frisches und wenig Schnickschnack',haut:'#f6d3ba',haar:'#d9a441',frisur:'lang',bart:'voll',kleid:'#39424e',fn:g=>(g.n<=4?.5:g.n>=6?-.5:0)+(g.k.some(c=>c.t==='r')?.3:-.3)},
 {id:'gerda',name:'Gerda Pohl',rolle:'Die Herzliche',w:[.5,.15,.25,.1],mag:'Butter, Röstaromen und Herzhaftes',haut:'#f3cdb2',haar:'#d8d4cf',frisur:'welle',brille:2,kleid:'#a8552a',lippe:'#c45b52',fn:g=>(g.fett>=3?.4:-.3)+(g.k.some(c=>c.t==='b')?.4:0)},
 {id:'vico',name:'Vico Stern',rolle:'Der Ästhet',w:[.3,.15,.15,.4],mag:'Farben, Höhe und Mut beim Anrichten',haut:'#9a6440',haar:'#1b1412',frisur:'flat',bart:'kinn',kleid:'#e0b02c',fn:g=>(g.optik>.82?.6:g.optik<.5?-.7:0)}
];
/* Computergegner */
const GEGNER=[
 {id:'kalle',name:'Kalle Kutter',txt:'Hafenkneipe, dritte Generation',mag:['meer','nordisch'],tech:'bfe',haut:'#eebb98',haar:'#c9c4bb',frisur:'kurz',bart:'voll',muetze:'strick',kleid:'#1f4a6b',sieg:'So schmeckt Sturmflut.',weg:'Dann eben wieder raus aufs Meer.'},
 {id:'pina',name:'Pina Pronto',txt:'Pizzeria am Eck, Herz in Neapel',mag:['mediterran','sommer'],tech:'rbg',haut:'#e3ad84',haar:'#3a1f17',frisur:'locken',kleid:'#c23b2a',lippe:'#c2252f',sieg:'Mamma mia, das war knapp!',weg:'Meine Nonna darf das nie erfahren.'},
 {id:'zoe',name:'Zoë Zisch',txt:'Foodtruck und Feuerzeug',mag:['scharf','street','mexiko','asien'],tech:'fhb',haut:'#8d5a3a',haar:'#d23a6b',frisur:'iro',kleid:'#2b2b31',lippe:'#d23a6b',sieg:'Zu heiß für euch!',weg:'Nächstes Mal mit doppelt Chili.'},
 {id:'prof',name:'Professor Espuma',txt:'Kocht mit Pipette und Laborbuch',mag:['luxus','frucht'],tech:'sge',haut:'#f4d5bf',haar:'#eeeae4',frisur:'wirr',brille:1,kleid:'#dfe9ea',sieg:'Die Hypothese ist bestätigt.',weg:'Ein interessantes Fehlergebnis.'},
 {id:'hilde',name:'Oma Hilde',txt:'Hat noch nie ein Rezept aufgeschrieben',mag:['heimat','rustikal','alm'],tech:'bkp',haut:'#f3ceb6',haar:'#cfcad6',frisur:'dutt',brille:2,kleid:'#7d5a9a',lippe:'#c96b6b',sieg:'Kind, iss doch noch was.',weg:'Hauptsache, alle sind satt.'},
 {id:'guenni',name:'Grill-Günni',txt:'Wendet auch Salat mit der Zange',mag:['fleisch','feuer','party'],tech:'bhc',haut:'#e8a682',haar:'#7a4a22',frisur:'kurz',bart:'schnurr',muetze:'kappe',kleid:'#2f3a2a',sieg:'Feuer. Fleisch. Fertig.',weg:'Lag bestimmt an der Kohle.'},
 {id:'bea',name:'Bea Beet',txt:'Redet mit ihrem Gemüse',mag:['garten','gemuese','gruen','kraut'],tech:'rep',haut:'#f0c4a0',haar:'#b5562a',frisur:'zopf',kleid:'#4f7d32',lippe:'#c5605a',sieg:'Danke, liebe Möhren!',weg:'Die Radieschen haben mich gewarnt.'},
 {id:'baron',name:'Baron von Schmalz',txt:'Lässt sonst kochen',mag:['luxus','romantik','kaese'],tech:'bgs',haut:'#f5d6c3',haar:'#2c2524',frisur:'scheitel',bart:'schnurr',brille:3,kleid:'#3b2440',sieg:'Man hat Geschmack oder man kauft ihn.',weg:'Mein Butler hört davon.'},
 {id:'suse',name:'Zucker-Suse',txt:'Dessert ist eine Hauptspeise',mag:['suess','frucht','kinder'],tech:'gsc',haut:'#c98a62',haar:'#40221a',frisur:'puffs',kleid:'#e0709a',lippe:'#d84a78',sieg:'Süßer Sieg!',weg:'Dafür gibt’s zu Hause Kuchen.'}
];
/* Vorteile im Turnier */
const JOKER=[
 {id:'platz',name:'Vierte Herdplatte',txt:'Ein Kochplatz mehr für den Rest der Show.'},
 {id:'ruhe',name:'Ruhige Hand',txt:'Perfekte Zonen auf dem Herd sind 35 % breiter.'},
 {id:'zeit',name:'Überstunden',txt:'15 Sekunden mehr Kochzeit in jeder Runde.'},
 {id:'markt',name:'Großeinkauf',txt:'Sechs Zutaten mehr auf jedem Markt.'},
 {id:'charme',name:'Charmeoffensive',txt:'Jede Runde ein Punkt extra vom strengsten Jurymitglied.'},
 {id:'messer',name:'Damaszenermesser',txt:'Beim Schneiden brauchst du nur drei Schnitte.'},
 {id:'zunge',name:'Goldene Zunge',txt:'Beim Abschmecken siehst du die Zielmarke.'},
 {id:'lehrling',name:'Lehrling',txt:'Der erste Schritt der ersten Komponente gelingt von allein perfekt.'}
];
const RAENGE=['Tellerwäscher','Küchenhilfe','Beikoch','Jungkoch','Postenchef','Saucier','Souschef','Küchenchef','Sternekoch','Löffellegende'];
const XP=[0,120,320,620,1050,1650,2450,3500,4900,7000];
/* Löffel zum Freischalten */
const LOEFFEL=[
 {id:'weiss',name:'Porzellan Weiß',preis:0,c:'#f4f3ee'},{id:'rand',name:'Weiß mit Goldrand',preis:200,c:'#f4f3ee',rand:'#c9962f'},{id:'seladon',name:'Seladon',preis:280,c:'#a9c6b4',verlauf:'#7fa894'},
 {id:'stein',name:'Steinzeug gesprenkelt',preis:350,c:'#e4d8c3',spr:'#6b4a30',matt:1,r:.5},{id:'kobalt',name:'Kobaltglasur',preis:450,c:'#12309a',verlauf:'#4f8fe0'},{id:'schwarz',name:'Schwarz matt',preis:550,c:'#17181b',matt:1,r:.6},
 {id:'ochsen',name:'Ochsenblut',preis:700,c:'#7c1210',verlauf:'#c2371c'},{id:'gold',name:'Goldener Löffel',preis:1500,c:'#e9b43a',m:1,r:.16},
 {id:'kirsch',name:'Kirschblüte',sterne:12,c:'#f4cfd8',verlauf:'#d9748e'},{id:'nacht',name:'Mitternacht',sterne:32,c:'#1a2160',verlauf:'#7a45b8',rand:'#c9962f'},{id:'platin',name:'Platin',sterne:60,c:'#d9e2ea',m:1,r:.1}
];
const ERFOLGE=[
 {id:'start',name:'Erster Löffel',txt:'Eine Runde zu Ende gekocht',g:20},{id:'sieg',name:'Oben auf',txt:'Eine Runde gewonnen',g:40},{id:'show',name:'Show gewonnen',txt:'Ein ganzes Turnier gewonnen',g:120},
 {id:'gold',name:'Goldstern',txt:'Zehn Punkte von einem Jurymitglied',g:60},{id:'gold3',name:'Dreifach vergoldet',txt:'Drei Zehner für einen Löffel',g:250},{id:'perfekt',name:'Handwerksmeister',txt:'95 % Handwerk in einer Runde',g:80},
 {id:'paar10',name:'Kenner',txt:'Zehn Klassiker entdeckt',g:80},{id:'paar30',name:'Lexikon',txt:'30 Klassiker entdeckt',g:250},{id:'sechs',name:'Alle Hände voll',txt:'Sechs Komponenten fertig bekommen',g:60},
 {id:'serie3',name:'Stammgast',txt:'Drei Tage in Folge gekocht',g:80},{id:'live',name:'Küchenduell',txt:'Eine Live-Runde gegen echte Leute',g:80},{id:'turm',name:'Turmbau',txt:'Besonders hoch angerichtet',g:50},
 {id:'themen10',name:'Weltreise',txt:'Zehn verschiedene Themen gekocht',g:100},{id:'veggie',name:'Gartenfreund',txt:'Ohne Fleisch und Fisch gewonnen',g:50}
];
if(typeof module!=='undefined')Object.assign(globalThis,{ACHSEN,AX,ZUTATEN,Z,TECHNIKEN,TK,SCHRITTE,PAARE,ZOFF,THEMEN,REGELN,JURY,GEGNER,JOKER,RAENGE,XP,LOEFFEL,ERFOLGE});
