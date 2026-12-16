# MINISTERIO DE SALUD PÚBLICA DEL ECUADOR — ESCUELA POLITÉCNICA NACIONAL
## PROYECTO KAWSAPACHA — HUERTOS MEDICINALES COMUNITARIOS
### Especificación Técnica, Calidad ISO/IEC 25010:2023 y Arquitectura V2 (`HU-001` a `HU-018`)

---

- **Entidades Promotoras:** Ministerio de Salud Pública del Ecuador (MSP) & Escuela Politécnica Nacional (EPN)
- **Asignatura:** ISWD652 — Calidad de Software (Período 2026B)
- **Equipo:** **MalanaCode** (*Anthony Minayo, Nayia Cóndor, Ángel Barahona, Mateo Yaguari, Lenin Jerez, María Alquinga*)
- **Marco Normativo y Técnico:** Constitución del Ecuador (Art. 57.12), MAIS-FCI, Acuerdo Ministerial 244, *Lineamientos de Huertos Medicinales MSP (2017)*, LOPDP (Ecuador) e **ISO/IEC 25010:2023**
- **Entrega Versión 2:** 17 de diciembre de 2026
- **Stack Tecnológico:** JavaScript Full-Stack (Node.js 20+/22, Express 4.21, Bootstrap 5.3, ES Modules, PostgreSQL 16, Prisma ORM 6.14, Docker Compose)
- **URL en Producción:** [https://kawsapacha.ejedigital.io](https://kawsapacha.ejedigital.io)
- **Visor Web de Documentación:** [https://kawsapacha.ejedigital.io/documentacion](https://kawsapacha.ejedigital.io/documentacion)

---

## 1. Visión del Producto y Evolución V1 → V2

**Kawsapacha** (del kichwa *kawsay* = vida, *pacha* = tierra/tiempo) actúa como un **"Espejo Digital"** para huertos medicinales comunitarios (*Hampi chakra*), sincronizando las labores físicas con un huerto virtual 2D, catálogo botánico intercultural, reloj lunar andino (*Killa*), bodega de insumos y gamificación equitativa.

> **Aviso sanitario permanente:** Toda referencia botánica, clasificación térmica (plantas cálidas / frías) y calendario lunar tiene carácter exclusivamente **educativo y cultural**. No sustituye el diagnóstico, la prescripción ni el tratamiento de un profesional de la salud.

### Mejoras clave incorporadas en la Versión 2
1. **Doble personalidad visual (Audio Demo V1):** estética formal e institucional para el Administrador MSP (`body.kp-mode-msp`) frente a una interfaz botánica viva y «jugable» para la comunidad (`body.kp-mode-community`) con barras XP, misiones, medallas y animaciones locales GSAP/Lottie.
2. **Mapa interactivo del Ecuador (`#mapa`):** silueta SVG continental y de Galápagos (100% compatible con CSP sin CDN) conectada a `GET /api/huertos/mapa` con filtros por provincia y suelo.
3. **Consentimientos obligatorios de registro (LOPDP + Foro):** aceptación explícita de Términos y Condiciones, Política de Protección de Datos Personales y Reglas de «La Asamblea» con modal secundario que conserva los datos digitados.
4. **8 labores MSP + Riego y horas trabajadas:** ampliación a 9 labores (`PREPARACION`, `SIEMBRA`, `RIEGO`, `CUIDADO`, `BANO_PLANTAS`, `COSECHA`, `LIMPIEZA`, `SECADO`, `EMPAQUETADO`), evidencias JPG/PNG/WEBP hasta 5 MB, aviso lunar dinámico y bono de horas (`0.25–12 h`).
5. **Propuesta comunitaria de plantas y autorización MSP (Audio V1):** cualquier usuario propone especies (`PENDIENTE`, ocultas del catálogo público) y el Administrador MSP las autoriza o rechaza con motivo auditado.
6. **Mini-catálogo dinámico del huerto y rotación de ciclos (Audio V1):** separación entre Catálogo General MSP, pestaña «Mis Plantas Activas» (con duración `cycleMonths` y progreso 25%–100%) e «Historial de Ciclos» protegida por índice único parcial SQL (`WHERE active = true`).
7. **Foro «La Asamblea» moderado y Bodega «El Resguardo» completa:** reportes ciudadanos + bandeja de moderación MSP, incorporación de la categoría `IMPLEMENTOS` y etiqueta de secado 100 g con cualidad térmica, indicaciones y precauciones.
8. **Saberes ancestrales y fuentes oficiales (`#saberes`):** guía educativa MSP 2017 y bibliografía oficial en formato IEEE.

---

## 2. Arquitectura de Seguridad: Dos Roles Globales, Propiedad y 11 Permisos

En Kawsapacha existen **únicamente dos roles globales**:
1. **`ADMINISTRADOR` (MSP):** valida huertos (`PENDIENTE` → `ACTIVO`/`OBSERVADO`), autoriza o rechaza propuestas comunitarias de plantas, modera reportes del foro, crea retos y audita `AuditLog`.
2. **`USUARIO`:** rol asignado al registrarse (inmutable; no muta al crear comunidades ni al subir de nivel). Puede crear comunidades siendo propietario (`ownerId`) o colaborar en comunidades compartidas según los permisos asignados.

- **Niveles de experiencia (gamificación, no son roles de seguridad):** `APRENDIZ` (`0–99` pts), `OFICIAL` (`100–299` pts) y `MAESTRO` (`≥ 300` pts).
- **11 permisos granulares por comunidad:** `VIEW_COMMUNITY`, `VIEW_GARDENS`, `CREATE_GARDENS`, `EDIT_GARDENS`, `MANAGE_CROPS`, `REGISTER_ACTIVITIES`, `UPLOAD_EVIDENCE`, `VIEW_LOGS`, `EDIT_OWN_ACTIVITIES`, `VIEW_MEMBERS` y `VIEW_STATS`.
- **Anti-autovalidación:** un usuario nunca puede aprobar sus propias evidencias fotográficas.

---

## 3. Calidad del Producto (ISO/IEC 25010:2023)

Se documentó la matriz completa **9 características × 40 subcaracterísticas** (`documentos-v2/01-analisis-requisitos/MATRIZ_ISO_25010_2023.md`), priorizando las **5 características indispensables**:
1. **Capacidad de interacción:** operabilidad, mensajes de error completos (sin `"Error 413"`), conservación de formularios, doble personalidad visual e inclusividad (claro/oscuro, contraste AA, foco de teclado, `prefers-reduced-motion`).
2. **Fiabilidad:** corrección del defecto `P-015`, transacciones Prisma atómicas, bloqueo ante concurrencia y `/api/health`.
3. **Seguridad:** `bcryptjs` (12 rondas), JWT en cookie `HttpOnly` + `Secure` en HTTPS, Helmet CSP `script-src 'self'`, `express-rate-limit`, validación de *magic bytes* en imágenes y `AuditLog`.
4. **Mantenibilidad:** arquitectura modular de 3 capas (`src/routes/`, `src/services/`, `src/domain.js` + `public/js/modules/`) verificada con `npm run check` y `npm test`.
5. **Flexibilidad:** diseño responsivo para `1920 px`, `1366 px`, `768 px` y `390 px`, sesiones *stateless* y contenedores Docker Compose.

---

## 4. Arranque, Migraciones, Seeds y Pruebas

```bash
cd codigo-v2
cp .env.example .env
npm install
npx prisma generate
npx prisma migrate deploy
npm run db:seed      # ejecuta prisma/seed.js y prisma/seed_v2.js
npm run check        # sintaxis estricta en backend, frontend y seeds
npm test             # 14 pruebas unitarias de dominio (node:test)
npm run dev          # desarrollo local (http://localhost:3000)
```
