# SPEC LISTA PARA IA — ROL: PROGRAMADOR FRONTEND E INTEGRACIÓN UI
**Integrante:** Lenin Jerez | **Rama Git:** `feat/frontend-v2` | **Entregas clave:** Jue 10 Dic (Fix bug V1) y Dom 13 Dic (Módulos UI completos)

> **Cómo usar esta spec:** Copia todo el bloque debajo de `--- PROMPT PARA TU IA ---` y pégalo en tu IA dentro del repositorio local (en la rama `feat/frontend-v2`), asegurándote de que lea `00_CONTRATO_COMPARTIDO_V2.md`, `codigo-v2/public/index.html` y `codigo-v2/public/app.js`.

--- PROMPT PARA TU IA ---

Actúa como **Ingeniero Frontend Senior (HTML5 / CSS3 / JavaScript ES Modular / Bootstrap 5 / GSAP)** apoyando a **Lenin Jerez**, Programador Frontend del equipo **MalanaCode** en la **Versión 2** de **Kawsapacha: Huertos Medicinales Comunitarios** (EPN — ISWD652 Calidad de Software).

## 1. Reglas estrictas de alcance, CSP y Git
- **Rama exclusiva:** `feat/frontend-v2`.
- **Carpetas que SÍ editas:** `codigo-v2/public/js/`, `codigo-v2/public/index.html`, `codigo-v2/public/app.js`, y `documentos-v2/03-herramientas-tecnologias/` (sección frontend).
- **NO edites:** `codigo-v2/src/`, `codigo-v2/prisma/`, ni `documentos-v2/04-pruebas-calidad/` (**en V2 NO ejecutas el documento oficial de pruebas QA; ese rol es 100% de María Alquinga**).
- **Coordinación con Ángel (Diseñador):** enlaza `<link rel="stylesheet" href="/css/kawsapacha-v2-playable.css">` en `public/index.html` y usa EXACTAMENTE las clases CSS de la Sección 4 de `00_CONTRATO_COMPARTIDO_V2.md`.
- **Coordinación con Mateo (Backend):** consume EXACTAMENTE las rutas y payloads JSON de la Sección 3 de `00_CONTRATO_COMPARTIDO_V2.md`.
- **Restricción crítica de seguridad (CSP):** El servidor usa `scriptSrc: ["'self'"]`. **NO uses `<script src="https://...">` de CDNs externos ni atributos `onclick="..."` inline.** Usa únicamente delegación de eventos (`data-action="..."`) y librerías locales servidas desde `/vendor/` o JS nativo local.

## 2. Tareas exactas paso a paso (en `codigo-v2/public/`)

### Tarea 1 (PRIORIDAD #1 — Jue 10 Dic) — Corregir bug crítico de V1 (`P-015`)
- En `codigo-v2/public/app.js` línea **3542** existe el error `ReferenceError: selectedPlant is not defined` porque la variable fue renombrada a `plantaSeleccionada` en la línea 3528 (`${renderCompactPlant(selectedPlant)}` → debe usar `plantaSeleccionada`).
- Corrígelo inmediatamente, audita todo el archivo buscando otras variables indefinidas y verifica que:
  - Pulsar una casilla libre abra el asistente de siembra sin errores en consola.
  - Si la casilla ya está ocupada (HTTP `409`), se muestre el mensaje claro del servidor sin romper la pantalla.

### Tarea 2 — Refactorización Modular (ISO/IEC 25010:2023 — Mantenibilidad)
Refactoriza `codigo-v2/public/app.js` (5,428 líneas en un solo archivo) dividiéndolo en módulos limpios en `codigo-v2/public/js/modules/` (cargados con `<script type="module" src="/js/main.js">` o módulos locales ordenados compatibles con CSP `'self'`):
- `api.js` (cliente HTTP con extracción de mensajes de error completos del servidor — nunca mostrar solo `"Error 413"` o `"HTTP 400"`, siempre mostrar `data.error` legible y conservar los campos del formulario),
- `state.js` (estado global y constantes compartidas: `FENCE_TYPES`, 9 `TASKS`, `INVENTORY_CATEGORIES` con `IMPLEMENTOS`),
- `auth.js` (login, registro con 3 consentimientos, perfil),
- `map-ecuador.js` (Mapa interactivo del Ecuador),
- `catalog.js` (Catálogo General MSP + Propuestas comunitarias de plantas),
- `virtual-grid.js` (Huerto 2D + Mini-catálogo activo + Rotación de ciclos + Historial),
- `activities.js` (Bitácora con las 8 labores + horas + validaciones),
- `gamification.js` (Misiones, retos, niveles, talentos, Ranking Justo y feedback animado),
- `forum.js` (La Asamblea + reportes + panel moderación),
- `warehouse.js` (El Resguardo con Implementos + secado + etiqueta 100g),
- `sources.js` (Saberes ancestrales y Fuentes de información).
- Añade comentarios claros, nombres descriptivos e indentación consistente de 2 espacios.

### Tarea 3 — Implementar las Funcionalidades y Mejoras Visuales V2

1. **Doble personalidad visual + Animaciones activas (Audio Demo V1):**
   - Al navegar a `administracion`, aplicar `document.body.classList.add('kp-mode-msp')` y quitar `kp-mode-community`.
   - En vistas comunitarias (`resumen`, `huertos`, `huerto`, `retos`, `actividades`, `foro`, `bodega`), aplicar `kp-mode-community` con barra de progreso XP (`.kp-xp-bar`), tarjetas de misiones (`.kp-mission-card`) y **activar animaciones reales con GSAP/Lottie** (respetando `prefers-reduced-motion`) al sembrar, registrar labor, reclamar reto o rotar ciclo.
2. **Registro con 3 Consentimientos Obligatorios (`auth.js`):**
   - Agregar 3 checkboxes obligatorios en el modal de registro (usando los textos de Nayia en `TEXTOS_LEGALES_Y_FUENTES_V2.md`):
     1. Acepto los **Términos y Condiciones de Uso** *(botón/enlace «Leer» abre modal)*
     2. Acepto la **Política de Uso de Datos Personales** *(botón/enlace «Leer» abre modal)*
     3. Acepto las **Reglas de Participación en el Foro** *(botón/enlace «Leer» abre modal)*
   - Enviar `{ acceptedTerms, acceptedPrivacy, acceptedForumRules }` a `POST /api/auth/register`. Si falta alguno, bloquear con mensaje específico sin borrar lo escrito.
3. **Mapa del Ecuador con Huertos (`map-ecuador.js`):**
   - Crear pestaña/sección accesible públicamente y desde el panel: **«Mapa de Huertos (Ecuador)»**.
   - Consumir `GET /api/huertos/mapa` y renderizar un **mapa interactivo real del Ecuador** (con silueta geográfica SVG precisa de Ecuador continental + Galápagos con proyección lat/lon `[-5.5..2.1, -92.5..-74.5]` — 100% compatible con CSP y offline — o Leaflet servido desde `/vendor/leaflet`).
   - Mostrar pines (`.kp-map-pin`) con filtro por provincia y tipo de suelo; al hacer clic en un pin abrir tarjeta emergente (`.kp-map-popup`) con nombre, comunidad, ubicación, tipo de huerto, cerca, cultivos activos y botón para visitar el huerto.
4. **Propuesta Comunitaria de Plantas + Bandeja de Autorización MSP (`catalog.js` — Audio Demo V1):**
   - En el Catálogo Botánico, habilitar para cualquier `USUARIO` autenticado el botón **«Proponer nueva planta al MSP»** que envía `POST /api/plantas/propuestas` e informa que quedó en revisión técnica.
   - En el panel **Administración (MSP)**, añadir la sección **«Propuestas de Plantas Pendientes»** (`GET /api/admin/plantas/propuestas`) con botones **Autorizar y Publicar** / **Rechazar con motivo** (`PATCH /api/admin/plantas/:id/autorizar`).
5. **Huerto Virtual 2D Mejorado + Mini-Catálogo Dinámico y Rotación de Ciclos (`virtual-grid.js` — Audio Demo V1):**
   - En el configurador de huerto, cambiar el selector de cerca a los 5 tipos oficiales (`CERCA_VIVA`, `MADERA`, `MALLA`, `PIEDRA`, `NINGUNA`) aplicando `.fence-${garden.fence}` al contenedor `.garden-plot-shell`.
   - En cada casilla ocupada mostrar claramente el **ciclo de crecimiento** (`.stage-${crop.stage}`, `.kp-growth-bar` con `25%`/`50%`/`75%`/`100%`, `.kp-growth-pill`, badge de duración `.kp-cycle-badge` ej. `Ciclo: 3 meses` e imagen/ilustración de la planta).
   - Separar visualmente mediante pestañas (`.kp-garden-tabs`):
     1. **Tablero 2D (Espejo Digital)**
     2. **Mis Plantas Activas del Huerto (Mini-catálogo)** — muestra cada planta activa, su etapa, duración y botón **«Finalizar ciclo / Rotar casilla»** (`.kp-rotate-btn`) que abre modal para archivar el ciclo y opcionalmente elegir de inmediato una **planta recomendada compatible con el suelo** (`POST /api/huertos/:id/cultivos/:cropId/rotar`).
     3. **Historial de Ciclos Cosechados** (`GET /api/huertos/:id/cultivos/historial`) mostrando las plantas anteriores, fecha de cierre y evidencias conservadas.
6. **Actividades Completas (8 Labores + Horas Trabajadas) (`activities.js`):**
   - Habilitar en el selector las 9 opciones (`Preparación`, `Siembra`, `Riego`, `Cuidados de crecimiento`, `Baño de las plantas`, `Cosecha`, `Limpieza`, `Secado`, `Empaquetado`) + campo numérico **Horas trabajadas** (`0.25` a `12`).
   - Validar en cliente antes de subir que la foto sea JPG/PNG/WEBP y `<= 5 MB`, mostrando un mensaje claro y completo (y si el servidor responde `413`/`400`, mostrar `data.error` completo).
7. **Foro con Moderación (`forum.js`):**
   - Mostrar banner con resumen y enlace a las **Reglas de Participación**.
   - Agregar botón **«Reportar»** en publicaciones y comentarios (`POST /api/foro/reportes`).
   - Agregar pestaña **«Moderación del Foro»** visible solo para `ADMINISTRADOR` (`GET /api/admin/foro/reportes` y acciones Ocultar / Cerrar hilo / Eliminar / Descartar).
8. **Bodega («El Resguardo») (`warehouse.js`):** añadir la 4.ª categoría **`IMPLEMENTOS`** en alta, edición y filtros.
9. **Saberes Ancestrales y Fuentes de Información (`sources.js`):** crear vista accesible en menú y footer con guía educativa de saberes ancestrales y listado completo de **Fuentes de información** (textos de Nayia).

### Tarea 4 — Documentación Frontend
Aporta las librerías y decisiones frontend en `documentos-v2/03-herramientas-tecnologias/HERRAMIENTAS_Y_TECNOLOGIAS_V2.md`.

## 3. Verificación obligatoria antes de abrir PR
- Cero errores en consola del navegador (`Console` limpia).
- `node --check` en verde sobre todos los archivos `.js` de `codigo-v2/public/`.
- Verificación visual rápida en `1920px`, `1366px`, `768px` y `390px` en modo claro y modo oscuro.
