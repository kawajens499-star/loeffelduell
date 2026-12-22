/* Ton: echte Aufnahmen und gerenderte Musik über WebAudio. */
const Ton=(()=>{
let ctx,mast,gm,gf,puf={},lad={},mus=null,loops={},dauer={},serie=0,serieT=0;const e={musik:.75,klang:.9};
const VAR={schnitt:4,besteck:4,biss:4,wusch:3};
const FX=['schnitt1','schnitt2','schnitt3','schnitt4','zisch','zuendung','muehle','prise','ofen_auf','ofen_zu','ding','ding2','schublade','glas','besteck1','besteck2','besteck3','besteck4','loeffel','biss1','biss2','biss3','biss4','knusper','applaus','jubel','jubel2','raunen','lachen','glocke','wusch1','wusch2','wusch3','muenzen','korken','verbrannt','l_braten','l_kochen','l_fritte','l_ofen','l_mixer','l_flamme','l_ruehren','l_uhr','f_sieg','f_aus','f_stern','f_enthuellt','f_thema','f_wirbel'];
const hol=n=>lad[n]||(lad[n]=fetch('snd/'+n+'.mp3').then(r=>r.arrayBuffer()).then(b=>ctx.decodeAudioData(b)).then(b=>puf[n]=b).catch(()=>{delete lad[n]}));
function start(){if(ctx){if(ctx.state!=='running')ctx.resume().catch(()=>{});return}const A=window.AudioContext||window.webkitAudioContext;if(!A)return;ctx=new A();mast=ctx.createDynamicsCompressor();mast.threshold.value=-10;mast.ratio.value=5;mast.connect(ctx.destination);gm=ctx.createGain();gf=ctx.createGain();gm.connect(mast);gf.connect(mast);pegel();
 Promise.all(['snd/loops.json','snd/loops_k.json'].map(u=>fetch(u).then(r=>r.json()))).then(a=>{Object.assign(dauer,...a);if(mus&&!mus.q)musik(mus.n,true)}).catch(()=>{});(async()=>{for(let i=0;i<FX.length;i+=6)await Promise.all(FX.slice(i,i+6).map(hol))})();ctx.resume().catch(()=>{})}
const pegel=()=>{if(!ctx)return;gm.gain.setTargetAtTime(e.musik*.5,ctx.currentTime,.05);gf.gain.setTargetAtTime(e.klang,ctx.currentTime,.05)};
function fx(n,{v=1,r=1,pan=0,wann=0}={}){if(!ctx||ctx.state!=='running')return;if(VAR[n])n+=1+Math.floor(Math.random()*VAR[n]);const b=puf[n];if(!b){hol(n);return}const q=ctx.createBufferSource(),g=ctx.createGain();q.buffer=b;q.playbackRate.value=r*(1+(Math.random()-.5)*.05);g.gain.value=v;q.connect(g);if(pan&&ctx.createStereoPanner){const p=ctx.createStereoPanner();p.pan.value=pan;g.connect(p).connect(gf)}else g.connect(gf);q.start(ctx.currentTime+wann);return q}
/* Dauergeräusch: Lautstärke 0 = aus */
function loop(n,v,r=1){if(!ctx)return;let l=loops[n];if(!l){if(v<=0||!puf[n]||!dauer[n])return;const q=ctx.createBufferSource(),g=ctx.createGain();q.buffer=puf[n];q.loop=true;q.loopStart=.1;q.loopEnd=.1+dauer[n];g.gain.value=0;q.connect(g).connect(gf);q.start(0,.1+Math.random()*dauer[n]*.8);l=loops[n]={q,g}}l.g.gain.setTargetAtTime(v,ctx.currentTime,.09);l.q.playbackRate.setTargetAtTime(r,ctx.currentTime,.1);if(v<=0){l.q.stop(ctx.currentTime+.5);delete loops[n]}}
const still=()=>Object.keys(loops).forEach(n=>loop(n,0));
async function musik(n,neu){if(!neu&&mus&&mus.n===n)return;const alt=mus;mus=n?{n}:null;if(!ctx)return;if(alt&&alt.q){alt.g.gain.setTargetAtTime(0,ctx.currentTime,.35);alt.q.stop(ctx.currentTime+2);if(alt.q2)alt.q2.stop(ctx.currentTime+2)}if(!n||!dauer[n])return;const ich=mus;await Promise.all([hol(n),n==='m_koch'&&hol('m_hektik')]);if(mus!==ich||!puf[n])return;const st=ctx.currentTime+.05,mk=(k,v)=>{const q=ctx.createBufferSource(),g=ctx.createGain();q.buffer=puf[k];q.loop=true;q.loopStart=.1;q.loopEnd=.1+dauer[k];g.gain.value=0;g.gain.setTargetAtTime(v,st,.25);q.connect(g).connect(gm);q.start(st,.1);return[q,g]};[ich.q,ich.g]=mk(n,1);if(n==='m_koch'&&puf.m_hektik)[ich.q2,ich.g2]=mk('m_hektik',0)}
const hektik=x=>{if(mus&&mus.g2){mus.g2.gain.setTargetAtTime(x*.95,ctx.currentTime,.6)}};
const ducke=(v,t=.15)=>{if(ctx)gm.gain.setTargetAtTime(e.musik*.5*v,ctx.currentTime,t)};
/* Serie perfekter Aktionen klettert die Tonleiter hoch */
function perfekt(){const j=performance.now();serie=j-serieT<9000?Math.min(serie+1,9):0;serieT=j;fx('glocke',{v:.5,r:Math.pow(2,[0,2,4,7,9,12,14,16,19,21][serie]/12)*.9});return serie+1}
const patzer=()=>{serie=-1;serieT=0};
document.addEventListener('visibilitychange',()=>{if(ctx)document.hidden?ctx.suspend():ctx.resume().catch(()=>{})});
return{start,fx,loop,still,musik,hektik,ducke,perfekt,patzer,pegel,e,get ctx(){return ctx}}
})();
