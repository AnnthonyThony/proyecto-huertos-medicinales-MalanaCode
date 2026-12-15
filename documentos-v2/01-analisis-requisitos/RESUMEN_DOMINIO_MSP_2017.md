# Resumen del Dominio — Lineamientos MSP 2017 para Huertos Medicinales (Kawsapacha V2)

- **Proyecto:** Kawsapacha — Huertos Medicinales Comunitarios (ISWD652 Calidad de Software, EPN 2026B)
- **Equipo:** MalanaCode
- **Elaborado por:** Nayia Cóndor (*Analista*)
- **Fuente principal:** Ministerio de Salud Pública del Ecuador (2017). *Implementación de huertos medicinales en los establecimientos de salud del primer nivel de atención. Lineamientos* (1.ª ed.). Dirección Nacional de Salud Intercultural.
- **Propósito:** Guía de 1–2 páginas para alinear a todo el equipo (análisis, diseño, backend, frontend y QA) con el vocabulario y las reglas del dominio antes de implementar la Versión 2.

---

## 1. Marco institucional: MAIS-FCI, *Kawsapacha* y *Hampi chakra*

- **MAIS-FCI** (*Modelo de Atención Integral de Salud Familiar, Comunitario e Intercultural*) es el modelo del MSP que promueve el **diálogo intercultural** entre la medicina convencional y la medicina ancestral-tradicional. Los huertos medicinales se implementan en el **Primer Nivel de Atención** como espacios de reconocimiento de saberes ancestrales y de aprendizaje mutuo.
- **Base normativa que cita el MSP 2017:** Constitución de 2008 (Art. 57, num. 12: proteger y desarrollar la medicina ancestral), Ley Orgánica de Salud (Arts. 189 y 190) y **Acuerdo Ministerial 244** (productos naturales de uso medicinal; las plantas sólo lavadas, secadas o molidas corresponden a la *categoría C*).
- **Kawsapacha** (kichwa: *kawsay* = vida, *pacha* = tierra/tiempo) da nombre al software: «la tierra que da vida».
- **Hampi chakra** (kichwa: *hampi* = medicina, *chakra* = huerto/parcela) es el **huerto medicinal**, la unidad central del sistema.

> **Implicación para el software:** todo el contenido es **educativo, cultural y comunitario**. La app **no prescribe** tratamientos: cada ficha botánica muestra precauciones y el aviso «no sustituye la consulta médica».

## 2. Clasificación térmica andina (señalética oficial)

| Cualidad | Color de señalética | Significado en el mundo kichwa andino | Valor en el sistema |
| :--- | :--- | :--- | :--- |
| **Planta cálida / caliente** | **ROJO** | Fuego y calor; produce efectos «calientes» en el organismo. | `CALIENTE` |
| **Planta fría / fresca** | **VERDE / BLANCO** | Frescura; produce efectos «frescos» en el organismo. | `FRIA` |

- Según el MSP, la señalética de cada planta debe incluir: nombre en idioma indígena local, nombre vulgar, nombre científico, familia, uso general y el **color** de su cualidad térmica.
- La clasificación es **cultural** (por los efectos percibidos y la espiritualidad sobre los vegetales) y **no sustituye la prescripción médica** del personal de salud.

## 3. Tabla 1 del MSP 2017 — Tipos de suelo y especies compatibles

| Suelo (`enum`) | Características | Ejemplos de especies que se pueden sembrar |
| :--- | :--- | :--- |
| `ARCILLOSO` | Al humedecerse no deja pasar el agua ni el aire; requiere drenaje adecuado. | Menta, toronjil, sauce, tocte (nogal) |
| `LIMOSO` | Contiene limo arrastrado por ríos; cerca de lechos de ríos. | Arroz, lechuga, coles, ortiga |
| `ARENOSO` | No retiene el agua; requiere riego abundante. | Salvia, romero, lavanda |
| `MARGOSO` | Mezcla de arcilla, limo y arena con material vegetal. | Albahaca, milenrama, eneldo, sauco |
| `GREDOSO` | Suelo ligero y con facilidad de drenaje. | Orégano, cedrón, hierba luisa, hinojo |
| `PANTANOSO` | Cubierto de agua, cenagoso (se trabaja con camellones). | Sauco, sauce, cola de caballo, berros |

*Fuente original citada por el MSP: Donoso, J. C. (2016). Módulo Agronomía Andina. Instituto Jatun Yachay Wasi.*

## 4. Las 4 fases lunares andinas (*Killa*)

| Fase (`id`) | Nombre | Labores propicias según el MSP 2017 | Regla en el sistema |
| :--- | :--- | :--- | :--- |
| `YANA_KILLA` | Luna oscura | Preparación y abonado del suelo, abono natural, purines, control de plagas, poda, deshierbes y limpieza. | `PREPARACION` óptima (×1.25) |
| `WINAK_KILLA` | Cuarto creciente | Siembra de plantas medicinales, trasplantes y resiembras; cosecha de hojas y frutos. | `SIEMBRA` y cosecha aérea óptimas |
| `PURA_KILLA` | Luna llena | Cosecha de plantas medicinales, baños rituales, bendiciones, sanaciones y terapias; también siembra. | `SIEMBRA` y cosecha de hojas/flores óptimas |
| `WANUK_KILLA` | Cuarto menguante | Cosecha de raíces, tubérculos, semillas y granos; almacenamiento y conservación. | Cosecha de raíces/semillas óptima |

- Las siembras se realizan **al amanecer, después del ritual de inicio**; las cosechas se hacen **cuando el sol ya secó el rocío** (las plantas medicinales **no se cosechan con humedad**).
- El cálculo de la fase es **sinódico y aproximado** (orientación cultural, no efeméride oficial): si la labor coincide con la fase, se aplica el **factor 1.25**; si no, se registra con **factor 1.00** y un mensaje educativo.

## 5. Tipos de cerca recomendados (`Garden.fence`)

El MSP indica que el huerto medicinal debe estar **cercado** porque sólo puede entrar el personal involucrado. Clases de cerca: **viva** (arbustos, árboles frutales o plantas), de **material natural** (madera, piedra), **metálico** (malla) y de material reciclado o convencional.

| Valor V2 | Descripción | Compatibilidad V1 |
| :--- | :--- | :--- |
| `CERCA_VIVA` | Arbustos o plantas sembradas como barrera | — |
| `MADERA` | Postes o tablas de madera | `SI` se muestra como madera |
| `MALLA` | Malla metálica o alambre | — |
| `PIEDRA` | Muro de piedra o material natural | — |
| `NINGUNA` | Sin cerramiento (típico de huertos urbanos en recipientes) | `NO` se muestra como ninguna |

## 6. Las 8 labores del ciclo del huerto (más el riego)

| # | Labor (`TaskType`) | Qué indica el MSP 2017 |
| :-: | :--- | :--- |
| 1 | `PREPARACION` | Limpieza del terreno, abonado y preparación del suelo en *Yana Killa* (15 días de reposo antes de sembrar). |
| 2 | `SIEMBRA` | Por semillas, estacas, esquejes o plántulas; al amanecer, en *Wiñak* o *Pura Killa*. |
| 3 | `CUIDADO` | Cuidados de crecimiento: deshierbe, replantes, aporque, ceniza contra plagas. **No se usan agroquímicos.** |
| — | `RIEGO` | Con regadera o manguera al suelo; nunca chorros fuertes que «violenten» a la planta. |
| 4 | `BANO_PLANTAS` | **Baño de las plantas:** 1 o 2 días antes de la cosecha se riegan y «limpian» con regadera, conversando con ellas. |
| 5 | `COSECHA` | Ritual de gratitud a la madre tierra (5:00–7:00) y cosecha según la parte de la planta y la fase lunar. |
| 6 | `LIMPIEZA` | Limpieza manual de las partes a usar. Las plantas a secar **no se lavan después de cosechar** (se pudren). |
| 7 | `SECADO` | **A la sombra**, bajo techo y con corriente de aire, entre **10 y 15 días**. Hojas y flores sobre papel; plantas completas colgadas con la raíz hacia arriba. |
| 8 | `EMPAQUETADO` | Fundas herméticas de **100 g**, con etiqueta: nombres, familia, peso, uso, dosificación, contraindicaciones, fecha de empaque y caducidad (**6 meses** en Costa/Amazonía, **12 meses** en Sierra) y cualidad cálida/fría. |

## 7. Flujos nuevos de la V2 (audio de la demo V1)

1. **Propuesta comunitaria de plantas:** cualquier `USUARIO` puede proponer una especie que no esté en el catálogo. La propuesta nace `PENDIENTE` y sin verificar. Sólo el **Administrador MSP** la **aprueba** (queda `APROBADA` y verificada) o la **rechaza** con un motivo obligatorio. Las plantas pendientes no aparecen en el catálogo público.
2. **Ciclo dinámico por huerto (mini-catálogo y rotación):** cada cultivo tiene su propio ciclo (`cycleMonths`): las plantas de ciclo corto están listas en unas **6 a 8 semanas** (menta, manzanilla, ortiga) y las de ciclo largo tardan más (cedrón, romero). Al cosechar, el cultivo se **archiva** (`active = false`, `finishedAt`), **conservando sus actividades y puntos**, y la casilla queda libre para **rotar** con una nueva especie recomendada según el suelo.

## 8. Glosario rápido para el equipo

| Término | Significado |
| :--- | :--- |
| *Hampi chakra* | Huerto medicinal |
| *Killa* | Luna / mes lunar |
| Administrador MSP | Rol global `ADMINISTRADOR`: valida huertos, catálogo, propuestas de plantas y moderación del foro |
| Usuario | Rol global `USUARIO`: crea comunidades (propietario) o colabora con 11 permisos granulares |
| Aprendiz / Oficial / Maestro | Niveles de gamificación (0–99 / 100–299 / ≥300 puntos), **no** son roles de seguridad |
| PRJ | Puntaje de Ranking Justo = puntos validados ÷ cultivos activos (con factor lunar) |
| «La Asamblea» | Foro comunitario moderado |
| «El Resguardo» | Bodega comunitaria (herramientas, implementos, semillas, abonos y secado) |
