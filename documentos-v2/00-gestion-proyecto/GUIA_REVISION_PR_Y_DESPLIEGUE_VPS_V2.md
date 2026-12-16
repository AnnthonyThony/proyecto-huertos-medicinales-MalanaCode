# Guía de Revisión de Pull Requests y Despliegue Reproducible V2 (VPS)

- **Responsable:** Anthony Minayo (*Gestor del Proyecto — MalanaCode*)
- **Rama PM:** `docs/gestion-pm`
- **Entorno de producción:** `https://kawsapacha.ejedigital.io`
- **Repositorio:** `https://github.com/AnnthonyThony/proyecto-huertos-medicinales-MalanaCode`

---

## 1. Checklist y Auditoría de Pull Requests hacia `develop` y `main` (Entregable B)

### 1.1. Criterios obligatorios de revisión por PR
Antes de aprobar cualquier Pull Request hacia `develop` o `main`, el Gestor del Proyecto verifica los 6 controles:
- [ ] **Autoría y frontera de carpetas:** la cuenta de GitHub y la rama coinciden con el rol propietario de las carpetas modificadas.
- [ ] **Plantilla de PR:** completa `.github/pull_request_template.md` indicando HU (`HU-001..HU-018`) y características ISO/IEC 25010:2023 impactadas.
- [ ] **Higiene de secretos:** cero archivos `.env`, dumps `.sql` de respaldo, contraseñas en texto plano o llaves privadas.
- [ ] **Calidad de código y CSP:** indentación uniforme, comentarios claros, modularidad y cero eventos inline (`onclick=`) o scripts CDN externos.
- [ ] **Compatibilidad de contrato:** coincidencia exacta con `specs-por-rol/00_CONTRATO_COMPARTIDO_V2.md` (rutas API, payloads JSON, enums Prisma y clases CSS).
- [ ] **Verificación automatizada:** `npm run check`, `npm test` (14 pruebas de dominio) y `npx prisma validate` en verde.

### 1.2. Registro de auditoría ejecutada en Iteración 2 (15-dic-2026)

| PR / Commit | Rama origen | Autor principal | Frontera respetada | Hallazgos de auditoría e integración | Estado |
| :--- | :--- | :--- | :---: | :--- | :---: |
| **PR #1** (`833d858`) | `feat/frontend-v2` | Lenin Jerez | Sí | Corrigió `P-015`, modularizó `public/js/modules/` y limpió CSP; por haberse subido el 12–13 dic antes del backend/CSS, dejó sin enlazar `kawsapacha-v2-playable.css` y pendientes los consumos V2. | Integrado + completado en `139ccc7` |
| **PR #2** (`f2f2884`) | `docs/analisis-requisitos` | Nayia Cóndor | Sí | Entregó `RESUMEN_DOMINIO_MSP_2017.md`, `TEXTOS_LEGALES_Y_FUENTES_V2.md`, `MATRIZ_ISO_25010_2023.md` (9×40) e `HISTORIAS_USUARIO_V2` (`.md`/`.docx`/`.pdf`). | Aprobado |
| **PR #3** (`0c6671a`) | `design/arquitectura-ui` | Ángel Barahona | Sí | Entregó `kawsapacha-v2-playable.css` (1,306 líneas, 100% CSP) y `ARQUITECTURA_Y_DISENO_V2` (`.md`/`.pdf`). | Aprobado |
| **PR #4** (`d05b403`) | `feat/backend-v2` | Mateo Yaguari | Sí | Implementó migraciones Prisma, routers modulares y tests de dominio; auditoría detectó: baseline `start.sh` desalineado, middleware `requireAdmin` en 3 rutas, `fence` aún en `SI/NO`, cascada `ELIMINAR` en foro y residuo de merge en `HERRAMIENTAS_Y_TECNOLOGIAS_V2.md`. | Integrado + corregido en `139ccc7` |
| **Fix Integración** (`139ccc7`) | `develop` | Anthony Minayo (PM) | Integración transversal | Corrigió todas las inconsistencias backend/frontend/infra detectadas tras unir PR #1–#4 (`node --check` 42/42 OK, `domain.test.js` 14/14 OK). | Aplicado en `develop` |
| **Pulido Final V2** (`9851416`) | `develop` | Anthony Minayo (PM) | Auditoría PM / Seguridad | Ejecuta `seed_v2.js` en `start.sh` y `db:seed`, actualiza `/documentacion` a V2 sin scripts inline, corrige `GET /api/ranking`, completa etiqueta 100 g, agrega alerta lunar en vivo y elimina contraseñas fallback en `tests/*.mjs`. | Aplicado en `develop` |
| **Pendiente PR #5** | `qa/pruebas-v2` | María Alquinga | Sí | Contiene los 45 casos diseñados (`CASOS_DE_PRUEBA_V2.md`), `REPORTE_DEFECTOS_V2.md` y `test_iso25010_v2.mjs`. Pendiente hacer `git merge origin/develop`, ejecutar Ciclo 1/Regresión sobre despliegue V2 y abrir PR. | En curso (QA) |

---

## 2. Procedimiento Reproducible de Despliegue V2 en VPS (Entregable C)

> **Prerrequisito:** contar con acceso SSH al servidor donde corre `kawsapacha.ejedigital.io` (Nginx inverso HTTPS → `127.0.0.1:3100`) y haber verificado que `develop` (o `main` tras cierre QA) contiene el commit `9851416` o posterior.

### Paso 1 — Respaldo obligatorio ANTES de aplicar migraciones V2
Ejecutar en el servidor dentro de la carpeta del despliegue actual (antes de reconstruir contenedores):

```bash
cd /ruta/del/proyecto/proyecto-huertos-medicinales-MalanaCode/codigo-v2

# 1. Respaldo lógico de PostgreSQL (guarda backups/kawsapacha-YYYYMMDD-HHMMSS.sql con permiso 600)
bash scripts/copia-seguridad.sh

# 2. Verificar que el respaldo no esté vacío
ls -lh backups/ | tail -n 3

# 3. Respaldo del volumen persistente de fotografías (/uploads)
mkdir -p backups
docker run --rm \
  -v kawsapacha-production_uploads:/data:ro \
  -v "$(pwd)/backups":/backup \
  alpine tar czf "/backup/uploads-$(date +%Y%m%d-%H%M%S).tar.gz" -C /data .
```

### Paso 2 — Actualizar código y verificar variables `.env` (sin secretos en Git)
```bash
cd /ruta/del/proyecto/proyecto-huertos-medicinales-MalanaCode

# Traer los cambios más recientes (usar 'develop' para pruebas o 'main' para producción definitiva)
git fetch origin
git checkout develop   # cambiar a 'main' para el release definitivo del 15-16 dic
git pull origin develop

cd codigo-v2

# Confirmar que .env existe localmente y NO es rastreado por Git
git status --ignored
test -f .env && echo ".env presente" || echo "ERROR: falta .env"

# Verificar banderas obligatorias detrás de Nginx HTTPS (sin imprimir valores secretos)
grep -E '^(PORT|TRUST_PROXY|COOKIE_SECURE|POINTS_PER_ACTIVITY)=' .env
# Esperado en producción HTTPS:
# TRUST_PROXY=true
# COOKIE_SECURE=true
```

### Paso 3 — Construir y levantar contenedores con migración segura V2
```bash
cd /ruta/del/proyecto/proyecto-huertos-medicinales-MalanaCode/codigo-v2

docker compose up -d --build
docker compose ps
docker compose logs --tail=80 app
```

**Qué ejecuta automáticamente `scripts/start.sh` al arrancar el contenedor `app`:**
1. Detecta si la base de datos ya contiene datos V1 sin tabla `_prisma_migrations`; de ser así, marca `00000000000000_baseline_v1` como aplicada (`prisma migrate resolve --applied 00000000000000_baseline_v1`) sin tocar ningún registro existente.
2. Aplica `npx prisma migrate deploy`, ejecutando la migración aditiva `20261215000000_backend_v2_contract` (columnas de consentimientos, propuestas de plantas, rotación de cultivos con índice único parcial `Crop_gardenId_cell_active_key`, 4 nuevas labores, `hoursWorked` y moderación del foro).
3. Ejecuta `node prisma/seed.js` y `node prisma/seed_v2.js` (idempotentes: catálogo botánico, administrador, fichas de cosecha MSP 2017, 7 categorías de «La Asamblea» y 4 retos iniciales) y levanta `node src/server.js`.

### Paso 4 — Validación post-despliegue (Smoke Test + Suite ISO 25010)
```bash
# 1. Salud del servicio (debe devolver {"ok":true,...})
curl -fsS https://kawsapacha.ejedigital.io/api/health && echo ""

# 2. Mapa público del Ecuador (debe devolver HTTP 200 y {"gardens":[...]})
curl -fsS -o /dev/null -w "HTTP %{http_code}\n" https://kawsapacha.ejedigital.io/api/huertos/mapa

# 3. Catálogo público de plantas aprobadas (debe devolver HTTP 200)
curl -fsS -o /dev/null -w "HTTP %{http_code}\n" https://kawsapacha.ejedigital.io/api/plantas

# 4. Hoja de estilos V2 playable cargada (debe devolver HTTP 200)
curl -fsS -o /dev/null -w "HTTP %{http_code}\n" https://kawsapacha.ejedigital.io/css/kawsapacha-v2-playable.css

# 5. Comprobar rechazo de registro sin los 3 consentimientos (debe devolver HTTP 400 legible)
curl -s -X POST https://kawsapacha.ejedigital.io/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Prueba","email":"test-smoke@example.com","password":"Password123"}' && echo ""
```

### Paso 5 — Plan de Rollback (si se detecta anomalía crítica)
```bash
cd /ruta/del/proyecto/proyecto-huertos-medicinales-MalanaCode/codigo-v2
set -a && source ./.env && set +a
# Restaurar respaldo SQL tomado en Paso 1:
cat backups/kawsapacha-YYYYMMDD-HHMMSS.sql | docker compose exec -T db psql -U "$DB_USER" -d "$DB_NAME"
```
