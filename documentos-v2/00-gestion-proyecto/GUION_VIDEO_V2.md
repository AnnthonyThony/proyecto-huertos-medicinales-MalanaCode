# Guión del Video Demostrativo — Versión 2 (5 a 10 minutos)

- **Duración objetivo:** **7 a 9 minutos** (estrictamente dentro del rango obligatorio de 5 a 10 minutos).
- **Requisito oficial:** Parte 1: demostración funcional del producto para **todos los perfiles de usuario**. Parte 2: mostrar la **documentación elaborada** y la **organización del ambiente de desarrollo**.

## Estructura sugerida con participación equitativa por roles

### Introducción (0:00 – 0:45) — Anthony Minayo (Gestor del Proyecto)
- Presentación del equipo **MalanaCode**, nombre del software (**Kawsapacha — Tierra & Comunidad**) y objetivo del proyecto en el marco del MSP Ecuador.
- Breve mención de las mejoras incorporadas en la Versión 2 y del enlace público desplegado.

### PARTE 1: Demostración Funcional por Todos los Perfiles (0:45 – 6:00)

1. **Perfil Visitante Público (0:45 – 1:45) — Ángel Barahona (Diseñador)**
   - Recorrido por la landing, mejoras visuales/iconografía, modo claro/oscuro y vista responsiva.
   - **Mapa del Ecuador con huertos** activos.
   - Consulta del **Catálogo Botánico MSP**, sección educativa de **Saberes ancestrales** y **Fuentes de información**.
2. **Registro con Consentimientos y Perfil Usuario / Propietario de Comunidad (1:45 – 3:45) — Lenin Jerez (Programador Frontend)**
   - Registro de cuenta mostrando los **3 consentimientos obligatorios** (Términos y condiciones, Uso de datos personales, Reglas del foro) y validación de errores claros.
   - Creación/gestión de comunidad, invitación con permisos granulares y creación de huerto con **tipo de huerto** y **tipo de cerca**.
   - **Huerto Virtual 2D**: mostrar tipo de huerto, tipo de cerca, **visibilidad clara del ciclo de crecimiento**, siembra en casilla libre y rechazo correcto en casilla ocupada.
3. **Perfil Colaborador Agrícola: Actividades, Gamificación, Foro y Bodega (3:45 – 5:00) — Mateo Yaguari (Programador Backend)**
   - Registro de actividades con evidencias fotográficas y calendario lunar (preparación, siembra, cuidados, **baño de las plantas**, cosecha, **limpieza**, **secado** y **empaquetado** + horas trabajadas).
   - **Gamificación**: retos/misiones, puntos, niveles y **Ranking Justo**.
   - **Bodega («El Resguardo»)**: herramientas, **implementos**, semillas y abonos + secado y etiqueta de trazabilidad.
   - Participación en el **Foro («La Asamblea»)** y reporte/moderación.
4. **Perfil Administrador MSP / Moderador (5:00 – 6:00) — María Alquinga (Tester)**
   - Validación de veracidad de huertos MSP, validación de evidencias (y bloqueo anti-autovalidación).
   - Moderación del foro (revisar reportes, cerrar/fijar/ocultar publicaciones).
   - Gestión del catálogo oficial de plantas y registro de auditoría (`AuditLog`).

### PARTE 2: Documentación Elaborada y Ambiente de Desarrollo (6:00 – 8:30)

5. **Documentación de Requisitos ISO/IEC 25010:2023 y Diseño (6:00 – 7:00) — Nayia Cóndor (Analista)**
   - Mostrar en el repositorio `documentos-v2/01-analisis-requisitos/` la matriz ISO/IEC 25010:2023 (9 características / 40 subcaracterísticas priorizadas) y las Historias de Usuario V2.
   - Mostrar brevemente `documentos-v2/02-arquitectura-diseno/` (arquitectura modular y modelo ER V2).
6. **Pruebas de Calidad y Evidencias (7:00 – 7:45) — María Alquinga (Tester)**
   - Mostrar `documentos-v2/04-pruebas-calidad/` con los casos de prueba funcionales y de calidad ISO 25010 ejecutados y la corrida de pruebas automatizadas.
7. **Organización del Repositorio GitHub y Ambiente de Desarrollo (7:45 – 8:30) — Anthony Minayo (Gestor del Proyecto)**
   - Mostrar en GitHub la estructura (`codigo-v1/`, `documentos-v1/`, `codigo-v2/`, `documentos-v2/`, `README.md` para desarrolladores), ramas por rol, historial de commits equitativo, refactorización modular y arquitectura Docker en producción.
