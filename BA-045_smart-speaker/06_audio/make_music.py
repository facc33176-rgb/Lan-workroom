# 原创音乐：120 BPM，36 秒，72 拍。全部由本脚本用正弦、噪声合成，无采样。用法：python music.py 输出.wav
import numpy as np,sys,wave
SR=48000; BPM=120; B=60/BPM; DUR=36.0; N=int(SR*DUR); rng=np.random.default_rng(7)
dry=np.zeros((2,N+SR*4)); wet=np.zeros_like(dry); duck=np.ones(N+SR*4)
hz=lambda m:440*2**((m-69)/12)
def put(t,x,g=1,pan=0,send=0):
    i=int(round(t*SR)); x=x[:dry.shape[1]-i]
    for c,k in((0,np.cos((pan+1)*np.pi/4)),(1,np.sin((pan+1)*np.pi/4))):
        dry[c,i:i+len(x)]+=x*g*k; wet[c,i:i+len(x)]+=x*g*k*send
def T(d): return np.arange(int(d*SR))/SR
def fade(x,a=.004,r=.02):
    n=min(int(a*SR),len(x)//2); m=min(int(r*SR),len(x)//2); x[:n]*=np.linspace(0,1,n); x[-m:]*=np.linspace(1,0,m); return x
def lp(x,f0): # 频域低通，平滑滚降
    X=np.fft.rfft(x); f=np.fft.rfftfreq(len(x),1/SR); return np.fft.irfft(X/(1+(f/f0)**4),len(x))
def hp(x,f0):
    X=np.fft.rfft(x); f=np.fft.rfftfreq(len(x),1/SR); return np.fft.irfft(X*(f/f0)**4/(1+(f/f0)**4),len(x))
def kick():
    t=T(.38); return fade(np.sin(2*np.pi*(46*t+(110/28)*(1-np.exp(-28*t))))*np.exp(-9*t),.001)
def clap():
    t=T(.22); n=hp(rng.normal(size=len(t)),1100); e=sum(np.exp(-90*np.clip(t-d,0,None))*(t>=d) for d in(0,.011,.022))*.35+np.exp(-24*t)*.5; return fade(n*e*.32,.001)
def hat(d=.05): t=T(d); return fade(hp(rng.normal(size=len(t)),7000)*np.exp(-t*3.2/d)*.2,.001)
def pluck(m,d=.7):
    t=T(d); f=hz(m); return fade(sum(np.sin(2*np.pi*f*k*t)*np.exp(-(4.5+3.2*k)*t)/k**1.3 for k in(1,2,3,4))*.5,.002)
def pad(ms,d):
    t=T(d); x=sum(np.sin(2*np.pi*hz(m)*(1+dt)*t+p)+.35*np.sin(4*np.pi*hz(m)*(1+dt)*t) for m in ms for dt,p in((-.0018,0),(.0021,1.7)))/len(ms); return fade(x*.25,.5,.7)
def bass(m,d): t=T(d); f=hz(m); return fade(np.tanh(1.5*np.sin(2*np.pi*f*t)+.35*np.sin(4*np.pi*f*t))*.5,.006,.05)
CH=[((57,60,64,71),33),((53,60,64,69),29),((55,60,64,67),36),((55,59,62,69),31)]   # Am9 Fmaj7 C G
HIT=[1,.55,.8,.62]
for bar in range(18):
    ms,rt=CH[bar%4] if bar<17 else CH[0]; t0=bar*4*B; quiet=bar==0; tight=7<=bar<9 or bar==9
    put(t0,pad(ms,4*B+.7),.42,0,.7)
    if bar>=1:
        for s,d in((0,1.4),(1.5,.45),(2.5,1.3)) if bar<17 else((0,3.6),): put(t0+s*B,bass(rt,d*B),.34)
    seq=[0,2,1,3,2,1,3,2]; reg=12 if bar%2==0 else 24
    for i in range(8):
        if bar==0 and i%4: continue
        if bar==17 and i: continue
        put(t0+i*B/2,pluck(ms[seq[i]]+reg),.20*(1 if i%2==0 else .7),.45*(-1)**i,.55)
    for q in range(4):
        t=t0+q*B; v=HIT[q]*(.25 if quiet else 1)
        if bar==17 and q: break
        if quiet: put(t,kick(),.35*v); continue
        put(t,kick(),.78*(.6+.4*v)*(.55 if tight else 1)); i=int(t*SR); n=int(.24*SR); duck[i:i+n]=np.minimum(duck[i:i+n],1-.45*np.exp(-np.arange(n)/(.07*SR)))
        if q%2 and bar>=3: put(t,clap(),.55 if not tight else .3,0,.25)
        if bar>=3:
            for s,g in((.5,.6),(.25,.25),(.75,.3)): put(t+s*B,hat(.07 if s==.5 else .04),g,.3)
# 镜头切换前的上扬气流
for beat in(12,28,38,50,62):
    d=1.0; t=T(d); n=lp(hp(rng.normal(size=len(t)),500),6000); put(beat*B-d,fade(n*(t/d)**3*.5,.01,.03),.22,0,.4)
# 混响：指数衰减噪声卷积
L=int(2.2*SR); tl=np.arange(L)/SR
for c in(0,1):
    ir=hp(rng.normal(size=L)*np.exp(-2.8*tl),250); ir=lp(ir,5200); ir/=np.sqrt((ir**2).sum()); n=wet.shape[1]+L; r=np.fft.irfft(np.fft.rfft(wet[c],n)*np.fft.rfft(ir,n),n)[:wet.shape[1]]; dry[c]+=r*.55
x=(dry*(.55+.45*duck))[:,:N]; x=np.tanh(x/np.percentile(abs(x),99.9)*.8); x*=10**(-1.5/20)/abs(x).max(); k=int(1.2*SR); x[:,-k:]*=np.linspace(1,0,k)**1.5
w=wave.open(sys.argv[1],'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x.T*32767).round().astype('<i2').tobytes()); w.close()
