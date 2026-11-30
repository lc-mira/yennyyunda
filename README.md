# Yenny Yunda Consultora Inmobiliaria — catálogo web (plan Crecimiento)

Sitio estático (HTML/CSS/JS) para GitHub Pages, construido sobre la plantilla Mira
(`lc-mira/demo`). Muestra el inventario, la calculadora de crédito, el tablero de
solicitudes y el formulario "¿Buscas algo específico?". Los leads van al Apps Script de Yenny.

- Sitio: https://lc-mira.github.io/yennyyunda/
- Cliente (token): `yunda_01` · Zona: Sur de Cali y alrededores (Jamundí)

## Cómo funciona

Hoja Maestra (privada) → Espejo (pública, la llena el backend) → este sitio la lee con
la API de Google Sheets. Todo lo que cambia entre clientes está en **`js/config.js`**.

## Pendiente al instalar

| Valor en `js/config.js` | De dónde sale |
|---|---|
| `SPREADSHEET_ID` (`PENDIENTE_ID_ESPEJO`) | ID del espejo público: `LC_diagnostico` en el Apps Script de Yenny |
| `LEADS_WEBAPP_URL` (`PENDIENTE_URL_WEBAPP`) | URL `/exec` del despliegue del Apps Script de Yenny |
| `LOGO_URL`, `FOTO_AGENTE_URL` | Logo y foto de Yenny (pendientes): subir a `img/` y poner la ruta |
| `AGENTE_CARGO` y cifras de portada | Opcionales; vacíos = no se muestran |

La API key ya es la misma de la plantilla y acepta `https://lc-mira.github.io/*`.
