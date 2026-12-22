"""Komponiert und rendert die Spielmusik (mido -> fluidsynth/FluidR3 -> mp3). Aufruf: python3 tools/musik.py ARBEITSORDNER"""
import mido,random,subprocess as sp,sys,os,json
W=sys.argv[1];os.makedirs(W,exist_ok=True);T=480;random.seed(7)
NN={'C':0,'D':2,'E':4,'F':5,'G':7,'A':9,'B':11}
def n(s):
    o=int(s[-1]);p=NN[s[0]]+(1 if '#' in s else -1 if 'b' in s[1:-1] else 0);return p+12*(o+1)
Q={'':(0,4,7),'m':(0,3,7),'7':(0,4,7,10),'m7':(0,3,7,10),'M7':(0,4,7,11),'9':(0,4,10,14),'m9':(0,3,10,14),'M9':(0,4,11,14),'6':(0,4,7,9),'dim':(0,3,6,9),'sus':(0,5,7,10),'m6':(0,3,7,9),'13':(0,4,10,21)}
def ch(c,lo=55):
    r=c[0]+(c[1] if len(c)>1 and c[1] in '#b' else '');q=c[len(r):];b=NN[r[0]]+(1 if '#' in r else -1 if 'b' in r else 0)
    v=[]
    for i in Q[q]:
        p=(b+i)%12
        while p<lo:p+=12
        v.append(p)
    return b%12,sorted(v)
class S:
    def __init__(s,bpm,swing=0): s.bpm=bpm;s.sw=swing;s.e=[];s.pr={};s.end=0
    def prog(s,c,p,vol=100,pan=64,rev=40): s.pr[c]=(p,vol,pan,rev)
    def note(s,c,t,p,d,v,hum=1):
        if s.sw and abs((t*2)%1)<.01 and int(round(t*2))%2: t+=s.sw
        if s.sw and abs((t*4)%2-1)<.01: t+=0
        t=max(0,t+(random.gauss(0,.006) if hum else 0));v=int(max(1,min(127,v+random.gauss(0,4)*hum)));s.e+=[(t,1,c,p,v),(t+d,0,c,p,0)];s.end=max(s.end,t+d)
    def dr(s,t,p,v): s.note(9,t,p,.1,v)
    def save(s,name,beats=None,loop=True,gain=.7,br='96k'):
        m=mido.MidiFile(ticks_per_beat=T);tr=mido.MidiTrack();m.tracks.append(tr);tr.append(mido.MetaMessage('set_tempo',tempo=mido.bpm2tempo(s.bpm)))
        for c,(p,v,pa,r) in s.pr.items():
            tr.append(mido.Message('program_change',channel=c,program=p))
            for cc,x in((7,v),(10,pa),(91,r)): tr.append(mido.Message('control_change',channel=c,control=cc,value=x))
        ev=s.e
        if loop: ev=[(t+k*beats,a,c,p,v) for k in range(3) for t,a,c,p,v in s.e if k<2 or t<4]
        last=0
        for t,a,c,p,v in sorted(ev,key=lambda x:(x[0],x[1])):
            k=int(t*T);tr.append(mido.Message('note_on' if a else 'note_off',channel=c,note=p,velocity=v,time=k-last));last=k
        f=f'{W}/{name}';m.save(f+'.mid')
        sp.run(['fluidsynth','-ni','-g',str(gain),'-r','44100','-F',f+'.wav','/usr/share/sounds/sf2/FluidR3_GM.sf2',f+'.mid'],check=True,capture_output=True)
        L=beats*60/s.bpm if loop else None;cut=['-ss',f'{L-.1:.5f}','-t',f'{L+.3:.5f}'] if loop else []
        # einheitliche Lautheit mit festem Faktor, damit die Schleifennaht unhoerbar bleibt
        def filt(x): sp.run(['ffmpeg','-y','-v','error','-i',f+'.wav',*cut,'-af',x,'-ar','44100','-b:a',br,f'snd/{name}.mp3'],check=True)
        r=sp.run(['ffmpeg','-i',f+'.wav',*cut,'-af','highpass=f=35,ebur128','-f','null','-'],capture_output=True,text=True).stderr
        I=float(r.split('Integrated loudness:')[1].split('I:')[1].split('LUFS')[0]);g=(-17 if loop else -14)-I
        filt(f'highpass=f=35,volume={g:.2f}dB,alimiter=limit=0.85:level=false'+('' if loop else ',silenceremove=stop_periods=-1:stop_threshold=-55dB:stop_duration=0.4'))
        return L
M={}
R=lambda c,a:c.split() if a is None else c.split()*a
# --- Menue: sonniger Bossa ---
s=S(112);s.prog(0,32,105,60,25);s.prog(1,24,82,40,45);s.prog(2,11,74,88,60);s.prog(3,4,60,75,50);s.prog(4,73,72,64,70)
C='FM9 Dm9 Gm9 C13 FM9 Dm9 Gm9 C13 BbM9 Bbm6 Am7 D7 Gm9 C13 F6 C13'.split()
mel=[(0,'A5',1.5),(1.5,'C6',.5),(2,'G5',1.5),(3.5,'A5',.5),(4,'F5',2.5),(7,'E5',.5),(7.5,'F5',.5),(8,'D5',1.5),(9.5,'F5',.5),(10,'A5',1.5),(11.5,'G5',.5),(12,'E5',3),
 (16,'A5',1.5),(17.5,'C6',.5),(18,'E6',1.5),(19.5,'D6',.5),(20,'C6',2.5),(23,'A5',.5),(23.5,'C6',.5),(24,'Bb5',1.5),(25.5,'A5',.5),(26,'G5',1.5),(27.5,'D5',.5),(28,'E5',3),
 (32,'D6',2),(34,'C6',1),(35,'A5',1),(36,'Bb5',1.5),(37.5,'G5',.5),(38,'F5',2),(40,'E5',1),(41,'G5',1),(42,'C6',1.5),(43.5,'B5',.5),(44,'A5',1),(45,'F#5',1),(46,'D5',2),
 (48,'Bb5',1.5),(49.5,'D6',.5),(50,'F6',1.5),(51.5,'E6',.5),(52,'D6',1),(53,'Bb5',1),(54,'G5',2),(56,'A5',1.5),(57.5,'G5',.5),(58,'F5',4)]
for i,c in enumerate(C):
    t=i*4;b,v=ch(c,57);r=b+36 if b>=4 else b+48;f=r+7 if r<45 else r-5
    for o,p,d,vel in((0,r,1.4,92),(1.5,r,.45,70),(2,f,1.4,86),(3.5,f,.45,68)): s.note(0,t+o,p,d,vel)
    for o,d in((0,.4),(1,.4),(1.5,.9),(3,.4)) if i%2==0 else((.5,.4),(1,.4),(2,.4),(2.5,.9)):
        for k,p in enumerate(v): s.note(1,t+o+k*.012,p,d,62)
    for p in v: s.note(3,t,p+12,3.6,34)
    for q in range(8): s.dr(t+q*.5,42 if q%4!=3 else 44,38+(q%2==0)*12)
    for o in((0,1.5,3)if i%2==0 else(1,2.5)): s.dr(t+o,37,56)
    s.dr(t,36,62);s.dr(t+1.5,36,40);s.dr(t+2,36,58);s.dr(t+3.5,36,40)
    for q in range(16): s.dr(t+q*.25,70,20+(q%4==2)*20)
for t,p,d in mel: s.note(2,t,n(p),d,78);  (32<=t<48) and s.note(4,t,n(p),d,66)
M['m_menu']=s.save('m_menu',64)
# --- Einkaufen/Planen: neugieriges Pizzicato ---
s=S(108,.09);s.prog(0,45,110,50,50);s.prog(1,12,88,85,45);s.prog(2,71,80,60,60);s.prog(3,32,95,64,20);s.prog(4,45,90,95,50)
C='Dm6 Dm6 A7 A7 Dm6 G7 Em7 A7 BbM7 BbM7 F6 F6 Gm6 A7 Dm6 A7'.split()
for i,c in enumerate(C):
    t=i*4;b,v=ch(c,57);r=b+36 if b>=4 else b+48
    s.note(3,t,r,.6,90);s.note(3,t+2,r+7 if r<43 else r-5,.6,82)
    if i%4==3: s.note(3,t+3,r+2,.4,70);s.note(3,t+3.5,r+4,.4,72)
    for o in(1,3):
        for p in v:s.note(0,t+o,p,.3,66)
    a=v+[v[0]+12];pat=[0,2,1,3,2,4,3,1]
    for q in range(8):
        if (q+i)%8!=5: s.note(1,t+q*.5,a[pat[q]%len(a)]+12,.4,52+(q%4==0)*14)
    s.dr(t,36,50);s.dr(t+1,37,46);s.dr(t+3,37,50)
    for q in range(8): s.dr(t+q*.5,69,30+(q%2)*16)
    if i%4==3: s.dr(t+3.5,76,50);s.dr(t+3.75,77,44)
for t,p,d in [(0,'A4',.5),(.5,'D5',.5),(1,'F5',1),(2,'E5',.5),(2.5,'D5',1),(4,'B4',1),(5,'D5',1.5),(8,'C#5',.5),(8.5,'E5',.5),(9,'G5',1),(10,'F5',.5),(10.5,'E5',1),(12,'C#5',2),
 (16,'A4',.5),(16.5,'D5',.5),(17,'F5',1),(18,'A5',1.5),(20,'G5',.5),(20.5,'F5',.5),(21,'D5',1.5),(24,'E5',1),(25,'G5',1),(26,'B5',1),(27,'A5',1),(28,'G5',1),(29,'E5',2),
 (32,'F5',1.5),(33.5,'D5',.5),(34,'Bb4',1),(35,'D5',1),(36,'A5',3),(40,'A5',1.5),(41.5,'F5',.5),(42,'C5',1),(43,'F5',1),(44,'G5',3),(48,'Bb5',1),(49,'A5',.5),(49.5,'G5',.5),(50,'E5',1.5),(52,'A5',1),(53,'G5',.5),(53.5,'E5',.5),(54,'C#5',1.5),(56,'D5',.5),(56.5,'F5',.5),(57,'A5',.5),(57.5,'F5',.5),(58,'D5',2)]: s.note(2,t,n(p),d*.8,72)
M['m_plan']=s.save('m_plan',64)
# --- Kochen: Funk; zweite Spur zum Zuspitzen ---
C='Em7 Em7 A9 A9 Em7 Em7 A9 B7 CM7 CM7 A9 A9 Em7 G7 A9 B7'.split()
s=S(124);s.prog(0,33,112,64,10);s.prog(1,7,78,38,20);s.prog(2,16,64,92,30);s.prog(3,61,82,70,40);s.prog(4,27,72,84,20)
for i,c in enumerate(C):
    t=i*4;b,v=ch(c,55);r=b+24 if b>=4 else b+36
    for o,p,d,vel in((0,r,.4,108),(.75,r,.2,84),(1,r+12,.2,92),(1.75,r+10,.2,82),(2.5,r,.3,100),(3,r+7,.2,86),(3.25,r+10,.2,80),(3.5,r+12,.35,94)):
        if not(i%4==3 and o==3): s.note(0,t+o,p,d,vel)
    for q in (0,.5,.75,1.25,1.75,2.25,2.5,3.25,3.75):
        for p in v[:3]: s.note(1,t+q,p,.12,58+(q in(0,2.5))*18)
    for p in v: s.note(2,t,p,3.7,46)
    for q in(1,3): 
        for p in v[1:]: s.note(4,t+q,p+12,.1,66)
    for o in(0,.75,2.5)+((3.25,)if i%2 else()): s.dr(t+o,36,104)
    s.dr(t+1,38,104);s.dr(t+3,38,108);s.dr(t+1.75,38,34);s.dr(t+2.25,38,30)
    for q in range(16): s.dr(t+q*.25,42,44+(q%4==0)*26+(q%2==0)*10)
    s.dr(t+3.5,46,60)
    if i%8==0: s.dr(t,49,86)
    if i%8==7:
        for q,p in enumerate((48,48,47,47,45,43,43,41)): s.dr(t+2+q*.25,p,84+q*3)
    for o in(1,3): s.dr(t+o,39,60)
for b in(0,16,48):
    for o,c in((2.5,'G4 B4 E5'),(3,'G4 B4 E5'),(8.5,'G4 C#5 E5'),(10.5,'A4 C#5 F#5'),(11,'G4 C#5 E5')):
        for p in c.split(): s.note(3,b+o,n(p),.22,92)
for t,p,d in((32,'G5',1.5),(33.5,'E5',.5),(34,'B4',1.5),(36,'C5',.5),(36.5,'D5',.5),(37,'E5',2.5),(40,'C#5',.5),(40.5,'E5',.5),(41,'G5',1),(42,'A5',1.5),(43.5,'G5',.5),(44,'E5',3)): s.note(3,t,n(p),d*.9,84);s.note(3,t,n(p)-12,d*.9,70)
M['m_koch']=s.save('m_koch',64)
s=S(124);s.prog(0,48,96,40,45);s.prog(1,44,70,88,50);s.prog(2,47,110,64,40);s.prog(3,56,72,76,40);s.prog(4,13,84,60,30)
for i,c in enumerate(C):
    t=i*4;b,v=ch(c,64);r=b+36
    a=[v[0],v[1],v[2],v[1]]
    for q in range(16): s.note(0,t+q*.25,a[q%4],.2,70+(q%4==0)*22);s.note(4,t+q*.25,a[(q+1)%4]+12,.15,44+(q%4==0)*20)
    for p in v: s.note(1,t,p-12,3.8,66)
    s.note(2,t,r+(12 if r<40 else 0),.5,100);s.note(2,t+2.5,r+(12 if r<40 else 0),.5,84)
    if i%2:
        for o in(3,3.25,3.5,3.75): s.note(2,t+o,r+(12 if r<40 else 0),.2,70+o*8)
    for q in range(16): s.dr(t+q*.25,54 if q%2 else 70,56)
    for q in range(4): s.dr(t+q,36,96)
    if i%4==3:
        for q in range(8): s.dr(t+2+q*.25,38,50+q*7)
        for p in v: s.note(3,t+3.5,p,.3,92)
M['m_hektik']=s.save('m_hektik',64)
# --- Anrichten: zarter Walzer ---
s=S(96);s.prog(0,46,96,45,70);s.prog(1,8,84,80,75);s.prog(2,49,66,64,80);s.prog(3,45,80,60,50);s.prog(4,68,70,70,70)
C='GM7 Em7 CM7 D7 GM7 Bm7 CM7 D7 Em7 Bm7 CM7 GM7 Am7 D7 G6 D7'.split()
for i,c in enumerate(C):
    t=i*3;b,v=ch(c,55);r=b+36 if b>=5 else b+48
    s.note(3,t,r,.8,82)
    a=[v[0]-12]+v+[v[0]+12,v[1]+12]
    for q in range(6): s.note(0,t+q*.5,a[q%len(a)]+(0),1,56+(q==0)*14)
    for p in v: s.note(2,t,p,2.9,44)
    s.dr(t+1,42,24);s.dr(t+2,42,28);s.dr(t,81,18)
for t,p,d in[(0,'B5',2),(2,'D6',1),(3,'G5',3),(6,'E6',2),(8,'D6',1),(9,'A5',3),(12,'B5',2),(14,'D6',1),(15,'F#6',3),(18,'E6',1),(19,'D6',1),(20,'C6',1),(21,'A5',3),(24,'G5',1),(25,'B5',1),(26,'E6',1),(27,'D6',2),(29,'B5',1),(30,'C6',1),(31,'E6',1),(32,'G6',1),(33,'F#6',2),(35,'D6',1),(36,'E6',1),(37,'C6',1),(38,'A5',1),(39,'F#5',1),(40,'A5',1),(41,'C6',1),(42,'B5',2),(44,'G5',2)]:
    s.note(1,t,n(p),d,66)
    if t>=24: s.note(4,t,n(p)-12,d*.95,58)
M['m_anrichten']=s.save('m_anrichten',48)
# --- Jury: Spannung ---
s=S(80);s.prog(0,44,80,64,80);s.prog(1,47,112,64,60);s.prog(2,45,92,45,60);s.prog(3,14,60,80,90);s.prog(4,43,88,60,60)
for i,(b,c) in enumerate((('D2','D4 F4 A4'),('D2','D4 F4 Bb4'),('Bb1','D4 F4 G#4'),('A1','C#4 E4 G4'),('D2','D4 F4 A4'),('F2','C4 F4 Ab4'),('G2','Bb3 D4 G4'),('A1','C#4 G4 Bb4'))):
    t=i*4
    for p in c.split(): s.note(0,t,n(p),3.95,58)
    s.note(4,t,n(b)+(12 if n(b)<33 else 0),3.8,72)
    for o in(0,.35): s.note(1,t+o,38,.3,84-o*60)
    for o in(2,2.35): s.note(1,t+o,38,.3,74-(o-2)*60)
    for q in range(8): s.note(2,t+q*.5,n(c.split()[q%3])+12,.2,40+(q%4==0)*14);s.dr(t+q*.5,42,22+(q%2)*8)
    if i%2==0: s.note(3,t+3,n('A5'),2,46)
M['m_jury']=s.save('m_jury',32)
# --- Kurze Fanfaren ---
def st(name,bpm,f): 
    s=S(bpm);f(s);s.save(name,loop=False,br='112k')
def sieg(s):
    s.prog(0,61,115,60,50);s.prog(1,48,96,64,60);s.prog(2,47,118,64,50);s.prog(3,9,92,80,60);s.prog(4,56,105,70,50)
    for t,c,d in((0,'C4 E4 G4 C5',.3),(.5,'C4 E4 G4 C5',.2),(.75,'C4 E4 G4 C5',.2),(1,'F4 A4 C5 F5',.9),(2,'G4 B4 D5 G5',.45),(2.5,'Bb3 D4 F4 Bb4',.45),(3,'C4 E4 G4 C5 E5 G5',3)):
        for p in c.split(): s.note(0,t,n(p),d,112);s.note(1,t,n(p)+12,d,84)
    for t,p,d in((0,'G5',.3),(.5,'G5',.2),(.75,'G5',.2),(1,'A5',.9),(2,'B5',.45),(2.5,'D6',.45),(3,'C6',3)): s.note(4,t,n(p),d,112)
    for q in range(12): s.note(3,3+q*.125,n('C6')+[0,4,7,12,16,19,24,19,16,12,7,12][q],.6,80)
    s.note(2,3,36,1,120);[s.note(2,2+q*.125,43,.1,60+q*7) for q in range(8)];s.dr(3,49,110);s.dr(3,36,115);s.dr(1,49,80)
st('f_sieg',118,sieg)
def aus(s):
    s.prog(0,57,105,60,50);s.prog(1,45,90,70,50);s.prog(2,58,100,64,40)
    for t,p,d in((0,'D4',.6),(.75,'C#4',.6),(1.5,'C4',.6),(2.25,'B3',2)): s.note(0,t,n(p),d,96);s.note(0,t,n(p)-5,d,84);s.note(2,t,n(p)-24,d,90)
    s.note(1,2.25,n('B2'),1,90)
st('f_aus',104,aus)
def stern(s):
    s.prog(0,9,105,64,80);s.prog(1,46,100,50,80);s.prog(2,49,80,64,90)
    for q,p in enumerate('E5 G5 B5 D6 E6 G6 B6 E7'.split()): s.note(0,q*.125,n(p),1.5,80+q*4);s.note(1,q*.125,n(p)-12,1.5,80)
    for p in 'E4 G#4 B4 E5 G#5'.split(): s.note(2,1,n(p),2.2,90)
    s.dr(1,81,90);s.dr(0,84,90)
st('f_stern',110,stern)
def enth(s):
    s.prog(0,47,120,64,60);s.prog(1,61,110,64,60);s.prog(2,48,90,64,60)
    for p in 'D4 A4 D5 F#5 A5'.split(): s.note(1,0,n(p),1.4,112);s.note(2,0,n(p),1.8,96)
    s.note(0,0,38,1,122);s.dr(0,49,112);s.dr(0,36,118)
st('f_enthuellt',100,enth)
def thema(s):
    s.prog(0,61,108,64,50);s.prog(1,48,92,64,60);s.prog(2,9,86,80,70);s.prog(3,47,115,64,50)
    for t,c,d in((0,'D4 F#4 A4',.2),(.25,'D4 F#4 A4',.2),(.5,'E4 G4 C5',.45),(1,'F#4 A4 D5 F#5',1.8)):
        for p in c.split(): s.note(0,t,n(p),d,108);s.note(1,t,n(p)+12,d,78)
    for q in range(6): s.note(2,1+q*.125,n('D6')+[0,4,7,12,7,12][q],.6,78)
    s.note(3,1,38,1,116);s.dr(1,49,95)
st('f_thema',120,thema)
def wirbel(s):
    for q in range(56): s.dr(q*.125/2,38,34+q*1.35)
st('f_wirbel',72,wirbel)
json.dump({k:round(v,5) for k,v in M.items()},open('snd/loops.json','w'));print(M)
