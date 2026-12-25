(function () {
  "use strict";
  // no dejar que otra web muestre esta dentro de un marco
  if (window.top !== window.self) { document.documentElement.hidden = true; try { window.top.location = window.location.href; } catch (e) { /* bloqueado */ } }

  const S = window.SITE || {};
  const $ = (q, c = document) => c.querySelector(q);
  const $$ = (q, c = document) => [...c.querySelectorAll(q)];
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const mouse = matchMedia("(hover:hover) and (pointer:fine)").matches;
  // crea elementos sin usar nunca HTML en texto (evita inyecciones)
  const h = (tag, props, ...kids) => {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(props || {})) {
      if (v == null || v === false) continue;
      if (k in el && k !== "list") el[k] = v; else el.setAttribute(k, v);
    }
    el.append(...kids.filter(k => k != null));
    return el;
  };
  const safe = u => /^https:\/\//.test(u || "") ? u : null;

  /* enlaces */
  const num = String(S.whatsapp || "").replace(/\D/g, "");
  if (num) $$(".js-wa").forEach(a => { a.href = "https://wa.me/" + num + "?text=" + encodeURIComponent(a.dataset.msg || S.whatsappMsg || ""); });
  if (safe(S.instagram)) $$(".js-ig").forEach(a => { a.href = S.instagram; });
  if (safe(S.tiktok)) $$(".js-tt").forEach(a => { a.href = S.tiktok; });

  /* cabecera y menú */
  const nav = $("#nav"), mb = $("#menuBtn");
  const menu = on => { nav.classList.toggle("is-open", on); mb.setAttribute("aria-expanded", on); mb.textContent = on ? "Cerrar" : "Menú"; };
  mb.addEventListener("click", () => menu(!nav.classList.contains("is-open")));
  $("#menu").addEventListener("click", e => { if (e.target.closest("a")) menu(false); });
  addEventListener("keydown", e => { if (e.key === "Escape" && nav.classList.contains("is-open")) { menu(false); mb.focus(); } });

  /* trabajos */
  const all = (S.videos || []).filter(v => v && v.src);
  const feat = all.find(v => v.destacado) || all.find(v => v.tipo === "largo");
  const shorts = all.filter(v => v.tipo !== "largo"), longs = all.filter(v => v.tipo === "largo" && v !== feat);
  const order = [feat, ...shorts, ...longs].filter(Boolean);
  const card = (v, big) => {
    const largo = v.tipo === "largo", box = h("span", { className: "pv__v" }, h("img", { src: v.poster || "", alt: "", loading: "lazy", decoding: "async", width: largo ? 960 : 540, height: largo ? 540 : 960 }));
    const b = h("button", { type: "button", className: "pv pv--" + (largo ? "largo" : "corto"), "aria-label": big ? "Ver con sonido: " + v.titulo : null }, box);
    if (!big) b.append(h("span", { className: "vh" }, "Ver con sonido: "), h("b", {}, v.titulo || ""), h("small", {}, (v.tags || []).join(", ")));
    b.addEventListener("click", () => openLb(order.indexOf(v), b));
    let vid;
    b.play = () => {
      if (!vid) {
        vid = h("video", { muted: true, loop: true, playsInline: true, preload: "auto", src: v.src, tabIndex: -1 });
        vid.addEventListener("playing", () => { b.style.setProperty("--d", (vid.duration || 12) + "s"); b.classList.add("is-play"); });
        box.append(vid);
      }
      vid.play().catch(() => {});
    };
    b.stop = () => { b.classList.remove("is-play"); if (vid) { vid.pause(); vid.currentTime = 0; } };
    return b;
  };
  const cards = [];
  if (feat) {
    const c = card(feat, true); c.auto = true; cards.push(c);
    const go = h("button", { type: "button", className: "btn" }, "Ver con sonido");
    go.addEventListener("click", () => openLb(0, go));
    $("#pfFeat").append(h("div", { className: "ft" }, c, h("div", {}, h("h3", {}, feat.titulo), h("p", {}, feat.descripcion || ""), go)));
  }
  shorts.forEach(v => { const c = card(v); cards.push(c); $("#pfShort").append(c); });
  longs.forEach(v => { const c = card(v); cards.push(c); $("#pfLong").append(c); });
  if (!mouse) $("#pfHint").textContent = "Toca uno para verlo con sonido.";
  const saving = navigator.connection && navigator.connection.saveData;
  const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? e.target.play() : e.target.stop()), { threshold: .7 });
  cards.forEach(c => {
    if (mouse) {
      c.addEventListener("pointerenter", c.play); c.addEventListener("focus", () => { if (c.matches(":focus-visible")) c.play(); });
      if (!c.auto) { c.addEventListener("pointerleave", c.stop); c.addEventListener("blur", c.stop); }
      const box = $(".pv__v", c);
      if (!calm) {
        c.addEventListener("pointermove", e => {
          const r = box.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = Math.min(1, (e.clientY - r.top) / r.height) - .5;
          box.style.transform = "perspective(900px) rotateX(" + (-y * 7).toFixed(1) + "deg) rotateY(" + (x * 9).toFixed(1) + "deg)";
        });
        c.addEventListener("pointerleave", () => { box.style.transform = ""; });
      }
    }
    if (!calm && !saving && (!mouse || c.auto)) io.observe(c);
  });

  /* visor */
  const lb = $("#lb"), lv = $("#lbVideo");
  let cur = 0, from = null;
  function openLb(i, el) {
    if (el) from = el;
    cur = (i + order.length) % order.length;
    const v = order[cur];
    cards.forEach(c => c.stop());
    lb.classList.toggle("is-largo", v.tipo === "largo");
    lv.src = v.src; lv.poster = v.poster || "";
    $("#lbTitle").textContent = v.titulo || "";
    $("#lbTags").textContent = (v.tags || []).join(", ");
    if (!lb.open) { lb.showModal(); document.documentElement.style.overflow = "hidden"; }
    lv.play().catch(() => {});
  }
  lb.addEventListener("close", () => { lv.pause(); lv.removeAttribute("src"); lv.load(); document.documentElement.style.overflow = ""; if (from) from.focus({ preventScroll: true }); });
  $("#lbClose").addEventListener("click", () => lb.close());
  $("#lbPrev").addEventListener("click", () => openLb(cur - 1));
  $("#lbNext").addEventListener("click", () => openLb(cur + 1));
  lb.addEventListener("click", e => { if (e.target === lb) lb.close(); });
  lb.addEventListener("keydown", e => {
    if (e.target === lv) return;
    if (e.key === "ArrowRight") openLb(cur + 1);
    if (e.key === "ArrowLeft") openLb(cur - 1);
  });

  /* tu semana: [bloque, ancho editando tú, ancho con nosotros] */
  const WEEK = [
    ["Lunes", [["grabar", 40, 40], ["editar", 55, 0], ["enviar", 0, 17]], "Grabas y te quedan horas de edición por delante.", "Grabas y nos mandas el material."],
    ["Martes", [["editar", 88, 0], ["publicar", 0, 24]], "Cortes, subtítulos, música: se te va el día.", "Recibes tus cortos editados y los publicas."],
    ["Miércoles", [["editar", 74, 0], ["grabar", 0, 40]], "No te da tiempo a publicar lo previsto.", "Te dedicas a grabar lo siguiente."],
    ["Jueves", [["editar", 82, 0], ["publicar", 0, 24]], "Sigues editando en lugar de crear o vender.", "Llega tu vídeo largo y lo publicas."],
    ["Viernes", [["editar", 46, 0], ["publicar", 24, 24]], "Publicas menos de lo que querías.", "Semana completa sin abrir un editor."],
  ];
  const wk = $("#week"), NAME = { grabar: "Grabas", editar: "Editas", enviar: "Envías", publicar: "Publicas" };
  const rows = WEEK.map(([d, bl, a, b]) => {
    const p = h("p", {}, a), bs = bl.map(([t, x, y]) => { const e = h("div", { className: "bk bk--" + t }, h("span", {}, NAME[t])); e.w = [x, y]; return e; });
    wk.append(h("li", {}, h("b", {}, d), h("div", { className: "lane", "aria-hidden": "true" }, ...bs), p));
    return { p, bs, t: [a, b] };
  });
  const week = k => rows.forEach(r => { r.p.textContent = r.t[k]; r.bs.forEach(e => e.style.setProperty("--w", e.w[k] + "%")); });
  $("#seg").addEventListener("change", e => week(e.target.value === "us" ? 1 : 0));
  week($("#seg input[value=us]").checked ? 1 : 0);

  /* precios: un bloque por vídeo */
  $$("#packs li").forEach(li => { const b = $(".pk", li); for (let i = 0; i < +li.dataset.c; i++) { const x = h("i"); x.style.setProperty("--i", i); b.append(x); } });

  /* resultados: solo si hay testimonios reales en config.js */
  const ts = (S.testimonios || []).filter(t => t && (t.texto || t.video));
  if (ts.length) {
    ts.forEach(t => $("#testis").append(h("article", { className: "testi" },
      t.video ? h("video", { src: t.video, controls: true, playsInline: true, preload: "metadata" }) : null,
      t.texto ? h("p", {}, "«" + t.texto + "»") : null, h("b", {}, t.nombre || ""), h("div", {}, t.nicho || ""))));
    $("#resultados").hidden = false;
  }

  /* titulares: cada palabra sube y se enfoca */
  if (!calm) $$(".js-t").forEach(t => {
    let i = 0;
    [...t.children].forEach(s => { const ws = s.textContent.split(" "); s.textContent = ""; ws.forEach((w, k) => { const e = h("span", { className: "w" }, w); e.style.setProperty("--i", i++); s.append(e, k < ws.length - 1 ? " " : ""); }); });
    t.classList.add("is-wait");
  });
  const see = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.remove("is-wait"); e.target.classList.add("is-in"); see.unobserve(e.target); } }), { threshold: .25 });
  $$(".js-t,#packs").forEach(e => see.observe(e));

  /* lo que se mueve con el scroll */
  const strip = $("#strip"), sph = $(".ph", strip), si = $$("i", strip), ni = $$("#nich li"), nl = $("#nich"), fin = $("#fin"), fw = $("#finW"), fl = $("#finL");
  const links = $$("#menu a").map(a => [a, $(a.getAttribute("href"))]);
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  let tick = 0, px = 0;
  const onScroll = () => {
    tick = 0;
    const H = innerHeight;
    nav.classList.toggle("is-on", scrollY > 12);
    const p = clamp((H * .86 - strip.getBoundingClientRect().top) / (H * .6), 0, 1);
    sph.style.setProperty("--p", p);
    si.forEach((e, k) => e.classList.toggle("is-on", p > (k + .15) / 4));
    const r = nl.getBoundingClientRect(), k = clamp(Math.floor((H * .55 - r.top) / r.height * ni.length), 0, ni.length - 1);
    ni.forEach((e, j) => e.classList.toggle("is-on", j === k));
    if (!calm) { const f = fin.getBoundingClientRect(), q = clamp(f.top / H, -1, 1); fw.style.setProperty("--wx", (q * innerWidth * .05 - px * 14).toFixed(1) + "px"); fl.style.setProperty("--lx", (q * -60 + px * 26).toFixed(1) + "px"); }
    let on = null; links.forEach(([a, s]) => { if (s.getBoundingClientRect().top < H * .4) on = a; });
    links.forEach(([a]) => a === on ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current"));
  };
  const ask = () => { if (!tick) tick = requestAnimationFrame(onScroll); };
  addEventListener("scroll", ask, { passive: true }); addEventListener("resize", ask);
  if (mouse && !calm) fin.addEventListener("pointermove", e => { px = e.clientX / innerWidth * 2 - 1; ask(); }, { passive: true });
  onScroll();
})();
