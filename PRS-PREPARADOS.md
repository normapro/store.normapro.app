# PRs preparados (4/12/2026)

Cada rama pendiente se ha probado en una copia aparte, sin tocar las ramas reales:
- compila (`tsc` o build);
- pasan los tests;
- se ha simulado la fusión con su base y con las otras ramas.

Abajo, por repo, va el resultado y un **texto de PR listo para copiar**. Cada texto acaba con:

> 🤖 Generated with [Claude Code](https://claude.com/claude-code)

**Recordatorio:**
- Nada en `main` sin PR.
- En `normapro-lab` no se sube nada hasta el PR, porque Vercel falla. Las ramas van en `plataforma/normapro-lab-ramas.bundle`; mira cómo recuperarlas en `PUNTO-DE-CONTROL-2026-12-03.md`, apartado 00.
- Si es un trabajo de una tarea de Azure, pon su número en el título (`#AB3550`).

---

## Editor (`editor.store.normapro.app`)

- `main` (`fa6d04f`): el build pasa.
- El lint da 31 errores y 2 avisos que **ya están en `main`**. Ninguna rama añade ninguno nuevo; se ha comparado por archivo y regla.

| Rama | Sale de | Commits propios | Build | Lint nuevo | Conflicto con `main` |
|---|---|---|---|---|---|
| `erratas` | `main` | 3 | ✅ | 0 | no |
| `fix/editor-no-perder-datos` | `erratas` | 9 | ✅ | 0 | no |
| `fix/editor-mensajes-y-listados` | `no-perder-datos` | 7 | ✅ | 0 | no |
| `fix/editor-formularios` | `mensajes-y-listados` | 7 | ✅ | 0 | no |
| `fix/leads-listado-pantalla` | `formularios` | 2 | ✅ | 0 | no |
| `fix/d-27-orden-editor` | `formularios` | 1 | ✅ | 0 | no |
| `fix/id-9-prensa-editor` | `formularios` | 1 | ✅ | 0 | no |
| `fix/d-23-enlace-informe` | `main` | 1 | ✅ | 0 | no |
| `fix/cn-5-modelos-blog` (otra sesión, **solo en local**) | `main` | 1 | ✅ | 0 | no |

- **Choque:** `fix/cn-5-modelos-blog` choca con la cadena desde `fix/editor-no-perder-datos` en `src/components/shared/Editor.tsx`:
  - en la cadena, los estados de error son `loadError`, `loading` y `saving`;
  - en cn-5, el estado es `errorApi`, y además está el mensaje «Error al guardar.».

  Hay que resolverlo a mano al fusionar la segunda.
- Todas las demás combinaciones se fusionan limpias. Ojo: después de cada fusión no se ha vuelto a compilar el resultado combinado.
- **Orden de los PR:**
  1. `erratas`
  2. `no-perder-datos`
  3. `mensajes-y-listados`
  4. `formularios`
  5. En cualquier orden: `leads-listado-pantalla`, `d-27-orden-editor` e `id-9-prensa-editor`.
  6. `d-23-enlace-informe`, en cualquier momento.
  7. `cn-5-modelos-blog`, al final, resolviendo `Editor.tsx`.

### Textos de PR

**`erratas` → `main`. «Erratas de los textos del editor»**
Corrige tildes y eñes en los textos del editor. Pone «FAQ» en mayúsculas y traduce «Video URL». El título de cada módulo pasa a coincidir con el del menú lateral. Solo cambia textos. Build en verde y sin lint nuevo.

**`fix/editor-no-perder-datos` → `main`. «El editor ya no pierde datos al guardar»**
- Guardar la ficha de aplicaciones, consultorías e historias ya no borra su landing.
- Editar el prólogo de un informe ya no borra los bloques a partir del segundo, y se mantienen los espacios y los saltos de línea.
- Los bloques con esquema conservan sus claves extra. Un JSON no válido se avisa en lugar de guardarse como texto.
- Si falla la carga, se avisa y no deja guardar la ficha vacía.
- El botón Guardar se desactiva mientras se envía, para evitar duplicados.
- Las fechas se guardan en hora local, sin perder un día al volver a abrirlas.
- Pide confirmación antes de eliminar un bloque.
- El slug de las noticias, y la solución, el ámbito y el sector, solo se eligen al crear.

Va después de `erratas`.

**`fix/editor-mensajes-y-listados` → `main`. «Mensajes y listados más claros»**
Los avisos de eliminar llevan tildes y «FAQ», y nombran el registro que se borra. El aviso de JSON no válido también lleva tildes. Un listado sin resultados acaba en punto. Va después de `no-perder-datos`.

**`fix/editor-formularios` → `main`. «Fechas y campos bloqueados en formularios»**
Una fecha sin hora (noticias) se envía como fecha local aunque no se haya tocado. Un textarea bloqueado se ve atenuado, como el resto de campos. Va después de `mensajes-y-listados`.

**`fix/leads-listado-pantalla` → `main`. «Pantalla Contactos web»**
Añade la pantalla de listado de los contactos que llegan desde la web (tipo `lead`), con su entrada en el menú y su llamada a la API. Es de solo lectura. Necesita la ruta de la API de `fix/leads-listado-editor` (api-store). Va después de `formularios`.

**`fix/d-27-orden-editor` → `main`. «Orden y fecha de los contenidos (D.27)»**
Añade el campo «Orden» en aplicaciones, ámbitos y packs, y el campo «Fecha» en informes, para ordenar la store y fechar los informes. Va con `fix/d-27-orden-y-fecha` de la API, y antes hay que ejecutar `sqls/orden_y_fecha_informes.sql`.

**`fix/id-9-prensa-editor` → `main`. «Pantalla Prensa (ID.9)»**
Añade la pantalla Prensa, para dar de alta, editar y borrar las apariciones en prensa del Instituto. Va con `fix/id-9-prensa` de la API.

**`fix/d-23-enlace-informe` → `main`. «Enlace del informe en el bloque Descarga informe (D.23)»**
Añade dos campos opcionales al bloque «Descarga informe»: el enlace al informe (https) y su título. Con enlace, la API manda el informe por correo a quien rellena el formulario de la landing. Va con `fix/d-23-informe-historias` (API) y `fix/d-23-aviso-historias` (web).

**`fix/cn-5-modelos-blog` → `main`. «Modelos de entrada del blog (CN.5)»**
El editor de noticias deja elegir el modelo de entrada: noticia, vídeo o artículo. Añade estos campos:
- entradilla, pie de foto y publicación original;
- ficha del evento, vídeo y galería;
- texto con formato, «Lo que debes saber» y frase destacada.

Al fusionarla hay que resolver `Editor.tsx` con la cadena del editor. Ahora mismo está solo en local, en el PC de casa.

---

## API de la web (`api-store.normapro.app`)

`main` (`f9c51b4`) da `tsc` 0 errores y 32 tests en verde, sin ningún fallo previo.

**Las 18 ramas dan `tsc` 0 errores y todos sus tests en verde.** Los tests usan mocks, así que no se ha probado contra la base de datos real ni contra Mandrill. Todas salen de `main`, así que se fusionan con `main` sin conflictos.

| Rama | Commits | Tests | Depende de / incluye |
|---|---|---|---|
| `fix/swagger-yaml` | 1 | 32 ✅ | |
| `fix/api-errores-y-login` | 9 | 39 ✅ | |
| `fix/login-tiempo-constante` | 12 | 42 ✅ | incluye `api-errores-y-login` |
| `fix/editor-updates-parciales` | 5 | 45 ✅ | **choca con d-27** |
| `fix/d-27-orden-y-fecha` | 4 | 69 ✅ | **choca con editor-updates-parciales** |
| `fix/leads-listado-editor` | 3 | 46 ✅ | |
| `fix/d-7-aviso-leads` | 3 | 44 ✅ | |
| `fix/d-7-correos-diseno` | 10 | 96 ✅ | incluye `d-7-aviso-leads` |
| `fix/d-23-informe-por-correo` | 11 | 99 ✅ | incluye las dos d-7 |
| `fix/d-23-informe-historias` | 12 | 108 ✅ | incluye `d-23-informe-por-correo` |
| `fix/38-9-noticias-fecha` | 3 | 33 ✅ | |
| `fix/st-api-05-cliente-url` | 5 | 36 ✅ | |
| `fix/clientes-sin-url` | 3 | 34 ✅ | |
| `fix/crear-solucion-id-vacio` | 3 | 38 ✅ | |
| `fix/slug-ambito-sin-sector` | 3 | 34 ✅ | |
| `fix/editor-jwt-scope` | 3 | 36 ✅ | |
| `fix/e5-cors-api-docs` | 3 | 45 ✅ | |
| `fix/id-9-prensa` | 3 | 52 ✅ | |

- **Único choque:** `d-27-orden-y-fecha` con `editor-updates-parciales`, en `app/models/editorStoreModel.ts` y `app/models/storeModel.ts`. Cómo resolverlo está en un commit de docs de la propia d-27 y en el traspaso, apartado 2. El resto de pares se fusionan limpios.
- **Cadenas:** al abrir el PR de la rama base, los PR siguientes solo muestran sus commits propios.
  - `d-7-aviso-leads` → `d-7-correos-diseno` → `d-23-informe-por-correo` → `d-23-informe-historias`. Basta con abrir el PR de la que quieras publicar, y entran también las anteriores.
  - `api-errores-y-login` → `login-tiempo-constante`.
- **Sin probar:**
  - las ramas que no son `fix/`: `buscador-y-leads`, `docs/escaner-documentacion` y `feature-Hugo`;
  - las de la otra sesión, solo en local: `fix/d-24-limpiar-citas-ia` y `fix/cn-5-modelos-blog`.

### Textos de PR

**`fix/d-7-correos-diseno` → `main`. «Avisos y acuses de los contactos de la web, con el diseño de NormaPro (D.7)»**
Incluye `fix/d-7-aviso-leads`. Al crear un contacto en la web se envían dos correos por Mandrill:
- **al comercial**, un aviso claro: nombre, qué pide, de dónde viene, los datos y los botones Llamar y Responder;
- **al visitante**, un acuse con los pasos siguientes y opiniones de clientes, con pie legal y banner.

El remitente es solo `@normapro.es`. El envío se hace en segundo plano: si falla, el contacto se guarda igual. Necesita estas variables en el servidor: `MANDRILL_API_KEY`, `LEADS_AVISO_EMAIL`, `LEADS_REMITENTE_EMAIL` y, si se quiere, `LEADS_EDITOR_CONTACTOS_URL`. 96 tests en verde.

**`fix/d-23-informe-por-correo` → `main`. «El informe llega por correo (D.23)»**
Va después de D.7. Al pedir un informe desde su página, el acuse lleva la tarjeta «Tu informe» y el botón «Leer el informe», que abre su página pública. 99 tests.

**`fix/d-23-informe-historias` → `main`. «El informe también llega desde las historias de éxito (D.23)»**
Va después de la anterior. Si se pide desde `/historias/{slug}`, el correo lleva el enlace que el equipo puso en el bloque «Descarga informe» de esa historia. Solo admite https. Sin enlace, el correo no promete nada. 108 tests.

**`fix/api-errores-y-login` → `main`. «Errores con su código correcto y login del editor más seguro»**
- Los errores de la web pública devuelven su código HTTP correcto.
- Los errores del editor ya no enseñan detalles de MySQL.
- El login del editor admite como mucho 10 intentos cada 15 minutos por IP, y responde 500 si se cae la base de datos.

39 tests.

**`fix/login-tiempo-constante` → `main`. «El login no revela qué emails existen»**
Va después de la anterior. Cuando el email no existe, compara igualmente contra un hash de relleno, para que el tiempo de respuesta no delate qué emails están registrados. 42 tests.

**`fix/editor-updates-parciales` → `main`. «Guardar en el editor ya no borra datos»**
Los UPDATE parciales del editor usan listas blancas de columnas. Guardar una ficha ya no borra su landing ni el prefijo y el texto web de ámbitos y sectores. 45 tests. Choca con d-27: ver el traspaso.

**`fix/d-27-orden-y-fecha` → `main`. «Orden de la store y fecha de los informes (D.27)»**
Orden manual de aplicaciones, ámbitos y packs, y fecha de los informes. Se guardan desde el editor y la store los usa. **Antes hay que ejecutar `sqls/orden_y_fecha_informes.sql`.** Choca con `editor-updates-parciales`. 69 tests.

**`fix/leads-listado-editor` → `main`. «Listado de contactos web para el editor»**
Nuevo `GET /v1/editor/store/leads`: de solo lectura, paginado (50 por defecto), del más reciente al más antiguo y con filtro por `origen_ruta`. 46 tests.

**`fix/id-9-prensa` → `main`. «Apariciones en prensa desde el editor (ID.9)»**
Alta, edición y borrado de las apariciones en prensa, lectura por id y listado ordenado por fecha. 52 tests.

**`fix/38-9-noticias-fecha` → `main`. «Noticias ordenadas por fecha»**
Las noticias se listan de la más nueva a la más antigua por fecha, no por id. 33 tests.

**`fix/st-api-05-cliente-url` → `main`. «Editar un cliente no rompe su URL»**
Al editar un cliente ya no se guarda una URL local ni se anula su permiso web. 36 tests.

**`fix/clientes-sin-url` → `main`. «Clientes sin URL»**
La lista pública de clientes devuelve vacía la URL que falta, en lugar de `http://localhost:3000`. 34 tests.

**`fix/crear-solucion-id-vacio` → `main`. «Crear solución con id vacío da 400»**
Un id vacío, nulo o 0 responde 400 en lugar de usar 0. 38 tests.

**`fix/slug-ambito-sin-sector` → `main`. «slug_ambito con ámbito "all"»**
Con ámbito «all» y sin sector, la lista de soluciones devuelve `slug_ambito`. 34 tests.

**`fix/editor-jwt-scope` → `main`. «El editor solo con tokens editor_admin»**
Las rutas del editor rechazan con 401 los tokens que no tienen el scope `editor_admin`. 36 tests.

**`fix/e5-cors-api-docs` → `main`. «CORS y api-docs solo en desarrollo»**
Separa los orígenes CORS de desarrollo. En producción no se monta `/api-docs` ni se admiten orígenes de desarrollo. 45 tests.

**`fix/swagger-yaml` → `main`. «YAML de Swagger corregido»**
Corrige YAML no válido en los bloques `@openapi` de packs. Solo cambia documentación.

---

## Web (`store.normapro.app`)

Se han probado 43 ramas remotas y la local `fix/d-23-aviso-historias`, que es igual a la remota (`884329f`). Las fusiones se probaron en seco.

**tsc:** todas dan los mismos 24 errores conocidos de `@fortawesome`, igual que `main`. **Ninguna añade errores nuevos.** Hay dos excepciones, `feature-Hugo` y `security/hardening`, y en las dos los errores vienen de que la rama es muy antigua (212 y 145 commits por detrás), no de su cambio.

**next build** falla por los paquetes de pago `@fortawesome/pro-*`, igual que en `main`. ESLint y la web en marcha no se han probado.

**Base:** casi todas las `fix/*` salen de `plan-optimizacion-home` (PH). Primero va el PR de PH a `main`, después el resto. Salen de `main`:
- `fix/erratas-codigo-textos`
- `erratas`
- `lote-programador-3`
- `docs/escaner-documentacion`
- `security/hardening`
- `feature-Hugo`

**Dependencias:**
- `46-4` y `d-23-aviso-enviado` van después de `46-3`.
- `d-23-aviso-historias` va después de `d-23-aviso-enviado`.
- `descarga-informe-accesible` va después de `46-2`.
- `doc-47-nueve-packs` va después de `4-a`.
- `id-3` incluye `id-12`.
- `pie-instituto-accesible` incluye `62-1`.

**Choques entre ramas.** De 88 pares, 68 se fusionan limpios. Estos son los que chocan, y hay que elegir uno o rehacer el segundo:
- `46-4-modal-aviso-correo` con las dos `d-23-aviso-*`, en `DescargaInformeModal.tsx`. Las dos hacen el aviso «enviado». **Recomiendo quedarse con las d-23.**
- `actualidad-temas-editor` con `id-12` e `id-3`, en `ActualidadGridSection.tsx`.
- `i2-19-portada-instituto` con `id-12` e `id-3`, en `HomeInstituto.tsx` e `InformesGridSection.tsx`.
- `id-5-redes` con `pie-instituto-accesible`, en `FooterInstituto.tsx`.
- `d-21-contacto-envia` con `lote-programador-3`, en `ContactoFormSection.tsx`.
- `id-12` e `id-3` con `lote-programador-3`, en 11 archivos de Instituto.
- `erratas-codigo-textos` con PH, en `Footer.tsx` y `Navbar.tsx`. Hay que rehacerla sobre PH.
- `feature-Hugo` con `main`, en `.gitignore`.

**Seguridad:** el token de FontAwesome está en claro en el `.npmrc` de `main`. `security/hardening` lo quita, así que conviene rehacerla sobre `main` actual.

### Textos de PR (uno por rama, base PH salvo que se diga)

- **plan-optimizacion-home → main:** optimización de la portada y la cabecera: textos, titulares, orden de las áreas, foco visible, menú accesible, ventana del informe, eventos y newsletter.
- **13-a:** Soluciones abre con la primera pestaña activa y añade «Todos».
- **14-6:** «Productos para…» solo sale si el sector tiene título.
- **18-7:** «Otras soluciones» enlaza a la ficha del sector, y las tarjetas crecen con el texto.
- **25-3:** las ventanas se abren por encima del chat.
- **28-1:** el término buscado sale en negrita.
- **29-a:** el buscador no repite soluciones.
- **4-a:** en móvil, los filtros de packs se deslizan en una fila.
- **41-5:** ficha de noticia limpia, con tildes e imagen por defecto.
- **42-1:** el listado de informes lleva la cabecera común.
- **43-1:** la ficha de informe se lee bien, en párrafos y en móvil.
- **43-4:** el botón de descarga lleva icono de PDF.
- **46-2:** asterisco en los campos obligatorios.
- **46-3:** textos del plan en la ventana de descarga.
- **46-4:** aviso «Revisa tu correo». Choca con d-23.
- **47-a:** en móvil se ven 3 opiniones y un botón «Ver más».
- **62-1:** enlaces legales subrayados y pie del Instituto ordenado.
- **actualidad-temas-editor:** los temas mal escritos en el editor se ven bien.
- **clientes-sin-url:** los logos sin web no llevan enlace.
- **d-13:** «Solicita un diagnóstico gratuito».
- **d-21:** «Contáctanos» envía de verdad y avisa si falla.
- **d-23-aviso-enviado:** la ventana confirma el envío.
- **d-23-aviso-historias:** las landings mandan el informe si tiene enlace. Va con api-store `fix/d-23-informe-historias` y con el editor `fix/d-23-enlace-informe`.
- **d-26:** con las cookies rechazadas, los vídeos piden «Aceptar y ver».
- **d-27:** fecha en la ficha del informe.
- **descarga-informe-accesible:** cada error queda unido a su campo.
- **doc-47:** la portada muestra 9 packs y «Ver todos».
- **i0-11:** quita el dominio inicie, que no funciona.
- **i0-7:** quita el kit de Font Awesome, que da 403.
- **i0-9:** página 404 de verdad.
- **i2-19:** las rejillas del Instituto no se repiten.
- **id-12:** todo se ve dentro del Instituto.
- **id-3:** lo de id-12, más los enlaces del Instituto arreglados.
- **id-5:** redes correctas y nuevo Instagram.
- **id-9-prensa-web:** prensa con el id y la fecha de la API.
- **menu-robustez:** el menú no se rompe si la API falla.
- **pie-instituto-accesible:** el pie del Instituto es más accesible.
- **po-14:** las imágenes de la portada usan next/image.
- **erratas / erratas-codigo-textos (→ main):** tildes y erratas.
- **lote-programador-3 (→ main):** enlaces a www.normapro.es y formulario de contacto en columna.
