/* Tutorial: führt durch eine echte Runde. Hebt die nächste Stelle hervor, sperrt den Rest und hält bei Bedarf die Zeit an. */
const Lehrer=(()=>{
const SOLL=[['tomate','b'],['aubergine','p'],['kraut','r']],q=s=>document.querySelector(s),qa=s=>[...document.querySelectorAll(s)];
const drin=id=>q(`.zutat[data-z=${id}]`)?.classList.contains('drin'),offen=()=>SOLL.find(s=>!drin(s[0]));
const wahl=()=>(SOLL.find(s=>s[0]===q('.schleier .techs')?.dataset.z)||SOLL[0])[1];
const spielt=()=>q('.brett.an')&&!q('.garer')?q('.bkopf').getAttribute('aria-label'):'';
const drauf=i=>+((qa('.schale')[i]?.getAttribute('aria-label')||'').match(/(\d+) drauf/)||[0,0])[1],an_=i=>qa('.schale')[i]?.classList.contains('an');
const GRIFF={Schneiden:'Das Messer wandert von allein. Tippe genau dann, wenn es auf einer <b>gestrichelten Linie</b> ist.',Zupfen:'Tippe die <b>frischen Blätter</b> an. Braune, welke Blätter lässt du liegen.',Mixen:'<b>Gedrückt halten</b> macht schneller, loslassen langsamer. Halte den Strich im <b>grünen Feld</b>.',Würzen:'Probieren und nachwürzen: Tippe auf <b>Prise</b>, bis dort <b>Genau richtig</b> steht. Dann auf <b>Passt</b>.'};
/* k = Knopf: nur lesen, danach weiter. Ohne k: Der Spieler muss die Stelle selbst antippen. halt = Zeit steht. */
const R=[
 {id:'t1',w:()=>q('.thema'),z:()=>q('.thema h1'),t:'Das ist dein <b>Thema</b>. Such Zutaten aus, die dazu passen.',k:'Weiter'},
 {id:'t2',w:()=>q('.thema'),z:()=>q('.jurys'),t:'Diese drei bewerten dich. Darunter steht, <b>was sie mögen</b>.',k:'Weiter'},
 {id:'t3',w:()=>q('.thema'),z:()=>q('.thema .kn'),t:'Auf zum Markt!'},
 {id:'z',w:()=>q('.schleier .tech'),z:()=>q(`.schleier [data-t=${wahl()}]`),t:()=>({b:'Wie willst du sie zubereiten? Nimm <b>Braten</b>.',p:'Etwas Cremiges fehlt noch. Nimm <b>Püree</b>.',r:'Frisch dazu: Nimm <b>Roh</b>.'})[wahl()]},
 {id:'m1',w:()=>q('.markt')&&offen(),z:()=>q(`.zutat[data-z=${offen()[0]}]`),t:()=>({tomate:'Du brauchst <b>3 bis 6 Zutaten</b>. Die <b>Zielscheibe</b> zeigt, was zum Thema passt. Tippe auf die Tomate.',aubergine:'Als Nächstes die Aubergine.',kraut:'Und zum Schluss Basilikum.'})[offen()[0]]},
 {id:'m2',w:()=>q('.markt'),z:()=>q('.plaetze'),t:'Das ist dein <b>Rezept</b>. Antippen wirft eine Zutat wieder raus.',k:'Weiter'},
 {id:'m3',w:()=>q('.markt'),z:()=>q('.waage'),t:'So <b>schmeckt</b> dein Löffel. Am besten sind mehrere Balken gefüllt, nicht nur einer.',k:'Weiter'},
 {id:'m4',w:()=>q('.markt'),z:()=>q('.auss'),t:'So viele <b>Punkte</b> sind mit diesem Rezept drin. Darunter steht, was den Löffel <b>noch besser</b> macht.',k:'Weiter'},
 {id:'m5',w:()=>q('.markt'),z:()=>q('.dock>.kn'),t:'Fertig geplant. Ab an den Herd!'},
 {id:'g1',w:()=>q('.garer.z1'),z:()=>q('.garer.z1'),t:()=>q('.garer.z1 .ic-wenden')?'<b>Grün!</b> Jetzt antippen zum Wenden.':'<b>Grün!</b> Jetzt antippen und rausnehmen.',halt:1},
 {id:'g0',w:()=>q('.garer'),z:()=>q('.garer'),t:()=>q('.garer').dataset.ph?'Noch die andere Seite. Warte wieder auf <b>Grün</b>.':'Hier gart es. Warte, bis der Zeiger im <b>grünen Bereich</b> ist. Zu früh ist roh, zu spät verbrannt.',zu:1},
 {id:'k0',w:()=>q('.koch'),z:()=>q('.karten'),t:'Jede Karte ist eine Zutat, darunter steht der <b>nächste Handgriff</b>. Später machst du mehreres gleichzeitig.',k:'Weiter'},
 ...Object.keys(GRIFF).map(n=>({id:'s'+n,w:()=>spielt()===n,z:()=>q('.brett'),t:GRIFF[n],k:'Los',halt:1})),
 {id:'s',w:()=>spielt(),z:()=>0},
 {id:'k1',w:()=>q('.karte[data-k]:not(:disabled)'),z:()=>q('.karte[data-k]:not(:disabled)'),t:()=>`Tippe auf <b>${q('.karte[data-k]:not(:disabled)').getAttribute('aria-label').split(':')[0]}</b>.`},
 {id:'k2',w:()=>q('.karte.wuerz:not(:disabled)'),z:()=>q('.karte.wuerz'),t:'Alles gegart. Jetzt noch <b>würzen</b>!'},
 {id:'k3',w:()=>q('.karte.weiter.puls'),z:()=>q('.karte.weiter'),t:'Alles fertig. Weiter zum <b>Anrichten</b>!'},
 {id:'a1',w:()=>q('.anr')&&!drauf(1)&&!an_(1),z:()=>qa('.schale')[1],t:'Das Schönste zum Schluss: der Löffel. Wähle zuerst das <b>Püree</b>.'},
 {id:'a2',w:()=>q('.anr')&&!drauf(1),z:()=>q('.anr .teller'),t:'<b>Wische</b> über den Löffel, um das Püree zu verstreichen. Tippen setzt einen Klecks.'},
 {id:'a3',w:()=>q('.anr')&&drauf(0)<2&&!an_(0),z:()=>qa('.schale')[0],t:'Jetzt die <b>Tomate</b>.'},
 {id:'a4',w:()=>q('.anr')&&drauf(0)<2,z:()=>q('.anr .teller'),t:'<b>Tippe</b> auf den Löffel. Leg zwei Stücke hin, gern übereinander.'},
 {id:'a5',w:()=>q('.anr')&&!drauf(2)&&!an_(2),z:()=>qa('.schale')[2],t:'Oben drauf etwas Grünes: <b>Basilikum</b>.'},
 {id:'a6',w:()=>q('.anr')&&!drauf(2),z:()=>q('.anr .teller'),t:'Tippe dorthin, wo es liegen soll. <b>Ziehen</b> verschiebt.'},
 {id:'a7',w:()=>q('.anr'),z:()=>q('.chips'),t:'Diese vier zählen fürs Aussehen. <b>Grün ist gut</b>, Rot heißt zu voll.',k:'Weiter',halt:1},
 {id:'a8',w:()=>q('.anr'),z:()=>q('.anr [data-w=fertig]'),t:'Sieht gut aus. <b>Abgeben!</b>'},
 {id:'j1',w:()=>q('.kost .bank'),z:()=>q('.bank'),t:'Jeder gibt <b>1 bis 10 Punkte</b>. Die Jury weiß nicht, <b>wessen Löffel</b> es ist. Tippen überspringt.',k:'Zuschauen'},
 {id:'l1',w:()=>q('.xpz'),z:()=>qa('.karteE')[0],t:'Diese <b>vier Dinge</b> zählen, darunter steht der Grund. <b>Rot</b> ist deine schwächste Seite.',k:'Weiter'},
 {id:'l2',w:()=>q('.xpz'),z:()=>qa('.karteE')[1],t:'<b>XP</b> bringen Level und Talentpunkte, <b>Münzen</b> kaufen schönere Löffel.',k:'Weiter'},
 {id:'l3',w:()=>q('.xpz'),z:()=>q('.schirm .kn[aria-label=Weiter]'),t:'Das war’s, du kannst alles. Starte am besten mit der <b>Reise</b>!'}
];
let an=false,E=null,akt=null,text='',ges=new Set(),aus=null,roll='';
function start(ab){stop();an=true;aus=ab;ges=new Set();roll='';E=document.createElement('div');E.className='lehrer';E.innerHTML=`<i></i><i></i><i></i><i></i><u></u><div class="sprech" role="status">${figur(GEGNER.find(g=>g.id==='hilde')||GEGNER[0],'gut')}<p></p><div><button class="ende">Tutorial beenden</button><button class="kn rot mini"></button></div></div>`;document.body.append(E);
 E.querySelector('.ende').onclick=()=>aus&&aus();E.querySelector('.kn').onclick=()=>{if(!akt)return;Ton.fx('besteck',{v:.4});ges.add(akt.id);malen()};(function l(){if(!an)return;malen();requestAnimationFrame(l)})()}
function stop(){an=false;akt=null;E&&E.remove();E=null}
function malen(){const frage=q('.schleier [data-n]'),r=frage?null:R.find(r=>!(r.k&&ges.has(r.id))&&r.w()),z=r&&r.z();akt=z?r:null;E.hidden=!z;if(!z){text='';return}
 const t=typeof r.t==='function'?r.t():r.t,B=E.querySelector('.sprech');if(t!==text){text=t;B.querySelector('p').innerHTML=t;const k=B.querySelector('.kn');k.hidden=!r.k;k.textContent=r.k||'';B.classList.remove('neu');void B.offsetWidth;B.classList.add('neu')}
 if(roll!==r.id+t){roll=r.id+t;z.scrollIntoView&&(q('.regal')?.contains(z)||q('.xpz')||q('.blatt')?.contains(z)||z.closest('.schalen'))&&z.scrollIntoView({block:'center',inline:'center'})}
 const c=z.getBoundingClientRect(),W=innerWidth,H=innerHeight,p=6,x=Math.max(0,c.left-p),y=Math.max(0,c.top-p),x2=Math.min(W,c.right+p),y2=Math.min(H,c.bottom+p),s=(e,l,o,w,h)=>{e.style.cssText=`left:${l}px;top:${o}px;width:${Math.max(0,w)}px;height:${Math.max(0,h)}px`},[a,b,d,e]=E.querySelectorAll('i'),u=E.querySelector('u');
 s(a,0,0,W,y);s(b,0,y2,W,H-y2);s(d,0,y,x,y2-y);s(e,x2,y,W-x2,y2-y);s(u,x,y,x2-x,y2-y);u.className=r.k||r.zu?'zu':'';
 const h=B.offsetHeight,m=12,unten=H-y2-m*2>=h,oben=y-m*2>=h;B.style.top=(unten&&(!oben||(y+y2)/2<H*.5)?y2+m:oben?y-h-m:(y+y2)/2<H*.55?H-h-m:m)+'px'}
return{start,stop,SOLL,halt:()=>!!(an&&akt&&akt.halt),get an(){return an}}})();
