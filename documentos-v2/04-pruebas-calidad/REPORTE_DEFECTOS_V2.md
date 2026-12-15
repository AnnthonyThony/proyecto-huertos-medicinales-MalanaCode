# Reporte de Defectos y Seguimiento QA — Kawsapacha (Versión 2)

- **Proyecto:** Kawsapacha — Tierra & Comunidad (Versión 2)
- **Responsable QA (Tester):** **María Alquinga**
- **Rama Git:** `qa/pruebas-v2`
- **Ciclos planificados:** Ciclo 1 (`14-diciembre-2026`) → Corrección por desarrollo → Regresión final (`15-diciembre-2026`)
- **Documento vinculado:** [`CASOS_DE_PRUEBA_V2.md`](./CASOS_DE_PRUEBA_V2.md)

---

## 1. Reglas de Gestión de Defectos (Rol Tester QA)

1. **Separación estricta de roles:** La Tester **NO modifica** código de aplicación (`codigo-v2/src/`, `codigo-v2/public/`, `codigo-v2/prisma/`). Todo hallazgo se documenta aquí y se notifica de inmediato al responsable asignado:
   - **Mateo Yaguari (Backend):** endpoints REST, Prisma/PostgreSQL, validaciones de servidor, Multer/Sharp, reglas de dominio, `AuditLog`.
   - **Lenin Jerez (Frontend):** módulos JS (`public/js/modules/`), integración API en cliente, formularios, mapa interactivo, consola sin `Uncaught`, CSP.
   - **Ángel Barahona (Diseñador UI/UX):** estilos CSS (`public/css/`), doble personalidad (`kp-mode-community` / `kp-mode-msp`), contraste modo claro/oscuro, responsividad multi-dispositivo y assets.
2. **Flujo de estados:**
   - `Abierto`: defecto detectado en Ciclo 1 con caso marcado como `Reprobado` en `CASOS_DE_PRUEBA_V2.md` y captura real adjunta.
   - `Corregido`: el desarrollador subió el `fix:` en su rama / `develop` e indicó el commit o PR de corrección.
   - `Verificado`: María Alquinga re-ejecutó el caso en Ciclo 2 (Regresión), comprobó la solución real, añadió la segunda fila `Aprobado` en `CASOS_DE_PRUEBA_V2.md` y guardó la nueva captura.
3. **Escala de severidad:**
   - **Crítica:** caída del sistema, fallo de seguridad/RBAC, pérdida de datos/puntos, excepción bloqueante (`Uncaught` que impide completar un flujo clave).
   - **Alta:** funcionalidad V2 incumplida frente al Contrato Compartido V2 o validación obligatoria omitida (ej. consentimientos, propuestas MSP, rotación de ciclos).
   - **Media:** mensaje de error poco claro o en formato crudo (ej. `"Error 413"`), inconsistencia visual moderada o desalineación responsiva en un viewport.
   - **Baja:** detalle menor de texto, espaciado o estética que no afecta la operabilidad.

---

## 2. Tabla de Defectos Encontrados — Ciclo 1 y Regresión (14–15 Dic 2026)

> **Nota:** Esta tabla inicia sin defectos inventados antes de la ejecución real sobre la instancia V2 integrada en `develop` / producción. Registre cada hallazgo real a partir de `BUG-001`.

| ID Bug | Caso | Severidad | Responsable (Mateo/Lenin/Ángel) | Descripción + Pasos de Reproducción + Captura | Commit / PR Fix | Estado (`Abierto` / `Corregido` / `Verificado`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `BUG-001` | *[Ej. P-023]* | *[Crítica / Alta / Media / Baja]* | *[Mateo / Lenin / Ángel]* | *[Pendiente de ejecución Ciclo 1 — describir resultado esperado vs. obtenido, pasos 1..N y enlazar `evidencias/BUG-001_...png`]* | *—* | *Pendiente (Plantilla)* |

---

## 3. Seguimiento de Defectos Históricos Heredados de V1 (Verificación Obligatoria)

Estos 6 hallazgos detectados en la auditoría de V1 deben verificarse obligatoriamente durante el Ciclo 1 de V2:

| Ref. V1 | Caso V2 | Hallazgo original de V1 | Responsable esperado | Verificación Ciclo 1 (14-dic-2026) |
| :--- | :--- | :--- | :--- | :--- |
| `V1-H01` | `P-006` | No se probó realmente crear comunidad con nombre duplicado ni gestionar comunidad ajena como colaborador. | Mateo / Lenin | Pendiente de ejecución |
| `V1-H02` | `P-010` | No se ejecutaron los pasos del configurador creando un huerto nuevo ni se verificaron `rows × cols`. | Mateo / Lenin | Pendiente de ejecución |
| `V1-H03` | `P-011` | No se contrastaron realmente `Arcilloso` vs. `Arenoso` en el configurador contra Tabla 1 MSP 2017. | Mateo / Lenin | Pendiente de ejecución |
| `V1-H04` | `P-015` | Excepción no controlada `selectedPlant is not defined` impedía sembrar y validar colisión HTTP 409. | Lenin | Pendiente de ejecución |
| `V1-H05` | `P-016` | Validación parcial: no se abrió el modal desde un cultivo activo ni se subió foto en fase óptima (`1.25x`). | Mateo / Lenin | Pendiente de ejecución |
| `V1-H06` | `P-018` | Al subir imagen `> 5 MB` mostraba el texto técnico crudo `"Error 413"` en lugar de un mensaje completo en español. | Mateo / Lenin | Pendiente de ejecución |

---

## 4. Plantilla de Ficha Detallada para Reportar un Bug al Equipo

Cuando detectes un defecto en Ciclo 1, copia este bloque en el canal del equipo y agrégalo a la tabla de la Sección 2:

```markdown
### [BUG-XXX] Título breve del defecto
- **Caso afectado:** `P-XXX` / `PC-XXX`
- **Severidad:** Crítica | Alta | Media | Baja
- **Asignado a:** Mateo Yaguari (Backend) | Lenin Jerez (Frontend) | Ángel Barahona (Diseño)
- **Entorno:** URL / Navegador / Resolución (ej. Chrome 131, 1366×768)
- **Pasos para reproducir:**
  1. ...
  2. ...
- **Resultado esperado:** ...
- **Resultado obtenido:** ...
- **Evidencia (captura / consola / network):** `evidencias/BUG-XXX_descripcion.png`
- **Estado:** Abierto
```

---

## 5. Convención de Nomenclatura para `evidencias/`

Guardar todas las capturas reales en `documentos-v2/04-pruebas-calidad/evidencias/` siguiendo un formato limpio en minúsculas, sin espacios ni tildes:

- **Casos funcionales (`P-001` a `P-031`):**
  - Ciclo 1: `P-022_mapa_ecuador.png`, `P-030_propuesta_pendiente.png`, `P-031_rotacion_casilla.png`
  - Regresión (Ciclo 2): `P-015_regresion.png`
- **Casos de calidad ISO/IEC 25010 (`PC-001` a `PC-014`):**
  - Multi-dispositivo (`PC-013`): `PC-013_escritorio_1920.png`, `PC-013_laptop_1366.png`, `PC-013_tableta_768.png`, `PC-013_celular_390.png`
  - Multi-navegador (`PC-014`): `PC-014_chrome_edge.png`, `PC-014_firefox_escalabilidad.png`
  - Seguridad / Consolas: `PC-005_consola_sin_errores.png`, `PC-007_cookie_httponly_https.png`
- **Defectos (`BUG-XXX`):**
  - `BUG-001_mensaje_error_413.png`
