# 02 — Arquitectura y Diseño del Producto (Versión 2)

- **Responsable:** Ángel Barahona — *Diseñador*
- **Rama de trabajo:** `design/arquitectura-ui`

## Entregables de esta carpeta
1. `ARQUITECTURA_Y_DISENO_V2.md` (y versión PDF/diagramas en alta resolución):
   - **Diagrama de Arquitectura V2 (modular):** mostrando la separación en capas del backend (`config`, `middlewares`, `routes`, `controllers`, `services`, `domain`) y módulos del frontend (`public/js/modules/`), más base de datos PostgreSQL/Prisma y almacenamiento de evidencias.
   - **Modelo Entidad-Relación (ER) actualizado V2:** incluyendo consentimientos legales en `User`, tipos de cerca en `Garden`, nuevas actividades (`BANO_PLANTAS`, `LIMPIEZA`, `SECADO`, `EMPAQUETADO`) y `hoursWorked` en `Activity`, categoría `IMPLEMENTOS` en bodega y reportes/moderación en foro.
   - **Diseño de Interfaces (UI/UX) y Guía Visual V2** respondiendo directamente a la retroalimentación específica del equipo:
     - Mejora de elementos visuales (imágenes, iconografía consistente).
     - Mejora de la **visibilidad del ciclo de crecimiento de las plantas** en el tablero 2D (`Preparación → Siembra → Crecimiento → Cosecha`).
     - Representación visual del **tipo de huerto** y **tipo de cerca** en el huerto virtual.
     - Diseño de la vista del **Mapa del Ecuador con huertos**.
     - Criterios de **Capacidad de interacción e Inclusividad (ISO 25010)**: contraste en modo claro/oscuro, accesibilidad (ARIA, foco de teclado), y diseño responsivo para escritorio, laptop, tableta y celular.

## Aporte en `codigo-v2/` (en coordinación con Lenin)
- Ajustes de hojas de estilo en `codigo-v2/public/css/` y recursos gráficos/iconografía en `codigo-v2/public/assets/`.
