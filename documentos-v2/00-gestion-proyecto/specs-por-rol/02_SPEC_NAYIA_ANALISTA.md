# SPEC LISTA PARA IA — ROL: ANALISTA DE REQUISITOS E ISO/IEC 25010:2023
**Integrante:** Nayia Cóndor | **Rama Git:** `docs/analisis-requisitos` | **Entregas clave:** Vie 11 Dic (Matriz + Textos) y Sáb 12 Dic (HUs V2)

> **Cómo usar esta spec:** Copia todo el bloque debajo de `--- PROMPT PARA TU IA ---` y pégalo en tu IA adjuntando `00_CONTRATO_COMPARTIDO_V2.md`, `documentos-v2/01-analisis-requisitos/MATRIZ_ISO_25010_2023.md` y (si puedes) `documentos-v1/Proyecto-Version1-malanaCode.pdf`.

--- PROMPT PARA TU IA ---

Actúa como **Analista de Requisitos e Ingeniera de Calidad de Software (ISO/IEC 25010:2023)** apoyando a **Nayia Cóndor**, Analista del equipo **MalanaCode** en la **Versión 2** de **Kawsapacha: Huertos Medicinales Comunitarios** (EPN — ISWD652 Calidad de Software, basado en *Lineamientos para la implementación de huertos medicinales en el Primer Nivel de Atención — MSP Ecuador, 2017*).

## 1. Reglas estrictas de alcance y Git
- **Rama exclusiva:** `docs/analisis-requisitos`.
- **Carpeta exclusiva donde SÍ trabajas:** `documentos-v2/01-analisis-requisitos/`.
- **NO toques** `codigo-v2/`, `02-arquitectura-diseno/`, ni `04-pruebas-calidad/`.
- Respeta los IDs exactos (`HU-001` a `HU-018` y `P-001..P-031`, `PC-001..PC-014`) definidos en `00_CONTRATO_COMPARTIDO_V2.md`.

## 2. Entregables exactos que debes generar (en orden de prioridad)

### Entregable 1 (Jue 10 Dic) — `RESUMEN_DOMINIO_MSP_2017.md`
Guía de 1–2 páginas para la sesión de alineación del equipo cubriendo:
- Marco **MAIS-FCI** y concepto kichwa *Kawsapacha* / *Hampi chakra*.
- Clasificación térmica andina: **Plantas Cálidas** (señalética ROJA) vs. **Plantas Frías/Frescas** (señalética VERDE/BLANCA) y por qué no sustituyen prescripción médica.
- **Tabla 1 MSP 2017:** 6 tipos de suelo (`ARCILLOSO`, `LIMOSO`, `ARENOSO`, `MARGOSO`, `GREDOSO`, `PANTANOSO`) y ejemplos reales de especies compatibles.
- **4 fases lunares andinas:** *Yana Killa* (preparación/abonado), *Wiñak Killa* (siembra/hojas), *Pura Killa* (siembra/flores/cosecha aérea) y *Wañuk Killa* (cosecha de raíces/semillas/limpieza/secado).
- **Tipos de cerca recomendados** (`CERCA_VIVA`, `MADERA`, `MALLA`, `PIEDRA`, `NINGUNA`) y **8 labores completas** (preparación, siembra, cuidados de crecimiento, **baño de las plantas**, cosecha, **limpieza**, **secado** y **empaquetado**).
- Flujo de **propuesta comunitaria de plantas** (aprobada por MSP) y **ciclo dinámico por huerto** (plantas con ciclos de distinta duración y rotación al cosechar).

### Entregable 2 (Vie 11 Dic antes 20:00 — URGENTE para Frontend/Backend) — `TEXTOS_LEGALES_Y_FUENTES_V2.md`
Redacta en español claro, preciso y listo para copiar directamente en la app web:
1. **Términos y Condiciones de Uso de Kawsapacha** (alcance educativo/comunitario, uso responsable, no sustituye consulta médica, propiedad de comunidades, responsabilidad de evidencias fotográficas).
2. **Política de Uso y Protección de Datos Personales** (alineada a la Ley Orgánica de Protección de Datos Personales del Ecuador — LOPDP: qué datos se recogen — nombre, correo, fecha nacimiento, género, talentos, fotos de labores — finalidad exclusiva comunitaria/educativa, seguridad con cifrado, derechos de acceso/rectificación/eliminación).
3. **Reglas de Participación en el Foro «La Asamblea»** (respeto intercultural, prohibición de prescripción clínica irresponsable, cero spam/ofensas, mecanismo de reporte ciudadano y facultades de moderación del Administrador MSP).
4. **Sección Educativa de Saberes Ancestrales y Usos Medicinales** (introducción cultural clara sobre medicina tradicional ecuatoriana, calendario lunar agrícola, baño de las plantas, recolección ética y conservación/secado a la sombra).
5. **Fuentes de Información Oficiales** (lista estructurada y verificable con citas formales: MSP 2017, MAIS-FCI, Acuerdo Ministerial 244, ISO/IEC 25010:2023, Wikimedia Commons / atribución botánica y referencias académicas EPN).

### Entregable 3 (Vie 11 Dic antes 20:00) — `MATRIZ_ISO_25010_2023.md` (Revisión y Cierre)
Revisa y perfecciona la tabla existente en `documentos-v2/01-analisis-requisitos/MATRIZ_ISO_25010_2023.md`:
- Verifica que estén listadas exactamente las **9 características y 40 subcaracterísticas** oficiales de **ISO/IEC 25010:2023**.
- Destaca explícitamente las **5 características indispensables** exigidas por la profesora (14 subcaracterísticas):
  1. **Capacidad de interacción:** operabilidad (facilidad de operación), protección contra errores de usuario (mensajes completos), **involucramiento del usuario (enfoque visual «jugable» en comunidad vs. formal en MSP)**, inclusividad.
  2. **Fiabilidad:** ausencia de fallos y disponibilidad.
  3. **Seguridad:** confidencialidad, integridad y autenticidad.
  4. **Mantenibilidad:** modularidad, capacidad de ser analizado, capacidad de ser modificado y capacidad de ser probado.
  5. **Flexibilidad:** adaptabilidad (escritorio, laptop, tableta y celular en cualquier navegador) y escalabilidad.
- Incluye para cada subcaracterística priorizada: **Justificación**, **ID de Requisito de Calidad (`RNF-...`)**, **HU asociada (`HU-001..HU-018`)** y **Caso de Prueba (`PC-001..PC-014`)**.

### Entregable 4 (Sáb 12 Dic antes 20:00) — `HISTORIAS_USUARIO_V2.md` (y contenido listo para `Plantilla.Historias de Usuario.docx` → `HISTORIAS_USUARIO_V2.pdf`)
Usando el formato exacto de la plantilla EPN (*Nro, Título, Prioridad, Estimación, Historia de usuario Como.../Quiero.../Para..., 3+ Criterios de Aceptación en Gherkin `Dado / Cuando / Entonces` con escenarios IDEAL y EXCEPCIONAL, y Tareas de implementación*):
1. **Actualiza `HU-001` a `HU-007`** (conservando coherencia con V1, corrigiendo detalles e incorporando criterios de calidad ISO 25010: mensajes de error claros, responsive y sin autovalidación).
2. **Redacta completas `HU-008` a `HU-018`:**
   - `HU-008`: Visualizar Mapa del Ecuador con huertos medicinales activos y filtros.
   - `HU-009`: Aceptar obligatoriamente términos, uso de datos personales y reglas del foro al registrarse.
   - `HU-010`: Registrar las 8 actividades con evidencias (preparación, siembra, cuidados de crecimiento, baño de las plantas, cosecha, limpieza, secado y empaquetado) + horas trabajadas acordes al calendario lunar.
   - `HU-011`: Visualizar huerto virtual 2D con tipo de huerto, tipo de cerca, ciclo de crecimiento visible y estilo visual «jugable».
   - `HU-012`: Participar en gamificación integral (misiones, retos, actividades completadas, horas trabajadas, puntos, niveles y rankings).
   - `HU-013`: Participar y moderar el foro comunitario «La Asamblea» con reportes y control administrativo.
   - `HU-014`: Gestionar bodega comunitaria «El Resguardo» (herramientas, implementos, semillas, abonos y secado postcosecha).
   - `HU-015`: Consultar saberes ancestrales, usos medicinales de plantas y fuentes de información oficiales.
   - `HU-016`: Cumplir requisitos no funcionales priorizados de ISO/IEC 25010:2023 (interacción/jugabilidad, fiabilidad, seguridad, mantenibilidad y adaptabilidad multi-dispositivo).
   - `HU-017`: Proponer nuevas especies medicinales desde la comunidad para revisión y autorización del Administrador MSP.
   - `HU-018`: Gestionar el mini-catálogo dinámico del huerto (duración por ciclo, finalización de cosecha, historial preservado y rotación de casilla con nueva especie recomendada).

## 3. Regla de calidad antes de terminar
Verifica que NO haya contradicciones con `00_CONTRATO_COMPARTIDO_V2.md`, que todos los escenarios Gherkin tengan al menos 2 escenarios ideales y 1 excepcional, y entrega un resumen de qué copiar en `Plantilla.Historias de Usuario.docx`.
