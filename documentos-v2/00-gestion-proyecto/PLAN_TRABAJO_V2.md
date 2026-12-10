# Plan de Trabajo — Iteración 2 (Versión 2)
## Proyecto Kawsapacha: Huertos Medicinales Comunitarios

- **Asignatura:** ISWD652 — Calidad de Software (Período 2026B, EPN)
- **Equipo:** **MalanaCode** (*"Estructurando la calidad línea por línea"*)
- **Gestor del Proyecto:** Anthony Minayo
- **Inicio de planificación V2:** Jueves 10 de diciembre de 2026
- **Fecha límite de entrega:** **Jueves 17 de diciembre de 2026**
- **Repositorio oficial:** `https://github.com/AnnthonyThony/proyecto-huertos-medicinales-MalanaCode`
- **Entorno de despliegue:** `https://kawsapacha.ejedigital.io`

---

## 1. Objetivos de la Iteración 2 (Retroalimentación V1 + ISO/IEC 25010:2023)

1. **Cumplimiento estricto de roles y equidad:** Cada integrante ejecuta y firma en GitHub exclusivamente las actividades de su rol oficial (en particular, la **Tester** diseña, ejecuta y evidencia **todos** los casos de prueba, corrigiendo la desalineación observada en V1).
2. **Completitud funcional V2 (MSP 2017):** Incorporar todas las funcionalidades faltantes indicadas en la *Retroalimentación General V1*:
   - Mapa del Ecuador con los huertos registrados.
   - 3 consentimientos obligatorios al registrarse (términos y condiciones, uso de datos personales, reglas del foro).
   - Registro de actividades completas acordes al calendario lunar y saberes ancestrales: preparación, siembra, cuidados de crecimiento, **baño de las plantas**, cosecha, **limpieza**, **secado** y **empaquetado** (+ horas trabajadas).
   - Visualización mejorada del huerto virtual 2D: **tipo de huerto**, **tipo de cerca**, **ciclo de crecimiento muy visible** y mejores elementos visuales/iconografía.
   - Gamificación integral (misiones, retos, actividades, horas trabajadas, puntos, niveles y rankings).
   - Foro con **mecanismo explícito de moderación** (reglas, reportes, revisión, cierre/ocultamiento).
   - Bodega completa: herramientas, **implementos**, semillas y abonos + secado y etiquetas.
   - Enseñanza de saberes ancestrales, usos medicinales y **visualización de fuentes de información**.
3. **Calidad del Producto (ISO/IEC 25010:2023):** Revisar las **9 características y 40 subcaracterísticas**, priorizarlas, documentarlas e implementar/probar las 5 indispensables:
   - **Capacidad de interacción** (operabilidad, protección contra errores con mensajes completos, involucramiento, inclusividad).
   - **Fiabilidad** (cero excepciones no controladas — corregir `selectedPlant is not defined` — y disponibilidad).
   - **Seguridad** (confidencialidad, integridad, autenticidad, consentimientos, RBAC y anti-autovalidación).
   - **Mantenibilidad** (refactorización modular de `src/server.js` y `public/app.js`, comentarios, buenas prácticas de nombrado/indentación, testabilidad).
   - **Flexibilidad** (adaptabilidad real en escritorio, laptop, tableta y celular en cualquier navegador, y escalabilidad).
4. **Cierre de entregables para evaluación externa:** Repositorio estructurado (`codigo-v2/`, `documentos-v2/`, `README.md` para desarrolladores), despliegue estable V2, video de 5–10 minutos e informe `Proyecto-Version2-MalanaCode.pdf`.

---

## 2. Asignación Estricta por Roles y Propiedad de Carpetas/Ramas

| Integrante | Rol Oficial | Rama Git | Carpetas bajo su responsabilidad | Entregables obligatorios |
| :--- | :--- | :--- | :--- | :--- |
| **Anthony Minayo** | **Gestor del Proyecto** | `docs/gestion-pm` | `documentos-v2/00-gestion-proyecto/`, `README.md`, `.github/` | Plan y cronograma, seguimiento diario, revisión/merge de PRs, despliegue V2, coordinación del video (5–10 min), declaración de IA y entrega de `Proyecto-Version2-MalanaCode.pdf`. |
| **Nayia Cóndor** | **Analista** | `docs/analisis-requisitos` | `documentos-v2/01-analisis-requisitos/` | Matriz ISO/IEC 25010:2023 (9 características / 40 subcaracterísticas), Historias de Usuario V2 actualizadas (funcionales + calidad), textos legales (términos, datos personales, reglas foro) y fuentes de información MSP. |
| **Ángel Barahona** | **Diseñador** | `design/arquitectura-ui` | `documentos-v2/02-arquitectura-diseno/`, `codigo-v2/public/css/`, `codigo-v2/public/assets/` | Documento de Arquitectura y Diseño V2 (arquitectura modular + modelo ER V2 + diseño UI), mejoras visuales/iconografía, diseño visual del **ciclo de crecimiento**, **tipos de cerca/huerto** en 2D y **Mapa del Ecuador**, guía de inclusividad/contraste. |
| **Mateo Yaguari** | **Programador Backend** | `feat/backend-v2` | `codigo-v2/src/`, `codigo-v2/prisma/`, `codigo-v2/tests/unit/`, `documentos-v2/03-herramientas-tecnologias/` | Refactorización modular de `src/server.js` (capas `config`, `middlewares`, `routes`, `controllers`, `services`, `domain`), migración Prisma V2 (consentimientos, nuevas actividades + horas, tipos de cerca, `IMPLEMENTOS`, reportes/moderación foro), mensajes de error HTTP claros y pruebas unitarias. |
| **Lenin Jerez** | **Programador Frontend** | `feat/frontend-v2` | `codigo-v2/public/js/`, `codigo-v2/public/index.html`, `codigo-v2/public/app.js`, `documentos-v2/03-herramientas-tecnologias/` | Refactorización modular de `public/app.js`, corrección de `selectedPlant is not defined`, **Mapa del Ecuador**, **3 checkboxes obligatorios en registro**, huerto 2D con ciclo de crecimiento y tipos de cerca, UI de moderación del foro, categoría implementos y vista de **Fuentes de información**; pruebas responsivas. |
| **María Alquinga** | **Tester (QA)** | `qa/pruebas-v2` | `documentos-v2/04-pruebas-calidad/`, `codigo-v2/tests/quality/`, `codigo-v2/tests/e2e/` | Plan y Casos de Prueba V2: re-ejecución íntegra de `P-001` a `P-021` (corrigiendo fallos de V1), nuevos casos funcionales V2 (`P-022+`) y casos de calidad ISO 25010 (`PC-001+`: gamificación, mensajes de error completos, seguridad, fiabilidad, adaptabilidad en 4 dispositivos). |

### Reglas anti-conflicto y disciplina de proceso
1. **Nadie hace commits directos a `main`.** Todo cambio entra vía Pull Request hacia `develop` desde la rama del rol, y luego `develop → main` tras validación de QA y PM.
2. **Commits con cuenta personal:** Cada integrante debe commitear con su propio usuario de GitHub y mensajes claros (`feat:`, `fix:`, `refactor:`, `docs:`, `design:`, `test:`).
3. **Sincronización diaria (10 min):** Reporte breve por el grupo todos los días a las **20:00** con 3 puntos: *qué terminé hoy, qué haré mañana y qué bloqueo tengo* (cumple retroalimentación de *comunicación temprana y oportuna*).
4. **Cero aprobaciones falsas en QA:** Si un caso falla, **María** lo reporta como `Reprobado` con captura a **Mateo/Lenin**, ellos lo corrigen en su rama y María re-ejecuta el caso registrando ambas ejecuciones (eso demuestra garantía de calidad real).

---

## 3. Cronograma Día a Día (10 al 17 de Diciembre de 2026)

| Fecha | Fase | Actividades clave por rol | Hito / Entregable del día |
| :--- | :--- | :--- | :--- |
| **Jue 10 Dic** *(Hoy)* | **Arranque y Estructura** | • **Anthony:** Publicar estructura GitHub V2, ramas por rol y Plan de Trabajo; reunión de arranque con el equipo.<br>• **Nayia:** Revisar matriz base ISO/IEC 25010:2023 y listar nuevas HUs V2.<br>• **Ángel:** Levantar catálogo de mejoras visuales (ciclo de crecimiento, cercas, mapa) y borrador ER V2.<br>• **Mateo & Lenin:** Clonar repo, cambiar a sus ramas, corregir `selectedPlant is not defined` y definir contrato API V2.<br>• **María:** Auditar los 21 casos V1 (`P-001..P-021`) y listar el backlog de nuevos casos V2 + ISO 25010. | Repo estructurado en GitHub y todos en su rama local con tareas asignadas. |
| **Vie 11 Dic** | **Requisitos, Diseño y Migración BD** | • **Nayia:** Entregar Matriz ISO/IEC 25010:2023 finalizada + Textos legales (3 consentimientos + fuentes de información) + HUs V2 en borrador.<br>• **Ángel:** Entregar diseño UI de Mapa del Ecuador, tarjetas de ciclo de crecimiento y tipos de cerca + Modelo ER V2.<br>• **Mateo:** Aplicar migración Prisma V2 (consentimientos, `TaskType` completo, `hoursWorked`, `fenceType`, `IMPLEMENTOS`, reportes foro) + iniciar modularización de `src/`.<br>• **Lenin:** Iniciar modularización de `public/app.js` + implementar 3 checkboxes de registro y vista de fuentes.<br>• **María:** Redactar plantilla completa de Casos de Prueba V2 (funcionales + ISO 25010) lista para ejecutar. | **Checkpoint 1 (20:00):** Migración BD V2 + Matriz ISO 25010 + Diseños UI cerrados. |
| **Sáb 12 Dic** | **Desarrollo Core V2 y Refactorización** | • **Mateo:** Completar endpoints V2 (actividades extendidas + horas, moderación/reportes de foro, mapa `/api/huertos/mapa`, bodega con `IMPLEMENTOS`, mensajes de error HTTP completos) y refactorizar `src/` por capas con comentarios.<br>• **Lenin:** Implementar **Mapa del Ecuador con huertos**, UI de nuevas actividades/horas y UI de moderación del foro; continuar modularización JS.<br>• **Ángel:** Implementar mejoras visuales CSS/iconografía/ciclo de crecimiento y tipos de cerca en `public/css/` y `public/assets/`.<br>• **Nayia:** Cerrar documento definitivo de **Historias de Usuario V2** (con criterios ISO 25010). | **Checkpoint 2 (20:00):** PRs de requisitos, migración y primeros módulos V2 integrados en `develop`. |
| **Dom 13 Dic** | **Integración Visual y Funcional** | • **Lenin + Ángel:** Integrar el **Huerto Virtual 2D mejorado** (tipo de huerto, tipo de cerca, ciclo de crecimiento claro, responsive desktop/tablet/móvil) y sección educativa de saberes ancestrales.<br>• **Mateo:** Finalizar refactorización modular backend + `npm test` y `npm run check` en verde + documentación de herramientas/API.<br>• **Ángel:** Finalizar **Documento de Arquitectura y Diseño V2** (diagrama modular + ER + UI).<br>• **Anthony:** Integrar `develop` y realizar **primer despliegue de pruebas V2** en servidor para QA. | **Code Freeze Funcional (21:00):** V2 desplegada en entorno de pruebas para QA. |
| **Lun 14 Dic** | **Pruebas Integrales V2 (Ciclo 1 QA)** | • **María:** Ejecutar **TODOS** los casos de prueba (`P-001..P-021` + nuevos V2 + `PC-001..PC-014` ISO 25010) en escritorio, laptop, tableta y celular (Chrome/Edge/Firefox). Reportar defectos reales.<br>• **Mateo & Lenin:** Corregir de inmediato cualquier bug detectado por María (especialmente mensajes de error, gamificación, móvil y permisos).<br>• **Nayia & Ángel:** Revisar consistencia entre documentos V2 y aplicación real.<br>• **Anthony:** Consolidar `HERRAMIENTAS_Y_TECNOLOGIAS_V2.md`, `DECLARACION_USO_IA_V2.md` y actualizar `README.md`. | **Checkpoint 3 (20:00):** Reporte de defectos Ciclo 1 de QA y fixes en curso. |
| **Mar 15 Dic** | **Corrección de Bugs y Regresión QA (Ciclo 2)** | • **Mateo & Lenin:** Cerrar últimos fixes y limpieza de comentarios/indentación (`refactor`).<br>• **Anthony:** Mergear `develop → main` y desplegar **Versión 2 definitiva** en `https://kawsapacha.ejedigital.io`.<br>• **María:** Re-ejecutar casos fallados + smoke test completo sobre producción; cerrar documento final de **Casos de Prueba V2** con todas las capturas en `documentos-v2/04-pruebas-calidad/`. | **Producción V2 estable + 100% de Casos de Prueba verificados por la Tester.** |
| **Mié 16 Dic** | **Video Demostrativo e Informe Final** | • **Todo el equipo:** Grabar el **video demostrativo de 5 a 10 minutos** siguiendo `GUION_VIDEO_V2.md` (Parte 1: todos los perfiles funcionales; Parte 2: documentación y ambiente de desarrollo).<br>• **Anthony:** Compilar el informe **`Proyecto-Version2-MalanaCode.pdf`** en la plantilla Word (declaración de IA, aprendizajes, enlaces a GitHub, app desplegada, video y referencias).<br>• **Todo el equipo:** Revisión final cruzada del PDF, enlaces públicos y permisos del video. | **Video publicado + `Proyecto-Version2-MalanaCode.pdf` revisado al 100%.** |
| **Jue 17 Dic** | **Entrega Oficial** | • **Anthony (PM):** Subir `Proyecto-Version2-MalanaCode.pdf` al Aula Virtual antes de la hora límite, verificar que la app desplegada responda `/api/health` y que el repositorio GitHub sea accesible para el equipo evaluador. | **Entrega V2 completada a tiempo.** |

---

## 4. Backlog Priorizado de Brechas Técnicas y de Calidad V2

| ID | Elemento / Brecha V2 | Origen | Responsable(s) | Criterio de Terminado (DoD) |
| :--- | :--- | :--- | :--- | :--- |
| **V2-01** | Corregir bug `selectedPlant is not defined` (P-015) | Fallo V1 / Fiabilidad | Lenin | Sembrar en casilla libre y bloquear casilla ocupada (HTTP 409) sin excepciones en consola. |
| **V2-02** | **Mapa del Ecuador con los huertos** | Retroalimentación V1 | Lenin + Mateo + Ángel | Vista pública/interna con mapa interactivo del Ecuador mostrando pines por coordenadas reales (`latitude`/`longitude`), popup con ficha del huerto y filtro por provincia/estado. |
| **V2-03** | **3 consentimientos obligatorios en registro** | Retroalimentación V1 / Seguridad | Mateo + Lenin + Nayia | 3 checkboxes obligatorios en registro (Términos, Datos personales, Reglas del foro) con lectura modal, validación en backend y timestamps guardados en `User`. |
| **V2-04** | **Actividades completas + calendario lunar + horas** | Retroalimentación V1 | Mateo + Lenin + Nayia | `TaskType` incluye `PREPARACION`, `SIEMBRA`, `RIEGO`, `CUIDADO`, `BANO_PLANTAS`, `COSECHA`, `LIMPIEZA`, `SECADO`, `EMPAQUETADO` + campo `hoursWorked` y reglas lunares/ancestrales. |
| **V2-05** | **Huerto 2D: tipo de huerto, tipo de cerca y ciclo de crecimiento** | Retroalimentación V1 y Equipo | Ángel + Lenin + Mateo | `Garden.fence` soporta tipos de cerca (ej. Cerca viva, Madera, Malla, Piedra, Sin cerca); el tablero 2D muestra visualmente tipo de huerto, cerramiento y un **indicador claro del ciclo de crecimiento** (ilustración + etapa + barra/progreso). |
| **V2-06** | **Bodega con categoría `IMPLEMENTOS`** | Retroalimentación V1 | Mateo + Lenin | `INVENTORY_CATEGORIES` incluye Herramientas, Implementos, Semillas y Abonos + control de stock y secado/etiqueta 100g. |
| **V2-07** | **Foro con mecanismo de moderación** | Retroalimentación V1 | Mateo + Lenin | Reglas visibles del foro, botón de **Reportar** publicación/comentario, bandeja de moderación para Administrador (aprobar/ocultar/cerrar/fijar/eliminar) con registro en `AuditLog`. |
| **V2-08** | **Fuentes de información y saberes ancestrales** | Retroalimentación V1 | Nayia + Lenin + Ángel | Sección dedicada y accesible públicamente con fuentes oficiales (MSP 2017, MAIS-FCI, ISO/IEC 25010:2023, atribución botánica) y guía educativa de saberes ancestrales y usos medicinales. |
| **V2-09** | **Mensajes de error completos y comprensibles** | ISO 25010 (Interacción) | Mateo + Lenin | Cero errores crudos (`Error 413`, `500`); cada validación y error HTTP devuelve mensaje específico en español y conserva los datos del formulario. |
| **V2-10** | **Refactorización modular (Backend y Frontend)** | ISO 25010 (Mantenibilidad) | Mateo + Lenin | `src/server.js` separado en `config/`, `middlewares/`, `routes/`, `controllers/`, `services/`, `domain/`; `public/app.js` dividido en `public/js/modules/`; comentarios claros y formato uniforme. |
| **V2-11** | **Pruebas completas V1 + V2 + ISO 25010** | Garantía de Calidad | María | Todos los casos ejecutados por María con capturas reales, incluyendo gamificación, mensajes de error y verificación en escritorio, laptop, tableta y celular. |

---

## 5. Mensajes Listos para Enviar por Rol (WhatsApp del Equipo)

> Puedes copiar y enviar estos bloques directamente a cada integrante hoy 10 de diciembre:

### Para Nayia Cóndor (Analista)
> Hola Nayia, ya dejamos estructurado el repositorio de Versión 2. Tu rama es `docs/analisis-requisitos` y tu carpeta es `documentos-v2/01-analisis-requisitos/` (ahí ya tienes la `Plantilla.Historias de Usuario.docx` y una base de `MATRIZ_ISO_25010_2023.md`). Para esta iteración te toca: (1) completar y priorizar la matriz de las 9 características y 40 subcaracterísticas ISO/IEC 25010:2023, (2) actualizar las HUs V1 y redactar las nuevas HUs V2 (mapa del Ecuador, 3 consentimientos en registro, actividades de baño/limpieza/secado/empaquetado, foro moderado, bodega con implementos, fuentes de información y criterios de calidad), y (3) redactar los textos de términos, datos personales, reglas del foro y fuentes MSP. Meta de borrador: **viernes 11 de dic (20:00)** para que Mateo y Lenin puedan integrar los textos exactos.

### Para Ángel Barahona (Diseñador)
> Hola Ángel, ya dejamos lista tu rama `design/arquitectura-ui` y tu carpeta `documentos-v2/02-arquitectura-diseno/`. La profesora pidió específicamente mejorar: (1) elementos visuales (imágenes e iconografía), (2) visibilidad del **ciclo de crecimiento de las plantas** en el huerto 2D, (3) reflejar visualmente el **tipo de huerto** y **tipo de cerca**, y (4) diseñar la vista del **Mapa del Ecuador**. Además hay que subir al repo el **Documento de Arquitectura y Diseño V2** actualizado (arquitectura modular + modelo ER V2 + guía responsive/inclusividad). Tus ajustes de estilos/activos van en `codigo-v2/public/css/` y `codigo-v2/public/assets/`. Meta de diseños base y ER: **viernes 11 de dic**, documento completo: **domingo 13 de dic**.

### Para Mateo Yaguari (Programador Backend)
> Hola Mateo, ya quedó creada la estructura modular en `codigo-v2/src/` (`config`, `middlewares`, `routes`, `controllers`, `services`, `domain`) y tu rama `feat/backend-v2`. Tus tareas V2 son: (1) refactorizar `src/server.js` en esas capas con comentarios y buenas prácticas (ISO 25010 Mantenibilidad), (2) migración Prisma V2: guardar los 3 consentimientos de registro en `User`, ampliar `TaskType` con `BANO_PLANTAS`, `LIMPIEZA`, `SECADO`, `EMPAQUETADO` + `hoursWorked`, añadir `IMPLEMENTOS` en bodega, tipos de cerca en `Garden`, endpoint de mapa de huertos y reportes/moderación en foro, (3) estandarizar mensajes de error HTTP completos (nada de `Error 413` crudo), y (4) mantener `npm test` en verde + aportar a `documentos-v2/03-herramientas-tecnologias/`. Meta de migración y contrato API: **viernes 11 de dic**; cierre funcional: **domingo 13 de dic**.

### Para Lenin Jerez (Programador Frontend)
> Hola Lenin, en esta iteración vas 100% en tu rol de Programador Frontend en la rama `feat/frontend-v2` (María asume todo el testing). Tus tareas en `codigo-v2/public/` son: (1) corregir primero el bug `selectedPlant is not defined` (P-015), (2) refactorizar `public/app.js` dividiéndolo en módulos dentro de `public/js/modules/` con comentarios y buenas prácticas, (3) implementar en interfaz: **Mapa del Ecuador con huertos**, los **3 checkboxes obligatorios al registrarse** con sus modales, visualización mejorada del **ciclo de crecimiento y tipos de cerca** en el 2D (junto con Ángel), nuevas actividades + horas trabajadas, UI de **moderación del foro**, categoría **implementos** en bodega y vista de **Fuentes de información**, y (4) aportar al listado de herramientas en `documentos-v2/03-herramientas-tecnologias/`. Meta de cierre funcional para QA: **domingo 13 de dic**.

### Para María Alquinga (Tester)
> Hola María, para esta iteración la profesora recalcó el **estricto apego a los roles**, así que tú lideras 100% la Garantía de Calidad en la rama `qa/pruebas-v2` y la carpeta `documentos-v2/04-pruebas-calidad/` (ahí ya tienes la `Plantilla.Casos de Prueba.docx` y la carpeta `evidencias/`). Tus tareas son: (1) entre hoy y el **sábado 12** preparar la matriz completa de casos V2: re-ejecución de `P-001` a `P-021` (corrigiendo los que quedaron incompletos o reprobados en V1), nuevos casos funcionales V2 y casos de calidad ISO/IEC 25010:2023 (gamificación, mensajes de error completos, seguridad, fiabilidad y pruebas en escritorio, laptop, tableta y celular), (2) ejecutar **todos** los casos el **lunes 14** con capturas reales y reportar cualquier fallo a Mateo/Lenin sin aprobar casos incompletos, y (3) re-ejecutar regresión el **martes 15** y cerrar el documento con tu firma de Tester.
