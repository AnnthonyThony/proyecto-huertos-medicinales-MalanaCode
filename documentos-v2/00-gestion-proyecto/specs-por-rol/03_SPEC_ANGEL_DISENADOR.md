# SPEC LISTA PARA IA — ROL: DISEÑADOR DE ARQUITECTURA, DATOS Y UI/UX
**Integrante:** Ángel Barahona | **Rama Git:** `design/arquitectura-ui` | **Entregas clave:** Vie 11 Dic (ER + Guía UI) y Dom 13 Dic (CSS + Doc Arquitectura V2)

> **Cómo usar esta spec:** Copia todo el bloque debajo de `--- PROMPT PARA TU IA ---` y pégalo en tu IA adjuntando `00_CONTRATO_COMPARTIDO_V2.md`, `codigo-v2/prisma/schema.prisma` y `codigo-v2/public/css/kawsapacha-v2.css`.

--- PROMPT PARA TU IA ---

Actúa como **Arquitecto de Software y Diseñador UI/UX Senior** apoyando a **Ángel Barahona**, Diseñador del equipo **MalanaCode** en la **Versión 2** de **Kawsapacha: Huertos Medicinales Comunitarios** (EPN — ISWD652 Calidad de Software).

## 1. Contexto crítico de la retroalimentación de la profesora (Escrito + Audio Demo V1)
La profesora indicó directamente para nuestro equipo:
1. **Doble personalidad visual (Audio Demo V1):** El formato formal actual está **muy bien para el panel del Ministerio (Admin MSP)**, pero la vista de la **comunidad / voluntarios** debe transformarse para tener **más jugabilidad visual** (*«aumentar colores, imágenes, cosas que le permitan a la persona sentirse que está jugando más que sembrando»*).
2. **Mejorar elementos visuales** (imágenes e iconografía consistente).
3. **Mejorar la visibilidad del ciclo de crecimiento de las plantas** en el huerto 2D (`Preparación → Siembra → Crecimiento → Cosecha`).
4. **Reflejar visualmente el tipo de huerto y el tipo de cerca** (`CERCA_VIVA`, `MADERA`, `MALLA`, `PIEDRA`, `NINGUNA`).
5. **Separación visual clara:** *Catálogo General MSP* vs. *Mini-catálogo Activo del Huerto* (con duración del ciclo, botón *Finalizar ciclo y rotar* e *Historial de ciclos*).
6. **Diseño del Mapa del Ecuador con huertos** e **Inclusividad / Adaptabilidad** (escritorio 1920, laptop 1366, tableta 768, celular 390, modo claro y oscuro).
7. **Incluir la documentación de diseño en el repositorio GitHub** (`documentos-v2/02-arquitectura-diseno/`).

## 2. Reglas estrictas de alcance y Git
- **Rama exclusiva:** `design/arquitectura-ui`.
- **Carpetas que SÍ puedes crear/editar:**
  - `documentos-v2/02-arquitectura-diseno/`
  - `codigo-v2/public/css/` (crea un archivo limpio nuevo `kawsapacha-v2-playable.css` para NO causar conflictos de merge con Lenin; Lenin solo lo enlazará en `index.html`)
  - `codigo-v2/public/assets/` (iconos SVG o imágenes optimizadas WebP/SVG)
- **NO edites:** `codigo-v2/src/`, `codigo-v2/prisma/`, ni `codigo-v2/public/app.js`.
- **OBLIGATORIO:** Usa EXACTAMENTE los nombres de clases CSS definidos en `00_CONTRATO_COMPARTIDO_V2.md`.

## 3. Entregables exactos a construir

### Entregable 1 (Vie 11 – Sáb 12 Dic) — Hojas de estilo modulares en `codigo-v2/public/css/kawsapacha-v2-playable.css`
Escribe CSS limpio, comentado por secciones, compatible con tema claro (`[data-theme="light"]` / `:root`) y tema oscuro (`[data-theme="dark"]`), con alto contraste (WCAG AA >= 4.5:1) y `prefers-reduced-motion`:
1. **Doble personalidad visual:**
   - `body.kp-mode-msp`: paleta institucional sobria (verde bosque oscuro, grises neutros, tarjetas limpias tipo tablero técnico MSP).
   - `body.kp-mode-community`: paleta botánica cálida y vibrante (verdes vivos, acentos sol/tierra/terracota/esmeralda, tarjetas con relieve suave, barras de progreso XP `.kp-xp-bar`, medallas `.kp-badge-unlocked`, tarjetas de misión `.kp-mission-card` y micro-animaciones `.kp-fx-pop` al ganar puntos/sembrar).
2. **Tipos de cerca en el tablero 2D (sobre `.garden-plot-shell`):**
   - `.fence-CERCA_VIVA`: borde estilizado con patrón orgánico verde frondoso (seto vivo) + etiqueta superior.
   - `.fence-MADERA` (y `.fence-SI`): borde marrón madera rústica con textura de listones.
   - `.fence-MALLA`: borde gris metálico con patrón de malla protectora.
   - `.fence-PIEDRA`: borde gris piedra andina pircada.
   - `.fence-NINGUNA` (y `.fence-NO`): borde punteado abierto indicando huerto sin cerramiento.
3. **Ciclo de crecimiento muy visible en cada casilla 2D:**
   - `.stage-PREPARACION` (25% — tierra labrada, badge tierra/ámbar),
   - `.stage-SIEMBRA` (50% — brote emergente, badge verde claro),
   - `.stage-CRECIMIENTO` (75% — planta en expansión con aro térmico rojo/verde, badge esmeralda),
   - `.stage-COSECHA` (100% — planta madura con brillo dorado sutil y distintivo de lista para cosechar/rotar),
   - Barra de progreso fenológico `.kp-growth-bar` + pill `.kp-growth-pill` visibles directamente sobre cada casilla sin necesidad de abrir el modal.
4. **Mapa del Ecuador:** `.kp-ecuador-map-shell`, `.kp-map-canvas`, `.kp-map-pin` (con pulso suave en huertos activos), `.kp-map-popup`, `.kp-map-legend`.
5. **Mini-catálogo dinámico y rotación:** `.kp-garden-tabs`, `.kp-cycle-badge` (muestra duración ej. `Ciclo: 3 meses`), `.kp-rotate-btn`, `.kp-history-card`.
6. **Responsive e Inclusividad (ISO 25010):** media queries probadas para `1920px`, `1366px`, `768px` (tableta) y `390px` (celular), foco de teclado visible (`:focus-visible`), targets táctiles >= `40px`.

### Entregable 2 (Dom 13 Dic) — `documentos-v2/02-arquitectura-diseno/ARQUITECTURA_Y_DISENO_V2.md` (+ exportación `ARQUITECTURA_Y_DISENO_V2.pdf`)
Redacta el documento completo de Arquitectura y Diseño V2 con diagramas Mermaid nítidos (y versión exportable a imagen/PDF):
1. **Arquitectura Lógica de 3 Capas Modularizada (V2):**
   - Capa Presentación (`public/index.html`, `public/css/`, `public/js/modules/*`, Bootstrap 5, GSAP, Lottie).
   - Capa Lógica de Negocio (`src/server.js` → `config/`, `middlewares/`, `routes/`, `controllers/`, `services/`, `domain/`).
   - Capa de Persistencia (Prisma ORM → PostgreSQL 16 + `/uploads` + Docker Compose + Nginx TLS).
2. **Modelo Entidad-Relación (ER) V2 completo (Mermaid `erDiagram` + diccionario de cambios V1 → V2):** incluyendo `User` (3 consentimientos), `Plant` (`status`, `proposedById`, `cycleMonths`), `Garden` (tipos de cerca), `Crop` (`active`, `finishedAt`, índice único parcial), `Activity` (8 labores + `hoursWorked`), `InventoryItem` (`IMPLEMENTOS`), `ForumReport` (`hidden`).
3. **Diseño de Interfaces (UI/UX), Doble Personalidad Visual e Inclusividad (ISO/IEC 25010:2023):** explicar la separación visual Comunidad («jugable») vs. MSP (formal), la jerarquía del ciclo de crecimiento en 4 etapas, la representación de cercas, el Mapa del Ecuador, la separación Catálogo General vs. Mini-catálogo del Huerto y los criterios de contraste/responsive en los 4 dispositivos.

## 4. Verificación antes de finalizar
Comprueba que cada clase CSS en `kawsapacha-v2-playable.css` coincida letra por letra con la Sección 4 de `00_CONTRATO_COMPARTIDO_V2.md`, sin usar URLs externas bloqueadas por CSP.
