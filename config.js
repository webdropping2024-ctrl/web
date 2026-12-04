/* =========================================================
   CONFIGURACIÓN DE LA WEB — solo tienes que tocar este archivo
   ========================================================= */
window.SITE = {
  // Número de WhatsApp con prefijo de país, sin + ni espacios (ej. 34600111222)
  whatsapp: "34XXXXXXXXX",
  // Mensaje que aparece escrito al abrir WhatsApp
  whatsappMsg: "Hola Luca, he visto tu web y me gustaría hacer la prueba de edición gratis.",
  instagram: "https://www.instagram.com/",
  tiktok: "https://www.tiktok.com/@viralstudio112",

  /* PORTFOLIO
     Mete los vídeos en la carpeta /videos y añade una línea por vídeo.
     - src:     ruta del vídeo (mp4)
     - poster:  (opcional) imagen de portada
     - titulo:  nombre corto del proyecto
     - nicho:   ej. "Finanzas", "Fitness"…
     - tipo:    "corto" (vertical 9:16) o "largo" (horizontal 16:9)
     Mientras la lista esté vacía, se muestran huecos de ejemplo. */
  videos: [
    // { src: "videos/finanzas-reel.mp4", poster: "", titulo: "Reel de inversión", nicho: "Finanzas", tipo: "corto" },
    // { src: "videos/youtube-tecnologia.mp4", titulo: "Vídeo YouTube IA", nicho: "Tecnología", tipo: "largo" },
  ],

  /* TESTIMONIOS / RESULTADOS (solo reales)
     - nombre, nicho, texto
     - video: (opcional) ruta a un vídeo-testimonio
     Mientras esté vacía, se muestra un hueco reservado. */
  testimonios: [
    // { nombre: "Nombre", nicho: "Fitness", texto: "Desde que delego la edición publico 3 veces más.", video: "" },
  ],
};
