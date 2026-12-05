(function () {
  const S = window.SITE || {};
  const $ = (q, c = document) => c.querySelector(q);
  const $$ = (q, c = document) => [...c.querySelectorAll(q)];

  // ---------- enlaces ----------
  const wa = "https://wa.me/" + (S.whatsapp || "") + "?text=" + encodeURIComponent(S.whatsappMsg || "");
  $$(".js-wa").forEach(a => { a.href = wa; a.target = "_blank"; a.rel = "noopener noreferrer"; });
  $$(".js-ig").forEach(a => (a.href = S.instagram || "#"));
  $$(".js-tt").forEach(a => (a.href = S.tiktok || "#"));
  $("#year").textContent = new Date().getFullYear();

  // ---------- nav al hacer scroll ----------
  const nav = $(".nav");
  const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 20);
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();

  // ---------- portfolio ----------
  const esc = t => String(t || "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const all = (S.videos || []).filter(v => v && v.src);
  const feat = all.find(v => v.destacado) || all.find(v => v.tipo === "largo");
  const shorts = all.filter(v => v.tipo !== "largo");
  const longs = all.filter(v => v.tipo === "largo" && v !== feat);
  const order = [feat, ...shorts, ...longs].filter(Boolean); // orden del visor
  const canHover = window.matchMedia("(hover:hover)").matches;
  if (!canHover) $(".pf__sub").textContent = "Fragmentos reales de vídeos editados para creadores y marcas. Se reproducen solos; toca uno para verlo con sonido.";

  $("#nTodos").textContent = all.length;
  $("#nCorto").textContent = shorts.length;
  $("#nLargo").textContent = all.filter(v => v.tipo === "largo").length;

  const tagsHTML = v => (v.tags || []).map(t => `<span>${esc(t)}</span>`).join("");
  function card(v) {
    const i = order.indexOf(v);
    return `<button class="pv pv--${v.tipo === "largo" ? "largo" : "corto"}" data-i="${i}" aria-label="Ver ${esc(v.titulo)} con sonido">
      <video src="${esc(v.src)}" ${v.poster ? `poster="${esc(v.poster)}"` : ""} muted loop playsinline preload="none"></video>
      <span class="pv__fmt">${v.tipo === "largo" ? "16:9" : "9:16"}</span>
      <span class="pv__play" aria-hidden="true">▶</span>
      <span class="pv__info"><span class="pv__nicho">${esc(v.nicho)}</span><b>${esc(v.titulo)}</b><span class="pv__tags">${tagsHTML(v)}</span></span>
    </button>`;
  }

  if (feat) {
    $("#pfFeatured").innerHTML = `
      <div class="ft">
        <div class="ft__media">
          <video src="${esc(feat.src)}" ${feat.poster ? `poster="${esc(feat.poster)}"` : ""} muted loop playsinline autoplay preload="metadata"></video>
        </div>
        <div class="ft__copy">
          <span class="ft__badge">★ Destacado</span>
          <span class="pv__nicho">${esc(feat.nicho)}</span>
          <h3>${esc(feat.titulo)}</h3>
          ${feat.descripcion ? `<p>${esc(feat.descripcion)}</p>` : ""}
          <div class="pv__tags">${tagsHTML(feat)}</div>
          <button class="btn btn--y" data-i="${order.indexOf(feat)}">▶ Ver con sonido</button>
        </div>
      </div>`;
  }
  $("#pfShort").innerHTML = shorts.map(card).join("");
  $("#pfLong").innerHTML = longs.map(card).join("");

  // reproducir al pasar el ratón (ordenador) o al estar en pantalla (móvil)
  const cards = $$(".pv");
  cards.forEach(c => {
    const v = $("video", c);
    if (canHover) {
      c.addEventListener("mouseenter", () => { v.preload = "auto"; v.play().catch(() => {}); c.classList.add("is-playing"); });
      c.addEventListener("mouseleave", () => { v.pause(); c.classList.remove("is-playing"); });
    }
  });
  if (!canHover) {
    const io = new IntersectionObserver(es => es.forEach(e => {
      const v = $("video", e.target);
      if (e.isIntersecting) { v.preload = "auto"; v.play().catch(() => {}); e.target.classList.add("is-playing"); }
      else { v.pause(); e.target.classList.remove("is-playing"); }
    }), { threshold: 0.6 });
    cards.forEach(c => io.observe(c));
  }
  const featVid = $("#pfFeatured video");
  if (featVid) new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? featVid.play().catch(() => {}) : featVid.pause()), { threshold: 0.3 }).observe(featVid);

  // filtros
  $$(".tab").forEach(t => t.addEventListener("click", () => {
    $$(".tab").forEach(o => o.classList.remove("is-on"));
    t.classList.add("is-on");
    const f = t.dataset.filter;
    $("#pfFeatured").hidden = f === "corto";
    $("#pfShortBlock").hidden = f === "largo";
    $("#pfLongBlock").hidden = f === "corto";
  }));

  // visor a pantalla completa con sonido
  const lb = $("#lb"), lbV = $("#lbVideo");
  let cur = 0;
  function openLb(i) {
    cur = (i + order.length) % order.length;
    const v = order[cur];
    $$("video").forEach(o => o !== lbV && o.pause());
    lbV.src = v.src; lbV.poster = v.poster || ""; lbV.muted = false;
    lb.classList.toggle("is-largo", v.tipo === "largo");
    $("#lbNicho").textContent = v.nicho || "";
    $("#lbTitle").textContent = v.titulo || "";
    $("#lbTags").textContent = (v.tags || []).join(" · ");
    lb.classList.add("is-open"); lb.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    lbV.play().catch(() => {});
  }
  function closeLb() {
    lb.classList.remove("is-open"); lb.setAttribute("aria-hidden", "true");
    lbV.pause(); lbV.removeAttribute("src"); lbV.load();
    document.body.style.overflow = "";
    if (featVid) featVid.play().catch(() => {});
  }
  document.addEventListener("click", e => {
    const t = e.target.closest("[data-i]");
    if (t && t.closest("#portfolio")) openLb(+t.dataset.i);
  });
  $("#lbClose").addEventListener("click", closeLb);
  $("#lbPrev").addEventListener("click", () => openLb(cur - 1));
  $("#lbNext").addEventListener("click", () => openLb(cur + 1));
  lb.addEventListener("click", e => { if (e.target === lb) closeLb(); });
  document.addEventListener("keydown", e => {
    if (!lb.classList.contains("is-open")) return;
    if (e.key === "Escape") closeLb();
    if (e.key === "ArrowRight") openLb(cur + 1);
    if (e.key === "ArrowLeft") openLb(cur - 1);
  });

  // ---------- tu semana ----------
  const week = {
    solo: [
      ["Lunes", "Grabas 3 vídeos… y te quedan horas de edición por delante", false],
      ["Martes", "Editas el primero. Cortes, subtítulos, música: se te va la tarde", false],
      ["Miércoles", "No te da tiempo a publicar lo previsto", false],
      ["Jueves", "Sigues editando en lugar de crear o vender", false],
      ["Viernes", "Semana con menos vídeos de los que querías", false],
    ],
    us: [
      ["Lunes", "Grabas y nos mandas el crudo por Drive, WeTransfer o WhatsApp", true],
      ["Martes", "Recibes tus vídeos cortos editados con tu estilo", true],
      ["Miércoles", "Publicas y te dedicas a grabar lo siguiente", true],
      ["Jueves", "Llega tu vídeo largo con hook, cuerpo y CTA", true],
      ["Viernes", "Semana completa publicada, sin abrir un editor", true],
    ],
  };
  const wEl = $("#week"), sw = $("#weekSwitch");
  function drawWeek(us) {
    wEl.classList.toggle("is-us", us);
    $("#lblSolo").classList.toggle("is-on", !us);
    $("#lblUs").classList.toggle("is-on", us);
    wEl.innerHTML = (us ? week.us : week.solo).map(([d, t, ok]) =>
      `<div class="day"><b>${d}</b><p>${t}</p><span class="day__st ${ok ? "ok" : "ko"}">${ok ? "✓" : "✕"}</span></div>`).join("");
  }
  sw.addEventListener("click", () => {
    const on = sw.getAttribute("aria-pressed") !== "true";
    sw.setAttribute("aria-pressed", on);
    drawWeek(on);
  });
  drawWeek(false);

  // ---------- testimonios ----------
  const tw = $("#testis");
  const ts = (S.testimonios || []).filter(t => t && (t.texto || t.video));
  if (!tw) {
    // sección de resultados oculta por ahora
  } else if (ts.length) {
    tw.innerHTML = ts.map(t => `<article class="testi">
      ${t.video ? `<video src="${t.video}" controls playsinline preload="metadata"></video>` : ""}
      ${t.texto ? `<p>“${t.texto}”</p>` : ""}
      <b>${t.nombre || ""}</b><span>${t.nicho || ""}</span></article>`).join("");
  } else {
    tw.innerHTML = `<article class="testi testi--ph"><p>Aquí irán los resultados y opiniones de nuestros clientes.</p>
      <span>¿Quieres ser uno de los primeros? Tu prueba es gratis.</span></article>`;
  }

  // ---------- reveal on scroll ----------
  const ro = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("is-in"); ro.unobserve(e.target); }
  }), { threshold: 0.12 });
  $$(".reveal").forEach(el => ro.observe(el));
})();
