/* Wooden-drum sound effects made with Web Audio (effects only, no music). */
(function () {
  let ctx;
  function ac() {
    if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === "suspended") ctx.resume();
    return ctx;
  }

  // One hollow wood knock: pitched body + short filtered noise click.
  function knock(t, { f = 380, drop = 0.45, len = 0.22, vol = 0.8, q = 8 } = {}) {
    const a = ac();
    const o = a.createOscillator();
    const g = a.createGain();
    o.type = "triangle";
    o.frequency.setValueAtTime(f, t);
    o.frequency.exponentialRampToValueAtTime(f * drop, t + len);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0001, t + len);
    o.connect(g).connect(a.destination);
    o.start(t); o.stop(t + len + 0.02);

    const n = a.createBufferSource();
    const buf = a.createBuffer(1, a.sampleRate * 0.04, a.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length);
    n.buffer = buf;
    const bp = a.createBiquadFilter();
    bp.type = "bandpass"; bp.frequency.value = f * 4; bp.Q.value = q;
    const ng = a.createGain(); ng.gain.value = vol * 0.6;
    n.connect(bp).connect(ng).connect(a.destination);
    n.start(t);
  }

  // A shouted-ish "SAHUR!" stand-in: a swooping vowel-like tone.
  function shout(t, vol = 0.35) {
    const a = ac();
    const o = a.createOscillator(), f = a.createBiquadFilter(), g = a.createGain();
    o.type = "sawtooth";
    o.frequency.setValueAtTime(180, t);
    o.frequency.linearRampToValueAtTime(260, t + 0.15);
    o.frequency.linearRampToValueAtTime(150, t + 0.55);
    f.type = "bandpass"; f.frequency.setValueAtTime(700, t); f.frequency.linearRampToValueAtTime(1100, t + 0.5); f.Q.value = 3;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.03);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.6);
    o.connect(f).connect(g).connect(a.destination);
    o.start(t); o.stop(t + 0.65);
  }

  const now = () => ac().currentTime + 0.01;

  TT.sfx = {
    tung: () => knock(now()),
    triple: () => { const t = now(); [0, 0.22, 0.44].forEach(d => knock(t + d)); },
    full: () => {
      const t = now();
      for (let i = 0; i < 9; i++) knock(t + i * 0.16, { f: 380 + (i % 3) * 20, vol: 0.7 });
      shout(t + 9 * 0.16 + 0.05);
    },
    sahur: () => shout(now()),
    deep: () => knock(now(), { f: 140, drop: 0.6, len: 0.5, vol: 0.9 }),
    tiny: () => knock(now(), { f: 900, drop: 0.5, len: 0.08, vol: 0.6 }),
    door: () => { const t = now(); [0, 0.14].forEach(d => knock(t + d, { f: 220, drop: 0.7, len: 0.12, q: 2 })); },
    roll: () => { const t = now(); for (let i = 0; i < 16; i++) knock(t + i * 0.045, { f: 300 + i * 8, len: 0.06, vol: 0.25 + i * 0.03 }); },
    bonk: () => { const t = now(); knock(t, { f: 620, drop: 0.25, len: 0.35, vol: 0.9 }); },
    knock
  };

  // Real voice clip if the owner drops one in; otherwise the synthesized version.
  const clip = new Audio("assets/audio/tung.mp3");
  let clipOk = false;
  clip.addEventListener("canplaythrough", () => { clipOk = true; }, { once: true });
  clip.preload = "auto";
  TT.playSignature = () => {
    if (clipOk) { clip.currentTime = 0; clip.play().catch(() => TT.sfx.full()); }
    else TT.sfx.full();
  };
})();
