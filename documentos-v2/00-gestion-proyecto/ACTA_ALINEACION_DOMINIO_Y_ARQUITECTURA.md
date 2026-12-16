# Acta de Sesión de Alineación de Dominio MSP 2017 y Arquitectura Técnica — Kawsapacha V2

- **Institución / Asignatura:** Escuela Politécnica Nacional (EPN) — ISWD652 Calidad de Software (2026B)
- **Equipo:** MalanaCode (*"Estructurando la calidad línea por línea"*)
- **Fecha de sesión:** Jueves 10 de diciembre de 2026 (Duración: 45 minutos)
- **Moderadores:** Anthony Minayo (*Gestor del Proyecto*) y Nayia Cóndor (*Analista*)
- **Propósito:** Unificar el entendimiento técnico de la arquitectura real de 3 capas (corrigiendo la confusión ocurrida en la Demo V1) y consolidar el dominio de los *Lineamientos para la implementación de huertos medicinales en el Primer Nivel de Atención* (MSP Ecuador, 2017) junto con los criterios de calidad ISO/IEC 25010:2023.

---

## 1. Arquitectura Real de 3 Capas — Resumen Ejecutivo para los 6 Integrantes

Para que cualquier integrante del equipo explique la arquitectura sin errores ni contradicciones durante evaluaciones y demostraciones, el stack real de **Kawsapacha V2** se organiza estrictamente en tres capas:

```mermaid
flowchart TB
    subgraph L1["1. Capa de Presentación (Frontend — codigo-v2/public/)"]
        F1["HTML5 semántico + CSS3 (styles.css, kawsapacha-v2.css, kawsapacha-v2-playable.css)"]
        F2["JavaScript Vanilla ES Modules (public/js/main.js → app.js + 11 módulos en public/js/modules/)"]
        F3["Librerías locales sin CDN (CSP 'self'): Bootstrap 5.3, Bootstrap Icons 1.13, GSAP 3.15, Lottie SVG local"]
    end

    subgraph L2["2. Capa de Lógica de Negocio (Backend — codigo-v2/src/)"]
        B1["Node.js 22 (compatible >= 20) + Express 4.21.2 (API REST modular)"]
        B2["Capas: config/ · middlewares/ · routes/ (11 routers) · controllers/ · services/ · domain.js"]
        B3["Seguridad: Helmet CSP ('self'), express-rate-limit, JWT HttpOnly, bcryptjs, Multer + Sharp (magic bytes), AuditLog"]
    end

    subgraph L3["3. Capa de Datos y Despliegue (Persistencia)"]
        D1["PostgreSQL 16 + Prisma ORM 6.14.0 (migraciones SQL aditivas en codigo-v2/prisma/migrations/)"]
        D2["Volumen persistente /uploads (evidencias agrícolas y fotografías botánicas WebP)"]
        D3["Infraestructura reproducible: Docker + Docker Compose detrás de Nginx con TLS/HTTPS"]
    end

    L1 -->|"Fetch JSON / FormData (same-origin + cookie HttpOnly)"| L2
    L2 -->|"Prisma Client + transacciones SQL"| L3
```

### Puntos clave que los 6 integrantes deben dominar
1. **No existe framework SPA compilado (no es React/Angular/Vue):** el frontend es **HTML5 + CSS3 + JavaScript ES Modules nativo**, servido directamente por Express desde `/public`, cumpliendo la política **CSP `script-src 'self'`** (cero scripts externos ni `onclick` inline).
2. **Doble personalidad visual (retroalimentación Demo V1):**
   - `body.kp-mode-community`: experiencia lúdica/«jugable» para la comunidad (colores botánicos vivos, barras de crecimiento y XP, misiones, medallas y animaciones GSAP/Lottie).
   - `body.kp-mode-msp`: estética institucional sobria y técnica reservada para el panel de Administración MSP.
3. **Migraciones no destructivas:** el paso de V1 a V2 usa `00000000000000_baseline_v1` y la migración aditiva `20261215000000_backend_v2_contract` (incluyendo el índice único parcial SQL `"Crop_gardenId_cell_active_key"` sobre `active = true`) para preservar el 100% de los datos históricos.

---

## 2. Resumen del Dominio del Producto (Lineamientos MSP Ecuador, 2017)

1. **Marco intercultural (`MAIS-FCI`):** el huerto medicinal (*hampi chakra* en kichwa) materializa el diálogo de saberes entre medicina ancestral-tradicional y el Primer Nivel de Atención del MSP, bajo la Constitución de 2008 (Art. 57, num. 12). **No utiliza agroquímicos sintéticos.**
2. **Clasificación térmica andina y advertencia clínica:**
   - **Plantas cálidas** (señalética **ROJA**): generan calor (ej. romero, ruda, orégano, manzanilla).
   - **Plantas frías o frescas** (señalética **VERDE / BLANCA**): generan frescura (ej. llantén, sábila, menta, toronjil, caléndula).
   - **Regla ética obligatoria:** toda ficha aclara que la información es educativa y cultural, y **no sustituye consulta, diagnóstico ni prescripción médica**.
3. **Tabla 1 MSP 2017 — 6 tipos de suelo compatibles:** `ARCILLOSO` (menta, toronjil), `LIMOSO`, `ARENOSO` (romero, salvia), `MARGOSO` (equilibrado para múltiples especies), `GREDOSO` y `PANTANOSO`.
4. **4 Fases lunares andinas (*Killa*):**
   - *Yana Killa* (luna oscura): preparación de tierra, abonado, deshierbe.
   - *Wiñak Killa* (cuarto creciente): siembra, trasplante, riego y cuidados de crecimiento.
   - *Pura Killa* (luna llena): siembra, baño de las plantas y cosecha de partes aéreas (hojas y flores).
   - *Wañuk Killa* (cuarto menguante): cosecha de raíces/semillas, limpieza, secado y empaquetado (menor humedad).
5. **Tipos de cerca (`Garden.fence`):** `CERCA_VIVA` (seto vegetal), `MADERA`, `MALLA`, `PIEDRA` (pircado andino) y `NINGUNA` (con compatibilidad de lectura para registros históricos `SI`/`NO`).
6. **8 Labores oficiales del ciclo (+ riego) y postcosecha:** `PREPARACION`, `SIEMBRA`, `RIEGO`, `CUIDADO`, `BANO_PLANTAS` (1–2 días antes de cosechar; no lavar las plantas después de cosechar si van a secado), `COSECHA`, `LIMPIEZA`, `SECADO` (a la sombra 10–15 días) y `EMPAQUETADO` (fundas herméticas de **100 g** con etiqueta de trazabilidad y caducidad de 6 meses Costa/Amazonía o 12 meses Sierra).
7. **Flujos V2 del audio Demo V1:**
   - **Propuesta comunitaria de plantas (`HU-017`):** cualquier `USUARIO` puede proponer una especie (`status = PENDIENTE`, no visible en catálogo público) hasta que el `ADMINISTRADOR` MSP la autorice o rechace con motivo.
   - **Mini-catálogo dinámico del huerto y rotación de ciclos (`HU-018`):** cada huerto separa sus plantas activas del Catálogo General MSP; al finalizar cosecha se rota la casilla archivando el cultivo (`active = false`) **sin perder evidencias ni puntos acreditados**.

---

## 3. Registro de Asistencia y Compromisos por Rol

| Integrante | Rol Oficial V2 | Rama Git Exclusiva | Compromiso clave acordado en sesión | Asistencia |
| :--- | :--- | :--- | :--- | :---: |
| **Anthony Minayo** | Gestor del Proyecto (PM) | `docs/gestion-pm` | Gobernanza GitHub, seguimiento diario, control de PRs, despliegue VPS, consolidación IA, video e informe final PDF. | Presente |
| **Nayia Cóndor** | Analista de Requisitos | `docs/analisis-requisitos` | Resumen MSP 2017, textos legales V2 (LOPDP/Foro/Términos), matriz ISO/IEC 25010:2023 (9×40) y `HU-001` a `HU-018`. | Presente |
| **Ángel Barahona** | Diseñador Arquitectura y UI/UX | `design/arquitectura-ui` | Hoja `kawsapacha-v2-playable.css` (modo dual, cercas, 4 etapas, mapa, 4 viewports) y documento `ARQUITECTURA_Y_DISENO_V2`. | Presente |
| **Mateo Yaguari** | Programador Backend y BD | `feat/backend-v2` | Migración Prisma V2 no destructiva, endpoints del Contrato Compartido V2, refactorización modular `src/` y pruebas de dominio. | Presente |
| **Lenin Jerez** | Programador Frontend | `feat/frontend-v2` | Fix `P-015` (`selectedPlant`), modularización `public/js/modules/`, eliminación de `onclick` inline (CSP) y vistas V2. | Presente |
| **María Alquinga** | Tester / QA | `qa/pruebas-v2` | Diseño y ejecución honesta de los 45 casos (`P-001..P-031`, `PC-001..PC-014`), reporte de defectos, evidencias reales y suite automatizada ISO 25010. | Presente |

---

## 4. Acuerdos Operativos y Criterios de Calidad

1. **Única Fuente de Verdad:** todos los nombres de campos, enums, rutas REST, clases CSS e IDs se rigen estrictamente por `specs-por-rol/00_CONTRATO_COMPARTIDO_V2.md`.
2. **Separación de roles y honestidad QA:** ningún programador firma casos de prueba oficiales; toda la ejecución y firma de QA corresponde a **María Alquinga**, registrando explícitamente los ciclos *Reprobado → Corregido → Aprobado* con capturas reales.
3. **Transparencia de uso de IA:** cada integrante documentará en `DECLARACION_USO_IA_V2.md` las herramientas empleadas y la validación humana realizada.
