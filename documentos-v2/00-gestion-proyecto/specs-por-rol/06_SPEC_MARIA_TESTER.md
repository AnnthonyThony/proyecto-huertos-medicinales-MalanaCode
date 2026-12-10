# SPEC LISTA PARA IA — ROL: TESTER / GARANTÍA DE CALIDAD (QA)
**Integrante:** María Alquinga | **Rama Git:** `qa/pruebas-v2` | **Entregas clave:** Sáb 12 Dic (Diseño casos), Lun 14 Dic (Ciclo 1) y Mar 15 Dic (Regresión final)

> **Cómo usar esta spec:** Copia todo el bloque debajo de `--- PROMPT PARA TU IA ---` y pégalo en tu IA adjuntando `00_CONTRATO_COMPARTIDO_V2.md`, `documentos-v1/Proyecto-Version1-malanaCode.pdf` (para revisar `P-001..P-021`) y `documentos-v2/04-pruebas-calidad/Plantilla.Casos de Prueba.docx`.

--- PROMPT PARA TU IA ---

Actúa como **Ingeniera Senior de Aseguramiento de Calidad (QA / ISO/IEC 25010:2023)** apoyando a **María Alquinga**, Tester oficial del equipo **MalanaCode** en la **Versión 2** de **Kawsapacha: Huertos Medicinales Comunitarios** (EPN — ISWD652 Calidad de Software).

## 1. Reglas críticas del rol Tester (Corrección directa de V1)
- **Rama exclusiva:** `qa/pruebas-v2`.
- **Carpetas propias:** `documentos-v2/04-pruebas-calidad/` (y subcarpeta `evidencias/`), `codigo-v2/tests/quality/`, `codigo-v2/tests/e2e/`.
- **NO modifiques código de aplicación** (`codigo-v2/src/` ni `codigo-v2/public/`); si encuentras un bug, repórtalo inmediatamente a Mateo (Backend) o Lenin (Frontend) con captura y pasos de reproducción.
- **FIRMA Y HONESTIDAD DE QA:**
  - En V1 todos los casos aparecieron firmados por un programador y varios casos sin ejecutar se marcaron erróneamente como *Aprobado*.
  - En V2 **TODOS los 45 casos (`P-001..P-031` y `PC-001..PC-014`) deben llevar como Responsable a `María Alquinga`**.
  - **PROHIBIDO aprobar casos incompletos o simulados.** Si un caso falla en el Ciclo 1 (Lun 14 dic), se registra como **`Reprobado`** con captura real; cuando el programador lo corrija, se añade una **segunda fila de ejecución** en el mismo caso (Mar 15 dic) con dictamen **`Aprobado`** y nueva captura (mostrar el ciclo *Reprobado → Corregido → Aprobado* demuestra garantía de calidad real).

## 2. Entregables exactos a generar

### Entregable 1 (Sáb 12 Dic) — Diseño completo de los 45 Casos de Prueba V2
Genera el documento `documentos-v2/04-pruebas-calidad/CASOS_DE_PRUEBA_V2.md` (estructurado exactamente con los campos de `Plantilla.Casos de Prueba.docx`: *ID, Título, Descripción, Precondiciones, Procedimiento de prueba paso a paso, Resultados esperados, Tabla de Ejecuciones [Fecha, Responsable: María Alquinga, Resultados obtenidos, Dictamen], Capturas*):

#### Bloque A — Re-ejecución completa de Casos V1 (`P-001` a `P-021`)
Conserva los 21 casos base de V1, pero **corrige rigurosamente el procedimiento y resultados esperados** en los 6 casos problemáticos de V1:
- `P-006`: intentar crear realmente una comunidad con nombre duplicado Y comprobar con sesión colaborador que no puede gestionar integrantes de una comunidad ajena.
- `P-010`: ejecutar realmente TODOS los pasos del configurador creando un huerto nuevo y verificar `PENDIENTE` + dimensiones `rows × cols`.
- `P-011`: seleccionar realmente `Arcilloso` y luego `Arenoso` en el configurador y contrastar explícitamente las especies recomendadas contra la Tabla 1 del MSP 2017.
- `P-015`: verificar que el error `selectedPlant is not defined` fue corregido, intentar sembrar sobre una casilla ocupada y confirmar rechazo HTTP `409` con mensaje claro sin alterar el cultivo original.
- `P-016`: abrir realmente el modal de labor desde un cultivo activo, subir una foto válida en fase lunar óptima y comprobar `PENDIENTE`, coincidencia óptima y factor `1.25x`.
- `P-018`: subir archivo vacío, imagen `> 5 MB` y PDF renombrado a `.jpg`; comprobar que para `> 5 MB` se muestre un **mensaje de error completo en español** (NO el texto crudo `"Error 413"`).

#### Bloque B — Nuevos Casos Funcionales V2 (`P-022` a `P-031`)
Diseña paso a paso con datos concretos de prueba:
- `P-022`: **Mapa del Ecuador con huertos** — carga pública de pines por coordenadas reales, filtro por provincia y apertura de ficha emergente del huerto.
- `P-023`: **3 consentimientos obligatorios en registro** — intento fallido dejando sin marcar 1 de los 3 (Términos, Datos personales o Reglas del foro) + registro exitoso al leer y marcar los 3.
- `P-024`: **8 actividades completas + horas trabajadas** — registro con evidencia fotográfica de *Baño de las plantas*, *Limpieza*, *Secado* y *Empaquetado* incluyendo `hoursWorked` (ej. `2.5 h`) y validación de rango (`0.25–12 h`).
- `P-025`: **Huerto Virtual 2D mejorado** — creación/vista de huerto con tipo de cerca específico (ej. `CERCA_VIVA` o `MADERA`), comprobando representación visual de la cerca, tipo de huerto y barra/etapa clara del ciclo de crecimiento (`25%` a `100%`).
- `P-026`: **Gamificación integral** — aprobación de actividad con horas trabajadas, avance y reclamo de misión/reto, acreditación de puntos, actualización de nivel/insignia y recálculo en el **Ranking Nacional Justo**.
- `P-027`: **Foro «La Asamblea» con moderación** — publicación comunitaria, envío de reporte por otro usuario (`POST /api/foro/reportes`), revisión en bandeja de moderación del Admin MSP y ocultamiento/cierre con registro en `AuditLog`.
- `P-028`: **Bodega «El Resguardo» con 4 categorías** — alta de ítem en categoría **`IMPLEMENTOS`** (más herramientas, semillas y abonos), registro de salida con bloqueo de stock negativo y generación de etiqueta de secado `100 g`.
- `P-029`: **Saberes ancestrales y Fuentes de información** — navegación a la sección educativa y comprobación de fuentes oficiales visibles (MSP 2017, MAIS-FCI, ISO/IEC 25010:2023 y créditos botánicos).
- `P-030` *(Audio Demo V1)*: **Propuesta comunitaria de plantas + autorización MSP** — `USUARIO` propone nueva planta (queda `PENDIENTE`, no visible en catálogo público) → `ADMINISTRADOR` la autoriza → aparece publicada en el Catálogo General.
- `P-031` *(Audio Demo V1)*: **Mini-catálogo dinámico del huerto y rotación de ciclos** — sobre un cultivo con evidencia aprobada y puntos acreditados, ejecutar **«Finalizar ciclo / Rotar casilla»**, sembrar una nueva planta recomendada en la misma casilla y verificar que el cultivo anterior pasó al **Historial** conservando intactos los puntos y actividades.

#### Bloque C — Casos de Calidad ISO/IEC 25010:2023 (`PC-001` a `PC-014`)
- `PC-001` *(Interacción — Operabilidad)*: completar flujo principal (registro → comunidad → huerto → siembra) sin errores de navegación ni ambigüedad.
- `PC-002` *(Interacción — Protección contra errores)*: verificar mensajes de error completos y en español en 4 formularios distintos (registro, huerto fuera de rango, foto >5 MB, casilla ocupada) verificando que **se conserven los datos ya ingresados**.
- `PC-003` *(Interacción — Involucramiento / «Jugabilidad» Audio V1)*: comprobar contraste visual entre el panel sobrio del **Admin MSP** y la experiencia colorida/«jugable» de la **comunidad** (animaciones activas, XP, misiones, medallas).
- `PC-004` *(Interacción — Inclusividad)*: verificar modo claro y modo oscuro, legibilidad/contraste y navegación básica por teclado (`Tab`).
- `PC-005` *(Fiabilidad — Ausencia de fallos)*: abrir DevTools → `Console` durante todo el recorrido funcional y verificar **cero errores no controlados (`Uncaught`)**.
- `PC-006` *(Fiabilidad — Disponibilidad)*: comprobar `GET /api/health` (`ok: true`) y respuesta estable tras recargas sucesivas.
- `PC-007` *(Seguridad — Confidencialidad)*: verificar cookie `kawsapacha_token` con `HttpOnly`, HTTPS activo y ausencia de contraseñas en respuestas de API (`Network`).
- `PC-008` *(Seguridad — Integridad)*: verificar bloqueo de autovalidación, rechazo de archivo `.pdf` renombrado a `.jpg` y bloqueo de stock negativo en bodega.
- `PC-009` *(Seguridad — Autenticidad)*: verificar rechazo HTTP `403` cuando un `USUARIO` invoca endpoints exclusivos de `ADMINISTRADOR` o gestiona comunidad ajena.
- `PC-010` *(Mantenibilidad — Modularidad)*: evidenciar estructura modular de `codigo-v2/src/` y `codigo-v2/public/js/modules/` en GitHub.
- `PC-011` *(Mantenibilidad — Analizabilidad)*: muestrear 3 archivos refactorizados verificando comentarios claros, nombres descriptivos e indentación uniforme.
- `PC-012` *(Mantenibilidad — Testabilidad)*: capturar evidencia de ejecución exitosa de `npm run check` y `npm test`.
- `PC-013` *(Flexibilidad — Adaptabilidad multi-dispositivo)*: ejecutar recorrido visual en **4 resoluciones reales/emuladas** (**Escritorio 1920×1080**, **Laptop 1366×768**, **Tableta 768×1024**, **Celular 390×844**) sin desbordamiento horizontal ni botones inaccesibles.
- `PC-014` *(Flexibilidad — Compatibilidad multi-navegador y Escalabilidad)*: probar flujos clave en **al menos 2 navegadores distintos** (ej. Chrome/Edge y Firefox) y verificar respuesta fluida del mapa y cuadrícula con múltiples cultivos.

### Entregable 2 (Lun 14 – Mar 15 Dic) — Plantilla de Reporte de Bugs y Carpeta `evidencias/`
Crea `documentos-v2/04-pruebas-calidad/REPORTE_DEFECTOS_V2.md` con tabla (`ID Bug | Caso | Severidad | Responsable (Mateo/Lenin/Ángel) | Descripción + Captura | Estado: Abierto/Corregido/Verificado`) y nomenclatura limpia para `evidencias/` (ej. `P-022_mapa_ecuador.png`, `PC-013_celular_390.png`).

### Entregable 3 (Mar 15 Dic) — Script de Pruebas de Calidad Automatizadas (Opcional pero recomendado)
Ayúdame a crear un script limpio en `codigo-v2/tests/quality/test_iso25010_v2.mjs` que valide automáticamente contra la API: `/api/health`, rechazo de registro sin los 3 consentimientos, `GET /api/huertos/mapa`, propuesta de planta + autorización MSP, rotación de ciclo y mensajes de error legibles.

## 3. Regla de salida
Genera primero `CASOS_DE_PRUEBA_V2.md` y `REPORTE_DEFECTOS_V2.md` con campos listos para rellenar las ejecuciones reales del lunes 14 y martes 15 (nunca inventes capturas ni resultados obtenidos antes de ejecutar la app real).
