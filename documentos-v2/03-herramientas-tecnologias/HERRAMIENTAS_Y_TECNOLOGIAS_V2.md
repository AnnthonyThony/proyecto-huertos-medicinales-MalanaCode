# Herramientas y tecnologías V2

## Backend y datos

La modularizacion final se ensambla desde `src/server.js` y separa `config`, `middlewares`, `routes`, `controllers` y `services`; `api.routes.js` conserva solo compatibilidad legacy durante la transicion. La migracion `00000000000000_baseline_v1` permite actualizar instalaciones V1 sin perder datos antes de aplicar `20261215000000_backend_v2_contract`.

Kawsapacha V2 usa Node.js 20+ (objetivo Node.js 22), Express 4, PostgreSQL 16 y Prisma 6. El acceso a datos se ejecuta mediante migraciones SQL aditivas y el cliente Prisma generado desde `codigo-v2/prisma/schema.prisma`.

La migración `20261215000000_backend_v2_contract` incorpora consentimientos de registro, propuestas de plantas, rotación histórica de cultivos, actividades con horas, moderación del foro e índices para una sola casilla activa. No elimina registros históricos.

## Seguridad y calidad

La API mantiene JWT en cookie HttpOnly, bcryptjs, Helmet con CSP `script-src 'self'`, limitación de solicitudes de autenticación, control de roles/permisos, validación de archivos y bitácora `AuditLog`. El middleware centralizado devuelve errores JSON claros, incluidos conflictos de Prisma y archivos mayores a 5 MB.

Las reglas puras de `src/domain.js` cubren tipos de cercas, inventario, fases lunares y bono por horas. Estas reglas se prueban con `node:test`.

### Cierre de modularización (diciembre de 2026)

Las implementaciones HTTP están físicamente en los routers temáticos `src/routes/{auth,communities,plants,gardens,crops,activities,gamification,forum,warehouse,admin,system}.routes.js`. `src/app.js` queda como bootstrap, configuración y composición; `src/routes/api.routes.js` es únicamente el agregador de compatibilidad. El antiguo `legacy.routes.js` fue eliminado.

Validación local registrada: `prisma validate`, `prisma migrate status`, `npm run check`, `npm test` (14 pruebas) y `git diff --check` sin errores. PostgreSQL local respondió `GET /api/health` (200) y `GET /api/plantas` (200; 13 registros oficiales). La expectativa QA de 14 plantas no tiene respaldo en seeds, especificación ni documentación MSP incluida; se mantiene la fuente oficial de 13.
