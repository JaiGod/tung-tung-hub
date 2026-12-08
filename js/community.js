/* Community: meme voting, hall of fame, video submissions, fan art wall (all local). */
(function () {
  const { $ } = TT;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  let memes = TT.load("memes", TT.topMemes);
  const voted = new Set(TT.load("voted", []));
  function renderMemes() {
    memes.sort((a, b) => b.votes - a.votes);
    $("#memeBoard").innerHTML = memes.map((m, i) =>
      `<li class="${i < 3 ? "top" + (i + 1) : ""}"><span class="rank">#${i + 1}</span><p>${esc(m.text)}</p>
       <button class="vote ${voted.has(m.id) ? "on" : ""}" data-id="${m.id}" aria-label="Knock to vote, ${m.votes} votes">
       <span>TUNG</span><b>${m.votes}</b></button></li>`).join("");
    const champ = memes[0];
    $("#hof").innerHTML = [[`"${champ.text}"`, `Reigning #1 meme with ${champ.votes} knocks.`], ...TT.hallOfFame]
      .map(([n, d]) => `<li><b>${esc(n)}</b><small>${esc(d)}</small></li>`).join("");
  }
  $("#memeBoard").addEventListener("click", e => {
    const b = e.target.closest(".vote"); if (!b) return;
    const m = memes.find(x => x.id === b.dataset.id);
    if (voted.has(m.id)) { voted.delete(m.id); m.votes--; } else { voted.add(m.id); m.votes++; TT.sfx.triple(); }
    TT.save("memes", memes); TT.save("voted", [...voted]); renderMemes();
  });
  TT.addMeme = text => { memes.push({ id: "u" + Date.now(), text, votes: 1 }); TT.save("memes", memes); renderMemes(); };
  renderMemes();

  /* videos (link only, opens in new tab) */
  let vids = TT.load("vids", []);
  const renderVids = () => $("#vidList").innerHTML = vids.length ? vids.map(v =>
    `<li><a href="${esc(v.url)}" target="_blank" rel="noopener noreferrer">▶ ${esc(v.title)}</a><small>${new URL(v.url).hostname}</small></li>`).join("")
    : "<li class='muted small'>No clips yet. Be the first to post your 3 AM chaos.</li>";
  $("#vidForm").addEventListener("submit", e => {
    e.preventDefault();
    const url = $("#vidUrl").value.trim(); if (!/^https:\/\//.test(url)) return TT.toast("Links need to start with https://");
    vids.unshift({ title: $("#vidTitle").value.trim(), url }); vids = vids.slice(0, 12); TT.save("vids", vids);
    e.target.reset(); renderVids(); TT.toast("Clip submitted to the village square.");
  });
  renderVids();

  /* fan art wall — images shrunk to fit browser storage */
  let art = TT.load("art", []);
  function renderArt() {
    $("#artWall").innerHTML = art.length ? art.map((src, i) =>
      `<figure style="--r:${(i % 5 - 2) * 2}deg"><img src="${src}" alt="Fan art ${i + 1}"><button class="x" data-i="${i}" aria-label="Remove art ${i + 1}">×</button></figure>`).join("")
      : "<p class='muted'>The wall is empty. Pin the first masterpiece.</p>";
  }
  $("#artUpload").addEventListener("change", e => {
    const f = e.target.files[0]; if (!f) return;
    const im = new Image();
    im.onload = () => {
      const s = Math.min(1, 360 / Math.max(im.width, im.height)), c = document.createElement("canvas");
      c.width = im.width * s; c.height = im.height * s; c.getContext("2d").drawImage(im, 0, 0, c.width, c.height);
      art.unshift(c.toDataURL("image/jpeg", 0.8)); art = art.slice(0, 12); TT.save("art", art); renderArt(); TT.sfx.door();
    };
    im.src = URL.createObjectURL(f); e.target.value = "";
  });
  $("#artWall").addEventListener("click", e => {
    const b = e.target.closest(".x"); if (!b) return; art.splice(+b.dataset.i, 1); TT.save("art", art); renderArt();
  });
  renderArt();
})();
