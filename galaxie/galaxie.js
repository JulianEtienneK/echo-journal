/* Galaxie (24.12.2026, Julian): psychedelische Galaxie als Hintergrund der drei Sprachkurse.
   Klavier, Volleyball, Kolben und Serotonin sind überall dabei, das Essen passt zur Sprache.
   Die Objekte sind mit Blender gerendert. Läuft nur, wenn data-scene="galaxie" aktiv ist,
   und pausiert, sobald die Szene hinter Listen verschwindet (--dim) oder die App im Hintergrund liegt. */
(()=>{
const D=document.documentElement,sky=document.getElementById("sky"),base=document.currentScript.src.replace(/[^/]*$/,"");
const KURS={
 es:{obj:["avocado","chili","corn"],c:[[.62,.36,.62],[.44,.36,.42],[.00,.16,.30]],bg:[.075,.018,.15]},
 da:{obj:["snegl","hotdog","smorre"],c:[[.34,.50,.66],[.40,.38,.36],[.62,.30,.10]],bg:[.010,.040,.125]},
 nl:{obj:["wafel","gouda","tulip"],c:[[.66,.40,.46],[.42,.34,.46],[.04,.20,.52]],bg:[.095,.020,.105]}
}[document.currentScript.dataset.kurs];
if(!KURS||!sky)return;
const box=document.createElement("div");box.id="gx";box.innerHTML="<canvas></canvas>";sky.insertBefore(box,document.getElementById("dim"));
const cv=box.firstChild,gl=cv.getContext("webgl",{alpha:true,antialias:false,powerPreference:"low-power"});

/* alpha:true ist Absicht: mit deckendem Kontext zeigt Chrome oben einen schwarzen Streifen. */
/* ---- Himmel: Spiralgalaxie mit verwirbelten Farbbändern ---- */
const FS=`precision highp float;uniform vec2 r;uniform float t;uniform vec2 ce;uniform float u;uniform vec3 A,B,C,G;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*n(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.1;a*=.5;}return s;}
vec3 pal(float x){return A+B*cos(6.2832*(x+C));}
float st(vec2 p,float k,float d){p*=k;vec2 i=floor(p),f=fract(p)-.5;float a=h(i);if(a<d)return 0.;vec2 o=vec2(h(i+7.),h(i+13.))-.5;float l=length(f-o*.7);return (1.-smoothstep(.0,.09*a,l))*(.55+.45*sin(t*(.6+a*2.)+a*50.));}
void main(){
 vec2 q=(gl_FragCoord.xy-ce)/u;float ro=-.42;vec2 p=mat2(cos(ro),-sin(ro),sin(ro),cos(ro))*q;p.y*=1.55;
 float d=length(p)+1e-4,a=atan(p.y,p.x),tw=t*.045;
 vec2 w=vec2(fb(q*1.7+tw),fb(q*1.7+vec2(5.2,1.3)-tw*.8));
 float sp=a*2.-log(d+.05)*4.6-t*.11+(w.x-.5)*3.4;
 vec2 e=vec2(cos(sp*.5),sin(sp*.5))*(.7+d);
 float f=fb(e*1.7+w*2.2+vec2(0.,tw));
 float arm=pow(.5+.5*cos(sp),1.5)*(1.-smoothstep(.12,1.75,d));
 float ri=.5+.5*sin((f*2.6+w.y*1.8-d*1.1)*9.+t*.22);
 vec3 c1=pal(f*1.15+d*.42-t*.018),c2=pal(w.x*1.3-d*.35+.45+t*.012);
 vec3 c=G*(1.2-.35*length(q));
 c+=max(c2,0.)*pow(fb(q*1.25+w*2.6),1.9)*.95;
 c+=max(c1,0.)*arm*(.45+f*1.9);
 vec3 c3=max(pal(f*2.1-d*.5+t*.02+.3),0.);c+=c3*pow(ri,5.)*(.34+1.15*arm)*(1.-smoothstep(.3,2.1,d));
 c*=1.-.42*smoothstep(.58,.76,fb(e*2.4+9.))*smoothstep(.12,.4,d);
 c+=vec3(1.,.90,.80)*(.085/(d*d*5.+.075))*.62+pal(.1+t*.012)*.10/(d+.22);
 float s=st(q+3.,17.,.80)+st(q+9.,34.,.84)*.7;c+=s*vec3(1.,.95,1.);
 c=1.-exp(-c*1.22);float l=dot(c,vec3(.3,.55,.15));c=clamp(mix(vec3(l),c,1.42),0.,1.);
 float y=gl_FragCoord.y/r.y;c*=1.-.48*smoothstep(.68,.95,y);c*=.6+.4*smoothstep(.0,.2,y);
 gl_FragColor=vec4(c+(h(gl_FragCoord.xy)-.5)/255.*1.5,1.);}`;
let U=null;
function setup(){if(!gl)return;const sh=(k,s)=>{const x=gl.createShader(k);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(x));return x};
 const P=gl.createProgram();gl.attachShader(P,sh(gl.VERTEX_SHADER,"attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}"));gl.attachShader(P,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(P);if(!gl.getProgramParameter(P,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(P));gl.useProgram(P);
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(P,0,"p");const loc=gl.getAttribLocation(P,"p");gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);
 U={};for(const k of["r","t","ce","u","A","B","C","G"])U[k]=gl.getUniformLocation(P,k);
 gl.uniform3fv(U.A,KURS.c[0]);gl.uniform3fv(U.B,KURS.c[1]);gl.uniform3fv(U.C,KURS.c[2]);gl.uniform3fv(U.G,KURS.bg)}
try{setup()}catch(e){U=null;console.warn("Galaxie: Shader nicht verfügbar, Standbild bleibt.",e)}
if(!U)cv.style.display="none";
cv.addEventListener("webglcontextlost",e=>{e.preventDefault();U=null;cv.style.display="none"});
cv.addEventListener("webglcontextrestored",()=>{try{setup();cv.style.display="";fit()}catch(e){U=null}});

/* ---- Schwebende Objekte: g = Größe, w = Winkel auf der Bahn, v = Drehtempo ---- */
const [f1,f2,f3]=KURS.obj;
const OBJ=[["volleyball",.25,0,1],[f1,.26,1.05,-.7],["flask",.29,2.09,.6],[f2,.27,3.14,-.5],["molecule",.30,4.19,.8],[f3,.27,5.24,-.6]].map(([k,g,w,v],i)=>({k,g,w,v,i}));
const add=k=>{const m=new Image();m.src=base+k+".webp";m.alt="";m.decoding="async";m.draggable=false;m.onload=()=>fit();box.appendChild(m);return m};
for(const o of OBJ)o.el=add(o.k);
const piano=add("piano");piano.className="mitte";
let W=0,H=0,S=0,cx=0,cy=0,rx=0,ry=0,zt=0,zb=0,F=0;
/* Freie Fläche zwischen Begrüßung und Karte: dort kreisen die Objekte, egal wie hoch der Bildschirm ist. */
function zone(){const p=document.querySelector(".hero h1+p"),f=document.querySelector(".hero .foot");if(!p||!f||scrollY>4)return false;
 const a=p.getBoundingClientRect().bottom,b=f.getBoundingClientRect().top;if(b-a<120||(Math.abs(a-zt)<8&&Math.abs(b-zb)<8))return false;zt=a;zb=b;return true}
/* Beim Üben (Fokus) gehört die Mitte dem Wort: Objekte an den Rand, Flügel weg, Himmel gedimmt (CSS). */
const quiet=()=>!document.querySelector(".hero")&&!document.querySelector(".look");
function fit(){W=innerWidth;H=box.clientHeight||innerHeight;zone();const a=zt||H*.24,b=zb||H*.735,Z=b-a;S=Math.min(W,Z*.97,620);cx=W/2;cy=(a+b)/2;rx=Math.min(W*.375,Math.max(Z*.72,S*.375),400);ry=Math.max(40,Z/2-S*.115);
 for(const o of OBJ)o.el.style.width=o.g*S*Math.sqrt((o.el.naturalWidth||1)/(o.el.naturalHeight||1))+"px";piano.style.width=.45*S+"px";
 if(U){const q=Math.min(.75,560/Math.max(W,1));cv.width=Math.max(2,W*q|0);cv.height=Math.max(2,H*q|0);gl.viewport(0,0,cv.width,cv.height);gl.uniform2f(U.r,cv.width,cv.height);gl.uniform2f(U.ce,cv.width/2,cv.height*.515);gl.uniform1f(U.u,Math.min(cv.width*.62,cv.height*.36))}}
const put=(el,x,y,s,r,z,b)=>{el.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,-50%) rotate(${r.toFixed(2)}deg) scale(${s.toFixed(3)})`;if(el._z!==z)el.style.zIndex=el._z=z;b=b.toFixed(2);if(el._b!==b)el.style.filter=`brightness(${el._b=b})`};
function draw(t){
 if(U){gl.uniform1f(U.t,t+20);gl.drawArrays(gl.TRIANGLES,0,3)}
 for(const o of OBJ){const a=o.w+t*.045+.25,dz=Math.sin(a+.5),s=.9+.17*dz;
  put(o.el,cx+Math.cos(a)*(rx+(W*.5-rx)*F)+Math.sin(t*.31+o.i*2)*6,cy+(H*.47-cy)*F+Math.sin(a)*(ry+(H*.42-ry)*F)+Math.sin(t*.43+o.i*1.7)*9,s*(1-.15*F),Math.sin(t*.16*o.v+o.i)*24,dz>0?3:1,.86+.14*dz)}
 put(piano,cx+Math.sin(t*.23)*9,cy+Math.sin(t*.37)*11,1+.03*Math.sin(t*.29),Math.sin(t*.19)*9,2,1)}
let on=false,last=0,T=0,chk=0;
const visible=()=>D.dataset.scene==="galaxie"&&!document.hidden&&parseFloat(D.style.getPropertyValue("--dim")||0)<.9;
function loop(n){if(!on)return;requestAnimationFrame(loop);if(n-last<30)return;const dt=Math.min(.1,(n-last)/1e3);last=n;if(!visible()){on=false;return}T+=dt;const q=quiet()?1:0;F+=(q-F)*Math.min(1,dt*3.2);if(Math.abs(q-F)<.002)F=q;if(!q&&n-chk>700){chk=n;const c=zt,d=zb;if(zone()&&(c!==zt||d!==zb))fit()}box.classList.toggle("ruhig",!!q);draw(T)}
function wake(){if(!on&&visible()){if(W!==innerWidth||!W)fit();on=true;last=performance.now();draw(T);requestAnimationFrame(loop)}}
addEventListener("resize",()=>{if(innerWidth!==W||Math.abs(innerHeight-H)>140){fit();if(visible())draw(T)}});
document.addEventListener("visibilitychange",wake);
new MutationObserver(wake).observe(D,{attributes:true,attributeFilter:["data-scene","style"]});
window.__gx={draw:t=>{on=false;fit();T=t;draw(t)}};
fit();wake();
})();
