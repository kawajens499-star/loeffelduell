/* Langzeitmotivation: Level, Talente, Reise mit Sternen, tägliche Aufträge. Nur Regeln, keine Oberfläche. */
const Karriere=(()=>{
/* Level: Schwelle in XP. Die erste Runde bringt fast immer gleich Level 2. */
const ab=n=>15*(n-1)*(n+4),level=xp=>{let n=1;while(ab(n+1)<=xp)n++;return n},stand=xp=>{const n=level(xp);return{n,von:ab(n),bis:ab(n+1),teil:(xp-ab(n))/(ab(n+1)-ab(n))}};
/* Talente: ein Punkt je Level. Gelten gegen Computer, nicht bei Tageslöffel, Live und Gruppe. */
const TALENTE=[
 {id:'zeit',name:'Flinke Hände',ik:'uhr',max:5,txt:n=>`${n*3} Sekunden mehr Kochzeit`},
 {id:'ruhe',name:'Ruhige Hand',ik:'herd',max:5,txt:n=>`Grüne Bereiche am Herd ${n*5} % breiter`},
 {id:'markt',name:'Stammkunde',ik:'korb',max:4,txt:n=>`${n} ${n===1?'Zutat':'Zutaten'} mehr auf dem Markt`},
 {id:'anr',name:'Feine Pinzette',ik:'loeffel',max:5,txt:n=>`${n*4} Sekunden mehr zum Anrichten`},
 {id:'geld',name:'Trinkgeld',ik:'stern',max:5,txt:n=>`${n*10} % mehr Münzen`},
 {id:'wissen',name:'Wissensdurst',ik:'buch',max:5,txt:n=>`${n*8} % mehr XP`}
];
const punkte=P=>level(P.xp)-1-Object.values(P.tal||{}).reduce((a,b)=>a+b,0);
/* Reise: jedes Thema ist eine Station. Leichte zuerst, jede fünfte ist ein Duell gegen einen Chef. */
const brauch=t=>{for(let g=1;g<=10;g++)if(ZUTATEN.filter(z=>z.rang<=g&&z.tags.some(x=>t.tags.includes(x))).length>=7)return g;return 10};
const STATIONEN=THEMEN.map((t,i)=>({t,g:brauch(t),i})).sort((a,b)=>a.g-b.g||a.i-b.i).map((s,i)=>({id:s.t.id,thema:s.t,rang:s.g,nr:i+1,chef:(i+1)%5===0?GEGNER[Math.floor(i/5)*2%GEGNER.length]:null,kraft:Math.min(.86,.2+i*.024)}));
const MARKEN=[13,19,24.5];
const sterneFuer=(s,summe,platz)=>s.chef&&platz>1?0:MARKEN.filter(m=>summe>=m).length;
const sterne=P=>Object.values(P.reise||{}).reduce((a,b)=>a+b,0),offen=(P,i)=>i===0||(P.reise||{})[STATIONEN[i-1].id]>0;
/* Aufträge: täglich drei. z = Zuwachs nach einer Runde. */
const AUFTRAEGE=[
 {id:'drei',txt:'Koche 3 Löffel',n:3,z:()=>1},{id:'sieg',txt:'Gewinne eine Runde',n:1,z:c=>+(c.w.platz===1&&c.zahl>1)},{id:'acht',txt:'Hol 3-mal mindestens 8 Punkte',n:3,z:c=>c.a.noten.filter(x=>x>=8).length},
 {id:'hand',txt:'Schaffe 6 perfekte Handgriffe',n:6,z:c=>c.o.perfekt||0},{id:'paar',txt:'Koche 2 klassische Paare',n:2,z:c=>c.a.paare.length},{id:'gruen',txt:'Koche ohne Fleisch und Fisch',n:1,z:c=>+(c.a.k.length>2&&!c.a.k.some(k=>['fleisch','meer'].some(t=>k.z.tags.includes(t))))},
 {id:'vorgabe',txt:'Erfülle 2 Vorgaben',n:2,z:c=>+(c.a.extra>0)},{id:'fuenf',txt:'Richte 5 Zutaten auf einem Löffel an',n:1,z:c=>+(c.a.k.length>=5)},{id:'scharf',txt:'Koche etwas richtig Scharfes',n:1,z:c=>+(c.a.v&&c.a.v[5]>=3)},
 {id:'suess',txt:'Koche etwas richtig Süßes',n:1,z:c=>+(c.a.v&&c.a.v[0]>=4)},{id:'zwanzig',txt:'Hol 20 Punkte mit einem Löffel',n:1,z:c=>+(c.a.summe>=20)},{id:'schoen',txt:'Schaffe 85 bei der Optik',n:1,z:c=>+(c.a.optik>=.85)},{id:'technik',txt:'Nutze 4 Techniken auf einem Löffel',n:1,z:c=>+(new Set(c.a.k.map(k=>k.t)).size>=4)}
];
const LOHN={xp:30,m:25,truhe:80};
const heute=(P,tag)=>{if(!P.auf||P.auf.tag!==tag)P.auf={tag,L:zufall(tag+'|auf|'+P.look).misch(AUFTRAEGE).slice(0,3).map(a=>[a.id,0]),truhe:0};return P.auf.L.map(([id,n])=>({...AUFTRAEGE.find(a=>a.id===id),ist:n}))};
/** Runde verbuchen → {L:[Auftrag mit vor/ist/fertig],xp,m,truhe} */
function buche(P,tag,c){heute(P,tag);let xp=0,m=0,truhe=0;const L=P.auf.L.map(e=>{const a=AUFTRAEGE.find(x=>x.id===e[0]),vor=e[1];if(vor<a.n)e[1]=Math.min(a.n,vor+a.z(c));const neu=vor<a.n&&e[1]>=a.n;if(neu){xp+=LOHN.xp;m+=LOHN.m}return{...a,vor,ist:e[1],neu}});if(!P.auf.truhe&&L.every(a=>a.ist>=a.n)){P.auf.truhe=1;truhe=LOHN.truhe;m+=truhe}return{L,xp,m,truhe}}
return{ab,level,stand,TALENTE,punkte,STATIONEN,MARKEN,sterneFuer,sterne,offen,AUFTRAEGE,LOHN,heute,buche}})();
if(typeof module!=='undefined')Object.assign(globalThis,{Karriere});
