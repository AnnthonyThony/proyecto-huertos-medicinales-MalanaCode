# Arquitectura y Diseño V2 — Kawsapacha (MalanaCode)

- **Proyecto:** Kawsapacha: Huertos Medicinales Comunitarios
- **Versión:** 2 (ISO/IEC 25010:2023)
- **Responsable:** Ángel Barahona — Diseñador (Arquitectura, Datos y UI/UX)
- **Rama:** `design/arquitectura-ui`
- **Fecha:** 2026-12-14
- **Estado:** Versión final para entrega V2

> Fuente de verdad técnica: `documentos-v2/00-gestion-proyecto/specs-por-rol/00_CONTRATO_COMPARTIDO_V2.md` y `03_SPEC_ANGEL_DISENADOR.md`. Documento alineado al stack real y al contrato compartido V2 del equipo MalanaCode.

---

## 1. Arquitectura Lógica de 3 Capas Modularizada (V2)

### 1.1 Objetivo de la arquitectura
La arquitectura de Kawsapacha V2 se organiza en **3 capas** (Presentación, Lógica de Negocio y Persistencia) para mejorar la **mantenibilidad, seguridad, trazabilidad y flexibilidad** del producto respecto a V1.

Objetivos de diseño:
- **Modularizar** frontend y backend para reducir acoplamiento y facilitar cambios por rol (sin romper el trabajo del equipo).
- **Separar responsabilidades**: interfaz/UI, reglas de negocio/seguridad y persistencia de datos.
- **Asegurar trazabilidad V2** con el contrato compartido (nombres de API, campos y clases CSS) y con ISO/IEC 25010:2023.
- **Soportar operación segura** en producción (HTTPS detrás de Nginx, CSP estricta, JWT en cookie `HttpOnly`, validación de uploads).
- **Conservar compatibilidad** de datos V1 mediante cambios aditivos (migraciones Prisma y reglas de compatibilidad).

### 1.2 Diagrama de arquitectura (Mermaid)
```mermaid
%%{init: {"theme":"base","themeVariables":{"fontSize":"20px","lineColor":"#5f7a6d","primaryTextColor":"#173d31"},"flowchart":{"curve":"basis","nodeSpacing":60,"rankSpacing":60,"padding":14,"htmlLabels":true,"useMaxWidth":true}}}%%
flowchart TB
  U["Usuario comunidad"]:::actor
  ADM["Administrador MSP"]:::actor

  subgraph P["CAPA 1: PRESENTACION (Frontend Web)"]
    direction LR
    UI["HTML5 + CSS3<br/>index.html / css / assets"]
    JS["JS modular<br/>app.js + js/modules"]
    LIB["Bootstrap 5.3.7<br/>Bootstrap Icons 1.13.1<br/>GSAP 3.15.1 + Lottie local"]
  end

  subgraph N["CAPA 2: LOGICA DE NEGOCIO (Node.js + Express 4.21.2)"]
    direction TB
    SRV["server.js"]
    MID["middlewares<br/>JWT cookie HttpOnly, RBAC, Helmet CSP,<br/>rate-limit, Multer + Sharp, errores HTTP"]
    API["routes / controllers / services / domain<br/>reglas de negocio, ciclo lunar, puntos, validaciones"]
    SRV --> MID --> API
  end

  subgraph D["CAPA 3: PERSISTENCIA E INFRAESTRUCTURA"]
    direction LR
    ORM["Prisma ORM 6.14.0<br/>migraciones aditivas"]
    DB[("PostgreSQL 16")]
    UP[("Volumen /uploads<br/>evidencias WebP")]
    INF["Docker Compose<br/>Nginx HTTPS/TLS"]
  end

  U -->|HTTPS| INF
  ADM -->|HTTPS| INF
  INF -->|reverse proxy| SRV
  UI --> JS
  JS -->|fetch /api JSON o FormData| SRV
  API --> ORM --> DB
  API --> UP
  INF --- SRV
  INF --- DB

  classDef actor fill:#f4f8f5,stroke:#567465,color:#173d31;
```

### 1.3 Capa de Presentación (Frontend)
**Responsabilidad:** interacción con visitantes, usuarios comunitarios y administrador MSP; visualización de información; captura de formularios; experiencia responsive y accesible.

**Componentes reales del proyecto (V2):**
- `codigo-v2/public/index.html`: estructura HTML5 semántica de la SPA/vistas.
- `codigo-v2/public/css/`: estilos base (`kawsapacha-v2.css`) y capa visual modular V2 (`kawsapacha-v2-playable.css`) para doble personalidad visual, cercas, ciclo de crecimiento, mapa y responsive.
- `codigo-v2/public/js/modules/`: módulos frontend por funcionalidad (separación de responsabilidades en UI).
- `codigo-v2/public/js/app.js`: inicialización/orquestación de la interfaz.
- `codigo-v2/public/assets/`: recursos gráficos locales (SVG/WebP/imágenes optimizadas).
- Librerías locales/permitidas por stack: **Bootstrap 5.3.7**, **Bootstrap Icons 1.13.1**, **GSAP 3.15.1** y **Lottie local**.

**Decisiones de diseño (frontend):**
- **CSP estricta** (`scriptSrc: ["'self'"]`): no se usan scripts CDN externos ni `onclick` inline.
- **Doble personalidad visual**: `body.kp-mode-msp` (formal/admin MSP) y `body.kp-mode-community` (jugable/comunidad).
- **Inclusividad/adaptabilidad**: modo claro/oscuro, breakpoints 1920/1366/768/390, foco visible y `prefers-reduced-motion`.
- **Comunicación con backend**: peticiones `fetch` a API REST (`/api/*`) con JSON/FormData según el caso.

### 1.4 Capa de Lógica de Negocio (Backend)
**Responsabilidad:** aplicar reglas de negocio, seguridad, validaciones, autorización por rol/permiso y orquestar casos de uso.

**Estructura modular (V2):**
- `src/server.js`: punto de entrada del servidor Express; configura app y monta middlewares/rutas.
- `src/config/`: configuración de entorno, Prisma/DB, seguridad (Helmet/CSP), carga y utilidades de infraestructura.
- `src/middlewares/`: autenticación JWT (cookie `HttpOnly`), autorización por rol/permisos, carga/procesamiento de imágenes (Multer + Sharp), manejo de errores HTTP.
- `src/routes/`: definición de endpoints REST por módulo.
- `src/controllers/`: capa HTTP (entrada/salida), validación de request y códigos de respuesta.
- `src/services/`: lógica de aplicación y operaciones transaccionales (Prisma) por caso de uso.
- `src/domain/`: reglas de negocio puras/reutilizables (ciclo lunar, permisos, puntaje/niveles, validaciones de dominio).

**Seguridad y calidad técnica (backend):**
- Node.js 22 (compatible >= 20) + Express 4.21.2.
- `helmet` (incluye CSP), `express-rate-limit`, `cookie-parser`.
- JWT en cookie `HttpOnly` + `bcryptjs` para contraseñas.
- Multer + Sharp para validación/procesamiento seguro de imágenes (WebP) y control de tamaño.
- Respuestas de error JSON consistentes en español (contrato de API).

### 1.5 Capa de Datos (Persistencia)
**Responsabilidad:** almacenar datos de negocio de forma consistente, auditable y escalable; conservar evidencias subidas.

**Componentes:**
- **PostgreSQL 16**: base de datos relacional principal.
- **Prisma ORM 6.14.0**: acceso a datos tipado, esquema y migraciones aditivas (`codigo-v2/prisma/`).
- **`/uploads` (volumen persistente)**: almacenamiento de evidencias/fotos procesadas (fuera de la BD).
- **Docker Compose**: orquestación de servicios `app` + `db` en entorno reproducible.
- **Nginx HTTPS/TLS**: reverse proxy y terminación TLS en despliegue.

**Decisiones de persistencia (V2):**
- Migraciones **no destructivas** (compatibilidad con datos V1).
- Reglas de negocio reforzadas en datos cuando aplica (ej. índice único parcial de `Crop` activo por casilla).
- Trazabilidad con `AuditLog` y estados de revisión/moderación.

### 1.6 Decisiones de diseño y calidad (resumen)
| Decisión | Implementación en V2 | Beneficio (ISO/IEC 25010) |
|---|---|---|
| Arquitectura modular en 3 capas | Frontend modular + backend `config/middlewares/routes/controllers/services/domain` + BD separada | Mantenibilidad, Modificabilidad, Capacidad de prueba |
| Contrato compartido único | Nombres exactos de rutas/campos/clases en `00_CONTRATO_COMPARTIDO_V2.md` | Interoperabilidad interna del equipo, reducción de defectos de integración |
| Seguridad por capas | Helmet CSP, rate-limit, JWT cookie `HttpOnly`, bcryptjs, RBAC/permisos, validación de uploads | Seguridad (confidencialidad, integridad, autenticidad) |
| Separación de reglas de negocio | `domain/` + `services/` + restricciones de BD | Fiabilidad y consistencia funcional |
| Adaptabilidad e inclusión | Tema claro/oscuro, responsive 4 breakpoints, `:focus-visible`, `prefers-reduced-motion` | Capacidad de interacción, Accesibilidad, Flexibilidad |
| Despliegue reproducible | Docker Compose + Nginx TLS + PostgreSQL/volúmenes | Fiabilidad operativa, Portabilidad/instalabilidad |
| Trazabilidad y auditoría | `AuditLog`, estados de validación/moderación, PRs por rol | Responsabilidad, Analizabilidad |

---

## 2. Modelo Entidad-Relación (ER) V2

### 2.1 Diagrama ER (Mermaid)
> Diagrama lógico V2 (fuente de verdad: `00_CONTRATO_COMPARTIDO_V2.md`; referencia de base V1: `codigo-v2/prisma/schema.prisma`).
> Nota: los campos marcados como **(V2)** son adiciones acordadas para la Versión 2 (migraciones aditivas, no destructivas).

```mermaid
%%{init: {"theme":"base","themeVariables":{"fontSize":"18px","lineColor":"#5f7a6d","primaryTextColor":"#173d31"},"er":{"useMaxWidth":true}}}%%
erDiagram
  USER ||--o{ COMMUNITY : posee
  USER ||--o{ COMMUNITY_MEMBER : integra
  COMMUNITY ||--o{ COMMUNITY_MEMBER : tiene
  COMMUNITY ||--o{ GARDEN : gestiona
  USER ||--o{ GARDEN : crea
  USER ||--o{ PLANT : propone
  USER ||--o{ PLANT : revisa
  GARDEN ||--o{ CROP : contiene
  PLANT ||--o{ CROP : se_siembra
  CROP ||--o{ ACTIVITY : registra
  USER ||--o{ ACTIVITY : realiza
  USER ||--o{ ACTIVITY : valida

  USER {
    string id PK
    string role "ADMINISTRADOR|USUARIO"
    string level
    datetime acceptedTermsAt "V2"
    datetime acceptedPrivacyAt "V2"
    datetime acceptedForumRulesAt "V2"
  }
  COMMUNITY {
    string id PK
    string name UK
    string ownerId FK
  }
  COMMUNITY_MEMBER {
    string id PK
    string userId FK
    string communityId FK
    string permissions "11 permisos"
  }
  GARDEN {
    string id PK
    string communityId FK
    string createdById FK
    string fence "V2 + compat SI/NO"
    string status
  }
  PLANT {
    string id PK
    string scientific UK
    string status "V2 PlantStatus"
    boolean verified
    string proposedById FK "V2"
    string reviewedById FK "V2"
    int cycleMonths "V2"
  }
  CROP {
    string id PK
    string gardenId FK
    string plantId FK
    string cell
    boolean active "V2"
    datetime finishedAt "V2"
    string rotationNote "V2"
  }
  ACTIVITY {
    string id PK
    string cropId FK
    string volunteerId FK
    string reviewedById FK
    string task "8 labores + riego"
    float hoursWorked "V2"
    string status
  }
```

```mermaid
%%{init: {"theme":"base","themeVariables":{"fontSize":"18px","lineColor":"#5f7a6d","primaryTextColor":"#173d31"},"er":{"useMaxWidth":true}}}%%
erDiagram
  USER ||--o{ FORUM_POST : publica
  FORUM_CATEGORY ||--o{ FORUM_POST : clasifica
  COMMUNITY ||--o{ FORUM_POST : contextualiza
  FORUM_POST ||--o{ FORUM_COMMENT : tiene
  USER ||--o{ FORUM_COMMENT : comenta
  USER ||--o{ FORUM_REPORT : reporta
  USER ||--o{ FORUM_REPORT : modera
  FORUM_POST ||--o{ FORUM_REPORT : recibe
  FORUM_COMMENT ||--o{ FORUM_REPORT : recibe
  COMMUNITY ||--o{ INVENTORY_ITEM : administra
  INVENTORY_ITEM ||--o{ INVENTORY_MOVEMENT : mueve
  USER ||--o{ INVENTORY_MOVEMENT : responsable
  USER ||--o{ AUDIT_LOG : genera
  COMMUNITY ||--o{ AUDIT_LOG : asocia

  FORUM_POST {
    string id PK
    string authorId FK
    string categoryId FK
    string communityId FK
    boolean hidden "V2"
    string hiddenReason "V2"
  }
  FORUM_COMMENT {
    string id PK
    string postId FK
    string authorId FK
    boolean hidden "V2"
    string hiddenReason "V2"
  }
  FORUM_REPORT {
    string id PK "V2"
    string reporterId FK
    string postId FK "nullable"
    string commentId FK "nullable"
    string status "PENDIENTE/RESUELTO/DESCARTADO"
    string reviewedById FK
  }
  INVENTORY_ITEM {
    string id PK
    string communityId FK
    string category "HERRAMIENTAS|IMPLEMENTOS|SEMILLAS|ABONOS"
    float quantity
  }
  INVENTORY_MOVEMENT {
    string id PK
    string itemId FK
    string responsibleUserId FK
    float quantity
  }
  AUDIT_LOG {
    string id PK
    string userId FK
    string communityId FK
    string action
    string entityType
  }
  USER {
    string id PK
    string role
  }
  COMMUNITY {
    string id PK
    string name
  }
  FORUM_CATEGORY {
    string id PK
    string name
    string slug UK
  }
```

**Restricción clave V2 (Crop / rotación de ciclos):** se reemplaza la unicidad rígida de `@@unique([gardenId, cell])` por un **índice único parcial** para permitir historial:
`CREATE UNIQUE INDEX "Crop_gardenId_cell_active_key" ON "Crop"("gardenId", "cell") WHERE "active" = true;`
Esto permite **solo 1 cultivo activo por casilla**, manteniendo múltiples cultivos históricos (`active=false`) para trazabilidad y "Historial de ciclos".

### 2.2 Diccionario de cambios V1 -> V2
| Modelo/Enum | Cambio V2 | Motivo / Regla de compatibilidad |
|---|---|---|
| `User` | `acceptedTermsAt DateTime`, `acceptedPrivacyAt DateTime`, `acceptedForumRulesAt DateTime` | Consentimientos obligatorios en registro nuevo (términos, datos personales, reglas del foro). Nulos permitidos para cuentas históricas V1. |
| `PlantStatus` (nuevo) | `PENDIENTE`, `APROBADA`, `RECHAZADA` | Soporta flujo de propuesta comunitaria y autorización técnica del Administrador MSP. |
| `Plant` | `status PlantStatus @default(APROBADA)`, `proposedById String`, `reviewedById String`, `reviewNote String`, `cycleMonths Int @default(3)` | Plantas V1 quedan `APROBADA`. Propuestas de usuario nacen `PENDIENTE` y `verified=false`; aprobación MSP cambia a `APROBADA` y `verified=true`. |
| `Garden` | `fence` admite `CERCA_VIVA`, `MADERA`, `MALLA`, `PIEDRA`, `NINGUNA` | Mantiene compatibilidad de lectura/visualización con valores históricos `SI` y `NO`. |
| `Crop` | `active Boolean @default(true)`, `finishedAt DateTime`, `rotationNote String` | Habilita mini-catálogo activo + rotación de ciclos + historial sin perder evidencias/puntos. |
| `Crop` (índice) | Reemplazo de `@@unique([gardenId, cell])` por índice único parcial SQL `(gardenId, cell) WHERE active=true` | Permite conservar cultivos históricos en la misma casilla y asegurar una sola siembra activa por celda. |
| `TaskType` | Añade `BANO_PLANTAS`, `LIMPIEZA`, `SECADO`, `EMPAQUETADO` (mantiene existentes) | Cubre las 8 labores MSP + riego con validación lunar en dominio. |
| `Activity` | `hoursWorked Float` | Registra horas trabajadas (validación 0.25 a 12) para trazabilidad y bonificación documentada. |
| `ForumPost` / `ForumComment` | `hidden Boolean @default(false)`, `hiddenReason String` | Moderación sin borrado destructivo; contenido oculto no visible a usuarios comunes. |
| `ForumReport` (nuevo) | `id`, `reporterId`, `postId`, `commentId`, `reason`, `status`, `reviewedById`, `reviewNote`, `createdAt`, `reviewedAt` | Gestión de reportes del foro y trazabilidad de moderación (auditoría de creación/revisión). |
| `INVENTORY_CATEGORIES` (dominio) | Incluye `IMPLEMENTOS` | Bodega comunitaria "El Resguardo" con 4 categorías oficiales: herramientas, implementos, semillas, abonos. |

### 2.3 Notas de compatibilidad y migración (no destructiva)
- **Migraciones aditivas:** todos los cambios V2 se plantean como columnas/tablas/enum values nuevos; no se eliminan datos históricos V1.
- **Usuarios V1:** los consentimientos nuevos quedan en `NULL` para cuentas existentes y se exigen obligatoriamente en nuevos registros (`/api/auth/register`).
- **Plantas V1:** se inicializan como `status = APROBADA` y conservan su estado de verificación; las propuestas nuevas de comunidad entran como `PENDIENTE`.
- **Cercas (`Garden.fence`):** se aceptan valores nuevos (`CERCA_VIVA`, `MADERA`, `MALLA`, `PIEDRA`, `NINGUNA`) y se mantiene compatibilidad visual/lógica con `SI`/`NO`.
- **Rotación de cultivos (`Crop`):** al cerrar un ciclo se marca `active=false`, se guarda `finishedAt` y `rotationNote`; no se borran actividades ni evidencias asociadas. La nueva siembra crea otro `Crop` activo en la misma `cell`.
- **Índice parcial de `Crop`:** la unicidad se aplica solo a cultivos activos (`WHERE active=true`), evitando choque con historial.
- **Foro:** la moderación usa `hidden/hiddenReason` y `ForumReport` para conservar evidencia y seguimiento; se recomienda registrar acciones en `AuditLog`.
- **Bodega:** la categoría `IMPLEMENTOS` se incorpora al catálogo de categorías válidas sin afectar registros previos.

---

## 3. Diseño de Interfaces (UI/UX), Doble Personalidad Visual e Inclusividad

### 3.1 Principios de diseño aplicados
- **Claridad y jerarquía visual:** la información crítica (estado del huerto, etapa de crecimiento, acciones disponibles) se prioriza con etiquetas, barras y contraste.
- **Consistencia:** se reutilizan componentes y nombres de clases del contrato compartido para evitar discrepancias entre diseño, frontend y backend.
- **Feedback inmediato:** estados visuales para etapas, badges, pines activos y botones de acción (incluida micro-animación `.kp-fx-pop` con respeto a `prefers-reduced-motion`).
- **Prevención de errores:** separación visual de contextos (MSP vs comunidad; catálogo general vs mini-catálogo/historial) y etiquetas explícitas de estado/ciclo/cerca.
- **Accesibilidad e inclusión (ISO/IEC 25010):** contraste WCAG AA, foco visible, objetivos táctiles mínimos, responsive en 4 dispositivos y soporte de tema claro/oscuro.

### 3.2 Doble personalidad visual (retroalimentación profesora / Audio V1)
La retroalimentación de V1 indicó que el panel MSP funciona bien en formato formal, pero la experiencia comunitaria debía sentirse más "jugable". Por eso V2 define dos modos visuales explícitos (mismo producto, distinta personalidad según contexto):

#### 3.2.1 Modo MSP (formal / institucional) - `body.kp-mode-msp`
**Uso previsto:** panel administrativo / validación MSP / gestión técnica.

**Decisiones visuales:**
- Paleta sobria (verde bosque oscuro, grises/neutros, superficies limpias) para lectura y control.
- Componentes tipo tablero técnico (tarjetas, tablas, badges) con sombras discretas y bordes suaves.
- Botones/estados con colores institucionales y alto contraste para tareas de revisión/aprobación.
- Prioriza legibilidad, densidad informativa y sensación de confianza (no lúdica).

**Clases/elementos de soporte:** `body.kp-mode-msp` + estilos de tarjetas/tablas/botones en la capa `codigo-v2/public/css/kawsapacha-v2-playable.css`.

#### 3.2.2 Modo Comunidad (jugable / gamificado) - `body.kp-mode-community`
**Uso previsto:** vista de comunidad/voluntarios, huerto 2D, misiones y seguimiento de progreso.

**Decisiones visuales:**
- Paleta botánica viva (verdes, esmeralda, sol/tierra/terracota) para transmitir cercanía y motivación.
- Tarjetas con mayor relieve y jerarquía visual para "sentirse jugando" sin perder claridad.
- Gamificación visible: barra XP, medallas desbloqueadas, tarjetas de misión y feedback de logro.
- Micro-animación de recompensa (`.kp-fx-pop`) para eventos como ganar puntos/sembrar/completar (desactivable por `prefers-reduced-motion`).

**Clases/elementos de soporte (contrato):** `body.kp-mode-community`, `.kp-xp-bar`, `.kp-badge-unlocked`, `.kp-mission-card`, `.kp-fx-pop`.

### 3.3 Visibilidad del ciclo de crecimiento (4 etapas)
El tablero 2D debe mostrar el progreso fenológico **directamente en la casilla** (sin abrir modal), respondiendo a la retroalimentación de V1.

| Etapa | Progreso | Clase CSS | Tratamiento visual (resumen) |
|---|---:|---|---|
| Preparación | 25% | `.stage-PREPARACION` | Fondo ámbar/tierra con textura suave de surcos; estado "suelo preparado". |
| Siembra | 50% | `.stage-SIEMBRA` | Tono verde claro con acento de brote; estado "semilla/brote emergente". |
| Crecimiento | 75% | `.stage-CRECIMIENTO` | Tono esmeralda con aro visual de actividad (rojo/verde) para indicar expansión de la planta. |
| Cosecha | 100% | `.stage-COSECHA` | Tono dorado con brillo sutil; estado "madura/lista para cosechar o rotar". |

**Indicadores visibles en casilla (sin abrir modal):**
- `.kp-growth-bar`: barra de progreso fenológico (25/50/75/100 según etapa).
- `.kp-growth-pill`: etiqueta/píldora de etapa y porcentaje (legible en claro/oscuro).

**Resultado esperado:** el usuario identifica en segundos en qué fase está cada planta y qué casillas están listas para cosecha/rotación.

### 3.4 Representación visual de tipo de huerto y tipo de cerca
Se diferencia visualmente el cerramiento del huerto en el tablero 2D (sobre `.garden-plot-shell`) para mejorar comprensión del contexto físico del huerto.

| Cerca (valor) | Clase CSS | Compatibilidad | Tratamiento visual |
|---|---|---|---|
| `CERCA_VIVA` | `.fence-CERCA_VIVA` | - | Borde verde orgánico (seto vivo) con patrón frondoso y etiqueta superior. |
| `MADERA` | `.fence-MADERA` | `.fence-SI` | Borde marrón tipo listones/madera rústica; fallback histórico `SI`. |
| `MALLA` | `.fence-MALLA` | - | Borde gris metálico con patrón de malla protectora. |
| `PIEDRA` | `.fence-PIEDRA` | - | Borde piedra/pircado andino (textura pétrea y relieve). |
| `NINGUNA` | `.fence-NINGUNA` | `.fence-NO` | Borde punteado abierto (sin cerramiento); fallback histórico `NO`. |

**Tipología de huerto (distintivo visual):** además de la cerca, la UI debe mostrar la tipología (`En tierra`, `Vertical`, `Recipientes`, `Colgante`) mediante etiqueta/icono en la cabecera o ficha del huerto (misma tarjeta del tablero/mapa), manteniendo consistencia con el campo `architecture` y el diseño responsive.

### 3.5 Mapa del Ecuador con huertos
El mapa permite ubicar huertos y consultar su estado de forma rápida (HU-008), con enfoque inclusivo y claro.

**Clases de contrato:**
- `.kp-ecuador-map-shell`: contenedor general del mapa y sus paneles auxiliares.
- `.kp-map-canvas`: área de renderizado del mapa (imagen/SVG/canvas).
- `.kp-map-pin`: pin de ubicación del huerto; soporta estado activo con pulso suave (`.is-active` / `[data-status="ACTIVO"]`).
- `.kp-map-popup`: tarjeta emergente con datos clave (nombre, comunidad, provincia/parroquia, estado, cultivos activos).
- `.kp-map-legend`: leyenda de estados/colores.

**Criterios UX:** pines visibles, contraste suficiente, popup legible en móvil (pasa a flujo estático en pantallas pequeñas) y animación de pulso desactivada con `prefers-reduced-motion`.

### 3.6 Separación Catálogo General MSP vs. Mini-catálogo del Huerto
Para responder al audio de V1, se separa claramente la consulta del catálogo general de la gestión de plantas activas del huerto:

- **Catálogo General MSP:** consulta de plantas aprobadas (referencia oficial).
- **Mis Plantas Activas del Huerto (mini-catálogo):** solo cultivos activos de la parcela, con estado/ciclo visible.
- **Historial de ciclos:** cultivos finalizados/rotados (trazabilidad sin perder evidencias).

**Clases de contrato:**
- `.kp-garden-tabs`: pestañas de navegación entre vistas.
- `.kp-cycle-badge`: duración/estado de ciclo (ej. "Ciclo: 3 meses").
- `.kp-rotate-btn`: acción "Finalizar ciclo y rotar".
- `.kp-history-card`: tarjeta de historial de ciclos finalizados.

### 3.7 Inclusividad y adaptabilidad (ISO/IEC 25010:2023)
**Dispositivos objetivo (responsive):** 1920px (escritorio), 1366px (laptop), 768px (tableta), 390px (celular).

**Temas:**
- Claro: `:root` / `[data-theme="light"]`
- Oscuro: `[data-theme="dark"]`

**Accesibilidad implementada en diseño/CSS:**
- Contraste objetivo **WCAG AA >= 4.5:1** en texto y controles clave.
- Foco visible de teclado con `:focus-visible`.
- Objetivos táctiles mínimos de **40px** (botones/controles, incluido `.kp-rotate-btn`).
- Respeto a `prefers-reduced-motion` (desactiva animaciones como `.kp-fx-pop` y pulso de pines).

**Adaptabilidad de contenido:** mapa, pestañas, cards y botones se reorganizan en tablet/móvil (apilado, ancho completo en acciones principales, popup de mapa en flujo estático en pantallas pequeñas).

---

## 4. Trazabilidad con requisitos y calidad
| Decisión de diseño / UI | Evidencia en diseño (este doc / CSS) | HU relacionadas | Característica ISO/IEC 25010 |
|---|---|---|---|
| Doble personalidad (MSP formal / Comunidad jugable) | `body.kp-mode-msp`, `body.kp-mode-community`, `.kp-xp-bar`, `.kp-badge-unlocked`, `.kp-mission-card`, `.kp-fx-pop` | HU-012, HU-016 | Capacidad de interacción, Adecuación funcional |
| Ciclo de crecimiento visible en casilla (25/50/75/100) | `.stage-PREPARACION/SIEMBRA/CRECIMIENTO/COSECHA`, `.kp-growth-bar`, `.kp-growth-pill` | HU-011, HU-016 | Capacidad de interacción, Fiabilidad (comprensión del estado) |
| Diferenciación de tipo de cerca e identidad del huerto | `.fence-CERCA_VIVA/MADERA/MALLA/PIEDRA/NINGUNA` (+ `.fence-SI/.fence-NO`) sobre `.garden-plot-shell` | HU-011 | Capacidad de interacción, Adecuación funcional |
| Mapa de huertos en Ecuador con estado visible | `.kp-ecuador-map-shell`, `.kp-map-canvas`, `.kp-map-pin`, `.kp-map-popup`, `.kp-map-legend` | HU-008 | Capacidad de interacción, Flexibilidad |
| Separación catálogo general / mini-catálogo / historial y rotación | `.kp-garden-tabs`, `.kp-cycle-badge`, `.kp-rotate-btn`, `.kp-history-card` | HU-017, HU-018 | Adecuación funcional, Capacidad de interacción |
| Inclusividad visual y accesibilidad operable | `:focus-visible`, targets >= 40px, contraste AA, `prefers-reduced-motion`, temas claro/oscuro | HU-016 | Capacidad de interacción (Accesibilidad), Flexibilidad |
| Responsive en 4 dispositivos | Media queries 1920/1366/768/390 en `kawsapacha-v2-playable.css` | HU-016 | Flexibilidad (Adaptabilidad), Capacidad de interacción |
| Modularidad de capa visual (sin romper frontend existente) | `kawsapacha-v2-playable.css` separado de `kawsapacha-v2.css` | HU-016 | Mantenibilidad (Modularidad/Modificabilidad) |

---

## 5. Anexos y estado de cierre
- [x] Exportar este documento a `ARQUITECTURA_Y_DISENO_V2.pdf`
- [x] Diagramas Mermaid integrados en arquitectura y modelo ER V2
- [x] Mecanismos UI implementados (modo MSP vs Comunidad, cercas, ciclo 25%–100%, mapa Ecuador, mini-catálogo e historial)
- [x] Herramienta exacta de IA de Ángel Barahona reportada al coordinador/PM (OpenCode; este chat) para consolidación en `DECLARACION_USO_IA_V2.md`
