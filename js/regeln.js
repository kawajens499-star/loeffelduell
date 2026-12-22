/* Regelwerk: Zufall, Markt, Bewertung, Computergegner, Jurykommentare. Kein DOM, auch in Node lauffähig. */
function hash(s){let h=2166136261;for(const c of String(s)){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0}
function zufall(seed){let a=hash(seed);const r=()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
 r.i=n=>Math.floor(r()*n);r.aus=a=>a[r.i(a.length)];r.misch=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=r.i(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};r.g=(m,s)=>m+s*Math.sqrt(-2*Math.log(r()+1e-9))*Math.cos(6.283*r());return r}
const klemm=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));

/** Eine Runde: Thema, Sonderregel, Jury, Markt. rang = Freischaltung, mehr = Zusatzzutaten */
function rundeAus(seed,{rang=99,mehr=0,jury=null,ohne=[],thema:festes=null}={}){
 const r=zufall(seed+'|runde');
  const pool=ZUTATEN.filter(z=>z.rang<=rang);
 let thema=r.aus(THEMEN.filter(t=>!ohne.includes(t.id)&&pool.filter(z=>z.tags.some(x=>t.tags.includes(x))).length>=5));
 if(festes)thema=THEMEN.find(t=>t.id===festes);
 const passt=z=>z.tags.some(t=>thema.tags.includes(t));
 const wahl=new Set(),nimm=(l,n)=>{for(const z of r.misch(l)){if(n<=0)break;if(!wahl.has(z.i)){wahl.add(z.i);n--}}};
 nimm(pool.filter(passt),9);nimm(pool.filter(z=>z.g[2]>=2),2);nimm(pool.filter(z=>z.tags.includes('haupt')),2);nimm(pool.filter(z=>z.fett>=2),1);if(thema.ziel)nimm(pool.filter(z=>z.g[AX[thema.ziel]]>=3),2);nimm(pool,18+mehr-wahl.size);
 const markt=r.misch([...wahl]);
 let regel=r()<.18?REGELN[0]:r.aus(REGELN.slice(1));
 if(regel.id==='schaerfe'&&markt.filter(i=>ZUTATEN[i].g[5]>=2).length<1)regel=REGELN[1];
 const pf=markt.filter(i=>passt(ZUTATEN[i]));const pflicht=regel.id==='pflicht'?ZUTATEN[r.aus(pf.length?pf:markt)].id:null;
 return{seed,thema,regel,regelTxt:pflicht?Z[pflicht].name+' muss auf den Löffel.':regel.txt,pflicht,markt,jury:jury||r.misch(JURY.map((_,i)=>i)).slice(0,3)}
}
function komponente(z,t){const k=TECHNIKEN[t];return{z,t,g:z.g.map((v,i)=>Math.max(0,v*k.f+k.plus[i]*(v>0||i===2&&t==='e'||[1,3,4].includes(i)||i===0&&(t==='e'||t==='g')?1:0))),fett:Math.max(0,z.fett*k.f+k.fett),tex:k.tex||(z.form==='blatt'?'frisch':z.roh),titel:k.titel(z)}}
const schritteVon=(z,t)=>TECHNIKEN[t].schritte.map(s=>s==='schneiden'&&(z.form==='blatt')?'zupfen':s);

/** Geschmacksanalyse. komps=[{z,t}] */
function analyse(komps,runde){
 const k=komps.map(c=>komponente(c.z,c.t)),n=k.length,w=n?1/Math.pow(n,.62):0;
 const v=[0,1,2,3,4,5].map(i=>k.reduce((s,c)=>s+c.g[i],0)*w),fett=k.reduce((s,c)=>s+c.fett,0)*w,tex={};
 for(const c of k)tex[c.tex]=(tex[c.tex]||0)+1;
 for(const t of['cremig','knusprig','zart','saftig','luftig','knackig','frisch'])tex[t]=tex[t]||0;
 const ntex=Object.values(tex).filter(Boolean).length,ids=new Set(komps.map(c=>c.z.id));
 const paare=PAARE.filter(p=>ids.has(p.a)&&ids.has(p.b)),zoff=ZOFF.filter(p=>ids.has(p[0])&&ids.has(p[1]));
 const da=v.filter(x=>x>=1.3).length,sum=v.reduce((a,b)=>a+b,0)||1,dom=Math.max(...v)/sum;
 const vielfalt=[0,.2,.5,.8,1,1,1][da]-(dom>.5?(dom-.5)*1.5:0);
 const textur=[0,.12,.5,.85,1,1,1,1][ntex];
 const harmonie=klemm(.42+[0,.3,.48,.58][Math.min(3,paare.length)]-zoff.length*.4);
 const balance=klemm(1-Math.max(0,fett-1.6-v[2]*.55)*.4-(v[5]>4?.25:0)-(v[3]>3.2?.25:0)-(v[1]>4.5?.2:0));
 let g=n?.28*vielfalt+.24*textur+.3*harmonie+.18*balance:0;if(n<3)g*=[0,.45,.75][n];
 const o={k,n,v,fett,tex,ntex,paare,zoff,vielfalt,textur,harmonie,balance,geschmack:klemm(g)};
 if(runde){const th=runde.thema,tr=k.filter(c=>c.z.tags.some(t=>th.tags.includes(t))).length;o.treffer=tr;let q=n?klemm(tr/n/.78):0;
  if(th.ziel){const z=[th.ziel,th.ziel2].filter(Boolean).map(a=>klemm(v[AX[a]]/(a==='bitter'||a==='scharf'?2:3)));o.ziel=z.reduce((a,b)=>a+b,0)/z.length;q=q*.65+o.ziel*.35}
  o.thema=klemm(q);o.regel=runde.regel.p?!!runde.regel.p(o,runde):null}
 return o
}
/* --- Anrichten --- Koordinaten: Laffe = Ellipse mit Halbachsen 1 × 1.3 */
const LAFFE=[.95,1.4];/* Laffe als Ellipse */
const FORMEN={stueck:{r:.4,h:.32,max:4},nocke:{r:.5,h:.34,max:2},strich:{r:.36,h:.12,max:2},tropfen:{r:.13,h:.1,max:14},schaum:{r:.4,h:.32,max:3},chips:{r:.36,h:.12,max:3},crunch:{r:.32,h:.13,max:5},pickel:{r:.34,h:.1,max:4},blatt:{r:.36,h:.1,max:4}};
const formVon=(z,t)=>{const f=TECHNIKEN[t].form;return f==='stueck'&&z.form==='blatt'?'blatt':f};
function farbeVon(z,t,q=1){const a=parseInt(z.farbe[0].slice(1),16);let c=[a>>16,a>>8&255,a&255].map(x=>x/255);const m=(o,f)=>c=c.map((x,i)=>x+(o[i]-x)*f);
 if(t==='b')m([.45,.24,.1],.34);if(t==='h')m([.3,.16,.08],.25);if(t==='f')m([.82,.52,.18],.45);if(t==='c')m([.6,.36,.14],.42);if(t==='p')m([1,.96,.86],.18);if(t==='s')m([1,1,.98],.55);if(t==='k')m([.9,.85,.7],.14);if(t==='e')m([.98,.75,.72],.2);if(t==='g')m([.6,.2,.05],.1);return c}
/** Auf welcher Höhe landet ein neues Teil? */
function stapel(teile,komps,x,y,R,i){let h=0;for(const p of teile){const c=komps[p[0]];if(!c||p[5]===-1)continue;let F=formVon(c.z,c.t),d;if(p.length>6){F='strich';const dx=p[6]-p[1],dy=p[7]-p[2],t=klemm(((x-p[1])*dx+(y-p[2])*dy)/(dx*dx+dy*dy+1e-6));d=Math.hypot(x-p[1]-dx*t,y-p[2]-dy*t)}else d=Math.hypot(x-p[1],y-p[2]);const f=FORMEN[F],r=f.r*(p[4]||1);if(d<(r+R)*.62)h=Math.max(h,(p[5]||0)+f.h*(p[4]||1)*(F==='tropfen'?.3:.8)*(d<r*.55?1:.55))}return Math.min(1.1,+h.toFixed(2))}
/** teile: [komp,x,y,dreh,groesse,hoehe,(x2,y2)] */
function optikVon(komps,teile){
 const benutzt=new Set(teile.map(p=>p[0])),n=komps.length;if(!teile.length)return{wert:0,fuell:0,hoehe:0,farben:0,mitte:0,rand:0,benutzt:0};
 const f=teile.map(p=>{const c=komps[p[0]];if(!c)return null;let F=formVon(c.z,c.t);if(p[5]===-1)return{p,F:'spiegel',r:.62,h:0};if(p.length>6)F='strich';return{p,F,r:FORMEN[F].r*(p[4]||1),h:(p[5]||0)+FORMEN[F].h*(p[4]||1)}}).filter(Boolean);
 let voll=0,ges=0;for(let y=-1.4;y<=1.4;y+=.1)for(let x=-.9;x<=.9;x+=.1){if(x*x/.9+y*y/1.96>1)continue;ges++;if(f.some(q=>{if(q.p.length>6){const[,x1,y1,,,,x2,y2]=q.p,dx=x2-x1,dy=y2-y1,t=klemm(((x-x1)*dx+(y-y1)*dy)/(dx*dx+dy*dy+1e-6));return Math.hypot(x-x1-dx*t,y-y1-dy*t)<q.r}return Math.hypot(x-q.p[1],y-q.p[2])<q.r}))voll++}
 const fuell=voll/ges,rand=f.filter(q=>(q.p[1]**2/.9+q.p[2]**2/1.96)>.84).length/f.length,hoehe=Math.max(...f.map(q=>q.h));
 const mx=f.reduce((s,q)=>s+q.p[1]*q.r*q.r,0),my=f.reduce((s,q)=>s+q.p[2]*q.r*q.r,0),mg=f.reduce((s,q)=>s+q.r*q.r,0),mitte=klemm(1.15-Math.hypot(mx/mg,my/mg)*1.6);
 const fa=[...benutzt].filter(i=>komps[i]).map(i=>farbeVon(komps[i].z,komps[i].t));const gr=[];for(const c of fa)if(!gr.some(d=>Math.hypot(c[0]-d[0],c[1]-d[1],(c[2]-d[2])*.8)<.27))gr.push(c);
 const farben=[0,.25,.65,1,1,1,1][gr.length],fu=fuell<.35?fuell/.35:fuell>.8?klemm(1-(fuell-.8)*4,.2):1,ho=klemm((hoehe-.2)/.5),letzte=f.slice(-3).some(q=>['blatt','crunch','tropfen','chips'].includes(q.F))?1:.3;
 const alle=[...benutzt].filter(i=>komps[i]).length/Math.max(1,n),kram=f.length>30?.12:0;
 return{wert:klemm(.24*alle+.2*fu+.2*farben+.16*ho+.1*mitte+.1*letzte-rand*.6-kram),fuell,hoehe,farben,mitte,rand,benutzt:alle}
}
/** Gericht: {k:[[zutat,technik,qualität 0..100]], w:Würzung 0..100, p:teile} – so kompakt wird es auch verschickt */
function werte(ger,runde,opt={}){
 const alle=ger.k.map(a=>({z:ZUTATEN[a[0]],t:a[1],q:a[2]/100})).filter(c=>c.z&&TECHNIKEN[c.t]),auf=new Set((ger.p||[]).map(p=>p[0]));
 const komps=alle.filter((_,i)=>auf.has(i)),a=analyse(komps,runde),o=optikVon(alle,ger.p||[]),wz=(ger.w??50)/100;
 a.optik=o.wert;a.o=o;a.hand=komps.length?klemm(komps.reduce((s,c)=>s+c.q,0)/komps.length*.82+wz*.18):0;a.wz=wz;a.q=komps.map(c=>c.q);a.leer=!komps.length;
 const gesch=klemm(a.geschmack*(.82+.18*wz)*(.75+.25*a.hand));a.g4=[gesch,a.hand,a.thema,a.optik];
 const r=zufall(runde.seed+'|'+(opt.name||'')+'|'+JSON.stringify(ger.k));
 a.noten=runde.jury.map(j=>{const J=JURY[j];if(a.leer)return 1;const b=a.g4.reduce((s,x,i)=>s+x*J.w[i],0);const n=10*Math.pow(b,2)+.35+J.fn(a)*.9+(r()-.5)*.5;return klemm(Math.round(n*2)/2,1,10)});
 if(opt.charme){let m=0;a.noten.forEach((x,i)=>{if(x<a.noten[m])m=i});a.noten[m]=Math.min(10,a.noten[m]+1)}
 a.extra=a.leer||a.regel===null?0:a.regel?2:-2;a.summe=a.noten.reduce((x,y)=>x+y,0)+a.extra;a.fein=a.summe+a.g4.reduce((x,y)=>x+y,0)/100;return a
}
const gerichtName=ger=>{const t=ger.k.filter((_,i)=>!ger.p||!ger.p.length||ger.p.some(p=>p[0]===i)).map(a=>({f:TECHNIKEN[a[1]].form,t:TECHNIKEN[a[1]].titel(ZUTATEN[a[0]]),h:ZUTATEN[a[0]].tags.includes('haupt')}));t.sort((a,b)=>b.h-a.h||(b.f==='stueck')-(a.f==='stueck'));return t.length?t.slice(0,3).map(x=>x.t).join(', ')+(t.length>3?` und ${t.length-3} weitere${t.length===4?'s':''}`:''):'Leerer Löffel'};

/* --- Computergegner --- */
function legeAn(komps,r,kunst){
 const T=[],vx=(r()-.5)*1.1*(1-kunst),vy=(r()-.5)*1.3*(1-kunst),idx=komps.map((c,i)=>({i,F:formVon(c.z,c.t)})),j=s=>(r()-.5)*s*(1.5-kunst),ord=['nocke','stueck','pickel','chips','schaum','tropfen','crunch','blatt'];
 idx.sort((a,b)=>ord.indexOf(a.F)-ord.indexOf(b.F));let w=r()*6.28;const f=v=>+v.toFixed(2);
 const setz=(i,F,x,y,s)=>{x+=vx;y+=vy;T.push([i,f(x),f(y),f(r()*6.28),f(s),F==='tropfen'&&r()<.6?0:stapel(T,komps,x,y,FORMEN[F].r*s)])};
 for(const{i,F}of idx)if(F==='tropfen'&&!T.some(p=>p[5]===-1))T.push([i,0,0,0,1,-1]);
// Plätze entlang der Laffe (gerade Könner nutzen sie), Aufsätze kommen in die Mitte obendrauf
 const pl=[[-.2,-.62],[.24,-.12],[-.2,.36],[.2,.74],[-.02,-.95],[.42,.3],[-.44,-.1]].map(q=>[q[0]*(r.flip||(r.flip=r()<.5?1:-1)),q[1]]);let np=0;
 for(const{i,F}of idx){w+=2.1+j(.6);const n={nocke:1,stueck:1+(r()<.62),pickel:1+r.i(2),chips:1+(r()<.6),schaum:1,tropfen:3+r.i(4),crunch:2,blatt:2+r.i(2)}[F];
  if(F==='nocke'&&r()<.45){T.push([i,f(vx-.3+j(.2)),f(vy-.7+j(.2)),0,1,0,f(vx+.3+j(.2)),f(vy+.7+j(.2))]);continue}
  if(F==='tropfen'&&T.some(p=>p[0]===i&&p[5]===-1))continue;
  let da=0;for(let k=0;k<n;k++){if(da&&r()<(1-kunst)*.3)continue;let x,y;if(F==='tropfen'){const a=w+k*.42;x=Math.cos(a)*.62;y=Math.sin(a)*.98}
   else if(['nocke','stueck','pickel','schaum'].includes(F)&&np<pl.length){[x,y]=pl[np++]}
   else if(F==='chips'){x=(k?-.18:.2);y=.42-k*.55}
   else{const a=w+k*(6.28/n);x=Math.cos(a)*.24;y=Math.sin(a)*.42}
   setz(i,F,x+j(.14),y+j(.18),.9+r()*.2);da++}}
 return T
}
/** koennen 0..1 */
function kocheBot(bot,runde,koennen,seed){
 const r=zufall(seed+'|'+bot.id),markt=runde.markt.map(i=>ZUTATEN[i]);let best=null,bw=-1;const vers=Math.round(3+koennen*koennen*70);
 for(let v=0;v<vers;v++){const n=3+(r()<.35+koennen*.4?1:0)+(r()<koennen*.55?1:0),k=[],ged=z=>1+(z.tags.some(t=>bot.mag.includes(t))?1.6:0)+(z.tags.some(t=>runde.thema.tags.includes(t))?1+koennen*2:0)+(runde.pflicht===z.id?3+koennen*30:0);
  const rest=markt.slice();while(k.length<n&&rest.length){let s=rest.reduce((a,z)=>a+ged(z),0)*r(),i=0;while(i<rest.length-1&&(s-=ged(rest[i]))>0)i++;const z=rest.splice(i,1)[0],lt=z.tech.filter(t=>bot.tech.includes(t));k.push({z,t:lt.length&&r()<.55?r.aus(lt):r.aus(z.tech)})}
  const a=analyse(k,runde),w=a.geschmack*.62+a.thema*.38+(a.regel===false?-.16:0);if(w>bw){bw=w;best=k}}
 const k=best.map(c=>[c.z.i,c.t,Math.round(klemm(r.g(.52+koennen*.4,.13-.05*koennen),.12,1)*100)]);
 return{k,w:Math.round(klemm(r.g(.5+koennen*.42,.16),0,1)*100),p:legeAn(best,r,klemm(r.g(.35+koennen*.6,.12)))}
}
/* --- Jurykommentare aus der echten Analyse --- */
/** Anlässe für einen Kommentar, wichtigster zuerst: {k: Schlüssel in STIMMEN, s: Vorzeichen, i: Icon} */
function kommentare(a,runde,j,seed){
 const J=JURY[runde.jury[j]],r=zufall(seed+'|komm|'+J.id),L=[],p=(w,s,i,k)=>L.push({w:w+r()*.45,s,i,k}),vi=J.id==='vico',ro=J.id==='rosalie';
 if(a.leer)return[{s:-1,i:'weg',k:'leer'}];
 const mx=Math.max(...a.q),mi=Math.min(...a.q),fn=J.fn(a);
 if(fn>=.35)p(1.15,1,'herz','lieb');
 if(mx>.9)p(ro?1.2:.95,1,'haken','top');if(mi<.35)p(1.25,-1,'flaemmen','mies');else if(mi<.6)p(ro?1.1:.75,-1,'schneiden','schlampig');
 if(a.paare.length)p(1.05,1,'herz','paar');if(a.zoff.length)p(1.45,-1,'blitz','zoff');
 if(a.ntex>=4)p(1,1,'textur','biss');if(a.ntex<=2)p(1.05,-1,'textur','weich');
 if(a.v[2]<1&&a.fett>2)p(1.1,-1,'fett','fettig');if(a.v[2]>=3)p(.85,1,'sauer','frisch');
 if(a.v[5]>=3)p(1,a.v[5]>4?-1:1,'scharf',a.v[5]>4?'zuscharf':'scharf');if(a.v[4]>=4.5)p(.85,1,'umami','umami');if(a.v[0]>=4.5&&a.v[1]<1)p(.9,-1,'suess','suess');
 if(a.thema>=.9)p(.95,1,'ziel','thema');if(a.thema<.45)p(1.15,-1,'ziel','themaweg');
 if(a.optik>.85)p(vi?1.4:.8,1,'auge','schoen');if(a.optik<.5)p(vi?1.5:.9,-1,'auge','lieblos');if(a.o.fuell>.86)p(1,-1,'fuell','voll');if(a.o.hoehe>.62)p(vi?1.2:.85,1,'hoehe','turm');
 if(a.wz>.9)p(.85,1,'wuerzen','wuerze');if(a.wz<.35)p(1.05,-1,'wuerzen','fad');if(a.regel===false)p(1.2,-1,'ziel','regel');
 p(.45,0,'geschmack','solide');
 const no=a.noten[j],g=x=>x.w+(no>=7.5?x.s*.6:no<5.5?-x.s*.6:0);return L.sort((x,y)=>g(y)-g(x))
}
/* --- Was ist gut? Aussicht beim Planen, Tipps und Gründe für die Noten --- */
const ACHSW=['Süßes','Salziges','Saures','Bitteres','Herzhaftes','Scharfes'],ZIELW={suess:'süß',salzig:'salzig',sauer:'sauer',bitter:'bitter',umami:'herzhaft',scharf:'scharf'};
/** Erwartete Punkte bei ordentlichem Handwerk und schönem Löffel */
function aussicht(rez,runde){const a=analyse(rez,runde);if(!rez.length)return{a,summe:0};a.hand=.85;a.optik=.85;a.o={hoehe:.55,fuell:.6};a.q=rez.map(()=>.85);a.wz=.85;const g=[klemm(a.geschmack*.973*.963),.85,a.thema,.85];a.noten=runde.jury.map(j=>{const J=JURY[j];return klemm(10*Math.pow(g.reduce((s,x,i)=>s+x*J.w[i],0),2)+.35+J.fn(a)*.9,1,10)});return{a,summe:Math.round(klemm(a.noten.reduce((x,y)=>x+y,0)+(a.regel===null?0:a.regel?2:-2),0,32))}}
const fehltGeschmack=a=>[2,1,4,0].filter(i=>a.v[i]<1.3).map(i=>ACHSW[i])[0],fehltBiss=a=>!a.tex.knusprig&&!a.tex.knackig?'Knuspriges':!a.tex.cremig?'Cremiges':'Zartes oder Luftiges';
/** Der eine Rat, der gerade am meisten bringt */
function tipp(a,runde){const n=a.n,L=[];if(!n)return'Zutaten mit Zielscheibe passen zum Thema.';
 if(a.zoff.length)L.push([1.3,`${Z[a.zoff[0][0]].name} und ${Z[a.zoff[0][1]].name} beißen sich.`]);
 if(a.regel===false)L.push([.8+n*.05,'Vorgabe fehlt noch: '+runde.regelTxt]);
 if(a.treffer/n<.78)L.push([(1-a.treffer/n)*1.1,'Mehr Zutaten mit Zielscheibe, sie passen zum Thema.']);
 if(a.ziel<.7)L.push([.6,`Das Thema will es ${[runde.thema.ziel,runde.thema.ziel2].filter(Boolean).map(z=>ZIELW[z]||z).join(' und ')}.`]);
 if(a.fett>2.2&&a.v[2]<1)L.push([.7,'Zu fettig. Etwas Saures dazu!']);
 if(n>1&&a.ntex<4)L.push([(1-a.textur)*.75,`Für mehr Biss: etwas ${fehltBiss(a)} dazu.`]);
 const f=fehltGeschmack(a);if(n>1&&f&&a.vielfalt<.95)L.push([(1-a.vielfalt)*.8,`Etwas ${f} fehlt noch.`]);
 if(n>2&&!a.paare.length)L.push([.22,'Ein klassisches Paar gibt Extrapunkte.']);
 L.sort((x,y)=>y[0]-x[0]);if(L.length&&(L[0][0]>.15||n<3))return L[0][1];return n<3?`Noch ${3-n} ${n===2?'Zutat':'Zutaten'}, dann kannst du kochen.`:'Starker Plan! Ab an den Herd.'}
/** Kurzer Grund je Teilnote: Geschmack, Handwerk, Thema, Optik */
function gruende(a){if(a.leer)return['Nichts zu schmecken','Nichts fertig geworden','Leerer Löffel','Leerer Löffel'];const o=a.o,f=fehltGeschmack(a),s=a.q.indexOf(Math.min(...a.q));
 return[a.zoff.length?`${Z[a.zoff[0][0]].name} und ${Z[a.zoff[0][1]].name} beißen sich`:a.n<3?'Zu wenige Zutaten':a.ntex<3?`Zu gleich im Biss, ${fehltBiss(a)} fehlte`:a.fett>2.2&&a.v[2]<1?'Zu fettig, Säure fehlte':f&&a.vielfalt<.95?`${f} fehlte`:a.paare.length?'Rund, mit klassischem Paar':'Gut, ein klassisches Paar gäbe mehr',
  a.q[s]<.6?`${a.k[s].titel}: nicht auf den Punkt`:a.wz<.5?'Nicht richtig gewürzt':a.hand>.88?'Sauber gearbeitet':'Ordentlich, triff öfter das Grüne',
  `${a.treffer} von ${a.n} Zutaten passten`+(a.ziel<.7?', Geschmack nicht':''),
  o.benutzt<.99?'Es fehlte etwas auf dem Löffel':o.fuell>.8?'Zu voll':a.optik>.88?'Sehr schön angerichtet':o.farben<.9?'Mehr verschiedene Farben':o.hoehe<.4?'Bau mehr in die Höhe':o.fuell<.35?'Etwas zu leer':a.optik>.85?'Sehr schön angerichtet':'Schön, noch mehr zur Mitte']}
/** Namen zum Einsetzen in die Sprüche */
const spruchWorte=a=>{if(a.leer||!a.k.length)return{};const n=c=>TECHNIKEN[c.t].titel(c.z),b=a.q.indexOf(Math.max(...a.q)),s=a.q.indexOf(Math.min(...a.q));return{a:n(a.k[b]),b:n(a.k[s]),p:a.paare[0]?Z[a.paare[0].a].name+' und '+Z[a.paare[0].b].name:'',z:a.k[Math.floor(a.k.length/2)].z.name}};
function rangVon(xp){let r=1;for(let i=0;i<XP.length;i++)if(xp>=XP[i])r=i+1;return r}
if(typeof module!=='undefined')Object.assign(globalThis,{aussicht,tipp,gruende,spruchWorte,hash,zufall,klemm,stapel,rundeAus,komponente,schritteVon,analyse,LAFFE,FORMEN,formVon,farbeVon,optikVon,werte,gerichtName,legeAn,kocheBot,kommentare,rangVon});
