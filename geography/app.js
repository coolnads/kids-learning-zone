// ---------- SAVED PROGRESS ----------
const S = JSON.parse(localStorage.getItem("geoExplorer") || '{"stars":0,"visited":[],"correct":0,"oceans":[],"land":[],"badges":[]}');
const save = () => { localStorage.setItem("geoExplorer", JSON.stringify(S)); refreshHUD(); };
const $ = id => document.getElementById(id);
function toast(msg){ const t=$("toast"); t.textContent=msg; t.style.display="block"; setTimeout(()=>t.style.display="none",2200); }
function speak(txt){ if("speechSynthesis" in window){ speechSynthesis.cancel(); const u=new SpeechSynthesisUtterance(txt); u.lang="en-GB"; u.rate=0.95; speechSynthesis.speak(u);} }
function star(n=1){ S.stars+=n; save(); }
function award(id){ if(!S.badges.includes(id)){ S.badges.push(id); const b=BADGES.find(x=>x.id===id); toast("New badge: "+b.name+"!"); save(); } }
function checkBadges(){
  const v=S.visited.length;
  if(v>=5)award("explorer5"); if(v>=25)award("explorer25"); if(v>=100)award("explorer100");
  if(S.correct>=10)award("quiz10"); if(S.correct>=50)award("quiz50");
  if(S.oceans.length>=OCEANS.length)award("oceans");
  if(S.land.length>=LANDSCAPES.length)award("land");
}
function refreshHUD(){
  $("stars").textContent=S.stars; $("stamps").textContent=S.visited.length;
  $("badges").innerHTML=BADGES.map(b=>`<span class="badge ${S.badges.includes(b.id)?"got":""}" title="${b.need}">${b.name}</span>`).join("");
  $("passport").innerHTML=S.visited.length?S.visited.map(c=>`<span class="stamp">${c}</span>`).join(""):"No stamps yet. Go explore the map!";
}

// ---------- TABS ----------
document.querySelectorAll("#tabs button").forEach(btn=>btn.onclick=()=>{
  document.querySelectorAll("#tabs button").forEach(b=>b.classList.remove("active"));
  document.querySelectorAll(".zone").forEach(z=>z.classList.remove("active"));
  btn.classList.add("active"); $(btn.dataset.zone).classList.add("active");
  if(btn.dataset.zone==="map") setTimeout(()=>map.invalidateSize(),100);
  if(btn.dataset.zone==="quests") newQuest();
});

// ---------- COUNTRY DATA (live) ----------
let COUNTRIES=[]; const byCode={};
const fmt=n=>n.toLocaleString("en-GB");
fetch("https://restcountries.com/v3.1/all?fields=name,capital,flags,population,region,subregion,languages,currencies,cca3,area")
 .then(r=>r.json()).then(data=>{
   COUNTRIES=data.filter(c=>c.capital&&c.capital.length);
   COUNTRIES.forEach(c=>byCode[c.cca3]=c);
   loadMap();
 }).catch(()=>toast("Couldn't load countries. Check the internet!"));

function countryCard(c){
  const langs=c.languages?Object.values(c.languages).join(", "):"-";
  const cur=c.currencies?Object.values(c.currencies).map(x=>x.name).join(", "):"-";
  const big=c.population>100e6?"That's more than 100 million people!":c.population<1e6?"That's fewer people than live in many big cities!":"";
  $("countryCard").innerHTML=`
   <img class="flag" src="${c.flags.png}" alt="Flag of ${c.name.common}">
   <h2>${c.name.common}</h2>
   <p>🏛️ <b>Capital:</b> ${c.capital[0]}</p>
   <p>🌎 <b>Region:</b> ${c.subregion||c.region}</p>
   <p>👨‍👩‍👧 <b>People:</b> ${fmt(c.population)}</p>
   <p>📏 <b>Size:</b> ${fmt(Math.round(c.area))} km²</p>
   <p>🗣️ <b>Languages:</b> ${langs}</p>
   <p>💰 <b>Money:</b> ${cur}</p>
   ${big?`<div class="fact">💡 ${big}</div>`:""}
   <button class="go" onclick="speak('${c.name.common.replace(/'/g,"")}. The capital is ${c.capital[0].replace(/'/g,"")}.')">🔊 Read to me</button>`;
  if(!S.visited.includes(c.name.common)){ S.visited.push(c.name.common); star(); toast("🛂 Passport stamp: "+c.name.common); checkBadges(); }
}

// ---------- 1. WORLD MAP ----------
const map=L.map("worldmap",{worldCopyJump:true}).setView([20,0],2);
L.tileLayer("https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png",{attribution:"© OpenStreetMap, © CARTO",maxZoom:8}).addTo(map);
let geoLayer;
const COLORS={Africa:"#fdcb6e",Americas:"#55efc4",Asia:"#ff7675",Europe:"#74b9ff",Oceania:"#a29bfe",Antarctic:"#dfe6e9"};
function loadMap(){
  fetch("https://raw.githubusercontent.com/johan/world.geo.json/master/countries.geo.json").then(r=>r.json()).then(geo=>{
    geoLayer=L.geoJSON(geo,{
      style:f=>{const c=byCode[f.id];return{color:"#fff",weight:1,fillOpacity:.7,fillColor:c?COLORS[c.region]||"#ccc":"#ccc"};},
      onEachFeature:(f,layer)=>{
        layer.on("click",()=>{const c=byCode[f.id]; if(c){countryCard(c); map.fitBounds(layer.getBounds(),{maxZoom:5});}});
        layer.on("mouseover",()=>layer.setStyle({fillOpacity:1,weight:2}));
        layer.on("mouseout",()=>layer.setStyle({fillOpacity:.7,weight:1}));
        layer.bindTooltip(f.properties.name,{sticky:true});
      }}).addTo(map);
  });
}
$("continent").onchange=e=>{
  if(!geoLayer)return; const v=e.target.value;
  geoLayer.eachLayer(l=>{const c=byCode[l.feature.id]; l.setStyle({fillOpacity:(v==="all"||(c&&c.region===v))?.7:.08});});
};
$("search").onkeydown=e=>{
  if(e.key!=="Enter")return; const q=e.target.value.trim().toLowerCase();
  const c=COUNTRIES.find(x=>x.name.common.toLowerCase()===q)||COUNTRIES.find(x=>x.name.common.toLowerCase().startsWith(q));
  if(!c)return toast("Hmm, can't find that one!"); countryCard(c);
  geoLayer&&geoLayer.eachLayer(l=>{if(l.feature.id===c.cca3)map.fitBounds(l.getBounds(),{maxZoom:5});});
};

// ---------- 2. QUIZ ----------
const shuffle=a=>a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]);
function pool(level){
  if(level==="easy")return COUNTRIES.filter(c=>EASY.includes(c.name.common));
  if(level==="medium")return COUNTRIES.filter(c=>c.population>5e6);
  return COUNTRIES;
}
function askQuestion(box,mode,level,onDone){
  const p=pool(level); const opts=shuffle(p).slice(0,4); const ans=opts[0]; const choices=shuffle(opts);
  let q,label;
  if(mode==="flag"){q=`<img class="flag" src="${ans.flags.png}"><p>Which country has this flag?</p>`;label=c=>c.name.common;}
  else if(mode==="capital"){q=`<h2>${ans.name.common}</h2><p>What is the capital city?</p>`;label=c=>c.capital[0];}
  else{q=`<h2>${ans.capital[0]}</h2><p>This is the capital of which country?</p>`;label=c=>c.name.common;}
  box.innerHTML=q+`<div class="answers">${choices.map((c,i)=>`<button data-i="${i}">${label(c)}</button>`).join("")}</div>`;
  box.querySelectorAll(".answers button").forEach(b=>b.onclick=()=>{
    const pick=choices[b.dataset.i]; const ok=pick===ans;
    b.classList.add(ok?"right":"wrong");
    if(!ok)box.querySelectorAll(".answers button").forEach(x=>{if(choices[x.dataset.i]===ans)x.classList.add("right");});
    if(ok){S.correct++;star();toast("⭐ Brilliant!");checkBadges();}else toast("Nearly! It was "+label(ans));
    box.querySelectorAll(".answers button").forEach(x=>x.disabled=true);
    setTimeout(()=>onDone(ok),1400);
  });
}
$("startQuiz").onclick=()=>{
  if(!COUNTRIES.length)return toast("Still loading countries...");
  const loop=()=>askQuestion($("quizBox"),$("quizMode").value,$("quizLevel").value,loop); loop();
};

// ---------- 3. OCEANS ----------
$("oceanCards").innerHTML=OCEANS.map((o,i)=>`<div class="card" data-i="${i}"><div class="emoji">${o.emoji}</div><h3>${o.name}</h3><p class="more">Tap to discover</p></div>`).join("");
$("oceanCards").querySelectorAll(".card").forEach(card=>card.onclick=()=>{
  const o=OCEANS[card.dataset.i];
  card.querySelector(".more").innerHTML=`📏 ${o.size}<br>⬇️ ${o.deepest}<div class="fact">💡 ${o.fact}</div>`;
  if(!S.oceans.includes(o.name)){S.oceans.push(o.name);star();checkBadges();}
});
function showDepth(){
  const d=+$("depth").value; const z=[...DEPTHS].reverse().find(x=>d>=x.d);
  $("depthInfo").innerHTML=`<h3>${fmt(d)} m down: ${z.zone}</h3><p>${z.life}</p>`;
  document.querySelector(".dive").style.background=`linear-gradient(hsl(205,80%,${60-d/250}%),hsl(220,80%,${30-d/500}%))`;
  if(d>=10900)award("diver");
}
$("depth").oninput=showDepth; showDepth();

// ---------- 4. LANDSCAPES ----------
$("landCards").innerHTML=LANDSCAPES.map((l,i)=>`<div class="card" data-i="${i}"><div class="emoji">${l.emoji}</div><h3>${l.name}</h3><p class="more">Tap to discover</p></div>`).join("");
$("landCards").querySelectorAll(".card").forEach(card=>card.onclick=()=>{
  const l=LANDSCAPES[card.dataset.i];
  card.querySelector(".more").innerHTML=`🏆 <b>Record:</b> ${l.record}<div class="fact">🔬 ${l.how}</div>`;
  speak(l.name+". "+l.how);
  if(!S.land.includes(l.name)){S.land.push(l.name);star();checkBadges();}
});

// ---------- 5. HOW EARTH WAS MADE ----------
function showTime(){
  const t=TIMELINE[$("timeline").value];
  $("timeInfo").innerHTML=`<div class="emoji">${t.emoji}</div><h3>${t.title} <small>(${t.when})</small></h3><p>${t.text}</p>`;
  if(+$("timeline").value===TIMELINE.length-1)award("time");
}
$("timeline").max=TIMELINE.length-1; $("timeline").oninput=showTime; showTime();
$("layers").innerHTML=LAYERS.map((l,i)=>`<div class="layer" style="background:${l.color};margin-left:${i*20}px" data-i="${i}"><b>${l.name}</b><span class="li"></span></div>`).join("");
$("layers").querySelectorAll(".layer").forEach(el=>el.onclick=()=>{el.querySelector(".li").textContent=": "+LAYERS[el.dataset.i].info;});

// ---------- 6. GEO QUESTS ----------
function newQuest(){
  const box=$("questBox");
  box.innerHTML=`<h2>🏅 Geo Quest</h2><p>10 mixed questions: flags, capitals and more. Score 8 or more for the Quest Hero badge!</p><button class="go" id="goQuest">Begin quest ▶</button>`;
  $("goQuest").onclick=()=>{
    if(!COUNTRIES.length)return toast("Still loading countries...");
    let n=0,score=0; const modes=["flag","capital","reverse"];
    const next=ok=>{
      if(ok)score++;
      if(n===10){box.innerHTML=`<h2>Quest complete!</h2><p>You scored ${score} out of 10</p><button class="go" onclick="newQuest()">Play again</button>`; if(score>=8)award("quest"); star(score); return;}
      n++; askQuestion(box,modes[n%3],n<5?"easy":"medium",next);
    };
    next(false);
  };
}

refreshHUD();
