// Simuliert Runden: node tools/balance.js
module.paths.push(__dirname);require('../js/daten.js');require('../js/regeln.js');
for(const p of PAARE)if(!Z[p.a]||!Z[p.b])throw Error('Paar '+JSON.stringify(p));
for(const z of ZUTATEN){if(z.g.length!==6||z.farbe.length!==2||!z.roh)throw Error(z.id);for(const t of z.tech)if(!TECHNIKEN[t])throw Error(z.id+t)}
for(const rang of[1,4,10])for(const k of[.15,.35,.55,.75,.95]){let S=[],N=[],G=[[],[],[],[]],R=0,z10=0,m=0;for(let i=0;i<250;i++){const ru=rundeAus('s'+i,{rang});m=Math.min(m||99,ru.markt.length);const a=werte(kocheBot(GEGNER[i%9],ru,k,'b'+i),ru);S.push(a.summe);a.g4.forEach((x,q)=>G[q].push(x));R+=a.regel===false;z10+=a.noten.filter(x=>x===10).length;kommentare(a,ru,0,'x')}
S.sort((a,b)=>a-b);const d=a=>(a.reduce((x,y)=>x+y,0)/a.length).toFixed(2);console.log('Rang',rang,'Können',k,'Summe',d(S),'p10',S[25],'p90',S[225],'max',S[249],'g/h/t/o',G.map(d).join(' '),'Regel verfehlt',R,'Zehner',z10,'Markt',m)}
const tc={};for(let i=0;i<3000;i++){const r=rundeAus('t'+i);tc[r.thema.id]=(tc[r.thema.id]||0)+1}console.log(Object.keys(tc).length,'Themen');
for(const t of THEMEN){const n=ZUTATEN.filter(z=>z.rang<=1&&z.tags.some(x=>t.tags.includes(x))).length;if(n<6)console.log('wenig Startzutaten:',t.name,n)}
