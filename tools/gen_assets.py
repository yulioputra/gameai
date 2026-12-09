"""Membuat semua gambar PNG di assets/images (latar dunia, efek, tekstur, lencana, logo, ikon). Jalankan: python3 tools/gen_assets.py"""
import numpy as np, os, math
from PIL import Image, ImageDraw, ImageFilter, ImageFont
R=os.path.join(os.path.dirname(__file__),'..','assets','images'); rs=np.random.RandomState(7)
GRAIN=int(os.environ.get('GRAIN','3'))
def hx(s): s=s.lstrip('#'); return np.array([int(s[i:i+2],16) for i in (0,2,4)],float)
W,H=1280,720
WORLDS=[('green_hills','#7ec8ff','#d8f1ff','#4aa35a',0),('desert_kingdom','#ffcf7a','#fff1c9','#c99a45',0),('frozen_mountain','#9fd4ff','#eaf7ff','#cfe8f7',0),('jungle_adventure','#6cc58a','#c8f0c0','#1f7a3f',0),('volcano_island','#d9694a','#ffb978','#3a2420',0),('sky_kingdom','#5aa9ff','#e2f2ff','#a9d6ff',0),('dark_forest','#2a2f4a','#4a5578','#18261a',1),('crystal_world','#8f6bd6','#e0c8ff','#6a46a8',1),('glub_fortress','#555a66','#8a8f9c','#2e2e36',0),('final_kingdom','#38122e','#a43a5f','#1c0f1a',1)]
def ridge(seed,base,amp,n=5):
    r=np.random.RandomState(seed); x=np.linspace(0,1,W); y=np.zeros(W)
    for i in range(n): y+=r.uniform(.4,1)/(i+1)*np.sin(x*math.pi*2*(i+1.3)*r.uniform(.8,1.6)+r.uniform(0,6.28))
    return base+amp*y
def bg(i,n,top,bot,gc,night):
    t=np.linspace(0,1,H)[:,None,None]; img=hx(top)*(1-t)+hx(bot)*t; img=np.tile(img,(1,W,1)).astype(float)
    yy,xx=np.mgrid[0:H,0:W]; cx,cy=W*(.25+.5*(i%3)/2),H*.32
    d=np.hypot(xx-cx,yy-cy)/ (W*.35); glow=np.clip(1-d,0,1)**2.2
    sc=np.array([200,210,255.]) if night else np.array([255,245,200.])
    img+=glow[...,None]*sc*.45
    if night:
        for _ in range(180):
            sx,sy=rs.randint(0,W),rs.randint(0,int(H*.6)); img[max(sy-1,0):sy+1,max(sx-1,0):sx+1]=255*rs.uniform(.6,1)
    for L,(base,amp,al) in enumerate([(H*.62,H*.07,.35),(H*.72,H*.08,.55),(H*.82,H*.06,.8)]):
        ry=ridge(i*10+L,base,amp)[None,:]; m=(yy>=ry)[...,None]; col=hx(gc)*(.55+.2*L)+hx(bot)*(.45-.15*L)*(0 if night else 1)
        img=np.where(m,img*(1-al)+col*al,img)
    img+=rs.normal(0,GRAIN,(H,W,1))
    return Image.fromarray(np.clip(img,0,255).astype('uint8'))
for i,(n,a,b,g,ni) in enumerate(WORLDS,1):
    im=bg(i,n,a,b,g,ni); im.save(f'{R}/backgrounds/world{i:02d}_{n}.png',optimize=False); im.resize((480,270),Image.LANCZOS).save(f'{R}/thumbs/world{i:02d}_{n}_thumb.png')
def radial(s,p=2.0):
    y,x=np.mgrid[0:s,0:s]; d=np.hypot(x-s/2+.5,y-s/2+.5)/(s/2); return np.clip(1-d,0,1)**p
def rgba(a,col=(255,255,255)):
    s=a.shape[0]; o=np.zeros(a.shape+(4,),'uint8'); o[...,:3]=col; o[...,3]=np.clip(a*255,0,255); return Image.fromarray(o)
E=R+'/effects'
rgba(radial(256,2.2)).save(E+'/glow_soft_256.png'); rgba(radial(128,1.2)).save(E+'/glow_core_128.png')
y,x=np.mgrid[0:512,0:512]; d=np.hypot(x-255.5,y-255.5)/256
rgba(np.exp(-((d-.82)/.07)**2)*(d<1)).save(E+'/shockwave_ring_512.png'); rgba(np.exp(-((d-.6)/.18)**2)*(d<1)*.9).save(E+'/shockwave_thick_512.png')
a=np.zeros((256,256)); yy,xx=np.mgrid[0:256,0:256]; dx,dy=np.abs(xx-127.5),np.abs(yy-127.5)
a=np.maximum(np.exp(-(dy/3.0)**2-(dx/60)**2*.3)*np.clip(1-dx/128,0,1),np.exp(-(dx/3.0)**2-(dy/60)**2*.3)*np.clip(1-dy/128,0,1))+radial(256,3)*.7
rgba(np.clip(a,0,1)).save(E+'/spark_star_256.png')
for k in range(3):
    n=np.zeros((256,256)); 
    for o in (4,8,16,32): n+=np.kron(rs.rand(256//o+1,256//o+1),np.ones((o,o)))[:256,:256]/o**.3
    n=(n-n.min())/(n.max()-n.min()); rgba(np.clip(n*1.4-.2,0,1)*radial(256,.8)).filter(ImageFilter.GaussianBlur(3)).save(E+f'/smoke_puff_{k+1}_256.png')
S=1024; y,x=np.mgrid[0:S,0:S]; ang=np.arctan2(y-S/2,x-S/2); d=np.hypot(x-S/2,y-S/2)/(S/2)
rgba(np.clip((np.sin(ang*14)*.5+.5)**3*np.clip(1-d,0,1)**.8,0,1)*.9).save(E+'/god_rays_1024.png')
vy,vx=np.mgrid[0:540,0:960]; vd=np.hypot((vx-480)/480,(vy-270)/270)/1.41; rgba(np.clip((vd-.45)*1.2,0,.75)**1.2,(5,8,25)).save(E+'/vignette_960x540.png')
rgba(radial(256,1.0)*np.clip(np.sin(ang[:256,:256]*0)+1,0,1)).save(E+'/flare_256.png')
streak=np.zeros((64,512)); yy,xx=np.mgrid[0:64,0:512]; streak=np.exp(-((yy-31.5)/6)**2)*np.clip(xx/512,0,1)**1.5; rgba(streak).save(E+'/speed_streak_512x64.png')
for k in range(4):
    sh=np.zeros((128,128)); im=Image.new('L',(128,128),0); dr=ImageDraw.Draw(im); c=64; pts=[(c+math.cos(j/7*6.28+k)*r_,c+math.sin(j/7*6.28+k)*r_) for j,r_ in enumerate(rs.uniform(24,56,7))]; dr.polygon(pts,fill=255); rgba(np.array(im.filter(ImageFilter.GaussianBlur(1)))/255.).save(E+f'/debris_chip_{k+1}_128.png')
T=R+'/textures'
def tex(name,base,fn):
    n=np.zeros((256,256))
    for o in (2,4,8,16,32): n+=np.kron(rs.rand(256//o,256//o),np.ones((o,o)))/o**.4
    n=(n-n.min())/(n.max()-n.min()); img=np.tile(hx(base),(256,256,1))*(0.7+.5*n[...,None]); img=fn(img,n); Image.fromarray(np.clip(img,0,255).astype('uint8')).save(f'{T}/{name}_256.png')
def wood(i,n):
    g=np.sin(np.arange(256)[None,:]*.35+n*5)*14; return i+g[...,None]
def stone(i,n): return i*(0.8+.25*(n>.55)[...,None])
def ice(i,n): return i*.6+np.array([150,200,235.])*.5+n[...,None]*20
def glass(i,n): return i*.3+np.array([190,230,245.])*.7
def metal(i,n):
    i=i+np.sin(np.arange(256)[:,None]*1.6)[...,None]*6
    for p in (24,232):
        for q in (24,232): i[p-5:p+5,q-5:q+5]=(70,76,88)
    return i
def tnt(i,n):
    i[:,:]=(190,40,35)*(0.85+.2*n[...,None]); i[100:156,:]=(235,235,225); return i
for nm,b,f in [('wood','#c68642',wood),('stone','#8d8d95',stone),('ice','#a8e1ff',ice),('glass','#cdeeff',glass),('metal','#6b7a8f',metal),('tnt','#d32f2f',tnt)]: tex(nm,b,f)
def font(s):
    for p in ('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf','/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf'):
        if os.path.exists(p): return ImageFont.truetype(p,s)
    return ImageFont.load_default()
B=R+'/badges'
for k,(n,col,gl) in enumerate([('glub_pertama','#e53935','1'),('pembasmi','#fb8c00','50'),('sempurna','#fdd835','3★'),('raja_pertama','#8e24aa','K'),('ledakan','#d32f2f','TNT'),('juragan','#43a047','$'),('penyelamat','#1e88e5','100')],1):
    im=Image.new('RGBA',(256,256),(0,0,0,0)); d=ImageDraw.Draw(im); d.ellipse((8,8,248,248),fill='#3a2a12'); d.ellipse((20,20,236,236),fill='#f5c518'); d.ellipse((38,38,218,218),fill=col)
    for r_ in range(0,60,6): d.arc((38+r_,38+r_,218-r_,218-r_),200,320,fill=(255,255,255,40),width=3)
    f=font(86 if len(gl)<3 else 58); w=d.textlength(gl,font=f); d.text((128-w/2,128-f.size*.6),gl,font=f,fill='white',stroke_width=4,stroke_fill='#00000066'); im.save(f'{B}/badge_{k:02d}_{n}_256.png')
L=Image.new('RGBA',(1024,384),(0,0,0,0)); d=ImageDraw.Draw(L)
for t_,yv,sz,col in [('BIRD SLING',20,150,'#ffd23f'),('ADVENTURE',190,120,'#ff5a3c')]:
    f=font(sz); w=d.textlength(t_,font=f); d.text((512-w/2,yv),t_,font=f,fill=col,stroke_width=12,stroke_fill='#2b1200')
L.save(R+'/logo/logo_title_1024x384.png')
print('ok (ikon: jalankan tools/gen_icons.py)')
