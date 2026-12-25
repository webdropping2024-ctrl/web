/* Portada: una toma sin editar que se va editando, en 3D y con línea de tiempo */
(function () {
  "use strict";
  const $ = q => document.querySelector(q);
  const mon = $("#mon"), scene = $("#scene"), range = $("#edRange"), ph = $("#edPh"), playB = $("#edPlay"), capB = $("#edCap"), vid = $("#heroVid");
  if (!mon) return;
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const L = {}; ["toma", "palabra", "luca", "sub", "card"].forEach(k => { L[k] = $(".ly--" + k); });
  const M = innerWidth < 700 ? .62 : 1;
  const T = 12, END = 7.6, V0 = 7.24; // segundos de la línea, inicio del resultado y punto del vídeo real
  const ROWS = [
    ["Gráficos", [["tarjeta", 5.7, 7.5, "Gráficos"]]],
    ["Texto", [["subtítulo", 1.9, 3.5, "Subtítulos"], ["palabra detrás", 3.6, 5.6, "Texto detrás de ti"]]],
    ["Color", [["corrección de color", 1, END, "Color"]]],
    ["Vídeo", [["tu toma", 0, END, "Así nos lo mandas", 1], ["resultado", END, T, "Así te lo devolvemos"]]],
  ];
  const clips = [];
  const NS = "http://www.w3.org/2000/svg";
  ROWS.forEach(([n, cs]) => {
    const row = document.createElement("div"), lane = document.createElement("div"), lab = document.createElement("span");
    row.className = "row"; lab.textContent = n;
    cs.forEach(([t, a, b, s, raw]) => {
      const c = document.createElement("span"); c.className = "clip" + (raw ? " clip--raw" : ""); c.textContent = t;
      c.style.setProperty("--a", a / T * 100 + "%"); c.style.setProperty("--w", (b - a) / T * 100 + "%");
      lane.append(c); clips.push({ c, a, b, s });
    });
    row.append(lab, lane); $("#edRows").append(row);
  });
  { // onda de sonido
    const row = document.createElement("div"), lane = document.createElement("div"), lab = document.createElement("span"), s = document.createElementNS(NS, "svg"), p = document.createElementNS(NS, "path");
    row.className = "row"; lab.textContent = "Sonido"; s.setAttribute("viewBox", "0 0 400 24"); s.setAttribute("preserveAspectRatio", "none");
    let d = ""; for (let i = 0; i < 200; i++) { const e = Math.abs(Math.sin(i * .21) * Math.sin(i * .047 + 1)) * 9 * (.5 + .5 * Math.abs(Math.sin(i * 1.7))) + .8; d += "M" + (i * 2 + 1) + " " + (12 - e).toFixed(1) + "V" + (12 + e).toFixed(1); }
    p.setAttribute("d", d); p.setAttribute("stroke", "currentColor"); p.setAttribute("stroke-width", "1"); s.append(p); lane.append(s); row.append(lab, lane); $("#edRows").append(row);
  }
  const cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const out = x => 1 - Math.pow(1 - x, 3);
  let t = calm ? 4.4 : 0, playing = !calm, apart = false, k = 0, rx = 4, ry = -16, mx = 0, my = 0, vis = true, last = 0, raf = 0, ready = false, hold = 0;

  const place = (el, z, flat) => { el.style.setProperty("--z", z.toFixed(1) + "px"); el.style.setProperty("--s", flat ? (1 - z / 1400).toFixed(4) : 1); };
  const show = (el, a, b, y, bl, sc) => {
    let o = out(cl((t - a) / .5)), x = cl((t - b + .18) / .18), n = o * (1 - x);
    if (apart) { o = 1; x = 0; n = 1; }
    const s = el.style;
    s.setProperty("--o", n.toFixed(3)); s.setProperty("--y0", ((1 - o) * y - x * 14).toFixed(1) + "px");
    s.setProperty("--b", ((1 - o) * bl + x * 5).toFixed(1) + "px"); if (sc) s.setProperty("--sc", (1 + (1 - o) * (sc - 1)).toFixed(3));
  };
  function paint() {
    const fin = t >= END && !apart, g = apart ? 1 : out(cl((t - 1) / .7));
    scene.classList.toggle("is-final", fin && ready);
    // sin editar: apagado y algo verdoso; con color: tal cual
    scene.style.setProperty("--grade", g > .99 ? "none" : "saturate(" + (.5 + .5 * g).toFixed(2) + ") contrast(" + (.8 + .2 * g).toFixed(2) + ") brightness(" + (.86 + .14 * g).toFixed(2) + ") hue-rotate(" + ((1 - g) * 12).toFixed(1) + "deg)");
    scene.style.setProperty("--zoom", (1 + .07 * (1 - out(cl(t / 1.6))) + .04 * cl((t - 2) / 5)).toFixed(4));
    show(L.palabra, 3.6, 5.6, 26, 12, 1.22); show(L.sub, 1.9, 3.5, 18, 8); show(L.card, 5.7, 7.5, 24, 10);
    L.card.style.setProperty("--f", apart ? 1 : out(cl((t - 6) / 1.1)).toFixed(3));
    L.luca.style.opacity = fin ? 0 : 1;
    [["toma", 0, -170 * M], ["palabra", 34, 0], ["luca", 70, 150 * M], ["sub", 120, 290 * M], ["card", 120, 400 * M]].forEach(([n, a, b]) => { place(L[n], a + (b - a) * k, true); L[n].style.setProperty("--lab", k.toFixed(2)); });
    L.card.style.setProperty("--y0", k > .02 ? (k * 64 * M).toFixed(1) + "px" : L.card.style.getPropertyValue("--y0"));
    scene.style.setProperty("--tx", (k * (M < 1 ? 34 : 70)).toFixed(1) + "px"); scene.style.setProperty("--ss", (1 - k * (M < 1 ? .28 : .1)).toFixed(3));
    scene.style.setProperty("--rx", rx.toFixed(2) + "deg"); scene.style.setProperty("--ry", ry.toFixed(2) + "deg");
    ph.style.setProperty("--p", (t / T).toFixed(4));
    if (document.activeElement !== range || playing) range.value = Math.round(t * 100);
    $("#edTime").textContent = "00:" + String(Math.floor(t)).padStart(2, "0");
    let st = clips[4].s; clips.forEach(c => { const on = t >= c.a && t < c.b + (c.b === T ? 1 : 0); c.c.classList.toggle("is-on", on); });
    const act = clips.filter(c => t >= c.a && t < c.b + (c.b === T ? 1 : 0)); if (act.length) st = act[0].s;
    if (apart) st = "Capa a capa";
    if ($("#edState").textContent !== st) { $("#edState").textContent = st; range.setAttribute("aria-valuetext", st); }
  }
  const load = () => { if (vid.src) return; vid.src = "videos/_WEB/videos/corto-entregas.mp4"; vid.preload = "auto"; vid.addEventListener("loadeddata", () => { ready = true; vid.currentTime = V0; }, { once: true }); vid.load(); };
  const sync = () => { // el resultado es el vídeo real
    if (t >= END && ready && !apart) {
      if (playing) { if (vid.paused) { vid.currentTime = V0 + t - END; vid.play().catch(() => {}); } }
      else { if (!vid.paused) vid.pause(); const w = V0 + t - END; if (Math.abs(vid.currentTime - w) > .05 && !vid.seeking) vid.currentTime = w; }
    } else if (!vid.paused) vid.pause();
  };
  function loop(now) {
    raf = 0;
    const dt = Math.min(.05, (now - last) / 1000 || 0); last = now;
    if (playing && !apart) { t += dt; if (t > 1.5) load(); if (t >= T) { t = T; hold += dt; if (hold > .7) { t = 0; hold = 0; } } }
    k += ((apart ? 1 : 0) - k) * Math.min(1, dt * 6);
    const sway = calm ? 0 : Math.sin(now / 2600), tx = apart ? 8 - my * 6 : 4 - my * 8, ty = apart ? -44 + mx * 16 : -15 + mx * 16 + sway * 4;
    const e = Math.min(1, dt * 5); rx += (tx - rx) * e; ry += (ty - ry) * e;
    sync(); paint(); go();
  }
  const moving = () => playing || Math.abs((apart ? 1 : 0) - k) > .002 || !calm;
  function go() { if (!raf && vis && !document.hidden && moving()) raf = requestAnimationFrame(loop); }
  const setPlay = v => { playing = v; playB.textContent = v ? "Pausar" : "Reproducir"; if (v && t >= T) t = 0; last = performance.now(); if (!v) sync(); go(); };
  playB.addEventListener("click", () => { if (apart) cap(false); setPlay(!playing); });
  const cap = v => { apart = v; capB.setAttribute("aria-pressed", v); capB.textContent = v ? "Juntar capas" : "Separar capas"; last = performance.now(); go(); paint(); };
  capB.addEventListener("click", () => cap(!apart));
  range.addEventListener("input", () => { if (apart) cap(false); if (playing) setPlay(false); load(); t = +range.value / 100; sync(); paint(); });
  if (matchMedia("(hover:hover)").matches) $(".hero").addEventListener("pointermove", e => { mx = e.clientX / innerWidth * 2 - 1; my = e.clientY / innerHeight * 2 - 1; }, { passive: true });
  new IntersectionObserver(es => { vis = es[0].isIntersecting; if (vis) { last = performance.now(); go(); } else if (!vid.paused) vid.pause(); }).observe(mon);
  document.addEventListener("visibilitychange", () => { last = performance.now(); if (document.hidden) vid.pause(); else go(); });
  playB.textContent = playing ? "Pausar" : "Reproducir";
  paint(); go();
})();
