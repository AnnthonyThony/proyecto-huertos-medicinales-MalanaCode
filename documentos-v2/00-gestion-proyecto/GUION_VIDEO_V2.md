# Guión del Video Demostrativo — Versión 2 (5 a 10 minutos)

- **Duración objetivo:** **7 a 9 minutos** *(estrictamente dentro del rango obligatorio de **5 a 10 minutos**)*.
- **Responsable de coordinación y edición:** Anthony Minayo (*Gestor del Proyecto*).
- **Requisito oficial:**
  - **Parte 1:** demostración funcional del producto para **todos los perfiles de usuario**, evidenciando las correcciones de la retroalimentación escrita y del audio de la Demo V1.
  - **Parte 2:** recorrido por la **documentación elaborada** (`documentos-v2/`) y la **organización del ambiente de desarrollo** (`codigo-v2/`, GitHub y Docker).

---

## Estructura con Participación Equitativa de los 6 Integrantes

### Introducción (0:00 – 0:40) — Anthony Minayo (*Gestor del Proyecto*)
- Presentación del equipo **MalanaCode**, nombre del software (**Kawsapacha — Tierra & Comunidad**) y propósito en el marco de los *Lineamientos MSP 2017*.
- Resumen rápido de la evolución V1 → V2 (doble personalidad visual, mapa del Ecuador, 3 consentimientos, propuestas de plantas MSP, rotación de ciclos, 8 labores + horas, moderación del foro, `IMPLEMENTOS` e ISO/IEC 25010:2023) y mención de la URL pública desplegada (`https://kawsapacha.ejedigital.io`).

---

### PARTE 1: Demostración Funcional por Todos los Perfiles (0:40 – 6:15)

1. **Perfil Visitante Público (0:40 – 1:40) — Ángel Barahona (*Diseñador*)**
   - Recorrido por la portada, mejoras visuales/iconografía, cambio **modo claro / modo oscuro** y demostración rápida en vista **móvil / tableta / escritorio** (`1920`, `768`, `390`).
   - **Mapa interactivo del Ecuador (`#mapa`):** filtros por provincia y tipo de suelo, clic en un pin activo y visualización de la ficha emergente.
   - **Catálogo Botánico MSP (`#plantas`)** y vista **Saberes Ancestrales y Fuentes Oficiales (`#saberes`)** (advertencia clínica permanente, clasificación cálidas/frías, calendario lunar, bibliografía IEEE y créditos Wikimedia).

2. **Registro con 3 Consentimientos y Perfil Usuario / Propietario (1:40 – 3:35) — Lenin Jerez (*Programador Frontend*)**
   - **Registro (`HU-009`):** intentar enviar sin marcar un consentimiento (mostrar mensaje claro conservando los datos), abrir **«Leer documento»** (Términos, Privacidad LOPDP, Reglas del Foro sin perder lo escrito) y completar el registro exitoso.
   - **Estilo comunitario «jugable» (`body.kp-mode-community`):** crear/abrir comunidad, permisos granulares e invitación; configurar un huerto eligiendo **tipo de huerto** y uno de los **5 tipos de cerca V2** (`CERCA_VIVA`, `MADERA`, `MALLA`, `PIEDRA`, `NINGUNA`).
   - **Huerto Virtual 2D (`HU-011` + `HU-018`):** mostrar el borde visual de la cerca, el **ciclo de crecimiento visible (`25%–100%`)** en cada parcela, siembra sin errores (`P-015` corregido), cambio entre las 3 pestañas (**Tablero 2D**, **Mis Plantas Activas del Huerto** y **Historial de Ciclos**) y ejecución de **«Finalizar ciclo / Rotar casilla»** sembrando una planta recomendada sin perder historial ni puntos.

3. **Perfil Colaborador Agrícola: Actividades, Propuestas, Gamificación, Foro y Bodega (3:35 – 5:05) — Mateo Yaguari (*Programador Backend*)**
   - **Actividades (`HU-010`):** abrir registro de labor mostrando las **9 opciones** (8 labores MSP + riego: incluyendo *Baño de las plantas*, *Limpieza*, *Secado* y *Empaquetado*), campo **Horas trabajadas (`0.25–12 h`)**, validación clara ante archivo inválido/`> 5 MB` (sin `"Error 413"` crudo) y envío con fotografía real.
   - **Propuesta comunitaria de planta (`HU-017`):** desde el Catálogo, pulsar **«Proponer nueva planta al MSP»** y confirmar que queda `PENDIENTE` (no visible aún en el catálogo público).
   - **Gamificación (`HU-012`) y Ranking Justo:** barra de progreso XP, misiones/retos comunitarios, reclamo con animación y Ranking Nacional Justo.
   - **Bodega «El Resguardo» (`HU-014`):** registro de ítem en categoría **`IMPLEMENTOS`** y etiqueta de secado **100 g**.
   - **Foro «La Asamblea» (`HU-013`):** banner de reglas de participación y envío de un **reporte ciudadano** sobre una publicación o comentario.

4. **Perfil Administrador MSP / Moderador (5:05 – 6:15) — María Alquinga (*Tester*)**
   - Mostrar el cambio automático a la **estética formal sobria (`body.kp-mode-msp`)** al ingresar al panel de Administración.
   - **Autorización de propuestas de plantas (`HU-017`):** aprobar la planta propuesta por la comunidad y comprobar que aparece publicada en el Catálogo General.
   - **Moderación del foro (`HU-013`):** atender el reporte en la bandeja administrativa (ocultar/cerrar hilo con nota de moderación).
   - **Validación MSP de huertos y evidencias:** aprobar huerto/evidencia (mencionando bloqueo anti-autovalidación) y mostrar el registro inmutable en **`AuditLog`**.

---

### PARTE 2: Documentación Elaborada y Ambiente de Desarrollo (6:15 – 8:45)

5. **Requisitos ISO/IEC 25010:2023 y Arquitectura/Diseño (6:15 – 7:10) — Nayia Cóndor (*Analista*)**
   - Mostrar en GitHub `documentos-v2/01-analisis-requisitos/`: **Matriz ISO/IEC 25010:2023** (9 características / 40 subcaracterísticas con las 5 indispensables), textos legales V2 e **Historias de Usuario `HU-001` a `HU-018`** (PDF/Word).
   - Mostrar `documentos-v2/02-arquitectura-diseno/ARQUITECTURA_Y_DISENO_V2.pdf` (arquitectura de 3 capas, modelo ER V2 y diseño de doble personalidad).

6. **Pruebas de Calidad y Evidencias QA (7:10 – 7:55) — María Alquinga (*Tester*)**
   - Mostrar `documentos-v2/04-pruebas-calidad/` con los **45 casos de prueba** (`P-001..P-031`, `PC-001..PC-014`) firmados por María Alquinga, el reporte de defectos (ciclo *Reprobado → Corregido → Aprobado*), capturas reales en `evidencias/` (incluyendo los 4 dispositivos) y la ejecución de `npm test` + `test_iso25010_v2.mjs`.

7. **Organización del Repositorio y Ambiente de Desarrollo (7:55 – 8:45) — Anthony Minayo (*Gestor del Proyecto*)**
   - Recorrido rápido por GitHub: separación `codigo-v1/` vs `codigo-v2/`, `documentos-v1/` vs `documentos-v2/`, `README.md` para desarrolladores, ramas por rol y commits de los 6 integrantes.
   - Mostrar la modularización del ambiente de desarrollo (`codigo-v2/src/{config,middlewares,routes,controllers,services}` y `codigo-v2/public/js/modules/`), migraciones Prisma y `Dockerfile` / `docker-compose.yml` en producción.

---

## Checklist de Control de Calidad antes de Publicar el Video
- [ ] Duración final verificada: **entre 5:00 y 10:00** (ideal 7:30–8:45).
- [ ] Participan los **6 integrantes** con audio claro y sin ruido de fondo excesivo.
- [ ] Se muestran **todos los perfiles**: Visitante, Usuario/Propietario, Colaborador y Administrador MSP/Moderador.
- [ ] No aparece ninguna contraseña real de producción ni archivo `.env` en pantalla.
- [ ] Enlace configurado como **público o «cualquier persona con el enlace puede ver»** (YouTube no listado / OneDrive / Google Drive verificado en ventana de incógnito) antes de pegarlo en `Proyecto-Version2-MalanaCode.pdf`.
