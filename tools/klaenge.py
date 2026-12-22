"""Schneidet die echten Kuechenaufnahmen (FSD50K, nur CC0) zu Spielklaengen. Aufruf: python3 tools/klaenge.py ROHORDNER"""
import sys,subprocess as sp,numpy as np,json
from scipy.io import wavfile
from scipy.signal import butter,sosfilt
D=sys.argv[1];SR=44100
def lade(i): 
    x=np.frombuffer(sp.run(['ffmpeg','-v','error','-i',f'{D}/{i}.wav','-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,np.float32).astype(float);return sosfilt(butter(2,60,'hp',fs=SR,output='sos'),x)
def schreib(n,x,pk=.85,br='80k'):
    x=x/np.abs(x).max()*pk;wavfile.write(f'{D}/_t.wav',SR,(x*32767).astype(np.int16));sp.run(['ffmpeg','-y','-v','error','-i',f'{D}/_t.wav','-b:a',br,f'snd/{n}.mp3'],check=True)
def onsets(x,abst=.18,rel=.25):
    h=256;e=np.array([np.abs(x[i:i+h]).max() for i in range(0,len(x)-h,h)]);o=[];l=-9e9
    for k in range(2,len(e)):
        if e[k]>rel*e.max() and e[k]>2.2*e[max(0,k-4):k-1].mean() and (k-l)*h/SR>abst: o.append(k*h);l=k
    return o
def treffer(n,i,anz,dauer=.35,**k):
    x=lade(i);o=onsets(x,**k);o=sorted(o,key=lambda q:-np.abs(x[q:q+2000]).max())[:anz];print(n,i,'Treffer',len(o))
    for j,q in enumerate(o): y=x[max(0,q-300):q+int(dauer*SR)].copy();f=min(len(y),int(.08*SR));y[-f:]*=np.linspace(1,0,f);schreib(f'{n}{j+1}',y)
    return len(o)
def einmal(n,i,a=0,d=None,fade=.15,pk=.85):
    x=lade(i);w=np.where(np.abs(x)>np.abs(x).max()*.03)[0][0] if a==0 else int(a*SR);x=x[max(0,w-200):];x=x[:int(d*SR)] if d else x;x=x.copy();f=min(len(x),int(fade*SR));x[-f:]*=np.linspace(1,0,f);schreib(n,x,pk)
L={}
def loop(n,i,a,d,pk=.6):
    """nahtlos: Ende in den Anfang geblendet, periodisch verlaengert, Schleife ab 0,1 s"""
    x=lade(i);N=int(d*SR);f=int(.5*SR);y=x[int(a*SR):int(a*SR)+N+f]
    if len(y)<N+f: N=len(y)-f
    # grobe Pegelschwankung glaetten
    e=np.sqrt(np.convolve(y**2,np.ones(SR//2)/(SR//2),'same'))+1e-5;y=y*(np.median(e)/e)**.6
    z=y[:N].copy();r=np.sqrt(np.linspace(0,1,f));z[:f]=z[:f]*r+y[N:N+f]*r[::-1];z=np.tanh(z/np.percentile(np.abs(z),99.7)*.9);t=int(.1*SR);schreib(n,np.concatenate([z[-t:],z,z[:t*3]]),pk);L[n]=round(N/SR,5)
C={}
C['schnitt']=treffer('schnitt',360788,4,.22,abst=.12)
loop('l_braten',417995,1,7);loop('l_kochen',415893,2,7);loop('l_fritte',341937,.5,5.8);loop('l_ofen',411532,3,6);loop('l_mixer',340833,0,2.6);loop('l_flamme',387924 if 0 else 108842,2,6);loop('l_ruehren',376862,1,5.5);loop('l_uhr',209698,1,6)
einmal('zisch',405755,0,1.8,.8);einmal('zuendung',386385);einmal('muehle',419991,0,.8);einmal('prise',388692,0,.35,.15)
einmal('ofen_auf',400687,0,1.2);einmal('ofen_zu',400686,0,1.2);einmal('ding',264152);einmal('ding2',190582);einmal('schublade',427300,0,.9);einmal('glas',413645,0,1.0)
for j,i in enumerate((406427,406428,406430,406441)): einmal(f'besteck{j+1}',i,0,.6)
einmal('loeffel',376854,0,1.2);einmal('biss1',398764,0,.9);einmal('biss2',275015,0,.9);einmal('biss4',181271,0,.9);einmal('biss3',244243,0,.9);einmal('knusper',406336,0,.6)
einmal('applaus',361552,0,5.5,2);einmal('jubel',397434,0,6,2.5);einmal('jubel2',182571,0,5,2);einmal('raunen',324895,0,3,1);einmal('lachen',262974,0,4,1.5)
einmal('glocke',396423,0,1.5,.6);einmal('wusch1',402196);einmal('wusch2',402262);einmal('wusch3',402238,0,1);einmal('muenzen',388547);einmal('korken',434143,0,.6);einmal('verbrannt',133448,0,1.4,.6)
json.dump(L,open('snd/loops_k.json','w'));print(C,L)
