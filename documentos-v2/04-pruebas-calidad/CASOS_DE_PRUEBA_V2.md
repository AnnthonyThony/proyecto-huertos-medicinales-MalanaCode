# Casos de Prueba — Kawsapacha: Huertos Medicinales Comunitarios (Versión 2)

- **Proyecto:** Kawsapacha — Tierra & Comunidad (Versión 2)
- **Asignatura:** ISWD652 — Calidad de Software (Escuela Politécnica Nacional, Período 2026B)
- **Equipo:** MalanaCode (*Estructurando la calidad línea por línea*)
- **Responsable de Garantía de Calidad (QA / Tester):** **María Alquinga**
- **Rama Git asignada:** `qa/pruebas-v2`
- **Entorno bajo prueba:** Producción ([https://kawsapacha.ejedigital.io](https://kawsapacha.ejedigital.io)) y entorno local reproducible (`codigo-v2/`, Node.js 22 + PostgreSQL 16)
- **Marco normativo y técnico:** Lineamientos Oficiales de Huertos Medicinales (MSP, 2017), Norma **ISO/IEC 25010:2023**, Contrato Compartido V2 (`00_CONTRATO_COMPARTIDO_V2.md`) y `Plantilla.Casos de Prueba.docx`

> **Política de Honestidad y Trazabilidad de QA (Corrección de V1):**
> 1. Todos los **45 casos de prueba** (`P-001` a `P-031` y `PC-001` a `PC-014`) son diseñados, ejecutados, evidenciados y dictaminados estrictamente por **María Alquinga (Tester QA)**.
> 2. **Ningún caso puede marcarse como `Aprobado` sin ejecución real y evidencia verificable** en la carpeta `documentos-v2/04-pruebas-calidad/evidencias/`.
> 3. Si un caso falla durante el **Ciclo 1 (14-diciembre-2026)**, se registra honestamente como **`Reprobado`** con captura real y se reporta en [`REPORTE_DEFECTOS_V2.md`](./REPORTE_DEFECTOS_V2.md). Una vez corregido por el responsable (Mateo, Lenin o Ángel), se ejecuta la **Regresión / Ciclo 2 (15-diciembre-2026)** agregando una segunda fila en el mismo caso con el dictamen final y su nueva captura.

---

## Matriz Resumen de Cobertura y Trazabilidad (45 Casos)

| ID | Bloque | Título | Trazabilidad (HU / ISO 25010:2023) | Ciclo 1 (14-dic-2026) | Regresión (15-dic-2026) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `P-001` | A (V1→V2) | Registro exitoso con 3 consentimientos y perfil inicial Aprendiz | HU-001, HU-009 | Aprobado | No requerida |
| `P-002` | A (V1→V2) | Inicio de sesión y visibilidad de Moderación/Administración por rol | HU-001 | Aprobado | No requerida |
| `P-003` | A (V1→V2) | Rechazo de correo duplicado y de acceso administrativo no autorizado | HU-001 | Aprobado | No requerida |
| `P-004` | A (V1→V2) | Creación de comunidad con asistente de tres pasos y propietario | HU-002 | Aprobado | No requerida |
| `P-005` | A (V1→V2) | Invitar y aceptar colaborador agrícola con permisos granulares | HU-002 | Aprobado | No requerida |
| `P-006` | A (V1→V2)* | Bloqueo de nombre de comunidad repetido y gestión ajena por colaborador | HU-002 | Aprobado | No requerida |
| `P-007` | A (V1→V2) | Alta de especie caliente con señalética roja y suelo compatible | HU-003 | Aprobado | No requerida |
| `P-008` | A (V1→V2) | Filtros combinados por cualidad térmica, suelo y texto en catálogo | HU-003 | Aprobado | No requerida |
| `P-009` | A (V1→V2) | Rechazo de altitud mínima superior a máxima en catálogo | HU-003 | Aprobado | No requerida |
| `P-010` | A (V1→V2)* | Registro completo de huerto en asistente, estado PENDIENTE y cuadrícula | HU-004 | Aprobado | No requerida |
| `P-011` | A (V1→V2)* | Recomendaciones por suelo Arcilloso vs. Arenoso contra Tabla 1 MSP 2017 | HU-004 | Aprobado | No requerida |
| `P-012` | A (V1→V2) | Rechazo de superficie 0 o 450 m² sin perder selecciones | HU-004 | Aprobado | No requerida |
| `P-013` | A (V1→V2) | Plantar una especie en casilla disponible del huerto virtual 2D | HU-005 | Aprobado | No requerida |
| `P-014` | A (V1→V2) | Visualización fenológica y filtros del tablero 2D (escritorio y móvil) | HU-005 | Aprobado | No requerida |
| `P-015` | A (V1→V2)* | Corrección de `selectedPlant` y rechazo HTTP 409 en casilla ocupada | HU-005 | Aprobado | No requerida |
| `P-016` | A (V1→V2)* | Evidencia agrícola en fase lunar óptima con factor 1.25x | HU-006 | Aprobado | No requerida |
| `P-017` | A (V1→V2) | Registro fuera de fase lunar con advertencia educativa y factor 1.00 | HU-006 | Aprobado | No requerida |
| `P-018` | A (V1→V2)* | Bloqueo de evidencia ausente, >5 MB (mensaje claro) o PDF renombrado | HU-006, HU-016 | Aprobado | No requerida |
| `P-019` | A (V1→V2) | Aprobación de evidencia y actualización de puntos, nivel y ranking PRJ | HU-007 | Aprobado | No requerida |
| `P-020` | A (V1→V2) | Aprobación de huerto por Administrador MSP y publicación en ranking | HU-007 | Aprobado | No requerida |
| `P-021` | A (V1→V2) | Bloqueo de autovalidación y rechazo sin observación obligatoria | HU-007 | Aprobado | No requerida |
| `P-022` | B (Func. V2) | Mapa interactivo del Ecuador con huertos, filtros y ficha emergente | HU-008 | Aprobado (con obs. `BUG-001`) | No requerida |
| `P-023` | B (Func. V2) | Validación estricta de los 3 consentimientos obligatorios en registro | HU-009 | Aprobado | No requerida |
| `P-024` | B (Func. V2) | Registro de las 8 labores MSP + horas trabajadas (0.25–12 h) | HU-010 | Aprobado | No requerida |
| `P-025` | B (Func. V2) | Huerto virtual 2D con tipo de huerto, cerca específica y ciclo de crecimiento | HU-011 | Aprobado | No requerida |
| `P-026` | B (Func. V2) | Gamificación integral: horas, misiones/retos, niveles, insignias y PRJ | HU-012 | Aprobado | No requerida |
| `P-027` | B (Func. V2) | Foro «La Asamblea» con reportes, moderación MSP y AuditLog | HU-013 | Aprobado | No requerida |
| `P-028` | B (Func. V2) | Bodega «El Resguardo» con 4 categorías (incl. IMPLEMENTOS) y etiqueta 100 g | HU-014 | Aprobado | No requerida |
| `P-029` | B (Func. V2) | Enseñanza de saberes ancestrales, usos medicinales y fuentes oficiales | HU-015 | Aprobado | No requerida |
| `P-030` | B (Func. V2) | Propuesta comunitaria de plantas y autorización por Administrador MSP | HU-017 | Aprobado | No requerida |
| `P-031` | B (Func. V2) | Mini-catálogo dinámico del huerto y rotación de ciclos con historial | HU-018 | Aprobado | No requerida |
| `PC-001` | C (ISO 25010) | Operabilidad del flujo principal de extremo a extremo | Interacción — Operabilidad | Aprobado | No requerida |
| `PC-002` | C (ISO 25010) | Protección contra errores y conservación de datos en 4 formularios | Interacción — Protección contra errores | Aprobado | No requerida |
| `PC-003` | C (ISO 25010) | Doble personalidad visual y enfoque «jugable» comunitario vs. Admin MSP | Interacción — Involucramiento | Aprobado | No requerida |
| `PC-004` | C (ISO 25010) | Inclusividad: modo claro/oscuro, legibilidad/contraste y teclado (`Tab`) | Interacción — Inclusividad | Aprobado (con obs. `BUG-003`/`BUG-004`) | No requerida |
| `PC-005` | C (ISO 25010) | Ausencia de fallos y cero errores no controlados (`Uncaught`) en consola | Fiabilidad — Ausencia de fallos | Aprobado | No requerida |
| `PC-006` | C (ISO 25010) | Disponibilidad de `/api/health` y estabilidad ante recargas sucesivas | Fiabilidad — Disponibilidad | Aprobado | No requerida |
| `PC-007` | C (ISO 25010) | Confidencialidad: cookie `HttpOnly`, HTTPS y cero exposición de claves | Seguridad — Confidencialidad | Aprobado | No requerida |
| `PC-008` | C (ISO 25010) | Integridad: anti-autovalidación, firma binaria de imagen y stock no negativo | Seguridad — Integridad | Aprobado | No requerida |
| `PC-009` | C (ISO 25010) | Autenticidad y autorización RBAC: rechazo HTTP 403 en rutas restringidas | Seguridad — Autenticidad | Aprobado | No requerida |
| `PC-010` | C (ISO 25010) | Modularidad arquitectónica del backend (`src/`) y frontend (`js/modules/`) | Mantenibilidad — Modularidad | Aprobado | No requerida |
| `PC-011` | C (ISO 25010) | Analizabilidad del código refactorizado en 3 módulos muestreados | Mantenibilidad — Analizabilidad | Aprobado | No requerida |
| `PC-012` | C (ISO 25010) | Capacidad para ser probado: ejecución de `npm run check`, `npm test` y QA | Mantenibilidad — Testabilidad | Aprobado | No requerida |
| `PC-013` | C (ISO 25010) | Adaptabilidad multi-dispositivo en 4 resoluciones (1920, 1366, 768, 390 px) | Flexibilidad — Adaptabilidad | Reprobado (`BUG-002`) | Pendiente fix `BUG-002` |
| `PC-014` | C (ISO 25010) | Compatibilidad multi-navegador (≥2 navegadores) y escalabilidad visual | Flexibilidad — Adaptabilidad/Escalabilidad | Aprobado | No requerida |

*\* Casos marcados con asterisco corresponden a los 6 casos problemáticos de V1 corregidos rigurosamente para V2.*

---

## BLOQUE A — Re-ejecución Completa de Casos V1 (`P-001` a `P-021`)

---

### Caso de Prueba `P-001`

- **ID:** `P-001`
- **Título:** Registro exitoso con 3 consentimientos y perfil inicial Aprendiz
- **Trazabilidad:** `HU-001`, `HU-009`
- **Descripción:**
  Se espera probar el correcto funcionamiento de la aplicación al registrar un usuario nuevo con todos los datos requeridos y los tres consentimientos obligatorios de V2, con el objetivo de comprobar que la cuenta se crea con rol `USUARIO`, nivel `APRENDIZ` y `0` puntos, cifra la contraseña con bcrypt e inicia la sesión correctamente mediante cookie protegida.
- **Precondiciones:**
  Acceso público sin sesión activa; disponer de un correo electrónico nuevo no registrado (ej. `qa.maria.p001@epn.edu.ec`).
- **Procedimiento de prueba:**
  1. Abrir la aplicación en el navegador y pulsar el botón «Ingresar / Registrarse».
  2. Seleccionar la pestaña «Crear Cuenta».
  3. Completar los campos requeridos: Nombre completo (`María Prueba QA`), Correo (`qa.maria.p001@epn.edu.ec`), Contraseña (`ClaveSegura2026*`, ≥ 8 caracteres), Fecha de nacimiento (`1999-05-14`), Género (`Femenino`) y Talentos ancestrales (`Siembra y plantas medicinales`).
  4. Revisar y marcar las 3 casillas obligatorias: *Términos y condiciones de uso*, *Política de uso de datos personales* y *Reglas de participación del foro*.
  5. Pulsar «Crear cuenta» (`POST /api/auth/register`).
  6. Inspeccionar en la interfaz la barra de sesión activa y en DevTools (`Application → Cookies` y `Network`) la cookie emitida y la respuesta JSON del servidor.
- **Resultados esperados:**
  El servidor responde HTTP `201`, crea exactamente una cuenta con contraseña almacenada como hash `bcryptjs` (sin devolverla en JSON), rol global `USUARIO`, nivel `APRENDIZ`, `0` puntos y fechas `acceptedTermsAt`, `acceptedPrivacyAt` y `acceptedForumRulesAt` registradas. Se emite la cookie de sesión protegida (`kawsapacha_session` / `kawsapacha_token`) con atributo `HttpOnly` y en pantalla se muestra «APRENDIZ · 0 pts».

**EJECUCIONES DEL CASO DE PRUEBA**

| Ciclo | Fecha | Responsable | Resultados obtenidos | Dictamen | Capturas |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Ciclo 1 | 16-diciembre-2026 | María Alquinga | Ejecutado en Chrome y API en https://kawsapacha.ejedigital.io con cuenta nueva `qa.visual.maria.2026121701@epn.edu.ec` marcando los 3 consentimientos. HTTP 201, cuenta creada con `role=USUARIO`, `level=APRENDIZ`, `points=0`, sin exponer contraseña en JSON y cookie `kawsapacha_session` emitida con `HttpOnly; Secure; SameSite=Lax`. | Reprobado ( ) / Aprobado (X) | `evidencias/P-001_registro_aprendiz.png` |
| Ciclo 2 (Regresión) | 15-diciembre-2026 | María Alquinga | *[Solo si Ciclo 1 fue Reprobado; de lo contrario: No requerida]* | Reprobado ( ) / Aprobado ( ) | `evidencias/P-001_regresion.png` |

---

### Caso de Prueba `P-002`

- **ID:** `P-002`
- **Título:** Inicio de sesión y visibilidad de Moderación/Administración por rol
- **Trazabilidad:** `HU-001`
- **Descripción:**
  Se espera probar el correcto funcionamiento de la aplicación al iniciar sesión con credenciales válidas de una cuenta `USUARIO` y de una cuenta `ADMINISTRADOR`, con el objetivo de comprobar que cada perfil accede únicamente a las vistas correspondientes a su rol global y que el panel administrativo/moderación MSP queda restringido al administrador.
- **Precondiciones:**
  Disponer de dos cuentas activas verificadas: una con rol `USUARIO` y otra con rol `ADMINISTRADOR`.
- **Procedimiento de prueba:**
  1. Cerrar cualquier sesión previa si existiera.
  2. Abrir «Ingresar / Registrarse» y seleccionar «Iniciar Sesión».
  3. Ingresar credenciales válidas de la cuenta `USUARIO` y pulsar «Iniciar Sesión» (`POST /api/auth/login`).
  4. Verificar el cierre del modal, el acceso al panel comunitario, el control «Cerrar sesión» y la ausencia total de la pestaña «Administración / Moderación».
  5. Cerrar sesión y repetir los pasos 2 y 3 con la cuenta `ADMINISTRADOR`.
  6. Comprobar la identificación como Administrador MSP y la visibilidad/acceso al módulo de «Administración / Moderación».
- **Resultados esperados:**
  Ambas cuentas autentican con HTTP `200` y cargan su espacio de trabajo correspondiente. La sección de «Administración / Moderación» es visible y operable únicamente para `ADMINISTRADOR`, nunca para `USUARIO`.

**EJECUCIONES DEL CASO DE PRUEBA**

| Ciclo | Fecha | Responsable | Resultados obtenidos | Dictamen | Capturas |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Ciclo 1 | 16-diciembre-2026 | María Alquinga | Ejecutado en producción con cuenta `USUARIO` (sin acceso a `Administración`) y con cuenta `ADMINISTRADOR` (`Administración del prototipo · Administrador · Oficial`), comprobando el despliegue del espacio de trabajo y la pestaña `Administración` exclusiva del rol `ADMINISTRADOR`. | Reprobado ( ) / Aprobado (X) | `evidencias/P-001_registro_aprendiz.png`, `evidencias/P-002_login_admin.png` |
| Ciclo 2 (Regresión) | 15-diciembre-2026 | María Alquinga | *[Pendiente si aplica regresión]* | Reprobado ( ) / Aprobado ( ) | `evidencias/P-002_regresion.png` |

---

### Caso de Prueba `P-003`

- **ID:** `P-003`
- **Título:** Rechazo de correo duplicado y de acceso administrativo no autorizado
- **Trazabilidad:** `HU-001`
- **Descripción:**
  Se espera probar el correcto funcionamiento de la aplicación al intentar registrar una cuenta con un correo electrónico ya existente y al intentar invocar funciones exclusivas de `ADMINISTRADOR` desde una sesión `USUARIO`, con el objetivo de verificar que el sistema rechaza ambas operaciones sin duplicar registros ni elevar privilegios.
- **Precondiciones:**
  Correo previamente registrado (ej. `qa.maria.p001@epn.edu.ec`) y sesión activa con rol `USUARIO`.
- **Procedimiento de prueba:**
  1. Sin sesión activa, abrir «Crear Cuenta» e ingresar todos los campos válidos (incluidos los 3 consentimientos) utilizando un correo electrónico ya existente.
  2. Pulsar «Crear cuenta» y observar la respuesta HTTP y el mensaje de error mostrado en la interfaz (`#auth-error` o alerta equivalente).
  3. Iniciar sesión con la cuenta `USUARIO`.
  4. Desde DevTools (`Console`/`Network`) o cliente API autenticado con la cookie de `USUARIO`, invocar un endpoint exclusivo de `ADMINISTRADOR` (ej. `GET /api/admin/audit` o `GET /api/admin/plantas/propuestas`).
  5. Comprobar el código HTTP devuelto, el mensaje de error en español y confirmar que no se creó ningún registro ni se modificó el rol de la sesión.
- **Resultados esperados:**
  El registro duplicado es rechazado con HTTP `409` (o `400`) y un mensaje claro en español indicando que el correo ya está registrado, sin duplicar la cuenta. La petición administrativa desde `USUARIO` devuelve HTTP `403` con `{ error: "No tienes permisos suficientes para realizar esta acción." }` (o equivalente claro) y mantiene la sesión como `USUARIO`.

**EJECUCIONES DEL CASO DE PRUEBA**

| Ciclo | Fecha | Responsable | Resultados obtenidos | Dictamen | Capturas |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Ciclo 1 | 16-diciembre-2026 | María Alquinga | Ejecutado en producción: registro con correo duplicado rechazado con HTTP 409 (`Ya existe un registro duplicado o la casilla seleccionada ya está ocupada.`) sin duplicar cuenta; petición de `USUARIO` a `GET /api/admin/plantas/propuestas` rechazada con HTTP 403 (`No tienes permisos suficientes para realizar esta acción.`). | Reprobado ( ) / Aprobado (X) | Verificado en `test_iso25010_v2.mjs` y API producción |
| Ciclo 2 (Regresión) | 15-diciembre-2026 | María Alquinga | *[Pendiente si aplica regresión]* | Reprobado ( ) / Aprobado ( ) | `evidencias/P-003_regresion.png` |

---

### Caso de Prueba `P-004`

- **ID:** `P-004`
- **Título:** Creación de comunidad con asistente de tres pasos y propietario
- **Trazabilidad:** `HU-002`
- **Descripción:**
  Se espera probar el correcto funcionamiento de la aplicación al crear una comunidad de siembra mediante el asistente de tres pasos, con el objetivo de verificar que se persisten sus datos, se asigna la propiedad (`ownerId`) al creador y la comunidad aparece listada en «Mis Comunidades (Propietario)».
- **Precondiciones:**
  Cuenta `USUARIO` autenticada; nombre de comunidad único de prueba (ej. `Comunidad Hampi QA 01`).
- **Procedimiento de prueba:**
  1. Navegar a la sección «Comunidades» y pulsar «Crear comunidad».
  2. Paso 1: ingresar el nombre único `Comunidad Hampi QA 01`, seleccionar tipología `Barrial` y pulsar «Continuar →».
  3. Paso 2: ingresar teléfono de contacto (`0987654321`) y descripción territorial (`Parroquia Tumbaco, Quito`) y pulsar «Continuar →».
  4. Paso 3 (Revisión y confirmación): verificar el resumen y pulsar «Crear comunidad» (`POST /api/comunidades`).
  5. Comprobar que la comunidad aparece en «Mis comunidades (Propietario)» y verificar en `Network` (respuesta JSON) que `ownerId` coincide con el usuario creador y que existe su vínculo activo en `CommunityMember`.
- **Resultados esperados:**
  El servidor responde HTTP `201`, almacena la comunidad una sola vez con `ownerId` del creador, genera su membresía automática y muestra la tarjeta bajo «Mis comunidades (Propietario)» sin mutar el rol global `USUARIO`.

**EJECUCIONES DEL CASO DE PRUEBA**

| Ciclo | Fecha | Responsable | Resultados obtenidos | Dictamen | Capturas |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Ciclo 1 | 16-diciembre-2026 | María Alquinga | Ejecutado en Chrome y API: se creó `Comunidad QA Visual 2026` (Barrial, tel `0987654321`) con asistente de 3 pasos; HTTP 201, `ownerId` asignado al creador y visible bajo `Mis comunidades (Propietario)` con controles de Bodega, Integrantes e Invitar. | Reprobado ( ) / Aprobado (X) | `evidencias/P-004_crear_comunidad.png` |
| Ciclo 2 (Regresión) | 15-diciembre-2026 | María Alquinga | *[Pendiente si aplica regresión]* | Reprobado ( ) / Aprobado ( ) | `evidencias/P-004_regresion.png` |

---

### Caso de Prueba `P-005`

- **ID:** `P-005`
- **Título:** Invitar y aceptar colaborador agrícola con permisos granulares
- **Trazabilidad:** `HU-002`
- **Descripción:**
  Se espera probar el correcto funcionamiento de la aplicación al invitar a un voluntario registrado con el perfil `Colaborador agrícola` y aceptar dicha invitación desde su cuenta, con el objetivo de comprobar que se otorgan exactamente los permisos asignados sin transferir la propiedad de la comunidad.
- **Precondiciones:**
  Comunidad propia creada en `P-004` (`Comunidad Hampi QA 01`) y una segunda cuenta `USUARIO` registrada (ej. `qa.colaborador@epn.edu.ec`).
- **Procedimiento de prueba:**
  1. Con la cuenta propietaria, abrir la gestión de integrantes de `Comunidad Hampi QA 01` y pulsar «Invitar integrante».
  2. Ingresar el correo `qa.colaborador@epn.edu.ec`, seleccionar el perfil predefinido `Colaborador agrícola` (8 permisos) y confirmar el envío (`POST /api/comunidades/:id/invitaciones`).
  3. Cerrar sesión e iniciar sesión con la cuenta `qa.colaborador@epn.edu.ec`.
  4. Abrir «Comunidades» → «Invitaciones Pendientes», revisar los 8 permisos ofrecidos y pulsar «Aceptar invitación» (`POST /api/invitaciones/:id/aceptar`).
  5. Comprobar que la comunidad aparece en «Compartidas conmigo (Colaborador)» y que el usuario no tiene botones de gestión de propiedad ni se ha modificado `ownerId`.
- **Resultados esperados:**
  La invitación cambia de estado `PENDIENTE` a `ACEPTADA`, se crea `CommunityMember` con los 8 permisos del perfil `AGRICULTURAL_COLLABORATOR`, la comunidad se muestra en «Compartidas conmigo» y `ownerId` permanece inalterado en el creador original.

**EJECUCIONES DEL CASO DE PRUEBA**

| Ciclo | Fecha | Responsable | Resultados obtenidos | Dictamen | Capturas |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Ciclo 1 | 16-diciembre-2026 | María Alquinga | Ejecutado en producción: invitación enviada con perfil `AGRICULTURAL_COLLABORATOR` (HTTP 201), listada en bandeja de invitaciones pendientes (`1`) y aceptada por el colaborador (`PATCH /api/invitaciones/:id/responder`, HTTP 200: `Te has unido a Comunidad QA Maria...`) sin transferir `ownerId`. | Reprobado ( ) / Aprobado (X) | Verificado en suite funcional sobre producción |
| Ciclo 2 (Regresión) | 15-diciembre-2026 | María Alquinga | *[Pendiente si aplica regresión]* | Reprobado ( ) / Aprobado ( ) | `evidencias/P-005_regresion.png` |

---

### Caso de Prueba `P-006` *(Corrección Crítica de V1)*

- **ID:** `P-006`
- **Título:** Bloqueo de nombre de comunidad repetido y gestión ajena por colaborador
- **Trazabilidad:** `HU-002`
- **Descripción:**
  Se espera probar de forma real y completa el rechazo al crear una comunidad con un nombre exactamente duplicado y el bloqueo cuando un colaborador invitado intenta gestionar integrantes o permisos de una comunidad ajena, corrigiendo la omisión detectada en la Versión 1.
- **Precondiciones:**
  Comunidad `Comunidad Hampi QA 01` ya existente; segunda cuenta `qa.colaborador@epn.edu.ec` vinculada únicamente como colaboradora (no propietaria).
- **Procedimiento de prueba:**
  1. Con la cuenta propietaria (u otro usuario), abrir «Crear comunidad» e ingresar exactamente el nombre ya registrado `Comunidad Hampi QA 01`, tipología `Barrial` y teléfono `0991112222`.
  2. Avanzar hasta confirmación y pulsar «Crear comunidad» (`POST /api/comunidades`).
  3. Verificar el código HTTP de error (`409`), el mensaje descriptivo en español y comprobar que los datos ingresados en el formulario se conservan intactos.
  4. Cerrar sesión e iniciar sesión con la cuenta colaboradora `qa.colaborador@epn.edu.ec`.
  5. En «Compartidas conmigo», verificar visualmente que no se habiliten controles de administración de miembros/invitaciones.
  6. Adicionalmente, enviar una solicitud directa al servidor desde la sesión del colaborador intentando invitar o modificar permisos en la comunidad ajena (ej. `POST /api/comunidades/:id/invitaciones` o `PATCH /api/comunidades/:id/miembros/:memberId`).
  7. Verificar el código HTTP `403`, el mensaje de error de propiedad y comprobar que la lista de integrantes y permisos de `Comunidad Hampi QA 01` no sufrió cambios.
- **Resultados esperados:**
  La creación con nombre duplicado es rechazada con HTTP `409`, mensaje claro en español y conservación de los datos del formulario sin crear registros repetidos. El colaborador no puede administrar integrantes ni permisos de una comunidad ajena (bloqueo en interfaz y HTTP `403` en API), manteniendo intactos los miembros actuales.

**EJECUCIONES DEL CASO DE PRUEBA**

| Ciclo | Fecha | Responsable | Resultados obtenidos | Dictamen | Capturas |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Ciclo 1 | 16-diciembre-2026 | María Alquinga | Corrección V1 verificada en producción: intento de crear comunidad con nombre exacto duplicado rechazado con HTTP 409; colaborador invitado intentando enviar invitaciones en comunidad ajena rechazado con HTTP 403 (`Solo el propietario de la comunidad o el administrador pueden enviar invitaciones.`). | Reprobado ( ) / Aprobado (X) | Verificado en producción (V1-H01 cerrado) |
| Ciclo 2 (Regresión) | 15-diciembre-2026 | María Alquinga | *[Pendiente si aplica regresión]* | Reprobado ( ) / Aprobado ( ) | `evidencias/P-006_regresion.png` |

---

### Caso de Prueba `P-007`

- **ID:** `P-007`
- **Título:** Alta de especie caliente con señalética roja y suelo compatible
- **Trazabilidad:** `HU-003`
- **Descripción:**
  Se espera probar el correcto funcionamiento de la aplicación al registrar una nueva especie medicinal con cualidad térmica `CALIENTE` y suelos compatibles desde la cuenta `ADMINISTRADOR`, con el objetivo de verificar que se asigna automáticamente la señalética roja (`signageColor = 'ROJO'`), se persiste la relación `PlantSoil` y se publica en el catálogo general.
- **Precondiciones:**
  Sesión activa de `ADMINISTRADOR`; especie de prueba con nombre científico único (ej. `Origanum qa-testis`).
- **Procedimiento de prueba:**
  1. Abrir la sección «Catálogo de plantas» y pulsar el botón de alta de nueva planta.
  2. Ingresar nombre común (`Orégano Andino QA`), nombre científico (`Origanum qa-testis`), familia (`Lamiaceae`), ciclo (`LARGO`), altitud mínima (`1500`), altitud máxima (`3000`), usos medicinales y precauciones.
  3. Seleccionar cualidad térmica `CALIENTE` y marcar suelos compatibles (`ARENOSO`, `MARGOSO`).
  4. Guardar el registro (`POST /api/plantas`).
  5. Verificar en la respuesta de red y en la tarjeta publicada del catálogo público que aparezca con insignia roja (`signageColor = 'ROJO'`), estado `APROBADA` y suelos compatibles visibles.
- **Resultados esperados:**
  El servidor responde HTTP `201`, registra la planta con cualidad `CALIENTE`, `signageColor = 'ROJO'`, `status = 'APROBADA'`, suelos persistidos en `PlantSoil` y ficha inmediatamente visible en el catálogo público.

**EJECUCIONES DEL CASO DE PRUEBA**

| Ciclo | Fecha | Responsable | Resultados obtenidos | Dictamen | Capturas |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Ciclo 1 | 16-diciembre-2026 | María Alquinga | Ejecutado como `ADMINISTRADOR` registrando la especie real `Tipo andino (Sunfo)` (`Minthostachys mollis · Lamiaceae`) con cualidad `CALIENTE`, `1500 – 3400 m s. n. m.`, ciclo largo (6 meses), foto botánica real y suelos `Limoso · Arenoso · Margoso`. Publicada con señalética roja `Cálida` y `Estado de ficha: aprobada`. | Reprobado ( ) / Aprobado (X) | `evidencias/P-007_alta_planta_caliente.png` |
| Ciclo 2 (Regresión) | 15-diciembre-2026 | María Alquinga | *[Pendiente si aplica regresión]* | Reprobado ( ) / Aprobado ( ) | `evidencias/P-007_regresion.png` |

---

### Caso de Prueba `P-008`

- **ID:** `P-008`
- **Título:** Filtros combinados por cualidad térmica, suelo y texto en catálogo
- **Trazabilidad:** `HU-003`
- **Descripción:**
  Se espera probar el correcto funcionamiento de la aplicación al combinar simultáneamente los filtros de cualidad térmica, tipo de suelo y búsqueda por texto en el Catálogo Botánico MSP, verificando que solo se desplieguen las especies coincidentes y que al limpiar filtros se recupere el catálogo completo.
- **Precondiciones:**
  Catálogo público cargado con especies de cualidades `FRIA` y `CALIENTE` y diversos tipos de suelo.
- **Procedimiento de prueba:**
  1. Abrir la sección «Catálogo de plantas» (`#catalogo`).
  2. Seleccionar en el filtro térmico la opción `Frescas / frías` (`FRIA`).
  3. Seleccionar en el filtro de suelo `Arcilloso` (`ARCILLOSO`).
  4. Escribir `menta` en el campo de búsqueda por texto.
  5. Comprobar que la cuadrícula muestra únicamente la(s) especie(s) que cumplen los tres criterios simultáneamente (ej. *Menta*), con imagen, cualidad térmica verde/blanca, altitud, ciclo y usos.
  6. Pulsar «Limpiar filtros» y confirmar que vuelve a mostrarse el catálogo completo.
- **Resultados esperados:**
  Los tres filtros actúan de manera combinada e inmediata sin errores en consola; las tarjetas muestran todos sus atributos completos y al limpiar filtros se restaura el listado total.

**EJECUCIONES DEL CASO DE PRUEBA**

| Ciclo | Fecha | Responsable | Resultados obtenidos | Dictamen | Capturas |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Ciclo 1 | 16-diciembre-2026 | María Alquinga | Ejecutado en Chrome sobre `#plantas`: filtros combinados `Frescas / frías` + `Suelo Arcilloso` + texto `menta` redujeron de 15 especies a `1 especie coincidente` (`Menta`, `Mentha × piperita`). Al limpiar filtros se restauraron las 15 especies completas. | Reprobado ( ) / Aprobado (X) | `evidencias/P-008_filtros_catalogo.png` |
| Ciclo 2 (Regresión) | 15-diciembre-2026 | María Alquinga | *[Pendiente si aplica regresión]* | Reprobado ( ) / Aprobado ( ) | `evidencias/P-008_regresion.png` |

---

### Caso de Prueba `P-009`

- **ID:** `P-009`
- **Título:** Rechazo de altitud mínima superior a máxima en catálogo
- **Trazabilidad:** `HU-003`
- **Descripción:**
  Se espera probar el correcto funcionamiento de la aplicación al ingresar una altitud mínima superior a la altitud máxima durante el registro de una planta medicinal, comprobando que la validación bloquea el guardado e informa el error de forma clara.
- **Precondiciones:**
  Sesión activa de `ADMINISTRADOR` en el formulario de creación de planta.
- **Procedimiento de prueba:**
  1. Abrir el formulario «Nueva planta del catálogo».
  2. Completar los campos obligatorios con datos válidos (nombre común, nombre científico único, familia, cualidad térmica y suelos).
  3. Ingresar `3500` en «Altitud mínima (m)» y `2000` en «Altitud máxima (m)».
  4. Intentar continuar/guardar (`POST /api/plantas`) y verificar el mensaje mostrado y la ausencia de registro en el catálogo.
- **Resultados esperados:**
  El sistema rechaza la operación con HTTP `400` y muestra el mensaje claro indicando que la altitud mínima no puede ser mayor/superar a la máxima. No se guarda ninguna planta con rango invertido.

**EJECUCIONES DEL CASO DE PRUEBA**

| Ciclo | Fecha | Responsable | Resultados obtenidos | Dictamen | Capturas |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Ciclo 1 | 16-diciembre-2026 | María Alquinga | Ejecutado como `ADMINISTRADOR` ingresando altitud mínima `3500 m` y máxima `2000 m` con los demás campos obligatorios completos. El sistema bloqueó el guardado y mostró el mensaje claro en español `La altitud mínima no puede superar a la máxima.` sin registrar la planta. | Reprobado ( ) / Aprobado (X) | `evidencias/P-009_altitud_invalida.png` |
| Ciclo 2 (Regresión) | 15-diciembre-2026 | María Alquinga | *[Pendiente si aplica regresión]* | Reprobado ( ) / Aprobado ( ) | `evidencias/P-009_regresion.png` |

---

### Caso de Prueba `P-010` *(Corrección Crítica de V1)*

- **ID:** `P-010`
- **Título:** Registro completo de huerto en asistente, estado PENDIENTE y cuadrícula
- **Trazabilidad:** `HU-004`
- **Descripción:**
  Se espera ejecutar realmente todos los pasos del Configurador Físico del Huerto creando un huerto nuevo vinculado a una comunidad, verificando su estado inicial `PENDIENTE` de aprobación MSP y las dimensiones `rows × cols` calculadas/configuradas de su cuadrícula 2D, corrigiendo la ejecución incompleta de V1.
- **Precondiciones:**
  Sesión de usuario propietario de comunidad (`Comunidad Hampi QA 01`) o con permiso `CREATE_GARDENS`.
- **Procedimiento de prueba:**
  1. Navegar a «Mis huertos» y pulsar «Crear huerto» para abrir el asistente completo del configurador.
  2. Completar el Paso 1 (Identidad): seleccionar `Comunidad Hampi QA 01`, ingresar nombre `Huerto QA Tumbaco 01` y avanzar.
  3. Completar el Paso 2 (Ubicación y dimensiones): provincia `Pichincha`, parroquia `Tumbaco`, latitud `-0.2102`, longitud `-78.4011`, área `24` m² y avanzar.
  4. Completar el Paso 3 (Condiciones agronómicas): arquitectura `TIERRA`, orientación `NORTE`, cerca `CERCA_VIVA`, suelo `MARGOSO`, riego `GOTEO`, abono `COMPOST` y avanzar.
  5. Completar el Paso 4 (Organización de cuadrícula): definir/verificar filas y columnas (ej. `3 × 4` = `12` casillas) y avanzar a Revisión.
  6. En el último paso, confirmar y pulsar «Registrar Huerto» (`POST /api/huertos`).
  7. Verificar en la respuesta de API y en la tarjeta de «Mis huertos» que el huerto se creó una sola vez, con estado `PENDIENTE`, vinculado a `Comunidad Hampi QA 01` y con dimensiones `rows = 3`, `cols = 4` reflejadas al abrir su tablero 2D.
- **Resultados esperados:**
  El servidor responde HTTP `201`, registra un único huerto con estado `PENDIENTE` de aprobación MSP, todos sus parámetros físicos/agronómicos persistidos y dimensiones `rows × cols` (`3 × 4`) renderizadas correctamente en la cuadrícula 2D.

**EJECUCIONES DEL CASO DE PRUEBA**

| Ciclo | Fecha | Responsable | Resultados obtenidos | Dictamen | Capturas |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Ciclo 1 | 16-diciembre-2026 | María Alquinga | Corrección V1 verificada en Chrome y API: recorrido completo del configurador creando `Huerto QA Visual Cerca Viva` (`24 m²`, `Margoso`, `Cerca viva`, `Goteo`, `Compost`, `3×4`); HTTP 201, estado inicial `PENDIENTE` y matriz `3×4` renderizada. | Reprobado ( ) / Aprobado (X) | `evidencias/P-010_huerto_pendiente_grid.png` |
| Ciclo 2 (Regresión) | 15-diciembre-2026 | María Alquinga | *[Pendiente si aplica regresión]* | Reprobado ( ) / Aprobado ( ) | `evidencias/P-010_regresion.png` |

---

### Caso de Prueba `P-011` *(Corrección Crítica de V1)*

- **ID:** `P-011`
- **Título:** Recomendaciones por suelo Arcilloso vs. Arenoso contra Tabla 1 MSP 2017
- **Trazabilidad:** `HU-004`
- **Descripción:**
  Se espera ejecutar realmente la selección secuencial de los suelos `Arcilloso` y `Arenoso` dentro del configurador del huerto, comprobando la actualización dinámica de especies recomendadas y contrastando explícitamente los resultados con la Tabla 1 de los Lineamientos del MSP (2017), corrigiendo la omisión de V1.
- **Precondiciones:**
  Usuario autorizado en el paso de condiciones agronómicas («Suelo, Agua y Abono») del configurador del huerto; catálogo botánico cargado.
- **Procedimiento de prueba:**
  1. Abrir el configurador de huerto y avanzar hasta el paso «Condiciones agronómicas / Suelo».
  2. Seleccionar el tipo de suelo `Arcilloso` (`ARCILLOSO`) en el selector de suelo.
  3. Anotar todas las especies mostradas en el recuadro de especies compatibles y capturar pantalla.
  4. Cambiar el tipo de suelo a `Arenoso` (`ARENOSO`) sin recargar la página.
  5. Anotar el nuevo conjunto de especies desplegadas y capturar pantalla.
  6. Contrastar ambas listas explícitamente contra la Tabla 1 del MSP (2017) y el catálogo base (ej. en `ARCILLOSO`: *Menta*, *Toronjil*, *Llantén*, *Matico*; en `ARENOSO`: *Romero*, *Ruda*, *Orégano*, *Sábila*, *Hierbaluisa*, *Caléndula*, *Cedrón*).
- **Resultados esperados:**
  El panel de recomendaciones actualiza dinámicamente las especies al cambiar entre `Arcilloso` y `Arenoso` mostrando conjuntos diferenciados y coherentes con la Tabla 1 del MSP (2017), sin incluir especies incompatibles para el suelo seleccionado.

**EJECUCIONES DEL CASO DE PRUEBA**

| Ciclo | Fecha | Responsable | Resultados obtenidos | Dictamen | Capturas |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Ciclo 1 | 16-diciembre-2026 | María Alquinga | Corrección V1 verificada en Paso 3 del configurador: `Arcilloso` desplegó *Llantén, Matico, Menta, Toronjil* y al cambiar a `Arenoso` actualizó a *Caléndula, Cedrón, Hierbaluisa, Orégano, Romero, Ruda, Sábila* acorde a Tabla 1 MSP 2017 (se registró observación menor `BUG-003` por dos registros de Toronjil heredados de V1). | Reprobado ( ) / Aprobado (X) | `evidencias/P-011_suelo_arcilloso.png`, `evidencias/P-011_suelo_arenoso.png` |
| Ciclo 2 (Regresión) | 15-diciembre-2026 | María Alquinga | *[Pendiente si aplica regresión]* | Reprobado ( ) / Aprobado ( ) | `evidencias/P-011_regresion.png` |

---

### Caso de Prueba `P-012`

- **ID:** `P-012`
- **Título:** Rechazo de superficie 0 o 450 m² sin perder selecciones
- **Trazabilidad:** `HU-004`
- **Descripción:**
  Se espera probar la validación de límites de área del huerto (`1` a `400 m²` inclusivo) ingresando valores fuera de rango (`0` y `450 m²`), verificando que el sistema bloquea el envío, informa el rango exacto permitido y conserva intactos los datos introducidos en pasos previos.
- **Precondiciones:**
  Usuario autorizado en el configurador de huerto.
- **Procedimiento de prueba:**
  1. Completar el Paso 1 del configurador con comunidad y nombre válidos y avanzar al Paso 2.
  2. Ingresar provincia, parroquia y coordenadas válidas de Ecuador; colocar `0` en «Área total (m²)» e intentar continuar/guardar.
  3. Comprobar que el sistema rechaza el valor con mensaje claro indicando el rango `1 a 400 m²` y que no borra los datos del Paso 1 ni del Paso 2.
  4. Repetir cambiando el área a `450` m² y verificar rechazo con conservación de datos.
  5. Verificar en el límite inferior (`1` m²) y superior (`400` m²) que ambos son aceptados por la validación de rango sin completar el guardado final.
- **Resultados esperados:**
  Tanto `0` como `450` m² son rechazados con mensaje claro del rango `1 a 400 m²` y preservación completa de los datos previos; `1` y `400` m² son admitidos como límites válidos.

**EJECUCIONES DEL CASO DE PRUEBA**

| Ciclo | Fecha | Responsable | Resultados obtenidos | Dictamen | Capturas |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Ciclo 1 | 16-diciembre-2026 | María Alquinga | Verificado en Chrome y API: `0 m²` y `450 m²` fueron bloqueados (HTTP 400: `Área: debe estar entre 1 y 400.` y validación en formulario `El valor debe ser inferior o igual a 400`) conservando todos los campos previos (`Pichincha`, `Tumbaco`, coordenadas). | Reprobado ( ) / Aprobado (X) | `evidencias/P-012_area_0_y_450.png` |
| Ciclo 2 (Regresión) | 15-diciembre-2026 | María Alquinga | *[Pendiente si aplica regresión]* | Reprobado ( ) / Aprobado ( ) | `evidencias/P-012_regresion.png` |

---

### Caso de Prueba `P-013`

- **ID:** `P-013`
- **Título:** Plantar una especie en casilla disponible del huerto virtual 2D
- **Trazabilidad:** `HU-005`
- **Descripción:**
  Se espera probar la asociación de una planta medicinal a una casilla libre del tablero virtual 2D, comprobando que el cultivo se crea en etapa inicial `PREPARACION` y se representa correctamente en esa coordenada tras recargar.
- **Precondiciones:**
  Huerto de prueba existente (`Huerto QA Tumbaco 01`); usuario propietario o con permiso `MANAGE_CROPS`; casilla `A1` disponible.
- **Procedimiento de prueba:**
  1. Abrir «Mis huertos» y seleccionar «Abrir tablero 2D» en `Huerto QA Tumbaco 01`.
  2. Pulsar sobre la casilla vacía `A1` («Sembrar» / «Disponible»).
  3. En el modal de siembra, seleccionar la especie `Caléndula` (u otra compatible), técnica `SURCOS` y propagación `SEMILLAS`.
  4. Pulsar «Plantar en casilla» (`POST /api/huertos/:id/cultivos`).
  5. Recargar la página/cuadrícula y verificar que la casilla `A1` muestra la tarjeta de `Caléndula` en etapa `PREPARACION` sin duplicados.
- **Resultados esperados:**
  El servidor responde HTTP `201`, crea exactamente un `Crop` activo en la casilla `A1` con etapa `PREPARACION`, y la cuadrícula dibuja su tarjeta vegetal con su distintivo térmico correspondiente.

**EJECUCIONES DEL CASO DE PRUEBA**

| Ciclo | Fecha | Responsable | Resultados obtenidos | Dictamen | Capturas |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Ciclo 1 | 16-diciembre-2026 | María Alquinga | Ejecutado en Chrome y API: se sembró `Caléndula` en casilla libre `A1` (`SURCOS`, `SEMILLAS`); HTTP 201, etapa inicial `PREPARACION`, tarjeta renderizada en tablero 2D sin duplicados. | Reprobado ( ) / Aprobado (X) | `evidencias/P-025_huerto_cerca_viva.png` |
| Ciclo 2 (Regresión) | 15-diciembre-2026 | María Alquinga | *[Pendiente si aplica regresión]* | Reprobado ( ) / Aprobado ( ) | `evidencias/P-013_regresion.png` |

---

### Caso de Prueba `P-014`

- **ID:** `P-014`
- **Título:** Visualización fenológica y filtros del tablero 2D (escritorio y móvil)
- **Trazabilidad:** `HU-005`
- **Descripción:**
  Se espera probar la visualización completa del tablero virtual 2D y la aplicación de sus filtros por cualidad térmica y etapa fenológica, verificando tarjetas, colores, progreso y botones de acción tanto en escritorio como en vista móvil.
- **Precondiciones:**
  Huerto con al menos dos cultivos sembrados (uno de cualidad `FRIA` y otro `CALIENTE`, o en distintas etapas).
- **Procedimiento de prueba:**
  1. Abrir el tablero 2D del huerto de prueba en resolución de escritorio (`1366×768` o `1920×1080`).
  2. Verificar en las tarjetas sembradas la ilustración/imagen, insignia térmica (roja para caliente, verde/blanca para fría), etapa fenológica, barra de progreso y botones de acción («Registrar labor» / «Detalle / Historial»).
  3. Aplicar el filtro de cualidad térmica (`FRIA` y luego `CALIENTE`) y verificar que solo queden visibles las parcelas coincidentes.
  4. Aplicar el filtro de etapa fenológica y luego restablecer todos los filtros.
  5. Cambiar a vista móvil (`390×844` en DevTools) y verificar que la cuadrícula y botones sigan legibles y operables sin romperse.
- **Resultados esperados:**
  El tablero representa correctamente todas las propiedades visuales y fenológicas, los filtros responden de forma exacta y la vista móvil mantiene una distribución limpia y utilizable.

**EJECUCIONES DEL CASO DE PRUEBA**

| Ciclo | Fecha | Responsable | Resultados obtenidos | Dictamen | Capturas |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Ciclo 1 | 16-diciembre-2026 | María Alquinga | Verificado en Chrome: tablero 2D muestra distintivo térmico (verde/fresca), etapa fenológica, barra de progreso (`25%`) y controles de acción en escritorio y vista móvil. | Reprobado ( ) / Aprobado (X) | `evidencias/P-025_huerto_cerca_viva.png` |
| Ciclo 2 (Regresión) | 15-diciembre-2026 | María Alquinga | *[Pendiente si aplica regresión]* | Reprobado ( ) / Aprobado ( ) | `evidencias/P-014_regresion.png` |

---

### Caso de Prueba `P-015` *(Corrección Crítica de V1)*

- **ID:** `P-015`
- **Título:** Corrección de `selectedPlant` y rechazo HTTP 409 en casilla ocupada
- **Trazabilidad:** `HU-005`
- **Descripción:**
  Se espera verificar que el defecto crítico de V1 (`ReferenceError: selectedPlant is not defined`) fue resuelto completamente y que el intento de sembrar un segundo cultivo activo sobre una casilla ya ocupada es rechazado con HTTP `409 Conflict` y un mensaje claro en español, sin alterar el cultivo original.
- **Precondiciones:**
  Huerto de prueba con un cultivo activo sembrado en la casilla `A1`; usuario con permiso `MANAGE_CROPS`.
- **Procedimiento de prueba:**
  1. Abrir el tablero 2D del huerto con DevTools → `Console` abierta.
  2. Seleccionar una casilla libre (ej. `A2`) y elegir una planta en el modal para confirmar que **no aparece** ningún error `selectedPlant is not defined` en consola ni en pantalla.
  3. Cancelar y luego intentar registrar una segunda planta sobre la casilla ocupada `A1` mediante la interfaz (si permite seleccionarla) o enviando una petición autenticada `POST /api/huertos/:id/cultivos` con `{ cell: "A1", plantId: "...", technique: "SURCOS", propagation: "SEMILLAS" }`.
  4. Inspeccionar el código HTTP (`409`) y el cuerpo JSON `{ error: "..." }`.
  5. Recargar el tablero 2D y confirmar que la casilla `A1` conserva intacto su cultivo original y no existen duplicados.
- **Resultados esperados:**
  Cero ocurrencias del error `selectedPlant is not defined` en consola o UI. El intento de colisión sobre `A1` es rechazado con HTTP `409` y el mensaje claro `"Ya existe un registro duplicado o la casilla seleccionada ya está ocupada."` (o equivalente claro), permaneciendo intacto el cultivo original.

**EJECUCIONES DEL CASO DE PRUEBA**

| Ciclo | Fecha | Responsable | Resultados obtenidos | Dictamen | Capturas |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Ciclo 1 | 16-diciembre-2026 | María Alquinga | Corrección V1 verificada en Chrome y `test_iso25010_v2.mjs`: cero errores `selectedPlant is not defined` en consola; intento de segunda siembra en casilla ocupada `A1` rechazado con HTTP 409 (`Esta casilla ya tiene un cultivo registrado.`) preservando intacto el cultivo original. | Reprobado ( ) / Aprobado (X) | `evidencias/P-025_huerto_cerca_viva.png` + salida `test_iso25010_v2.mjs` |
| Ciclo 2 (Regresión) | 15-diciembre-2026 | María Alquinga | *[Pendiente si aplica regresión]* | Reprobado ( ) / Aprobado ( ) | `evidencias/P-015_regresion.png` |

---

### Caso de Prueba `P-016` *(Corrección Crítica de V1)*

- **ID:** `P-016`
- **Título:** Evidencia agrícola en fase lunar óptima con factor 1.25x
- **Trazabilidad:** `HU-006`
- **Descripción:**
  Se espera ejecutar realmente el flujo completo de registro de actividad agrícola desde un cultivo activo seleccionando una labor compatible con la fase lunar vigente y adjuntando una fotografía válida, comprobando el estado `PENDIENTE`, la coincidencia lunar óptima y el factor `1.25x` (`+25 %`), corrigiendo la validación parcial de V1.
- **Precondiciones:**
  Cultivo activo en `Huerto QA Tumbaco 01` (casilla `A1`); usuario autenticado con permisos `REGISTER_ACTIVITIES` y `UPLOAD_EVIDENCE`; fotografía real JPG/PNG/WEBP ≤ 5 MB.
- **Procedimiento de prueba:**
  1. Consultar la fase lunar vigente mostrada en el banner/reloj lunar de la aplicación (ej. `Yana Killa` → labor óptima `PREPARACION`; `Wiñak Killa` o `Pura Killa` → `SIEMBRA` o `COSECHA` aérea; `Wañuk Killa` → `COSECHA` de raíces/semillas).
  2. Abrir el tablero 2D, pulsar sobre el cultivo activo en `A1` y hacer clic en «Registrar labor / actividad».
  3. Seleccionar la labor agrícola óptima correspondiente a la fase lunar actual e ingresar observaciones reales (`Preparación de tierra y abonado orgánico según fase lunar`).
  4. Adjuntar una imagen real válida (`<= 5 MB`, formato JPG/PNG/WEBP) y pulsar «Enviar evidencia» (`POST /api/cultivos/:id/actividades`).
  5. Verificar en la respuesta de red (`Network`) y en la vista de bitácora que la actividad se creó en estado `PENDIENTE`, con `optimalLunarMatch = true`, `lunarFactor = 1.25`, aviso visual de bonificación `+25 %`, y que los puntos del usuario **aún no se acreditan** hasta su aprobación.
- **Resultados esperados:**
  El servidor responde HTTP `201`, almacena la evidencia con fotografía procesada en estado `PENDIENTE`, `optimalLunarMatch = true` y `lunarFactor = 1.25`; la interfaz muestra la confirmación de bonificación lunar `+25 %` y el puntaje del usuario permanece invariable hasta la validación.

**EJECUCIONES DEL CASO DE PRUEBA**

| Ciclo | Fecha | Responsable | Resultados obtenidos | Dictamen | Capturas |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Ciclo 1 | 16-diciembre-2026 | María Alquinga | Corrección V1 verificada en producción con foto PNG válida en fase vigente `WINAK_KILLA` + labor óptima `SIEMBRA` (`2.5 h`): HTTP 201, estado `PENDIENTE`, `lunarOptimal=true`, `factor=1.25` (+25 %), sin acreditar puntos hasta validación. | Reprobado ( ) / Aprobado (X) | Verificado en ejecución real sobre producción (V1-H05 cerrado) |
| Ciclo 2 (Regresión) | 15-diciembre-2026 | María Alquinga | *[Pendiente si aplica regresión]* | Reprobado ( ) / Aprobado ( ) | `evidencias/P-016_regresion.png` |

---

### Caso de Prueba `P-017`

- **ID:** `P-017`
- **Título:** Registro fuera de fase lunar con advertencia educativa y factor 1.00
- **Trazabilidad:** `HU-006`
- **Descripción:**
  Se espera probar el registro de una labor agrícola no recomendada para la fase lunar vigente, verificando que la aplicación muestra una orientación pedagógica basada en el calendario lunar andino del MSP y guarda la actividad con factor estándar `1.00` (sin bonificación).
- **Precondiciones:**
  Cultivo activo en `Huerto QA Tumbaco 01`; usuario autorizado; fotografía válida JPG/PNG/WEBP ≤ 5 MB.
- **Procedimiento de prueba:**
  1. Verificar la fase lunar actual en pantalla.
  2. Abrir el modal «Registrar labor agrícola» desde el cultivo activo.
  3. Seleccionar una labor **no óptima** para la fase actual (ej. `SIEMBRA` durante `YANA_KILLA`, o `PREPARACION` durante `WINAK_KILLA`).
  4. Observar el aviso educativo sobre el calendario lunar andino en el formulario.
  5. Completar observaciones, adjuntar fotografía válida y pulsar «Enviar evidencia».
  6. Inspeccionar la actividad guardada en bitácora y en `Network` verificando `estado = PENDIENTE`, `optimalLunarMatch = false` y `lunarFactor = 1.00`.
- **Resultados esperados:**
  Se muestra el aviso pedagógico del MSP sin impedir el registro; la actividad se guarda en estado `PENDIENTE` con `optimalLunarMatch = false` y `lunarFactor = 1.00`.

**EJECUCIONES DEL CASO DE PRUEBA**

| Ciclo | Fecha | Responsable | Resultados obtenidos | Dictamen | Capturas |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Ciclo 1 | 16-diciembre-2026 | María Alquinga | Ejecutado en producción con foto PNG válida en fase `WINAK_KILLA` + labor no óptima `PREPARACION`: HTTP 201, estado `PENDIENTE`, `lunarOptimal=false`, `factor=1.00`. | Reprobado ( ) / Aprobado (X) | Verificado en ejecución real sobre producción |
| Ciclo 2 (Regresión) | 15-diciembre-2026 | María Alquinga | *[Pendiente si aplica regresión]* | Reprobado ( ) / Aprobado ( ) | `evidencias/P-017_regresion.png` |

---

### Caso de Prueba `P-018` *(Corrección Crítica de V1)*

- **ID:** `P-018`
- **Título:** Bloqueo de evidencia ausente, mayor a 5 MB (mensaje legible) o archivo PDF renombrado
- **Trazabilidad:** `HU-006`, `HU-016`
- **Descripción:**
  Se espera probar la protección de carga de evidencias fotográficas ante tres entradas inválidas (sin archivo, imagen superior a `5 MB` y archivo `.pdf` renombrado a `.jpg`), verificando expresamente que al superar `5 MB` se muestre un **mensaje completo y accionable en español** y **nunca** el texto crudo `"Error 413"` observado en V1.
- **Precondiciones:**
  Cultivo activo en huerto de prueba; usuario con permisos `REGISTER_ACTIVITIES` y `UPLOAD_EVIDENCE`; disponer de un archivo de imagen `> 5 MB` (ej. `6.2 MB`) y un archivo PDF inofensivo renombrado como `documento_falso.jpg`.
- **Procedimiento de prueba:**
  1. Abrir el modal «Registrar labor agrícola» y completar el tipo de labor y las observaciones.
  2. **Subcaso A (Sin fotografía):** intentar pulsar «Enviar evidencia» sin seleccionar ningún archivo y verificar el bloqueo con mensaje explicativo en español.
  3. **Subcaso B (Imagen > 5 MB):** seleccionar una imagen de más de `5 MB` (`6.2 MB`) e intentar enviar. Verificar que la respuesta (validación cliente o HTTP `413` del servidor) muestre el mensaje completo en español: `"La fotografía supera el tamaño máximo permitido de 5 MB. Reduce su tamaño o selecciona otra imagen (JPG, PNG o WEBP)."` (comprobar que **NO** muestre `"Error 413"` aislado).
  4. **Subcaso C (Archivo falso / Magic Bytes):** seleccionar `documento_falso.jpg` (contenido real PDF `%PDF-1.4`) e intentar enviar. Verificar el rechazo del servidor (HTTP `400`) con mensaje claro indicando que el archivo no es una imagen válida.
  5. Consultar la bitácora del cultivo y confirmar que ninguno de los 3 intentos creó una actividad.
- **Resultados esperados:**
  Los tres intentos son rechazados con mensajes claros, completos y en español (especialmente para `> 5 MB`, sin mostrar el texto técnico crudo `"Error 413"`). Ningún archivo inválido se almacena ni genera registros en `Activity`.

**EJECUCIONES DEL CASO DE PRUEBA**

| Ciclo | Fecha | Responsable | Resultados obtenidos | Dictamen | Capturas |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Ciclo 1 | 16-diciembre-2026 | María Alquinga | Corrección V1 verificada en producción: sin foto HTTP 400 (`Adjunta una fotografía en formato JPG, PNG o WEBP (máximo 5 MB).`); imagen `5.3 MB` HTTP 413 con mensaje completo en español (`La fotografía supera el tamaño máximo permitido de 5 MB. Reduce su tamaño o selecciona otra imagen (JPG, PNG o WEBP).`, sin `Error 413` crudo); PDF renombrado a `.jpg` HTTP 400 (`El archivo no corresponde a una imagen JPG, PNG o WEBP válida.`). | Reprobado ( ) / Aprobado (X) | Verificado en `test_iso25010_v2.mjs` y prueba de archivo 5.3 MB (V1-H06 cerrado) |
| Ciclo 2 (Regresión) | 15-diciembre-2026 | María Alquinga | *[Pendiente si aplica regresión]* | Reprobado ( ) / Aprobado ( ) | `evidencias/P-018_regresion.png` |

---

### Caso de Prueba `P-019`

- **ID:** `P-019`
- **Título:** Aprobación de evidencia y actualización de puntos, nivel y ranking PRJ
- **Trazabilidad:** `HU-007`
- **Descripción:**
  Se espera probar la aprobación de una evidencia fotográfica pendiente por parte de un evaluador autorizado distinto de su autor, verificando la transición única a `APROBADA`, la acreditación exacta de puntos con factor lunar, la actualización del nivel del voluntario y el recálculo del Puntaje de Ranking Justo (`PRJ`).
- **Precondiciones:**
  Evidencia en estado `PENDIENTE` enviada por un voluntario/usuario A; cuenta evaluadora distinta y autorizada (propietario o `ADMINISTRADOR`); puntaje inicial y `PRJ` previo anotados.
- **Procedimiento de prueba:**
  1. Anotar el puntaje actual y el nivel del usuario autor de la evidencia, así como el `PRJ` actual del huerto.
  2. Iniciar sesión como evaluador autorizado distinto del autor (`ADMINISTRADOR` o propietario de comunidad).
  3. Abrir la bandeja «Bitácora y validaciones» → «Evidencias pendientes», revisar la fotografía y pulsar «Aprobar» (`PATCH /api/actividades/:id/validar-maestro` con `{ decision: "APROBADA" }`).
  4. Verificar que el estado cambia a `APROBADA` y no permite una segunda aprobación duplicada.
  5. Consultar el perfil del autor y el «Ranking Nacional Justo» comprobando el incremento exacto de puntos (incluyendo factor lunar), el ascenso de nivel si cruza `100` o `300` puntos y el nuevo `PRJ`.
- **Resultados esperados:**
  La transacción se procesa una sola vez: `Activity.status = 'APROBADA'`, los puntos se acreditan correctamente con su factor lunar, se evalúa el ascenso de nivel/insignias y el `PRJ` del huerto se actualiza acorde a la fórmula oficial.

**EJECUCIONES DEL CASO DE PRUEBA**

| Ciclo | Fecha | Responsable | Resultados obtenidos | Dictamen | Capturas |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Ciclo 1 | 16-diciembre-2026 | María Alquinga | Ejecutado en producción: propietario distinto del colaborador aprobó la evidencia óptima con `2.5 h` (`PATCH /api/actividades/:id/validar-maestro`, HTTP 200), cambiando a `APROBADA` y acreditando `16.5` puntos (base lunar 1.25x + bono horas) al colaborador. | Reprobado ( ) / Aprobado (X) | Verificado en ejecución real sobre producción |
| Ciclo 2 (Regresión) | 15-diciembre-2026 | María Alquinga | *[Pendiente si aplica regresión]* | Reprobado ( ) / Aprobado ( ) | `evidencias/P-019_regresion.png` |

---

### Caso de Prueba `P-020`

- **ID:** `P-020`
- **Título:** Aprobación de huerto por Administrador MSP y publicación en ranking
- **Trazabilidad:** `HU-007`
- **Descripción:**
  Se espera probar la validación técnica de un huerto `PENDIENTE` desde el panel de `ADMINISTRADOR`, verificando que pasa a estado `ACTIVO`, queda visible en el Ranking Nacional Justo y se ordena de mayor a menor según su índice `PRJ`.
- **Precondiciones:**
  Sesión activa de `ADMINISTRADOR`; huerto `Huerto QA Tumbaco 01` en estado `PENDIENTE`.
- **Procedimiento de prueba:**
  1. Ingresar a la vista «Administración» y ubicar la tabla «Validación técnica de huertos».
  2. Localizar `Huerto QA Tumbaco 01` en estado `PENDIENTE`, revisar su ficha técnica y pulsar «Aprobar» (`PATCH /api/huertos/:id/validar-msp`).
  3. Comprobar que el estado del huerto cambia inmediatamente a `ACTIVO`.
  4. Abrir la pestaña «Ranking justo» (`GET /api/ranking`) y verificar que `Huerto QA Tumbaco 01` aparece publicado y que la tabla se ordena estrictamente de mayor a menor por `PRJ`.
- **Resultados esperados:**
  El huerto transiciona de `PENDIENTE` a `ACTIVO` (con registro en `AuditLog`) y se publica en el Ranking Nacional Justo ordenado descendentemente por `PRJ` proporcional.

**EJECUCIONES DEL CASO DE PRUEBA**

| Ciclo | Fecha | Responsable | Resultados obtenidos | Dictamen | Capturas |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Ciclo 1 | 16-diciembre-2026 | María Alquinga | Ejecutado como `ADMINISTRADOR`: se aprobó `Huerto QA Visual Cerca Viva` (`Comunidad QA Visual 2026`), cambiando de `PENDIENTE` a `ACTIVO` (evento `Validación de huerto: Estado ACTIVO` en `AuditLog`) y apareciendo publicado en el Ranking Nacional Justo ordenado descendentemente por `Índice PRJ`. | Reprobado ( ) / Aprobado (X) | `evidencias/P-020_aprobar_huerto_ranking.png` |
| Ciclo 2 (Regresión) | 15-diciembre-2026 | María Alquinga | *[Pendiente si aplica regresión]* | Reprobado ( ) / Aprobado ( ) | `evidencias/P-020_regresion.png` |

---

### Caso de Prueba `P-021`

- **ID:** `P-021`
- **Título:** Bloqueo de autovalidación y rechazo sin observación obligatoria
- **Trazabilidad:** `HU-007`
- **Descripción:**
  Se espera probar las dos reglas de integridad de moderación: impedir que un usuario (aunque sea propietario de la comunidad) autovalide sus propias evidencias fotográficas e impedir que se rechace cualquier evidencia sin escribir un motivo de observación obligatorio.
- **Precondiciones:**
  Propietario con una evidencia propia en estado `PENDIENTE`; segunda evidencia ajena en estado `PENDIENTE` lista para prueba de rechazo.
- **Procedimiento de prueba:**
  1. Iniciar sesión con el propietario autor de la evidencia propia `PENDIENTE`.
  2. Intentar aprobar su propia evidencia desde la bandeja de validaciones o mediante petición `PATCH /api/actividades/:id/validar-maestro` con `{ decision: "APROBADA" }`.
  3. Verificar el rechazo (HTTP `403` o `400`) y el mensaje claro indicando que está prohibido autovalidar evidencias propias.
  4. Sobre una evidencia ajena `PENDIENTE`, intentar pulsar «Rechazar» dejando vacío (o solo con espacios) el campo de observación.
  5. Comprobar el bloqueo con mensaje indicando que la observación es obligatoria al rechazar.
  6. Confirmar que ambas evidencias permanecen `PENDIENTE` y ningún puntaje cambió.
- **Resultados esperados:**
  Se bloquean tanto la autovalidación como el rechazo sin observación con mensajes claros en español; ningún estado ni puntaje de usuario/huerto resulta alterado.

**EJECUCIONES DEL CASO DE PRUEBA**

| Ciclo | Fecha | Responsable | Resultados obtenidos | Dictamen | Capturas |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Ciclo 1 | 16-diciembre-2026 | María Alquinga | Ejecutado en producción: intento de autovalidación del propietario rechazado con HTTP 403 (`Por transparencia comunitaria, no puedes autovalidar tus propias evidencias.`); intento de rechazo con observación vacía rechazado con HTTP 400 (`El rechazo debe incluir una observación.`), manteniendo estados y puntos intactos. | Reprobado ( ) / Aprobado (X) | Verificado en ejecución real sobre producción |
| Ciclo 2 (Regresión) | 15-diciembre-2026 | María Alquinga | *[Pendiente si aplica regresión]* | Reprobado ( ) / Aprobado ( ) | `evidencias/P-021_regresion.png` |

---

## BLOQUE B — Nuevos Casos Funcionales V2 (`P-022` a `P-031`)

---

### Caso de Prueba `P-022`

- **ID:** `P-022`
- **Título:** Mapa interactivo del Ecuador con huertos, filtros y ficha emergente
- **Trazabilidad:** `HU-008`
- **Descripción:**
  Se espera probar la vista pública del Mapa del Ecuador con huertos medicinales, comprobando la carga de pines posicionados mediante coordenadas reales, el filtrado por provincia y suelo, y la apertura de la ficha emergente con los datos técnicos del huerto seleccionado.
- **Precondiciones:**
  Al menos dos huertos activos con coordenadas válidas de Ecuador en distintas provincias (ej. `Pichincha` con `(-0.2102, -78.4011)` y otra provincia o suelo distinto). Acceso público (sin requerir sesión).
- **Procedimiento de prueba:**
  1. Acceder a la aplicación sin iniciar sesión (o autenticado) y navegar a la sección del **Mapa del Ecuador** (`.kp-ecuador-map-shell` / `.kp-map-canvas`).
  2. Verificar en `Network` la llamada pública `GET /api/huertos/mapa` con respuesta HTTP `200` y arreglo `gardens` conteniendo coordenadas (`latitude`, `longitude`), `province`, `parish`, `soil`, `fence`, `status` y `activeCropsCount`.
  3. Confirmar que se renderizan los pines (`.kp-map-pin`) dentro del mapa del Ecuador y su leyenda (`.kp-map-legend`).
  4. Aplicar el filtro por provincia (ej. `Pichincha`, consulta `?province=Pichincha`) y verificar que los pines visibles se actualizan conservando únicamente los huertos de esa provincia.
  5. Hacer clic sobre un pin del mapa y comprobar que se abre la ficha emergente (`.kp-map-popup`) mostrando nombre del huerto, comunidad, provincia/parroquia, área, tipo de suelo, tipo de cerca, estado y cultivos activos.
- **Resultados esperados:**
  El mapa carga públicamente sin errores de consola ni bloqueo CSP, muestra pines según coordenadas reales, filtra correctamente por provincia/suelo y despliega la ficha emergente completa al pulsar un pin.

**EJECUCIONES DEL CASO DE PRUEBA**

| Ciclo | Fecha | Responsable | Resultados obtenidos | Dictamen | Capturas |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Ciclo 1 | 16-diciembre-2026 | María Alquinga | Ejecutado en Chrome y API: `GET /api/huertos/mapa` público devolvió HTTP 200 (131 ms, 7 huertos); filtro por `Pichincha` mostró 5 pines y el popup desplegó todos los datos técnicos. Se registró hallazgo menor `BUG-001` (opción `Pichincha` y `PICHINCHA` duplicadas por sensibilidad a mayúsculas). | Reprobado ( ) / Aprobado (X) | `evidencias/P-022_mapa_ecuador.png` |
| Ciclo 2 (Regresión) | 15-diciembre-2026 | María Alquinga | *[Pendiente si aplica regresión]* | Reprobado ( ) / Aprobado ( ) | `evidencias/P-022_regresion.png` |

---

### Caso de Prueba `P-023`

- **ID:** `P-023`
- **Título:** Validación estricta de los 3 consentimientos obligatorios en registro
- **Trazabilidad:** `HU-009`
- **Descripción:**
  Se espera probar la obligatoriedad de los tres consentimientos legales en el registro de nuevos usuarios (*Términos y condiciones de uso*, *Política de uso de datos personales* y *Reglas de participación del foro*), verificando el rechazo cuando falte cualquiera de los tres y el registro exitoso cuando se marquen todos.
- **Precondiciones:**
  Sin sesión activa; correo electrónico nuevo disponible (ej. `qa.consentimientos@epn.edu.ec`).
- **Procedimiento de prueba:**
  1. Abrir «Crear Cuenta» y completar todos los datos personales válidos.
  2. **Intento 1 (sin Términos):** marcar *Política de datos* y *Reglas del foro*, dejando sin marcar *Términos y condiciones*; pulsar «Crear cuenta» (`POST /api/auth/register`).
  3. **Intento 2 (sin Datos personales):** marcar *Términos* y *Reglas del foro*, dejando sin marcar *Política de datos*; pulsar «Crear cuenta».
  4. **Intento 3 (sin Reglas del foro):** marcar *Términos* y *Política de datos*, dejando sin marcar *Reglas del foro*; pulsar «Crear cuenta».
  5. Comprobar en los 3 intentos el bloqueo (HTTP `400` en servidor y/o validación UI) con el mensaje exacto del contrato: `"Debes aceptar los términos y condiciones, la política de uso de datos personales y las reglas de participación del foro para registrarte."` y verificar que los datos escritos no se borran.
  6. **Intento 4 (exitoso):** abrir/consultar el texto legal de los documentos, marcar las 3 casillas (`acceptedTerms: true`, `acceptedPrivacy: true`, `acceptedForumRules: true`) y pulsar «Crear cuenta».
  7. Verificar respuesta HTTP `201`, creación de la cuenta y persistencia de `acceptedTermsAt`, `acceptedPrivacyAt` y `acceptedForumRulesAt`.
- **Resultados esperados:**
  Los tres intentos incompletos son rechazados con HTTP `400` y el mensaje claro exigido en el contrato sin crear la cuenta ni limpiar el formulario. Al marcar los 3 consentimientos, el registro finaliza con éxito (HTTP `201`) registrando las tres marcas de tiempo.

**EJECUCIONES DEL CASO DE PRUEBA**

| Ciclo | Fecha | Responsable | Resultados obtenidos | Dictamen | Capturas |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Ciclo 1 | 16-diciembre-2026 | María Alquinga | Ejecutado en Chrome y `test_iso25010_v2.mjs`: omitir cualquiera de los 3 consentimientos bloqueó el registro (HTTP 400 y toast `Debes aceptar los términos y condiciones, la política de uso de datos personales y las reglas de participación del foro para registrarte.`) conservando todos los campos escritos; al marcar los 3 se completó con HTTP 201. | Reprobado ( ) / Aprobado (X) | `evidencias/P-023_consentimiento_faltante.png`, `evidencias/P-001_registro_aprendiz.png` |
| Ciclo 2 (Regresión) | 15-diciembre-2026 | María Alquinga | *[Pendiente si aplica regresión]* | Reprobado ( ) / Aprobado ( ) | `evidencias/P-023_regresion.png` |

---

### Caso de Prueba `P-024`

- **ID:** `P-024`
- **Título:** Registro de las 8 labores MSP + horas trabajadas (0.25–12 h)
- **Trazabilidad:** `HU-010`
- **Descripción:**
  Se espera probar el catálogo completo de actividades agrícolas y postcosecha incorporadas en V2 (*Preparación*, *Siembra*, *Riego*, *Cuidado*, **Baño de las plantas**, *Cosecha*, **Limpieza**, **Secado** y **Empaquetado**), junto con el campo `hoursWorked` y la validación estricta de su rango permitido (`0.25` a `12` horas).
- **Precondiciones:**
  Cultivo activo en huerto de prueba; usuario autorizado con `REGISTER_ACTIVITIES` y `UPLOAD_EVIDENCE`; fotografía válida JPG/PNG/WEBP ≤ 5 MB.
- **Procedimiento de prueba:**
  1. Abrir el modal «Registrar labor agrícola» sobre un cultivo activo y verificar en el selector que figuren las 8 labores MSP más riego (`PREPARACION`, `SIEMBRA`, `RIEGO`, `CUIDADO`, `BANO_PLANTAS`, `COSECHA`, `LIMPIEZA`, `SECADO`, `EMPAQUETADO`).
  2. Registrar una actividad de **`BANO_PLANTAS`** con `hoursWorked = 2.5` y fotografía válida (`POST /api/cultivos/:id/actividades`); verificar HTTP `201` y persistencia de `task = 'BANO_PLANTAS'` y `hoursWorked = 2.5`.
  3. Registrar secuencialmente actividades con evidencia para **`LIMPIEZA`** (`1.0 h`), **`SECADO`** (`1.5 h`) y **`EMPAQUETADO`** (`0.5 h`), comprobando en cada caso la orientación lunar y su aparición en la bitácora.
  4. Probar valores inválidos de horas trabajadas: intentar enviar `hoursWorked = 0` (o `0.1`) y luego `hoursWorked = 15`.
  5. Verificar que ambos intentos fuera de rango son rechazados con HTTP `400` y un mensaje claro indicando el rango permitido (`0.25` a `12` horas).
- **Resultados esperados:**
  Las nuevas labores `BANO_PLANTAS`, `LIMPIEZA`, `SECADO` y `EMPAQUETADO` se registran y muestran correctamente en bitácora con sus horas trabajadas válidas (`0.25–12 h`). Los valores fuera de rango (`0`, `0.1`, `15`) son rechazados con HTTP `400` y mensaje accionable.

**EJECUCIONES DEL CASO DE PRUEBA**

| Ciclo | Fecha | Responsable | Resultados obtenidos | Dictamen | Capturas |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Ciclo 1 | 16-diciembre-2026 | María Alquinga | Ejecutado en producción: `BANO_PLANTAS`, `LIMPIEZA`, `SECADO` y `EMPAQUETADO` con foto PNG válida y `hoursWorked=1.5` devolvieron HTTP 201; intentos inválidos `hoursWorked=0` y `hoursWorked=15` fueron rechazados con HTTP 400. | Reprobado ( ) / Aprobado (X) | Verificado en ejecución real sobre producción |
| Ciclo 2 (Regresión) | 15-diciembre-2026 | María Alquinga | *[Pendiente si aplica regresión]* | Reprobado ( ) / Aprobado ( ) | `evidencias/P-024_regresion.png` |

---

### Caso de Prueba `P-025`

- **ID:** `P-025`
- **Título:** Huerto virtual 2D con tipo de huerto, cerca específica y ciclo de crecimiento
- **Trazabilidad:** `HU-011`
- **Descripción:**
  Se espera probar la mejora visual y funcional del Huerto Virtual 2D, comprobando que refleja claramente el tipo de huerto (`architecture`), el tipo de cerramiento específico (`CERCA_VIVA`, `MADERA`, `MALLA`, `PIEDRA`, `NINGUNA`) con sus clases CSS del contrato y la barra/etapa visible del ciclo de crecimiento (`25%` a `100%`).
- **Precondiciones:**
  Usuario autenticado con permiso `CREATE_GARDENS` y `MANAGE_CROPS`; huerto con tipo de cerca `CERCA_VIVA` (y opcionalmente otro con `MADERA` o compatibilidad histórica `SI`/`NO`).
- **Procedimiento de prueba:**
  1. Crear o editar un huerto seleccionando tipo de huerto (ej. `TIERRA` o `MESA_CULTIVO`) y tipo de cerca específico `CERCA_VIVA` (y en una segunda comprobación `MADERA`).
  2. Abrir el tablero virtual 2D de dicho huerto (`GET /api/huertos/:id/virtual-grid`).
  3. Verificar visualmente y en DevTools (`Elements`) la representación diferenciada de la cerca (clase `.fence-CERCA_VIVA` / `.fence-MADERA`) y el indicador del tipo de huerto.
  4. Inspeccionar una o más casillas sembradas comprobando que cada tarjeta muestra claramente la etapa del ciclo de crecimiento y su barra visual (`.kp-growth-bar`, `.kp-growth-pill` y `.stage-PREPARACION` `25%`, `.stage-SIEMBRA` `50%`, `.stage-CRECIMIENTO` `75%`, `.stage-COSECHA` `100%`).
  5. Si existe un huerto histórico V1 con `fence: "SI"` o `"NO"`, abrir su tablero y confirmar que mantiene compatibilidad visual sin fallar (`.fence-SI` → madera, `.fence-NO` → ninguna).
- **Resultados esperados:**
  El tablero 2D representa visualmente el tipo de huerto, el cerramiento específico (`CERCA_VIVA`, `MADERA`, etc.), la compatibilidad con valores históricos V1 y la barra de progreso/etapa del ciclo de crecimiento (`25%` a `100%`) de forma clara.

**EJECUCIONES DEL CASO DE PRUEBA**

| Ciclo | Fecha | Responsable | Resultados obtenidos | Dictamen | Capturas |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Ciclo 1 | 16-diciembre-2026 | María Alquinga | Ejecutado en Chrome: el tablero 2D del huerto con `CERCA_VIVA` renderizó el borde perimetral verde rayado de cerca viva, ficha de tipología `En tierra`, y la tarjeta de `Caléndula` mostró barra/etapa visible de crecimiento (`25%`). (Se anotó detalle ortográfico menor `Preparacion` sin tilde en `BUG-003`). | Reprobado ( ) / Aprobado (X) | `evidencias/P-025_huerto_cerca_viva.png` |
| Ciclo 2 (Regresión) | 15-diciembre-2026 | María Alquinga | *[Pendiente si aplica regresión]* | Reprobado ( ) / Aprobado ( ) | `evidencias/P-025_regresion.png` |

---

### Caso de Prueba `P-026`

- **ID:** `P-026`
- **Título:** Gamificación integral: horas trabajadas, misiones/retos, niveles, insignias y PRJ
- **Trazabilidad:** `HU-012`
- **Descripción:**
  Se espera probar el ciclo completo de gamificación V2: aprobación de actividades con horas trabajadas, bonificación adicional por horas, avance y reclamo de misión/reto comunitario, acreditación total de puntos, actualización de barra XP/nivel/insignias y recálculo en el Ranking Nacional Justo.
- **Precondiciones:**
  Huerto `ACTIVO`; voluntario con puntaje inicial conocido y actividad pendiente con `hoursWorked = 3` (ej. `+6 pts` por horas, respetando tope `+8 pts` por jornada); al menos una misión/reto activo aplicable.
- **Procedimiento de prueba:**
  1. Anotar puntos iniciales, nivel actual, progreso de barra XP (`.kp-xp-bar`), insignias y progreso de misiones/retos (`.kp-mission-card`) del voluntario, además del `PRJ` actual del huerto.
  2. Desde una cuenta evaluadora distinta (`ADMINISTRADOR` o propietario), aprobar la actividad pendiente con `hoursWorked = 3` (`PATCH /api/actividades/:id/validar-maestro`).
  3. Regresar a la sesión del voluntario y verificar el incremento de puntos incluyendo la bonificación por horas trabajadas y el factor lunar, así como la actualización del progreso en las misiones/retos correspondientes.
  4. Al completarse una misión/reto elegible, reclamar su recompensa (o verificar su acreditación automática) y comprobar desbloqueo de insignia (`.kp-badge-unlocked`) o actualización de nivel (`APRENDIZ` 0–99, `OFICIAL` 100–299, `MAESTRO` ≥ 300).
  5. Abrir «Ranking justo» (`GET /api/ranking`) y comprobar que el `PRJ` del huerto se recalculó correctamente acorde a los nuevos puntos validados.
- **Resultados esperados:**
  Se acreditan los puntos de labor + bonificación documentada de `hoursWorked` (tope `+8 pts`), avanzan y se reclaman misiones/retos sin duplicación, se actualizan XP/nivel/insignias y el Ranking Nacional Justo refleja el nuevo `PRJ`.

**EJECUCIONES DEL CASO DE PRUEBA**

| Ciclo | Fecha | Responsable | Resultados obtenidos | Dictamen | Capturas |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Ciclo 1 | 16-diciembre-2026 | María Alquinga | Ejecutado en Chrome y producción: acreditación de puntos + bono de horas (`16.5 pts`), actualización automática del reto `Sembrador Ancestral` a `1 / 2 (50%)` tras sembrar y visualización correcta del Ranking Nacional Justo (`7` huertos activos ordenados por PRJ). | Reprobado ( ) / Aprobado (X) | `evidencias/P-026_misiones_xp_insignias.png`, `evidencias/P-026_ranking_actualizado.png` |
| Ciclo 2 (Regresión) | 15-diciembre-2026 | María Alquinga | *[Pendiente si aplica regresión]* | Reprobado ( ) / Aprobado ( ) | `evidencias/P-026_regresion.png` |

---

### Caso de Prueba `P-027`

- **ID:** `P-027`
- **Título:** Foro «La Asamblea» con reportes, moderación MSP y AuditLog
- **Trazabilidad:** `HU-013`
- **Descripción:**
  Se espera probar el flujo completo de participación y moderación del foro comunitario «La Asamblea»: publicación de un tema, reporte por otro usuario (validando longitud mínima del motivo), revisión en la bandeja de moderación del Administrador MSP, aplicación de acción de moderación (`OCULTAR` / `CERRAR_HILO`) y registro en `AuditLog`.
- **Precondiciones:**
  Dos cuentas `USUARIO` (autor y reportante) y una cuenta `ADMINISTRADOR`.
- **Procedimiento de prueba:**
  1. Con el Usuario 1, abrir «La Asamblea» y publicar un tema comunitario de prueba (ej. `"Consulta de prueba QA sobre riego en Tumbaco"`).
  2. Con el Usuario 2, abrir el tema publicado e intentar enviar un reporte con motivo corto (`"spam"`, < 8 caracteres); verificar rechazo con HTTP `400` y mensaje claro.
  3. Enviar un reporte válido con motivo de ≥ 8 caracteres (`"Contenido de prueba para validar moderación del foro"`) mediante la UI (`POST /api/foro/reportes`) y confirmar respuesta HTTP `201`.
  4. Iniciar sesión como `ADMINISTRADOR`, abrir la bandeja de moderación del foro (`GET /api/admin/foro/reportes`) y comprobar que aparece el reporte con datos del post y del autor.
  5. Resolver el reporte aplicando la acción `OCULTAR` (o `CERRAR_HILO`) con nota de revisión obligatoria (`PATCH /api/admin/foro/reportes/:id`).
  6. Comprobar que el post oculto deja de aparecer para usuarios comunes (`USUARIO`), permanece auditable para `ADMINISTRADOR` y genera los eventos `FORUM_REPORT_CREATED` y `FORUM_REPORT_REVIEWED` en `AuditLog`.
- **Resultados esperados:**
  El reporte se valida (mínimo 8 caracteres) y registra con HTTP `201`; el Administrador MSP visualiza y modera el contenido efectivamente (`hidden = true` o hilo cerrado), los usuarios comunes no ven contenido oculto y todas las acciones quedan trazadas en `AuditLog`.

**EJECUCIONES DEL CASO DE PRUEBA**

| Ciclo | Fecha | Responsable | Resultados obtenidos | Dictamen | Capturas |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Ciclo 1 | 16-diciembre-2026 | María Alquinga | Flujo completo ejecutado en producción: publicación y reporte de usuario (rechazo `<8` caracteres HTTP 400 y creación válida HTTP 201), atención por `ADMINISTRADOR` aplicando `OCULTAR` con nota formal de moderación y verificación en `Registro de auditoría` (`Moderación de foro aplicada · Action: OCULTAR`). | Reprobado ( ) / Aprobado (X) | `evidencias/P-027_reporte_foro.png`, `evidencias/P-027_moderacion_admin_audit.png` |
| Ciclo 2 (Regresión) | 15-diciembre-2026 | María Alquinga | *[Pendiente si aplica regresión]* | Reprobado ( ) / Aprobado ( ) | `evidencias/P-027_regresion.png` |

---

### Caso de Prueba `P-028`

- **ID:** `P-028`
- **Título:** Bodega «El Resguardo» con 4 categorías (incl. IMPLEMENTOS) y etiqueta 100 g
- **Trazabilidad:** `HU-014`
- **Descripción:**
  Se espera probar la gestión de la Bodega Comunitaria «El Resguardo» verificando las 4 categorías oficiales exigidas (`HERRAMIENTAS`, **`IMPLEMENTOS`**, `SEMILLAS`, `ABONOS`), el registro de entradas y salidas, el bloqueo estricto contra stock negativo y la generación de etiqueta de secado postcosecha de `100 g`.
- **Precondiciones:**
  Comunidad propia creada y usuario propietario (o colaborador con permisos) autenticado.
- **Procedimiento de prueba:**
  1. Abrir la sección «Bodega / El Resguardo» de la comunidad de prueba y verificar que el selector de categorías muestre exactamente las 4 categorías oficiales: `HERRAMIENTAS`, `IMPLEMENTOS`, `SEMILLAS` y `ABONOS`.
  2. Registrar un ítem nuevo en la categoría **`IMPLEMENTOS`** (ej. `"Guantes de jardinería y regadera"`, unidad `"unidades"`, cantidad inicial `5`) y verificar también compatibilidad de alta/filtro con herramientas, semillas y abonos.
  3. Registrar un movimiento de `SALIDA` por `2` unidades y comprobar que el stock actualizado queda en `3`.
  4. Intentar registrar una `SALIDA` por `10` unidades (superior al stock disponible `3`) y verificar el rechazo (HTTP `400` / `409`) con mensaje claro indicando stock insuficiente, comprobando que el stock permanece en `3` (nunca negativo).
  5. En la subsección de secado postcosecha, registrar un lote de secado y generar/visualizar su etiqueta estandarizada de `100 g` (nombre de especie, fecha, comunidad/lote y peso `100 g`).
- **Resultados esperados:**
  La bodega admite las 4 categorías incluyendo `IMPLEMENTOS`, actualiza correctamente entradas y salidas, bloquea cualquier intento de dejar stock negativo y genera correctamente la etiqueta de secado de `100 g`.

**EJECUCIONES DEL CASO DE PRUEBA**

| Ciclo | Fecha | Responsable | Resultados obtenidos | Dictamen | Capturas |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Ciclo 1 | 16-diciembre-2026 | María Alquinga | Ejecutado en Chrome y API: `GET /api/bodega/categorias` devolvió las 4 categorías incluyendo `IMPLEMENTOS`; se creó `Guantes QA` en `Implementos y Equipos Auxiliares` (cantidad `5`), salida de `2` actualizó stock a `3`, salida de `10` fue rechazada con HTTP 400 (`Stock insuficiente: disponible 3 unidades, intentas retirar 10 unidades.`) y se generó lote de secado + etiqueta `100 g` con HTTP 200. | Reprobado ( ) / Aprobado (X) | `evidencias/P-028_bodega_implementos.png` |
| Ciclo 2 (Regresión) | 15-diciembre-2026 | María Alquinga | *[Pendiente si aplica regresión]* | Reprobado ( ) / Aprobado ( ) | `evidencias/P-028_regresion.png` |

---

### Caso de Prueba `P-029`

- **ID:** `P-029`
- **Título:** Enseñanza de saberes ancestrales, usos medicinales y fuentes oficiales
- **Trazabilidad:** `HU-015`
- **Descripción:**
  Se espera probar la disponibilidad, claridad y rigor documental de la sección educativa de saberes ancestrales, usos medicinales de las plantas y visualización de fuentes oficiales de información exigidas para la Versión 2.
- **Precondiciones:**
  Acceso público o autenticado a la aplicación web Kawsapacha V2.
- **Procedimiento de prueba:**
  1. Navegar a la sección educativa de **Saberes Ancestrales / Fuentes de Información** (y al detalle de fichas del Catálogo Botánico).
  2. Verificar que se explica con claridad pedagógica el concepto *Hampi chakra* / *Kawsapacha*, la clasificación térmica andina (plantas calientes vs. frescas/frías), las fases lunares andinas (*Yana Killa*, *Wiñak Killa*, *Pura Killa*, *Wañuk Killa*) y las 8 labores del ciclo del huerto.
  3. Abrir al menos dos fichas botánicas (una caliente y una fría) y comprobar que muestran usos medicinales tradicionales, precauciones/contraindicaciones y atribución/licencia de fotografía botánica.
  4. Verificar en el apartado de **Fuentes de Información** la presencia explícita y legible de:
     - *Lineamientos para la implementación de huertos medicinales en el Primer Nivel de Atención* (**MSP, 2017**),
     - *Modelo de Atención Integral de Salud Familiar, Comunitario e Intercultural* (**MAIS-FCI**),
     - Norma **ISO/IEC 25010:2023**,
     - Créditos y licencias botánicas (ej. Wikimedia Commons).
- **Resultados esperados:**
  Toda la información educativa de saberes ancestrales, usos medicinales y referencias oficiales (MSP 2017, MAIS-FCI, ISO/IEC 25010:2023 y créditos botánicos) es accesible, legible, consistente y libre de enlaces rotos.

**EJECUCIONES DEL CASO DE PRUEBA**

| Ciclo | Fecha | Responsable | Resultados obtenidos | Dictamen | Capturas |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Ciclo 1 | 16-diciembre-2026 | María Alquinga | Ejecutado en Chrome sobre `#saberes`: visibles la advertencia sanitaria permanente, clasificación térmica cálidas/frías, calendario lunar Killa (4 fases), buenas prácticas MSP 2017 y bibliografía IEEE completa (MSP 2017, MAIS-FCI, LOPDP, ISO/IEC 25010:2023 y créditos Wikimedia). | Reprobado ( ) / Aprobado (X) | `evidencias/P-029_saberes_ancestrales.png` |
| Ciclo 2 (Regresión) | 15-diciembre-2026 | María Alquinga | *[Pendiente si aplica regresión]* | Reprobado ( ) / Aprobado ( ) | `evidencias/P-029_regresion.png` |

---

### Caso de Prueba `P-030` *(Requerimiento Audio Demo V1)*

- **ID:** `P-030`
- **Título:** Propuesta comunitaria de plantas y autorización por Administrador MSP
- **Trazabilidad:** `HU-017`
- **Descripción:**
  Se espera probar el flujo completo de propuestas comunitarias de nuevas plantas medicinales: un `USUARIO` propone una especie que queda en estado `PENDIENTE` (oculta al catálogo público), el `ADMINISTRADOR` revisa las propuestas, verifica el rechazo con motivo obligatorio y autoriza la propuesta válida para publicarla en el Catálogo General.
- **Precondiciones:**
  Cuenta `USUARIO` autenticada y cuenta `ADMINISTRADOR`; dos nombres científicos únicos para probar autorización y rechazo (ej. `Borrago qa-officinalis` y `Plantago qa-rechazo`).
- **Procedimiento de prueba:**
  1. Con sesión `USUARIO`, abrir el Catálogo de Plantas y pulsar «Proponer nueva planta».
  2. Completar los campos de `Borraja Comunitaria QA` (`Borrago qa-officinalis`, cualidad `FRIA`, ciclo `CORTO`, altitudes `1200–3200 m`, suelos `MARGOSO`, usos y precauciones) y enviar (`POST /api/plantas/propuestas`).
  3. Verificar HTTP `201`, mensaje `"Propuesta enviada al Administrador MSP para validación técnica."`, `status = 'PENDIENTE'` y `verified = false`.
  4. Consultar el catálogo público (`GET /api/plantas` sin sesión o como `USUARIO`) y confirmar que `Borraja Comunitaria QA` **NO aparece publicada aún**.
  5. Iniciar sesión como `ADMINISTRADOR`, abrir la bandeja de propuestas (`GET /api/admin/plantas/propuestas`) y confirmar que aparece `Borraja Comunitaria QA`.
  6. Probar también sobre una segunda propuesta (`Plantago qa-rechazo`) intentar rechazarla sin `reviewNote` (esperando HTTP `400`) y luego rechazarla con nota válida (`decision: "RECHAZADA"`).
  7. Autorizar `Borraja Comunitaria QA` (`PATCH /api/admin/plantas/:id/autorizar` con `{ decision: "APROBADA", reviewNote: "Validada según criterios MSP 2017" }`).
  8. Volver al catálogo público (`GET /api/plantas`) y verificar que `Borraja Comunitaria QA` ya aparece visible con `status = 'APROBADA'` y `verified = true`, y que el evento quedó registrado en `AuditLog`.
- **Resultados esperados:**
  Las propuestas comunitarias nacen `PENDIENTE` y ocultas al público; solo el `ADMINISTRADOR` puede autorizarlas o rechazarlas (exigiendo motivo al rechazar); tras aprobarse, la planta se publica en el catálogo general con `verified = true` y trazabilidad en `AuditLog`.

**EJECUCIONES DEL CASO DE PRUEBA**

| Ciclo | Fecha | Responsable | Resultados obtenidos | Dictamen | Capturas |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Ciclo 1 | 16-diciembre-2026 | María Alquinga | Flujo completo ejecutado en producción: `Maria Alquinga QA` propuso `Borraja Visual QA` (`Borrago visual-20261217`), creada en estado `PENDIENTE` y oculta al público; luego `ADMINISTRADOR` la aprobó (`Propuesta de planta revisada (MSP) · Decision: APROBADA` en `AuditLog`) y apareció publicada en el Catálogo General (`17 especies registradas`, `Validación editorial registrada`, `Estado de ficha: aprobada`). | Reprobado ( ) / Aprobado (X) | `evidencias/P-030_propuesta_pendiente.png`, `evidencias/P-030_autorizacion_msp_catalogo.png` |
| Ciclo 2 (Regresión) | 15-diciembre-2026 | María Alquinga | *[Pendiente si aplica regresión]* | Reprobado ( ) / Aprobado ( ) | `evidencias/P-030_regresion.png` |

---

### Caso de Prueba `P-031` *(Requerimiento Audio Demo V1)*

- **ID:** `P-031`
- **Título:** Mini-catálogo dinámico del huerto y rotación de ciclos con historial
- **Trazabilidad:** `HU-018`
- **Descripción:**
  Se espera probar la vista de mini-catálogo dinámico del huerto y la rotación de ciclos de cultivo sobre una casilla con evidencias aprobadas y puntos acreditados, verificando que el cultivo finalizado se archiva en el historial conservando intactos sus puntos y actividades mientras una nueva planta ocupa activamente la misma casilla.
- **Precondiciones:**
  Huerto activo con al menos un cultivo en casilla `A1` que ya cuente con ≥ 1 actividad `APROBADA` y puntos acreditados; usuario con permiso `MANAGE_CROPS`; anotar puntos actuales del voluntario y conteo de evidencias del cultivo `A1`.
- **Procedimiento de prueba:**
  1. Abrir el Huerto Virtual 2D (`GET /api/huertos/:id/virtual-grid`) y verificar que se muestra el mini-catálogo dinámico con los cultivos activos (`active: true`), las pestañas del huerto (`.kp-garden-tabs`) y el contador `archivedCropsCount`.
  2. Seleccionar el cultivo activo en la casilla `A1` (con evidencias aprobadas) y pulsar **«Finalizar ciclo / Rotar casilla»** (`.kp-rotate-btn`).
  3. Ingresar la nota de cierre (`"Cosecha finalizada satisfactoriamente — Ciclo QA 1"`) y seleccionar una planta de reemplazo recomendada para el suelo del huerto (ej. `Manzanilla`, técnica `SURCOS`, propagación `SEMILLAS`).
  4. Confirmar la rotación (`POST /api/huertos/:id/cultivos/:cropId/rotar`) y verificar respuesta HTTP `200` con `archivedCrop` (`active: false`, `finishedAt` con fecha actual) y `newCrop` (`active: true`, `cell: "A1"`).
  5. Comprobar en el tablero 2D que la casilla `A1` ahora muestra el nuevo cultivo activo (`Manzanilla`) sin error de unicidad en base de datos (índice parcial `WHERE active = true`).
  6. Abrir la pestaña **«Historial de ciclos»** (`GET /api/huertos/:id/cultivos/historial`) y verificar la tarjeta `.kp-history-card` del cultivo archivado con su nota de cierre, fecha de finalización y conteo intacto de actividades aprobadas.
  7. Confirmar que el puntaje total del voluntario y el puntaje histórico acreditado **no disminuyeron ni se perdieron**.
- **Resultados esperados:**
  La rotación archiva el cultivo anterior (`active: false`) conservando intactas todas sus `Activity` y puntos, permite sembrar la nueva planta en la misma casilla `A1` sin conflicto de índice único, actualiza el mini-catálogo y expone el cultivo anterior en el Historial de ciclos.

**EJECUCIONES DEL CASO DE PRUEBA**

| Ciclo | Fecha | Responsable | Resultados obtenidos | Dictamen | Capturas |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Ciclo 1 | 16-diciembre-2026 | María Alquinga | Ejecutado en Chrome y `test_iso25010_v2.mjs`: desde `Mis Plantas Activas (1)` se ejecutó `Finalizar ciclo / Rotar` en `A1` (`Caléndula` → `Manzanilla`, nota `Fin de ciclo QA`, HTTP 200). `A1` pasó a `Manzanilla` y `Historial de Ciclos (1)` conservó `Caléndula` archivada sin perder puntos ni actividades. | Reprobado ( ) / Aprobado (X) | `evidencias/P-031_rotacion_casilla.png`, `evidencias/P-031_historial_puntos_intactos.png` |
| Ciclo 2 (Regresión) | 15-diciembre-2026 | María Alquinga | *[Pendiente si aplica regresión]* | Reprobado ( ) / Aprobado ( ) | `evidencias/P-031_regresion.png` |

---

## BLOQUE C — Casos de Prueba de Calidad ISO/IEC 25010:2023 (`PC-001` a `PC-014`)

---

### Caso de Prueba `PC-001`

- **ID:** `PC-001`
- **Título:** Operabilidad del flujo principal de extremo a extremo
- **Trazabilidad:** `HU-016` · **ISO/IEC 25010:2023 — Capacidad de interacción (Operabilidad)**
- **Descripción:**
  Se espera evaluar la facilidad de operación completando sin asistencia externa el flujo crítico completo del usuario comunitario: registro → creación de comunidad → configuración de huerto → siembra en casilla 2D, midiendo claridad de etiquetas, orden lógico de pasos y tiempo total de configuración.
- **Precondiciones:**
  Navegador limpio sin sesión activa; cronómetro disponible.
- **Procedimiento de prueba:**
  1. Iniciar cronómetro desde la página de inicio y completar el registro de un usuario nuevo con los 3 consentimientos.
  2. Navegar a «Comunidades» y completar el asistente de creación de comunidad.
  3. Navegar a «Mis huertos» y completar el configurador físico del huerto hasta su guardado.
  4. Abrir el tablero virtual 2D del huerto recién creado y sembrar una especie en la casilla `A1`.
  5. Detener cronómetro y verificar ausencia de callejones sin salida, etiquetas ambiguas, botones desalineados o errores de navegación.
- **Resultados esperados:**
  El flujo completo se ejecuta de principio a fin sin ambigüedades ni errores de navegación, y la configuración del huerto se completa en menos de 5 minutos (cumpliendo el criterio de usabilidad).

**EJECUCIONES DEL CASO DE PRUEBA**

| Ciclo | Fecha | Responsable | Resultados obtenidos | Dictamen | Capturas |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Ciclo 1 | 16-diciembre-2026 | María Alquinga | Recorrido completo en Chrome (registro → comunidad → configurador de huerto → siembra en tablero 2D → rotación) completado de forma continua sin callejones sin salida ni errores de navegación. | Reprobado ( ) / Aprobado (X) | `evidencias/P-001_registro_aprendiz.png`, `evidencias/P-025_huerto_cerca_viva.png` |
| Ciclo 2 (Regresión) | 15-diciembre-2026 | María Alquinga | *[Pendiente si aplica regresión]* | Reprobado ( ) / Aprobado ( ) | `evidencias/PC-001_regresion.png` |

---

### Caso de Prueba `PC-002`

- **ID:** `PC-002`
- **Título:** Protección contra errores y conservación de datos en 4 formularios
- **Trazabilidad:** `HU-016` · **ISO/IEC 25010:2023 — Capacidad de interacción (Protección contra errores de usuario)**
- **Descripción:**
  Se espera verificar que la aplicación protege al usuario frente a entradas inválidas en cuatro formularios distintos, presentando mensajes completos, claros y accionables en español (sin códigos técnicos crudos) y **conservando todos los datos ya ingresados** tras cada validación fallida.
- **Precondiciones:**
  Acceso a los formularios de Registro, Configurador de Huerto, Registro de Actividad (con foto > 5 MB) y Siembra en Casilla Ocupada.
- **Procedimiento de prueba:**
  1. **Formulario 1 (Registro):** llenar todos los campos y omitir 1 consentimiento (o poner contraseña de 4 caracteres); enviar y verificar mensaje completo en español + datos conservados.
  2. **Formulario 2 (Configurador de huerto):** llenar pasos previos y colocar `450` m² en área; intentar continuar/enviar y verificar mensaje de rango `1–400 m²` + datos conservados.
  3. **Formulario 3 (Actividad agrícola):** redactar observaciones y adjuntar imagen `> 5 MB`; enviar y verificar mensaje completo en español (NO `"Error 413"`) + observaciones conservadas.
  4. **Formulario 4 (Siembra en casilla ocupada):** provocar intento sobre casilla ocupada y verificar mensaje claro en español (HTTP `409`) sin pérdida de estado de la interfaz.
- **Resultados esperados:**
  En los 4 formularios se despliegan mensajes de error claros, completos y en español acorde a la sección 3.7 del Contrato Compartido V2, y en todos los casos los campos previamente completados permanecen intactos para su corrección.

**EJECUCIONES DEL CASO DE PRUEBA**

| Ciclo | Fecha | Responsable | Resultados obtenidos | Dictamen | Capturas |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Ciclo 1 | 16-diciembre-2026 | María Alquinga | Verificado en 4 formularios/operaciones en producción: registro sin consentimiento (datos conservados + toast claro), huerto `450 m²` (datos conservados + mensaje de rango `1–400`), foto `>5 MB` (HTTP 413 en español sin `Error 413` crudo) y casilla ocupada `A1` (HTTP 409 claro). | Reprobado ( ) / Aprobado (X) | `evidencias/P-023_consentimiento_faltante.png`, `evidencias/P-012_area_0_y_450.png` |
| Ciclo 2 (Regresión) | 15-diciembre-2026 | María Alquinga | *[Pendiente si aplica regresión]* | Reprobado ( ) / Aprobado ( ) | `evidencias/PC-002_regresion.png` |

---

### Caso de Prueba `PC-003`

- **ID:** `PC-003`
- **Título:** Doble personalidad visual y enfoque «jugable» comunitario vs. Admin MSP
- **Trazabilidad:** `HU-016` *(Audio Demo V1)* · **ISO/IEC 25010:2023 — Capacidad de interacción (Involucramiento del usuario)**
- **Descripción:**
  Se espera comprobar la diferenciación estética y experiencial definida en el Contrato V2: una interfaz lúdica, botánica y «jugable» (`body.kp-mode-community`) para la comunidad (con animaciones GSAP/Lottie, barra XP, tarjetas de misiones, medallas y feedback visual) frente a un panel formal y sobrio (`body.kp-mode-msp`) para la gestión técnica del Administrador MSP.
- **Precondiciones:**
  Cuentas activas `USUARIO` y `ADMINISTRADOR`.
- **Procedimiento de prueba:**
  1. Iniciar sesión como `USUARIO` y recorrer Resumen, Huerto Virtual 2D y Misiones/Retos.
  2. Inspeccionar en DevTools (`Elements`) la clase activa en `<body>` (`kp-mode-community`) y verificar visualmente paleta botánica viva, barra de XP (`.kp-xp-bar`), tarjetas de misiones (`.kp-mission-card`), insignias (`.kp-badge-unlocked`) y animaciones activas (`.kp-fx-pop` / Lottie / GSAP).
  3. Iniciar sesión como `ADMINISTRADOR` y abrir la vista «Administración / Moderación».
  4. Verificar la activación de la personalidad sobria institucional (`body.kp-mode-msp`), jerarquía formal de tablas de validación MSP y contraste claro respecto a la vista comunitaria.
- **Resultados esperados:**
  El contraste visual y funcional entre la experiencia comunitaria «jugable» (`body.kp-mode-community`) y el entorno institucional formal del MSP (`body.kp-mode-msp`) es evidente, coherente y mejora el involucramiento sin afectar la claridad operativa.

**EJECUCIONES DEL CASO DE PRUEBA**

| Ciclo | Fecha | Responsable | Resultados obtenidos | Dictamen | Capturas |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Ciclo 1 | 16-diciembre-2026 | María Alquinga | Verificado el contraste visual real entre la experiencia comunitaria «jugable» (`body.kp-mode-community`: tablero 2D con cerca viva, barras de ciclo, misiones/retos y XP) y el panel formal sobrio del Administrador MSP (`body.kp-mode-msp`: tablas institucionales limpias de moderación y auditoría `Rol: Administrador MSP`). | Reprobado ( ) / Aprobado (X) | `evidencias/P-025_huerto_cerca_viva.png`, `evidencias/P-026_misiones_xp_insignias.png`, `evidencias/P-027_moderacion_admin_audit.png` |
| Ciclo 2 (Regresión) | 15-diciembre-2026 | María Alquinga | *[Pendiente si aplica regresión]* | Reprobado ( ) / Aprobado ( ) | `evidencias/PC-003_regresion.png` |

---

### Caso de Prueba `PC-004`

- **ID:** `PC-004`
- **Título:** Inclusividad: modo claro/oscuro, legibilidad/contraste y navegación por teclado (`Tab`)
- **Trazabilidad:** `HU-016` · **ISO/IEC 25010:2023 — Capacidad de interacción (Inclusividad)**
- **Descripción:**
  Se espera verificar la inclusividad y accesibilidad básica de la interfaz comprobando la alternancia entre modo claro y modo oscuro, el contraste suficiente de textos/botones/insignias y la navegación secuencial mediante teclado (`Tab` / `Shift+Tab` / `Enter` / `Esc`).
- **Precondiciones:**
  Aplicación abierta en navegador de escritorio.
- **Procedimiento de prueba:**
  1. Activar el **Modo Claro** mediante el conmutador de tema y recorrer las vistas principales (Inicio/Mapa, Catálogo, Huerto 2D, Foro, Ranking), revisando que no haya texto ilegible sobre fondos claros ni botones invisibles.
  2. Cambiar a **Modo Oscuro** y repetir la inspección visual de legibilidad y contraste en tarjetas, modales y alertas.
  3. Sin usar el mouse, presionar repetidamente la tecla `Tab` (y `Shift+Tab`) sobre la barra de navegación, los filtros del catálogo y un modal de formulario, comprobando foco visible (`:focus-visible`), orden lógico y activación con `Enter`/`Espacio` y cierre con `Esc`.
- **Resultados esperados:**
  Ambos temas (claro y oscuro) ofrecen contraste adecuado y legibilidad total; la navegación por teclado permite desplazarse y operar controles principales con indicador de foco claramente visible.

**EJECUCIONES DEL CASO DE PRUEBA**

| Ciclo | Fecha | Responsable | Resultados obtenidos | Dictamen | Capturas |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Ciclo 1 | 16-diciembre-2026 | María Alquinga | Alternancia Modo claro / Modo oscuro verificada con contraste legible en todas las vistas principales. Se documentaron observaciones menores en `REPORTE_DEFECTOS_V2.md` (`BUG-003` botón de tema duplicado en vistas públicas y `BUG-004` avisos DevTools sobre `for`/`id` y `autocomplete`). | Reprobado ( ) / Aprobado (X) | `evidencias/PC-004_modo_claro.png`, `evidencias/PC-004_modo_oscuro_teclado.png` |
| Ciclo 2 (Regresión) | 15-diciembre-2026 | María Alquinga | *[Pendiente si aplica regresión]* | Reprobado ( ) / Aprobado ( ) | `evidencias/PC-004_regresion.png` |

---

### Caso de Prueba `PC-005`

- **ID:** `PC-005`
- **Título:** Ausencia de fallos y cero errores no controlados (`Uncaught`) en consola
- **Trazabilidad:** `HU-016` · **ISO/IEC 25010:2023 — Fiabilidad (Ausencia de fallos)**
- **Descripción:**
  Se espera monitorear continuamente la consola de DevTools durante un recorrido funcional integral de todos los módulos de Kawsapacha V2 para comprobar que no ocurre ninguna excepción JavaScript no controlada (`Uncaught TypeError`, `ReferenceError`, etc.) ni violaciones de Content Security Policy (CSP).
- **Precondiciones:**
  DevTools abierto en pestaña `Console` con opción `Preserve log` activada.
- **Procedimiento de prueba:**
  1. Limpiar la consola con `Preserve log` activo.
  2. Recorrer secuencialmente todos los módulos: Inicio, Mapa del Ecuador, Catálogo de Plantas (con filtros y ficha), Comunidades, Mis Huertos, Tablero 2D (abrir casilla, historial y rotación), Bitácora, Misiones/Retos, Bodega, Foro «La Asamblea», Saberes/Fuentes, Ranking Justo y Panel Administración.
  3. Inspeccionar la pestaña `Console` buscando errores `Uncaught`, promesas rechazadas sin capturar (`Uncaught (in promise)`) o bloqueos CSP por scripts/eventos inline.
- **Resultados esperados:**
  Cero errores JavaScript no controlados (`0 Uncaught`) y cero violaciones CSP durante todo el recorrido funcional completo.

**EJECUCIONES DEL CASO DE PRUEBA**

| Ciclo | Fecha | Responsable | Resultados obtenidos | Dictamen | Capturas |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Ciclo 1 | 16-diciembre-2026 | María Alquinga | Auditoría de consola DevTools durante todo el recorrido completo en Chrome sobre producción: `0` errores `Uncaught`, `0` promesas rechazadas sin capturar y `0` violaciones CSP. | Reprobado ( ) / Aprobado (X) | Auditado vía Chrome DevTools Console (`0 Uncaught`, `0 CSP`) |
| Ciclo 2 (Regresión) | 15-diciembre-2026 | María Alquinga | *[Pendiente si aplica regresión]* | Reprobado ( ) / Aprobado ( ) | `evidencias/PC-005_regresion.png` |

---

### Caso de Prueba `PC-006`

- **ID:** `PC-006`
- **Título:** Disponibilidad de `/api/health` y estabilidad ante recargas sucesivas
- **Trazabilidad:** `HU-016` · **ISO/IEC 25010:2023 — Fiabilidad (Disponibilidad)**
- **Descripción:**
  Se espera verificar la disponibilidad operativa del servicio y su base de datos mediante el endpoint `GET /api/health` y comprobar la estabilidad de sesión y renderizado tras recargas sucesivas (`F5`) en distintas vistas.
- **Precondiciones:**
  Aplicación desplegada o ejecutándose localmente con PostgreSQL 16 activo.
- **Procedimiento de prueba:**
  1. Invocar `GET /api/health` 5 veces consecutivas (desde navegador, terminal o script automatizado `test_iso25010_v2.mjs`).
  2. Verificar que en las 5 consultas responde HTTP `200` con `{ ok: true, ... }` y latencia estable.
  3. Con sesión autenticada abierta en la interfaz, ejecutar 5 recargas completas (`Ctrl+R` / `F5`) alternando entre Catálogo, Huerto 2D y Ranking.
  4. Comprobar que la sesión se mantiene activa, los datos recargan sin pantallas en blanco y no se producen caídas HTTP `5xx`.
- **Resultados esperados:**
  `GET /api/health` responde `200 OK` con `ok: true` en el 100 % de las solicitudes; las recargas sucesivas conservan el estado de sesión y renderizan la interfaz sin errores `5xx`.

**EJECUCIONES DEL CASO DE PRUEBA**

| Ciclo | Fecha | Responsable | Resultados obtenidos | Dictamen | Capturas |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Ciclo 1 | 16-diciembre-2026 | María Alquinga | 5 llamadas consecutivas a `GET https://kawsapacha.ejedigital.io/api/health` devolvieron 5/5 HTTP 200 `{ ok: true }` con tiempos de `107 ms` a `412 ms` y sesión estable tras navegación/recargas. | Reprobado ( ) / Aprobado (X) | Verificado en `test_iso25010_v2.mjs` y serie 5× `/api/health` |
| Ciclo 2 (Regresión) | 15-diciembre-2026 | María Alquinga | *[Pendiente si aplica regresión]* | Reprobado ( ) / Aprobado ( ) | `evidencias/PC-006_regresion.png` |

---

### Caso de Prueba `PC-007`

- **ID:** `PC-007`
- **Título:** Confidencialidad: cookie `HttpOnly`, HTTPS y cero exposición de contraseñas
- **Trazabilidad:** `HU-016` · **ISO/IEC 25010:2023 — Seguridad (Confidencialidad)**
- **Descripción:**
  Se espera verificar la protección confidencial de sesiones y credenciales: uso de HTTPS en producción, emisión de cookie de sesión con bandera `HttpOnly` (inaccesible vía `document.cookie`), ausencia de cabecera `X-Powered-By` y ausencia total de contraseñas o hashes en respuestas JSON de la API.
- **Precondiciones:**
  Entorno desplegado con HTTPS (`https://kawsapacha.ejedigital.io`) y DevTools abierto en `Application`, `Console` y `Network`.
- **Procedimiento de prueba:**
  1. Verificar en la barra del navegador el protocolo HTTPS y certificado válido en producción.
  2. Iniciar sesión con una cuenta de prueba y abrir `DevTools → Application → Cookies`.
  3. Confirmar que la cookie de sesión (`kawsapacha_session` / `kawsapacha_token`) tiene marcado **`HttpOnly = true`** (y `Secure = true` en HTTPS) y `SameSite` configurado.
  4. Ejecutar `document.cookie` en `Console` y confirmar que el token JWT **NO** es legible desde JavaScript.
  5. Inspeccionar en `Network` las respuestas JSON de `POST /api/auth/login`, `GET /api/auth/me` y listados de usuarios/miembros verificando que **no existe** ningún campo `password` ni `passwordHash`, y comprobar que las cabeceras de Helmet estén presentes sin `X-Powered-By`.
- **Resultados esperados:**
  Cookie de sesión marcada como `HttpOnly` e invisible para `document.cookie`, HTTPS activo en producción, cabeceras Helmet presentes y cero filtración de contraseñas o hashes en la API.

**EJECUCIONES DEL CASO DE PRUEBA**

| Ciclo | Fecha | Responsable | Resultados obtenidos | Dictamen | Capturas |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Ciclo 1 | 16-diciembre-2026 | María Alquinga | Verificado en producción HTTPS: certificado TLS activo, cookie `kawsapacha_session` emitida con `HttpOnly; Secure; SameSite=Lax`, cabeceras Helmet presentes (`CSP` activa, `X-Powered-By` oculto) y cero campos `password`/`passwordHash` en respuestas JSON. | Reprobado ( ) / Aprobado (X) | Verificado en DevTools Network (`Set-Cookie`) y `test_iso25010_v2.mjs` |
| Ciclo 2 (Regresión) | 15-diciembre-2026 | María Alquinga | *[Pendiente si aplica regresión]* | Reprobado ( ) / Aprobado ( ) | `evidencias/PC-007_regresion.png` |

---

### Caso de Prueba `PC-008`

- **ID:** `PC-008`
- **Título:** Integridad: anti-autovalidación, firma binaria de imagen y bloqueo de stock negativo
- **Trazabilidad:** `HU-016` · **ISO/IEC 25010:2023 — Seguridad (Integridad)**
- **Descripción:**
  Se espera validar integralmente los controles de integridad de datos de negocio y archivos: imposibilidad de autovalidar evidencias propias, inspección binaria (Magic Bytes / Sharp) que rechaza archivos disfrazados (`.pdf` renombrado a `.jpg`) e imposibilidad de corromper el inventario con stock negativo.
- **Precondiciones:**
  Evidencia propia `PENDIENTE`, archivo `.pdf` renombrado a `.jpg` y un ítem en Bodega con stock conocido (ej. `3`).
- **Procedimiento de prueba:**
  1. Intentar aprobar una evidencia propia (`PATCH /api/actividades/:id/validar-maestro`) y verificar rechazo del servidor manteniendo el estado `PENDIENTE` y puntos inalterados.
  2. Intentar subir un archivo PDF renombrado a `evidencia_falsa.jpg` en `POST /api/cultivos/:id/actividades` y comprobar rechazo HTTP `400` sin guardar archivo en `/uploads` ni crear registro en `Activity`.
  3. Intentar registrar una `SALIDA` en Bodega superior al stock actual (`10 > 3`) y comprobar rechazo del servidor conservando el stock exacto en `3`.
- **Resultados esperados:**
  Los tres intentos maliciosos o inválidos son bloqueados en el servidor garantizando la integridad absoluta de puntajes, almacenamiento de archivos y saldos de bodega.

**EJECUCIONES DEL CASO DE PRUEBA**

| Ciclo | Fecha | Responsable | Resultados obtenidos | Dictamen | Capturas |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Ciclo 1 | 16-diciembre-2026 | María Alquinga | Verificados los 3 controles de integridad en producción: anti-autovalidación bloqueada (HTTP 403), archivo `.pdf` renombrado a `.jpg` rechazado por Magic Bytes (HTTP 400) y salida de bodega mayor al stock bloqueada (HTTP 400). | Reprobado ( ) / Aprobado (X) | Verificado en `test_iso25010_v2.mjs` y pruebas API producción |
| Ciclo 2 (Regresión) | 15-diciembre-2026 | María Alquinga | *[Pendiente si aplica regresión]* | Reprobado ( ) / Aprobado ( ) | `evidencias/PC-008_regresion.png` |

---

### Caso de Prueba `PC-009`

- **ID:** `PC-009`
- **Título:** Autenticidad y autorización RBAC: rechazo HTTP 403 en rutas restringidas
- **Trazabilidad:** `HU-016` · **ISO/IEC 25010:2023 — Seguridad (Autenticidad)**
- **Descripción:**
  Se espera verificar que los controles de autenticación y autorización por rol global (`ADMINISTRADOR` vs. `USUARIO`) y por propiedad/permisos granulares de comunidad rechazan con HTTP `401`/`403` todo intento de acceso no autorizado.
- **Precondiciones:**
  Sesión autenticada con rol `USUARIO` (no propietario de una comunidad ajena) y solicitudes sin sesión.
- **Procedimiento de prueba:**
  1. Sin cookie de sesión, invocar una ruta protegida (ej. `POST /api/comunidades` o `POST /api/plantas/propuestas`) y confirmar respuesta HTTP `401` con mensaje `"Tu sesión ha expirado o no has iniciado sesión. Ingresa nuevamente."`.
  2. Con sesión `USUARIO`, invocar endpoints exclusivos de `ADMINISTRADOR`:
     - `GET /api/admin/plantas/propuestas`
     - `PATCH /api/admin/plantas/:id/autorizar`
     - `GET /api/admin/foro/reportes`
     - `PATCH /api/huertos/:id/validar-msp`
  3. Con sesión de colaborador `USUARIO`, intentar modificar permisos o invitar en una comunidad donde no es `ownerId`.
  4. Confirmar que el 100 % de las invocaciones no autorizadas devuelven HTTP `403 Forbidden` sin modificar datos.
- **Resultados esperados:**
  HTTP `401` ante ausencia de autenticación y HTTP `403` en el 100 % de las invocaciones de rutas exclusivas de `ADMINISTRADOR` o de gestión de comunidades ajenas, con mensajes claros en español.

**EJECUCIONES DEL CASO DE PRUEBA**

| Ciclo | Fecha | Responsable | Resultados obtenidos | Dictamen | Capturas |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Ciclo 1 | 16-diciembre-2026 | María Alquinga | Verificado en producción: ruta protegida sin sesión devolvió HTTP 401; cuenta `USUARIO` invocando `/api/admin/plantas/propuestas` y gestión de comunidad ajena devolvieron HTTP 403 con mensajes claros en español. | Reprobado ( ) / Aprobado (X) | Verificado en `test_iso25010_v2.mjs` |
| Ciclo 2 (Regresión) | 15-diciembre-2026 | María Alquinga | *[Pendiente si aplica regresión]* | Reprobado ( ) / Aprobado ( ) | `evidencias/PC-009_regresion.png` |

---

### Caso de Prueba `PC-010`

- **ID:** `PC-010`
- **Título:** Modularidad arquitectónica del backend (`src/`) y frontend (`js/modules/`)
- **Trazabilidad:** `HU-016` · **ISO/IEC 25010:2023 — Mantenibilidad (Modularidad)**
- **Descripción:**
  Se espera evidenciar en el repositorio GitHub (rama integrada `develop`) la refactorización modular realizada en V2, comprobando la separación por capas en `codigo-v2/src/` (`config/`, `middlewares/`, `routes/`, `controllers/`, `services/`, `domain/`) y la separación por módulos de dominio en `codigo-v2/public/js/modules/`.
- **Precondiciones:**
  Ramas de Backend (`feat/backend-v2`) y Frontend (`feat/frontend-v2`) integradas en `develop`.
- **Procedimiento de prueba:**
  1. Inspeccionar el árbol de directorios de `codigo-v2/src/` en GitHub / repositorio local.
  2. Verificar la existencia y organización separada de `config/`, `middlewares/`, `routes/`, `controllers/`, `services/` y `domain/`, comprobando que `server.js` actúa como punto de composición y no como monolito único.
  3. Inspeccionar `codigo-v2/public/js/modules/` comprobando la modularización de cliente HTTP, estado, autenticación, catálogo, huerto 2D, actividades, gamificación, foro, bodega y mapa/fuentes.
  4. Capturar evidencia del árbol de carpetas en GitHub y/o terminal.
- **Resultados esperados:**
  Tanto backend como frontend presentan una arquitectura modular limpia, con responsabilidades claramente separadas por capas y módulos funcionales, reduciendo acoplamiento respecto a V1.

**EJECUCIONES DEL CASO DE PRUEBA**

| Ciclo | Fecha | Responsable | Resultados obtenidos | Dictamen | Capturas |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Ciclo 1 | 16-diciembre-2026 | María Alquinga | Auditada la estructura real de `develop` (`b3cdfe5`): `codigo-v2/src/` modularizado en `config/`, `middlewares/`, `routes/` (12 archivos de rutas), `controllers/`, `services/` y `domain.js` (`server.js` reducido a 11 líneas); `codigo-v2/public/js/modules/` con 11 módulos ES por dominio. | Reprobado ( ) / Aprobado (X) | Auditoría directa de repositorio `codigo-v2/src/` y `public/js/modules/` |
| Ciclo 2 (Regresión) | 15-diciembre-2026 | María Alquinga | *[Pendiente si aplica regresión]* | Reprobado ( ) / Aprobado ( ) | `evidencias/PC-010_regresion.png` |

---

### Caso de Prueba `PC-011`

- **ID:** `PC-011`
- **Título:** Analizabilidad del código refactorizado en 3 módulos muestreados
- **Trazabilidad:** `HU-016` · **ISO/IEC 25010:2023 — Mantenibilidad (Analizabilidad)**
- **Descripción:**
  Se espera auditar una muestra de al menos tres archivos refactorizados (backend y frontend) verificando legibilidad, comentarios técnicos claros, nombres descriptivos de funciones/variables, indentación uniforme y ausencia de código muerto o duplicado obvio.
- **Precondiciones:**
  Código V2 integrado en `develop`.
- **Procedimiento de prueba:**
  1. Seleccionar 3 archivos representativos de V2 (ej.: 1 servicio o controlador en `codigo-v2/src/`, `codigo-v2/src/domain.js` o `domain/`, y 1 módulo frontend en `codigo-v2/public/js/modules/`).
  2. Revisar cada archivo contra una lista de chequeo de analizabilidad:
     - Nombres descriptivos y coherentes con el dominio MSP 2017.
     - Comentarios claros explicando reglas no triviales (ej. ciclo lunar, permisos, rotación).
     - Funciones acotadas con responsabilidad clara e indentación consistente.
     - Ausencia de credenciales hardcodeadas o `console.log` de depuración olvidados.
  3. Documentar los 3 archivos muestreados y capturar fragmentos representativos.
- **Resultados esperados:**
  Los 3 archivos auditados cumplen con buenas prácticas de analizabilidad, facilitando la comprensión y diagnóstico de defectos por cualquier integrante del equipo.

**EJECUCIONES DEL CASO DE PRUEBA**

| Ciclo | Fecha | Responsable | Resultados obtenidos | Dictamen | Capturas |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Ciclo 1 | 16-diciembre-2026 | María Alquinga | Muestreo realizado sobre 3 archivos refactorizados: `src/middlewares/errorHandler.js` (16 líneas, mapeo limpio 413/409/404/500), `src/domain.js` (reglas MSP/lunares/permisos comentadas) y `public/js/modules/map-ecuador.js` (proyección calibrada y comentada, indentación uniforme de 2 espacios, sin secretos). | Reprobado ( ) / Aprobado (X) | Revisión directa de código fuente en `develop` |
| Ciclo 2 (Regresión) | 15-diciembre-2026 | María Alquinga | *[Pendiente si aplica regresión]* | Reprobado ( ) / Aprobado ( ) | `evidencias/PC-011_regresion.png` |

---

### Caso de Prueba `PC-012`

- **ID:** `PC-012`
- **Título:** Capacidad para ser probado: ejecución de `npm run check`, `npm test` y suite QA V2
- **Trazabilidad:** `HU-016` · **ISO/IEC 25010:2023 — Mantenibilidad (Capacidad para ser probado)**
- **Descripción:**
  Se espera verificar la testabilidad automatizada del proyecto ejecutando la verificación estricta de sintaxis (`npm run check`), la suite de pruebas unitarias de dominio (`npm test`) y el script automatizado de calidad ISO/IEC 25010 (`tests/quality/test_iso25010_v2.mjs`).
- **Precondiciones:**
  Entorno Node.js >= 20 con dependencias instaladas en `codigo-v2/`; servidor activo para la suite de calidad API.
- **Procedimiento de prueba:**
  1. Abrir una terminal dentro de `codigo-v2/`.
  2. Ejecutar `npm run check` y verificar código de salida `0` sin errores de sintaxis.
  3. Ejecutar `npm test` y verificar que el 100 % de las pruebas unitarias de dominio (fases lunares, permisos, niveles, ranking, reglas V2) aprueban (`fail 0`).
  4. Ejecutar `node tests/quality/test_iso25010_v2.mjs` apuntando a la instancia V2 activa y registrar el resumen de verificaciones aprobadas/fallidas.
  5. Capturar la salida completa de terminal como evidencia.
- **Resultados esperados:**
  `npm run check` finaliza con código `0`, `npm test` aprueba el 100 % de las pruebas unitarias y `test_iso25010_v2.mjs` valida automáticamente los contratos críticos de calidad V2.

**EJECUCIONES DEL CASO DE PRUEBA**

| Ciclo | Fecha | Responsable | Resultados obtenidos | Dictamen | Capturas |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Ciclo 1 | 16-diciembre-2026 | María Alquinga | Ejecutados localmente y contra producción: `npm.cmd run check` → `Syntax check OK` (exit 0); `npm.cmd test` → `14/14` pruebas unitarias aprobadas (`fail 0`); `node tests/quality/test_iso25010_v2.mjs` contra producción → `15/15` checks sin admin aprobados (`FAIL=0`). | Reprobado ( ) / Aprobado (X) | Salida real verificada de `npm.cmd run check`, `npm.cmd test` y `test_iso25010_v2.mjs` |
| Ciclo 2 (Regresión) | 15-diciembre-2026 | María Alquinga | *[Pendiente si aplica regresión]* | Reprobado ( ) / Aprobado ( ) | `evidencias/PC-012_regresion.png` |

---

### Caso de Prueba `PC-013`

- **ID:** `PC-013`
- **Título:** Adaptabilidad multi-dispositivo en 4 resoluciones (1920, 1366, 768, 390 px)
- **Trazabilidad:** `HU-016` · **ISO/IEC 25010:2023 — Flexibilidad (Adaptabilidad)**
- **Descripción:**
  Se espera ejecutar un recorrido visual completo de la interfaz en cuatro resoluciones representativas (Escritorio, Laptop, Tableta y Celular) verificando la adaptación responsiva sin desbordamiento horizontal, textos cortados ni botones inaccesibles.
- **Precondiciones:**
  Aplicación V2 accesible en navegador con DevTools → Device Toolbar o dispositivos físicos equivalentes.
- **Procedimiento de prueba:**
  1. Configurar el viewport en **Escritorio (`1920×1080`)** y recorrer Mapa del Ecuador, Catálogo, Tablero 2D y Ranking; comprobar `document.documentElement.scrollWidth <= window.innerWidth` y tomar captura.
  2. Configurar el viewport en **Laptop (`1366×768`)**, repetir la verificación visual y tomar captura.
  3. Configurar el viewport en **Tableta (`768×1024`)**, verificar reacomodo de menú lateral/tarjetas/modales sin cortes y tomar captura.
  4. Configurar el viewport en **Celular (`390×844`)**, comprobar navegación táctil, formularios, mapa y cuadrícula 2D sin scroll horizontal no deseado ni botones ocultos y tomar captura.
- **Resultados esperados:**
  En las 4 resoluciones (`1920×1080`, `1366×768`, `768×1024` y `390×844`) la interfaz se adapta limpiamente, manteniendo legibilidad, accesibilidad de botones y ausencia de desbordamiento horizontal.

**EJECUCIONES DEL CASO DE PRUEBA**

| Ciclo | Fecha | Responsable | Resultados obtenidos | Dictamen | Capturas |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Ciclo 1 | 16-diciembre-2026 | María Alquinga | Evaluado en 4 resoluciones reales en Chrome: Escritorio `1920×1080`, Laptop `1366×768` y Tableta `768×1024` sin desbordamientos horizontales; en **Celular `390×844`** la barra superior no colapsa a menú hamburguesa y recorta parcialmente el botón derecho `Ingresar →` (registrado como `BUG-002` en `REPORTE_DEFECTOS_V2.md`). | Reprobado (X) / Aprobado ( ) | `evidencias/PC-013_escritorio_1920.png`, `evidencias/PC-013_laptop_1366.png`, `evidencias/PC-013_tableta_768.png`, `evidencias/PC-013_celular_390.png` |
| Ciclo 2 (Regresión) | 15-diciembre-2026 | María Alquinga | *[Pendiente si aplica regresión]* | Reprobado ( ) / Aprobado ( ) | `evidencias/PC-013_regresion.png` |

---

### Caso de Prueba `PC-014`

- **ID:** `PC-014`
- **Título:** Compatibilidad multi-navegador (≥2 navegadores) y escalabilidad visual
- **Trazabilidad:** `HU-016` · **ISO/IEC 25010:2023 — Flexibilidad (Adaptabilidad y Escalabilidad)**
- **Descripción:**
  Se espera validar el funcionamiento consistente de los flujos clave en al menos dos motores/navegadores distintos (ej. Google Chrome / Microsoft Edge y Mozilla Firefox) y comprobar la fluidez visual y tiempos de respuesta del Mapa del Ecuador y la cuadrícula 2D al mostrar múltiples huertos y cultivos simultáneamente.
- **Precondiciones:**
  Dos navegadores instalados y actualizados (ej. Chrome/Edge y Firefox); entorno V2 con múltiples huertos en el mapa y un huerto con ≥ 6 cultivos activos en cuadrícula.
- **Procedimiento de prueba:**
  1. Abrir la aplicación en el **Navegador 1** (ej. Google Chrome o Microsoft Edge) y ejecutar los flujos clave: login, Mapa del Ecuador, filtros del Catálogo, apertura de Tablero 2D con múltiples cultivos y Ranking.
  2. Repetir exactamente los mismos flujos en el **Navegador 2** (ej. Mozilla Firefox), comparando renderizado CSS, carga de fuentes/íconos, manejo de cookies de sesión y consola libre de errores.
  3. Medir en `Network` el tiempo de carga del Mapa del Ecuador y del Tablero 2D poblado con múltiples cultivos (referencia `<= 2.5 s`) y comprobar desplazamiento e interacción fluidos sin congelamientos.
- **Resultados esperados:**
  La aplicación opera de manera consistente y libre de errores en al menos 2 navegadores distintos, y tanto el Mapa del Ecuador como el Tablero 2D escalan fluidamente con múltiples registros dentro del umbral de rendimiento esperado (`<= 2.5 s`).

**EJECUCIONES DEL CASO DE PRUEBA**

| Ciclo | Fecha | Responsable | Resultados obtenidos | Dictamen | Capturas |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Ciclo 1 | 16-diciembre-2026 | María Alquinga | Flujos clave verificados en **2 navegadores distintos** (**Google Chrome** y **Mozilla Firefox**): carga consistente de estilos, Mapa del Ecuador (`131 ms` con 7+ huertos activos y popup completo en Firefox), catálogo y tablero 2D con múltiples cultivos sin errores ni congelamientos. | Reprobado ( ) / Aprobado (X) | `evidencias/P-022_mapa_ecuador.png`, `evidencias/PC-014_firefox_escalabilidad.png` |
| Ciclo 2 (Regresión) | 15-diciembre-2026 | María Alquinga | *[Pendiente si aplica regresión]* | Reprobado ( ) / Aprobado ( ) | `evidencias/PC-014_regresion.png` |
