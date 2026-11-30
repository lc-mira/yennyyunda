// ─────────────────────────────────────────────────────────────
// CONFIGURACIÓN — Yenny Yunda Consultora Inmobiliaria (plan Crecimiento)
// Este es el único archivo que se edita para ajustar el sitio.
// Los valores "PENDIENTE_..." se llenan al terminar la instalación
// (ver README.md).
// ─────────────────────────────────────────────────────────────
const CONFIG = {
  // ID de la hoja ESPEJO PÚBLICA de Yenny (la que crea su backend), NO el de la
  // Maestra. Sale al ejecutar LC_diagnostico en su Apps Script. PENDIENTE hasta
  // que el backend cree el espejo. OJO: no usar el espejo de otro cliente.
  SPREADSHEET_ID: "1oGnw53BAQ0WO3EOsPG4rtkQBVrwqv532TJWijq8Endg",

  // API key de Google Cloud (Sheets API habilitada). Debe estar restringida a
  // los dominios donde se publique este sitio (ej. https://lc-mira.github.io/*).
  API_KEY: "AIzaSyD9dcqg2slJPnkawSjLnLpEVdhVvmmUGrA",

  // Pestaña del espejo que se lee. El backend la deja siempre como la primera.
  RANGE: "Portafolio",

  // Cada cuánto se refresca el inventario con la página abierta (milisegundos).
  // 120000 = 2 minutos. Subirlo reduce el consumo de la cuota de la API de Sheets.
  REFRESH_INTERVAL_MS: 120000,

  // Meta Pixel. Vacío = el sitio funciona igual, sin tracking.
  META_PIXEL_ID: "",

  // WhatsApp de Yenny: código de país + número, sin "+" ni espacios.
  WHATSAPP_NUMBER: "573166978639",
  WHATSAPP_MESSAGE: "Hola, me interesa más información del catálogo web",

  // URL del despliegue (Web App) del Apps Script de Yenny (la misma de su
  // agentes/yunda_01.json en el repo del panel). Recibe los leads. PENDIENTE.
  LEADS_WEBAPP_URL: "https://script.google.com/macros/s/AKfycbygQEZb6pS9HwruotjVLziyJY4cBMpQh9kFpAFkkreRUf4Ci2oz0dfSFaV3ucRxinBVPQ/exec",

  // Dirección pública del sitio, con "/" al final. Se usa en los mensajes que
  // se comparten (por ejemplo "Copiar para WhatsApp" en Solicitudes).
  BASE_URL: "https://lc-mira.github.io/yennyyunda/",

  // Marca
  MARCA_NOMBRE: "Yenny Yunda Consultora Inmobiliaria",
  MARCA_FRASE: "Tu patrimonio merece decisiones inteligentes.",
  LOGO_URL: "img/logo.png",          // ej. "img/logo.png" (ruta relativa a la raíz del sitio)
  FOTO_AGENTE_URL: "img/agente.jpg",   // ej. "img/agente.jpg"

  // Datos del asesor para portada y ficha (déjalos vacíos para ocultarlos).
  AGENTE_CARGO: "Consultora inmobiliaria",
  AGENTE_ANIOS: 0,
  AGENTE_COLEGAS: 0,
  AGENTE_TRANSACCIONES: 0,
  AGENTE_ANIO_REFERENCIA: 2026,
  // Zonas de la portada ("Explora por zona"): se buscan en el catálogo.
  ZONAS_DESTACADAS: ["Jamundí"],

  // Colores: verde de la plantilla Mira (plan Crecimiento).
  COLOR_PRIMARIO: "#0b4d33",
  COLOR_PRIMARIO_OSCURO: "#012b1b",
};
