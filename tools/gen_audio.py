# Membuat ulang semua musik & efek suara: python3 tools/gen_audio.py
import numpy as np, wave, os
R=22050; ROOT=os.path.join(os.path.dirname(__file__),'..','assets','audio')
rng=np.random.default_rng(7)
t=lambda d: np.arange(int(R*d))/R
hz=lambda m: 440*2**((m-69)/12)
def env(x,a=.005,r=.03):
    na,nr=int(R*a),int(R*r); x[:na]*=np.linspace(0,1,na); x[-nr:]*=np.linspace(1,0,nr); return x
def tone(f,d,h=((1,1,6),),a=.005):   # h: (harmonik, keras, peluruhan)
    x=t(d); return env(sum(v*np.sin(2*np.pi*f*k*x)*np.exp(-x*q) for k,v,q in h),a)
MAR=((1,1,7),(4,.22,18),(10,.05,30))   # marimba
BELL=((1,1,5),(2.76,.35,8),(5.4,.12,14))
BASS=((1,1,4),(2,.25,7))
PAD=((1,1,.4),(2,.15,.6),(1.003,.7,.4))
def noise(d,low,q):   # desis tersaring
    n=rng.standard_normal(int(R*d)); k=max(1,int(low)); n=np.convolve(n,np.ones(k)/k,'same')
    return env(n*np.exp(-t(d)*q))
def sweep(f0,f1,d,q):
    f=np.geomspace(f0,f1,int(R*d)); return env(np.sin(2*np.pi*np.cumsum(f)/R)*np.exp(-t(d)*q))
def put(buf,x,at,g=1,loop=False):
    i=int(at*R); idx=np.arange(i,i+len(x))
    if loop: np.add.at(buf,idx%len(buf),x*g)
    elif i<len(buf): buf[i:i+len(x)]+=x[:len(buf)-i]*g
def save(path,x,peak):
    x=x/max(1e-9,np.abs(x).max())*peak
    with wave.open(os.path.join(ROOT,path),'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(R); w.writeframes((x*32767).astype('<i2').tobytes())
def mix(d,*parts):
    b=np.zeros(int(R*d))
    for x,at,g in parts: put(b,x,at,g)
    return b
def jingle(notes,step,h,d=.6):
    return mix(step*len(notes)+d,*[(tone(hz(n),d,h),i*step,1) for i,n in enumerate(notes)])
sfx={
 'click':(tone(hz(84),.07,((1,1,50),(2,.3,70))),.45),
 'launch':(mix(.45,(sweep(110,420,.18,9),0,1),(noise(.4,4,7)*np.sin(np.pi*t(.4)/.4),.05,1.1)),.7),
 'hit':(mix(.16,(sweep(210,80,.14,28),0,1),(noise(.08,8,55),0,.9)),.6),
 'break':(mix(.4,(noise(.12,3,30),0,1),(sweep(180,90,.15,22),0,.8),*[(noise(.06,2,70),.04+i*.045,.6-i*.08) for i in range(6)]),.65),
 'pig':(mix(.34,(sweep(520,190,.16,10),0,1),(sweep(300,760,.14,14),.13,.7),(noise(.1,5,40),0,.5)),.65),
 'boom':(mix(1.0,(sweep(120,32,.9,4),0,1),(noise(1.0,30,4.5),0,3),(noise(.2,4,22),0,.6)),.9),
 'coin':(mix(.55,(tone(hz(83),.12,BELL),0,.8),(tone(hz(88),.47,BELL),.08,1)),.55),
 'skill':(mix(.6,(sweep(330,1320,.28,4),0,.6),*[(tone(hz(n),.35,BELL),.08+i*.05,.5) for i,n in enumerate((72,76,79,84))]),.65),
 'wrong':(mix(.45,(tone(hz(55),.2,MAR),0,1),(tone(hz(50),.3,MAR),.14,1)),.6),
 'win':(mix(1.9,(jingle((72,76,79,84),.13,MAR),0,1),*[(tone(hz(n),1.2,BELL),.62,.45) for n in (72,76,79,84)]),.7),
 'lose':(jingle((67,64,62,55),.24,MAR,.8),.65)}
for n,(x,p) in sfx.items(): save(f'sfx/{n}.wav',x,p)
MAJ=(0,2,4,5,7,9,11); MIN=(0,2,3,5,7,8,10); HAR=(0,2,3,5,7,8,11); DOR=(0,2,3,5,7,9,10)
# nama: (nada dasar, tangga nada, tempo, akor, instrumen, drum)
M={'menu':(60,MAJ,104,(0,4,5,3),MAR,1),'world1':(62,MAJ,112,(0,3,4,0),MAR,1),'world2':(57,HAR,100,(0,3,4,0),MAR,1),
 'world3':(64,MAJ,88,(0,5,3,4),BELL,0),'world4':(55,DOR,116,(0,3,0,4),MAR,2),'world5':(52,HAR,120,(0,5,3,4),MAR,2),
 'world6':(65,MAJ,96,(0,2,3,4),BELL,1),'world7':(57,MIN,84,(0,5,3,4),BELL,0),'world8':(61,DOR,92,(0,3,5,4),BELL,0),
 'world9':(50,MIN,118,(0,5,6,4),MAR,2),'world10':(48,HAR,124,(0,3,5,4),MAR,2),'boss':(45,HAR,138,(0,0,5,4),MAR,2),
 'ending':(60,MAJ,92,(0,3,4,0),BELL,1)}
kick=sweep(130,45,.16,20); shk=noise(.06,1,75); snare=noise(.12,2,32)
for seed,(name,(root,sc,bpm,prog,ins,drum)) in enumerate(M.items()):
    r=np.random.default_rng(seed+3); b=60/bpm; buf=np.zeros(int(R*b*32))
    note=lambda deg,o=0: hz(root+sc[deg%7]+12*(deg//7+o))
    motif=[int(v) for v in r.choice([0,2,4,2,4,7,1],8)]   # motif diulang agar mudah diingat
    for bar in range(8):
        ch=prog[bar%4]; s=bar*4*b
        for k in (0,2,4): put(buf,env(tone(note(ch+k),4*b,PAD,.25),.25,.3),s,.09,True)
        for i,k in enumerate((0,4,0,4)): put(buf,tone(note(ch+k,-1),b*.9,BASS),s+i*b,.34 if i%2==0 else .22,True)
        for i in range(8):
            if (i in (1,5) and bar%2==0) or (i==7 and bar%4!=3): continue
            deg=ch+motif[(i+(4 if bar%4==3 else 0))%8]
            if bar%4==3 and i>5: deg=ch
            put(buf,tone(note(deg,1),.7,ins),s+i*b/2,.3 if i%2==0 else .2,True)
        if drum:
            for i in range(8):
                put(buf,shk,s+i*b/2,.035 if i%2 else .018,True)
                if i in (0,4): put(buf,kick,s+i*b/2,.3,True)
                if drum==2 and i in (2,6): put(buf,snare,s+i*b/2,.11,True)
    save(f'music/{name}.wav',buf,.7)
