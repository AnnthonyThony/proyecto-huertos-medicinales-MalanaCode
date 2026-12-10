# Contrato Técnico y Documental Compartido — Kawsapacha V2 (MalanaCode)

> **INSTRUCCIÓN PARA TODOS LOS INTEGRANTES Y SUS IAs:**
> Este documento es la **Única Fuente de Verdad** para la Versión 2. **Cualquier IA que uses debe respetar estrictamente los nombres de tablas, campos, enums, rutas API, respuestas JSON, clases CSS e IDs de Historias de Usuario y Casos de Prueba definidos aquí**, para evitar conflictos al unir las ramas en `develop`.

---

## 1. Arquitectura Oficial (3 Capas — Stack Real)
1. **Capa de Presentación (Frontend):** HTML5 semántico, CSS3 (modo claro/oscuro), JavaScript vanilla modular (`codigo-v2/public/js/modules/`), Bootstrap 5.3.7, Bootstrap Icons 1.13.1, GSAP 3.15.1 + Lottie local. **Restricción CSP estricta:** `scriptSrc: ["'self'"]` (NO usar `<script>` de CDN externos ni `onclick="..."` inline).
2. **Capa de Lógica de Negocio (Backend):** Node.js 22 (compatible >= 20), Express 4.21.2 (API REST modular en `codigo-v2/src/{config,middlewares,routes,controllers,services,domain}`), Helmet 8.1, `express-rate-limit`, `cookie-parser`, JWT en cookie `HttpOnly`, `bcryptjs`, Multer + Sharp (procesamiento WebP y validación binaria de imágenes).
3. **Capa de Datos (Persistencia):** PostgreSQL 16 + Prisma ORM 6.14.0 (migraciones aditivas en `codigo-v2/prisma/migrations/`) + volumen persistente `/uploads`. Despliegue con Docker & Docker Compose detrás de Nginx HTTPS.

---

## 2. Contrato de Base de Datos (Adiciones Prisma V2 — No Destructivas)

| Modelo / Enum | Cambios exactos V2 | Reglas de compatibilidad |
| :--- | :--- | :--- |
| `User` | `acceptedTermsAt DateTime?`<br>`acceptedPrivacyAt DateTime?`<br>`acceptedForumRulesAt DateTime?` | Nulos permitidos para cuentas históricas V1; obligatorios en todo registro nuevo V2. |
| `enum PlantStatus` | `PENDIENTE`, `APROBADA`, `RECHAZADA` | Nuevo enum para propuestas comunitarias de plantas. |
| `Plant` | `status PlantStatus @default(APROBADA)`<br>`proposedById String?`<br>`reviewedById String?`<br>`reviewNote String?`<br>`cycleMonths Int? @default(3)` | Plantas existentes quedan `APROBADA`. Propuestas de `USUARIO` nacen con `status = PENDIENTE` y `verified = false`. |
| `Garden` | Campo existente `fence String` ahora acepta: `CERCA_VIVA`, `MADERA`, `MALLA`, `PIEDRA`, `NINGUNA` | Mantener compatibilidad visual/lectura con valores históricos `SI` y `NO`. |
| `Crop` | `active Boolean @default(true)`<br>`finishedAt DateTime?`<br>`rotationNote String?` | **CRÍTICO:** Reemplazar `@@unique([gardenId, cell])` por índice único parcial SQL:<br>`CREATE UNIQUE INDEX "Crop_gardenId_cell_active_key" ON "Crop"("gardenId", "cell") WHERE "active" = true;` |
| `enum TaskType` | Mantener `PREPARACION`, `SIEMBRA`, `RIEGO`, `CUIDADO`, `COSECHA` y **añadir**: `BANO_PLANTAS`, `LIMPIEZA`, `SECADO`, `EMPAQUETADO` | 8 labores MSP + riego cubiertas con reglas lunares en `domain.js`. |
| `Activity` | `hoursWorked Float?` | Rango validado cuando se envía: `0.25` a `12` horas. |
| `ForumPost` & `ForumComment` | `hidden Boolean @default(false)`<br>`hiddenReason String?` | Ocultos por moderación no aparecen a usuarios comunes (sí al Admin). |
| `model ForumReport` | `id`, `reporterId`, `postId?`, `commentId?`, `reason`, `status` (`PENDIENTE` \| `RESUELTO` \| `DESCARTADO`), `reviewedById?`, `reviewNote?`, `createdAt`, `reviewedAt?` | Registra auditoría `FORUM_REPORT_CREATED` y `FORUM_REPORT_REVIEWED` en `AuditLog`. |
| `INVENTORY_CATEGORIES` (`domain.js`) | `HERRAMIENTAS`, **`IMPLEMENTOS`**, `SEMILLAS`, `ABONOS` | 4 categorías oficiales exigidas en Bodega («El Resguardo»). |

---

## 3. Contrato de API REST V2 (Rutas y Payloads Exactos)

### 3.1. Registro con 3 Consentimientos Obligatorios
- **`POST /api/auth/register`**
  - Request JSON adicional: `{ ..., acceptedTerms: true, acceptedPrivacy: true, acceptedForumRules: true }`
  - Error si falta alguno: HTTP `400` con `{ error: "Debes aceptar los términos y condiciones, la política de uso de datos personales y las reglas de participación del foro para registrarte." }`

### 3.2. Mapa del Ecuador con Huertos
- **`GET /api/huertos/mapa`** (acceso público `optionalAuth`; filtros opcionales `?province=...&soil=...&status=ACTIVO`)
  - Response `200`:
    ```json
    {
      "gardens": [
        {
          "id": "...",
          "name": "Huerto Comunitario ...",
          "communityName": "...",
          "province": "Pichincha",
          "parish": "Tumbaco",
          "latitude": -0.2102,
          "longitude": -78.4011,
          "area": 36,
          "architecture": "TIERRA",
          "fence": "CERCA_VIVA",
          "soil": "MARGOSO",
          "status": "ACTIVO",
          "activeCropsCount": 6
        }
      ]
    }
    ```

### 3.3. Propuesta Comunitaria de Plantas + Autorización MSP (Audio Demo V1)
- **`POST /api/plantas/propuestas`** (`requireAuth` — cualquier `USUARIO` o `ADMINISTRADOR`)
  - Crea planta con `status: 'PENDIENTE'`, `verified: false`, `proposedById: req.user.id`.
  - Response `201`: `{ plant, message: "Propuesta enviada al Administrador MSP para validación técnica." }`
- **`GET /api/plantas`** (público): por defecto devuelve `status: 'APROBADA'`; si `req.user?.role === 'ADMINISTRADOR'` acepta `?status=PENDIENTE|APROBADA|RECHAZADA|TODAS`.
- **`GET /api/admin/plantas/propuestas`** (`requireAdmin`): lista plantas con `status: 'PENDIENTE'`.
- **`PATCH /api/admin/plantas/:id/autorizar`** (`requireAdmin`)
  - Body: `{ decision: "APROBADA" | "RECHAZADA", reviewNote?: string }` (motivo obligatorio si `RECHAZADA`).
  - Si `APROBADA`: `status = 'APROBADA'`, `verified = true`, `reviewedById = req.user.id`. Registra `AuditLog`.

### 3.4. Mini-Catálogo Dinámico del Huerto y Rotación de Ciclos (Audio Demo V1)
- **`GET /api/huertos/:id/virtual-grid`**: devuelve únicamente los cultivos con `active: true` en el tablero + contador `archivedCropsCount` y recomendaciones según `garden.soil`.
- **`POST /api/huertos/:id/cultivos/:cropId/rotar`** (`requireAuth` + permiso `MANAGE_CROPS`)
  - Body:
    ```json
    {
      "rotationNote": "Cosecha finalizada satisfactoriamente",
      "replacement": {
        "plantId": "opcional_id_nueva_planta",
        "technique": "SURCOS",
        "propagation": "SEMILLAS",
        "notes": "Nuevo ciclo recomendado"
      }
    }
    ```
  - Acción transaccional Prisma: marca el cultivo actual `active: false`, `finishedAt: new Date()`, `rotationNote` (**conservando todas sus `Activity` y puntos intactos**); si viene `replacement.plantId`, crea el nuevo `Crop` activo en la misma casilla `cell`.
  - Response `200`: `{ archivedCrop, newCrop: null | {...}, message: "Ciclo finalizado y archivado correctamente." }`
- **`GET /api/huertos/:id/cultivos/historial`** (`requireAuth` o público si huerto activo): devuelve cultivos con `active: false` ordenados por `finishedAt DESC`, con conteo de evidencias aprobadas y planta.

### 3.5. Actividades Completas (8 Labores + Horas Trabajadas)
- **`POST /api/cultivos/:id/actividades`** (`multipart/form-data`):
  - `task`: `PREPARACION | SIEMBRA | RIEGO | CUIDADO | BANO_PLANTAS | COSECHA | LIMPIEZA | SECADO | EMPAQUETADO`
  - `hoursWorked`: opcional numérico (`0.25` a `12`).
  - Al aprobarse la actividad, si tiene `hoursWorked > 0`, suma bonificación adicional documentada en `domain.js` (ej. `+2 pts` por hora trabajada, tope `+8 pts` por jornada) y actualiza progreso de retos/misiones.

### 3.6. Foro con Mecanismo de Moderación
- **`POST /api/foro/reportes`** (`requireAuth`): `{ postId?, commentId?, reason }` (mín. 8 caracteres) → `201`.
- **`GET /api/admin/foro/reportes`** (`requireAdmin`): lista reportes con post/comentario y autor.
- **`PATCH /api/admin/foro/reportes/:id`** (`requireAdmin`): `{ action: "OCULTAR" | "ELIMINAR" | "CERRAR_HILO" | "DESCARTAR", reviewNote }` → aplica acción y registra `AuditLog`.

### 3.7. Estándar de Mensajes de Error HTTP (ISO 25010 — Capacidad de Interacción)
Todos los errores responden JSON `{ error: "Mensaje completo, claro y accionable en español" }`:
- `400`: indica el campo exacto inválido y el rango permitido.
- `401`: `"Tu sesión ha expirado o no has iniciado sesión. Ingresa nuevamente."`
- `403`: `"No tienes permisos suficientes para realizar esta acción."`
- `404`: `"El recurso solicitado no existe o fue retirado."`
- `409`: `"Ya existe un registro duplicado o la casilla seleccionada ya está ocupada."`
- `413` (Multer `LIMIT_FILE_SIZE`): `"La fotografía supera el tamaño máximo permitido de 5 MB. Reduce su tamaño o selecciona otra imagen (JPG, PNG o WEBP)."`
- `500`: `"Ocurrió un error interno al procesar tu solicitud. Intenta nuevamente en unos momentos."`

---

## 4. Contrato de Clases CSS (Puente entre Ángel Diseñador y Lenin Frontend)

| Propósito | Clase(s) CSS exactas |
| :--- | :--- |
| **Doble personalidad visual** | `body.kp-mode-community` (tema lúdico/jugable con colores botánicos vivos y medallas) · `body.kp-mode-msp` (tema formal sobrio en vista `administracion`) |
| **Tipos de cerca en tablero 2D** | `.fence-CERCA_VIVA`, `.fence-MADERA`, `.fence-MALLA`, `.fence-PIEDRA`, `.fence-NINGUNA` (fallback `.fence-SI` → madera, `.fence-NO` → ninguna) |
| **Etapas del ciclo de crecimiento** | `.stage-PREPARACION` (`25%`), `.stage-SIEMBRA` (`50%`), `.stage-CRECIMIENTO` (`75%`), `.stage-COSECHA` (`100%`) + `.kp-growth-bar` + `.kp-growth-pill` |
| **Mapa del Ecuador** | `.kp-ecuador-map-shell`, `.kp-map-canvas`, `.kp-map-pin`, `.kp-map-popup`, `.kp-map-legend` |
| **Mini-catálogo / Rotación** | `.kp-garden-tabs`, `.kp-cycle-badge`, `.kp-rotate-btn`, `.kp-history-card` |
| **Jugabilidad / Gamificación** | `.kp-xp-bar`, `.kp-mission-card`, `.kp-badge-unlocked`, `.kp-fx-pop` (animación de logro) |

---

## 5. Catálogo Oficial de IDs (Trazabilidad Exacta entre Nayia y María)

- **Historias de Usuario V2 (`HU-001` a `HU-018`):**
  - `HU-001..007`: Historias base V1 actualizadas con criterios de calidad.
  - `HU-008`: Mapa interactivo del Ecuador con huertos.
  - `HU-009`: Consentimientos obligatorios al registrarse (términos, datos personales, reglas foro).
  - `HU-010`: Registro de las 8 actividades agrícolas y postcosecha + horas trabajadas + calendario lunar.
  - `HU-011`: Huerto virtual 2D con tipo de huerto, tipo de cerca y ciclo de crecimiento visible.
  - `HU-012`: Gamificación integral (misiones, retos, puntos, horas, niveles y rankings).
  - `HU-013`: Foro comunitario con mecanismo de moderación y reportes.
  - `HU-014`: Bodega comunitaria (herramientas, implementos, semillas, abonos y secado).
  - `HU-015`: Enseñanza de saberes ancestrales, usos medicinales y fuentes de información.
  - `HU-016`: Calidad del producto ISO/IEC 25010:2023 (enfoque «jugable», mensajes de error, fiabilidad, seguridad, mantenibilidad y adaptabilidad).
  - `HU-017`: Propuesta comunitaria de plantas y autorización por Administrador MSP.
  - `HU-018`: Mini-catálogo dinámico del huerto y rotación de ciclos con historial.
- **Casos de Prueba V2 (45 casos totales firmados por María Alquinga):**
  - `P-001` a `P-021`: Re-ejecución total de casos V1 (corrigiendo `P-006`, `P-010`, `P-011`, `P-015`, `P-016`, `P-018`).
  - `P-022` a `P-031`: Nuevos casos funcionales V2 (`HU-008` a `HU-018`).
  - `PC-001` a `PC-014`: Casos de calidad ISO/IEC 25010:2023 (interacción/jugabilidad, fiabilidad, seguridad, mantenibilidad y adaptabilidad en 4 dispositivos × ≥2 navegadores).
