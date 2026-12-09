"""Membuat sprite musuh orisinal (Glub) di assets/characters/monsters. Jalankan: python3 tools/gen_monsters.py"""
import os, math
from PIL import Image, ImageDraw, ImageFont
OUT=os.path.join(os.path.dirname(__file__),'..','assets','characters','monsters')
os.makedirs(OUT,exist_ok=True)
S=1024; OL=(42,28,70,255); WH=(255,255,255,255)
def font(sz):
    for p in ('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf','/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf'):
        if os.path.exists(p): return ImageFont.truetype(p,sz)
    return ImageFont.load_default()
def lt(c,k): return tuple(min(255,int(v+(255-v)*k)) for v in c[:3])+(255,)
def dk(c,k): return tuple(int(v*(1-k)) for v in c[:3])+(255,)
class Cv:
    def __init__(s): s.im=Image.new('RGBA',(S,S),(0,0,0,0)); s.d=ImageDraw.Draw(s.im)
    def ell(s,box,fill,lw=24): s.d.ellipse(box,fill=fill,outline=OL,width=lw)
    def poly(s,pts,fill,lw=18):
        s.d.polygon(pts,fill=fill); s.d.line(pts+[pts[0]],fill=OL,width=lw,joint='curve')
        for x,y in pts: s.d.ellipse((x-lw/2,y-lw/2,x+lw/2,y+lw/2),fill=OL)
    def line(s,pts,w,col=OL):
        s.d.line(pts,fill=col,width=w,joint='curve')
        for x,y in (pts[0],pts[-1]): s.d.ellipse((x-w/2,y-w/2,x+w/2,y+w/2),fill=col)
    def glow(s,box,a=90):
        L=Image.new('RGBA',(S,S),(0,0,0,0)); ImageDraw.Draw(L).ellipse(box,fill=(255,255,255,a)); s.im.alpha_composite(L)
    def eye(s,cx,cy,r,look=(10,8),pc=OL):
        s.ell((cx-r,cy-r,cx+r,cy+r),WH,14); pr=r*.52
        s.d.ellipse((cx+look[0]-pr,cy+look[1]-pr,cx+look[0]+pr,cy+look[1]+pr),fill=pc)
        g=pr*.38; s.d.ellipse((cx+look[0]-pr*.1,cy+look[1]-pr*.7,cx+look[0]-pr*.1+g*1.6,cy+look[1]-pr*.7+g*1.6),fill=WH)
    def brows(s,y,dx,w=120,tilt=45,th=30):
        for sg in (-1,1):
            s.line([(512+sg*(dx+w/2),y-tilt/2*0-tilt),(512+sg*(dx-w/2),y+0)],th)
    def mouth(s,cx,cy,w,teeth=2):
        s.d.chord((cx-w,cy-w*.45,cx+w,cy+w*.55),0,180,fill=OL)
        if teeth==2:
            for sg in(-1,1):
                x=cx+sg*w*.5; s.d.polygon([(x-20,cy+w*.05),(x+20,cy+w*.05),(x,cy+w*.05+44)],fill=WH)
        elif teeth>2:
            n=teeth
            for i in range(n):
                x=cx-w*.75+i*(w*1.5)/(n-1); s.d.polygon([(x-17,cy+w*.03),(x+17,cy+w*.03),(x,cy+w*.03+34)],fill=WH)
    def save(s,name,size=288):
        im=s.im.crop(s.im.getbbox()); m=max(im.size); sq=Image.new('RGBA',(m,m),(0,0,0,0)); sq.alpha_composite(im,((m-im.width)//2,(m-im.height)//2))
        sq=sq.resize((size,size),Image.LANCZOS); sq.save(os.path.join(OUT,name))
BODY=(172,262,852,852)
def body(c,col,box=BODY,belly=True):
    c.ell(box,col,26)
    x0,y0,x1,y1=box; w=x1-x0
    if belly:
        c.d.ellipse((x0+w*.2,y1-(y1-y0)*.36,x1-w*.2,y1-30),fill=lt(col,.45))
        c.d.arc((x0+13,y0+13,x1-13,y1-13),0,360,fill=OL,width=26)
    c.glow((x0+90,y0+60,x0+330,y0+190))
def face(c,y=545,r=76,dx=118,teeth=2,mouth=True):
    c.eye(512-dx,y,r,(12,8)); c.eye(512+dx,y,r,(-12,8)); c.brows(y-r-22,dx,110,40)
    if mouth: c.mouth(512,y+r+68,100,teeth)
def blob():
    c=Cv(); body(c,(150,90,215)); face(c); return c
def cyclops():
    c=Cv(); 
    for sg in(-1,1): c.ell((512+sg*300-70,300-0,512+sg*300+70,440),(70,190,200,255),18)
    body(c,(70,190,200)); c.eye(512,500,130,(0,10)); c.line([(380,350),(512,375),(644,350)],38); c.mouth(512,690,150,5); return c
def horned():
    c=Cv(); H=(250,235,200,255)
    for sg in(-1,1): c.poly([(512+sg*250,400),(512+sg*320,140),(512+sg*130,290)],H,20)
    body(c,(250,150,60)); face(c); return c
def spiky():
    c=Cv(); P=(180,40,120,255)
    for i in range(7):
        a=math.radians(200+i*23.3); cx,cy=512+math.cos(a)*300,560+math.sin(a)*250; o=math.radians(200+i*23.3)
        c.poly([(512+math.cos(a-.17)*330,560+math.sin(a-.17)*270),(512+math.cos(a)*470,560+math.sin(a)*400),(512+math.cos(a+.17)*330,560+math.sin(a+.17)*270)],P,18)
    body(c,(235,90,160)); face(c,540,70,115,3); return c
def helmet():
    c=Cv(); body(c,(120,100,230),belly=True); G=(150,160,180,255)
    c.d.pieslice((172,250,852,850),180,360,fill=G,outline=OL,width=26); c.d.rectangle((160,540,864,600),fill=dk(G,.15)); c.d.line((172,540,852,540),fill=OL,width=18); c.d.line((172,600,852,600),fill=OL,width=18)
    c.d.rectangle((486,262,538,540),fill=lt(G,.25)); c.d.line((486,262,486,540),fill=OL,width=14); c.d.line((538,262,538,540),fill=OL,width=14)
    for x in(300,724): c.d.ellipse((x-17,555,x+17,589),fill=lt(G,.5),outline=OL,width=6)
    c.eye(394,672,64,(10,6)); c.eye(630,672,64,(-10,6)); c.mouth(512,780,64,0); return c
def masked():
    c=Cv(); body(c,(70,90,190),belly=False); c.d.rounded_rectangle((172,455,852,640),40,fill=OL)
    R=(230,60,60,255); c.poly([(850,540),(960,470),(940,560)],R,14); c.poly([(850,560),(965,600),(930,650)],R,14)
    for sg in(-1,1):
        x=512+sg*125; c.d.ellipse((x-62,508,x+62,590),fill=WH); c.d.ellipse((x-26+(-sg*6),522,x+26+(-sg*6),582),fill=OL)
        c.d.polygon([(x-sg*70,470),(x+sg*70,520),(x+sg*70,470)],fill=OL)
    c.mouth(512,730,70,0); c.glow((260,320,480,420)); return c
def armor():
    c=Cv(); ST=(140,155,178,255); body(c,ST,belly=False)
    c.d.pieslice((172,250,852,850),180,360,fill=lt(ST,.2),outline=OL,width=26); c.d.line((512,262,512,420),fill=OL,width=16)
    c.d.rounded_rectangle((262,440,762,640),36,fill=(30,24,48,255),outline=OL,width=14)
    for sg in(-1,1):
        x=512+sg*125; c.d.ellipse((x-42,505,x+42,575),fill=(255,214,70,255)); c.d.ellipse((x-16,520,x+16,560),fill=(255,250,200,255))
    for i in range(4): c.d.line((372+i*90,700,372+i*90,790),fill=OL,width=18)
    for x,y in((230,520),(794,520),(230,760),(794,760),(330,330),(694,330)): c.d.ellipse((x-17,y-17,x+17,y+17),fill=lt(ST,.5),outline=OL,width=6)
    c.glow((250,300,470,380),70); return c
def tnt():
    c=Cv(); R=(225,62,52,255); box=(190,300,834,860); c.line([(512,310),(545,230),(610,200),(650,140)],22,(110,70,30,255))
    c.d.rectangle((470,285,556,335),fill=OL)
    body(c,R,box,belly=False)
    L=Image.new('RGBA',(S,S),(0,0,0,0)); (lambda D:(D.rectangle((190,620,834,750),fill=(242,236,224,255)),D.line((190,620,834,620),fill=OL,width=14),D.line((190,750,834,750),fill=OL,width=14)))(ImageDraw.Draw(L))
    M=Image.new('L',(S,S),0); ImageDraw.Draw(M).ellipse((203,313,821,847),fill=255); c.im.paste(L,(0,0),Image.composite(L.split()[3],Image.new('L',(S,S),0),M))
    f=font(100); w=c.d.textlength('TNT',font=f); c.d.text((512-w/2,632),'TNT',font=f,fill=(190,40,35,255))
    c.eye(405,500,68,(10,8)); c.eye(619,500,68,(-10,8)); c.brows(430,107,100,38)
    sx,sy=655,128; c.poly([(sx,sy-60),(sx+20,sy-20),(sx+60,sy),(sx+20,sy+20),(sx,sy+60),(sx-20,sy+20),(sx-60,sy),(sx-20,sy-20)],(255,220,60,255),10); c.glow((200,320,420,420),70); return c
def strong():
    c=Cv(); H=(240,228,195,255)
    for sg in(-1,1): c.poly([(512+sg*300,380),(512+sg*420,120),(512+sg*160,290)],H,22)
    body(c,(92,76,170),(130,250,894,870)); c.eye(372,540,72,(12,8)); c.eye(652,540,72,(-12,8)); c.brows(450,140,150,46)
    c.line([(300,430),(430,640)],14,(250,200,200,255)); c.mouth(512,730,150,0)
    for sg in(-1,1): c.poly([(512+sg*80,690),(512+sg*120,690),(512+sg*100,600)],H,12)
    return c
def boss():
    c=Cv(); H=(240,228,195,255)
    for sg in(-1,1):
        c.poly([(512+sg*300,380),(512+sg*440,110),(512+sg*170,290)],H,22)
        c.poly([(512+sg*340,520),(512+sg*470,470),(512+sg*400,610)],(180,150,60,255),14)
    body(c,(70,50,120),(130,250,894,870),belly=False)
    c.d.ellipse((330,640,694,840),fill=(230,190,70,255),outline=OL,width=14); c.d.line((512,650,512,830),fill=OL,width=12)
    for sg in(-1,1):
        x=512+sg*140; c.d.ellipse((x-70,470,x+70,590),fill=WH,outline=OL,width=14); c.d.ellipse((x-34,495,x+34,563),fill=(240,40,40,255)); c.d.ellipse((x-12,512,x+12,536),fill=(255,230,200,255))
    c.brows(445,140,170,52); c.mouth(512,650,120,5); return c
def king():
    c=Cv(); body(c,(165,110,225),(150,300,874,870)); face(c,590,78,125,2)
    for sg in(-1,1): c.d.ellipse((512+sg*215-48,650,512+sg*215+48,715),fill=(255,160,190,200))
    G=(255,205,60,255); c.poly([(340,330),(318,150),(425,235),(512,110),(599,235),(706,150),(684,330)],G,20)
    c.d.rectangle((340,300,684,345),fill=lt(G,.1)); c.d.line((340,300,684,300),fill=OL,width=14); c.d.line((340,345,684,345),fill=OL,width=14)
    for x,col in((400,(230,60,60,255)),(512,(60,130,240,255)),(624,(230,60,60,255))): c.d.ellipse((x-17,308,x+17,340),fill=col,outline=OL,width=5)
    return c
K=[('01_blob',blob),('02_cyclops',cyclops),('03_horned',horned),('04_spiky',spiky),('05_helmet',helmet),('06_masked',masked),('07_armor',armor),('08_tnt',tnt),('09_strong',strong),('10_boss',boss),('11_king',king)]
if __name__=='__main__':
    for n,f in K: f().save(f'monster_{n}.png')
    print('ok')
