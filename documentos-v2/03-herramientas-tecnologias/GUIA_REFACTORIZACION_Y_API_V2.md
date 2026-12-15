# Guía de API backend V2

## Contratos incorporados

- Registro: `POST /api/auth/register` exige los tres consentimientos y persiste sus marcas de tiempo.
- Plantas: propuestas, listado aprobado por defecto y revisión administrativa.
- Huertos: mapa público, cuadrícula de cultivos activos, historial y rotación transaccional.
- Actividades: nueve labores, validación de 0.25 a 12 horas y bono de dos puntos por hora hasta ocho puntos.
- Foro: reportes, revisión administrativa y ocultamiento de contenido para usuarios no administradores.
- Bodega: admite `IMPLEMENTOS` junto con las categorías históricas.

## Ejecución y verificación

En `codigo-v2/`, definir `DATABASE_URL` y `JWT_SECRET`, ejecutar `npm install`, `npx prisma generate`, `npx prisma migrate deploy`, `npm run check` y `npm test`. Las pruebas de integración requieren una instancia PostgreSQL aislada y un servidor local configurado; no deben dirigirse a producción.

### Inicialización local reproducible

El repositorio conserva el esquema histórico real en `codigo-v1/prisma/schema.prisma`, pero no contiene su migración inicial versionada. Para reproducir una actualización sin tocar producción: crear una base PostgreSQL vacía aislada, definir temporalmente `DATABASE_URL`, ejecutar `npx prisma db push --schema ../codigo-v1/prisma/schema.prisma` para materializar exactamente V1 y poblarla con `node ../codigo-v1/prisma/seed.js`. Luego volver al directorio V2 y aplicar `npx prisma migrate deploy`; la migración V2 es aditiva y conserva los registros existentes.

Para una instalación limpia exclusivamente de desarrollo, ejecutar `npx prisma db push` con el esquema V2 y después `node prisma/seed.js`. No se usa `migrate reset` ni `db push --force-reset`.

Tras levantar PostgreSQL, iniciar `npm start` y comprobar `GET /api/health`; las pruebas de integración deben recibir `TEST_URL=http://127.0.0.1:<puerto>` (y, cuando corresponda, las credenciales iniciales locales).

## Trazabilidad de calidad

`src/routes/api.routes.js` es ahora un agregador de compatibilidad; los modulos V2 tematicos contienen las implementaciones nuevas y `legacy.routes.js` aisla las rutas historicas durante la extraccion incremental.

Auditoria de cierre: `prisma validate`, `prisma migrate status`, `npm run check` y `npm test` se ejecutaron contra PostgreSQL local. Las suites oficiales de integracion se ejecutaron sin modificar sus archivos; sus incompatibilidades se registran en el informe de entrega y no justifican relajar el Contrato Compartido V2.

Los cambios soportan adecuación funcional (HU-009, HU-010, HU-013, HU-017 y HU-018), fiabilidad mediante transacciones e índices, seguridad mediante autorización/auditoría y mantenibilidad mediante reglas de dominio y manejo de errores reutilizable. No constituyen certificación ISO/IEC 25010:2023.
