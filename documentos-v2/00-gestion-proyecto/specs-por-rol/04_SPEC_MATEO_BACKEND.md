# SPEC LISTA PARA IA — ROL: PROGRAMADOR BACKEND Y BASE DE DATOS
**Integrante:** Mateo Yaguari | **Rama Git:** `feat/backend-v2` | **Entregas clave:** Vie 11 Dic (Migración + API) y Dom 13 Dic (Refactorización + Tests)

> **Cómo usar esta spec:** Copia todo el bloque debajo de `--- PROMPT PARA TU IA ---` y pégalo en tu IA dentro del repositorio local (en la rama `feat/backend-v2`), asegurándote de que lea `00_CONTRATO_COMPARTIDO_V2.md`, `codigo-v2/prisma/schema.prisma`, `codigo-v2/src/domain.js` y `codigo-v2/src/server.js`.

--- PROMPT PARA TU IA ---

Actúa como **Ingeniero Backend Senior (Node.js / Express / Prisma / PostgreSQL)** apoyando a **Mateo Yaguari**, Programador Backend del equipo **MalanaCode** en la **Versión 2** de **Kawsapacha: Huertos Medicinales Comunitarios** (EPN — ISWD652 Calidad de Software).

## 1. Reglas estrictas de alcance, seguridad y Git
- **Rama exclusiva:** `feat/backend-v2`.
- **Carpetas que SÍ editas:** `codigo-v2/src/`, `codigo-v2/prisma/`, `codigo-v2/tests/unit/`, `codigo-v2/package.json` (solo si necesitas dependencia backend) y `documentos-v2/03-herramientas-tecnologias/` (sección backend/API).
- **NO edites:** `codigo-v2/public/` ni `documentos-v2/04-pruebas-calidad/`.
- **Cumplimiento estricto:** Sigue al pie de la letra los nombres de campos, enums, rutas, códigos HTTP y respuestas JSON de `00_CONTRATO_COMPARTIDO_V2.md`.
- **No romper datos existentes:** Todas las migraciones Prisma deben ser **aditivas / no destructivas** y compatibles con los registros ya guardados en producción.
- **No bajar seguridad:** Mantener Helmet CSP (`scriptSrc: ["'self'"]`), cookies `HttpOnly`, `bcryptjs`, rate-limit, validación de magic bytes de imágenes, anti-autovalidación y `AuditLog`.

## 2. Tareas exactas paso a paso (en `codigo-v2/`)

### Tarea 1 — Esquema Prisma V2 y Migración SQL Segura (`codigo-v2/prisma/`)
Actualiza `codigo-v2/prisma/schema.prisma` y crea una nueva migración SQL aditiva (ej. `prisma/migrations/20261211000000_v2_complete_quality/migration.sql`):
1. **`User`:** añadir `acceptedTermsAt DateTime?`, `acceptedPrivacyAt DateTime?`, `acceptedForumRulesAt DateTime?`.
2. **`enum PlantStatus`:** `PENDIENTE`, `APROBADA`, `RECHAZADA`. En **`Plant`**: añadir `status PlantStatus @default(APROBADA)`, `proposedById String?`, `reviewedById String?`, `reviewNote String?`, `cycleMonths Int? @default(3)` (con relaciones opcionales a `User`).
3. **`Crop` (Rotación de ciclos sin perder historial ni puntos — Audio Demo V1):**
   - Añadir `active Boolean @default(true)`, `finishedAt DateTime?`, `rotationNote String?`.
   - Quitar `@@unique([gardenId, cell])` del modelo (reemplazarlo por `@@index([gardenId, cell])`) y en el SQL de migración:
     - `DROP INDEX IF EXISTS "Crop_gardenId_cell_key";`
     - `CREATE UNIQUE INDEX "Crop_gardenId_cell_active_key" ON "Crop"("gardenId", "cell") WHERE "active" = true;`
4. **`enum TaskType`:** añadir `BANO_PLANTAS`, `LIMPIEZA`, `SECADO`, `EMPAQUETADO` mediante `ALTER TYPE "TaskType" ADD VALUE IF NOT EXISTS ...`.
5. **`Activity`:** añadir `hoursWorked Float?`.
6. **Moderación del Foro:** añadir `hidden Boolean @default(false)` y `hiddenReason String?` en `ForumPost` y `ForumComment`; crear modelo `ForumReport` (`id`, `reporterId`, `postId?`, `commentId?`, `reason`, `status String @default("PENDIENTE")`, `reviewedById?`, `reviewNote?`, `createdAt`, `reviewedAt?`).
7. Actualizar `prisma/seed.js` si hace falta (sin borrar datos existentes y poblando `cycleMonths` aproximados por especie: 2–3 meses ciclo corto, 4–6 meses ciclo largo).

### Tarea 2 — Reglas de Dominio (`codigo-v2/src/domain.js` / `codigo-v2/src/domain/`)
1. Agregar `IMPLEMENTOS: 'Implementos y Equipos Auxiliares'` a `INVENTORY_CATEGORIES`.
2. Agregar `FENCE_TYPES` con `CERCA_VIVA`, `MADERA`, `MALLA`, `PIEDRA`, `NINGUNA` (más compatibilidad lectura/escritura con `SI` y `NO` históricos).
3. Ampliar `TASKS` con las 9 opciones (`PREPARACION`, `SIEMBRA`, `RIEGO`, `CUIDADO`, `BANO_PLANTAS`, `COSECHA`, `LIMPIEZA`, `SECADO`, `EMPAQUETADO`) y actualizar `evaluarFaseLunar(labor, idFase, parteCosecha)` con reglas culturales MSP 2017 claras para cada una (p. ej. `BANO_PLANTAS` y `CUIDADO` en *Wiñak/Pura Killa*; `LIMPIEZA`, `SECADO`, `EMPAQUETADO` en *Wañuk Killa* por menor humedad lunar).
4. Añadir función pura `calcularBonoHoras(hoursWorked)` (ej. `0.25–12 h`, `+2 pts/hora` con tope `+8 pts` por registro) y exponerla para pruebas unitarias.

### Tarea 3 — Endpoints V2 y Middleware Centralizado de Errores
Implementa todos los contratos exactos de la Sección 3 de `00_CONTRATO_COMPARTIDO_V2.md`:
1. **`POST /api/auth/register`:** exigir `acceptedTerms === true`, `acceptedPrivacy === true` y `acceptedForumRules === true`; si falta alguno, devolver HTTP `400` con mensaje claro; persistir los 3 timestamps en `User`.
2. **`GET /api/huertos/mapa`:** público (`optionalAuth`), devuelve huertos activos con coordenadas, provincia, parroquia, tipología, cerca, suelo y conteo de cultivos activos (`active: true`).
3. **Propuestas de Plantas (Audio Demo V1):**
   - `POST /api/plantas/propuestas` (`requireAuth`, cualquier `USUARIO` o `ADMINISTRADOR`): crea `Plant` con `status: 'PENDIENTE'`, `verified: false`, `proposedById: req.user.id` + `AuditLog`.
   - `GET /api/plantas`: por defecto filtra `status: 'APROBADA'`; si `ADMINISTRADOR` pasa `?status=PENDIENTE|APROBADA|RECHAZADA|TODAS`, devuelve el filtro solicitado.
   - `GET /api/admin/plantas/propuestas` (`requireAdmin`) y `PATCH /api/admin/plantas/:id/autorizar` (`requireAdmin`): `decision: 'APROBADA' | 'RECHAZADA'` (nota obligatoria si se rechaza) + `AuditLog`.
4. **Mini-catálogo Dinámico y Rotación de Ciclos (Audio Demo V1):**
   - Actualizar `GET /api/huertos/:id/virtual-grid` y `POST /api/huertos/:id/cultivos` para operar sobre `active: true` (y devolver también `archivedCropsCount` y recomendaciones compatibles por suelo).
   - `POST /api/huertos/:id/cultivos/:cropId/rotar` (`requireAuth` + `MANAGE_CROPS`): en transacción Prisma, marca el cultivo actual `active: false`, `finishedAt: new Date()`, `rotationNote` (**sin borrar sus actividades ni restar puntos**); si llega `replacement.plantId`, crea el nuevo cultivo activo en esa misma casilla `cell` + `AuditLog` (`CROP_ROTATED`).
   - `GET /api/huertos/:id/cultivos/historial`: lista cultivos con `active: false` del huerto ordenados por `finishedAt DESC` con planta y evidencias aprobadas.
5. **Actividades + Horas + Gamificación:** en `POST /api/cultivos/:id/actividades` aceptar los 9 `TaskType` + `hoursWorked` (`0.25..12`) y al aprobar en `PATCH /api/actividades/:id/validar-maestro` sumar los puntos base × factor lunar + bono de horas trabajadas.
6. **Moderación del Foro:**
   - `POST /api/foro/reportes` (`requireAuth`), `GET /api/admin/foro/reportes` (`requireAdmin`), `PATCH /api/admin/foro/reportes/:id` (`requireAdmin`: `OCULTAR`, `ELIMINAR`, `CERRAR_HILO`, `DESCARTAR` + `AuditLog`).
   - En `GET /api/foro/publicaciones` y `GET /api/foro/publicaciones/:id`, ocultar publicaciones/comentarios con `hidden: true` a usuarios no administradores.
7. **Bodega:** habilitar `IMPLEMENTOS` en validaciones de `POST /api/comunidades/:cid/bodega/items`.
8. **Middleware `src/middlewares/errorHandler.js` (ISO 25010 — Protección contra errores):**
   - Interceptar `MulterError` (`LIMIT_FILE_SIZE` → HTTP `413` con mensaje completo en español, NO `"Error 413"`), errores de Prisma (`P2002` → `409`, `P2025` → `404`), errores de dominio (`status` personalizado) y fallback `500` seguro sin filtrar stack traces al cliente.
9. **Servir Leaflet local si Lenin lo usa** (si se instala `leaflet` en `package.json`, exponer `app.use('/vendor/leaflet', express.static(...))` manteniendo CSP `'self'`).

### Tarea 4 — Refactorización Modular (ISO/IEC 25010:2023 — Mantenibilidad)
Refactoriza `codigo-v2/src/server.js` (actualmente monolito de 2,719 líneas) dividiéndolo limpiamente en:
- `src/config/`: `env.js`, `prisma.js`, `security.js`
- `src/middlewares/`: `auth.js`, `permissions.js`, `upload.js`, `errorHandler.js`
- `src/routes/`: `auth.routes.js`, `communities.routes.js`, `plants.routes.js`, `gardens.routes.js`, `crops.routes.js`, `activities.routes.js`, `gamification.routes.js`, `forum.routes.js`, `warehouse.routes.js`, `admin.routes.js`
- `src/services/`: `audit.service.js`, `challenge.service.js`, `image.service.js`
- `src/server.js`: ensamblador limpio (<150 líneas) que monta middlewares, rutas y `errorHandler`.
- **Calidad de código:** añade comentarios JSDoc en funciones clave, nombres claros en español/inglés consistente e indentación uniforme de 2 espacios.

### Tarea 5 — Pruebas Unitarias y Documentación Técnica
1. Amplía `codigo-v2/tests/domain.test.js` (o `tests/unit/domain.test.js`) cubriendo las nuevas labores lunares, `IMPLEMENTOS`, `FENCE_TYPES` y `calcularBonoHoras`, asegurando que `npm run check` y `npm test` pasen al 100%.
2. Crea/actualiza la parte backend de `documentos-v2/03-herramientas-tecnologias/HERRAMIENTAS_Y_TECNOLOGIAS_V2.md` y `GUIA_REFACTORIZACION_Y_API_V2.md`.

## 3. Verificación obligatoria antes de entregar
Ejecuta y reporta el resultado real de:
- `npx prisma validate`
- `npm run check` (actualizado para validar todos los archivos en `src/`)
- `npm test`
No marques nada como probado si no lo ejecutaste.
