"""Generates every tileable texture used by the game (run: python3 tools/make_textures.py)."""
import numpy as np, math, random
from PIL import Image, ImageDraw, ImageFilter
OUT='app/src/main/assets/www/textures/'
rng=np.random.default_rng(7); random.seed(7)
def noise(n,beta):
    f=np.fft.fftfreq(n); r=np.hypot(*np.meshgrid(f,f)); r[0,0]=1
    a=np.fft.ifft2(np.fft.fft2(rng.standard_normal((n,n)))*r**(-beta)).real
    a-=a.min(); return a/a.max()
def save(a,name,q=88):
    im=Image.fromarray(np.clip(a*255,0,255).astype(np.uint8))
    im.save(OUT+name,quality=q) if name.endswith('jpg') else im.save(OUT+name,optimize=True)
def rgb(base,v): return np.clip(np.array(base)/255.0*v[...,None],0,1)
N=1024
# --- asphalt height: cracks and potholes (tiles seamlessly) ---
h=Image.new('L',(N,N),232); d=ImageDraw.Draw(h)
def wrapped(fn):
    for dx in(-N,0,N):
        for dy in(-N,0,N): fn(dx,dy)
def crack(x,y,a,L,w,depth=0):
    pts=[(x,y)]
    for i in range(L):
        a+=random.uniform(-.6,.6); x+=math.cos(a)*16; y+=math.sin(a)*16; pts.append((x,y))
        if w>4 and depth<2 and random.random()<.08: crack(x,y,a+random.uniform(-1.4,1.4),L//3+2,w*.55,depth+1)
    for k,v in((2.4,160),(1.4,70),(.8,8)):
        wrapped(lambda dx,dy: d.line([(px+dx,py+dy) for px,py in pts],fill=v,width=max(1,int(w*k)),joint='curve'))
for i in range(8): crack(random.uniform(0,N),random.uniform(0,N),random.uniform(0,7),random.randint(16,36),random.uniform(4,7))
for i in range(5):
    x,y,r=random.uniform(0,N),random.uniform(0,N),random.uniform(24,56)
    for k,v in((1.25,190),(1.05,120),(.9,50),(.7,14)):
        wrapped(lambda dx,dy: d.ellipse([x+dx-r*k,y+dy-r*k*.85,x+dx+r*k,y+dy+r*k*.85],fill=v))
h=np.array(h.filter(ImageFilter.GaussianBlur(1.6)))/255.0
h=np.clip(h+(noise(N,.4)-.5)*.14,0,1); save(h,'asphalt_height.png')
grain=noise(N,.15); patch=noise(N,1.6)
col=rgb((104,102,101),.62+.55*grain+.35*(patch-.5))
col[rng.random((N,N))>.985]*=1.55
save(col,'asphalt_color.jpg')
save(rgb((104,152,58),.55+.6*noise(512,.5)+.35*(noise(512,1.7)-.5)),'grass.jpg')
save(np.dstack([.8+.2*noise(512,.9)]*3)-((noise(512,.2)>.72)*.07)[...,None],'plaster.jpg')
r=noise(512,1.5); save(np.dstack([.55+.6*r+.2*(noise(512,.4)-.5)]*3),'rock.jpg')
b=noise(512,.8)
stripes=(np.sin(np.linspace(0,2*np.pi*22,512))[None,:]+b*5)
save(rgb((126,90,62),.75+.2*np.sin(stripes*1.7)+.2*(b-.5)),'bark.jpg')
# --- leaf cluster with alpha ---
L=Image.new('RGBA',(512,512),(60,110,30,0)); d=ImageDraw.Draw(L)
for i in range(190):
    a=random.uniform(0,7); rr=math.sqrt(random.random())*205; x=256+math.cos(a)*rr; y=256+math.sin(a)*rr
    leaf=Image.new('RGBA',(96,48),(0,0,0,0)); ld=ImageDraw.Draw(leaf)
    g=random.randint(130,200); c=(random.randint(55,115),g,random.randint(25,60),255)
    ld.polygon([(2,24),(26,5),(62,8),(94,24),(62,40),(26,43)],fill=c)
    ld.line([(4,24),(90,24)],fill=(min(c[0]+60,255),min(g+40,255),c[2]+30,255),width=2)
    leaf=leaf.rotate(random.uniform(0,360),expand=True,resample=Image.BICUBIC)
    L.alpha_composite(leaf,(int(x-leaf.width/2),int(y-leaf.height/2)))
L.save(OUT+'leaves.png',optimize=True)
print('textures done')
