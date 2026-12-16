# Historias de Usuario V2 — Kawsapacha

---

## HU-001: Registrar cuenta de usuario en la plataforma

| Nro | Título | Prioridad | Estimación |
| :--- | :--- | :---: | :---: |
| HU-001 | Registrar cuenta de usuario en la plataforma | Alta | 16 horas |

**Historia de usuario:**

**Como** voluntario comunitario, **quiero** crear una cuenta personal en la plataforma web, **para** acceder al sistema con el nivel inicial de Aprendiz y acumular puntos por mis labores agrícolas.

**Sabré que he terminado cuando se cumplan todos los criterios de aceptación a continuación:**

1. **Registro de cuenta con rol Usuario y nivel Aprendiz:**  
   **Dado que** el voluntario abre el modal de acceso pulsando el botón «Ingresar / Registrarse» en la barra superior y selecciona la pestaña «Crear Cuenta»,  
   **Cuando** completa los campos «Nombre y Apellido», «Correo electrónico», «Contraseña» (mínimo 8 caracteres), «Fecha de nacimiento», «Género» y «Talentos certificados», marca las 3 casillas de aceptación de términos, datos personales y reglas del foro (HU-009) y pulsa el botón «Registrarse en Kawsapacha» (POST /api/auth/register),  
   **Entonces** el sistema guarda el usuario con contraseña cifrada (bcrypt), rol USUARIO, nivel APRENDIZ y 0 puntos, emite la cookie HttpOnly kawsapacha_session y muestra su barra de sesión activa con el distintivo «APRENDIZ · 0 pts». **[ESCENARIO IDEAL]**

2. **Inicio de sesión y habilitación de funciones por rol global:**  
   **Dado que** un usuario registrado abre el modal en la pestaña «Iniciar Sesión»,  
   **Cuando** ingresa su correo en «Correo electrónico», su clave en «Contraseña» y pulsa el botón «Iniciar Sesión» (POST /api/auth/login),  
   **Entonces** el sistema valida las credenciales, cierra el modal y despliega el panel correspondiente, habilitando la pestaña «Moderación» únicamente si el rol es ADMINISTRADOR. **[ESCENARIO IDEAL]**

3. **Rechazo de registro por correo duplicado o acceso no autorizado:**  
   **Dado que** un voluntario en la pestaña «Crear Cuenta» ingresa un correo que ya existe en la base de datos, o un usuario intenta invocar una ruta de administración sin rol ADMINISTRADOR,  
   **Cuando** pulsa el botón «Registrarse en Kawsapacha» o envía la petición al servidor,  
   **Entonces** el sistema detiene la operación, conserva los datos escritos en el formulario y muestra el mensaje «Este correo electrónico ya está registrado. Inicia sesión o utiliza otro correo.», o devuelve HTTP 403 con el mensaje «No tienes permisos suficientes para realizar esta acción.» **[ESCENARIO EXCEPCIONAL]**

4. **Credenciales incorrectas o sesión expirada:**  
   **Dado que** un usuario escribe una contraseña incorrecta o su sesión expiró, desde una computadora o desde un celular de 360 px de ancho,  
   **Cuando** pulsa «Iniciar Sesión» o intenta realizar una acción protegida,  
   **Entonces** el sistema muestra en español el mensaje «Correo o contraseña incorrectos.» o «Tu sesión ha expirado o no has iniciado sesión. Ingresa nuevamente.», sin códigos técnicos; el modal se ve completo sin desplazamiento horizontal y, tras varios intentos fallidos seguidos, el limitador de intentos bloquea temporalmente el acceso. **[ESCENARIO EXCEPCIONAL]**

**Tareas de implementación:**

1. Diseñar el modelo User en prisma/schema.prisma con atributos de rol global, nivel de experiencia y puntos (2 horas).
2. Codificar los endpoints POST /api/auth/register y POST /api/auth/login con bcrypt y cookies HTTP-only JWT (3 horas).
3. Implementar el modal #authModal en public/index.html con pestañas de inicio de sesión y registro (3 horas).
4. Probar el cifrado de contraseñas, el rechazo de correos duplicados y el bloqueo de rutas por rol en tests/ (2 horas).
5. Validar los 3 consentimientos obligatorios y guardar sus fechas de aceptación en POST /api/auth/register (1,5 horas).
6. Reubicar la lógica de autenticación en las capas routes, controllers y services (1,5 horas).
7. Unificar los mensajes de error con el formato del Contrato §3.7 y adaptar el modal a pantallas de 360 px (1,5 horas).
8. Ejecutar P-001 a P-003, PC-002, PC-007 y PC-009 y registrar evidencias (1,5 horas).

---

## HU-002: Administrar comunidad de siembra

| Nro | Título | Prioridad | Estimación |
| :--- | :--- | :---: | :---: |
| HU-002 | Administrar comunidad de siembra | Alta | 12 horas |

**Historia de usuario:**

**Como** usuario registrado, **quiero** conformar una comunidad de siembra junto con mis colaboradores invitados, **para** organizar las responsabilidades y permisos de nuestro equipo agrícola.

**Sabré que he terminado cuando se cumplan todos los criterios de aceptación a continuación:**

1. **Creación de comunidad mediante asistente de 3 pasos:**  
   **Dado que** un usuario autenticado navega a la sección «Comunidades» y se ubica en la tarjeta «Crear nueva comunidad»,  
   **Cuando** ingresa el «Nombre de la comunidad» en el Paso 1 y pulsa «Continuar →», selecciona la tarjeta de tipología (ej. «Barrial») en el Paso 2 y pulsa «Continuar →», ingresa el «Teléfono o contacto» en el Paso 3 y pulsa el botón «Crear Comunidad» (POST /api/comunidades),  
   **Entonces** el sistema guarda el registro con el ownerId del creador, lo vincula en CommunityMember, registra el evento en AuditLog y muestra la comunidad en el listado «Mis Comunidades (Propietario)». **[ESCENARIO IDEAL]**

2. **Invitación de colaboradores con perfiles de permisos granulares:**  
   **Dado que** el propietario abre la gestión de su comunidad e ingresa el correo de un usuario registrado en el formulario de invitación,  
   **Cuando** elige el perfil «Colaborador agrícola», envía la invitación (POST /api/comunidades/:id/invitaciones) y el usuario invitado pulsa el botón «Aceptar» en su bandeja de «Invitaciones Pendientes» (PATCH /api/invitaciones/:id/responder con `{ "action": "ACEPTAR" }`),  
   **Entonces** el sistema cambia la invitación a ACEPTADA, registra los permisos en CommunityMember, lista la comunidad en «Compartidas Conmigo (Colaborador)» y el rol global del invitado sigue siendo USUARIO (no se transfiere el ownerId). **[ESCENARIO IDEAL]**

3. **Asistente usable en cualquier dispositivo:**  
   **Dado que** el usuario abre el asistente «Crear nueva comunidad» desde un celular, una tableta o una computadora,  
   **Cuando** avanza por los 3 pasos,  
   **Entonces** cada paso se muestra completo y sin desbordes, indica en qué paso está (por ejemplo «Paso 2 de 3») y, si falta un dato obligatorio, resalta ese campo con un mensaje que explica cómo completarlo sin borrar lo ya escrito. **[ESCENARIO IDEAL]**

4. **Bloqueo por nombre de comunidad duplicado o falta de propiedad:**  
   **Dado que** un usuario intenta registrar una comunidad con un nombre ya existente, o un colaborador invitado intenta invitar, cambiar permisos o expulsar miembros en una comunidad ajena,  
   **Cuando** pulsa «Crear Comunidad» o envía la solicitud de modificación de miembros al servidor,  
   **Entonces** el sistema rechaza la operación conservando los datos del formulario y muestra «Ya existe una comunidad con ese nombre. Elige un nombre diferente.» (HTTP 409) o «Solo el propietario puede gestionar los accesos de la comunidad.» (HTTP 403). **[ESCENARIO EXCEPCIONAL]**

**Tareas de implementación:**

1. Diseñar los modelos Community, CommunityMember y CommunityInvitation en Prisma con los 11 permisos granulares (2 horas).
2. Codificar los endpoints de comunidades, el ciclo de vida de invitaciones y la validación de ownerId (2,5 horas).
3. Implementar el asistente #community-form de 3 pasos y las bandejas de comunidades (2 horas).
4. Probar la creación, aceptación/rechazo de invitaciones y restricciones de propiedad en test_roles_permissions.mjs (1,5 horas).
5. Separar las rutas y la lógica de comunidades en las capas routes, controllers y services (1 hora).
6. Estandarizar los mensajes 409/403 y el resaltado de campos obligatorios (1 hora).
7. Adaptar el asistente y las bandejas a celular, tableta y escritorio (1 hora).
8. Ejecutar P-004, P-005 y P-006 (incluido el intento de nombre repetido y de gestión ajena) y registrar evidencias (1 hora).

---

## HU-003: Gestionar catálogo oficial de plantas medicinales

| Nro | Título | Prioridad | Estimación |
| :--- | :--- | :---: | :---: |
| HU-003 | Gestionar catálogo oficial de plantas medicinales | Alta | 12,5 horas |

**Historia de usuario:**

**Como** administrador del MSP, **quiero** mantener el catálogo oficial de plantas medicinales en el sistema, **para** ofrecer fichas botánicas y térmicas validadas a las comunidades de siembra.

**Sabré que he terminado cuando se cumplan todos los criterios de aceptación a continuación:**

1. **Registro de planta con asignación automática de señalética térmica:**  
   **Dado que** el Administrador MSP accede a la gestión del catálogo botánico,  
   **Cuando** completa los datos de una especie (nombre científico, común y kichwa, familia, altitudes, ciclo, usos y precauciones), selecciona la cualidad «CALIENTE», marca los suelos compatibles y pulsa guardar (POST /api/plantas),  
   **Entonces** el sistema asigna automáticamente signageColor = «ROJO» (o VERDE/BLANCO si la cualidad es FRIA), persiste la planta con sus suelos en PlantSoil con estado APROBADA y la publica en el catálogo. **[ESCENARIO IDEAL]**

2. **Consulta y filtrado interactivo del catálogo público:**  
   **Dado que** un visitante o usuario se encuentra en la sección «Catálogo Botánico MSP», desde una computadora o un celular,  
   **Cuando** selecciona «Plantas Frías (Señalética Verde/Blanca)» en el filtro térmico, elige un tipo de suelo o escribe en el buscador,  
   **Entonces** la cuadrícula se actualiza inmediatamente mostrando solo plantas APROBADAS con imagen, nombre en kichwa, insignia térmica roja o verde, altitud, ciclo, usos y precauciones, en tarjetas legibles y sin desbordes. **[ESCENARIO IDEAL]**

3. **Validación de rangos de altitud y datos obligatorios:**  
   **Dado que** el Administrador MSP ingresa en el formulario una altitud mínima de 3500 m y una altitud máxima de 2000 m, o deja vacío el nombre científico,  
   **Cuando** envía la solicitud de guardado al servidor (POST /api/plantas),  
   **Entonces** el validador validatePlantPayload rechaza el registro, resalta el campo exacto y muestra «La altitud mínima no puede ser mayor a la máxima. Corrige el rango de altitud.», conservando el resto de datos del formulario. **[ESCENARIO EXCEPCIONAL]**

4. **Edición del catálogo sin rol autorizado:**  
   **Dado que** un usuario con rol USUARIO intenta crear o modificar una planta del catálogo oficial,  
   **Cuando** envía la petición POST /api/plantas o PUT /api/plantas/:id,  
   **Entonces** el servidor responde HTTP 403 con el mensaje «No tienes permisos suficientes para realizar esta acción.» y el catálogo no cambia. **[ESCENARIO EXCEPCIONAL]**

**Tareas de implementación:**

1. Diseñar e implementar las tablas Plant y PlantSoil junto con el script de precarga (seeder) con plantas oficiales del MSP (2,5 horas).
2. Codificar los endpoints GET /api/plantas, POST /api/plantas y PUT /api/plantas/:id con validatePlantPayload (2 horas).
3. Maquetar la galería de plantas y la barra de filtros térmico, de suelo y de búsqueda (2 horas).
4. Probar los filtros combinados, la señalética térmica y el bloqueo de rangos inválidos en tests/domain.test.js (1,5 horas).
5. Agregar a Plant los campos status y cycleMonths y filtrar el catálogo público por APROBADA (1 hora).
6. Mostrar los errores de validación junto al campo con mensajes completos (1 hora).
7. Paginar el catálogo y adaptar las tarjetas a celular, tableta y escritorio (1,5 horas).
8. Ejecutar P-007, P-008 (filtros combinados) y P-009 y registrar evidencias (1 hora).

---

## HU-004: Configurar ficha técnica del huerto físico

| Nro | Título | Prioridad | Estimación |
| :--- | :--- | :---: | :---: |
| HU-004 | Configurar ficha técnica del huerto físico | Alta | 16,5 horas |

**Historia de usuario:**

**Como** propietario de comunidad, **quiero** registrar las características físicas y agronómicas de nuestro huerto real, **para** obtener recomendaciones de plantas compatibles con nuestro tipo de suelo.

**Sabré que he terminado cuando se cumplan todos los criterios de aceptación a continuación:**

1. **Registro del huerto mediante asistente de 3 pasos:**  
   **Dado que** el propietario (o un colaborador con permiso CREATE_GARDENS) abre el formulario «Configurador del Huerto Real»,  
   **Cuando** completa el Paso 1 (comunidad, nombre, provincia, parroquia, dirección, latitud/longitud y orientación) y pulsa «Continuar →», completa el Paso 2 (área en m², diseño arquitectónico y tipo de cerca: CERCA_VIVA, MADERA, MALLA, PIEDRA o NINGUNA) y pulsa «Continuar →», y selecciona en el Paso 3 el tipo de suelo, la fuente de agua y el abono natural y pulsa «Registrar Huerto» (POST /api/huertos),  
   **Entonces** el sistema guarda el huerto en estado PENDIENTE de validación MSP y calcula automáticamente las filas y columnas de su cuadrícula 2D. **[ESCENARIO IDEAL]**

2. **Recomendación instantánea de especies según el tipo de suelo:**  
   **Dado que** el usuario se encuentra en el Paso 3 («Suelo, Agua y Abono») del configurador o visualiza su huerto activo,  
   **Cuando** selecciona un tipo de suelo en el desplegable de suelos (ej. «Arcilloso» o «Arenoso»),  
   **Entonces** el sistema consulta GET /api/plantas?soil=... y muestra las especies recomendadas por la Tabla 1 del MSP 2017 para ese suelo (arcilloso: menta y toronjil; arenoso: salvia, romero y lavanda). **[ESCENARIO IDEAL]**

3. **Asistente adaptable a cualquier dispositivo:**  
   **Dado que** el usuario abre el configurador desde un celular de 360 px, una tableta o una computadora,  
   **Cuando** recorre los 3 pasos,  
   **Entonces** los campos, el selector de cerca con iconos y el recuadro de recomendaciones se ven completos y sin desbordes, y el registro puede completarse en menos de 5 minutos. **[ESCENARIO IDEAL]**

4. **Rechazo por área fuera de límites o coordenadas fuera de Ecuador:**  
   **Dado que** el usuario ingresa en el campo «Área total (m²)» un valor de 0 o 450 (fuera del rango 1–400 m²), o coordenadas fuera del territorio ecuatoriano,  
   **Cuando** intenta avanzar o pulsar «Registrar Huerto»,  
   **Entonces** el validador validateGardenPayload detiene el registro, mantiene las selecciones del formulario y muestra «La superficie debe estar entre 1 m² y 400 m².» o «Las coordenadas deben ubicarse dentro del Ecuador.» junto al campo con error. **[ESCENARIO EXCEPCIONAL]**

**Tareas de implementación:**

1. Diseñar la tabla Garden en Prisma con campos geográficos, agronómicos y dimensiones de matriz (gridRows, gridCols) (2 horas).
2. Codificar validateGardenPayload y los endpoints POST /api/huertos y GET /api/plantas?soil=... (3,5 horas).
3. Construir el asistente de 3 pasos con vista previa de recomendaciones (4 horas).
4. Probar valores límite de área (0, 1, 400, 401 m²) y coordenadas en tests/domain.test.js y test_wizards_clean.mjs (2,5 horas).
5. Ampliar el tipo de cerca a 5 valores manteniendo compatibilidad con los huertos ya registrados (SI/NO) (1 hora).
6. Mostrar los mensajes de error completos junto al campo (1 hora).
7. Adaptar el asistente y el selector de cerca a celular, tableta y escritorio (1 hora).
8. Ejecutar P-010, P-011 y P-012 usando el configurador completo y registrar evidencias (1,5 horas).

---

## HU-005: Asignar cultivos en el tablero del huerto virtual

| Nro | Título | Prioridad | Estimación |
| :--- | :--- | :---: | :---: |
| HU-005 | Asignar cultivos en el tablero del huerto virtual | Alta | 17,5 horas |

**Historia de usuario:**

**Como** colaborador agrícola, **quiero** ubicar nuestras plantas medicinales dentro de una cuadrícula interactiva 2D, **para** visualizar en tiempo real el estado y la cualidad térmica de cada parcela del huerto.

**Sabré que he terminado cuando se cumplan todos los criterios de aceptación a continuación:**

1. **Siembra de cultivo en una casilla libre de la cuadrícula 2D:**  
   **Dado que** el colaborador agrícola, con permiso MANAGE_CROPS, visualiza el «Tablero del Huerto Virtual 2D» y pulsa sobre una casilla vacía «Disponible»,  
   **Cuando** en el modal «Sembrar en Casilla del Huerto Virtual» selecciona la especie, elige la «Técnica de Siembra» (SURCOS, TERRAZAS, CAMELLONES o RECIPIENTES) y la «Forma de Propagación» (SEMILLAS, ESTACAS, ESQUEJES o PLANTULAS) y pulsa «Plantar en Casilla» (POST /api/huertos/:id/cultivos),  
   **Entonces** el sistema crea el cultivo activo en estado PREPARACION y dibuja la tarjeta de la planta en esa coordenada del tablero. **[ESCENARIO IDEAL]**

2. **Visualización cromática, fenológica y filtrado del tablero 2D:**  
   **Dado que** el usuario selecciona un huerto desde un teléfono móvil o una computadora,  
   **Cuando** se carga el tablero o utiliza los filtros de cualidad térmica y de etapa,  
   **Entonces** el sistema muestra en máximo 2,5 segundos las parcelas con su ilustración fenológica, distintivo rojo o verde, barra de progreso y botones «Registrar Labor» e «Historial», sin desbordes en pantallas de 360 px a 1920 px. **[ESCENARIO IDEAL]**

3. **Bloqueo por colisión de cultivo en una casilla ocupada:**  
   **Dado que** la coordenada Fila-A-Col-1 ya tiene un cultivo activo registrado en el huerto,  
   **Cuando** se envía una petición a POST /api/huertos/:id/cultivos intentando ocupar nuevamente Fila-A-Col-1,  
   **Entonces** el servidor rechaza la operación con estado HTTP 409, muestra el mensaje «Ya existe un registro duplicado o la casilla seleccionada ya está ocupada.» y el cultivo original permanece intacto. **[ESCENARIO EXCEPCIONAL]**

4. **Selección incompleta sin excepción no controlada:**  
   **Dado que** el colaborador agrícola pulsa una casilla del tablero y aún no ha elegido una especie en el modal de siembra,  
   **Cuando** pulsa «Plantar en Casilla»,  
   **Entonces** el formulario muestra «Selecciona una especie del catálogo para sembrar en esta casilla.», no se produce la excepción no controlada «selectedPlant is not defined» y la consola del navegador no registra errores. **[ESCENARIO EXCEPCIONAL]**

**Tareas de implementación:**

1. Diseñar el modelo Crop en Prisma con restricción única por casilla y etapas fenológicas (2 horas).
2. Codificar los endpoints POST /api/huertos/:id/cultivos y GET /api/huertos/:id/virtual-grid (3 horas).
3. Construir la matriz del tablero, los filtros rápidos y el modal de siembra (5 horas).
4. Probar la colisión de casillas, el filtrado visual y la responsividad móvil (2 horas).
5. Reemplazar la restricción única por un índice parcial (gardenId, casilla) WHERE active = true (1,5 horas).
6. Corregir la validación de la selección de casilla y especie en el modal de siembra (1,5 horas).
7. Revisar el tablero en celular, tableta, laptop y escritorio (1 hora).
8. Ejecutar la regresión de P-013 a P-015 y PC-005 (1,5 horas).

---

## HU-006: Registrar actividad agrícola con evidencia fotográfica

| Nro | Título | Prioridad | Estimación |
| :--- | :--- | :---: | :---: |
| HU-006 | Registrar actividad agrícola con evidencia fotográfica | Alta | 18,5 horas |

**Historia de usuario:**

**Como** voluntario comunitario, **quiero** reportar mis labores agrícolas diarias subiendo una fotografía desde mi dispositivo, **para** respaldar el cuidado del huerto conforme al calendario lunar andino.

**Sabré que he terminado cuando se cumplan todos los criterios de aceptación a continuación:**

1. **Registro de labor en fase lunar óptima con bonificación 1.25x:**  
   **Dado que** el banner lunar muestra la fase vigente y el voluntario pulsa «Registrar Labor» sobre una tarjeta del tablero abriendo el modal de actividad,  
   **Cuando** selecciona una «Labor Agrícola» compatible con la fase actual, escribe una descripción, adjunta una foto JPG/PNG/WEBP de hasta 5 MB y pulsa «Enviar Evidencia» (POST /api/cultivos/:id/actividades),  
   **Entonces** el sistema guarda el registro en estado PENDIENTE con factor 1.25 y muestra una notificación informando la bonificación lunar del +25 %. **[ESCENARIO IDEAL]**

2. **Registro de labor fuera de fase lunar con retroalimentación educativa:**  
   **Dado que** el voluntario abre el modal de actividad durante una fase lunar no óptima para la labor elegida (ej. «Siembra» durante YANA_KILLA),  
   **Cuando** el selector de labor evalúa la fase y el usuario pulsa «Enviar Evidencia» con su fotografía válida,  
   **Entonces** el aviso lunar explica la recomendación ancestral del MSP y el servidor guarda la actividad con optimalLunarMatch = false y lunarFactor = 1.00. **[ESCENARIO IDEAL]**

3. **Captura de evidencia desde el celular:**  
   **Dado que** el voluntario abre «Registrar Labor» desde un celular,  
   **Cuando** pulsa el campo de fotografía,  
   **Entonces** el sistema ofrece abrir la cámara trasera (capture="environment"), el modal se adapta a la pantalla sin desbordes y muestra una vista previa de la foto antes de enviarla. **[ESCENARIO IDEAL]**

4. **Rechazo de envíos sin fotografía, mayores a 5 MB o con firma binaria inválida:**  
   **Dado que** el voluntario se encuentra en el modal «Registrar Actividad y Foto de Evidencia»,  
   **Cuando** intenta pulsar «Enviar Evidencia» sin adjuntar imagen, subiendo un archivo .pdf/.exe renombrado o una foto mayor a 5 MB,  
   **Entonces** Multer y validateImageMagicBytes bloquean la subida y el modal muestra un mensaje completo en lugar de códigos técnicos (por ejemplo «La fotografía supera el tamaño máximo permitido de 5 MB. Reduce su tamaño o selecciona otra imagen (JPG, PNG o WEBP).» en vez de «Error 413»), sin guardar el registro ni borrar la labor y las notas escritas. **[ESCENARIO EXCEPCIONAL]**

**Tareas de implementación:**

1. Diseñar el modelo Activity en Prisma y programar calculateAndeanLunarPhase y evaluateLunarCompliance en src/domain.js (3,5 horas).
2. Configurar Multer (límite 5 MB) y el validador validateImageMagicBytes para POST /api/cultivos/:id/actividades (4 horas).
3. Implementar el banner lunar y el modal de actividad con atributo capture="environment" (4 horas).
4. Probar actividades en fase, fuera de fase y bloqueo de archivos inválidos en tests/ (2,5 horas).
5. Traducir los errores 400/413 de Multer a los mensajes del Contrato §3.7 (1 hora).
6. Mover la lógica de actividades a la capa services y agregar la vista previa de la foto (1 hora).
7. Adaptar el modal de actividad a celular y tableta (1 hora).
8. Ejecutar P-016, P-017, P-018 y PC-002 y registrar evidencias (1,5 horas).

---

## HU-007: Evaluar evidencias agrícolas para el ranking nacional

| Nro | Título | Prioridad | Estimación |
| :--- | :--- | :---: | :---: |
| HU-007 | Evaluar evidencias agrícolas para el ranking nacional | Alta | 18,5 horas |

**Historia de usuario:**

**Como** evaluador autorizado, **quiero** calificar los huertos y las evidencias fotográficas enviadas por los voluntarios, **para** acreditar sus puntos y actualizar el Ranking Nacional Justo.

**Sabré que he terminado cuando se cumplan todos los criterios de aceptación a continuación:**

1. **Aprobación de evidencia, acreditación de puntos y ascenso de nivel:**  
   **Dado que** el propietario de la comunidad o el Administrador MSP visualiza la bandeja «Evidencias Fotográficas Pendientes»,  
   **Cuando** revisa la fotografía de una labor de otra persona y pulsa el botón verde «Aprobar Evidencia» (PATCH /api/actividades/:id/validar-maestro con decision = «APROBADA»),  
   **Entonces** el sistema ejecuta una transacción que cambia el estado a APROBADA, suma los puntos al voluntario con su factor lunar, actualiza su nivel si supera el umbral (100 o 300 pts), desbloquea insignias y recalcula el Puntaje de Ranking Justo (PRJ). **[ESCENARIO IDEAL]**

2. **Aprobación de huerto por el MSP y publicación en el Ranking Nacional Justo:**  
   **Dado que** el Administrador MSP ingresa a la sección «Moderación» y revisa «Huertos Pendientes de Apertura (Admin MSP)»,  
   **Cuando** pulsa el botón «Aprobar Huerto» (PATCH /api/huertos/:id/validar-msp) y luego consulta la pestaña «Ranking Nacional»,  
   **Entonces** el huerto pasa a estado ACTIVO, se registra GARDEN_VALIDATED_MSP en AuditLog y el huerto aparece en la tabla del Ranking Nacional ordenada de mayor a menor según su PRJ, legible también en celular. **[ESCENARIO IDEAL]**

3. **Prevención de autovalidación y rechazo sin observación:**  
   **Dado que** un evaluador intenta pulsar «Aprobar» sobre una evidencia subida por él mismo, o intenta rechazar una actividad dejando vacío el motivo de observación,  
   **Cuando** el servidor procesa la solicitud en PATCH /api/actividades/:id/validar-maestro,  
   **Entonces** el sistema rechaza la transacción sin alterar los puntajes y muestra «Prohibido autovalidar tus propias evidencias.» o «Debe ingresar una observación obligatoria al rechazar la evidencia.» **[ESCENARIO EXCEPCIONAL]**

4. **Doble calificación simultánea:**  
   **Dado que** dos evaluadores autorizados abren la misma evidencia PENDIENTE al mismo tiempo,  
   **Cuando** ambos pulsan «Aprobar Evidencia»,  
   **Entonces** solo la primera aprobación se procesa, la segunda recibe «Esta evidencia ya fue evaluada.» (HTTP 409) y los puntos se acreditan una única vez. **[ESCENARIO EXCEPCIONAL]**

**Tareas de implementación:**

1. Codificar en src/domain.js las funciones calculateLevel, calculateActivityPoints y calculatePRJ (3,5 horas).
2. Programar los endpoints transaccionales PATCH /api/huertos/:id/validar-msp, PATCH /api/actividades/:id/validar-maestro y GET /api/ranking con registro en AuditLog (4 horas).
3. Maquetar la vista de moderación y la tabla del Ranking Nacional (4 horas).
4. Probar el bloqueo de autovalidación, la concurrencia y el cálculo de PRJ en test_audit_concurrency.mjs (2,5 horas).
5. Mover la validación a la capa services con transacción y control de doble calificación (1 hora).
6. Estandarizar los mensajes 403/409 de la bandeja de validación (1 hora).
7. Adaptar la bandeja de moderación y la tabla del ranking a celular y tableta (1 hora).
8. Ejecutar P-019 a P-021 y PC-008 y registrar evidencias (1,5 horas).

---

## HU-008: Visualizar Mapa del Ecuador con huertos medicinales activos y filtros

| Nro | Título | Prioridad | Estimación |
| :--- | :--- | :---: | :---: |
| HU-008 | Visualizar Mapa del Ecuador con huertos medicinales activos y filtros | Alta | 10 horas |

**Historia de usuario:**

**Como** voluntario comunitario, **quiero** ver en un mapa del Ecuador los huertos medicinales activos y filtrarlos por provincia, suelo y estado, **para** conocer dónde existen huertos, inspirarme y coordinar el apoyo territorial.

**Sabré que he terminado cuando se cumplan todos los criterios de aceptación a continuación:**

1. **Visualización pública de huertos:**  
   **Dado que** existen huertos ACTIVOS con coordenadas válidas,  
   **Cuando** cualquier persona abre «Mapa del Ecuador»,  
   **Entonces** el sistema consulta GET /api/huertos/mapa y muestra un pin por huerto en su ubicación real junto con una leyenda, sin requerir sesión. **[ESCENARIO IDEAL]**

2. **Filtros y ficha emergente:**  
   **Dado que** el mapa está cargado,  
   **Cuando** el usuario filtra por provincia (por ejemplo Pichincha) o suelo y luego pulsa un pin,  
   **Entonces** sólo quedan los pines que cumplen el filtro y se abre una ficha con nombre, comunidad, provincia/parroquia, área, suelo, cerca, estado y número de cultivos activos. **[ESCENARIO IDEAL]**

3. **Sin resultados o coordenadas inválidas:**  
   **Dado que** un filtro no tiene coincidencias o un huerto tiene coordenadas fuera del Ecuador,  
   **Cuando** se carga el mapa,  
   **Entonces** se muestra el mensaje «No hay huertos que coincidan con los filtros seleccionados» y el huerto inválido se omite sin romper el mapa ni la consola. **[ESCENARIO EXCEPCIONAL]**

**Tareas de implementación:**

1. Diseñar el componente de mapa y leyenda responsivos (2,5 horas).
2. Codificar GET /api/huertos/mapa con filtros (optionalAuth) (2 horas).
3. Implementar pines, filtros y ficha emergente (sin CDN externos por la CSP) (3 horas).
4. Incluir validación de coordenadas y mensaje de lista vacía (1 hora).
5. Probar el caso P-022 en celular y escritorio (1,5 horas).

---

## HU-009: Aceptar obligatoriamente términos, uso de datos personales y reglas del foro al registrarse

| Nro | Título | Prioridad | Estimación |
| :--- | :--- | :---: | :---: |
| HU-009 | Aceptar obligatoriamente términos, uso de datos personales y reglas del foro al registrarse | Alta | 7 horas |

**Historia de usuario:**

**Como** voluntario comunitario, **quiero** leer y aceptar los términos y condiciones, la política de uso de datos personales y las reglas de participación del foro, **para** saber cómo se usará mi información y qué reglas debo cumplir antes de participar.

**Sabré que he terminado cuando se cumplan todos los criterios de aceptación a continuación:**

1. **Registro con los 3 consentimientos:**  
   **Dado que** el voluntario completa el formulario de registro,  
   **Cuando** abre cada documento con «Leer documento», marca las 3 casillas y pulsa «Crear cuenta»,  
   **Entonces** el sistema crea la cuenta (HTTP 201) y guarda acceptedTermsAt, acceptedPrivacyAt y acceptedForumRulesAt con la fecha y hora. **[ESCENARIO IDEAL]**

2. **Lectura de los documentos legales:**  
   **Dado que** el voluntario está en el registro o en el pie de página,  
   **Cuando** pulsa el enlace de cualquiera de los 3 documentos,  
   **Entonces** se abre un modal accesible con el texto completo de TEXTOS_LEGALES_Y_FUENTES_V2.md, su versión y fecha de vigencia. **[ESCENARIO IDEAL]**

3. **Falta algún consentimiento:**  
   **Dado que** el voluntario deja sin marcar al menos una de las 3 casillas,  
   **Cuando** pulsa «Crear cuenta»,  
   **Entonces** la cuenta no se crea, el servidor responde HTTP 400 con el mensaje «Debes aceptar los términos y condiciones, la política de uso de datos personales y las reglas de participación del foro para registrarte.» y el formulario conserva los datos. **[ESCENARIO EXCEPCIONAL]**

**Tareas de implementación:**

1. Agregar los 3 campos de fecha de aceptación al modelo User (migración aditiva) (1 hora).
2. Validar los 3 consentimientos en POST /api/auth/register (1,5 horas).
3. Diseñar las 3 casillas y el modal de lectura (2 horas).
4. Incorporar los textos legales aprobados por la Analista (1 hora).
5. Probar los casos P-001 y P-023 (1,5 horas).

---

## HU-010: Registrar las 8 actividades con evidencias (preparación, siembra, cuidados de crecimiento, baño de las plantas, cosecha, limpieza, secado y empaquetado) y horas trabajadas acordes al calendario lunar

| Nro | Título | Prioridad | Estimación |
| :--- | :--- | :---: | :---: |
| HU-010 | Registrar las 8 actividades con evidencias (preparación, siembra, cuidados de crecimiento, baño de las plantas, cosecha, limpieza, secado y empaquetado) y horas trabajadas acordes al calendario lunar | Alta | 10,5 horas |

**Historia de usuario:**

**Como** voluntario comunitario, **quiero** registrar las 8 actividades del huerto (preparación, siembra, cuidados de crecimiento, baño de las plantas, cosecha, limpieza, secado y empaquetado) con su evidencia fotográfica y las horas trabajadas, **para** documentar el ciclo completo del huerto según el calendario lunar y los saberes ancestrales.

**Sabré que he terminado cuando se cumplan todos los criterios de aceptación a continuación:**

1. **Registro de una labor nueva con horas:**  
   **Dado que** el voluntario abre «Registrar labor» en un cultivo activo,  
   **Cuando** elige BANO_PLANTAS, ingresa 2.5 horas y adjunta una foto válida,  
   **Entonces** la actividad se guarda (HTTP 201) con task = BANO_PLANTAS y hoursWorked = 2.5, y aparece en la bitácora con su orientación lunar. **[ESCENARIO IDEAL]**

2. **Orientación ancestral por labor:**  
   **Dado que** el voluntario selecciona LIMPIEZA, SECADO o EMPAQUETADO,  
   **Cuando** revisa el formulario,  
   **Entonces** el sistema muestra la recomendación del MSP (por ejemplo «Secar a la sombra de 10 a 15 días» o «Empacar en fundas de 100 g») y registra la labor con su evidencia. **[ESCENARIO IDEAL]**

3. **Horas fuera de rango o labor inválida:**  
   **Dado que** el voluntario ingresa 0, 0.1 o 15 horas o envía un tipo de labor inexistente,  
   **Cuando** guarda,  
   **Entonces** el sistema responde HTTP 400 indicando el campo y el rango («Las horas trabajadas deben estar entre 0.25 y 12») sin perder la foto ni las notas. **[ESCENARIO EXCEPCIONAL]**

**Tareas de implementación:**

1. Ampliar el enum TaskType (BANO_PLANTAS, LIMPIEZA, SECADO, EMPAQUETADO) y Activity.hoursWorked (1,5 horas).
2. Actualizar las reglas lunares por labor en domain.js (2 horas).
3. Ajustar el endpoint de actividades (multipart, horas) (2 horas).
4. Diseñar el selector de las 8 labores con iconos y consejos del MSP (2,5 horas).
5. Incluir validación del rango de horas (1 hora).
6. Probar el caso P-024 (1,5 horas).

---

## HU-011: Visualizar huerto virtual 2D con tipo de huerto, tipo de cerca, ciclo de crecimiento visible y estilo visual «jugable»

| Nro | Título | Prioridad | Estimación |
| :--- | :--- | :---: | :---: |
| HU-011 | Visualizar huerto virtual 2D con tipo de huerto, tipo de cerca, ciclo de crecimiento visible y estilo visual «jugable» | Alta | 10 horas |

**Historia de usuario:**

**Como** colaborador agrícola, **quiero** ver un huerto virtual atractivo que refleje el tipo de huerto, el tipo de cerca, las plantas sembradas y su etapa de crecimiento, **para** entender de un vistazo el estado real del huerto y sentirme motivado a cuidarlo.

**Sabré que he terminado cuando se cumplan todos los criterios de aceptación a continuación:**

1. **Representación de tipo de huerto y cerca:**  
   **Dado que** un huerto tiene tipo TIERRA y cerca CERCA_VIVA,  
   **Cuando** el usuario abre el huerto virtual,  
   **Entonces** el tablero muestra el indicador del tipo de huerto y el borde visual de la cerca (clase .fence-CERCA_VIVA), distinto de MADERA, MALLA, PIEDRA o NINGUNA. **[ESCENARIO IDEAL]**

2. **Ciclo de crecimiento visible y estilo jugable:**  
   **Dado que** el huerto tiene cultivos activos,  
   **Cuando** se renderiza el tablero en modo comunidad (kp-mode-community),  
   **Entonces** cada casilla muestra la imagen de la planta, su borde térmico y una barra de progreso de la etapa (PREPARACION 25 %, SIEMBRA 50 %, CRECIMIENTO 75 %, COSECHA 100 %). **[ESCENARIO IDEAL]**

3. **Huerto histórico V1 o planta sin imagen:**  
   **Dado que** un huerto antiguo guarda la cerca como SI o NO, o una planta no tiene imagen,  
   **Cuando** se abre el tablero,  
   **Entonces** SI se muestra como madera, NO como sin cerca y la planta usa la imagen de respaldo, sin errores en la consola. **[ESCENARIO EXCEPCIONAL]**

**Tareas de implementación:**

1. Definir con el Diseñador las clases .fence-*, .stage-* y .kp-growth-bar (1,5 horas).
2. Ampliar GET /virtual-grid con architecture, fence y etapa (1,5 horas).
3. Implementar el tablero con cerca, etapas e imágenes (4 horas).
4. Incluir compatibilidad SI/NO e imagen de respaldo (1 hora).
5. Probar el caso P-025 en 4 tamaños de pantalla (2 horas).

---

## HU-012: Participar en gamificación integral (misiones, retos, actividades completadas, horas trabajadas, puntos, niveles y rankings)

| Nro | Título | Prioridad | Estimación |
| :--- | :--- | :---: | :---: |
| HU-012 | Participar en gamificación integral (misiones, retos, actividades completadas, horas trabajadas, puntos, niveles y rankings) | Alta | 11 horas |

**Historia de usuario:**

**Como** voluntario comunitario, **quiero** cumplir misiones y retos, sumar actividades completadas y horas trabajadas, ganar puntos, subir de nivel y ver mi posición en los rankings, **para** mantenerme motivado a cuidar el huerto junto con mi comunidad.

**Sabré que he terminado cuando se cumplan todos los criterios de aceptación a continuación:**

1. **Puntos por actividad y horas trabajadas:**  
   **Dado que** un evaluador distinto aprueba una actividad con 3 horas trabajadas,  
   **Cuando** se procesa la aprobación,  
   **Entonces** el voluntario recibe los puntos de la labor con el factor lunar más la bonificación por horas (+2 pts por hora, tope +8 pts por jornada) y su barra XP se actualiza con una animación de logro y su perfil suma 1 actividad completada y 3 horas trabajadas. **[ESCENARIO IDEAL]**

2. **Misiones, retos e insignias:**  
   **Dado que** el voluntario tiene una misión activa (por ejemplo «Registra 3 riegos esta semana»),  
   **Cuando** completa el objetivo,  
   **Entonces** la tarjeta de misión marca el reto como cumplido, acredita la recompensa una sola vez y, si corresponde, desbloquea la insignia o el nuevo nivel. **[ESCENARIO IDEAL]**

3. **Ranking Justo actualizado:**  
   **Dado que** se acreditaron puntos validados en un huerto ACTIVO,  
   **Cuando** cualquier persona abre «Ranking justo»,  
   **Entonces** el PRJ (puntos validados ÷ cultivos activos) se muestra recalculado y ordenado. **[ESCENARIO IDEAL]**

4. **Reclamo duplicado o actividad no aprobada:**  
   **Dado que** el voluntario intenta reclamar dos veces la misma recompensa o la actividad aún está PENDIENTE o RECHAZADA,  
   **Cuando** se procesa,  
   **Entonces** no se suman puntos y se muestra un mensaje claro («Esta recompensa ya fue reclamada»). **[ESCENARIO EXCEPCIONAL]**

**Tareas de implementación:**

1. Documentar en domain.js la fórmula de horas, misiones y retos (2 horas).
2. Codificar la acreditación transaccional y los endpoints de misiones/retos (3 horas).
3. Diseñar la barra XP, las tarjetas de misión y las insignias (3 horas).
4. Incluir la protección contra doble reclamo (1 hora).
5. Probar el caso P-026 (2 horas).

---

## HU-013: Participar y moderar el foro comunitario «La Asamblea» con reportes y control administrativo

| Nro | Título | Prioridad | Estimación |
| :--- | :--- | :---: | :---: |
| HU-013 | Participar y moderar el foro comunitario «La Asamblea» con reportes y control administrativo | Alta | 9,5 horas |

**Historia de usuario:**

**Como** usuario registrado, **quiero** publicar y comentar en el foro «La Asamblea» y reportar el contenido inadecuado, **para** compartir saberes en un espacio respetuoso, en el que el Administrador MSP modera lo reportado.

**Sabré que he terminado cuando se cumplan todos los criterios de aceptación a continuación:**

1. **Publicar y comentar:**  
   **Dado que** el usuario aceptó las reglas del foro al registrarse,  
   **Cuando** publica un tema o comenta en «La Asamblea»,  
   **Entonces** su aporte aparece con su nombre, nivel y fecha. **[ESCENARIO IDEAL]**

2. **Reporte y moderación auditada:**  
   **Dado que** el usuario reporta un tema con un motivo de al menos 8 caracteres,  
   **Cuando** el Administrador MSP lo revisa y elige OCULTAR, ELIMINAR, CERRAR_HILO o DESCARTAR con una nota,  
   **Entonces** la acción se aplica, el contenido oculto deja de verse para los usuarios comunes y se registran FORUM_REPORT_CREATED y FORUM_REPORT_REVIEWED en AuditLog. **[ESCENARIO IDEAL]**

3. **Reporte inválido o moderación sin permiso:**  
   **Dado que** un usuario envía un reporte con un motivo de menos de 8 caracteres, o un USUARIO intenta abrir la bandeja de moderación,  
   **Cuando** se envía la petición,  
   **Entonces** el sistema responde 400 indicando la longitud mínima o 403 con el mensaje estándar. **[ESCENARIO EXCEPCIONAL]**

**Tareas de implementación:**

1. Agregar hidden/hiddenReason y el modelo ForumReport (1,5 horas).
2. Codificar los endpoints de reportes y moderación con AuditLog (3 horas).
3. Diseñar el botón «Reportar» y la bandeja de moderación (estilo MSP) (2,5 horas).
4. Incluir validaciones y filtrado de contenido oculto (1 hora).
5. Probar el caso P-027 (1,5 horas).

---

## HU-014: Gestionar bodega comunitaria «El Resguardo» (herramientas, implementos, semillas, abonos y secado postcosecha)

| Nro | Título | Prioridad | Estimación |
| :--- | :--- | :---: | :---: |
| HU-014 | Gestionar bodega comunitaria «El Resguardo» (herramientas, implementos, semillas, abonos y secado postcosecha) | Media | 8 horas |

**Historia de usuario:**

**Como** propietario de comunidad, **quiero** registrar herramientas, implementos, semillas y abonos con sus entradas y salidas, y controlar los lotes en secado, **para** saber con qué recursos contamos y conservar las plantas cosechadas según el MSP.

**Sabré que he terminado cuando se cumplan todos los criterios de aceptación a continuación:**

1. **Registro por categoría y movimientos:**  
   **Dado que** el usuario abre «El Resguardo»,  
   **Cuando** registra un ítem en una de las 4 categorías (HERRAMIENTAS, IMPLEMENTOS, SEMILLAS o ABONOS) y luego una SALIDA de 2 unidades de un stock de 5,  
   **Entonces** el stock queda en 3 y el movimiento queda en el historial. **[ESCENARIO IDEAL]**

2. **Lote de secado y etiqueta de 100 g:**  
   **Dado que** se cosechó una planta,  
   **Cuando** el usuario registra un lote de secado y lo marca como FINALIZADO,  
   **Entonces** el sistema genera la etiqueta de 100 g con la especie, la cualidad cálida o fría, la fecha de empaque y la caducidad (6 meses Costa/Amazonía, 12 meses Sierra). **[ESCENARIO IDEAL]**

3. **Salida mayor que el stock:**  
   **Dado que** el stock disponible es 3,  
   **Cuando** el usuario intenta registrar una SALIDA de 10,  
   **Entonces** el sistema la rechaza con el mensaje «Stock insuficiente: hay 3 unidades disponibles» y el stock nunca queda negativo. **[ESCENARIO EXCEPCIONAL]**

**Tareas de implementación:**

1. Agregar la categoría IMPLEMENTOS en domain.js (0,5 horas).
2. Revisar los endpoints de inventario, movimientos y secado (transaccionales) (2,5 horas).
3. Diseñar la vista de bodega por categorías y la etiqueta imprimible (2,5 horas).
4. Incluir la validación de stock no negativo (1 hora).
5. Probar el caso P-028 (1,5 horas).

---

## HU-015: Consultar saberes ancestrales, usos medicinales de plantas y fuentes de información oficiales

| Nro | Título | Prioridad | Estimación |
| :--- | :--- | :---: | :---: |
| HU-015 | Consultar saberes ancestrales, usos medicinales de plantas y fuentes de información oficiales | Alta | 6 horas |

**Historia de usuario:**

**Como** voluntario comunitario, **quiero** aprender sobre los saberes ancestrales, el calendario lunar, los usos medicinales de las plantas y consultar las fuentes oficiales, **para** cuidar el huerto con respeto cultural y confiar en la información que recibo.

**Sabré que he terminado cuando se cumplan todos los criterios de aceptación a continuación:**

1. **Sección educativa de saberes:**  
   **Dado que** cualquier persona abre «Saberes»,  
   **Cuando** navega la sección,  
   **Entonces** encuentra los temas de medicina ancestral, plantas cálidas y frías, calendario lunar, baño de las plantas, recolección ética, secado y empaquetado, en lenguaje claro y con términos kichwa traducidos. **[ESCENARIO IDEAL]**

2. **Usos medicinales con advertencia:**  
   **Dado que** el usuario abre la ficha de una planta,  
   **Cuando** revisa sus usos,  
   **Entonces** ve los usos tradicionales, las precauciones y el aviso «La información es educativa y no sustituye la consulta médica». **[ESCENARIO IDEAL]**

3. **Fuentes de información:**  
   **Dado que** el usuario abre «Fuentes»,  
   **Cuando** consulta la lista,  
   **Entonces** ve las referencias formales (MSP 2017, MAIS-FCI, Acuerdo Ministerial 244, LOPDP, ISO/IEC 25010:2023 y atribución botánica) con enlaces verificables. **[ESCENARIO IDEAL]**

4. **Contenido no disponible:**  
   **Dado que** una ficha no tiene usos registrados o un enlace de fuente no responde,  
   **Cuando** el usuario la consulta,  
   **Entonces** se muestra «Información en revisión por el MSP» en lugar de un espacio vacío o un error. **[ESCENARIO EXCEPCIONAL]**

**Tareas de implementación:**

1. Diseñar las secciones «Saberes» y «Fuentes» con estilo accesible (2 horas).
2. Incorporar los textos de TEXTOS_LEGALES_Y_FUENTES_V2.md (1,5 horas).
3. Mostrar la advertencia en las fichas de plantas (1 hora).
4. Incluir los mensajes de contenido pendiente (0,5 horas).
5. Probar el caso P-029 y el contraste (PC-004) (1 hora).

---

## HU-016: Cumplir requisitos no funcionales priorizados de ISO/IEC 25010:2023 (interacción/jugabilidad, fiabilidad, seguridad, mantenibilidad y adaptabilidad multi-dispositivo)

| Nro | Título | Prioridad | Estimación |
| :--- | :--- | :---: | :---: |
| HU-016 | Cumplir requisitos no funcionales priorizados de ISO/IEC 25010:2023 (interacción/jugabilidad, fiabilidad, seguridad, mantenibilidad y adaptabilidad multi-dispositivo) | Alta | 13 horas |

**Historia de usuario:**

**Como** administrador del MSP, **quiero** que la aplicación sea fácil de operar, proteja contra errores, sea atractiva, inclusiva, fiable, segura, mantenible y adaptable a cualquier dispositivo, **para** ofrecer a las comunidades un servicio confiable que puedan usar sin dificultades desde cualquier lugar del país.

**Sabré que he terminado cuando se cumplan todos los criterios de aceptación a continuación:**

1. **Capacidad de interacción:**  
   **Dado que** un usuario nuevo usa la aplicación,  
   **Cuando** realiza las tareas principales,  
   **Entonces** llega a cada función en ≤ 3 clics, ve mensajes de error completos (causa + acción), percibe el estilo «jugable» en la comunidad y formal en la vista MSP, y el texto cumple un contraste ≥ 4.5:1 (RNF-INT-03 a RNF-INT-06). **[ESCENARIO IDEAL]**

2. **Fiabilidad y seguridad:**  
   **Dado que** se ejecutan los casos P-001 a P-031,  
   **Cuando** se revisa la consola y las respuestas,  
   **Entonces** no hay errores no controlados, /api/health responde 200, las contraseñas están cifradas, las rutas protegidas devuelven 401/403 y no se aceptan autovalidaciones (RNF-FIA-01, RNF-FIA-02, RNF-SEG-01 a RNF-SEG-03). **[ESCENARIO IDEAL]**

3. **Mantenibilidad y flexibilidad:**  
   **Dado que** un desarrollador revisa el código y un evaluador usa 4 dispositivos y 2 navegadores,  
   **Cuando** analiza la estructura y la interfaz,  
   **Entonces** encuentra capas y módulos separados, código comentado, pruebas ejecutables con npm y una interfaz sin desbordes de 360 px a 1920 px (RNF-MAN-01 a RNF-MAN-05, RNF-FLE-01, RNF-FLE-02). **[ESCENARIO IDEAL]**

4. **Fallo de red o del servidor:**  
   **Dado que** el servidor no responde o devuelve 500,  
   **Cuando** el usuario realiza una acción,  
   **Entonces** ve «Ocurrió un error interno al procesar tu solicitud. Intenta nuevamente en unos momentos.», la aplicación no se congela y sus datos se conservan. **[ESCENARIO EXCEPCIONAL]**

**Tareas de implementación:**

1. Refactorizar el backend en capas y el frontend en módulos (4 horas).
2. Estandarizar los mensajes de error y el manejador global (2 horas).
3. Aplicar los modos visuales comunidad/MSP y revisar el contraste (2 horas).
4. Revisar la responsividad en 4 dispositivos y 2 navegadores (2 horas).
5. Ejecutar PC-001 a PC-014 y registrar evidencias (3 horas).

---

## HU-017: Proponer nuevas especies medicinales desde la comunidad para revisión y autorización del Administrador MSP

| Nro | Título | Prioridad | Estimación |
| :--- | :--- | :---: | :---: |
| HU-017 | Proponer nuevas especies medicinales desde la comunidad para revisión y autorización del Administrador MSP | Media | 8 horas |

**Historia de usuario:**

**Como** usuario registrado, **quiero** proponer una planta medicinal que conozco y que no está en el catálogo, **para** que el Administrador MSP la revise y, si la aprueba, todas las comunidades puedan usarla.

**Sabré que he terminado cuando se cumplan todos los criterios de aceptación a continuación:**

1. **Envío de la propuesta:**  
   **Dado que** un USUARIO autenticado completa el formulario «Proponer planta» con nombre común, nombre científico, cualidad térmica, usos y precauciones,  
   **Cuando** lo envía,  
   **Entonces** la planta se crea con estado PENDIENTE y sin verificar, y el usuario ve «Propuesta enviada al Administrador MSP para validación técnica.». **[ESCENARIO IDEAL]**

2. **Aprobación por el Administrador MSP:**  
   **Dado que** existen propuestas PENDIENTES,  
   **Cuando** el Administrador MSP aprueba una,  
   **Entonces** la planta pasa a APROBADA y verificada, registra quién la revisó, aparece en el catálogo público y se guarda el evento en AuditLog. **[ESCENARIO IDEAL]**

3. **Rechazo sin motivo o planta pendiente visible:**  
   **Dado que** el Administrador intenta rechazar una propuesta sin escribir el motivo, o un visitante consulta el catálogo,  
   **Cuando** se procesa la acción,  
   **Entonces** el rechazo se bloquea pidiendo el motivo y las plantas PENDIENTES o RECHAZADAS no aparecen en el catálogo público. **[ESCENARIO EXCEPCIONAL]**

**Tareas de implementación:**

1. Agregar PlantStatus y los campos proposedById/reviewedById/reviewNote (1 hora).
2. Codificar POST /api/plantas/propuestas y PATCH /api/admin/plantas/:id/autorizar (2,5 horas).
3. Diseñar el formulario de propuesta y la bandeja de autorización (2 horas).
4. Incluir el motivo obligatorio y el filtro por estado (1 hora).
5. Probar el caso P-030 (1,5 horas).

---

## HU-018: Gestionar el mini-catálogo dinámico del huerto (duración por ciclo, finalización de cosecha, historial preservado y rotación de casilla con nueva especie recomendada)

| Nro | Título | Prioridad | Estimación |
| :--- | :--- | :---: | :---: |
| HU-018 | Gestionar el mini-catálogo dinámico del huerto (duración por ciclo, finalización de cosecha, historial preservado y rotación de casilla con nueva especie recomendada) | Media | 9 horas |

**Historia de usuario:**

**Como** colaborador agrícola, **quiero** ver la duración del ciclo de cada planta, finalizar su cosecha conservando el historial y rotar la casilla con una nueva especie recomendada, **para** manejar plantas con ciclos de distinta duración sin perder el trabajo ni los puntos acumulados.

**Sabré que he terminado cuando se cumplan todos los criterios de aceptación a continuación:**

1. **Duración del ciclo por especie:**  
   **Dado que** el huerto tiene cultivos de distinta duración (por ejemplo menta de ciclo corto y romero de ciclo largo),  
   **Cuando** el colaborador agrícola abre la pestaña «Cultivos activos»,  
   **Entonces** cada casilla muestra la duración del ciclo de su especie (cycleMonths), el tiempo restante y la marca «Lista para cosechar» al cumplirse el ciclo. **[ESCENARIO IDEAL]**

2. **Finalización de la cosecha y rotación de casilla:**  
   **Dado que** un cultivo terminó su ciclo,  
   **Cuando** el colaborador agrícola pulsa «Finalizar y rotar», escribe una nota y elige una nueva especie recomendada para el suelo,  
   **Entonces** el cultivo actual queda archivado (active = false, finishedAt) con todas sus actividades y puntos, y se crea un nuevo cultivo activo en la misma casilla, en una sola transacción. **[ESCENARIO IDEAL]**

3. **Historial de ciclos:**  
   **Dado que** el huerto tiene cultivos archivados,  
   **Cuando** el usuario abre la pestaña «Historial»,  
   **Entonces** ve los ciclos anteriores ordenados del más reciente al más antiguo, con la planta, la fecha de cierre y el número de evidencias aprobadas. **[ESCENARIO IDEAL]**

4. **Rotación sin permiso o falla parcial:**  
   **Dado que** un usuario sin MANAGE_CROPS intenta rotar, o falla la creación del nuevo cultivo,  
   **Cuando** se procesa la petición,  
   **Entonces** el sistema responde 403 o revierte toda la transacción, sin perder el cultivo original ni sus puntos. **[ESCENARIO EXCEPCIONAL]**

**Tareas de implementación:**

1. Agregar active/finishedAt/rotationNote en Crop y el índice parcial (1 hora).
2. Codificar POST /cultivos/:cropId/rotar y GET /cultivos/historial (3 horas).
3. Diseñar las pestañas del huerto, la insignia de ciclo y las tarjetas de historial (2,5 horas).
4. Incluir la transacción y la validación de permisos (1 hora).
5. Probar el caso P-031 (1,5 horas).
