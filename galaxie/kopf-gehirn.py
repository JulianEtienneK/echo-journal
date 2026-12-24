import numpy as np,cv2,cairosvg,io,random,math,json
from PIL import Image
HEAD="M322 1240C334 1130 330 1050 286 968C214 896 112 806 76 646C30 430 116 196 322 96C510 8 752 40 858 190C904 262 914 326 910 392C908 424 902 440 906 462C920 520 962 572 984 618C996 646 976 664 940 668C924 680 930 700 942 716C962 730 958 752 936 762C958 772 954 800 930 808C914 822 924 846 930 872C934 926 894 964 834 964C762 960 704 942 652 926C626 990 644 1110 684 1240"
W,H=500,620 # halbe Einheiten
def mask(d,extra=''):
    b=cairosvg.svg2png(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1240" width="{W*2}" height="{H*2}"><rect width="1000" height="1240" fill="#000"/><path d="{d}" fill="#fff"/>{extra}</svg>'.encode())
    return np.array(Image.open(io.BytesIO(b)).convert('L')).astype(np.float32)/255
m=mask(HEAD+"L684 1400L322 1400Z");
p=np.pad(m,((0,400),(200,200)),mode='edge');p=(p>.5).astype(np.uint8)
sd=(cv2.distanceTransform(p,cv2.DIST_L2,5)-cv2.distanceTransform(1-p,cv2.DIST_L2,5))[:H*2,200:200+W*2]
# Gehirn von der Seite, Stirn rechts
BR="M842 372C858 440 830 490 770 510C742 520 726 540 712 572C690 622 630 634 566 622C500 612 452 632 396 636C330 640 268 628 222 596C166 560 134 506 146 432C158 330 226 236 330 184C440 130 590 124 694 172C778 212 830 288 842 372Z"
CB="M226 612C268 640 340 650 408 640C432 672 420 716 372 742C312 772 238 752 208 706C190 672 200 630 226 612Z"
ST="M408 628C452 640 500 636 540 622C540 672 520 700 512 740C506 820 500 900 506 1000C484 1012 444 1012 424 1000C430 900 428 812 404 744C396 700 398 660 408 628Z"
br,cb,st=mask(BR),mask(CB),mask(ST);h,w=br.shape
G=lambda I,s:cv2.GaussianBlur(I,(0,0),s)
rng=np.random.default_rng(12);u=G(rng.normal(0,1,(h,w)).astype(np.float32),8);u/=u.std()
def lin(d,wd):return mask('M0 0',f'<path d="{d}" fill="none" stroke="#fff" stroke-width="{wd}" stroke-linecap="round"/>')
SY=lin("M742 512C690 484 640 470 580 452C520 434 470 410 420 366",12);CE=lin("M476 140C500 200 482 250 516 300C532 340 552 380 566 428",9);PO=lin("M252 236C282 290 276 330 300 372",8);TE=lin("M650 580C580 556 500 548 400 520",8)
f=np.maximum.reduce([SY,CE,PO,TE]);d=cv2.distanceTransform((br>.5).astype(np.uint8),cv2.DIST_L2,5)
for k in range(140): # Labyrinthmuster = Windungen
    u=np.tanh(2.6*(G(u,8.5)-G(u,15))*2.2+.10+.25*u);u=np.where(br>.5,u,-.2);u=u*(1-f)-f*1.1
neg=((G(u,2)<0)&(br>.5)).astype(np.uint8);dn=cv2.distanceTransform(neg,cv2.DIST_L2,5);achse=((dn>1.2)&(dn>=cv2.dilate(dn,np.ones((9,9),np.uint8))*.80)).astype(np.uint8);achse=np.maximum(achse,(f>.6).astype(np.uint8));achse=np.maximum(achse,(br<.5).astype(np.uint8))
dg=G(cv2.distanceTransform(1-achse,cv2.DIST_L2,5),2.2);hoe=np.clip(1-(1-np.clip(dg/24,0,1))**2.2,0,1)
kup=np.clip(d/170,0,1)**.5
z=hoe*30+kup*120;gx,gy=cv2.Sobel(G(z,1.6),-1,1,0,ksize=3)/8,cv2.Sobel(G(z,1.6),-1,0,1,ksize=3)/8
l=np.array([.45,-.62,.64]);nn=np.sqrt(gx*gx+gy*gy+1);sh=np.clip((-gx*l[0]-gy*l[1]+l[2])/nn,0,1);B=(.22+.78*sh)*(.22+.78*np.clip(hoe*1.15,0,1)**1.1)
y,x=np.mgrid[:h,:w].astype(np.float32)
fo=.5+.5*np.sin((y-600+.0016*(x-310)**2)*.42+G(rng.normal(0,1,(h,w)).astype(np.float32),9)*8);dc=cv2.distanceTransform((cb>.5).astype(np.uint8),cv2.DIST_L2,5)
C=(.25+.6*fo**.7)*np.clip(dc/22,0,1)**.6
ds=cv2.distanceTransform((st>.5).astype(np.uint8),cv2.DIST_L2,5);S=(.28+.42*np.clip(ds/34,0,1))*np.clip((1010-y)/220,0,1)
F=S*(st>.5);F=np.where(cb>.5,C,F);F=np.where(br>.5,B,F);M=np.maximum.reduce([br,cb,st*np.clip((1010-y)/220,0,1)])
F=G(F,.9)
T=np.dstack([np.clip(.5+sd/240,0,1),np.clip(F,0,1),np.clip(M,0,1)])*255
T=cv2.resize(T.astype(np.float32),(W,H),interpolation=cv2.INTER_AREA).astype(np.uint8);Image.fromarray(T).save('/tmp/gx/kopf.webp',quality=90,method=6)
Image.fromarray((np.clip(F*M,0,1)*255).astype(np.uint8)).resize((W,H)).save('/tmp/gx/brain.png')
# Myzel: vom Pilzfuss durch den Nacken in Stamm und Rinde, mit Verzweigungen
random.seed(21)
def weg(P,wob,n=9):
    out=[]
    for i in range(len(P)-1):
        a,b=P[i],P[i+1];
        for k in range(n):
            t=k/n;out.append((a[0]+(b[0]-a[0])*t+random.uniform(-wob,wob)*(1 if 0<i+k else 0),a[1]+(b[1]-a[1])*t+random.uniform(-wob,wob)*(1 if 0<i+k else 0)))
    return out+[P[-1]]
def cat(P):
    d=f'M{P[0][0]:.0f} {P[0][1]:.0f}'
    for i in range(len(P)-1):
        a,b,c,e=P[max(i-1,0)],P[i],P[i+1],P[min(i+2,len(P)-1)];d+=f'C{b[0]+(c[0]-a[0])/6:.0f} {b[1]+(c[1]-a[1])/6:.0f} {c[0]-(e[0]-b[0])/6:.0f} {c[1]-(e[1]-b[1])/6:.0f} {c[0]:.0f} {c[1]:.0f}'
    return d
base=(150,1172);haupt=[];fein=[]
Z=[[(330,1120),(440,1010),(462,860),(450,720),(400,560),(330,420),(300,290)],[(340,1150),(462,1030),(476,860),(480,700),(520,560),(600,430),(650,300),(610,200)],[(300,1100),(420,980),(452,850),(490,720),(600,590),(720,480),(800,380)],[(280,1130),(420,1040),(448,880),(430,730),(320,650),(220,560),(180,440)]]
for z in Z:
    P=weg([base]+z,5,4);haupt.append(cat(P))
    for i in range(6,len(P)-1):
        if random.random()<.75:
            a=math.atan2(P[i+1][1]-P[i][1],P[i+1][0]-P[i][0])+random.choice((-1,1))*random.uniform(.5,1.1);q=[P[i]];
            for k in range(random.randint(3,6)):a+=random.uniform(-.45,.45);l=random.uniform(16,34);q.append((q[-1][0]+math.cos(a)*l,q[-1][1]+math.sin(a)*l))
            fein.append(cat(q))
for k in range(11): # Wurzelfaeden am Boden
    a=random.uniform(-2.6,-.1);q=[(base[0]+random.uniform(-60,70),base[1])]
    for j in range(5):a+=random.uniform(-.5,.5);q.append((q[-1][0]+math.cos(a)*28,q[-1][1]+math.sin(a)*13))
    fein.append(cat(q))
json.dump({'head':HEAD,'haupt':haupt,'fein':''.join(fein)},open('/tmp/gx/pfade.json','w'));print(len(''.join(haupt)),len(''.join(fein)))
