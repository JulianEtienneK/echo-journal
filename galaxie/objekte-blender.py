import bpy,bmesh,sys,math,random,time
from math import pi,sin,cos,tan
from mathutils import Vector,Matrix
bpy.ops.preferences.addon_enable(module='cycles')
def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.preferences.addon_enable(module='cycles')
def lin(h):
    h=h.lstrip('#');f=lambda c:c/12.92 if c<=.04045 else ((c+.055)/1.055)**2.4
    return tuple(f(int(h[i:i+2],16)/255) for i in (0,2,4))+(1,)
def mat(col,rough=.35,metal=0,coat=0,emit=None,es=0,sss=0,trans=0,ior=1.45,bump=None):
    if not trans:rough=max(rough,.5)+.08;coat*=.10
    m=bpy.data.materials.new('m')
    try:m.use_nodes=True
    except Exception:pass
    b=next(n for n in m.node_tree.nodes if n.type=='BSDF_PRINCIPLED');I=b.inputs
    I['Base Color'].default_value=lin(col);I['Roughness'].default_value=rough;I['Metallic'].default_value=metal
    I['Coat Weight'].default_value=coat;I['Coat Roughness'].default_value=.06;I['IOR'].default_value=ior
    I['Subsurface Weight'].default_value=sss;I['Subsurface Radius'].default_value=(.12,.06,.03);I['Transmission Weight'].default_value=trans
    if emit:I['Emission Color'].default_value=lin(emit);I['Emission Strength'].default_value=es
    if bump:
        T=m.node_tree;n=T.nodes.new('ShaderNodeTexNoise');n.inputs['Scale'].default_value=bump[0];n.inputs['Detail'].default_value=6
        c=T.nodes.new('ShaderNodeTexCoord');T.links.new(c.outputs['Object'],n.inputs['Vector'])
        u=T.nodes.new('ShaderNodeBump');u.inputs['Strength'].default_value=bump[1];u.inputs['Distance'].default_value=.05
        T.links.new(n.outputs[0],u.inputs['Height']);T.links.new(u.outputs[0],I['Normal'])
        if len(bump)>2:
            r=T.nodes.new('ShaderNodeValToRGB');r.color_ramp.elements[0].position=.35;r.color_ramp.elements[1].position=.68
            r.color_ramp.elements[0].color=lin(col);r.color_ramp.elements[1].color=lin(bump[2]);T.links.new(n.outputs[0],r.inputs[0]);T.links.new(r.outputs[0],I['Base Color'])
    return m
def grad(m,axis,stops):
    """Farbverlauf entlang Objektachse ('x','y','z' oder 'r' = Radius in xy); stops [(wert,farbe)]"""
    T=m.node_tree;b=next(n for n in T.nodes if n.type=='BSDF_PRINCIPLED');c=T.nodes.new('ShaderNodeTexCoord')
    if axis=='r':
        s=T.nodes.new('ShaderNodeVectorMath');s.operation='MULTIPLY';s.inputs[1].default_value=(1,1,0);T.links.new(c.outputs['Object'],s.inputs[0])
        l=T.nodes.new('ShaderNodeVectorMath');l.operation='LENGTH';T.links.new(s.outputs[0],l.inputs[0]);o=l.outputs['Value']
    else:
        s=T.nodes.new('ShaderNodeSeparateXYZ');T.links.new(c.outputs['Object'],s.inputs[0]);o=s.outputs['xyz'.index(axis)]
    lo,hi=stops[0][0],stops[-1][0];mr=T.nodes.new('ShaderNodeMapRange');mr.inputs['From Min'].default_value=lo;mr.inputs['From Max'].default_value=hi;T.links.new(o,mr.inputs[0])
    r=T.nodes.new('ShaderNodeValToRGB');e=r.color_ramp.elements
    for k,(v,h) in enumerate(stops):
        p=(v-lo)/(hi-lo);x=e[0] if k==0 else e[1] if k==len(stops)-1 else e.new(p)
        if k in(0,len(stops)-1):x.position=p
        x.color=lin(h)
    T.links.new(mr.outputs[0],r.inputs[0]);return r,b,T
def gcol(m,axis,stops,emit=False):
    r,b,T=grad(m,axis,stops);T.links.new(r.outputs[0],b.inputs['Base Color'])
    if emit:T.links.new(r.outputs[0],b.inputs['Emission Color'])
    return m
def obj(V,F,m,smooth=True,sub=0,bev=0,mi=None):
    me=bpy.data.meshes.new('o');me.from_pydata(V,[],F);me.validate()
    for x in (m if isinstance(m,list) else [m]):me.materials.append(x)
    if mi:
        for p,i in zip(me.polygons,mi):p.material_index=i
    bm=bmesh.new();bm.from_mesh(me);bmesh.ops.recalc_face_normals(bm,faces=bm.faces);bm.to_mesh(me);bm.free()
    for p in me.polygons:p.use_smooth=smooth
    o=bpy.data.objects.new('o',me);bpy.context.collection.objects.link(o)
    if bev:
        d=o.modifiers.new('b','BEVEL');d.width=bev;d.segments=3;d.limit_method='ANGLE';d.angle_limit=.6
        for p in me.polygons:p.use_smooth=False
    if sub:d=o.modifiers.new('s','SUBSURF');d.levels=sub;d.render_levels=sub
    return o
def box(c,s,m,bev=.01):
    x,y,z=[k/2 for k in s];V=[(c[0]+a*x,c[1]+b*y,c[2]+d*z) for a in(-1,1) for b in(-1,1) for d in(-1,1)]
    return obj(V,[(0,1,3,2),(4,6,7,5),(0,4,5,1),(2,3,7,6),(0,2,6,4),(1,5,7,3)],m,False,bev=bev)
def lathe(P,m,n=96,close=False):
    V=[];F=[]
    for r,z in P:
        for k in range(n):V.append((max(r,1e-4)*cos(2*pi*k/n),max(r,1e-4)*sin(2*pi*k/n),z))
    for i in range(len(P)-1+(1 if close else 0)):
        j=(i+1)%len(P)
        for k in range(n):F.append((i*n+k,i*n+(k+1)%n,j*n+(k+1)%n,j*n+k))
    return obj(V,F,m)
def ball(c,r,m,s=(1,1,1),seg=48):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=seg,ring_count=seg//2,radius=r,location=c);o=bpy.context.object;o.scale=s
    o.data.materials.append(m)
    for p in o.data.polygons:p.use_smooth=True
    return o
def tube(P,R,m,n=28,cap=True):
    """Schlauch entlang P mit Radien R (Parallel-Transport)"""
    P=[Vector(p) for p in P];V=[];F=[];t=(P[1]-P[0]).normalized();u=t.orthogonal().normalized()
    for i,p in enumerate(P):
        t2=(P[min(i+1,len(P)-1)]-P[max(i-1,0)]).normalized();u=(t.rotation_difference(t2)@u);u=(u-t2*u.dot(t2)).normalized();t=t2;w=t.cross(u)
        for k in range(n):a=2*pi*k/n;V.append(p+(u*cos(a)+w*sin(a))*R[i])
    for i in range(len(P)-1):
        for k in range(n):F.append((i*n+k,i*n+(k+1)%n,(i+1)*n+(k+1)%n,(i+1)*n+k))
    if cap:F+= [tuple(range(n)),tuple(range((len(P)-1)*n,len(P)*n))]
    return obj(V,F,m)
def spline(C,n=12,closed=False):
    O=[];L=len(C)
    for i in range(L if closed else L-1):
        g=lambda k:Vector(C[k%L]) if closed else Vector(C[max(0,min(L-1,k))])
        a,b,c,d=g(i-1),g(i),g(i+1),g(i+2)
        for k in range(n):
            t=k/n;O.append(.5*((2*b)+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t**3))
    if not closed:O.append(Vector(C[-1]))
    return O
def prism(P,z0,z1,m,bev=.012):
    n=len(P);V=[(p[0],p[1],z0) for p in P]+[(p[0],p[1],z1) for p in P]
    return obj(V,[tuple(range(n))[::-1],tuple(range(n,2*n))]+[(k,(k+1)%n,n+(k+1)%n,n+k) for k in range(n)],m,False,bev=bev)

def volleyball():
    N=96;ms=[mat('#f1e4c8',.42),mat('#d9952f',.42),mat('#2d4f8f',.42)]
    ax=[((1,0,0),(0,1,0),(0,0,1)),((0,1,0),(0,0,1),(1,0,0)),((0,0,1),(1,0,0),(0,1,0))]
    for f,(nn,a,b) in enumerate(ax):
        for s in(1,-1):
            V=[];F=[];MI=[]
            for i in range(N+1):
                for j in range(N+1):
                    u=i/N;v=j/N;p=Vector(nn)*s+Vector(a)*tan((u*2-1)*pi/4)+Vector(b)*tan((v*2-1)*pi/4);p.normalize()
                    d=min(u,1-u,v,1-v,abs(v-1/3),abs(v-2/3));V.append(p*(1-.045*math.exp(-(d/.014)**2)+.012*min(1,d/.12)))
            for i in range(N):
                for j in range(N):F.append((i*(N+1)+j,i*(N+1)+j+1,(i+1)*(N+1)+j+1,(i+1)*(N+1)+j));q=min(2,int((j+.5)/N*3));MI.append([0,1,2][(q+f)%3])
            obj(V,F,ms,mi=MI)
    return (25,20,15)
def piano():
    blk=mat('#e8dccb',.16,coat=1);gold=mat('#e9b04a',.28,metal=1);wh=mat('#fffaf0',.25,coat=.5);bk=mat('#08060c',.2,coat=.6);red=mat('#b3123f',.8);st=mat('#ffe6b0',.25,metal=1);wood=mat('#c98a4b',.45,bump=(9,.05,'#a4632c'))
    C=[(1.5,.18),(1.5,.62),(1.44,.9),(1.22,1.13),(1.03,1.4),(.94,1.72),(.78,2.0),(.48,2.13),(.18,2.06),(.02,1.86)]
    S=[(p[0],p[1]) for p in spline([(x,y,0) for x,y in C],10)]+[(0,1.7),(0,.18)]
    cx,cy=.68,1.0;ins=lambda k:[(cx+(x-cx)*k,cy+(y-cy)*k) for x,y in S]
    prism(S,.0,.06,blk);n=len(S);A,B=S,ins(.955)
    V=[(x,y,z) for z in(.02,.33) for x,y in A]+[(x,y,z) for z in(.02,.33) for x,y in B]
    F=[]
    for k in range(n):
        j=(k+1)%n;F+=[(k,j,n+j,n+k),(2*n+j,2*n+k,3*n+k,3*n+j),(n+k,n+j,3*n+j,3*n+k)]
    obj(V,F,blk,False,bev=.008)
    prism(ins(.95),.06,.15,wood);prism(ins(.90),.15,.2,gold)
    def right(y):
        best=0
        for k in range(n):
            (x1,y1),(x2,y2)=S[k],S[(k+1)%n]
            if (y1-y)*(y2-y)<0:best=max(best,x1+(x2-x1)*(y-y1)/(y2-y1))
        return best
    for k in range(34):
        x=.12+k*.038;y=.45
        while y<2.0 and right(y)>x+.09:y+=.02
        if y>.6:tube([(x,.42,.235),(x,y-.05,.235)],[.0045]*2,st,6)
    box((.75,.40,.225),(1.3,.05,.05),red,.005);box((.75,.62,.24),(1.2,.07,.05),bk,.01)
    # Klaviatur
    box((.75,-.06,.03),(1.5,.5,.08),blk);box((.03,-.06,.16),(.06,.5,.2),blk,.02);box((1.47,-.06,.16),(.06,.5,.2),blk,.02);box((.75,.19,.24),(1.42,.04,.2),blk,.01);box((.75,.155,.155),(1.38,.03,.02),red,.002)
    W=28;w=1.38/W
    for k in range(W):
        x=.06+w*(k+.5);box((x,-.05,.12),(w*.93,.4,.07),wh,.006)
        if k%7 in(0,1,3,4,5) and k<W-1:box((x+w/2,.025,.17),(w*.55,.25,.05),bk,.007)
    # Deckel um die Bassseite aufgeklappt
    L=prism([(x,y) for x,y in S if 1],.0,.03,blk,.008);L.matrix_world=Matrix.Translation((0,0,.34))@Matrix.Rotation(-math.radians(40),4,'Y')
    tube([(1.38,.72,.3),(1.02,.72,1.24)],[.014]*2,blk,10)
    N=box((.75,.3,.52),(1.0,.02,.34),blk,.01);N.data.transform(Matrix.Translation((.75,.3,.36))@Matrix.Rotation(-.25,4,'X')@Matrix.Translation((-.75,-.3,-.36)))
    for x,y in((.13,.05),(1.37,.05),(.5,1.8)):
        o=lathe([(.0,0),(.075,0),(.085,-.08),(.05,-.16),(.06,-.4),(.038,-.72),(.055,-.76),(.0,-.76)],blk,32);o.location=(x,y,0);ball((x,y,-.8),.045,gold,seg=24)
    for x in(.68,.82):tube([(x,.2,0),(x,.2,-.62)],[.016]*2,blk,10)
    box((.75,.2,-.64),(.3,.12,.06),blk)
    for x in(.67,.75,.83):box((x,.09,-.65),(.035,.16,.015),gold,.005)
    return (28,0,40)
def flask():
    gl=mat('#ffffff',.0,trans=1,ior=1.35);pr=[(.62,0),(.70,.03),(.72,.1),(.68,.22),(.24,1.12),(.2,1.22),(.2,1.55),(.27,1.6)]
    P=[(p.x,p.y) for p in spline([(r,z,0) for r,z in pr],8)]
    lathe([(0,0)]+P+[(.25,1.61)]+[(max(r-.035,0),z+(.035 if z<.05 else 0)) for r,z in P[::-1]]+[(0,.035)],gl)
    hi=.74;Q=[(r-.05,max(z,.06)) for r,z in P if z<hi];liq=mat('#ff2fa0',.08,emit='#ff2fa0',es=.55,coat=1)
    gcol(liq,'z',[(.05,'#7a2bff'),(.32,'#ff2fa0'),(.6,'#ff8a3c'),(.76,'#ffe36b')],True)
    lathe([(0,.06)]+Q+[(Q[-1][0]-.02,hi+.004),(0,hi)],liq)
    bub=mat('#aef7ff',.03,emit='#54f0ff',es=1.2,coat=1);random.seed(4)
    for k in range(11):z=.84+k*.115;ball((random.uniform(-.13,.13)*(1.3 if k<4 or k>7 else .8),random.uniform(-.1,.1),z+(.05 if k>6 else 0)),random.uniform(.03,.07)*(1.3 if k>6 else 1),bub,seg=24)
    for k in range(5):
        a=pi*(1.32+k*.0);z=.25+k*.13;r=.70-(z-.2)*.49;o=tube([(r*cos(a+t*.05)*1.005,r*sin(a+t*.05)*1.005,z) for t in range(-3 if k%2 else -5,4)],[.007]*(7 if k%2 else 9),mat('#ffffff',.4,emit='#ffffff',es=.6),8)
    return (14,-14,0)
def molecule():
    # Serotonin: Indol, OH an C5, Ethylamin an C3
    c=mat('#9a7dff',.18,coat=1);nn=mat('#22c8ff',.15,coat=1,emit='#0a7cff',es=.25);o_=mat('#ff3d6e',.15,coat=1,emit='#ff1050',es=.25);h=mat('#fff3fb',.2,coat=1);b=mat('#ffc9f0',.25,coat=.6)
    s=.62;hx=[(s*cos(pi/6+k*pi/3),s*sin(pi/6+k*pi/3)) for k in range(6)]  # 0 rechts oben, 5 rechts unten
    a,e=Vector((*hx[0],0)),Vector((*hx[5],0));d=(a-e).length;R=d/(2*sin(pi/5));ap=d/(2*tan(pi/5));cen=Vector((a.x+ap,0,0))
    pv=[cen+Vector((R*cos(pi-pi/5-k*2*pi/5),R*sin(pi-pi/5-k*2*pi/5),0)) for k in range(5)] # 0=a,1=C3,2=C2,3=N1,4=e
    A=[Vector((x,y,0)) for x,y in hx]+[pv[1],pv[2],pv[3]];B=[(k,(k+1)%6) for k in range(6)]+[(0,6),(6,7),(7,8),(8,5)]
    A+=[A[2]+(A[2]).normalized()*.6];B+=[(2,9)]
    u=(A[6]-cen).normalized();A+=[A[6]+u*.6];A+=[A[10]+Vector((.55,.12,.25))];A+=[A[11]+Vector((.2,.5,.1))];B+=[(6,10),(10,11),(11,12)]
    M={8:nn,12:nn,9:o_}
    for i,p in enumerate(A):ball(p,.2 if i in M else .17,M.get(i,c))
    dbl={(0,1),(2,3),(4,5),(6,7)}
    for i,j in B:
        p,q=A[i],A[j];off=Vector((0,0,.055)) if (i,j) in dbl else Vector((0,0,0))
        for sg in((1,-1) if off.length else (0,)):tube([p+off*sg,q+off*sg],[.035 if off.length else .05]*2,b,14)
    def H(i,v):q=A[i]+Vector(v).normalized()*.36;ball(q,.105,h,seg=24);tube([A[i],q],[.035]*2,b,10)
    for i in(1,3,4):H(i,A[i])
    H(7,A[7]-cen);H(8,A[8]-cen);H(9,(-1,.1,.4));H(10,(-.6,.6,.5));H(10,(-.1,.5,-.8));H(11,(.6,-.5,.4));H(11,(.3,-.3,-.8));H(12,(-.5,.6,.3));H(12,(.7,.5,-.2))
    return (62,8,-18)
def avocado():
    sk=mat('#24401b',.5,coat=.25,bump=(16,.9,'#3f6424'));R=lambda t:(.66*sin(t)**.92)*(1-.26*cos(t)*(1 if 1 else 0))
    n=64;V=[];F=[]
    prof=[(R(pi*k/n),1.0*-cos(pi*k/n)*-1) for k in range(n+1)]
    for r,y in prof:
        for k in range(49):a=pi+pi*k/48;V.append((r*cos(a),y,r*sin(a)))
    for i in range(n):
        for k in range(48):F.append((i*49+k,i*49+k+1,(i+1)*49+k+1,(i+1)*49+k))
    obj(V,F,sk)
    # Schnittflaeche mit Ringverlauf ueber den Abstand zum Rand
    cols=['#3d5d1e','#8fbf3a','#c5de62','#eef0a0','#f7f2b4'];ks=[1,.955,.86,.66,.35,.0];V=[];F=[];MI=[]
    out=[(r,y) for r,y in prof]+[(-r,y) for r,y in prof[::-1]][1:-1]
    fl=mat('#d8e67a',.42,coat=.3,sss=.15);T=fl.node_tree;b=next(x for x in T.nodes if x.type=='BSDF_PRINCIPLED');at=T.nodes.new('ShaderNodeAttribute');at.attribute_name='c';T.links.new(at.outputs['Color'],b.inputs['Base Color'])
    CC=[lin(x) for x in ['#4e6f22','#8db63f','#b9cf5c','#dcdc8c','#e9e0a0','#e9e0a0']]
    for q,k in enumerate(ks):
        for x,y in out:V.append((x*k,(y+.12)*k-.12,.012*(1-k)))
    m=len(out)
    for i in range(len(ks)-1):
        for k in range(m):F.append((i*m+k,i*m+(k+1)%m,(i+1)*m+(k+1)%m,(i+1)*m+k))
    o=obj(V,F,fl);ca=o.data.color_attributes.new('c','FLOAT_COLOR','POINT')
    for i in range(len(V)):ca.data[i].color=CC[i//m]
    ball((0,-.27,.05),.33,mat('#7a3f1c',.28,coat=.7,bump=(5,.25,'#a7602f')),(1,1.08,.95))
    return (30,14,-24)
def chili():
    P=spline([(-1.15,.25,0),(-.75,.12,0),(-.2,-.12,.02),(.4,-.18,.05),(.9,.05,.08),(1.2,.42,.1)],14);n=len(P)
    R=[.30*min(1,(k/(n*.12))**.5*.75+.25)*(1-(k/(n-1))**2.1)**.8+.012 for k in range(n)]
    red=mat('#e0102a',.14,coat=1,sss=.05);tube(P,R,red,40)
    g=mat('#3f8f2a',.4,coat=.3,bump=(8,.3,'#6bb53a'));tube(spline([(-1.12,.24,0),(-1.28,.30,.02),(-1.42,.44,.03),(-1.5,.62,.0)],8),[.15-.004*k for k in range(25)],g,20)
    ball((-1.1,.235,0),.2,g,(.75,1,1))
    return (15,0,18)
def corn():
    random.seed(2);ks=[mat(c,.22,coat=.7,sss=.2) for c in('#ffd23d','#ffbf1f','#ffe37a','#8a3cff')]
    rows=26;prof=lambda t:.40*(1-max(0,(t-.45)/.55)**2.4*.86)*(1-max(0,(.12-t)/.12)*.15)
    ball((0,0,0),.36,ks[1],(1,1,2.6));me=[]
    bpy.ops.mesh.primitive_uv_sphere_add(segments=16,ring_count=10,radius=1);base=bpy.context.object;base.hide_render=True;bd=base.data
    for p in bd.polygons:p.use_smooth=True
    ds=[]
    for m in ks:d=bd.copy();d.materials.clear();d.materials.append(m);ds.append(d)
    N=15
    for i in range(rows):
        t=i/(rows-1);z=-.95+t*1.95;r=prof(t)
        for k in range(N):
            a=2*pi*(k+.5*(i%2)*0+.03*i)/N;o=bpy.data.objects.new('k',random.choice([ds[0]]*5+[ds[1]]*3+[ds[2]]*2+[ds[3]]*(1)));bpy.context.collection.objects.link(o)
            o.location=(r*cos(a),r*sin(a),z);o.rotation_euler=(0,0,a);w=r*2*pi/N*.52;o.scale=(.085,w,.044)
    g=mat('#4f9f2c',.5,coat=.1,bump=(6,.3,'#86c843'))
    for q,a0 in enumerate((.2,1.75,3.3,4.9)):
        V=[];F=[];n,mw=26,12
        for i in range(n+1):
            t=i/n;wd=.62*sin(pi*min(1,.18+t*.82))**.7;out=.36+.12*t+.62*t**3;z=-1.12+t*(1.75 if q%2 else 1.45)
            for j in range(mw+1):
                s=j/mw*2-1;a=a0+s*wd*(1.15-.55*t);rr=out+.03*cos(s*9)-.06*abs(s)*t;V.append((rr*cos(a),rr*sin(a),z-.35*t**4))
        for i in range(n):
            for j in range(mw):F.append((i*(mw+1)+j,i*(mw+1)+j+1,(i+1)*(mw+1)+j+1,(i+1)*(mw+1)+j))
        o=obj(V,F,g);d=o.modifiers.new('s','SOLIDIFY');d.thickness=.015
    tube([(0,0,-1.0),(0,0,-1.35)],[.17,.12],g,20);return (64,30,0)
def snegl():
    dough=mat('#d98a3d',.42,coat=.35,sss=.1,bump=(5,.25,'#f0b567'));cin=mat('#6b2c12',.3,coat=.6,bump=(20,.5,'#8f4318'));ice=mat('#fffaf2',.18,coat=1,sss=.2)
    P=[];R=[];T=3.15
    N=260
    for k in range(N+1):
        a=2*pi*T*k/N;r=.10+.305*a/(2*pi);P.append((r*cos(a),r*sin(a),.10*(1-r/1.1)))
    # hochkant gequetschter Teigstrang
    o=tube(P,[.165*(1 if k<N-14 else ((N-k)/14)**.5*.9+.1) for k in range(N+1)],dough,24);o.scale=(1,1,1.55)
    lathe([(0,-.17),(.95,-.17),(.95,.06),(0,.1)],cin,64)
    random.seed(8)
    Q=[]
    for k in range(9):
        y=-.78+k*.195;x=(.95**2-y*y)**.5*.92;Q+=[(-x,y,.33),( -x*.3,y+.05,.36),(x*.3,y+.03,.36),(x,y+.09,.33)] if k%2==0 else [(x,y,.33),(x*.3,y+.05,.36),(-x*.3,y+.03,.36),(-x,y+.09,.33)]
    S=spline(Q,8);S=[Vector((p.x,p.y,.1*(1-p.length/1.1)+.235+.02*sin(p.length/.305*2*pi))) for p in S];tube(S,[.042+.012*sin(k*.7) for k in range(len(S))],ice,16)
    for k in range(46):
        a=random.random()*6.28;r=random.random()**.5*.85;q=ball((r*cos(a),r*sin(a),.1*(1-r)+.275),.028,mat(random.choice(['#ff5fa8','#54e0ff','#fff3c9']),.3,coat=.6),(1,1,.8),12)
    return (42,-8,10)
def hotdog():
    bun=mat('#d88a3a',.38,coat=.4,sss=.1,bump=(3,.12,'#f1b762'));sau=mat('#e02a34',.16,coat=1);mu=mat('#ffc81e',.2,coat=1);rem=mat('#fff0b8',.25,coat=.8);gr=mat('#6fc14a',.35,coat=.5);on=mat('#e9b46a',.5,coat=.2)
    for s in(1,-1):
        o=ball((0,s*.27,-.05),1,bun,(1.12,.27,.32));
    ball((0,0,-.2),1,bun,(1.08,.36,.2))
    P=spline([(-1.42,0,.2),(-.8,0,.12),(0,0,.1),(.8,0,.12),(1.42,0,.2)],16);n=len(P);tube(P,[.2*min(1,(min(k,n-1-k)/5)**.5+.05) for k in range(n)],sau,32)
    Z=[(-1.1+k*.0275,.12*sin(k*.62),.12+.21-.02*abs(sin(k*.62))+ .08*((-1.1+k*.0275)/1.42)**2) for k in range(81)];tube(Z,[.04]*81,mu,14)
    random.seed(3)
    for s in(1,-1):
        for k in range(9):x=-.9+k*.225;q=lathe([(0,-.018),(.09,-.018),(.105,0),(.09,.018),(0,.018)],gr,24);q.location=(x+random.uniform(-.03,.03),s*.225,.17);q.rotation_euler=(s*-.75+random.uniform(-.2,.2),random.uniform(-.3,.3),0)
    for k in range(38):x=random.uniform(-.95,.95);y=random.choice((1,-1))*random.uniform(.12,.2);q=box((x,y,.27),(.07,.05,.03),on,.01);
    return (48,0,28)
def smorre():
    rye=mat('#4a2a18',.85,bump=(14,.9,'#7a4a28'));lf=mat('#7fd047',.35,coat=.5,sss=.15,bump=(6,.4,'#b5ec70'));wh=mat('#fffdf6',.25,coat=.6,sss=.2);yo=mat('#ffb21c',.45,sss=.2,bump=(18,.3,'#ffd257'));sal=mat('#ff7a4d',.25,coat=.7,sss=.2);dill=mat('#3f9a35',.5);ra=mat('#ff3d7d',.3,coat=.4)
    box((0,0,0),(2.3,1.42,.26),rye,.08)
    V=[];F=[];n=70;m=40
    for i in range(n+1):
        for j in range(m+1):
            x=(i/n*2-1)*1.08;y=(j/m*2-1)*.66;e=max(abs(x)/1.08,abs(y)/.66)**5;V.append((x*(1+.04*sin(y*14)*e),y*(1+.05*sin(x*13)*e),.16+e*.07*sin(x*15+y*9)))
    for i in range(n):
        for j in range(m):F.append((i*(m+1)+j,i*(m+1)+j+1,(i+1)*(m+1)+j+1,(i+1)*(m+1)+j))
    o=obj(V,F,lf);d=o.modifiers.new('s','SOLIDIFY');d.thickness=.02
    for k in range(3): # gefalteter Lachs
        V=[];F=[]
        for i in range(41):
            for j in range(13):t=i/40;x=-.95+k*.62+t*.72;V.append((x,(j/12-.5)*.95+.05*sin(t*6),.22+.09*abs(sin(t*pi*2.2+k))+.01*sin(j*1.6)))
        for i in range(40):
            for j in range(12):F.append((i*13+j,i*13+j+1,(i+1)*13+j+1,(i+1)*13+j))
        o=obj(V,F,sal);d=o.modifiers.new('s','SOLIDIFY');d.thickness=.035
    for x,y,a in((-.6,.08,.25),(-.05,-.1,.2),(.5,.1,.28)):
        A=lathe([(0,-.03),(.31,-.03),(.33,0),(.31,.03),(0,.03)],wh,48);Bb=lathe([(0,-.035),(.185,-.035),(.19,0),(.18,.045),(0,.052)],yo,40)
        for q in(A,Bb):q.location=(x,y,.42);q.rotation_euler=(0,-a,0);q.scale=(1.1,.95,1)
    random.seed(5)
    for bx,by in((-.33,-.02),(.24,.05),(.78,-.15)):
        for k in range(11):
            a=random.random()*6.28;q=Vector((bx,by,.5));tube(spline([q,q+Vector((cos(a)*.13,sin(a)*.13,.1)),q+Vector((cos(a)*.27,sin(a)*.27,.05+random.random()*.08))],5),[.011]*11,dill,6)
    for x,y in((.92,.3),(-.93,-.33),(.35,-.42)):
        q=lathe([(0,-.016),(.14,-.016),(.145,0),(.14,.016),(0,.016)],mat('#fff4f7',.3,coat=.5),32);q.location=(x,y,.35);q.rotation_euler=(.3,.2,0);bpy.ops.mesh.primitive_torus_add(major_radius=.143,minor_radius=.017,location=(x,y,.35),rotation=(.3,.2,0));bpy.context.object.data.materials.append(ra)
    return (46,0,24)
def wafel():
    wf=mat('#c9772b',.42,coat=.35,bump=(7,.12,'#e39a48'));sy=mat('#8a3206',.1,coat=1,emit='#a03a00',es=.12)
    def disc(z,ti=0):
        n=210;V=[];F=[];idx={}
        for i in range(n+1):
            for j in range(n+1):
                x=(i/n*2-1);y=(j/n*2-1);r=math.hypot(x,y)
                if r<=1.0:
                    g=lambda q:max(0,1-abs(((q*6.5+.5)%1)-.5)/.17);c,s=cos(.35),sin(.35);h=max(g(x*c+y*s),g(-x*s+y*c));e=min(1,(1-r)/.05)
                    h=min(1,h*1.6);idx[i,j]=len(V);V.append((x,y,z+.075*e**.5+.05*h*e-.0))
        for i in range(n):
            for j in range(n):
                q=[(i,j),(i+1,j),(i+1,j+1),(i,j+1)]
                if all(k in idx for k in q):F.append(tuple(idx[k] for k in q))
        t=obj(V,F,wf);u=lathe([(0,z-.075),(.94,z-.075),(1.0,z-.03),(1.005,z+.01),(.985,z+.05),(.9,z+.06)],wf,120);return t,u
    A=disc(.0);lathe([(0,-.12),(.95,-.12),(1.0,-.1),(.95,-.07),(0,-.07)],sy,100);B=disc(-.2)
    # zweite Waffel, schraeg dahinter
    C=disc(0);S=lathe([(0,-.12),(.95,-.12),(1.0,-.1),(.95,-.07),(0,-.07)],sy,100);D=disc(-.2)
    for q in(*C,S,*D):q.matrix_world=Matrix.Translation((.55,.42,-.42))@Matrix.Rotation(.18,4,'Y')
    random.seed(1)
    for a,l in((-1.9,.34),(-1.2,.2),(-2.6,.24)):
        x,y=cos(a)*.98,sin(a)*.98;tube([(x,y,-.09),(x*1.03,y*1.03,-.14),(x*1.035,y*1.035,-.14-l*.6),(x*1.035,y*1.035,-.14-l)],[.05,.04,.032,.05],sy,16);ball((x*1.035,y*1.035,-.14-l),.052,sy,seg=20)
    return (40,0,12)
def gouda():
    rind=mat('#ff9d12',.22,coat=.9);ch=mat('#ffd55a',.45,sss=.25,coat=.15);hole=mat('#e9a92c',.5,sss=.2);n=120;a0,a1=math.radians(-62),math.radians(-118)+2*pi
    pr=[(.0,.36),(.80,.36),(.93,.31),(1.0,.18),(1.02,0),(1.0,-.18),(.93,-.31),(.80,-.36),(0,-.36)];PP=[(max(0,p.x),p.y) for p in spline([(r,z,0) for r,z in pr],6)];m=len(PP);V=[];F=[]
    for k in range(n+1):
        a=a0+(a1-a0)*k/n
        for r,z in PP:V.append((r*cos(a),r*sin(a),z))
    for k in range(n):
        for i in range(m-1):F.append((k*m+i,k*m+i+1,(k+1)*m+i+1,(k+1)*m+i))
    obj(V,F,rind)
    def cut(a,shift=(0,0,0)):
        W=[(r*cos(a)+shift[0],r*sin(a)+shift[1],z+shift[2]) for r,z in PP];c=[(r*.965*cos(a)+shift[0],r*.965*sin(a)+shift[1],z*.93+shift[2]) for r,z in PP]
        obj(W+c,[(i,i+1,m+i+1,m+i) for i in range(m-1)],rind);obj(c,[tuple(range(m))],ch)
    cut(a0);cut(a1);random.seed(6)
    def holes(a,sh,sd):
        random.seed(sd);nx=Vector((-sin(a),cos(a),0))
        for k in range(8):r=random.uniform(.2,.85);z=random.uniform(-.24,.24);q=ball(Vector((r*cos(a),r*sin(a),z))+Vector(sh),random.uniform(.03,.07),hole,seg=20);q.scale=(1,1,1);q.rotation_euler=(0,0,a);q.scale=(1,.12,1)
    holes(a0,(0,0,0),1);holes(a1,(0,0,0),2)
    # Keil, herausgezogen
    b0,b1=math.radians(-112),math.radians(-68);sh=(.12,-.52,-.02);V=[];F=[];n=24
    for k in range(n+1):
        a=b0+(b1-b0)*k/n
        for r,z in PP:V.append((r*cos(a)+sh[0],r*sin(a)+sh[1],z+sh[2]))
    F=[(k*m+i,k*m+i+1,(k+1)*m+i+1,(k+1)*m+i) for k in range(n) for i in range(m-1)];obj(V,F,rind);cut(b0,sh);cut(b1,sh);holes(b0,sh,3);holes(b1,sh,4)
    return (52,0,34)
def tulip():
    pe=mat('#ff3b7a',.32,coat=.35,sss=.2);gcol(pe,'z',[(-.45,'#ffd23d'),(-.1,'#ff5a3c'),(.35,'#ff2f86'),(.85,'#c81fd0')]);g=mat('#3fa046',.4,coat=.2,sss=.05,bump=(5,.2,'#7fce5a'))
    for ring,(rr,op) in enumerate(((.46,.0),(.53,.08))):
        for k in range(3):
            a0=2*pi*k/3+ring*pi/3+.3;V=[];F=[];n,m=30,16
            for i in range(n+1):
                t=i/n;prof=rr*(sin(pi*min(1,.06+t*.62))**.75)+op*t**2+.02;w=1.12*(sin(pi*(.08+.92*t))**.55 if t<.995 else 0)*(1-.25*t);z=-.5+1.38*t
                for j in range(m+1):s=j/m*2-1;a=a0+s*w*.98;r=prof*(1-.10*abs(s)**2*(1-t))+.035*t*abs(s)**3;V.append((r*cos(a),r*sin(a),z-.10*s*s*t))
            for i in range(n):
                for j in range(m):F.append((i*(m+1)+j,i*(m+1)+j+1,(i+1)*(m+1)+j+1,(i+1)*(m+1)+j))
            o=obj(V,F,pe);d=o.modifiers.new('s','SOLIDIFY');d.thickness=.03
    tube(spline([(0,0,-.46),(.02,0,-1.0),(.12,0,-1.6),(.3,0,-2.1)],10),[.065]*31,g,18)
    for s,l in((1,1.35),(-1,1.6)):
        V=[];F=[];n,m=30,8
        for i in range(n+1):
            t=i/n;c=Vector((.26-.1*t+s*(.75*t**1.4),-.02*s,-1.95+l*t-.35*t**4));w=.2*sin(pi*(.12+.88*t))**.8
            for j in range(m+1):q=j/m*2-1;V.append(c+Vector((s*.10*q*q,q*w,.0)))
        for i in range(n):
            for j in range(m):F.append((i*(m+1)+j,i*(m+1)+j+1,(i+1)*(m+1)+j+1,(i+1)*(m+1)+j))
        o=obj(V,F,g);d=o.modifiers.new('s','SOLIDIFY');d.thickness=.02
    return (72,10,20)

def pilze():
    random.seed(11)
    st=mat('#f3e6cf',.7,bump=(7,.35,'#d8c4a4'));gcol(st,'z',[(0,'#3f7596'),(.22,'#7fa3a8'),(.62,'#e2d0b0'),(2.6,'#eadcc0')])
    gi=mat('#94705c',.8,emit='#6b4738',es=.35);ri=mat('#e6d2b0',.75,emit='#a88a6c',es=.22);ri2=mat('#efe0c6',.7,bump=(12,.4,'#cdb797'))
    def pilz(x,y,h,R,lean,seed,flach=.62):
        cap=mat('#c98232',.6,bump=(3.2,.25,'#a8621f'));random.seed(seed)
        P=spline([(x,y,0),(x+lean*.10,y,h*.35),(x+lean*.45,y,h*.72),(x+lean,y,h)],12);n=len(P)
        o=tube(P,[R*(.27-.13*min(1,k/n*2.2)+.02*sin(k*.5)) for k in range(n)],st,28);top=P[-1]
        prof=[(0,1.12),(.10,1.09),(.22,.98),(.5,.80),(.8,.46),(.97,.12),(1.0,.0),(.98,-.05),(.93,-.03)];pp=[(p.x,p.y) for p in spline([(a,b,0) for a,b in prof],6)]
        c=lathe([(a*R,b*R*flach) for a,b in pp],cap,72);gcol(cap,'r',[(0,'#5f2c0e'),(.25*R,'#93490f'),(.62*R,'#c98030'),(.9*R,'#dba551'),(1.0*R,'#8c5220')])
        u=lathe([(.93*R,-.03*R*flach),(.6*R,.10*R*flach),(.15*R,.16*R*flach)],gi,72);parts=[c,u]
        for k in range(54):
            a=2*pi*k/54;q=[(.93*R,-.045*R),(.5*R,-.07*R),(.17*R,.0),(.17*R,.12*R*flach),(.6*R,.12*R*flach),(.93*R,-.0*R)];w=.006*R*2
            V=[(r_*cos(a)+s_*w*-sin(a),r_*sin(a)+s_*w*cos(a),z_) for s_ in(-1,1) for r_,z_ in q];parts.append(obj(V,[tuple(range(6)),tuple(range(6,12))]+[(i,(i+1)%6,6+(i+1)%6,6+i) for i in range(6)],ri if k%2 else gi,False))
        rot=Matrix.Rotation(lean*.42/max(h,.5)+random.uniform(-.05,.05),4,'Y')
        for q in parts:q.matrix_world=Matrix.Translation(top)@rot
        z=P[int(n*.74)];r0=R*.17;V=[];F=[]
        for i in range(9):
            for k in range(60):a=2*pi*k/60;t=i/8;rr=r0+R*.22*t**1.3*(1+.10*sin(a*9)*t);V.append((rr*cos(a),rr*sin(a),-R*.34*t-.03*R*sin(a*9+1)*t))
        for i in range(8):
            for k in range(60):F.append((i*60+k,i*60+(k+1)%60,(i+1)*60+(k+1)%60,(i+1)*60+k))
        o=obj(V,F,ri);o.location=z;d=o.modifiers.new('s','SOLIDIFY');d.thickness=.012
    pilz(0,0,2.35,.74,.10,1);pilz(-.34,-.12,1.45,.46,-.52,2,.74);pilz(.32,-.1,1.62,.47,.55,3,.7);pilz(-.24,-.4,.80,.27,-.36,4,.85);pilz(.16,-.46,.62,.21,.10,5,.9);pilz(.46,-.3,.84,.26,.52,6,.85)
    return (0,0,8)
def render(name,size,samp):
    reset();e=globals()[name]();S=bpy.context.scene;vl=bpy.context.view_layer;vl.update()
    pts=[o.matrix_world@Vector(c) for o in S.objects if o.type=='MESH' and not o.hide_render for c in o.bound_box]
    c=sum((Vector((f(p[i] for p in pts) for i in range(3))) for f in(min,max)),Vector())/2;rad=max((p-c).length for p in pts)
    # Kamera: Neigung, Rollen, Drehung
    el,ro,az=[math.radians(x) for x in e];el=pi/2-el if name not in('volleyball','piano','flask','pilze') else el
    # el = Blick von oben
    top={'volleyball':20,'piano':21,'flask':12,'molecule':62,'avocado':58,'chili':62,'corn':10,'snegl':48,'hotdog':44,'smorre':46,'wafel':42,'gouda':30,'tulip':8,'pilze':-13}[name];top=math.radians(top)
    d=Vector((sin(az)*cos(top),-cos(az)*cos(top),sin(top)));cam=bpy.data.objects.new('c',bpy.data.cameras.new('c'));S.collection.objects.link(cam);cam.data.lens=70
    D=rad/sin(math.atan(18/70))*1.02;cam.location=c+d*D;q=(-d).to_track_quat('-Z','Y').to_matrix().to_4x4();q.translation=cam.location;cam.matrix_world=q@Matrix.Rotation(ro,4,'Z');cam.data.clip_end=1e4;S.camera=cam
    X,Y=q.to_3x3().col[0],q.to_3x3().col[1]
    def area(v,col,en,sz):
        l=bpy.data.lights.new('l','AREA');l.color=lin(col)[:3];l.energy=en*rad*rad;l.size=sz*rad;o=bpy.data.objects.new('l',l);S.collection.objects.link(o);p=(X*v[0]+Y*v[1]+d*v[2])*rad*3;o.location=c+p;o.rotation_euler=(-p).to_track_quat('-Z','Y').to_euler();o.visible_camera=False
    area((-.5,.9,.9),'#ffe6bd',270,1.3);area((-1.2,-.3,-.35),'#ff7a9a',230,1.6);area((1.2,.25,-.4),'#5fd6e0',300,1.6);area((.5,-1,.5),'#6a4bb0',90,2.2)
    w=bpy.data.worlds.new('w');S.world=w
    try:w.use_nodes=True
    except Exception:pass
    T=w.node_tree;bg=next(n for n in T.nodes if n.type=='BACKGROUND');n=T.nodes.new('ShaderNodeTexNoise');n.inputs['Scale'].default_value=2.2;r=T.nodes.new('ShaderNodeValToRGB');E=r.color_ramp.elements
    E[0].position=.35;E[0].color=lin('#1a0b4a');E[1].position=.7;E[1].color=lin('#ffb0e8');x=E.new(.5);x.color=lin('#5a3cff');co=T.nodes.new('ShaderNodeTexCoord');T.links.new(co.outputs['Generated'],n.inputs['Vector']);T.links.new(n.outputs[0],r.inputs[0]);T.links.new(r.outputs[0],bg.inputs[0]);bg.inputs[1].default_value=.42
    S.render.engine='CYCLES';C=S.cycles;C.device='CPU';C.samples=samp;C.use_adaptive_sampling=True;C.adaptive_threshold=.03;C.use_denoising=True;C.max_bounces=8;C.film_transparent_glass=True;S.render.film_transparent=True
    S.view_settings.view_transform='Standard';S.render.resolution_x=S.render.resolution_y=size;S.render.image_settings.file_format='PNG';S.render.image_settings.color_mode='RGBA';S.render.filepath=f'/tmp/gx/out/{name}.png'
    t=time.time();bpy.ops.render.render(write_still=True)
    C.samples=8;C.use_denoising=False;C.film_transparent_glass=False;S.view_settings.view_transform='Raw' if 'Raw' in [x.identifier for x in S.view_settings.bl_rna.properties['view_transform'].enum_items] else 'Standard'
    for kind in('n','i'):
        m=bpy.data.materials.new(kind)
        try:m.use_nodes=True
        except Exception:pass
        T=m.node_tree;T.nodes.clear();o=T.nodes.new('ShaderNodeOutputMaterial');e=T.nodes.new('ShaderNodeEmission');T.links.new(e.outputs[0],o.inputs[0])
        if kind=='n':
            g=T.nodes.new('ShaderNodeNewGeometry');v=T.nodes.new('ShaderNodeVectorMath');v.operation='MULTIPLY_ADD';v.inputs[1].default_value=(.5,.5,.5);v.inputs[2].default_value=(.5,.5,.5);T.links.new(g.outputs['Normal'],v.inputs[0]);T.links.new(v.outputs[0],e.inputs[0])
        else:
            g=T.nodes.new('ShaderNodeObjectInfo');w=T.nodes.new('ShaderNodeTexWhiteNoise');w.noise_dimensions='1D';T.links.new(g.outputs['Random'],w.inputs['W']);T.links.new(w.outputs['Color'],e.inputs[0])
        bpy.context.view_layer.material_override=m;S.render.filepath=f'/tmp/gx/out/{name}_{kind}.png';bpy.ops.render.render(write_still=True)
    print('OK',name,round(time.time()-t,1),flush=True)
names=sys.argv[3:] or ['volleyball','piano','flask','molecule','avocado','chili','corn','snegl','hotdog','smorre','wafel','gouda','tulip','pilze']
import traceback
for n in names:
    try:render(n,int(sys.argv[1]),int(sys.argv[2]))
    except Exception:traceback.print_exc();print('FAIL',n,flush=True)
