// ---------- SAVED PROGRESS ----------
const KEY="hsExplorer";
const DEFAULT={stars:0,learned:[],practised:[],taught:[],tried:[],layersSeen:[],badges:[],diary:[],streak:0,lastMission:null};
let S;
try{ S=Object.assign({},DEFAULT,JSON.parse(localStorage.getItem(KEY)||"{}")); }catch(e){ S=Object.assign({},DEFAULT); }
function save(){ try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){} refreshHUD(); }
const $=id=>document.getElementById(id);
const P=id=>PARTS.find(p=>p.id===id);
function toast(msg){ const t=$("toast"); t.textContent=msg; t.style.display="block"; clearTimeout(t._h); t._h=setTimeout(()=>t.style.display="none",2400); }
function speak(txt){ if("speechSynthesis" in window){ speechSynthesis.cancel(); const u=new SpeechSynthesisUtterance(txt); u.lang="en-GB"; u.rate=.95; speechSynthesis.speak(u);} }
function addOnce(list,id){ if(!S[list].includes(id)){ S[list].push(id); return true; } return false; }
function star(n=1){ S.stars+=n; save(); }
function award(id){ if(!S.badges.includes(id)){ S.badges.push(id); save(); const b=BADGES.find(x=>x.id===id); setTimeout(()=>toast("🏅 New badge: "+b.name+"!"),900); } }
function checkBadges(){
  if(S.learned.length>=1)award("first");
  if(S.layersSeen.length>=LAYERS.length)award("layers");
  if(S.learned.length>=9)award("half");
  if(S.learned.length>=PARTS.length)award("all");
  if(S.practised.length>=10)award("quiz10");
  if(S.taught.length>=5)award("teach5");
  if(S.diary.length>=1)award("mission1");
  if(S.streak>=3)award("streak3");
  if(S.streak>=7)award("streak7");
  if(S.diary.length>=5)award("reflect5");
  if(S.tried.length>=5)award("tryit5");
  if(PARTS.every(p=>S.taught.includes(p.id)))award("master");
}
const pad=n=>String(n).padStart(2,"0");
function dayStr(d=new Date()){ return d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate()); }
function dayNum(d=new Date()){ return Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5); }
function buddy(){ let b=BUDDY[0]; BUDDY.forEach(x=>{ if(S.stars>=x.stars)b=x; }); return b; }
function liveStreak(){ // streak only counts if mission was done today or yesterday
  if(!S.lastMission) return 0;
  const gap=dayNum()-dayNum(new Date(S.lastMission+"T12:00:00"));
  return gap<=1?S.streak:0;
}
function refreshHUD(){
  $("stars").textContent=S.stars; $("streak").textContent=liveStreak();
  const b=buddy(); $("buddyFace").textContent=b.face; $("buddyFace").title=b.title;
}

// ---------- TABS ----------
function showZone(z){
  document.querySelectorAll("#tabs button").forEach(b=>b.classList.toggle("active",b.dataset.zone===z));
  document.querySelectorAll(".zone").forEach(s=>s.classList.toggle("active",s.id===z));
  if(z==="mission")renderMission();
  if(z==="album")renderAlbum();
  if(z==="diary")renderDiary();
  if(z==="badges")renderBadges();
  window.scrollTo({top:0,behavior:"smooth"});
}
document.querySelectorAll("#tabs button").forEach(b=>b.onclick=()=>showZone(b.dataset.zone));

// ---------- DRAW SPINE & RIBS ----------
(function(){
  const NS="http://www.w3.org/2000/svg"; let sp="",rb="";
  for(let y=116;y<=300;y+=11) sp+=`<rect x="144" y="${y}" width="12" height="9" rx="3"/>`;
  for(let i=0;i<6;i++){ const y=148+i*17;
    rb+=`<path d="M146 ${y} C112 ${y-8} 100 ${y+14} 108 ${y+26}" fill="none" stroke-width="6" stroke="#ece4cf"/>`;
    rb+=`<path d="M154 ${y} C188 ${y-8} 200 ${y+14} 192 ${y+26}" fill="none" stroke-width="6" stroke="#ece4cf"/>`; }
  rb+=`<rect x="140" y="140" width="20" height="90" rx="6" fill="transparent" stroke="none"/>`;
  $("spineG").innerHTML=sp; $("ribsG").innerHTML=rb;
})();

// ---------- 1. MY AMAZING BODY ----------
let currentLayer="skin";
$("layerBtns").innerHTML=LAYERS.map(l=>`<button class="lbtn" data-l="${l.id}">${l.emoji} ${l.name}</button>`).join("");
document.querySelectorAll(".lbtn").forEach(b=>b.onclick=()=>setLayer(b.dataset.l));
function setLayer(id){
  currentLayer=id;
  document.querySelectorAll(".lbtn").forEach(b=>b.classList.toggle("active",b.dataset.l===id));
  document.querySelectorAll(".layer").forEach(g=>g.classList.toggle("show",g.dataset.layer===id));
  $("bodySvg").classList.toggle("faded",id!=="skin");
  if(addOnce("layersSeen",id)){ save(); checkBadges(); }
  renderChips();
}
function renderChips(){
  const c=$("chips"); if(!c)return;
  c.innerHTML=PARTS.filter(p=>p.layer===currentLayer).map(p=>`<button class="chip" data-p="${p.id}">${p.emoji} ${p.name}${S.learned.includes(p.id)?" ✔":""}</button>`).join("");
  c.querySelectorAll(".chip").forEach(b=>b.onclick=()=>openPart(b.dataset.p));
}
document.querySelectorAll(".part").forEach(el=>el.addEventListener("click",e=>{ e.stopPropagation(); openPart(el.dataset.part); }));

function masteryHTML(id){
  return `<div class="mastery"><span class="${S.learned.includes(id)?"done":""}">⭐ Learn</span><span class="${S.practised.includes(id)?"done":""}">⭐ Practise</span><span class="${S.taught.includes(id)?"done":""}">⭐ Teach</span></div>`;
}
function partBody(p){
  return `<div class="box does"><b>🔎 What it does</b><br>${p.does}</div>
          <div class="box wow"><b>🤩 Wow!</b><br>${p.wow}</div>
          <div class="box try"><b>🧪 Try it</b><br>${p.tryit}<div class="tryArea"></div></div>`;
}
function openPart(id){
  const p=P(id); if(!p)return;
  if(p.layer!==currentLayer) setLayer(p.layer);
  document.querySelectorAll(".part").forEach(el=>el.classList.toggle("sel",el.dataset.part===id));
  if(addOnce("learned",id)){ star(); toast("⭐ New card collected: "+p.name+"!"); checkBadges(); }
  const card=$("partCard");
  card.innerHTML=`<h2>${p.emoji} ${p.name}</h2>${masteryHTML(id)}${partBody(p)}
    <div><button class="go alt" id="readBtn">🔊 Read to me</button>
    <button class="go" id="pracBtn">✅ Practise</button>
    <button class="go warm" id="teachBtn" ${S.practised.includes(id)?"":"disabled"}>🧑‍🏫 I taught it!</button></div>
    <div id="pracArea"></div><div id="chips" class="chips"></div>`;
  renderChips(); setupTry(card.querySelector(".tryArea"),p);
  $("readBtn").onclick=()=>speak(`${p.name}. ${p.does} ${p.wow}`);
  $("pracBtn").onclick=()=>runQuiz($("pracArea"),p,score=>{
    if(score===p.quiz.length && addOnce("practised",id)){ star(2); toast("⭐⭐ Perfect practice!"); checkBadges(); }
    openPart(id);
  });
  $("teachBtn").onclick=()=>{
    $("pracArea").innerHTML=`<div class="box wow"><b>🧑‍🏫 Teach challenge</b><br>${p.teach}<br><br><button class="go warm" id="taughtYes">I did it! 🎉</button></div>`;
    $("taughtYes").onclick=()=>{ if(addOnce("taught",id)){ star(); toast("⭐ Amazing teaching!"); checkBadges(); } openPart(id); };
  };
  if(window.innerWidth<800) card.scrollIntoView({behavior:"smooth"});
}

// ---------- TRY-IT (with optional timer) ----------
function setupTry(area,p,onDone){
  const done=()=>{ if(addOnce("tried",p.id)){ star(); toast("⭐ Great experimenting!"); checkBadges(); } onDone&&onDone(); };
  if(!p.timer){ area.innerHTML=`<button class="go">I tried it! 👍</button>`; area.querySelector("button").onclick=()=>{ area.innerHTML="✅ Brilliant!"; done(); }; return; }
  const t=p.timer;
  area.innerHTML=`<div class="timer-box"><button class="go">⏱️ Start ${t.label} (${t.secs} sec)</button></div>`;
  area.querySelector("button").onclick=()=>{
    let left=t.secs;
    area.innerHTML=`<div class="timer">${left}</div><div>Go!</div>`;
    const iv=setInterval(()=>{
      left--; area.querySelector(".timer").textContent=left;
      if(left<=0){ clearInterval(iv);
        if(t.ask){
          area.innerHTML=`<div class="timer-box">⏰ Time's up! ${t.ask}<br><input type="number" min="0" inputmode="numeric"> <button class="go">OK</button></div>`;
          area.querySelector("button").onclick=()=>{
            const n=+area.querySelector("input").value||0; const total=n*(t.times||1);
            area.innerHTML=t.times?`❤️ That's about <b>${total} ${t.unit}</b>! Children's hearts usually beat about 70 to 110 times a minute when resting. Try again after jumping!`:`👏 You counted <b>${n}</b>. Well done, scientist!`;
            done();
          };
        } else { area.innerHTML="⏰ Time's up! Brilliant job! 🎉"; done(); }
      }
    },1000);
  };
}

// ---------- QUIZ ----------
function runQuiz(box,p,onDone){
  let i=0,score=0;
  const ask=()=>{
    const q=p.quiz[i];
    box.innerHTML=`<div class="box does"><b>Question ${i+1} of ${p.quiz.length}</b><br>${q.q}<div class="answers">${q.o.map((o,k)=>`<button data-k="${k}">${o}</button>`).join("")}</div></div>`;
    box.querySelectorAll(".answers button").forEach(b=>b.onclick=()=>{
      const ok=+b.dataset.k===q.a; if(ok)score++;
      box.querySelectorAll(".answers button").forEach(x=>{ x.disabled=true; if(+x.dataset.k===q.a)x.classList.add("right"); });
      if(!ok)b.classList.add("wrong");
      toast(ok?"🎉 Correct!":"Nearly! Look at the green one.");
      setTimeout(()=>{ i++; if(i<p.quiz.length)ask(); else onDone(score); },1300);
    });
  };
  ask();
}

// ---------- 2. TODAY'S MISSION ----------
const STEPS=["🧘 Focus","📖 Learn","✅ Practise","🧪 Try it","💭 Think","🎉 Done"];
function stepsHTML(n){ return `<div class="steps">${STEPS.map((s,i)=>`<span class="${i<n?"done":i===n?"on":""}">${s}</span>`).join("")}</div>`; }
function todaysPart(){ return PARTS[dayNum()%PARTS.length]; }
function renderMission(){
  const box=$("missionBox"), p=todaysPart();
  if(S.lastMission===dayStr()){
    box.innerHTML=`<h2>🎉 Mission complete for today!</h2><p>You learned about the <b>${p.name}</b> ${p.emoji}</p>
      <p style="font-size:2rem">🔥 ${liveStreak()} day streak</p><p>Come back tomorrow for a brand new body part. Little and often is how champions learn!</p>
      <button class="go alt" onclick="showZone('album')">🃏 See my cards</button>`;
    return;
  }
  box.innerHTML=`${stepsHTML(-1)}<h2>🎯 Today's Mission</h2><div style="font-size:4rem">${p.emoji}</div>
    <p>Today you're going to discover the <b>${p.name}</b>!</p><p>It only takes about 5 minutes.</p>
    <button class="go" id="mStart">Let's go! ▶</button>`;
  $("mStart").onclick=()=>focusStep(p);
}
function focusStep(p){
  const box=$("missionBox"); let cycles=0;
  box.innerHTML=`${stepsHTML(0)}<h2>🧘 Focus time</h2><p>Sit still. Breathe in as the circle grows, and out as it shrinks.</p>
    <div class="breath" id="ball">Ready</div><p id="bText">3 slow breaths</p><button class="go" id="fNext" style="visibility:hidden">I'm ready to learn ▶</button>`;
  const ball=$("ball");
  const cycle=()=>{
    if(cycles>=3){ ball.textContent="😌"; $("bText").textContent="Calm and focused!"; $("fNext").style.visibility="visible"; return; }
    ball.classList.add("in"); ball.textContent="In"; $("bText").textContent="Breathe in... "+(cycles+1)+" of 3";
    setTimeout(()=>{ ball.classList.remove("in"); ball.textContent="Out"; $("bText").textContent="...and breathe out";
      setTimeout(()=>{ cycles++; cycle(); },4000); },4000);
  };
  setTimeout(cycle,500);
  $("fNext").onclick=()=>learnStep(p);
}
function learnStep(p){
  const box=$("missionBox");
  if(addOnce("learned",p.id)){ star(); checkBadges(); }
  box.innerHTML=`${stepsHTML(1)}<h2>${p.emoji} The ${p.name}</h2><div style="text-align:left">${partBody(p).replace(/<div class="tryArea"><\/div>/,"")}</div>
    <button class="go alt" id="mRead">🔊 Read to me</button> <button class="go" id="mNext">I've read it ▶</button>`;
  $("mRead").onclick=()=>speak(`${p.name}. ${p.does} ${p.wow}`);
  $("mNext").onclick=()=>pracStep(p);
}
function pracStep(p){
  const box=$("missionBox");
  box.innerHTML=`${stepsHTML(2)}<h2>✅ Quick practice</h2><div id="mQuiz" style="text-align:left"></div>`;
  runQuiz($("mQuiz"),p,score=>{
    if(score===p.quiz.length && addOnce("practised",p.id)){ star(2); checkBadges(); }
    box.innerHTML=`${stepsHTML(2)}<h2>${score===p.quiz.length?"🌟 Perfect!":"👍 Good effort!"}</h2><p>You got ${score} out of ${p.quiz.length}.</p>
      ${score<p.quiz.length?"<p>That's fine. Mistakes help your brain grow! 🌱</p>":""}<button class="go" id="mNext">Next ▶</button>`;
    $("mNext").onclick=()=>tryStep(p);
  });
}
function tryStep(p){
  const box=$("missionBox");
  box.innerHTML=`${stepsHTML(3)}<h2>🧪 Try it yourself</h2><div class="box try" style="text-align:left">${p.tryit}<div id="mTry"></div></div>
    <button class="go alt" id="mSkip">Skip for now ▶</button>`;
  setupTry($("mTry"),p,()=>{ $("mSkip").textContent="Next ▶"; });
  $("mSkip").onclick=()=>thinkStep(p);
}
function thinkStep(p){
  const box=$("missionBox"); const r={feel:null,next:null};
  box.innerHTML=`${stepsHTML(4)}<h2>💭 Think about it</h2>
    <p><b>1. How did today feel?</b></p><div class="choices" id="cFeel">${REFLECT.feel.map(f=>`<button>${f}</button>`).join("")}</div>
    <p><b>2. One thing I learned is...</b></p><textarea id="tLearn" rows="2" placeholder="Write or ask a grown-up to help you type"></textarea>
    <p><b>3. Next time I will...</b></p><div class="choices" id="cNext">${REFLECT.next.map(f=>`<button>${f}</button>`).join("")}</div>
    <button class="go" id="mFinish" disabled>Finish mission 🎉</button>`;
  const pick=(id,key)=>$(id).querySelectorAll("button").forEach(b=>b.onclick=()=>{
    $(id).querySelectorAll("button").forEach(x=>x.classList.remove("picked")); b.classList.add("picked"); r[key]=b.textContent;
    $("mFinish").disabled=!(r.feel&&r.next);
  });
  pick("cFeel","feel"); pick("cNext","next");
  $("mFinish").onclick=()=>finishMission(p,r,$("tLearn").value.trim());
}
function finishMission(p,r,learnt){
  const today=dayStr();
  const gap=S.lastMission?dayNum()-dayNum(new Date(S.lastMission+"T12:00:00")):99;
  S.streak = gap===1 ? S.streak+1 : 1;
  S.lastMission=today;
  S.diary.unshift({date:today,part:p.id,feel:r.feel,learned:learnt,next:r.next});
  star(3); checkBadges();
  $("missionBox").innerHTML=`${stepsHTML(6)}<div style="font-size:4rem">🎉</div><h2>Mission complete!</h2>
    <p>+3 ⭐ for finishing &nbsp; 🔥 Streak: <b>${S.streak} day${S.streak>1?"s":""}</b></p>
    <p>Your Body Buddy is now: <span style="font-size:2rem">${buddy().face}</span> <b>${buddy().title}</b></p>
    <p>See you tomorrow for a new mission!</p><button class="go alt" onclick="showZone('diary')">📔 See my diary</button>`;
  speak("Mission complete! Well done!");
}

// ---------- 3. CARD ALBUM ----------
function cardStars(id){ return (S.learned.includes(id)?1:0)+(S.practised.includes(id)?1:0)+(S.taught.includes(id)?1:0); }
function renderAlbum(){
  const b=buddy(), nxt=BUDDY.find(x=>x.stars>S.stars);
  const pct=nxt?Math.round((S.stars-b.stars)/(nxt.stars-b.stars)*100):100;
  $("buddyCard").innerHTML=`<div class="face">${b.face}</div><div style="flex:1"><h2 style="margin:0">My Body Buddy: ${b.title}</h2>
    <p>${nxt?`${nxt.stars-S.stars} more ⭐ to become <b>${nxt.title}</b> ${nxt.face}`:"Top level reached! You're a legend!"}</p>
    <div class="bar"><div style="width:${pct}%"></div></div><p>🃏 ${S.learned.length} of ${PARTS.length} cards collected</p></div>`;
  $("albumGrid").innerHTML=PARTS.map(p=>{ const n=cardStars(p.id);
    return `<div class="card acard ${n===0?"locked":""} ${n===3?"gold":""}" data-p="${p.id}"><div class="emoji">${n?p.emoji:"❓"}</div>
      <b>${n?p.name:"???"}</b><div>${"⭐".repeat(n)}${"☆".repeat(3-n)}</div></div>`; }).join("");
  $("albumGrid").querySelectorAll(".acard").forEach(c=>c.onclick=()=>{ showZone("body"); openPart(c.dataset.p); });
}

// ---------- 4. DIARY ----------
function renderDiary(){
  $("diaryList").innerHTML=S.diary.length?S.diary.map(d=>{ const p=P(d.part)||{emoji:"",name:d.part};
    return `<div class="card entry"><div class="date">📅 ${new Date(d.date+"T12:00:00").toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long"})}</div>
      <h3>${p.emoji} ${p.name}</h3><p>Feeling: ${d.feel}</p>${d.learned?`<p>💡 I learned: <i>${d.learned.replace(/</g,"&lt;")}</i></p>`:""}<p>➡️ Next time: ${d.next}</p></div>`; }).join("")
    :`<div class="card">No entries yet. Finish today's mission to write your first one! <button class="go" onclick="showZone('mission')">🎯 Go to mission</button></div>`;
}

// ---------- 5. BADGES ----------
function renderBadges(){
  $("badgeList").innerHTML=BADGES.map(b=>`<span class="badge ${S.badges.includes(b.id)?"got":""}" title="${b.need}">${b.name}<br><small>${b.need}</small></span>`).join("");
}

// ---------- START ----------
setLayer("skin");
refreshHUD();
