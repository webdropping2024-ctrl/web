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
     Mientras la lista esté vacía, se muestran huecos de ejemplo. */
  videos: [
    { src: "videos/_WEB/videos/corto-entregas.mp4", poster: "videos/_WEB/videos/corto-entregas.jpg", titulo: "Vídeo de marca personal", nicho: "Marca personal", tipo: "corto", tags: ["Hook", "Subtítulos", "Motion graphics"] },
    { src: "videos/_WEB/videos/corto-ortodoncia.mp4", poster: "videos/_WEB/videos/corto-ortodoncia.jpg", titulo: "3 hábitos de ortodoncia", nicho: "Salud", tipo: "corto", tags: ["Títulos animados", "Gráficos", "Subtítulos"] },
    { src: "videos/_WEB/videos/largo-trading-hook.mp4", poster: "videos/_WEB/videos/largo-trading-hook.jpg", titulo: "Hook con motion graphics", nicho: "Finanzas", tipo: "largo", tags: ["Motion graphics", "Datos animados", "Subtítulos"], destacado: true, descripcion: "Hook de un vídeo de YouTube de trading: los datos clave cobran vida con gráficos animados para atrapar al espectador desde el segundo uno." },
    { src: "videos/_WEB/videos/corto-hector.mp4", poster: "videos/_WEB/videos/corto-hector.jpg", titulo: "Promo de productor digital", nicho: "Negocios", tipo: "corto", tags: ["Gráficos", "Ritmo", "Color"] },
    { src: "videos/_WEB/videos/corto-dra-monica.mp4", poster: "videos/_WEB/videos/corto-dra-monica.jpg", titulo: "Blanqueamiento dental", nicho: "Salud", tipo: "corto", tags: ["Subtítulos", "Gráficos", "Ritmo"] },
    { src: "videos/_WEB/videos/largo-trading-riqueza.mp4", poster: "videos/_WEB/videos/largo-trading-riqueza.jpg", titulo: "YouTube de trading", nicho: "Finanzas", tipo: "largo", tags: ["Motion graphics", "B-roll", "Subtítulos"] },
    { src: "videos/_WEB/videos/corto-analisis.mp4", poster: "videos/_WEB/videos/corto-analisis.jpg", titulo: "Análisis táctico", nicho: "Deportes", tipo: "corto", tags: ["Motion graphics", "Análisis animado"] },
    { src: "videos/_WEB/videos/corto-pantera.mp4", poster: "videos/_WEB/videos/corto-pantera.jpg", titulo: "Anuncio de vlog", nicho: "Música", tipo: "corto", tags: ["Gráficos", "Tipografía animada"] },
    { src: "videos/_WEB/videos/largo-trading-fomo.mp4", poster: "videos/_WEB/videos/largo-trading-fomo.jpg", titulo: "Vídeo sobre el FOMO", nicho: "Finanzas", tipo: "largo", tags: ["Motion graphics", "Gráficos", "Subtítulos"] },
    { src: "videos/_WEB/videos/corto-rale11.mp4", poster: "videos/_WEB/videos/corto-rale11.jpg", titulo: "Consejo de creador", nicho: "Desarrollo personal", tipo: "corto", tags: ["Subtítulos", "Gráficos"] },
    { src: "videos/_WEB/videos/corto-resultados.mp4", poster: "videos/_WEB/videos/corto-resultados.jpg", titulo: "Resultados de la jornada", nicho: "Deportes", tipo: "corto", tags: ["Gráficos", "Tipografía"] },
    { src: "videos/_WEB/videos/largo-promo-luca.mp4", poster: "videos/_WEB/videos/largo-promo-luca.jpg", titulo: "Promo con motion graphics", nicho: "Motion graphics", tipo: "largo", tags: ["Motion graphics", "Animación UI"] },
  ],

  /* TESTIMONIOS / RESULTADOS (solo reales)
     - nombre, nicho, texto
     - video: (opcional) ruta a un vídeo-testimonio
     Mientras esté vacía, se muestra un hueco reservado. */
  testimonios: [
    // { nombre: "Nombre", nicho: "Fitness", texto: "Desde que delego la edición publico 3 veces más.", video: "" },
  ],
};
