/* Games: clicker, wake-up rush, adventure, scoreboards, achievements. */
(function () {
  const { $, $$ } = TT;

  /* tabs */
  $$("[data-tab]").forEach(b => b.addEventListener("click", () => {
    $$("[data-tab]").forEach(x => { x.setAttribute("aria-selected", x === b); x.classList.toggle("solid", x === b); });
    $$("[data-panel]").forEach(p => p.hidden = p.dataset.panel !== b.dataset.tab);
    if (b.dataset.tab === "trophies") { renderBoards(); TT.renderTrophies(); }
  }));

  /* scoreboards */
  const boards = TT.load("boards", { clicker: [], rush: [] });
  function addScore(board, score) {
    const name = (prompt("Name for the scoreboard?", TT.load("name", "Sleepy Villager")) || "Anonymous").slice(0, 20);
    TT.save("name", name);
    boards[board].push({ name, score, at: Date.now() });
    boards[board].sort((a, b) => b.score - a.score); boards[board] = boards[board].slice(0, 5);
    TT.save("boards", boards); renderBoards();
  }
  function renderBoards() {
    const t = { clicker: "Clicker · most knocks", rush: "Wake-Up Rush · best score" };
    $("#boards").innerHTML = Object.keys(t).map(k => `<h4>${t[k]}</h4><ol class="board">${
      boards[k].length ? boards[k].map(s => `<li><span>${s.name.replace(/</g, "&lt;")}</span><b>${TT.fmt(s.score)}</b></li>`).join("") : "<li class='muted'>No scores yet. Go knock something.</li>"}</ol>`).join("");
  }
  TT.renderTrophies = () => {
    $("#trophyList").innerHTML = TT.achievements.map(a =>
      `<li class="${TT.unlocked[a.id] ? "got" : ""}"><b>${TT.unlocked[a.id] ? "🏆" : "🔒"} ${a.name}</b><small>${a.desc}</small></li>`).join("");
  };
  renderBoards(); TT.renderTrophies();

  /* ---------- clicker ---------- */
  const st = Object.assign({ n: 0, total: 0, up: { stick: 0, patrol: 0, mega: 0 } }, TT.load("clicker", {}));
  const ups = {
    stick: { name: "Thicker Stick", desc: "+1 knock per tap", base: 15 },
    patrol: { name: "Night Patrol", desc: "+2 knocks per second", base: 60 },
    mega: { name: "Mosque Speaker", desc: "×2 everything", base: 500 }
  };
  const cost = k => Math.floor(ups[k].base * Math.pow(k === "mega" ? 4 : 1.55, st.up[k]));
  const mult = () => Math.pow(2, st.up.mega);
  const perTap = () => (1 + st.up.stick) * mult();
  const perSec = () => st.up.patrol * 2 * mult();
  function render() {
    $("#ckCount").textContent = TT.fmt(st.n);
    $("#ckRate").textContent = `${TT.fmt(perSec())} per second · ${TT.fmt(perTap())} per tap`;
    $("#ckHouses").textContent = `Houses woken: ${TT.fmt(Math.floor(st.total / 30))}`;
    $("#ckShop").innerHTML = Object.entries(ups).map(([k, u]) =>
      `<button class="buy" data-k="${k}" ${st.n < cost(k) ? "disabled" : ""}><b>${u.name} <em>Lv ${st.up[k]}</em></b><small>${u.desc}</small><span>${TT.fmt(cost(k))}</span></button>`).join("");
  }
  function gain(x) {
    st.n += x; st.total += x;
    if (st.total >= 100) TT.unlock("k100"); if (st.total >= 10000) TT.unlock("k10k");
  }
  $("#ckDoor").addEventListener("click", e => {
    gain(perTap()); TT.sfx.door(); render();
    const d = e.currentTarget; d.classList.remove("shake"); void d.offsetWidth; d.classList.add("shake");
    const f = document.createElement("span"); f.className = "float"; f.textContent = "+" + TT.fmt(perTap());
    f.style.left = (e.offsetX || 80) + "px"; f.style.top = (e.offsetY || 80) + "px"; d.appendChild(f); setTimeout(() => f.remove(), 800);
  });
  $("#ckShop").addEventListener("click", e => {
    const b = e.target.closest(".buy"); if (!b) return; const k = b.dataset.k;
    if (st.n >= cost(k)) { st.n -= cost(k); st.up[k]++; TT.sfx.bonk(); render(); }
  });
  $("#ckSave").addEventListener("click", () => addScore("clicker", Math.floor(st.total)));
  setInterval(() => { if (perSec()) { gain(perSec() / 10); render(); } }, 100);
  setInterval(() => TT.save("clicker", st), 3000);
  render();

  /* ---------- wake-up rush (timing game) ---------- */
  let rs = null;
  const bar = $("#rsBar"), mk = $("#rsMarker"), zone = $("#rsZone");
  function newZone() { rs.zw = Math.max(10, 22 - rs.score / 3); rs.zx = 5 + Math.random() * (90 - rs.zw); zone.style.left = rs.zx + "%"; zone.style.width = rs.zw + "%"; }
  function startRush() {
    rs = { score: 0, combo: 1, t: 30, x: 0, dir: 1, speed: 0.9, end: performance.now() + 30000 };
    newZone(); $("#rsMsg").textContent = "Knock knock knock!"; frame();
  }
  function frame() {
    if (!rs) return;
    const left = Math.max(0, (rs.end - performance.now()) / 1000);
    rs.x += rs.dir * rs.speed; if (rs.x > 100 || rs.x < 0) { rs.dir *= -1; rs.x = Math.max(0, Math.min(100, rs.x)); }
    mk.style.left = rs.x + "%"; $("#rsTime").textContent = Math.ceil(left);
    if (left <= 0) return endRush();
    requestAnimationFrame(frame);
  }
  function knockRush() {
    if (!rs) return;
    const c = rs.zx + rs.zw / 2;
    if (rs.x >= rs.zx && rs.x <= rs.zx + rs.zw) {
      const perfect = Math.abs(rs.x - c) < rs.zw / 6;
      rs.score += (perfect ? 3 : 1) * rs.combo; rs.combo = Math.min(5, rs.combo + 1); rs.speed += 0.08;
      $("#rsMsg").textContent = perfect ? "PERFECT! Whole house awake!" : "Good knock. Someone groaned."; TT.sfx.triple(); newZone();
      bar.classList.remove("good"); void bar.offsetWidth; bar.classList.add("good");
    } else {
      rs.combo = 1; $("#rsMsg").textContent = "You knocked on a wall. The wall is unimpressed."; TT.sfx.bonk();
      bar.classList.remove("bad"); void bar.offsetWidth; bar.classList.add("bad");
    }
    $("#rsScore").textContent = rs.score; $("#rsCombo").textContent = "x" + rs.combo;
  }
  function endRush() {
    const s = rs.score; rs = null;
    $("#rsMsg").textContent = `Shift over! Score: ${s}. ${s >= 20 ? "The street salutes you." : "Half the street is still asleep."}`;
    if (s >= 20) TT.unlock("rush20");
    if (s > 0) setTimeout(() => addScore("rush", s), 300);
  }
  $("#rsStart").addEventListener("click", startRush);
  $("#rsKnock").addEventListener("click", knockRush);
  addEventListener("keydown", e => {
    if (e.code === "Space" && rs && !$("[data-panel=rush]").hidden) { e.preventDefault(); knockRush(); }
  });

  /* ---------- adventure ---------- */
  const A = TT.adventure, endings = new Set(TT.load("endings", []));
  const total = Object.values(A).filter(n => n.end).length;
  $("#advTotal").textContent = total;
  function go(id) {
    const n = A[id];
    $("#advTag").textContent = n.end ? "ENDING · " + n.end : n.tag;
    const t = $("#advText"); t.classList.remove("flip"); void t.offsetWidth; t.classList.add("flip"); t.textContent = n.text;
    if (n.end) {
      endings.add(id); TT.save("endings", [...endings]); TT.unlock("end1"); if (endings.size === total) TT.unlock("endAll");
      $("#advChoices").innerHTML = `<button class="plank solid" data-go="start">Wake up again (restart)</button>`;
      TT.sfx.full();
    } else {
      $("#advChoices").innerHTML = n.choices.map(([l, to]) => `<button class="plank" data-go="${to}">${l}</button>`).join("");
      TT.sfx.tung();
    }
    $("#advEndings").textContent = endings.size;
  }
  $("#advChoices").addEventListener("click", e => { const b = e.target.closest("[data-go]"); if (b) go(b.dataset.go); });
  $("#advEndings").textContent = endings.size;
  // Show first scene without a sound (no user gesture yet).
  const s = A.start; $("#advTag").textContent = s.tag; $("#advText").textContent = s.text;
  $("#advChoices").innerHTML = s.choices.map(([l, to]) => `<button class="plank" data-go="${to}">${l}</button>`).join("");
})();
