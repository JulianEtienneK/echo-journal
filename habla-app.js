{
// ================== CONTENT PARSING ==================
// Content files push objects into window.HP: {lvl, intro, decks:[{id,name,ic,raw}], gram:[{id,title,ic,html,q}], talks:[{id,title,ic,raw}], reads:[{id,title,es,de,q}], missions:[[id,text]]}
const LV=(window.HP||[]).slice().sort((a,b)=>"A1A2B1B2C1C2".indexOf(a.lvl)-"A1A2B1B2C1C2".indexOf(b.lvl));
const lines=r=>r.split("\n").map(s=>s.trim()).filter(Boolean);
LV.forEach(L=>{
 L.decks.forEach(d=>{d.cards=lines(d.raw).map((l,i)=>{const p=l.split("|");return{id:L.lvl+":"+d.id+":"+i,lvl:L.lvl,deck:d.id,es:p[0],de:p[1]||"",pe:!!p[2]}})});
 L.gram.forEach(g=>{g.qs=lines(g.q).map(l=>{const p=l.split("|");return[p[0],p[1].split(";"),+p[2]]})});
 (L.talks||[]).forEach(t=>{t.lines=lines(t.raw).map(l=>{if(l.startsWith("T:"))return{t:l.slice(2).trim()};const p=l.slice(2).split(";;").map(s=>s.trim());return{me:p.slice(0,-1),ok:0,why:p[p.length-1]}})});
 (L.reads||[]).forEach(r=>{r.qs=lines(r.q).map(l=>{const p=l.split("|");return[p[0],p[1].split(";"),+p[2]]})});
});
const ALLCARDS=LV.flatMap(L=>L.decks.flatMap(d=>d.cards));
const ALLTALKS=LV.flatMap(L=>(L.talks||[]).map(t=>Object.assign(t,{lvl:L.lvl})));
const ALLGRAM=LV.flatMap(L=>L.gram.map(g=>Object.assign(g,{lvl:L.lvl})));
const ALLREADS=LV.flatMap(L=>(L.reads||[]).map(r=>Object.assign(r,{lvl:L.lvl})));

// ================== STATE ==================
const KEY="echo_habla_v1";
const ld=d=>{const x=d||new Date();return x.getFullYear()+"-"+String(x.getMonth()+1).padStart(2,"0")+"-"+String(x.getDate()).padStart(2,"0")};
const today=()=>ld(),yest=()=>ld(new Date(Date.now()-864e5));
let S;try{S=JSON.parse(localStorage.getItem(KEY))}catch(e){}
S=Object.assign({xp:0,streak:0,best:0,last:null,dayXp:0,day:today(),goal:50,newPerDay:15,newToday:0,srs:{},talk:{},gram:{},read:{},miss:{},open:["A1"],cur:"A1"},S||{});
if(S.day!==today()){S.day=today();S.dayXp=0;S.newToday=0}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
function addXp(n){S.xp+=n;S.dayXp+=n;const t=today();
 if(S.last!==t){S.streak=S.last===yest()?S.streak+1:1;S.last=t;S.best=Math.max(S.best,S.streak)}
 if(S.dayXp>=S.goal&&S.dayXp-n<S.goal)pop("🎯 Tagesziel geschafft!");
 const lvBefore=1+Math.floor((S.xp-n)/200),lvNow=1+Math.floor(S.xp/200);if(lvNow>lvBefore)setTimeout(()=>pop("⬆️ Level "+lvNow+"!"),1400);
 save();hdr()}
const $=i=>document.getElementById(i);
function hdr(){$("sStreak").textContent="🔥"+(S.last===today()||S.last===yest()?S.streak:0);$("sXp").textContent="⭐"+S.xp;
 $("goalBar").style.width=Math.min(100,S.dayXp/S.goal*100)+"%";$("goalTxt").textContent=`Tagesziel ${Math.min(S.dayXp,S.goal)}/${S.goal} XP · Level ${1+Math.floor(S.xp/200)} · Stufe ${S.cur}`}
function pop(t){const p=$("pop");p.textContent=t;p.classList.add("show");setTimeout(()=>p.classList.remove("show"),1300)}
$("stats").onclick=()=>me();

// Level-Fortschritt: Stufe gilt als geschafft bei ≥70 % Karten gelernt, ≥70 % Grammatik ≥60 %, alle Gespräche
function lvProg(lvl){const L=LV.find(x=>x.lvl===lvl);const cs=L.decks.flatMap(d=>d.cards);
 const c=cs.filter(x=>S.srs[x.id]&&S.srs[x.id].iv>=1).length/cs.length;
 const g=L.gram.filter(x=>(S.gram[x.id]||0)>=60).length/L.gram.length;
 const t=(L.talks||[]).length?(L.talks.filter(x=>S.talk[x.id]).length/L.talks.length):1;
 return{c,g,t,all:(c+g+t)/3,done:c>=.7&&g>=.7&&t>=.7}}
function checkUnlock(){LV.forEach((L,i)=>{const n=LV[i+1];if(n&&!S.open.includes(n.lvl)&&lvProg(L.lvl).done){S.open.push(n.lvl);save();pop("🔓 Stufe "+n.lvl+" freigeschaltet!")}})}

// Spaced Repetition (SM-2-Variante)
function dueCards(){const now=Date.now();return ALLCARDS.filter(c=>S.open.includes(c.lvl)&&S.srs[c.id]&&S.srs[c.id].due<=now)}
function newCards(){return ALLCARDS.filter(c=>c.lvl===S.cur&&!S.srs[c.id])}
function grade(c,g){const isNew=!S.srs[c.id];const r=S.srs[c.id]||{iv:0,ef:2.5,due:0};
 if(g===0){r.iv=0;r.ef=Math.max(1.3,r.ef-.2);r.due=Date.now()+60e3}
 else{r.iv=r.iv===0?1:r.iv===1?(g===2?4:2):Math.round(r.iv*(g===2?r.ef:1.2));if(g===2)r.ef+=.05;r.due=Date.now()+r.iv*864e5}
 if(isNew)S.newToday++;S.srs[c.id]=r;save()}

// Sprachausgabe
let voice=null;function pickVoice(){const v=speechSynthesis.getVoices();voice=v.find(x=>/es-PE/i.test(x.lang))||v.find(x=>/es-(419|MX|CO|US|AR|CL)/i.test(x.lang))||v.find(x=>/^es/i.test(x.lang))||null}
if("speechSynthesis"in window){pickVoice();speechSynthesis.onvoiceschanged=pickVoice}
window.say=(t,rate=.9)=>{if(!("speechSynthesis"in window))return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(String(t).replace(/\(.*?\)/g,""));u.lang=voice?voice.lang:"es-419";if(voice)u.voice=voice;u.rate=rate;speechSynthesis.speak(u)};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const norm=s=>s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[¿?¡!.,;:«»"]/g,"").replace(/\s+/g," ").trim();
const spk=t=>`<button class="speak" data-say="${esc(t)}">🔊</button>`;
document.addEventListener("click",e=>{const b=e.target.closest("[data-say]");if(b)say(b.dataset.say)});

// ================== VIEWS ==================
const app=$("app");
document.querySelectorAll("nav button").forEach(b=>b.onclick=()=>go(b.dataset.v));
function go(v){document.querySelectorAll("nav button").forEach(b=>b.classList.toggle("on",b.dataset.v===v));window.scrollTo(0,0);({home,review,talk,gram,read})[v]()}
function lvBar(cb){return `<div class="lv">${LV.map(L=>`<button class="${L.lvl===S.cur?"on":""} ${S.open.includes(L.lvl)?"":"lock"}" data-lv="${L.lvl}">${S.open.includes(L.lvl)?"":"🔒 "}${L.lvl}</button>`).join("")}</div>`}
function bindLv(view){app.querySelectorAll("[data-lv]").forEach(b=>b.onclick=()=>{const l=b.dataset.lv;if(S.open.includes(l)){S.cur=l;save();hdr();view()}else pop("🔒 Erst "+LV[LV.findIndex(x=>x.lvl===l)-1].lvl+" abschließen")})}

function home(){checkUnlock();const L=LV.find(x=>x.lvl===S.cur),P=lvProg(S.cur);const d=dueCards().length,n=Math.min(newCards().length,Math.max(0,S.newPerDay-S.newToday));
 const pct=x=>Math.round(x*100);
 app.innerHTML=lvBar()+`<div class="card"><b>Stufe ${S.cur}</b><p class="mute" style="margin:4px 0 0">${L.intro}</p>
 <div class="mute" style="margin-top:10px">Wortschatz ${pct(P.c)} % · Grammatik ${pct(P.g)} % · Gespräche ${pct(P.t)} %</div><div class="prog"><i style="width:${pct(P.all)}%"></i></div>
 ${!P.done&&LV[LV.indexOf(L)+1]?`<p class="mute">Ab je 70 % öffnet sich ${LV[LV.indexOf(L)+1].lvl}.</p>`:""}</div>
 <div class="card"><b>Heutige Session (10–20 Min.)</b>
 <p class="mute" style="margin:4px 0 0">1. Fällige Karten · 2. Neue Karten · 3. Ein Grammatik-Thema, Gespräch oder Text.</p>
 <button class="btn" id="go1">🧠 ${d} fällig · ${n} neu</button>
 <div class="row"><button class="btn sec" onclick="document.querySelector('[data-v=gram]').click()">📘 Grammatik</button><button class="btn sec" onclick="document.querySelector('[data-v=talk]').click()">💬 Sprechen</button></div></div>
 ${L.missions&&L.missions.length?`<div class="card"><b>🌎 Misiones – echtes Spanisch</b><p class="mute" style="margin:4px 0 6px">Ab hier kommt der größte Fortschritt aus echtem Input. Abhaken für +20 XP.</p>${L.missions.map(([id,t])=>`<button class="opt ${S.miss[id]?"ok":""}" data-m="${id}">${S.miss[id]?"✅":"⬜"} ${esc(t)}</button>`).join("")}</div>`:""}
 <div class="card"><label class="mute">Tagesziel (XP)</label><div class="row">${[30,50,100].map(g=>`<button class="btn ${S.goal===g?"":"sec"}" data-goal="${g}">${g}</button>`).join("")}</div>
 <label class="mute" style="display:block;margin-top:12px">Neue Karten pro Tag</label><div class="row">${[10,15,25].map(g=>`<button class="btn ${S.newPerDay===g?"":"sec"}" data-np="${g}">${g}</button>`).join("")}</div>
 ${LV[LV.indexOf(L)+1]&&!S.open.includes(LV[LV.indexOf(L)+1].lvl)?`<button class="btn sec" id="skip" style="margin-top:16px">Stufe ${LV[LV.indexOf(L)+1].lvl} trotzdem öffnen</button>`:""}
 <button class="btn sec" onclick="window.me()">🏆 Erfolge & Statistik</button></div>`;
 bindLv(home);$("go1").onclick=()=>go("review");
 app.querySelectorAll("[data-goal]").forEach(b=>b.onclick=()=>{S.goal=+b.dataset.goal;save();hdr();home()});
 app.querySelectorAll("[data-np]").forEach(b=>b.onclick=()=>{S.newPerDay=+b.dataset.np;save();home()});
 app.querySelectorAll("[data-m]").forEach(b=>b.onclick=()=>{const id=b.dataset.m;if(S.miss[id]){delete S.miss[id];S.xp-=20;save();hdr()}else{S.miss[id]=1;addXp(20)}home()});
 const sk=$("skip");if(sk)sk.onclick=()=>{if(sk.dataset.c){S.open.push(LV[LV.indexOf(L)+1].lvl);save();home()}else{sk.dataset.c=1;sk.textContent="Sicher? Nochmal tippen"}}}

// Karten: aktiver Abruf; neue Karten erst Erkennung, später zufällig Produktion; ab B1 bei Produktion Tippen
function review(){let q=shuffle(dueCards()).slice(0,40);const nn=Math.max(0,S.newPerDay-S.newToday);q=q.concat(newCards().slice(0,nn));
 if(!q.length){app.innerHTML=`<div class="card"><div class="big">🎉</div><p class="sub">Alles erledigt für heute. Morgen kommen die Karten zurück – genau so wirkt Spaced Repetition.</p><button class="btn" onclick="document.querySelector('[data-v=read]').click()">📖 Einen Text lesen</button></div>`;return}
 let i=0,right=0;const step=()=>{if(i>=q.length){addXp(right*4+5);app.innerHTML=`<div class="card"><div class="big">¡Muy bien! 🎉</div><p class="sub">${right} gewusst · +${right*4+5} XP</p><button class="btn" onclick="document.querySelector('[data-v=home]').click()">Weiter</button></div>`;return}
  const c=q[i],known=S.srs[c.id]&&S.srs[c.id].iv>=1,prod=known&&Math.random()<.5,typ=prod&&"B1B2C1C2".includes(c.lvl)&&c.es.length<40;
  const front=prod?c.de:c.es,back=prod?c.es:c.de;
  app.innerHTML=`<div class="mute">${i+1}/${q.length} · ${S.srs[c.id]?"":"🆕 "}${prod?"Sag es auf Spanisch":"Was bedeutet das?"} ${c.pe?'<span class="peru">🌎 regional</span>':""} <span class="peru" style="background:#eee;color:#555">${c.lvl}</span></div>
  <div class="card"><div class="big">${esc(front)} ${prod?"":spk(c.es)}</div>
  ${typ?`<input class="txt" id="ty" placeholder="Auf Spanisch tippen…" autocomplete="off" autocapitalize="off">`:""}
  <div id="bk" style="display:none"><div id="tyr"></div><p class="sub" style="font-size:20px">${esc(back)} ${prod?spk(c.es):""}</p><p class="mute" style="text-align:center">Laut nachsprechen 🗣️</p>
  <div class="row grade"><button class="btn g0" data-g="0">Nochmal</button><button class="btn g1" data-g="1">Schwer</button><button class="btn g2" data-g="2">Gewusst</button></div></div>
  <button class="btn" id="show">${typ?"Prüfen":"Aufdecken"}</button></div>`;
  if(!prod)say(c.es);
  $("show").onclick=()=>{$("bk").style.display="block";if(typ){const ok=norm($("ty").value)===norm(c.es.replace(/\(.*?\)/g,""));$("tyr").innerHTML=`<div class="fb ${ok?"ok":"bad"}">${ok?"✔ Richtig getippt":"Deine Antwort: "+esc($("ty").value||"–")}</div>`}$("show").remove();if(prod)say(c.es)};
  app.querySelectorAll("[data-g]").forEach(b=>b.onclick=()=>{const g=+b.dataset.g;grade(c,g);if(g>0)right++;else q.push(c);i++;step()})};step()}

function talk(){const L=LV.find(x=>x.lvl===S.cur);
 app.innerHTML=lvBar()+`<p class="mute" style="margin:0 4px 10px">Rollenspiele aus dem spanischsprachigen Alltag. Hör zu, wähl deine Antwort und sprich sie laut aus. Beim zweiten Durchgang: erst selbst laut antworten, dann wählen.</p>`+
 (L.talks||[]).map(t=>`<div class="card tile" data-t="${t.id}"><div class="ic">${t.ic}</div><div><h3>${esc(t.title)}</h3><p>${S.talk[t.id]?"✔ geschafft – nochmal üben":"Neu"}</p></div>${S.talk[t.id]?"":'<span class="badge">+30</span>'}</div>`).join("")+
 `<div class="card"><b>✍️ Satzbau</b><p class="mute">Wörter in die richtige Reihenfolge bringen – Sätze aus deiner Stufe.</p><button class="btn" id="bld">Starten</button></div>`;
 bindLv(talk);app.querySelectorAll("[data-t]").forEach(b=>b.onclick=()=>dialog(b.dataset.t));$("bld").onclick=build}
function dialog(id){const t=ALLTALKS.find(x=>x.id===id);let i=0,err=0;const log=[];
 const draw=()=>{app.innerHTML=`<div class="card"><h3 style="margin-top:0">${t.ic} ${esc(t.title)}</h3><div>${log.join("")}</div><div id="opts"></div></div>`};
 const next=()=>{if(i>=t.lines.length){const xp=Math.max(10,30-err*5);S.talk[id]=1;addXp(xp);draw();$("opts").innerHTML=`<div class="fb ok">¡Excelente! +${xp} XP</div><button class="btn sec" id="again">Nochmal üben</button><button class="btn" id="fin">Weiter</button>`;$("again").onclick=()=>dialog(id);$("fin").onclick=talk;return}
  const Ln=t.lines[i];
  if(Ln.t){log.push(`<div class="bubble them">${esc(Ln.t)} ${spk(Ln.t)}</div>`);say(Ln.t);i++;draw();setTimeout(next,350);return}
  draw();$("opts").innerHTML=shuffle(Ln.me.map((m,k)=>k)).map(k=>`<button class="opt" data-k="${k}">${esc(Ln.me[k])}</button>`).join("");
  app.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{const k=+b.dataset.k;
   if(k===Ln.ok){b.classList.add("ok");say(Ln.me[k]);log.push(`<div class="bubble me">${esc(Ln.me[k])}</div>`);setTimeout(()=>{i++;next()},900)}
   else{err++;b.classList.add("bad");if(!$("why"))$("opts").insertAdjacentHTML("beforeend",`<div class="fb bad" id="why">💡 ${esc(Ln.why)}</div>`)}})};
 next()}
function build(){const L=LV.find(x=>x.lvl===S.cur);
 const pool=L.decks.flatMap(d=>d.cards).filter(c=>c.es.split(" ").length>=4&&c.es.split(" ").length<=12&&!/[…\/]/.test(c.es));
 const src=pool.length?pool:ALLCARDS.filter(c=>c.es.split(" ").length>=4&&!/[…\/]/.test(c.es));
 const s=src[Math.random()*src.length|0];const w=s.es.replace(/\(.*?\)/g,"").trim().split(/\s+/);let pick=[];const sh=shuffle(w.map((x,k)=>k));
 const draw=()=>{app.innerHTML=`<div class="card"><div class="mute">Übersetze:</div><p style="font-size:19px;font-weight:700">${esc(s.de)}</p>
 <div class="ans">${pick.map((k,j)=>`<button class="chip" data-r="${j}">${esc(w[k])}</button>`).join("")}</div>
 <div class="chips">${sh.map(k=>`<button class="chip ${pick.includes(k)?"used":""}" data-a="${k}">${esc(w[k])}</button>`).join("")}</div>
 <div id="res"></div><button class="btn" id="chk">Prüfen</button><button class="btn sec" id="bk2">Zurück</button></div>`;
 app.querySelectorAll("[data-a]").forEach(b=>b.onclick=()=>{pick.push(+b.dataset.a);draw()});
 app.querySelectorAll("[data-r]").forEach(b=>b.onclick=()=>{pick.splice(+b.dataset.r,1);draw()});
 $("bk2").onclick=talk;
 $("chk").onclick=()=>{const ok=norm(pick.map(k=>w[k]).join(" "))===norm(w.join(" "));say(s.es);
  $("res").innerHTML=ok?`<div class="fb ok">¡Correcto! +8 XP</div>`:`<div class="fb bad">Richtig: <b>${esc(w.join(" "))}</b></div>`;if(ok)addXp(8);
  $("chk").textContent="Nächster Satz";$("chk").onclick=build}};draw()}

function gram(){const L=LV.find(x=>x.lvl===S.cur);
 app.innerHTML=lvBar()+`<p class="mute" style="margin:0 4px 10px">Kurze Regel → sofort anwenden. Themen mit unter 60 % nach ein paar Tagen wiederholen.</p>`+
 L.gram.map(g=>`<div class="card tile" data-g="${g.id}"><div class="ic">${g.ic}</div><div><h3>${esc(g.title)}</h3><p>${S.gram[g.id]!=null?(S.gram[g.id]>=60?"✔ ":"↻ ")+S.gram[g.id]+" % beim letzten Mal":"Neu"}</p></div></div>`).join("");
 bindLv(gram);app.querySelectorAll("[data-g]").forEach(b=>b.onclick=()=>lesson(b.dataset.g))}
function quiz(Q,done){let i=0,ok=0;
 const step=()=>{if(i>=Q.length)return done(ok);
  const [s,opts,a]=Q[i];app.innerHTML=`<div class="mute">${i+1}/${Q.length}</div><div class="card"><p style="font-size:20px;font-weight:700">${esc(s)}</p>${shuffle(opts.map((o,k)=>k)).map(k=>`<button class="opt" data-k="${k}">${esc(opts[k])}</button>`).join("")}<div id="fb"></div></div>`;
  app.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{const k=+b.dataset.k;const full=s.includes("___")?s.replace("___",opts[a]).replace(/\s*\(.*?\)\s*$/,""):opts[a];
   app.querySelectorAll(".opt").forEach(x=>{x.disabled=true;if(+x.dataset.k===a)x.classList.add("ok")});
   if(k===a)ok++;else b.classList.add("bad");if(s.includes("___"))say(full);
   $("fb").innerHTML=`<div class="fb ${k===a?"ok":"bad"}">${esc(full)}</div><button class="btn" id="nx">Weiter</button>`;$("nx").onclick=()=>{i++;step()}})};step()}
function lesson(id){const g=ALLGRAM.find(x=>x.id===id);
 app.innerHTML=`<div class="card gram"><h3 style="margin-top:0">${g.ic} ${esc(g.title)} <span class="peru" style="background:#eee;color:#555">${g.lvl}</span></h3>${g.html}<button class="btn" id="gq">Üben ✍️ (${g.qs.length} Aufgaben)</button><button class="btn sec" id="gb">Zurück</button></div>`;
 $("gb").onclick=gram;
 $("gq").onclick=()=>quiz(shuffle(g.qs),ok=>{const p=Math.round(ok/g.qs.length*100);S.gram[id]=Math.max(p,S.gram[id]||0);addXp(ok*4);
  app.innerHTML=`<div class="card"><div class="big">${p>=80?"🎉":"💪"} ${p} %</div><p class="sub">+${ok*4} XP${p<80?" · In 1–2 Tagen nochmal – das festigt.":""}</p><button class="btn sec" id="ag">Regel nochmal</button><button class="btn" id="fw">Weiter</button></div>`;
  $("ag").onclick=()=>lesson(id);$("fw").onclick=gram})}

function read(){const L=LV.find(x=>x.lvl===S.cur);
 app.innerHTML=lvBar()+`<p class="mute" style="margin:0 4px 10px">Verständlicher Input: Text hören, mitlesen, Fragen beantworten. Erst ohne Übersetzung versuchen.</p>`+
 (L.reads||[]).map(r=>`<div class="card tile" data-r="${r.id}"><div class="ic">📖</div><div><h3>${esc(r.title)}</h3><p>${S.read[r.id]!=null?"✔ "+S.read[r.id]+" %":"Neu"}</p></div>${S.read[r.id]!=null?"":'<span class="badge">+20</span>'}</div>`).join("");
 bindLv(read);app.querySelectorAll("[data-r]").forEach(b=>b.onclick=()=>reader(b.dataset.r))}
function reader(id){const r=ALLREADS.find(x=>x.id===id);
 app.innerHTML=`<div class="card"><h3 style="margin-top:0">${esc(r.title)}</h3>
 <div class="row"><button class="btn sec" id="pl">🔊 Vorlesen</button><button class="btn sec" id="pls">🐢 Langsam</button></div>
 <p class="text">${esc(r.es).replace(/\n/g,"<br>")}</p>
 <details><summary class="mute">Übersetzung anzeigen</summary><p>${esc(r.de).replace(/\n/g,"<br>")}</p></details>
 <button class="btn" id="rq">Verständnisfragen</button><button class="btn sec" id="rb">Zurück</button></div>`;
 $("pl").onclick=()=>say(r.es,.95);$("pls").onclick=()=>say(r.es,.7);$("rb").onclick=read;
 $("rq").onclick=()=>quiz(r.qs,ok=>{const p=Math.round(ok/r.qs.length*100);const first=S.read[id]==null;S.read[id]=Math.max(p,S.read[id]||0);addXp(first?20:5);
  app.innerHTML=`<div class="card"><div class="big">${p} %</div><p class="sub">+${first?20:5} XP</p><button class="btn sec" id="rt">Text nochmal</button><button class="btn" id="rw">Weiter</button></div>`;$("rt").onclick=()=>reader(id);$("rw").onclick=read})}

const ACH=[["🌱","Erste Lektion",s=>s.xp>0],["⭐","500 XP",s=>s.xp>=500],["🌟","2.500 XP",s=>s.xp>=2500],["💎","10.000 XP",s=>s.xp>=10000],["🔥","7 Tage Streak",s=>s.best>=7],["🏅","30 Tage Streak",s=>s.best>=30],["👑","100 Tage Streak",s=>s.best>=100],["🦙","100 Karten gefestigt",s=>Object.values(s.srs).filter(c=>c.iv>=21).length>=100],["🏔️","500 Karten gefestigt",s=>Object.values(s.srs).filter(c=>c.iv>=21).length>=500]]
 .concat(LV.map(L=>["🎓","Stufe "+L.lvl+" geschafft",()=>lvProg(L.lvl).done]));
window.me=function me(){document.querySelectorAll("nav button").forEach(b=>b.classList.remove("on"));window.scrollTo(0,0);
 const seen=Object.keys(S.srs).length,mast=Object.values(S.srs).filter(c=>c.iv>=21).length;
 app.innerHTML=`<div class="card"><div class="row" style="text-align:center"><div style="flex:1"><div class="big" style="margin:4px 0">${S.best}</div><div class="mute">Beste Streak</div></div><div style="flex:1"><div class="big" style="margin:4px 0">${seen}</div><div class="mute">von ${ALLCARDS.length} Karten</div></div><div style="flex:1"><div class="big" style="margin:4px 0">${mast}</div><div class="mute">gefestigt (≥3 Wo.)</div></div></div></div>
 <div class="card"><h3 style="margin-top:0">🏆 Erfolge</h3>${ACH.map(a=>`<div class="ach ${a[2](S)?"":"off"}"><span style="font-size:26px">${a[0]}</span><b>${a[1]}</b></div>`).join("")}</div>
 <div class="card"><h3 style="margin-top:0">🔬 So lernst du am effizientesten</h3><p class="mute" style="font-size:14px;line-height:1.55">
 <b>Verteiltes Wiederholen:</b> Karten kommen zurück, kurz bevor du sie vergisst – täglich 10–20 Min. schlagen eine lange Session pro Woche.<br>
 <b>Aktiver Abruf:</b> Erst selbst überlegen, dann aufdecken. Ab B1 tippst du die Antwort.<br>
 <b>Verständlicher Input:</b> Viel hören und lesen, das du zu ~90 % verstehst – darum die Texte und Misiones.<br>
 <b>Output:</b> Laut sprechen und Sätze bauen; ab B1 echte Gespräche (Tandem, Lehrer:in auf italki/Preply).<br>
 <b>Grammatik:</b> Kurz erklärt, sofort geübt, mit Feedback.<br>
 <b>Ehrlich:</b> Diese App bringt dich solide bis etwa B2. Für C1/C2 braucht es zusätzlich hunderte Stunden echte Medien und Gespräche – die Misiones zeigen den Weg.</p></div>
 <button class="btn sec" id="rst">Fortschritt zurücksetzen</button>`;
 $("rst").onclick=()=>{const b=$("rst");if(b.dataset.c){try{localStorage.removeItem(KEY)}catch(e){};location.reload()}else{b.dataset.c=1;b.textContent="Sicher? Nochmal tippen zum Löschen"}}}

hdr();home();
}
