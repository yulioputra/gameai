"""Membuat ikon web/aplikasi orisinal (burung Bobo + musuh Glub). Jalankan: python3 tools/gen_icons.py"""
import os
from PIL import Image, ImageDraw
H=os.path.join(os.path.dirname(__file__),'..')
R=os.path.join(H,'assets','images','icons'); C=os.path.join(H,'assets','characters')
def fit(im,n):
    k=n/max(im.size); return im.resize((round(im.width*k),round(im.height*k)),Image.LANCZOS)
def icon(s,pad):
    K=1024; bg=Image.new('RGBA',(K,K))
    d=ImageDraw.Draw(bg)
    for y in range(K):
        t=y/K; d.line((0,y,K,y),fill=(int(126+(255-126)*t*.55),int(200+(241-200)*t),int(255+(255-255)*t),255))
    d.ellipse((-200,780,1224,1500),fill=(92,184,92,255)); d.ellipse((-200,860,1224,1500),fill=(70,160,80,255))
    for cx,cy,r in((200,170,70),(300,150,95),(400,180,65)): d.ellipse((cx-r,cy-r*.6,cx+r,cy+r*.6),fill=(255,255,255,200))
    inner=int(K*(1-2*pad))
    bird=fit(Image.open(os.path.join(C,'birds','birds_orig_bobo.png')).convert('RGBA'),int(inner*.66))
    mon=fit(Image.open(os.path.join(C,'monsters','monster_11_king.png')).convert('RGBA'),int(inner*.46))
    off=(K-inner)//2
    bg.alpha_composite(bird,(off,off+int(inner*.04)))
    bg.alpha_composite(mon,(off+inner-mon.width,off+inner-mon.height+int(inner*.02)))
    return bg.resize((s,s),Image.LANCZOS)
for nm,s,p in [('icon-192',192,.1),('icon-512',512,.1),('icon-maskable-512',512,.2),('favicon-32',32,.04)]: icon(s,p).save(os.path.join(R,nm+'.png'))
print('ok')
