/* =========================================================
   CONFIGURACIÓN DE LA WEB — solo tienes que tocar este archivo
   ========================================================= */
window.SITE = {
  // Número de WhatsApp con prefijo de país, sin + ni espacios (ej. 34600111222)
  whatsapp: "34645924696",
  // Mensaje que aparece escrito al abrir WhatsApp
  whatsappMsg: "Hola Luca, he visto tu web y me gustaría hacer la prueba de edición gratis.",
  instagram: "https://www.instagram.com/luca_cardenas.edit/",
  tiktok: "https://www.tiktok.com/@viralstudio112",

  /* PORTFOLIO
     Mete los vídeos en la carpeta /videos y añade una línea por vídeo.
     - src:     ruta del vídeo (mp4)
     - poster:  (opcional) imagen de portada
     - titulo:  nombre corto del proyecto
     - nicho:   ej. "Finanzas", "Fitness"…
     - tipo:    "corto" (vertical 9:16) o "largo" (horizontal 16:9)
     - tags:    (opcional) qué se hizo en la edición
     - destacado: true en UNO para ponerlo grande arriba (con "descripcion")
     */
  videos: [
    { src: "videos/_WEB/videos/largo-accion-precio.mp4", poster: "img/largo-accion-precio.webp", titulo: "El precio, en 3D", nicho: "Finanzas", tipo: "largo", tags: ["Animación 3D", "Motion graphics", "Diseño de sonido"], destacado: true, descripcion: "Fragmento del hook de un vídeo de YouTube de trading. Las dudas flotan sobre el escritorio y la cámara sigue el precio hasta las tres pantallas." },
    { src: "videos/_WEB/videos/corto-camila.mp4", poster: "img/corto-camila.webp", titulo: "4 metas financieras a los 30", nicho: "Finanzas", tipo: "corto", tags: ["Texto detrás", "Gráficos", "Subtítulos"] },
    { src: "videos/_WEB/videos/corto-hector.mp4", poster: "img/corto-hector.webp", titulo: "Promo de productor digital", nicho: "Negocios", tipo: "corto", tags: ["Gráficos", "Ritmo", "Color"] },
    { src: "videos/_WEB/videos/corto-inmobiliaria.mp4", poster: "img/corto-inmobiliaria.webp", titulo: "Un piso que se amuebla solo", nicho: "Inmobiliaria", tipo: "corto", tags: ["Muebles con IA", "Títulos", "Subtítulos"] },
    { src: "videos/_WEB/videos/corto-ortodoncia.mp4", poster: "img/corto-ortodoncia.webp", titulo: "3 hábitos de ortodoncia", nicho: "Salud", tipo: "corto", tags: ["Títulos animados", "Gráficos", "Subtítulos"] },
    { src: "videos/_WEB/videos/corto-videos-perfectos.mp4", poster: "img/corto-videos-perfectos.webp", titulo: "Vídeos perfectos que no enganchan", nicho: "Marca personal", tipo: "corto", tags: ["Subtítulos", "Texto detrás", "Gráficos"] },
    { src: "videos/_WEB/videos/corto-dra-monica.mp4", poster: "img/corto-dra-monica.webp", titulo: "Blanqueamiento dental", nicho: "Salud", tipo: "corto", tags: ["Subtítulos", "Gráficos", "Ritmo"] },
    { src: "videos/_WEB/videos/corto-rale11.mp4", poster: "img/corto-rale11.webp", titulo: "Consejo de creador", nicho: "Desarrollo personal", tipo: "corto", tags: ["Subtítulos", "Gráficos"] },
    { src: "videos/_WEB/videos/corto-entregas.mp4", poster: "img/corto-entregas.webp", titulo: "Vídeo de marca personal", nicho: "Marca personal", tipo: "corto", tags: ["Hook", "Subtítulos", "Motion graphics"] },
    { src: "videos/_WEB/videos/largo-mercado-asia.mp4", poster: "img/largo-mercado-asia.webp", titulo: "Nueva York contra Asia", nicho: "Finanzas", tipo: "largo", tags: ["Animación 3D", "Texto animado"] },
    { src: "videos/_WEB/videos/largo-boda.mp4", poster: "img/largo-boda.webp", titulo: "Película de boda", nicho: "Bodas", tipo: "largo", tags: ["Montaje", "Color", "Música"] },
    { src: "videos/_WEB/videos/largo-scalping.mp4", poster: "img/largo-scalping.webp", titulo: "Intro de una estrategia de scalping", nicho: "Finanzas", tipo: "largo", tags: ["Motion graphics", "Gráfico animado", "Texto animado"] },
    { src: "videos/_WEB/videos/largo-retos.mp4", poster: "img/largo-retos.webp", titulo: "Retos con amigos", nicho: "Entretenimiento", tipo: "largo", tags: ["Gráficos 3D", "Transiciones", "Ritmo"] },
  ],

  /* TESTIMONIOS / RESULTADOS (solo reales)
     - nombre, nicho, texto
     - video: (opcional) ruta a un vídeo-testimonio
     La sección «Lo que dicen los creadores» aparece sola en la web
     en cuanto haya al menos uno. */
  testimonios: [
    // { nombre: "Nombre", nicho: "Fitness", texto: "Desde que delego la edición publico 3 veces más.", video: "" },
  ],
};
