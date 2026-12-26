{
// ================== CONTENT PARSING ==================
// Content files push objects into window.HP: {lvl, intro, decks:[{id,name,ic,raw}], gram:[{id,title,ic,html,q}], talks:[{id,title,ic,raw}], reads:[{id,title,es,de,q}], missions:[[id,text]]}
const LV=(window.HP||[]).slice().sort((a,b)=>"A1A2B1B2C1C2".indexOf(a.lvl)-"A1A2B1B2C1C2".indexOf(b.lvl));
const lines=r=>r.split("\n").map(s=>s.trim()).filter(Boolean);
LV.forEach(L=>{
 L.gram.forEach(g=>{g.html=g.html.replace(/🇵🇪\s*/gu,'<b>Dänemark:</b> ').replace(/⚠️\s*/gu,'')});
 L.decks.forEach(d=>{d.cards=lines(d.raw).map((l,i)=>{const p=l.split("|");return{id:L.lvl+":"+d.id+":"+i,lvl:L.lvl,deck:d.id,da:p[0],de:p[1]||"",pe:!!p[2]}})});
 L.gram.forEach(g=>{g.qs=lines(g.q).map(l=>{const p=l.split("|");return[p[0],p[1].split(";"),+p[2]]})});
 (L.talks||[]).forEach(t=>{t.lines=lines(t.raw).map(l=>{if(l.startsWith("T:"))return{t:l.slice(2).trim()};const p=l.slice(2).split(";;").map(s=>s.trim());return{me:p.slice(0,-1),ok:0,why:p[p.length-1]}})});
 (L.reads||[]).forEach(r=>{r.qs=lines(r.q).map(l=>{const p=l.split("|");return[p[0],p[1].split(";"),+p[2]]})});
});
const ALLCARDS=LV.flatMap(L=>L.decks.flatMap(d=>d.cards));
const ALLTALKS=LV.flatMap(L=>(L.talks||[]).map(t=>Object.assign(t,{lvl:L.lvl})));
const ALLGRAM=LV.flatMap(L=>L.gram.map(g=>Object.assign(g,{lvl:L.lvl})));
const ALLREADS=LV.flatMap(L=>(L.reads||[]).map(r=>Object.assign(r,{lvl:L.lvl})));

// ================== STATE ==================
const KEY="echo-dansk-kursus";
const ld=d=>{const x=d||new Date();return x.getFullYear()+"-"+String(x.getMonth()+1).padStart(2,"0")+"-"+String(x.getDate()).padStart(2,"0")};
const today=()=>ld(),yest=()=>ld(new Date(Date.now()-864e5));
let S;try{S=JSON.parse(localStorage.getItem(KEY))}catch(e){}
S=Object.assign({xp:0,streak:0,best:0,last:null,dayXp:0,day:today(),goal:50,newPerDay:15,newToday:0,plan:{d:today(),g:0,r:0,t:0,b:0,x:0},srs:{},talk:{},gram:{},read:{},miss:{},open:["A1"],cur:"A1"},S||{});
if(S.day!==today()){S.day=today();S.dayXp=0;S.newToday=0}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
function addXp(n){S.xp+=n;S.dayXp+=n;logDay().x+=n;const t=today();
 if(S.last!==t){S.streak=S.last===yest()?S.streak+1:1;S.last=t;S.best=Math.max(S.best,S.streak)}
 if(S.dayXp>=S.goal&&S.dayXp-n<S.goal)pop("Tagesziel geschafft");
 const lvBefore=1+Math.floor((S.xp-n)/200),lvNow=1+Math.floor(S.xp/200);if(lvNow>lvBefore)setTimeout(()=>pop("Level "+lvNow+" erreicht"),1400);
 save();hdr()}
const $=i=>document.getElementById(i);
// Level-Fortschritt: Stufe gilt als geschafft bei ≥70 % Karten gelernt, ≥70 % Grammatik ≥60 %, alle Gespräche
function lvProg(lvl){const L=LV.find(x=>x.lvl===lvl);const cs=L.decks.flatMap(d=>d.cards);
 const c=cs.filter(x=>S.srs[x.id]&&S.srs[x.id].iv>=1).length/cs.length;
 const g=L.gram.filter(x=>(S.gram[x.id]||0)>=60).length/L.gram.length;
 const t=(L.talks||[]).length?(L.talks.filter(x=>S.talk[x.id]).length/L.talks.length):1;
 return{c,g,t,all:(c+g+t)/3,done:c>=.7&&g>=.7&&t>=.7}}
// Spaced Repetition (SM-2-Variante)
const ownCards=()=>S.own.map(o=>({id:"own:"+o.n,lvl:"Eigene",deck:"own",da:o.da,de:o.de,own:true})),allCards=()=>ownCards().concat(ALLCARDS);
function dueCards(){const now=Date.now();return allCards().filter(c=>(c.own||S.open.includes(c.lvl))&&S.srs[c.id]&&S.srs[c.id].due<=now)}
// Reihenfolge neuer Karten: eigene Wörter, dann Lieblingsthemen, dann nach Häufigkeit
function newCards(){const fresh=c=>!S.srs[c.id],L=ALLCARDS.filter(c=>c.lvl===S.cur&&fresh(c)),f=c=>S.focus.includes(c.lvl+":"+c.deck);return ownCards().filter(fresh).concat(L.filter(f),L.filter(c=>!f(c)))}
const learned=c=>!!S.srs[c.id]&&S.srs[c.id].iv>=1;
const logDay=()=>S.log[today()]=S.log[today()]||{x:0,c:0};
const srsOpt=r=>({alt:r.iv,faellig:r.due,fehler:Math.max(0,(2.5-r.ef)/.2),frueher:1});
const wann=(c,g)=>ABSTAND.text(ABSTAND.vorschau(S.srs[c.id]||{},g,srsOpt(S.srs[c.id]||{iv:0,ef:2.5,due:0})));
function grade(c,g){const isNew=!S.srs[c.id];const r=S.srs[c.id]||{iv:0,ef:2.5,due:0};if(r.x)return;
 // g wie überall in Echo: 1 nochmal · 2 schwer · 3 gewusst · 4 leicht. Abstände aus ../abstand.js (FSRS, bis 100 Jahre); iv und ef bleiben für Anzeigen und den Übertragungscode
 const d=ABSTAND.note(r,g,srsOpt(r));
 if(g===1){r.iv=0;r.ef=Math.max(1.3,r.ef-.2);r.due=Date.now()+60e3}
 else{r.iv=d;if(g>2)r.ef=Math.min(3,r.ef+.05);r.due=ABSTAND.termin(d)}
 if(isNew)S.newToday++;logDay().c++;S.srs[c.id]=r;save();
 if(window.EULE&&(g<3||(g<4&&r.S<45)))EULE.push({src:"da",q:"Dänisch: "+c.de,a:c.da,ref:c.id})}
// Schnittstelle für die Tagesrunde (../runde.js): junge Karten fremd → deutsch, ab einer Woche Abstand andersherum
window.RUNDEN={key:KEY,karte:id=>S.srs[id],save:()=>save(),weiter:()=>{},due:()=>dueCards().map(c=>{const r=S.srs[c.id],w=r.iv>=7;return{id:c.id,q:w?"Dänisch: "+c.de:c.da,a:w?c.da:c.de,ctx:w?"":"Was heißt das?",S:r.S||r.iv||.5,L:r.L||r.due-(r.iv||0)*864e5}}),
 note(id,g,sec){const c=allCards().find(x=>x.id===id);if(!c)return;grade(c,g);addXp(g>1?3:1);
  try{const o=JSON.parse(localStorage.getItem("echo-dansk")||"{}")||{},d=today();o.sec=o.sec||{};o.sec[d]=(o.sec[d]||0)+Math.round(sec);o.updated=Date.now();localStorage.setItem("echo-dansk",JSON.stringify(o))}catch(e){}}};

// Sprachausgabe
let voice=null;function pickVoice(){const v=speechSynthesis.getVoices();voice=v.find(x=>/da-DK/i.test(x.lang))||v.find(x=>/^da/i.test(x.lang))||null}
if("speechSynthesis"in window){pickVoice();speechSynthesis.onvoiceschanged=pickVoice}
// Schrägstriche und Auslassungspunkte als Pause sprechen, nicht vorlesen
const spoken=t=>String(t).replace(/\(.*?\)/g,"").replace(/\s*\/\s*/g,", ").replace(/\s*…\s*/g,", ").replace(/([.!?¿¡]),/g,"$1").replace(/^[,\s]+|[,\s]+$/g,"").replace(/\s{2,}/g," ");
// Sprachwarteschlange: spricht Satz für Satz, lässt sich stoppen und meldet, wann sie wirklich fertig ist
const SY="speechSynthesis"in window?speechSynthesis:null,SP={id:0,on:false,text:"",cut:null};
function hush(){micOff();const f=SP.cut;SP.id++;SP.on=false;SP.text="";SP.cut=null;if(SY&&(SY.speaking||SY.pending))SY.cancel();if(f)f()}
function speak(parts,o={}){hush();const my=SP.id,end=()=>{if(my!==SP.id)return;SP.on=false;SP.text="";SP.cut=null;if(o.end)o.end()};
 const list=parts.map(spoken);if(!SY||!SY.getVoices().length||!list.some(Boolean)){setTimeout(end,900);return}
 SP.on=true;SP.cut=o.cut||null;let i=0;const rate=o.rate||S.cfg.rate;
 const next=()=>{if(my!==SP.id)return;if(i>=list.length)return end();if(o.part)o.part(i);if(!list[i]){i++;return next()}
  const u=SP.u=new SpeechSynthesisUtterance(list[i]);u.lang=voice?voice.lang:"da-DK";if(voice)u.voice=voice;u.rate=rate;let done=0;const go=()=>{if(done)return;done=1;clearTimeout(T);i++;next()};
  const T=setTimeout(go,3000+list[i].length*130/rate);u.onend=go;u.onerror=go;SY.speak(u)};
 if(SY.speaking||SY.pending)setTimeout(next,90);else next()}
window.say=(t,rate,end)=>{speak([t],{rate,end});SP.text=t};
// Nochmal auf denselben Lautsprecher tippen stoppt
function sayBtn(b){const t=b.dataset.say;if(SP.on&&SP.text===t)return hush();const off=()=>{b.classList.remove("on");b.innerHTML=ic("say")};speak([t],{end:off,cut:off});if(SP.on){SP.text=t;b.classList.add("on");b.innerHTML=ic("stop")}}

const IC={clock:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.6V12l2.8 1.8"/>',mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.500 11.500a6.500 6.500 0 0 0 13 0M12 18v3"/>',stop:'<rect x="6.500" y="6.500" width="11" height="11" rx="2" fill="currentColor"/>',quote:'<path d="M10 7H5.500v6H9c0 2.500-1 3.500-3 4M19 7h-4.500v6H18c0 2.500-1 3.500-3 4"/>',back:'<path d="M19 12H5M11 6l-6 6 6 6"/>',cfg:'<path d="M4 7h9M19 7h1M4 17h1M11 17h9"/><circle cx="16" cy="7" r="2.600"/><circle cx="8" cy="17" r="2.600"/>',flag:'<path d="M6 21V4M6 5c4-2.500 8 2.500 12 0v9c-4 2.500-8-2.500-12 0"/>',chart:'<path d="M5 20v-7M12 20V5M19 20v-10"/>',bin:'<path d="M5 7h14M10 7V4.500h4V7M7 7l.8 13h8.400L17 7M10.500 11v5M13.500 11v5"/>',pal:'<path d="M12 3a9 9 0 1 0 0 18c1.600 0 2-1 1.600-2.200-.5-1.500.3-2.800 2-2.800H18a3 3 0 0 0 3-3.200C20.800 7.300 16.800 3 12 3z"/><path d="M7.500 12.500h.01M9.500 8h.01M14.500 7.500h.01" stroke-width="2.600"/>',share:'<path d="M12 15V3M8 6.500 12 2.500l4 4M8 10H6.500A1.500 1.500 0 0 0 5 11.500v8A1.500 1.500 0 0 0 6.500 21h11a1.500 1.500 0 0 0 1.500-1.500v-8a1.500 1.500 0 0 0-1.500-1.500H16"/>',phone:'<rect x="6.500" y="2.500" width="11" height="19" rx="2.500"/><path d="M11 18.500h2"/>',plus:'<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M12 8.500v7M8.500 12h7"/>',sun:'<path d="M3 17h18M6 17a6 6 0 0 1 12 0M12 4v3M4.5 8.5l2 1.8M19.5 8.5l-2 1.8M7 21h10"/>',cards:'<rect x="4" y="7" width="12" height="14" rx="2.5"/><path d="M8 3.6h9.500A2.500 2.500 0 0 1 20 6.100V17"/>',talk:'<path d="M20 12a7.500 7.500 0 0 1-11 6.600L4 20l1.400-4.500A7.500 7.500 0 1 1 20 12z"/>',gram:'<path d="M4 19 9.500 5 15 19M6 14.500h7M17 9h4M19 9v10"/>',read:'<path d="M12 6.500C10 5 7 4.500 3.500 5v13.500c3.500-.5 6.500 0 8.500 1.500 2-1.500 5-2 8.500-1.500V5C17 4.500 14 5 12 6.500zV20"/>',say:'<path d="M4 10v4h3.500L12 18V6L7.500 10zM15.500 9.500a3.500 3.500 0 0 1 0 5M18 7a7 7 0 0 1 0 10"/>',x:'<path d="M6 6l12 12M18 6 6 18"/>',ok:'<path d="M5 12.500l4.500 4.500L19 7.500"/>',go:'<path d="M5 12h14M13 6l6 6-6 6"/>',fire:'<path d="M12 3c1 4 5.500 6 5.500 11a5.500 5.500 0 0 1-11 0c0-2 1-3.500 2-4.500.3 1.500 1 2.300 2 2.500C10 9 10.500 5.500 12 3z"/>',star:'<path d="M12 4l2.300 5 5.400.600-4 3.700 1.100 5.400L12 16l-4.800 2.700 1.100-5.400-4-3.700 5.400-.6z"/>'};
const ic=n=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${IC[n]}</svg>`;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const norm=s=>s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[¿?¡!.,;:«»"]/g,"").replace(/\s+/g," ").trim();
// „uno / una“, „el / la guía“: jede Form einzeln oder alles zusammen gilt als richtig
const variants=es=>{const t=es.replace(/\(.*?\)/g,""),p=t.split("/").map(x=>x.trim()),m=t.match(/^\s*(el|la|los|las)\s*\/\s*(el|la|los|las)\s+(.+)$/i);return[t.replace(/\//g," "),...(m?[m[1]+" "+m[3],m[2]+" "+m[3]]:p)].map(norm).filter(Boolean)};
const spk=t=>`<button class="speak" data-say="${esc(t)}" aria-label="Anhören">${ic("say")}</button>`;
document.addEventListener("click",e=>{const b=e.target.closest("[data-say]");if(b)sayBtn(b);const g=e.target.closest("[data-go]");if(g)go(g.dataset.go)});

function hdr(){const mh=$("sMin");if(mh){const m=minHeute();mh.innerHTML=ic("clock")+m;mh.classList.toggle("done",m>=10)}$("sStreak").innerHTML=ic("fire")+(S.last===today()||S.last===yest()?S.streak:0);$("sXp").innerHTML=ic("star")+S.xp.toLocaleString("de-DE")}
let popT;function pop(t){const p=$("pop");p.textContent=t;p.classList.add("show");clearTimeout(popT);popT=setTimeout(()=>p.classList.remove("show"),1900)}
function checkUnlock(){LV.forEach((L,i)=>{const n=LV[i+1];if(n&&!S.open.includes(n.lvl)&&lvProg(L.lvl).done){S.open.push(n.lvl);save();pop("Stufe "+n.lvl+" ist offen")}})}

// ================== SZENE ==================
const root=document.documentElement.style;let baseDim=0,home_=false;
function scene(limb,dim=0,sink=0){root.setProperty("--limb",limb);root.setProperty("--sink",sink);baseDim=dim;onScroll()}
function onScroll(){root.setProperty("--dim",home_?Math.min(.92,scrollY/innerHeight*1.5):baseDim);root.setProperty("--hb",Math.min(1,scrollY/60))}
addEventListener("scroll",onScroll,{passive:true});

const cv=$("stars");function stars(){const d=Math.min(2,devicePixelRatio||1),W=cv.width=innerWidth*d,H=cv.height=innerHeight*.7*d,c=cv.getContext("2d");let s=7;const r=()=>(s=s*16807%2147483647)/2147483647;
 const n=Math.min(420,innerWidth*innerHeight/2600);for(let i=0;i<n;i++){const x=r()*W,y=r()*H,m=r(),R=(m>.965?1.9:m>.8?1.05:.55)*d;c.globalAlpha=.3+r()*.65;c.fillStyle=r()>.75?"#ffd9b0":"#e6f0f2";c.beginPath();c.arc(x,y,R,0,7);c.fill();if(m>.965){c.globalAlpha=.1;c.beginPath();c.arc(x,y,R*3.2,0,7);c.fill()}}neuron()}

/* 23.12.2026: zwischen den Sternen ein Neuron — Soma, Dendriten, Axon mit Synapsen.
   Julians Fach steht so im Hintergrund, ohne dass es jemandem ins Auge springt. */
function neuron(){const c=cv.getContext("2d"),d=Math.min(2,devicePixelRatio||1),W=cv.width,H=cv.height;
 const x=W*.74,y=H*.3,r=7*d;c.save();c.globalAlpha=.5;c.strokeStyle="#cfe3ff";c.fillStyle="#e8f1ff";c.lineWidth=1.2*d;
 const arms=[[-1,-.7],[-1.15,.25],[-.45,-1.1],[.25,-1.05],[-.2,1.05],[.7,.85]];
 for(const[a,b]of arms){const L=46*d+Math.abs(a*b)*40*d;c.beginPath();c.moveTo(x,y);
  c.quadraticCurveTo(x+a*L*.6,y+b*L*.6,x+a*L,y+b*L);c.stroke();
  const t=.55;c.beginPath();c.moveTo(x+a*L*t,y+b*L*t);c.lineTo(x+a*L*t+b*18*d,y+b*L*t-a*18*d);c.stroke()}
 c.beginPath();c.moveTo(x,y);c.bezierCurveTo(x+90*d,y+30*d,x+150*d,y-20*d,x+230*d,y+34*d);c.stroke();
 for(const t of[.45,.75,1]){const px=x+230*d*t,py=y+34*d*t;c.globalAlpha=.65;c.beginPath();c.arc(px,py,2.2*d,0,7);c.fill()}
 c.globalAlpha=.75;c.beginPath();c.arc(x,y,r,0,7);c.fill();c.restore()}
stars();let rw=innerWidth;addEventListener("resize",()=>{if(innerWidth!==rw){rw=innerWidth;stars()}});


// ================== GESTALTUNG ==================
const SCN=[["galaxie","Galaxie","../galaxie/still-da","#160a2c"],["nordlys","Nordlicht","nordlys","#0b1f3a"],["kyst","Küstenmorgen","kyst","#7fc4e8"],["havn","Hafenhäuser","havn","#6fb9e4"],["skov","Buchenwald","skov","#8ed0b4"],["aften","Abendrot","kyst","#e0a9a0"],["nat","Sternennacht","kyst","#15224d"]];
const ACC=[["pink","Pink","#c8115a","#ff9dc0"],["orange","Orange","#b34300","#ffb07a"],["gruen","Grün","#1f7038","#8be0a2"],["tuerkis","Türkis","#0a6f73","#6fdcd6"],["blau","Blau","#1459bd","#9cc6ff"],["lila","Lila","#6a3cc2","#cbb0ff"]];
const FNT=[["rund","Rund","Fredoka"],["klassisch","Klassisch","Newsreader"],["schlicht","Schlicht","'Instrument Sans'"]];
const PET=[["maage","Möwe"],["hare","Hase"],["sael","Seehund"],["none","Keiner"]];
const has=(L,v,d)=>L.some(x=>x[0]===v)?v:d,txt=(x,n)=>typeof x==="string"?x.replace(/\s+/g," ").trim().slice(0,n):"";
const cleanLook=o=>{o=o&&typeof o==="object"?o:{};return{gx:1,scene:o.gx?has(SCN,o.scene,"galaxie"):"galaxie",accent:has(ACC,o.accent,"blau"),font:has(FNT,o.font,"rund"),size:o.size==="gross"?"gross":"normal",pet:has(PET,o.pet,"none"),petName:txt(o.petName,16),name:txt(o.name,20)}};
function applyLook(){const K=S.look=cleanLook(S.look),E=document.documentElement,c=ACC.find(x=>x[0]===K.accent),sc=SCN.find(x=>x[0]===K.scene);E.dataset.scene=K.scene;E.dataset.font=K.font;E.dataset.size=K.size;
 root.setProperty("--act",c[2]);root.setProperty("--sun",["galaxie","noche","nat","nacht"].includes(K.scene)?c[3]:c[2]);const f=sc[2]+(sc[0]==="galaxie"?".webp":".svg");if($("andes").getAttribute("src")!==f)$("andes").src=f;document.querySelector("meta[name=theme-color]").content=sc[3]}
// Begleiter; Decke, Mütze und Quasten tragen die gewählte Farbe
const EYE=(x,y,r=3.6)=>`<g><circle cx="${x}" cy="${y}" r="${r}" fill="#2b2230"/><circle cx="${x+1.1}" cy="${y-1.2}" r="${r*.34}" fill="#fff"/></g>`;
const PETS={
maage:`<g fill="#f3a93c"><rect x="48" y="96" width="7" height="20" rx="3.5"/><rect x="66" y="96" width="7" height="20" rx="3.5"/><path d="M40,116h22l-4,6H44z"/><path d="M58,116h22l-4,6H62z"/></g><g fill="#fdfdfb"><ellipse cx="60" cy="74" rx="34" ry="28"/><circle cx="60" cy="40" r="23"/></g><path d="M28,70q26-16 54,-4q-12,26 -44,22q-12,-2 -10,-18z" fill="#cfd8de"/><path d="M34,74q22-11 42,-2q-12,18 -36,14q-8,-2 -6,-12z" fill="#b8c5ce"/><path d="M83,40l18,6-18,7z" fill="#f3a93c"/><path d="M83,46l18,0-18,7z" fill="#dd8f27"/>${EYE(72,36,3.4)}<path d="M88,66q12,4 18,16q-12,2 -20,-6z" fill="#cfd8de"/>`,
hare:`<g fill="#c9a98a"><ellipse cx="60" cy="86" rx="31" ry="30"/><circle cx="60" cy="48" r="24"/><path d="M45,30q-7-26 2-30q9-4 11,24z"/><path d="M75,30q7-26 -2-30q-9-4 -11,24z"/></g><g fill="#f0dcc8"><path d="M47,28q-5-20 1-23q6-3 8,19z"/><path d="M73,28q5-20 -1-23q-6-3 -8,19z"/><ellipse cx="60" cy="96" rx="18" ry="17"/></g><circle cx="94" cy="92" r="11" fill="#e3cbb2"/>${EYE(51,47)}${EYE(69,47)}<path d="M60,55l5,4h-10z" fill="#b2707f"/><path d="M60,59v5" stroke="#9c6270" stroke-width="2.4" stroke-linecap="round"/><path d="M38,56h-14M38,62h-13M82,56h14M82,62h13" stroke="#b49a80" stroke-width="2" stroke-linecap="round"/>`,
sael:`<g fill="#8fa3b4"><path d="M24,104q0-34 36-34q36,0 36,34q0,12 -12,12h-48q-12,0 -12,-12z"/><circle cx="60" cy="56" r="25"/><path d="M18,112q-10-14 2-20q10-4 16,10z"/><path d="M102,112q10-14 -2-20q-10-4 -16,10z"/></g><g fill="#b9c8d4"><ellipse cx="60" cy="100" rx="22" ry="16"/><circle cx="45" cy="88" r="4"/><circle cx="76" cy="94" r="3.4"/><circle cx="62" cy="80" r="3.4"/></g>${EYE(50,54)}${EYE(70,54)}<ellipse cx="60" cy="66" rx="7" ry="5" fill="#5f7384"/><path d="M60,70v5" stroke="#5f7384" stroke-width="2.4" stroke-linecap="round"/><path d="M48,66h-16M48,71h-15M72,66h16M72,71h15" stroke="#7e92a3" stroke-width="2" stroke-linecap="round"/>`};
const petSvg=k=>`<svg viewBox="0 -4 120 124" aria-hidden="true">${PETS[k]}</svg>`,petName=()=>S.look.petName||{maage:"Möwe",hare:"Hase",sael:"Seehund"}[S.look.pet];
const petBtn=()=>S.look.pet==="none"?"":`<button class="pet" data-pet aria-label="${esc(petName())} antippen">${petSvg(S.look.pet)}</button>`;
const CHEER=[["Du kan godt!","Du schaffst das!"],["Godt at se dig!","Schön, dich zu sehen!"],["Lidt ad gangen","Schritt für Schritt"],["Så er vi i gang!","Los geht's!"],["I dag er en god dag!","Heute ist ein guter Tag!"],["En mere?","Noch eine?"],["Hvor er du dygtig!","Du machst das gut!"],["Bliv ved!","Weiter so!"],["Det var hyggeligt","Das war schön"]];
document.addEventListener("click",e=>{const p=e.target.closest("[data-pet]");if(!p)return;p.classList.remove("hop");void p.offsetWidth;p.classList.add("hop");setTimeout(()=>p.classList.remove("hop"),650);
 const c=CHEER[Math.random()*CHEER.length|0];say(c[0]);document.querySelectorAll(".say").forEach(x=>x.remove());if(p.closest(".word"))return pop(c[0]);p.insertAdjacentHTML("afterend",`<div class="say rise" role="status"><span lang="da">${c[0]}</span><small>${S.look.petName?esc(S.look.petName)+": ":""}${c[1]}</small></div>`);const b=p.nextElementSibling;setTimeout(()=>b.remove(),3200)});
function design(){mode("look");home_=false;const w=Math.max(innerWidth,640)*.6;scene(12,0,15-(100-w/innerHeight*100));
 const K=S.look,grid=(k,L,f)=>`<div class="pick">${L.map(x=>`<button data-k="${k}" data-v="${x[0]}" class="${K[k]===x[0]?"on":""}" aria-pressed="${K[k]===x[0]}">${f(x)}${x[1]}</button>`).join("")}</div>`;
 app.innerHTML=`<div class="view"><h2 id="lkT"></h2><div id="lkP"></div></div><div class="opts"><h3>Landschaft</h3>${grid("scene",SCN,x=>`<span class="t" data-scene="${x[0]}" style="--im:url(${x[2]}${x[0]==="galaxie"?".webp":".svg"})"><i></i></span>`)}
 <h3>Farbe</h3><div class="sw">${ACC.map(x=>`<button data-k="accent" data-v="${x[0]}" class="${K.accent===x[0]?"on":""}" aria-pressed="${K.accent===x[0]}" aria-label="${x[1]}" style="--c:${x[2]}"></button>`).join("")}</div>
 <h3>Begleiter</h3>${grid("pet",PET,x=>`<span class="p">${PETS[x[0]]?petSvg(x[0]):ic("x")}</span>`)}
 <h3>Schrift</h3>${grid("font",FNT,x=>`<span class="f" style="font-family:${x[2]};font-weight:${x[0]==="klassisch"?500:600}">Hola</span>`)}
 <h3>Textgröße</h3><div class="seg">${[["normal","Normal"],["gross","Groß"]].map(x=>`<button data-k="size" data-v="${x[0]}" class="${K.size===x[0]?"on":""}" aria-pressed="${K.size===x[0]}">${x[1]}</button>`).join("")}</div>
 <h3>Namen</h3><label for="lkName">So begrüßt dich die App</label><input class="txt" id="lkName" maxlength="20" placeholder="Dein Name" autocomplete="given-name"><label for="lkPet" style="margin-top:14px">So heißt dein Begleiter</label><input class="txt" id="lkPet" maxlength="16" placeholder="Zum Beispiel Paco" autocomplete="off">
 <button class="btn" data-go="home" style="margin-top:24px">Fertig${ic("ok")}</button></div>`;
 const show=()=>{$("lkT").textContent=S.look.name?`Hej, ${S.look.name}!`:"So sieht es aus";$("lkP").innerHTML=petBtn()};show();$("lkName").value=K.name;$("lkPet").value=K.petName;
 $("lkName").oninput=e=>{S.look.name=txt(e.target.value,20);save();show()};$("lkPet").oninput=e=>{S.look.petName=txt(e.target.value,16);save();show()};
 app.querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>{const k=b.dataset.k;S.look[k]=b.dataset.v;save();applyLook();app.querySelectorAll(`[data-k="${k}"]`).forEach(x=>{const o=x===b;x.classList.toggle("on",o);x.setAttribute("aria-pressed",o)});show()})}

// ================== RAHMEN ==================
const app=$("app");let V=0,back=()=>go("home");
const NAV=[["home","sun","Start"],["review","cards","Karten"],["byg","talk","Bauen"],["gram","gram","Grammatik"],["read","read","Lesen"]];
$("nav").innerHTML="<div>"+NAV.map(n=>`<button data-go="${n[0]}">${ic(n[1])}${n[2]}</button>`).join("")+"</div>";
$("pal").innerHTML=ic("pal");$("pal").onclick=()=>design();$("x").innerHTML=ic("x");$("x").onclick=()=>back();$("stats").onclick=()=>me();
function mode(m,tab){V++;home_=m==="home";document.body.className=m;document.querySelectorAll("nav button").forEach(b=>b.classList.toggle("on",b.dataset.go===tab));scrollTo(0,0);LOOK=false;tipOff();hush()}
function focus(b){mode("focus");back=b;prog(0)}
// Die Sonne steigt mit jeder gelösten Aufgabe
function prog(p,txt=""){$("track").style.width=p*100+"%";$("count").textContent=txt;scene(74-36*p,0,14)}
function go(v){({home,review:hub,lernen:()=>review(),talk,byg,gram,read,me:()=>me(),setup,own,aim,refranes})[v]()}
const cur=()=>LV.find(x=>x.lvl===S.cur),nextOf=L=>LV[LV.indexOf(L)+1];
const lvBar=()=>`<div class="lv">${LV.map(L=>{const o=S.open.includes(L.lvl);return`<button class="${L.lvl===S.cur?"on":""} ${o?"":"lock"}" data-lv="${L.lvl}" aria-label="Stufe ${L.lvl}${o?"":", gesperrt"}">${L.lvl}</button>`}).join("")}</div>`;
function bindLv(view){app.querySelectorAll("[data-lv]").forEach(b=>b.onclick=()=>{const l=b.dataset.lv;if(S.open.includes(l)){S.cur=l;save();view()}else pop("Erst "+LV[LV.findIndex(x=>x.lvl===l)-1].lvl+" abschließen")})}
const ring=p=>p==null?`<span class="ring" style="--p:0"></span>`:p>=100?`<span class="ring full">${ic("ok")}</span>`:`<span class="ring" style="--p:${p}">${p}</span>`;
const row=(id,t,sub,p,xp)=>`<button data-id="${id}">${ring(p)}<span class="g"><h3>${esc(t)}</h3><span>${sub}</span></span>${xp?`<span class="xp">+${xp} XP</span>`:""}</button>`;
function listView(tab,title,sub,rows,extra,open){mode("list",tab);scene(66,.5,10);app.innerHTML=`<div class="top"><h2>${title}</h2><p>${sub}</p>${lvBar()}</div><div class="rows">${rows}</div>${extra||""}`;bindLv(()=>go(tab));app.querySelectorAll("[data-id]").forEach(b=>b.onclick=()=>open(b.dataset.id))}
function result(title,sub,btns,view){prog(1);app.innerHTML=`<div class="stage"><div class="word rise">${petBtn()}<h2 class="da" style="--fs:58px">${title}</h2><p class="ans">${sub}</p></div><div class="dock">${btns.map((b,i)=>`<button class="btn ${b[2]?"sec":""}" data-b="${i}">${b[0]}</button>`).join("")}</div></div>`;scrollTo(0,0);app.querySelectorAll("[data-b]").forEach(b=>b.onclick=btns[b.dataset.b][1])}

window.minHeute=()=>{try{const o=JSON.parse(localStorage.getItem("echo-dansk")||"{}")||{},n2=x=>String(x).padStart(2,"0"),D2=new Date(),dd=D2.getFullYear()+"-"+n2(D2.getMonth()+1)+"-"+n2(D2.getDate());return Math.floor((((o.sec||{})[dd]||0)+(window.__zacc?window.__zacc():0))/60)}catch(e){return 0}};
// ================== TAGESPLAN ==================
// 23.12.2026, Julian: "zeig an, was ich heute noch machen sollte". Reihenfolge nach Lerneffizienz:
// erst das Terminierte (fällige Karten), dann neues Material, dann Regel, Lesen und Sprechen —
// Produktion zuletzt, weil sie auf dem Rest aufbaut. Erst wenn alles steht, kommen freiwillige Extrarunden.
function cleanPlan(o){const n=x=>Math.max(0,Math.round(+x||0));o=o||{};return{d:(typeof o.d==="string"&&/^\d{4}-\d\d-\d\d$/.test(o.d))?o.d:today(),g:n(o.g),r:n(o.r),t:n(o.t),b:n(o.b),x:n(o.x)}}
function PL(){if(!S.plan||S.plan.d!==today())S.plan={d:today(),g:0,r:0,t:0,b:0,x:0};return S.plan}
function planSteps(){const p=PL(),C=cur(),L=[];
 const d=dueCards().length,quota=Math.max(0,S.newPerDay-S.newToday),nw=Math.min(newCards().length,quota);
 L.push({k:"due",em:"🔁",t:"Wiederholen",sub:d?d+" fällige "+(d===1?"Karte":"Karten"):"nichts fällig",done:d===0,run:()=>review(shuffle(dueCards()))});
 L.push({k:"new",em:"✨",t:"Neue Karten",sub:nw?nw+" neu heute":(newCards().length?"Tagesmenge erreicht":"alle Karten dieser Stufe gelernt"),done:nw===0,run:()=>review(newCards().slice(0,Math.max(1,quota)))});
 const g=(C.gram||[]).find(x=>S.gram[x.id]==null)||(C.gram||[]).find(x=>(S.gram[x.id]||0)<60);
 const gd=p.g>=1||!g;L.push({k:"gram",em:"📐",t:"Grammatik",sub:gd?(g?"heute gemacht":"alle Kapitel sitzen"):g.title,done:gd,run:()=>{focus(()=>go("gram"));lesson(g.id)}});
 const r=(C.reads||[]).find(x=>S.read[x.id]==null)||(C.reads||[])[0];
 const rd=p.r>=1||!r;L.push({k:"read",em:"📖",t:"Lesen",sub:rd?(r?"heute gelesen":"keine Texte auf dieser Stufe"):r.title,done:rd,run:()=>{focus(()=>go("read"));reader(r.id)}});
 const t=(C.talks||[]).find(x=>!S.talk[x.id])||(C.talks||[])[0];
 const td=p.t>=1||!t;L.push({k:"talk",em:"💬",t:"Sprechen",sub:td?(t?"heute geübt":"keine Dialoge auf dieser Stufe"):t.title,done:td,run:()=>{focus(()=>go("talk"));dialog(t.id)}});
 if(window.BYG&&typeof byg==="function"){const bd=p.b>=1;L.push({k:"byg",em:"✏️",t:"Bauen",sub:bd?"heute gemacht":"selbst formulieren statt wiedererkennen",done:bd,run:()=>go("byg")})}
 return L}
const planOpen=()=>planSteps().filter(x=>!x.done);
const extraList=()=>{const n=newCards().slice(0,10);if(n.length)return n;const seen=allCards().filter(c=>S.srs[c.id]&&!S.srs[c.id].x);return shuffle(seen).slice(0,15)};
function planHTML(){const L=planSteps(),open=L.filter(x=>!x.done).length;
 return `<div class="panel"><div class="row" style="display:flex;justify-content:space-between;align-items:baseline"><h2 style="margin:0">Heute</h2><span class="sm">${open?open+" offen":"alles erledigt"}${minHeute()?" · "+minHeute()+" min":""}</span></div>
 <div class="plan">${L.map(x=>`<button class="pstep${x.done?" done":""}" data-step="${x.k}"><i>${x.done?"✓":x.em}</i><span><b>${esc(x.t)}</b><small>${esc(x.sub)}</small></span><u>${x.done?"nochmal":"los"}</u></button>`).join("")}</div>
 ${open?"":`<button class="btn sec wide" data-step="extra" style="margin-top:14px"><span>Freiwillig weiterlernen<br><small>${newCards().length?"zehn Karten über die Tagesmenge hinaus":"fünfzehn bekannte Karten früher wiederholen"}</small></span>${ic("go")}</button>`}</div>`}
function bindPlan(){const L=planSteps();app.querySelectorAll("[data-step]").forEach(b=>b.onclick=()=>{const k=b.dataset.step;
 if(k==="extra"){PL().x++;save();const l=extraList();if(!l.length){pop("Nichts mehr übrig");return}review(l);return}
 const st=L.find(x=>x.k===k);if(st)st.run()})}

// ================== START ==================
function home(){checkUnlock();mode("home","home");hdr();const L=cur(),N=nextOf(L),P=lvProg(S.cur),pct=x=>Math.round(x*100);
 const d=dueCards().length,n=Math.min(newCards().length,Math.max(0,S.newPerDay-S.newToday)),h=new Date().getHours();
 scene(38-12*P.all,0,-9);
 app.innerHTML=`<section class="hero">${lvBar()}<h1>${h<5||h>=19?"Godaften":h<10?"Godmorgen":"Goddag"}${S.look.name?`,<span>${esc(S.look.name)}</span>`:""}</h1><p>Stufe ${S.cur}, ${pct(P.all)} % geschafft</p>
 <div class="foot">${petBtn()}${goalRow()}
 ${(()=>{const o=planOpen();const x=o[0];return `<button class="btn" data-step="${x?x.k:"extra"}"><span>${x?esc(x.t):"Freiwillig weiterlernen"}<br><small>${x?esc(x.sub):"alles erledigt, der Rest ist Zugabe"}</small></span>${ic("go")}</button>`})()}</div></section>
 ${planHTML()}
 <div class="panel"><h2>Dein Weg durch ${S.cur}</h2><p>${L.intro}</p><div class="three">${[["Wortschatz",P.c],["Grammatik",P.g],["Gespräche",P.t]].map(x=>`<div><b>${pct(x[1])} %</b><span>${x[0]}</span><div class="meter"><i style="width:${pct(x[1])}%"></i></div></div>`).join("")}</div>${!P.done&&N&&!S.open.includes(N.lvl)?`<p class="sm" style="margin-top:18px">Ab je 70 % öffnet sich ${N.lvl}.</p>`:""}</div>
 ${(L.missions||[]).length?`<div class="panel"><h2>Missioner</h2><p>Echtes Dänisch außerhalb der App. Hier kommt ab jetzt der größte Fortschritt her, je +20 XP.</p><div style="margin-top:14px">${L.missions.map(([id,t])=>`<button class="opt mission" data-m="${id}" aria-pressed="${!!S.miss[id]}">${S.miss[id]?ring(100):ring(null)}<span>${esc(t)}</span></button>`).join("")}</div></div>`:""}
 <div class="panel"><h2 style="margin-bottom:14px">Sprichwort des Tages</h2>${refRow(ofDay(),true)}<button class="btn sec" data-go="refranes">Alle Sprichwörter${ic("quote")}</button></div>
 <div class="panel"><h2 style="margin-bottom:16px">Mach es zu deinem</h2><button class="btn sec" data-go="aim">Mein Ziel${ic("flag")}</button><button class="btn sec" data-go="setup">Lernen einstellen${ic("cfg")}</button><button class="btn sec" id="toLook">App gestalten${ic("pal")}</button><button class="btn sec" data-go="me">Fortschritt und Sicherung${ic("chart")}</button><button class="btn sec" id="toGuide">Als App aufs Handy${ic("phone")}</button>${N&&!S.open.includes(N.lvl)?`<button class="btn sec" id="skip">Stufe ${N.lvl} schon jetzt öffnen</button>`:""}</div>`;
 bindLv(home);bindPlan();const keep=f=>{const y=scrollY;f();save();home();scrollTo(0,y)};
 app.querySelectorAll("[data-m]").forEach(b=>b.onclick=()=>keep(()=>{const id=b.dataset.m;if(S.miss[id]){delete S.miss[id];S.xp-=20}else{S.miss[id]=1;addXp(20)}}));
 $("toGuide").onclick=guide;$("toLook").onclick=()=>design();const sk=$("skip");if(sk)sk.onclick=()=>{if(sk.dataset.c)keep(()=>S.open.push(N.lvl));else{sk.dataset.c=1;sk.textContent="Sicher? Nochmal tippen"}}}

// ================== KARTEN ==================
// Aktiver Abruf; neue Karten erst Erkennung, später zufällig Produktion; ab B1 bei Produktion tippen
const fs=t=>{const n=t.length,m=Math.max(...t.split(/\s+/).map(x=>x.length));return`--fs:min(${n<14?64:n<26?50:n<48?38:30}px,calc(${Math.floor(150/m)}vw/var(--z)))`};
const todays=()=>shuffle(dueCards()).concat(newCards().slice(0,Math.max(0,S.newPerDay-S.newToday)));
function review(list,ret=()=>go("home")){focus(ret);
 const pool=list||todays();let q=pool.slice(0,S.cfg.round||60);const more=pool.length>q.length;
 if(!q.length){const o=planOpen();
  return result("Alt klaret","Karten sind durch. Das steht heute noch an:",[...(o.length?o.slice(0,2).map(st=>[st.t+" · "+st.sub,()=>st.run()]):[["Freiwillig weiterlernen",()=>{PL().x++;save();const l=extraList();if(l.length)review(l);else pop("Nichts mehr übrig")}]]),["Zurück",ret,1]])}
 const total=q.length;let i=0,right=0;
 const step=()=>{if(i>=q.length){const xp=right*4+5;addXp(xp);return result("Flot klaret!",`${right} gewusst, +${xp} XP`,[...(more?[["Nächste Runde",()=>review(list?list.filter(c=>!learned(c)):null,ret)]]:[]),["Fertig",ret,more]])}
  const c=q[i],known=learned(c),fresh=!S.srs[c.id],D=S.cfg.dir,prod=known&&(D==="de"||(D==="mix"&&Math.random()<.5)),typ=prod&&c.da.length<40&&(S.cfg.type==="immer"||(S.cfg.type==="auto"&&/B1|B2|C1|C2/.test(c.lvl))),front=prod?c.de:c.da,back=prod?c.da:c.de;
  prog(i/q.length,`${i+1} von ${q.length}`);
  app.innerHTML=`<div class="stage"><div class="word"><p class="ask">${prod?"Wie heißt das auf Dänisch?":!fresh?"Was bedeutet das?":c.own?"Dein eigenes Wort":"Neue Karte"}</p><div class="da rise" lang="${prod?"de":"da"}" style="${fs(front)}">${prod||!/\s/.test(front.trim())?esc(front):tw(front)}</div>${c.pe?'<span class="tag">Typisch Dänemark</span>':""}${prod?"":spk(c.da)}<div id="bk"></div></div>
  <div class="dock"><div class="panel" id="dk">${typ?`<input class="txt" id="ty" aria-label="Antwort auf Dänisch" placeholder="Auf Dänisch tippen" autocomplete="off" autocapitalize="off" spellcheck="false">`:""}<button class="btn" id="show">${typ?"Prüfen":"Antwort zeigen"}${ic("go")}</button>${fresh?`<button class="link" id="know">Kenne ich schon</button>`:""}</div></div></div>`;
  if(!prod&&S.cfg.auto)say(c.da);
  const kn=$("know");if(kn)kn.onclick=()=>{know(c);right++;i++;step()};
  $("show").onclick=()=>{const val=typ?$("ty").value:"",ok=typ&&variants(c.da).includes(norm(val.replace(/\//g," ")));
   $("bk").innerHTML=`<p class="ans rise" lang="${prod?"es":"de"}">${prod?tw(back):esc(back)}</p>`;if(prod){if(S.cfg.auto)say(c.da);$("bk").insertAdjacentHTML("beforeend",spk(c.da))}$("bk").insertAdjacentHTML("beforeend",micIc(c.da));
   $("dk").innerHTML=(typ?`<div class="fb ${ok?"ok":"bad"}" style="margin:0 0 12px">${ok?"Richtig getippt":"Deine Antwort: "+esc(val||"leer")}</div>`:"")+`<div class="row3 row4"><button class="g0" data-g="1">Nicht<small>gleich</small></button><button class="g1" data-g="2">Mit Mühe<small>${wann(c,2)}</small></button><button class="g2" data-g="3">Gewusst<small>${wann(c,3)}</small></button><button class="g3" data-g="4">Leicht<small>${wann(c,4)}</small></button></div>${window.KARTE?`<button class="link" id="kdel">🗑 Karte löschen</button>`:""}`;
   const kd=$("kdel");if(kd)kd.onclick=()=>{if(!S.srs[c.id])S.srs[c.id]={iv:0,ef:2.5,due:Date.now()};if(KARTE.weg({m:KEY,id:c.id,q:c.da+" · "+c.de})){q=q.filter((x,j)=>j<=i||x!==c);i++;step()}};
   app.querySelectorAll("[data-g]").forEach(b=>b.onclick=()=>{const g=+b.dataset.g;grade(c,g);if(g>1)right++;else q.push(c);i++;step()})};
  if(typ)$("ty").onkeydown=e=>{if(e.key==="Enter")$("show").click()}};step()}
addEventListener("keydown",e=>{if(!document.body.classList.contains("focus")||e.target.matches("input,textarea,button,summary"))return;const s=$("show");if(s&&(e.key===" "||e.key==="Enter")){e.preventDefault();s.click()}else if("123".includes(e.key)){const b=app.querySelector(`[data-g="${e.key-1}"]`);if(b)b.click()}});

// ================== WÖRTER NACHSCHLAGEN ==================
// ================== ZAHLEN ==================
// Ziffern werden ausgeschrieben und mit einfacher Lautschrift erklärt; Einspracherkennung und Antippen nutzen dieselbe Funktion
const Z=[["nul","nöll"],["en","een"],["to","toh"],["tre","träh"],["fire","fii-a"],["fem","femm"],["seks","seks"],["syv","süw"],["otte","ohde"],["ni","nii"],["ti","tii"],["elleve","elwe"],["tolv","toll"],["tretten","tratten"],["fjorten","fjorten"],["femten","femten"],["seksten","sajsten"],["sytten","sütten"],["atten","atten"],["nitten","nitten"]],ZT=[["_","_"],["_","_"],["tyve","tüüwe"],["tredive","tradhwe"],["fyrre","för-a"],["halvtreds","hal-träss"],["tres","träss"],["halvfjerds","hal-fjärs"],["firs","fiers"],["halvfems","hal-femms"]];
const numP=n=>{if(n<20)return[Z[n]];if(n<100)return n%10?[Z[n%10],["og","o"],ZT[n/10|0]]:[ZT[n/10|0]];
 const u=["_","_"],a=["og","o"],r=(x,k)=>x?(k||x<100?[u,a,u,...numP(x)]:[u,...numP(x)]):[];
 if(n<1000)return[...(n<200?[]:[Z[n/100|0],u]),["hundrede","hunn-re"],...r(n%100)];
 if(n>=1100&&n<2000)return[...numP(n/100|0),u,["hundrede","hunn-re"],...r(n%100)];
 return[...(n<2000?[]:[...numP(n/1000|0),u]),["tusind","tuhsen"],...r(n%1000)]};
const numX=n=>{const t=n%100,z=t/10|0,e=t%10,h={5:"halvtreds kommt von „halb drei mal zwanzig“",6:"tres heißt eigentlich „drei mal zwanzig“",7:"halvfjerds kommt von „halb vier mal zwanzig“",8:"firs heißt eigentlich „vier mal zwanzig“",9:"halvfems kommt von „halb fünf mal zwanzig“"}[z];return(t>20&&e?`. Erst die ${e}, dann die ${z*10}, wie im Deutschen`:"")+(h?". "+h:"")+"."};
const zJoin=n=>numP(n).map(x=>x[0]).join("").replace(/_/g," "),zSay=n=>numP(n).map(x=>x[1]).filter(Boolean).join("-").replace(/-?_-?/g," ");
const zText=t=>String(t).replace(/(\d)\.(?=\d{3}(?!\d))/g,"$1").replace(/\d+/g,n=>+n<1e6?zJoin(+n):n);
const zNote=n=>+n<1e6?`<b lang="da">${n}</b> = <b lang="da">${zJoin(+n)}</b>, gesprochen etwa „${zSay(+n)}“${numX(+n)}`:"";
const zNotes=t=>[...new Set(String(t).match(/\d+/g)||[])].filter(n=>+n<1e6).slice(0,3).map(n=>`<p class="sm znote">${zNote(n)}</p>`).join("");
let LOOK=false;const RW=/([A-Za-zÀ-ÖØ-öø-ÿ]+)/;
// Ergänzung zum Glossar (25.12.2026): Form=Bedeutung
`morgen=Morgen; morgen (i morgen)|enig=einig|enige=einig (Mehrzahl)|uenig=uneinig|ej=nicht (gehoben)|højre=rechts, rechte|venstre=links, linke|videre=weiter|følsomhedsanalyse=Sensitivitätsanalyse|pose=Tüte|posen=die Tüte|spørgsmål=Frage, Fragen|spørgsmålstegn=Fragezeichen|beklager=bedauere, tut mir leid|solen=die Sonne|sol=Sonne|tyskland=Deutschland|tyskere=Deutsche|engelsk=Englisch|næste=nächste|ingenting=nichts|ernæringsmedicin=Ernährungsmedizin|ernæringsvidenskab=Ernährungswissenschaft|mening=Meinung; Sinn|halvdelen=die Hälfte|spurgte=fragte|spurgt=gefragt|skinner=scheint|caféen=das Café|café=Café|nyt=neu; Neues|stumt=stumm|spændende=spannend|øve=üben|måde=Art, Weise|drej=bieg ab|drejer=biegt ab, dreht|idé=Idee|grundidéen=die Grundidee|lytter=hört zu|indgår=ist enthalten, geht ein|indgå=eingehen, abschließen|opdateret=aktualisiert|grænsen=die Grenze|grænser=Grenzen|tilføjer=füge hinzu|tilføje=hinzufügen|nøje=genau, sorgfältig|procent=Prozent|rimelig=angemessen, vernünftig|adressere=ansprechen, aufgreifen|underleverandør=Unterlieferant|alternativ=alternativ; Alternative|buffer=Puffer|imod=gegen; entgegen|berettiget=berechtigt|uddyber=erläutere näher|tilsvarende=entsprechend|ivrig=eifrig|jubilaren=der Jubilar|hold=halt; Team|sner=schneit|travlt=beschäftigt, eilig|strøm=Strom|langsomt=langsam|langsom=langsam|skabe=schaffen, erzeugen|set=gesehen|side=Seite|styr=Kontrolle (have styr på: im Griff haben)|drage=ziehen|hurtig=schnell|hurtige=schnelle|hurtigst=am schnellsten|gensyn=Wiedersehen|fornuftigt=vernünftig|fornuftig=vernünftig|droppe=fallen lassen, streichen|projektet=das Projekt|beholde=behalten|acceptabelt=annehmbar|omformulerer=formuliere um|omformulere=umformulieren|frafald=Ausfall, Abbrecher|konkret=konkret|højde=Höhe (tage højde for: berücksichtigen)|formulere=formulieren|formulerer=formuliert|sværest=am schwersten|sværeste=schwerste|svær=schwer|tag=nimm, fahr; Dach|diskussion=Diskussion|justeres=wird angepasst|justere=anpassen|hensigten=die Absicht|hensigt=Absicht|sulten=hungrig|tørstig=durstig|te=Tee|gæster=Gäste|optaget=besetzt; aufgenommen|blæser=es ist windig, bläst|blæse=blasen, pusten|staten=der Staat|forfra=von vorn|kollegaen=der Kollege, die Kollegin|kollegernes=der Kollegen (Genitiv)|beder=bittet|bedt=gebeten|slutter=endet|søge=suchen; beantragen|kedeligt=langweilig|begejstret=begeistert|entydigt=eindeutig|gentage=wiederholen|aftalens=der Vereinbarung (Genitiv)|boede=wohnte|aflevere=abgeben|afleveret=abgegeben|solgt=verkauft|solgte=verkaufte|smager=schmeckt|smage=schmecken|utroligt=unglaublich|utrolig=unglaublich|utrolige=unglaubliche|glæder=freut|glæde=freuen; Freude|kvart=Viertel|ked=traurig (ked af det)|fald=Fall|vægt=Gewicht|slå=schlagen|risiko=Risiko|indsats=Einsatz|vække=wecken|grundlag=Grundlage|planken=die Planke|undergang=Untergang|ko=Kuh|isen=das Eis|boller=Brötchen|konkurrence=Wettbewerb|studere=studieren|studerer=studiere|derovre=da drüben|niogtyve=neunundzwanzig|herfra=von hier|derhen=dorthin|lægehuset=die Arztpraxis|sygesikringskort=Krankenversicherungskarte|drak=trank|vænnet=gewöhnt|leveringen=die Lieferung|levering=Lieferung|leverancen=die Lieferung|foreslå=vorschlagen|foreslås=wird vorgeschlagen|fortæl=erzähl|bidrage=beitragen|ugen=die Woche|tilbyde=anbieten|montering=Montage|service=Service, Wartung|inkluderer=einschließt|inkludere=einschließen|inkluderede=einschlösse|rapport=Bericht|rapporten=der Bericht|grundig=gründlich|antyder=deutet an|tabel=Tabelle|sammenlignelig=vergleichbar|følsom=empfindlich|svaghed=Schwäche|svækkelse=Abschwächung|ærligt=ehrlich|ærlig=ehrlich|uærlige=unehrliche|tættere=näher|ærgerligt=ärgerlich, schade|driller=neckt; macht Probleme|sluger=verschluckt|jylland=Jütland|vadehavet=das Wattenmeer|selektion=Selektion|modsatte=Gegenteil|modsat=entgegengesetzt|indrømmelse=Eingeständnis|afbrød=unterbrach|fair=fair|værterne=die Gastgeber|glemmer=vergisst|gaden=die Straße|pasta=Nudeln|sov=schlief|hospitalet=das Krankenhaus|vinteren=der Winter|kontanter=Bargeld|telefonen=das Telefon|biografen=das Kino|vinden=der Wind|vindstille=windstill|én=ein, eine (betont)|spare=sparen|billigere=billiger|arbejdskraft=Arbeitskraft|hovedproblemet=das Hauptproblem|hovedpointen=die Hauptaussage|grammatikken=die Grammatik|grammatik=Grammatik|forlænges=wird verlängert|betones=wird betont|betoning=Betonung|endelse=Endung|fordelt=verteilt|fordeling=Verteilung|køn=Geschlecht|skadelig=schädlich|nulresultat=Nullergebnis|tæller=zählt|publicere=veröffentlichen|trukket=gezogen|strengere=strenger|fandtes=gab es, existierte|tjener=verdient|prale=prahlen|dovne=faule|cellerne=die Zellen|målet=das Ziel|mål=Ziel; Maß|reagerer=reagiert|griner=lacht|adskiller=unterscheidet|enkle=einfache|møllerne=die Windräder, Mühlen|markedslogik=Marktlogik|naboskab=Nachbarschaft|vigtigere=wichtiger|motiverede=motivierte|yngste=jüngste|halverede=halbierte|brevets=des Briefes|brevet=der Brief|genovervejet=neu überdacht|licens=Lizenz|afsenderen=der Absender|manglende=fehlend|varsel=Vorlauf, Vorwarnung|subsidiære=hilfsweise|register=Register, Stilebene|formelt=förmlich|forvaltningssprog=Behördensprache|talesprog=Umgangssprache|juridisk=juristisch|domsstil=Urteilsstil|føle=fühlen|tæpper=Decken; Teppiche|undgår=vermeidet|konflikt=Konflikt|kritiske=kritische|afviser=lehnt ab|kuriosum=Kuriosität|beskriver=beschreibt|økonomernes=der Ökonomen|estimater=Schätzungen|ubrugelige=unbrauchbare|velfærdsstat=Wohlfahrtsstaat|falske=falsche|fund=Fund, Befunde|forskningsfrihed=Forschungsfreiheit|forskningsmidler=Forschungsgelder|forhindrer=verhindert|rammes=wird getroffen|staveregel=Rechtschreibregel|stave=buchstabieren|stavningen=die Schreibweise|afviger=weicht ab|litteratur=Literatur|gloser=Vokabeln|oplæggets=des Vortrags|foredrag=Vortrag|struktur=Struktur|udvide=erweitern|æstetisk=ästhetisch|møbler=Möbel|uoversætteligt=unübersetzbar|sproglige=sprachliche|uudtalt=unausgesprochen|analytisk=analytisch|ironisk=ironisch|fordømmende=verurteilend|skriftlighedskrav=Schriftformerfordernis|notarkrav=Notarpflicht|modparten=die Gegenseite|stærkere=stärker|paradokset=das Paradox|steg=stieg|skjule=verbergen|skimmelæsning=überfliegendes Lesen|referatlæsning=zusammenfassendes Lesen|fremmedsprogets=der Fremdsprache|uventede=unerwartete|essayet=der Essay|essayets=des Essays|byer=Städte|leger=spielen (Kinder)|legetøj=Spielzeug|fyn=Fünen (Insel)|lukkes=wird geschlossen|lukker=schließt|serveret=serviert|serveres=wird serviert|ring=ruf an; Ring|ringen=der Ring|aflyst=abgesagt|tydelig=deutlich|tydelige=deutliche|afhænger=hängt ab|deltager=nimmt teil; Teilnehmer|konferencen=die Konferenz|dato=Datum|forklaring=Erklärung|afstemning=Abstimmung|anbefale=empfehlen|vegetar=Vegetarier|regningen=die Rechnung|væk=weg|herrer=Herren|forgårs=vorgestern (i forgårs)|sal=Stockwerk; Saal|rydde=räumen|vaske=waschen|vild=wild; verirrt|vildt=wild, krass|speciale=Masterarbeit|deadline=Abgabetermin|forkølet=erkältet|bedring=Besserung|pas=pass; Reisepass|spille=spielen|spil=Spiel|spillet=das Spiel|fodbold=Fußball|bad=Bad|stop=Halt, Stopp|nemt=leicht, einfach|lykke=Glück|lykkes=gelingen; des Glücks|fornøjelse=Vergnügen|uvenner=zerstritten|bekymre=sorgen|desto=desto|resten=der Rest|gengæld=Gegenleistung (til gengæld: dafür)|blandt=unter, zwischen|trods=trotz|angår=betrifft|indberetning=Meldung|vedvarende=erneuerbar; anhaltend|plantebaseret=pflanzlich|kost=Kost, Ernährung|tilpasse=anpassen|stilling=Stellung, Stelle|falde=fallen|overens=überein|ligeglad=gleichgültig|nytte=Nutzen|plan=Plan|fokus=Fokus|opnå=erreichen|begå=begehen|yde=leisten|opsigt=Aufsehen|interesse=Interesse|danne=bilden|bringe=bringen|afsæt=Ausgangspunkt|hænge=hängen|jf=vergleiche|pga=wegen|mht=bezüglich|ift=im Verhältnis zu|bl=unter anderem (bl.a.)|fx=zum Beispiel|dvs=das heißt|mv=und so weiter|argumentere=argumentieren|blodet=das Blut|rabundus=pleite (gå rabundus)|herrens=des Herrn|mark=Feld|fødder=Füße|stikke=stecken; stechen|busken=der Busch|male=malen|fanden=der Teufel|væggen=die Wand|skyde=schießen|skudt=geschossen|papegøjen=der Papagei|træde=treten|spinaten=der Spinat|tanker=Gedanken|nakken=der Nacken|spidsen=die Spitze|rykke=rücken|bølgelængde=Wellenlänge|næsen=die Nase|sorteper=Schwarzer Peter|smide=werfen|håndklædet=das Handtuch|rusland=Russland|has=få has på: in den Griff bekommen|sammensatte=zusammengesetzte|bortse=absehen (von)|henholde=sich berufen|hidrøre=herrühren|bero=beruhen|særdeleshed=Besonderheit (i særdeleshed: insbesondere)|omfang=Umfang|ueffen=übel (ikke ueffen: nicht übel)|jamen=ja aber|kæft=Klappe (derb)|bedrift=Leistung|just=gerade, eben|gran=Körnchen; Tanne|panik=Panik|al=all|respekt=Respekt|smagssag=Geschmackssache|kh=liebe Grüße|mvh=mit freundlichen Grüßen|killing=Kätzchen|rullende=rollend|flad=flach|gennembrud=Durchbruch|stammen=der Stamm|roser=Rosen|torne=Dornen|skue=beurteilen (nach dem Äußeren)|alting=alles|bække=Bäche|smede=schmieden|smed=Schmied|jernet=das Eisen|skindet=das Fell|bjørnen=der Bär|ræv=Fuchs|katten=die Katze|musene=die Mäuse|brændt=gebrannt|skyr=scheut|ilden=das Feuer|krage=Krähe|mage=Partner, seinesgleichen|kaste=werfen|sten=Stein, Steine|glashus=Glashaus|nød=Not; Nuss|nøgen=nackt|spinde=spinnen (Garn)|graver=gräbt|grav=Grube, Grab|glimter=glänzt|rotter=Ratten|toogtredive=zweiunddreißig|treogtyve=dreiundzwanzig`.split("|").forEach(x=>{const i=x.indexOf("="),f=x.slice(0,i);if(!Object.hasOwn(GF,f)){GF[f]=[GL.length];GL.push([f,x.slice(i+1)])}});
// Wörter, die nur auf Karten stehen, sind damit auch überall antippbar
ALLCARDS.forEach(c=>String(c.da).split(/\s*\/\s*/).forEach(v=>{const w=v.trim().replace(/\s*\(.*?\)/g,"").replace(/^(en|et|at) /i,"").replace(/[.!?¡¿…]/g,"");if(!w||/\s/.test(w))return;const k=w.toLowerCase();if(!Object.hasOwn(GF,k)&&!Object.hasOwn(GF,w.toLowerCase())){GF[k]=[GL.length];GL.push([v.trim(),c.de])}}));
const hasW=x=>/^\d/.test(x)?+x<1e6:GF[x.toLowerCase()];
const wrapW=t=>t.split(RW).map((x,i)=>i%2&&GF[x.toLowerCase()]?`<span class="w">${x}</span>`:x).join("");
const RWN=/([A-Za-zÀ-ÖØ-öø-ÿ]+|\d+)/,tw=t=>String(t).split(RWN).map((x,i)=>i%2&&hasW(x)?`<span class="w">${x}</span>`:esc(x)).join("");
const twQ=t=>String(t).split(/([„“«"][^„“”»"]+[“”»"])/).map((x,i)=>i%2?tw(x):esc(x)).join("");
const twHtml=h=>h.replace(/<i>([\s\S]*?)<\/i>/g,(m,x)=>"<i>"+x.split(/(<[^>]+>)/).map((s,i)=>i%2?s:wrapW(s)).join("")+"</i>");
const HINT='<p class="hint">Tipp auf ein dänisches Wort, um die Übersetzung zu sehen. In Antworten: lange auf das Wort drücken.</p>';
function tipOff(){const t=$("tip");if(t)t.remove();document.querySelectorAll(".w.sel").forEach(x=>x.classList.remove("sel"))}
function addOwn(es,de){es=txt(es,80);de=txt(de,120);if(!es||!de||S.own.length>=500||S.own.some(o=>norm(o.da)===norm(es)))return 0;S.own.push({n:S.own.reduce((m,o)=>Math.max(m,o.n),0)+1,da:es,de});save();return 1}
function tip(el){tipOff();const f=el.textContent,L=(GF[f.toLowerCase()]||[]).map(i=>GL[i]),num=/^\d+$/.test(f);if(!L.length&&!num)return;el.classList.add("sel");const d=document.createElement("div");d.id="tip";d.setAttribute("role","status");
 d.innerHTML=num?`<div class="g znote">${zNote(f)}</div>${spk(zJoin(+f))}`:`<div class="g"><b lang="da">${esc(f)}</b>${L.map(x=>`<span>${x[0]!==f.toLowerCase()?`<i lang="da">${esc(x[0])}</i> `:""}${esc(x[1]+(/\([^)]*$/.test(x[1])?")":""))}</span>`).join("")}</div>${spk(f)}<button class="mini" id="tipA">Merken</button>`;document.body.append(d);
 const r=el.getBoundingClientRect(),w=d.offsetWidth,h=d.offsetHeight;d.style.left=Math.max(12,Math.min(innerWidth-w-12,r.left+r.width/2-w/2))+"px";d.style.top=(r.top-h-10>62?r.top-h-10:Math.min(innerHeight-h-12,r.bottom+10))+"px";
 if($("tipA"))$("tipA").onclick=()=>{const l=L[0],c=ALLCARDS.find(c=>c.da.toLowerCase().replace(/^(el|la|los|las) /,"")===l[0]);pop(addOwn(c?c.da:l[0],c?c.de:l[1])?"Bei deinen eigenen Wörtern gespeichert":"Das Wort hast du schon");tipOff()}}
let HELD=0,holdT;const holdOff=()=>clearTimeout(holdT);
document.addEventListener("pointerdown",e=>{HELD=0;const w=e.target.closest(".opt .w,.chip .w");if(w)holdT=setTimeout(()=>{HELD=1;tip(w)},450)});
["pointerup","pointercancel","pointermove"].forEach(t=>document.addEventListener(t,e=>{if(t!=="pointermove"||Math.abs(e.movementY)>4)holdOff()}));
document.addEventListener("contextmenu",e=>{if(e.target.closest(".opt,.chip"))e.preventDefault()});
document.addEventListener("click",e=>{if(HELD&&e.target.closest(".opt,.chip")){e.stopPropagation();e.preventDefault();setTimeout(()=>{HELD=0},0)}},true);
document.addEventListener("click",e=>{const w=e.target.closest(".w");if(HELD)return;if(w&&(!w.closest(".opt,.chip")||LOOK||w.closest(".off"))){if(w.classList.contains("sel"))tipOff();else tip(w)}else if(!e.target.closest("#tip"))tipOff();
 const t=e.target.closest("[data-tr]");if(t){const n=t.closest(".bubble,.fb").querySelector(".de");n.hidden=!n.hidden;t.setAttribute("aria-expanded",!n.hidden)}
 const l=e.target.closest("[data-look]");if(l){LOOK=!LOOK;l.setAttribute("aria-pressed",LOOK);l.textContent=LOOK?"Fertig, jetzt antworten":"Wort nachschlagen";document.body.classList.toggle("lookup",LOOK)}});
addEventListener("scroll",()=>{if($("tip"))tipOff()},{passive:true});
// Frage und alle Antworten am Stück vorlesen, in der Reihenfolge auf dem Bildschirm; die gerade gelesene Antwort ist markiert
let RD=null;const allTxt=x=>x?ic("stop")+"Stopp":ic("say")+"Alles vorlesen",allBtn=(q,opts)=>{RD=[q,opts];return`<button class="link" data-all>${allTxt()}</button>`};
const gapQ=s=>s.replace(/\s*\([^()]*\)\s*$/,"").replace(/_{3,}/g,"…");
document.addEventListener("click",e=>{const b=e.target.closest("[data-all]");if(!b||!RD)return;if(b.classList.contains("on"))return hush();
 const os=[...b.parentNode.querySelectorAll(".opt")],mark=i=>os.forEach((o,k)=>o.classList.toggle("now",k===i)),off=()=>{mark(-1);b.classList.remove("on");b.innerHTML=allTxt()},n=RD[0]?1:0;
 speak([...(n?[RD[0]]:[]),...os.map(o=>RD[1][+o.dataset.k])],{part:i=>mark(i-n),end:off,cut:off});if(SP.on){b.classList.add("on");b.innerHTML=allTxt(1)}});
// Antwort im Dialog einsprechen: die Antwort mit den meisten verstandenen Wörtern wird gewählt (nutzt micMatch von unten)
let RC=null;function micOff(){const r=RC;if(!r)return;RC=null;r.off();try{r.abort()}catch(e){}}
function listen(b,done){if(RC){RC.stop();return}hush();const r=RC=new SR(),old=b.innerHTML;let al=[],er="";
 r.lang=MICLANG;r.interimResults=false;r.maxAlternatives=5;r.continuous=false;
 r.off=()=>{clearTimeout(T);b.classList.remove("on");b.innerHTML=old};
 const end=()=>{if(RC!==r)return;RC=null;r.off();if(b.isConnected)done(al.length?al:null,/not-allowed|service|audio-capture/.test(er)?"Kein Zugriff aufs Mikrofon. Im Browser erlauben und nochmal.":er==="network"?"Die Erkennung braucht Internet.":er==="language-not-supported"?"Dein Browser erkennt diese Sprache leider nicht.":"Nichts gehört. Näher ans Mikrofon.")};
 r.onresult=e=>{al=[...e.results[0]].map(x=>x.transcript).filter(x=>x.trim())};r.onerror=e=>{er=e.error};r.onend=end;
 const T=setTimeout(()=>{try{r.stop()}catch(e){}setTimeout(end,1500)},15000);
 b.classList.add("on");b.innerHTML=ic("stop")+"Ich höre zu, tippen zum Beenden";try{r.start()}catch(e){er="not-allowed";end()}}
// Wer die Antwort kürzer oder länger sagt, soll trotzdem die passende treffen: Anteil am Ziel und am Gehörten zusammen
const micBest=(t,al)=>al.map(a=>{const m=micMatch(t,a),h=mnrm(a).split(" ").length,k=m.hit.filter(Boolean).length;return{a,m,r:2*k/(m.words.length+h)}}).sort((x,y)=>y.r-x.r)[0];
const micLine=m=>`<div class="micline">${m.words.map((w,k)=>`<span class="${m.hit[k]?"ok":"no"}">${tw(w)}</span>`).join(" ")}</div>`;
// Kurzer Hinweis, worauf es bei einem nicht erkannten Wort ankommt
const TIPS=[["[aeiouyæøå]d", "d nach Vokal ist weich: Zungenspitze unten, fast wie ein l."], ["[aeiouyæøå]g", "g nach Vokal ist kaum zu hören oder wird zu i/u, zum Beispiel jeg als „jai“."], ["^hv|^hj", "h vor v und j ist stumm."], ["ø", "ø klingt wie ö."], ["å", "å klingt wie ein offenes o."], ["æ", "æ klingt wie ä."], ["y", "y klingt wie ü."], ["nd$|ld$", "d nach n und l ist stumm."], ["r", "r sitzt hinten im Rachen, nach Vokal fast wie ein a."], ["et$", "Die Endung -et klingt wie „-eð“ mit weichem d."], ["e$", "Das e am Ende ist nur ganz schwach."]].map(([r,t])=>[new RegExp(r,"i"),t]);
const micTips=ws=>ws.slice(0,4).map(w=>{const n=/^\d+$/.test(w),g=!n&&(GF[w]||[]).map(i=>GL[i][1])[0],t=n?[]:TIPS.filter(([r])=>r.test(w)).slice(0,2).map(x=>x[1]);
 return`<div class="miss">${spk(n?zJoin(+w):w)}<p class="sm">${n?`<b>${zJoin(+w)}</b><br>„${zSay(+w)}“`:`<b lang="da">${tw(w)}</b>${g?" = "+esc(g):""}${t.length?"<br>"+t.join(" "):""}`}</p></div>`}).join("");
const micIc=t=>SR?`<button class="speak mic" data-mic="${encodeURIComponent(t)}" aria-label="Selbst sagen">${ic("mic")}</button>`:"";
const lookBtn=()=>`<button class="link" data-look aria-pressed="false">Wort nachschlagen</button>`,unlook=()=>{LOOK=false;document.body.classList.remove("lookup")};
const bubble=(t,c)=>`<div class="bubble ${c}" lang="da"><span class="g">${tw(t)}${SATZ[t]?`<span class="de" lang="de" hidden>${esc(SATZ[t])}</span>`:""}</span>${SATZ[t]?`<button class="trb" data-tr aria-expanded="false" aria-label="Satz übersetzen">DE</button>`:""}${c==="them"?spk(t):micIc(t)}</div>`;

// ================== SPRECHEN ==================
function talk(){listView("talk","Sprechen","Hör zu, wähl deine Antwort und sprich sie laut aus. Beim zweiten Mal erst selbst antworten, dann wählen.",(cur().talks||[]).map(t=>row(t.id,t.title,S.talk[t.id]?"Geschafft, nochmal üben":"Rollenspiel",S.talk[t.id]?100:null,S.talk[t.id]?0:30)).join(""),`<div class="panel"><h2>Satzbau</h2><p>Bring die Wörter in die richtige Reihenfolge.</p><button class="btn" id="bld">Sätze bauen${ic("go")}</button></div>`,dialog);$("bld").onclick=()=>{focus(()=>go("talk"));build()}}
function dialog(id){focus(()=>go("talk"));const my=V,t=ALLTALKS.find(x=>x.id===id);let i=0,err=0;const log=[];
 const draw=()=>{prog(i/t.lines.length);app.innerHTML=`<div class="stage"><div style="flex:1"><h2 style="margin:12px 0 20px">${esc(t.title)}</h2>${log.length<3?HINT:""}${log.join("")}</div><div class="dock"><div id="opts"></div></div></div>`;scrollTo({top:document.body.scrollHeight})};
 const next=()=>{if(my!==V)return;
  if(i>=t.lines.length){const xp=Math.max(10,30-err*5);S.talk[id]=1;PL().t++;addXp(xp);return result("Fremragende!",`${esc(t.title)}, +${xp} XP`,[["Weiter",()=>go("talk")],["Nochmal üben",()=>dialog(id),1]])}
  const Ln=t.lines[i];
  if(Ln.t){log.push(bubble(Ln.t,"them"));i++;draw();say(Ln.t);if(t.lines[i]&&t.lines[i].me)setTimeout(next,350);
   // Es geht nur per Klick weiter, damit Zeit zum Nachsprechen bleibt
   else{$("opts").innerHTML=`<div class="panel"><button class="btn" id="nx">Weiter${ic("go")}</button></div>`;$("nx").onclick=next;scrollTo({top:document.body.scrollHeight})}return}
  draw();unlook();$("opts").innerHTML=`<div class="panel">${allBtn(t.lines[i-1]&&t.lines[i-1].t,Ln.me)}${shuffle(Ln.me.map((m,k)=>k)).map(k=>`<button class="opt" lang="da" data-k="${k}">${tw(Ln.me[k])}</button>`).join("")}${SR?`<button class="link" id="spk">${ic("mic")}Antwort sprechen</button>`:""}${lookBtn()}</div>`;scrollTo({top:document.body.scrollHeight});let done=0,spoke="";
  if($("spk"))$("spk").onclick=()=>listen($("spk"),(al,msg)=>{app.querySelectorAll(".dock .sp").forEach(x=>x.remove());if(done)return;
   const r=al&&Ln.me.map((m,k)=>({k,...micBest(m,al)})).sort((a,b)=>b.r-a.r)[0];
   if(!r||r.r<.45){$("spk").insertAdjacentHTML("beforebegin",`<div class="fb bad sp" role="status">${r?"Das passt zu keiner Antwort. Lies eine davon laut vor.<br>Erkannt: „"+esc(al[0].trim())+"“":msg}</div>`);scrollTo({top:document.body.scrollHeight});return}
   if(r.k===Ln.ok){const pct=Math.round(r.m.p*100);spoke=`<div class="sp" role="status">${micLine(r.m)}<p class="sm"><b>${pct} %</b> verstanden${pct<100?`. Erkannt: „${esc(r.a.trim())}“`:""}</p>${micTips(r.m.words.filter((_,k)=>!r.m.hit[k]))}</div>`}
   app.querySelector(`.opt[data-k="${r.k}"]`).click()});
  app.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{if(done||LOOK)return;const k=+b.dataset.k;
   if(k===Ln.ok){done=1;micOff();app.querySelectorAll(".opt").forEach(x=>x.classList.add("off"));app.querySelectorAll("[data-all],.dock .sp,#spk").forEach(x=>x.remove());b.classList.add("ok");log.push(bubble(Ln.me[k],"me"));i++;let gone=0;const on=()=>{if(gone||my!==V)return;gone=1;next()};
    const l=app.querySelector("[data-look]");l.removeAttribute("data-look");l.className="btn";l.innerHTML="Weiter"+ic("go");l.onclick=on;l.insertAdjacentHTML("beforebegin",spoke+micBtn(Ln.me[k]));scrollTo({top:document.body.scrollHeight});say(Ln.me[k])}
   else{if(!b.classList.contains("bad"))err++;b.classList.add("bad");if(!$("why")){b.closest(".panel").querySelector("[data-look]").insertAdjacentHTML("beforebegin",`<div class="fb bad" id="why">${twQ(Ln.why)}</div>`);scrollTo({top:document.body.scrollHeight})}}})};
 next()}
// Eine Runde hat 8 Sätze; ein falscher kommt am Ende einmal wieder. Schon gebaute Sätze kommen in dieser Sitzung zuletzt
const BSEEN=new Set();function build(R){const okS=c=>{const n=c.da.split(" ").length;return n>=4&&n<=12&&!/[…\/]/.test(c.da)};
 const pool=cur().decks.flatMap(d=>d.cards).filter(okS),src=pool.length?pool:ALLCARDS.filter(okS);
 if(!R){const f=shuffle(src).sort((a,b)=>BSEEN.has(a.id)-BSEEN.has(b.id)).slice(0,8);R={l:f,i:0,n:f.length,ok:0,xp:0,rep:new Set()}}
 if(R.i>=R.l.length)return result("Runde geschafft",`${R.ok} von ${R.n} gleich richtig, +${R.xp} XP`,[["Noch eine Runde",()=>build()],["Fertig",()=>go("talk"),1]]);
 const s=R.l[R.i],w=s.da.replace(/\(.*?\)/g,"").trim().split(/\s+/),sh=shuffle(w.map((x,k)=>k));let pick=[],done=0;
 const draw=()=>{unlook();prog(R.i/R.l.length,`${R.i+1} von ${R.l.length}`);app.innerHTML=`<div class="stage"><div class="word"><p class="ask">Sag es auf Dänisch</p><div class="da" style="${fs(s.de)}">${esc(s.de)}</div></div><div class="dock"><div class="panel"><div class="chips slot" style="margin-top:0">${pick.map((k,j)=>`<button class="chip" data-r="${j}">${tw(w[k])}</button>`).join("")}</div>
 <div class="chips">${sh.map(k=>`<button class="chip ${pick.includes(k)?"used":""}" data-a="${k}">${tw(w[k])}</button>`).join("")}</div><div id="res"></div>${lookBtn()}<button class="btn" id="chk">Prüfen${ic("go")}</button></div></div></div>`;
 app.querySelectorAll("[data-a]").forEach(b=>b.onclick=()=>{if(!done&&!LOOK){pick.push(+b.dataset.a);draw()}});
 app.querySelectorAll("[data-r]").forEach(b=>b.onclick=()=>{if(!done&&!LOOK){pick.splice(+b.dataset.r,1);draw()}});
 $("chk").onclick=()=>{done=1;unlook();app.querySelectorAll(".chip").forEach(x=>x.classList.add("off"));const lk=app.querySelector("[data-look]");if(lk)lk.remove();const ok=norm(pick.map(k=>w[k]).join(" "))===norm(w.join(" "));say(s.da);BSEEN.add(s.id);if(ok){addXp(8);R.xp+=8;if(!R.rep.has(s.id))R.ok++}else if(!R.rep.has(s.id)){R.rep.add(s.id);R.l.push(s)}R.i++;prog(R.i/R.l.length,`${R.i} von ${R.l.length}`);
  $("res").innerHTML=`<div class="fb ${ok?"ok":"bad"}">${ok?"Rigtigt! +8 XP":"Richtig ist: "+tw(w.join(" "))}</div>`;$("res").insertAdjacentHTML("beforeend",micBtn(w.join(" ")));$("chk").innerHTML=(R.i<R.l.length?"Nächster Satz":"Zum Ergebnis")+ic("go");$("chk").onclick=()=>build(R)}};draw()}

// ================== GRAMMATIK, LESEN ==================
// ================== BAUEN: selbst formulieren ==================
// Zwei Aufgabenarten. "open": frei formulieren, dann mit Mustern vergleichen — Produktion ohne
// Rückmeldung festigt auch Fehler, darum kommt die Lösung erst nach dem eigenen Versuch.
// "exact": eine richtige Lösung, die geprüft wird (Umformungen aus der Grammatik).
const BYGG=()=>(window.BYG||[]).filter(b=>b.lvl===S.cur);
function byg(){const L=BYGG();
 listView("byg","Bauen","Erst selbst formulieren, dann vergleichen. Das ist der Schritt, den Wiedererkennen nicht ersetzt.",
  L.length?L.map(b=>row(b.id,b.kind==="open"?b.t:(b.g||"Umformen"),S.byg&&S.byg[b.id]?"Gemacht, gern nochmal":(b.kind==="open"?"Frei formulieren":"Umformen"),S.byg&&S.byg[b.id]?100:null,S.byg&&S.byg[b.id]?0:15)).join("")
   :`<div class="panel"><p>Für diese Stufe sind noch keine Bauaufgaben hinterlegt.</p></div>`,
  (cur().talks||[]).length?`<div class="panel"><h2>Rollenspiele</h2><p>Dialoge mit Auswahlantworten.</p><button class="btn sec" id="tlk">Sprechen üben${ic("go")}</button></div>`:"",
  bygOpen);
 if($("tlk"))$("tlk").onclick=()=>go("talk")}
function bygOpen(id){const b=(window.BYG||[]).find(x=>x.id===id);if(!b)return;focus(()=>go("byg"));prog(.4);
 const hint=b.kind==="open"&&b.w&&b.w.length?`<p class="ans">Hilfswörter: ${b.w.map(tw).join(", ")}</p>`:"";
 app.innerHTML=`<div class="stage"><div class="word"><p class="ask">${b.kind==="open"?"Formuliere auf Dänisch":"Forme um"}</p>
  <div class="da rise" style="--fs:${b.t.length<60?30:24}px;line-height:1.3">${b.kind==="exact"?tw(b.t):esc(b.t)}</div>${hint}</div>
  <div class="dock"><div class="panel"><input class="txt" id="bt" aria-label="Dein Satz auf Dänisch" placeholder="Auf Dänisch tippen" autocomplete="off" autocapitalize="off" spellcheck="false">
  <button class="btn" id="bgo" style="margin-top:10px">${b.kind==="open"?"Vergleichen":"Prüfen"}${ic("go")}</button></div></div></div>`;
 const inp=$("bt");inp.focus();
 const done=()=>{const mine=inp.value.trim();
  if(b.kind==="exact"){const ok=[b.a].concat(b.alt||[]).some(x=>norm(x)===norm(mine));
   S.byg=S.byg||{};if(ok){S.byg[b.id]=1;PL().b++}save();addXp(ok?6:2);
   result(ok?"Rigtigt!":"Fast",`<span class="da">${tw(b.a)}</span><br>${esc(b.w||"")}${ok?"":`<br><br>Deins: ${esc(mine)||"—"}`}`,
    [["Weiter",()=>go("byg")],["Nochmal",()=>bygOpen(id),1]]);say(b.a)}
  else{S.byg=S.byg||{};S.byg[b.id]=1;PL().b++;save();addXp(8);
   const models=(b.m||[]).map(m=>`<div class="ref"><p class="da" lang="da">${tw(m[0])}</p><div class="mean"><p>${esc(m[1])}</p></div><div class="act"><button class="mini" data-say="${esc(m[0])}">Vorlesen</button></div></div>`).join("");
   const check=(b.c||[]).map(c=>`<li>${twQ(c)}</li>`).join("");
   mode("focus");back=()=>go("byg");prog(1);
   app.innerHTML=`<div class="stage"><div class="top"><h2>Vergleiche</h2><p>Dein Satz: <b>${esc(mine)||"—"}</b></p></div>
    <div class="rows">${models}</div>
    ${check?`<div class="panel"><h2>Worauf es ankommt</h2><ul>${check}</ul></div>`:""}
    ${b.r?`<div class="panel"><p>${twQ(b.r)}</p></div>`:""}
    <div class="dock"><button class="btn" id="bw">Weiter${ic("go")}</button><button class="btn sec" id="bn">Nochmal versuchen</button></div></div>`;
   app.querySelectorAll("[data-say]").forEach(x=>x.onclick=()=>say(x.dataset.say));
   $("bw").onclick=()=>go("byg");$("bn").onclick=()=>bygOpen(id);
   if((b.m||[])[0])say(b.m[0][0])}};
 $("bgo").onclick=done;inp.addEventListener("keydown",e=>{if(e.key==="Enter")done()})}
function gram(){listView("gram","Grammatik","Kurze Regel, dann sofort anwenden. Themen unter 60 % nach ein paar Tagen wiederholen.",cur().gram.map(g=>{const p=S.gram[g.id];return row(g.id,g.title,p==null?"Neu":p>=60?"Sitzt":"Nochmal wiederholen",p)}).join(""),"",lesson)}
function quiz(Q,done,es){let i=0,ok=0;
 const step=()=>{if(i>=Q.length)return done(ok);const [s,opts,a]=Q[i];prog(i/Q.length,`${i+1} von ${Q.length}`);scrollTo(0,0);
  const ow=opts.join(" ").match(new RegExp(RW.source,"g"))||[],zi=s.includes("___")||es||(ow.length>0&&ow.filter(x=>hasW(x)).length/ow.length>=.7);
  app.innerHTML=`<div class="stage"><div class="word"><div class="da rise" style="--fs:${s.length<45?38:29}px;line-height:1.2">${(s.includes("___")||es?s.split("___").map(tw).join("___"):esc(s)).replace("___",'<span style="color:var(--sun);white-space:nowrap;word-break:keep-all">＿\u2060＿</span>')}</div>${s.includes("___")||es?allBtn(gapQ(s),opts):""}</div><div class="dock"><div class="panel">${shuffle(opts.map((o,k)=>k)).map(k=>`<button class="opt" data-k="${k}">${zi?tw(opts[k]):esc(opts[k])}</button>`).join("")}<div id="fb">${zi?lookBtn():""}</div></div></div></div>`;
  unlook();app.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{if(LOOK)return;const k=+b.dataset.k,gap=s.includes("___"),full=gap?s.replace("___",opts[a]).replace(/\s*\(.*?\)\s*$/,""):opts[a];
   hush();const al=app.querySelector("[data-all]");if(al)al.remove();app.querySelectorAll(".opt").forEach(x=>{x.onclick=null;x.classList.add("off");if(+x.dataset.k===a)x.classList.add("ok")});if(k===a)ok++;else b.classList.add("bad");if(gap)say(full);
   $("fb").innerHTML=`${gap||SATZ[full]?`<div class="fb ${k===a?"ok":"bad"}">${tw(full)}${SATZ[full]?`<span class="de">${esc(SATZ[full])}</span>`:""}</div>`:""}<button class="btn" id="nx">Weiter${ic("go")}</button>`;$("nx").onclick=()=>{i++;step()};scrollTo({top:document.body.scrollHeight})})};step()}
function lesson(id){focus(()=>go("gram"));scene(80,.35,14);const g=ALLGRAM.find(x=>x.id===id);
 app.innerHTML=`<div class="stage"><div class="panel gram" style="margin-top:8px"><h2>${esc(g.title)}</h2>${HINT}${twHtml(g.html)}</div><button class="btn" id="gq" style="margin-top:auto"><span>Jetzt üben<br><small>${g.qs.length} Aufgaben</small></span>${ic("go")}</button></div>`;
 $("gq").onclick=()=>quiz(shuffle(g.qs),ok=>{const p=Math.round(ok/g.qs.length*100);S.gram[id]=Math.max(p,S.gram[id]||0);PL().g++;addXp(ok*4);result(p+" %",`+${ok*4} XP${p<80?". In ein bis zwei Tagen nochmal, das festigt.":""}`,[["Weiter",()=>go("gram")],["Regel nochmal ansehen",()=>lesson(id),1]])})}
function read(){const p=ofDay();listView("read","Lesen","Text hören, mitlesen, Fragen beantworten. Versuch es erst ohne Übersetzung.",(cur().reads||[]).map(r=>row(r.id,r.title,S.read[r.id]!=null?"Gelesen":r.da.length<500?"Kurzer Text":"Längerer Text",S.read[r.id],S.read[r.id]!=null?0:20)).join(""),`<div class="panel"><h2>Sprichwörter</h2><p>${REFRANES.length} Ordsprog, mit denen du klingst wie jemand von dort.</p><button class="btn sec" data-go="refranes">Sprichwörter entdecken${ic("quote")}</button></div>`,reader)}
const sents=t=>t.match(/[^.!?…]+(?:[.!?…]+[»"”)]*\s*|$)/g)||[t];
function reader(id){focus(()=>go("read"));scene(80,.35,14);const r=ALLREADS.find(x=>x.id===id),P=r.da.split("\n").map(sents),all=P.flat();let n=0,pos=0,rate=0;
 app.innerHTML=`<div class="stage"><div class="panel" style="margin-top:8px"><h2>${esc(r.title)}</h2><div class="play3"><button class="btn sec" id="pb" aria-label="Einen Satz zur\u00fcck">\u23ee</button><button class="btn sec" id="pl"></button><button class="btn sec" id="pf" aria-label="Einen Satz weiter">\u23ed</button></div><div class="tempo"><button class="mini" id="tm">\u2212</button><span id="tv"></span><button class="mini" id="tp">+</button></div>${HINT}<div class="story" lang="da">${P.map(p=>`<p>${p.map(s=>`<span class="se" data-n="${n++}">${tw(s)}</span>`).join("")}</p>`).join("")}</div><details><summary>Übersetzung anzeigen</summary><p>${esc(r.de).replace(/\n/g,"<br><br>")}</p></details></div><button class="btn" id="rq" style="margin-top:auto">Fragen beantworten${ic("go")}</button></div>`;
 // 23.12.2026, Julian: zur\u00fcckspulen und Tempo selbst einstellen. Das Tempo bleibt gespeichert (S.cfg.rate).
 const paint=()=>{if(!$("pl"))return;$("pl").innerHTML=rate?ic("stop")+"Stopp":ic("say")+(pos?"Weiterlesen":"Vorlesen");
  const tv=$("tv");if(tv)tv.textContent=S.cfg.rate.toFixed(2).replace(/0$/,"").replace(".",",")+"\u00d7";
  app.querySelectorAll(".se").forEach(x=>x.classList.toggle("now",+x.dataset.n===pos&&(!!rate||pos>0)))};
 const play=()=>{hush();rate=S.cfg.rate;const from=pos;speak(all.slice(from),{rate,part:k=>{pos=from+k;paint();const el=app.querySelector(`[data-n="${pos}"]`);if(el){const b=el.getBoundingClientRect();if(b.bottom>innerHeight-40||b.top<150)scrollTo({top:scrollY+b.top-innerHeight*.35,behavior:"smooth"})}},end:()=>{rate=0;pos=0;paint()},cut:()=>{rate=0;paint()}});paint()};
 const toggle=()=>{if(rate){hush();rate=0;paint();return}play()};
 const jump=k=>{const was=!!rate;hush();rate=0;pos=Math.max(0,Math.min(all.length-1,pos+k));if(was)play();else{paint();const el=app.querySelector(`[data-n="${pos}"]`);if(el)el.scrollIntoView({block:"center",behavior:"smooth"})}};
 const tempo=k=>{S.cfg.rate=Math.min(1.6,Math.max(.4,+(S.cfg.rate+k).toFixed(2)));save();if(rate)play();else paint()};
 paint();
 $("pl").onclick=toggle;$("pb").onclick=()=>jump(-1);$("pf").onclick=()=>jump(1);$("tm").onclick=()=>tempo(-.1);$("tp").onclick=()=>tempo(.1);
 app.querySelectorAll(".se").forEach(el=>el.addEventListener("dblclick",()=>{pos=+el.dataset.n;if(rate)play();else paint()}));
 $("rq").onclick=()=>{hush();quiz(r.qs,ok=>{const p=Math.round(ok/r.qs.length*100),x=S.read[id]==null?20:5;S.read[id]=Math.max(p,S.read[id]||0);PL().r++;addXp(x);result(p+" %",`+${x} XP`,[["Weiter",()=>go("read")],["Text nochmal lesen",()=>reader(id),1]])},true)}}

// ================== SPRICHWÖRTER ==================
const refLvl=()=>S.cur[0],ofDay=()=>{const L=REFRANES.filter(r=>r.lvl===refLvl()),d=new Date();return L[Math.floor((d-d.getTimezoneOffset()*6e4)/864e5)%L.length]};
const refRow=(r,open)=>`<div class="ref"><p class="da" lang="da">${tw(r.da)}</p>${r.pe?'<span class="tag">Typisch Dänemark</span>':""}<div class="mean" ${open?"":"hidden"}><p>${esc(r.de)}</p><p class="mute sm">Wörtlich: ${esc(r.lit)}</p></div><div class="act">${spk(r.da)}${open?"":`<button class="mini" data-mean>Bedeutung zeigen</button>`}<button class="mini" data-keep="${REFRANES.indexOf(r)}">Merken</button></div></div>`;
document.addEventListener("click",e=>{const m=e.target.closest("[data-mean]");if(m){m.closest(".ref").querySelector(".mean").hidden=false;m.remove()}const k=e.target.closest("[data-keep]");if(k){const r=REFRANES[k.dataset.keep];pop(addOwn(r.da,r.de)?"Kommt jetzt als Karte dran":"Hast du schon gespeichert")}});
function refranes(l){l=typeof l==="string"?l:refLvl();page("Sprichwörter","Überleg erst, was gemeint sein könnte. Dann deck die Bedeutung auf.",`<div class="seg" id="rfL" style="background:var(--panel)">${[["A","Leicht"],["B","Mittel"],["C","Schwer"]].map(x=>`<button data-rl="${x[0]}" class="${x[0]===l?"on":""}" aria-pressed="${x[0]===l}">${x[1]}</button>`).join("")}</div><div class="rows">${REFRANES.filter(r=>r.lvl===l).map(r=>refRow(r)).join("")}</div>`,()=>go("read"),"read");app.querySelectorAll("[data-rl]").forEach(b=>b.onclick=()=>refranes(b.dataset.rl))}


// ================== SICHERUNG ==================
// Code = "HP1." (Klartext) oder "HP2." (komprimiert) + Base64. Karten je Deck kompakt: Index.Intervall.Leichtigkeit.Fälligkeit (Stunden)
const b64=u=>{let s="";for(const x of u)s+=String.fromCharCode(x);return btoa(s)},un64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const pipe=async(u,T)=>new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(new T("deflate-raw"))).arrayBuffer());
async function makeCode(){const c={};for(const id in S.srs){const p=id.lastIndexOf(":"),r=S.srs[id],d=id.slice(0,p);(c[d]=c[d]||[]).push([(+id.slice(p+1)).toString(36),Math.round(r.iv).toString(36),Math.round(r.ef*100).toString(36),Math.floor(r.due/36e5).toString(36)].join("."))}
 for(const d in c)c[d]=c[d].join(",");
 const u=new TextEncoder().encode(JSON.stringify({...S,srs:c}));
 try{return"HP2."+b64(await pipe(u,CompressionStream))}catch(e){return"HP1."+b64(u)}}
async function readCode(t){t=t.replace(/\s+/g,"");const m=t.match(/^HP([12])\.([A-Za-z0-9+/=]+)$/);if(!m)throw 0;let u=un64(m[2]);if(m[1]==="2")u=await pipe(u,DecompressionStream);
 const o=JSON.parse(new TextDecoder().decode(u)),n=(x,d=0)=>Number.isFinite(+x)&&+x>=0?+x:d,day=x=>/^\d{4}-\d\d-\d\d$/.test(x)?x:null,own=cleanOwn(o.own),ids=new Set(ALLCARDS.map(c=>c.id).concat(own.map(w=>"own:"+w.n)));
 const pick=(src,list,f)=>{const r={};list.forEach(id=>{if(src&&src[id]!=null)r[id]=f(src[id])});return r},pc=x=>Math.min(100,Math.round(n(x))),one=()=>1,lv=LV.map(L=>L.lvl);
 const srs={};for(const d in o.srs||{})String(o.srs[d]).split(",").forEach(e=>{const p=e.split(".").map(x=>parseInt(x,36)),id=d+":"+p[0];if(ids.has(id)&&p.length===4&&p.every(Number.isFinite))srs[id]={iv:p[1],ef:Math.max(1.3,p[2]/100),due:p[3]*36e5}});
 const open=lv.filter(l=>l==="A1"||(Array.isArray(o.open)&&o.open.includes(l)));
 return{xp:n(o.xp),streak:n(o.streak),best:n(o.best),last:day(o.last),dayXp:n(o.dayXp),day:day(o.day)||today(),goal:lim(o.goal,10,300,50),newPerDay:lim(o.newPerDay,0,60,15),newToday:n(o.newToday),plan:cleanPlan(o.plan),srs,talk:pick(o.talk,ALLTALKS.map(t=>t.id),one),gram:pick(o.gram,ALLGRAM.map(g=>g.id),pc),read:pick(o.read,ALLREADS.map(r=>r.id),pc),miss:pick(o.miss,LV.flatMap(L=>(L.missions||[]).map(m=>m[0])),one),open,cur:open.includes(o.cur)?o.cur:"A1",...(o.look?{look:cleanLook(o.look)}:{}),own,log:cleanLog(o.log),focus:cleanFocus(o.focus),aim:cleanAim(o.aim),...(o.cfg?{cfg:cleanCfg(o.cfg)}:{}),saved:day(o.saved)}}
const deDate=d=>d.split("-").reverse().join(".");
function bindBackup(){let ready="";const old=S.saved;S.saved=today();const mk=makeCode();S.saved=old;mk.then(c=>ready=c);
 $("bkMake").onclick=async()=>{S.saved=today();save();const code=ready||await mk,out=$("bkOut");out.hidden=false;const ta=$("bkCode");ta.value=code;let ok=true;try{await navigator.clipboard.writeText(code)}catch(e){ok=false;ta.focus();ta.select();try{ok=document.execCommand("copy")}catch(e){}}
  $("bkMsg").textContent=ok?"Kopiert. Füg den Code jetzt in deine Notizen ein oder schick ihn dir selbst.":"Tipp in das Feld, wähl alles aus und kopier den Code.";$("bkLast").textContent="Zuletzt gesichert am "+deDate(S.saved)+"."};
 $("bkCode").onclick=e=>e.target.select();
 let found=null;const btn=$("bkLoad"),inp=$("bkIn"),msg=$("bkInfo");const reset=()=>{found=null;btn.textContent="Code prüfen";msg.hidden=true};inp.oninput=reset;
 btn.onclick=async()=>{if(found){S=Object.assign(S,found);if(S.day!==today()){S.day=today();S.dayXp=0;S.newToday=0}applyLook();save();go("home");pop("Fortschritt wiederhergestellt");return}
  msg.hidden=false;try{found=await readCode(inp.value);msg.className="fb ok";msg.textContent=`Gefunden: Stufe ${found.cur}, ${found.xp.toLocaleString("de-DE")} XP, ${Object.keys(found.srs).length} Karten. Das ersetzt den Stand auf diesem Gerät (${S.xp.toLocaleString("de-DE")} XP).`;btn.textContent="Jetzt übernehmen"}catch(e){found=null;msg.className="fb bad";msg.textContent="Der Code ist unvollständig oder falsch. Kopier ihn bitte noch einmal ganz, von HP bis zum letzten Zeichen."}}}
const BACKUP=()=>`<div class="panel"><h2>Fortschritt sichern</h2><p>Dein Fortschritt liegt nur auf diesem Gerät. Mit dem Code nimmst du ihn auf ein neues Handy mit. <span id="bkLast">${S.saved?"Zuletzt gesichert am "+deDate(S.saved)+".":"Noch nie gesichert."}</span></p>
 <button class="btn" id="bkMake">Code kopieren${ic("go")}</button><div id="bkOut" hidden><p class="fb ok" id="bkMsg" role="status"></p><textarea class="txt" id="bkCode" readonly rows="3" aria-label="Dein Sicherungscode"></textarea></div>
 <details><summary>Code auf diesem Gerät einfügen</summary><textarea class="txt" id="bkIn" rows="3" aria-label="Sicherungscode einfügen" placeholder="Code hier einfügen" autocapitalize="off" autocomplete="off" spellcheck="false"></textarea><p class="fb" id="bkInfo" role="status" hidden></p><button class="btn sec" id="bkLoad">Code prüfen</button></details></div>`;

// ================== ANLEITUNG HOMESCREEN ==================
// Öffnet sich bei jedem Start am Handy, bis sie abgehakt ist (S.tut); jederzeit über den Knopf auf dem Start
const UA=navigator.userAgent,IOS=/iPhone|iPad|iPod/.test(UA)||(/Mac/.test(UA)&&navigator.maxTouchPoints>1),DROID=/Android/.test(UA),APP=navigator.standalone===true||matchMedia("(display-mode: standalone)").matches;
function guide(){const had=S.xp>0||Object.keys(S.srs).length>0;let code="";if(had)makeCode().then(c=>code=c);
 const steps=DROID?[["share","Diese Seite in <b>Chrome</b> öffnen und oben rechts auf die drei Punkte tippen."],["plus","<b>Zum Startbildschirm hinzufügen</b> wählen und bestätigen."]]
  :[["phone","Diesen Link in <b>Safari</b> öffnen."],["share","Auf <b>Teilen</b> tippen, das Quadrat mit Pfeil. Je nach iOS steckt es hinter den drei Punkten."],["plus","Nach unten wischen und <b>Zum Home-Bildschirm</b> wählen."],["ok","<b>Als Web-App öffnen</b> eingeschaltet lassen, falls es angezeigt wird. Dann auf <b>Hinzufügen</b> tippen."]];
 const d=document.createElement("dialog");d.className="sheet";d.setAttribute("aria-labelledby","tutT");
 d.innerHTML=`<div class="sun"></div><div class="body"><h2 id="tutT" tabindex="-1">Hol dir Habla Dänemark auf den Homescreen</h2><p class="mute">Dann öffnest du es wie eine App, ohne den Link zu suchen.</p>
 ${had?`<div class="note"><p><b>Vorher:</b> Die neue App startet oft bei null. Kopier deinen Fortschritt und füg ihn dort unter „Code einfügen“ ein.</p><button class="btn sec" id="tutCopy">Fortschritt kopieren</button><textarea class="txt" id="tutCode" rows="2" readonly hidden aria-label="Dein Sicherungscode"></textarea></div>`:""}
 <ol>${steps.map(s=>`<li><span>${ic(s[0])}</span><p>${s[1]}</p></li>`).join("")}</ol>
 <button class="btn" id="tutOk">Erledigt, nicht mehr zeigen${ic("ok")}</button><div class="two"><button class="btn sec" id="tutHave">Code einfügen</button><button class="btn sec" id="tutLater">Später</button></div></div>`;
 document.body.append(d);d.addEventListener("close",()=>d.remove());d.showModal();$("tutT").focus({preventScroll:true});d.scrollTop=0;
 $("tutOk").onclick=()=>{S.tut=1;save();d.close()};$("tutLater").onclick=()=>d.close();
 $("tutHave").onclick=()=>{d.close();me();const b=$("bkIn");b.closest("details").open=true;b.scrollIntoView({block:"center"});b.focus({preventScroll:true})};
 if(had)$("tutCopy").onclick=async()=>{code=code||await makeCode();const t=$("tutCode");t.value=code;let ok=true;try{await navigator.clipboard.writeText(code)}catch(e){t.hidden=false;t.focus();t.select();try{ok=document.execCommand("copy")}catch(e){ok=false}}
  if(ok){S.saved=today();save()}$("tutCopy").textContent=ok?"Kopiert":"Bitte unten markieren und kopieren"}}

// ================== ERFOLGE ==================
const solid=s=>Object.values(s.srs).filter(c=>c.iv>=21).length;
const ACH=[["1.","Erste Lektion",s=>s.xp>0],["500","XP",s=>s.xp>=500],["2.500","XP",s=>s.xp>=2500],["10k","XP",s=>s.xp>=10000],["7","Tage in Folge",s=>s.best>=7],["30","Tage in Folge",s=>s.best>=30],["100","Tage in Folge",s=>s.best>=100],["100","Karten gefestigt",s=>solid(s)>=100],["500","Karten gefestigt",s=>solid(s)>=500]].concat(LV.map(L=>[L.lvl,"geschafft",()=>lvProg(L.lvl).done]));
// ================== INDIVIDUELL LERNEN ==================
const lim=(x,a,b,d)=>Number.isFinite(+x)&&x!==null&&x!==""?Math.min(b,Math.max(a,Math.round(+x))):d,isDay=x=>/^\d{4}-\d\d-\d\d$/.test(x)&&!isNaN(new Date(x+"T12:00"));
const oneOf=(x,L,d)=>L.includes(x)?x:d;
function cleanCfg(o){o=o&&typeof o==="object"?o:{};return{days:lim(o.days,1,7,5),home:oneOf(o.home,["xp","woche","ziel"],"xp"),dir:oneOf(o.dir,["mix","es","de"],"mix"),type:oneOf(o.type,["auto","immer","nie"],"auto"),auto:o.auto!==false,v:2,rate:o.v===2?oneOf(o.rate,[.5,.7,.9],.7):({.7:.5,1.05:.9}[o.rate]||.7),round:oneOf(o.round,[10,20,0],20)}}
function cleanOwn(L){const seen=new Set();return(Array.isArray(L)?L:[]).slice(0,500).map(o=>({n:lim(o&&o.n,1,1e6,0),da:txt(o&&o.da,80),de:txt(o&&o.de,120)})).filter(o=>o.n&&o.da&&o.de&&!seen.has(o.n)&&seen.add(o.n))}
function cleanLog(o){const r={};Object.keys(o&&typeof o==="object"?o:{}).filter(isDay).sort().slice(-400).forEach(d=>r[d]={x:lim(o[d]&&o[d].x,0,1e5,0),c:lim(o[d]&&o[d].c,0,1e5,0)});return r}
const cleanAim=o=>o&&isDay(o.date)&&S.lvls.includes(o.lvl)?{title:txt(o.title,30),date:o.date,lvl:o.lvl}:null;
const cleanFocus=L=>(Array.isArray(L)?L:[]).filter(x=>THEMES.some(t=>t.key===x));
Object.defineProperty(S,"lvls",{value:LV.map(L=>L.lvl),enumerable:false});
const THEMES=LV.flatMap(L=>L.decks.filter(d=>!/^(f\d|k[ABC]\d)/.test(d.id)).map(d=>({key:L.lvl+":"+d.id,lvl:L.lvl,name:d.name,cards:d.cards})));
const know=c=>{if(!S.srs[c.id])S.newToday++;S.srs[c.id]={iv:14,ef:2.5,S:14,D:3.9,L:Date.now(),due:ABSTAND.termin(14)};logDay().c++;save()};
const weekStart=()=>{const d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()-(d.getDay()+6)%7);return d},plus=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x},did=d=>{const l=S.log[ld(d)];return!!l&&(l.x>0||l.c>0)};
const weekDone=()=>[0,1,2,3,4,5,6].filter(i=>did(plus(weekStart(),i))).length;
const daysTo=d=>Math.round((new Date(d+"T12:00")-new Date(today()+"T12:00"))/864e5);
// Tempo zum Ziel: 70 % des Wortschatzes aller Stufen bis zur Zielstufe
function aimCalc(){const g=S.aim;if(!g)return null;const Ls=LV.slice(0,S.lvls.indexOf(g.lvl)+1);let need=0,tot=0;Ls.forEach(L=>{const cs=L.decks.flatMap(d=>d.cards),t=Math.ceil(cs.length*.7);tot+=t;need+=Math.max(0,t-cs.filter(learned).length)});const days=daysTo(g.date);return{days,need,tot,p:tot?1-need/tot:0,per:Math.ceil(need/Math.max(1,days))}}
const inDays=n=>n>1?`noch ${n} Tage`:n===1?"morgen":n===0?"heute":"vorbei";
function goalRow(){const mz=minHeute(),r=(l,v,p)=>`<div class="goal"><span>${l}</span><b>${v}</b></div><div class="meter"><i style="width:${Math.min(100,p*100)}%"></i></div>`,A=aimCalc();
 if(S.cfg.home==="woche")return r("Diese Woche",`${weekDone()} von ${S.cfg.days} Lerntagen`,weekDone()/S.cfg.days);
 if(S.cfg.home==="ziel"&&A)return r(esc(S.aim.title||"Stufe "+S.aim.lvl),inDays(A.days),A.p);
 return r("Tagesziel",`${Math.min(S.dayXp,S.goal)} von ${S.goal} XP`,S.dayXp/S.goal)}
function page(title,sub,html,ret,tab){mode("list",tab);scene(66,.5,10);app.innerHTML=`<div class="top">${ret?`<button class="link bk" id="ret">${ic("back")}Zurück</button>`:""}<h2>${title}</h2>${sub?`<p style="margin-bottom:0">${sub}</p>`:""}</div>${html}`;if(ret)$("ret").onclick=ret}
const pctOf=cs=>cs.length?Math.round(cs.filter(learned).length/cs.length*100):0;

// Karten: heute, Themen, eigene Wörter
function hub(){const d=dueCards().length,n=Math.min(newCards().length,Math.max(0,S.newPerDay-S.newToday)),T=THEMES.filter(t=>t.lvl===S.cur);
 listView("review","Karten","Lern deine Karten für heute oder such dir ein Thema aus.",T.map(t=>row(t.key,t.name,`${t.cards.filter(learned).length} von ${t.cards.length} gelernt${S.focus.includes(t.key)?", kommt zuerst dran":""}`,pctOf(t.cards)||null)).join(""),`<div class="panel"><h2>Eigene Wörter</h2><p>${S.own.length?`${S.own.length} ${S.own.length===1?"Wort":"Wörter"} gesammelt.`:"Speicher Wörter, die dir unterwegs, in Serien oder im Unterricht begegnen."}</p><button class="btn sec" data-go="own">${S.own.length?"Ansehen und ergänzen":"Erstes Wort eintragen"}${ic("plus")}</button></div>`,theme);
 app.querySelector(".rows").insertAdjacentHTML("beforebegin",`<button class="btn" data-go="lernen" style="margin:0 0 22px"><span>Heute lernen<br><small>${d+n?`${d} fällig, ${n} neu`:"Für heute ist alles erledigt"}</small></span>${ic("go")}</button><h2 style="margin-bottom:12px">Themen in ${S.cur}</h2>`)}
function theme(key){const t=THEMES.find(x=>x.key===key),on=S.focus.includes(key),open=t.cards.filter(c=>!learned(c)),again=()=>{const y=scrollY;theme(key);scrollTo(0,y)};
 page(t.name,`${t.cards.length-open.length} von ${t.cards.length} gelernt`,`<div class="panel"><button class="btn" id="thGo"><span>${open.length?"Thema lernen":"Thema wiederholen"}<br><small>${open.length?open.length+" offen":t.cards.length+" Karten"}</small></span>${ic("go")}</button><button class="sw2" id="thFo" role="switch" aria-checked="${on}"><span>Neue Karten zuerst aus diesem Thema</span><i></i></button></div>
 <div class="rows words">${t.cards.map((c,i)=>`<div><button class="speak" data-say="${esc(c.da)}" aria-label="Anhören">${ic("say")}</button><span class="g"><b lang="da">${tw(c.da)}</b><span>${esc(c.de)}</span></span>${learned(c)?ring(100):`<button class="mini" data-w="${i}">Kann ich</button>`}</div>`).join("")}</div>`,()=>go("review"),"review");
 $("thGo").onclick=()=>review(shuffle(open.length?open:t.cards),()=>theme(key));$("thFo").onclick=()=>{S.focus=on?S.focus.filter(x=>x!==key):S.focus.concat(key);save();again()};
 app.querySelectorAll("[data-w]").forEach(b=>b.onclick=()=>{know(t.cards[b.dataset.w]);again()})}
function own(){page("Eigene Wörter","Sie kommen bei neuen Karten immer zuerst dran.",`<form class="panel" id="owF"><label for="owE">Dänisch</label><input class="txt" id="owE" maxlength="80" lang="da" placeholder="el atardecer" autocomplete="off" autocapitalize="off"><label for="owD">Deutsch</label><input class="txt" id="owD" maxlength="120" placeholder="der Sonnenuntergang" autocomplete="off"><button class="btn">Hinzufügen${ic("plus")}</button>
 <details><summary>Mehrere auf einmal einfügen</summary><textarea class="txt" id="owM" rows="4" aria-label="Mehrere Wörter, eines pro Zeile" placeholder="la ola = die Welle&#10;la arena = der Sand"></textarea><button class="btn sec" type="button" id="owA">Alle übernehmen</button></details></form>
 ${S.own.length?`<div class="rows words">${S.own.slice().reverse().map(o=>`<div><button class="speak" data-say="${esc(o.da)}" aria-label="Anhören">${ic("say")}</button><span class="g"><b lang="da">${tw(o.da)}</b><span>${esc(o.de)}</span></span><button class="mini del" data-d="${o.n}" aria-label="${esc(o.da)} löschen">${ic("bin")}</button></div>`).join("")}</div>`:""}`,()=>go("review"),"review");
 const add=addOwn;
 $("owF").onsubmit=e=>{e.preventDefault();const E=$("owE").value,D=$("owD").value;if(!E.trim()||!D.trim())return pop("Füll bitte beide Felder aus");if(!add(E,D))return pop("Das Wort hast du schon");save();own();pop("Gespeichert");$("owE").focus()};
 $("owA").onclick=()=>{const L=$("owM").value.split("\n").map(l=>l.split(/\s*(?:=|;|\t|\s[–-]\s)\s*/)).filter(p=>p.length>1),k=L.reduce((s,p)=>s+add(p[0],p.slice(1).join(", ")),0);if(!k)return pop("Schreib pro Zeile: dänisch = deutsch");save();own();pop(k===1?"1 Wort übernommen":k+" Wörter übernommen")};
 app.querySelectorAll("[data-d]").forEach(b=>b.onclick=()=>{if(!b.dataset.c){b.dataset.c=1;b.textContent="Löschen?";return}const n=+b.dataset.d;S.own=S.own.filter(o=>o.n!==n);delete S.srs["own:"+n];save();own()})}

// Persönliches Ziel mit ehrlichem Tempo
function aim(){const g=S.aim,A=aimCalc();
 const calc=A?`<div class="panel"><h2>${esc(g.title||"Stufe "+g.lvl)}</h2><p>${deDate(g.date)}, ${inDays(A.days)}</p><div class="meter" style="height:8px;margin:16px 0 8px"><i style="width:${A.p*100}%"></i></div><p class="sm">${Math.round(A.p*100)} % des Wortschatzes bis ${g.lvl}</p>${A.need<1?`<p style="margin-top:14px"><b>Geschafft!</b> Der Wortschatz bis ${g.lvl} sitzt.</p>`:A.days<1?`<p style="margin-top:14px">Das Datum ist vorbei. Such dir einfach ein neues aus.</p>`:`<p style="margin-top:14px;color:var(--ink)">Dafür brauchst du etwa <b>${A.per} neue Karten am Tag</b>. ${A.per>40?"Das ist neben dem Wiederholen kaum zu schaffen. Mit einem späteren Datum oder einer niedrigeren Stufe wird es realistisch.":A.per>25?"Das ist sportlich, denn jede Karte kommt noch mehrmals wieder.":"Das ist gut machbar."}</p>${A.per<=40&&A.per!==S.newPerDay?`<button class="btn" id="aiT">Tempo auf ${Math.max(5,A.per)} am Tag stellen</button>`:""}`}</div>`:"";
 page("Mein Ziel","Eine Reise, ein Besuch oder einfach ein Datum.",calc+`<div class="panel"><label for="aiN">Worauf freust du dich?</label><input class="txt" id="aiN" maxlength="30" placeholder="Reise nach Cusco" autocomplete="off"><label for="aiD">Wann?</label><input class="txt" type="date" id="aiD" min="${ld(plus(new Date(),1))}"><label>Bis dahin möchte ich schaffen</label><div class="seg six" id="aiL">${S.lvls.map(l=>`<button type="button" data-l="${l}">${l}</button>`).join("")}</div><button class="btn" id="aiS">Ziel speichern${ic("ok")}</button>${g?`<button class="btn sec" id="aiX">Ziel entfernen</button>`:""}</div>`,()=>go("home"),"home");
 let lvl=g?g.lvl:nextOf(cur())?nextOf(cur()).lvl:"C2";const mark=()=>app.querySelectorAll("[data-l]").forEach(b=>{b.classList.toggle("on",b.dataset.l===lvl);b.setAttribute("aria-pressed",b.dataset.l===lvl)});mark();
 $("aiN").value=g?g.title:"";$("aiD").value=g?g.date:"";app.querySelectorAll("[data-l]").forEach(b=>b.onclick=()=>{lvl=b.dataset.l;mark()});
 $("aiS").onclick=()=>{const d=$("aiD").value;if(!isDay(d)||daysTo(d)<1)return pop("Wähl bitte ein Datum in der Zukunft");const first=!S.aim;S.aim=cleanAim({title:$("aiN").value,date:d,lvl});if(first)S.cfg.home="ziel";save();aim()};
 if($("aiX"))$("aiX").onclick=()=>{S.aim=null;if(S.cfg.home==="ziel")S.cfg.home="xp";save();aim()};if($("aiT"))$("aiT").onclick=()=>{S.newPerDay=Math.max(5,A.per);save();aim();pop("Neues Tempo gespeichert")}}

// Lerneinstellungen
function setup(){const C=S.cfg,seg=(k,L,lab)=>`<label>${lab}</label><div class="seg" style="grid-template-columns:repeat(${L.length},1fr)">${L.map(x=>`<button data-c="${k}" data-v='${JSON.stringify(x[0])}' class="${C[k]===x[0]?"on":""}" aria-pressed="${C[k]===x[0]}">${x[1]}</button>`).join("")}</div>`,
 stp=(k,v,l,u)=>`<div class="stp"><span>${l}</span><button data-st="${k}" data-by="-1" aria-label="${l}: weniger">−</button><b>${v}<small>${u}</small></b><button data-st="${k}" data-by="1" aria-label="${l}: mehr">+</button></div>`;
 page("Lernen einstellen","Alles lässt sich jederzeit wieder ändern.",`<div class="panel"><h2>Dein Tempo</h2>${stp("newPerDay",S.newPerDay,"Neue Karten am Tag","")}${stp("goal",S.goal,"Tagesziel"," XP")}${stp("days",C.days,"Lerntage pro Woche","")}<p class="sm">Jede neue Karte kommt später mehrmals wieder. Mehr als 20 am Tag summieren sich schnell.</p></div>
 <div class="panel segs"><h2>Deine Übungen</h2>${seg("round",[[10,"10"],[20,"20"],[0,"Alle"]],"Karten pro Runde")}${seg("dir",[["es","Verstehen"],["mix","Gemischt"],["de","Sprechen"]],"Richtung")}<p class="sm">Verstehen fragt Dänisch ab, Sprechen lässt dich von Deutsch aus übersetzen. Gemischt übt beides.</p>${seg("type",[["nie","Nie"],["auto","Ab B1"],["immer","Immer"]],"Antworten tippen")}${seg("rate",[[.5,"Langsam"],[.7,"Normal"],[.9,"Schnell"]],"Sprechtempo")}${seg("auto",[[true,"An"],[false,"Aus"]],"Karten automatisch vorlesen")}</div>
 <div class="panel segs"><h2>Auf dem Start zeigen</h2>${seg("home",[["xp","Tagesziel"],["woche","Lernwoche"],["ziel","Mein Ziel"]],"Womit möchtest du dich motivieren?")}${C.home==="ziel"&&!S.aim?`<button class="btn sec" data-go="aim">Erst ein Ziel festlegen${ic("flag")}</button>`:""}</div>`,()=>go("home"),"home");
 const keep=()=>{save();const y=scrollY;setup();scrollTo(0,y)};
 app.querySelectorAll("[data-c]").forEach(b=>b.onclick=()=>{C[b.dataset.c]=JSON.parse(b.dataset.v);if(b.dataset.c==="rate")say("Hej, hvordan går det?");keep()});
 app.querySelectorAll("[data-st]").forEach(b=>b.onclick=()=>{const k=b.dataset.st,s=+b.dataset.by;if(k==="days")C.days=lim(C.days+s,1,7);else if(k==="goal")S.goal=lim(S.goal+s*10,10,300);else S.newPerDay=lim(S.newPerDay+s*(S.newPerDay+(s>0?0:-1)>=20?5:S.newPerDay+(s>0?0:-1)>=5?5:1),0,60);keep();const n=app.querySelector(`[data-st="${k}"][data-by="${b.dataset.by}"]`);n.focus({preventScroll:true})})}
const DOW=["Mo","Di","Mi","Do","Fr","Sa","So"];
function calendar(){const s=plus(weekStart(),-28);return`<div class="cal"><div class="hd">${DOW.map(d=>`<span>${d}</span>`).join("")}</div>${Array.from({length:35},(_,i)=>{const d=plus(s,i),k=ld(d),l=S.log[k]||{x:0,c:0},f=k>today(),q=l.x>=S.goal?3:l.x>=S.goal/2?2:did(d)?1:0;return`<i class="q${q} ${f?"fu":""} ${k===today()?"td":""}" title="${deDate(k)}: ${l.x} XP, ${l.c} Karten">${d.getDate()}</i>`}).join("")}</div>`}
function me(){hdr();const w=weekDone(),wk=[0,1,2,3,4,5,6].map(i=>S.log[ld(plus(weekStart(),i))]||{x:0,c:0}),sum=k=>wk.reduce((s,l)=>s+l[k],0),A=aimCalc();
 page("Dein Fortschritt",`Level ${1+Math.floor(S.xp/200)}, ${S.xp.toLocaleString("de-DE")} XP`,`<div class="panel"><h2>Diese Woche</h2><p>${w>=S.cfg.days?`Wochenziel geschafft: ${w} Lerntage.`:`${w} von ${S.cfg.days} Lerntagen.`} ${sum("c")} Karten, ${sum("x")} XP.</p>${calendar()}<p class="sm">Je kräftiger die Farbe, desto näher warst du an deinem Tagesziel.</p></div>
 <button class="btn sec wide" data-go="aim"><span>${A?`${esc(S.aim.title||"Stufe "+S.aim.lvl)}<br><small>${inDays(A.days)}, ${Math.round(A.p*100)} % geschafft</small>`:"Persönliches Ziel festlegen"}</span>${ic("flag")}</button><button class="btn sec wide" data-go="setup">Lernen einstellen${ic("cfg")}</button>
 <div class="panel"><div class="three" style="margin-top:0"><div><b>${S.best}</b><span>Tage, beste Serie</span></div><div><b>${Object.keys(S.srs).length}</b><span>von ${allCards().length.toLocaleString("de-DE")} Karten</span></div><div><b>${solid(S)}</b><span>gefestigt (über 3 Wochen)</span></div></div></div>
 <div class="panel"><h2>Wortschatz nach Stufe</h2><div class="bars">${LV.map(L=>{const cs=L.decks.flatMap(d=>d.cards),k=cs.filter(learned).length;return`<div><b>${L.lvl}</b><div class="meter"><i style="width:${k/cs.length*100}%"></i></div><span>${k.toLocaleString("de-DE")} von ${cs.length.toLocaleString("de-DE")}</span></div>`}).join("")}</div></div>
 <div class="panel"><h2>Erfolge</h2><div class="medals">${ACH.map(a=>`<div class="${a[2](S)?"on":""}"><i>${a[0]}</i>${a[1]}</div>`).join("")}</div></div>
 <div class="panel gram"><h2>So lernst du am besten</h2><p><b>Täglich kurz.</b> 10 bis 20 Minuten am Tag schlagen eine lange Einheit pro Woche.</p><p><b>Erst überlegen, dann aufdecken.</b> Der eigene Abruf festigt mehr als Wiederlesen.</p><p><b>Viel hören und lesen.</b> Am meisten bringen Texte, die du fast ganz verstehst.</p><p><b>Laut sprechen.</b> Ab B1 mit echten Menschen, im Tandem oder mit Lehrkraft.</p><p><b>C1 und C2</b> brauchen zusätzlich hunderte Stunden echtes Dänisch. Die Missionen zeigen dir den Weg.</p></div>
 ${BACKUP()}
 <button class="btn sec wide" id="rst">Fortschritt zurücksetzen</button>`,()=>go("home"),"home");
 bindBackup();$("rst").onclick=()=>{const b=$("rst");if(b.dataset.c){try{localStorage.removeItem(KEY)}catch(e){}location.reload()}else{b.dataset.c=1;b.textContent="Sicher? Nochmal tippen zum Löschen"}}}
S.cfg=cleanCfg(S.cfg);if(Array.isArray(S.own))S.own.forEach(o=>{if(o&&!o.da&&o.es){o.da=o.es;delete o.es}});S.own=cleanOwn(S.own);S.log=cleanLog(S.log);if(S.dayXp&&!S.log[S.day])S.log[S.day]={x:S.dayXp,c:S.newToday||0};S.aim=cleanAim(S.aim);S.focus=cleanFocus(S.focus);

const MICLANG="da-DK";

// ================== SELBST SPRECHEN ==================
// 23.12.2026, Julian: "ist es ohne viel Aufwand möglich, tatsächlich reinzusprechen und Anmerkungen zu bekommen?"
// Ja — über die Spracherkennung des Browsers (Chrome, Edge, Safari ab 14.5; Firefox kann es nicht).
// Was dabei herauskommt, ist KEINE Aussprachenote: Es zeigt, ob die Erkennung dich versteht, Wort für Wort.
// Das ist genau die Rückmeldung, die beim Sprechenlernen zählt — verstanden werden oder nicht.
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
const micOK = () => !!SR;
const micBtn = (txt, cls) => micOK() ? `<button class="${cls || "mini"}" data-mic="${encodeURIComponent(txt)}">🎤 Selbst sagen</button>` : "";
const mnrm = s => String(s).toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, " ").replace(/\s+/g, " ").trim();
function micMatch(target, heard) { // Welche Zielwörter kamen in der Erkennung vor, in der richtigen Reihenfolge?
  const t = mnrm(target).split(" ").filter(Boolean), h = mnrm(heard).split(" ").filter(Boolean);
  const n = t.length, m = h.length, D = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
  for (let i = 1; i <= n; i++) for (let j = 1; j <= m; j++) D[i][j] = t[i - 1] === h[j - 1] ? D[i - 1][j - 1] + 1 : Math.max(D[i - 1][j], D[i][j - 1]);
  const hit = new Array(n).fill(false); let i = n, j = m;
  while (i > 0 && j > 0) { if (t[i - 1] === h[j - 1]) { hit[i - 1] = true; i--; j-- } else if (D[i - 1][j] >= D[i][j - 1]) i--; else j-- }
  // Zahlen gelten als erkannt, egal ob die Erkennung sie als Ziffer oder ausgeschrieben liefert; Zusammengesetztes auch getrennt
  const flat = x => mnrm(zText(x)).normalize("NFD").replace(/[\u0300-\u036f ]/g, ""), joined = flat(heard);
  t.forEach((w, k) => { const z = flat(w); if (!hit[k] && (/\d/.test(w) || w.length > 5) && joined.includes(z)) hit[k] = true });
  return { words: t, hit, p: n ? hit.filter(Boolean).length / n : 0 };
}
function micTry(target) {
  if (!SR) { pop("Dieser Browser kann nicht zuhören"); return }
  const ov = document.createElement("div"); ov.className = "micov";
  ov.innerHTML = `<div class="micbox"><p class="sm">Sag laut, so gut du kannst:</p>
    <p class="mictarget" lang="${MICLANG.slice(0, 2)}">${tw(target)}</p>${zNotes(target)}
    <div id="micres"></div>
    <button class="btn" id="micgo">🎤 Aufnehmen</button>
    <button class="mini" id="micsay">Vorsprechen</button>
    <button class="mini" id="micslow">Langsam vorsprechen</button>
    <button class="mini del" id="micx">Schließen</button>
    <p class="sm mute" style="margin:10px 0 0">Geprüft wird, ob die Erkennung dich versteht — keine Aussprachenote. Die Spracherkennung läuft über deinen Browser, bei Chrome über einen Dienst von Google.</p></div>`;
  document.body.appendChild(ov);
  let rec = null, running = false;
  const stop = () => { try { rec && rec.stop() } catch (e) { } running = false };
  const close = () => { stop(); hush(); ov.remove() };
  ov.addEventListener("click", e => { if (e.target === ov) close() });
  $("micx").onclick = close;
  $("micsay").onclick = () => say(target);
  $("micslow").onclick = () => say(target, .6);
  const res = $("micres"), go = $("micgo");
  go.onclick = () => {
    if (running) { stop(); go.textContent = "🎤 Aufnehmen"; return }
    hush();
    rec = new SR(); rec.lang = MICLANG; rec.interimResults = false; rec.maxAlternatives = 4; rec.continuous = false;
    running = true; go.textContent = "⏹ Fertig"; res.innerHTML = `<p class="sm">Hört zu …</p>`;
    rec.onresult = e => {
      const alts = [...e.results[0]].map(x => x.transcript);
      let best = alts[0], bm = micMatch(target, alts[0]);
      for (const a of alts.slice(1)) { const m = micMatch(target, a); if (m.p > bm.p) { bm = m; best = a } }
      const pct = Math.round(bm.p * 100);
      const miss = bm.words.filter((_, k) => !bm.hit[k]);
      const verdict = pct >= 90 ? "Verstanden. Genau so." : pct >= 60 ? "Fast — das hat gefehlt:" : "Noch nicht erkannt. Ruhig langsamer und lauter.";
      res.innerHTML = `<div class="micline">${bm.words.map((w, k) => `<span class="${bm.hit[k] ? "ok" : "no"}">${tw(w)}</span>`).join(" ")}</div>
        <p class="sm"><b>${pct} %</b> · ${esc(verdict)}${pct < 90 && miss.length ? " " + esc(miss.join(", ")) : ""}</p>
        <p class="sm mute">Erkannt: „${esc(best)}“</p>${micTips(miss)}`;
      if (pct >= 90) { addXp(5); pop("+5 XP fürs Sprechen") }
    };
    rec.onerror = ev => {
      const m = ev.error === "not-allowed" ? "Kein Zugriff aufs Mikrofon. Im Browser erlauben und nochmal."
        : ev.error === "no-speech" ? "Nichts gehört. Näher ans Mikrofon."
        : ev.error === "network" ? "Die Erkennung braucht Internet." : "Hat nicht geklappt: " + ev.error;
      res.innerHTML = `<p class="sm">${esc(m)}</p>`;
    };
    rec.onend = () => { running = false; go.textContent = "🎤 Nochmal"; };
    try { rec.start() } catch (e) { res.innerHTML = `<p class="sm">Start ging nicht: ${esc(e.message)}</p>`; running = false; go.textContent = "🎤 Aufnehmen" }
  };
}
document.addEventListener("click", e => { const b = e.target.closest("[data-mic]"); if (b) { e.preventDefault(); micTry(decodeURIComponent(b.dataset.mic)) } });

applyLook();home();setInterval(()=>{if($("sMin")&&!document.hidden)hdr()},30000);if((IOS||DROID)&&!APP&&!S.tut)setTimeout(guide,900);
}

// ================== ZEIT AN ECHO MELDEN ==================
// Echo zählt den Tag als geschafft, wenn echo-dansk.sec[heute] >= 600 (zehn Minuten). Der Kurs
// schreibt seine aktive Zeit dorthin, damit die Spur im Plan-Tab weiterläuft, auch ohne den alten
// Trainer. Pausiert bei verstecktem Tab und nach drei Minuten ohne Eingabe.
(function(){if(window.IN_RUNDE)return;const K="echo-dansk";let acc=0,last=Date.now(),idle=0;
 window.__zacc=()=>acc;
 const dk=()=>{const d=new Date(),p=n=>String(n).padStart(2,"0");return d.getFullYear()+"-"+p(d.getMonth()+1)+"-"+p(d.getDate())};
 const flush=()=>{if(acc<5)return;try{const o=JSON.parse(localStorage.getItem(K)||"{}")||{};o.sec=o.sec||{};const d=dk();
  o.sec[d]=(o.sec[d]||0)+Math.round(acc);o.days=o.days||{};o.days[d]=Object.assign({},o.days[d],{kursus:1});o.updated=Date.now();
  localStorage.setItem(K,JSON.stringify(o))}catch(e){}acc=0};
 ["pointerdown","keydown","touchstart"].forEach(e=>addEventListener(e,()=>{idle=0},{passive:true}));
 setInterval(()=>{if(document.hidden){last=Date.now();return}idle++;const now=Date.now();
  if(idle<=36){acc+=Math.min((now-last)/1000,6)}last=now;if(acc>=20)flush()},5000);
 addEventListener("visibilitychange",()=>{if(document.hidden)flush()});addEventListener("pagehide",flush)})();
