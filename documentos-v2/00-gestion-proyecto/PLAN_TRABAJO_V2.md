# Plan de Trabajo — Iteración 2 (Versión 2)
## Proyecto Kawsapacha: Huertos Medicinales Comunitarios

- **Institución / Asignatura:** Escuela Politécnica Nacional (EPN) — ISWD652 Calidad de Software (Período 2026B)
- **Equipo:** **MalanaCode** (*"Estructurando la calidad línea por línea"*)
- **Gestor del Proyecto (PM):** Anthony Minayo
- **Inicio de Iteración 2:** Jueves 10 de diciembre de 2026
- **Fecha límite de entrega:** **Jueves 17 de diciembre de 2026**
- **Repositorio GitHub:** `https://github.com/AnnthonyThony/proyecto-huertos-medicinales-MalanaCode`
- **Entorno en producción:** `https://kawsapacha.ejedigital.io`

---

## 1. Propósito y Respuesta Directa a la Retroalimentación de Versión 1

La Versión 2 tiene como meta entregar el producto completo, verificado y listo para evaluación externa por la profesora y el **equipo evaluador de calidad**, incorporando el 100% de:
1. Las **7 especificaciones oficiales de Versión 2** (planificación en equipo, funcionalidad faltante, ISO/IEC 25010:2023 con 9 características y 40 subcaracterísticas, documentación V2, garantía de calidad en estricto apego a los roles, repositorio GitHub V2 con README para desarrolladores, despliegue multi-dispositivo, video de 5–10 min e informe `Proyecto-Version2-MalanaCode.pdf`).
2. Los **15 requisitos funcionales** y **5 características indispensables de calidad (14 subcaracterísticas)** de la *Retroalimentación General Versión 1*.
3. Las **7 recomendaciones específicas para el equipo MalanaCode** (4 de mejora en proceso y 3 de mejora en producto).

### 1.1. Plan de Acción sobre Recomendaciones de Proceso (Equipo MalanaCode)

| Recomendación de la profesora (V1) | Acción concreta en Versión 2 | Evidencia verificable |
| :--- | :--- | :--- |
| **1. Involucramiento equitativo en front-end, back-end, testing y documentación + estricto apego a roles** | Cada integrante lidera y firma exclusivamente los entregables de su rol oficial (en especial **María Alquinga** asume el 100% del rol **Tester**), manteniendo una **carga horaria equilibrada (16–18 h por persona)** y participación cruzada en revisiones y video. | Historial de commits/PRs por cuenta personal de GitHub + tabla de horas + participación de los 6 en el video. |
| **2. Gestión del tiempo y cumplimiento de cronograma** | Cronograma diario (10–17 dic) con 4 hitos de control (*Checkpoints* obligatorios), congelamiento funcional (*Code Freeze*) el **domingo 13 de dic (21:00)** y 3 días completos reservados para QA, corrección de defectos, video e informe. | Cumplimiento diario en tablero de hitos y registro de entregas por fecha. |
| **3. Comunicación temprana y oportuna** | Reporte diario obligatorio a las **20:00** en el grupo (3 líneas: *avances, tarea siguiente, bloqueos*) + aviso inmediato ante cualquier impedimento (>2 h sin avance) para reasignar apoyo técnico a tiempo. | Registro de checkpoints diarios y PRs incrementales desde el día 1 (sin entregas de último momento). |
| **4. Mejorar el entendimiento del dominio del producto** | **Sesión obligatoria de alineación de dominio (Jue 10 dic, 45 min)** con los 6 integrantes revisando el documento oficial *Lineamientos MSP 2017* (MAIS-FCI, plantas cálidas vs. frías, Tabla 1 de suelos, 4 fases lunares andinas, tipos de cerca, ciclo fenológico y cadena de labores hasta secado y empaquetado). | Acta breve de dominio + validación cruzada de Nayia (Analista) y María (Tester) contra MSP 2017. |

> **Nota para observaciones verbales de la Demo V1:** En la sesión de arranque del 10 de diciembre, el equipo verificará si existió alguna observación verbal adicional de la profesora durante la demostración presencial del 13 de noviembre para añadirla inmediatamente al backlog antes del viernes 11 de diciembre.

---

## 2. Matriz de Cumplimiento Total (100% de Requisitos de la Profesora)

### 2.1. Requisitos Funcionales y Recomendaciones de Producto (15 + 3)

| # | Requisito exigido (Retroalimentación V1 + Equipo) | Estado V1 | Acción V2 | Responsable(s) |
| :-: | :--- | :---: | :--- | :--- |
| F-01 | **Nombre del software** | ✅ Existe | Consolidar identidad *Kawsapacha — Tierra & Comunidad* en todas las pantallas, metadatos, PDF y video. | Ángel / Lenin |
| F-02 | **Mapa del Ecuador con los huertos** | ❌ Falta | Implementar mapa interactivo del Ecuador con marcadores por coordenadas reales (`latitude`/`longitude`), filtro por provincia/estado y ficha emergente del huerto. | Mateo / Lenin / Ángel |
| F-03 | **Huerto virtual 2D: tipo de huerto, tipo de cerca, plantas sembradas y ciclo de crecimiento visible** | ⚠️ Mejorar | Soportar **tipos de cerca** (cerca viva, madera, malla, piedra, sin cerca), reflejar visualmente tipo de huerto y cerramiento, hacer muy claro el **ciclo de crecimiento** (`Preparación → Siembra → Crecimiento → Cosecha`) y corregir bug `selectedPlant is not defined` (P-015). | Ángel / Lenin / Mateo |
| F-04 | **Mejora de elementos visuales (imágenes, iconografía)** | ⚠️ Mejorar | Unificar iconografía, calidad de imágenes botánicas/terreno, contraste en modo claro/oscuro y jerarquía visual en todas las vistas. | Ángel / Lenin |
| F-05 | **Visualización de rankings** | ✅ Base | Verificar y pulir Ranking Nacional Justo (PRJ proporcional por cultivo activo) + tabla/filtros y cobertura en casos de prueba. | Lenin / Mateo / María |
| F-06 | **Enseñanza de saberes ancestrales y usos medicinales** | ⚠️ Reforzar | Incorporar módulo/sección educativa clara de saberes ancestrales, calendario lunar andino y usos/precauciones medicinales de las plantas. | Nayia / Ángel / Lenin |
| F-07 | **Registro de actividades con evidencias acordes al calendario lunar y conocimientos ancestrales** | ⚠️ Parcial | Ampliar `TaskType` y UI para cubrir las 8 labores obligatorias: **preparación, siembra, cuidados de crecimiento, baño de las plantas, cosecha, limpieza, secado y empaquetado** + registro de **horas trabajadas** y regla lunar/ancestral. | Mateo / Lenin / Nayia |
| F-08 | **Gamificación (misiones, retos, actividades completadas, horas trabajadas y puntos)** | ⚠️ Parcial | Integrar misiones y retos activos, acreditación de puntos por actividades aprobadas y **horas trabajadas**, niveles (`Aprendiz`, `Oficial`, `Maestro`), talentos certificados y casos de prueba específicos de gamificación. | Mateo / Lenin / María |
| F-09 | **Validación de la veracidad de la información de los huertos por el MSP** | ✅ Base | Mantener y validar flujo de aprobación/observación MSP (`PENDIENTE → ACTIVO / OBSERVADO`) con trazabilidad en `AuditLog` y prueba E2E. | Mateo / María |
| F-10 | **Foro con mecanismo de moderación** | ⚠️ Parcial | Agregar reglas visibles del foro, acción de **reportar** publicaciones/comentarios y bandeja de moderación para Administrador (ocultar, cerrar, fijar, eliminar con auditoría). | Mateo / Lenin |
| F-11 | **Gestión de catálogo general de plantas medicinales** | ✅ Base | Verificar CRUD completo MSP, señalética térmica (rojo/verde), suelos compatibles, ficha completa y fuentes verificadas. | Mateo / Nayia / María |
| F-12 | **Gestión de bodega (herramientas, implementos, semillas y abonos)** | ⚠️ Parcial | Añadir categoría **`IMPLEMENTOS`** a `INVENTORY_CATEGORIES` (junto a herramientas, semillas y abonos), control de stock anti-sobregiro y secado/etiquetado 100g. | Mateo / Lenin |
| F-13 | **Aceptación de términos y condiciones de uso al registrarse** | ❌ Falta | Checkbox obligatorio en registro + lectura modal + validación en backend + registro de fecha de aceptación en `User`. | Nayia / Mateo / Lenin |
| F-14 | **Aceptación del uso de datos personales al registrarse** | ❌ Falta | Checkbox obligatorio de política de datos personales (LOPDP) + lectura modal + validación y persistencia en `User`. | Nayia / Mateo / Lenin |
| F-15 | **Aceptación de reglas de participación en el foro al registrarse** | ❌ Falta | Checkbox obligatorio de reglas de convivencia del foro + lectura modal + validación y persistencia en `User`. | Nayia / Mateo / Lenin |
| F-16 | **Visualización de fuentes de información** | ⚠️ Parcial | Crear sección/vista visible de **Fuentes de información** (MSP 2017, MAIS-FCI, ISO/IEC 25010:2023, referencias botánicas y créditos de imagen). | Nayia / Lenin / Ángel |
| F-17 | **Documentación de diseño y casos de prueba en el repositorio** | ❌ Faltó V1 | Publicar toda la documentación V2 (HUs, Arquitectura/Diseño, Herramientas, Casos de Prueba ejecutados y evidencias) dentro de `documentos-v2/` en GitHub. | Ángel / María / Todos |

### 2.2. Características de Calidad ISO/IEC 25010:2023 (9 Características / 40 Subcaracterísticas)

Nayia Cóndor completará la matriz total de **9 características y 40 subcaracterísticas** en `documentos-v2/01-analisis-requisitos/MATRIZ_ISO_25010_2023.md`, priorizando las **5 características indispensables** (14 subcaracterísticas explícitas):

| Característica Indispensable | Subcaracterísticas exigidas | Implementación técnica en `codigo-v2/` | Verificación QA (`documentos-v2/04-pruebas-calidad/`) |
| :--- | :--- | :--- | :--- |
| **1. Capacidad de interacción** | Facilidad de operación, protección contra errores de usuario, involucramiento del usuario, inclusividad | Mensajes de error completos y legibles (eliminar `"Error 413"` crudo), conservación de formularios, asistentes claros, contraste claro/oscuro, accesibilidad ARIA y diseño visual mejorado. | Casos `PC-001` a `PC-004` (formularios inválidos, archivos >5 MB, contraste, usabilidad). |
| **2. Fiabilidad** | Ausencia de fallos, disponibilidad | Corregir `selectedPlant is not defined`, manejo global de excepciones en API y cliente, `restart: unless-stopped` en Docker y `/api/health`. | Casos `PC-005` y `PC-006` (cero errores de consola, salud del servicio y concurrencia). |
| **3. Seguridad** | Confidencialidad, integridad, autenticidad | `bcrypt`, JWT en cookie `HttpOnly`/`Secure`, HTTPS, 3 consentimientos en registro, RBAC + 11 permisos, anti-autovalidación, magic bytes en fotos y `AuditLog`. | Casos `PC-007` a `PC-009` + `test_roles_permissions.mjs`. |
| **4. Mantenibilidad** | Modularidad, fácil de analizar, fácil de modificar, capacidad para ser probado | Refactorizar `src/server.js` (2,719 líneas → capas `config`, `middlewares`, `routes`, `controllers`, `services`, `domain`) y `public/app.js` (5,428 líneas → `public/js/modules/`), con comentarios JSDoc, nombrado consistente e indentación limpia. | Casos `PC-010` a `PC-012` + `npm run check` + `npm test`. |
| **5. Flexibilidad** | Adaptabilidad, escalabilidad | Diseño responsivo real para **escritorio, laptop, tableta y celular** en navegadores estándar; sesiones stateless JWT, índices PostgreSQL y despliegue modular Docker. | Casos `PC-013` y `PC-014` (matriz 4 dispositivos × ≥2 navegadores). |

---

## 3. Asignación Estricta por Roles y Balance de Carga Equitativa

| Integrante | Rol Oficial | Rama Git | Carpetas bajo su propiedad | Carga estimada | Entregables principales V2 |
| :--- | :--- | :--- | :--- | :---: | :--- |
| **Anthony Minayo** | **Gestor del Proyecto** | `docs/gestion-pm` | `documentos-v2/00-gestion-proyecto/`, `README.md`, `.github/` | **17 h** | Plan y cronograma, coordinación diaria, revisión/merge de PRs, despliegue V2, guión/edición del video (5–10 min), declaración de IA y entrega de `Proyecto-Version2-MalanaCode.pdf`. |
| **Nayia Cóndor** | **Analista** | `docs/analisis-requisitos` | `documentos-v2/01-analisis-requisitos/` | **16 h** | Alineación de dominio MSP 2017, Matriz ISO/IEC 25010:2023 (9×40 priorizada), Historias de Usuario V2 (funcionales + calidad), textos de 3 consentimientos legales y Fuentes de información. |
| **Ángel Barahona** | **Diseñador** | `design/arquitectura-ui` | `documentos-v2/02-arquitectura-diseno/`, `codigo-v2/public/css/`, `codigo-v2/public/assets/` | **17 h** | Documento de Arquitectura y Diseño V2 (arquitectura modular + ER V2 + UI), mejora de imágenes/iconografía, diseño visual de ciclo de crecimiento, tipos de cerca, Mapa del Ecuador e inclusividad/responsive. |
| **Mateo Yaguari** | **Programador Backend** | `feat/backend-v2` | `codigo-v2/src/`, `codigo-v2/prisma/`, `codigo-v2/tests/unit/`, `documentos-v2/03-herramientas-tecnologias/` | **18 h** | Refactorización modular de `src/` con comentarios, migración Prisma V2 (consentimientos, 8 actividades + horas, tipos de cerca, `IMPLEMENTOS`, moderación foro), mapa API, mensajes de error HTTP claros, pruebas unitarias y doc técnica. |
| **Lenin Jerez** | **Programador Frontend** | `feat/frontend-v2` | `codigo-v2/public/js/`, `codigo-v2/public/index.html`, `codigo-v2/public/app.js`, `documentos-v2/03-herramientas-tecnologias/` | **18 h** | Refactorización modular de `public/js/modules/`, fix `selectedPlant`, Mapa del Ecuador, 3 checkboxes legales en registro, huerto 2D mejorado, nuevas actividades + horas, UI de moderación del foro, implementos, vista de Fuentes y doc de herramientas. |
| **María Alquinga** | **Tester (QA)** | `qa/pruebas-v2` | `documentos-v2/04-pruebas-calidad/`, `codigo-v2/tests/quality/`, `codigo-v2/tests/e2e/` | **17 h** | **100% de la ejecución y firma de QA:** re-ejecución de `P-001` a `P-021` (corrigiendo fallos/inconsistencias V1), nuevos casos funcionales V2, casos de calidad ISO 25010 (gamificación, mensajes de error, seguridad, fiabilidad), matriz 4 dispositivos × navegadores y evidencias en GitHub. |

### Reglas de gobernanza GitHub y garantía de calidad
1. **Cero commits directos en `main`:** Todo trabajo avanza en la rama del rol → Pull Request a `develop` (usando `.github/pull_request_template.md`) → validación QA + PM → merge `develop` → `main`.
2. **Identidad real por commit:** Cada integrante sube sus propios aportes con su cuenta GitHub y prefijos convencionales (`feat:`, `fix:`, `refactor:`, `docs:`, `design:`, `test:`).
3. **Dictámenes honestos en QA:** Ningún caso sin ejecución completa puede marcarse *Aprobado*. Si un caso reprueba, se documenta la falla, se corrige en código y se registra la segunda ejecución aprobada.

---

## 4. Cronograma Día a Día (10 al 17 de Diciembre de 2026)

| Fecha | Fase | Actividades clave por rol | Hito / Control de calidad |
| :--- | :--- | :--- | :--- |
| **Jue 10 Dic** *(Hoy)* | **Arranque, Repo y Dominio** | • **Todo el equipo (45 min):** Sesión de alineación del dominio MSP 2017 + revisión de observaciones verbales de la Demo V1.<br>• **Anthony:** Subir estructura GitHub (`codigo-v1/`, `documentos-v1/`, `codigo-v2/`, `documentos-v2/`, ramas y `README.md`) y distribuir tareas.<br>• **Nayia:** Revisar borrador `MATRIZ_ISO_25010_2023.md` y listar nuevas HUs V2.<br>• **Ángel:** Definir mejoras de iconografía, ciclo de crecimiento, tipos de cerca y boceto ER V2.<br>• **Mateo & Lenin:** Clonar repo, ubicarse en sus ramas, corregir `selectedPlant is not defined` y acordar contrato API V2.<br>• **María:** Auditar `P-001..P-021` (identificar los incompletos/reprobados de V1) y diseñar estructura de nuevos casos V2 + ISO 25010. | **Hito 0:** Repositorio V2 publicado, equipo alineado en dominio y cada miembro en su rama. |
| **Vie 11 Dic** | **Requisitos, Diseño y BD V2** | • **Nayia:** Entregar `MATRIZ_ISO_25010_2023.md` finalizada + `TEXTOS_LEGALES_Y_FUENTES_V2.md` + borrador de HUs V2.<br>• **Ángel:** Entregar diseño UI del Mapa del Ecuador, ciclo de crecimiento 2D y tipos de cerca + Modelo ER V2.<br>• **Mateo:** Aplicar migración Prisma V2 (consentimientos, 8 actividades + horas, tipos de cerca, `IMPLEMENTOS`, reportes foro) e iniciar separación modular de `src/`.<br>• **Lenin:** Iniciar modularización en `public/js/modules/` + 3 checkboxes legales de registro + vista de Fuentes de información.<br>• **María:** Finalizar diseño de todos los casos de prueba V2 (funcionales + ISO 25010) listos para ejecutar. | **Checkpoint 1 (20:00):** Migración BD V2 + Matriz ISO 25010 + Textos legales + Diseños UI cerrados. |
| **Sáb 12 Dic** | **Desarrollo Core y Refactorización** | • **Mateo:** Completar endpoints V2 (mapa de huertos, 8 actividades + horas, gamificación/misiones, moderación foro, bodega con `IMPLEMENTOS`, errores HTTP completos) y avanzar refactorización modular + comentarios.<br>• **Lenin:** Implementar **Mapa del Ecuador**, nuevas actividades + horas, gamificación, UI de moderación del foro e implementos en bodega.<br>• **Ángel:** Aplicar mejoras visuales, iconografía, estilos de ciclo de crecimiento y tipos de cerca en `codigo-v2/public/css/` y `assets/`.<br>• **Nayia:** Entregar versión definitiva de **Historias de Usuario V2** (con criterios ISO 25010). | **Checkpoint 2 (20:00):** PRs de requisitos, backend core y primeros módulos frontend integrados en `develop`. |
| **Dom 13 Dic** | **Integración y Code Freeze** | • **Lenin + Ángel:** Cerrar Huerto Virtual 2D mejorado, sección educativa de saberes ancestrales y ajustes responsivos (escritorio, laptop, tableta, celular).<br>• **Mateo:** Cerrar refactorización modular backend, `npm run check`, `npm test` y `HERRAMIENTAS_Y_TECNOLOGIAS_V2.md` (con Lenin).<br>• **Ángel:** Entregar **Documento de Arquitectura y Diseño V2** definitivo en `documentos-v2/02-arquitectura-diseno/`.<br>• **Anthony:** Integrar `develop` y desplegar **V2 en entorno de pruebas** para QA. | **Code Freeze Funcional (21:00):** V2 desplegada para pruebas completas. |
| **Lun 14 Dic** | **QA Integral — Ciclo 1** | • **María:** Ejecutar **TODOS** los casos (`P-001..P-021` + nuevos V2 + `PC-001..PC-014` ISO 25010) en los **4 dispositivos** (escritorio, laptop, tableta, celular) y **≥2 navegadores**; reportar bugs con capturas.<br>• **Mateo & Lenin:** Corregir de inmediato los bugs reportados (prioridad: errores legibles, gamificación, responsive y permisos).<br>• **Nayia & Ángel:** Validar coherencia final entre documentación y producto desplegado.<br>• **Anthony:** Consolidar `DECLARACION_USO_IA_V2.md` y actualizar `README.md` final. | **Checkpoint 3 (20:00):** Reporte Ciclo 1 QA completo y correcciones en progreso. |
| **Mar 15 Dic** | **Fixes, Regresión y Producción** | • **Mateo & Lenin:** Cerrar últimos fixes y revisión de estilo/comentarios/indentado.<br>• **Anthony:** Merge `develop → main` y despliegue definitivo V2 en `https://kawsapacha.ejedigital.io`.<br>• **María:** Re-ejecutar casos corregidos + regresión final sobre producción; subir documento definitivo de **Casos de Prueba V2** y carpeta `evidencias/` firmados por ella. | **Producción V2 estable + 100% de casos verificados por la Tester.** |
| **Mié 16 Dic** | **Video (5–10 min) e Informe Final** | • **Todo el equipo:** Grabar y editar el **video demostrativo (7–9 min)** siguiendo `GUION_VIDEO_V2.md` (Parte 1: todos los perfiles funcionales; Parte 2: documentación V2 y organización del ambiente de desarrollo).<br>• **Anthony:** Compilar **`Proyecto-Version2-MalanaCode.pdf`** en la plantilla oficial de Word (declaración de uso de IA, resumen de aprendizajes, enlace a GitHub, enlace a la app desplegada, enlace al video y referencias).<br>• **Todo el equipo:** Revisión final cruzada de todos los enlaces y permisos públicos. | **Video publicado + `Proyecto-Version2-MalanaCode.pdf` aprobado por el equipo.** |
| **Jue 17 Dic** | **Entrega Oficial** | • **Anthony (PM):** Subir `Proyecto-Version2-MalanaCode.pdf` al Aula Virtual antes de la hora límite y verificar acceso público al repositorio, enlace desplegado (`/api/health`) y video. | **Entrega Versión 2 completada a tiempo.** |

---

## 5. Matriz de Verificación para el Equipo Evaluador (Pre-Entrega)

Antes de cerrar el miércoles 16 de diciembre, Anthony (PM) y María (Tester) verificarán:

| Dimensión evaluada | Criterio de aprobación obligatorio |
| :--- | :--- |
| **Dispositivos y navegadores** | Probado sin cortes visuales ni errores funcionales en: **Escritorio (1920×1080)**, **Laptop (1366×768)**, **Tableta (768×1024)** y **Celular (390×844)** en al menos **Chrome/Edge y Firefox/Safari**. |
| **Repositorio GitHub** | Contiene visiblemente `codigo-v2/`, `documentos-v2/` (HUs, Arquitectura/Diseño, Herramientas, Casos de Prueba con evidencias), `README.md` actualizado para desarrolladores y commits de los 6 integrantes. |
| **Video demostrativo** | Duración estricta entre **5 y 10 minutos**; Parte 1 cubre todos los perfiles (Visitante, Usuario/Propietario, Colaborador, Administrador MSP); Parte 2 muestra la documentación V2 y el ambiente de desarrollo. |
| **Informe `Proyecto-Version2-MalanaCode.pdf`** | Elaborado en la **plantilla de Word oficial**; incluye **declaración de uso de IA** (herramienta y propósito específico), **resumen de aprendizajes**, **enlace a GitHub**, **enlace al producto desplegado**, **enlace al video** y **referencias** (MSP 2017, ISO/IEC 25010:2023, etc.). |

---

## 6. Mensajes Listos para Coordinar al Equipo por Rol (WhatsApp)

- **Nayia Cóndor (Analista — rama `docs/analisis-requisitos`):** *"Hola Nayia, tu carpeta es `documentos-v2/01-analisis-requisitos/` (ahí tienes `Plantilla.Historias de Usuario.docx` y el borrador `MATRIZ_ISO_25010_2023.md`). Para V2 te corresponde: (1) liderar nuestra alineación de dominio MSP 2017 hoy, (2) completar y priorizar las 9 características / 40 subcaracterísticas ISO/IEC 25010:2023, (3) actualizar las HUs V1 y redactar las HUs V2 con criterios de calidad, y (4) redactar los textos de los 3 consentimientos de registro y las Fuentes de información. Meta de textos y matriz: **viernes 11 dic (20:00)**."*
- **Ángel Barahona (Diseñador — rama `design/arquitectura-ui`):** *"Hola Ángel, tu carpeta es `documentos-v2/02-arquitectura-diseno/` más los estilos/activos en `codigo-v2/public/css/` y `assets/`. La profesora pidió mejorar: (1) elementos visuales (imágenes e iconografía), (2) visibilidad del **ciclo de crecimiento** en el huerto 2D, (3) reflejar **tipo de huerto** y **tipo de cerca**, y (4) diseñar el **Mapa del Ecuador** y la vista responsiva/inclusiva. Además debemos subir el **Documento de Arquitectura y Diseño V2** (arquitectura modular + modelo ER V2). Meta de diseños base y ER: **viernes 11 dic**; documento completo: **domingo 13 dic**."*
- **Mateo Yaguari (Programador Backend — rama `feat/backend-v2`):** *"Hola Mateo, ya está creada la estructura modular en `codigo-v2/src/` (`config`, `middlewares`, `routes`, `controllers`, `services`, `domain`). Tus metas: (1) refactorizar `src/server.js` en esas capas con comentarios y buenas prácticas (ISO 25010 Mantenibilidad), (2) migración Prisma V2: 3 consentimientos en `User`, 8 actividades completas (`BANO_PLANTAS`, `LIMPIEZA`, `SECADO`, `EMPAQUETADO`) + `hoursWorked`, tipos de cerca, categoría `IMPLEMENTOS` en bodega, API del mapa y reportes/moderación en foro, (3) mensajes de error HTTP completos (sin `Error 413` crudo), y (4) pruebas unitarias + doc en `documentos-v2/03-herramientas-tecnologias/`. Meta migración/API: **viernes 11 dic**; cierre funcional: **domingo 13 dic**."*
- **Lenin Jerez (Programador Frontend — rama `feat/frontend-v2`):** *"Hola Lenin, en V2 vas 100% en tu rol de Programador Frontend (María asume todo el testing). Tus metas en `codigo-v2/public/`: (1) corregir `selectedPlant is not defined` (P-015), (2) refactorizar `public/app.js` en módulos dentro de `public/js/modules/` con comentarios y buenas prácticas, (3) implementar Mapa del Ecuador, 3 checkboxes obligatorios en registro, huerto 2D con ciclo de crecimiento y tipos de cerca (con Ángel), 8 actividades + horas, gamificación/misiones, moderación del foro, implementos en bodega y vista de Fuentes de información, y (4) aportar a `documentos-v2/03-herramientas-tecnologias/`. Cierre funcional para QA: **domingo 13 dic**."*
- **María Alquinga (Tester — rama `qa/pruebas-v2`):** *"Hola María, en V2 la profesora recalcó el estricto apego a los roles, así que tú lideras y firmas el 100% de QA en `documentos-v2/04-pruebas-calidad/` (ya tienes `Plantilla.Casos de Prueba.docx` y `evidencias/`). Tus metas: (1) diseñar hasta el **sábado 12** la matriz completa V2 (re-ejecución de `P-001..P-021` corrigiendo los incompletos/reprobados de V1 + nuevos casos funcionales V2 + casos de calidad ISO/IEC 25010:2023 como gamificación y mensajes de error completos), (2) ejecutar **todos** los casos el **lunes 14** en escritorio, laptop, tableta y celular reportando bugs sin aprobar casos incompletos, y (3) regresión final el **martes 15** con evidencias reales en GitHub."*
