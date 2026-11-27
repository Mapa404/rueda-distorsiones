// ---------- modelo plano ----------
const nodes = {}; let uid = 0;
const roots = [];
WHEEL.forEach(([key, items]) => {
  const c = CORES[key];
  const core = {id:"n"+(uid++), level:0, key, name:c.name, def:c.def, core:key, children:[]};
  nodes[core.id] = core; roots.push(core);
  items.forEach(([name, def, ej, preg, alt]) => {
    const d = {id:"n"+(uid++), level:1, name, def, ej, preg, alt, ctl:CTL.includes(name), core:key, parent:core.id, children:[]};
    nodes[d.id] = d; core.children.push(d);
  });
});
const path = id => { const p=[]; let n=nodes[id]; while(n){p.unshift(n); n=nodes[n.parent];} return p; };
const LEVEL = T.levels;
const CLOSE_LABEL = T.close || (document.documentElement.lang.startsWith("en") ? "Close and go back to start" : "Cerrar y volver al inicio");

// ---------- sonido (mismos tonos que la rueda cromática) ----------
const store = { get(k,d){ try{ const v = localStorage.getItem(k); return v===null ? d : JSON.parse(v); }catch(_){ return d; } }, set(k,v){ try{ localStorage.setItem(k, JSON.stringify(v)); }catch(_){} } };
let soundOn = store.get("rd-sound", true), actx = null;
function audio(){ if(!actx){ try{ actx = new (window.AudioContext || window.webkitAudioContext)(); }catch(_){ actx = null; } } return actx; }
function tone(f1, f2, dur, vol = .08, type = "sine"){
  if(!soundOn) return;
  const a = audio(); if(!a) return;
  try{
    if(a.state === "suspended") a.resume();
    const t = a.currentTime, o = a.createOscillator(), g = a.createGain();
    o.type = type;
    o.frequency.setValueAtTime(f1, t);
    o.frequency.exponentialRampToValueAtTime(f2, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(a.destination);
    o.start(t); o.stop(t + dur + 0.03);
  }catch(_){}
}
const plop = () => tone(720 + Math.random()*120, 170, .15, .13);
const tick = () => tone(1900, 1300, .03, .025, "triangle");
const whoosh = () => tone(300, 900, .35, .04, "sine");
const soundBtn = document.getElementById("soundBtn");
function syncSound(){ soundBtn.setAttribute("aria-pressed", String(soundOn)); }
soundBtn.addEventListener("click", () => { soundOn = !soundOn; store.set("rd-sound", soundOn); syncSound(); tick(); });
syncSound();

// ---------- rueda SVG ----------
const NS = "http://www.w3.org/2000/svg";
const HUB = 88;
const R = [[HUB,285],[285,496]];
const FONT = [24,23];
const MAXC = [10,11];
const svg = document.getElementById("wheel");
const pt = (r,a) => [r*Math.sin(a*Math.PI/180), -r*Math.cos(a*Math.PI/180)];
function arc(r1,r2,a1,a2){
  const [x1,y1]=pt(r2,a1),[x2,y2]=pt(r2,a2),[x3,y3]=pt(r1,a2),[x4,y4]=pt(r1,a1);
  const L = (a2-a1)>180?1:0;
  return `M${x1} ${y1}A${r2} ${r2} 0 ${L} 1 ${x2} ${y2}L${x3} ${y3}A${r1} ${r1} 0 ${L} 0 ${x4} ${y4}Z`;
}
const segEls = {};
const rotG = document.createElementNS(NS,"g"); svg.appendChild(rotG);
let theta = 0; const texts = [];
// los textos visibles van en una capa decorativa aparte: cada botón se nombra solo con aria-label
const labelsG = document.createElementNS(NS,"g"); labelsG.setAttribute("aria-hidden","true");
function placeText(t){
  const eff = ((t._mid+theta)%360+360)%360, abs = eff<180 ? eff-90 : eff+90;
  t.setAttribute("transform", `translate(${t._x} ${t._y}) rotate(${abs-theta})`);
  if(t._hyR) t._hyR.forEach(r => r.setAttribute("transform", t.getAttribute("transform")));
}
function setTheta(v){ theta = ((v%360)+360)%360; rotG.setAttribute("transform", `rotate(${theta})`); texts.forEach(placeText); }
// corta palabras largas con guion (para que la letra no tenga que achicarse)
const HYPH = {"PERSONALIZACIÓN":"PERSONALI-|ZACIÓN","GENERALIZACIÓN":"GENERALI-|ZACIÓN","INTERPRETACIÓN":"INTERPRE-|TACIÓN",
  "CATASTROFISMO":"CATASTRO-|FISMO","AMPLIFICACIÓN":"AMPLIFI-|CACIÓN","RAZONAMIENTO":"RAZONA-|MIENTO","EXPECTATIVAS":"EXPECTA-|TIVAS",
  "ETIQUETACIÓN":"ETIQUE-|TACIÓN","MAXIMIZACIÓN":"MAXIMI-|ZACIÓN","MINIMIZACIÓN":"MINIMI-|ZACIÓN","ABSTRACCIÓN":"ABSTRAC-|CIÓN",
  "ADIVINACIÓN":"ADIVI-|NACIÓN","PENSAMIENTO":"PENSA-|MIENTO",
  "PERSONALIZATION":"PERSONAL-|IZATION","OVERGENERALIZATION":"OVERGENER-|ALIZATION","INTERPRETATION":"INTERPRE-|TATION",
  "CATASTROPHIZING":"CATASTRO-|PHIZING","MAGNIFICATION":"MAGNIFI-|CATION","MAGNIFYING":"MAGNIFY-|ING","MINIMIZATION":"MINIMI-|ZATION",
  "EXPECTATIONS":"EXPECTA-|TIONS","DISTORTIONS":"DISTOR-|TIONS","ABSTRACTION":"ABSTRAC-|TION","SELECTIVE":"SELEC-|TIVE",
  "EMOTIONAL":"EMOTION-|AL","REASONING":"REASON-|ING","ALL-OR-NOTHING":"ALL-OR-|NOTHING","GENERALIZATION":"GENERALI-|ZATION"};
const SH = "\u00AD";
function splitLabel(txt, max){
  const words = [];
  // SH marca un corte de palabra (guion dibujado); un "-" que ya estaba en la palabra queda como texto
  txt.split(" ").forEach(w => {
    if(w.length > max && HYPH[w]){
      const [a,b] = HYPH[w].split("|");
      words.push(w[a.length-1]==="-" ? a : a.slice(0,-1)+SH, b);
    } else words.push(w);
  });
  const lines = [];
  words.forEach(w => {
    const last = lines[lines.length-1];
    if(last !== undefined && !last.endsWith(SH) && !last.endsWith("-") && (last+" "+w).length <= max) lines[lines.length-1] = last+" "+w;
    else lines.push(w);
  });
  return lines;
}
// achica la letra si una palabra no entra en el anillo
function fitTexts(){
  texts.forEach(t => {
    t.setAttribute("font-size", t._fs);
    let w = 0; try{ w = t.getBBox().width; }catch(_){}
    const hyW = t.querySelector("[data-hy]") ? t._fs*0.45 : 0;
    if(w + hyW > t._avail) t.setAttribute("font-size", (t._fs * t._avail / (w + hyW)).toFixed(2));
    drawHyphens(t);
  });
}
// dibuja los guiones de corte como una rayita (no es texto, no se lee)
function drawHyphens(t){
  const g = t.parentNode;
  g.querySelectorAll(".hy").forEach(r => r.remove());
  t._hyR = [];
  t.querySelectorAll("[data-hy]").forEach(sp => {
    let end; try{ end = sp.getEndPositionOfChar(sp.getNumberOfChars()-1); }catch(_){ return; }
    const fs = parseFloat(t.getAttribute("font-size"));
    const r = document.createElementNS(NS,"rect");
    r.setAttribute("class","hy"); r.setAttribute("aria-hidden","true");
    r.setAttribute("x", (end.x + fs*0.06).toFixed(2)); r.setAttribute("y", (end.y - fs*0.045).toFixed(2));
    r.setAttribute("width", (fs*0.3).toFixed(2)); r.setAttribute("height", (fs*0.09).toFixed(2));
    r.setAttribute("transform", t.getAttribute("transform"));
    r.style.fill = "var(--ink)"; r.style.pointerEvents = "none";
    g.appendChild(r); t._hyR.push(r);
  });
}
function addSeg(n, a1, a2){
  const [r1,r2] = R[n.level];
  const g = document.createElementNS(NS,"g");
  g.setAttribute("class","seg"); g.setAttribute("tabindex","0"); g.setAttribute("role","button");
  g.setAttribute("aria-label", `${n.name}, ${LEVEL[n.level].toLowerCase()}${n.level? T.inside+nodes[n.parent].name : ""}`);
  const p = document.createElementNS(NS,"path");
  p.setAttribute("d", arc(r1,r2,a1,a2)); p.setAttribute("fill", CORES[n.core].color);
  g.appendChild(p);
  const mid = (a1+a2)/2, rm = (r1+r2)/2, [x,y] = pt(rm,mid);
  const t = document.createElementNS(NS,"text");
  t._x = x; t._y = y; t._mid = mid; texts.push(t); placeText(t);
  t.setAttribute("text-anchor","middle"); t.setAttribute("dominant-baseline","central");
  t.setAttribute("font-size", FONT[n.level]);
  if(n.level===0){ t.setAttribute("font-family","Fraunces, Georgia, serif"); t.style.fontFamily="var(--serif)"; t.style.letterSpacing=".03em"; }
  const lines = (n.level===0 && CORES[n.core].wl) ? CORES[n.core].wl.map(l => l.endsWith("-") ? l.slice(0,-1)+SH : l) : splitLabel(n.name.toUpperCase(), MAXC[n.level]);
  lines.forEach((ln,i) => {
    const sp = document.createElementNS(NS,"tspan");
    sp.setAttribute("x","0");
    sp.setAttribute("dy", i ? "1.15em" : `${-(lines.length-1)*0.575}em`);
    if(ln.endsWith(SH)){
      // el guion se dibuja aparte (ver drawHyphens): así el nombre de la palabra queda entero
      sp.textContent = ln.slice(0,-1); sp.dataset.hy = "1";
    } else sp.textContent = ln + (i < lines.length-1 && !ln.endsWith("-") ? " " : "");
    t.appendChild(sp);
  });
  t._avail = r2 - r1 - 24; t._fs = FONT[n.level];
  const lab = document.createElementNS(NS,"g"); lab.setAttribute("class","lab");
  lab.appendChild(t); labelsG.appendChild(lab); g._lab = lab;
  g.addEventListener("click", () => { if(dragged) return; select(n.id); });
  g.addEventListener("keydown", e => { if(e.key==="Enter"||e.key===" "){ e.preventDefault(); select(n.id); }});
  rotG.appendChild(g); segEls[n.id] = g;
}
const total = roots.reduce((k,c) => k + c.children.length, 0);
function syncLabels(){ Object.values(segEls).forEach(g => g._lab.setAttribute("class", "lab" + (g.classList.contains("on") ? " on" : ""))); }
const STEP = 360/total;
let a = -roots[0].children.length*STEP/2;
roots.forEach(core => {
  const c0 = a;
  core.children.forEach(d => { addSeg(d, a, a+STEP); a += STEP; });
  addSeg(core, c0, a);
});
rotG.appendChild(labelsG);
// centro
const hub = document.createElementNS(NS,"g");
hub.setAttribute("class","hub"); hub.setAttribute("tabindex","0"); hub.setAttribute("role","button");
hub.setAttribute("aria-label",`${T.hub1} ${T.hub2} ${T.home}`);
hub.innerHTML = `<circle r="${HUB}"/><text text-anchor="middle" y="-5">${T.hub1} </text><text text-anchor="middle" y="24">${T.hub2}</text>`;
hub.addEventListener("click", () => select(null));
hub.addEventListener("keydown", e => { if(e.key==="Enter"||e.key===" "){ e.preventDefault(); select(null); }});
svg.appendChild(hub);
fitTexts();
if(document.fonts && document.fonts.ready) document.fonts.ready.then(fitTexts);

// ---------- zoom ----------
let zs = 1, zc = [0,0], dragged = false;
const ZMAX = 3.5;
function applyVB(){
  const half = 500/zs;
  zc = zc.map(v => Math.max(-500+half, Math.min(500-half, v)));
  svg.setAttribute("viewBox", `${zc[0]-half} ${zc[1]-half} ${2*half} ${2*half}`);
  svg.classList.toggle("zoomed", zs>1);
  document.getElementById("zout").disabled = zs<=1;
  document.getElementById("zin").disabled = zs>=ZMAX;
}
function zoomTo(s, center){ zs = Math.max(1, Math.min(ZMAX, s)); if(center) zc = center; if(zs===1) zc=[0,0]; applyVB(); }
document.getElementById("zin").addEventListener("click", () => { zoomTo(zs*1.5); tick(); });
document.getElementById("zout").addEventListener("click", () => { zoomTo(zs/1.5); tick(); });
document.getElementById("zreset").addEventListener("click", () => { zoomTo(1); rotateTo(0); whoosh(); });
const reduced = () => matchMedia("(prefers-reduced-motion:reduce)").matches;
let rotAnim = null;
function rotateTo(end){
  cancelAnimationFrame(rotAnim);
  const start = theta; let d = ((end-start)%360+540)%360-180;
  if(reduced() || !d){ setTheta(start+d); return; }
  const t0 = performance.now(), dur = 320;
  const step = now => { const k = Math.min(1,(now-t0)/dur), e = 1-Math.pow(1-k,3); setTheta(start+d*e); if(k<1) rotAnim = requestAnimationFrame(step); };
  rotAnim = requestAnimationFrame(step);
}
document.getElementById("rleft").addEventListener("click", () => { rotateTo(theta-30); tick(); });
document.getElementById("rright").addEventListener("click", () => { rotateTo(theta+30); tick(); });
const mainEl = document.querySelector("main"), zbig = document.getElementById("zbig"), zclose = document.getElementById("zclose");
function setBig(on){
  mainEl.classList.toggle("big", on);
  zbig.setAttribute("aria-pressed", String(on));
  if(on){ svg.scrollIntoView({behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth", block:"start"}); zclose.focus({preventScroll:true}); }
  else { zoomTo(1); zbig.focus({preventScroll:true}); }
}
zbig.addEventListener("click", () => { setBig(!mainEl.classList.contains("big")); tick(); });
zclose.addEventListener("click", () => { setBig(false); whoosh(); });
document.addEventListener("keydown", e => {
  if(e.key!=="Escape" || document.activeElement===q || e.target.closest(".results")) return;
  if(mainEl.classList.contains("big")) setBig(false);
  else if(current){ select(null, {focus:false}); document.getElementById("reset").focus({preventScroll:true}); }
});
let drag = null;
const angleAt = e => { const r = svg.getBoundingClientRect(); return Math.atan2(e.clientX-(r.left+r.width/2), -(e.clientY-(r.top+r.height/2)))*180/Math.PI; };
svg.addEventListener("pointerdown", e => {
  dragged = false;
  if(zs<=1){ if(e.pointerType==="touch" || e.button!==0) return; drag = {mode:"rot", x:e.clientX, y:e.clientY, a:angleAt(e), t:theta, ti:Math.floor(theta/15), id:e.pointerId}; return; }
  drag = {mode:"pan", x:e.clientX, y:e.clientY, c:[...zc], id:e.pointerId};
});
svg.addEventListener("pointermove", e => {
  if(!drag) return;
  const k = (1000/zs) / svg.getBoundingClientRect().width;
  const dx = e.clientX-drag.x, dy = e.clientY-drag.y;
  if(!dragged && Math.hypot(dx,dy) > 6){ dragged = true; svg.classList.add("dragging"); try{ svg.setPointerCapture(drag.id); }catch(_){} }
  if(dragged){
    if(drag.mode==="rot"){ cancelAnimationFrame(rotAnim); setTheta(drag.t + (angleAt(e)-drag.a)); const ti = Math.floor(theta/15); if(ti!==drag.ti){ drag.ti = ti; tick(); } }
    else { zc = [drag.c[0]-dx*k, drag.c[1]-dy*k]; applyVB(); }
  }
});
const endDrag = () => { drag = null; svg.classList.remove("dragging"); setTimeout(() => dragged = false, 0); };
svg.addEventListener("pointerup", endDrag); svg.addEventListener("pointercancel", endDrag);
svg.addEventListener("wheel", e => {
  if(!(e.ctrlKey || e.metaKey)) return;
  e.preventDefault();
  const r = svg.getBoundingClientRect(), half = 500/zs;
  const px = zc[0]-half + (e.clientX-r.left)/r.width*2*half, py = zc[1]-half + (e.clientY-r.top)/r.height*2*half;
  const ns = Math.max(1, Math.min(ZMAX, zs * (e.deltaY<0 ? 1.15 : 1/1.15)));
  const nh = 500/ns;
  zs = ns; zc = [px - (e.clientX-r.left)/r.width*2*nh + nh, py - (e.clientY-r.top)/r.height*2*nh + nh];
  if(zs===1) zc=[0,0]; applyVB();
}, {passive:false});
applyVB();
// centrar el segmento elegido si la rueda está ampliada
function focusSeg(id){
  if(zs<=1) return;
  const b = segEls[id].getBBox(), bx = b.x+b.width/2, by = b.y+b.height/2, r = theta*Math.PI/180;
  zoomTo(zs, [bx*Math.cos(r)-by*Math.sin(r), bx*Math.sin(r)+by*Math.cos(r)]);
}

// ---------- panel ----------
const panel = document.getElementById("panel");
const esc = s => s.replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const chip = n => `<li><button class="chip" type="button" data-go="${n.id}" style="background:${CORES[n.core].color}">${esc(n.name)}</button></li>`;

function renderIntro(){
  panel.innerHTML = `
    <p class="level">${T.start}</p>
    <h2 tabindex="-1" id="ptitle">${T.introTitle}</h2>
    <p class="def">${T.introDef}</p>
    <ol class="steps">
      ${T.steps.map(s=>`<li><span>${s}</span></li>`).join("")}
    </ol>
    <ul class="cores" aria-label="${T.cores}">${roots.map(chip).join("")}</ul>`;
}

function renderNode(n){
  const p = path(n.id), core = CORES[n.core];
  let h = `<button type="button" class="pclose" data-go="" aria-label="${CLOSE_LABEL}" title="${CLOSE_LABEL}"><span aria-hidden="true">✕</span></button>
    <ol class="crumbs" aria-label="${T.crumbs}">
      <li><button type="button" data-go="">${T.crumbHome}</button></li>
      ${p.map((x,i)=> i<p.length-1 ? `<li><button type="button" data-go="${x.id}">${esc(x.name)}</button></li>` : `<li aria-current="true">${esc(x.name)}</li>`).join("")}
    </ol>
    <p class="level"><span class="dot" style="background:${core.color}"></span>${LEVEL[n.level]}${n.level?`${T.family}${esc(core.name)}`:""}</p>
    <h2 tabindex="-1" id="ptitle">${esc(n.name)}</h2>
    <p class="def">${esc(n.def)}</p>`;
  if(n.level===0){
    h += `<h3>${T.narrow}</h3><ul class="chips">${n.children.map(chip).join("")}</ul>`;
    h += `<h3>${T.why}</h3><p>${esc(core.funcion)}</p>`;
  } else {
    h += `<h3>${T.sounds}</h3><blockquote class="quote" style="border-color:${core.color}">«${esc(n.ej)}»</blockquote>`;
    h += `<h3>${T.question}</h3><div class="tip"><strong>${T.ask}</strong>${esc(n.preg)}</div>`;
    h += `<h3>${T.alt}</h3><blockquote class="quote alt">«${esc(n.alt)}»</blockquote>`;
  }
  h += `<h3>${T.todo}</h3><ul>${core.hacer.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`;
  if(n.level===1){
    h += `<div class="tip" style="margin-top:16px"><strong>${T.stopHead}</strong>${T.stopText} <button type="button" class="ctl-link" data-jump="stop">${T.stopLink}</button></div>`;
  }
  if(n.ctl){
    h += `<div class="tip" style="margin-top:16px"><strong>${T.ctlHead}</strong>${T.ctlText} <button type="button" class="ctl-link" data-jump="control">${T.ctlLink}</button></div>`;
  }
  if(n.level===1){
    const sibs = nodes[n.parent].children.filter(x=>x.id!==n.id);
    h += `<h3>${T.near}</h3><ul class="chips">${sibs.map(chip).join("")}${chip(nodes[n.parent])}</ul>`;
  }
  h += `<p class="care" style="margin-top:24px">${esc(T.care)}</p>`;
  panel.innerHTML = h;
}

let current = null;
function select(id, {focus=true}={}){
  if(id) plop(); else if(current) whoosh();
  current = id;
  Object.values(segEls).forEach(g => { g.classList.remove("on","sel"); g.removeAttribute("aria-current"); });
  const pstatus = document.getElementById("pstatus");
  if(!id){ svg.classList.remove("has-sel"); syncLabels(); renderIntro(); pstatus.textContent = T.introTitle; return; }
  const n = nodes[id];
  svg.classList.add("has-sel");
  // camino + descendientes visibles
  path(id).forEach(x => segEls[x.id].classList.add("on"));
  const mark = x => { segEls[x.id].classList.add("on"); x.children.forEach(mark); };
  mark(n);
  segEls[id].classList.add("sel"); segEls[id].setAttribute("aria-current","true");
  syncLabels();
  focusSeg(id);
  renderNode(n);
  pstatus.textContent = `${n.name}. ${LEVEL[n.level]}. ${n.def}`;
  if(focus && window.matchMedia("(max-width:900px)").matches){
    panel.scrollIntoView({behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth", block:"start"});
  }
}
panel.addEventListener("click", e => {
  const jump = e.target.closest("[data-jump]");
  if(jump){
    const c = document.getElementById(jump.dataset.jump);
    c.scrollIntoView({behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth", block:"start"});
    c.querySelector("h2").setAttribute("tabindex","-1"); c.querySelector("h2").focus({preventScroll:true});
    return;
  }
  const b = e.target.closest("[data-go]"); if(!b) return;
  select(b.dataset.go || null);
  const t = document.getElementById("ptitle"); if(t) t.focus({preventScroll:true});
});
document.getElementById("reset").addEventListener("click", () => select(null));

// ---------- búsqueda ----------
const q = document.getElementById("q"), res = document.getElementById("res");
const norm = s => s.normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase();
const qstatus = document.getElementById("qstatus");
let qTimer;
q.addEventListener("input", () => {
  const v = norm(q.value.trim());
  clearTimeout(qTimer);
  if(!v){ res.hidden = true; qstatus.textContent = ""; return; }
  const all = Object.values(nodes);
  const byName = all.filter(n => norm(n.name).includes(v));
  const byText = all.filter(n => !byName.includes(n) && n.level===1 && norm(`${n.ej} ${n.def}`).includes(v));
  const hits = byName.concat(byText).slice(0,10);
  res.innerHTML = hits.length
    ? hits.map(n => `<li><button type="button" data-id="${n.id}">${esc(n.name)} <small>${LEVEL[n.level]} · ${CORES[n.core].name}</small></button></li>`).join("")
    : `<li style="padding:8px 12px;font-size:14px;color:var(--ink-2)">${T.none}</li>`;
  res.hidden = false;
  qTimer = setTimeout(() => { qstatus.textContent = hits.length ? `${hits.length} ${hits.length===1 ? T.result1 : T.resultN}` : T.none; }, 500);
});
res.addEventListener("click", e => {
  const b = e.target.closest("[data-id]"); if(!b) return;
  select(b.dataset.id); q.value = ""; res.hidden = true; qstatus.textContent = "";
  document.getElementById("ptitle").focus({preventScroll:true});
});
q.addEventListener("keydown", e => {
  if(e.key==="Escape"){ res.hidden = true; qstatus.textContent = ""; }
  if(e.key==="ArrowDown"){ const f = res.querySelector("button"); if(f){ e.preventDefault(); f.focus(); } }
});
res.addEventListener("keydown", e => {
  const items = [...res.querySelectorAll("button")], i = items.indexOf(document.activeElement);
  if(e.key==="ArrowDown" && i<items.length-1){ e.preventDefault(); items[i+1].focus(); }
  if(e.key==="ArrowUp"){ e.preventDefault(); (i>0 ? items[i-1] : q).focus(); }
  if(e.key==="Escape"){ res.hidden = true; q.focus(); }
});
document.addEventListener("click", e => { if(!e.target.closest(".search")) res.hidden = true; });

// ---------- lista ----------
document.getElementById("families").innerHTML = roots.map(c => `
  <details class="fam">
    <summary><span class="dot" style="background:${CORES[c.core].color};width:16px;height:16px"></span>${esc(c.name)} <small style="font-family:var(--sans);font-size:14px;color:var(--ink-2)">${c.children.length}${T.count}</small></summary>
    <div class="grid">
      ${c.children.map(d => `<div>
        <h3><button class="linkish" type="button" data-go="${d.id}">${esc(d.name)}</button></h3>
        <p>${esc(d.def)}</p>
      </div>`).join("")}
    </div>
  </details>`).join("");
document.getElementById("families").addEventListener("click", e => {
  const b = e.target.closest("[data-go]"); if(!b) return;
  select(b.dataset.go, {focus:false});
  panel.scrollIntoView({behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth", block:"start"});
  document.getElementById("ptitle").focus({preventScroll:true});
});

document.getElementById("help-static").innerHTML = HELP_HTML;
renderIntro();
