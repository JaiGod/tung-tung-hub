/* Meme Forge + Soundboard. */
(function () {
  const { $, $$ } = TT;

  /* ---------- Meme templates (drawn backgrounds, no character art) ---------- */
  const templates = {
    night: { name: "3 AM Street", draw(c, w, h) {
      const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#120a05"); g.addColorStop(1, "#4a2a12"); c.fillStyle = g; c.fillRect(0, 0, w, h);
      c.fillStyle = "#f6e3b4"; c.beginPath(); c.arc(w * .78, h * .2, 50, 0, 7); c.fill();
      const lg = c.createRadialGradient(w * .2, h * .45, 10, w * .2, h * .45, 260); lg.addColorStop(0, "rgba(255,170,60,.55)"); lg.addColorStop(1, "rgba(255,170,60,0)");
      c.fillStyle = lg; c.fillRect(0, 0, w, h);
      c.fillStyle = "#1b0f07"; c.fillRect(w * .19, h * .42, 10, h * .58);
      for (let i = 0; i < 5; i++) { c.fillStyle = "#24140a"; const x = i * w / 5, hh = 140 + (i % 2) * 60; c.fillRect(x + 8, h - hh, w / 5 - 16, hh); c.fillStyle = i === 2 ? "#ffb347" : "#3a2210"; c.fillRect(x + w / 10 - 14, h - hh + 30, 28, 28); }
    }},
    wood: { name: "Kentongan Grain", draw(c, w, h) {
      c.fillStyle = "#9a5b26"; c.fillRect(0, 0, w, h);
      for (let y = 0; y < h; y += 6) { c.strokeStyle = `rgba(60,30,10,${0.15 + Math.random() * 0.2})`; c.lineWidth = 1 + Math.random() * 2; c.beginPath(); c.moveTo(0, y);
        for (let x = 0; x <= w; x += 40) c.lineTo(x, y + Math.sin(x / 90 + y / 50) * 6); c.stroke(); }
      c.fillStyle = "#2a1608"; c.beginPath(); c.ellipse(w / 2, h / 2, 40, h * .32, 0, 0, 7); c.fill();
    }},
    alarm: { name: "Alarm Panic", draw(c, w, h) {
      c.fillStyle = "#ff8a00"; c.fillRect(0, 0, w, h);
      c.save(); c.translate(w / 2, h / 2);
      for (let i = 0; i < 24; i++) { c.rotate(Math.PI / 12); c.fillStyle = i % 2 ? "#ffb000" : "#ff6a00"; c.beginPath(); c.moveTo(0, 0); c.lineTo(w, -60); c.lineTo(w, 60); c.fill(); }
      c.restore();
      c.fillStyle = "#fff6e0"; c.beginPath(); c.arc(w / 2, h / 2, 120, 0, 7); c.fill(); c.lineWidth = 14; c.strokeStyle = "#2a1608"; c.stroke();
      c.lineCap = "round"; c.beginPath(); c.moveTo(w / 2, h / 2); c.lineTo(w / 2, h / 2 - 80); c.moveTo(w / 2, h / 2); c.lineTo(w / 2 + 55, h / 2); c.stroke();
    }},
    gold: { name: "Hall of Fame", draw(c, w, h) {
      const g = c.createRadialGradient(w / 2, h / 2, 40, w / 2, h / 2, w * .7); g.addColorStop(0, "#ffd56b"); g.addColorStop(1, "#7a4310");
      c.fillStyle = g; c.fillRect(0, 0, w, h);
      c.strokeStyle = "rgba(255,240,200,.5)"; c.lineWidth = 3;
      for (let r = 80; r < w; r += 70) { c.beginPath(); c.arc(w / 2, h / 2, r, 0, 7); c.stroke(); }
    }}
  };
  let current = "night", uploaded = null;
  const cv = $("#memeCanvas"), cx = cv.getContext("2d");

  $("#tplRow").innerHTML = Object.entries(templates).map(([k, t]) =>
    `<button type="button" class="tpl ${k === current ? "on" : ""}" data-k="${k}" aria-pressed="${k === current}">${t.name}</button>`).join("");
  $("#tplRow").addEventListener("click", e => {
    const b = e.target.closest(".tpl"); if (!b) return;
    current = b.dataset.k; uploaded = null;
    $$(".tpl").forEach(x => { x.classList.toggle("on", x === b); x.setAttribute("aria-pressed", x === b); });
    draw();
  });
  $("#memeUpload").addEventListener("change", e => {
    const f = e.target.files[0]; if (!f) return;
    const im = new Image(); im.onload = () => { uploaded = im; $$(".tpl").forEach(x => x.classList.remove("on")); draw(); };
    im.src = URL.createObjectURL(f);
  });

  function wrap(text, maxW) {
    const words = text.split(" "), lines = []; let line = "";
    for (const w of words) { const t = line ? line + " " + w : w; if (cx.measureText(t).width > maxW && line) { lines.push(line); line = w; } else line = t; }
    if (line) lines.push(line); return lines;
  }
  function caption(text, top) {
    const size = +$("#textSize").value;
    cx.font = `${size}px Impact, "Anton", "Arial Black", sans-serif`;
    cx.textAlign = "center"; cx.lineJoin = "round";
    cx.lineWidth = size / 7; cx.strokeStyle = "#000"; cx.fillStyle = "#fff";
    const lines = wrap(text.toUpperCase(), cv.width - 60), lh = size * 1.05;
    lines.forEach((l, i) => {
      const y = top ? 20 + size + i * lh : cv.height - 30 - (lines.length - 1 - i) * lh;
      cx.strokeText(l, cv.width / 2, y); cx.fillText(l, cv.width / 2, y);
    });
  }
  function draw() {
    cx.clearRect(0, 0, cv.width, cv.height);
    if (uploaded) {
      const s = Math.max(cv.width / uploaded.width, cv.height / uploaded.height);
      const w = uploaded.width * s, h = uploaded.height * s;
      cx.drawImage(uploaded, (cv.width - w) / 2, (cv.height - h) / 2, w, h);
    } else templates[current].draw(cx, cv.width, cv.height);
    caption($("#topText").value, true); caption($("#bottomText").value, false);
  }
  ["#topText", "#bottomText", "#textSize"].forEach(s => $(s).addEventListener("input", draw));
  $("#randomCaption").addEventListener("click", () => {
    const [a, b] = TT.captions[Math.floor(Math.random() * TT.captions.length)];
    $("#topText").value = a; $("#bottomText").value = b; draw(); TT.sfx.tiny();
  });
  $("#downloadMeme").addEventListener("click", () => {
    const a = document.createElement("a"); a.download = "tung-tung-meme.png"; a.href = cv.toDataURL("image/png"); a.click();
    TT.unlock("meme"); TT.sfx.triple();
  });
  $("#postMeme").addEventListener("click", () => {
    const text = `${$("#topText").value} / ${$("#bottomText").value}`.trim();
    if (TT.addMeme) TT.addMeme(text);
    TT.toast("Posted to Top Memes. Go vote for yourself, nobody's watching.");
  });
  document.fonts && document.fonts.ready.then(draw); draw();

  /* ---------- Soundboard ---------- */
  const pads = [
    ["tung", "Tung", "single knock"], ["triple", "Tung ×3", "the classic"], ["full", "Full Chant", "9 knocks + SAHUR"],
    ["sahur", "SAHUR!", "the shout"], ["deep", "Big Drum", "bass kentongan"], ["tiny", "Tiny Tung", "pocket edition"],
    ["door", "Door Knock", "delivery energy"], ["roll", "Drum Roll", "suspense"], ["bonk", "Bonk", "bat-assisted"]
  ];
  const played = new Set(TT.load("pads", []));
  $("#pads").innerHTML = pads.map(([k, n, d], i) =>
    `<button class="pad" data-k="${k}" style="--i:${i}"><kbd>${i + 1}</kbd><b>${n}</b><small>${d}</small><span class="wave"></span></button>`).join("");
  function hit(btn) {
    const k = btn.dataset.k; TT.sfx[k]();
    btn.classList.remove("hit"); void btn.offsetWidth; btn.classList.add("hit");
    const r = btn.getBoundingClientRect(); TT.burst(r.left + r.width / 2, r.top + r.height / 2, 14);
    played.add(k); TT.save("pads", [...played]); if (played.size === pads.length) TT.unlock("pads");
  }
  $("#pads").addEventListener("click", e => { const b = e.target.closest(".pad"); if (b) hit(b); });
  addEventListener("keydown", e => {
    if ($("#view-sounds").hidden || e.target.matches("input,textarea")) return;
    const n = parseInt(e.code.replace("Digit", ""), 10);
    if (n >= 1 && n <= 9) {
      const b = $$(".pad")[n - 1]; hit(b);
      if (e.shiftKey) for (let j = 1; j < 4; j++) setTimeout(() => hit(b), j * 90);
    }
  });
})();
