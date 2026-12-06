// ---------- SAVED PROGRESS ----------
const KEY="timeTravel";
const DEFAULT={stars:0,tickets:[],visited:[],kids:[],tn:[],correct:0,best:0,badges:[]};
let S;
try{ S=Object.assign({},DEFAULT,JSON.parse(localStorage.getItem(KEY)||"{}")); }catch(e){ S=Object.assign({},DEFAULT); }
function save(){ try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){} refreshHUD(); }
const $=id=>document.getElementById(id);
function toast(msg){ const t=$("toast"); t.textContent=msg; t.style.display="block"; clearTimeout(t._h); t._h=setTimeout(()=>t.style.display="none",2400); }
function speak(txt){ if("speechSynthesis" in window){ speechSynthesis.cancel(); const u=new SpeechSynthesisUtterance(txt); u.lang="en-GB"; u.rate=.95; speechSynthesis.speak(u);} }
function addOnce(list,id){ if(!S[list].includes(id)){ S[list].push(id); return true; } return false; }
function star(n=1){ S.stars+=n; save(); }
function award(id){ if(!S.badges.includes(id)){ S.badges.push(id); save(); const b=BADGES.find(x=>x.id===id); setTimeout(()=>toast("🏅 New badge: "+b.name+"!"),900); } }

// Every event gets a stable id like "1960s-3"
const ALL=[]; ERAS.forEach(e=>e.items.forEach((it,i)=>ALL.push({id:e.id+"-"+i,era:e,year:it[0],emoji:it[1],title:it[2],text:it[3],type:it[4]})));
function checkBadges(){
  const t=S.tickets.length;
  if(t>=1)award("first"); if(t>=25)award("t25"); if(t>=50)award("t50"); if(t>=ALL.length)award("tall");
  if(S.visited.length>=5)award("decades5"); if(S.visited.length>=ERAS.length)award("decades");
  if(S.kids.length>=5)award("kids"); if(S.tn.length>=ERAS.length)award("thennow");
  if(S.correct>=10)award("q10"); if(S.correct>=50)award("q50"); if(S.best>=5)award("streak5");
}
function refreshHUD(){ $("stars").textContent=S.stars; $("tickets").textContent=S.tickets.length; }

// ---------- TABS ----------
function showZone(z){
  document.querySelectorAll("#tabs button").forEach(b=>b.classList.toggle("active",b.dataset.zone===z));
  document.querySelectorAll(".zone").forEach(s=>s.classList.toggle("active",s.id===z));
  if(z==="thennow")renderThenNow();
  if(z==="mine")renderMine();
}
document.querySelectorAll("#tabs button").forEach(b=>b.onclick=()=>showZone(b.dataset.zone));

// ---------- 1. TIMELINE ----------
let cur=0, sub="i";
function eraCount(e){ return e.items.filter((_,i)=>S.tickets.includes(e.id+"-"+i)).length; }
function renderStrip(){
  $("strip").innerHTML=ERAS.map((e,i)=>`<button class="dec ${i===cur?"active":""}" data-i="${i}" style="background:${i===cur?e.color:"#fff"}">
    <span class="e">${e.emoji}</span><b>${e.id}</b><div class="mini"><div style="width:${Math.round(eraCount(e)/e.items.length*100)}%"></div></div></button>`).join("");
  $("strip").querySelectorAll(".dec").forEach(b=>b.onclick=()=>goDecade(+b.dataset.i));
  const a=$("strip").querySelector(".dec.active"); if(a) a.scrollIntoView({behavior:"smooth",inline:"center",block:"nearest"});
}
function goDecade(i){
  cur=Math.max(0,Math.min(ERAS.length-1,i));
  if(addOnce("visited",ERAS[cur].id)){ save(); checkBadges(); }
  renderStrip(); renderDecade();
}
$("prevD").onclick=()=>goDecade(cur-1);
$("nextD").onclick=()=>goDecade(cur+1);
document.addEventListener("keydown",e=>{ if(!$("timeline").classList.contains("active"))return; if(e.key==="ArrowLeft")goDecade(cur-1); if(e.key==="ArrowRight")goDecade(cur+1); });

function renderDecade(){
  const e=ERAS[cur];
  const subs=[["i","🚀 Inventions & discoveries"],["m","🏛️ Big moments"],["k","🧒 Life as a kid"]];
  let body="";
  if(sub==="k"){
    body=`<div class="kidgrid">${Object.keys(KID_LABELS).map(k=>`<div class="card"><h3>${KID_LABELS[k]}</h3><p>${e.kids[k]}</p></div>`).join("")}</div>
      <p style="text-align:center"><button class="go alt" id="kidRead">🔊 Read to me</button></p>`;
  } else {
    const list=e.items.map((it,i)=>({it,id:e.id+"-"+i})).filter(x=>x.it[4]===sub);
    body=`<div class="events">${list.map(x=>`<div class="card ev ${S.tickets.includes(x.id)?"got":""}" data-id="${x.id}">
        <div class="ev-head"><span class="e">${x.it[1]}</span><span class="yr">${x.it[0]}</span><b>${x.it[2]}</b><span class="tick">${S.tickets.includes(x.id)?"🎟️":"👆"}</span></div>
        <div class="txt">${x.it[3]} <button class="go alt sm" data-say="${x.id}">🔊</button></div></div>`).join("")}</div>`;
  }
  const n=eraCount(e);
  $("decadePanel").innerHTML=`<div class="banner" style="background:linear-gradient(135deg,${e.color},#fff)">
      <span class="big-e">${e.emoji}</span><div><h2>The ${e.id}</h2><p><b>${e.nick}</b> · ${e.start} to ${e.start===2020?"today":e.start+9}</p>
      <p>🎟️ ${n} of ${e.items.length} tickets collected</p></div></div>
    <div class="subtabs">${subs.map(s=>`<button data-s="${s[0]}" class="${s[0]===sub?"active":""}">${s[1]}</button>`).join("")}</div>${body}`;
  $("decadePanel").querySelectorAll(".subtabs button").forEach(b=>b.onclick=()=>{ sub=b.dataset.s; renderDecade(); });
  $("decadePanel").querySelectorAll(".ev").forEach(c=>c.onclick=ev=>{
    if(ev.target.dataset.say){ const x=ALL.find(a=>a.id===ev.target.dataset.say); speak(`${x.year}. ${x.title}. ${x.text}`); return; }
    c.classList.toggle("open");
    const id=c.dataset.id;
    if(addOnce("tickets",id)){ star(); toast("🎟️ Time ticket collected!"); checkBadges();
      c.classList.add("got"); c.querySelector(".tick").textContent="🎟️";
      $("decadePanel").querySelector(".banner p:last-child").textContent=`🎟️ ${eraCount(e)} of ${e.items.length} tickets collected`;
      renderStrip();
      if(eraCount(e)===e.items.length) setTimeout(()=>toast(`🌟 You collected every ticket from the ${e.id}!`),1200);
    }
  });
  if(sub==="k"){
    if(addOnce("kids",e.id)){ star(); checkBadges(); }
    $("kidRead").onclick=()=>speak(`Being a kid in the ${e.id}. `+Object.keys(KID_LABELS).map(k=>e.kids[k]).join(". "));
  }
}

// ---------- 2. THEN & NOW ----------
function renderThenNow(){
  const i=+$("tnSlider").value, e=ERAS[i], now=ERAS[ERAS.length-1];
  $("tnTitle").textContent=`${e.emoji} The ${e.id}: ${e.nick}`;
  $("tnGrid").innerHTML=Object.keys(TECH_LABELS).map(k=>`<div class="tn"><b>${TECH_LABELS[k]}</b><div class="row">
      <div class="then"><small>${e.id}</small>${e.tech[k]}</div><div>➡️</div><div class="now"><small>Today</small>${now.tech[k]}</div></div></div>`).join("");
  if(addOnce("tn",e.id)){ save(); checkBadges(); }
}
$("tnSlider").oninput=renderThenNow;

// ---------- 3. QUIZ ----------
const shuffle=a=>a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]);
let streakNow=0;
function quizRound(){
  const box=$("quizBox"), mode=$("quizMode").value; let n=0,score=0;
  const next=()=>{
    if(n===10){ box.innerHTML=`<div class="qe">🏁</div><h2>You scored ${score} out of 10!</h2><p>${score>=8?"Amazing time traveller! 🌟":score>=5?"Great work! 👏":"Keep exploring the timeline and try again! 💪"}</p><button class="go" id="again">Play again</button>`; $("again").onclick=quizRound; star(Math.ceil(score/2)); return; }
    n++;
    let q,opts,correct;
    if(mode==="first"){
      let a,b; do{ [a,b]=shuffle(ALL).slice(0,2); }while(a.year===b.year);
      opts=[a,b]; correct=a.year<b.year?0:1;
      q=`<p>Question ${n} of 10</p><h2>Which happened first?</h2>`;
      box.innerHTML=q+`<div class="answers">${opts.map((o,k)=>`<button data-k="${k}"><span class="qe">${o.emoji}</span><br>${o.title}</button>`).join("")}</div>`;
    } else {
      const a=shuffle(ALL)[0]; const others=shuffle(ERAS.filter(e=>e!==a.era)).slice(0,3);
      opts=shuffle([a.era,...others]); correct=opts.indexOf(a.era);
      box.innerHTML=`<p>Question ${n} of 10</p><div class="qe">${a.emoji}</div><h2>${a.title}</h2><p>${a.text}</p><h3>Which decade was it?</h3>
        <div class="answers">${opts.map((o,k)=>`<button data-k="${k}">${o.emoji} ${o.id}</button>`).join("")}</div>`;
      opts=opts.map(o=>({reveal:o.id})); opts.answerYear=a.year;
    }
    box.querySelectorAll(".answers button").forEach(btn=>btn.onclick=()=>{
      const ok=+btn.dataset.k===correct;
      box.querySelectorAll(".answers button").forEach(x=>{ x.disabled=true; if(+x.dataset.k===correct)x.classList.add("right"); });
      if(ok){ score++; S.correct++; streakNow++; S.best=Math.max(S.best,streakNow); save(); checkBadges(); }
      else { btn.classList.add("wrong"); streakNow=0; }
      if(mode==="first"){ box.querySelectorAll(".answers button").forEach((x,k)=>x.innerHTML+=`<br><b>${opts[k].year}</b>`); }
      else { box.querySelector("h3").textContent=`It was ${opts.answerYear}!`; }
      toast(ok?(streakNow>=3?`🔥 ${streakNow} in a row!`:"🎉 Correct!"):"Nearly! Look at the dates.");
      setTimeout(next,2000);
    });
  };
  next();
}
$("startQuiz").onclick=quizRound;

// ---------- 4. MY TICKETS ----------
function renderMine(){
  $("progress").innerHTML=`<p><b>${S.tickets.length} of ${ALL.length}</b> tickets collected</p>`+ERAS.map(e=>{ const n=eraCount(e);
    return `<div class="prow"><span>${e.emoji} ${e.id}</span><div class="bar"><div style="width:${Math.round(n/e.items.length*100)}%"></div></div><span>${n}/${e.items.length}${n===e.items.length?" 🌟":""}</span></div>`; }).join("");
  $("badgeList").innerHTML=BADGES.map(b=>`<span class="badge ${S.badges.includes(b.id)?"got":""}">${b.name}<br><small>${b.need}</small></span>`).join("");
}

// ---------- START ----------
goDecade(0);
refreshHUD();
