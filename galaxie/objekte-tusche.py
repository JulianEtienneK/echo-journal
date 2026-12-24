# Malstil: Kuwahara-Pinsel, Schraffur im Schatten, Tuschelinien aus Normalen/Objektgrenzen, Papierkorn
import cv2,numpy as np,sys,glob,os
rng=np.random.default_rng(3)
def kuwa(I,r):
    k=r+1;best=None;bv=None;F=I.astype(np.float32)
    for dx in(0,1):
        for dy in(0,1):
            an=(0 if dx else r,0 if dy else r);m=cv2.boxFilter(F,-1,(k,k),anchor=an);q=cv2.boxFilter(F*F,-1,(k,k),anchor=an);v=(q-m*m).sum(2)
            if best is None:best,bv=m,v
            else:w=v<bv;best=np.where(w[...,None],m,best);bv=np.minimum(bv,v)
    return best
def go(n,out,maxs):
    A=cv2.imread(f'/tmp/gx/out/{n}.png',-1);N=cv2.imread(f'/tmp/gx/out/{n}_n.png',-1);J=cv2.imread(f'/tmp/gx/out/{n}_i.png',-1)
    a=A[...,3:].astype(np.float32)/255;C=A[...,:3].astype(np.float32);bg=cv2.blur(C*a,(31,31))/np.maximum(cv2.blur(a,(31,31)),.02)[...,None];C=C*a+bg*(1-a)
    C=kuwa(kuwa(C,5),3);L=C@np.array([.11,.59,.30],np.float32)/255
    h,w=L.shape;y,x=np.mgrid[:h,:w].astype(np.float32);nz=cv2.GaussianBlur(rng.normal(0,1,(h,w)).astype(np.float32),(0,0),6);nz/=nz.std()
    hat=.5+.5*np.sin((x*.78+y*.62)*.95+nz*.9);sh=np.clip((.50-L)/.38,0,1);C*=(1-.42*sh*(hat>.62).astype(np.float32))[...,None] if 0 else (1-.34*sh*cv2.GaussianBlur((hat>.6).astype(np.float32),(0,0),.7))[...,None]
    li=np.clip((L-.62)/.3,0,1);C+= (22*li*cv2.GaussianBlur((np.sin((x*.62-y*.78)*.8+nz)>.55).astype(np.float32),(0,0),.8))[...,None]
    def edge(I,t0,t1):
        F=cv2.GaussianBlur(I[...,:3].astype(np.float32),(0,0),.8);g=np.sqrt(sum(cv2.Sobel(F,-1,d,1-d,ksize=3)**2 for d in(0,1)).max(2));return np.clip((g-t0)/(t1-t0),0,1)
    fein=n in('corn','smorre','hotdog','wafel','snegl','pilze')
    ink=np.maximum(edge(N,170,420)*(.5 if fein else .8),edge(J,60,200)*(.55 if fein else .85))
    sil=cv2.morphologyEx((a[...,0]>.5).astype(np.uint8),cv2.MORPH_GRADIENT,np.ones((5,5),np.uint8)).astype(np.float32);ink=np.maximum(ink,cv2.GaussianBlur(sil,(0,0),.9))
    ink=np.clip(ink*(.9+.18*nz),0,1)[...,None];C=C*(1-ink*.88)+np.array([46,20,38],np.float32)*ink*.88
    C+=rng.normal(0,7.5,(h,w,1));g=C.mean(2,keepdims=True);C=(g+(C-g)*.90)*np.array([.93,.985,1.03],np.float32)
    da=cv2.GaussianBlur(cv2.dilate(a[...,0],np.ones((3,3),np.uint8)),(0,0),.6) if n not in('flask',) else a[...,0]
    O=np.dstack([np.clip(C,0,255),da*255]).astype(np.uint8);ys,xs=np.where(O[...,3]>8);O=O[ys.min():ys.max()+1,xs.min():xs.max()+1]
    f=maxs/max(O.shape[:2]);
    if f<1:
        P=O.astype(np.float32);al=P[...,3:]/255;P[...,:3]*=al;P=cv2.resize(P,None,fx=f,fy=f,interpolation=cv2.INTER_AREA);P[...,:3]/=np.maximum(P[...,3:]/255,1e-3);O=np.clip(P,0,255).astype(np.uint8)
    from PIL import Image;Image.fromarray(cv2.cvtColor(O,cv2.COLOR_BGRA2RGBA)).save(f'{out}/{n}.webp',quality=82,method=6,alpha_quality=90)
if __name__=='__main__':
    out=sys.argv[1];os.makedirs(out,exist_ok=True)
    for n in sys.argv[2:]:go(n,out,620 if n=='pilze' else 460)
