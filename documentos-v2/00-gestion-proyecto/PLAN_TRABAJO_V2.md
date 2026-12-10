# Plan de Trabajo Operativo — Iteración 2 (Versión 2)
## Proyecto Kawsapacha: Huertos Medicinales Comunitarios

- **Institución / Asignatura:** Escuela Politécnica Nacional (EPN) — ISWD652 Calidad de Software (Período 2026B)
- **Equipo:** **MalanaCode** (*"Estructurando la calidad línea por línea"*)
- **Gestor del Proyecto (PM):** Anthony Minayo
- **Período de ejecución:** Jueves 10 al Jueves 17 de diciembre de 2026 (7 días)
- **Repositorio GitHub:** `https://github.com/AnnthonyThony/proyecto-huertos-medicinales-MalanaCode`
- **Entorno en producción:** `https://kawsapacha.ejedigital.io`

---

## 1. Propósito y Respuesta a la Retroalimentación de Versión 1

La Versión 2 entrega el producto completo, refactorizado, documentado y verificado para su evaluación externa por la profesora y el **equipo evaluador de calidad**, cumpliendo el **100%** de las especificaciones de V2, los **15 puntos funcionales** y **5 características indispensables ISO/IEC 25010:2023** (*Retroalimentación General V1*) y las **7 recomendaciones específicas para MalanaCode**.

### 1.1. Plan de Acción sobre Recomendaciones de Proceso (MalanaCode)

| Recomendación de la profesora (V1) | Acción concreta en Versión 2 | Evidencia verificable |
| :--- | :--- | :--- |
| **1. Involucramiento equitativo y estricto apego a roles** | Cada integrante ejecuta y firma exclusivamente su rol oficial (**María Alquinga** asume el 100% del rol **Tester**), con carga equilibrada (**16–18 h** por persona) y participación de los 6 en revisiones y video. | Commits/PRs con cuenta personal en su rama, tabla de horas y video con los 6 integrantes. |
| **2. Gestión del tiempo y cumplimiento de cronograma** | Cronograma diario (10–17 dic) con 4 *Checkpoints*, **Code Freeze el domingo 13 dic (21:00)** y 3 días reservados para QA, fixes, video e informe final. | Cumplimiento por fecha en PRs, despliegues y actas de control. |
| **3. Comunicación temprana y oportuna** | Reporte diario obligatorio a las **20:00** en el grupo (3 líneas: *hecho hoy, tarea de mañana, bloqueos*) y alerta inmediata si un bloqueo supera 2 horas. | PRs incrementales desde el día 1 sin entregas de último minuto. |
| **4. Mejorar el entendimiento del dominio del producto** | **Sesión obligatoria de alineación de dominio (Jue 10 dic, 45 min)** revisando *Lineamientos MSP 2017* (MAIS-FCI, plantas cálidas/frías, Tabla 1 de suelos, 4 fases lunares, tipos de cerca, ciclo fenológico y 8 labores hasta secado y empaquetado). | Acta breve de dominio + validación cruzada de Analista y Tester contra MSP 2017. |

> **Observaciones verbales integradas del audio oficial de la Demo V1:** (1) Mantener el estilo sobrio en el panel **Admin MSP**, pero transformar la vista comunitaria en una experiencia **más «jugable»** (colores vivos, ilustraciones, animaciones activas y sensación de juego); (2) habilitar la **propuesta comunitaria de plantas** con revisión y autorización del **Admin MSP** antes de pasar al Catálogo General; (3) separar claramente el **Catálogo General MSP** del **«mini-catálogo» dinámico de cada huerto**, permitiendo **finalizar ciclos y rotar casillas** con nuevas plantas recomendadas sin perder puntos ni historial; y (4) asegurar que los 6 integrantes dominen la arquitectura de 3 capas, el stack real y declaren con transparencia el uso de IA.

---

## 2. Matriz de Cumplimiento Total (100% de Requisitos de la Profesora)

### 2.1. Requisitos Funcionales y Mejoras de Producto (15 + 3)

| ID | Requisito exigido | Estado V1 | Acción concreta V2 | Responsable(s) |
| :-: | :--- | :---: | :--- | :--- |
| **F-01** | Nombre del software | Existe | Consolidar *Kawsapacha — Tierra & Comunidad* en todas las pantallas, metadatos, PDF y video. | Ángel / Lenin |
| **F-02** | **Mapa del Ecuador con los huertos** | Falta | Mapa interactivo del Ecuador con marcadores por coordenadas reales (`latitude`/`longitude`), filtros y ficha emergente. | Mateo / Lenin / Ángel |
| **F-03** | **Huerto virtual 2D:** tipo de huerto, tipo de cerca, plantas y **ciclo de crecimiento visible** | Mejorar | Tipos de cerca (`CERCA_VIVA`, `MADERA`, `MALLA`, `PIEDRA`, `NINGUNA`), diferenciación visual clara de etapas (`Preparación → Siembra → Crecimiento → Cosecha`) y fix de `selectedPlant is not defined` (P-015). | Ángel / Lenin / Mateo |
| **F-04** | **Elementos visuales, iconografía y «jugabilidad» comunitaria** *(Audio V1)* | Mejorar | Mantener sobrio el panel MSP; dar a la vista comunitaria personalidad **lúdica/jugable** con colores vivos, mejor iconografía, animaciones GSAP/Lottie activas y feedback visual tipo juego. | Ángel / Lenin |
| **F-05** | Visualización de rankings | Base | Pulir Ranking Nacional Justo (PRJ proporcional por cultivo activo) con filtros y pruebas. | Lenin / Mateo / María |
| **F-06** | Enseñanza de saberes ancestrales y usos medicinales | Reforzar | Sección educativa clara sobre saberes ancestrales, calendario lunar y usos/precauciones medicinales. | Nayia / Ángel / Lenin |
| **F-07** | **Actividades con evidencias** acordes al calendario lunar y conocimientos ancestrales | Parcial | Ampliar `TaskType` y UI a las 8 labores obligatorias: **preparación, siembra, cuidados de crecimiento, baño de las plantas, cosecha, limpieza, secado y empaquetado** + `hoursWorked`. | Mateo / Lenin / Nayia |
| **F-08** | **Gamificación** (misiones, retos, actividades, horas trabajadas y puntos) | Parcial | Misiones, retos, puntos por actividades aprobadas y horas trabajadas, niveles, talentos certificados y pruebas dedicadas. | Mateo / Lenin / María |
| **F-09** | Validación de la veracidad de huertos por el MSP | Base | Verificar flujo `PENDIENTE → ACTIVO / OBSERVADO` con trazabilidad en `AuditLog` y prueba E2E. | Mateo / María |
| **F-10** | **Foro con mecanismo de moderación** | Parcial | Reglas visibles del foro, botón **Reportar** contenido y bandeja de moderación para Administrador (ocultar, cerrar, fijar, eliminar con auditoría). | Mateo / Lenin |
| **F-11** | Gestión de catálogo general de plantas medicinales | Base | Verificar CRUD MSP, señalética térmica (rojo/verde), suelos compatibles y fuentes verificadas. | Mateo / Nayia / María |
| **F-12** | **Bodega:** herramientas, **implementos**, semillas y abonos | Parcial | Añadir categoría `IMPLEMENTOS`, control anti-sobregiro y secado/etiquetado 100 g. | Mateo / Lenin |
| **F-13** | **Aceptación de términos y condiciones** al registrarse | Falta | Checkbox obligatorio + modal de lectura + validación en servidor + fecha guardada en `User`. | Nayia / Mateo / Lenin |
| **F-14** | **Aceptación de uso de datos personales** al registrarse | Falta | Checkbox obligatorio (LOPDP) + modal de lectura + validación en servidor + fecha en `User`. | Nayia / Mateo / Lenin |
| **F-15** | **Aceptación de reglas del foro** al registrarse | Falta | Checkbox obligatorio + modal de lectura + validación en servidor + fecha en `User`. | Nayia / Mateo / Lenin |
| **F-16** | **Visualización de fuentes de información** | Parcial | Sección dedicada con bibliografía oficial (MSP 2017, MAIS-FCI, ISO/IEC 25010:2023, fuentes botánicas y créditos). | Nayia / Lenin / Ángel |
| **F-17** | **Documentación de diseño y casos de prueba en GitHub** | Faltó V1 | Publicar HUs, Arquitectura/Diseño V2, Herramientas, Casos de Prueba ejecutados y evidencias en `documentos-v2/`. | Ángel / María / Todos |
| **F-18** | **Propuesta comunitaria de plantas + autorización MSP** *(Audio V1)* | Falta | Permitir que un `USUARIO` proponga nuevas especies (`PENDIENTE`) y que el `ADMINISTRADOR` MSP revise y autorice su publicación al Catálogo General. | Mateo / Lenin / Nayia |
| **F-19** | **Mini-catálogo dinámico del huerto y rotación de ciclos** *(Audio V1)* | Falta | Separar Catálogo General MSP vs. Mis Plantas Activas del Huerto (duración por ciclo); permitir **Finalizar ciclo / Rotar casilla** archivando historial y puntos para sembrar otra especie recomendada. | Mateo / Lenin / Ángel |

### 2.2. Características de Calidad ISO/IEC 25010:2023 (Revisión 9 × 40 y 5 Indispensables)

| Característica ISO 25010 | Subcaracterísticas exigidas | Implementación técnica en `codigo-v2/` | Verificación QA |
| :--- | :--- | :--- | :--- |
| **1. Capacidad de interacción** | Facilidad de operación, protección contra errores, involucramiento e inclusividad | **Mensajes de error completos y legibles** (eliminar `Error 413` crudo), conservación de formularios, mejoras visuales, contraste claro/oscuro y ARIA. | `PC-001` a `PC-004` |
| **2. Fiabilidad** | Ausencia de fallos y disponibilidad | Fix `selectedPlant is not defined`, manejo global de errores en backend y cliente, Docker `restart: unless-stopped` y `/api/health`. | `PC-005` y `PC-006` |
| **3. Seguridad** | Confidencialidad, integridad y autenticidad | `bcrypt`, JWT `HttpOnly`/`Secure`, HTTPS, 3 consentimientos en registro, RBAC + 11 permisos, anti-autovalidación, magic bytes y `AuditLog`. | `PC-007` a `PC-009` |
| **4. Mantenibilidad** | Modularidad, fácil de analizar, fácil de modificar, capacidad para ser probado | Refactorización modular de `src/server.js` (2,719 líneas → capas) y `public/app.js` (5,428 líneas → `public/js/modules/`), con comentarios, nombrado e indentación limpia. | `PC-010` a `PC-012` |
| **5. Flexibilidad** | Adaptabilidad y escalabilidad | Responsive verificado en **escritorio, laptop, tableta y celular** (≥2 navegadores); JWT stateless, índices PostgreSQL y Docker Compose. | `PC-013` y `PC-014` |

---

## 3. Guía Rápida de Git y Reglas Cero Conflictos

Para que nadie pise el código o documentos de otro compañero, **todos siguen exactamente estos 5 pasos**:

```bash
# 1. Clonar el repositorio (solo la primera vez)
git clone https://github.com/AnnthonyThony/proyecto-huertos-medicinales-MalanaCode.git
cd proyecto-huertos-medicinales-MalanaCode

# 2. Cambiarse a SU rama asignada (ver tabla de roles)
git checkout <tu-rama>

# 3. Antes de empezar cada día, traer lo último de develop
git fetch origin
git merge origin/develop

# 4. Guardar avances SOLO de las carpetas asignadas a tu rol
git add <tus-archivos>
git commit -m "tipo(modulo): descripcion clara de lo realizado"

# 5. Subir tu rama y abrir Pull Request hacia develop en GitHub
git push origin <tu-rama>
```

### Mapa de fronteras de archivos (Qué SÍ tocas / Qué NO tocas)

| Integrante (Rol) | Rama | Carpetas donde SÍ edita | Carpetas que NO debe editar |
| :--- | :--- | :--- | :--- |
| **Anthony** (PM) | `docs/gestion-pm` | `documentos-v2/00-gestion-proyecto/`, `README.md`, `.github/` | Código de `src/`, `public/`, documentos de otros roles |
| **Nayia** (Analista) | `docs/analisis-requisitos` | `documentos-v2/01-analisis-requisitos/` | `codigo-v2/`, diseño, casos de prueba |
| **Ángel** (Diseñador) | `design/arquitectura-ui` | `documentos-v2/02-arquitectura-diseno/`, `codigo-v2/public/css/`, `codigo-v2/public/assets/` | `codigo-v2/src/`, `codigo-v2/prisma/`, `public/app.js` |
| **Mateo** (Backend) | `feat/backend-v2` | `codigo-v2/src/`, `codigo-v2/prisma/`, `codigo-v2/tests/unit/`, `documentos-v2/03-herramientas-tecnologias/` | `codigo-v2/public/`, `documentos-v2/04-pruebas-calidad/` |
| **Lenin** (Frontend) | `feat/frontend-v2` | `codigo-v2/public/js/`, `codigo-v2/public/index.html`, `codigo-v2/public/app.js`, `documentos-v2/03-herramientas-tecnologias/` | `codigo-v2/src/`, `codigo-v2/prisma/`, `documentos-v2/04-pruebas-calidad/` |
| **María** (Tester QA) | `qa/pruebas-v2` | `documentos-v2/04-pruebas-calidad/`, `codigo-v2/tests/quality/`, `codigo-v2/tests/e2e/` | `codigo-v2/src/`, `codigo-v2/public/` (solo reporta bugs) |

---

## 4. Cronograma Maestro y Cadena de Entregas entre Compañeros (10–17 Dic)

### 4.1. Cadena de Dependencias (Quién entrega a quién para no bloquearse)
1. **Nayia → Lenin & Mateo (Viernes 11, 20:00):** entrega los textos exactos de los 3 consentimientos, fuentes de información y matriz ISO 25010.
2. **Ángel → Mateo & Lenin (Viernes 11, 20:00):** entrega Modelo ER V2 y diseños de Mapa del Ecuador, ciclo de crecimiento y tipos de cerca.
3. **Mateo → Lenin (Viernes 11 / Sábado 12):** entrega migración Prisma V2 y endpoints nuevos (`GET /api/huertos/mapa`, 3 consentimientos, 8 actividades + horas, `IMPLEMENTOS`, moderación de foro).
4. **Ángel + Lenin + Mateo → Anthony (Domingo 13, 21:00 — Code Freeze):** todos los PRs mergeados en `develop` para desplegar V2 de pruebas.
5. **Anthony → María (Domingo 13 noche):** entrega URL de V2 desplegada + cuentas de prueba (Admin MSP y Usuarios) para iniciar QA Ciclo 1 el lunes 14.
6. **María → Mateo & Lenin (Lunes 14, 20:00):** entrega lista priorizada de bugs con capturas → fixes el **martes 15** → regresión final de **María** sobre producción.
7. **Todos → Anthony (Miércoles 16):** entregan sus clips/participación para el video (5–10 min), filas completas en `DECLARACION_USO_IA_V2.md` y aprendizajes para armar `Proyecto-Version2-MalanaCode.pdf`.

### 4.2. Resumen Diario (10 al 17 de Diciembre de 2026)

| Fecha | Hito del día | Enfoque principal |
| :--- | :--- | :--- |
| **Jue 10 Dic** | **Hito 0:** Repo V2 + Dominio alineado | Sesión de dominio MSP 2017 (45 min), clonado por rama, fix `selectedPlant`, auditoría de pruebas V1. |
| **Vie 11 Dic** | **Checkpoint 1 (20:00)** | Migración BD V2 + Matriz ISO 25010 (9×40) + Textos legales + Diseños UI/ER + Plantilla casos V2. |
| **Sáb 12 Dic** | **Checkpoint 2 (20:00)** | Endpoints V2 + Mapa del Ecuador + 3 consentimientos + 8 actividades + moderación foro + HUs V2 finales. |
| **Dom 13 Dic** | **Code Freeze (21:00)** | Huerto 2D mejorado + refactorización modular completa + Doc Arquitectura V2 + despliegue de pruebas V2. |
| **Lun 14 Dic** | **Checkpoint 3 (20:00)** | QA Ciclo 1 completo (María ejecuta TODOS los casos en 4 dispositivos × ≥2 navegadores) + fixes inmediatos. |
| **Mar 15 Dic** | **Producción V2 + QA 100%** | Últimos fixes, merge `develop → main`, despliegue final y regresión completa firmada por María. |
| **Mié 16 Dic** | **Video + Informe PDF final** | Grabación del video (7–9 min) con los 6 roles y compilación/revisión de `Proyecto-Version2-MalanaCode.pdf`. |
| **Jue 17 Dic** | **Entrega Oficial** | Anthony sube `Proyecto-Version2-MalanaCode.pdf` al Aula Virtual y verifica enlaces públicos + `/api/health`. |

---

## 5. Fichas Operativas Paso a Paso por Integrante

Cada integrante debe guiarse directamente por **su ficha** para completar sus entregables sin ambigüedades.

---

### FICHA 1 — Anthony Minayo | Gestor del Proyecto (PM)
- **Rama Git:** `docs/gestion-pm` · **Carga estimada:** 17 horas
- **Carpetas:** `documentos-v2/00-gestion-proyecto/`, `README.md`, `.github/`

**Paso a paso obligatorio:**
1. **Día 1 (Jue 10 Dic) — Arranque y control de GitHub:**
   - Activar en GitHub (*Settings → Branches*) protección básica de `main` para exigir Pull Request antes de mergear.
   - Enviar `PLAN_TRABAJO_V2.pdf` al grupo y dirigir junto con Nayia la **sesión de dominio MSP 2017 y alineación técnica (45 min)** asegurando que los 6 integrantes dominen la arquitectura real de 3 capas (Frontend / Backend Express+REST / Persistencia Prisma+PostgreSQL) y el stack real sin confusiones.
2. **Días 2–4 (Vie 11 – Dom 13 Dic) — Seguimiento diario y PRs:**
   - Pedir reporte diario a las **20:00** en el grupo (*hecho hoy / mañana / bloqueos*) y destrabar dependencias entre roles.
   - Revisar cada Pull Request hacia `develop` verificando que: (a) use `.github/pull_request_template.md`, (b) el autor corresponda al rol de los archivos modificados, (c) no incluya `.env` ni `.sql`.
   - Domingo 13 (21:00): integrar `develop` y desplegar V2 en el servidor VPS (`cd codigo-v2 && docker compose up -d --build`), comprobar `GET /api/health` y entregar acceso a María.
3. **Días 5–6 (Lun 14 – Mar 15 Dic) — Cierre de QA y Producción:**
   - Consolidar `DECLARACION_USO_IA_V2.md` asegurando que los **6 integrantes** registren cada herramienta de IA y su propósito exacto.
   - Actualizar `README.md` si se agregaron nuevas variables de entorno o librerías (ej. mapa).
   - Martes 15: realizar merge `develop → main` y desplegar la **Versión 2 definitiva** en `https://kawsapacha.ejedigital.io`.
4. **Días 7–8 (Mié 16 – Jue 17 Dic) — Video e Informe Final:**
   - Coordinar y editar el **video demostrativo (7–9 min)** siguiendo `GUION_VIDEO_V2.md` (Parte 1: todos los perfiles funcionales; Parte 2: documentación y ambiente de desarrollo).
   - Compilar **`Proyecto-Version2-MalanaCode.pdf`** usando la **plantilla oficial de Word** incluyendo: declaración de uso de IA, resumen de aprendizajes, enlace a GitHub, enlace al producto desplegado, enlace al video y referencias.
   - Subir el PDF al Aula Virtual el **jueves 17 de diciembre** antes de la hora límite.

**Criterio de terminado (PM):** Los 6 integrantes tienen commits verificables en su rama, `main` tiene `codigo-v2/` + `documentos-v2/` + `README.md`, la app responde en producción, el video dura 5–10 min y `Proyecto-Version2-MalanaCode.pdf` fue entregado.

---

### FICHA 2 — Nayia Cóndor | Analista
- **Rama Git:** `docs/analisis-requisitos` · **Carga estimada:** 16 horas
- **Carpeta exclusiva:** `documentos-v2/01-analisis-requisitos/`

**Paso a paso obligatorio:**
1. **Día 1 (Jue 10 Dic) — Alineación de Dominio MSP 2017:**
   - Revisar el documento `documentos-v1/MSP-Lineamientos-...pdf` y preparar un resumen de 1 página (`RESUMEN_DOMINIO_MSP_2017.md`) explicando al equipo: MAIS-FCI, plantas cálidas vs. frías, Tabla 1 de compatibilidad de suelos, 4 fases lunares andinas (*Yana, Wiñak, Pura, Wañuk Killa*), tipos de cerca y la cadena de las **8 labores** (preparación, siembra, cuidados de crecimiento, baño de las plantas, cosecha, limpieza, secado y empaquetado).
2. **Día 2 (Vie 11 Dic, entregar antes de las 20:00) — Matriz ISO/IEC 25010:2023 y Textos Legales:**
   - Abrir `documentos-v2/01-analisis-requisitos/MATRIZ_ISO_25010_2023.md` (ya tiene pre-cargadas las **9 características y 40 subcaracterísticas**). Revisar cada fila, ajustar justificaciones y asignar ID de HU / Caso de Prueba a cada subcaracterística priorizada.
   - Crear `TEXTOS_LEGALES_Y_FUENTES_V2.md` con el texto definitivo y listo para copiar en la app de:
     - (a) **Términos y condiciones de uso** de Kawsapacha.
     - (b) **Política de uso de datos personales** (acorde a LOPDP Ecuador).
     - (c) **Reglas de participación en el foro «La Asamblea»** (respeto intercultural, prohibición de prescripción médica irresponsable, spam y causales de moderación).
     - (d) **Listado de Fuentes de Información** (MSP 2017, MAIS-FCI, ISO/IEC 25010:2023, fuentes botánicas verificadas) y resumen educativo de **saberes ancestrales**.
3. **Día 3 (Sáb 12 Dic, entregar antes de las 20:00) — Historias de Usuario V2:**
   - Usar `Plantilla.Historias de Usuario.docx` (ya copiada en tu carpeta) para producir `HISTORIAS_USUARIO_V2.docx` y exportar `HISTORIAS_USUARIO_V2.pdf`:
     - Actualizar `HU-001` a `HU-007` corrigiendo detalles de V1 y agregando criterios de aceptación de calidad (mensajes de error claros, responsive, seguridad).
     - Redactar las nuevas HUs de V2 con escenarios Gherkin (ideales y excepcionales):
       - `HU-008`: Mapa interactivo del Ecuador con huertos.
       - `HU-009`: Aceptación obligatoria de términos, datos personales y reglas del foro al registrarse.
       - `HU-010`: Registro de las 8 actividades agrícolas y postcosecha (incluyendo baño de las plantas, limpieza, secado y empaquetado) + horas trabajadas acordes al calendario lunar.
       - `HU-011`: Visualización mejorada del huerto virtual 2D (tipo de huerto, tipo de cerca y ciclo de crecimiento).
       - `HU-012`: Gamificación integral (misiones, retos, actividades, horas trabajadas, puntos, niveles y rankings).
       - `HU-013`: Foro comunitario con mecanismo de moderación y reportes.
       - `HU-014`: Bodega comunitaria (herramientas, implementos, semillas, abonos y secado).
       - `HU-015`: Enseñanza de saberes ancestrales, usos medicinales y visualización de fuentes de información.
       - `HU-016`: Requisitos de calidad ISO/IEC 25010:2023 (Capacidad de interacción con enfoque «jugable», Fiabilidad, Seguridad, Mantenibilidad, Flexibilidad).
       - `HU-017` *(Audio V1)*: Propuesta de nuevas plantas por usuarios/comunidades con revisión y autorización del Administrador MSP al Catálogo General.
       - `HU-018` *(Audio V1)*: Gestión dinámica del «mini-catálogo» activo por huerto (duración por ciclo, finalización de cosecha, historial y rotación/reemplazo de casilla con especie recomendada).
4. **Días 5–7 (Lun 14 – Mié 16 Dic) — Validación y Video:**
   - Verificar en la app desplegada que los textos legales, fuentes y reglas del dominio coincidan con tus documentos.
   - Registrar tu uso de IA en `DECLARACION_USO_IA_V2.md` y presentar la documentación ISO 25010 + HUs en la Parte 2 del video (6:00–7:00).

**Criterio de terminado (Analista):** PR aprobado en `docs/analisis-requisitos` con `RESUMEN_DOMINIO_MSP_2017.md`, `MATRIZ_ISO_25010_2023.md` completa (9×40), `TEXTOS_LEGALES_Y_FUENTES_V2.md` y `HISTORIAS_USUARIO_V2.pdf` (.docx).

---

### FICHA 3 — Ángel Barahona | Diseñador
- **Rama Git:** `design/arquitectura-ui` · **Carga estimada:** 17 horas
- **Carpetas:** `documentos-v2/02-arquitectura-diseno/`, `codigo-v2/public/css/`, `codigo-v2/public/assets/`

**Paso a paso obligatorio:**
1. **Día 1–2 (Jue 10 – Vie 11 Dic, entregar antes de las 20:00) — Modelo ER V2 y Bocetos UI:**
   - Diseñar el **Modelo Entidad-Relación (ER) actualizado V2** incorporando los nuevos campos/tablas acordados con Mateo: consentimientos en `User`, tipos de cerca en `Garden`, propuesta/estado en `Plant` (`status`, `proposedById`), rotación e historial de ciclos en `Crop` (`active`, `cycleMonths`, `finishedAt`), 8 valores en `TaskType` + `hoursWorked` en `Activity`, categoría `IMPLEMENTOS` en `InventoryItem`, y `ForumReport` + `hidden` en `ForumPost`/`ForumComment`.
   - Entregar bocetos/guía visual para Lenin respondiendo directamente a la retroalimentación y al audio de la profesora:
     - **Doble personalidad visual (Audio V1):** mantener el estilo formal/institucional en el panel **Admin MSP**, pero transformar las vistas de la **comunidad y el huerto 2D** en una experiencia **«jugable»** (más colores botánicos vivos, medallas/XP visibles, animaciones activas y sensación de juego).
     - **Separación Catálogo General vs. Mini-catálogo del huerto (Audio V1):** diseñar pestañas/vistas claramente separadas para el Catálogo General MSP, «Mis Plantas Activas del Huerto» (con duración del ciclo y botón *Finalizar ciclo y rotar*) e «Historial de ciclos».
     - **Ciclo de crecimiento en el tablero 2D:** definir escala visual clara para cada etapa: (1) *Preparación* (suelo preparado/surcos + etiqueta `25%`), (2) *Siembra* (brote/semilla + `50%`), (3) *Crecimiento* (planta mediana con borde térmico rojo/verde + `75%`), (4) *Cosecha* (planta madura destacada + ícono de cosecha + `100%`).
     - **Tipo de huerto y tipo de cerca en el 2D:** bordes/marcos visuales distintos para *Cerca viva*, *Madera*, *Malla*, *Piedra* y *Sin cerca*, más distintivo de tipología (*En tierra*, *Vertical*, *Recipientes*, *Colgante*).
     - **Mapa del Ecuador:** diseño del contenedor del mapa, pines por estado (`ACTIVO`), leyenda y tarjeta emergente del huerto.
2. **Días 3–4 (Sáb 12 – Dom 13 Dic) — Mejoras Visuales en CSS/Assets y Documento de Arquitectura V2:**
   - Mejorar estilos e iconografía en `codigo-v2/public/css/` y recursos en `codigo-v2/public/assets/`:
     - Contrastes claros en **modo claro y modo oscuro** (inclusividad ISO 25010).
     - Clases CSS responsivas limpias para los 4 tamaños: **1920 px (escritorio)**, **1366 px (laptop)**, **768 px (tableta)** y **390 px (celular)**.
     - Clases visuales para cercas (`.fence-viva`, `.fence-madera`, `.fence-malla`, `.fence-piedra`) y barra/etapa de crecimiento en las casillas 2D.
   - Entregar el domingo 13 en `documentos-v2/02-arquitectura-diseno/`:
     - `ARQUITECTURA_Y_DISENO_V2.md` y su exportación `ARQUITECTURA_Y_DISENO_V2.pdf` con: (1) Diagrama de Arquitectura Modular V2 (capas backend + módulos frontend + PostgreSQL + Docker), (2) Modelo ER V2 en alta resolución, (3) Guía visual UI/UX, iconografía e inclusividad.
3. **Días 5–7 (Lun 14 – Mié 16 Dic) — Revisión Visual y Video:**
   - Revisar junto a María que no haya elementos montados ni texto cortado en móvil/tableta.
   - Registrar tu uso de IA y demostrar la vista pública, mejoras visuales, Mapa del Ecuador, catálogo y fuentes en la Parte 1 del video (0:45–1:45).

**Criterio de terminado (Diseñador):** PR aprobado en `design/arquitectura-ui` con `ARQUITECTURA_Y_DISENO_V2.pdf` (diagramas nítidos), estilos CSS de cercas/ciclo de crecimiento/responsive integrados y mejora visual verificable.

---

### FICHA 4 — Mateo Yaguari | Programador Backend
- **Rama Git:** `feat/backend-v2` · **Carga estimada:** 18 horas
- **Carpetas:** `codigo-v2/src/`, `codigo-v2/prisma/`, `codigo-v2/tests/unit/`, `documentos-v2/03-herramientas-tecnologias/`

**Paso a paso obligatorio:**
1. **Día 1–2 (Jue 10 – Vie 11 Dic, antes de las 20:00) — Migración Prisma V2 y Reglas de Dominio:**
   - Actualizar `codigo-v2/prisma/schema.prisma` y generar migración aditiva (sin borrar datos existentes):
     - En `User`: agregar `acceptedTermsAt DateTime?`, `acceptedPrivacyAt DateTime?`, `acceptedForumRulesAt DateTime?`.
     - En `Plant` *(Audio V1)*: agregar `status` (`PENDIENTE`/`APROBADA`/`RECHAZADA`, default `APROBADA` para existentes), `proposedById String?`, `reviewedById String?`, `reviewNote String?` y `cycleMonths Int?`.
     - En `Crop` *(Audio V1 — rotación de ciclos)*: agregar `active Boolean @default(true)` y `finishedAt DateTime?`; reemplazar la restricción rígida `@@unique([gardenId, cell])` por un **índice único parcial SQL** (`WHERE active = true`) para que una casilla acepte nuevos ciclos tras finalizar cosecha sin perder historial ni puntos.
     - En `TaskType`: agregar `BANO_PLANTAS`, `LIMPIEZA`, `SECADO`, `EMPAQUETADO` (conservando los 5 actuales).
     - En `Activity`: agregar `hoursWorked Float?`.
     - En `ForumPost` y `ForumComment`: agregar `hidden Boolean @default(false)` y crear modelo `ForumReport` (`id`, `reporterId`, `postId?`, `commentId?`, `reason`, `status` [`PENDIENTE`, `RESUELTO`, `DESCARTADO`], `reviewedById?`, `createdAt`).
   - Actualizar `codigo-v2/src/domain.js`:
     - Agregar `IMPLEMENTOS: 'Implementos y Equipos Auxiliares'` a `INVENTORY_CATEGORIES`.
     - Agregar catálogo `FENCE_TYPES` (`CERCA_VIVA`, `MADERA`, `MALLA`, `PIEDRA`, `NINGUNA`, manteniendo compatibilidad con `SI`/`NO`).
     - Ampliar `TASKS` y `evaluarFaseLunar()` para las 8 labores + bonificación o cálculo asociado a `hoursWorked`.
2. **Días 2–3 (Vie 11 – Sáb 12 Dic) — Endpoints V2 y Errores HTTP Completos:**
   - `POST /api/auth/register`: exigir `acceptedTerms === true`, `acceptedPrivacy === true` y `acceptedForumRules === true`; si falta alguno, responder HTTP `400` indicando exactamente qué aceptación falta; guardar timestamps en BD.
   - `GET /api/huertos/mapa`: devolver lista pública de huertos activos/validados con `id`, `name`, `communityName`, `province`, `parish`, `latitude`, `longitude`, `architecture`, `fence`, `soil`, `cropsCount`, `status`.
   - `POST /api/plantas/propuestas` *(Audio V1)*: permitir a cualquier `USUARIO` proponer una planta (`status: PENDIENTE`) + `GET /api/admin/plantas/propuestas` y `PATCH /api/admin/plantas/:id/autorizar` (solo `ADMINISTRADOR` aprueba y publica al Catálogo General, o rechaza con motivo, con `AuditLog`).
   - `POST /api/huertos/:id/cultivos/:cropId/rotar` *(Audio V1)*: finalizar ciclo del cultivo actual (`active: false`, `finishedAt: now()`) preservando actividades y puntos, y opcionalmente sembrar la nueva especie recomendada en la misma casilla; `GET /api/huertos/:id/cultivos/historial` para consultar ciclos pasados.
   - `POST /api/cultivos/:id/actividades`: aceptar las 8 labores + `hoursWorked` (opcional/validado `0.25–12 h`), actualizar avance de retos/misiones y acreditar puntos al aprobarse.
   - `POST /api/foro/reportes` (usuarios autenticados) y `GET /api/admin/foro/reportes` + `PATCH /api/admin/foro/reportes/:id` (solo `ADMINISTRADOR`: ocultar post/comentario, cerrar hilo o descartar reporte, registrando en `AuditLog`).
   - **Middleware centralizado de errores (`src/middlewares/errorHandler.js`):** traducir TODOS los errores a mensajes completos y claros en español (Multer `LIMIT_FILE_SIZE` → HTTP `413` con `{ error: "La fotografía supera el tamaño máximo permitido de 5 MB. Comprime la imagen o elige otra más ligera." }`, `P2002` → HTTP `409` específico, validaciones → HTTP `400` indicando el campo).
3. **Días 3–4 (Sáb 12 – Dom 13 Dic) — Refactorización Modular y Pruebas Unitarias (ISO 25010 Mantenibilidad):**
   - Extraer módulos de `codigo-v2/src/server.js` (2,719 líneas) hacia:
     - `src/config/` (`env.js`, `prisma.js`, `security.js`)
     - `src/middlewares/` (`auth.js`, `permissions.js`, `upload.js`, `errorHandler.js`)
     - `src/routes/` (`auth.routes.js`, `communities.routes.js`, `gardens.routes.js`, `crops.routes.js`, `plants.routes.js`, `activities.routes.js`, `forum.routes.js`, `warehouse.routes.js`, `gamification.routes.js`, `admin.routes.js`)
     - `src/services/` y `src/domain/`
   - Añadir comentarios JSDoc claros, nombres descriptivos e indentación consistente de 2 espacios.
   - Ampliar `codigo-v2/tests/unit/` y ejecutar `npm run check` y `npm test` en verde.
   - Documentar endpoints, errores HTTP y herramientas backend en `documentos-v2/03-herramientas-tecnologias/`.
4. **Días 5–7 (Lun 14 – Mié 16 Dic) — Soporte a QA y Video:**
   - Corregir el mismo día cualquier defecto backend reportado por María.
   - Registrar tu uso de IA y demostrar actividades, gamificación, bodega y foro en la Parte 1 del video (3:45–5:00).

**Criterio de terminado (Backend):** PRs en `feat/backend-v2`, `src/server.js` reducido a ensamblador modular, migración Prisma aplicada sin errores, 0 errores crudos (`413`/`500`), `npm run check` y `npm test` en verde.

---

### FICHA 5 — Lenin Jerez | Programador Frontend
- **Rama Git:** `feat/frontend-v2` · **Carga estimada:** 18 horas
- **Carpetas:** `codigo-v2/public/js/`, `codigo-v2/public/index.html`, `codigo-v2/public/app.js`, `documentos-v2/03-herramientas-tecnologias/`

**Paso a paso obligatorio:**
1. **Día 1 (Jue 10 Dic — PRIORIDAD #1) — Corregir bug crítico V1:**
   - Corregir el error `selectedPlant is not defined` en `codigo-v2/public/app.js` (alrededor de la línea 3542, que reprobó `P-015` en V1) y comprobar que sembrar en casilla libre funciona y sembrar en casilla ocupada muestra mensaje claro sin excepción en consola.
2. **Días 2–3 (Vie 11 – Sáb 12 Dic) — Refactorización Modular y Nuevas Pantallas V2:**
   - Dividir `codigo-v2/public/app.js` (5,428 líneas) en módulos claros dentro de `codigo-v2/public/js/modules/` (`api.js`, `state.js`, `auth.js`, `map-ecuador.js`, `virtual-grid.js`, `activities.js`, `forum.js`, `warehouse.js`, `gamification.js`, `sources.js`) con comentarios e indentación uniforme (respetando CSP `'self'`).
   - Implementar las funcionalidades faltantes en UI:
     - **Personalidad visual «jugable» + animaciones activas *(Audio V1)*:** integrar estilos coloridos/lúdicos de Ángel y activar animaciones GSAP/Lottie en comunidad (al sembrar, regar, completar retos o subir de nivel), manteniendo el estilo formal solo en el panel Admin MSP.
     - **Propuesta de plantas + Mini-catálogo dinámico con rotación *(Audio V1)*:** agregar botón «Proponer nueva planta al MSP» (para usuarios) y bandeja de autorización (para Admin MSP); separar claramente **Catálogo General MSP** vs. **Mis Plantas Activas del Huerto** mostrando duración del ciclo, botón **«Finalizar ciclo / Rotar casilla»** (sugiriendo plantas recomendadas) y pestaña **Historial de ciclos**.
     - **3 checkboxes obligatorios en registro (`auth.js`):** Términos y condiciones, Uso de datos personales y Reglas del foro, cada uno con enlace modal para leer los textos redactados por Nayia; deshabilitar o validar envío mostrando mensaje exacto si falta marcar alguno.
     - **Mapa del Ecuador con huertos (`map-ecuador.js`):** integrar mapa interactivo del Ecuador (ej. Leaflet servido localmente en `public/vendor/leaflet` para cumplir CSP `'self'`, o mapa SVG interactivo del Ecuador con proyección real lat/lon) consumiendo `GET /api/huertos/mapa`, con pines clickeables y filtro por provincia.
     - **Actividades completas + horas (`activities.js`):** habilitar las 8 labores (*Preparación, Siembra, Cuidados de crecimiento, Baño de las plantas, Cosecha, Limpieza, Secado, Empaquetado*), campo de **horas trabajadas**, aviso lunar y manejo de errores legible (incluyendo fotos >5 MB).
     - **Foro con moderación (`forum.js`):** mostrar reglas de participación, botón **Reportar** en publicaciones/comentarios y pestaña de **Moderación del foro** visible solo para `ADMINISTRADOR`.
     - **Bodega (`warehouse.js`):** incorporar categoría **Implementos** en formularios y filtros.
     - **Saberes ancestrales y Fuentes de información (`sources.js`):** vista accesible desde navegación y pie de página con la guía educativa de saberes ancestrales y todas las fuentes bibliográficas (MSP 2017, MAIS-FCI, ISO/IEC 25010:2023, créditos botánicos).
3. **Día 4 (Dom 13 Dic) — Integración del Huerto 2D Mejorado y Responsive:**
   - Integrar las clases visuales de Ángel en `virtual-grid.js`: selector de **tipo de cerca** en el configurador de huerto, render visual del cerramiento y tipo de huerto en el tablero 2D, y tarjetas de casilla con **ciclo de crecimiento muy visible** (etapa, barra de progreso, ilustración).
   - Revisar que **todos** los formularios conserven sus datos si el servidor devuelve un error de validación y muestren el mensaje completo del servidor.
   - Aportar sección frontend (librerías, versiones y mapa) en `documentos-v2/03-herramientas-tecnologias/HERRAMIENTAS_Y_TECNOLOGIAS_V2.md`.
4. **Días 5–7 (Lun 14 – Mié 16 Dic) — Fixes QA y Video:**
   - Corregir inmediatamente cualquier bug visual o funcional reportado por María.
   - Registrar tu uso de IA y demostrar registro con consentimientos, comunidad y huerto virtual 2D en la Parte 1 del video (1:45–3:45).

**Criterio de terminado (Frontend):** PRs en `feat/frontend-v2`, `public/app.js` modularizado, 0 errores en consola del navegador, todas las vistas V2 operativas y responsivas en los 4 dispositivos.

---

### FICHA 6 — María Alquinga | Tester (QA)
- **Rama Git:** `qa/pruebas-v2` · **Carga estimada:** 17 horas
- **Carpetas:** `documentos-v2/04-pruebas-calidad/`, `codigo-v2/tests/quality/`, `codigo-v2/tests/e2e/`

> **Regla crítica de calidad:** En V2 **TÚ eres la única responsable y firmante** de la ejecución de los casos de prueba. No apruebes ningún caso que no hayas ejecutado completamente con captura real.

**Paso a paso obligatorio:**
1. **Días 1–3 (Jue 10 – Sáb 12 Dic) — Diseño de la Batería Completa de Pruebas V2:**
   - Abrir `documentos-v2/04-pruebas-calidad/Plantilla.Casos de Prueba.docx` y preparar `CASOS_DE_PRUEBA_V2.docx` con 3 bloques:
     - **Bloque A — Re-ejecución total de V1 (`P-001` a `P-021`):** corregir específicamente los casos mal ejecutados o fallidos en V1: `P-006` (duplicado real + colaborador ajeno), `P-010` (crear huerto real en todos sus pasos), `P-011` (comparar Arcilloso vs. Arenoso con Tabla 1 MSP), `P-015` (verificar corrección de `selectedPlant` + rechazo 409), `P-016` (subida real de foto en fase óptima 1.25x) y `P-018` (mensaje completo para >5 MB sin `"Error 413"` crudo).
     - **Bloque B — Nuevos Casos Funcionales V2 (`P-022` a `P-031`):**
       - `P-022`: Mapa del Ecuador con pines y ficha de huertos.
       - `P-023`: Bloqueo de registro si falta alguno de los 3 consentimientos y registro exitoso al marcar los 3.
       - `P-024`: Registro de nuevas actividades (baño de las plantas, limpieza, secado, empaquetado) + horas trabajadas.
       - `P-025`: Huerto virtual 2D mostrando tipo de huerto, tipo de cerca y ciclo de crecimiento visible.
       - `P-026`: **Gamificación integral** (misiones, retos, puntos por actividad/horas, ascenso de nivel y Ranking Justo).
       - `P-027`: Foro comunitario — publicación, reporte de contenido y moderación por Administrador.
       - `P-028`: Bodega comunitaria — registro y movimiento en las 4 categorías (incluyendo **Implementos**) + secado y etiqueta 100 g.
       - `P-029`: Consulta de sección educativa de saberes ancestrales y **Fuentes de información**.
       - `P-030` *(Audio V1)*: Propuesta de nueva planta por `USUARIO` → revisión y autorización por `ADMINISTRADOR` MSP → publicación en el Catálogo General.
       - `P-031` *(Audio V1)*: Rotación dinámica de ciclo en huerto — finalizar ciclo de cultivo con evidencias aprobadas, verificar preservación de historial/puntos y sembrar nueva planta recomendada en la misma casilla.
     - **Bloque C — Casos de Calidad ISO/IEC 25010:2023 (`PC-001` a `PC-014`):**
       - *Capacidad de interacción (`PC-001..004`):* mensajes de error completos en formularios/API, conservación de datos tras error, contraste claro/oscuro, **experiencia «jugable» (colores, animaciones activas y progreso visual en comunidad vs. vista formal MSP)**.
       - *Fiabilidad (`PC-005..006`):* cero excepciones en consola del navegador durante el recorrido completo y respuesta `ok: true` en `/api/health`.
       - *Seguridad (`PC-007..009`):* acceso denegado (HTTP 403) para `USUARIO` en rutas admin, bloqueo de autovalidación, archivo falso renombrado a `.jpg` rechazado.
       - *Mantenibilidad (`PC-010..012`):* evidencia de ejecución en verde de `npm run check`, `npm test` y estructura modular verificada en `codigo-v2/`.
       - *Flexibilidad (`PC-013..014`):* pruebas visuales en **4 dispositivos** (**Escritorio 1920×1080**, **Laptop 1366×768**, **Tableta 768×1024**, **Celular 390×844**) y **≥2 navegadores** (Chrome/Edge y Firefox/Safari).
2. **Día 5 (Lun 14 Dic) — Ejecución Ciclo 1 y Reporte de Bugs:**
   - Ejecutar TODOS los casos sobre la V2 desplegada guardando capturas nítidas en `documentos-v2/04-pruebas-calidad/evidencias/` (ej. `P-015_colision_ok.png`, `PC-013_celular.png`).
   - Si un caso falla: marcar **Reprobado**, enviar captura y pasos a Mateo/Lenin de inmediato por el grupo.
3. **Día 6 (Mar 15 Dic) — Regresión Ciclo 2 y Cierre QA:**
   - Re-ejecutar cada caso que haya reprobado (dejando constancia de la 1.ª ejecución reprobada y la 2.ª aprobada: eso suma puntos en Calidad de Software).
   - Subir `CASOS_DE_PRUEBA_V2.docx`, `CASOS_DE_PRUEBA_V2.pdf` y la carpeta `evidencias/` mediante PR en `qa/pruebas-v2`.
4. **Día 7 (Mié 16 Dic) — Video y Declaración de IA:**
   - Registrar tu uso de IA y participar en el video demostrando el perfil **Administrador MSP / Moderador** (5:00–6:00) y las **Pruebas de Calidad y Evidencias** (7:00–7:45).

**Criterio de terminado (Tester):** 100% de casos `P-001..P-029` y `PC-001..PC-014` ejecutados y firmados por **María Alquinga**, con evidencias reales en `documentos-v2/04-pruebas-calidad/evidencias/` y cero bugs críticos abiertos.

---

## 6. Checklist Final Pre-Entrega (Miércoles 16 Dic — Antes de Subir el 17 Dic)

- [ ] **Repositorio GitHub:** contiene `codigo-v2/`, `documentos-v2/` (HUs V2, Matriz ISO 25010, Arquitectura y Diseño V2, Herramientas V2, Casos de Prueba V2 + evidencias) y `README.md` para desarrolladores; commits de los 6 integrantes visibles.
- [ ] **Aplicación V2 desplegada:** probada en escritorio, laptop, tableta y celular en ≥2 navegadores, con `/api/health` respondiendo `ok: true`.
- [ ] **Video demostrativo (5 a 10 min):** Parte 1 (todos los perfiles funcionales) + Parte 2 (documentación y organización del ambiente de desarrollo), enlace accesible sin restricciones.
- [ ] **Informe `Proyecto-Version2-MalanaCode.pdf`:** creado en la plantilla oficial de Word por Anthony (PM), con declaración de uso de IA, resumen de aprendizajes, enlace a GitHub, enlace a la app desplegada, enlace al video y referencias (MSP 2017, ISO/IEC 25010:2023).
