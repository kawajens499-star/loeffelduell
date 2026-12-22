"""Erzeugt sw.js mit Dateiliste und Version aus dem Inhalt. Nach jeder Änderung vor dem Hochladen ausführen."""
import hashlib,json,os
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'))
L=['index.html','manifest.webmanifest']+sorted(os.path.join(d,f) for w in('css','js','img','snd','schrift') for d,_,F in os.walk(w) for f in F)
h=hashlib.sha256()
for f in L:h.update(f.encode()+open(f,'rb').read())
open('sw.js','w').write('/* Erzeugt von tools/sw.py */\nconst V="loeffelduell-'+h.hexdigest()[:12]+'",L='+json.dumps(L)+""";
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(L.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('loeffelduell-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;const nav=e.request.mode==='navigate';e.respondWith(caches.open(V).then(c=>c.match(nav?'index.html':e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
""");print(len(L),'Dateien')
