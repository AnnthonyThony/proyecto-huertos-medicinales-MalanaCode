# Reporte de Defectos y Seguimiento QA — Kawsapacha (Versión 2)

- **Proyecto:** Kawsapacha — Tierra & Comunidad (Versión 2)
- **Responsable QA (Tester):** **María Alquinga**
- **Rama Git:** `qa/pruebas-v2`
- **Entorno probado:** Producción HTTPS ([https://kawsapacha.ejedigital.io](https://kawsapacha.ejedigital.io)) — despliegue `develop` V2
- **Fecha Ciclo 1:** `16-diciembre-2026`
- **Documento vinculado:** [`CASOS_DE_PRUEBA_V2.md`](./CASOS_DE_PRUEBA_V2.md)

---

## 1. Reglas de Gestión de Defectos (Rol Tester QA)

1. **Separación estricta de roles:** La Tester **NO modifica** código de aplicación (`codigo-v2/src/`, `codigo-v2/public/`, `codigo-v2/prisma/`). Todo hallazgo se documenta aquí y se notifica al responsable correspondiente:
   - **Mateo Yaguari (Backend):** endpoints REST, Prisma/PostgreSQL, validaciones de servidor, Multer/Sharp, reglas de dominio, `AuditLog`.
   - **Lenin Jerez (Frontend):** módulos JS (`public/js/modules/`), integración API en cliente, formularios, mapa interactivo, accesibilidad y consola.
   - **Ángel Barahona (Diseñador UI/UX):** estilos CSS (`public/css/`), doble personalidad (`kp-mode-community` / `kp-mode-msp`), contraste claro/oscuro y responsividad multi-dispositivo.
2. **Escala de severidad:**
   - **Crítica:** caída del sistema, fallo de seguridad/RBAC, pérdida de datos/puntos o excepción bloqueante. *(0 defectos críticos detectados en V2).*
   - **Alta:** funcionalidad V2 incumplida frente al Contrato Compartido V2. *(0 defectos altos detectados en V2).*
   - **Media:** problema responsivo o mensaje de error incompleto que afecta parcialmente la experiencia.
   - **Baja:** detalle menor de texto, estética o duplicación cosmética que no impide completar el flujo.

---

## 2. Tabla de Defectos Encontrados — Ciclo 1 (16-diciembre-2026)

| ID Bug | Caso | Severidad | Responsable (Mateo/Lenin/Ángel) | Descripción + Pasos de Reproducción + Captura | Commit / PR Fix | Estado (`Abierto` / `Corregido` / `Verificado`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `BUG-001` | `P-022` | **Baja** | Lenin / Mateo | **Provincia duplicada en el filtro del Mapa del Ecuador (`Pichincha` y `PICHINCHA`).** Al abrir `#mapa` y desplegar el selector de provincia, aparecen dos opciones distintas por sensibilidad a mayúsculas/minúsculas debido a un huerto histórico V1 guardado como `"PICHINCHA"` y al campo de texto libre en el configurador. Al filtrar por `Pichincha` se muestran 5 huertos y se excluye *Huerto Los Rosales*. **Evidencia:** `evidencias/P-022_mapa_ecuador.png`. | *Pendiente* | **Abierto** |
| `BUG-002` | `PC-013` | **Media** | Ángel / Lenin | **Recorte horizontal del botón `Ingresar →` en barra superior en celular (`390×844`).** Al abrir `https://kawsapacha.ejedigital.io` en viewport móvil `390×844`, la barra superior no colapsa a menú hamburguesa: los enlaces se comprimen en una sola fila (*"Saberes y fuentes"* se parte en 3 líneas) y el botón derecho `Ingresar →` queda parcialmente recortado en el borde derecho. El cuerpo principal sí se apila correctamente. **Evidencia:** `evidencias/PC-013_celular_390.png`. | *Pendiente* | **Abierto** |
| `BUG-003` | `PC-004` / `P-025` | **Baja** | Ángel / Lenin | **Observaciones visuales/ortográficas menores:** (a) en vistas públicas `#mapa`, `#plantas` y `#saberes` aparece un botón duplicado de cambio de tema (`Modo claro / Modo oscuro`) en el header y en la cabecera de la sección; (b) en las tarjetas del tablero 2D la etapa inicial se muestra como `"Preparacion"` sin tilde; (c) en el catálogo de suelo `Arcilloso` aparecen dos registros llamados `Toronjil` (`Melissa officinalis` y `Melissa officinalis L` heredados de pruebas V1). **Evidencias:** `evidencias/P-022_mapa_ecuador.png`, `evidencias/P-025_huerto_cerca_viva.png`, `evidencias/P-011_suelo_arcilloso.png`. | *Pendiente* | **Abierto** |
| `BUG-004` | `PC-004` | **Baja** | Lenin | **Avisos informativos de accesibilidad en DevTools Issues:** se detectaron campos de formulario sin atributo `for`/`id` explícito asociado (30 instancias) y ausencia de atributo `autocomplete` en el formulario de acceso/registro (4 instancias), además de imágenes `loading="lazy"` sin dimensiones explícitas. No produce errores en consola (`0 Uncaught`) ni bloquea el uso. | *Pendiente* | **Abierto** |

---

## 3. Seguimiento de Defectos Históricos Heredados de V1 (Verificación Real en Producción V2)

Los **6 hallazgos críticos/altos detectados en la auditoría de V1** fueron re-ejecutados realmente el **16-diciembre-2026** sobre `https://kawsapacha.ejedigital.io` y todos resultaron **RESUELTOS Y VERIFICADOS**:

| Ref. V1 | Caso V2 | Hallazgo original de V1 | Responsable del fix | Verificación real en Producción V2 (16-dic-2026) | Estado final |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `V1-H01` | `P-006` | No se probó realmente crear comunidad con nombre duplicado ni gestionar comunidad ajena como colaborador. | Mateo / Lenin | Ejecutado en producción: comunidad con nombre duplicado rechazada con HTTP `409` (`"Ya existe un registro duplicado..."`) y colaborador intentando invitar en comunidad ajena rechazado con HTTP `403` (`"Solo el propietario de la comunidad o el administrador pueden enviar invitaciones."`). | **Verificado (Aprobado)** |
| `V1-H02` | `P-010` | No se ejecutaron los pasos del configurador creando un huerto nuevo ni se verificaron `rows × cols`. | Mateo / Lenin | Ejecutado completo en Chrome y API: huerto `Huerto QA Visual Cerca Viva` (`24 m²`, `CERCA_VIVA`, `MARGOSO`, `3×4`) creado con HTTP `201`, estado `PENDIENTE` y cuadrícula `3×4` renderizada (`evidencias/P-010_huerto_pendiente_grid.png`). | **Verificado (Aprobado)** |
| `V1-H03` | `P-011` | No se contrastaron realmente `Arcilloso` vs. `Arenoso` en el configurador contra Tabla 1 MSP 2017. | Mateo / Lenin | Ejecutado en Paso 3 del configurador: `Arcilloso` mostró *Llantén, Matico, Menta, Toronjil* y al cambiar a `Arenoso` actualizó dinámicamente a *Caléndula, Cedrón, Hierbaluisa, Orégano, Romero, Ruda, Sábila* (`evidencias/P-011_suelo_arcilloso.png`, `evidencias/P-011_suelo_arenoso.png`). | **Verificado (Aprobado)** |
| `V1-H04` | `P-015` | Excepción no controlada `selectedPlant is not defined` impedía sembrar y validar colisión HTTP 409. | Lenin (commit `d7def11`) | Verificado en Chrome (`0` errores `Uncaught` al sembrar `A1`) y en API: intento de doble siembra en `A1` rechazado con HTTP `409` (`"Esta casilla ya tiene un cultivo registrado."`). | **Verificado (Aprobado)** |
| `V1-H05` | `P-016` | Validación parcial: no se abrió el modal desde un cultivo activo ni se subió foto en fase óptima (`1.25x`). | Mateo / Lenin | Ejecutado en producción con foto PNG válida en fase `WINAK_KILLA` + labor `SIEMBRA` (`2.5 h`): HTTP `201`, estado `PENDIENTE`, `lunarOptimal = true`, `factor = 1.25`. | **Verificado (Aprobado)** |
| `V1-H06` | `P-018` | Al subir imagen `> 5 MB` mostraba el texto técnico crudo `"Error 413"` en lugar de un mensaje completo en español. | Mateo / Lenin | Verificado en producción con imagen de `5.3 MB`: HTTP `413` devolvió el mensaje completo y accionable `"La fotografía supera el tamaño máximo permitido de 5 MB. Reduce su tamaño o selecciona otra imagen (JPG, PNG o WEBP)."` (sin `"Error 413"` crudo); sin foto devolvió HTTP `400` y PDF renombrado a `.jpg` devolvió HTTP `400`. | **Verificado (Aprobado)** |

---

## 4. Resumen de Estado QA al Cierre de Ciclo 1 (16-diciembre-2026)

- **Defectos Críticos abiertos:** `0`
- **Defectos Altos abiertos:** `0`
- **Defectos Medios abiertos:** `1` (`BUG-002` — recorte menor en barra superior móvil `390×844`)
- **Defectos Bajos abiertos:** `3` (`BUG-001` provincia `Pichincha`/`PICHINCHA` en mapa, `BUG-003` detalles visuales/ortográficos menores, `BUG-004` avisos informativos de accesibilidad DevTools)
- **Hallazgos críticos heredados de V1 cerrados:** `6 / 6` (**100 % verificados y corregidos**)
