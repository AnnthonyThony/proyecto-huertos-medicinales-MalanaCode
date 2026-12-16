# Declaración de Uso de Inteligencia Artificial — Versión 2

- **Equipo:** MalanaCode
- **Proyecto:** Kawsapacha — Huertos Medicinales Comunitarios (Versión 2)
- **Asignatura:** ISWD652 — Calidad de Software (EPN, Período 2026B)
- **Responsable de consolidación:** Anthony Minayo (*Gestor del Proyecto*)
- **Fecha de actualización:** 15 de diciembre de 2026 *(confirmar herramientas exactas con cada integrante antes de exportar `Proyecto-Version2-MalanaCode.pdf` el 16–17 dic)*

> **Compromiso de transparencia (corrección directa de la Demo V1):** El equipo declara de manera explícita las herramientas de Inteligencia Artificial utilizadas durante la Iteración 2, las tareas concretas en las que sirvieron de apoyo y la **revisión y validación humana** aplicada por cada integrante. Ningún artefacto se integró sin verificación técnica del equipo.

| Integrante | Rol | Herramienta(s) de IA utilizadas | Uso específico realizado en Versión 2 | Revisión y validación humana aplicada |
| :--- | :--- | :--- | :--- | :--- |
| **Anthony Minayo** | Gestor del Proyecto (PM) | Antigravity (Gemini) | Estructuración del repositorio V1/V2, redacción del Plan de Trabajo V2 y Contrato Compartido V2, auditoría integral de los PRs #1–#4, corrección de inconsistencias de integración (`139ccc7`), actas/guías de despliegue VPS y estructuración del informe final. | Revisión directa de cada archivo, verificación de fronteras Git, ejecución de `node --check` (42/42 archivos) y `node --test` (14/14 pruebas de dominio), verificación CSP y coordinación diaria con el equipo. |
| **Nayia Cóndor** | Analista de Requisitos | *[Confirmar herramienta exacta por Nayia]* | Apoyo en redacción del resumen MSP 2017, textos legales V2 (Términos, LOPDP, Reglas del Foro), cierre de la matriz ISO/IEC 25010:2023 (9×40) y estructuración Gherkin de `HU-001` a `HU-018`. | Contraste manual contra *Lineamientos MSP 2017*, LOPDP Ecuador, norma ISO/IEC 25010:2023, rúbrica EPN y plantilla oficial Word. |
| **Ángel Barahona** | Diseñador de Arquitectura y UI/UX | *[Confirmar herramienta exacta por Ángel]* | Apoyo en la estructura CSS modular (`kawsapacha-v2-playable.css`), verificación de clases del Contrato Compartido V2 y redacción de diagramas Mermaid en `ARQUITECTURA_Y_DISENO_V2`. | Validación visual de modo claro/oscuro, contraste WCAG AA, `prefers-reduced-motion`, 4 viewports (1920/1366/768/390), cumplimiento CSP sin URLs externas y exportación a PDF. |
| **Mateo Yaguari** | Programador Backend y BD | *[Confirmar herramienta exacta por Mateo]* | Apoyo en diseño de migraciones SQL aditivas Prisma (`baseline_v1` y `backend_v2_contract`), modularización por capas en `codigo-v2/src/` y ampliación de pruebas unitarias de dominio. | Revisión de código y consultas SQL, ejecución local contra PostgreSQL 16 (`prisma validate`, `prisma migrate status`, `npm test` y pruebas de concurrencia HTTP). |
| **Lenin Jerez** | Programador Frontend | *[Confirmar herramienta exacta por Lenin]* | Apoyo en refactorización de `public/app.js` hacia módulos ES en `public/js/modules/`, eliminación de eventos inline CSP, corrección del bug `P-015` y documentación de herramientas frontend. | Revisión de módulos JS, ejecución de `node --check` sobre archivos propios de `public/` y comprobación manual de navegación y consola en navegador. |
| **María Alquinga** | Tester / Garantía de Calidad (QA) | *[Confirmar herramienta exacta por María]* | Apoyo en la estructuración de los 45 casos de prueba (`P-001..P-031`, `PC-001..PC-014`), plantilla de defectos y script automatizado `tests/quality/test_iso25010_v2.mjs`. | Diseño crítico de casos de regresión V1, verificación de cobertura contra ISO/IEC 25010:2023 y ejecución manual real con evidencias fotográficas en la aplicación desplegada (sin resultados simulados). |

---

## Principios éticos aplicados en el uso de IA
1. **Verificación humana obligatoria:** toda salida asistida por IA fue revisada, ajustada y probada por el integrante responsable antes de su integración en GitHub.
2. **Privacidad y seguridad:** nunca se compartieron credenciales reales de producción, archivos `.env` ni datos personales sensibles con herramientas de IA.
3. **Veracidad de evidencias QA:** ninguna herramienta de IA generó capturas simuladas ni dictámenes ficticios de pruebas; los resultados QA son ejecutados y firmados exclusivamente por la Tester oficial (**María Alquinga**).
