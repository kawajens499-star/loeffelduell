/* Humor in der Jury: Sprüche vor dem Probieren und Wortgefechte untereinander. */
Object.entries({
rosalie:'Löffel hoch, Rücken gerade.|Ich habe heute schon gelacht. Um 6:40 Uhr.|Mein Bleistift ist spitz. Los.|Wer kleckert, fliegt.|Ich probiere. Bitte nicht atmen.',
enzo:'Achtung, der Meister kaut!|Ich hab extra nicht gefrühstückt! Nur zweimal!|Mamma, drück die Daumen!|Wenn das gut ist, singe ich. Warnung!|Komm zu Papa!',
mei:'Versuch 214. Beginn: jetzt.|Hypothese: lecker. Wir prüfen das.|Meine Zunge ist kalibriert.|Bitte keine Blitzlichter beim Kauen.|Ich habe eine Tabelle dafür.',
bjoern:'Hm.|Ich hatte heute schon Moos.|In Tromsø wäre das ein Festmahl.|Reden wir nicht. Essen wir.|Der Elch hat abgelehnt. Ich probiere.',
gerda:'Hände gewaschen? Gut. Dann los.|Ich hab Stullen dabei. Falls es schiefgeht.|Kind, du bist so dünn. Koch mehr!|Der Hund kriegt den Rest. Oder ich.|Erst essen, dann schimpfen.',
vico:'Licht bitte von links. Meine Schokoladenseite.|Ich kaue. Die Welt hält inne.|Hat jemand Applaus gesagt? Nein? Schade.|Dieser Löffel und ich, ein Traumpaar.|Moment, meine Aura sitzt schief.'
}).forEach(([k,v])=>STIMMEN[k].auftakt=v.split('|'));
/* wer antwortet > auf wen */
const ZANK=Object.fromEntries(`rosalie>enzo=Enzo, leiser. Man hört dich in Rom.|Setz dich, Enzo. Es ist ein Löffel.
rosalie>mei=Mei, das war fast ein Gefühl.|Endlich jemand, der mitschreibt.
rosalie>bjoern=Danke für den Vortrag, Björn.|Björn, das war ein ganzer Satz!
rosalie>gerda=Gerda, wir verteilen hier keine Umarmungen.|Butter ist keine Bewertung, Gerda.
rosalie>vico=Vico, der Spiegel steht drüben.|Er redet. Und keiner weiß, warum.
enzo>rosalie=Rosalie, lach mal! Kostet nichts!|Sie hat genickt! Ich hab’s gesehen!
enzo>mei=Mei, wir essen, wir messen nicht!|Mit Taschenrechner in die Pizzeria, was?
enzo>bjoern=Björn, atmest du noch?|Der Mann hat mehr Bart als Wörter!
enzo>gerda=Gerda, heirate mich! Wegen der Soße!|Du und meine Nonna, ihr wärt gefährlich!
enzo>vico=Vico, das ist Essen, kein Laufsteg!|Er hat mehr Haargel als ich Olivenöl!
mei>rosalie=Rosalie hat recht. Statistisch immer.|Lineal gegen Tabelle. Unentschieden.
mei>enzo=92 Dezibel, Enzo. Neuer Rekord.|Enzo weint. Das ist Runde drei von drei.
mei>bjoern=Björns Wortschatz: plus eins.|Er hat geblinzelt. Er mag es.
mei>gerda=Gerdas Butterwert liegt über der Skala.|Nachschlag ist keine Maßeinheit, Gerda.
mei>vico=Selbstlob ist nicht messbar, Vico.|Vicos Ego bitte getrennt wiegen.
bjoern>rosalie=Streng. Wie der Februar.|Rosalie schneidet Nebel in Würfel.
bjoern>enzo=Enzo. Die Rentiere.|Er ist laut. Ich geh Holz hacken.
bjoern>mei=Zahlen. Kalt. Mag ich.|Der Schnee zählt auch nicht mit, Mei.
bjoern>gerda=Gerda darf auf meine Hütte.|Bei ihr gibt’s immer Suppe.
bjoern>vico=Vico braucht mal einen See. Kalt.|Schöne Schuhe. Kein Wald.
gerda>rosalie=Rosalie, iss erst mal was. Dann wird’s netter.|Lass das Kind, es hat sich Mühe gegeben!
gerda>enzo=Enzo, nicht mit vollem Mund!|Der Junge braucht einen Baldriantee.
gerda>mei=Mei, Schatz, einfach mal kauen.|Und wie viel Gramm Liebe waren drin?
gerda>bjoern=Björn, zieh dir was Warmes an.|Red nicht so viel, Junge.
gerda>vico=Vico, Hemd zu, es zieht!|Zum Anschauen schön. Und satt wird keiner.
vico>rosalie=Rosalie lächelt! Ach nein. Zahnstein.|So viel Ordnung. Mir wird ganz schwindlig.
vico>enzo=Er schreit, ich strahle. Teamarbeit!|Enzo, du spuckst auf mein Seidentuch!
vico>mei=Mei, zähl doch mal meine Wimpern.|Zahlen! Und wo bleibt der Glitzer?
vico>bjoern=Björn trägt Moos. Mutig.|Dieser Mann ist ein Möbelstück. Ein gutes.
vico>gerda=Gerda, die Schürze! Ich leide!|Butter macht Falten weg, sagt Gerda. Ich nehme drei.`.split('\n').map(z=>{const i=z.indexOf('=');return[z.slice(0,i),z.slice(i+1).split('|')]}));
/** Antwort von „wer“ auf „auf“; Wiederholungen erst, wenn alles dran war */
const zank=(()=>{const weg=[];return(wer,auf,r=Math.random)=>{const L=ZANK[wer+'>'+auf];if(!L)return'';const f=L.filter(s=>!weg.includes(s)),l=f.length?f:L,s=l[Math.floor(r()*l.length)];weg.push(s);if(weg.length>45)weg.shift();return s}})();
if(typeof module!=='undefined')Object.assign(globalThis,{ZANK,zank});
