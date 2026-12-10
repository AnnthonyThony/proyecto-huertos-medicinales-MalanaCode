# 04 — Garantía de Calidad y Casos de Prueba (Versión 2)

- **Responsable:** María Alquinga — *Tester (QA)*
- **Rama de trabajo:** `qa/pruebas-v2`

> **IMPORTANTE (Corrección crítica respecto a V1):** En la Versión 1 todos los casos aparecían firmados por un programador y varios casos sin ejecución completa figuraban como "Aprobado". En la Versión 2, **TODOS los casos de prueba deben ser diseñados, ejecutados, evidenciados y dictaminados estrictamente por el rol Tester**, sin aprobar ningún caso no ejecutado al 100%.

## Entregables de esta carpeta
1. **Matriz y Casos de Prueba V2** (usar `Plantilla.Casos de Prueba.docx` incluida en esta carpeta y exportar PDF/MD):
   - **Re-ejecución completa de TODOS los casos V1 (`P-001` a `P-021`)** con capturas nuevas sobre la V2 desplegada, poniendo especial atención en corregir:
     - `P-006` (nombre de comunidad duplicado + intento real de colaborador en comunidad ajena).
     - `P-010` (ejecución real de todos los pasos del configurador de huerto y verificación de cuadrícula).
     - `P-011` (contraste real de recomendaciones Arcilloso vs. Arenoso contra Tabla 1 MSP 2017).
     - `P-015` (verificar corrección del error `selectedPlant is not defined` y rechazo HTTP 409 en casilla ocupada).
     - `P-016` (subida real de foto en fase óptima y verificación del factor `1.25x`).
     - `P-018` (verificar mensaje de error legible al superar 5 MB, sin mostrar solo `"Error 413"`).
   - **Nuevos Casos Funcionales V2 (`P-022` en adelante):**
     - Mapa del Ecuador con pines y detalle de huertos.
     - Validación de los 3 consentimientos obligatorios en registro (términos, datos personales, reglas del foro).
     - Nuevas actividades con evidencia: baño de las plantas, limpieza, secado y empaquetado + horas trabajadas.
     - Huerto virtual 2D reflejando tipo de huerto, tipo de cerca y ciclo de crecimiento visible.
     - Gamificación completa (misiones, retos, puntos, niveles, insignias/talentos y ranking justo).
     - Foro con mecanismo de moderación (reportar, cerrar, fijar, ocultar/eliminar).
     - Bodega con las 4 categorías: herramientas, implementos, semillas y abonos + secado/etiqueta.
     - Visualización de fuentes de información y saberes ancestrales.
   - **Casos de Prueba de Calidad ISO/IEC 25010:2023 (`PC-001` en adelante):**
     - Capacidad de interacción (mensajes de error completos, facilidad de operación, contraste/inclusividad).
     - Fiabilidad (cero excepciones no controladas, disponibilidad `/api/health`, recuperación ante fallos de entrada).
     - Seguridad (confidencialidad, integridad, autenticidad, bloqueo RBAC, anti-autovalidación, protección de archivos).
     - Mantenibilidad (pruebas automatizadas `npm test`, `npm run check`, estructura modular verificada).
     - Flexibilidad / Adaptabilidad (evidencia de funcionamiento correcto en **escritorio, laptop, tableta y celular** y en **al menos 2 navegadores distintos**).
2. `evidencias/` — Carpeta con capturas reales nombradas por ID de caso (ej. `P-001_registro.png`, `PC-005_mobile.png`).
