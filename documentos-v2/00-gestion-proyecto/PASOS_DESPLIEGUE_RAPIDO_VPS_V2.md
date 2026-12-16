# Pasos Rápidos de Despliegue V2 en VPS (`kawsapacha.ejedigital.io`)

- **Dirigido a:** Administrador del VPS / dominio `ejedigital.io`
- **Coordinación PM:** Anthony Minayo (`docs/gestion-pm`)
- **Rama objetivo para pruebas QA:** `develop` (y `main` tras el cierre final de QA)
- **Tiempo estimado:** 3 a 4 minutos

> **Importante:** Este procedimiento conserva intactos la base de datos de producción (`pgdata`) y las fotografías existentes (`uploads`), ya que `codigo-v2/docker-compose.yml` mantiene `name: kawsapacha-production` y las migraciones V2 son 100 % aditivas.

---

## Prerrequisito
Abrir la terminal del VPS (Hostinger → VPS → Terminal, o por SSH con `ssh root@TU_IP_VPS`).

---

## Bloque 1 — Verificar dónde corre V1 hoy y sacar respaldo obligatorio

Ejecuta estas líneas antes de reconstruir contenedores:

```bash
docker compose ls
cd /root/kawsapacha-mvp
bash scripts/copia-seguridad.sh
ls -lh backups/ | tail -n 3
docker run --rm -v kawsapacha-production_uploads:/data:ro -v "$(pwd)/backups":/backup alpine tar czf "/backup/uploads-$(date +%Y%m%d-%H%M%S).tar.gz" -C /data .
```

> **Nota:** Si `docker compose ls` muestra una ruta distinta a `/root/kawsapacha-mvp`, reemplaza `/root/kawsapacha-mvp` por esa ruta exacta aquí y en el `cp` del Bloque 2.

---

## Bloque 2 — Clonar/actualizar el repositorio V2 (`develop`), copiar `.env` y levantar V2

```bash
cd /root
if [ ! -d /root/proyecto-huertos-medicinales-MalanaCode ]; then
  git clone https://github.com/AnnthonyThony/proyecto-huertos-medicinales-MalanaCode.git
fi

cd /root/proyecto-huertos-medicinales-MalanaCode
git fetch origin
git checkout develop
git pull origin develop

cp /root/kawsapacha-mvp/.env /root/proyecto-huertos-medicinales-MalanaCode/codigo-v2/.env

cd /root/proyecto-huertos-medicinales-MalanaCode/codigo-v2
grep -E '^(PORT|TRUST_PROXY|COOKIE_SECURE)=' .env

docker compose up -d --build
docker compose ps
docker compose logs --tail=80 app
```

**Qué ocurre automáticamente al arrancar `app` (`scripts/start.sh`):**
1. Detecta si la base de datos viene de V1 sin `_prisma_migrations` y marca `00000000000000_baseline_v1` como aplicada sin perder ningún dato.
2. Aplica `npx prisma migrate deploy` (`20261215000000_backend_v2_contract`).
3. Ejecuta `node prisma/seed.js` y `node prisma/seed_v2.js` (idempotentes).
4. Arranca el servidor Express de Versión 2 en el puerto `3100` local para Nginx.

> *(Para la salida definitiva de producción el 16–17 de diciembre, tras el PR final `develop → main`, solo cambia `git checkout develop && git pull origin develop` por `git checkout main && git pull origin main` y vuelve a correr `docker compose up -d --build`.)*

---

## Bloque 3 — Comprobar que producción ya sirve V2

Ejecuta estos 5 `curl`. Todos deben responder `{"ok":true,...}` o `HTTP 200`:

```bash
curl -fsS https://kawsapacha.ejedigital.io/api/health && echo ""
curl -fsS -o /dev/null -w "mapa HTTP %{http_code}\n" https://kawsapacha.ejedigital.io/api/huertos/mapa
curl -fsS -o /dev/null -w "ranking HTTP %{http_code}\n" https://kawsapacha.ejedigital.io/api/ranking
curl -fsS -o /dev/null -w "playable.css HTTP %{http_code}\n" https://kawsapacha.ejedigital.io/css/kawsapacha-v2-playable.css
curl -fsS -o /dev/null -w "documentacion HTTP %{http_code}\n" https://kawsapacha.ejedigital.io/documentacion
```

---

## Plan rápido de Rollback (solo si surgiera un fallo crítico)

```bash
cd /root/proyecto-huertos-medicinales-MalanaCode/codigo-v2
set -a && source ./.env && set +a
cat /root/kawsapacha-mvp/backups/kawsapacha-YYYYMMDD-HHMMSS.sql | docker compose exec -T db psql -U "$DB_USER" -d "$DB_NAME"
```
