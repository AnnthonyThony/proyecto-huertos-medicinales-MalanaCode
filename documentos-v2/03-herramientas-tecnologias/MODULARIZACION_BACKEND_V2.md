# Modularizacion incremental del backend V2

## Estructura ejecutada

- Configuracion: `codigo-v2/src/config/env.js`, `prisma.js`, `security.js`.
- Middleware: autenticacion, permisos, carga de imagenes y errores.
- Servicios compartidos: auditoria, retos e imagenes.
- Rutas: autenticacion, comunidades, plantas, huertos, cultivos, actividades, gamificacion, foro, bodega y administracion.
- Controlador inicial: `codigo-v2/src/controllers/auth.controller.js`.

`src/server.js` continua siendo un ensamblador de 11 lineas; las rutas legacy se mantienen bajo prefijos internos durante la migracion para evitar cambios de contrato.

## Prisma y PostgreSQL local

`00000000000000_baseline_v1` se genero desde `codigo-v1/prisma/schema.prisma`. Para una base actualizada V1 se marca el baseline como aplicado y se ejecuta `prisma migrate deploy`; para una base limpia se aplican baseline y `20261215000000_backend_v2_contract` en orden. La validacion de upgrade local dejo ambas migraciones registradas en `_prisma_migrations` y los indices V2 disponibles.

## Evidencia de verificacion

El 15-12-2026 se ejecutaron `prisma validate`, `prisma migrate status`, `npm run check` y `npm test` (14 pruebas aprobadas). Con PostgreSQL portable en `127.0.0.1:55432` se comprobaron solicitudes HTTP reales a `/api/health`, registro con consentimientos, rechazo de registro incompleto y `/api/huertos/mapa`.
