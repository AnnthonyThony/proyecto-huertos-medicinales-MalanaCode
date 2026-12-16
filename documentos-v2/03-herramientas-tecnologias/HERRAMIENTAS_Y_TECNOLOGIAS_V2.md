# Herramientas y Tecnologías — Kawsapacha V2

Este documento consolida el stack real, la arquitectura modular y la verificación técnica de **Backend** (Mateo Yaguari) y **Frontend** (Lenin Jerez) para la Versión 2.

---

## 1. Backend y Datos — Mateo Yaguari

La modularizacion final se ensambla desde `src/server.js` y separa `config`, `middlewares`, `routes`, `controllers` y `services`; `api.routes.js` conserva solo compatibilidad legacy durante la transicion. La migracion `00000000000000_baseline_v1` permite actualizar instalaciones V1 sin perder datos antes de aplicar `20261215000000_backend_v2_contract`.

Kawsapacha V2 usa Node.js 20+ (objetivo Node.js 22), Express 4, PostgreSQL 16 y Prisma 6. El acceso a datos se ejecuta mediante migraciones SQL aditivas y el cliente Prisma generado desde `codigo-v2/prisma/schema.prisma`.

La migración `20261215000000_backend_v2_contract` incorpora consentimientos de registro, propuestas de plantas, rotación histórica de cultivos, actividades con horas, moderación del foro e índices para una sola casilla activa. No elimina registros históricos.

## Seguridad y calidad

La API mantiene JWT en cookie HttpOnly, bcryptjs, Helmet con CSP `script-src 'self'`, limitación de solicitudes de autenticación, control de roles/permisos, validación de archivos y bitácora `AuditLog`. El middleware centralizado devuelve errores JSON claros, incluidos conflictos de Prisma y archivos mayores a 5 MB.

Las reglas puras de `src/domain.js` cubren tipos de cercas, inventario, fases lunares y bono por horas. Estas reglas se prueban con `node:test`.

### Cierre de modularización (diciembre de 2026)

Las implementaciones HTTP están físicamente en los routers temáticos `src/routes/{auth,communities,plants,gardens,crops,activities,gamification,forum,warehouse,admin,system}.routes.js`. `src/app.js` queda como bootstrap, configuración y composición; `src/routes/api.routes.js` es únicamente el agregador de compatibilidad. El antiguo `legacy.routes.js` fue eliminado.

Validación local registrada: `prisma validate`, `prisma migrate status`, `npm run check`, `npm test` (14 pruebas) y `git diff --check` sin errores. PostgreSQL local respondió `GET /api/health` (200) y `GET /api/plantas` (200; 13 registros oficiales). La expectativa QA de 14 plantas no tiene respaldo en seeds, especificación ni documentación MSP incluida; se mantiene la fuente oficial de 13.

---

## 2. Frontend — Lenin Jerez

### Tecnologías y justificación

| Tecnología | Versión verificada | Uso y justificación técnica |
| --- | --- | --- |
| HTML5 | Estándar web; sin versión de paquete | Estructura semántica de páginas, formularios, botones, regiones y atributos ARIA. Permite navegación y controles nativos. |
| CSS3 | Estándar web; sin versión de paquete | Estilos propios en `public/styles.css`, `public/css/kawsapacha-v2.css` y `public/css/kawsapacha-v2-playable.css` (doble personalidad visual, cercas, etapas y mapa), variables de tema y reglas adaptables para 4 dispositivos. |
| JavaScript con ES Modules | Capacidad nativa del navegador; sin versión de paquete | Importaciones y exportaciones locales para separar responsabilidades sin un empaquetador ni dependencias adicionales. |
| Bootstrap | 5.3.8 en `package-lock.json` | Cuadrícula, controles y modal adaptable; reduce código de interfaz repetido. |
| Bootstrap Icons | 1.13.2 en `package-lock.json` | Iconografía coherente servida localmente. Los iconos complementan el texto de las acciones. |
| GSAP | 3.15.1 en `package-lock.json` | Animaciones de transición y realimentación controladas desde `public/js/animations.js`. |
| ScrollTrigger | Complemento local de GSAP 3.15.1 | Activa animaciones ligadas al desplazamiento cuando está disponible y procede según el contexto visual. |
| Lottie, reproductor SVG local | 5.13.0 declarado en `public/vendor/lottie/lottie_svg.min.js` | Reproduce animaciones JSON locales asociadas a hitos de cultivo y actividades; evita una solicitud a un CDN. No figura como dependencia independiente en `package-lock.json`. |

Las versiones de Bootstrap, Bootstrap Icons y GSAP son las **resueltas** por `codigo-v2/package-lock.json`; los rangos de `package.json` no se usan como versiones exactas. `public/index.html` carga CSS y scripts de `/vendor/` desde el mismo origen. No se declara Leaflet ni otra biblioteca cartográfica, porque todavía no está integrada.

### Arquitectura modular actual

`public/index.html` inicia `/js/main.js` como módulo. `main.js` importa `app.js`; este conserva el arranque, la navegación, la composición de pantallas, las utilidades compartidas y los listeners delegados. Los módulos se integran mediante exportaciones y, donde corresponde, fábricas con dependencias explícitas. `public/js/animations.js` es un script local independiente para las animaciones.

| Módulo en `public/js/modules/` | Responsabilidad actual |
| --- | --- |
| `api.js` | Cliente HTTP `request`/`post`, sesión del mismo origen, envío JSON o `FormData`, mensajes de error y callback ante HTTP 401. |
| `state.js` | Instancia compartida de estado y constantes de etiquetas, permisos, categorías y perfiles. |
| `auth.js` | Formularios y operaciones de registro, inicio y cierre de sesión, perfil y contraseña. |
| `catalog.js` | Consulta, búsqueda, filtros, paginación y ficha de plantas; presentación de fotografías. |
| `virtual-grid.js` | Ficha del huerto, tablero de parcelas, pestañas, cultivos y asistente de siembra. |
| `activities.js` | Bitácora agrícola, filtros, evidencias fotográficas y revisión de actividades. |
| `gamification.js` | Ranking, niveles, retos, progreso, recompensas y vistas de talentos. |
| `forum.js` | Categorías, publicaciones, búsqueda, comentarios y acciones disponibles de La Asamblea. |
| `warehouse.js` | Inventario, movimientos, lotes de secado y etiqueta de trazabilidad de El Resguardo. |
| `sources.js` | Guía educativa de saberes ancestrales, textos legales (Términos, Privacidad LOPDP, Reglas del Foro) y fuentes oficiales MSP/ISO. |
| `map-ecuador.js` | Mapa interactivo SVG del Ecuador (continental + Galápagos) con filtros por provincia/suelo y fichas de huertos (`GET /api/huertos/mapa`). |

`api.js` mantiene `credentials: 'same-origin'`, respeta cabeceras personalizadas y deja que el navegador establezca el límite multipart de `FormData`. Prioriza `data.error` del servidor; si falta, usa mensajes comprensibles para errores de red y estados HTTP. El callback 401 del arranque limpia la sesión y vuelve a inicio cuando una sesión activa deja de ser válida. El estado se comparte desde una sola exportación de `state.js`. Los eventos `click` y `submit` se procesan mediante listeners delegados en `app.js`, por lo que las vistas renderizadas después también reciben acciones.

La política CSP del servidor limita los scripts a `'self'` y bloquea atributos de script inline; el frontend usa archivos locales y `data-action` en vez de `onclick`. Bootstrap y los estilos propios aportan diseño adaptable y temas claro/oscuro. `animations.js` consulta `prefers-reduced-motion`, omite el movimiento cuando se solicita y limpia instancias al cambiar de vista.

### Correcciones y mejoras implementadas

- **P-015:** el asistente de siembra dejó de referirse a `selectedPlant` inexistente y usa `plantaSeleccionada`, definida en su ámbito. La corrección evita el `ReferenceError` al abrir una casilla libre.
- El botón de reintento de carga usa delegación compatible con CSP. La extracción del cliente HTTP, estado y módulos separó las operaciones de presentación sin cambiar sus rutas contractuales.
- El catálogo incorpora búsqueda y filtros; el huerto presenta tablero 2D, mini catálogo y pestañas con selección accesible. La bitácora combina búsqueda, labor y pestañas, conserva JPG/PNG hasta 5 MB y evita revisiones simultáneas.
- Los retos limitan el porcentaje visual a 99 % mientras el progreso sea inferior a la meta. El foro muestra categorías y filtros; la bodega descarta etiquetas obtenidas para una selección obsoleta y finaliza secados en la comunidad original del lote.

Estas mejoras describen el frontend disponible; su presencia no acredita por sí sola los flujos completos de integración ni las funciones V2 que requieren cambios de otros roles.

### Calidad y validación registrada

La separación en módulos y el estado compartido apoyan **mantenibilidad**; los mensajes de error y la conservación de contexto tras fallos apoyan **fiabilidad** e **interacción**; CSP y solicitudes del mismo origen apoyan **seguridad**; el diseño adaptable y el respeto al movimiento reducido apoyan **flexibilidad** e **interacción**, conforme a las características de ISO/IEC 25010:2023. Estas relaciones son objetivos de diseño, no una certificación de conformidad.

En la **Fase 21** se reportó: `node --check` correcto en **13/13** archivos JavaScript propios de `public`; `npm run check` correcto; `npm test` ejecutó **11/11** casos de dominio, sin fallos ni casos omitidos; y **23/23** recursos locales consultados respondieron HTTP 200. El navegador cargó las rutas principales y mostró las tres pestañas del huerto. Estas comprobaciones no sustituyen pruebas funcionales frontend de autenticación, escritura, subida de archivos, permisos, accesibilidad y ambos temas. No se ejecutó el documento QA oficial de María.

### Dependencias y observaciones pendientes

- **Integración V2 completada (15-dic-2026):** se enlazó `kawsapacha-v2-playable.css` y se conectaron en frontend el Mapa del Ecuador, los 3 consentimientos obligatorios, las 9 labores + `hoursWorked` + WEBP, los 5 tipos de cerca V2, `IMPLEMENTOS`, propuestas de plantas + bandeja MSP, rotación de ciclos + historial, reportes/moderación del foro y la vista de Saberes Ancestrales y Fuentes Oficiales.
- **Pruebas funcionales QA:** pendientes de ejecución formal sobre la versión integrada por María Alquinga (`qa/pruebas-v2`).
