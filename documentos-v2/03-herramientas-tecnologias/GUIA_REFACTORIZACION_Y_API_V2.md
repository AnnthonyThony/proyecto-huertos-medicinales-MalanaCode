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

## Trazabilidad de calidad

Los cambios soportan adecuación funcional (HU-009, HU-010, HU-013, HU-017 y HU-018), fiabilidad mediante transacciones e índices, seguridad mediante autorización/auditoría y mantenibilidad mediante reglas de dominio y manejo de errores reutilizable. No constituyen certificación ISO/IEC 25010:2023.
