# Informe Final — Proyecto Versión 2 (Contenido Completo para Plantilla Word EPN → `Proyecto-Version2-MalanaCode.pdf`)

> **Instrucciones de cierre para Anthony Minayo (PM):**
> 1. Este contenido ya fue trasladado automáticamente a la **plantilla oficial de Word de la EPN** en [`Proyecto-Version2-MalanaCode.docx`](./Proyecto-Version2-MalanaCode.docx), conservando encabezados, logos EPN, portada y estilos institucionales.
> 2. Antes de exportar **`Proyecto-Version2-MalanaCode.pdf`** el **17 de diciembre de 2026**, completa los marcadores resaltados en amarillo (`[COMPLETAR ...]`):
>    - El enlace público del video demostrativo (5–10 min).
>    - La herramienta exacta de IA confirmada por **María Alquinga** (Tester QA) y su cita en Referencias si corresponde.
>    - Los conteos y dictámenes reales tras el cierre de QA de María Alquinga (`P-001..P-031` y `PC-001..PC-014`) y el enlace final al archivo de casos firmado.

---

## PORTADA (DATOS GENERALES EPN)

- **Nombre de los estudiantes:** María Alquinga, Ángel Barahona, Nayia Cóndor, Lenin Jerez, Anthony Minayo, Mateo Yaguari
- **Fecha:** 17-12-2026
- **Tema:** Proyecto: Desarrollo del producto versión 2 — *Kawsapacha: Huertos Medicinales Comunitarios*
- **Grupo:** MalanaCode (*«Estructurando la calidad línea por línea»*)
- **Repositorio GitHub (código V1/V2, documentación completa y README):** `https://github.com/AnnthonyThony/proyecto-huertos-medicinales-MalanaCode`
- **Link Aplicación Funcional (Producción HTTPS):** `https://kawsapacha.ejedigital.io`
- **Link Documentación Técnica Web V2:** `https://kawsapacha.ejedigital.io/documentacion`
- **Link Salud del Servicio (`/api/health`):** `https://kawsapacha.ejedigital.io/api/health`
- **Link Video Demostrativo V2 (5–10 min):** `[COMPLETAR: ENLACE PÚBLICO DEL VIDEO DEMOSTRATIVO (5–10 MIN)]`

---

## DESCRIPCIÓN DE LA TAREA (VERSIÓN 2)

El Ministerio de Salud Pública del Ecuador (MSP), en el marco del Modelo de Atención Integral de Salud Familiar, Comunitario e Intercultural (**MAIS-FCI**) y los *Lineamientos para la implementación de huertos medicinales en los establecimientos de salud del primer nivel de atención* (MSP, 2017) [1], impulsa la **Versión 2** de la plataforma web educativa y gamificada **Kawsapacha — Tierra & Comunidad** (*Hampi chakra*).

Para la segunda iteración se cumplió integralmente con:
1. Los **15 requerimientos funcionales escritos** de la *Retroalimentación General Versión 1* y la *Definición del Proyecto*.
2. Las **observaciones verbales de la demostración V1**: doble personalidad visual (panel sobrio para Administrador MSP vs. experiencia comunitaria «jugable»), propuesta comunitaria de plantas con autorización del Administrador MSP, y separación del Catálogo General MSP frente al mini-catálogo dinámico por huerto con rotación de ciclos sin pérdida de historial ni puntos.
3. El modelo de calidad **ISO/IEC 25010:2023** (matriz completa 9 características × 40 subcaracterísticas [2]) priorizando las **5 características indispensables**: *Capacidad de interacción*, *Fiabilidad*, *Seguridad*, *Mantenibilidad* y *Flexibilidad*.
4. Separación estricta de roles entre los 6 integrantes, repositorio GitHub con líneas base V1 y V2 completas, `README.md` para desarrolladores, verificación de calidad por Tester dedicada, video demostrativo (5–10 minutos) e informe final en la plantilla oficial de la EPN.

---

## CONTENIDO

### 1. Equipo MalanaCode, Roles Oficiales y Ramas Git

| Integrante | Rol Oficial en Versión 2 | Rama Git | Carpetas bajo su responsabilidad |
| :--- | :--- | :--- | :--- |
| **Anthony Minayo** | Gestor del Proyecto (PM) | `docs/gestion-pm` | `documentos-v2/00-gestion-proyecto/`, `README.md`, `.github/` y PRs hacia `develop`/`main` |
| **Nayia Cóndor** | Analista de Requisitos e ISO 25010 | `docs/analisis-requisitos` | `documentos-v2/01-analisis-requisitos/` |
| **Ángel Barahona** | Diseñador de Arquitectura y UI/UX | `design/arquitectura-ui` | `documentos-v2/02-arquitectura-diseno/`, `codigo-v2/public/css/`, `codigo-v2/public/assets/` |
| **Mateo Yaguari** | Programador Backend y BD | `feat/backend-v2` | `codigo-v2/src/`, `codigo-v2/prisma/`, `codigo-v2/tests/`, `03-herramientas-tecnologias/` |
| **Lenin Jerez** | Programador Frontend | `feat/frontend-v2` | `codigo-v2/public/js/`, `codigo-v2/public/index.html`, `codigo-v2/public/app.js`, `03-herramientas-tecnologias/` |
| **María Alquinga** | Tester / Garantía de Calidad (QA) | `qa/pruebas-v2` | `documentos-v2/04-pruebas-calidad/`, `codigo-v2/tests/quality/`, `codigo-v2/tests/e2e/` |

---

### 2. Índice Maestro de Entregables en GitHub (Enlaces Directos para Evaluación)

Todos los enlaces apuntan a la rama principal del repositorio (`https://github.com/AnnthonyThony/proyecto-huertos-medicinales-MalanaCode`), facilitando la revisión directa de cada documento Markdown, Word, PDF y módulo de código fuente por parte de la profesora y del equipo evaluador:

| Área / Carpeta | Artefacto | Propósito | Enlace directo en GitHub |
| :--- | :--- | :--- | :--- |
| **Raíz** | `README.md` | Guía integral del repositorio, estructura V1/V2, roles y ejecución local/Docker | `https://github.com/AnnthonyThony/proyecto-huertos-medicinales-MalanaCode/blob/main/README.md` |
| **Raíz** | `.github/pull_request_template.md` | Plantilla obligatoria de PR con trazabilidad por rol, HU e ISO 25010 | `https://github.com/AnnthonyThony/proyecto-huertos-medicinales-MalanaCode/blob/main/.github/pull_request_template.md` |
| **V1 (Base)** | `codigo-v1/` | Snapshot congelado de Versión 1 (etiqueta `v1.0.0`) | `https://github.com/AnnthonyThony/proyecto-huertos-medicinales-MalanaCode/tree/main/codigo-v1` |
| **V1 (Base)** | `documentos-v1/` | Lineamientos MSP 2017, definición del proyecto, retroalimentación e informe V1 | `https://github.com/AnnthonyThony/proyecto-huertos-medicinales-MalanaCode/tree/main/documentos-v1` |
| **00 — Gestión PM** | `00-gestion-proyecto/README.md` | Índice de entregables de gestión y criterios de control del PM | `https://github.com/AnnthonyThony/proyecto-huertos-medicinales-MalanaCode/blob/main/documentos-v2/00-gestion-proyecto/README.md` |
| **00 — Gestión PM** | `PLAN_TRABAJO_V2.md` / `.pdf` | Plan operativo (10–17 dic), riesgos y matriz 15+3 e ISO 25010 | `https://github.com/AnnthonyThony/proyecto-huertos-medicinales-MalanaCode/blob/main/documentos-v2/00-gestion-proyecto/PLAN_TRABAJO_V2.pdf` |
| **00 — Gestión PM** | `ACTA_ALINEACION_DOMINIO_Y_ARQUITECTURA.md` | Acta de alineación MSP 2017 y arquitectura real de 3 capas | `https://github.com/AnnthonyThony/proyecto-huertos-medicinales-MalanaCode/blob/main/documentos-v2/00-gestion-proyecto/ACTA_ALINEACION_DOMINIO_Y_ARQUITECTURA.md` |
| **00 — Gestión PM** | `GUIA_REVISION_PR_Y_DESPLIEGUE_VPS_V2.md` | Auditoría de PRs #1–#4, pulido `9851416` y procedimiento reproducible VPS | `https://github.com/AnnthonyThony/proyecto-huertos-medicinales-MalanaCode/blob/main/documentos-v2/00-gestion-proyecto/GUIA_REVISION_PR_Y_DESPLIEGUE_VPS_V2.md` |
| **00 — Gestión PM** | `PASOS_DESPLIEGUE_RAPIDO_VPS_V2.md` | Guía rápida de 3 bloques (respaldo, deploy Docker y 5 smoke checks) | `https://github.com/AnnthonyThony/proyecto-huertos-medicinales-MalanaCode/blob/main/documentos-v2/00-gestion-proyecto/PASOS_DESPLIEGUE_RAPIDO_VPS_V2.md` |
| **00 — Gestión PM** | `DECLARACION_USO_IA_V2.md` | Registro consolidado de herramientas de IA y validación humana | `https://github.com/AnnthonyThony/proyecto-huertos-medicinales-MalanaCode/blob/main/documentos-v2/00-gestion-proyecto/DECLARACION_USO_IA_V2.md` |
| **00 — Gestión PM** | `GUION_VIDEO_V2.md` | Guión de demostración de 7–9 min (todos los perfiles + docs + dev) | `https://github.com/AnnthonyThony/proyecto-huertos-medicinales-MalanaCode/blob/main/documentos-v2/00-gestion-proyecto/GUION_VIDEO_V2.md` |
| **00 — Gestión PM** | `INFORME_FINAL_V2_CONTENIDO.md` | Texto maestro consolidado del informe V2 | `https://github.com/AnnthonyThony/proyecto-huertos-medicinales-MalanaCode/blob/main/documentos-v2/00-gestion-proyecto/INFORME_FINAL_V2_CONTENIDO.md` |
| **00 — Gestión PM** | `specs-por-rol/` (00 a 06) | Contrato Compartido V2 (`00_CONTRATO_COMPARTIDO_V2.md`) y guías por rol | `https://github.com/AnnthonyThony/proyecto-huertos-medicinales-MalanaCode/tree/main/documentos-v2/00-gestion-proyecto/specs-por-rol` |
| **01 — Requisitos** | `01-analisis-requisitos/README.md` | Índice de análisis de requisitos, LOPDP e ISO/IEC 25010:2023 | `https://github.com/AnnthonyThony/proyecto-huertos-medicinales-MalanaCode/blob/main/documentos-v2/01-analisis-requisitos/README.md` |
| **01 — Requisitos** | `HISTORIAS_USUARIO_V2.md` / `.docx` / `.pdf` | Especificación Gherkin de `HU-001` a `HU-018` con tareas y prioridades | `https://github.com/AnnthonyThony/proyecto-huertos-medicinales-MalanaCode/blob/main/documentos-v2/01-analisis-requisitos/HISTORIAS_USUARIO_V2.md` |
| **01 — Requisitos** | `MATRIZ_ISO_25010_2023.md` | Matriz completa 9 características × 40 subcaracterísticas y 15 RNF medibles | `https://github.com/AnnthonyThony/proyecto-huertos-medicinales-MalanaCode/blob/main/documentos-v2/01-analisis-requisitos/MATRIZ_ISO_25010_2023.md` |
| **01 — Requisitos** | `RESUMEN_DOMINIO_MSP_2017.md` | Guía normativa MSP 2017: suelos, fases lunares *Killa*, cercas y 8 labores | `https://github.com/AnnthonyThony/proyecto-huertos-medicinales-MalanaCode/blob/main/documentos-v2/01-analisis-requisitos/RESUMEN_DOMINIO_MSP_2017.md` |
| **01 — Requisitos** | `TEXTOS_LEGALES_Y_FUENTES_V2.md` | Términos y condiciones, Política LOPDP, Reglas del Foro y citas IEEE | `https://github.com/AnnthonyThony/proyecto-huertos-medicinales-MalanaCode/blob/main/documentos-v2/01-analisis-requisitos/TEXTOS_LEGALES_Y_FUENTES_V2.md` |
| **02 — Arquitectura** | `02-arquitectura-diseno/README.md` | Índice de arquitectura modular y diseño UI/UX | `https://github.com/AnnthonyThony/proyecto-huertos-medicinales-MalanaCode/blob/main/documentos-v2/02-arquitectura-diseno/README.md` |
| **02 — Arquitectura** | `ARQUITECTURA_Y_DISENO_V2.md` / `.pdf` | Arquitectura 3 capas, modelo ER V2, doble personalidad y accesibilidad | `https://github.com/AnnthonyThony/proyecto-huertos-medicinales-MalanaCode/blob/main/documentos-v2/02-arquitectura-diseno/ARQUITECTURA_Y_DISENO_V2.md` |
| **03 — Tecnología** | `03-herramientas-tecnologias/README.md` | Índice técnico de backend y frontend V2 | `https://github.com/AnnthonyThony/proyecto-huertos-medicinales-MalanaCode/blob/main/documentos-v2/03-herramientas-tecnologias/README.md` |
| **03 — Tecnología** | `HERRAMIENTAS_Y_TECNOLOGIAS_V2.md` | Stack verificado (`package-lock.json`), arquitectura ES Modules y QA técnica | `https://github.com/AnnthonyThony/proyecto-huertos-medicinales-MalanaCode/blob/main/documentos-v2/03-herramientas-tecnologias/HERRAMIENTAS_Y_TECNOLOGIAS_V2.md` |
| **03 — Tecnología** | `MODULARIZACION_BACKEND_V2.md` | Refactorización del backend por capas y routers temáticos | `https://github.com/AnnthonyThony/proyecto-huertos-medicinales-MalanaCode/blob/main/documentos-v2/03-herramientas-tecnologias/MODULARIZACION_BACKEND_V2.md` |
| **03 — Tecnología** | `GUIA_REFACTORIZACION_Y_API_V2.md` | Contrato API y migración gradual desde código V1 | `https://github.com/AnnthonyThony/proyecto-huertos-medicinales-MalanaCode/blob/main/documentos-v2/03-herramientas-tecnologias/GUIA_REFACTORIZACION_Y_API_V2.md` |
| **04 — Pruebas QA** | `04-pruebas-calidad/README.md` | Lineamientos y trazabilidad de pruebas QA | `https://github.com/AnnthonyThony/proyecto-huertos-medicinales-MalanaCode/blob/main/documentos-v2/04-pruebas-calidad/README.md` |
| **04 — Pruebas QA** | `CASOS_DE_PRUEBA_V2.md` | Diseño de los 45 casos (`P-001..P-031` y `PC-001..PC-014`) *(en `qa/pruebas-v2`, integrándose a `main`)* | `https://github.com/AnnthonyThony/proyecto-huertos-medicinales-MalanaCode/blob/qa/pruebas-v2/documentos-v2/04-pruebas-calidad/CASOS_DE_PRUEBA_V2.md` |
| **04 — Pruebas QA** | `REPORTE_DEFECTOS_V2.md` | Registro de defectos Ciclo 1 → Regresión *(en `qa/pruebas-v2`, integrándose a `main`)* | `https://github.com/AnnthonyThony/proyecto-huertos-medicinales-MalanaCode/blob/qa/pruebas-v2/documentos-v2/04-pruebas-calidad/REPORTE_DEFECTOS_V2.md` |
| **04 — Pruebas QA** | `evidencias/` + Casos firmados (`.docx`/`.pdf`) | Capturas reales de ejecución y plantilla firmada por María Alquinga | `https://github.com/AnnthonyThony/proyecto-huertos-medicinales-MalanaCode/tree/main/documentos-v2/04-pruebas-calidad` |
| **Código V2** | `codigo-v2/src/` y `codigo-v2/prisma/schema.prisma` | Backend Express modular (11 routers), `domain.js` y esquema PostgreSQL | `https://github.com/AnnthonyThony/proyecto-huertos-medicinales-MalanaCode/tree/main/codigo-v2/src` |
| **Código V2** | `codigo-v2/public/` | SPA HTML5, 11 módulos ES (`js/modules/`), estilos V2 (`kawsapacha-v2-playable.css`) y visor `/documentacion` | `https://github.com/AnnthonyThony/proyecto-huertos-medicinales-MalanaCode/tree/main/codigo-v2/public` |
| **Código V2** | `codigo-v2/tests/` | Pruebas unitarias (`domain.test.js`), integración y suite ISO/IEC 25010 (`test_iso25010_v2.mjs`) | `https://github.com/AnnthonyThony/proyecto-huertos-medicinales-MalanaCode/tree/main/codigo-v2/tests` |

> *(Nota para el cierre final: una vez fusionados los PRs de `docs/gestion-pm` y `qa/pruebas-v2` hacia `develop` y `main`, los enlaces de `CASOS_DE_PRUEBA_V2.md` y `REPORTE_DEFECTOS_V2.md` quedarán también disponibles directamente bajo `/blob/main/...`.)*

---

### 3. Evolución Funcional V1 → V2 (15 Escritos + 3 Observaciones del Audio Demo V1)

| # | Requerimiento oficial (Profesora / MSP) | Implementación verificable en Versión 2 | Trazabilidad |
| :-: | :--- | :--- | :--- |
| 1 | Nombre del software | Consolidado como **Kawsapacha — Tierra & Comunidad** en portada, navegación, visor `/documentacion` y metadatos. | `HU-001`, `HU-015` |
| 2 | Mapa del Ecuador con los huertos | Vista pública y privada `#mapa` (`map-ecuador.js` + `GET /api/huertos/mapa`) con silueta SVG continental y Galápagos (100 % CSP), pines por estado, filtros por provincia/suelo y ficha emergente hacia el huerto 2D. | `HU-008` / `P-022` |
| 3 | Huerto virtual 2D (tipo de huerto, cerca y plantas) | Configurador y tablero 2D con tipología (`TIERRA`, `VERTICAL`, `COLGANTE`, `RECIPIENTES`), **5 tipos de cerca V2** (`CERCA_VIVA`, `MADERA`, `MALLA`, `PIEDRA`, `NINGUNA` + compatibilidad histórica `SI`/`NO`) y ciclo fenológico visible (`25%`–`100%`). Corrección del bug V1 `P-015` (`selectedPlant`). | `HU-004`, `HU-005`, `HU-011` / `P-015`, `P-025` |
| 4 | Visualización de rankings | Ranking Nacional Justo (`GET /api/ranking`) normalizando puntos aprobados ÷ cultivos activos (`active: true`), filtros por tipo/búsqueda y corrección de `where` en ruta. | `HU-007`, `HU-012` / `P-019` |
| 5 | Enseñanza de saberes ancestrales y usos medicinales | Vista `#saberes` (`sources.js`) con cosmovisión MAIS-FCI, clasificación térmica (cálidas en rojo / frías en verde-blanco), calendario lunar, precauciones y aviso sanitario permanente. | `HU-003`, `HU-015` / `P-029` |
| 6 | Actividades con evidencias (8 labores MSP + riego) y calendario lunar | 9 valores `TaskType` (`PREPARACION`, `SIEMBRA`, `RIEGO`, `CUIDADO`, `BANO_PLANTAS`, `COSECHA`, `LIMPIEZA`, `SECADO`, `EMPAQUETADO`), alerta lunar en vivo (`×1,25` si es propicia; `×1,00` educativa si no) y fotos JPG/PNG/WEBP hasta 5 MB. | `HU-006`, `HU-010` / `P-016..P-018`, `P-024` |
| 7 | Gamificación integral | Barra XP, niveles (`APRENDIZ`, `OFICIAL`, `MAESTRO`), retos/misiones reclamables, `hoursWorked` (`0.25–12 h`, `+2 pts/h`, tope `+8`), talentos certificados (`+25 pts`) y animaciones locales GSAP/Lottie. | `HU-007`, `HU-012` / `P-026` |
| 8 | Validación MSP de veracidad de huertos | Flujo `PENDIENTE` → `ACTIVO` / `OBSERVADO` por Administrador MSP con observación obligatoria en rechazo y trazabilidad `AuditLog`. | `HU-004`, `HU-007` / `P-020`, `P-021` |
| 9 | Foro «La Asamblea» con moderación | Reglas visibles de convivencia, reporte ciudadano confidencial (`POST /api/foro/reportes`) y bandeja administrativa MSP (`OCULTAR`, `CERRAR_HILO`, `ELIMINAR`, `DESCARTAR`) con `AuditLog`. | `HU-013` / `P-027` |
| 10 | Gestión del catálogo general de plantas medicinales | CRUD administrativo, señalética térmica automática, suelos Tabla 1 MSP, compatibilidad altitudinal, filtros combinados y paginación. | `HU-003` / `P-007..P-009` |
| 11 | Bodega «El Resguardo» completa | Incorporación de **`IMPLEMENTOS`** junto a herramientas, semillas y abonos; bloqueo de stock negativo transaccional; lotes de secado y etiqueta **100 g** con cualidad térmica, indicaciones, precauciones y caducidad. | `HU-014` / `P-028` |
| 12–14 | 3 consentimientos obligatorios al registrarse | Términos y Condiciones, Política de Datos Personales (LOPDP) y Reglas del Foro obligatorios en UI y `POST /api/auth/register`, con modal secundario `#legalDocModal` sin perder lo escrito. | `HU-009` / `P-023` |
| 15 | Visualización de fuentes de información | Bibliografía institucional y académica en formato IEEE dentro de `#saberes` y créditos verificables de Wikimedia Commons (`ATTRIBUTION.json`). | `HU-015` / `P-029` |
| 16 | *(Audio V1)* Doble personalidad visual | `body.kp-mode-msp` (estética sobria/formal para el Administrador MSP) vs. `body.kp-mode-community` (interfaz viva, lúdica y «jugable» para la comunidad) en `kawsapacha-v2-playable.css`. | `HU-011`, `HU-012`, `HU-016` / `PC-003` |
| 17 | *(Audio V1)* Propuesta comunitaria de plantas + autorización MSP | Cualquier `USUARIO` propone nuevas especies (`POST /api/plantas/propuestas`, estado `PENDIENTE` oculto al público) y el `ADMINISTRADOR` MSP las autoriza o rechaza con motivo (`PATCH /api/admin/plantas/:id/autorizar`). | `HU-017` / `P-030` |
| 18 | *(Audio V1)* Mini-catálogo dinámico y rotación de ciclos | Pestañas separadas (*Tablero 2D*, *Mis Plantas Activas*, *Historial de Ciclos*), duración `cycleMonths` y rotación transaccional (`POST /api/huertos/:id/cultivos/:cropId/rotar`) con índice único parcial SQL (`WHERE active = true`), conservando evidencias y puntos. | `HU-018` / `P-031` |

---

### 4. Historias de Usuario V2 (`HU-001` a `HU-018`)

Las 18 historias completas en formato Gherkin, con criterios ideales/excepcionales, tareas de implementación y trazabilidad constan en [`HISTORIAS_USUARIO_V2.md`](https://github.com/AnnthonyThony/proyecto-huertos-medicinales-MalanaCode/blob/main/documentos-v2/01-analisis-requisitos/HISTORIAS_USUARIO_V2.md) (y sus exportaciones `.docx` y `.pdf`):

| ID | Título de la Historia de Usuario | Prioridad | Estimación |
| :-: | :--- | :---: | :---: |
| `HU-001` | Registrar cuenta de usuario en la plataforma | Alta | 16 h |
| `HU-002` | Administrar comunidad de siembra | Alta | 12 h |
| `HU-003` | Gestionar catálogo oficial de plantas medicinales | Alta | 12,5 h |
| `HU-004` | Configurar ficha técnica del huerto físico | Alta | 16,5 h |
| `HU-005` | Asignar cultivos en el tablero del huerto virtual | Alta | 17,5 h |
| `HU-006` | Registrar actividad agrícola con evidencia fotográfica | Alta | 18,5 h |
| `HU-007` | Evaluar evidencias agrícolas para el ranking nacional | Alta | 18,5 h |
| `HU-008` | Visualizar Mapa del Ecuador con huertos medicinales activos y filtros | Alta | 10 h |
| `HU-009` | Aceptar obligatoriamente términos, uso de datos personales y reglas del foro al registrarse | Alta | 7 h |
| `HU-010` | Registrar las 8 actividades con evidencias (preparación, siembra, cuidados de crecimiento, baño de las plantas, cosecha, limpieza, secado y empaquetado) y horas trabajadas acordes al calendario lunar | Alta | 10,5 h |
| `HU-011` | Visualizar huerto virtual 2D con tipo de huerto, tipo de cerca, ciclo de crecimiento visible y estilo visual «jugable» | Alta | 10 h |
| `HU-012` | Participar en gamificación integral (misiones, retos, actividades completadas, horas trabajadas, puntos, niveles y rankings) | Alta | 11 h |
| `HU-013` | Participar y moderar el foro comunitario «La Asamblea» con reportes y control administrativo | Alta | 9,5 h |
| `HU-014` | Gestionar bodega comunitaria «El Resguardo» (herramientas, implementos, semillas, abonos y secado postcosecha) | Media | 8 h |
| `HU-015` | Consultar saberes ancestrales, usos medicinales de plantas y fuentes de información oficiales | Alta | 6 h |
| `HU-016` | Cumplir requisitos no funcionales priorizados de ISO/IEC 25010:2023 (interacción/jugabilidad, fiabilidad, seguridad, mantenibilidad y adaptabilidad multi-dispositivo) | Alta | 13 h |
| `HU-017` | Proponer nuevas especies medicinales desde la comunidad para revisión y autorización del Administrador MSP | Media | 8 h |
| `HU-018` | Gestionar el mini-catálogo dinámico del huerto (duración por ciclo, finalización de cosecha, historial preservado y rotación de casilla con nueva especie recomendada) | Media | 9 h |

---

### 5. Requisitos No Funcionales (`RNF`) y Modelo de Calidad ISO/IEC 25010:2023

La evaluación completa de las **9 características y 40 subcaracterísticas** de ISO/IEC 25010:2023 consta en [`MATRIZ_ISO_25010_2023.md`](https://github.com/AnnthonyThony/proyecto-huertos-medicinales-MalanaCode/blob/main/documentos-v2/01-analisis-requisitos/MATRIZ_ISO_25010_2023.md). A continuación se detallan los **15 Requisitos No Funcionales medibles** correspondientes a las **5 características indispensables** exigidas por la asignatura:

| ID RNF | Característica / Subcaracterística | Requisito de calidad (criterio medible) | Mecanismo implementado en `codigo-v2/` | HU / Caso |
| :--- | :--- | :--- | :--- | :--- |
| `RNF-INT-03` | **Capacidad de interacción** — Operabilidad | Un usuario nuevo completa el registro del huerto en ≤ 5 minutos y cualquier función principal se alcanza en ≤ 3 clics desde el menú. | Navegación directa por rol, filtros instantáneos, mapa interactivo y asistentes en pasos claros. | `HU-016`, `HU-004`, `HU-008` / `PC-001` |
| `RNF-INT-04` | **Capacidad de interacción** — Protección contra errores de usuario | El 100 % de los errores HTTP 400/401/403/404/409/413/500 muestran mensaje estándar en español (causa + acción) y el formulario conserva los datos ingresados. | Middleware `errorHandler.js` (elimina `"Error 413"` crudo), cliente `api.js` y modal secundario `#legalDocModal`. | `HU-016`, `HU-006`, `HU-009` / `PC-002` |
| `RNF-INT-05` | **Capacidad de interacción** — Involucramiento del usuario | Vistas comunitarias usan `body.kp-mode-community` con barra XP, tarjetas de misión e insignias; vista MSP usa `body.kp-mode-msp`. | Doble personalidad visual en `kawsapacha-v2-playable.css` + animaciones GSAP/Lottie locales (`animations.js`). | `HU-016`, `HU-011`, `HU-012` / `PC-003` |
| `RNF-INT-06` | **Capacidad de interacción** — Inclusividad | Contraste de texto ≥ 4,5:1 (WCAG 2.1 AA) en modo claro/oscuro, `alt` en imágenes, `:focus-visible`, navegación con teclado y kichwa + español. | Variables de tema claro/oscuro, objetivos táctiles ≥ 40 px y respeto a `prefers-reduced-motion`. | `HU-016`, `HU-015` / `PC-004` |
| `RNF-FIA-01` | **Fiabilidad** — Ausencia de fallos | 0 errores no controlados (`Uncaught`) en consola del navegador y 0 respuestas HTTP 500 no manejadas al ejecutar `P-001..P-031`. | Corrección `selectedPlant` → `plantaSeleccionada` (`P-015`), validaciones defensivas y transacciones Prisma. | `HU-016`, `HU-005` / `PC-005` |
| `RNF-FIA-02` | **Fiabilidad** — Disponibilidad | `GET /api/health` responde HTTP 200 y el contenedor se reinicia automáticamente tras caídas; disponibilidad objetivo ≥ 99 %. | `docker-compose.yml` (`restart: unless-stopped`, `healthcheck` PostgreSQL) y proxy Nginx HTTPS. | `HU-016` / `PC-006` |
| `RNF-SEG-01` | **Seguridad** — Confidencialidad | 0 contraseñas en texto plano (`bcrypt` 12 rondas); cookie `HttpOnly` + `Secure` en HTTPS; la API pública nunca expone correo ni hash. | Proyección `publicUser`, sesiones JWT firmadas y aceptación LOPDP (`acceptedPrivacyAt`). | `HU-016`, `HU-001`, `HU-009` / `PC-007` |
| `RNF-SEG-02` | **Seguridad** — Integridad | 0 autovalidaciones aceptadas, 0 dobles acreditaciones, stock nunca negativo, archivos falsos rechazados por *magic bytes*, historial preservado al rotar. | Transacciones atómicas Prisma, bloqueo de autovalidación, Sharp/Multer, índice único parcial SQL y CSP `'self'`. | `HU-016`, `HU-007`, `HU-014`, `HU-018` / `PC-008` |
| `RNF-SEG-03` | **Seguridad** — Autenticidad | El 100 % de las rutas protegidas devuelven 401 sin sesión y 403 sin el rol (`ADMINISTRADOR`/`USUARIO`) o permiso granular requerido. | `requireAuth`, `requireAdmin`, `resolveCommunityAccess` (11 permisos) y `AuditLog` inmutable. | `HU-016`, `HU-001`, `HU-002` / `PC-009` |
| `RNF-MAN-01` | **Mantenibilidad** — Modularidad | `server.js` únicamente arranca el servidor; lógica repartida en `src/`; frontend separado en módulos ES por dominio. | 11 routers en `src/routes/`, `config/`, `middlewares/`, `services/`, `domain.js` + 11 módulos en `public/js/modules/`. | `HU-016` / `PC-010` |
| `RNF-MAN-03` | **Mantenibilidad** — Capacidad de ser analizado | Funciones públicas documentadas, nomenclatura uniforme, `npm run check` sin errores, `README.md` y documentación técnica web V2. | `CHANGELOG.md`, visor `/documentacion` actualizado a V2 y comentarios de propósito en módulos. | `HU-016` / `PC-011` |
| `RNF-MAN-04` | **Mantenibilidad** — Capacidad de ser modificado | Añadir una labor (`TaskType`) o regla requiere tocar ≤ 3 archivos (esquema Prisma, `domain.js`, módulo UI) sin regresiones. | Desacoplamiento por capas y archivo único de constantes/reglas de dominio (`src/domain.js` y `state.js`). | `HU-016`, `HU-010` / `PC-010`, `PC-012` |
| `RNF-MAN-05` | **Mantenibilidad** — Capacidad de ser probado | `npm test` ejecuta las pruebas unitarias de dominio sin servidor; las suites de integración/calidad son reproducibles con un comando. | `tests/domain.test.js` (14 pruebas `node:test`) + `tests/quality/test_iso25010_v2.mjs`. | `HU-016` / `PC-012` |
| `RNF-FLE-01` | **Flexibilidad** — Adaptabilidad | Funcionamiento correcto en 4 dispositivos (escritorio `1920 px`, laptop `1366 px`, tableta `768 px`, celular `390 px`) y ≥ 2 navegadores sin desbordes. | Reglas responsivas Bootstrap 5 + media queries dedicadas en `kawsapacha-v2-playable.css` y tema claro/oscuro. | `HU-016`, `HU-008`, `HU-011` / `PC-013`, `PC-014` |
| `RNF-FLE-02` | **Flexibilidad** — Escalabilidad | Backend *stateless* (sesión en cookie JWT, sin estado en memoria), apto para réplicas; consultas paginadas e indexadas. | Paginación de catálogo/foro, índices SQL en PostgreSQL 16 y despliegue contenerizado Docker Compose. | `HU-016` / `PC-014` |

---

### 6. Arquitectura de 3 Capas, Seguridad y Herramientas Tecnológicas

1. **Capa de Presentación (`codigo-v2/public/`):** HTML5 semántico, CSS3 (`styles.css`, `kawsapacha-v2.css`, `kawsapacha-v2-playable.css`), ES Modules (`main.js`, `app.js`, 11 módulos en `js/modules/` y `docs.js`), Bootstrap `5.3.8`, Bootstrap Icons `1.13.2`, GSAP `3.15.1` y Lottie SVG local `5.13.0` (0 dependencias CDN externas, cumpliendo CSP estricto).
2. **Capa de Lógica de Negocio (`codigo-v2/src/`):** Node.js `22` (compatible `>= 20`) + Express `4.21.2`, modularizada en `config/`, `middlewares/`, 11 routers temáticos en `routes/`, `controllers/`, `services/` y `domain.js`. Incorpora **2 roles globales únicos** (`ADMINISTRADOR` y `USUARIO`, inmutable), **11 permisos granulares** por comunidad, bloqueo anti-autovalidación, Helmet CSP, `express-rate-limit` y Multer + Sharp.
3. **Capa de Persistencia e Infraestructura (`codigo-v2/prisma/`, `scripts/`, Docker):** PostgreSQL `16` + Prisma ORM `6.14.0` con migraciones SQL aditivas (`00000000000000_baseline_v1` y `20261215000000_backend_v2_contract`), índice único parcial `Crop_gardenId_cell_active_key`, semillas idempotentes (`seed.js` + `seed_v2.js`), respaldo (`scripts/copia-seguridad.sh`) y Nginx HTTPS.

*(Ver diagramas Mermaid de 3 capas, modelo ER V2 y decisiones UI en [`ARQUITECTURA_Y_DISENO_V2.pdf`](https://github.com/AnnthonyThony/proyecto-huertos-medicinales-MalanaCode/blob/main/documentos-v2/02-arquitectura-diseno/ARQUITECTURA_Y_DISENO_V2.pdf) y detalle tecnológico en [`HERRAMIENTAS_Y_TECNOLOGIAS_V2.md`](https://github.com/AnnthonyThony/proyecto-huertos-medicinales-MalanaCode/blob/main/documentos-v2/03-herramientas-tecnologias/HERRAMIENTAS_Y_TECNOLOGIAS_V2.md)).*

---

### 7. Casos de Prueba Funcionales (`P-001..P-031`) y No Funcionales / Calidad ISO 25010 (`PC-001..PC-014`)

#### 7.1. Verificaciones Técnicas Automatizadas Ejecutadas
- **Comprobación estricta de sintaxis (`node --check`):** **50 / 50** archivos `.js` y `.mjs` (`src/`, `public/js/`, `public/app.js`, `prisma/seed.js`, `prisma/seed_v2.js` y `tests/*.mjs`) aprobados con **0 errores**.
- **Pruebas unitarias de dominio (`node --test tests/domain.test.js`):** **14 / 14** pruebas aprobadas (reloj lunar, labores, permisos granulares, niveles, ranking PRJ, tipos de riego, cercas, bono por horas).
- **Verificación HTTP en producción (`https://kawsapacha.ejedigital.io`):** `/api/health`, `/api/huertos/mapa`, `/api/ranking`, `/css/kawsapacha-v2-playable.css` y `/documentacion` respondieron **HTTP 200** tras el despliegue V2.

#### 7.2. Resumen de Casos Funcionales Diseñados (31 Casos: `P-001` a `P-031`)
- **Bloque A — Regresión V1→V2 (`P-001` a `P-021`):** cubre registro/login, comunidades y 11 permisos, catálogo MSP, configurador de huerto/suelos, huerto virtual 2D (incluida corrección `P-015`), evidencias con calendario lunar (`P-016`–`P-018` sin `"Error 413"`), validación MSP y ranking PRJ, incluyendo la re-ejecución obligatoria de los 6 casos observados en V1 (`P-006`, `P-010`, `P-011`, `P-015`, `P-016`, `P-018`).
- **Bloque B — Nuevos Flujos V2 (`P-022` a `P-031`):** Mapa del Ecuador (`P-022`), 3 consentimientos obligatorios (`P-023`), 8 labores MSP + horas trabajadas (`P-024`), 5 cercas + ciclo 25%–100% (`P-025`), gamificación integral (`P-026`), foro moderado (`P-027`), bodega con `IMPLEMENTOS` y etiqueta 100 g (`P-028`), saberes/fuentes (`P-029`), propuesta comunitaria + autorización MSP (`P-030`) y mini-catálogo + rotación de ciclos (`P-031`).

#### 7.3. Catálogo de Casos de Prueba No Funcionales — Calidad ISO/IEC 25010:2023 (`PC-001` a `PC-014`)

*(Todos los escenarios detallados paso a paso viven en `documentos-v2/04-pruebas-calidad/CASOS_DE_PRUEBA_V2.md` bajo responsabilidad exclusiva de **María Alquinga — Tester QA**.)*

| ID Caso | Característica / Subcaracterística ISO 25010 | Título y alcance de verificación | Resultado QA (María Alquinga) |
| :-: | :--- | :--- | :--- |
| `PC-001` | Interacción — Operabilidad | Operabilidad del flujo principal de extremo a extremo (≤ 3 clics y ≤ 5 min en registro de huerto). | `[COMPLETAR: DICTAMEN MARÍA]` |
| `PC-002` | Interacción — Protección contra errores | Mensajes legibles en español (sin `"Error 413"`) y conservación de datos en 4 formularios ante error. | `[COMPLETAR: DICTAMEN MARÍA]` |
| `PC-003` | Interacción — Involucramiento | Contraste visual real entre modo «jugable» comunitario (`kp-mode-community`) y modo sobrio Admin MSP (`kp-mode-msp`). | `[COMPLETAR: DICTAMEN MARÍA]` |
| `PC-004` | Interacción — Inclusividad | Alternancia modo claro/oscuro, contraste AA legible, textos `alt` y navegación por teclado (`Tab` + `:focus-visible`). | `[COMPLETAR: DICTAMEN MARÍA]` |
| `PC-005` | Fiabilidad — Ausencia de fallos | Cero excepciones `Uncaught` en consola y cero HTTP 500 durante el recorrido completo funcional. | `[COMPLETAR: DICTAMEN MARÍA]` |
| `PC-006` | Fiabilidad — Disponibilidad | Verificación de `GET /api/health` (`200 OK`) y estabilidad tras recargas sucesivas en producción. | `[COMPLETAR: DICTAMEN MARÍA]` |
| `PC-007` | Seguridad — Confidencialidad | Validación de cookie `HttpOnly` + `Secure` en HTTPS y cero exposición de contraseñas/campos privados en JSON. | `[COMPLETAR: DICTAMEN MARÍA]` |
| `PC-008` | Seguridad — Integridad | Bloqueo anti-autovalidación, rechazo por *magic bytes* (PDF renombrado a `.jpg`) y protección contra stock negativo en bodega. | `[COMPLETAR: DICTAMEN MARÍA]` |
| `PC-009` | Seguridad — Autenticidad / RBAC | Rechazo HTTP 401 sin sesión y HTTP 403 cuando un `USUARIO` invoca rutas exclusivas de `ADMINISTRADOR`. | `[COMPLETAR: DICTAMEN MARÍA]` |
| `PC-010` | Mantenibilidad — Modularidad | Inspección estructural del backend modular (`src/`) y frontend en módulos ES (`public/js/modules/`). | `[COMPLETAR: DICTAMEN MARÍA]` |
| `PC-011` | Mantenibilidad — Analizabilidad | Revisión de comentarios de propósito, claridad de nombres e indentación uniforme en 3 módulos muestreados. | `[COMPLETAR: DICTAMEN MARÍA]` |
| `PC-012` | Mantenibilidad — Capacidad de ser probado | Ejecución reproducible de `npm run check`, `npm test` y `tests/quality/test_iso25010_v2.mjs`. | `[COMPLETAR: DICTAMEN MARÍA]` |
| `PC-013` | Flexibilidad — Adaptabilidad | Prueba visual multi-dispositivo en **4 resoluciones**: escritorio (`1920 px`), laptop (`1366 px`), tableta (`768 px`) y celular (`390 px`). | `[COMPLETAR: DICTAMEN MARÍA]` |
| `PC-014` | Flexibilidad — Adaptabilidad / Escalabilidad | Compatibilidad multi-navegador (**≥ 2 navegadores**: Chrome, Edge/Firefox) y comportamiento paginado/stateless. | `[COMPLETAR: DICTAMEN MARÍA]` |

> **Resumen de ejecución formal QA (María Alquinga):** `[COMPLETAR CON EL CONTEO REAL DE LOS 45 CASOS (P-001..P-031 y PC-001..PC-014), BUGS REPORTADOS/CORREGIDOS EN REPORTE_DEFECTOS_V2.md Y ENLACE AL DOCUMENTO FIRMADO Y EVIDENCIAS EN documentos-v2/04-pruebas-calidad/]`

---

### 8. Declaración Detallada de Uso de Inteligencia Artificial

*(Sincronizada con [`DECLARACION_USO_IA_V2.md`](https://github.com/AnnthonyThony/proyecto-huertos-medicinales-MalanaCode/blob/main/documentos-v2/00-gestion-proyecto/DECLARACION_USO_IA_V2.md))*

| Integrante | Rol | Herramienta(s) de IA | Uso específico realizado en Versión 2 | Revisión y validación humana |
| :--- | :--- | :--- | :--- | :--- |
| **Anthony Minayo** | Gestor del Proyecto | Antigravity (Gemini) | Planificación V2, Contrato Compartido, auditoría de PRs, corrección de inconsistencias de integración (`139ccc7` y `9851416`), guías de despliegue VPS y estructuración del informe final. | Revisión manual de código y documentación, verificación `node --check` (50/50) y `npm test` (14/14), verificación CSP, control de ramas y coordinación del equipo. |
| **Nayia Cóndor** | Analista | Claude | Apoyo en redacción y estructuración del resumen del dominio MSP 2017, textos legales V2 (Términos, Privacidad LOPDP y Reglas del Foro), matriz ISO/IEC 25010:2023 (9×40) y criterios Gherkin `HU-001..HU-018`. | Contraste directo con Lineamientos MSP 2017 y documentación V1; corrección de actores `HU-001..HU-007`; revisión de las 40 subcaracterísticas y trazabilidad RNF/HU/pruebas; exportación Word/PDF y commits/PR manuales. |
| **Ángel Barahona** | Diseñador | OpenCode | Apoyo en organización de `ARQUITECTURA_Y_DISENO_V2` y estructuración de la hoja CSS `kawsapacha-v2-playable.css` según el contrato compartido. | Revisión manual de nombres de clases/rutas/campos contra contrato V2, arquitectura 3 capas, ER V2, compatibilidad V1→V2, tildes/ortografía, coherencia de diagramas Mermaid y exportación final del PDF. |
| **Mateo Yaguari** | Programador Backend | ChatGPT y OpenAI Codex | Análisis del contrato V2, implementación de funcionalidades backend, migraciones Prisma, modularización de código, pruebas automatizadas, corrección de errores y documentación técnica. | Revisión de los requisitos asignados, resultados de validaciones, cumplimiento del contrato compartido y verificación manual de commits y PR en GitHub. |
| **Lenin Jerez** | Programador Frontend | ChatGPT y OpenAI Codex | **ChatGPT:** análisis de requisitos, planificación de refactorización, revisión de código, identificación de defectos, documentación y preparación de pruebas. **OpenAI Codex:** implementación, modularización frontend, corrección de errores y verificaciones locales. | Revisión de cambios y diffs antes de cada commit; verificación UI en navegador y DevTools; sintaxis JS (`npm run check`, `npm test`); revisión HTTP/consola/CSP; control de alcance de archivos y commits/PR manuales; revisión documental. |
| **María Alquinga** | Tester (QA) | `[COMPLETAR: HERRAMIENTA DE IA DE MARÍA]` | `[COMPLETAR: USO ESPECÍFICO DE IA REPORTADO POR MARÍA]` | Diseño crítico de regresión V1 y ejecución real manual/automatizada de los 45 casos con capturas propias en `evidencias/`. *(Completar detalle exacto confirmado por María).* |

---

### 9. Aprendizaje Obtenido

1. **Separación real de roles y gobernanza Git:** establecer un *Contrato Compartido* y fronteras estrictas de carpetas por rama permitió que los 6 integrantes trabajaran en paralelo desde sus cuentas personales sin pisarse archivos. La auditoría de integración evidenció además que la sincronización temprana entre dependencias (backend, diseño CSS, textos legales y frontend) y la protección de `main` mediante Pull Requests evitan que desfases lleguen a producción.
2. **Calidad incorporada desde el diseño (ISO/IEC 25010:2023):** traducir las 5 características indispensables a mecanismos técnicos medibles (mensajes accionables en `errorHandler.js` y `api.js`, validación binaria de imágenes por *magic bytes*, migraciones aditivas con índice único parcial, CSP estricto `script-src 'self'` y doble personalidad visual) demostró que la calidad es una propiedad arquitectónica verificable y no una revisión superficial de último minuto.
3. **Valor práctico de la refactorización modular:** dividir monolitos extensos (`server.js` y `app.js`) en 11 routers temáticos y 11 módulos ES redujo drásticamente el tiempo para localizar, depurar y verificar defectos específicos (como el bloqueo en `requireAdmin`, los tipos de cerca V2, el cálculo de ranking o la alerta lunar en vivo).
4. **Dominio del negocio y respeto intercultural:** profundizar en los *Lineamientos MSP 2017* permitió pasar de un huerto genérico a una plataforma coherente con el ciclo real de los huertos medicinales ecuatorianos (Tabla 1 de suelos, fases lunares *Killa*, baño de las plantas, secado a la sombra, etiqueta de 100 g con cualidad térmica e indicaciones/precauciones, propuestas técnicas MSP y rotación de ciclos).
5. **Honestidad y rigor en QA, IA y despliegue:** separar el rol de Tester del desarrollo, declarar con transparencia el uso de IA junto a la validación humana de cada integrante y verificar los scripts de arranque y respaldo en contenedores garantizó trazabilidad real sin evidencias simuladas.

---

### 10. Referencias Bibliográficas (Formato IEEE)

1. Ministerio de Salud Pública del Ecuador, *Implementación de huertos medicinales en los establecimientos de salud del primer nivel de atención. Lineamientos*, 1.ª ed. Quito, Ecuador: Dirección Nacional de Salud Intercultural – MSP, 2017.
2. *Systems and software engineering — Systems and software Quality Requirements and Evaluation (SQuaRE) — Product quality model*, ISO/IEC 25010:2023, International Organization for Standardization, Ginebra, 2023.
3. Ministerio de Salud Pública del Ecuador, *Manual del Modelo de Atención Integral de Salud — MAIS (Familiar, Comunitario e Intercultural)*. Quito, Ecuador: MSP, 2012.
4. Ministerio de Salud Pública del Ecuador, *Acuerdo Ministerial 244: Reglamento para el registro y control de productos naturales de uso medicinal*, citado en [1].
5. Asamblea Constituyente, *Constitución de la República del Ecuador*, Registro Oficial 449, 20 de octubre de 2008, Art. 57, num. 12.
6. Congreso Nacional del Ecuador, *Ley Orgánica de Salud*, Registro Oficial Suplemento 423, 22 de diciembre de 2006, Arts. 189–190.
7. Asamblea Nacional del Ecuador, *Ley Orgánica de Protección de Datos Personales (LOPDP)*, Registro Oficial Quinto Supl. 459, 26 de mayo de 2021.
8. Presidencia de la República del Ecuador, *Reglamento General de la Ley Orgánica de Protección de Datos Personales* (Decreto Ejecutivo 904), Registro Oficial Tercer Supl. 435, 13 de noviembre de 2023.
9. J. C. Donoso, *Módulo Agronomía Andina*. Colta, Chimborazo: Instituto Jatun Yachay Wasi, 2016 (Tabla 1 de suelos compatibles citada en [1]).
10. L. E. Cachiguango, *Clasificación general de plantas medicinales (plantas calientes y frías)*, en [1], Anexo 5.
11. Escuela Politécnica Nacional, *ISWD652 Calidad de Software — Definición del Proyecto «Huertos Medicinales Comunitarios» y Retroalimentación General Versión 1*, Facultad de Ingeniería de Sistemas, Quito, 2026B.
12. OpenJS Foundation, *Node.js v22 LTS Documentation* y *Express 4.x API Reference*, 2025–2026. [En línea]. Disponible en: https://nodejs.org/docs y https://expressjs.com
13. Prisma Data, Inc., *Prisma ORM Documentation (v6.14)*, 2025–2026. [En línea]. Disponible en: https://www.prisma.io/docs
14. PostgreSQL Global Development Group, *PostgreSQL 16 Documentation*, 2025. [En línea]. Disponible en: https://www.postgresql.org/docs/16/
15. Bootstrap Team y GreenSock, *Bootstrap 5.3 Documentation* y *GSAP 3 Documentation*, 2025–2026. [En línea]. Disponible en: https://getbootstrap.com y https://gsap.com
16. Docker, Inc., *Docker Compose Documentation*, 2025–2026. [En línea]. Disponible en: https://docs.docker.com/compose/
17. Wikimedia Commons, *Colección de fotografías botánicas bajo licencias Creative Commons (CC0, CC BY, CC BY-SA)*, atribuciones detalladas en `codigo-v2/public/assets/ATTRIBUTION.json`.
18. Google DeepMind / Antigravity, *Asistente de desarrollo basado en modelos Gemini* (herramienta declarada en la Sección 8), 2026.
19. Anthropic, *Claude* (asistente de IA utilizado para apoyo de análisis y estructuración documental declarado en la Sección 8), 2026. [En línea]. Disponible en: https://claude.ai
20. OpenAI, *ChatGPT* y *OpenAI Codex* (herramientas de IA utilizadas para apoyo de desarrollo backend y frontend declaradas en la Sección 8), 2026. [En línea]. Disponible en: https://openai.com
21. Anomaly / SST, *OpenCode* (asistente de IA utilizado para apoyo de diseño y documentación de arquitectura declarado en la Sección 8), 2026. [En línea]. Disponible en: https://opencode.ai `[AGREGAR CITA ADICIONAL SI MARÍA REPORTA OTRA HERRAMIENTA]`
