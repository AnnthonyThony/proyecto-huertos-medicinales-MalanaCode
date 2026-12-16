# Informe Final — Proyecto Versión 2 (Contenido listo para Plantilla Word EPN → `Proyecto-Version2-MalanaCode.pdf`)

> **Instrucciones de uso para Anthony Minayo (PM):**
> 1. Copia y pega cada sección en la **plantilla oficial de Word de la EPN** conservando estilos institucionales, encabezados y tabla de contenidos automática.
> 2. Antes de exportar a `documentos-v2/00-gestion-proyecto/Proyecto-Version2-MalanaCode.pdf` (entrega: **17 de diciembre de 2026**), completa únicamente los **3 pendientes explícitos**:
>    - El enlace público del video demostrativo en la Sección 1.
>    - La herramienta exacta de IA confirmada por **María Alquinga** en la Sección 4 (y su cita si aplica en la Sección 6).
>    - Los conteos reales de ejecución QA de los 45 casos tras el cierre de Regresión de María Alquinga en la Sección 2.3.

---

## PORTADA

- **Institución:** Escuela Politécnica Nacional (EPN)
- **Facultad:** Facultad de Ingeniería de Sistemas (FIS)
- **Asignatura:** ISWD652 — Calidad de Software (Período 2026B)
- **Proyecto:** **Kawsapacha — Tierra & Comunidad: Plataforma Comunitaria de Huertos Medicinales Andinos (Versión 2)**
- **Equipo:** **MalanaCode** (*"Estructurando la calidad línea por línea"*)
- **Fecha de entrega:** 17 de diciembre de 2026

| Integrante | Rol Oficial en Versión 2 | Rama Git |
| :--- | :--- | :--- |
| **Anthony Minayo** | Gestor del Proyecto (Project Manager) | `docs/gestion-pm` |
| **Nayia Cóndor** | Analista de Requisitos e ISO/IEC 25010:2023 | `docs/analisis-requisitos` |
| **Ángel Barahona** | Diseñador de Arquitectura, Datos y UI/UX | `design/arquitectura-ui` |
| **Mateo Yaguari** | Programador Backend y Base de Datos | `feat/backend-v2` |
| **Lenin Jerez** | Programador Frontend e Integración UI | `feat/frontend-v2` |
| **María Alquinga** | Tester / Garantía de Calidad (QA) | `qa/pruebas-v2` |

---

## 1. Enlaces Oficiales del Producto, Repositorio y Video

| Recurso | Enlace público verificable |
| :--- | :--- |
| **Repositorio GitHub (código V1/V2 y documentación completa)** | `https://github.com/AnnthonyThony/proyecto-huertos-medicinales-MalanaCode` |
| **Producto desplegado en producción (HTTPS)** | `https://kawsapacha.ejedigital.io` |
| **Endpoint de verificación de disponibilidad (`/api/health`)** | `https://kawsapacha.ejedigital.io/api/health` |
| **Video demostrativo V2 (5–10 min, todos los perfiles + docs + entorno)** | `[COMPLETAR: PEGAR ENLACE PÚBLICO DEL VIDEO TRAS GRABACIÓN DEL 16-DIC-2026]` |

---

## 2. Resumen Ejecutivo de Versión 2 y Trazabilidad a la Retroalimentación V1

**Kawsapacha — Tierra & Comunidad** es una plataforma web educativa, comunitaria y gamificada orientada a apoyar la implementación y el seguimiento de huertos medicinales comunitarios (*Hampi chakra*) en el Ecuador, basada en los *Lineamientos para la implementación de huertos medicinales en el Primer Nivel de Atención* del **Ministerio de Salud Pública (MSP, 2017)** y guiada por el modelo de calidad de producto **ISO/IEC 25010:2023**.

La **Versión 2** responde de manera integral tanto a la *Retroalimentación General Versión 1* como a las observaciones específicas recibidas durante la demostración de V1:

### 2.1. Evolución Funcional y de Experiencia (V1 → V2)

| Área de mejora (Retroalimentación V1 + Audio Demo V1) | Implementación verificable en Versión 2 | Trazabilidad |
| :--- | :--- | :--- |
| **Doble personalidad visual (Audio V1)** | Estética sobria e institucional en el panel del Administrador MSP (`body.kp-mode-msp`) frente a una interfaz botánica viva y «jugable» en vistas comunitarias (`body.kp-mode-community`), con barras de progreso XP, misiones, medallas y animaciones GSAP/Lottie locales (`kawsapacha-v2-playable.css`). | `HU-011`, `HU-012`, `HU-016` / `PC-003` |
| **Mapa interactivo del Ecuador** | Vista pública y privada `#mapa` (`map-ecuador.js` + `GET /api/huertos/mapa`) con silueta SVG del Ecuador continental y Galápagos (100% compatible con CSP sin CDN), pines activos con pulso suave, filtros por provincia/suelo y ficha emergente con acceso directo al huerto 2D. | `HU-008` / `P-022` |
| **3 consentimientos obligatorios en registro** | Casillas obligatorias en registro + modal secundario de lectura (sin perder datos ingresados) para Términos y Condiciones, Política de Datos Personales (LOPDP) y Reglas del Foro, persistiendo `acceptedTermsAt`, `acceptedPrivacyAt` y `acceptedForumRulesAt` en `User`. | `HU-009` / `P-023` |
| **Huerto Virtual 2D mejorado** | Corrección del defecto crítico `P-015` (`selectedPlant` → `plantaSeleccionada`), 5 tipos oficiales de cerramiento (`CERCA_VIVA`, `MADERA`, `MALLA`, `PIEDRA`, `NINGUNA` con compatibilidad histórica `SI`/`NO`) y visibilidad directa del ciclo de crecimiento (`25%` a `100%`) con `.kp-growth-bar` y `.kp-growth-pill`. | `HU-005`, `HU-011` / `P-015`, `P-025` |
| **Propuesta comunitaria de plantas + autorización MSP (Audio V1)** | Cualquier usuario puede proponer especies (`POST /api/plantas/propuestas`, estado `PENDIENTE` oculto al público) y el Administrador MSP las autoriza o rechaza con motivo desde su panel (`PATCH /api/admin/plantas/:id/autorizar`) registrando auditoría. | `HU-017` / `P-030` |
| **Mini-catálogo dinámico del huerto y rotación de ciclos (Audio V1)** | Separación en 3 pestañas (`Tablero 2D`, `Mis Plantas Activas`, `Historial de Ciclos`) con duración estimada (`cycleMonths`) y acción transaccional «Finalizar ciclo / Rotar casilla» (`POST /api/huertos/:id/cultivos/:cropId/rotar`) protegida por índice único parcial SQL (`WHERE active = true`), preservando intactas evidencias y puntos. | `HU-018` / `P-031` |
| **8 labores MSP + horas trabajadas + calendario lunar** | Ampliación de `TaskType` y formularios a las 9 labores (`PREPARACION`, `SIEMBRA`, `RIEGO`, `CUIDADO`, `BANO_PLANTAS`, `COSECHA`, `LIMPIEZA`, `SECADO`, `EMPAQUETADO`), soporte `hoursWorked` (`0.25–12 h`, bono `+2 pts/h`, tope `+8 pts`) y soporte de evidencias JPG, PNG y WEBP hasta 5 MB. | `HU-010`, `HU-012` / `P-024`, `P-026` |
| **Foro «La Asamblea» moderado** | Banner con reglas de convivencia, reporte ciudadano confidencial (`POST /api/foro/reportes`) y bandeja de moderación MSP (`OCULTAR`, `CERRAR_HILO`, `ELIMINAR`, `DESCARTAR`) con trazabilidad en `AuditLog`. | `HU-013` / `P-027` |
| **Bodega «El Resguardo» completa** | Incorporación de la 4.ª categoría oficial **`IMPLEMENTOS`** junto a herramientas, semillas y abonos, bloqueo de stock negativo y etiqueta de secado **100 g**. | `HU-014` / `P-028` |
| **Saberes ancestrales y fuentes oficiales** | Vista dedicada `#saberes` con guía educativa intercultural MSP 2017, advertencia clínica permanente, citas oficiales en formato IEEE y atribución verificable de imágenes Wikimedia Commons. | `HU-015` / `P-029` |

### 2.2. Cobertura del Modelo de Calidad ISO/IEC 25010:2023 (9 Características / 40 Subcaracterísticas)
La matriz completa se encuentra en `documentos-v2/01-analisis-requisitos/MATRIZ_ISO_25010_2023.md`, priorizando explícitamente las **5 características indispensables** solicitadas:
1. **Capacidad de interacción:** facilidad de operación, protección contra errores de usuario (middleware centralizado `errorHandler.js` y `api.js` eliminando mensajes técnicos crudos como `"Error 413"` y conservando formularios), involucramiento («jugabilidad» comunitaria vs. sobriedad MSP) e inclusividad (claro/oscuro, contraste AA, foco de teclado, `prefers-reduced-motion`).
2. **Fiabilidad:** ausencia de fallos (eliminación de excepciones no controladas, transacciones Prisma atómicas, manejo de concurrencia en casillas y validaciones) y disponibilidad (`/api/health`, `restart: unless-stopped` en Docker).
3. **Seguridad:** confidencialidad (`bcryptjs`, JWT `HttpOnly`, HTTPS, consentimientos LOPDP), integridad (anti-autovalidación, validación de firma binaria magic bytes en imágenes, bloqueo anti-sobregiro, CSP `script-src 'self'` sin eventos inline) y autenticidad (RBAC global + 11 permisos granulares por comunidad + `AuditLog`).
4. **Mantenibilidad:** refactorización modular integral del backend monolítico V1 (2,719 líneas en `server.js` → 11 routers temáticos, `config/`, `middlewares/`, `services/`, `domain.js`) y del frontend monolítico V1 (5,428 líneas en `app.js` → 11 módulos ES en `public/js/modules/`), con `npm run check` (42/42 archivos `.js` sin errores) y `npm test` (14/14 pruebas unitarias de dominio aprobadas).
5. **Flexibilidad:** adaptabilidad multi-dispositivo diseñada para escritorio (`1920px`), laptop (`1366px`), tableta (`768px`) y celular (`390px`) en múltiples navegadores, y escalabilidad mediante sesiones stateless, índices PostgreSQL y contenedores Docker Compose.

### 2.3. Estado de Verificación y Garantía de Calidad (QA)
- **Responsable exclusiva de QA:** **María Alquinga** (rama `qa/pruebas-v2`, corrigiendo la separación de roles observada en V1).
- **Diseño de suite V2:** **45 casos de prueba** documentados en `documentos-v2/04-pruebas-calidad/CASOS_DE_PRUEBA_V2.md` (`P-001..P-021` re-ejecución V1 corrigiendo los 6 casos observados, `P-022..P-031` nuevos casos funcionales V2, y `PC-001..PC-014` casos de calidad ISO/IEC 25010:2023), más reporte de defectos (`REPORTE_DEFECTOS_V2.md`) y suite automatizada (`codigo-v2/tests/quality/test_iso25010_v2.mjs`).
- **Resultados verificados hasta el 15-dic-2026:**
  - Verificación de sintaxis (`node --check` sobre 42 archivos `.js` backend/frontend/seeds/tests): **42/42 aprobados**.
  - Pruebas unitarias de dominio (`tests/domain.test.js`): **14/14 aprobadas**.
  - Ejecución formal QA en entorno desplegado (Ciclo 1 y Regresión Final por María Alquinga): `[COMPLETAR CON EL CONTEO REAL DE CASOS APROBADOS / REPROBADOS CORREGIDOS Y ENLACE A EVIDENCIAS TRAS EL CIERRE QA DE MARÍA]`.

---

## 3. Arquitectura del Producto y Organización del Ambiente de Desarrollo

Kawsapacha V2 mantiene una **arquitectura limpia de 3 capas** dentro de `codigo-v2/` (preservando la línea base V1 congelada en `codigo-v1/` y `documentos-v1/`, etiqueta `v1.0.0`):
1. **Presentación (`codigo-v2/public/`):** HTML5, CSS3 (`styles.css`, `kawsapacha-v2.css`, `kawsapacha-v2-playable.css`), JavaScript ES Modules (`public/js/main.js`, `app.js` y 11 módulos en `public/js/modules/`), Bootstrap 5.3, Bootstrap Icons 1.13, GSAP 3.15 y Lottie local.
2. **Lógica de Negocio (`codigo-v2/src/`):** Node.js 22 + Express 4.21 modular (`config/`, `middlewares/`, `routes/`, `controllers/`, `services/`, `domain.js`), Helmet CSP, `express-rate-limit`, Multer + Sharp.
3. **Persistencia e Infraestructura (`codigo-v2/prisma/`, `scripts/`, `Dockerfile`, `docker-compose.yml`):** PostgreSQL 16, Prisma ORM 6.14 con migraciones SQL aditivas (`00000000000000_baseline_v1` y `20261215000000_backend_v2_contract`), volumen `/uploads` y despliegue reproducible detrás de Nginx HTTPS.

La documentación V2 está centralizada en `documentos-v2/` por rol (`00-gestion-proyecto/`, `01-analisis-requisitos/`, `02-arquitectura-diseno/`, `03-herramientas-tecnologias/` y `04-pruebas-calidad/`), y la guía de instalación para nuevos desarrolladores figura en el `README.md` de la raíz.

---

## 4. Declaración Detallada de Uso de Inteligencia Artificial

*(Sincronizada con `documentos-v2/00-gestion-proyecto/DECLARACION_USO_IA_V2.md`)*

| Integrante | Rol | Herramienta(s) de IA | Uso específico realizado | Revisión y validación humana |
| :--- | :--- | :--- | :--- | :--- |
| **Anthony Minayo** | Gestor del Proyecto | Antigravity (Gemini) | Planificación V2, Contrato Compartido, auditoría de PRs, corrección de inconsistencias de integración (`139ccc7` y `9851416`), guías de despliegue VPS y borrador del informe final. | Revisión manual de código y documentación, ejecución de `node --check` (50/50) y `npm test` (14/14), control de ramas y coordinación del equipo. |
| **Nayia Cóndor** | Analista | Claude | Apoyo en redacción/estructuración del resumen MSP 2017, textos legales V2 (LOPDP/Foro/Términos), matriz ISO/IEC 25010:2023 (9×40) y criterios Gherkin `HU-001..HU-018`. | Contraste directo contra Lineamientos MSP 2017 y V1, corrección de actores `HU-001..HU-007`, revisión de 40 subcaracterísticas y trazabilidad RNF/HU/pruebas, exportación Word/PDF y commits/PR manuales. |
| **Ángel Barahona** | Diseñador | OpenCode | Organización de `ARQUITECTURA_Y_DISENO_V2` y estructuración de `kawsapacha-v2-playable.css` conforme al contrato compartido V2. | Revisión manual de clases/rutas/campos contra contrato V2, arquitectura 3 capas, ER V2 y compatibilidad V1→V2, tildes/ortografía, coherencia de diagramas Mermaid y exportación del PDF. |
| **Mateo Yaguari** | Programador Backend | ChatGPT y OpenAI Codex | Análisis del contrato V2, funcionalidades backend, migraciones Prisma, modularización, pruebas automatizadas, corrección de errores y documentación técnica. | Revisión de requisitos asignados, resultados de validaciones, cumplimiento del contrato compartido y verificación manual de commits y PR en GitHub. |
| **Lenin Jerez** | Programador Frontend | ChatGPT y OpenAI Codex | ChatGPT: análisis de requisitos, planificación de refactorización, revisión de código, defectos, documentación y pruebas. OpenAI Codex: implementación, modularización frontend, corrección de errores y verificaciones locales. | Revisión de diffs antes de commits, verificación UI en navegador/DevTools, sintaxis JS (`npm run check` / `npm test`), revisión HTTP/consola/CSP, control de alcance de archivos, commits/PR manuales y revisión documental. |
| **María Alquinga** | Tester (QA) | `[COMPLETAR CON HERRAMIENTA DE IA DE MARÍA]` | Apoyo en diseño de 45 casos de prueba (`P-001..P-031`, `PC-001..PC-014`), reporte de defectos y script `test_iso25010_v2.mjs`. | Diseño crítico de regresión V1 y ejecución real manual/automatizada con evidencias capturadas en la app desplegada. |

---

## 5. Resumen de Aprendizajes Obtenidos (Iteración 2)

1. **Separación real de roles y gobernanza Git:** establecer un *Contrato Compartido* y fronteras estrictas de carpetas por rama permitió que los 6 integrantes trabajaran en paralelo desde sus propias cuentas sin pisarse archivos. Al mismo tiempo, la auditoría de integración evidenció que la **sincronización temporal entre dependencias** (backend, diseño CSS, textos legales y frontend) es tan importante como el contrato escrito: integrar temprano y revisar PRs contra la versión actual de `develop` evitó que desfases entre ramas llegaran a producción.
2. **Calidad incorporada desde el diseño (ISO/IEC 25010:2023):** traducir las 5 características indispensables a mecanismos concretos (mensajes de error accionables en `errorHandler.js` y `api.js`, validación binaria de archivos, migraciones aditivas con índice único parcial, CSP estricto y doble personalidad visual) demostró que la calidad no es una fase cosmética final, sino una propiedad arquitectónica verificable.
3. **Valor práctico de la refactorización modular:** dividir monolitos de varios miles de líneas (`server.js` y `app.js`) en routers y módulos ES pequeños redujo drásticamente el tiempo para localizar y corregir defectos complejos (como el middleware `auth.requireAdmin`, los tipos de cerca o la cascada de borrado en reportes del foro).
4. **Dominio del negocio y respeto intercultural:** estudiar en profundidad los *Lineamientos MSP 2017* permitió pasar de un huerto genérico a una plataforma coherente con el ciclo real de los huertos medicinales ecuatorianos (suelos, fases lunares *Killa*, baño de plantas, secado a la sombra, empaquetado de 100 g, propuestas técnicas MSP y rotación de ciclos).
5. **Honestidad y rigor en QA y despliegue:** separar el rol de Tester de la programación y automatizar verificaciones de respaldo/migración (`copia-seguridad.sh` + `start.sh`) enseñó que un fallo en los scripts de arranque o una prueba mal ejecutada puede invalidar todo el esfuerzo de desarrollo; la evidencia real y trazable es la única garantía de calidad.

---

## 6. Referencias Bibliográficas (Formato IEEE)

1. Ministerio de Salud Pública del Ecuador, *Implementación de huertos medicinales en los establecimientos de salud del primer nivel de atención. Lineamientos*, 1.ª ed. Quito, Ecuador: Dirección Nacional de Salud Intercultural – MSP, 2017.
2. Ministerio de Salud Pública del Ecuador, *Manual del Modelo de Atención Integral de Salud — MAIS (Familiar, Comunitario e Intercultural)*. Quito, Ecuador: MSP, 2012.
3. Ministerio de Salud Pública del Ecuador, *Acuerdo Ministerial 244: Reglamento para el registro y control de productos naturales de uso medicinal*, citado en [1].
4. Asamblea Constituyente, *Constitución de la República del Ecuador*, Registro Oficial 449, 20 de octubre de 2008, Art. 57, num. 12.
5. Congreso Nacional del Ecuador, *Ley Orgánica de Salud*, Registro Oficial Suplemento 423, 22 de diciembre de 2006, Arts. 189–190.
6. Asamblea Nacional del Ecuador, *Ley Orgánica de Protección de Datos Personales (LOPDP)*, Registro Oficial Quinto Suplemento 459, 26 de mayo de 2021.
7. Presidencia de la República del Ecuador, *Reglamento General de la Ley Orgánica de Protección de Datos Personales* (Decreto Ejecutivo 904), Registro Oficial Tercer Suplemento 435, 13 de noviembre de 2023.
8. *Systems and software engineering — Systems and software Quality Requirements and Evaluation (SQuaRE) — Product quality model*, ISO/IEC 25010:2023, International Organization for Standardization, Ginebra, 2023.
9. J. C. Donoso, *Módulo Agronomía Andina*. Colta, Chimborazo: Instituto Jatun Yachay Wasi, 2016 (Tabla 1 de suelos compatibles citada en [1]).
10. L. E. Cachiguango, *Clasificación general de plantas medicinales (plantas calientes y frías)*, en [1], Anexo 5.
11. Escuela Politécnica Nacional, *ISWD652 Calidad de Software — Definición del Proyecto «Huertos Medicinales Comunitarios» y Retroalimentación General Versión 1*, Facultad de Ingeniería de Sistemas, Quito, 2026B.
12. OpenJS Foundation, *Node.js v22 LTS Documentation* y *Express 4.x API Reference*, 2025–2026. [En línea]. Disponible en: https://nodejs.org/docs y https://expressjs.com
13. Prisma Data, Inc., *Prisma ORM Documentation (v6.14)*, 2025–2026. [En línea]. Disponible en: https://www.prisma.io/docs
14. PostgreSQL Global Development Group, *PostgreSQL 16 Documentation*, 2025. [En línea]. Disponible en: https://www.postgresql.org/docs/16/
15. Bootstrap Team y GreenSock, *Bootstrap 5.3 Documentation* y *GSAP 3 Documentation*, 2025–2026. [En línea]. Disponible en: https://getbootstrap.com y https://gsap.com
16. Docker, Inc., *Docker Compose Documentation*, 2025–2026. [En línea]. Disponible en: https://docs.docker.com/compose/
17. Wikimedia Commons, *Colección de fotografías botánicas bajo licencias Creative Commons (CC0, CC BY, CC BY-SA)*, atribuciones detalladas en `codigo-v2/public/assets/ATTRIBUTION.json`.
18. Google DeepMind / Antigravity, *Asistente de desarrollo basado en modelos Gemini* (herramienta declarada en la Sección 4), 2026.
19. Anthropic, *Claude* (asistente de IA utilizado para apoyo de análisis y estructuración documental declarado en la Sección 4), 2026. [En línea]. Disponible en: https://claude.ai
20. OpenAI, *ChatGPT* y *OpenAI Codex* (herramientas de IA utilizadas para apoyo de desarrollo backend/frontend declaradas en la Sección 4), 2026. [En línea]. Disponible en: https://openai.com
21. Anomaly / SST, *OpenCode* (asistente de IA utilizado para apoyo de diseño y documentación de arquitectura declarado en la Sección 4), 2026. [En línea]. Disponible en: https://opencode.ai `[AGREGAR CITA ADICIONAL SI MARÍA REPORTA OTRA HERRAMIENTA]`
