# Erratas y fallos de texto en la web de NormaPro

Fecha de la revisión: 3 de diciembre de 2026. Solo se ha leído: no se ha cambiado nada.

## Qué se ha revisado

- Los datos de la API pública (https://api-store.normapro.app/v1/store/...): soluciones (118, y el detalle de cada una), packs (17 y su detalle), ámbitos, sectores, aplicaciones, consultoría, testimonios, clientes, actualidad, informes, historias, y las listas grandes de preguntas frecuentes (8.842), beneficios (16.705), problemas (14.501), casos de uso (8.800) y características (16.919). En total unos 77.000 textos distintos.
- Los textos fijos del código (`src/` de store.normapro.app: páginas, componentes, alt, aria-label, mensajes).
- Se comprobó en la web real (www.normapro.es) que lo grave se ve de verdad: noticia con "Lorem ipsum", página de pack con "Una prueba", ficha de solución con enlaces raros pegados, "Admistración Pública" y "Union Europea" sin tilde.
- No existe ninguna carpeta "erratas" en el repositorio, así que no había lista previa. Todo lo de abajo es nuevo.
- Cómo se leen las referencias: `endpoint, id` significa la API y el número del registro (por ejemplo `faq, 1178` es `/v1/store/faq`, id_faq 1178). Para solución y pack el detalle es `/v1/store/solucion/<slug>` y `/v1/store/packs/<slug>`.
- Las direcciones (slugs) sin tilde como `gestion-de-calidad` son normales en una URL y NO se cuentan como error. Solo se cuentan las que llevan una falta de verdad (por ejemplo `almacenamieto`).

## Lo más grave (resumen)

1. Texto de relleno "Lorem ipsum" en las dos noticias de Actualidad (se ve en la web).
2. 664 textos de la API (preguntas frecuentes, características, casos, beneficios y problemas) llevan pegadas citas de ChatGPT del tipo `([normapro.es](https://normapro.es/...?utm_source=openai))`. En la web se ven tal cual, como texto. Es lo más extenso.
3. "Una prueba" como descripción corta del pack de Calidad ISO 9001 (se ve en la página del pack).
4. Los 5 clientes de la API tienen como enlace `http://localhost:3000`.
5. Marca mal escrita: "Normapro" en un pack y en dos textos alt del código.
6. Varias faltas claras en títulos de soluciones: "almacenamieto", "ormativo", "Plantila", "saitaria", "desinfectación", "Admistración".

## Tabla de fallos (ordenada por importancia)

### A. Texto de relleno o basura

| Nº | Dónde | Texto actual | Corrección propuesta | Tipo |
|---|---|---|---|---|
| 1 | `actualidad, id 2` campo `content` (párrafos 2 y 3). Web: /actualidad/t21-marzo-2023-inaugurada-en-ubeda-las-xi-jornadas-del-ciclo-integral-del-agua | "Lorem ipsum dolor sit amet, consectetur adipiscing elit…" y "Donec vitae elit vel nisl congue…" | Quitar los dos párrafos o poner el texto real de la noticia | relleno |
| 2 | `actualidad, id 1` campo `content` (párrafos 2 y 3). Web: /actualidad/compliance-penal-y-canal-interno-de-denuncias-en-empresas-de-cuidados-de-personas | Los mismos dos párrafos "Lorem ipsum…" | Igual que el anterior | relleno |
| 3 | `packs` y `mainpacks`, id 1, campo `shortDescription`. Se ve en /soluciones/gestion-de-calidad/packs/normapro-gestion-de-calidad-iso-9001 | "Una prueba" | Una frase real, o dejarlo vacío como en los demás packs | relleno |
| 4 | 664 textos de la API con citas de IA pegadas: `faq` (179 textos), `caracteristicas` (219), `casos-de-uso` (112), `beneficios` (72), `problemas` (65), más el detalle de las soluciones 28, 44, 45, 47, 48, 62, 74 y 105. De ellos, 553 llevan `utm_source=openai`. Ejemplos: `faq, 8436`; `beneficios, 945`; `caracteristicas, 1553`; `casos-de-uso, 775`; en `solucion/gestion-del-cumplimiento-en-el-almacenamieto-de-productos-quimicos-apq` (campos solucionPragma, caracteristicasPragma, casosdeusoPragma) | "…tranquilidad. ([normapro.es](https://normapro.es/gestor-documental/?utm_source=openai))" | Borrar de cada texto todo lo que va entre `([` y `))`. Se puede hacer con una búsqueda y reemplazo en la base de datos con el patrón `\s*\(\[[^\]]*\]\([^)]*\)\)` | relleno (basura copiada de una IA) |
| 5 | `actualidad, id 2` campo `title` y `slug`. Web: /actualidad/t21-marzo-2023-… | "T21 marzo 2023 Inaugurada en Úbeda las XI Jornadas del Ciclo Integral del Agua" | "Inauguradas en Úbeda las XI Jornadas del Ciclo Integral del Agua" (sobra "T21 marzo 2023" y "Inaugurada" debe ir en plural). Además el campo `fecha` dice "10 junio 2023", que no coincide con el título | relleno / ortografía |
| 6 | `actualidad, id 2` campo `content`, párrafo 1 | "…entre responsables de administraciones públicas… empresas…" (la frase acaba cortada con puntos suspensivos) | Completar la frase: "…públicas, empresas y expertos del sector" | relleno (texto cortado) |
| 7 | `listsoluciones`, ids 12, 15, 17 y 20 (campo `description`) | "Automatización de procedimientos de **norma**", "Gestión de formación y capacitación **en**", "Informe anual para la dirección según **norma**", "Evaluación del desempeño en Calidad **norma**" | Títulos incompletos (falta el nombre de la norma, por ejemplo "…según norma ISO 9001"). Completarlos o quitar la palabra suelta. Además estas 4 soluciones (y la id 1 y la 115) devuelven "solucion no encontrada" si se pide su detalle con ese nombre | relleno (texto incompleto) |

### B. Marca mal escrita

| Nº | Dónde | Texto actual | Corrección propuesta | Tipo |
|---|---|---|---|---|
| 8 | `packs, id 13` campo `description` (también sale en la lista de packs) | "Portal del empleado Normapro" | "Portal del empleado NormaPro" | marca |
| 9 | Código: `src/app/sites/normapro/nosotros/page.tsx:29` (alt de la foto del equipo) | `alt="Equipo Normapro"` | `alt="Equipo NormaPro"` | marca |
| 10 | Código: `src/app/sites/normapro/partners/page.tsx:27` (alt de la foto) | `alt="Equipo Normapro"` | `alt="Equipo NormaPro"` | marca |

(No se ha encontrado "NormaPRO", "Norma Pro" ni "NORMAPRO" en textos visibles. Los nombres de archivo y de variables como `HomeNormapro` no cuentan.)

### C. Enlaces de prueba o rotos

| Nº | Dónde | Texto actual | Corrección propuesta | Tipo |
|---|---|---|---|---|
| 11 | `clientes`, ids 18 (Somajasa), 15 (Macrosad), 10 (Calidad Pascual), 9 (EMACSA) y 11 (Asisa), campo `url`. El código los usa como enlace en los logos de clientes (SolutionsHero.tsx:59, SolutionsHeroSector.tsx:94, ClientCarousel.tsx:69, ClientsMuralSection.tsx:41) | `http://localhost:3000` | Poner la web real de cada cliente, o dejar el campo vacío para que el logo no sea un enlace. (En el código habría que no pintar el enlace si no hay URL) | enlace |
| 12 | `/v1/store/prensa` (la usa la página /apariciones-prensa del sitio del Instituto) | Responde error 500 con el texto "Table 'store.storePrensa' doesn't exist" | Es un fallo de la base de datos (falta la tabla). Al no haber datos, la página puede quedarse con el mensaje de error "Error al obtener apariciones en prensa" | enlace / servicio roto |

### D. Faltas de ortografía y tildes en los datos (API, se arregla desde el editor)

| Nº | Dónde | Texto actual | Corrección propuesta | Tipo |
|---|---|---|---|---|
| 13 | `sectores, id 11` campo `description` (se ve en el menú y en /soluciones/all/sector/admistracion-publica) | "Admistración Pública" | "Administración Pública". También el slug `admistracion-publica` lleva la falta (cambiarlo exige redirección) | ortografía |
| 14 | `listsoluciones, id 44` y detalle de la solución (también en `packs/…iso…` id 7, solución nº 14) | "Gestión del cumplimiento en el almacenamieto de productos químicos (APQ)" | "almacenamiento" (y el slug `…-almacenamieto-…`) | ortografía |
| 15 | `listsoluciones, id 62` | "Cumplimiento ormativo en centros sanitarios" | "Cumplimiento normativo en centros sanitarios" (y el slug `cumplimiento-ormativo-…`) | ortografía |
| 16 | `listsoluciones, id 60` y `packs, id 8` (solución nº 12 de ese pack) | "Plantila mapa documental" | "Plantilla mapa documental" (y el slug `plantila-mapa-documental`). La solución id 1 se escribe bien ("Plantilla Mapa Documental"), pero con mayúsculas distintas | ortografía |
| 17 | `packs, id 16` (solución nº 3, `descripcion` y slug) | "Gestión de formación y capacitación en normativa saitaria" | "…normativa sanitaria" (y el slug `…-normativa-saitaria`) | ortografía |
| 18 | `listsoluciones, id 54` | "Plan de limpieza y desinfectación" | "Plan de limpieza y desinfección" | ortografía |
| 19 | `listsoluciones, id 2` y `packs` ids 2, 10, 11, 14 (campo `descripcion`) | "…trazabilidad para auditorias de gestión de la calidad" | "auditorías" (con tilde) | ortografía |
| 20 | `listsoluciones, id 104` | "Gestión de curriculums vitae" | "Gestión de currículum vitae" (o "currículos"). "curriculums" no es la forma normal | ortografía |
| 21 | `listsoluciones, id 100` | "Encuestas␣␣y medición de clima laboral" (dos espacios) | Un solo espacio | ortografía |
| 22 | `pack id 3`, campo `problemaPragma` | "…cumplimiento ambiental, ayudandote a asegurar…" | "ayudándote" | ortografía |
| 23 | `faq, id 1178` (pregunta) | "personal distribuado en diferentes centros" | "distribuido" | ortografía |
| 24 | `faq, id 6285` (pregunta) | "personal distribuído en múltiples domicilios" | "distribuido" (sin tilde) | ortografía |
| 25 | `faq, id 5308` (respuesta) | "medidas preventivas exigadas por la ley" | "exigidas" | ortografía |
| 26 | `testimonios, id 3` campo `description` | "a la hora de invetariar la maquinaria" | "inventariar" | ortografía |
| 27 | `testimonios, id 3` campo `cargo` | "Compliance & Risck BP" | "Compliance & Risk BP" | ortografía |
| 28 | `testimonios, id 4` campo `description` | "Son lideres en su sector de actividad" | "Son líderes en su sector de actividad." (con tilde y punto final) | ortografía |
| 29 | `casos-de-uso, id 4414` | "Un proveedor de materiasnas presenta fallos…" | "materias primas" | ortografía |
| 30 | `casos-de-uso, id 7789` | "con diversos greños mediante correos y llamadas" | Palabra inexistente. Probablemente "gremios" o "contratistas" (a confirmar con quien lo escribió) | ortografía |
| 31 | `casos-de-uso, id 3376` | "una cuadrata de instalación no puede acceder a un nodo crítico" | Palabra inexistente. Probablemente "cuadrilla" | ortografía |
| 32 | `problemas, id 8345` | "prevención de delitos penenciales relacionados con la actividad extractiva" | Palabra inexistente. Quizá "penales" (a confirmar) | ortografía |
| 33 | `caracteristicas, id 6877` y `casos-de-uso, id 5721` | "derechos ARSULI" | "ARSULIPO" (sigla completa, como en `caracteristicas, id 11105`) | ortografía / coherencia |
| 34 | `caracteristicas, id 6907` | "derechos ARSULL" | "ARSULIPO" | ortografía |
| 35 | `informes, id 1` (Guía práctica CSRD), campo `prologo`. Web: /informes/guia-practica-para-cumplir-con-la-normativa-europea-de-sostenibilidad-directiva-2022-2464-csrd | Todo el resumen ejecutivo está escrito sin tildes ni eñes: "Union Europea", "presentacion de informes", "informacion", "vision", "integracion", "recopilacion", "Auditoria y validacion", "estandares", "utiles", "guia practica", "comprension", "equipandolas", "contaran", "accion", "alineacion", "organizacion", "mas precisos", "tambien", "desafio", "pequenas", "terminos", "reputacion", "asi como", "estan obligadas", "elaboracion" | Rehacer el texto con tildes: Unión, presentación, información, visión, integración, recopilación, Auditoría y validación, estándares, útiles, guía práctica, comprensión, equipándolas, contarán, acción, alineación, organización, más, también, desafío, pequeñas, términos, reputación, así, están, elaboración. Revisar además el texto de `textoDescarga` | ortografía |
| 36 | `informes, id 3` campo `indice` (segundo título) | " Los desafíos de la seguridad empresarial en internet" (espacio delante) | Quitar el espacio inicial | ortografía |
| 37 | `historias, id 2` (Calidad Pascual), bloque `DescargaInformeSection` | "descarga el informe de caso de exito" | "caso de éxito" | ortografía |
| 38 | `historias, id 3` (Robert Bosch), primer bloque, texto del grupo | "servicios relacionados englobadas que cuenta con más de 460 filiales" | "servicios relacionados, englobados en un grupo que cuenta con…" (falla la concordancia y falta una palabra) | ortografía / concordancia |
| 39 | `historias, id 1` (EMACSA), primer bloque | "La implementación de un sistema eficiente de prevención y gestión de cumplimiento todas sus instalaciones es un reto prioritario minimizar riesgos y optimizar recursos." | Faltan palabras: "…de cumplimiento en todas sus instalaciones es un reto prioritario para minimizar riesgos…" | ortografía / concordancia |
| 40 | `historias, id 2` (Calidad Pascual), bloque "Reto del proyecto" | "Los retos incluían adaptarse a normativas cambiantes, optimizando los procesos internos… y fortalecer su reputación." | "…optimizar los procesos internos… y fortalecer su reputación" (los verbos deben ir en infinitivo todos) | ortografía / concordancia |
| 41 | `actualidad, id 1` campo `content` (párrafo 1) | "El próximo 14 de abril lel Círculo Empresarial…" | "El próximo 14 de abril el Círculo Empresarial…" (sobra la "l"). Además termina sin punto final | ortografía |
| 42 | `testimonios, ids 9, 7 y 6` (campos `description` y `cargo`) | Hay espacios invisibles (carácter de ancho cero) pegados en los textos, y en los cargos faltan separadores: "Gerente ASA ANDALUCÍA Asociación de…", "Director de operaciones CASI Cooperativa Agraria" | Limpiar los espacios invisibles y separar cargo y empresa con coma | ortografía (formato) |
| 43 | `historias, id 1` (EMACSA), lista "¿Por qué es un éxito?" | Títulos con dos puntos al final y mayúsculas en cada palabra: "Impacto Positivo en las Operaciones:", "Alta Adopción y Satisfacción Interna:", "Resultados Cuantificables y a Largo Plazo:" | Sin dos puntos y solo la primera en mayúscula, como en los demás títulos | ortografía (mayúsculas) |
| 44 | `testimonios, id 1` campo `persona` | "Arturo Albadalejo Ruiz" | Posible errata del apellido ("Albaladejo"). Confirmar con el cliente. Igual con "Victor José Martínez Gómez" (id 5): probablemente "Víctor" | ortografía (a confirmar) |

### E. Faltas en el código (hay que cambiar archivos)

| Nº | Dónde (archivo:línea) | Texto actual | Corrección propuesta | Tipo |
|---|---|---|---|---|
| 45 | `src/app/sites/normapro/actualidad/[noticia]/page.tsx:73` | "No se encontro la noticia." | "No se encontró la noticia." | ortografía |
| 46 | `src/components/landings/DescargaInformeModal.tsx:167` | "No se pudo enviar. Intentalo de nuevo en unos minutos." | "Inténtalo" | ortografía |
| 47 | `src/components/menu/Navbar.tsx:197` y `src/components/menu/NavbarInstituto.tsx:103` (aria-label del botón del menú) | `aria-label="Abrir menu movil"` | "Abrir menú móvil" | ortografía |
| 48 | `src/app/sites/normapro/aviso-legal/page.tsx:73` | "contenidos de terceros sitios" | "contenidos de sitios de terceros". Además "éste" va sin tilde ("este") según la norma actual | ortografía |
| 49 | `src/components/Footer.tsx:176` (alt del logo) | "Instituto de Innovación Ciencia y Empresa" | "Instituto de Innovación, Ciencia y Empresa" (falta la coma, como en el resto de la web) | ortografía |

### F. Inglés donde debería haber español

| Nº | Dónde | Texto actual | Corrección propuesta | Tipo |
|---|---|---|---|---|
| 50 | `src/components/landings/HeroSection.tsx:125` (alt de la imagen) | `alt="hero visual"` | Descripción en español, por ejemplo "Ilustración principal" | inglés |
| 51 | `src/components/landings/OpcionesSeleccionesSection.tsx:98` (alt de la flecha) | `alt="Arrow Both sides"` | `alt=""` (es decorativa) o "Flechas en ambos sentidos" | inglés |

Nota: no se cuentan como error los anglicismos técnicos normales que aparecen dentro de frases en español (compliance, Employee Journey, Time-to-Hire, Net Zero, Data Lake, supply chain, up-selling, pulse surveys, shadow IT, etc.). Si se quiere un tono más cuidado, se pueden traducir, pero no son faltas.

## Qué NO se encontró

- No hay "TODO", "xxx", "texto de prueba" ni "test" visibles en el código ni en la API (aparte de lo de arriba).
- No hay "example.com" ni "127.0.0.1". Solo `localhost:3000` en clientes. En el código aparecen "localhost" (APIs de desarrollo) y comentarios, pero no se ven en la web.
- No hay palabras repetidas seguidas, ni signos "¿" sin cerrar, ni letras mal codificadas (acentos rotos) en la API.
- No se han visto "Digitalizacion", "Mediambiente" ni "gestion" con falta en textos visibles. Esas formas solo están en direcciones (slugs), donde es normal.

## Recuento por tipo

| Tipo | Nº de puntos | Detalle |
|---|---|---|
| Relleno / basura | 7 puntos | Los puntos 1 a 7. El punto 4 afecta a 664 textos y el punto 1 y 2 a 4 párrafos de Lorem ipsum |
| Marca | 3 puntos | Puntos 8 a 10 (1 en API, 2 en código) |
| Enlace | 2 puntos | Puntos 11 y 12 (el 11 afecta a 5 clientes) |
| Ortografía / concordancia | 37 puntos | Puntos 13 a 49 (32 en API y 5 en código; los puntos 35 y 41 a 44 son de formato, mayúsculas o a confirmar) |
| Inglés | 2 puntos | Puntos 50 y 51 (en código) |
| **Total** | **51 puntos** | Más los 664 textos con citas de IA del punto 4 |

## Qué se arregla desde el editor (datos de la API) y qué necesita cambiar código

**Desde el editor (datos), 41 puntos:** puntos 1 a 8, 11 y 13 a 44. El punto 12 es de servidor (1 punto más), y los 9 de código están en la lista de abajo (41 + 1 + 9 = 51).
- Lo más urgente y rápido: quitar los "Lorem ipsum" (1, 2), el "Una prueba" (3) y los enlaces `localhost:3000` (11).
- El punto 4 (664 textos con citas de IA) es un trabajo masivo: lo mejor es una limpieza automática en la base de datos con el patrón indicado, y revisar después una muestra.
- Si se corrigen títulos de soluciones, hay que cambiar también el slug de la dirección para que no quede la falta en la URL (almacenamieto, ormativo, plantila, saitaria, admistracion). Hay que dejar una redirección desde la dirección vieja a la nueva, y el sitemap se actualizará solo, porque se genera a partir de la API.
- El punto 12 (`/prensa` con error 500) lo arregla quien lleve la API/base de datos: falta crear la tabla `storePrensa`.

**Necesita cambiar código (9 puntos):** puntos 9, 10 y 45 a 51 (alt "Normapro", mensajes de error, aria-label, aviso legal, alt en inglés, coma del pie). Opcional como parche rápido mientras se limpian los datos: que el código quite del texto las citas `([...](...))` antes de pintarlo, y que no pinte el enlace de un cliente si su URL está vacía o es localhost.
