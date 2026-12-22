/* Netz: Live-Küchen (Anwesenheit), Löffel des Tages (Datenbank), Spielstand. Alles optional. */
const Netz=(()=>{
let room=null,db=null,uid=null,letzte=[],hoerer=null;const bereit={room:false,db:false};
const nutze=async n=>{try{return window.claude&&window.claude.use?await window.claude.use(n):null}catch(e){return null}};
const pRoom=(async()=>{room=await nutze('room');bereit.room=true;if(room)room.onPeers(c=>{letzte=c.peers;hoerer&&hoerer()},()=>{room=null;hoerer&&hoerer()});return room})();
const pDb=(async()=>{const[d,u]=await Promise.all([nutze('db'),nutze('user')]);if(d&&u){uid=await u.id().catch(()=>null);if(uid)db=d}bereit.db=true;return db})();
const mitZeit=(p,ms)=>Promise.race([p,new Promise(ok=>setTimeout(()=>ok(null),ms))]);
const setz=o=>{if(room)room.presence(o).catch(()=>{})};
const text=(s,n)=>String(s??'').replace(/[\u0000-\u001f\u200b-\u200f\u202a-\u202e\u2066-\u2069]/g,'').trim().slice(0,n);
/** Fremde Daten nur in erlaubter Form durchlassen */
function gericht(d){try{if(!d||!Array.isArray(d.k)||!Array.isArray(d.p))return null;const zahl=(v,a,b)=>Number.isFinite(+v)?klemm(+v,a,b):0;const k=d.k.slice(0,6).filter(a=>Array.isArray(a)&&ZUTATEN[a[0]]&&Object.hasOwn(TECHNIKEN,a[1])).map(a=>[a[0]|0,String(a[1]),zahl(a[2],0,100)]);if(k.length!==Math.min(6,d.k.length))return null;
 const p=d.p.slice(0,60).filter(a=>Array.isArray(a)&&k[a[0]]).map(a=>{const q=[a[0]|0,zahl(a[1],-1.5,1.5),zahl(a[2],-1.8,1.8),zahl(a[3],-7,7),zahl(a[4],.5,1.4),a[5]===-1?-1:zahl(a[5],0,1.2)];if(a.length>6)q.push(zahl(a[6],-1.5,1.5),zahl(a[7],-1.8,1.8));return q});return{k,p,w:zahl(d.w,0,100)}}catch(e){return null}}
const leute=ko=>letzte.filter(p=>p.kind==='viewer'&&p.presence&&p.presence.ko&&(!ko||p.presence.ko===ko)).map(p=>{const q=p.presence;return{peer:p.peer,ich:p.sameTab,ko:text(q.ko,6),name:text(q.n,18)||'Gast',look:Number(q.l)|0,art:LOEFFEL.some(l=>l.id===q.a)?q.a:'weiss',jo:Number(q.jo)||0,st:text(q.st,12),pr:klemm(Number(q.pr)||0),ru:Number(q.ru)|0,d:q.d,op:!!q.op,g:q.g&&typeof q.g==='object'?{n:Number(q.g.n)|0,seed:text(q.g.seed,40)}:null,rz:q.rz&&typeof q.rz==='object'?{k:Number(q.rz.k)|0,t:Number(q.rz.t)||0}:null}}).sort((a,b)=>a.jo-b.jo||(a.peer<b.peer?-1:1));
/* --- Löffel des Tages --- */
const heute=()=>{const d=new Date();return`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};
async function tagHolen(){await mitZeit(pDb,8000);if(!db)return null;try{const s=await mitZeit(db.collection('daily').where('tag','==',heute()).limit(200).get(),8000);if(!s)return null;return s.docs.map(x=>{const v=x.data(),g=gericht(v.ger);return g&&{id:x.id,ich:x.id===uid,name:text(v.nick,18)||'Gast',look:Number(v.look)|0,art:LOEFFEL.some(l=>l.id===v.loeffel)?v.loeffel:'weiss',summe:klemm(Number(v.summe)||0,-2,33),ger:g}}).filter(Boolean).sort((a,b)=>b.summe-a.summe)}catch(e){return null}}
async function tagSichern(o){await mitZeit(pDb,3000);if(!db)return false;try{await db.doc('daily/'+uid).set({tag:heute(),...o});return true}catch(e){return false}}
/* --- Spielstand --- */
async function standHolen(){await mitZeit(pDb,60000);if(!db)return null;try{const s=await db.doc('data/users/'+uid+'/spielstand').get();return s.exists?JSON.parse(JSON.stringify(s.data())):null}catch(e){return null}}
let warte=null,laeuft=false;function standSichern(p){clearTimeout(warte);warte=setTimeout(async()=>{if(!db)return;if(laeuft)return standSichern(p);laeuft=true;try{await db.doc('data/users/'+uid+'/spielstand').set(JSON.parse(JSON.stringify(p)))}catch(e){}laeuft=false},1500)}
return{pRoom,pDb,mitZeit,setz,leute,gericht,heute,tagHolen,tagSichern,standHolen,standSichern,hoere:f=>hoerer=f,get room(){return room},get db(){return db},bereit}})();
