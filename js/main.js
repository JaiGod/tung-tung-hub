/* Core: storage, routing, particles, hero, facts, lore, achievements, easter eggs. */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  TT.$ = $; TT.$$ = $$;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- storage (fails soft) ---------- */
  TT.load = (k, d) => { try { const v = localStorage.getItem("tt_" + k); return v === null ? d : JSON.parse(v); } catch { return d; } };
  TT.save = (k, v) => { try { localStorage.setItem("tt_" + k, JSON.stringify(v)); } catch {} };
  TT.fmt = n => n >= 1e6 ? (n / 1e6).toFixed(2) + "M" : n >= 1e4 ? (n / 1e3).toFixed(1) + "K" : Math.floor(n).toLocaleString();

  /* ---------- toast ---------- */
  let toastTimer;
  TT.toast = msg => {
    const t = $("#toast"); t.textContent = msg; t.classList.add("show");
    clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("show"), 2600);
  };

  /* ---------- achievements ---------- */
  TT.unlocked = TT.load("ach", {});
  TT.unlock = id => {
    if (TT.unlocked[id]) return;
    TT.unlocked[id] = Date.now(); TT.save("ach", TT.unlocked);
    const a = TT.achievements.find(x => x.id === id);
    if (a) { TT.toast("🏆 Achievement: " + a.name); TT.sfx.triple(); }
    if (TT.renderTrophies) TT.renderTrophies();
  };

  /* ---------- routing with transitions ---------- */
  const views = $$(".view");
  function show(name) {
    const target = $("#view-" + name) || $("#view-home");
    views.forEach(v => {
      if (v === target) { v.hidden = false; requestAnimationFrame(() => v.classList.add("in")); }
      else { v.classList.remove("in"); v.hidden = true; }
    });
    $$(".nav a").forEach(a => a.setAttribute("aria-current", a.getAttribute("href") === "#" + target.dataset.view ? "page" : "false"));
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  }
  window.addEventListener("hashchange", () => show(location.hash.slice(1)));
  show(location.hash.slice(1) || "home");

  /* ---------- particles: drifting embers + wood chips ---------- */
  const cv = $("#particles"), cx = cv.getContext("2d");
  let W, H, parts = [];
  function size() { W = cv.width = innerWidth; H = cv.height = innerHeight; }
  size(); addEventListener("resize", size);
  const mk = (burst, x, y) => ({
    x: burst ? x : Math.random() * W, y: burst ? y : H + 10,
    vx: (Math.random() - 0.5) * (burst ? 6 : 0.4), vy: burst ? -Math.random() * 6 - 1 : -Math.random() * 0.6 - 0.2,
    r: Math.random() * (burst ? 4 : 2.2) + 0.6, life: burst ? 60 : 9999,
    hue: 25 + Math.random() * 25, chip: burst && Math.random() < 0.5, rot: Math.random() * 6
  });
  for (let i = 0; i < 70; i++) { const p = mk(); p.y = Math.random() * H; parts.push(p); }
  TT.burst = (x, y, n = 26) => { if (!reduced) for (let i = 0; i < n; i++) parts.push(mk(true, x, y)); };
  (function loop() {
    cx.clearRect(0, 0, W, H);
    parts = parts.filter(p => p.life-- > 0 && p.y > -20);
    while (parts.length < 70) parts.push(mk());
    for (const p of parts) {
      p.x += p.vx; p.y += p.vy; if (p.life < 100) p.vy += 0.15; p.rot += 0.1;
      cx.save(); cx.translate(p.x, p.y); cx.rotate(p.rot);
      if (p.chip) { cx.fillStyle = "#8a5a2b"; cx.fillRect(-p.r, -p.r / 3, p.r * 2, p.r / 1.5); }
      else { cx.fillStyle = `hsla(${p.hue},95%,60%,${p.life < 60 ? p.life / 60 : 0.55})`; cx.beginPath(); cx.arc(0, 0, p.r, 0, 7); cx.fill(); }
      cx.restore();
    }
    if (!reduced) requestAnimationFrame(loop);
  })();

  /* ---------- countdown to next 3:00 AM ---------- */
  function tick() {
    const n = new Date(), t = new Date(n); t.setHours(3, 0, 0, 0); if (t <= n) t.setDate(t.getDate() + 1);
    const s = Math.floor((t - n) / 1000), p = x => String(x).padStart(2, "0");
    $("#countdown").textContent = `${p(Math.floor(s / 3600))}:${p(Math.floor(s / 60) % 60)}:${p(s % 60)}`;
  }
  tick(); setInterval(tick, 1000);

  /* ---------- big knock ---------- */
  let knocks = TT.load("knocks", 0);
  $("#globalKnocks").textContent = TT.fmt(knocks);
  $("#bigKnock").addEventListener("click", e => {
    TT.playSignature();
    knocks += 3; TT.save("knocks", knocks); $("#globalKnocks").textContent = TT.fmt(knocks);
    $("#knockQuip").textContent = TT.knockQuips[Math.floor(Math.random() * TT.knockQuips.length)];
    const r = e.currentTarget.getBoundingClientRect(); TT.burst(r.left + r.width / 2, r.top + r.height / 2, 40);
    $$(".tung").forEach((el, i) => setTimeout(() => { el.classList.remove("hit"); void el.offsetWidth; el.classList.add("hit"); }, i * 160));
    e.currentTarget.classList.remove("pulse"); void e.currentTarget.offsetWidth; e.currentTarget.classList.add("pulse");
    TT.unlock("first"); document.body.classList.add("woke"); setTimeout(() => document.body.classList.remove("woke"), 2500);
  });
  // Each word in the title is its own drum.
  $$(".tung").forEach(el => el.addEventListener("click", () => { TT.sfx.tung(); el.classList.remove("hit"); void el.offsetWidth; el.classList.add("hit"); }));

  /* ---------- spotlight image ---------- */
  const img = $("#spotImg"), empty = $("#spotEmpty");
  img.addEventListener("load", () => { img.hidden = false; empty.hidden = true; });
  if (img.complete && img.naturalWidth) { img.hidden = false; empty.hidden = true; }
  $("#spotUpload").addEventListener("change", e => {
    const f = e.target.files[0]; if (!f) return;
    img.src = URL.createObjectURL(f);
  });

  /* ---------- facts ---------- */
  const seen = new Set(TT.load("factsSeen", []));
  const fc = () => $("#factCount").textContent = `${seen.size} / ${TT.facts.length} facts seen`;
  fc();
  let lastFact = -1;
  $("#factBtn").addEventListener("click", () => {
    let i; do { i = Math.floor(Math.random() * TT.facts.length); } while (i === lastFact && TT.facts.length > 1);
    lastFact = i;
    const q = $("#factText"); q.classList.remove("flip"); void q.offsetWidth; q.classList.add("flip");
    q.textContent = TT.facts[i]; TT.sfx.tiny();
    seen.add(i); TT.save("factsSeen", [...seen]); fc();
    if (seen.size === TT.facts.length) TT.unlock("facts");
  });

  /* ---------- trending ---------- */
  const max = TT.trending[0][1];
  $("#trendList").innerHTML = TT.trending.map(([t, n]) =>
    `<li><span>${t}</span><span class="bar" style="--w:${(n / max) * 100}%"></span><b>${TT.fmt(n)}</b></li>`).join("");

  /* ---------- lore timeline ---------- */
  const tl = $("#timeline"), det = $("#loreDetail");
  tl.innerHTML = TT.timeline.map((b, i) =>
    `<button role="listitem" class="beat ${b.real ? "real" : "fake"}" data-i="${i}" style="--i:${i}">
       <span class="beat-dot"></span><span class="beat-tag">${b.tag}</span><span class="beat-title">${b.title}</span>
     </button>`).join("");
  function openBeat(i) {
    const b = TT.timeline[i];
    $$(".beat", tl).forEach(x => x.classList.toggle("on", +x.dataset.i === i));
    det.innerHTML = `<p class="stamp ${b.real ? "real" : "fake"}">${b.real ? "Verified history" : "Certified fake lore"}</p><h3>${b.title}</h3><p>${b.text}</p>`;
  }
  tl.addEventListener("click", e => { const b = e.target.closest(".beat"); if (b) { openBeat(+b.dataset.i); TT.sfx.tung(); } });
  openBeat(0);

  /* ---------- easter eggs ---------- */
  function egg(text) {
    $("#eggText").textContent = text; $("#egg").hidden = false; TT.sfx.full(); TT.unlock("egg");
    TT.burst(innerWidth / 2, innerHeight / 2, 120);
  }
  $("#eggClose").addEventListener("click", () => $("#egg").hidden = true);
  let typed = "";
  const kon = ["ArrowUp","ArrowUp","ArrowDown","ArrowDown","ArrowLeft","ArrowRight","ArrowLeft","ArrowRight","b","a"]; let ki = 0;
  addEventListener("keydown", e => {
    if (e.target.matches("input, textarea")) return;
    typed = (typed + e.key.toLowerCase()).slice(-5);
    if (typed === "sahur") egg("SAHUR!!! You summoned him by typing his name. He is now outside your window. He brought snacks.");
    ki = e.key === kon[ki] ? ki + 1 : (e.key === kon[0] ? 1 : 0);
    if (ki === kon.length) { ki = 0; document.body.classList.toggle("party"); TT.toast("Party mode toggled. The whole street is dancing."); TT.unlock("egg"); }
  });
  let logoClicks = 0, logoTimer;
  $("#logo").addEventListener("click", () => {
    location.hash = "home"; logoClicks++; TT.sfx.tiny();
    clearTimeout(logoTimer); logoTimer = setTimeout(() => logoClicks = 0, 1500);
    if (logoClicks === 7) { logoClicks = 0; egg("Seven knocks on the logo. That's two over the legal limit. Tung Tung is proud of you."); }
  });
  // At 3 AM local time, the site wakes up on its own.
  const h = new Date().getHours();
  if (h === 3) setTimeout(() => TT.toast("It's 3 AM. You know who's coming."), 1500);
})();
