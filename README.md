# Kawsapacha — Tierra & Comunidad (Versión 2)

Plataforma web educativa, comunitaria y gamificada para la gestión de huertos medicinales andinos (*Hampi chakra*) en el Ecuador, desarrollada bajo los lineamientos técnicos del **Ministerio de Salud Pública del Ecuador (MSP, 2017)** y el modelo de calidad del producto **ISO/IEC 25010:2023**.

- **Asignatura:** ISWD652 — Calidad de Software (EPN, Período 2026B)
- **Equipo:** **MalanaCode** (*Estructurando la calidad línea por línea*)
- **Entorno en producción:** [https://kawsapacha.ejedigital.io](https://kawsapacha.ejedigital.io)

---

## 1. Estructura del Repositorio

El repositorio separa explícitamente la línea base de la **Versión 1** (congelada y etiquetada como `v1.0.0`) del desarrollo activo de la **Versión 2**:

```text
proyecto-huertos-medicinales-MalanaCode/
├── .github/
│   └── pull_request_template.md   # Plantilla de PR con trazabilidad por rol e ISO 25010
├── codigo-v1/                     # Snapshot congelado del código fuente Versión 1
├── documentos-v1/                 # Documentación, plantillas y retroalimentación de Versión 1
├── codigo-v2/                     # Código fuente activo Versión 2 (modular y desplegable)
│   ├── prisma/                    # Esquema PostgreSQL, migraciones versionadas y seeds
│   ├── public/                    # Frontend (HTML5, CSS3 con kawsapacha-v2-playable.css, assets y 11 módulos en js/modules/)
│   ├── scripts/                   # Scripts de arranque, configuración y respaldo
│   ├── src/                       # Backend Express modular por capas:
│   │   ├── config/                # Variables de entorno, Prisma, CSP/Helmet
│   │   ├── middlewares/           # Autenticación JWT, RBAC/11 permisos, Multer/Sharp, errores HTTP
│   │   ├── routes/                # Definición de endpoints REST por módulo
│   │   ├── controllers/           # Controladores HTTP
│   │   ├── services/              # Lógica de aplicación y transacciones Prisma
│   │   ├── domain/                # Reglas de negocio puras (ciclo lunar, permisos, PRJ)
│   │   ├── domain.js              # Punto de exportación de dominio
│   │   └── server.js              # Entrada principal del servidor Express
│   ├── tests/                     # Suites de pruebas automatizadas:
│   │   ├── unit/                  # Pruebas unitarias de dominio (node:test)
│   │   ├── integration/           # Pruebas de API, permisos y concurrencia
│   │   ├── quality/               # Pruebas de calidad ISO/IEC 25010:2023
│   │   └── e2e/                   # Pruebas visuales/responsivas
│   ├── Dockerfile                 # Imagen de producción Node.js 22
│   ├── docker-compose.yml         # Orquestación app + PostgreSQL 16
│   ├── .env.example               # Variables de entorno requeridas (sin secretos)
│   └── package.json               # Dependencias y scripts V2
├── documentos-v2/                 # Documentación Versión 2 organizada por rol
│   ├── 00-gestion-proyecto/       # Plan V2, acta de alineación, guía PR/VPS, declaración IA, guión video e informe final
│   ├── 01-analisis-requisitos/    # Matriz ISO/IEC 25010:2023, HUs V2, textos legales y fuentes
│   ├── 02-arquitectura-diseno/    # Arquitectura modular V2, modelo ER V2 y guía UI/UX
│   ├── 03-herramientas-tecnologias/ # Stack actualizado, guía de refactorización y API V2
│   └── 04-pruebas-calidad/        # Casos de prueba V2 (funcionales + ISO 25010) y evidencias
└── README.md                      # Esta guía para desarrolladores
```

---

## 2. Equipo, Roles, Specs y Flujo de Ramas Git

Cada integrante trabaja estrictamente bajo su rol asignado y en su propia rama (creada a partir de `develop`). Antes de iniciar, todos deben revisar el [**Plan de Trabajo Operativo V2 (PDF)**](./documentos-v2/00-gestion-proyecto/PLAN_TRABAJO_V2.pdf) y el [**Contrato Compartido V2**](./documentos-v2/00-gestion-proyecto/specs-por-rol/00_CONTRATO_COMPARTIDO_V2.md):

| Integrante | Rol | Rama asignada | Carpetas propias | Spec y guía paso a paso |
| :--- | :--- | :--- | :--- | :--- |
| **Anthony Minayo** | Gestor del Proyecto | `docs/gestion-pm` | [`00-gestion-proyecto/`](./documentos-v2/00-gestion-proyecto/), `README.md`, `.github/` | [Spec PM](./documentos-v2/00-gestion-proyecto/specs-por-rol/01_SPEC_ANTHONY_PM.md) |
| **Nayia Cóndor** | Analista | `docs/analisis-requisitos` | [`01-analisis-requisitos/`](./documentos-v2/01-analisis-requisitos/) | [Spec Analista](./documentos-v2/00-gestion-proyecto/specs-por-rol/02_SPEC_NAYIA_ANALISTA.md) |
| **Ángel Barahona** | Diseñador | `design/arquitectura-ui` | [`02-arquitectura-diseno/`](./documentos-v2/02-arquitectura-diseno/), `codigo-v2/public/css/`, `assets/` | [Spec Diseñador](./documentos-v2/00-gestion-proyecto/specs-por-rol/03_SPEC_ANGEL_DISENADOR.md) |
| **Mateo Yaguari** | Programador Backend | `feat/backend-v2` | `codigo-v2/src/`, `prisma/`, `tests/unit/`, [`03-herramientas/`](./documentos-v2/03-herramientas-tecnologias/) | [Spec Backend](./documentos-v2/00-gestion-proyecto/specs-por-rol/04_SPEC_MATEO_BACKEND.md) |
| **Lenin Jerez** | Programador Frontend | `feat/frontend-v2` | `codigo-v2/public/js/`, `index.html`, `app.js`, [`03-herramientas/`](./documentos-v2/03-herramientas-tecnologias/) | [Spec Frontend](./documentos-v2/00-gestion-proyecto/specs-por-rol/05_SPEC_LENIN_FRONTEND.md) |
| **María Alquinga** | Tester (QA) | `qa/pruebas-v2` | [`04-pruebas-calidad/`](./documentos-v2/04-pruebas-calidad/), `tests/quality/`, `tests/e2e/` | [Spec Tester QA](./documentos-v2/00-gestion-proyecto/specs-por-rol/06_SPEC_MARIA_TESTER.md) |

### Reglas de contribución
1. **No realizar commits directos a `main`.** Todos los cambios se integran mediante **Pull Request hacia `develop`**, y de `develop` a `main` tras validación de QA y del Gestor del Proyecto.
2. Utilizar prefijos convencionales en los commits:
   - `feat:` nueva funcionalidad | `fix:` corrección de error | `refactor:` mejora de modularidad/limpieza
   - `docs:` documentación | `design:` estilos/UI/diagramas | `test:` casos y scripts de prueba | `chore:` configuración
3. Actualizar la rama local antes de abrir PR:
   ```bash
   git fetch origin
   git checkout <tu-rama>
   git merge origin/develop
   ```

---

## 3. Requisitos del Entorno de Desarrollo

- **Node.js:** `>= 20.x` (en producción Docker usa **Node.js 22**)
- **npm:** `>= 10.x`
- **Base de datos:** **PostgreSQL 16** (local o mediante Docker)
- **Docker Engine 24+ y Docker Compose v2** (recomendado para levantar todo con un solo comando)
- **Git** configurado con nombre y correo institucional/GitHub de cada desarrollador

---

## 4. Instalación y Ejecución Local (Versión 2)

Todo el código ejecutable de la Versión 2 vive dentro de `codigo-v2/`.

### Opción A: Desarrollo local con Node.js + PostgreSQL

1. Clonar el repositorio y entrar a la carpeta de código V2:
   ```bash
   git clone https://github.com/AnnthonyThony/proyecto-huertos-medicinales-MalanaCode.git
   cd proyecto-huertos-medicinales-MalanaCode/codigo-v2
   ```
2. Instalar dependencias:
   ```bash
   npm install
   ```
3. Crear el archivo `.env` a partir de `.env.example` (nunca subir `.env` al repositorio):
   ```bash
   cp .env.example .env
   ```
   Configurar como mínimo:
   - `DATABASE_URL`: cadena de conexión PostgreSQL 16 (`postgresql://usuario:clave@localhost:5432/kawsapacha?schema=public`)
   - `JWT_SECRET`: clave secreta aleatoria de al menos 32 caracteres
   - `PORT`: puerto local (por defecto `3000`)
   - `COOKIE_SECURE`: `false` en `http://localhost`, `true` en producción HTTPS
   - `ADMIN_EMAIL` y `ADMIN_PASSWORD`: credenciales iniciales para el seed del administrador
4. Generar el cliente Prisma, aplicar migraciones y poblar datos base (`seed.js` + `seed_v2.js`):
   ```bash
   npx prisma generate
   npx prisma migrate deploy
   npm run db:seed
   ```
5. Iniciar el servidor en modo desarrollo (con recarga automática):
   ```bash
   npm run dev
   ```
6. Verificar el servicio en `http://localhost:3000` y el endpoint de salud `GET http://localhost:3000/api/health`.

### Opción B: Ejecución con Docker Compose (entorno reproducible)

```bash
cd codigo-v2
cp .env.example .env
# Editar .env definiendo DB_USER, DB_PASSWORD, DB_NAME y JWT_SECRET
docker compose up -d --build
docker compose ps
```
El contenedor `app` ejecuta automáticamente `scripts/start.sh` (migraciones Prisma + `seed.js` y `seed_v2.js` + servidor Express) y expone la aplicación en `http://127.0.0.1:3100` (configurable mediante `PORT`).

---

## 5. Pruebas Automatizadas y Verificación de Calidad

Ejecutar siempre dentro de `codigo-v2/` antes de abrir un Pull Request:

```bash
# 1. Verificación de sintaxis estricta (archivos JS de backend, frontend y ambos seeds)
npm run check

# 2. Pruebas unitarias de dominio (14 pruebas: ciclo lunar, permisos, niveles, cercas, bono horas, ranking)
npm test

# 3. Suite automatizada ISO/IEC 25010:2023 y pruebas de integración (con servidor activo)
TEST_URL=http://localhost:3000 node tests/quality/test_iso25010_v2.mjs
node tests/test_roles_permissions.mjs
node tests/test_v2_functional.mjs
node tests/test_audit_concurrency.mjs
```

---

## 6. Arquitectura, Seguridad y Calidad (ISO/IEC 25010:2023)

- **Roles globales:** `ADMINISTRADOR` y `USUARIO` (inmutable) + **11 permisos granulares** por comunidad.
- **Seguridad:** contraseñas con `bcryptjs`, sesión en cookie `HttpOnly` + JWT, `helmet` (CSP), `express-rate-limit`, validación binaria de imágenes (`multer` + `sharp`), bloqueo anti-autovalidación y registro inmutable `AuditLog`.
- **Calidad V2 priorizada:** Capacidad de interacción, Fiabilidad, Seguridad, Mantenibilidad (refactorización modular) y Flexibilidad (adaptabilidad en escritorio, laptop, tableta y celular).
- **Documentación completa:** consultar [`documentos-v2/`](./documentos-v2/) para la Matriz ISO/IEC 25010:2023, Historias de Usuario V2, Arquitectura/Diseño V2, Herramientas y Casos de Prueba ejecutados.
