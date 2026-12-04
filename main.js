(function () {
  const S = window.SITE || {};
  const $ = (q, c = document) => c.querySelector(q);
  const $$ = (q, c = document) => [...c.querySelectorAll(q)];

  // ---------- enlaces ----------
  const wa = "https://wa.me/" + (S.whatsapp || "") + "?text=" + encodeURIComponent(S.whatsappMsg || "");
  $$(".js-wa").forEach(a => { a.href = wa; a.target = "_blank"; a.rel = "noopener"; });
  $$(".js-ig").forEach(a => (a.href = S.instagram || "#"));
  $$(".js-tt").forEach(a => (a.href = S.tiktok || "#"));
  $("#year").textContent = new Date().getFullYear();

  // ---------- nav al hacer scroll ----------
  const nav = $(".nav");
  const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 20);
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();

  // ---------- portfolio ----------
  const car = $("#carousel");
  const vids = (S.videos || []).filter(v => v && v.src);
  const demo = [
    { tipo: "corto", nicho: "Finanzas", titulo: "Tu vídeo aquí" },
    { tipo: "corto", nicho: "Fitness", titulo: "Tu vídeo aquí" },
    { tipo: "largo", nicho: "Educación", titulo: "Tu vídeo aquí" },
    { tipo: "corto", nicho: "Desarrollo personal", titulo: "Tu vídeo aquí" },
    { tipo: "corto", nicho: "Tecnología", titulo: "Tu vídeo aquí" },
    { tipo: "largo", nicho: "Negocios", titulo: "Tu vídeo aquí" },
  ];
  const items = vids.length ? vids : demo;

  function render(filter) {
    car.innerHTML = "";
    items.filter(v => filter === "todos" || v.tipo === filter).forEach(v => {
      const el = document.createElement("article");
      el.className = "work work--" + (v.tipo === "largo" ? "largo" : "corto");
      const media = v.src
        ? `<video src="${v.src}" ${v.poster ? `poster="${v.poster}"` : ""} muted loop playsinline preload="metadata"></video>
           <button class="work__sound" aria-label="Activar sonido">🔇</button>`
        : `<div class="work__ph"><span>▶</span><small>Vídeo de ejemplo</small></div>`;
      el.innerHTML = `<div class="work__media">${media}</div>
        <div class="work__meta"><b>${v.titulo || ""}</b><span>${v.nicho || ""} · ${v.tipo === "largo" ? "Vídeo largo" : "Vídeo corto"}</span></div>`;
      car.appendChild(el);
    });
    setupVideos();
  }

  function setupVideos() {
    const io = new IntersectionObserver(es => es.forEach(e => {
      const v = e.target;
      if (e.isIntersecting) v.play().catch(() => {}); else v.pause();
    }), { threshold: 0.5 });
    $$("video", car).forEach(v => io.observe(v));
    $$(".work__sound", car).forEach(b => b.addEventListener("click", () => {
      const v = b.previousElementSibling;
      const unmute = v.muted;
      $$("video", car).forEach(o => { o.muted = true; });
      $$(".work__sound", car).forEach(o => (o.textContent = "🔇"));
      v.muted = !unmute; b.textContent = unmute ? "🔊" : "🔇";
      if (unmute) v.play().catch(() => {});
    }));
  }

  $$(".tab").forEach(t => t.addEventListener("click", () => {
    $$(".tab").forEach(o => o.classList.remove("is-on"));
    t.classList.add("is-on");
    render(t.dataset.filter);
  }));
  render("todos");

  // arrastrar carrusel con ratón
  let down = false, sx = 0, sl = 0;
  car.addEventListener("mousedown", e => { down = true; sx = e.pageX; sl = car.scrollLeft; car.classList.add("is-drag"); });
  window.addEventListener("mouseup", () => { down = false; car.classList.remove("is-drag"); });
  car.addEventListener("mousemove", e => { if (!down) return; e.preventDefault(); car.scrollLeft = sl - (e.pageX - sx); });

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
  if (ts.length) {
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
