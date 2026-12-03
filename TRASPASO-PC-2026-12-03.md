# Traspaso de trabajo · 03/12/2026

> **Para el Claude del otro PC.** Este fichero es temporal. Léelo, compáralo con el trabajo local y, cuando el usuario lo confirme, **bórralo junto con la rama `traspaso`** (pasos al final del apartado 1). No lo fusiones en ninguna otra rama.

El 03/12/2026, desde otro equipo, se hicieron arreglos solo de código en **ramas aparte**, a partir de la revisión de diseño de NormaPro (artifact «Revisión diseño NormaPro»).
- No se ha abierto ningún PR ni se ha tocado `main`.
- Todas las ramas están subidas a `origin`.
- Después se revisaron todas con las reglas de Antonio: `docs/anti_vibecoding_rules.md`, `docs/architecture_rules.md` y `docs/best_practices.md` de la API, y el estilo del código existente en la web y el editor. Las correcciones van como commits nuevos, sin reescribir historia.
- El anexo «Estado actual de las webs» ya está en el artifact, en el capítulo «Estado técnico (03/12)». Ya no hace falta añadirlo.

## 1. Qué tienes que hacer

1. En los tres repos (`store.normapro.app`, `api-store.normapro.app`, `editor.store.normapro.app`):
   ```
   git fetch --all --prune
   git log --branches --not --remotes --oneline   # trabajo local sin subir
   git status
   ```
2. Por cada rama de las tablas del apartado 2, compara sus ficheros con el trabajo local sin subir:
   ```
   git diff --name-only <base>...origin/<rama>
   ```
   - Si un fichero aparece en los dos lados, mira si arreglan lo mismo.
   - Para ver si chocan: `git merge-tree --write-tree --name-only <rama-local> origin/<rama>`. Si sale con código 1, hay conflicto.
3. Dale al usuario un informe corto:
   - qué ramas de aquí ya están hechas allí de otra forma;
   - cuáles chocan, y en qué ficheros;
   - cuáles se pueden fusionar sin más.
4. Las decisiones del apartado 4 las toma el usuario (o Antonio). No las resuelvas tú.
5. No abras PR sin que te lo pida el usuario. Antes de cada PR de la API, pasa el protocolo de Antonio:
   - `npx tsc --noEmit`;
   - arranque sin avisos YAML de Swagger;
   - `npm test`;
   - una llamada real al endpoint.
6. Cuando el usuario dé el visto bueno, borra este fichero y la rama:
   ```
   git push origin --delete traspaso
   git branch -D traspaso   # si la tenías en local
   ```

## 2. Ramas

### Store (`store.normapro.app`)
- Las ramas salen de `origin/plan-optimizacion-home` (4a6dfcd), salvo `erratas`, que sale de `origin/main`.
- `plan-optimizacion-home` tiene 21 commits que aún no están en `main`, así que las `fix/*` se fusionan **después** de ella.
- **Typecheck:**
  - `npx tsc --noEmit -p . --incremental false`;
  - los 24 errores TS2307 de `@fortawesome/pro-*` son previos, porque falta el kit privado.
- **Lint:** el lint del repo está roto: falta `eslint-config-next` en `package.json` y, con Next 16, hay que pasar a la configuración plana.
- Las 91 parejas de ramas se han probado con `git merge-tree`: **ninguna choca**.

| Rama | Sale de | Puntos | Revisar en pantalla |
|---|---|---|---|
| `erratas` | main | erratas | «Informe sin título», «Descripción demo» |
| `fix/41-5-noticia-detalle` | plan | 41.3, 41.5, 41.7, 41.9 | lateral de una noticia; imagen con URL absoluta y sin imagen |
| `fix/42-1-informes-listado` | plan | 42.1, INF.3 | `/informes` |
| `fix/43-1-ficha-informe` | plan | 43.1, 44.1, T.47, INF.7, INF.8 | ficha de informe en móvil y escritorio |
| `fix/46-2-descarga-casilla` | plan | 46.1, 25.3 | ventana de descarga con el chat abierto |
| `fix/descarga-informe-accesible` | **fix/46-2-descarga-casilla** | accesibilidad | errores de la ventana con lector de pantalla |
| `fix/28-1-buscador-barra` | plan | 28.1, 28.2, 55.2, 55.3 | término en negrita en el buscador |
| `fix/25-3-ventanas-sobre-chat` | plan | 25.3 | chat abierto y luego «Descubrir», un sector o el formulario del pie |
| `fix/menu-robustez` | plan | fallos del menú | lupa del móvil |
| `fix/14-6-cabecera-sector` | plan | 14.6, 14.7, 16.2, T.28, T.31 | `/soluciones/<ámbito>/sector/<sector>` |
| `fix/18-7-otras-soluciones` | plan | 18.7, 19.3, 20.2, 20.3, T.19 | «Otras soluciones» con sector |
| `fix/62-1-pie` | plan | 62.1–62.4, T.5 | los dos pies a 768 px y en móvil |
| `fix/pie-instituto-accesible` | **fix/62-1-pie** | accesibilidad | sellos del pie de Instituto en móvil |
| `fix/actualidad-temas-editor` | plan | categorías con errata | `/actualidad?tema=medioambiente` |
| `fix/i0-9-pagina-404` | plan | I0.9 | `/xyz` en las dos webs: debe dar 404 con «Página no encontrada» |
| `fix/po-14-portada-imagenes` | plan | PO.14, 53.3 | portada: carga con next/image; en móvil, capturas cortadas por la derecha (ajustar el 115 %) |
| `fix/clientes-sin-url` | plan | 1.1 | logos de clientes sin web: sin enlace |
| `fix/i2-19-portada-instituto` (e409a71) | plan | I2.19 | home de Instituto; las rejillas esperan a que cargue el bloque principal (filtro `excluirId === undefined \|\| …`; el `catch` del hero también avisa). Sigue chocando con `fix/id-12-todo-instituto` y `fix/id-3-enlaces-instituto` en `HomeInstituto.tsx` e `InformesGridSection.tsx` (ya chocaba antes) |
| `fix/43-4-icono-descarga` | plan | 43.4 | — |
| `fix/46-3-modal-descarga` (3be89af) | plan | 46.3, DOC.34 | ventana de descarga; el `<p>` solo sale si hay título |
| `fix/i0-7-kit-fontawesome` | plan | I0.7 | iconos `fa-duotone` en Características |
| `fix/i0-11-hosts-instituto` | plan | I0.11 | — |
| `fix/d-26-video-cookies` (b7827b8) | plan | 3.b, 19.a | portada y pack con vídeo, con cookies rechazadas: miniatura con «Aceptar y ver» y «Configurar cookies» (componente `ConsentEmbed`; el mapa de Google conserva su aviso). Revisión: la portada usa `next/image` (`remotePatterns` `i.ytimg.com` `/vi/**`), así el navegador no contacta con Google antes de aceptar; se quita la prop `embedUrl` y se lee el `src` del iframe |
| `fix/4-a-filtros-packs` | plan | 4.a | portada en móvil: filtros de packs en una fila que se desliza |
| `fix/13-a-pestana-soluciones` (fef5e4b) | plan | 13.a | `/soluciones`, `/soluciones/all` y `/soluciones/<ámbito>`: pestaña «Todos» al inicio, sin contador; «Todos» lleva `type=button` y `aria-pressed` (el resto de pestañas no tienen estado accesible: pendiente si se quiere coherencia) |
| `fix/29-a-buscador-pestana` (3e9952b) | plan | 29.a | buscador: una solución repetida sale una sola vez por pestaña (deduplica por slug y nombre; el contador «N resultados» puede seguir contando duplicados) |
| `fix/47-a-opiniones-movil` | plan | 47.a | `/nosotros` y portada en móvil: 3 opiniones y «Ver más» |
| `fix/d-21-contacto-envia` (1a96bd2) | plan | D.21 | formulario de contacto: el error se borra al editar |
| `fix/d-27-fecha-informe` (54a5448) | plan | D.27 | ficha de informe: fecha bajo el título, con el formato de los eventos («10 MAY 2026») |

### API (`api-store.normapro.app`)
- Todas salen de `origin/main` (f9c51b4). Cada una lleva su test, que se escribió primero, y su spec en `docs/<módulo>/specs/`.
- Ninguna choca con otra.

| Rama | Qué hace | Tests (con la rama) |
|---|---|---|
| `fix/38-9-noticias-fecha` | `/actualidad` por `fecha DESC, id_noticia DESC` (38.9) | 33/33 |
| `fix/st-api-05-cliente-url` | `GET /clientes/:id` sin localhost y con `permisoweb`; el PUT no los pisa | 36/36 |
| `fix/editor-updates-parciales` | los UPDATE del editor solo escriben lo recibido, con columnas en una lista blanca tipada | 45/45 |
| `fix/api-errores-y-login` | `e.status \|\| 500`; los errores ya no devuelven el SQL; nueva `editorAuthFacade`; límite de 10 intentos cada 15 min | 39/39 |
| `fix/clientes-sin-url` | la lista pública de clientes devuelve `url: ''` en vez de localhost (1.1) | 34/34 |
| `fix/crear-solucion-id-vacio` | crear una relación de solución con id vacío, nulo o 0 → 400 | 38/38 |
| `fix/slug-ambito-sin-sector` | `ambito=all` sin sector devuelve `slug_ambito` | 34/34 |
| `fix/editor-jwt-scope` | el middleware exige `scope: 'editor_admin'` (el login ya lo firma así) | 36/36 |
| `fix/e5-cors-api-docs` | en producción no se admiten orígenes de desarrollo y `/api-docs` no se monta | 45/45 |
| `fix/leads-listado-editor` | sale de `origin/main`. Contactos web (leads), solo lectura: `GET /v1/editor/store/leads` (no `/v1/editor/leads`, por `architecture_rules` §6.1). Admite `page`, `maxItems` (50, máx. 200) y `origen_ruta` exacto. No devuelve `uuid` ni `acepta_politica`. Commits: adee90c test, 238f859 feat, d8c548a docs | 46/46 |
| `fix/d-27-orden-y-fecha` | sale de `origin/main`. D.27 opción a): DDL en `sqls/orden_y_fecha_informes.sql` (`orden INT NULL` en `storeAplicaciones`, `storeAmbitos`, `storePacks`; `fecha DATE NULL` en `storeInformes`). Orden `orden IS NULL, orden ASC` con desempate por id; informes del más reciente al más antiguo (decisión a confirmar). Commits: ab3dc07 test, bbdad97 fix(api), 58cd035 docs y un docs final. **Choca solo con `fix/editor-updates-parciales`** en `editorStoreModel.ts` y `storeModel.ts`: al fusionar, añadir `'orden'` a la lista blanca de `updateAplicacion` y `updateAmbito`, y poner `getAmbitoById` con `SELECT id_ambito,description,slug,textoweb,prefijo,orden` (y su test igual). Probado: 82 tests verdes | 69/69 |
| `fix/swagger-yaml` | corrige los 8 errores YAML que ya había en `main` (0 después; 123 rutas) | 32/32 |
| `fix/login-tiempo-constante` | sale de `fix/api-errores-y-login` (encadenada); el login compara con un hash bcrypt de relleno cuando el email no existe, para que el tiempo no revele qué emails existen (E5) | 42/42 |

- Todas fusionadas juntas: 71/71 tests en verde, contando el arreglo de `scope` en los tests de `fix/st-api-05-cliente-url` y `fix/api-errores-y-login`.

### Editor (`editor.store.normapro.app`)
- Las ramas van **encadenadas**: cada una contiene la anterior, propagada con merge.
- `npm run lint` y `npm run build` pasan en todas, sin problemas nuevos respecto a main (31 errores y 2 avisos de lint, todos previos).

| Rama | Sale de | Último commit |
|---|---|---|
| `erratas` | main | b217a03 |
| `fix/editor-no-perder-datos` | erratas | d480fe9 |
| `fix/editor-mensajes-y-listados` | fix/editor-no-perder-datos | 73a5588 |
| `fix/editor-formularios` | fix/editor-mensajes-y-listados | 66142a9 |
| `fix/leads-listado-pantalla` | origin/fix/editor-formularios | fc99125 (también 90c6a1a). Menú «Contactos» > «Contactos web», ruta `/contactos-web`. Sin conflictos con `id-9-prensa-editor` |
| `fix/d-27-orden-editor` | — | 80522ab. Campo «Orden» en Aplicaciones, Ámbitos y Packs; «Fecha» en Informes |

## 3. Orden de fusión y avisos

- **Store:**
  1. `plan-optimizacion-home`;
  2. las `fix/*`;
  3. `fix/descarga-informe-accesible` después de `fix/46-2-descarga-casilla`, y `fix/pie-instituto-accesible` después de `fix/62-1-pie`.
  - `fix/46-3-modal-descarga` toca el mismo fichero que `fix/46-2-descarga-casilla` y `fix/descarga-informe-accesible`; `merge-tree` dice que no chocan.
- **API:**
  - `fix/login-tiempo-constante` va después de `fix/api-errores-y-login`. después de fusionar `fix/editor-updates-parciales` y `fix/api-errores-y-login`, hay que pasar `sendControllerError` a los 15 `catch` de `editorStoreController` que quedan en la zona de los updates parciales.
  - `testController.ts` (no está montado) aún tiene 6 `e.status | 500`.
- **Despliegue:**
  1. la web con `fix/clientes-sin-url`;
  2. la API;
  3. el editor.
  - El editor reenvía `contenidos`/`componentes` (`preserveFields`) para no perder datos con la API actual. Con la API nueva sobra y se puede quitar más adelante.
- **Pendientes que se hacen después de fusionar:**
  - Que la ficha de noticia muestre «Medioambiente» y «Digitalización» bien escritos.

## 4. Decisiones pendientes (usuario o Antonio)

- **Seguridad, brecha abierta:** `app/config/config.json` de la API tiene secretos de producción en git, y el secreto JWT es el mismo en todos los entornos. Hay que cambiar todas las claves y sacar el fichero del repo. Se ha dejado sin tocar a propósito.
- **La API pública devuelve errores de MySQL** (`storeController` responde `{ error: e }`). Si se le aplica `sendControllerError`, cambia lo que recibe la web.
- **Coste del hash de relleno del login:** `fix/login-tiempo-constante` usa coste 10. En el repo no se crean hashes, así que Antonio tiene que confirmar con qué coste están los de los editores.
- **Límite del login:**
  - lee la IP de `X-Forwarded-For`, que se puede falsear (configurar `trust proxy` según el despliegue);
  - ¿debe contar solo los intentos fallidos?
- **`/api-docs` en producción:** desaparece con `fix/e5-cors-api-docs`. Avisar a quien lo use.
- **Slug:**
  - con `fix/editor-updates-parciales`, si no llega `slug` ya no se regenera desde la descripción;
  - con `slug: ''` y sin `description`, el slug se genera a partir de una cadena vacía.
- **Enlaces de «Todas»:** algunas soluciones tienen un slug de ámbito distinto del base; esos enlaces seguirán fallando hasta decidir cuál se usa.
- **`permisoweb`:** qué significa y si la web debe ocultar clientes con él. Además, `GET /clientes/:id`, que es pública, ahora lo devuelve.
- **Categoría de pack:** ¿manda `categoria` o `id_categoria`?
- **Noticias antiguas** con «Mediambiente» y «Digitalizacion»: ¿lanzar un `UPDATE`?
- **Editor:**
  - un solo texto para la sesión caducada;
  - errores de la API que salen en inglés;
  - «No hay registros.» mientras carga;
  - ¿acepta Antonio quitar `useRef` en Guardar y volver a «Video URL»?
- **Título del informe:** se mantiene «Prólogo». Si se quiere «Resumen ejecutivo», hay que revertir el commit de la rama 43-1.
- **«Otras noticias relacionadas»:** hoy salen todas, sin filtrar.
- **Buscador:** comprobar visualmente que se nota la negrita.
- **Lupa del móvil:** le falta `aria-expanded`.
- **D.26, decidida:** sí a 3.b, 4.a, 13.a, 19.a, 29.a, 47.a y 53.a; no a 3.a ni 18.a. Ramas en el apartado 2 (53.a no necesitó cambio: el menú del móvil ya tiene «Entrar» en `plan-optimizacion-home`, commit f27d597).
- **ID.12, decidida:** a) todo dentro de Instituto. Rama `fix/id-12-todo-instituto` en curso. En el otro PC había una prueba local `instituto-todo`, sin subir: compararla con esta rama.

- **D.27, opción a) hecha:** ramas `fix/d-27-orden-y-fecha` (API), `fix/d-27-orden-editor` (editor) y `fix/d-27-fecha-informe` (store). Orden de despliegue: SQL, API, editor, store. Quien edita rellena «Orden» (mejor 10, 20, 30…) y «Fecha». Decisión a confirmar: los informes salen del más reciente al más antiguo.
- **Contactos web (leads):** `fix/leads-listado-editor` (API) y `fix/leads-listado-pantalla` (editor), solo lectura. Despliegue: API y luego editor.
- **D.7, aviso de leads: APARCADA, no se fusiona** (rama `fix/d-7-aviso-leads`). Hoy se creó en Mandrill (cuenta de la empresa) la clave «Avisos leads web». Se probó en local el 03/12/2026: ping correcto y 2 correos de prueba aceptados, enviados a `cmanager@normapro.es`. Variables: `MANDRILL_API_KEY` (la clave; solo en el entorno del servidor o en un `.env` que no se sube), `LEADS_AVISO_EMAIL=cmanager@normapro.es` y `LEADS_REMITENTE_EMAIL=cmanager@normapro.es` (`normapro.es` es el único dominio verificado en Mandrill). Para producción, Antonio pone la clave en el entorno del servidor (pm2 con `--update-env`, o `.env`), nunca en `ecosystem.config.js` ni en `config.json`. Riesgo anotado: el acuse al visitante se podría usar para mandar correos a terceros. Falta que Antonio lo apruebe.

## 5. No hecho, a propósito

- DDL de `leads` (F.26): hay que sacarlo de la BD real con `SHOW CREATE TABLE`.
- Lo que necesita contenido, diseño o tus decisiones: D.30 (SEO: T.12, T.13 y 38.8), D.13, ID.10, D.3 y D.23.

## 6. Diffs completos

Cada diff va contra la base de su rama y usa la versión subida a `origin`.

<details><summary><b>store.normapro.app</b> · <code>erratas</code> · 2 ficheros</summary>

- b71ac03 fix(textos): «Informe sin título» y «Descripción demo» con tilde

````diff
diff --git a/src/app/sites/normapro/historias/[historia]/page.tsx b/src/app/sites/normapro/historias/[historia]/page.tsx
index d7518d3..3db5ee4 100644
--- a/src/app/sites/normapro/historias/[historia]/page.tsx
+++ b/src/app/sites/normapro/historias/[historia]/page.tsx
@@ -30,7 +30,7 @@ type ClientePayload = {
 };
 
 const FALLBACK_HISTORIA_NOMBRE = 'Historia demo';
-const FALLBACK_HISTORIA_DESCRIPCION = 'Descripcion demo';
+const FALLBACK_HISTORIA_DESCRIPCION = 'Descripción demo';
 const FALLBACK_CLIENTE_NOMBRE = 'Cliente demo';
 const FALLBACK_CLIENTE_LOGO = 'NormaPro_Horizontal_Color@2x.png';
 
diff --git a/src/app/sites/normapro/informes/[informe]/page.tsx b/src/app/sites/normapro/informes/[informe]/page.tsx
index f2dd70d..dc2d4dc 100644
--- a/src/app/sites/normapro/informes/[informe]/page.tsx
+++ b/src/app/sites/normapro/informes/[informe]/page.tsx
@@ -231,7 +231,7 @@ export default async function InformeDetallePage({ params }: InformeDetallePageP
 		);
 	}
 
-	const titulo = data.titulo?.trim() || "Informe sin titulo";
+	const titulo = data.titulo?.trim() || "Informe sin título";
 	const prologoItems = data.prologoSafe;
 	const prologoHtml = data.prologoHtmlSafe;
 	const indiceItems = data.indiceSafe;
````

</details>

<details><summary><b>store.normapro.app</b> · <code>fix/41-5-noticia-detalle</code> · 4 ficheros</summary>

- b328423 fix(actualidad): la imagen de la ficha de noticia usa buildImageSrc, el mismo que la rejilla de noticias, y sale la imagen por defecto si no trae ninguna
- 6b833f6 fix(actualidad): la ficha de noticia tampoco enseña «Destacadas» (la marca que guarda el editor) como tema
- 9840b3a fix(actualidad): «No se encontró la noticia» con tilde y la imagen de la noticia ya no se rompe si viene con URL completa (41.x)
- 855573f fix(actualidad): la ficha de noticia no enseña soluciones relacionadas sin enlace y quita «Destacado» aunque venga en minúsculas (41.5, 41.3)

````diff
diff --git a/src/app/sites/normapro/actualidad/[noticia]/page.tsx b/src/app/sites/normapro/actualidad/[noticia]/page.tsx
index eefc389..9a5ff6a 100644
--- a/src/app/sites/normapro/actualidad/[noticia]/page.tsx
+++ b/src/app/sites/normapro/actualidad/[noticia]/page.tsx
@@ -70,7 +70,7 @@ export default async function NoticiaPage({ params }: Props) {
 		return (
 			<main className="w-full py-12">
 				<section className="max-w-7xl mx-auto px-6">
-					<p className="text-red-600">No se encontro la noticia.</p>
+					<p className="text-red-600">No se encontró la noticia.</p>
 				</section>
 			</main>
 		);
diff --git a/src/components/ActualidadGridSection.tsx b/src/components/ActualidadGridSection.tsx
index 6dcbf98..df4ea0f 100644
--- a/src/components/ActualidadGridSection.tsx
+++ b/src/components/ActualidadGridSection.tsx
@@ -6,6 +6,7 @@ import Link from 'next/link';
 import { useEffect, useMemo, useRef, useState } from 'react';
 import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
 import { faChevronRight, faChevronLeft } from '@fortawesome/free-solid-svg-icons';
+import { buildImageSrc } from '@/components/actualidad/actualidadUtils';
 
 interface ActualidadGridSectionProps {
 	onlyLatest: boolean;
@@ -39,18 +40,6 @@ const getResumenFromContent = (content: unknown): string => {
 	return String(content);
 };
 
-const buildImageSrc = (imagen: string): string => {
-	if (!imagen) {
-		return '/main/no-image.png';
-	}
-
-	if (imagen.startsWith('http://') || imagen.startsWith('https://') || imagen.startsWith('/')) {
-		return imagen;
-	}
-
-	return `/${imagen}`;
-};
-
 const parseCategorias = (categoria: string | null): string[] => {
 	if (!categoria) {
 		return [];
diff --git a/src/components/actualidad/NoticiaDetalle.tsx b/src/components/actualidad/NoticiaDetalle.tsx
index 554c693..779f35c 100644
--- a/src/components/actualidad/NoticiaDetalle.tsx
+++ b/src/components/actualidad/NoticiaDetalle.tsx
@@ -11,7 +11,7 @@ import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
 import Link from 'next/link';
 import { useEffect, useMemo, useState } from 'react';
 import ActualidadGridSection from '@/components/ActualidadGridSection';
-import { formatContentParagraphs } from '@/components/actualidad/actualidadUtils';
+import { buildImageSrc, formatContentParagraphs } from '@/components/actualidad/actualidadUtils';
 
 type SolucionRelacionada = ItemListSolucion & {
 	href: string | null;
@@ -121,7 +121,7 @@ export default function NoticiaDetalle({ noticia }: Props) {
 							href: solucion.slug ? `/soluciones/${slugAmbitoForHref}/${solucion.slug}` : null,
 						};
 					})
-					.filter(Boolean) as SolucionRelacionada[];
+					.filter((solucion) => solucion?.href) as SolucionRelacionada[];
 
 				setSolucionesRelacionadas(solucionesFiltradas);
 			} catch (err) {
@@ -164,7 +164,7 @@ export default function NoticiaDetalle({ noticia }: Props) {
 						</h1>
 
 						<div className="mt-5 flex flex-wrap items-center gap-5 text-sm font-bold text-[#0B1D4D]">
-							{categorias.filter((categoria) => categoria !== 'Destacado').map((categoria) => (
+							{categorias.filter((categoria) => !['destacado', 'destacadas'].includes(categoria.toLowerCase())).map((categoria) => (
 								<Link key={categoria} href={`/actualidad?tema=${encodeURIComponent(categoria)}`} className="underline underline-offset-2">
 									{categoria}
 								</Link>
@@ -173,7 +173,7 @@ export default function NoticiaDetalle({ noticia }: Props) {
 
 						<div className="mt-8">
 							<img
-								src={noticia.imagen?.startsWith('/') ? noticia.imagen : `/${noticia.imagen}`}
+								src={buildImageSrc(noticia.imagen)}
 								alt={noticia.title}
 								className="w-full md:w-[85%]  max-h-[620px] object-cover"
 							/>
@@ -235,19 +235,12 @@ export default function NoticiaDetalle({ noticia }: Props) {
 
 							<div className="space-y-2 mt-10">
 								{solucionesRelacionadas.map((sol, index) => (
-									sol.href ? (
-										<Link key={sol.id_solucion} href={sol.href} className="block">
-											<div className="py-2 px-3 bg-white shadow rounded-lg flex items-center hover:bg-[#f7fbff] transition-colors">
-												<FontAwesomeIcon icon={iconForSolution(index)} className="w-5 h-5 text-[#010D3D] mr-3" />
-												<p className="font-bold text-[#0B1D4D] text-[15px] leading-tight">{sol.description}</p>
-											</div>
-										</Link>
-									) : (
-										<div key={sol.id_solucion} className="py-2 px-3 bg-white shadow rounded-lg flex items-center">
+									<Link key={sol.id_solucion} href={sol.href ?? '#'} className="block">
+										<div className="py-2 px-3 bg-white shadow rounded-lg flex items-center hover:bg-[#f7fbff] transition-colors">
 											<FontAwesomeIcon icon={iconForSolution(index)} className="w-5 h-5 text-[#010D3D] mr-3" />
 											<p className="font-bold text-[#0B1D4D] text-[15px] leading-tight">{sol.description}</p>
 										</div>
-									)
+									</Link>
 								))}
 							</div>
 						</div>
diff --git a/src/components/actualidad/actualidadUtils.ts b/src/components/actualidad/actualidadUtils.ts
index bdc7413..9003618 100644
--- a/src/components/actualidad/actualidadUtils.ts
+++ b/src/components/actualidad/actualidadUtils.ts
@@ -1,4 +1,16 @@
-// Utilidades compartidas entre el detalle de noticia (cliente) y sus metadatos (servidor).
+// Utilidades compartidas entre el detalle de noticia (cliente), sus metadatos (servidor) y la rejilla de noticias.
+
+export const buildImageSrc = (imagen: string): string => {
+	if (!imagen) {
+		return '/main/no-image.png';
+	}
+
+	if (imagen.startsWith('http://') || imagen.startsWith('https://') || imagen.startsWith('/')) {
+		return imagen;
+	}
+
+	return `/${imagen}`;
+};
 
 export const formatContentParagraphs = (content: unknown): string[] => {
 	if (!content) {
````

</details>

<details><summary><b>store.normapro.app</b> · <code>fix/42-1-informes-listado</code> · 2 ficheros</summary>

- 778030f fix(informes): el listado lleva la misma cabecera que el resto de páginas y «SIN CATEGORÍA» con tilde (42.1, INF.3)

````diff
diff --git a/src/app/sites/normapro/informes/page.tsx b/src/app/sites/normapro/informes/page.tsx
index 303c5cb..6a90855 100644
--- a/src/app/sites/normapro/informes/page.tsx
+++ b/src/app/sites/normapro/informes/page.tsx
@@ -1,18 +1,17 @@
 
 import type { Metadata } from "next";
 import InformesGridSection from "@/components/informes/InformesGridSection";
+import HeaderSection from "@/components/HeaderSection";
 import { pageMetadata } from "@/libs/seo";
 
 export const metadata: Metadata = pageMetadata({ title: "Informes", path: "/informes" });
 
 export default async function InformesPage() {
 	return (
-		<main className="w-full py-10 md:py-12">
-			<section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
-				<header className="border-b border-gray-300 pb-4">
-					<h1 className="text-3xl font-extrabold text-[#010d3d]">Informes</h1>
-				</header>
+		<main className="w-full pb-10 md:pb-12">
+			<HeaderSection text="Informes" variant="light" />
 
+			<section className="max-w-7xl mx-auto px-6">
 				<InformesGridSection showOnlyLastThree={false} />
 			</section>
 		</main>
diff --git a/src/components/informes/InformesGridSection.tsx b/src/components/informes/InformesGridSection.tsx
index 3774024..69f520a 100644
--- a/src/components/informes/InformesGridSection.tsx
+++ b/src/components/informes/InformesGridSection.tsx
@@ -67,7 +67,7 @@ export default function InformesGridSection({ showOnlyLastThree = false, isInsti
       ) : (
         <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-x-8 gap-y-12">
           {informes.map((informe, index) => {
-            const categoria = informe.categoria?.trim() || "SIN CATEGORIA";
+            const categoria = informe.categoria?.trim() || "SIN CATEGORÍA";
             const titulo = informe.titulo?.trim() || "Informe sin título";
             const imagePath = informe.resolvedImagePath;
             const informeId = typeof informe.id === "number" ? informe.id : null;
````

</details>

<details><summary><b>store.normapro.app</b> · <code>fix/43-1-ficha-informe</code> · 1 ficheros</summary>

- 37dbe6f fix(informes): la ficha separa los párrafos con formatContentParagraphs, el mismo que la ficha de noticia, en vez de una función propia
- 631e9e8 fix(informes): la ficha mantiene el título «Prólogo» ya publicado (45.1) y el aviso «Imagen del informe pendiente» se lee sobre el fondo claro
- 59387d5 fix(informes): la ficha titula «Resumen ejecutivo» sin repetirlo, separa el texto en párrafos, limita la portada en móvil y pone tilde a «Informe sin título» (43.1, T.47, T.48, INF.3, INF.7, INF.8)

````diff
diff --git a/src/app/sites/normapro/informes/[informe]/page.tsx b/src/app/sites/normapro/informes/[informe]/page.tsx
index f2dd70d..77d39e5 100644
--- a/src/app/sites/normapro/informes/[informe]/page.tsx
+++ b/src/app/sites/normapro/informes/[informe]/page.tsx
@@ -8,6 +8,7 @@ import API_ENDPOINTS from "@/config/api";
 import InformeDescargaCtaSection from "@/components/landings/InformeDescargaCtaSection";
 import { IndiceInformeChild, IndiceInformeItem, Informe, PrologoInformeItem, ResponsableInforme } from "@/types/informe";
 import JsonLd from "@/components/seo/JsonLd";
+import { formatContentParagraphs } from "@/components/actualidad/actualidadUtils";
 import { breadcrumbJsonLd, pageMetadata } from "@/libs/seo";
 
 type InformeDetallePageProps = {
@@ -74,6 +75,11 @@ function normalizePrologoField(field: unknown): { items: PrologoInformeItem[]; h
 	return { items: [], html: null };
 }
 
+const HTML_TAG_PATTERN = /<\/?[a-z][\s\S]*>/i;
+
+// Títulos de bloque que repiten el encabezado de la sección.
+const RESUMEN_TITLES = ["resumen ejecutivo", "prologo", "prólogo"];
+
 function normalizeIndiceChild(child: IndiceInformeChild): string {
 	if (typeof child === "string") {
 		return child.trim();
@@ -231,7 +237,7 @@ export default async function InformeDetallePage({ params }: InformeDetallePageP
 		);
 	}
 
-	const titulo = data.titulo?.trim() || "Informe sin titulo";
+	const titulo = data.titulo?.trim() || "Informe sin título";
 	const prologoItems = data.prologoSafe;
 	const prologoHtml = data.prologoHtmlSafe;
 	const indiceItems = data.indiceSafe;
@@ -282,10 +288,10 @@ export default async function InformeDetallePage({ params }: InformeDetallePageP
 									<img
 										src={data.resolvedImgInforme}
 										alt={titulo}
-										className="w-full w-[2000px]"
+										className="w-full max-h-[240px] md:max-h-none object-contain"
 									/>
 								) : (
-									<div className="h-full w-full grid place-items-center px-6 text-center text-white text-lg font-semibold">
+									<div className="h-full w-full grid place-items-center px-6 text-center text-[#010d3d]/60 text-lg font-semibold">
 										Imagen del informe pendiente
 									</div>
 								)}
@@ -307,29 +313,42 @@ export default async function InformeDetallePage({ params }: InformeDetallePageP
 							{/*  prologo */}
 							<section>
 								<h2 className="text-[42px] font-extrabold text-[#010d3d] mb-4">Prólogo</h2>
-								{prologoHtml ? (
+								{prologoHtml && HTML_TAG_PATTERN.test(prologoHtml) ? (
 									<div
 										className="text-[#010d3d] text-[22px] leading-relaxed [&_p]:mb-4 [&_p:empty]:hidden [&_br]:block [&_br]:my-1 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:my-3 [&_ul]:space-y-2 [&_li]:leading-relaxed"
 										dangerouslySetInnerHTML={{ __html: prologoHtml }}
 									/>
+								) : prologoHtml ? (
+									<div className="space-y-4">
+										{formatContentParagraphs(prologoHtml).map((parrafo, parrafoIndex) => (
+											<p key={`prologo-p-${parrafoIndex}`} className="text-[#010d3d] text-[22px] leading-relaxed">{parrafo}</p>
+										))}
+									</div>
 								) : prologoItems.length === 0 ? (
 									<p className="text-[#010d3d] text-[22px] leading-relaxed">Contenido de prólogo pendiente.</p>
 								) : (
 									<div className="space-y-6">
 										{prologoItems.map((item, index) => {
-											const title = item.title?.trim();
+											const rawTitle = item.title?.trim();
+											const title = rawTitle && !RESUMEN_TITLES.includes(rawTitle.toLowerCase()) ? rawTitle : "";
 											const content = item.content?.trim();
 
 											return (
 												<article key={`prologo-${index}`}>
 													{title ? <h3 className="text-[26px] font-bold text-[#010d3d] mb-2">{title}</h3> : null}
-													{content && /<\/?[a-z][\s\S]*>/i.test(content) ? (
+													{content && HTML_TAG_PATTERN.test(content) ? (
 														<div
 															className="text-[#010d3d] text-[18px] leading-relaxed [&_p]:mb-4 [&_p:empty]:hidden [&_br]:block [&_br]:my-1 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:my-3 [&_ul]:space-y-2 [&_li]:leading-relaxed"
 															dangerouslySetInnerHTML={{ __html: content }}
 														/>
+													) : content ? (
+														<div className="space-y-4">
+															{formatContentParagraphs(content).map((parrafo, parrafoIndex) => (
+																<p key={`prologo-${index}-p-${parrafoIndex}`} className="text-[#010d3d] text-[22px] leading-relaxed">{parrafo}</p>
+															))}
+														</div>
 													) : (
-														<p className="text-[#010d3d] text-[22px] leading-relaxed">{content || "Texto pendiente."}</p>
+														<p className="text-[#010d3d] text-[22px] leading-relaxed">Texto pendiente.</p>
 													)}
 												</article>
 											);
````

</details>

<details><summary><b>store.normapro.app</b> · <code>fix/46-2-descarga-casilla</code> · 1 ficheros</summary>

- 5601199 fix(informes): la ventana de descarga usa el mismo nivel que las demás ventanas para no quedar tapada por el chat (25.3)
- c5b1509 fix(informes): la ventana de descarga marca con asterisco los campos obligatorios y queda por encima del botón del chat (46.1, 25.3)

````diff
diff --git a/src/components/landings/DescargaInformeModal.tsx b/src/components/landings/DescargaInformeModal.tsx
index ec96725..bba94e3 100644
--- a/src/components/landings/DescargaInformeModal.tsx
+++ b/src/components/landings/DescargaInformeModal.tsx
@@ -179,7 +179,7 @@ const DescargaInformeModal = ({
 
     return (
         <div
-            className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-[#010d3d]/45 px-4 py-6 sm:items-center"
+            className="fixed inset-0 z-[120] flex items-start justify-center overflow-y-auto bg-[#010d3d]/45 px-4 py-6 sm:items-center"
             onClick={onClose}
         >
             <div
@@ -233,7 +233,7 @@ const DescargaInformeModal = ({
                             <HoneypotField value={website} onChange={setWebsite} />
                             <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                 <label className="text-left text-sm sm:text-base font-semibold text-[#1b2a53]">
-                                    Nombre
+                                    Nombre *
                                     <input
                                         name="nombre"
                                         aria-invalid={!!errors.nombre}
@@ -246,7 +246,7 @@ const DescargaInformeModal = ({
                                 </label>
 
                                 <label className="text-left text-sm sm:text-base font-semibold text-[#1b2a53]">
-                                    Apellidos
+                                    Apellidos *
                                     <input
                                         name="apellidos"
                                         aria-invalid={!!errors.apellidos}
@@ -259,7 +259,7 @@ const DescargaInformeModal = ({
                                 </label>
 
                                 <label className="text-left text-sm sm:text-base font-semibold text-[#1b2a53]">
-                                    Empresa
+                                    Empresa *
                                     <input
                                         name="empresa"
                                         aria-invalid={!!errors.empresa}
@@ -272,7 +272,7 @@ const DescargaInformeModal = ({
                                 </label>
 
                                 <label className="text-left text-sm sm:text-base font-semibold text-[#1b2a53]">
-                                    Cargo en la empresa
+                                    Cargo en la empresa *
                                     <input
                                         name="cargo"
                                         aria-invalid={!!errors.cargo}
@@ -285,7 +285,7 @@ const DescargaInformeModal = ({
                                 </label>
 
                                 <label className="text-left text-sm sm:text-base font-semibold text-[#1b2a53]">
-                                    País
+                                    País *
                                     <input
                                         name="pais"
                                         aria-invalid={!!errors.pais}
@@ -298,7 +298,7 @@ const DescargaInformeModal = ({
                                 </label>
 
                                 <label className="text-left text-sm sm:text-base font-semibold text-[#1b2a53]">
-                                    Número de empleados
+                                    Número de empleados *
                                     <select
                                         name="empleados"
                                         value={values.empleados}
@@ -315,7 +315,7 @@ const DescargaInformeModal = ({
                                 </label>
 
                                 <label className="text-left text-sm sm:text-base font-semibold text-[#1b2a53]">
-                                    Teléfono
+                                    Teléfono *
                                     <input
                                         name="telefono"
                                         aria-invalid={!!errors.telefono}
@@ -328,7 +328,7 @@ const DescargaInformeModal = ({
                                 </label>
 
                                 <label className="text-left text-sm sm:text-base font-semibold text-[#1b2a53]">
-                                    Email
+                                    Email *
                                     <input
                                         name="email"
                                         aria-invalid={!!errors.email}
@@ -354,7 +354,7 @@ const DescargaInformeModal = ({
                                     onChange={handleFieldChange}
                                     className="mt-1 h-4 w-4 shrink-0 rounded border-[#ccd1df]"
                                 />
-                                <span>Acepto la <a href="/politica-de-privacidad" target="_blank" rel="noopener noreferrer" className="underline">política de privacidad</a>, términos y condiciones, y el tratamiento de mis datos personales.</span>
+                                <span>Acepto la <a href="/politica-de-privacidad" target="_blank" rel="noopener noreferrer" className="underline">política de privacidad</a>, términos y condiciones, y el tratamiento de mis datos personales. *</span>
                             </label>
                             {errors.politica && <p className="text-left text-sm text-[#b42318]">{errors.politica}</p>}
 
````

</details>

<details><summary><b>store.normapro.app</b> · <code>fix/descarga-informe-accesible</code> · 1 ficheros</summary>

- da77d9f fix(informes): en la ventana de descarga el error de cada campo ya se lee con su etiqueta; solo la casilla de privacidad, con el error fuera, lo enlaza aparte para no leerlo dos veces
- 5620f55 fix(informes): en la ventana de descarga cada error queda unido a su campo y el número de empleados se marca como erróneo como los demás

````diff
diff --git a/src/components/landings/DescargaInformeModal.tsx b/src/components/landings/DescargaInformeModal.tsx
index bba94e3..ff592f6 100644
--- a/src/components/landings/DescargaInformeModal.tsx
+++ b/src/components/landings/DescargaInformeModal.tsx
@@ -301,6 +301,7 @@ const DescargaInformeModal = ({
                                     Número de empleados *
                                     <select
                                         name="empleados"
+                                        aria-invalid={!!errors.empleados}
                                         value={values.empleados}
                                         onChange={handleFieldChange}
                                         className="mt-1 h-11 w-full rounded-xl border border-[#ccd1df] bg-white px-3 text-sm sm:text-base text-[#5e6786]"
@@ -350,13 +351,15 @@ const DescargaInformeModal = ({
                                 <input
                                     type="checkbox"
                                     name="politica"
+                                    aria-invalid={!!errors.politica}
+                                    aria-describedby={errors.politica ? 'descarga-informe-error-politica' : undefined}
                                     checked={values.politica}
                                     onChange={handleFieldChange}
                                     className="mt-1 h-4 w-4 shrink-0 rounded border-[#ccd1df]"
                                 />
                                 <span>Acepto la <a href="/politica-de-privacidad" target="_blank" rel="noopener noreferrer" className="underline">política de privacidad</a>, términos y condiciones, y el tratamiento de mis datos personales. *</span>
                             </label>
-                            {errors.politica && <p className="text-left text-sm text-[#b42318]">{errors.politica}</p>}
+                            {errors.politica && <p id="descarga-informe-error-politica" className="text-left text-sm text-[#b42318]">{errors.politica}</p>}
 
                             <label className="flex items-start gap-2 text-left text-sm sm:text-base text-[#1b2a53]">
                                 <input
````

</details>

<details><summary><b>store.normapro.app</b> · <code>fix/28-1-buscador-barra</code> · 1 ficheros</summary>

- bd67e46 fix(cabecera): el término buscado sale en negrita en el nombre de cada resultado del buscador (28.1, 28.2, 29.6, 29.7, 55.2, 55.3)

````diff
diff --git a/src/components/menu/Navbar.tsx b/src/components/menu/Navbar.tsx
index 977834d..f0706f5 100644
--- a/src/components/menu/Navbar.tsx
+++ b/src/components/menu/Navbar.tsx
@@ -138,6 +138,14 @@ const Navbar = ({ isChatHidden, onShowChat }: NavbarProps) => {
 
   const handleSearchSubmit = (e: FormEvent) => { e.preventDefault(); };
 
+  // Pone en negrita el término buscado dentro del nombre del resultado
+  const resaltarTermino = (texto: string) => {
+    const termino = searchQuery.trim();
+    if (typeof texto !== "string" || termino.length < 3) return texto;
+    const escapado = termino.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
+    return texto.split(new RegExp(`(${escapado})`, "gi")).map((parte, i) => (i % 2 === 1 ? <strong key={i} className="font-black">{parte}</strong> : parte));
+  };
+
   return (
     <>
       {/* Barra superior */}
@@ -334,7 +342,7 @@ const Navbar = ({ isChatHidden, onShowChat }: NavbarProps) => {
                 <div className="space-y-10 max-w-4xl min-h-[200px]">
                   {groupedResults[activeTab]?.length > 0 ? groupedResults[activeTab].map((item: any, idx: number) => (
                     <Link key={idx} href={`/${item.slug}`} className="group block" onClick={() => setIsSearchOpen(!isSearchOpen)}>
-                      <h4 className="text-[18px] font-bold text-[#020a31] group-hover:text-blue-600 transition-colors mb-1">{item.name}</h4>
+                      <h4 className="text-[18px] font-bold text-[#020a31] group-hover:text-blue-600 transition-colors mb-1">{resaltarTermino(item.name)}</h4>
                       <p className="text-gray-600 leading-relaxed text-[15px]">{item.description || "Haz clic para ver los detalles de este recurso."}</p>
                     </Link>
                   )) : <div className="text-gray-400 py-10">No hay resultados en esta categoría.</div>}
````

</details>

<details><summary><b>store.normapro.app</b> · <code>fix/25-3-ventanas-sobre-chat</code> · 4 ficheros</summary>

- 85cecf4 fix(chat): el formulario sale por encima del chat también cuando se abre desde el pie o las fichas (z-[120] por defecto)
- 64ba558 fix(cabecera): «Descubrir», la ventana de ámbito y el formulario del buscador se abren por encima del chat (25.3)

````diff
diff --git a/src/components/AmbitoSelectModal.tsx b/src/components/AmbitoSelectModal.tsx
index 6395b98..6899f1f 100644
--- a/src/components/AmbitoSelectModal.tsx
+++ b/src/components/AmbitoSelectModal.tsx
@@ -22,7 +22,7 @@ const AmbitoSelectModal = ({ isOpen, onClose, ambitos, onSelectAmbito }: AmbitoS
 
   return (
         <Transition appear show={isOpen} as={Fragment}>
-        <Dialog as="div" className="relative z-50" onClose={onClose}>
+        <Dialog as="div" className="relative z-[120]" onClose={onClose}>
             
             {/* 🔹 Fondo translúcido con desenfoque */}
             <div className="fixed inset-0 bg-gray-900 bg-opacity-30 backdrop-blur-sm backdrop-custom" />
diff --git a/src/components/Formulario.tsx b/src/components/Formulario.tsx
index d907f10..aabd37f 100644
--- a/src/components/Formulario.tsx
+++ b/src/components/Formulario.tsx
@@ -165,7 +165,7 @@ const Formulario: React.FC<FormularioProps> = ({ onClose, zIndexClass, interes }
 
   return (
     <div
-      className={`fixed inset-0 ${zIndexClass || "z-[110]"} flex items-start justify-center overflow-y-auto bg-black/70 p-3 sm:items-center sm:p-4`}
+      className={`fixed inset-0 ${zIndexClass || "z-[120]"} flex items-start justify-center overflow-y-auto bg-black/70 p-3 sm:items-center sm:p-4`}
       onClick={onClose}
     >
       <div
diff --git a/src/components/menu/ModalDescubrir.tsx b/src/components/menu/ModalDescubrir.tsx
index 5ffebd4..13df160 100644
--- a/src/components/menu/ModalDescubrir.tsx
+++ b/src/components/menu/ModalDescubrir.tsx
@@ -57,7 +57,7 @@ const ModalDescubrir = ({ isOpen, onClose }: ModalDescubrirProps) => {
     if (!isOpen) return null;
 
     return (
-        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
+        <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
             <div
                 className="absolute inset-0 bg-slate-900/60 backdrop-blur-[2px]"
                 onClick={onClose}
diff --git a/src/components/menu/Navbar.tsx b/src/components/menu/Navbar.tsx
index 977834d..efd6475 100644
--- a/src/components/menu/Navbar.tsx
+++ b/src/components/menu/Navbar.tsx
@@ -375,7 +375,7 @@ const Navbar = ({ isChatHidden, onShowChat }: NavbarProps) => {
       </nav>
 
       <ModalDescubrir isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
-      {openModalContacto && <Formulario onClose={() => setOpenModalContacto(false)} />}
+      {openModalContacto && <Formulario onClose={() => setOpenModalContacto(false)} zIndexClass="z-[120]" />}
     </>
   );
 };
````

</details>

<details><summary><b>store.normapro.app</b> · <code>fix/menu-robustez</code> · 3 ficheros</summary>

- 78fff83 fix(cabecera): el desplegable de Soluciones comprueba la respuesta de la API igual que el menú móvil, sin función auxiliar propia
- efd4932 fix(cabecera): la lupa del móvil cierra los desplegables abiertos, como en ordenador
- 23bde2d fix(cabecera): el desplegable de Soluciones no se rompe si la API responde con error o sin lista
- 649000f fix(cabecera): el aviso de error de «Descubrir» desaparece al volver a cargar la ventana si la carga va bien

````diff
diff --git a/src/components/menu/ModalDescubrir.tsx b/src/components/menu/ModalDescubrir.tsx
index 5ffebd4..8e97c31 100644
--- a/src/components/menu/ModalDescubrir.tsx
+++ b/src/components/menu/ModalDescubrir.tsx
@@ -36,6 +36,7 @@ const ModalDescubrir = ({ isOpen, onClose }: ModalDescubrirProps) => {
         if (step === 2) {
             const fetchData = async () => {
                 setIsLoading(true);
+                setError(null);
                 try {
                     const [sectoresRes, ambitosRes] = await Promise.all([
                         fetch(API_ENDPOINTS.SECTORES).then((res) => { if (!res.ok) throw new Error("Error al obtener los sectores"); return res.json(); }),
diff --git a/src/components/menu/Navbar.tsx b/src/components/menu/Navbar.tsx
index 977834d..d01f52b 100644
--- a/src/components/menu/Navbar.tsx
+++ b/src/components/menu/Navbar.tsx
@@ -199,7 +199,7 @@ const Navbar = ({ isChatHidden, onShowChat }: NavbarProps) => {
             </div>
 
             <div className="md:hidden flex items-center gap-2">
-              <button onClick={() => { setIsSearchOpen((prev) => !prev); setIsMobileMenuOpen(false); }} className={`p-2 w-10 h-10 rounded-full flex items-center justify-center transition-colors ${isSearchOpen ? "bg-[#eceef5]" : "hover:bg-gray-100"}`} aria-label="Abrir buscador">
+              <button onClick={() => { const abrir = !isSearchOpen; setAllDropdownsToFalse(); setIsSearchOpen(abrir); setIsMobileMenuOpen(false); }} className={`p-2 w-10 h-10 rounded-full flex items-center justify-center transition-colors ${isSearchOpen ? "bg-[#eceef5]" : "hover:bg-gray-100"}`} aria-label="Abrir buscador">
                 <FontAwesomeIcon icon={faMagnifyingGlass} className="text-[#010d3d]" />
               </button>
               <button onClick={() => setIsMobileMenuOpen((prev) => !prev)} className="p-2 w-10 h-10 rounded-full flex items-center justify-center hover:bg-gray-100" aria-label="Abrir menú" aria-expanded={isMobileMenuOpen}>
diff --git a/src/components/menu/SolutionsDropdown.tsx b/src/components/menu/SolutionsDropdown.tsx
index b400d0b..3fc2d61 100644
--- a/src/components/menu/SolutionsDropdown.tsx
+++ b/src/components/menu/SolutionsDropdown.tsx
@@ -30,14 +30,19 @@ const SolutionsDropdown = ({ mobile = false, onNavigate }: Props) => {
     const fetchData = async () => {
       try {
         const [ambitosRes, sectoresRes, solucionesRes] = await Promise.all([
-          fetch(API_ENDPOINTS.AMBITOS).then((res) => res.json()),
-          fetch(API_ENDPOINTS.SECTORES).then((res) => res.json()),
-          fetch(API_ENDPOINTS.HIGLIGHTEDPACKS).then((res) => res.json()),
+          fetch(API_ENDPOINTS.AMBITOS),
+          fetch(API_ENDPOINTS.SECTORES),
+          fetch(API_ENDPOINTS.HIGLIGHTEDPACKS),
         ]);
 
-        setAmbitos(ambitosRes);
-        setSectores(sectoresRes);
-        setSoluciones(solucionesRes);
+        // Si la respuesta falla o no es una lista, se usa una lista vacía
+        const ambitosData = ambitosRes.ok ? await ambitosRes.json() : [];
+        const sectoresData = sectoresRes.ok ? await sectoresRes.json() : [];
+        const solucionesData = solucionesRes.ok ? await solucionesRes.json() : [];
+
+        setAmbitos(Array.isArray(ambitosData) ? ambitosData : []);
+        setSectores(Array.isArray(sectoresData) ? sectoresData : []);
+        setSoluciones(Array.isArray(solucionesData) ? solucionesData : []);
       } catch (err) {
         console.error("Error al cargar los datos:", err);
         setError("No se pudieron cargar los datos. Inténtalo de nuevo.");
````

</details>

<details><summary><b>store.normapro.app</b> · <code>fix/14-6-cabecera-sector</code> · 1 ficheros</summary>

- 28160db fix(sectores): «Productos para…» solo aparece cuando el sector trae su título (14.6, 14.7, 16.2, T.28, T.31)

````diff
diff --git a/src/components/SolutionsHeroSector.tsx b/src/components/SolutionsHeroSector.tsx
index 6eb028b..bd552ed 100644
--- a/src/components/SolutionsHeroSector.tsx
+++ b/src/components/SolutionsHeroSector.tsx
@@ -110,7 +110,9 @@ const SolutionsHeroSector = ({ sectorSlug }: SolutionsHeroSectorProps) => {
       </div>
       <div className="h-[1px] bg-[#7F859D50] max-w-7xl mx-auto px-6 mt-8 mb-6"></div>
       <div className="max-w-7xl mx-auto px-6">
-        <h2 className="text-[#010D3D] font-bold mb-4 text-[20px] font-mulish mb-6">Productos para {sector?.prefijo} {sector?.titleweb?.toLowerCase()}</h2>
+        {sector?.titleweb && (
+          <h2 className="text-[#010D3D] font-bold mb-4 text-[20px] font-mulish mb-6">Productos para {sector.prefijo} {sector.titleweb.toLowerCase()}</h2>
+        )}
       </div>
       
     </>
````

</details>

<details><summary><b>store.normapro.app</b> · <code>fix/18-7-otras-soluciones</code> · 3 ficheros</summary>

- f696f71 fix(soluciones): en «Otras soluciones» el enlace de sector se prepara igual que en las pestañas de ámbitos
- ef688aa fix(soluciones): en «Otras soluciones» la tarjeta de pack crece si el texto es largo (18.7)
- d6ab6c9 fix(soluciones): en la ficha de solución de un sector, «Otras soluciones» recomienda y enlaza dentro de ese sector (18.7, 19.3, 20.2, 20.3, T.19)
- 07ace0f fix(soluciones): en «Otras soluciones» desde un sector, cada solución enlaza a su ficha de sector (18.7, 19.3, 20.2, 20.3, T.19)

````diff
diff --git a/src/components/soluciones/SolucionDetalle.tsx b/src/components/soluciones/SolucionDetalle.tsx
index bdec0e1..74fdd68 100644
--- a/src/components/soluciones/SolucionDetalle.tsx
+++ b/src/components/soluciones/SolucionDetalle.tsx
@@ -17,10 +17,11 @@ interface Props {
 	breadcrumbData: BreadcrumbItem;
 	testimonios: TestimonioConCliente[];
 	error: string | null;
+	sectorSlug?: string; // solo en la ficha de sector: «Otras soluciones» recomienda y enlaza dentro del sector
 }
 
 // Detalle de una solución (por ámbito o por ámbito y sector). Los datos llegan desde el servidor.
-const SolucionDetalle = ({ solucion, breadcrumbData, testimonios, error }: Props) => {
+const SolucionDetalle = ({ solucion, breadcrumbData, testimonios, error, sectorSlug }: Props) => {
 	const [openModal, setOpenModal] = useState(false);
 
 	const hasTestimonios = Array.isArray(testimonios) && testimonios.length > 0;
@@ -222,7 +223,7 @@ const SolucionDetalle = ({ solucion, breadcrumbData, testimonios, error }: Props
 
 
 				<section>
-					<SolutionsRefered ambitoSlug={solucion?.slug_ambito} excluirSoluciones={solucion ? [solucion.slug] : []} />
+					<SolutionsRefered ambitoSlug={solucion?.slug_ambito} sectorSlug={sectorSlug} excluirSoluciones={solucion ? [solucion.slug] : []} />
 				</section>
 
 				{openModal && <Formulario onClose={() => setOpenModal(false)} interes={solucion ? { tipo: "solucion", texto: solucion.description } : undefined} />}
diff --git a/src/components/soluciones/SolucionPage.tsx b/src/components/soluciones/SolucionPage.tsx
index f1560ac..76cc594 100644
--- a/src/components/soluciones/SolucionPage.tsx
+++ b/src/components/soluciones/SolucionPage.tsx
@@ -78,6 +78,7 @@ export default async function SolucionPage({ params }: { params: SolucionRoutePa
 				breadcrumbData={toBreadcrumbItem(steps)}
 				testimonios={testimonios}
 				error={error}
+				sectorSlug={params.sector ? solucion.slug_sector || params.sector : undefined}
 			/>
 		</>
 	);
diff --git a/src/components/solutionsRefered.tsx b/src/components/solutionsRefered.tsx
index 935df45..11f0b35 100644
--- a/src/components/solutionsRefered.tsx
+++ b/src/components/solutionsRefered.tsx
@@ -79,11 +79,17 @@ const SolutionsRefered = ({ sectorSlug, ambitoSlug, excluirSoluciones = [], excl
 	const packsVisibles = packs.filter((pack) => !excluirPacks.includes(pack.slug));
 	const { carpetas, sueltas } = agruparSoluciones(solucionesVisibles);
 
+	// Prepara el enlace para las soluciones: desde un sector, cada una enlaza a su ficha de sector
+	let slugSector: string = "";
+	if (sectorSlug && sectorSlug !== "non-specified") {
+		slugSector = `/sector/${sectorSlug}`;
+	}
+
 	const filaSolucion = (sol: Solucion) => {
 		const iconParts = sol.uriIcon.split(" ") as [IconPrefix, IconName];
 		const icon: IconProp | [IconPrefix, IconName] = iconParts.length === 2 ? (iconParts as [IconPrefix, IconName]) : (["fas", "fa-question"] as unknown as [IconPrefix, IconName]);
 		return (
-			<Link key={sol.id_solucion} href={`/soluciones/${sol.slug_ambito}/${sol.slug}`} rel="noopener noreferrer">
+			<Link key={sol.id_solucion} href={`/soluciones/${sol.slug_ambito}${slugSector}/${sol.slug}`} rel="noopener noreferrer">
 				<div className="py-2 px-3 bg-white shadow rounded-lg flex items-center mb-2">
 					<FontAwesomeIcon icon={icon} className="w-6 h-6 text-[#010D3D] mr-4" />
 					<div>
@@ -108,7 +114,7 @@ const SolutionsRefered = ({ sectorSlug, ambitoSlug, excluirSoluciones = [], excl
 								{packsVisibles.map((pack) => {
 									return (
 										<Link key={pack.id_pack} href={`/soluciones/${pack.slug_ambito}/packs/${pack.slug}`} rel="noopener noreferrer">
-											<div className="py-2 px-3 bg-[#e4f6fc] shadow rounded-lg mb-2 cursor-pointer h-[200px] px-7 ">
+											<div className="py-2 px-3 bg-[#e4f6fc] shadow rounded-lg mb-2 cursor-pointer min-h-[200px] px-7">
 												<div className="grid grid-cols-12">
 													<div className="col-span-8 mt-7">
 														<h3 className="text-[#010D3D] font-bold text-[16px] overflow-hidden text-ellipsis">{pack.description}</h3>
````

</details>

<details><summary><b>store.normapro.app</b> · <code>fix/62-1-pie</code> · 2 ficheros</summary>

- bfa7eea fix(pie): en el pie de Instituto «Aviso legal» va en minúscula, como en el pie de NormaPro
- f04589f fix(pie): enlaces legales subrayados y en una línea desde tablet; en el pie de Instituto los sellos dicen su nombre y «Somos miembros de» y el texto legal van centrados (62.1-62.4, T.5)

````diff
diff --git a/src/components/Footer.tsx b/src/components/Footer.tsx
index e14f9dd..7133345 100644
--- a/src/components/Footer.tsx
+++ b/src/components/Footer.tsx
@@ -243,7 +243,7 @@ acepta_politica: aceptaNewsletter,
 
 					{/* Texto legal */}
 					<div className="mt-6 pt-6 md:pt-0 flex flex-col md:flex-row text-center md:text-left justify-between items-center md:items-start gap-4 text-xs text-gray-500">
-						<p className="flex flex-row flex-wrap justify-center gap-x-6 gap-y-2 md:gap-10 order-1">
+						<p className="flex flex-row flex-wrap md:flex-nowrap justify-center gap-x-6 gap-y-2 md:gap-10 order-1">
 							<Link href="/aviso-legal" className="underline whitespace-nowrap">Aviso legal</Link>
 							<Link href="/politica-de-privacidad" className="underline whitespace-nowrap">Política de privacidad</Link>
 							<Link href="/politica-de-cookies-ue" className="underline whitespace-nowrap">Política de cookies</Link>
diff --git a/src/components/FooterInstituto.tsx b/src/components/FooterInstituto.tsx
index 8c91007..25c4763 100644
--- a/src/components/FooterInstituto.tsx
+++ b/src/components/FooterInstituto.tsx
@@ -246,15 +246,15 @@ const Footer = () => {
                 {/* Certificaciones */}
                 <div className="grid grid-cols-2 place-items-center gap-6 md:flex md:flex-wrap md:items-center md:gap-15">
                     {[
-                        "Grupo 4494@2x.png",
-                        "Grupo 4506@2x.png",
-                        "Grupo 4502@2x.png",
-                        "Grupo 4498@2x.png"
-                    ].map((img, i) => (
+                        { img: "Grupo 4494@2x.png", alt: "AENOR Gestión de la calidad ISO 9001" },
+                        { img: "Grupo 4506@2x.png", alt: "AENOR Seguridad y salud en el trabajo ISO 45001" },
+                        { img: "Grupo 4502@2x.png", alt: "AENOR Seguridad de la información ISO/IEC 27001" },
+                        { img: "Grupo 4498@2x.png", alt: "IQNet Certified Management System" }
+                    ].map((sello) => (
                         <Image
-                            key={i}
-                            src={`/footer/${img}`}
-                            alt={`Certificación ${i}`}
+                            key={sello.img}
+                            src={`/footer/${sello.img}`}
+                            alt={sello.alt}
                             width={104}
                             height={87}
                         />
@@ -265,7 +265,7 @@ const Footer = () => {
                 <div className="hidden md:block w-[2px] h-[95px] bg-gray-300" />
 
                 {/* Miembros de */}
-                <div className="flex flex-col items-start">
+                <div className="flex flex-col items-center">
                     <span className="font-extralight text-[11px] text-gray-600 ">Somos miembros de</span><br />
                     <div className="flex items-center gap-10">
 
@@ -286,33 +286,33 @@ const Footer = () => {
             </div>
 
             {/* Texto legal */}
-            <div className="mt-6 flex flex-row text-center justify-between text-xs text-gray-500">
+            <div className="mt-6 flex flex-col md:flex-row text-center md:text-left justify-between items-center md:items-start gap-4 text-xs text-gray-500">
                 <p>
                     © Instituto de Innovación, Ciencia y Empresa
                 </p>
-                <p className="grid grid-cols-3 gap-10">
+                <p className="flex flex-row flex-wrap md:flex-nowrap justify-center gap-x-6 gap-y-2 md:gap-10">
                     <Link
                         href="https://www.normapro.es/aviso-legal?ref=instituto"
                         target="_blank" rel="noopener noreferrer"
-                        className="hover:underline"
+                        className="underline whitespace-nowrap"
                     >
-                        Aviso Legal
+                        Aviso legal
                     </Link>
                     <Link
                         href="https://www.normapro.es/politica-de-privacidad?ref=instituto"
                         target="_blank" rel="noopener noreferrer"
-                        className="hover:underline"
+                        className="underline whitespace-nowrap"
                     >
                         Política de privacidad
                     </Link>
                     <Link
                         href="https://www.normapro.es/politica-de-cookies-ue?ref=instituto"
                         target="_blank" rel="noopener noreferrer"
-                        className="hover:underline"
+                        className="underline whitespace-nowrap"
                     >
                         Política de cookies
                     </Link>
-                    <CookieSettingsLink className="hover:underline" />
+                    <CookieSettingsLink className="underline whitespace-nowrap" />
                 </p>
             </div>
         </div>
````

</details>

<details><summary><b>store.normapro.app</b> · <code>fix/pie-instituto-accesible</code> · 1 ficheros</summary>

- 27d7f5c fix(pie): en el pie de Instituto el aviso de la newsletter se anuncia, LinkedIn y YouTube dicen su nombre y los sellos no se estrechan en móvil

````diff
diff --git a/src/components/FooterInstituto.tsx b/src/components/FooterInstituto.tsx
index 25c4763..e93d1b8 100644
--- a/src/components/FooterInstituto.tsx
+++ b/src/components/FooterInstituto.tsx
@@ -114,7 +114,7 @@ const Footer = () => {
                                 <span>Acepto recibir comunicaciones comerciales de Instituto de Innovación, Ciencia y Empresa y la <Link href="https://www.normapro.es/politica-de-privacidad?ref=instituto" target="_blank" rel="noopener noreferrer" className="underline">política de privacidad</Link>.</span>
                             </label>
                             {newsletterMessage && (
-                                <p className="mt-2 text-sm text-white/90">{newsletterMessage}</p>
+                                <p role="status" className="mt-2 text-sm text-white/90">{newsletterMessage}</p>
                             )}
                         </div>
 
@@ -134,10 +134,10 @@ const Footer = () => {
                             <div className="flex flex-col mt-auto gap-3">
                                 <span className="text-sm">Síguenos en</span>
                                 <div className="flex items-center gap-4">
-                                    <Link href="https://www.linkedin.com/company/normapro" target="_blank">
+                                    <Link href="https://www.linkedin.com/company/normapro" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                                         <FontAwesomeIcon icon={faLinkedin} className="text-[30px]" />
                                     </Link>
-                                    <Link href="https://www.youtube.com/@normapro" target="_blank">
+                                    <Link href="https://www.youtube.com/@normapro" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
                                         <FontAwesomeIcon icon={faYoutube} className="text-[30px]" />
                                     </Link>
                                 </div>
@@ -242,7 +242,7 @@ const Footer = () => {
     <div className="bg-white text-[#171717] text-sm">
         <div className="max-w-7xl mx-auto px-6 py-8">
             {/* Certificaciones + miembros */}
-            <div className="flex flex-wrap justify-between items-center gap-6 mx-17">
+            <div className="flex flex-wrap justify-between items-center gap-6 md:mx-17">
                 {/* Certificaciones */}
                 <div className="grid grid-cols-2 place-items-center gap-6 md:flex md:flex-wrap md:items-center md:gap-15">
                     {[
````

</details>

<details><summary><b>store.normapro.app</b> · <code>fix/actualidad-temas-editor</code> · 2 ficheros</summary>

- 7687aef fix(actualidad): las noticias guardadas como «Mediambiente» o «Digitalizacion» salen en su tema y con el nombre bien escrito, y «Destacadas» ya no aparece como tema en las tarjetas

````diff
diff --git a/src/components/ActualidadGridSection.tsx b/src/components/ActualidadGridSection.tsx
index 6dcbf98..c47e881 100644
--- a/src/components/ActualidadGridSection.tsx
+++ b/src/components/ActualidadGridSection.tsx
@@ -78,6 +78,23 @@ const parseCategorias = (categoria: string | null): string[] => {
 		.filter((item) => item.length > 0);
 };
 
+// El editor guarda algunos temas con errata ('Mediambiente', 'Digitalizacion'): se buscan con su alias y se muestran bien escritos
+const ALIAS_TEMAS: Record<string, string[]> = {
+	medioambiente: ['medio ambiente', 'mediambiente'],
+	'digitalización': ['digitalizacion'],
+};
+const NOMBRE_TEMA: Record<string, string> = {
+	mediambiente: 'medioambiente',
+	digitalizacion: 'digitalización',
+};
+// «Destacado/Destacadas» marca la noticia como destacada; no es un tema que deba salir en la tarjeta
+const ETIQUETAS_OCULTAS = ['destacado', 'destacadas'];
+
+const getTemasVisibles = (categoria: string | null): string[] =>
+	parseCategorias(categoria)
+		.filter((cat) => !ETIQUETAS_OCULTAS.includes(cat))
+		.map((cat) => NOMBRE_TEMA[cat] ?? cat);
+
 /** Rejilla de noticias de Actualidad; excluirId deja fuera una noticia (la que se está leyendo) */
 export default function ActualidadGridSection({
 	onlyLatest,
@@ -118,7 +135,7 @@ export default function ActualidadGridSection({
 	const noticiasToShow = useMemo(() => {
 		const temasActivos = temaActivo === 'todos'
 			? (temas ?? []).map((t) => t.trim().toLowerCase()).filter(Boolean)
-			: [temaActivo.toLowerCase()];
+			: [temaActivo.toLowerCase(), ...(ALIAS_TEMAS[temaActivo.toLowerCase()] ?? [])];
 
 		const noticiasVisibles = noticias.filter((noticia) => noticia.id_noticia !== excluirId);
 		const noticiasFiltradas = temasActivos.length === 0
@@ -211,8 +228,8 @@ export default function ActualidadGridSection({
 										/>
 									</Link>
 								)}
-								{parseCategorias(noticia.categoria ?? null).filter((cat) => cat !== "destacado").length > 0 && (
-									<p className="mt-4 text-xs font-bold uppercase text-[#77809d]">{parseCategorias(noticia.categoria ?? null).filter((cat) => cat !== "destacado").join(" · ")}</p>
+								{getTemasVisibles(noticia.categoria ?? null).length > 0 && (
+									<p className="mt-4 text-xs font-bold uppercase text-[#77809d]">{getTemasVisibles(noticia.categoria ?? null).join(" · ")}</p>
 								)}
 								<p className="mt-2 text-xs text-[#010D3D]">{noticia.fecha}</p>
 								<h3 className="mt-3 text-base font-bold text-[#010D3D] leading-tight w-[85%]">
diff --git a/src/components/actualidad/ActualidadListado.tsx b/src/components/actualidad/ActualidadListado.tsx
index 09e47fe..ebb9c09 100644
--- a/src/components/actualidad/ActualidadListado.tsx
+++ b/src/components/actualidad/ActualidadListado.tsx
@@ -10,7 +10,7 @@ const tabs = ['Todas las publicaciones', 'Destacadas', 'Temas', 'Servicios'];
 const temasDisponibles = [
 	{ label: 'Tecnología', filters: ['Tecnología', 'Tecnologica'] },
 	{ label: 'Salud', filters: ['Salud'] },
-	{ label: 'Medioambiente', filters: ['Medioambiente', 'Medio ambiente'] },
+	{ label: 'Medioambiente', filters: ['Medioambiente', 'Medio ambiente', 'Mediambiente'] },
 	{ label: 'Digitalización', filters: ['Digitalización', 'Digitalizacion'] },
 	{ label: 'Formación', filters: ['Formación', 'Formacion'] },
 	{ label: 'Industria', filters: ['Industria'] },
````

</details>

<details><summary><b>store.normapro.app</b> · <code>fix/i0-9-pagina-404</code> · 5 ficheros</summary>

- 581db86 fix(404): las URLs inexistentes devuelven 404 con página «Página no encontrada» en Instituto y NormaPro

````diff
diff --git a/src/app/sites/instituto/[...not-found]/page.tsx b/src/app/sites/instituto/[...not-found]/page.tsx
index 8079e95..2559b01 100644
--- a/src/app/sites/instituto/[...not-found]/page.tsx
+++ b/src/app/sites/instituto/[...not-found]/page.tsx
@@ -1,5 +1,5 @@
-import { redirect } from "next/navigation";
+import { notFound } from "next/navigation";
 
 export default function NotFoundPage() {
-  redirect("/");
+  notFound();
 }
diff --git a/src/app/sites/instituto/not-found.tsx b/src/app/sites/instituto/not-found.tsx
new file mode 100644
index 0000000..cd6ef42
--- /dev/null
+++ b/src/app/sites/instituto/not-found.tsx
@@ -0,0 +1,13 @@
+import NotFoundContent from "@/components/NotFoundContent";
+
+export default function NotFound() {
+  return (
+    <NotFoundContent
+      links={[
+        { href: "/", label: "Inicio" },
+        { href: "/que-hacemos", label: "¿Qué hacemos?" },
+        { href: "/contacto", label: "Contacto" },
+      ]}
+    />
+  );
+}
diff --git a/src/app/sites/normapro/[...not-found]/page.tsx b/src/app/sites/normapro/[...not-found]/page.tsx
index 8079e95..2559b01 100644
--- a/src/app/sites/normapro/[...not-found]/page.tsx
+++ b/src/app/sites/normapro/[...not-found]/page.tsx
@@ -1,5 +1,5 @@
-import { redirect } from "next/navigation";
+import { notFound } from "next/navigation";
 
 export default function NotFoundPage() {
-  redirect("/");
+  notFound();
 }
diff --git a/src/app/sites/normapro/not-found.tsx b/src/app/sites/normapro/not-found.tsx
new file mode 100644
index 0000000..9574b8c
--- /dev/null
+++ b/src/app/sites/normapro/not-found.tsx
@@ -0,0 +1,13 @@
+import NotFoundContent from "@/components/NotFoundContent";
+
+export default function NotFound() {
+  return (
+    <NotFoundContent
+      links={[
+        { href: "/", label: "Inicio" },
+        { href: "/soluciones", label: "Soluciones" },
+        { href: "/actualidad", label: "Actualidad" },
+      ]}
+    />
+  );
+}
diff --git a/src/components/NotFoundContent.tsx b/src/components/NotFoundContent.tsx
new file mode 100644
index 0000000..b44e811
--- /dev/null
+++ b/src/components/NotFoundContent.tsx
@@ -0,0 +1,34 @@
+import Link from "next/link";
+import HeaderSection from "@/components/HeaderSection";
+
+type Props = {
+    links: { href: string; label: string }[];
+};
+
+export default function NotFoundContent({ links }: Props) {
+    return (
+        <>
+            <HeaderSection text="Página no encontrada" variant="light" />
+
+            <section className="w-full py-16 px-6 flex flex-col items-center text-center max-w-4xl mx-auto">
+                <h2 className="text-[#010D3D] text-2xl md:text-[35px] font-black leading-tight mb-6">
+                    Página no encontrada
+                </h2>
+                <p className="text-[#7F859D] text-lg md:text-xl font-semibold leading-relaxed mb-10">
+                    La página que buscas no existe o ha cambiado de dirección.
+                </p>
+                <nav aria-label="Enlaces útiles" className="flex flex-wrap justify-center gap-4">
+                    {links.map(({ href, label }) => (
+                        <Link
+                            key={href}
+                            href={href}
+                            className="bg-[#010D3D] text-white font-bold rounded-xl px-6 py-2 hover:bg-[#010D3D]/90 transition-colors"
+                        >
+                            {label}
+                        </Link>
+                    ))}
+                </nav>
+            </section>
+        </>
+    );
+}
````

</details>

<details><summary><b>store.normapro.app</b> · <code>fix/po-14-portada-imagenes</code> · 2 ficheros</summary>

- e76338d fix(home): capturas de la portada en móvil alineadas a la izquierda y cortadas por el borde derecho (53.3)
- 84a35b0 fix(home): imágenes de la portada con next/image, con sizes y priority en la central y la primera de móvil (PO.14)

````diff
diff --git a/src/components/MainHeroCarousel.tsx b/src/components/MainHeroCarousel.tsx
index 40d9ca5..72844db 100644
--- a/src/components/MainHeroCarousel.tsx
+++ b/src/components/MainHeroCarousel.tsx
@@ -1,14 +1,15 @@
 "use client";
 import HeroUserCount from "./HeroUserCount";
 import { useState } from "react";
+import Image from "next/image";
 import Formulario from "./Formulario";
 
 const heroImages = [
-	{ src: "head_img1@2x.png", w: 1274, h: 718, size: "w-[300px] md:w-[350px] lg:w-[500px] xl:w-[700px]", z: "z-[10]", offsetY: "translate-y-[20px]", fadeInOrder: 3 },
-	{ src: "head_img2@2x.png", w: 1382, h: 826, size: "w-[400px] md:w-[450px] lg:w-[600px] xl:w-[720px]", z: "z-[20]", offsetY: "translate-y-[10px]", fadeInOrder: 2 },
-	{ src: "head_img3@2x.png", w: 1382, h: 826, size: "w-[550px] md:w-[600px] lg:w-[650px] xl:w-[750px]", z: "z-[30]", offsetY: "translate-y-0", fadeInOrder: 1 },
-	{ src: "head_img4@2x.png", w: 1274, h: 718, size: "w-[400px] md:w-[450px] lg:w-[600px] xl:w-[720px]", z: "z-[20]", offsetY: "translate-y-[10px]", fadeInOrder: 2 },
-	{ src: "head_img5@2x.png", w: 1274, h: 718, size: "w-[300px] md:w-[350px] lg:w-[500px] xl:w-[700px]", z: "z-[10]", offsetY: "translate-y-[20px]", fadeInOrder: 3 },
+	{ src: "head_img1@2x.png", w: 1274, h: 718, size: "w-[300px] md:w-[350px] lg:w-[500px] xl:w-[700px]", sizes: "(min-width: 1280px) 700px, (min-width: 1024px) 500px, (min-width: 768px) 350px, 300px", z: "z-[10]", offsetY: "translate-y-[20px]", fadeInOrder: 3 },
+	{ src: "head_img2@2x.png", w: 1382, h: 826, size: "w-[400px] md:w-[450px] lg:w-[600px] xl:w-[720px]", sizes: "(min-width: 1280px) 720px, (min-width: 1024px) 600px, (min-width: 768px) 450px, 400px", z: "z-[20]", offsetY: "translate-y-[10px]", fadeInOrder: 2 },
+	{ src: "head_img3@2x.png", w: 1382, h: 826, size: "w-[550px] md:w-[600px] lg:w-[650px] xl:w-[750px]", sizes: "(min-width: 1280px) 750px, (min-width: 1024px) 650px, (min-width: 768px) 600px, 550px", z: "z-[30]", offsetY: "translate-y-0", fadeInOrder: 1 },
+	{ src: "head_img4@2x.png", w: 1274, h: 718, size: "w-[400px] md:w-[450px] lg:w-[600px] xl:w-[720px]", sizes: "(min-width: 1280px) 720px, (min-width: 1024px) 600px, (min-width: 768px) 450px, 400px", z: "z-[20]", offsetY: "translate-y-[10px]", fadeInOrder: 2 },
+	{ src: "head_img5@2x.png", w: 1274, h: 718, size: "w-[300px] md:w-[350px] lg:w-[500px] xl:w-[700px]", sizes: "(min-width: 1280px) 700px, (min-width: 1024px) 500px, (min-width: 768px) 350px, 300px", z: "z-[10]", offsetY: "translate-y-[20px]", fadeInOrder: 3 },
 ];
 
 const heroImagesMobile = [
@@ -70,12 +71,14 @@ const MainHeroCarousel = () => {
 			{/* Composición de imágenes — Desktop */}
 			<div className="hidden md:flex absolute bottom-20 w-full justify-center items-end gap-4 z-20 px-4">
 				{heroImages.map((img, i) => (
-					<img
+					<Image
 						key={img.src}
 						src={`/main/${img.src}`}
 						width={img.w}
 						height={img.h}
 						alt={`Pantalla ${i + 1} de la plataforma NormaPro`}
+						sizes={img.sizes}
+						priority={img.fadeInOrder === 1}
 						className={`${img.size} ${img.z} ${img.offsetY} fade-in-up mx-[-280]`}
 						style={{ animationDelay: `${img.fadeInOrder * 0.2}s` }}
 					/>
@@ -86,17 +89,19 @@ const MainHeroCarousel = () => {
 			</div>
 
 			{/* Composición de imágenes — Móvil */}
-			<div className="flex md:hidden relative w-full flex-col items-center z-20 px-4 mt-10 overflow-visible">
-				<div className="relative w-full max-w-[340px] flex flex-col overflow-visible">
+			<div className="flex md:hidden relative w-full flex-col items-start z-20 px-4 mt-10 overflow-visible">
+				<div className="relative w-[115%] max-w-none flex flex-col overflow-visible">
 					{heroImagesMobile.map((img, i) => {
 						const marginLeft = i === 0 ? '10px' : i === 1 ? '0px' : '-10px';
 						return (
-							<img
+							<Image
 								key={img.src}
 								src={`/main/${img.src}`}
 								width={img.w}
 								height={img.h}
 								alt={`Pantalla ${i + 1} de la plataforma NormaPro`}
+								sizes="115vw"
+								priority={i === 0}
 								className="w-full fade-in-up shadow-lg"
 								style={{
 									animationDelay: `${img.fadeInOrder * 0.2}s`,
diff --git a/src/components/MainTecnologiaInstituto.tsx b/src/components/MainTecnologiaInstituto.tsx
index 645b23a..bc22e73 100644
--- a/src/components/MainTecnologiaInstituto.tsx
+++ b/src/components/MainTecnologiaInstituto.tsx
@@ -1,6 +1,11 @@
+import Image from "next/image";
+
 const heroImages = [
     {
         src: "head_img1@2x.png",
+        w: 1274,
+        h: 718,
+        sizes: "(min-width: 1280px) 650px, (min-width: 1024px) 450px, (min-width: 768px) 300px, 250px",
         size: "w-[250px] md:w-[300px] lg:w-[450px] xl:w-[650px]",
         z: "z-[10]",
         offsetY: "translate-y-[20px]",
@@ -8,6 +13,9 @@ const heroImages = [
     },
     {
         src: "head_img2@2x.png",
+        w: 1382,
+        h: 826,
+        sizes: "(min-width: 1280px) 670px, (min-width: 1024px) 550px, (min-width: 768px) 400px, 350px",
         size: "w-[350px] md:w-[400px] lg:w-[550px] xl:w-[670px]",
         z: "z-[20]",
         offsetY: "translate-y-[10px]",
@@ -15,6 +23,9 @@ const heroImages = [
     },
     {
         src: "head_img3@2x.png",
+        w: 1382,
+        h: 826,
+        sizes: "(min-width: 1280px) 700px, (min-width: 1024px) 600px, (min-width: 768px) 550px, 500px",
         size: "w-[500px] md:w-[550px] lg:w-[600px] xl:w-[700px]",
         z: "z-[30]",
         offsetY: "translate-y-0", // imagen del centro
@@ -22,6 +33,9 @@ const heroImages = [
     },
     {
         src: "head_img4@2x.png",
+        w: 1274,
+        h: 718,
+        sizes: "(min-width: 1280px) 670px, (min-width: 1024px) 550px, (min-width: 768px) 400px, 350px",
         size: "w-[350px] md:w-[400px] lg:w-[550px] xl:w-[670px]",
         z: "z-[20]",
         offsetY: "translate-y-[10px]",
@@ -29,6 +43,9 @@ const heroImages = [
     },
     {
         src: "head_img5@2x.png",
+        w: 1274,
+        h: 718,
+        sizes: "(min-width: 1280px) 650px, (min-width: 1024px) 450px, (min-width: 768px) 300px, 250px",
         size: "w-[250px] md:w-[300px] lg:w-[450px] xl:w-[650px]",
         z: "z-[10]",
         offsetY: "translate-y-[20px]",
@@ -77,10 +94,13 @@ const MainTecnologiaInstituto = () => {
                 {/* Composición de imágenes */}
                 <div className="bottom-20 flex justify-center items-end gap-8 z-20">
                     {heroImages.map((img, i) => (
-                        <img
+                        <Image
                             key={img.src}
                             src={`/main/${img.src}`}
+                            width={img.w}
+                            height={img.h}
                             alt={`Hero ${i + 1}`}
+                            sizes={img.sizes}
                             className={`${img.size} ${img.z} ${img.offsetY} fade-in-up mx-[-280]`}
                             style={{
                                 animationDelay: `${img.fadeInOrder * 0.2}s`,
````

</details>

<details><summary><b>store.normapro.app</b> · <code>fix/clientes-sin-url</code> · 5 ficheros</summary>

- ad2f162 fix(clientes): clienteTieneWeb va en src/libs, junto al resto de utilidades
- 13775be fix(clientes): los logos de clientes sin web no llevan enlace (1.1)

````diff
diff --git a/src/components/SolutionsHero.tsx b/src/components/SolutionsHero.tsx
index 2811a2c..963eb53 100644
--- a/src/components/SolutionsHero.tsx
+++ b/src/components/SolutionsHero.tsx
@@ -6,6 +6,7 @@ import Image from "next/image";
 import API_ENDPOINTS from "@/config/api";
 import { Cliente } from "@/types/cliente";
 import Formulario from "@/components/Formulario";
+import { clienteTieneWeb } from "@/libs/clienteUrl";
 
 
 const SolutionsHero = () => {
@@ -55,8 +56,8 @@ const SolutionsHero = () => {
             <p className="text-center text-red-500">{error}</p>
             ) : clientes.length > 0 ? (
             <div className="grid grid-cols-5 justify-center gap-4">
-                {clientes.map((cliente) => (
-                <Link key={cliente.id_cliente} href={cliente.url} target="_blank" rel="noopener noreferrer">
+                {clientes.map((cliente) => {
+                const logo = (
                     <Image
                     src={"/logos/"+cliente.logo}
                     alt={cliente.description}
@@ -64,8 +65,17 @@ const SolutionsHero = () => {
                     height={40}
                     className="object-contain h-10"
                     />
+                );
+                return clienteTieneWeb(cliente.url) ? (
+                <Link key={cliente.id_cliente} href={cliente.url} target="_blank" rel="noopener noreferrer">
+                    {logo}
                 </Link>
-                ))}
+                ) : (
+                <div key={cliente.id_cliente}>
+                    {logo}
+                </div>
+                );
+                })}
             </div>
             ) : (
             <p className="text-center text-gray-500">No hay clientes disponibles.</p>
diff --git a/src/components/SolutionsHeroSector.tsx b/src/components/SolutionsHeroSector.tsx
index 6eb028b..ef543cc 100644
--- a/src/components/SolutionsHeroSector.tsx
+++ b/src/components/SolutionsHeroSector.tsx
@@ -7,6 +7,7 @@ import API_ENDPOINTS from "@/config/api";
 import { Cliente } from "@/types/cliente";
 import { Sector } from "@/types/sector";
 import Formulario from "@/components/Formulario";
+import { clienteTieneWeb } from "@/libs/clienteUrl";
 
 interface SolutionsHeroSectorProps {
   sectorSlug: string;
@@ -90,8 +91,8 @@ const SolutionsHeroSector = ({ sectorSlug }: SolutionsHeroSectorProps) => {
           
           <div className="grid grid-cols-3 md:grid-cols-7 gap-2">
           <h3 className="text-[#7F859D] font-bold mb-4 justify-left col-span-3 md:col-span-2">Ya confían en nosotros</h3>
-            {clientes.map((cliente) => (
-              <Link key={cliente.id_cliente} href={cliente.url} target="_blank" rel="noopener noreferrer">
+            {clientes.map((cliente) => {
+              const logo = (
                 <Image
                   src={`/logos/${cliente.logo}`}
                   alt={cliente.description}
@@ -99,9 +100,17 @@ const SolutionsHeroSector = ({ sectorSlug }: SolutionsHeroSectorProps) => {
                   height={40}
                   className="object-contain h-10"
                 />
-              </Link>
-
-            ))}
+              );
+              return clienteTieneWeb(cliente.url) ? (
+                <Link key={cliente.id_cliente} href={cliente.url} target="_blank" rel="noopener noreferrer">
+                  {logo}
+                </Link>
+              ) : (
+                <div key={cliente.id_cliente}>
+                  {logo}
+                </div>
+              );
+            })}
           </div>
           </>
         ) : (
diff --git a/src/components/landings/ClientsMuralSection.tsx b/src/components/landings/ClientsMuralSection.tsx
index ea16b0d..9be04a2 100644
--- a/src/components/landings/ClientsMuralSection.tsx
+++ b/src/components/landings/ClientsMuralSection.tsx
@@ -2,6 +2,7 @@
 
 import React, { useEffect, useState } from "react";
 import ImageLogoCliente from "@/components/shared/ImageLogoCliente";
+import { clienteTieneWeb } from "@/libs/clienteUrl";
 import { LogoType } from "@/libs/logovars";
 import { Cliente } from "@/types/cliente";
 import API_ENDPOINTS from "@/config/api";
@@ -35,7 +36,15 @@ const ClientsMuralSection: React.FC<ClientsMuralProps> = ({ scope, claim }) => {
 
       <div className="relative w-full overflow-hidden">
         <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center justify-items-center p-10">
-          {clientes.map((cliente, idx) => (
+          {clientes.map((cliente, idx) => {
+            const logo = (
+              <ImageLogoCliente
+                logoName={cliente.logo}
+                logoType={cliente.logoType}
+                clienteName={cliente.description}
+              />
+            );
+            return clienteTieneWeb(cliente.url) ? (
             <a
               key={`${cliente.id_cliente}-${idx}`}
               href={cliente.url}
@@ -43,13 +52,17 @@ const ClientsMuralSection: React.FC<ClientsMuralProps> = ({ scope, claim }) => {
               rel="noopener noreferrer"
               className="flex justify-center items-center px-[40px]"
             >
-              <ImageLogoCliente
-                logoName={cliente.logo}
-                logoType={cliente.logoType}
-                clienteName={cliente.description}
-              />
+              {logo}
             </a>
-          ))}
+            ) : (
+            <div
+              key={`${cliente.id_cliente}-${idx}`}
+              className="flex justify-center items-center px-[40px]"
+            >
+              {logo}
+            </div>
+            );
+          })}
         </div>
       </div>
     </section>
diff --git a/src/components/shared/ClientCarousel.tsx b/src/components/shared/ClientCarousel.tsx
index f74d713..45b05f0 100644
--- a/src/components/shared/ClientCarousel.tsx
+++ b/src/components/shared/ClientCarousel.tsx
@@ -2,6 +2,7 @@
 
 import React, { useEffect, useState } from "react";
 import ImageLogoCliente from "@/components/shared/ImageLogoCliente";
+import { clienteTieneWeb } from "@/libs/clienteUrl";
 import { LogoType } from "@/libs/logovars";
 import API_ENDPOINTS from "@/config/api";
 
@@ -63,7 +64,16 @@ const ClientCarousel: React.FC<ClientCarouselProps> = ({ scope, claim, theme="li
 
       <div className="relative w-full overflow-hidden">
         <div className="flex w-[200%] animate-slide">
-          {logos.map((cliente, idx) => (
+          {logos.map((cliente, idx) => {
+            const logo = (
+              <ImageLogoCliente
+                logoName={cliente.logo}
+                logoType={cliente.logoType}
+                clienteName={cliente.description}
+                theme = {theme}
+              />
+            );
+            return clienteTieneWeb(cliente.url) ? (
             <a
               key={`${cliente.id_cliente}-${idx}`}
               href={cliente.url}
@@ -71,14 +81,17 @@ const ClientCarousel: React.FC<ClientCarouselProps> = ({ scope, claim, theme="li
               rel="noopener noreferrer"
               className="flex justify-center items-center px-[40px]"
             >
-              <ImageLogoCliente
-                logoName={cliente.logo}
-                logoType={cliente.logoType}
-                clienteName={cliente.description}
-                theme = {theme}
-              />
+              {logo}
             </a>
-          ))}
+            ) : (
+            <div
+              key={`${cliente.id_cliente}-${idx}`}
+              className="flex justify-center items-center px-[40px]"
+            >
+              {logo}
+            </div>
+            );
+          })}
         </div>
       </div>
     </section>
diff --git a/src/libs/clienteUrl.ts b/src/libs/clienteUrl.ts
new file mode 100644
index 0000000..6e2ba53
--- /dev/null
+++ b/src/libs/clienteUrl.ts
@@ -0,0 +1,7 @@
+// Un cliente solo lleva enlace si tiene una web real. La API devuelve `url: ''`
+// para los clientes sin web (y datos antiguos aún traen http://localhost:3000).
+export const clienteTieneWeb = (url?: string | null): boolean => {
+  const limpia = url?.trim();
+  if (!limpia) return false;
+  return !/^(https?:\/\/)?(localhost|127\.0\.0\.1|\[::1\])(:\d+)?(\/|$)/i.test(limpia);
+};
````

</details>

<details><summary><b>store.normapro.app</b> · <code>fix/i2-19-portada-instituto</code> · 3 ficheros</summary>

- a4410fa fix(portada): las rejillas de Actualidad e Informes del Instituto no repiten la noticia y el informe que ya muestra el bloque principal

````diff
diff --git a/src/components/MainHeroInstituto.tsx b/src/components/MainHeroInstituto.tsx
index 1c1c133..653e5c0 100644
--- a/src/components/MainHeroInstituto.tsx
+++ b/src/components/MainHeroInstituto.tsx
@@ -22,7 +22,11 @@ function resolveInformeImagePath(imagePath?: string): string | null {
     return `/informes/${cleanPath}`;
 }
 
-const MainHeroInstituto = () => {
+type MainHeroInstitutoProps = {
+    onCargado?: (ids: { noticiaId?: number; informeId?: number }) => void;
+};
+
+const MainHeroInstituto = ({ onCargado }: MainHeroInstitutoProps) => {
     const [informe, setInforme] = useState<InformeWithResolvedImage | null>(null);
     const [actualidad, setActualidad] = useState<Actualidad | null>(null);
     const [isLoading, setIsLoading] = useState(true);
@@ -35,11 +39,15 @@ const MainHeroInstituto = () => {
                     fetch(API_ENDPOINTS.ACTUALIDAD),
                 ]);
 
+                let informeId: number | undefined;
+                let noticiaId: number | undefined;
+
                 if (informeRes.ok) {
                     const data = await informeRes.json();
                     const parsed: Informe[] = Array.isArray(data) ? data : [];
                     const first = parsed[0];
                     if (first) {
+                        informeId = first.id;
                         setInforme({
                             ...first,
                             resolvedImagePath: resolveInformeImagePath(first.imgPortada || first.img_portada),
@@ -49,8 +57,12 @@ const MainHeroInstituto = () => {
 
                 if (actualidadRes.ok) {
                     const data: Actualidad[] = await actualidadRes.json();
-                    setActualidad(Array.isArray(data) ? data[0] ?? null : null);
+                    const primera = Array.isArray(data) ? data[0] ?? null : null;
+                    noticiaId = primera?.id_noticia;
+                    setActualidad(primera);
                 }
+
+                onCargado?.({ noticiaId, informeId });
             } catch (err) {
                 console.error('Error al cargar datos:', err);
             } finally {
diff --git a/src/components/home/HomeInstituto.tsx b/src/components/home/HomeInstituto.tsx
index d2a7268..971f878 100644
--- a/src/components/home/HomeInstituto.tsx
+++ b/src/components/home/HomeInstituto.tsx
@@ -7,14 +7,23 @@ import ClientCarousel from "@/components/shared/ClientCarousel";
 import FadeInOnScroll from "@/utils/FadeInOnScroll";
 import ActualidadGridSection from "@/components/ActualidadGridSection";
 import Link from "next/link";
+import { useState } from "react";
 import MainTecnologiaInstituto from "@/components/MainTecnologiaInstituto";
 import MainHeroInstituto from "@/components/MainHeroInstituto";
 import MainHistoriasSection from "@/components/MainHistoriasSection";
 
 export default function HomeInstituto() {
+  const [noticiaDestacadaId, setNoticiaDestacadaId] = useState<number | undefined>();
+  const [informeDestacadoId, setInformeDestacadoId] = useState<number | undefined>();
+
   return (
     <section>
-      <MainHeroInstituto />
+      <MainHeroInstituto
+        onCargado={({ noticiaId, informeId }) => {
+          setNoticiaDestacadaId(noticiaId);
+          setInformeDestacadoId(informeId);
+        }}
+      />
 
       <ClientCarousel scope="all" claim={"Estas empresas trabajan con nosotros"} theme="dark" />
 
@@ -52,6 +61,7 @@ export default function HomeInstituto() {
                 onlyLatest={true}
                 temasDisponibles={["Salud", "Medioambiente", "Digitalización", "Industria", "Formación", "Seguridad alimentaria"]}
                 isInstituto={true}
+                excluirId={noticiaDestacadaId}
               />
             </div>
           </section>
@@ -71,7 +81,7 @@ export default function HomeInstituto() {
             </Link>
           </header>
 
-          <InformesGridSection showOnlyLastThree isInstituto/>
+          <InformesGridSection showOnlyLastThree isInstituto excluirId={informeDestacadoId} />
         </div>
       </FadeInOnScroll>
 
diff --git a/src/components/informes/InformesGridSection.tsx b/src/components/informes/InformesGridSection.tsx
index 3774024..2645555 100644
--- a/src/components/informes/InformesGridSection.tsx
+++ b/src/components/informes/InformesGridSection.tsx
@@ -13,6 +13,7 @@ type InformeWithResolvedImage = Informe & {
 type InformesGridSectionProps = {
   showOnlyLastThree?: boolean;
   isInstituto?: boolean;
+  excluirId?: number;
 };
 
 function resolveInformeImagePath(imagePath?: string): string | null {
@@ -31,15 +32,15 @@ function resolveInformeImagePath(imagePath?: string): string | null {
   return `/informes/${cleanPath}`;
 }
 
-export default function InformesGridSection({ showOnlyLastThree = false, isInstituto = false }: InformesGridSectionProps) {
-  const [informes, setInformes] = useState<InformeWithResolvedImage[]>([]);
+export default function InformesGridSection({ showOnlyLastThree = false, isInstituto = false, excluirId }: InformesGridSectionProps) {
+  const [todosInformes, setTodosInformes] = useState<InformeWithResolvedImage[]>([]);
 
   useEffect(() => {
     const fetchInformes = async () => {
       try {
         const response = await fetch(API_ENDPOINTS.INFORMES);
         if (!response.ok) {
-          setInformes([]);
+          setTodosInformes([]);
           return;
         }
 
@@ -51,14 +52,17 @@ export default function InformesGridSection({ showOnlyLastThree = false, isInsti
           resolvedImagePath: resolveInformeImagePath(informe.imgPortada || informe.img_portada),
         }));
 
-        setInformes(showOnlyLastThree ? normalizedInformes.slice(0, 3) : normalizedInformes);
+        setTodosInformes(normalizedInformes);
       } catch {
-        setInformes([]);
+        setTodosInformes([]);
       }
     };
 
     fetchInformes();
-  }, [showOnlyLastThree]);
+  }, []);
+
+  const informesVisibles = todosInformes.filter((informe) => informe.id !== excluirId);
+  const informes = showOnlyLastThree ? informesVisibles.slice(0, 3) : informesVisibles;
 
   return (
     <div className="pt-10">
````

</details>

<details><summary><b>store.normapro.app</b> · <code>fix/43-4-icono-descarga</code> · 1 ficheros</summary>

- 3762860 fix(informes): el botón «Descarga el informe» lleva el icono de PDF

````diff
diff --git a/src/components/landings/InformeDescargaCtaSection.tsx b/src/components/landings/InformeDescargaCtaSection.tsx
index f8f8b8d..7b34ce5 100644
--- a/src/components/landings/InformeDescargaCtaSection.tsx
+++ b/src/components/landings/InformeDescargaCtaSection.tsx
@@ -1,6 +1,8 @@
 'use client'
 
 import { useState } from 'react';
+import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
+import { faFilePdf } from '@fortawesome/pro-regular-svg-icons';
 import DescargaInformeModal from './DescargaInformeModal';
 
 type Props = {
@@ -31,6 +33,7 @@ const InformeDescargaCtaSection = ({ textoDescarga, tituloInforme, imagenInforme
                             onClick={() => setIsModalOpen(true)}
                             className="h-12 rounded-xl bg-[#010d3d] px-8 text-white text-[16px] font-bold hover:bg-[#04176f] transition-colors"
                         >
+                            <FontAwesomeIcon icon={ faFilePdf } className="mr-2"/>
                             Descarga el informe
                         </button>
                     </div>
````

</details>

<details><summary><b>store.normapro.app</b> · <code>fix/46-3-modal-descarga</code> · 1 ficheros</summary>

- 32b1752 fix(informes): textos del documento de optimización en la ventana de descarga y la portada ya no lleva la marca fija

````diff
diff --git a/src/components/landings/DescargaInformeModal.tsx b/src/components/landings/DescargaInformeModal.tsx
index ec96725..fc58df9 100644
--- a/src/components/landings/DescargaInformeModal.tsx
+++ b/src/components/landings/DescargaInformeModal.tsx
@@ -216,15 +216,17 @@ const DescargaInformeModal = ({
                                     {tituloInforme || 'Informe completo'}
                                 </p>
                             </div>
-                            <div className="text-right text-xs font-bold text-[#1f2f67]">NormaPro</div>
                         </div>
                     </div>
 
                     <div className="flex-1 bg-white p-5 sm:p-6 md:p-8">
                         <div className="mb-5 h-16 w-full rounded-2xl bg-gradient-to-r from-[#47d7c5] to-[#1f9ed8] md:hidden" />
                         <h3 className="mb-2 text-2xl sm:text-3xl font-extrabold leading-tight text-[#1a274e] pr-8">
-                            Descarga el informe {tituloInforme || 'completo'}
+                            Recibe el informe gratuito
                         </h3>
+                        <p className="mb-2 text-sm font-bold uppercase text-[#1f2f67]">
+                            Informe seleccionado: {tituloInforme || 'completo'}
+                        </p>
                         <p className="mb-5 sm:mb-6 text-base sm:text-lg text-[#5e6786]">
                             Rellena este formulario y recibe en tu email este informe de manera gratuita.
                         </p>
@@ -386,7 +388,7 @@ const DescargaInformeModal = ({
                                     disabled={isSubmitting}
                                     className="w-full sm:w-auto rounded-xl bg-[#010d3d] px-10 py-3 text-base sm:text-lg font-bold text-white transition-colors hover:bg-[#04176f]"
                                 >
-                                    {isSubmitting ? 'Enviando...' : 'Enviar'}
+                                    {isSubmitting ? 'Enviando...' : 'Recibir el informe'}
                                 </button>
                             </div>
                         </form>
````

</details>

<details><summary><b>store.normapro.app</b> · <code>fix/i0-7-kit-fontawesome</code> · 2 ficheros</summary>

- 16effba fix(iconos): se quita el script del kit de Font Awesome, que devuelve 403 y no lo usa ningún icono

````diff
diff --git a/src/app/sites/instituto/layout.tsx b/src/app/sites/instituto/layout.tsx
index 1b4f605..075b241 100644
--- a/src/app/sites/instituto/layout.tsx
+++ b/src/app/sites/instituto/layout.tsx
@@ -7,7 +7,6 @@ import "../../globals.css";
 import NavbarInstituto from "@/components/menu/NavbarInstituto";
 import FooterInstituto from "@/components/FooterInstituto";
 
-import Script from "next/script";
 import { headers } from "next/headers";
 import JsonLd from "@/components/seo/JsonLd";
 import CookieBanner from "@/components/cookies/CookieBanner";
@@ -54,11 +53,6 @@ export default function InstitutoLayout({ children }: { children: React.ReactNod
         <FooterInstituto />
         <CookieBanner policyHref={absoluteUrl("/politica-de-cookies-ue", "normapro")} />
         <GoogleAnalytics />
-        <Script
-          src="https://kit.fontawesome.com/0fe2009133.js"
-          crossOrigin="anonymous"
-          strategy="afterInteractive"
-        />
       </body>
     </html>
   );
diff --git a/src/app/sites/normapro/layout.tsx b/src/app/sites/normapro/layout.tsx
index cc21656..7aeceab 100644
--- a/src/app/sites/normapro/layout.tsx
+++ b/src/app/sites/normapro/layout.tsx
@@ -5,7 +5,6 @@ import '@fortawesome/fontawesome-svg-core/styles.css';
 import { Mulish } from "next/font/google";
 import "../../globals.css";
 import Footer from "@/components/Footer";
-import Script from "next/script";
 import ChatManager from "@/components/ChatManager";
 import { SiteProvider, type SiteRef } from "@/context/SiteContext";
 import { headers } from "next/headers";
@@ -64,11 +63,6 @@ export default async function RootLayout({ children }: { children: React.ReactNo
 
         <CookieBanner policyHref={"/politica-de-cookies-ue"} />
         <GoogleAnalytics />
-        <Script
-          src="https://kit.fontawesome.com/0fe2009133.js"
-          crossOrigin="anonymous"
-          strategy="afterInteractive"
-        />
       </body>
     </html>
   );
````

</details>

<details><summary><b>store.normapro.app</b> · <code>fix/i0-11-hosts-instituto</code> · 1 ficheros</summary>

- 6bd5ea6 fix(sitios): se quita de los dominios del Instituto «www.inicie.normapro.es», que no resuelve

````diff
diff --git a/src/libs/seo.ts b/src/libs/seo.ts
index 8d1c76f..c5617d0 100644
--- a/src/libs/seo.ts
+++ b/src/libs/seo.ts
@@ -20,7 +20,6 @@ export const INSTITUTO_HOSTS = [
 	"institutodeinnovacion.es",
 	"www.institutodeinnovacion.es",
 	"inicie.normapro.es",
-	"www.inicie.normapro.es",
 ];
 export const NORMAPRO_HOSTS = ["normapro.local", "normapro.es", "www.normapro.es", "store.normapro.es", "www.store.normapro.es"];
 
````

</details>

<details><summary><b>store.normapro.app</b> · <code>fix/d-26-video-cookies</code> · 4 ficheros</summary>

- 240657a fix(cookies): si se rechazan las cookies, los vídeos de YouTube muestran su portada con «Aceptar y ver», que acepta el contenido de terceros y lo reproduce

``diff
diff --git a/src/components/MultimediaPlayer.tsx b/src/components/MultimediaPlayer.tsx
index ee54a14..905058c 100644
--- a/src/components/MultimediaPlayer.tsx
+++ b/src/components/MultimediaPlayer.tsx
@@ -17,7 +17,7 @@ interface Props {
       <div className="w-full mt-6">
         {typeId === 1 ? (
           <div className="relative w-full h-0 pb-[56.25%]">
-            <ConsentEmbed provider="YouTube" className="absolute top-0 left-0 w-full h-full rounded-lg">
+            <ConsentEmbed provider="YouTube" className="absolute top-0 left-0 w-full h-full rounded-lg" embedUrl={getYoutubeEmbedUrl(uri)}>
             <iframe
               className="absolute top-0 left-0 w-full h-full rounded-lg"
               src={getYoutubeEmbedUrl(uri)}
diff --git a/src/components/cookies/ConsentEmbed.tsx b/src/components/cookies/ConsentEmbed.tsx
index 43d120c..e0c63bc 100644
--- a/src/components/cookies/ConsentEmbed.tsx
+++ b/src/components/cookies/ConsentEmbed.tsx
@@ -1,22 +1,71 @@
 "use client";
 
-import { ReactNode } from "react";
+import { cloneElement, isValidElement, ReactElement, ReactNode, useState } from "react";
 import { getConsent, openCookieSettings, saveConsent, useCookieConsent } from "@/libs/cookieConsent";
 
 interface Props {
   provider: "YouTube" | "Google Maps";
   // Clases del hueco que ocupa el iframe, para que el aviso tenga el mismo tamaño.
   className?: string;
+  // Dirección del vídeo de YouTube: con ella se muestra su portada y se reproduce al aceptar.
+  embedUrl?: string;
   children: ReactNode;
 }
 
 // Muestra un iframe de terceros solo si el usuario ha aceptado el contenido de terceros.
-// Mientras tanto, ocupa su hueco con un aviso para cargarlo.
-export default function ConsentEmbed({ provider, className = "", children }: Props) {
+// Mientras tanto, ocupa su hueco con un aviso para cargarlo (con la portada si es un vídeo).
+export default function ConsentEmbed({ provider, className = "", embedUrl, children }: Props) {
   const consent = useCookieConsent();
-  if (consent?.media) return <>{children}</>;
+  const [reproducir, setReproducir] = useState(false);
 
-  const aceptar = () => saveConsent({ analytics: getConsent()?.analytics ?? false, media: true });
+  if (consent?.media) {
+    if (reproducir && embedUrl && isValidElement(children)) {
+      const separador = embedUrl.includes("?") ? "&" : "?";
+      return cloneElement(children as ReactElement<{ src: string }>, { src: `${embedUrl}${separador}autoplay=1` });
+    }
+    return <>{children}</>;
+  }
+
+  const aceptar = () => {
+    saveConsent({ analytics: getConsent()?.analytics ?? false, media: true });
+    setReproducir(true);
+  };
+
+  const idVideo = embedUrl?.match(/\/embed\/([\w-]+)/)?.[1];
+
+  if (idVideo) {
+    return (
+      <div className={`${className} relative bg-[#010d3d]`}>
+        <img
+          src={`https://i.ytimg.com/vi/${idVideo}/hqdefault.jpg`}
+          alt=""
+          aria-hidden="true"
+          className="absolute inset-0 w-full h-full object-cover"
+        />
+        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[#010d3d]/60 text-white text-center p-4">
+          <p className="text-sm max-w-md">
+            Este vídeo se carga desde <span className="font-bold">{provider}</span>, que instala sus propias cookies.
+          </p>
+          <div className="flex flex-wrap justify-center gap-2">
+            <button
+              type="button"
+              onClick={aceptar}
+              className="px-4 py-2 rounded-lg bg-white text-[#010d3d] text-sm font-bold hover:opacity-90"
+            >
+              Aceptar y ver
+            </button>
+            <button
+              type="button"
+              onClick={openCookieSettings}
+              className="px-4 py-2 rounded-lg border-2 border-white text-sm font-bold hover:bg-white hover:text-[#010d3d]"
+            >
+              Configurar cookies
+            </button>
+          </div>
+        </div>
+      </div>
+    );
+  }
 
   return (
     <div className={`${className} flex flex-col items-center justify-center gap-3 bg-[#eef1f6] text-[#010d3d] text-center p-4`}>
diff --git a/src/components/home/HomeNormapro.tsx b/src/components/home/HomeNormapro.tsx
index eaedf6c..0420efc 100644
--- a/src/components/home/HomeNormapro.tsx
+++ b/src/components/home/HomeNormapro.tsx
@@ -42,7 +42,7 @@ export default function HomeNormapro() {
             </h2>
             <div className="w-full max-w-6xl mx-auto mt-20 md:mt-14 aspect-video rounded-xl overflow-hidden shadow-xl mb-20">
               
-              <ConsentEmbed provider="YouTube" className="w-full h-full">
+              <ConsentEmbed provider="YouTube" className="w-full h-full" embedUrl="https://www.youtube.com/embed/FfNU5vjTA8E?si=1ufDrZCyUSYRPSvX">
               <iframe
                 className="w-full h-full"
                 src="https://www.youtube.com/embed/FfNU5vjTA8E?si=1ufDrZCyUSYRPSvX"
diff --git a/src/components/landings/VideoSection.tsx b/src/components/landings/VideoSection.tsx
index d348167..ea1087a 100644
--- a/src/components/landings/VideoSection.tsx
+++ b/src/components/landings/VideoSection.tsx
@@ -82,7 +82,7 @@ const VideoSection: React.FC<VideoSectionProps> = ({
       
       {url_video && (
         <div className="w-full max-w-6xl mx-auto mt-20 md:mt-14 aspect-video rounded-xl overflow-hidden shadow-xl mb-20">
-          <ConsentEmbed provider="YouTube" className="w-full h-full">
+          <ConsentEmbed provider="YouTube" className="w-full h-full" embedUrl={getEmbedUrl(url_video)}>
           <iframe
             className="w-full h-full"
             src={getEmbedUrl(url_video)}
``n
</details>

<details><summary><b>store.normapro.app</b> · <code>fix/4-a-filtros-packs</code> · 1 ficheros</summary>

- 4e17120 fix(packs): en móvil los filtros de categoría van en una sola fila que se desliza con el dedo

``diff
diff --git a/src/components/MainPacksSection.tsx b/src/components/MainPacksSection.tsx
index 30de368..962681d 100644
--- a/src/components/MainPacksSection.tsx
+++ b/src/components/MainPacksSection.tsx
@@ -52,12 +52,12 @@ const MainPacksSection = () => {
             </div>
 
             {/* Tabs de categorías */}
-            <div className="flex flex-wrap gap-2 mb-8 border-t border-gray-200 pt-6">
+            <div className="flex flex-nowrap overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:flex-wrap md:overflow-visible gap-2 mb-8 border-t border-gray-200 pt-6">
                 {categorias.map((cat) => (
                     <button
                         key={cat}
                         onClick={() => setSelectedCategoria(cat)}
-                        className={`px-4 py-2 rounded-full text-sm font-semibold transition ${selectedCategoria === cat
+                        className={`shrink-0 px-4 py-2 rounded-full text-sm font-semibold transition ${selectedCategoria === cat
                             ? "bg-[#010D3D] text-white"
                             : "text-[#010D3D] hover:bg-[#f3f3f7]"
                             }`}
``n
</details>

<details><summary><b>store.normapro.app</b> · <code>fix/13-a-pestana-soluciones</code> · 1 ficheros</summary>

- 77d4b4e fix(soluciones): la página abre con la primera pestaña de ámbito activa y su contenido a la vista
- 5000d4c fix(soluciones): pestaña «Todos» al inicio de los ámbitos, activa en /soluciones/all y cuando la URL no trae ámbito

``diff
diff --git a/src/components/AmbitosTabs.tsx b/src/components/AmbitosTabs.tsx
index 5c85615..40145df 100644
--- a/src/components/AmbitosTabs.tsx
+++ b/src/components/AmbitosTabs.tsx
@@ -182,6 +182,15 @@ const AmbitosTabs = ({ sectorSlug, ambitoSlug }: Props) => {
 				{/* Barra de ámbitos en una fila, sin desplazamiento: lo que no cabe va a «Más ámbitos» */}
 				<div ref={menuMasRef} className="relative">
 					<div className="flex w-full overflow-x-auto lg:overflow-visible" style={{ scrollbarWidth: "none" }}>
+						<div className="flex flex-col items-center shrink-0">
+							<button
+								onClick={() => changeParams("all")}
+								className={`px-4 py-3 font-bold text-[14px] rounded-t-lg whitespace-nowrap transition ${selectedSlug === "all" ? "bg-[#f2f2f5] text-[#010D3D]" : "bg-white text-[#010D3D] hover:bg-[#f2f2f5]"}`}
+							>
+								Todos
+							</button>
+							<div className={`h-[3px] w-full ${selectedSlug === "all" ? "bg-[#010D3D]" : "bg-[#f2f2f5]"}`}></div>
+						</div>
 						{visibles.map(pestana)}
 						{resto.length > 0 && (
 							<div className="flex flex-col items-center shrink-0">
``n
</details>

<details><summary><b>store.normapro.app</b> · <code>fix/29-a-buscador-pestana</code> · 1 ficheros</summary>

- 540d952 fix(buscador): una solución que llega repetida en los resultados se muestra una sola vez en su pestaña

``diff
diff --git a/src/components/menu/Navbar.tsx b/src/components/menu/Navbar.tsx
index 977834d..91def27 100644
--- a/src/components/menu/Navbar.tsx
+++ b/src/components/menu/Navbar.tsx
@@ -90,7 +90,8 @@ const Navbar = ({ isChatHidden, onShowChat }: NavbarProps) => {
   const groupedResults = results.reduce((acc: any, item: any) => {
     const cat = item.category;
     if (!acc[cat]) acc[cat] = [];
-    acc[cat].push(item);
+    // Una solución que llega repetida se muestra una sola vez
+    if (!acc[cat].some((existente: { slug: string }) => existente.slug === item.slug)) acc[cat].push(item);
     return acc;
   }, {});
 
``n
</details>

<details><summary><b>store.normapro.app</b> · <code>fix/47-a-opiniones-movil</code> · 1 ficheros</summary>

- 3946a4b fix(nosotros): en el móvil las opiniones muestran las 3 primeras y un botón «Ver más» despliega el resto

``diff
diff --git a/src/components/MainTestimoniosSection.tsx b/src/components/MainTestimoniosSection.tsx
index 84c9bf5..23ea101 100644
--- a/src/components/MainTestimoniosSection.tsx
+++ b/src/components/MainTestimoniosSection.tsx
@@ -15,6 +15,7 @@ const MainTestimoniosSection = ({ soloOpiniones = false, titulo = "Opiniones de
   const [testimonios, setTestimonios] = useState<TestimonioConCliente[]>([]);
   const [isLoading, setIsLoading] = useState(true);
   const [error, setError] = useState<string | null>(null);
+  const [verTodos, setVerTodos] = useState(false);
 
   useEffect(() => {
     const fetchTestimonios = async () => {
@@ -63,13 +64,23 @@ const MainTestimoniosSection = ({ soloOpiniones = false, titulo = "Opiniones de
           className="flex w-auto -ml-6"
           columnClassName="pl-6 space-y-6"
         >
-          {testimoniosMostrados.map((testimonio) => (
-            <TestimonioCard key={testimonio.id_testimonio} {...testimonio} />
+          {testimoniosMostrados.map((testimonio, index) => (
+            // En móvil solo se ven las 3 primeras hasta pulsar «Ver más»
+            <div key={testimonio.id_testimonio} className={index >= 3 && !verTodos ? "hidden md:block" : undefined}>
+              <TestimonioCard {...testimonio} />
+            </div>
           ))}
         </Masonry>
       ) : (
         <p className="text-center text-gray-400">Aún no hay testimonios disponibles.</p>
       )}
+      {testimoniosMostrados.length > 3 && !verTodos && (
+        <div className="flex justify-center mt-8 md:hidden">
+          <button type="button" onClick={() => setVerTodos(true)} className="text-[#010D3D] border border-[#010D3D] font-bold py-2 px-4 rounded-xl">
+            Ver más
+          </button>
+        </div>
+      )}
       {!soloOpiniones && (
         <div className="flex justify-center mt-8">
           <a href="/historias" className="text-white bg-[#010D3D] hover:bg-[#0B1F6D] font-bold py-2 px-4 rounded-xl">
``n
</details>

<details><summary><b>api-store.normapro.app</b> · <code>fix/38-9-noticias-fecha</code> · 4 ficheros</summary>

- ef076ab docs(actualidad): especificación del orden por fecha y orden documentado en Swagger (38.9)
- 9f13a94 test(actualidad): el test del orden comprueba la respuesta completa con dos noticias cuya fecha contradice el id
- 18e57ae fix(actualidad): las noticias se listan de la más reciente a la más antigua por fecha (38.9)

````diff
diff --git a/app/controllers/storeController.ts b/app/controllers/storeController.ts
index 5458da0..3ba156c 100644
--- a/app/controllers/storeController.ts
+++ b/app/controllers/storeController.ts
@@ -1559,7 +1559,7 @@ export class StoreController {
      *      description: Devuelve una lista de las últimas noticias, artículos o novedades publicadas en la sección de actualidad.
      *      responses:
      *          200:
-     *              description: Lista de noticias obtenida correctamente.
+     *              description: Lista de noticias obtenida correctamente, ordenada por fecha de la más reciente a la más antigua (a igual fecha, por id descendente).
      *          500:
      *              description: Error interno del servidor.
      */
diff --git a/app/models/storeModel.ts b/app/models/storeModel.ts
index b037005..57ead2c 100644
--- a/app/models/storeModel.ts
+++ b/app/models/storeModel.ts
@@ -1468,8 +1468,8 @@ export class StoreModel {
     }
     /**
      * Obtiene el listado completo de noticias o artículos de actualidad.
-     * Recupera los registros de la tabla storeActualidad ordenados por ID de forma descendente 
-     * (los más recientes primero) y aplica un mapeo de datos para transformar cada fila 
+     * Recupera los registros de la tabla storeActualidad ordenados por fecha de forma descendente
+     * (los más recientes primero; a igual fecha, por ID) y aplica un mapeo de datos para transformar cada fila
      * al formato de la interfaz Actualidad.
      * @returns Promise<Actualidad[]> - Array de noticias procesadas y formateadas.
      */
@@ -1477,7 +1477,7 @@ export class StoreModel {
         const sql = `
             SELECT id_noticia, imagen, fecha, title, slug, content, categoria, id_pack, id_soluciones
             FROM storeActualidad
-            ORDER BY id_noticia DESC
+            ORDER BY fecha DESC, id_noticia DESC
         `;
 
         const [rows]: any[] = await db.query(sql);
diff --git a/docs/actualidad/specs/actualidad_orden_fecha_spec.md b/docs/actualidad/specs/actualidad_orden_fecha_spec.md
new file mode 100644
index 0000000..14abe38
--- /dev/null
+++ b/docs/actualidad/specs/actualidad_orden_fecha_spec.md
@@ -0,0 +1,46 @@
+# Especificación Técnica: Orden de las noticias de actualidad por fecha
+
+**Proyecto:** `api-store.normapro.app` (ApiNormaproSkellExpress)  
+**Módulo:** Actualidad (`GET /v1/store/actualidad`)  
+**Ruta del documento:** `docs/actualidad/specs/actualidad_orden_fecha_spec.md`  
+**Reglas de cumplimiento obligatorio:**  
+- `docs/architecture_rules.md` (Arquitectura Controller-Facade-Model)  
+- `docs/best_practices.md` (Código limpio, cero `any` nuevo)  
+- `docs/anti_vibecoding_rules.md` (Test-first, verificación estricta)  
+
+---
+
+## 1. Contexto
+
+La página de actualidad de la store (incidencia 38.9) lista las noticias en el orden en que se dieron de alta (`id_noticia DESC`). Si una noticia se carga tarde o se le cambia la fecha en el editor, aparece fuera de sitio. El listado tiene que ir de la noticia más reciente a la más antigua según su `fecha`.
+
+## 2. Reglas
+
+1. `GET /v1/store/actualidad` devuelve las noticias ordenadas por `fecha` descendente.
+2. A igual fecha, se ordenan por `id_noticia` descendente (la última dada de alta primero), para que el orden sea estable.
+3. No cambian los campos devueltos ni el mapeo de cada noticia.
+4. `GET /v1/store/actualidad/id/{id}` y `GET /v1/store/actualidad/slug/{slug}` no cambian.
+
+## 3. Capas tocadas
+
+- **Tipos:** sin cambios.
+- **Modelo:** `app/models/storeModel.ts` (`getActualidad`, `ORDER BY fecha DESC, id_noticia DESC`).
+- **Facade:** sin cambios.
+- **Controlador:** `app/controllers/storeController.ts` (descripción de la respuesta en el bloque `@openapi`).
+- **Rutas:** sin cambios.
+
+## 4. Tests
+
+`tests/integration/actualidadRoute.test.ts`:
+- la consulta ordena por `fecha DESC, id_noticia DESC` y la respuesta conserva ese orden (la noticia más reciente tiene un id menor que la antigua).
+
+## 5. Verificación
+
+- `npx tsc --noEmit` sin errores.
+- `npm test`: 33 tests en verde (32 anteriores + 1 nuevo), sin aserciones relajadas.
+- Swagger: sin avisos YAML nuevos (los 8 avisos que ya existían en `main` siguen igual).
+
+## 6. Orden de despliegue
+
+1. API.
+2. Store: sin cambios (pinta el listado en el orden que devuelve la API).
diff --git a/tests/integration/actualidadRoute.test.ts b/tests/integration/actualidadRoute.test.ts
new file mode 100644
index 0000000..464faf5
--- /dev/null
+++ b/tests/integration/actualidadRoute.test.ts
@@ -0,0 +1,46 @@
+import request from 'supertest';
+import { app } from '../../app/app';
+import { db } from '../../app/lib/db';
+
+// La noticia más reciente tiene un id menor: el orden lo marca la fecha, no el id.
+const noticiaReciente = {
+    id_noticia: 7,
+    imagen: 'noticia-reciente.jpg',
+    fecha: '2026-11-20T00:00:00.000Z',
+    title: 'Noticia reciente',
+    slug: 'noticia-reciente',
+    content: null,
+    categoria: 'General',
+    id_pack: null,
+    id_soluciones: null,
+};
+
+const noticiaAntigua = {
+    id_noticia: 9,
+    imagen: 'noticia-antigua.jpg',
+    fecha: '2026-10-05T00:00:00.000Z',
+    title: 'Noticia antigua',
+    slug: 'noticia-antigua',
+    content: null,
+    categoria: 'General',
+    id_pack: null,
+    id_soluciones: null,
+};
+
+describe('Actualidad Route Integration Tests (GET /v1/store/actualidad)', () => {
+    let querySpy: jest.SpyInstance;
+
+    beforeEach(() => {
+        jest.restoreAllMocks();
+        querySpy = jest.spyOn(db, 'query').mockResolvedValue([[noticiaReciente, noticiaAntigua], []]);
+    });
+
+    test('ordena las noticias por fecha descendente y, a igual fecha, por id', async () => {
+        const response = await request(app).get('/v1/store/actualidad');
+
+        expect(response.status).toBe(200);
+        expect(response.body).toEqual([noticiaReciente, noticiaAntigua]);
+        expect(querySpy).toHaveBeenCalledTimes(1);
+        expect(querySpy.mock.calls[0][0]).toContain('ORDER BY fecha DESC, id_noticia DESC');
+    });
+});
````

</details>

<details><summary><b>api-store.normapro.app</b> · <code>fix/st-api-05-cliente-url</code> · 7 ficheros</summary>

- 8f2a443 test(clientes): el token de los tests del editor lleva scope editor_admin, igual que el que firma el login
- 6225e20 fix(clientes): el resultado del UPDATE de cliente se tipa con ResultSetHeader en lugar de any
- ac97074 docs(clientes): especificación de la URL y el permiso web del cliente y contrato real en Swagger (1.1, ST-API-05)
- de02036 fix(clientes): el tipo Cliente documenta permisoweb
- adfed25 fix(clientes): editar un cliente en el editor ya no guarda una URL local ni anula el permiso web (1.1, ST-API-05)

````diff
diff --git a/app/controllers/editorStoreController.ts b/app/controllers/editorStoreController.ts
index 35d98a8..c668890 100644
--- a/app/controllers/editorStoreController.ts
+++ b/app/controllers/editorStoreController.ts
@@ -2362,7 +2362,7 @@ export class EditorStoreController {
      *      tags:
      *          - Clientes
      *      summary: Actualiza un cliente existente
-     *      description: Modifica los datos de un cliente identificado por su ID utilizando la información proporcionada en el body.
+     *      description: Modifica los datos de un cliente identificado por su ID utilizando la información proporcionada en el body. url y permisoweb solo se escriben si vienen en el cuerpo; si no se envían conservan su valor.
      *      parameters:
      *          - in: path
      *            name: id
@@ -2377,12 +2377,23 @@ export class EditorStoreController {
      *                  schema:
      *                      type: object
      *                      properties:
-     *                          nombre:
+     *                          description:
      *                              type: string
-     *                              description: Nuevo nombre o razón social.
-     *                          email:
+     *                              description: Nombre comercial del cliente.
+     *                          url:
+     *                              type: string
+     *                              description: URL del cliente. Opcional; si no se envía, no se toca.
+     *                          logo:
+     *                              type: string
+     *                              description: Logotipo del cliente.
+     *                          logoType:
      *                              type: string
-     *                              description: Nuevo correo electrónico de contacto.
+     *                              enum: [square, wide, ultrawide]
+     *                              description: Formato del logotipo.
+     *                          permisoweb:
+     *                              type: integer
+     *                              nullable: true
+     *                              description: Permiso para mostrarse en la web. Opcional; si no se envía, no se toca.
      *      responses:
      *          200:
      *              description: El cliente ha sido actualizado correctamente.
diff --git a/app/controllers/storeController.ts b/app/controllers/storeController.ts
index 5458da0..ceb800b 100644
--- a/app/controllers/storeController.ts
+++ b/app/controllers/storeController.ts
@@ -488,6 +488,27 @@ export class StoreController {
      *     responses:
      *       200:
      *         description: Cliente encontrado correctamente.
+     *         content:
+     *           application/json:
+     *             schema:
+     *               type: object
+     *               properties:
+     *                 id_cliente:
+     *                   type: integer
+     *                 description:
+     *                   type: string
+     *                 url:
+     *                   type: string
+     *                   description: URL del cliente; cadena vacía si no tiene.
+     *                 logo:
+     *                   type: string
+     *                 logoType:
+     *                   type: string
+     *                   enum: [square, wide, ultrawide]
+     *                 permisoweb:
+     *                   type: integer
+     *                   nullable: true
+     *                   description: Permiso del cliente para mostrarse en la web; lo usa el editor para rellenar el formulario.
      *       400:
      *         description: ID de cliente inválido.
      *       404:
diff --git a/app/models/editorStoreModel.ts b/app/models/editorStoreModel.ts
index fdea840..5b135f2 100644
--- a/app/models/editorStoreModel.ts
+++ b/app/models/editorStoreModel.ts
@@ -1,3 +1,4 @@
+import { ResultSetHeader } from 'mysql2';
 import { db } from '../lib/db';
 
 export interface ActualidadPayload {
@@ -1991,26 +1992,35 @@ export class EditorStoreModel {
         return Number(result.insertId);
     }
     /**
-     * Crea un nuevo registro de cliente en la base de datos.
-     * * @param payload Objeto con los datos del cliente 
-     * @returns ID del registro creado.
+     * Actualiza un cliente existente.
+     * url y permisoweb solo se escriben si vienen en el cuerpo: así un guardado que no los
+     * incluye no sustituye la URL guardada ni anula el permiso web.
+     * * @param payload Objeto con los datos del cliente
+     * @returns Booleano que confirma si la operación tuvo éxito.
      */
     public async updateCliente(idCliente: number, payload: ClientePayload): Promise<boolean> {
+        const hasOwn = (key: string) => Object.prototype.hasOwnProperty.call(payload ?? {}, key);
         const data = this.normalizeClientePayload(payload);
+        const sets = ['description = ?', 'logo = ?', 'logoType = ?'];
+        const values: unknown[] = [data.description, data.logo, data.logoType];
+
+        if (hasOwn('url')) {
+            sets.push('url = ?');
+            values.push(data.url);
+        }
+
+        if (hasOwn('permisoweb')) {
+            sets.push('permisoweb = ?');
+            values.push(data.permisoweb);
+        }
+
         const sql = `
             UPDATE storeClientes
-            SET description = ?, url = ?, logo = ?, permisoweb = ?, logoType = ?
+            SET ${sets.join(', ')}
             WHERE id_cliente = ?
         `;
 
-        const [result]: any[] = await db.query(sql, [
-            data.description,
-            data.url,
-            data.logo,
-            data.permisoweb,
-            data.logoType,
-            idCliente,
-        ]);
+        const [result]: [ResultSetHeader] = await db.query(sql, [...values, idCliente]);
 
         return Number(result.affectedRows) > 0;
     }
diff --git a/app/models/storeModel.ts b/app/models/storeModel.ts
index b037005..8c39fc4 100644
--- a/app/models/storeModel.ts
+++ b/app/models/storeModel.ts
@@ -358,12 +358,14 @@ export class StoreModel {
 
         /**
          * Obtiene un cliente específico por su ID desde la base de datos.
-         * Selecciona id_cliente, description, url (con valor por defecto), logo y logoType de la tabla storeClientes.
+         * Selecciona id_cliente, description, url, logo, logoType y permisoweb de la tabla storeClientes.
+         * La usa el editor para cargar el formulario: la URL vacía se devuelve como '' (sin la URL local
+         * por defecto), para que al guardar no se escriba http://localhost:3000 en el cliente.
          * @param clienteId - ID del cliente a buscar
          * @returns Promise<Cliente | null> - Objeto cliente o null si no existe
          */
         public async getClienteById(clienteId: number): Promise<Cliente | null> {
-                const sql = ` SELECT id_cliente,description,IFNULL(url, "http://localhost:3000") AS url,logo,logoType FROM storeClientes WHERE id_cliente = ? LIMIT 1 `;
+                const sql = ` SELECT id_cliente,description,IFNULL(url, '') AS url,logo,logoType,permisoweb FROM storeClientes WHERE id_cliente = ? LIMIT 1 `;
                 const [rows]: [Cliente[]] = await db.query(sql, [clienteId]);
                 return rows[0] ?? null;
         }
diff --git a/app/types/cliente.ts b/app/types/cliente.ts
index 1ade446..a3333da 100644
--- a/app/types/cliente.ts
+++ b/app/types/cliente.ts
@@ -15,6 +15,7 @@ export enum LogoType {
  * @property {string} url - Enlace al sitio web oficial del cliente.
  * @property {string} logo - URL o ruta del archivo de imagen del logotipo.
  * @property {LogoType} logoType - Tipo de formato del logo para su renderizado correcto.
+ * @property {number | null} [permisoweb] - Permiso del cliente para mostrarse en la web (solo lo devuelve la lectura por id).
  */
 export 
 interface Cliente {
@@ -23,4 +24,5 @@ interface Cliente {
   url: string;
   logo: string;
   logoType: LogoType;
+  permisoweb?: number | null;
 }
\ No newline at end of file
diff --git a/docs/clientes/specs/clientes_url_permisoweb_spec.md b/docs/clientes/specs/clientes_url_permisoweb_spec.md
new file mode 100644
index 0000000..e07d957
--- /dev/null
+++ b/docs/clientes/specs/clientes_url_permisoweb_spec.md
@@ -0,0 +1,53 @@
+# Especificación Técnica: URL y permiso web al editar un cliente
+
+**Proyecto:** `api-store.normapro.app` (ApiNormaproSkellExpress)  
+**Módulo:** Clientes (`GET /v1/store/clientes/{id}`, `PUT /v1/editor/store/clientes/{id}`)  
+**Ruta del documento:** `docs/clientes/specs/clientes_url_permisoweb_spec.md`  
+**Reglas de cumplimiento obligatorio:**  
+- `docs/architecture_rules.md` (Arquitectura Controller-Facade-Model)  
+- `docs/best_practices.md` (Código limpio, cero `any` nuevo)  
+- `docs/anti_vibecoding_rules.md` (Test-first, verificación estricta)  
+
+---
+
+## 1. Contexto
+
+Incidencia 1.1 (ST-API-05). El editor carga el formulario de un cliente con `GET /v1/store/clientes/{id}` y lo guarda con `PUT /v1/editor/store/clientes/{id}`. Había dos fallos:
+
+- la lectura devolvía `http://localhost:3000` cuando el cliente no tenía URL, y al guardar esa URL local quedaba escrita en el cliente;
+- la lectura no devolvía `permisoweb` y el `UPDATE` escribía siempre todas las columnas, así que guardar el formulario sin ese campo anulaba el permiso web.
+
+## 2. Reglas
+
+1. `GET /v1/store/clientes/{id}` devuelve `url` como `''` si es nula (sin la URL local por defecto) y devuelve también `permisoweb`.
+2. `PUT /v1/editor/store/clientes/{id}` escribe siempre `description`, `logo` y `logoType`, como hasta ahora.
+3. `url` y `permisoweb` solo se escriben si vienen en el cuerpo. Si no vienen, conservan su valor.
+4. Los nombres de columna del `UPDATE` son literales del modelo; ninguno sale de las claves del cuerpo. Los valores van con `?`.
+5. No cambia el listado aleatorio de clientes (`GET /v1/store/clientes`).
+
+## 3. Capas tocadas
+
+- **Tipos:** `app/types/cliente.ts` (`Cliente.permisoweb`).
+- **Modelo:** `app/models/storeModel.ts` (`getClienteById`) y `app/models/editorStoreModel.ts` (`updateCliente`).
+- **Facade:** sin cambios.
+- **Controlador:** `app/controllers/storeController.ts` (respuesta de `GET /v1/store/clientes/{id}`) y `app/controllers/editorStoreController.ts` (cuerpo real de `PUT /v1/editor/store/clientes/{id}`; el bloque documentaba `nombre` y `email`, que el endpoint no usa).
+- **Rutas:** sin cambios.
+
+## 4. Tests
+
+`tests/integration/clienteRoute.test.ts`:
+- `PUT` sin `url` ni `permisoweb` en el cuerpo no los escribe;
+- `PUT` con `url` y `permisoweb` los escribe;
+- `PUT` sin token responde `401` y no toca la base de datos;
+- `GET /v1/store/clientes/{id}` devuelve `permisoweb` y no pone la URL local por defecto.
+
+## 5. Verificación
+
+- `npx tsc --noEmit` sin errores.
+- `npm test`: 36 tests en verde (32 anteriores + 4 nuevos), sin aserciones relajadas.
+- Swagger: sin avisos YAML nuevos (los 8 avisos que ya existían en `main` siguen igual).
+
+## 6. Orden de despliegue
+
+1. API.
+2. Editor: sin cambios obligatorios. El formulario ya recibe `permisoweb` y la URL vacía.
diff --git a/tests/integration/clienteRoute.test.ts b/tests/integration/clienteRoute.test.ts
new file mode 100644
index 0000000..8171f78
--- /dev/null
+++ b/tests/integration/clienteRoute.test.ts
@@ -0,0 +1,82 @@
+import request from 'supertest';
+import jwt from 'jsonwebtoken';
+import { app } from '../../app/app';
+import { db } from '../../app/lib/db';
+
+const JWT_SECRET = 'secreto-de-pruebas';
+
+describe('Cliente Routes Integration Tests (editor)', () => {
+    let querySpy: jest.SpyInstance;
+    let token: string;
+    const secretoOriginal = process.env.EDITOR_JWT_SECRET;
+
+    beforeAll(() => {
+        process.env.EDITOR_JWT_SECRET = JWT_SECRET;
+        token = jwt.sign({ sub: 1, email: 'editor@example.com', nombre: 'Editor', scope: 'editor_admin' }, JWT_SECRET);
+    });
+
+    afterAll(() => {
+        if (secretoOriginal === undefined) {
+            delete process.env.EDITOR_JWT_SECRET;
+        } else {
+            process.env.EDITOR_JWT_SECRET = secretoOriginal;
+        }
+    });
+
+    beforeEach(() => {
+        jest.restoreAllMocks();
+        querySpy = jest.spyOn(db, 'query').mockResolvedValue([{ affectedRows: 1 }, []]);
+    });
+
+    describe('PUT /v1/editor/store/clientes/:id', () => {
+        test('sin url ni permisoweb en el cuerpo no los escribe', async () => {
+            const response = await request(app)
+                .put('/v1/editor/store/clientes/5')
+                .set('Authorization', `Bearer ${token}`)
+                .send({ description: 'Cliente', logo: 'logo.png', logoType: 'wide' });
+
+            expect(response.status).toBe(200);
+            const [sql, params] = querySpy.mock.calls[0];
+            expect(sql).not.toMatch(/url\s*=/);
+            expect(sql).not.toMatch(/permisoweb\s*=/);
+            expect(params).toEqual(['Cliente', 'logo.png', 'wide', 5]);
+        });
+
+        test('con url y permisoweb en el cuerpo los escribe', async () => {
+            const response = await request(app)
+                .put('/v1/editor/store/clientes/5')
+                .set('Authorization', `Bearer ${token}`)
+                .send({ description: 'Cliente', url: 'https://cliente.example.com', logo: 'logo.png', permisoweb: 1, logoType: 'wide' });
+
+            expect(response.status).toBe(200);
+            const [sql, params] = querySpy.mock.calls[0];
+            expect(sql).toMatch(/url = \?/);
+            expect(sql).toMatch(/permisoweb = \?/);
+            expect(params).toEqual(['Cliente', 'logo.png', 'wide', 'https://cliente.example.com', 1, 5]);
+        });
+
+        test('sin token responde 401 y no toca la base de datos', async () => {
+            const response = await request(app)
+                .put('/v1/editor/store/clientes/5')
+                .send({ description: 'Cliente' });
+
+            expect(response.status).toBe(401);
+            expect(querySpy).not.toHaveBeenCalled();
+        });
+    });
+
+    describe('GET /v1/store/clientes/:id (lectura del editor)', () => {
+        test('devuelve permisoweb y no pone la URL local por defecto', async () => {
+            const cliente = { id_cliente: 5, description: 'Cliente', url: '', logo: 'logo.png', logoType: 'wide', permisoweb: 1 };
+            querySpy.mockResolvedValue([[cliente], []]);
+
+            const response = await request(app).get('/v1/store/clientes/5');
+
+            expect(response.status).toBe(200);
+            expect(response.body).toEqual(cliente);
+            const [sql] = querySpy.mock.calls[0];
+            expect(sql).toContain('permisoweb');
+            expect(sql).not.toContain('localhost');
+        });
+    });
+});
````

</details>

<details><summary><b>api-store.normapro.app</b> · <code>fix/editor-updates-parciales</code> · 8 ficheros</summary>

- 00303e7 fix(editor): los resultados de los UPDATE parciales se tipan con ResultSetHeader en lugar de any
- 9c88fbb docs(editor): especificación de las actualizaciones parciales y contrato en Swagger (consultoría, ámbito y sector por id)
- c72496b test(editor): las lecturas por id y el cuerpo vacío comprueban el SQL y la respuesta completos; casos de registro inexistente y claves ajenas a la lista blanca
- 5803da2 fix(editor): las columnas del UPDATE parcial y la tabla de rowExists salen de listas blancas tipadas y los tipos de ámbito y sector incluyen prefijo y textoweb
- 546ae0a fix(editor): guardar una ficha ya no borra su landing ni el prefijo/texto web de ámbitos y sectores

````diff
diff --git a/app/controllers/editorStoreController.ts b/app/controllers/editorStoreController.ts
index 35d98a8..66d3c51 100644
--- a/app/controllers/editorStoreController.ts
+++ b/app/controllers/editorStoreController.ts
@@ -728,7 +728,7 @@ export class EditorStoreController {
      *      tags:
      *          - Consultoria
      *      summary: Actualiza una consultoría existente
-     *      description: Modifica los datos de una consultoría identificada por su ID en la URL.
+     *      description: Modifica los datos de una consultoría identificada por su ID en la URL. Solo se actualizan los campos presentes en el cuerpo; los que no se envían conservan su valor (guardar la ficha no borra la landing en contenidos).
      *      parameters:
      *          - name: id
      *            in: path
@@ -743,13 +743,27 @@ export class EditorStoreController {
      *              application/json:
      *                  schema:
      *                      type: object
-     *                      required:
-     *                          - description
+     *                      description: Obligatorio description, salvo cuando solo se envía contenidos.
      *                      properties:
      *                          description:
      *                              type: string
      *                              description: Nueva descripción o contenido de la consultoría.
      *                              example: "Descripción actualizada del servicio de consultoría."
+     *                          slug:
+     *                              type: string
+     *                              description: Slug público. Si se envía vacío se genera a partir de description.
+     *                          uriIcon:
+     *                              type: string
+     *                              description: Icono de la consultoría.
+     *                          shortDescription:
+     *                              type: string
+     *                              description: Descripción corta.
+     *                          contenidos:
+     *                              type: array
+     *                              nullable: true
+     *                              description: Bloques de la landing. Si no se envía, no se toca; null la vacía.
+     *                              items:
+     *                                  type: object
      *      responses:
      *          200:
      *              description: La consultoría se ha actualizado correctamente.
diff --git a/app/controllers/storeController.ts b/app/controllers/storeController.ts
index 5458da0..ef47a06 100644
--- a/app/controllers/storeController.ts
+++ b/app/controllers/storeController.ts
@@ -206,6 +206,24 @@ export class StoreController {
      *     responses:
      *       200:
      *         description: Ámbito encontrado correctamente.
+     *         content:
+     *           application/json:
+     *             schema:
+     *               type: object
+     *               properties:
+     *                 id_ambito:
+     *                   type: integer
+     *                 description:
+     *                   type: string
+     *                 slug:
+     *                   type: string
+     *                 textoweb:
+     *                   type: string
+     *                   nullable: true
+     *                 prefijo:
+     *                   type: string
+     *                   nullable: true
+     *                   description: Texto antepuesto al nombre; lo usa el editor para rellenar el formulario.
      *       400:
      *         description: ID de ámbito inválido.
      *       404:
@@ -317,6 +335,29 @@ export class StoreController {
      *     responses:
      *       200:
      *         description: Sector encontrado correctamente.
+     *         content:
+     *           application/json:
+     *             schema:
+     *               type: object
+     *               properties:
+     *                 id_sector:
+     *                   type: integer
+     *                 description:
+     *                   type: string
+     *                 slug:
+     *                   type: string
+     *                 prefijo:
+     *                   type: string
+     *                 textoweb:
+     *                   type: string
+     *                   nullable: true
+     *                   description: Texto del sector para la web; lo usa el editor para rellenar el formulario.
+     *                 descriptionweb:
+     *                   type: string
+     *                 titleweb:
+     *                   type: string
+     *                 backgroundImage:
+     *                   type: string
      *       400:
      *         description: ID de sector inválido.
      *       404:
diff --git a/app/models/editorStoreModel.ts b/app/models/editorStoreModel.ts
index fdea840..66afa54 100644
--- a/app/models/editorStoreModel.ts
+++ b/app/models/editorStoreModel.ts
@@ -1,3 +1,4 @@
+import { ResultSetHeader } from 'mysql2';
 import { db } from '../lib/db';
 
 export interface ActualidadPayload {
@@ -172,6 +173,15 @@ export interface FaqPayload {
     answer?: string | null;
 }
 
+/** Tablas con UPDATE parcial y su columna id: lista blanca para rowExists. */
+const COLUMNA_ID_POR_TABLA = {
+    storeConsultoria: 'id_consultoria',
+    storeHistoriasClientes: 'id',
+    storeAmbitos: 'id_ambito',
+    storeSectores: 'id_sector',
+} as const;
+
+type TablaConId = keyof typeof COLUMNA_ID_POR_TABLA;
 
 export class EditorStoreModel {
     private toSlug(value: string, fallback: string = 'actualidad'): string {
@@ -284,6 +294,47 @@ export class EditorStoreModel {
         return JSON.stringify(value);
     }
 
+    /**
+     * Construye el SET de un UPDATE solo con las columnas que vienen en el cuerpo.
+     * Una columna ausente (o undefined) no se toca, para que guardar un formulario
+     * no borre lo que ese formulario no envía (p. ej. la landing de una ficha).
+     * @param payload - Cuerpo recibido.
+     * @param data - Valores ya normalizados, indexados por columna.
+     * @param columns - Lista blanca fija de columnas actualizables, escrita en el modelo (mismo nombre en el
+     * cuerpo y en la tabla). Los nombres que acaban en el SQL salen solo de esta lista, nunca de las claves del cuerpo,
+     * y el tipo obliga a que cada columna exista en los valores normalizados.
+     */
+    private buildPartialSet<K extends string>(
+        payload: unknown,
+        data: Record<K, unknown>,
+        columns: readonly K[]
+    ): { setClause: string; params: unknown[] } {
+        const body = (payload ?? {}) as Record<string, unknown>;
+        const present = columns.filter(
+            (column) => Object.prototype.hasOwnProperty.call(body, column) && body[column] !== undefined
+        );
+
+        return {
+            setClause: present.map((column) => `${column} = ?`).join(', '),
+            params: present.map((column) => data[column]),
+        };
+    }
+
+    /**
+     * Indica si existe el registro (para un UPDATE sin columnas que cambiar).
+     * La tabla solo puede ser una de COLUMNA_ID_POR_TABLA y de ahí sale su columna id:
+     * ningún nombre del SQL viene de la petición.
+     */
+    private async rowExists(table: TablaConId, id: number): Promise<boolean> {
+        const idColumn = COLUMNA_ID_POR_TABLA[table];
+        const [rows]: [unknown[]] = await db.query(
+            `SELECT ${idColumn} FROM ${table} WHERE ${idColumn} = ? LIMIT 1`,
+            [id]
+        );
+
+        return rows.length > 0;
+    }
+
     private normalizePayload(payload: ActualidadPayload) {
         const normalizedTitle = this.emptyToNull(payload.title) ?? '';
         const normalizedSlug = this.emptyToNull(payload.slug) ?? this.toSlug(normalizedTitle, 'actualidad');
@@ -1040,23 +1091,22 @@ export class EditorStoreModel {
         }
 
         const data = this.normalizeAplicacionPayload(payload);
-        const sql = `
+        const { setClause, params } = this.buildPartialSet(payload, data, [
+            'description', 'slug', 'uriIcon', 'shortDescription', 'contenidos',
+        ]);
+
+        if (setClause) {
+            const sql = `
             UPDATE storeAplicaciones
-            SET description = ?, slug = ?, uriIcon = ?, shortDescription = ?, contenidos = ?
+            SET ${setClause}
             WHERE id_app = ?
         `;
 
-        const [result]: any[] = await db.query(sql, [
-            data.description,
-            data.slug,
-            data.uriIcon,
-            data.shortDescription,
-            data.contenidos,
-            idAplicacion,
-        ]);
+            const [result]: [ResultSetHeader] = await db.query(sql, [...params, idAplicacion]);
 
-        if (Number(result.affectedRows) > 0) {
-            return true;
+            if (Number(result.affectedRows) > 0) {
+                return true;
+            }
         }
 
         const [rows]: any[] = await db.query(
@@ -1124,20 +1174,21 @@ export class EditorStoreModel {
         }
 
         const data = this.normalizeConsultoriaPayload(payload);
+        const { setClause, params } = this.buildPartialSet(payload, data, [
+            'description', 'slug', 'uriIcon', 'shortDescription', 'contenidos',
+        ]);
+
+        if (!setClause) {
+            return this.rowExists('storeConsultoria', idConsultoria);
+        }
+
         const sql = `
             UPDATE storeConsultoria
-            SET description = ?, slug = ?, uriIcon = ?, shortDescription = ?, contenidos = ?
+            SET ${setClause}
             WHERE id_consultoria = ?
         `;
 
-        const [result]: any[] = await db.query(sql, [
-            data.description,
-            data.slug,
-            data.uriIcon,
-            data.shortDescription,
-            data.contenidos,
-            idConsultoria,
-        ]);
+        const [result]: [ResultSetHeader] = await db.query(sql, [...params, idConsultoria]);
 
         return Number(result.affectedRows) > 0;
     }
@@ -1201,21 +1252,21 @@ export class EditorStoreModel {
         }
 
         const data = this.normalizeHistoriaPayload(payload);
+        const { setClause, params } = this.buildPartialSet(payload, data, [
+            'id_cliente', 'nombre', 'slug', 'descripcion', 'imagen', 'componentes',
+        ]);
+
+        if (!setClause) {
+            return this.rowExists('storeHistoriasClientes', idHistoria);
+        }
+
         const sql = `
             UPDATE storeHistoriasClientes
-            SET id_cliente = ?, nombre = ?, slug = ?, descripcion = ?, imagen = ?, componentes = ?
+            SET ${setClause}
             WHERE id = ?
         `;
 
-        const [result]: any[] = await db.query(sql, [
-            data.id_cliente,
-            data.nombre,
-            data.slug,
-            data.descripcion,
-            data.imagen,
-            data.componentes,
-            idHistoria,
-        ]);
+        const [result]: [ResultSetHeader] = await db.query(sql, [...params, idHistoria]);
 
         return Number(result.affectedRows) > 0;
     }
@@ -1393,19 +1444,21 @@ export class EditorStoreModel {
 
     public async updateAmbito(idAmbito: number, payload: StoreAmbitoPayload): Promise<boolean> {
         const data = this.normalizeAmbitoPayload(payload);
+        const { setClause, params } = this.buildPartialSet(payload, data, [
+            'description', 'textoweb', 'prefijo', 'slug',
+        ]);
+
+        if (!setClause) {
+            return this.rowExists('storeAmbitos', idAmbito);
+        }
+
         const sql = `
             UPDATE storeAmbitos
-            SET description = ?, textoweb = ?, prefijo = ?, slug = ?
+            SET ${setClause}
             WHERE id_ambito = ?
         `;
 
-        const [result]: any[] = await db.query(sql, [
-            data.description,
-            data.textoweb,
-            data.prefijo,
-            data.slug,
-            idAmbito,
-        ]);
+        const [result]: [ResultSetHeader] = await db.query(sql, [...params, idAmbito]);
 
         return Number(result.affectedRows) > 0;
     }
@@ -1438,22 +1491,21 @@ export class EditorStoreModel {
 
     public async updateSector(idSector: number, payload: StoreSectorPayload): Promise<boolean> {
         const data = this.normalizeSectorPayload(payload);
+        const { setClause, params } = this.buildPartialSet(payload, data, [
+            'description', 'textoweb', 'prefijo', 'slug', 'descriptionweb', 'titleweb', 'backgroundImage',
+        ]);
+
+        if (!setClause) {
+            return this.rowExists('storeSectores', idSector);
+        }
+
         const sql = `
             UPDATE storeSectores
-            SET description = ?, textoweb = ?, prefijo = ?, slug = ?, descriptionweb = ?, titleweb = ?, backgroundImage = ?
+            SET ${setClause}
             WHERE id_sector = ?
         `;
 
-        const [result]: any[] = await db.query(sql, [
-            data.description,
-            data.textoweb,
-            data.prefijo,
-            data.slug,
-            data.descriptionweb,
-            data.titleweb,
-            data.backgroundImage,
-            idSector,
-        ]);
+        const [result]: [ResultSetHeader] = await db.query(sql, [...params, idSector]);
 
         return Number(result.affectedRows) > 0;
     }
diff --git a/app/models/storeModel.ts b/app/models/storeModel.ts
index b037005..d1f9470 100644
--- a/app/models/storeModel.ts
+++ b/app/models/storeModel.ts
@@ -223,12 +223,12 @@ export class StoreModel {
 
     /**
      * Obtiene un ámbito específico por su ID desde la base de datos.
-     * Selecciona id_ambito, description, slug y textoweb de la tabla storeAmbitos donde id_ambito = ambitoId.
+     * Selecciona id_ambito, description, slug, textoweb y prefijo de la tabla storeAmbitos donde id_ambito = ambitoId.
      * @param ambitoId - ID del ámbito a buscar
      * @returns Promise<ambito | null> - Objeto ambito o null si no existe
      */
     public async getAmbitoById(ambitoId: number): Promise<ambito | null> {
-        const sql = `select id_ambito,description,slug,textoweb from storeAmbitos where id_ambito=?`;
+        const sql = `select id_ambito,description,slug,textoweb,prefijo from storeAmbitos where id_ambito=?`;
         const [rows]: [ambito[]] = await db.query(sql, [ambitoId]);
         return rows[0] ?? null;
     }
@@ -279,12 +279,12 @@ export class StoreModel {
 
     /**
      * Obtiene un sector específico por su ID desde la base de datos.
-     * Incluye campos adicionales como prefijo, descriptionweb, titleweb y backgroundImage.
+     * Incluye campos adicionales como prefijo, textoweb, descriptionweb, titleweb y backgroundImage.
      * @param sectorId - ID del sector a buscar
      * @returns Promise<sector | null> - Objeto sector o null si no existe
      */
     public async getSectorById(sectorId: number): Promise<sector | null> {
-        const sql = `select id_sector,description,slug,prefijo,descriptionweb,titleweb,backgroundImage from storeSectores where id_sector=?`;
+        const sql = `select id_sector,description,slug,prefijo,textoweb,descriptionweb,titleweb,backgroundImage from storeSectores where id_sector=?`;
         const [rows]: [sector[]] = await db.query(sql, [sectorId]);
         return rows[0] ?? null;
     }
diff --git a/app/types/ambito.ts b/app/types/ambito.ts
index 5ee1bfc..c1c819b 100644
--- a/app/types/ambito.ts
+++ b/app/types/ambito.ts
@@ -5,6 +5,7 @@
  * @property {string} description - Nombre o descripción detallada del ámbito.
  * @property {string} slug - Texto amigable para la formación de URLs.
  * @property {string | null} [textoweb] - Texto descriptivo del ámbito para la web, editado desde el CMS.
+ * @property {string | null} [prefijo] - Texto breve antepuesto al nombre del ámbito (solo lo devuelve la lectura por id).
  * @property {number} [total_soluciones] - Cantidad opcional de soluciones asociadas a este ámbito.
  */
 export interface ambito{
@@ -12,5 +13,6 @@ export interface ambito{
     description: string,
     slug: string,
     textoweb?: string | null,
+    prefijo?: string | null,
     total_soluciones?: number
 }
\ No newline at end of file
diff --git a/app/types/sector.ts b/app/types/sector.ts
index efc7337..8a0bacb 100644
--- a/app/types/sector.ts
+++ b/app/types/sector.ts
@@ -8,6 +8,7 @@
  * @property {string} [titleweb] - Título optimizado para mostrar en la pestaña del navegador o encabezados SEO.
  * @property {string} [descriptionweb] - Meta-descripción o resumen extendido para la página del sector.
  * @property {string} [prefijo] - Texto breve antepuesto al nombre (ej: "Sector", "Área de").
+ * @property {string | null} [textoweb] - Texto descriptivo del sector para la web (solo lo devuelve la lectura por id).
  */
 export interface sector {
     id_sector: number;
@@ -17,6 +18,7 @@ export interface sector {
     titleweb?: string;
     descriptionweb?: string;
     prefijo?: string;
+    textoweb?: string | null;
   
   }
   
\ No newline at end of file
diff --git a/docs/editor/specs/editor_updates_parciales_spec.md b/docs/editor/specs/editor_updates_parciales_spec.md
new file mode 100644
index 0000000..663366c
--- /dev/null
+++ b/docs/editor/specs/editor_updates_parciales_spec.md
@@ -0,0 +1,59 @@
+# Especificación Técnica: Actualizaciones parciales en el editor
+
+**Proyecto:** `api-store.normapro.app` (ApiNormaproSkellExpress)  
+**Módulo:** Editor (`PUT /v1/editor/store/aplicaciones/{id}`, `consultoria/{id}`, `historias/{id}`, `ambitos/{id}`, `sectores/{id}`) y lecturas por id (`GET /v1/store/ambitos/{id}`, `GET /v1/store/sectores/{id}`)  
+**Ruta del documento:** `docs/editor/specs/editor_updates_parciales_spec.md`  
+**Reglas de cumplimiento obligatorio:**  
+- `docs/architecture_rules.md` (Arquitectura Controller-Facade-Model)  
+- `docs/best_practices.md` (Código limpio, cero `any` nuevo)  
+- `docs/anti_vibecoding_rules.md` (Test-first, verificación estricta)  
+
+---
+
+## 1. Contexto
+
+Los `UPDATE` del editor escribían siempre todas las columnas de la tabla. Cada formulario del editor envía solo sus campos, así que lo que no enviaba se sobrescribía con `''` o `null`:
+
+- guardar la ficha de una aplicación o una consultoría borraba su landing (`contenidos`);
+- guardar una historia de cliente borraba sus `componentes`;
+- guardar un ámbito borraba su `prefijo` y guardar un sector borraba su `textoweb`, porque además las lecturas por id no devolvían esos campos y el formulario no podía reenviarlos.
+
+## 2. Reglas
+
+1. En `updateAplicacion`, `updateConsultoria`, `updateHistoria`, `updateAmbito` y `updateSector` solo se escriben las columnas que vienen en el cuerpo. Una columna ausente (o `undefined`) conserva su valor.
+2. Las columnas que sí vienen mantienen la normalización actual (`''` en textos vacíos o `null`, JSON serializado en `contenidos`/`componentes`). Un `null` explícito en `contenidos` sigue vaciando la landing.
+3. Los nombres de columna del `SET` salen de una lista blanca fija escrita en el modelo en cada método (`buildPartialSet`), nunca de las claves del cuerpo. El tipo obliga a que cada columna de la lista exista en los valores normalizados. Una clave del cuerpo que no está en la lista se ignora.
+4. Si el cuerpo no trae ninguna columna actualizable no se lanza `UPDATE`: se comprueba que el registro existe (`rowExists`) y se responde `200` si existe y `404` si no. La tabla y su columna id salen de la lista blanca `COLUMNA_ID_POR_TABLA`.
+5. `updateAplicacion` conserva el caso existente de «solo contenidos».
+6. `GET /v1/store/ambitos/{id}` devuelve también `prefijo` y `GET /v1/store/sectores/{id}` devuelve también `textoweb`, para que el editor rellene el formulario con el valor guardado.
+7. El `slug` solo se reescribe si viene en el cuerpo (antes se regeneraba a partir del nombre en cada guardado si no se enviaba).
+
+## 3. Capas tocadas
+
+- **Tipos:** `app/types/ambito.ts` (`prefijo`) y `app/types/sector.ts` (`textoweb`).
+- **Modelo:** `app/models/editorStoreModel.ts` (`buildPartialSet`, `rowExists`, `COLUMNA_ID_POR_TABLA` y los cinco `update*`); `app/models/storeModel.ts` (`getAmbitoById`, `getSectorById`).
+- **Facade:** sin cambios.
+- **Controlador:** `app/controllers/editorStoreController.ts` (bloque `@openapi` de `PUT /v1/editor/store/consultoria/{id}`) y `app/controllers/storeController.ts` (respuesta de `GET /v1/store/ambitos/{id}` y `GET /v1/store/sectores/{id}`).
+- **Rutas:** sin cambios.
+
+## 4. Tests
+
+`tests/unit/editorStoreModelUpdates.test.ts`:
+- guardar la ficha de una aplicación, una consultoría o una historia no toca `contenidos`/`componentes`;
+- `contenidos: null` explícito sí vacía la landing; guardar solo la landing actualiza solo `contenidos`;
+- un ámbito sin `prefijo` y un sector sin `textoweb` en el cuerpo no los pisan;
+- las columnas que vienen mantienen la normalización (`''`);
+- un cuerpo sin columnas no lanza `UPDATE` y devuelve `true` si el registro existe y `false` si no;
+- una clave del cuerpo que no es columna actualizable no llega al SQL;
+- `getAmbitoById` devuelve `prefijo` y `getSectorById` devuelve `textoweb`.
+
+## 5. Verificación
+
+- `npx tsc --noEmit` sin errores.
+- `npm test`: 45 tests en verde (32 anteriores + 13 nuevos), sin aserciones relajadas.
+- Swagger: sin avisos YAML nuevos (los 8 avisos que ya existían en `main` siguen igual).
+
+## 6. Orden de despliegue
+
+1. API.
+2. Editor: sin cambios obligatorios. Los formularios de ámbito y sector ya pueden mostrar `prefijo` y `textoweb` guardados.
diff --git a/tests/unit/editorStoreModelUpdates.test.ts b/tests/unit/editorStoreModelUpdates.test.ts
new file mode 100644
index 0000000..4916c52
--- /dev/null
+++ b/tests/unit/editorStoreModelUpdates.test.ts
@@ -0,0 +1,167 @@
+import { db } from '../../app/lib/db';
+import { EditorStoreModel, StoreAmbitoPayload } from '../../app/models/editorStoreModel';
+import { StoreModel } from '../../app/models/storeModel';
+
+/** Normaliza espacios y saltos de línea del SQL para poder compararlo entero. */
+const setDe = (sql: string): string => sql.replace(/\s+/g, ' ').trim();
+
+describe('Updates del editor: solo se tocan las columnas que vienen en el cuerpo', () => {
+    let querySpy: jest.SpyInstance;
+    const model = new EditorStoreModel();
+
+    beforeEach(() => {
+        jest.restoreAllMocks();
+        querySpy = jest.spyOn(db, 'query').mockResolvedValue([{ affectedRows: 1 }, []]);
+    });
+
+    test('guardar la ficha de una aplicación no borra su landing (contenidos)', async () => {
+        await model.updateAplicacion(7, { description: 'App', slug: 'app', uriIcon: 'i.png', shortDescription: 'corta' });
+
+        const [sql, params] = querySpy.mock.calls[0];
+        expect(setDe(sql)).toBe('UPDATE storeAplicaciones SET description = ?, slug = ?, uriIcon = ?, shortDescription = ? WHERE id_app = ?');
+        expect(sql).not.toContain('contenidos');
+        expect(params).toEqual(['App', 'app', 'i.png', 'corta', 7]);
+    });
+
+    test('guardar la ficha de una consultoría no borra su landing (contenidos)', async () => {
+        await model.updateConsultoria(3, { description: 'Consultoría', slug: 'consultoria-x', uriIcon: '', shortDescription: '' });
+
+        const [sql, params] = querySpy.mock.calls[0];
+        expect(sql).not.toContain('contenidos');
+        expect(setDe(sql)).toBe('UPDATE storeConsultoria SET description = ?, slug = ?, uriIcon = ?, shortDescription = ? WHERE id_consultoria = ?');
+        expect(params).toEqual(['Consultoría', 'consultoria-x', '', '', 3]);
+    });
+
+    test('guardar la ficha de una historia no borra sus componentes', async () => {
+        await model.updateHistoria(5, { id_cliente: 2, nombre: 'Historia', slug: 'historia', descripcion: 'd', imagen: 'h.png' });
+
+        const [sql, params] = querySpy.mock.calls[0];
+        expect(sql).not.toContain('componentes');
+        expect(setDe(sql)).toBe('UPDATE storeHistoriasClientes SET id_cliente = ?, nombre = ?, slug = ?, descripcion = ?, imagen = ? WHERE id = ?');
+        expect(params).toEqual([2, 'Historia', 'historia', 'd', 'h.png', 5]);
+    });
+
+    test('la landing sigue pudiendo vaciarse si se envía null explícito junto a la ficha', async () => {
+        await model.updateAplicacion(7, { description: 'App', contenidos: null });
+
+        const [sql, params] = querySpy.mock.calls[0];
+        expect(setDe(sql)).toBe('UPDATE storeAplicaciones SET description = ?, contenidos = ? WHERE id_app = ?');
+        expect(params).toEqual(['App', null, 7]);
+    });
+
+    test('guardar solo la landing sigue actualizando solo contenidos', async () => {
+        await model.updateAplicacion(7, { contenidos: [{ type: 'hero' }] });
+
+        const [sql, params] = querySpy.mock.calls[0];
+        expect(setDe(sql)).toBe('UPDATE storeAplicaciones SET contenidos = ? WHERE id_app = ?');
+        expect(params).toEqual([JSON.stringify([{ type: 'hero' }]), 7]);
+    });
+
+    test('un ámbito sin prefijo en el cuerpo no lo pisa', async () => {
+        await model.updateAmbito(4, { description: 'Calidad', textoweb: 'texto', slug: 'calidad' });
+
+        const [sql, params] = querySpy.mock.calls[0];
+        expect(sql).not.toContain('prefijo');
+        expect(setDe(sql)).toBe('UPDATE storeAmbitos SET description = ?, textoweb = ?, slug = ? WHERE id_ambito = ?');
+        expect(params).toEqual(['Calidad', 'texto', 'calidad', 4]);
+    });
+
+    test('un sector sin textoweb en el cuerpo no lo pisa', async () => {
+        await model.updateSector(9, {
+            description: 'Salud',
+            prefijo: 'de la',
+            slug: 'salud',
+            descriptionweb: 'dw',
+            titleweb: 'tw',
+            backgroundImage: 'bg.png',
+        });
+
+        const [sql, params] = querySpy.mock.calls[0];
+        expect(sql).not.toContain('textoweb');
+        expect(setDe(sql)).toBe(
+            'UPDATE storeSectores SET description = ?, prefijo = ?, slug = ?, descriptionweb = ?, titleweb = ?, backgroundImage = ? WHERE id_sector = ?'
+        );
+        expect(params).toEqual(['Salud', 'de la', 'salud', 'dw', 'tw', 'bg.png', 9]);
+    });
+
+    test('las columnas que sí vienen mantienen la normalización actual ("" en textos)', async () => {
+        await model.updateSector(9, { prefijo: null, textoweb: '   ' });
+
+        const [sql, params] = querySpy.mock.calls[0];
+        expect(setDe(sql)).toBe('UPDATE storeSectores SET textoweb = ?, prefijo = ? WHERE id_sector = ?');
+        expect(params).toEqual(['', '', 9]);
+    });
+
+    test('un cuerpo sin columnas no lanza UPDATE: solo comprueba que el registro existe', async () => {
+        querySpy.mockResolvedValue([[{ id_ambito: 4 }], []]);
+
+        const updated = await model.updateAmbito(4, {});
+
+        expect(updated).toBe(true);
+        expect(querySpy).toHaveBeenCalledTimes(1);
+        expect(setDe(querySpy.mock.calls[0][0])).toBe('SELECT id_ambito FROM storeAmbitos WHERE id_ambito = ? LIMIT 1');
+        expect(querySpy.mock.calls[0][1]).toEqual([4]);
+    });
+
+    test('un cuerpo sin columnas sobre un registro inexistente devuelve false', async () => {
+        querySpy.mockResolvedValue([[], []]);
+
+        const updated = await model.updateSector(99, {});
+
+        expect(updated).toBe(false);
+        expect(querySpy).toHaveBeenCalledTimes(1);
+        expect(setDe(querySpy.mock.calls[0][0])).toBe('SELECT id_sector FROM storeSectores WHERE id_sector = ? LIMIT 1');
+        expect(querySpy.mock.calls[0][1]).toEqual([99]);
+    });
+
+    test('las claves del cuerpo que no son columnas actualizables no llegan al SQL', async () => {
+        await model.updateAmbito(4, { description: 'Calidad', 'id_ambito = 1; --': 'x' } as StoreAmbitoPayload);
+
+        const [sql, params] = querySpy.mock.calls[0];
+        expect(setDe(sql)).toBe('UPDATE storeAmbitos SET description = ? WHERE id_ambito = ?');
+        expect(params).toEqual(['Calidad', 4]);
+    });
+});
+
+describe('Lecturas por id que usa el editor para rellenar el formulario', () => {
+    let querySpy: jest.SpyInstance;
+    const storeModel = new StoreModel();
+
+    beforeEach(() => {
+        jest.restoreAllMocks();
+        querySpy = jest.spyOn(db, 'query');
+    });
+
+    test('getAmbitoById devuelve prefijo', async () => {
+        const fila = { id_ambito: 4, description: 'Calidad', slug: 'calidad', textoweb: 'texto', prefijo: 'de la' };
+        querySpy.mockResolvedValue([[fila], []]);
+
+        const ambito = await storeModel.getAmbitoById(4);
+
+        expect(ambito).toEqual(fila);
+        expect(setDe(querySpy.mock.calls[0][0])).toBe('select id_ambito,description,slug,textoweb,prefijo from storeAmbitos where id_ambito=?');
+        expect(querySpy.mock.calls[0][1]).toEqual([4]);
+    });
+
+    test('getSectorById devuelve textoweb', async () => {
+        const fila = {
+            id_sector: 9,
+            description: 'Salud',
+            slug: 'salud',
+            prefijo: 'de la',
+            textoweb: 'texto',
+            descriptionweb: 'dw',
+            titleweb: 'tw',
+            backgroundImage: 'bg.png',
+        };
+        querySpy.mockResolvedValue([[fila], []]);
+
+        const sector = await storeModel.getSectorById(9);
+
+        expect(sector).toEqual(fila);
+        expect(setDe(querySpy.mock.calls[0][0])).toBe(
+            'select id_sector,description,slug,prefijo,textoweb,descriptionweb,titleweb,backgroundImage from storeSectores where id_sector=?'
+        );
+        expect(querySpy.mock.calls[0][1]).toEqual([9]);
+    });
+});
````

</details>

<details><summary><b>api-store.normapro.app</b> · <code>fix/api-errores-y-login</code> · 10 ficheros</summary>

- 13d1965 test(editor): el token de los tests de errores del editor lleva scope editor_admin, igual que el que firma el login
- e171b11 docs(errores): especificación de los códigos de error, el login del editor y su límite de intentos
- 6486b30 test(editor-auth): login correcto y contraseña incorrecta, cuerpos y Retry-After exactos y el límite se reinicia en cada test
- b309975 fix(editor-auth): el login pasa por EditorAuthFacade en lugar de llamar al modelo desde el controlador y Swagger documenta la cabecera y el cuerpo del 429
- d3e9ce7 fix(api): sendControllerError recibe el error como unknown en lugar de any
- b6d7304 fix(editor): los errores de las rutas del editor ya no devuelven el detalle de mysql
- d4045e1 fix(editor-auth): el login del editor limita los intentos a 10 cada 15 minutos por IP
- 17775a4 fix(editor-auth): si falla la base de datos el login responde 500 en lugar de quedarse colgado
- ff0104a fix(api): los errores de la web pública responden con su código HTTP correcto

````diff
diff --git a/app/controllers/editorAuthController.ts b/app/controllers/editorAuthController.ts
index 191f226..670e930 100644
--- a/app/controllers/editorAuthController.ts
+++ b/app/controllers/editorAuthController.ts
@@ -1,9 +1,8 @@
 import { Request, Response } from 'express';
-import bcrypt from 'bcryptjs';
 import jwt, { SignOptions } from 'jsonwebtoken';
 import { Config } from '../types/config';
 import { getConfig } from '../lib/config';
-import { EditorAuthModel } from '../models/editorAuthModel';
+import { EditorAuthFacade } from '../facades/editorAuthFacade';
 import { EditorLoginResponse } from '../types/editorAuth';
 
 export class EditorAuthController {
@@ -33,8 +32,26 @@ export class EditorAuthController {
      *         description: Email o password faltante.
      *       401:
      *         description: Credenciales inválidas.
+     *       429:
+     *         description: Demasiados intentos desde la misma IP (10 cada 15 minutos, cuenten o no como login correcto). La IP queda bloqueada 15 minutos.
+     *         headers:
+     *           Retry-After:
+     *             description: Segundos que faltan para poder volver a intentarlo.
+     *             schema:
+     *               type: integer
+     *         content:
+     *           application/json:
+     *             schema:
+     *               type: object
+     *               properties:
+     *                 message:
+     *                   type: string
+     *                   example: Demasiados intentos de inicio de sesión. Inténtalo de nuevo en 15 minutos.
+     *                 retry_after_seconds:
+     *                   type: integer
+     *                   example: 900
      *       500:
-     *         description: Error interno o JWT secret no configurado.
+     *         description: Error interno o JWT secret no configurado. Un fallo de la base de datos responde con el mensaje genérico «error interno», sin el detalle.
      */
     public login = async (req: Request, res: Response) => {
         const email = String(req.body?.email ?? '').trim().toLowerCase();
@@ -45,51 +62,47 @@ export class EditorAuthController {
             return;
         }
 
-        const editorAuthModel = new EditorAuthModel();
-        const user = await editorAuthModel.getUserByEmail(email);
+        try {
+            const editorAuthFacade = new EditorAuthFacade();
+            const user = await editorAuthFacade.validateCredentials(email, password);
 
-        if (!user) {
-            res.status(401).json({ message: 'credenciales invalidas' });
-            return;
-        }
-
-        const isPasswordValid = await bcrypt.compare(password, user.password_hash);
-        if (!isPasswordValid) {
-            res.status(401).json({ message: 'credenciales invalidas' });
-            return;
-        }
+            if (!user) {
+                res.status(401).json({ message: 'credenciales invalidas' });
+                return;
+            }
 
-        const config: Config = getConfig();
-        const jwtSecret = config.editor_jwt_secret;
-        const expiresIn = config.editor_jwt_expires_in || '8h';
+            const config: Config = getConfig();
+            const jwtSecret = config.editor_jwt_secret;
+            const expiresIn = config.editor_jwt_expires_in || '8h';
 
-        if (!jwtSecret) {
-            res.status(500).json({ message: 'jwt secret no configurado' });
-            return;
-        }
+            if (!jwtSecret) {
+                res.status(500).json({ message: 'jwt secret no configurado' });
+                return;
+            }
 
-        const signOptions: SignOptions = { expiresIn: expiresIn as SignOptions['expiresIn'] };
+            const signOptions: SignOptions = { expiresIn: expiresIn as SignOptions['expiresIn'] };
 
-        const token = jwt.sign(
-            {
-                sub: user.id,
-                email: user.email,
-                nombre: user.nombre,
-                scope: 'editor_admin',
-            },
-            jwtSecret,
-            signOptions,
-        );
+            const token = jwt.sign(
+                {
+                    sub: user.id,
+                    email: user.email,
+                    nombre: user.nombre,
+                    scope: 'editor_admin',
+                },
+                jwtSecret,
+                signOptions,
+            );
 
-        const response: EditorLoginResponse = {
-            token,
-            user: {
-                id: user.id,
-                nombre: user.nombre,
-                email: user.email,
-            },
-        };
+            const response: EditorLoginResponse = {
+                token,
+                user,
+            };
 
-        res.status(200).json(response);
+            res.status(200).json(response);
+        } catch (e) {
+            // Sin try/catch un fallo de BD dejaba la petición colgada (promesa rechazada sin manejar).
+            console.error(e);
+            res.status(500).json({ message: 'error interno' });
+        }
     };
 }
diff --git a/app/controllers/editorStoreController.ts b/app/controllers/editorStoreController.ts
index 35d98a8..df189d9 100644
--- a/app/controllers/editorStoreController.ts
+++ b/app/controllers/editorStoreController.ts
@@ -1,5 +1,6 @@
 import { Request, Response } from 'express';
 import { EditorStoreFacade } from '../facades/editorStoreFacade';
+import { sendControllerError } from '../lib/httpError';
 
 export class EditorStoreController {
     /**
@@ -45,7 +46,7 @@ export class EditorStoreController {
                 res.status(201).json({ id_noticia: id });
             })
             .catch((e) => {
-                res.status(e.status || 500).json({ error: e });
+                sendControllerError(res, e);
             });
     };
     /**
@@ -115,7 +116,7 @@ export class EditorStoreController {
                 res.status(200).json({ updated: true });
             })
             .catch((e) => {
-                res.status(e.status || 500).json({ error: e });
+                sendControllerError(res, e);
             });
     };
     /**
@@ -163,7 +164,7 @@ export class EditorStoreController {
                 res.status(200).json({ deleted: true });
             })
             .catch((e) => {
-                res.status(e.status || 500).json({ error: e });
+                sendControllerError(res, e);
             });
     };
     /**
@@ -217,7 +218,7 @@ export class EditorStoreController {
                 res.status(201).json({ id_evento: id });
             })
             .catch((e) => {
-                res.status(e.status || 500).json({ error: e });
+                sendControllerError(res, e);
             });
     };
     /**
@@ -287,7 +288,7 @@ export class EditorStoreController {
                 res.status(200).json({ updated: true });
             })
             .catch((e) => {
-                res.status(e.status || 500).json({ error: e });
+                sendControllerError(res, e);
             });
     };
     /**
@@ -335,7 +336,7 @@ export class EditorStoreController {
                 res.status(200).json({ deleted: true });
             })
             .catch((e) => {
-                res.status(e.status || 500).json({ error: e });
+                sendControllerError(res, e);
             });
     };
     /**
@@ -385,7 +386,7 @@ export class EditorStoreController {
                 res.status(201).json({ id_informe: id });
             })
             .catch((e) => {
-                res.status(e.status || 500).json({ error: e });
+                sendControllerError(res, e);
             });
     };
     /**
@@ -455,7 +456,7 @@ export class EditorStoreController {
                 res.status(200).json({ updated: true });
             })
             .catch((e) => {
-                res.status(e.status || 500).json({ error: e });
+                sendControllerError(res, e);
             });
     };
     /**
@@ -503,7 +504,7 @@ export class EditorStoreController {
                 res.status(200).json({ deleted: true });
             })
             .catch((e) => {
-                res.status(e.status || 500).json({ error: e });
+                sendControllerError(res, e);
             });
     };
     /**
@@ -553,7 +554,7 @@ export class EditorStoreController {
                 res.status(201).json({ id_app: id });
             })
             .catch((e) => {
-                res.status(e.status || 500).json({ error: e });
+                sendControllerError(res, e);
             });
     };
     /**
@@ -672,7 +673,7 @@ export class EditorStoreController {
                 res.status(200).json({ deleted: true });
             })
             .catch((e) => {
-                res.status(e.status || 500).json({ error: e });
+                sendControllerError(res, e);
             });
     };
     /**
@@ -718,7 +719,7 @@ export class EditorStoreController {
                 res.status(201).json({ id_consultoria: id });
             })
             .catch((e) => {
-                res.status(e.status || 500).json({ error: e });
+                sendControllerError(res, e);
             });
     };
     /**
@@ -834,7 +835,7 @@ export class EditorStoreController {
                 res.status(200).json({ deleted: true });
             })
             .catch((e) => {
-                res.status(e.status || 500).json({ error: e });
+                sendControllerError(res, e);
             });
     };
     /**
@@ -884,7 +885,7 @@ export class EditorStoreController {
                 res.status(201).json({ id_historia: id });
             })
             .catch((e) => {
-                res.status(e.status || 500).json({ error: e });
+                sendControllerError(res, e);
             });
     };
     /**
@@ -1003,7 +1004,7 @@ export class EditorStoreController {
                 res.status(200).json({ deleted: true });
             })
             .catch((e) => {
-                res.status(e.status || 500).json({ error: e });
+                sendControllerError(res, e);
             });
     };
     /**
@@ -1049,7 +1050,7 @@ export class EditorStoreController {
                 res.status(201).json({ id_pack: id });
             })
             .catch((e) => {
-                res.status(e.status || 500).json({ error: e });
+                sendControllerError(res, e);
             });
     };
     /**
@@ -1116,7 +1117,7 @@ export class EditorStoreController {
                 res.status(200).json({ updated: true });
             })
             .catch((e) => {
-                res.status(e.status || 500).json({ error: e });
+                sendControllerError(res, e);
             });
     };
     /**
@@ -1164,7 +1165,7 @@ export class EditorStoreController {
                 res.status(200).json({ deleted: true });
             })
             .catch((e) => {
-                res.status(e.status || 500).json({ error: e });
+                sendControllerError(res, e);
             });
     };
 
@@ -1485,7 +1486,7 @@ export class EditorStoreController {
                 res.status(201).json(response);
             })
             .catch((e) => {
-                res.status(e.status || 500).json({ error: e });
+                sendControllerError(res, e);
             });
     };
     /**
@@ -1550,7 +1551,7 @@ export class EditorStoreController {
                 res.status(200).json(response);
             })
             .catch((e) => {
-                res.status(e.status || 500).json({ error: e });
+                sendControllerError(res, e);
             });
     };
     /**
@@ -1608,7 +1609,7 @@ export class EditorStoreController {
                 res.status(200).json(response);
             })
             .catch((e) => {
-                res.status(e.status || 500).json({ error: e });
+                sendControllerError(res, e);
             });
     };
     /**
@@ -1648,7 +1649,7 @@ export class EditorStoreController {
                 res.status(200).json({ id_problemas: ids });
             })
             .catch((e) => {
-                res.status(e.status || 500).json({ error: e });
+                sendControllerError(res, e);
             });
     };
     /**
@@ -1702,7 +1703,7 @@ export class EditorStoreController {
                 res.status(201).json({ created: true });
             })
             .catch((e) => {
-                res.status(e.status || 500).json({ error: e });
+                sendControllerError(res, e);
             });
     };
     /**
@@ -1757,7 +1758,7 @@ export class EditorStoreController {
                 res.status(200).json({ deleted: true });
             })
             .catch((e) => {
-                res.status(e.status || 500).json({ error: e });
+                sendControllerError(res, e);
             });
     };
     /**
@@ -1805,7 +1806,7 @@ export class EditorStoreController {
                 res.status(200).json({ ids });
             })
             .catch((e) => {
-                res.status(e.status || 500).json({ error: e });
+                sendControllerError(res, e);
             });
     };
     /**
@@ -1871,7 +1872,7 @@ export class EditorStoreController {
                 res.status(201).json({ created: true });
             })
             .catch((e) => {
-                res.status(e.status || 500).json({ error: e });
+                sendControllerError(res, e);
             });
     };
     /**
@@ -1933,7 +1934,7 @@ export class EditorStoreController {
                 res.status(200).json({ deleted: true });
             })
             .catch((e) => {
-                res.status(e.status || 500).json({ error: e });
+                sendControllerError(res, e);
             });
     };
     /**
@@ -1982,7 +1983,7 @@ export class EditorStoreController {
                 res.status(200).json({ ids: idsList });
             })
             .catch((e) => {
-                res.status(e.status || 500).json({ error: e });
+                sendControllerError(res, e);
             });
     };
     /**
@@ -2055,7 +2056,7 @@ export class EditorStoreController {
                 res.status(201).json({ created: true });
             })
             .catch((e) => {
-                res.status(e.status || 500).json({ error: e });
+                sendControllerError(res, e);
             });
     };
     /**
@@ -2123,7 +2124,7 @@ export class EditorStoreController {
                 res.status(200).json({ deleted: true });
             })
             .catch((e) => {
-                res.status(e.status || 500).json({ error: e });
+                sendControllerError(res, e);
             });
     };
     /**
@@ -2172,7 +2173,7 @@ export class EditorStoreController {
                 res.status(200).json({ ids: idsList });
             })
             .catch((e) => {
-                res.status(e.status || 500).json({ error: e });
+                sendControllerError(res, e);
             });
     };
     /**
@@ -2245,7 +2246,7 @@ export class EditorStoreController {
                 res.status(201).json({ created: true });
             })
             .catch((e) => {
-                res.status(e.status || 500).json({ error: e });
+                sendControllerError(res, e);
             });
     };
     /**
@@ -2313,7 +2314,7 @@ export class EditorStoreController {
                 res.status(200).json({ deleted: true });
             })
             .catch((e) => {
-                res.status(e.status || 500).json({ error: e });
+                sendControllerError(res, e);
             });
     };
     /**
@@ -2352,7 +2353,7 @@ export class EditorStoreController {
                 res.status(201).json({ id_cliente: id });
             })
             .catch((e) => {
-                res.status(e.status || 500).json({ error: e });
+                sendControllerError(res, e);
             });
     };
     /**
@@ -2412,7 +2413,7 @@ export class EditorStoreController {
                 res.status(200).json({ updated: true });
             })
             .catch((e) => {
-                res.status(e.status || 500).json({ error: e });
+                sendControllerError(res, e);
             });
     };
     /**
@@ -2459,7 +2460,7 @@ export class EditorStoreController {
                 res.status(200).json({ deleted: true });
             })
             .catch((e) => {
-                res.status(e.status || 500).json({ error: e });
+                sendControllerError(res, e);
             });
     };
 
@@ -2477,7 +2478,7 @@ export class EditorStoreController {
                 res.status(200).json({ id_sectores: ids });
             })
             .catch((e) => {
-                res.status(e.status || 500).json({ error: e });
+                sendControllerError(res, e);
             });
     };
 
@@ -2501,7 +2502,7 @@ export class EditorStoreController {
                 res.status(201).json({ created: true });
             })
             .catch((e) => {
-                res.status(e.status || 500).json({ error: e });
+                sendControllerError(res, e);
             });
     };
 
@@ -2525,7 +2526,7 @@ export class EditorStoreController {
                 res.status(200).json({ deleted: true });
             })
             .catch((e) => {
-                res.status(e.status || 500).json({ error: e });
+                sendControllerError(res, e);
             });
     };
 
@@ -2576,7 +2577,7 @@ export class EditorStoreController {
                 res.status(201).json({ id_testimonio: id });
             })
             .catch((e) => {
-                res.status(e.status || 500).json({ error: e });
+                sendControllerError(res, e);
             });
     };
     /**
@@ -2635,7 +2636,7 @@ export class EditorStoreController {
                 res.status(200).json({ updated: true });
             })
             .catch((e) => {
-                res.status(e.status || 500).json({ error: e });
+                sendControllerError(res, e);
             });
     };
     /**
@@ -2682,7 +2683,7 @@ export class EditorStoreController {
                 res.status(200).json({ deleted: true });
             })
             .catch((e) => {
-                res.status(e.status || 500).json({ error: e });
+                sendControllerError(res, e);
             });
     };
     /**
@@ -2723,7 +2724,7 @@ export class EditorStoreController {
                 res.status(201).json({ id_problema: id });
             })
             .catch((e) => {
-                res.status(e.status || 500).json({ error: e });
+                sendControllerError(res, e);
             });
     };
     /**
@@ -2782,7 +2783,7 @@ export class EditorStoreController {
                 res.status(200).json({ updated: true });
             })
             .catch((e) => {
-                res.status(e.status || 500).json({ error: e });
+                sendControllerError(res, e);
             });
     };
     /**
@@ -2829,7 +2830,7 @@ export class EditorStoreController {
                 res.status(200).json({ deleted: true });
             })
             .catch((e) => {
-                res.status(e.status || 500).json({ error: e });
+                sendControllerError(res, e);
             });
     };
     /**
@@ -2869,7 +2870,7 @@ export class EditorStoreController {
                 res.status(200).json({ id_soluciones: ids });
             })
             .catch((e) => {
-                res.status(e.status || 500).json({ error: e });
+                sendControllerError(res, e);
             });
     };
     /**
@@ -2925,7 +2926,7 @@ export class EditorStoreController {
                 res.status(201).json({ created: true });
             })
             .catch((e) => {
-                res.status(e.status || 500).json({ error: e });
+                sendControllerError(res, e);
             });
     };
     /**
@@ -2980,7 +2981,7 @@ export class EditorStoreController {
                 res.status(200).json({ deleted: true });
             })
             .catch((e) => {
-                res.status(e.status || 500).json({ error: e });
+                sendControllerError(res, e);
             });
     };
     /**
@@ -3020,7 +3021,7 @@ export class EditorStoreController {
                 res.status(200).json({ ids });
             })
             .catch((e) => {
-                res.status(e.status || 500).json({ error: e });
+                sendControllerError(res, e);
             });
     };
     /**
@@ -3079,7 +3080,7 @@ export class EditorStoreController {
                 res.status(201).json({ created: true });
             })
             .catch((e) => {
-                res.status(e.status || 500).json({ error: e });
+                sendControllerError(res, e);
             });
     };
     /**
@@ -3134,7 +3135,7 @@ export class EditorStoreController {
                 res.status(200).json({ deleted: true });
             })
             .catch((e) => {
-                res.status(e.status || 500).json({ error: e });
+                sendControllerError(res, e);
             });
     };
     /**
@@ -3176,7 +3177,7 @@ export class EditorStoreController {
                 res.status(200).json({ ids });
             })
             .catch((e) => {
-                res.status(e.status || 500).json({ error: e });
+                sendControllerError(res, e);
             });
     };
     /**
@@ -3235,7 +3236,7 @@ export class EditorStoreController {
                 res.status(201).json({ created: true });
             })
             .catch((e) => {
-                res.status(e.status || 500).json({ error: e });
+                sendControllerError(res, e);
             });
     };
     /**
@@ -3290,7 +3291,7 @@ export class EditorStoreController {
                 res.status(200).json({ deleted: true });
             })
             .catch((e) => {
-                res.status(e.status || 500).json({ error: e });
+                sendControllerError(res, e);
             });
     };
 
@@ -3331,7 +3332,7 @@ export class EditorStoreController {
                 res.status(201).json({ id_beneficio: id });
             })
             .catch((e) => {
-                res.status(e.status || 500).json({ error: e });
+                sendControllerError(res, e);
             });
     };
     /**
@@ -3390,7 +3391,7 @@ export class EditorStoreController {
                 res.status(200).json({ updated: true });
             })
             .catch((e) => {
-                res.status(e.status || 500).json({ error: e });
+                sendControllerError(res, e);
             });
     };
     /**
@@ -3437,7 +3438,7 @@ export class EditorStoreController {
                 res.status(200).json({ deleted: true });
             })
             .catch((e) => {
-                res.status(e.status || 500).json({ error: e });
+                sendControllerError(res, e);
             });
     };
     /**
@@ -3477,7 +3478,7 @@ export class EditorStoreController {
                 res.status(200).json({ id_packs: ids });
             })
             .catch((e) => {
-                res.status(e.status || 500).json({ error: e });
+                sendControllerError(res, e);
             });
     };
     /**
@@ -3536,7 +3537,7 @@ export class EditorStoreController {
                 res.status(201).json({ created: true });
             })
             .catch((e) => {
-                res.status(e.status || 500).json({ error: e });
+                sendControllerError(res, e);
             });
     };
     /**
@@ -3591,7 +3592,7 @@ export class EditorStoreController {
                 res.status(200).json({ deleted: true });
             })
             .catch((e) => {
-                res.status(e.status || 500).json({ error: e });
+                sendControllerError(res, e);
             });
     };
     /**
@@ -3631,7 +3632,7 @@ export class EditorStoreController {
                 res.status(200).json({ ids });
             })
             .catch((e) => {
-                res.status(e.status || 500).json({ error: e });
+                sendControllerError(res, e);
             });
     };
     /**
@@ -3690,7 +3691,7 @@ export class EditorStoreController {
                 res.status(201).json({ created: true });
             })
             .catch((e) => {
-                res.status(e.status || 500).json({ error: e });
+                sendControllerError(res, e);
             });
     };
     /**
@@ -3745,7 +3746,7 @@ export class EditorStoreController {
                 res.status(200).json({ deleted: true });
             })
             .catch((e) => {
-                res.status(e.status || 500).json({ error: e });
+                sendControllerError(res, e);
             });
     };
     /**
@@ -3785,7 +3786,7 @@ export class EditorStoreController {
                 res.status(200).json({ ids });
             })
             .catch((e) => {
-                res.status(e.status || 500).json({ error: e });
+                sendControllerError(res, e);
             });
     };
     /**
@@ -3844,7 +3845,7 @@ export class EditorStoreController {
                 res.status(201).json({ created: true });
             })
             .catch((e) => {
-                res.status(e.status || 500).json({ error: e });
+                sendControllerError(res, e);
             });
     };
     /**
@@ -3899,7 +3900,7 @@ export class EditorStoreController {
                 res.status(200).json({ deleted: true });
             })
             .catch((e) => {
-                res.status(e.status || 500).json({ error: e });
+                sendControllerError(res, e);
             });
     };
 
@@ -3940,7 +3941,7 @@ export class EditorStoreController {
                 res.status(201).json({ id_casodeuso: id });
             })
             .catch((e) => {
-                res.status(e.status || 500).json({ error: e });
+                sendControllerError(res, e);
             });
     };
     /**
@@ -3999,7 +4000,7 @@ export class EditorStoreController {
                 res.status(200).json({ updated: true });
             })
             .catch((e) => {
-                res.status(e.status || 500).json({ error: e });
+                sendControllerError(res, e);
             });
     };
     /**
@@ -4046,7 +4047,7 @@ export class EditorStoreController {
                 res.status(200).json({ deleted: true });
             })
             .catch((e) => {
-                res.status(e.status || 500).json({ error: e });
+                sendControllerError(res, e);
             });
     };
     /**
@@ -4086,7 +4087,7 @@ export class EditorStoreController {
                 res.status(200).json({ id_packs: ids });
             })
             .catch((e) => {
-                res.status(e.status || 500).json({ error: e });
+                sendControllerError(res, e);
             });
     };
     /**
@@ -4145,7 +4146,7 @@ export class EditorStoreController {
                 res.status(201).json({ created: true });
             })
             .catch((e) => {
-                res.status(e.status || 500).json({ error: e });
+                sendControllerError(res, e);
             });
     };
     /**
@@ -4200,7 +4201,7 @@ export class EditorStoreController {
                 res.status(200).json({ deleted: true });
             })
             .catch((e) => {
-                res.status(e.status || 500).json({ error: e });
+                sendControllerError(res, e);
             });
     };
     /**
@@ -4240,7 +4241,7 @@ export class EditorStoreController {
                 res.status(200).json({ ids });
             })
             .catch((e) => {
-                res.status(e.status || 500).json({ error: e });
+                sendControllerError(res, e);
             });
     };
     /**
@@ -4299,7 +4300,7 @@ export class EditorStoreController {
                 res.status(201).json({ created: true });
             })
             .catch((e) => {
-                res.status(e.status || 500).json({ error: e });
+                sendControllerError(res, e);
             });
     };
     /**
@@ -4354,7 +4355,7 @@ export class EditorStoreController {
                 res.status(200).json({ deleted: true });
             })
             .catch((e) => {
-                res.status(e.status || 500).json({ error: e });
+                sendControllerError(res, e);
             });
     };
     /**
@@ -4394,7 +4395,7 @@ export class EditorStoreController {
                 res.status(200).json({ ids });
             })
             .catch((e) => {
-                res.status(e.status || 500).json({ error: e });
+                sendControllerError(res, e);
             });
     };
     /**
@@ -4453,7 +4454,7 @@ export class EditorStoreController {
                 res.status(201).json({ created: true });
             })
             .catch((e) => {
-                res.status(e.status || 500).json({ error: e });
+                sendControllerError(res, e);
             });
     };
     /**
@@ -4508,7 +4509,7 @@ export class EditorStoreController {
                 res.status(200).json({ deleted: true });
             })
             .catch((e) => {
-                res.status(e.status || 500).json({ error: e });
+                sendControllerError(res, e);
             });
     };
 
@@ -4549,7 +4550,7 @@ export class EditorStoreController {
                 res.status(201).json({ id_caracteristica: id });
             })
             .catch((e) => {
-                res.status(e.status || 500).json({ error: e });
+                sendControllerError(res, e);
             });
     };
     /**
@@ -4608,7 +4609,7 @@ export class EditorStoreController {
                 res.status(200).json({ updated: true });
             })
             .catch((e) => {
-                res.status(e.status || 500).json({ error: e });
+                sendControllerError(res, e);
             });
     };
     /**
@@ -4655,7 +4656,7 @@ export class EditorStoreController {
                 res.status(200).json({ deleted: true });
             })
             .catch((e) => {
-                res.status(e.status || 500).json({ error: e });
+                sendControllerError(res, e);
             });
     };
     /**
@@ -4695,7 +4696,7 @@ export class EditorStoreController {
                 res.status(200).json({ id_packs: ids });
             })
             .catch((e) => {
-                res.status(e.status || 500).json({ error: e });
+                sendControllerError(res, e);
             });
     };
     /**
@@ -4754,7 +4755,7 @@ export class EditorStoreController {
                 res.status(201).json({ created: true });
             })
             .catch((e) => {
-                res.status(e.status || 500).json({ error: e });
+                sendControllerError(res, e);
             });
     };
     /**
@@ -4809,7 +4810,7 @@ export class EditorStoreController {
                 res.status(200).json({ deleted: true });
             })
             .catch((e) => {
-                res.status(e.status || 500).json({ error: e });
+                sendControllerError(res, e);
             });
     };
     /**
@@ -4849,7 +4850,7 @@ export class EditorStoreController {
                 res.status(200).json({ ids });
             })
             .catch((e) => {
-                res.status(e.status || 500).json({ error: e });
+                sendControllerError(res, e);
             });
     };
     /**
@@ -4908,7 +4909,7 @@ export class EditorStoreController {
                 res.status(201).json({ created: true });
             })
             .catch((e) => {
-                res.status(e.status || 500).json({ error: e });
+                sendControllerError(res, e);
             });
     };
     /**
@@ -4963,7 +4964,7 @@ export class EditorStoreController {
                 res.status(200).json({ deleted: true });
             })
             .catch((e) => {
-                res.status(e.status || 500).json({ error: e });
+                sendControllerError(res, e);
             });
     };
     /**
@@ -5003,7 +5004,7 @@ export class EditorStoreController {
                 res.status(200).json({ ids });
             })
             .catch((e) => {
-                res.status(e.status || 500).json({ error: e });
+                sendControllerError(res, e);
             });
     };
     /**
@@ -5063,7 +5064,7 @@ export class EditorStoreController {
                 res.status(201).json({ created: true });
             })
             .catch((e) => {
-                res.status(e.status || 500).json({ error: e });
+                sendControllerError(res, e);
             });
     };
     /**
@@ -5118,7 +5119,7 @@ export class EditorStoreController {
                 res.status(200).json({ deleted: true });
             })
             .catch((e) => {
-                res.status(e.status || 500).json({ error: e });
+                sendControllerError(res, e);
             });
     };
 
@@ -5160,7 +5161,7 @@ export class EditorStoreController {
                 res.status(201).json({ id_faq: id });
             })
             .catch((e) => {
-                res.status(e.status || 500).json({ error: e });
+                sendControllerError(res, e);
             });
     };
     /**
@@ -5219,7 +5220,7 @@ export class EditorStoreController {
                 res.status(200).json({ updated: true });
             })
             .catch((e) => {
-                res.status(e.status || 500).json({ error: e });
+                sendControllerError(res, e);
             });
     };
     /**
@@ -5266,7 +5267,7 @@ export class EditorStoreController {
                 res.status(200).json({ deleted: true });
             })
             .catch((e) => {
-                res.status(e.status || 500).json({ error: e });
+                sendControllerError(res, e);
             });
     };
     /**
@@ -5306,7 +5307,7 @@ export class EditorStoreController {
                 res.status(200).json({ id_packs: ids });
             })
             .catch((e) => {
-                res.status(e.status || 500).json({ error: e });
+                sendControllerError(res, e);
             });
     };
     /**
@@ -5365,7 +5366,7 @@ export class EditorStoreController {
                 res.status(201).json({ created: true });
             })
             .catch((e) => {
-                res.status(e.status || 500).json({ error: e });
+                sendControllerError(res, e);
             });
     };
     /**
@@ -5420,7 +5421,7 @@ export class EditorStoreController {
                 res.status(200).json({ deleted: true });
             })
             .catch((e) => {
-                res.status(e.status || 500).json({ error: e });
+                sendControllerError(res, e);
             });
     };
     /**
@@ -5460,7 +5461,7 @@ export class EditorStoreController {
                 res.status(200).json({ ids });
             })
             .catch((e) => {
-                res.status(e.status || 500).json({ error: e });
+                sendControllerError(res, e);
             });
     };
     /**
@@ -5519,7 +5520,7 @@ export class EditorStoreController {
                 res.status(201).json({ created: true });
             })
             .catch((e) => {
-                res.status(e.status || 500).json({ error: e });
+                sendControllerError(res, e);
             });
     };
     /**
@@ -5574,7 +5575,7 @@ export class EditorStoreController {
                 res.status(200).json({ deleted: true });
             })
             .catch((e) => {
-                res.status(e.status || 500).json({ error: e });
+                sendControllerError(res, e);
             });
     };
     /**
@@ -5614,7 +5615,7 @@ export class EditorStoreController {
                 res.status(200).json({ ids });
             })
             .catch((e) => {
-                res.status(e.status || 500).json({ error: e });
+                sendControllerError(res, e);
             });
     };
     /**
@@ -5673,7 +5674,7 @@ export class EditorStoreController {
                 res.status(201).json({ created: true });
             })
             .catch((e) => {
-                res.status(e.status || 500).json({ error: e });
+                sendControllerError(res, e);
             });
     };
     /**
@@ -5728,7 +5729,7 @@ export class EditorStoreController {
                 res.status(200).json({ deleted: true });
             })
             .catch((e) => {
-                res.status(e.status || 500).json({ error: e });
+                sendControllerError(res, e);
             });
     };
 }
\ No newline at end of file
diff --git a/app/controllers/storeController.ts b/app/controllers/storeController.ts
index 5458da0..718ea9d 100644
--- a/app/controllers/storeController.ts
+++ b/app/controllers/storeController.ts
@@ -184,7 +184,7 @@ export class StoreController {
                 res.status(200).json(response);
             })
             .catch(e => {
-                res.status(e.status | 500).json({ error: e });
+                res.status(e.status || 500).json({ error: e });
             });
     };
 
@@ -232,7 +232,7 @@ export class StoreController {
                 res.status(200).json(response);
             })
             .catch(e => {
-                res.status(e.status | 500).json({ error: e });
+                res.status(e.status || 500).json({ error: e });
             });
     };
 
@@ -269,7 +269,7 @@ export class StoreController {
                 res.status(200).json(response);
             })
             .catch(e => {
-                res.status(e.status | 500).json({ error: e });
+                res.status(e.status || 500).json({ error: e });
             });
     };
 
@@ -295,7 +295,7 @@ export class StoreController {
                 res.status(200).json(response);
             })
             .catch(e => {
-                res.status(e.status | 500).json({ error: e });
+                res.status(e.status || 500).json({ error: e });
             });
     };
 
@@ -343,7 +343,7 @@ export class StoreController {
                 res.status(200).json(response);
             })
             .catch(e => {
-                res.status(e.status | 500).json({ error: e });
+                res.status(e.status || 500).json({ error: e });
             });
     };
 
@@ -383,7 +383,7 @@ export class StoreController {
                 res.status(200).json(response);
             })
             .catch(e => {
-                res.status(e.status | 500).json({ error: e });
+                res.status(e.status || 500).json({ error: e });
             });
     };
 
@@ -421,7 +421,7 @@ export class StoreController {
                 res.status(200).json(response);
             })
             .catch(e => {
-                res.status(e.status | 500).json({ error: e });
+                res.status(e.status || 500).json({ error: e });
             });
     };
 
@@ -466,7 +466,7 @@ export class StoreController {
                 res.status(200).json(response);
             })
             .catch(e => {
-                res.status(e.status | 500).json({ error: e });
+                res.status(e.status || 500).json({ error: e });
             });
     };
 
@@ -514,7 +514,7 @@ export class StoreController {
                 res.status(200).json(response);
             })
             .catch(e => {
-                res.status(e.status | 500).json({ error: e });
+                res.status(e.status || 500).json({ error: e });
             });
     };
 
@@ -562,7 +562,7 @@ export class StoreController {
             }
             )
             .catch(e => {
-                res.status(e.status | 500).json({ error: e });
+                res.status(e.status || 500).json({ error: e });
             });
     };
 
@@ -620,7 +620,7 @@ export class StoreController {
             }
             )
             .catch(e => {
-                res.status(e.status | 500).json({ error: e });
+                res.status(e.status || 500).json({ error: e });
             });
     }
 
@@ -679,7 +679,7 @@ export class StoreController {
             }
             )
             .catch(e => {
-                res.status(e.status | 500).json({ error: e });
+                res.status(e.status || 500).json({ error: e });
             });
     }
     /**
@@ -717,7 +717,7 @@ export class StoreController {
             }
             )
             .catch(e => {
-                res.status(e.status | 500).json({ error: e });
+                res.status(e.status || 500).json({ error: e });
             });
     }
 
@@ -759,7 +759,7 @@ export class StoreController {
             }
             )
             .catch(e => {
-                res.status(e.status | 500).json({ error: e });
+                res.status(e.status || 500).json({ error: e });
             });
     }
     /**
@@ -796,7 +796,7 @@ export class StoreController {
             }
             )
             .catch(e => {
-                res.status(e.status | 500).json({ error: e });
+                res.status(e.status || 500).json({ error: e });
             });
     }
     /**
@@ -832,7 +832,7 @@ export class StoreController {
                 res.status(200).json(response);
             })
             .catch(e => {
-                res.status(e.status | 500).json({ error: e });
+                res.status(e.status || 500).json({ error: e });
             });
     }
     /**
@@ -879,7 +879,7 @@ export class StoreController {
                 res.status(200).json(response);
             })
             .catch(e => {
-                res.status(e.status | 500).json({ error: e });
+                res.status(e.status || 500).json({ error: e });
             });
     }
     /**
@@ -926,7 +926,7 @@ export class StoreController {
                 res.status(200).json(response);
             })
             .catch(e => {
-                res.status(e.status | 500).json({ error: e });
+                res.status(e.status || 500).json({ error: e });
             });
     }
 
@@ -953,7 +953,7 @@ export class StoreController {
                 res.status(200).json(response);
             })
             .catch(e => {
-                res.status(e.status | 500).json({ error: e });
+                res.status(e.status || 500).json({ error: e });
             });
     }
     /**
@@ -1000,7 +1000,7 @@ export class StoreController {
                 res.status(200).json(response);
             })
             .catch(e => {
-                res.status(e.status | 500).json({ error: e });
+                res.status(e.status || 500).json({ error: e });
             });
     }
     /**
@@ -1047,7 +1047,7 @@ export class StoreController {
                 res.status(200).json(response);
             })
             .catch(e => {
-                res.status(e.status | 500).json({ error: e });
+                res.status(e.status || 500).json({ error: e });
             });
     }
     /**
@@ -1081,7 +1081,7 @@ export class StoreController {
             }
             )
             .catch(e => {
-                res.status(e.status | 500).json({ error: e });
+                res.status(e.status || 500).json({ error: e });
             });
     }
     /**
diff --git a/app/facades/editorAuthFacade.ts b/app/facades/editorAuthFacade.ts
new file mode 100644
index 0000000..72dcd5e
--- /dev/null
+++ b/app/facades/editorAuthFacade.ts
@@ -0,0 +1,31 @@
+import bcrypt from 'bcryptjs';
+import { EditorAuthModel } from '../models/editorAuthModel';
+import { EditorUserPublic } from '../types/editorAuth';
+
+export class EditorAuthFacade {
+    /**
+     * Comprueba las credenciales de un usuario del editor.
+     * * @param email - Email ya recortado y en minúsculas.
+     * @param password - Contraseña recibida en el login.
+     * @returns Datos públicos del usuario (sin password_hash), o null si el email no existe o la contraseña no coincide.
+     */
+    public validateCredentials = async (email: string, password: string): Promise<EditorUserPublic | null> => {
+        const editorAuthModel = new EditorAuthModel();
+        const user = await editorAuthModel.getUserByEmail(email);
+
+        if (!user) {
+            return null;
+        }
+
+        const isPasswordValid = await bcrypt.compare(password, user.password_hash);
+        if (!isPasswordValid) {
+            return null;
+        }
+
+        return {
+            id: user.id,
+            nombre: user.nombre,
+            email: user.email,
+        };
+    };
+}
diff --git a/app/lib/httpError.ts b/app/lib/httpError.ts
new file mode 100644
index 0000000..9b07388
--- /dev/null
+++ b/app/lib/httpError.ts
@@ -0,0 +1,21 @@
+import { Response } from 'express';
+
+/**
+ * Responde a un error capturado en un controlador sin exponer el detalle interno.
+ * Si es un error propio con status 4xx se devuelve ese status y su mensaje; cualquier otro
+ * (p. ej. un error de mysql, que incluye la SQL) se registra con console.error y se responde
+ * 500 con un mensaje genérico.
+ * Solo deben usarlo los controladores: recibe el Response de Express.
+ */
+export function sendControllerError(res: Response, e: unknown): void {
+    const error: { status?: unknown; message?: unknown } = typeof e === 'object' && e !== null ? e : {};
+    const status = Number(error.status);
+    if (Number.isInteger(status) && status >= 400 && status < 500) {
+        const message = typeof error.message === 'string' && error.message.trim() !== '' ? error.message : 'petición no válida';
+        res.status(status).json({ error: message });
+        return;
+    }
+
+    console.error(e);
+    res.status(500).json({ error: 'error interno' });
+}
diff --git a/app/middlewares/editorLoginRateLimit.ts b/app/middlewares/editorLoginRateLimit.ts
new file mode 100644
index 0000000..6a66803
--- /dev/null
+++ b/app/middlewares/editorLoginRateLimit.ts
@@ -0,0 +1,91 @@
+import { NextFunction, Request, Response } from 'express';
+
+// Mismo mecanismo que leadRateLimit (contador en memoria por clave), solo por IP:
+// limitar por email permitiría bloquear la cuenta de un editor desde fuera.
+type EditorLoginRateState = {
+    count: number;
+    windowStart: number;
+    blockedUntil: number;
+};
+
+const MAX_REQUESTS = 10;
+const BLOCK_MS = 15 * 60 * 1000;
+const WINDOW_MS = 15 * 60 * 1000;
+
+const editorLoginRateStore = new Map<string, EditorLoginRateState>();
+
+export function resetEditorLoginRateLimitStore(): void {
+    editorLoginRateStore.clear();
+}
+
+function getClientKey(req: Request): string {
+    const forwarded = req.headers['x-forwarded-for'];
+    if (typeof forwarded === 'string' && forwarded.trim().length > 0) {
+        return forwarded.split(',')[0].trim();
+    }
+
+    if (Array.isArray(forwarded) && forwarded.length > 0) {
+        return forwarded[0];
+    }
+
+    return req.ip || 'unknown';
+}
+
+function getStateOrCreate(key: string, now: number): EditorLoginRateState {
+    const existing = editorLoginRateStore.get(key);
+    if (existing) {
+        return existing;
+    }
+
+    const created: EditorLoginRateState = {
+        count: 0,
+        windowStart: now,
+        blockedUntil: 0,
+    };
+    editorLoginRateStore.set(key, created);
+    return created;
+}
+
+function isBlocked(state: EditorLoginRateState, now: number): number | null {
+    if (state.blockedUntil > now) {
+        return Math.ceil((state.blockedUntil - now) / 1000);
+    }
+    return null;
+}
+
+function registerAttempt(state: EditorLoginRateState, now: number): number | null {
+    if (now - state.windowStart > WINDOW_MS) {
+        state.count = 0;
+        state.windowStart = now;
+        state.blockedUntil = 0;
+    }
+
+    state.count += 1;
+
+    if (state.count > MAX_REQUESTS) {
+        state.blockedUntil = now + BLOCK_MS;
+        return Math.ceil(BLOCK_MS / 1000);
+    }
+
+    return null;
+}
+
+export class EditorLoginRateLimitMiddleware {
+    public verify = (req: Request, res: Response, next: NextFunction) => {
+        const now = Date.now();
+        const key = `ip:${getClientKey(req)}`;
+        const state = getStateOrCreate(key, now);
+
+        const retrySeconds = isBlocked(state, now) ?? registerAttempt(state, now);
+        if (retrySeconds !== null) {
+            res.setHeader('Retry-After', String(retrySeconds));
+            res.status(429).json({
+                message: 'Demasiados intentos de inicio de sesión. Inténtalo de nuevo en 15 minutos.',
+                retry_after_seconds: retrySeconds,
+            });
+            return;
+        }
+
+        next();
+    };
+}
diff --git a/app/routes/v1/editorAuth.ts b/app/routes/v1/editorAuth.ts
index b99cbb6..2be9757 100644
--- a/app/routes/v1/editorAuth.ts
+++ b/app/routes/v1/editorAuth.ts
@@ -1,9 +1,11 @@
 import express from 'express';
 import { EditorAuthController } from '../../controllers/editorAuthController';
+import { EditorLoginRateLimitMiddleware } from '../../middlewares/editorLoginRateLimit';
 
 const editorAuthController = new EditorAuthController();
+const editorLoginRateLimitMiddleware = new EditorLoginRateLimitMiddleware();
 const editorAuthRouter = express.Router();
 //Esta documentado en editorAuthController
-editorAuthRouter.post('/login', editorAuthController.login);
+editorAuthRouter.post('/login', editorLoginRateLimitMiddleware.verify, editorAuthController.login);
 
 export { editorAuthRouter };
diff --git a/docs/errores/specs/errores_y_login_editor_spec.md b/docs/errores/specs/errores_y_login_editor_spec.md
new file mode 100644
index 0000000..54c6bae
--- /dev/null
+++ b/docs/errores/specs/errores_y_login_editor_spec.md
@@ -0,0 +1,64 @@
+# Especificación Técnica: Códigos de error de la API y login del editor
+
+**Proyecto:** `api-store.normapro.app` (ApiNormaproSkellExpress)  
+**Módulo:** Errores de la web pública (`/v1/store/*`), login del editor (`POST /v1/editor-auth/login`) y errores del editor (`/v1/editor/store/*`)  
+**Ruta del documento:** `docs/errores/specs/errores_y_login_editor_spec.md`  
+**Reglas de cumplimiento obligatorio:**  
+- `docs/architecture_rules.md` (Arquitectura Controller-Facade-Model)  
+- `docs/best_practices.md` (Código limpio, cero `any` nuevo)  
+- `docs/anti_vibecoding_rules.md` (Test-first, verificación estricta)  
+
+---
+
+## 1. Contexto
+
+Cuatro fallos en el manejo de errores:
+
+1. `storeController` calculaba el status con un OR de bits (`e.status | 500`) en 22 sitios: un `404` salía como `500 | 404 = 508`.
+2. El login del editor no tenía `try/catch`: si fallaba la base de datos la promesa quedaba rechazada sin manejar y la petición colgada. Además el controlador llamaba directamente a `EditorAuthModel`, saltándose la Facade.
+3. El login no tenía límite de intentos: se podía probar contraseñas sin freno.
+4. Los `catch` del editor devolvían el error completo (`{ error: e }`); un error de mysql incluye la SQL, el código y el mensaje de la base de datos.
+
+## 2. Reglas
+
+1. `storeController` responde con `e.status || 500`. El cuerpo de error de la web pública no cambia.
+2. `POST /v1/editor-auth/login`:
+   - pasa por `EditorAuthFacade.validateCredentials` (busca el usuario y compara la contraseña con `bcrypt`); el controlador solo firma el token y responde;
+   - email no encontrado o contraseña incorrecta → `401 { message: 'credenciales invalidas' }`;
+   - cualquier excepción → se registra con `console.error` y responde `500 { message: 'error interno' }`.
+3. Límite del login (`editorLoginRateLimit`): 10 intentos por IP en una ventana de 15 minutos. El intento 11 responde `429` con cabecera `Retry-After` y `{ message, retry_after_seconds }`, sin consultar la base de datos, y bloquea la IP 15 minutos. Cuentan todos los intentos (también los correctos). Solo por IP: limitar por email permitiría bloquear la cuenta de un editor desde fuera. Mismo mecanismo en memoria que `leadRateLimit`, sin dependencias nuevas.
+4. Errores del editor (`sendControllerError`, en `app/lib/httpError.ts`): un error propio con `status` 4xx conserva el status y su mensaje (`{ error: mensaje }`); cualquier otro se registra con `console.error` y responde `500 { error: 'error interno' }`. Se aplica en 102 de los 117 `catch` de `editorStoreController`; los 15 de `updateAplicacion`, `updateConsultoria`, `updateHistoria` y los handlers de ámbito y sector quedan para cuando se fusione la rama de actualizaciones parciales del editor.
+5. `sendControllerError` vive en `app/lib` como infraestructura compartida, pero recibe el `Response` de Express: solo lo importan controladores; nunca una Facade ni un Model.
+
+## 3. Capas tocadas
+
+- **Tipos:** sin cambios (`EditorUserPublic` ya existía).
+- **Modelo:** sin cambios.
+- **Facade:** `app/facades/editorAuthFacade.ts` (nueva, `validateCredentials`).
+- **Controlador:** `app/controllers/storeController.ts` (`||`), `app/controllers/editorAuthController.ts` (`try/catch`, Facade y bloque `@openapi` con el `429`), `app/controllers/editorStoreController.ts` (`sendControllerError`).
+- **Middleware:** `app/middlewares/editorLoginRateLimit.ts` (nuevo).
+- **Infraestructura:** `app/lib/httpError.ts` (nuevo).
+- **Rutas:** `app/routes/v1/editorAuth.ts` (middleware de límite antes del login).
+
+## 4. Tests
+
+`tests/integration/editorAuthRoute.test.ts`:
+- credenciales correctas → `200` con el token (firmado con `sub`, `email` y `scope`) y los datos públicos del editor;
+- fallo de base de datos → `500 { message: 'error interno' }` y el error queda registrado;
+- usuario inexistente y contraseña incorrecta → `401 { message: 'credenciales invalidas' }`;
+- intento 11 desde la misma IP → `429`, `Retry-After: 900` y cuerpo exacto, sin consultar la base de datos; otra IP sigue pudiendo entrar.
+
+`tests/integration/editorErrorsRoute.test.ts`:
+- un error de mysql responde `500 { error: 'error interno' }`, sin la SQL, y queda registrado;
+- un error propio con status 4xx conserva el status y su mensaje.
+
+## 5. Verificación
+
+- `npx tsc --noEmit` sin errores.
+- `npm test`: 39 tests en verde (32 anteriores + 7 nuevos), sin aserciones relajadas.
+- Swagger: el login documenta el `429` (cabecera y cuerpo); sin avisos YAML nuevos (los 8 avisos que ya existían en `main` siguen igual).
+
+## 6. Orden de despliegue
+
+1. API.
+2. Editor: sin cambios obligatorios. Conviene que el login muestre el mensaje del `429` y que los errores `500` muestren un texto propio en lugar del detalle que antes llegaba de mysql.
diff --git a/tests/integration/editorAuthRoute.test.ts b/tests/integration/editorAuthRoute.test.ts
new file mode 100644
index 0000000..e7d14a3
--- /dev/null
+++ b/tests/integration/editorAuthRoute.test.ts
@@ -0,0 +1,132 @@
+import request from 'supertest';
+import bcrypt from 'bcryptjs';
+import jwt, { JwtPayload } from 'jsonwebtoken';
+import { app } from '../../app/app';
+import { EditorAuthModel } from '../../app/models/editorAuthModel';
+import { resetEditorLoginRateLimitStore } from '../../app/middlewares/editorLoginRateLimit';
+
+const JWT_SECRET = 'secreto-de-pruebas';
+
+// Cada test usa una IP distinta para no acumular intentos en el límite del login.
+let ipCounter = 0;
+const nextIp = () => `10.98.0.${++ipCounter}`;
+
+describe('Editor Auth Route Integration Tests (POST /v1/editor-auth/login)', () => {
+    const secretoOriginal = process.env.EDITOR_JWT_SECRET;
+
+    beforeAll(() => {
+        process.env.EDITOR_JWT_SECRET = JWT_SECRET;
+    });
+
+    afterAll(() => {
+        if (secretoOriginal === undefined) {
+            delete process.env.EDITOR_JWT_SECRET;
+        } else {
+            process.env.EDITOR_JWT_SECRET = secretoOriginal;
+        }
+    });
+
+    beforeEach(() => {
+        jest.restoreAllMocks();
+        resetEditorLoginRateLimitStore();
+        jest.spyOn(console, 'error').mockImplementation(() => undefined);
+    });
+
+    test('con credenciales correctas responde 200 con el token y los datos públicos del editor', async () => {
+        jest.spyOn(EditorAuthModel.prototype, 'getUserByEmail').mockResolvedValue({
+            id: 3,
+            nombre: 'Editor',
+            email: 'editor@example.com',
+            password_hash: bcrypt.hashSync('secreto', 4),
+        });
+
+        const response = await request(app)
+            .post('/v1/editor-auth/login')
+            .set('X-Forwarded-For', nextIp())
+            .send({ email: ' Editor@Example.com ', password: 'secreto' });
+
+        expect(response.status).toBe(200);
+        expect(response.body.user).toEqual({ id: 3, nombre: 'Editor', email: 'editor@example.com' });
+        expect(Object.keys(response.body).sort()).toEqual(['token', 'user']);
+        const payload = jwt.verify(response.body.token, JWT_SECRET) as JwtPayload;
+        expect(payload.sub).toBe(3);
+        expect(payload.email).toBe('editor@example.com');
+        expect(payload.scope).toBe('editor_admin');
+    });
+
+    test('si falla la base de datos responde 500 con un mensaje genérico', async () => {
+        const dbError = new Error('ER_ACCESS_DENIED: detalle interno');
+        jest.spyOn(EditorAuthModel.prototype, 'getUserByEmail').mockRejectedValue(dbError);
+
+        const response = await request(app)
+            .post('/v1/editor-auth/login')
+            .set('X-Forwarded-For', nextIp())
+            .send({ email: 'editor@example.com', password: 'secreto' });
+
+        expect(response.status).toBe(500);
+        expect(response.body).toEqual({ message: 'error interno' });
+        expect(console.error).toHaveBeenCalledWith(dbError);
+    });
+
+    test('usuario inexistente responde 401', async () => {
+        jest.spyOn(EditorAuthModel.prototype, 'getUserByEmail').mockResolvedValue(null);
+
+        const response = await request(app)
+            .post('/v1/editor-auth/login')
+            .set('X-Forwarded-For', nextIp())
+            .send({ email: 'nadie@example.com', password: 'secreto' });
+
+        expect(response.status).toBe(401);
+        expect(response.body).toEqual({ message: 'credenciales invalidas' });
+    });
+
+    test('contraseña incorrecta responde 401', async () => {
+        jest.spyOn(EditorAuthModel.prototype, 'getUserByEmail').mockResolvedValue({
+            id: 3,
+            nombre: 'Editor',
+            email: 'editor@example.com',
+            password_hash: bcrypt.hashSync('secreto', 4),
+        });
+
+        const response = await request(app)
+            .post('/v1/editor-auth/login')
+            .set('X-Forwarded-For', nextIp())
+            .send({ email: 'editor@example.com', password: 'otra' });
+
+        expect(response.status).toBe(401);
+        expect(response.body).toEqual({ message: 'credenciales invalidas' });
+    });
+
+    test('a partir del intento 11 desde la misma IP responde 429 sin consultar la base de datos', async () => {
+        const getUserSpy = jest.spyOn(EditorAuthModel.prototype, 'getUserByEmail').mockResolvedValue(null);
+        const ip = nextIp();
+
+        for (let i = 0; i < 10; i++) {
+            const response = await request(app)
+                .post('/v1/editor-auth/login')
+                .set('X-Forwarded-For', ip)
+                .send({ email: 'editor@example.com', password: `intento-${i}` });
+            expect(response.status).toBe(401);
+        }
+
+        const bloqueada = await request(app)
+            .post('/v1/editor-auth/login')
+            .set('X-Forwarded-For', ip)
+            .send({ email: 'editor@example.com', password: 'otro' });
+
+        expect(bloqueada.status).toBe(429);
+        expect(bloqueada.headers['retry-after']).toBe('900');
+        expect(bloqueada.body).toEqual({
+            message: 'Demasiados intentos de inicio de sesión. Inténtalo de nuevo en 15 minutos.',
+            retry_after_seconds: 900,
+        });
+        expect(getUserSpy).toHaveBeenCalledTimes(10);
+
+        const otraIp = await request(app)
+            .post('/v1/editor-auth/login')
+            .set('X-Forwarded-For', nextIp())
+            .send({ email: 'editor@example.com', password: 'otro' });
+
+        expect(otraIp.status).toBe(401);
+    });
+});
diff --git a/tests/integration/editorErrorsRoute.test.ts b/tests/integration/editorErrorsRoute.test.ts
new file mode 100644
index 0000000..ce60381
--- /dev/null
+++ b/tests/integration/editorErrorsRoute.test.ts
@@ -0,0 +1,59 @@
+import request from 'supertest';
+import jwt from 'jsonwebtoken';
+import { app } from '../../app/app';
+import { db } from '../../app/lib/db';
+
+const JWT_SECRET = 'secreto-de-pruebas';
+
+describe('Errores de las rutas del editor (no exponen el detalle de la base de datos)', () => {
+    let token: string;
+    const secretoOriginal = process.env.EDITOR_JWT_SECRET;
+
+    beforeAll(() => {
+        process.env.EDITOR_JWT_SECRET = JWT_SECRET;
+        token = jwt.sign({ sub: 1, email: 'editor@example.com', nombre: 'Editor', scope: 'editor_admin' }, JWT_SECRET);
+    });
+
+    afterAll(() => {
+        if (secretoOriginal === undefined) {
+            delete process.env.EDITOR_JWT_SECRET;
+        } else {
+            process.env.EDITOR_JWT_SECRET = secretoOriginal;
+        }
+    });
+
+    beforeEach(() => {
+        jest.restoreAllMocks();
+        jest.spyOn(console, 'error').mockImplementation(() => undefined);
+    });
+
+    test('un error de mysql responde 500 con un mensaje genérico, sin la SQL', async () => {
+        const mysqlError = Object.assign(new Error("Table 'store.storeFaq' doesn't exist"), {
+            code: 'ER_NO_SUCH_TABLE',
+            errno: 1146,
+            sql: 'DELETE FROM storeFaq WHERE id_faq = 1',
+            sqlMessage: "Table 'store.storeFaq' doesn't exist",
+        });
+        jest.spyOn(db, 'query').mockRejectedValue(mysqlError);
+
+        const response = await request(app)
+            .delete('/v1/editor/store/faq/1')
+            .set('Authorization', `Bearer ${token}`);
+
+        expect(response.status).toBe(500);
+        expect(response.body).toEqual({ error: 'error interno' });
+        expect(JSON.stringify(response.body)).not.toContain('storeFaq');
+        expect(console.error).toHaveBeenCalledWith(mysqlError);
+    });
+
+    test('un error propio con status 4xx conserva el status y su mensaje', async () => {
+        jest.spyOn(db, 'query').mockRejectedValue({ status: 409, message: 'registro duplicado' });
+
+        const response = await request(app)
+            .delete('/v1/editor/store/faq/1')
+            .set('Authorization', `Bearer ${token}`);
+
+        expect(response.status).toBe(409);
+        expect(response.body).toEqual({ error: 'registro duplicado' });
+    });
+});
````

</details>

<details><summary><b>api-store.normapro.app</b> · <code>fix/clientes-sin-url</code> · 4 ficheros</summary>

- 731fa12 docs: especificación de los clientes sin URL en la lista pública
- 8d34224 fix(api): la lista pública de clientes devuelve la URL vacía como '' en lugar de http://localhost:3000
- 6de9be4 test: la lista pública de clientes devuelve la URL vacía como cadena vacía y no como la URL local

````diff
diff --git a/app/controllers/storeController.ts b/app/controllers/storeController.ts
index 5458da0..e60d52d 100644
--- a/app/controllers/storeController.ts
+++ b/app/controllers/storeController.ts
@@ -446,7 +446,7 @@ export class StoreController {
      *         description: Sector con el que están relacionados los clientes
      *     responses:
      *       200:
-     *         description: Lista de clientes obtenida correctamente.
+     *         description: Lista de clientes obtenida correctamente. Cada cliente trae id_cliente, description, url (cadena vacía si el cliente no tiene web), logo y logoType.
      *       500:
      *         description: Error interno del servidor.
      */
diff --git a/app/models/storeModel.ts b/app/models/storeModel.ts
index b037005..8b0f5e3 100644
--- a/app/models/storeModel.ts
+++ b/app/models/storeModel.ts
@@ -329,7 +329,8 @@ export class StoreModel {
 
     /**
      * Obtiene la lista de clientes desde la base de datos.
-     * Selecciona id_cliente, description, url (con valor por defecto), logo y logoType de la tabla storeClientes.
+     * Selecciona id_cliente, description, url, logo y logoType de la tabla storeClientes.
+     * La URL vacía se devuelve como '' (sin la URL local por defecto): la web no enlaza esos clientes.
      * Los resultados se ordenan aleatoriamente y se limitan al número de items especificado.
      * Si se pasa un sector se pondrán primero los clientes relacionados con dicho sector
      * @param maxItems - Número máximo de clientes a devuelver
@@ -338,11 +339,11 @@ export class StoreModel {
      */
     public async getClientes(maxItems: number, sector: string = "all"): Promise<Cliente[]> {
         if (sector === "all") {
-            const [rows]: [Cliente[]] = await db.query(`select id_cliente,description,IFNULL(url,"http://localhost:3000") as url,logo,logoType from storeClientes order by RAND() limit ? `, [maxItems]);
+            const [rows]: [Cliente[]] = await db.query(`select id_cliente,description,IFNULL(url,'') as url,logo,logoType from storeClientes order by RAND() limit ? `, [maxItems]);
             return rows;
         } else {
             const sql = `
-                SELECT c.id_cliente, c.description, IFNULL(c.url,"http://localhost:3000") as url, c.logo, c.logoType,
+                SELECT c.id_cliente, c.description, IFNULL(c.url,'') as url, c.logo, c.logoType,
                     CASE WHEN cs.id_cliente IS NOT NULL THEN 1 ELSE 0 END as tiene_sector
                 FROM storeClientes c
                 LEFT JOIN storeClientesSectores cs
diff --git a/docs/clientes/specs/clientes_url_vacia_spec.md b/docs/clientes/specs/clientes_url_vacia_spec.md
new file mode 100644
index 0000000..bf532fa
--- /dev/null
+++ b/docs/clientes/specs/clientes_url_vacia_spec.md
@@ -0,0 +1,46 @@
+# Especificación Técnica: Clientes sin URL en la lista pública
+
+**Proyecto:** `api-store.normapro.app` (ApiNormaproSkellExpress)  
+**Módulo:** Clientes (`GET /v1/store/clientes`)  
+**Ruta del documento:** `docs/clientes/specs/clientes_url_vacia_spec.md`  
+**Reglas de cumplimiento obligatorio:**  
+- `docs/architecture_rules.md` (Arquitectura Controller-Facade-Model)  
+- `docs/best_practices.md` (Código limpio, cero `any` nuevo)  
+- `docs/anti_vibecoding_rules.md` (Test-first, verificación estricta)  
+
+---
+
+## 1. Contexto
+
+La lista pública de clientes sustituye la URL vacía (`NULL`) por `http://localhost:3000`. La web pinta cada logo dentro de un enlace a `cliente.url`, así que los clientes sin web enlazan a `localhost` en producción. `GET /v1/store/clientes/:id` ya devuelve la URL vacía como `''` (rama `fix/st-api-05-cliente-url`); la lista sigue el mismo patrón.
+
+## 2. Reglas
+
+1. `GET /v1/store/clientes`, con y sin `sector`, devuelve `url: ''` cuando el cliente no tiene URL (`IFNULL(url,'')`).
+2. Los clientes con URL la devuelven sin cambios.
+3. No cambian los filtros, el límite ni el orden. No se filtra por `permisoweb` (pendiente de decisión).
+
+## 3. Capas tocadas
+
+- **Tipos:** sin cambios (`Cliente.url` ya es `string`).
+- **Modelo:** `app/models/storeModel.ts` (`getClientes`: `IFNULL(url,'')` en las dos consultas).
+- **Facade:** sin cambios.
+- **Controlador:** `app/controllers/storeController.ts` (descripción de la respuesta en el bloque `@openapi` de `/v1/store/clientes`).
+- **Rutas:** sin cambios.
+
+## 4. Tests
+
+`tests/integration/clientesListRoute.test.ts` (con `db.query` simulado):
+- sin sector, la consulta usa `IFNULL(url,'')`, no contiene `localhost` y la respuesta trae `url: ''`;
+- con sector, la consulta usa `IFNULL(c.url,'')`, no contiene `localhost` y pasa `[sector, maxItems]`.
+
+## 5. Verificación
+
+- `npx tsc --noEmit` sin errores.
+- `npm test`: 34 tests en verde (32 anteriores + 2 nuevos), sin aserciones relajadas.
+- Swagger: sin avisos YAML nuevos (los 8 que ya existían en `packscategoria` y `beneficios/{idBeneficio}/packs` no cambian).
+
+## 6. Orden de despliegue
+
+1. Store: no pintar enlace cuando `cliente.url` venga vacío (`SolutionsHero`, `SolutionsHeroSector`, `ClientsMuralSection`, `ClientCarousel`). Con `href=""` el logo enlazaría a la propia página.
+2. API.
diff --git a/tests/integration/clientesListRoute.test.ts b/tests/integration/clientesListRoute.test.ts
new file mode 100644
index 0000000..f6d786b
--- /dev/null
+++ b/tests/integration/clientesListRoute.test.ts
@@ -0,0 +1,42 @@
+import request from 'supertest';
+import { app } from '../../app/app';
+import { db } from '../../app/lib/db';
+
+const clienteSinUrl = {
+    id_cliente: 7,
+    description: 'Cliente sin web',
+    url: '',
+    logo: 'logo-cliente.png',
+    logoType: 'wide',
+};
+
+describe('Clientes Route Integration Tests (GET /v1/store/clientes)', () => {
+    let querySpy: jest.SpyInstance;
+
+    beforeEach(() => {
+        jest.restoreAllMocks();
+        querySpy = jest.spyOn(db, 'query').mockResolvedValue([[clienteSinUrl], []]);
+    });
+
+    test('sin sector, la URL vacía se devuelve como cadena vacía y no como la URL local', async () => {
+        const response = await request(app).get('/v1/store/clientes');
+
+        expect(response.status).toBe(200);
+        expect(response.body).toEqual([clienteSinUrl]);
+        const [sql, params] = querySpy.mock.calls[0];
+        expect(sql).toContain("IFNULL(url,'') as url");
+        expect(sql).not.toContain('localhost');
+        expect(params).toEqual([5]);
+    });
+
+    test('con sector, la URL vacía también se devuelve como cadena vacía', async () => {
+        const response = await request(app).get('/v1/store/clientes?sector=industria&maxItems=3');
+
+        expect(response.status).toBe(200);
+        expect(response.body).toEqual([clienteSinUrl]);
+        const [sql, params] = querySpy.mock.calls[0];
+        expect(sql).toContain("IFNULL(c.url,'') as url");
+        expect(sql).not.toContain('localhost');
+        expect(params).toEqual(['industria', 3]);
+    });
+});
````

</details>

<details><summary><b>api-store.normapro.app</b> · <code>fix/crear-solucion-id-vacio</code> · 3 ficheros</summary>

- 561d8c7 docs: especificación de los ids vacíos al crear relaciones de soluciones
- 11209de fix(api): crear una relación de solución con un id vacío responde 400 en lugar de usar 0
- 2230f9e test: crear una relación de solución con un id vacío, nulo o 0 responde 400

````diff
diff --git a/app/controllers/editorStoreController.ts b/app/controllers/editorStoreController.ts
index 35d98a8..f06b322 100644
--- a/app/controllers/editorStoreController.ts
+++ b/app/controllers/editorStoreController.ts
@@ -1446,6 +1446,8 @@ export class EditorStoreController {
      *      responses:
      *          201:
      *              description: Registro creado correctamente.
+     *          400:
+     *              description: En soluciones-ambitos y soluciones-ambitos-sectores falta id_solucion, id_ambito o id_sector, o no es un entero mayor que 0 (un id vacío no se acepta como 0).
      *          404:
      *              description: Recurso no encontrado. La tabla especificada no es válida.
      *          500:
@@ -1461,10 +1463,13 @@ export class EditorStoreController {
         const tableName = tableMap[table];
         if (!tableName) return res.status(404).json({ message: "Recurso no encontrado" });
 
+        // Number('') y Number(null) dan 0: un id vacío no es un id válido
+        const isValidId = (value: number) => Number.isInteger(value) && value > 0;
+
         if (table === 'soluciones-ambitos') {
             const idSolucion = Number(req.body?.id_solucion);
             const idAmbito = Number(req.body?.id_ambito);
-            if (!Number.isFinite(idSolucion) || !Number.isFinite(idAmbito)) {
+            if (!isValidId(idSolucion) || !isValidId(idAmbito)) {
                 return res.status(400).json({ message: 'id_solucion e id_ambito son obligatorios' });
             }
         }
@@ -1473,7 +1478,7 @@ export class EditorStoreController {
             const idSolucion = Number(req.body?.id_solucion);
             const idAmbito = Number(req.body?.id_ambito);
             const idSector = Number(req.body?.id_sector);
-            if (!Number.isFinite(idSolucion) || !Number.isFinite(idAmbito) || !Number.isFinite(idSector)) {
+            if (!isValidId(idSolucion) || !isValidId(idAmbito) || !isValidId(idSector)) {
                 return res.status(400).json({ message: 'id_solucion, id_ambito e id_sector son obligatorios' });
             }
         }
diff --git a/docs/soluciones/specs/soluciones_crear_id_vacio_spec.md b/docs/soluciones/specs/soluciones_crear_id_vacio_spec.md
new file mode 100644
index 0000000..bd344e8
--- /dev/null
+++ b/docs/soluciones/specs/soluciones_crear_id_vacio_spec.md
@@ -0,0 +1,47 @@
+# Especificación Técnica: ids vacíos al crear relaciones de soluciones
+
+**Proyecto:** `api-store.normapro.app` (ApiNormaproSkellExpress)  
+**Módulo:** Editor · Soluciones (`POST /v1/editor/store/soluciones/:table`)  
+**Ruta del documento:** `docs/soluciones/specs/soluciones_crear_id_vacio_spec.md`  
+**Reglas de cumplimiento obligatorio:**  
+- `docs/architecture_rules.md` (Arquitectura Controller-Facade-Model)  
+- `docs/best_practices.md` (Código limpio, cero `any` nuevo)  
+- `docs/anti_vibecoding_rules.md` (Test-first, verificación estricta)  
+
+---
+
+## 1. Contexto
+
+`createSolucion` valida los ids de `soluciones-ambitos` y `soluciones-ambitos-sectores` con `Number.isFinite(Number(valor))`. `Number('')` y `Number(null)` dan `0`, que es finito, así que un id vacío pasa la validación y se intenta insertar la relación con id `0`.
+
+## 2. Reglas
+
+1. En `soluciones-ambitos`, `id_solucion` e `id_ambito` deben ser enteros mayores que 0. Si no → `400` «id_solucion e id_ambito son obligatorios».
+2. En `soluciones-ambitos-sectores`, `id_solucion`, `id_ambito` e `id_sector` deben ser enteros mayores que 0. Si no → `400` «id_solucion, id_ambito e id_sector son obligatorios».
+3. Vacío (`''`), nulo, ausente, `0` o no numérico no son ids válidos. Un id numérico enviado como cadena (`'3'`) se sigue aceptando.
+4. Con `400` no se toca la base de datos.
+5. `soluciones` (tabla principal) no cambia: su `id_solucion` lo genera la base de datos.
+
+## 3. Capas tocadas
+
+- **Tipos:** sin cambios.
+- **Modelo:** sin cambios.
+- **Facade:** sin cambios.
+- **Controlador:** `app/controllers/editorStoreController.ts` (`createSolucion`: validación con *early return* y respuesta `400` documentada en el bloque `@openapi`).
+- **Rutas:** sin cambios.
+
+## 4. Tests
+
+`tests/integration/editorSolucionesRoute.test.ts` (con `db.query` simulado y token del editor):
+- `soluciones-ambitos`: `400` con `id_solucion` vacío, con `id_ambito` nulo y con `id_solucion` 0, sin tocar la base de datos; `201` con los dos ids;
+- `soluciones-ambitos-sectores`: `400` con `id_sector` vacío sin tocar la base de datos; `201` con los tres ids.
+
+## 5. Verificación
+
+- `npx tsc --noEmit` sin errores.
+- `npm test`: 38 tests en verde (32 anteriores + 6 nuevos), sin aserciones relajadas.
+- Swagger: sin avisos YAML nuevos (los 8 que ya existían en `packscategoria` y `beneficios/{idBeneficio}/packs` no cambian).
+
+## 6. Orden de despliegue
+
+1. API. El editor no necesita cambios: con un id vacío recibe `400` en lugar de crear una relación con id 0.
diff --git a/tests/integration/editorSolucionesRoute.test.ts b/tests/integration/editorSolucionesRoute.test.ts
new file mode 100644
index 0000000..cf30736
--- /dev/null
+++ b/tests/integration/editorSolucionesRoute.test.ts
@@ -0,0 +1,99 @@
+import request from 'supertest';
+import jwt from 'jsonwebtoken';
+import { app } from '../../app/app';
+import { db } from '../../app/lib/db';
+
+const JWT_SECRET = 'secreto-de-pruebas';
+
+describe('Editor Soluciones Route Integration Tests (POST /v1/editor/store/soluciones/:table)', () => {
+    let querySpy: jest.SpyInstance;
+    let token: string;
+    const secretoOriginal = process.env.EDITOR_JWT_SECRET;
+
+    beforeAll(() => {
+        process.env.EDITOR_JWT_SECRET = JWT_SECRET;
+        token = jwt.sign({ sub: 1, email: 'editor@example.com', nombre: 'Editor', scope: 'editor_admin' }, JWT_SECRET);
+    });
+
+    afterAll(() => {
+        if (secretoOriginal === undefined) {
+            delete process.env.EDITOR_JWT_SECRET;
+        } else {
+            process.env.EDITOR_JWT_SECRET = secretoOriginal;
+        }
+    });
+
+    beforeEach(() => {
+        jest.restoreAllMocks();
+        querySpy = jest.spyOn(db, 'query').mockResolvedValue([{ insertId: 0, affectedRows: 1 }, []]);
+    });
+
+    describe('soluciones-ambitos', () => {
+        test('devuelve 400 si id_solucion llega vacío y no toca la base de datos', async () => {
+            const response = await request(app)
+                .post('/v1/editor/store/soluciones/soluciones-ambitos')
+                .set('Authorization', `Bearer ${token}`)
+                .send({ id_solucion: '', id_ambito: 2, description: 'Solución en el ámbito' });
+
+            expect(response.status).toBe(400);
+            expect(response.body).toEqual({ message: 'id_solucion e id_ambito son obligatorios' });
+            expect(querySpy).not.toHaveBeenCalled();
+        });
+
+        test('devuelve 400 si id_ambito llega nulo', async () => {
+            const response = await request(app)
+                .post('/v1/editor/store/soluciones/soluciones-ambitos')
+                .set('Authorization', `Bearer ${token}`)
+                .send({ id_solucion: 3, id_ambito: null });
+
+            expect(response.status).toBe(400);
+            expect(response.body).toEqual({ message: 'id_solucion e id_ambito son obligatorios' });
+            expect(querySpy).not.toHaveBeenCalled();
+        });
+
+        test('devuelve 400 si id_solucion es 0', async () => {
+            const response = await request(app)
+                .post('/v1/editor/store/soluciones/soluciones-ambitos')
+                .set('Authorization', `Bearer ${token}`)
+                .send({ id_solucion: 0, id_ambito: 2 });
+
+            expect(response.status).toBe(400);
+            expect(querySpy).not.toHaveBeenCalled();
+        });
+
+        test('con los dos ids crea la relación', async () => {
+            const response = await request(app)
+                .post('/v1/editor/store/soluciones/soluciones-ambitos')
+                .set('Authorization', `Bearer ${token}`)
+                .send({ id_solucion: '3', id_ambito: 2, description: 'Solución en el ámbito' });
+
+            expect(response.status).toBe(201);
+            expect(querySpy).toHaveBeenCalledTimes(1);
+            expect(querySpy.mock.calls[0][0]).toContain('INSERT INTO `storeSolucionesAmbitos`');
+        });
+    });
+
+    describe('soluciones-ambitos-sectores', () => {
+        test('devuelve 400 si id_sector llega vacío y no toca la base de datos', async () => {
+            const response = await request(app)
+                .post('/v1/editor/store/soluciones/soluciones-ambitos-sectores')
+                .set('Authorization', `Bearer ${token}`)
+                .send({ id_solucion: 3, id_ambito: 2, id_sector: '' });
+
+            expect(response.status).toBe(400);
+            expect(response.body).toEqual({ message: 'id_solucion, id_ambito e id_sector son obligatorios' });
+            expect(querySpy).not.toHaveBeenCalled();
+        });
+
+        test('con los tres ids crea la relación', async () => {
+            const response = await request(app)
+                .post('/v1/editor/store/soluciones/soluciones-ambitos-sectores')
+                .set('Authorization', `Bearer ${token}`)
+                .send({ id_solucion: 3, id_ambito: 2, id_sector: 4 });
+
+            expect(response.status).toBe(201);
+            expect(querySpy).toHaveBeenCalledTimes(1);
+            expect(querySpy.mock.calls[0][0]).toContain('INSERT INTO `storeSolucionesAmbitosSectores`');
+        });
+    });
+});
````

</details>

<details><summary><b>api-store.normapro.app</b> · <code>fix/slug-ambito-sin-sector</code> · 4 ficheros</summary>

- 58927fb docs: especificación de slug_ambito en la lista de soluciones sin ámbito ni sector
- 5140ca8 fix(api): la lista de soluciones con ámbito all y sin sector devuelve slug_ambito
- 5cf827a test: con ámbito all y sin sector la lista de soluciones devuelve slug_ambito

````diff
diff --git a/app/controllers/storeController.ts b/app/controllers/storeController.ts
index 5458da0..b1d63a6 100644
--- a/app/controllers/storeController.ts
+++ b/app/controllers/storeController.ts
@@ -541,7 +541,7 @@ export class StoreController {
      *           type: string
      *     responses:
      *       200:
-     *         description: Lista de soluciones obtenida correctamente.
+     *         description: Lista de soluciones obtenida correctamente. Salvo con sector "all", cada solución trae slug_ambito (sin ámbito ni sector, el de su primer ámbito; nulo si no tiene ninguno).
      *       500:
      *         description: Error interno del servidor.
      */
diff --git a/app/models/storeModel.ts b/app/models/storeModel.ts
index b037005..735dd18 100644
--- a/app/models/storeModel.ts
+++ b/app/models/storeModel.ts
@@ -610,6 +610,7 @@ export class StoreModel {
      * Obtiene la lista de soluciones desde la base de datos con filtros opcionales.
      * Soporta filtrado por ámbito, sector, ambos o ninguno.
      * - Si ambito='all' y sector='all': devuelve todas las soluciones
+     * - Si ambito='all' y sector='non-specified': devuelve todas las soluciones con el slug_ambito de su primer ámbito
      * - Si ambito específico y sector='non-specified': devuelve soluciones del ámbito
      * - Si ambito='all' y sector específico: devuelve soluciones del sector (storeSolucionesAmbitosSectores) en cualquier ámbito
      * - Si ambito y sector específicos: devuelve soluciones que coinciden con ambos
@@ -627,8 +628,21 @@ export class StoreModel {
             const [rows]: [ItemListSolucion[]] = await db.query(sql);
             return rows;
         }if (ambito === 'all' && sector === 'non-specified') {
+            // Una fila por solución; slug_ambito es el de su primer ámbito para que el enlace no caiga en /soluciones/all
             const [rows]: [ItemListSolucion[]] = await db.query(
-                `SELECT id_solucion, description, subtitle, icon AS uriIcon, slug FROM storeSoluciones`
+                `SELECT
+                    s.id_solucion,
+                    s.description,
+                    s.subtitle,
+                    s.icon AS uriIcon,
+                    s.slug,
+                    (SELECT a.slug
+                        FROM storeSolucionesAmbitos sa
+                        JOIN storeAmbitos a ON a.id_ambito = sa.id_ambito
+                        WHERE sa.id_solucion = s.id_solucion
+                        ORDER BY sa.id_ambito
+                        LIMIT 1) AS slug_ambito
+                FROM storeSoluciones s`
             );
             return rows;
         }else if (ambito !== 'all' && sector === 'non-specified') {
diff --git a/docs/soluciones/specs/soluciones_slug_ambito_spec.md b/docs/soluciones/specs/soluciones_slug_ambito_spec.md
new file mode 100644
index 0000000..6df41fe
--- /dev/null
+++ b/docs/soluciones/specs/soluciones_slug_ambito_spec.md
@@ -0,0 +1,46 @@
+# Especificación Técnica: slug_ambito en la lista de soluciones sin ámbito ni sector
+
+**Proyecto:** `api-store.normapro.app` (ApiNormaproSkellExpress)  
+**Módulo:** Soluciones (`GET /v1/store/listsoluciones`)  
+**Ruta del documento:** `docs/soluciones/specs/soluciones_slug_ambito_spec.md`  
+**Reglas de cumplimiento obligatorio:**  
+- `docs/architecture_rules.md` (Arquitectura Controller-Facade-Model)  
+- `docs/best_practices.md` (Código limpio, cero `any` nuevo)  
+- `docs/anti_vibecoding_rules.md` (Test-first, verificación estricta)  
+
+---
+
+## 1. Contexto
+
+Con `ambito=all` y sin sector (`sector=non-specified`, el valor por defecto), `getListSoluciones` lee solo `storeSoluciones` y no devuelve `slug_ambito`. La store monta el enlace con `slug_ambito ?? "all"`, así que esas soluciones enlazan a `/soluciones/all/<slug>`. Las demás ramas de la consulta ya devuelven `a.slug AS slug_ambito`.
+
+## 2. Reglas
+
+1. Con `ambito=all` y sin sector, cada solución trae `slug_ambito`: el slug de su primer ámbito (menor `id_ambito` en `storeSolucionesAmbitos`).
+2. Se mantiene una fila por solución: una solución con varios ámbitos no sale repetida.
+3. Una solución sin ámbito devuelve `slug_ambito: null` (la store sigue usando `all`).
+4. No cambian el resto de campos (`id_solucion`, `description`, `subtitle`, `uriIcon`, `slug`) ni las otras ramas de la consulta.
+
+## 3. Capas tocadas
+
+- **Tipos:** sin cambios (`ItemListSolucion.slug_ambito?` ya existe).
+- **Modelo:** `app/models/storeModel.ts` (`getListSoluciones`, rama `ambito='all'` y `sector='non-specified'`: subconsulta de `slug_ambito`).
+- **Facade:** sin cambios.
+- **Controlador:** `app/controllers/storeController.ts` (descripción de la respuesta en el bloque `@openapi` de `listsoluciones`).
+- **Rutas:** sin cambios.
+
+## 4. Tests
+
+`tests/integration/listSolucionesRoute.test.ts` (con `db.query` simulado):
+- con `ambito=all` y sin sector, la consulta pide `slug_ambito` a `storeSolucionesAmbitos`/`storeAmbitos` y la respuesta lo devuelve;
+- sin parámetros, también lo pide.
+
+## 5. Verificación
+
+- `npx tsc --noEmit` sin errores.
+- `npm test`: 34 tests en verde (32 anteriores + 2 nuevos), sin aserciones relajadas.
+- Swagger: sin avisos YAML nuevos (los 8 que ya existían en `packscategoria` y `beneficios/{idBeneficio}/packs` no cambian).
+
+## 6. Orden de despliegue
+
+1. API. La store no necesita cambios: ya usa `slug_ambito` cuando viene.
diff --git a/tests/integration/listSolucionesRoute.test.ts b/tests/integration/listSolucionesRoute.test.ts
new file mode 100644
index 0000000..16e0aeb
--- /dev/null
+++ b/tests/integration/listSolucionesRoute.test.ts
@@ -0,0 +1,39 @@
+import request from 'supertest';
+import { app } from '../../app/app';
+import { db } from '../../app/lib/db';
+
+const solucion = {
+    id_solucion: 3,
+    description: 'Análisis de Riesgos y Oportunidades',
+    subtitle: null,
+    uriIcon: 'fas fa-exclamation-triangle',
+    slug: 'analisis-de-riesgos-y-oportunidades',
+    slug_ambito: 'gestion-de-calidad',
+};
+
+describe('List Soluciones Route Integration Tests (GET /v1/store/listsoluciones)', () => {
+    let querySpy: jest.SpyInstance;
+
+    beforeEach(() => {
+        jest.restoreAllMocks();
+        querySpy = jest.spyOn(db, 'query').mockResolvedValue([[solucion], []]);
+    });
+
+    test('con ámbito all y sin sector, la consulta pide slug_ambito y la respuesta lo devuelve', async () => {
+        const response = await request(app).get('/v1/store/listsoluciones?ambito=all');
+
+        expect(response.status).toBe(200);
+        expect(response.body).toEqual([solucion]);
+        expect(querySpy).toHaveBeenCalledTimes(1);
+        const [sql] = querySpy.mock.calls[0];
+        expect(sql).toContain('AS slug_ambito');
+        expect(sql).toContain('storeSolucionesAmbitos');
+        expect(sql).toContain('storeAmbitos');
+    });
+
+    test('sin parámetros, también pide slug_ambito', async () => {
+        await request(app).get('/v1/store/listsoluciones');
+
+        expect(querySpy.mock.calls[0][0]).toContain('AS slug_ambito');
+    });
+});
````

</details>

<details><summary><b>api-store.normapro.app</b> · <code>fix/editor-jwt-scope</code> · 3 ficheros</summary>

- 1e8723f docs: especificación del scope del token del editor
- d76936d fix(api): las rutas del editor rechazan con 401 los tokens sin el scope editor_admin
- 88e6d03 test: el middleware del editor rechaza con 401 los tokens sin el scope editor_admin

````diff
diff --git a/app/middlewares/editorJwt.ts b/app/middlewares/editorJwt.ts
index 2b4f84e..0e0b863 100644
--- a/app/middlewares/editorJwt.ts
+++ b/app/middlewares/editorJwt.ts
@@ -3,6 +3,9 @@ import jwt, { JwtPayload } from 'jsonwebtoken';
 import { Config } from '../types/config';
 import { getConfig } from '../lib/config';
 
+// Scope con el que firma el token el login del editor (EditorAuthController.login)
+const EDITOR_JWT_SCOPE = 'editor_admin';
+
 export interface EditorJwtUser {
     id: number;
     email: string;
@@ -28,6 +31,10 @@ export class EditorJwtMiddleware {
 
         try {
             const decoded = jwt.verify(token, jwtSecret) as JwtPayload;
+            if (decoded.scope !== EDITOR_JWT_SCOPE) {
+                res.status(401).json({ message: 'token sin permisos de editor' });
+                return;
+            }
             req.body.editorUser = {
                 id: Number(decoded.sub),
                 email: String(decoded.email ?? ''),
diff --git a/docs/editor/specs/editor_jwt_scope_spec.md b/docs/editor/specs/editor_jwt_scope_spec.md
new file mode 100644
index 0000000..64b9254
--- /dev/null
+++ b/docs/editor/specs/editor_jwt_scope_spec.md
@@ -0,0 +1,51 @@
+# Especificación Técnica: scope del token del editor
+
+**Proyecto:** `api-store.normapro.app` (ApiNormaproSkellExpress)  
+**Módulo:** Autenticación del editor (`EditorJwtMiddleware`, todas las rutas protegidas del editor)  
+**Ruta del documento:** `docs/editor/specs/editor_jwt_scope_spec.md`  
+**Reglas de cumplimiento obligatorio:**  
+- `docs/architecture_rules.md` (Arquitectura Controller-Facade-Model)  
+- `docs/best_practices.md` (Código limpio, cero `any` nuevo)  
+- `docs/anti_vibecoding_rules.md` (Test-first, verificación estricta)  
+
+---
+
+## 1. Contexto
+
+`EditorJwtMiddleware.verify` comprueba la firma y la caducidad del token, pero no su `scope`. El login del editor (`POST /v1/editor-auth/login`, `EditorAuthController.login`) firma siempre los tokens con `scope: 'editor_admin'` y es el único sitio de la API que emite tokens; cualquier otro token firmado con el mismo secreto entraba en las rutas del editor.
+
+## 2. Reglas
+
+1. El middleware solo deja pasar los tokens con `scope` igual a `editor_admin`.
+2. Un token bien firmado sin `scope` o con otro `scope` → `401` «token sin permisos de editor», sin llegar al controlador.
+3. Sin cabecera `Bearer`, firma inválida o token caducado: sin cambios (`401` «token requerido» / «token invalido o expirado»).
+4. Las sesiones abiertas no se invalidan: el login emite `editor_admin` desde que existe el JWT del editor.
+
+## 3. Capas tocadas
+
+- **Tipos:** sin cambios.
+- **Modelo:** sin cambios.
+- **Facade:** sin cambios.
+- **Controlador:** sin cambios.
+- **Middleware:** `app/middlewares/editorJwt.ts` (comprobación del `scope` tras `jwt.verify`).
+- **Rutas:** sin cambios.
+
+## 4. Tests
+
+`tests/integration/editorJwtScope.test.ts` (con `db.query` simulado, sobre `GET /v1/editor/store/clientes/sectores/:idCliente`):
+- con `scope: 'editor_admin'` responde `200`;
+- sin `scope` responde `401` y no toca la base de datos;
+- con otro `scope` responde `401` y no toca la base de datos;
+- firmado con otro secreto sigue respondiendo `401` «token invalido o expirado».
+
+Los tests que firman tokens del editor a mano deben incluir `scope: 'editor_admin'`, como el login.
+
+## 5. Verificación
+
+- `npx tsc --noEmit` sin errores.
+- `npm test`: 36 tests en verde (32 anteriores + 4 nuevos), sin aserciones relajadas.
+- Swagger: sin cambios en los bloques `@openapi`; sin avisos YAML nuevos (los 8 que ya existían en `packscategoria` y `beneficios/{idBeneficio}/packs` no cambian).
+
+## 6. Orden de despliegue
+
+1. API. El editor no necesita cambios.
diff --git a/tests/integration/editorJwtScope.test.ts b/tests/integration/editorJwtScope.test.ts
new file mode 100644
index 0000000..ce03740
--- /dev/null
+++ b/tests/integration/editorJwtScope.test.ts
@@ -0,0 +1,76 @@
+import request from 'supertest';
+import jwt from 'jsonwebtoken';
+import { app } from '../../app/app';
+import { db } from '../../app/lib/db';
+
+const JWT_SECRET = 'secreto-de-pruebas';
+const editor = { sub: 1, email: 'editor@example.com', nombre: 'Editor' };
+
+describe('Editor JWT Middleware: scope del token (GET /v1/editor/store/clientes/sectores/:idCliente)', () => {
+    let querySpy: jest.SpyInstance;
+    const secretoOriginal = process.env.EDITOR_JWT_SECRET;
+
+    beforeAll(() => {
+        process.env.EDITOR_JWT_SECRET = JWT_SECRET;
+    });
+
+    afterAll(() => {
+        if (secretoOriginal === undefined) {
+            delete process.env.EDITOR_JWT_SECRET;
+        } else {
+            process.env.EDITOR_JWT_SECRET = secretoOriginal;
+        }
+    });
+
+    beforeEach(() => {
+        jest.restoreAllMocks();
+        querySpy = jest.spyOn(db, 'query').mockResolvedValue([[{ id_sector: 4 }], []]);
+    });
+
+    test('con el scope del login del editor (editor_admin) deja pasar', async () => {
+        const token = jwt.sign({ ...editor, scope: 'editor_admin' }, JWT_SECRET);
+
+        const response = await request(app)
+            .get('/v1/editor/store/clientes/sectores/5')
+            .set('Authorization', `Bearer ${token}`);
+
+        expect(response.status).toBe(200);
+        expect(querySpy).toHaveBeenCalledTimes(1);
+    });
+
+    test('un token bien firmado sin scope responde 401 y no toca la base de datos', async () => {
+        const token = jwt.sign(editor, JWT_SECRET);
+
+        const response = await request(app)
+            .get('/v1/editor/store/clientes/sectores/5')
+            .set('Authorization', `Bearer ${token}`);
+
+        expect(response.status).toBe(401);
+        expect(response.body).toEqual({ message: 'token sin permisos de editor' });
+        expect(querySpy).not.toHaveBeenCalled();
+    });
+
+    test('un token bien firmado con otro scope responde 401', async () => {
+        const token = jwt.sign({ ...editor, scope: 'store_user' }, JWT_SECRET);
+
+        const response = await request(app)
+            .get('/v1/editor/store/clientes/sectores/5')
+            .set('Authorization', `Bearer ${token}`);
+
+        expect(response.status).toBe(401);
+        expect(response.body).toEqual({ message: 'token sin permisos de editor' });
+        expect(querySpy).not.toHaveBeenCalled();
+    });
+
+    test('un token firmado con otro secreto sigue respondiendo 401 por firma', async () => {
+        const token = jwt.sign({ ...editor, scope: 'editor_admin' }, 'otro-secreto');
+
+        const response = await request(app)
+            .get('/v1/editor/store/clientes/sectores/5')
+            .set('Authorization', `Bearer ${token}`);
+
+        expect(response.status).toBe(401);
+        expect(response.body).toEqual({ message: 'token invalido o expirado' });
+        expect(querySpy).not.toHaveBeenCalled();
+    });
+});
````

</details>

<details><summary><b>api-store.normapro.app</b> · <code>fix/e5-cors-api-docs</code> · 3 ficheros</summary>

- 3c07b6e docs: spec de CORS y /api-docs según el entorno
- faaf48c fix(api): separa los orígenes CORS de desarrollo y no monta /api-docs en producción
- 0d6f7b1 test: CORS y /api-docs según NODE_ENV (producción no admite orígenes de desarrollo ni sirve /api-docs)

````diff
diff --git a/app/app.ts b/app/app.ts
index 4491831..22de680 100644
--- a/app/app.ts
+++ b/app/app.ts
@@ -17,16 +17,13 @@ const sessionMiddleware = new SessionMiddleware();
 
 const app: express.Application = express();
 
-const allowedOrigins = [
-    'http://localhost:3000',
-    'http://localhost:5174',
+const isProduction = process.env.NODE_ENV === 'production';
+
+const productionOrigins = [
     'https://store.normapro.app',
-    'http://192.168.2.10:3000',
     'https://store.normapro.es',
     'https://www.store.normapro.es',
-    'http://192.168.2.10:5174',
     'https://editor.store.normapro.es',
-    'http://normapro.local:3000', 'http://instituto.local:3000',
     'https://inicie.normapro.es',
     'https://www.inicie.normapro.es',
     'https://institutodeinnovacion.es',
@@ -35,6 +32,17 @@ const allowedOrigins = [
     'https://www.normapro.es'
 ];
 
+// Solo se permiten fuera de producción (NODE_ENV !== 'production')
+const developmentOrigins = [
+    'http://localhost:3000',
+    'http://localhost:5174',
+    'http://192.168.2.10:3000',
+    'http://192.168.2.10:5174',
+    'http://normapro.local:3000', 'http://instituto.local:3000'
+];
+
+const allowedOrigins = isProduction ? productionOrigins : [...productionOrigins, ...developmentOrigins];
+
 const options: cors.CorsOptions = {
     origin: allowedOrigins,
 };
@@ -73,8 +81,11 @@ const swaggerOptions = {
     apis: ['./app/routes/v1/*.ts', './app/controllers/*.ts'],
 };
 
-const swaggerSpec = swaggerJsdoc(swaggerOptions);
-app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
+// La documentación de la API no se expone en producción
+if (!isProduction) {
+    const swaggerSpec = swaggerJsdoc(swaggerOptions);
+    app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
+}
 
 if (process.env.NODE_ENV !== 'test') {
     app.listen(config.api_port, function () {
diff --git a/docs/seguridad/specs/cors_api_docs_spec.md b/docs/seguridad/specs/cors_api_docs_spec.md
new file mode 100644
index 0000000..6d86daa
--- /dev/null
+++ b/docs/seguridad/specs/cors_api_docs_spec.md
@@ -0,0 +1,58 @@
+# Especificación Técnica: CORS y `/api-docs` según el entorno
+
+**Proyecto:** `api-store.normapro.app` (ApiNormaproSkellExpress)  
+**Módulo:** Seguridad (`app/app.ts`: CORS y Swagger UI)  
+**Ruta del documento:** `docs/seguridad/specs/cors_api_docs_spec.md`  
+**Reglas de cumplimiento obligatorio:**  
+- `docs/architecture_rules.md` (Arquitectura Controller-Facade-Model)  
+- `docs/best_practices.md` (Código limpio, cero `any` nuevo)  
+- `docs/anti_vibecoding_rules.md` (Test-first, verificación estricta)  
+
+---
+
+## 1. Contexto
+
+En producción la API aceptaba peticiones desde orígenes de desarrollo (`localhost`, `192.168.2.10`, `*.local`) y exponía Swagger UI en `/api-docs`. Ambas cosas deben existir solo en desarrollo: la lista blanca de CORS de producción se limita a dominios https y la documentación interactiva no se publica.
+
+> **AVISO:** quien consulte `/api-docs` en producción dejará de verlo (responderá `404`). La documentación seguirá disponible en desarrollo (`npm run dev`) y en cualquier entorno con `NODE_ENV` distinto de `production`.
+
+## 2. Reglas
+
+1. Los orígenes se separan en dos listas en `app/app.ts`:
+   - `productionOrigins`: los dominios https (`store.normapro.app`, `store.normapro.es`, `www.store.normapro.es`, `editor.store.normapro.es`, `inicie.normapro.es`, `www.inicie.normapro.es`, `institutodeinnovacion.es`, `www.institutodeinnovacion.es`, `normapro.es`, `www.normapro.es`).
+   - `developmentOrigins`: `http://localhost:3000`, `http://localhost:5174`, `http://192.168.2.10:3000`, `http://192.168.2.10:5174`, `http://normapro.local:3000` y `http://instituto.local:3000`.
+2. Con `NODE_ENV=production` solo se permiten los `productionOrigins`. Con cualquier otro valor se permiten ambas listas.
+3. Un origen no permitido no recibe `Access-Control-Allow-Origin`.
+4. `/api-docs` (y la generación del documento con `swagger-jsdoc`) solo se monta si `NODE_ENV !== 'production'`. En producción responde `404`.
+5. Sin cambios en rutas, controladores, bloques `@openapi` ni en `config.json`.
+
+## 3. Capas tocadas
+
+- **Arranque:** `app/app.ts` (listas de orígenes y montaje condicional de Swagger UI).
+- Tipos, modelos, facades, controladores y rutas: sin cambios.
+
+## 4. Tests
+
+`tests/integration/corsApiDocs.test.ts`. `app.ts` lee `NODE_ENV` al cargarse, así que cada test carga una instancia aislada con `jest.isolateModules`. Fuera de `test`, `app.ts` llama a `listen`; se neutraliza con `jest.spyOn(express.application, 'listen')` para no abrir el puerto.
+
+Producción (`NODE_ENV=production`):
+- `Origin: http://localhost:3000` no recibe `Access-Control-Allow-Origin`;
+- tampoco `localhost:5174`, `192.168.2.10:3000`, `normapro.local:3000` ni `instituto.local:3000`;
+- los dominios de producción reciben `Access-Control-Allow-Origin` con su propio origen;
+- `/api-docs` responde `404`.
+
+Fuera de producción (`NODE_ENV=test`), para no perder el comportamiento de desarrollo:
+- `localhost:3000` y un dominio de producción reciben `Access-Control-Allow-Origin`;
+- un origen en ninguna lista no lo recibe;
+- `/api-docs` responde `200`.
+
+## 5. Verificación
+
+- `npx tsc --noEmit` sin errores.
+- `npm test`: 45 tests en verde (32 anteriores + 13 nuevos), sin aserciones relajadas.
+- Swagger: `swagger-jsdoc` parsea `./app/routes/v1/*.ts` y `./app/controllers/*.ts` igual que antes del cambio (122 rutas y los mismos avisos YAML que ya existían en `main`, sin ninguno nuevo).
+
+## 6. Despliegue
+
+1. Confirmar que ningún cliente usa en producción un origen de desarrollo ni `/api-docs`.
+2. Desplegar la API con `NODE_ENV=production`.
diff --git a/tests/integration/corsApiDocs.test.ts b/tests/integration/corsApiDocs.test.ts
new file mode 100644
index 0000000..8c22b6e
--- /dev/null
+++ b/tests/integration/corsApiDocs.test.ts
@@ -0,0 +1,108 @@
+import request from 'supertest';
+import type { Application } from 'express';
+
+// app.ts lee NODE_ENV al cargarse (CORS y /api-docs), así que cada test carga una instancia aislada con el entorno que necesita.
+const originalNodeEnv = process.env.NODE_ENV;
+
+const loadApp = (nodeEnv: string): Application => {
+    process.env.NODE_ENV = nodeEnv;
+    let loadedApp: Application | undefined;
+
+    jest.isolateModules(() => {
+        // Fuera de 'test', app.ts hace listen al cargarse; se neutraliza para no abrir el puerto de producción.
+        const express: typeof import('express') = require('express');
+        jest.spyOn(express.application, 'listen').mockReturnThis();
+        loadedApp = require('../../app/app').app;
+    });
+
+    if (!loadedApp) {
+        throw new Error('No se pudo cargar app.ts');
+    }
+    return loadedApp;
+};
+
+describe('CORS y /api-docs según el entorno', () => {
+    afterEach(() => {
+        jest.restoreAllMocks();
+        process.env.NODE_ENV = originalNodeEnv;
+    });
+
+    describe('Producción (NODE_ENV=production)', () => {
+        test('no devuelve Access-Control-Allow-Origin para http://localhost:3000', async () => {
+            const app = loadApp('production');
+
+            const response = await request(app).get('/').set('Origin', 'http://localhost:3000');
+
+            expect(response.status).toBe(200);
+            expect(response.headers['access-control-allow-origin']).toBeUndefined();
+        });
+
+        test.each([
+            'http://localhost:5174',
+            'http://192.168.2.10:3000',
+            'http://normapro.local:3000',
+            'http://instituto.local:3000',
+        ])('no devuelve Access-Control-Allow-Origin para el origen de desarrollo %s', async (origin) => {
+            const app = loadApp('production');
+
+            const response = await request(app).get('/').set('Origin', origin);
+
+            expect(response.headers['access-control-allow-origin']).toBeUndefined();
+        });
+
+        test.each([
+            'https://store.normapro.es',
+            'https://editor.store.normapro.es',
+            'https://normapro.es',
+        ])('devuelve Access-Control-Allow-Origin para el dominio de producción %s', async (origin) => {
+            const app = loadApp('production');
+
+            const response = await request(app).get('/').set('Origin', origin);
+
+            expect(response.status).toBe(200);
+            expect(response.headers['access-control-allow-origin']).toBe(origin);
+        });
+
+        test('/api-docs responde 404', async () => {
+            const app = loadApp('production');
+
+            const response = await request(app).get('/api-docs/');
+
+            expect(response.status).toBe(404);
+        });
+    });
+
+    describe('Fuera de producción (NODE_ENV=test)', () => {
+        test('devuelve Access-Control-Allow-Origin para http://localhost:3000', async () => {
+            const app = loadApp('test');
+
+            const response = await request(app).get('/').set('Origin', 'http://localhost:3000');
+
+            expect(response.headers['access-control-allow-origin']).toBe('http://localhost:3000');
+        });
+
+        test('sigue devolviendo Access-Control-Allow-Origin para un dominio de producción', async () => {
+            const app = loadApp('test');
+
+            const response = await request(app).get('/').set('Origin', 'https://store.normapro.es');
+
+            expect(response.headers['access-control-allow-origin']).toBe('https://store.normapro.es');
+        });
+
+        test('no permite un origen que no está en ninguna lista', async () => {
+            const app = loadApp('test');
+
+            const response = await request(app).get('/').set('Origin', 'https://evil.example.com');
+
+            expect(response.headers['access-control-allow-origin']).toBeUndefined();
+        });
+
+        test('/api-docs responde 200', async () => {
+            const app = loadApp('test');
+
+            const response = await request(app).get('/api-docs/');
+
+            expect(response.status).toBe(200);
+        });
+    });
+});
````

</details>

<details><summary><b>api-store.normapro.app</b> · <code>fix/swagger-yaml</code> · 2 ficheros</summary>

- 3db2974 docs(swagger): corregir YAML inválido en los bloques @openapi de packs

````diff
diff --git a/app/controllers/editorStoreController.ts b/app/controllers/editorStoreController.ts
index 35d98a8..29de89b 100644
--- a/app/controllers/editorStoreController.ts
+++ b/app/controllers/editorStoreController.ts
@@ -3456,12 +3456,12 @@ export class EditorStoreController {
      *              type: number
      *            description: ID único del beneficio.
      *      responses:
-     * 200:
-     * description: Listado de IDs de packs recuperado con éxito.
-     * 400:
-     * description: ID de beneficio inválido.
-     * 500:
-     * description: Error interno del servidor.
+     *          200:
+     *              description: Listado de IDs de packs recuperado con éxito.
+     *          400:
+     *              description: ID de beneficio inválido.
+     *          500:
+     *              description: Error interno del servidor.
      */
     public getPacksByBeneficio = async (req: Request, res: Response) => {
         const idBeneficio = Number(req.params.idBeneficio);
diff --git a/app/controllers/storeController.ts b/app/controllers/storeController.ts
index 5458da0..3bb799e 100644
--- a/app/controllers/storeController.ts
+++ b/app/controllers/storeController.ts
@@ -692,10 +692,10 @@ export class StoreController {
      *      description: Devuelve el listado de packs comerciales filtrados por la categoría especificada.
      *      parameters:
      *          - name: categoria
-     *          in: query
-     *          required: false
-     *          description: Categoría para filtrar los packs (por defecto 'all')
-     *          schema:
+     *            in: query
+     *            required: false
+     *            description: Categoría para filtrar los packs (por defecto 'all')
+     *            schema:
      *              type: string
      *      responses:
      *          200:
````

</details>

<details><summary><b>api-store.normapro.app</b> · <code>fix/login-tiempo-constante</code> · 3 ficheros</summary>

- 3a20947 docs: especificación del tiempo constante en el login del editor
- d4b20d8 fix(api): el login del editor compara la contraseña con un hash de relleno cuando el email no existe, para que el tiempo de respuesta no revele qué emails están registrados
- 0f5fda6 test(editor-auth): el login compara la contraseña con un hash de relleno cuando el email no existe

````diff
diff --git a/app/facades/editorAuthFacade.ts b/app/facades/editorAuthFacade.ts
index 72dcd5e..ee51790 100644
--- a/app/facades/editorAuthFacade.ts
+++ b/app/facades/editorAuthFacade.ts
@@ -2,6 +2,10 @@ import bcrypt from 'bcryptjs';
 import { EditorAuthModel } from '../models/editorAuthModel';
 import { EditorUserPublic } from '../types/editorAuth';
 
+// Hash bcrypt de coste 10 de una cadena aleatoria descartada. Cuando el email no existe se compara la
+// contraseña con él para que el login tarde lo mismo y el tiempo de respuesta no revele qué emails existen.
+const DUMMY_PASSWORD_HASH = '$2a$10$oROvtCGemykxc3mDEeF2TeIV/qGT6S05Phgr4Pi6gR3xoNcBr1zS.';
+
 export class EditorAuthFacade {
     /**
      * Comprueba las credenciales de un usuario del editor.
@@ -14,6 +18,7 @@ export class EditorAuthFacade {
         const user = await editorAuthModel.getUserByEmail(email);
 
         if (!user) {
+            await bcrypt.compare(password, DUMMY_PASSWORD_HASH);
             return null;
         }
 
diff --git a/docs/errores/specs/login_editor_tiempo_constante_spec.md b/docs/errores/specs/login_editor_tiempo_constante_spec.md
new file mode 100644
index 0000000..8ff588c
--- /dev/null
+++ b/docs/errores/specs/login_editor_tiempo_constante_spec.md
@@ -0,0 +1,50 @@
+# Especificación Técnica: Tiempo constante en el login del editor
+
+**Proyecto:** `api-store.normapro.app` (ApiNormaproSkellExpress)  
+**Módulo:** Login del editor (`POST /v1/editor-auth/login`)  
+**Ruta del documento:** `docs/errores/specs/login_editor_tiempo_constante_spec.md`  
+**Reglas de cumplimiento obligatorio:**  
+- `docs/architecture_rules.md` (Arquitectura Controller-Facade-Model)  
+- `docs/best_practices.md` (Código limpio, cero `any` nuevo)  
+- `docs/anti_vibecoding_rules.md` (Test-first, verificación estricta)  
+
+---
+
+## 1. Contexto
+
+`EditorAuthFacade.validateCredentials` devolvía `null` en cuanto el email no existía, sin llegar a `bcrypt.compare`. Un email registrado tarda lo que tarda bcrypt (decenas de milisegundos con coste 10); uno inexistente responde casi al instante. Midiendo el tiempo de respuesta del `401` se podía saber qué emails son de editores, aunque el cuerpo sea el mismo.
+
+## 2. Reglas
+
+1. Si el email no existe, la Facade compara la contraseña recibida con un hash bcrypt fijo de relleno (`DUMMY_PASSWORD_HASH`, coste 10, de una cadena aleatoria descartada) y devuelve `null`.
+2. Devuelve `null` aunque esa comparación diera `true`: sin usuario nunca hay login.
+3. La respuesta no cambia: `401 { message: 'credenciales invalidas' }` tanto para email inexistente como para contraseña incorrecta.
+4. El hash de relleno no es un secreto ni una credencial: no abre ninguna cuenta, por eso vive en el código y no en `config.json`.
+5. Si los hashes de los editores se generan con otro coste, el del relleno debe igualarse a ese coste.
+
+## 3. Capas tocadas
+
+- **Tipos:** sin cambios.
+- **Modelo:** sin cambios.
+- **Facade:** `app/facades/editorAuthFacade.ts` (`DUMMY_PASSWORD_HASH` y la comparación cuando no hay usuario).
+- **Controlador:** sin cambios (ni el bloque `@openapi`).
+- **Rutas:** sin cambios.
+
+## 4. Tests
+
+`tests/unit/editorAuthFacade.test.ts`:
+- email inexistente → `bcrypt.compare` se llama una vez con la contraseña y un hash bcrypt de coste 10, y devuelve `null`;
+- email inexistente con `bcrypt.compare` forzado a `true` → sigue devolviendo `null`;
+- email existente y contraseña incorrecta → una sola comparación, con el hash del usuario, y devuelve `null`.
+
+Los tests de `tests/integration/editorAuthRoute.test.ts` no cambian.
+
+## 5. Verificación
+
+- `npx tsc --noEmit` sin errores.
+- `npm test`: 42 tests en verde (39 anteriores + 3 nuevos), sin aserciones relajadas.
+- Swagger: sin cambios en los bloques `@openapi`; al cargar la app siguen los mismos 8 avisos YAML que ya existían.
+
+## 6. Orden de despliegue
+
+1. API. El editor no cambia.
diff --git a/tests/unit/editorAuthFacade.test.ts b/tests/unit/editorAuthFacade.test.ts
new file mode 100644
index 0000000..8c9402e
--- /dev/null
+++ b/tests/unit/editorAuthFacade.test.ts
@@ -0,0 +1,47 @@
+import bcrypt from 'bcryptjs';
+import { EditorAuthFacade } from '../../app/facades/editorAuthFacade';
+import { EditorAuthModel } from '../../app/models/editorAuthModel';
+
+describe('EditorAuthFacade.validateCredentials (Unit Tests)', () => {
+    beforeEach(() => {
+        jest.restoreAllMocks();
+    });
+
+    test('si el email no existe compara igualmente la contraseña con un hash bcrypt de coste 10 y devuelve null', async () => {
+        jest.spyOn(EditorAuthModel.prototype, 'getUserByEmail').mockResolvedValue(null);
+        const compareSpy = jest.spyOn(bcrypt, 'compare');
+
+        const result = await new EditorAuthFacade().validateCredentials('nadie@example.com', 'secreto');
+
+        expect(result).toBeNull();
+        expect(compareSpy).toHaveBeenCalledTimes(1);
+        expect(compareSpy).toHaveBeenCalledWith('secreto', expect.stringMatching(/^\$2[aby]\$10\$[./A-Za-z0-9]{53}$/));
+    });
+
+    test('si el email no existe la contraseña nunca coincide, aunque sea la que dio origen al hash de relleno', async () => {
+        jest.spyOn(EditorAuthModel.prototype, 'getUserByEmail').mockResolvedValue(null);
+        const compareSpy = jest.spyOn(bcrypt, 'compare').mockImplementation(async () => true);
+
+        const result = await new EditorAuthFacade().validateCredentials('nadie@example.com', 'secreto');
+
+        expect(result).toBeNull();
+        expect(compareSpy).toHaveBeenCalledTimes(1);
+    });
+
+    test('si el email existe y la contraseña no coincide compara una sola vez con el hash del usuario y devuelve null', async () => {
+        const passwordHash = bcrypt.hashSync('secreto', 4);
+        jest.spyOn(EditorAuthModel.prototype, 'getUserByEmail').mockResolvedValue({
+            id: 3,
+            nombre: 'Editor',
+            email: 'editor@example.com',
+            password_hash: passwordHash,
+        });
+        const compareSpy = jest.spyOn(bcrypt, 'compare');
+
+        const result = await new EditorAuthFacade().validateCredentials('editor@example.com', 'otra');
+
+        expect(result).toBeNull();
+        expect(compareSpy).toHaveBeenCalledTimes(1);
+        expect(compareSpy).toHaveBeenCalledWith('otra', passwordHash);
+    });
+});
````

</details>

<details><summary><b>editor.store.normapro.app</b> · <code>erratas</code> · 31 ficheros</summary>

- b217a03 fix(textos): el título de cada módulo es el mismo que en el menú lateral
- 890749e fix(textos): tildes que faltaban, «FAQ» en mayúsculas y la etiqueta Video URL en inglés como el resto del esquema
- 9b0849c fix(textos): tildes y eñes en los textos del editor

````diff
diff --git a/src/components/campos/AutoresInformeEditor.tsx b/src/components/campos/AutoresInformeEditor.tsx
index b54c78b..7c6de58 100644
--- a/src/components/campos/AutoresInformeEditor.tsx
+++ b/src/components/campos/AutoresInformeEditor.tsx
@@ -99,7 +99,7 @@ export function AutoresInformeEditor({ value, onChange }: AutoresInformeEditorPr
         className="rounded-lg border border-border px-4 py-2 text-text-secondary hover:bg-surface-hover"
         onClick={addItem}
       >
-        Anadir autor
+        Añadir autor
       </button>
     </div>
   );
diff --git a/src/components/campos/ComponentesJsonEditor.tsx b/src/components/campos/ComponentesJsonEditor.tsx
index ee0040c..85e50b8 100644
--- a/src/components/campos/ComponentesJsonEditor.tsx
+++ b/src/components/campos/ComponentesJsonEditor.tsx
@@ -311,7 +311,7 @@ export function ComponentesJsonEditor({ value, onChange, library }: ComponentesJ
       );
       setFormError(null);
     } catch {
-      setFormError("JSON invalido. Revisa llaves, comas y comillas.");
+      setFormError("JSON inválido. Revisa llaves, comas y comillas.");
     }
   };
 
@@ -326,7 +326,7 @@ export function ComponentesJsonEditor({ value, onChange, library }: ComponentesJ
 
           <div className="h-[36rem] space-y-2 overflow-auto rounded-md border border-border bg-surface-alt p-2">
             {bloques.length === 0 ? (
-              <p className="px-2 py-3 text-sm text-text-muted">No hay componentes anadidos aun.</p>
+              <p className="px-2 py-3 text-sm text-text-muted">No hay componentes añadidos aún.</p>
             ) : (
               bloques.map((bloque, index) => (
                 <div
@@ -372,7 +372,7 @@ export function ComponentesJsonEditor({ value, onChange, library }: ComponentesJ
           <div className="max-h-[36rem] overflow-auto pr-1">
             {filteredLibrary.length === 0 ? (
               <p className="rounded-md border border-border bg-surface-alt px-3 py-4 text-sm text-text-muted">
-                No hay componentes que coincidan con tu busqueda.
+                No hay componentes que coincidan con tu búsqueda.
               </p>
             ) : (
               <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
@@ -383,7 +383,7 @@ export function ComponentesJsonEditor({ value, onChange, library }: ComponentesJ
                         type="button"
                         className="mb-2 block w-full cursor-zoom-in"
                         onClick={() => setPreviewItem(item)}
-                        aria-label={`Ver previsualizacion ampliada de ${item.label}`}
+                        aria-label={`Ver previsualización ampliada de ${item.label}`}
                       >
                         <img
                           src={item.image}
@@ -406,7 +406,7 @@ export function ComponentesJsonEditor({ value, onChange, library }: ComponentesJ
                       className="mt-2 w-full rounded-md bg-accent px-3 py-1.5 text-sm text-white hover:opacity-90"
                       onClick={() => addFromLibrary(item)}
                     >
-                      Anadir
+                      Añadir
                     </button>
                   </div>
                 ))}
@@ -491,14 +491,14 @@ export function ComponentesJsonEditor({ value, onChange, library }: ComponentesJ
             </p>
           ) : (
             <p className="text-xs text-text-muted">
-              Este componente aun no tiene esquema fijo. Recomendado: definir propsSchema en componentLibraries.
+              Este componente aún no tiene esquema fijo. Recomendado: definir propsSchema en componentLibraries.
             </p>
           )}
 
           {!advancedMode ? (
             <div className="space-y-3">
               {fields.length === 0 ? (
-                <p className="text-sm text-text-muted">Este componente no tiene campos todavia.</p>
+                <p className="text-sm text-text-muted">Este componente no tiene campos todavía.</p>
               ) : (
                 fields.map((field, fieldIndex) => {
                   const listEditorKey = `${selected?.tipo}.${field.key}`;
@@ -544,7 +544,7 @@ export function ComponentesJsonEditor({ value, onChange, library }: ComponentesJ
                           setFields(next);
                           commitFieldsToSelected(next);
                         }}
-                        placeholder="Un valor por linea"
+                        placeholder="Un valor por línea"
                       />
                     ) : field.type === "json" ? (
                       selected?.tipo === "DesgraneSection" && field.key === "list" ? (
@@ -586,7 +586,7 @@ export function ComponentesJsonEditor({ value, onChange, library }: ComponentesJ
                               updateField(fieldIndex, parsed, true);
                               setFormError(null);
                             } catch {
-                              setFormError("JSON invalido. Revisa llaves, comas y comillas.");
+                              setFormError("JSON inválido. Revisa llaves, comas y comillas.");
                             }
                           }}
                         />
@@ -598,9 +598,9 @@ export function ComponentesJsonEditor({ value, onChange, library }: ComponentesJ
   "id_data": 3,
   "title": "Biblioteca de componentes",
   "icon": "fa-grid-2-plus",
-  "mainTitle": "Acelera la creacion de flujos utilizando componentes predefinidos",
+  "mainTitle": "Acelera la creación de flujos utilizando componentes predefinidos",
   "subtitle": "Biblioteca de componentes",
-  "description": "Crear flujos desde cero puede ser lento y complejo. NormaPro BPM ofrece una biblioteca de componentes predefinidos, como formularios, aprobaciones y notificaciones, que agilizan la creacion de flujos.\n\nAhorro de tiempo, flujos consistentes y capacidad de implementar rapidamente nuevas iniciativas.",
+  "description": "Crear flujos desde cero puede ser lento y complejo. NormaPro BPM ofrece una biblioteca de componentes predefinidos, como formularios, aprobaciones y notificaciones, que agilizan la creación de flujos.\n\nAhorro de tiempo, flujos consistentes y capacidad de implementar rápidamente nuevas iniciativas.",
   "img": "bibliotecacomponentes.png"
 }`}
                           </p>
diff --git a/src/components/campos/IndiceInformeEditor.tsx b/src/components/campos/IndiceInformeEditor.tsx
index f95af4a..de0fc69 100644
--- a/src/components/campos/IndiceInformeEditor.tsx
+++ b/src/components/campos/IndiceInformeEditor.tsx
@@ -65,7 +65,7 @@ export function IndiceInformeEditor({ value, onChange }: IndiceInformeEditorProp
       {items.map((item, index) => (
         <div key={`indice-item-${index}`} className="space-y-2 rounded-md border border-border p-3">
           <div className="grid gap-2">
-            <label className="text-xs font-bold uppercase text-text-muted">Titulo del bloque</label>
+            <label className="text-xs font-bold uppercase text-text-muted">Título del bloque</label>
             <input
               type="text"
               className="rounded-lg border border-border bg-surface px-3 py-2 text-text-primary"
@@ -75,7 +75,7 @@ export function IndiceInformeEditor({ value, onChange }: IndiceInformeEditorProp
           </div>
 
           <div className="grid gap-2">
-            <label className="text-xs font-bold uppercase text-text-muted">Puntos (uno por linea)</label>
+            <label className="text-xs font-bold uppercase text-text-muted">Puntos (uno por línea)</label>
             <textarea
               className="min-h-24 rounded-lg border border-border bg-surface px-3 py-2 text-text-primary"
               value={item.ul.join('\n')}
@@ -106,7 +106,7 @@ export function IndiceInformeEditor({ value, onChange }: IndiceInformeEditorProp
         className="rounded-lg border border-border px-4 py-2 text-text-secondary hover:bg-surface-hover"
         onClick={addItem}
       >
-        Anadir bloque del indice
+        Añadir bloque del índice
       </button>
     </div>
   );
diff --git a/src/components/campos/RemoteRelationMultiSelector.tsx b/src/components/campos/RemoteRelationMultiSelector.tsx
index 9e4913c..d691ba5 100644
--- a/src/components/campos/RemoteRelationMultiSelector.tsx
+++ b/src/components/campos/RemoteRelationMultiSelector.tsx
@@ -294,7 +294,7 @@ export function RemoteRelationMultiSelector({
       console.error("Error guardando relaciones:", message);
 
       if (message.includes("(401)") || message.includes("(403)")) {
-        setError("No se pudieron guardar las relaciones: sesion expirada o sin permisos.");
+        setError("No se pudieron guardar las relaciones: sesión expirada o sin permisos.");
       } else {
         setError("No se pudieron guardar las relaciones.");
       }
diff --git a/src/components/campos/listEditors/DesgraneListEditor.tsx b/src/components/campos/listEditors/DesgraneListEditor.tsx
index 31ae049..bb0f546 100644
--- a/src/components/campos/listEditors/DesgraneListEditor.tsx
+++ b/src/components/campos/listEditors/DesgraneListEditor.tsx
@@ -38,7 +38,7 @@ export function DesgraneListEditor({ value, onChange }: DesgraneListEditorProps)
   return (
     <div className="space-y-3">
       {list.length === 0 ? (
-        <p className="text-xs text-text-muted">No hay elementos todavia. Pulsa "Anadir elemento".</p>
+        <p className="text-xs text-text-muted">No hay elementos todavía. Pulsa "Añadir elemento".</p>
       ) : (
         list.map((item, itemIndex) => (
           <div key={`desgrane-item-${itemIndex}`} className="rounded-md border border-border bg-surface p-3">
@@ -110,7 +110,7 @@ export function DesgraneListEditor({ value, onChange }: DesgraneListEditorProps)
           onChange(nextList);
         }}
       >
-        Anadir elemento
+        Añadir elemento
       </button>
     </div>
   );
diff --git a/src/components/campos/listEditors/JsonCollectionEditor.tsx b/src/components/campos/listEditors/JsonCollectionEditor.tsx
index 5edae2b..e439fd3 100644
--- a/src/components/campos/listEditors/JsonCollectionEditor.tsx
+++ b/src/components/campos/listEditors/JsonCollectionEditor.tsx
@@ -77,7 +77,7 @@ export function JsonCollectionEditor({ value, onChange, defaultObjectShape, defa
     return (
       <div className="space-y-3">
         {objectItems.length === 0 ? (
-          <p className="text-xs text-text-muted">No hay elementos todavia. Pulsa "Anadir elemento".</p>
+          <p className="text-xs text-text-muted">No hay elementos todavía. Pulsa "Añadir elemento".</p>
         ) : (
           objectItems.map((item, itemIndex) => (
             <div key={`json-obj-item-${itemIndex}`} className="rounded-md border border-border bg-surface p-3">
@@ -212,7 +212,7 @@ export function JsonCollectionEditor({ value, onChange, defaultObjectShape, defa
           className="rounded-md border border-border px-3 py-1.5 text-sm text-text-secondary hover:bg-surface-hover"
           onClick={addObjectItem}
         >
-          Anadir elemento
+          Añadir elemento
         </button>
       </div>
     );
@@ -223,7 +223,7 @@ export function JsonCollectionEditor({ value, onChange, defaultObjectShape, defa
   return (
     <div className="space-y-3">
       {primitiveList.length === 0 ? (
-        <p className="text-xs text-text-muted">No hay valores todavia. Pulsa "Anadir valor".</p>
+        <p className="text-xs text-text-muted">No hay valores todavía. Pulsa "Añadir valor".</p>
       ) : (
         primitiveList.map((item, itemIndex) => (
           <div key={`json-primitive-item-${itemIndex}`} className="flex items-center gap-2">
@@ -264,7 +264,7 @@ export function JsonCollectionEditor({ value, onChange, defaultObjectShape, defa
         className="rounded-md border border-border px-3 py-1.5 text-sm text-text-secondary hover:bg-surface-hover"
         onClick={addPrimitiveItem}
       >
-        Anadir valor
+        Añadir valor
       </button>
     </div>
   );
diff --git a/src/components/shared/Editor.tsx b/src/components/shared/Editor.tsx
index 824f72e..b2cffb5 100644
--- a/src/components/shared/Editor.tsx
+++ b/src/components/shared/Editor.tsx
@@ -321,7 +321,7 @@ export function Editor<T extends object>({ endpoint, saveEndpoint, fields, idEdi
                 value={safeString}
                 onChange={(e) => handleChange(campo.name, e.target.value)}
               >
-                <option value="">Selecciona una opcion</option>
+                <option value="">Selecciona una opción</option>
                 {(campo.options ?? []).map((option: any, index: number) => {
                   const valor = typeof option === 'object' ? option.value : option;
                   const etiqueta = typeof option === 'object' ? option.label : option;
diff --git a/src/config/componentLibraries.ts b/src/config/componentLibraries.ts
index 20b9c88..5c82aa4 100644
--- a/src/config/componentLibraries.ts
+++ b/src/config/componentLibraries.ts
@@ -407,17 +407,17 @@ const LANDING_COMPONENT_LIBRARY_BASE: ComponentLibraryItem[] = [
   { type: "HeroSection2", label: "Hero 2", image: "/previews/heroSection2.png" },
   { type: "ClientCarouselWrapper", label: "Carrusel de clientes", image: "/previews/clientCarouselWrapper.png" },
   { type: "TextSection", label: "Bloque de texto" , image: "/previews/textSection.png"},
-  { type: "VideoSection", label: "Video" , image: "/previews/videoSection.png" },
-  { type: "ClientPerceptionSection", label: "Percepcion cliente", image: "/previews/clientPerceptionSection.png" },
+  { type: "VideoSection", label: "Vídeo" , image: "/previews/videoSection.png" },
+  { type: "ClientPerceptionSection", label: "Percepción cliente", image: "/previews/clientPerceptionSection.png" },
   { type: "CarouselPerceptionsSection", label: "Carrusel percepciones", image: "/previews/carouselPerceptionsSection.png" },
-  { type: "SimpleClientPerceptionSection", label: "Percepcion simple" , image: "/previews/simpleClientPerceptionSection.png" },
-  { type: "CaracteristicasIncorporadas", label: "Caracteristicas incorporadas", image: "/previews/caracteristicasIncorporadas.png" },
-  { type: "ObstaculosYSolucionesSection", label: "Obstaculos y soluciones",  image: "/previews/obstaculosYSolucionesSection.png" },
-  { type: "MovilPortalSection", label: "Seccion movil" , image: "/previews/movilPortalSection.png" },
+  { type: "SimpleClientPerceptionSection", label: "Percepción simple" , image: "/previews/simpleClientPerceptionSection.png" },
+  { type: "CaracteristicasIncorporadas", label: "Características incorporadas", image: "/previews/caracteristicasIncorporadas.png" },
+  { type: "ObstaculosYSolucionesSection", label: "Obstáculos y soluciones",  image: "/previews/obstaculosYSolucionesSection.png" },
+  { type: "MovilPortalSection", label: "Sección móvil" , image: "/previews/movilPortalSection.png" },
   { type: "CertificacionesSection", label: "Certificaciones" , image: "/previews/certificacionesSection.png" },
   { type: "ResumenSection", label: "Resumen"  , image: "/previews/resumenSection.png" },
-  { type: "PresentacionSection", label: "Presentacion"  , image: "/previews/presentacionSection.png" },
-  { type: "PresentacionSection2", label: "Presentacion 2" , image: "/previews/presentacionSection2.png" },
+  { type: "PresentacionSection", label: "Presentación"  , image: "/previews/presentacionSection.png" },
+  { type: "PresentacionSection2", label: "Presentación 2" , image: "/previews/presentacionSection2.png" },
   { type: "ImgTextSection", label: "Imagen + texto"   , image: "/previews/imgTextSection.png" },
   { type: "SideImgTextSection", label: "Imagen lateral derecha" , image: "/previews/sideImgTextSection.png" },
   { type: "SideLeftImgTextSection", label: "Imagen lateral izquierda"   , image: "/previews/sideLeftImgTextSection.png" },
@@ -429,7 +429,7 @@ const LANDING_COMPONENT_LIBRARY_BASE: ComponentLibraryItem[] = [
   { type: "ServiciosSection", label: "Servicios" , image: "/previews/serviciosSection.png" },
   { type: "VentajasSection", label: "Ventajas" , image: "/previews/ventajasSection.png" },
   { type: "EtapasSection", label: "Etapas" , image: "/previews/etapasSection.png" },
-  { type: "MultipleEtapasSection", label: "Multiples etapas", image: "/previews/multipleEtapasSection.png" },
+  { type: "MultipleEtapasSection", label: "Múltiples etapas", image: "/previews/multipleEtapasSection.png" },
   { type: "QuestionsSection", label: "Preguntas", image: "/previews/questionsSection.png" },
   { type: "ClavesSection", label: "Claves", image: "/previews/clavesSection.png" },
   { type: "PorcentajesSection", label: "Porcentajes" , image: "/previews/porcentajesSection.png" },
diff --git a/src/pages/InicioSesionPage.tsx b/src/pages/InicioSesionPage.tsx
index 07ad9dc..06024aa 100644
--- a/src/pages/InicioSesionPage.tsx
+++ b/src/pages/InicioSesionPage.tsx
@@ -65,7 +65,7 @@ export default function InicioSesionPage() {
             <form className="space-y-4" onSubmit={handleSubmit}>
               {hasError && (
                 <div className="rounded-lg border border-red-300 bg-red-50 px-3 py-2 text-sm text-red-700">
-                  No se pudo iniciar sesion.
+                  No se pudo iniciar sesión.
                 </div>
               )}
 
diff --git a/src/pages/modules/ActualidadPage.tsx b/src/pages/modules/ActualidadPage.tsx
index 871706a..d7de492 100644
--- a/src/pages/modules/ActualidadPage.tsx
+++ b/src/pages/modules/ActualidadPage.tsx
@@ -8,10 +8,10 @@ import type { Actualidad } from "../../types/actualidad";
 import type { CampoEsquema } from "../../types/editor";
 
 const ACTUALIDAD_FIELDS: CampoEsquema<Actualidad>[] = [
-  { name: "title", label: "Titulo", type: "text" },
+  { name: "title", label: "Título", type: "text" },
   { name: "slug", label: "Slug", type: "text" },
   { name: "fecha", label: "Fecha", type: "date" },
-  { name: "categoria", label: "Categoria", type: "multiselect", options: ["Destacadas", "Tecnología", "Salud", 'Mediambiente', 'Digitalizacion', 'Formación', 'Industria', 'Seguridad alimentaria'] },
+  { name: "categoria", label: "Categoría", type: "multiselect", options: ["Destacadas", "Tecnología", "Salud", 'Mediambiente', 'Digitalizacion', 'Formación', 'Industria', 'Seguridad alimentaria'] },
   { name: "id_pack", label: "Pack", type: "select" },
   { name: "id_soluciones", label: "Id soluciones", type: "text" },
   { name: "imagen", label: "Imagen", type: "text" },
@@ -72,7 +72,7 @@ export default function ActualidadPage() {
   };
 
   const onDelete = async (id: number | string) => {
-    const confirmar = window.confirm("Vas a eliminar esta noticia. Esta accion no se puede deshacer. ¿Continuar?");
+    const confirmar = window.confirm("Vas a eliminar esta noticia. Esta acción no se puede deshacer. ¿Continuar?");
     if (!confirmar) {
       return;
     }
@@ -103,7 +103,7 @@ export default function ActualidadPage() {
     <>
       <Header 
         title="Actualidad" 
-        subtitle={modo === "listado" ? "Gestion de noticias" : "Editor de noticia"}
+        subtitle={modo === "listado" ? "Gestión de noticias" : "Editor de noticia"}
       />
       
       <main className="p-8">
diff --git a/src/pages/modules/AmbitosPage.tsx b/src/pages/modules/AmbitosPage.tsx
index 75725b8..912d062 100644
--- a/src/pages/modules/AmbitosPage.tsx
+++ b/src/pages/modules/AmbitosPage.tsx
@@ -38,7 +38,7 @@ export default function AmbitosPage() {
   };
 
   const onDelete = async (id: number | string) => {
-    const confirmar = window.confirm("Vas a eliminar este ambito. Esta accion no se puede deshacer y afectará a los recursos asociados. ¿Continuar?");
+    const confirmar = window.confirm("Vas a eliminar este ámbito. Esta acción no se puede deshacer y afectará a los recursos asociados. ¿Continuar?");
     if (!confirmar) {
       return;
     }
@@ -61,15 +61,15 @@ export default function AmbitosPage() {
 
       setReloadKey((prev) => prev + 1);
     } catch {
-      window.alert("No se pudo eliminar el ambito.");
+      window.alert("No se pudo eliminar el ámbito.");
     }
   };
 
   return (
     <>
       <Header 
-        title="Ambitos" 
-        subtitle={modo === "listado" ? "Gestion de ambitos" : "Editor de ambito"}
+        title="Ámbitos" 
+        subtitle={modo === "listado" ? "Gestión de ámbitos" : "Editor de ámbito"}
       />
       
       <main className="p-8">
diff --git a/src/pages/modules/AplicacionContenidoPage.tsx b/src/pages/modules/AplicacionContenidoPage.tsx
index 274d527..a742485 100644
--- a/src/pages/modules/AplicacionContenidoPage.tsx
+++ b/src/pages/modules/AplicacionContenidoPage.tsx
@@ -9,8 +9,8 @@ export default function AplicacionContenidoPage() {
     <LandingContenidoEditor
       id={id ?? null}
       title="Editor de contenido"
-      subtitle="Edicion visual de bloques de la aplicacion"
-      itemLabel="Aplicacion"
+      subtitle="Edición visual de bloques de la aplicación"
+      itemLabel="Aplicación"
       backTo="/aplicaciones"
       backLabel="Volver a aplicaciones"
       endpoint={API_ENDPOINTS.APLICACIONES}
diff --git a/src/pages/modules/AplicacionesPage.tsx b/src/pages/modules/AplicacionesPage.tsx
index 9ff8015..e8cac6a 100644
--- a/src/pages/modules/AplicacionesPage.tsx
+++ b/src/pages/modules/AplicacionesPage.tsx
@@ -41,7 +41,7 @@ export default function AplicacionesPage() {
 
   const abrirEditorContenido = () => {
     if (idEdicion === null) {
-      window.alert("Primero crea y guarda la aplicacion. Luego podras editar su contenido.");
+      window.alert("Primero crea y guarda la aplicación. Luego podrás editar su contenido.");
       return;
     }
 
@@ -49,7 +49,7 @@ export default function AplicacionesPage() {
   };
 
   const onDelete = async (id: number | string) => {
-    const confirmar = window.confirm("Vas a eliminar esta aplicacion. Esta accion no se puede deshacer. ¿Continuar?");
+    const confirmar = window.confirm("Vas a eliminar esta aplicación. Esta acción no se puede deshacer. ¿Continuar?");
     if (!confirmar) {
       return;
     }
@@ -72,7 +72,7 @@ export default function AplicacionesPage() {
 
       setReloadKey((prev) => prev + 1);
     } catch {
-      window.alert("No se pudo eliminar la aplicacion.");
+      window.alert("No se pudo eliminar la aplicación.");
     }
   };
 
@@ -80,7 +80,7 @@ export default function AplicacionesPage() {
     <>
       <Header 
         title="Aplicaciones" 
-        subtitle={modo === "listado" ? "Gestion de aplicaciones" : "Editor de aplicación"}
+        subtitle={modo === "listado" ? "Gestión de aplicaciones" : "Editor de aplicación"}
       />
       
       <main className="p-8">
diff --git a/src/pages/modules/BeneficiosPage.tsx b/src/pages/modules/BeneficiosPage.tsx
index 2721662..a8849f3 100644
--- a/src/pages/modules/BeneficiosPage.tsx
+++ b/src/pages/modules/BeneficiosPage.tsx
@@ -46,7 +46,7 @@ export default function BeneficiosPage() {
   };
 
   const onDelete = async (id: number | string) => {
-    const confirmar = window.confirm("Vas a eliminar este beneficio. Esta accion no se puede deshacer y afectará a los recursos asociados. ¿Continuar?");
+    const confirmar = window.confirm("Vas a eliminar este beneficio. Esta acción no se puede deshacer y afectará a los recursos asociados. ¿Continuar?");
     if (!confirmar) {
       return;
     }
@@ -69,7 +69,7 @@ export default function BeneficiosPage() {
 
       setReloadKey((prev) => prev + 1);
     } catch {
-      window.alert("No se pudo eliminar el ambito.");
+      window.alert("No se pudo eliminar el ámbito.");
     }
   };
 
@@ -77,7 +77,7 @@ export default function BeneficiosPage() {
     <>
       <Header
         title="Beneficios"
-        subtitle={modo === "listado" ? "Gestion de beneficios" : "Editor de beneficio"}
+        subtitle={modo === "listado" ? "Gestión de beneficios" : "Editor de beneficio"}
       />
 
       <main className="p-8">
diff --git a/src/pages/modules/CaracteristicaPage.tsx b/src/pages/modules/CaracteristicaPage.tsx
index 606b27b..8c58cf1 100644
--- a/src/pages/modules/CaracteristicaPage.tsx
+++ b/src/pages/modules/CaracteristicaPage.tsx
@@ -9,7 +9,7 @@ import { getEditorToken } from "../../auth/session";
 import { RemoteRelationMultiSelector } from "../../components/campos/RemoteRelationMultiSelector";
 
 const CARACTERISTICA_FIELDS: CampoEsquema<Caracteristica>[] = [
-  { name: "description", label: "Caracteristica", type: "textarea" },
+  { name: "description", label: "Característica", type: "textarea" },
 ];
 
 export default function ProblemasPage() {
@@ -45,7 +45,7 @@ export default function ProblemasPage() {
   };
 
   const onDelete = async (id: number | string) => {
-    const confirmar = window.confirm("Vas a eliminar esta caracteristica. Esta accion no se puede deshacer. ¿Continuar?");
+    const confirmar = window.confirm("Vas a eliminar esta característica. Esta acción no se puede deshacer. ¿Continuar?");
     if (!confirmar) {
       return;
     }
@@ -68,15 +68,15 @@ export default function ProblemasPage() {
 
       setReloadKey((prev) => prev + 1);
     } catch {
-      window.alert("No se pudo eliminar el caracteristica.");
+      window.alert("No se pudo eliminar la característica.");
     }
   };
 
   return (
     <>
       <Header
-        title="Caracteristica"
-        subtitle={modo === "listado" ? "Gestion de caracteristica" : "Editor de caracteristica"}
+        title="Características"
+        subtitle={modo === "listado" ? "Gestión de características" : "Editor de característica"}
       />
 
       <main className="p-8">
@@ -103,7 +103,7 @@ export default function ProblemasPage() {
                   <RemoteRelationMultiSelector
                     title="Packs relacionados"
                     description="Selecciona los packs que quieras asociar a esta característica."
-                    createModeMessage="Guarda la característica primero para poder relacionarlo con packs."
+                    createModeMessage="Guarda la característica primero para poder relacionarla con packs."
                     entityId={idCaracteristicaActual}
                     catalogEndpoint={`${API_ENDPOINTS.PACKS_EDITOR_READ}`}
                     relationEndpointBase={`${API_ENDPOINTS.CARACTERISTICAS_EDITOR}/packs`}
@@ -118,7 +118,7 @@ export default function ProblemasPage() {
                   <RemoteRelationMultiSelector
                     title="Soluciones-Ámbitos asociadas"
                     description="Selecciona las soluciones por ámbito que aplican a esta característica."
-                    createModeMessage="Guarda la característica primero para poder relacionarlo con soluciones-ámbitos."
+                    createModeMessage="Guarda la característica primero para poder relacionarla con soluciones-ámbitos."
                     entityId={idCaracteristicaActual}
                     catalogEndpoint={`${API_ENDPOINTS.SOLUCIONES_EDITOR_READ}/soluciones-ambitos`}
                     relationEndpointBase={`${API_ENDPOINTS.CARACTERISTICAS_EDITOR}/soluciones-ambitos`}
@@ -146,7 +146,7 @@ export default function ProblemasPage() {
                   <RemoteRelationMultiSelector
                     title="Soluciones-Ámbitos-Sectores asociadas"
                     description="Selecciona las soluciones por ámbito y sector que aplican a esta característica."
-                    createModeMessage="Guarda la característica primero para poder relacionarlo con soluciones-ámbitos-sectores."
+                    createModeMessage="Guarda la característica primero para poder relacionarla con soluciones-ámbitos-sectores."
                     entityId={idCaracteristicaActual}
                     catalogEndpoint={`${API_ENDPOINTS.SOLUCIONES_EDITOR_READ}/soluciones-ambitos-sectores`}
                     relationEndpointBase={`${API_ENDPOINTS.CARACTERISTICAS_EDITOR}/soluciones-ambitos-sectores`}
diff --git a/src/pages/modules/CasosDeUsoPage.tsx b/src/pages/modules/CasosDeUsoPage.tsx
index 0550244..c0dff87 100644
--- a/src/pages/modules/CasosDeUsoPage.tsx
+++ b/src/pages/modules/CasosDeUsoPage.tsx
@@ -44,7 +44,7 @@ export default function CasosDeUsoPage() {
   };
 
   const onDelete = async (id: number | string) => {
-    const confirmar = window.confirm("Vas a eliminar este caso de uso. Esta accion no se puede deshacer. ¿Continuar?");
+    const confirmar = window.confirm("Vas a eliminar este caso de uso. Esta acción no se puede deshacer. ¿Continuar?");
     if (!confirmar) {
       return;
     }
@@ -74,8 +74,8 @@ export default function CasosDeUsoPage() {
   return (
     <>
       <Header 
-        title="Casos de usos" 
-        subtitle={modo === "listado" ? "Gestion de casos de uso" : "Editor de caso de uso"}
+        title="Casos de uso" 
+        subtitle={modo === "listado" ? "Gestión de casos de uso" : "Editor de caso de uso"}
       />
       
       <main className="p-8">
diff --git a/src/pages/modules/ClientePage.tsx b/src/pages/modules/ClientePage.tsx
index 6ccd0ab..717b40e 100644
--- a/src/pages/modules/ClientePage.tsx
+++ b/src/pages/modules/ClientePage.tsx
@@ -41,7 +41,7 @@ export default function ClientesPage() {
   };
 
   const onDelete = async (id: number | string) => {
-    const confirmar = window.confirm("Vas a eliminar este cliente. Esta accion no se puede deshacer y afectara a los recursos relacionados. ¿Continuar?");
+    const confirmar = window.confirm("Vas a eliminar este cliente. Esta acción no se puede deshacer y afectará a los recursos relacionados. ¿Continuar?");
     if (!confirmar) {
       return;
     }
@@ -72,7 +72,7 @@ export default function ClientesPage() {
     <>
       <Header 
         title="Clientes" 
-        subtitle={modo === "listado" ? "Gestion de clientes" : "Editor de cliente"}
+        subtitle={modo === "listado" ? "Gestión de clientes" : "Editor de cliente"}
       />
       
       <main className="p-8">
diff --git a/src/pages/modules/ConsultoriaContenidoPage.tsx b/src/pages/modules/ConsultoriaContenidoPage.tsx
index 025af26..a5bb716 100644
--- a/src/pages/modules/ConsultoriaContenidoPage.tsx
+++ b/src/pages/modules/ConsultoriaContenidoPage.tsx
@@ -9,10 +9,10 @@ export default function ConsultoriaContenidoPage() {
     <LandingContenidoEditor
       id={id ?? null}
       title="Editor de contenido"
-      subtitle="Edicion visual de bloques de la consultoria"
-      itemLabel="Consultoria"
+      subtitle="Edición visual de bloques de la consultoría"
+      itemLabel="Consultoría"
       backTo="/consultorias"
-      backLabel="Volver a consultorias"
+      backLabel="Volver a consultorías"
       endpoint={API_ENDPOINTS.CONSULTORIA_EDITOR_READ}
       saveEndpoint={API_ENDPOINTS.CONSULTORIA_EDITOR}
       contentField="contenidos"
diff --git a/src/pages/modules/ConsultoriasPage.tsx b/src/pages/modules/ConsultoriasPage.tsx
index b921bc7..5ef4ffa 100644
--- a/src/pages/modules/ConsultoriasPage.tsx
+++ b/src/pages/modules/ConsultoriasPage.tsx
@@ -41,7 +41,7 @@ export default function ConsultoriasPage() {
 
   const abrirEditorContenido = () => {
     if (idEdicion === null) {
-      window.alert("Primero crea y guarda la consultoria. Luego podras editar su contenido.");
+      window.alert("Primero crea y guarda la consultoría. Luego podrás editar su contenido.");
       return;
     }
 
@@ -49,7 +49,7 @@ export default function ConsultoriasPage() {
   };
 
   const onDelete = async (id: number | string) => {
-    const confirmar = window.confirm("Vas a eliminar esta consultoria. Esta accion no se puede deshacer. ¿Continuar?");
+    const confirmar = window.confirm("Vas a eliminar esta consultoría. Esta acción no se puede deshacer. ¿Continuar?");
     if (!confirmar) {
       return;
     }
@@ -72,15 +72,15 @@ export default function ConsultoriasPage() {
 
       setReloadKey((prev) => prev + 1);
     } catch {
-      window.alert("No se pudo eliminar la consultoria.");
+      window.alert("No se pudo eliminar la consultoría.");
     }
   };
 
   return (
     <>
       <Header 
-        title="Consultoria" 
-        subtitle={modo === "listado" ? "Gestion de consultorias" : "Editor de consultoria"}
+        title="Consultorías" 
+        subtitle={modo === "listado" ? "Gestión de consultorías" : "Editor de consultoría"}
       />
       
       <main className="p-8">
diff --git a/src/pages/modules/EventosPage.tsx b/src/pages/modules/EventosPage.tsx
index 9ad20e3..f723c33 100644
--- a/src/pages/modules/EventosPage.tsx
+++ b/src/pages/modules/EventosPage.tsx
@@ -38,7 +38,7 @@ export default function EventosPage() {
   };
 
   const onDelete = async (id: number | string) => {
-    const confirmar = window.confirm("Vas a eliminar este evento. Esta accion no se puede deshacer. ¿Continuar?");
+    const confirmar = window.confirm("Vas a eliminar este evento. Esta acción no se puede deshacer. ¿Continuar?");
     if (!confirmar) {
       return;
     }
@@ -69,7 +69,7 @@ export default function EventosPage() {
     <>
       <Header 
         title="Eventos" 
-        subtitle={modo === "listado" ? "Gestion de eventos" : "Editor de evento"}
+        subtitle={modo === "listado" ? "Gestión de eventos" : "Editor de evento"}
       />
       
       <main className="p-8">
diff --git a/src/pages/modules/FaqPage.tsx b/src/pages/modules/FaqPage.tsx
index 66f7faa..96e6159 100644
--- a/src/pages/modules/FaqPage.tsx
+++ b/src/pages/modules/FaqPage.tsx
@@ -45,7 +45,7 @@ export default function FaqPage() {
   };
 
   const onDelete = async (id: number | string) => {
-    const confirmar = window.confirm("Vas a eliminar este faq. Esta accion no se puede deshacer. ¿Continuar?");
+    const confirmar = window.confirm("Vas a eliminar esta FAQ. Esta acción no se puede deshacer. ¿Continuar?");
     if (!confirmar) {
       return;
     }
@@ -68,15 +68,15 @@ export default function FaqPage() {
 
       setReloadKey((prev) => prev + 1);
     } catch {
-      window.alert("No se pudo eliminar la faq.");
+      window.alert("No se pudo eliminar la FAQ.");
     }
   };
 
   return (
     <>
       <Header 
-        title="Faq" 
-        subtitle={modo === "listado" ? "Gestion de faq" : "Editor de faq"}
+        title="FAQ" 
+        subtitle={modo === "listado" ? "Gestión de FAQ" : "Editor de FAQ"}
       />
       
       <main className="p-8">
@@ -102,8 +102,8 @@ export default function FaqPage() {
                 <div className="space-y-4">
                   <RemoteRelationMultiSelector
                     title="Packs relacionados"
-                    description="Selecciona los packs que quieras asociar a esta faq."
-                    createModeMessage="Guarda la faq primero para poder relacionarlo con packs."
+                    description="Selecciona los packs que quieras asociar a esta FAQ."
+                    createModeMessage="Guarda la FAQ primero para poder relacionarla con packs."
                     entityId={idFaqActual}
                     catalogEndpoint={`${API_ENDPOINTS.PACKS_EDITOR_READ}`}
                     relationEndpointBase={`${API_ENDPOINTS.FAQ_EDITOR}/packs`}
@@ -117,8 +117,8 @@ export default function FaqPage() {
 
                   <RemoteRelationMultiSelector
                     title="Soluciones-Ámbitos asociadas"
-                    description="Selecciona las soluciones por ámbito que aplican a esta faq."
-                    createModeMessage="Guarda la faq primero para poder relacionarlo con soluciones-ámbitos."
+                    description="Selecciona las soluciones por ámbito que aplican a esta FAQ."
+                    createModeMessage="Guarda la FAQ primero para poder relacionarla con soluciones-ámbitos."
                     entityId={idFaqActual}
                     catalogEndpoint={`${API_ENDPOINTS.SOLUCIONES_EDITOR_READ}/soluciones-ambitos`}
                     relationEndpointBase={`${API_ENDPOINTS.FAQ_EDITOR}/soluciones-ambitos`}
@@ -145,8 +145,8 @@ export default function FaqPage() {
 
                   <RemoteRelationMultiSelector
                     title="Soluciones-Ámbitos-Sectores asociadas"
-                    description="Selecciona las soluciones por ámbito y sector que aplican a esta faq."
-                    createModeMessage="Guarda la faq primero para poder relacionarlo con soluciones-ámbitos-sectores."
+                    description="Selecciona las soluciones por ámbito y sector que aplican a esta FAQ."
+                    createModeMessage="Guarda la FAQ primero para poder relacionarla con soluciones-ámbitos-sectores."
                     entityId={idFaqActual}
                     catalogEndpoint={`${API_ENDPOINTS.SOLUCIONES_EDITOR_READ}/soluciones-ambitos-sectores`}
                     relationEndpointBase={`${API_ENDPOINTS.FAQ_EDITOR}/soluciones-ambitos-sectores`}
diff --git a/src/pages/modules/HistoriaContenidoPage.tsx b/src/pages/modules/HistoriaContenidoPage.tsx
index 6d3f04d..e5ac678 100644
--- a/src/pages/modules/HistoriaContenidoPage.tsx
+++ b/src/pages/modules/HistoriaContenidoPage.tsx
@@ -9,7 +9,7 @@ export default function HistoriaContenidoPage() {
     <LandingContenidoEditor
       id={id ?? null}
       title="Editor de contenido"
-      subtitle="Edicion visual de bloques de la historia"
+      subtitle="Edición visual de bloques de la historia"
       itemLabel="Historia"
       backTo="/historias"
       backLabel="Volver a historias"
diff --git a/src/pages/modules/HistoriasPage.tsx b/src/pages/modules/HistoriasPage.tsx
index 26ea079..ba695f7 100644
--- a/src/pages/modules/HistoriasPage.tsx
+++ b/src/pages/modules/HistoriasPage.tsx
@@ -73,7 +73,7 @@ export default function HistoriasClientesPage() {
 
   const abrirEditorContenido = () => {
     if (idEdicion === null) {
-      window.alert("Primero crea y guarda la historia. Luego podras editar su contenido.");
+      window.alert("Primero crea y guarda la historia. Luego podrás editar su contenido.");
       return;
     }
 
@@ -81,7 +81,7 @@ export default function HistoriasClientesPage() {
   };
 
   const onDelete = async (id: number | string) => {
-    const confirmar = window.confirm("Vas a eliminar esta historia. Esta accion no se puede deshacer. ¿Continuar?");
+    const confirmar = window.confirm("Vas a eliminar esta historia. Esta acción no se puede deshacer. ¿Continuar?");
     if (!confirmar) {
       return;
     }
@@ -111,8 +111,8 @@ export default function HistoriasClientesPage() {
   return (
     <>
       <Header 
-        title="Historia con Clientes" 
-        subtitle={modo === "listado" ? "Gestion de historias con clientes" : "Editor de historia con cliente"}
+        title="Historias" 
+        subtitle={modo === "listado" ? "Gestión de historias con clientes" : "Editor de historia con cliente"}
       />
       
       <main className="p-8">
diff --git a/src/pages/modules/InformesPage.tsx b/src/pages/modules/InformesPage.tsx
index d25a758..af6ce5f 100644
--- a/src/pages/modules/InformesPage.tsx
+++ b/src/pages/modules/InformesPage.tsx
@@ -8,14 +8,14 @@ import { Editor } from "../../components/shared/Editor";
 import { getEditorToken } from "../../auth/session";
 
 const INFORME_FIELDS: CampoEsquema<Informe>[] = [
-  { name: "titulo", label: "Titulo", type: "text" },
+  { name: "titulo", label: "Título", type: "text" },
   { name: "slug", label: "Slug", type: "text" },
-  { name: "categoria", label: "Categoria", type: "text" },
+  { name: "categoria", label: "Categoría", type: "text" },
   { name: "textoDescarga", label: "Texto descarga", type: "text" },
   { name: "imgPortada", label: "Imagen portada", type: "text" },
   { name: "imgInforme", label: "Imagen informe", type: "text" },
   { name: "prologo", label: "Contenido del informe", type: "contenido_informe" },
-  { name: "indice", label: "Indice", type: "indice_informe" },
+  { name: "indice", label: "Índice", type: "indice_informe" },
   { name: "responsables", label: "Autores", type: "autores_informe" },
 ];
 
@@ -43,7 +43,7 @@ export default function InformesPage() {
   };
 
   const onDelete = async (id: number | string) => {
-    const confirmar = window.confirm("Vas a eliminar este informe. Esta accion no se puede deshacer. ¿Continuar?");
+    const confirmar = window.confirm("Vas a eliminar este informe. Esta acción no se puede deshacer. ¿Continuar?");
     if (!confirmar) {
       return;
     }
@@ -73,8 +73,8 @@ export default function InformesPage() {
   return (
     <>
       <Header 
-        title="Informe" 
-        subtitle={modo === "listado" ? "Gestion de informes" : "Editor de informe"}
+        title="Informes" 
+        subtitle={modo === "listado" ? "Gestión de informes" : "Editor de informe"}
       />
       
       <main className="p-8">
diff --git a/src/pages/modules/PacksPage.tsx b/src/pages/modules/PacksPage.tsx
index d01c91b..1a8d932 100644
--- a/src/pages/modules/PacksPage.tsx
+++ b/src/pages/modules/PacksPage.tsx
@@ -112,7 +112,7 @@ export default function PacksPage() {
   };
 
   const onDelete = async (id: number | string) => {
-    const confirmar = window.confirm("Vas a eliminar este pack. Esta accion no se puede deshacer. ¿Continuar?");
+    const confirmar = window.confirm("Vas a eliminar este pack. Esta acción no se puede deshacer. ¿Continuar?");
     if (!confirmar) {
       return;
     }
@@ -143,7 +143,7 @@ export default function PacksPage() {
     <>
       <Header
         title="Packs"
-        subtitle={modo === "listado" ? "Gestion de packs" : "Editor de pack"}
+        subtitle={modo === "listado" ? "Gestión de packs" : "Editor de pack"}
       />
       <main className="p-8">
         <div className="rounded-2xl border border-border bg-surface p-8 shadow-sm">
diff --git a/src/pages/modules/ProblemasPage.tsx b/src/pages/modules/ProblemasPage.tsx
index 5c11be6..74a422b 100644
--- a/src/pages/modules/ProblemasPage.tsx
+++ b/src/pages/modules/ProblemasPage.tsx
@@ -44,7 +44,7 @@ export default function ProblemasPage() {
   };
 
   const onDelete = async (id: number | string) => {
-    const confirmar = window.confirm("Vas a eliminar este problema. Esta accion no se puede deshacer. ¿Continuar?");
+    const confirmar = window.confirm("Vas a eliminar este problema. Esta acción no se puede deshacer. ¿Continuar?");
     if (!confirmar) {
       return;
     }
@@ -75,7 +75,7 @@ export default function ProblemasPage() {
     <>
       <Header 
         title="Problemas" 
-        subtitle={modo === "listado" ? "Gestion de problemas" : "Editor de problema"}
+        subtitle={modo === "listado" ? "Gestión de problemas" : "Editor de problema"}
       />
       
       <main className="p-8">
@@ -100,7 +100,7 @@ export default function ProblemasPage() {
               extraBeforeActions={(
                 <div className="space-y-4">
                   <RemoteRelationMultiSelector
-                  title="Soluciones relacionados"
+                  title="Soluciones relacionadas"
                   description="Selecciona las soluciones que quieras asociar a este problema."
                   createModeMessage="Guarda el problema primero para poder relacionarlo con soluciones."
                   entityId={idProblemaActual}
diff --git a/src/pages/modules/SectoresPage.tsx b/src/pages/modules/SectoresPage.tsx
index 75b6442..55784c4 100644
--- a/src/pages/modules/SectoresPage.tsx
+++ b/src/pages/modules/SectoresPage.tsx
@@ -43,7 +43,7 @@ export default function SectoresPage() {
   };
 
   const onDelete = async (id: number | string) => {
-    const confirmar = window.confirm("Vas a eliminar este sector. Esta accion no se puede deshacer y afectará a los recursos asociados. ¿Continuar?");
+    const confirmar = window.confirm("Vas a eliminar este sector. Esta acción no se puede deshacer y afectará a los recursos asociados. ¿Continuar?");
     if (!confirmar) {
       return;
     }
@@ -74,7 +74,7 @@ export default function SectoresPage() {
     <>
       <Header 
         title="Sectores" 
-        subtitle={modo === "listado" ? "Gestion de sectores" : "Editor de sector"}
+        subtitle={modo === "listado" ? "Gestión de sectores" : "Editor de sector"}
       />
       
       <main className="p-8">
diff --git a/src/pages/modules/SolucionesAmbitosPage.tsx b/src/pages/modules/SolucionesAmbitosPage.tsx
index 502311e..730475b 100644
--- a/src/pages/modules/SolucionesAmbitosPage.tsx
+++ b/src/pages/modules/SolucionesAmbitosPage.tsx
@@ -10,7 +10,7 @@ import { RemoteRelationMultiSelector } from "../../components/campos/RemoteRelat
 
 const SOLUCIONAMBITO_FIELDS: CampoEsquema<Solucion>[] = [
   { name: "id_solucion", label: "Solución", type: "select", options: [] },
-  { name: "id_ambito", label: "Ambito", type: "select", options: [] },
+  { name: "id_ambito", label: "Ámbito", type: "select", options: [] },
   { name: "description", label: "Nombre", type: "text" },
   { name: "title", label: "Título", type: "text" },
   { name: "subtitle", label: "Subtítulo", type: "text" },
@@ -114,7 +114,7 @@ export default function SolucionesPage() {
     if (!item) return;
 
     const compositeId = `${item.id_solucion}-${item.id_ambito}`;
-    const confirmar = window.confirm("Vas a eliminar esta solución. Esta accion no se puede deshacer y afectará a los recursos asociados. ¿Continuar?");
+    const confirmar = window.confirm("Vas a eliminar esta solución. Esta acción no se puede deshacer y afectará a los recursos asociados. ¿Continuar?");
     if (!confirmar) return;
 
     const token = getEditorToken();
@@ -134,8 +134,8 @@ export default function SolucionesPage() {
   return (
     <>
       <Header
-        title="Soluciones-Ambitos"
-        subtitle={modo === "listado" ? "Gestion de soluciones-ambitos" : "Editor de solución-ambito"}
+        title="Soluciones-Ámbitos"
+        subtitle={modo === "listado" ? "Gestión de soluciones-ámbitos" : "Editor de solución-ámbito"}
       />
 
       <main className="p-8">
diff --git a/src/pages/modules/SolucionesAmbitosSectoresPage.tsx b/src/pages/modules/SolucionesAmbitosSectoresPage.tsx
index 97f132f..028ae9b 100644
--- a/src/pages/modules/SolucionesAmbitosSectoresPage.tsx
+++ b/src/pages/modules/SolucionesAmbitosSectoresPage.tsx
@@ -10,7 +10,7 @@ import { RemoteRelationMultiSelector } from "../../components/campos/RemoteRelat
 
 const SOLUCIONAMBITOSECTOR_FIELDS: CampoEsquema<Solucion>[] = [
   { name: "id_solucion", label: "Solución", type: "select", options: [] },
-  { name: "id_ambito", label: "Ambito", type: "select", options: [] },
+  { name: "id_ambito", label: "Ámbito", type: "select", options: [] },
   { name: "id_sector", label: "Sector", type: "select", options: [] },
   { name: "description", label: "Nombre", type: "text" },
   { name: "title", label: "Título", type: "text" },
@@ -127,7 +127,7 @@ export default function SolucionesPage() {
     if (!item) return;
 
     const compositeId = `${item.id_solucion}-${item.id_ambito}-${item.id_sector}`;
-    const confirmar = window.confirm("Vas a eliminar esta solución. Esta accion no se puede deshacer y afectará a los recursos asociados. ¿Continuar?");
+    const confirmar = window.confirm("Vas a eliminar esta solución. Esta acción no se puede deshacer y afectará a los recursos asociados. ¿Continuar?");
     if (!confirmar) return;
 
     const token = getEditorToken();
@@ -147,8 +147,8 @@ export default function SolucionesPage() {
   return (
     <>
       <Header
-        title="Soluciones-Ambitos-Sectores"
-        subtitle={modo === "listado" ? "Gestion de soluciones-ambitos-sectores" : "Editor de solución-ambito-sector"}
+        title="Soluciones-Ámbitos-Sectores"
+        subtitle={modo === "listado" ? "Gestión de soluciones-ámbitos-sectores" : "Editor de solución-ámbito-sector"}
       />
 
       <main className="p-8">
diff --git a/src/pages/modules/SolucionesPage.tsx b/src/pages/modules/SolucionesPage.tsx
index 16b6953..969ae36 100644
--- a/src/pages/modules/SolucionesPage.tsx
+++ b/src/pages/modules/SolucionesPage.tsx
@@ -66,7 +66,7 @@ export default function SolucionesPage() {
   };
 
   const onDelete = async (id: number | string) => {
-    const confirmar = window.confirm("Vas a eliminar esta solución. Esta accion no se puede deshacer y afectará a los recursos asociados. ¿Continuar?");
+    const confirmar = window.confirm("Vas a eliminar esta solución. Esta acción no se puede deshacer y afectará a los recursos asociados. ¿Continuar?");
     if (!confirmar) {
       return;
     }
@@ -97,7 +97,7 @@ export default function SolucionesPage() {
     <>
       <Header 
         title="Soluciones" 
-        subtitle={modo === "listado" ? "Gestion de soluciones" : "Editor de solución"}
+        subtitle={modo === "listado" ? "Gestión de soluciones" : "Editor de solución"}
       />
       
       <main className="p-8">
diff --git a/src/pages/modules/TestimoniosPage.tsx b/src/pages/modules/TestimoniosPage.tsx
index 84c7c6d..944a54f 100644
--- a/src/pages/modules/TestimoniosPage.tsx
+++ b/src/pages/modules/TestimoniosPage.tsx
@@ -68,7 +68,7 @@ export default function TestimoniosPage() {
   };
 
   const onDelete = async (id: number | string) => {
-    const confirmar = window.confirm("Vas a eliminar este testimonio. Esta accion no se puede deshacer. ¿Continuar?");
+    const confirmar = window.confirm("Vas a eliminar este testimonio. Esta acción no se puede deshacer. ¿Continuar?");
     if (!confirmar) {
       return;
     }
@@ -99,7 +99,7 @@ export default function TestimoniosPage() {
     <>
       <Header 
         title="Testimonios" 
-        subtitle={modo === "listado" ? "Gestion de testimonios" : "Editor de testimonio"}
+        subtitle={modo === "listado" ? "Gestión de testimonios" : "Editor de testimonio"}
       />
       
       <main className="p-8">
````

</details>

<details><summary><b>editor.store.normapro.app</b> · <code>fix/editor-no-perder-datos</code> · 6 ficheros</summary>

- d480fe9 fix(editor): tildes en el aviso de JSON inválido de los bloques
- d8d7fe1 fix(editor): Guardar se bloquea con el estado saving, como en el resto de formularios del editor (sin useRef)
- 7eef0ec fix(editor): los bloques de landing con esquema conservan sus claves extra y un JSON inválido se avisa en vez de guardarse como texto
- c0fb539 fix(editor): editar el prólogo de un informe ya no borra los bloques a partir del segundo
- a1d5549 fix(editor): el prólogo de los informes conserva sus espacios y saltos de línea al guardar (solo se sustituyen los &nbsp;)
- 2d5c043 fix(editor): Guardar se desactiva mientras se envía y evita el doble envío (registros duplicados en el alta)
- 2e31e00 fix(editor): si falla la carga del registro se avisa y no se deja guardar un formulario vacío
- 6b0e536 fix(editor): guardar la ficha de aplicaciones, consultorías e historias ya no borra su landing (contenidos/componentes)

````diff
diff --git a/src/components/campos/ComponentesJsonEditor.tsx b/src/components/campos/ComponentesJsonEditor.tsx
index 85e50b8..4393184 100644
--- a/src/components/campos/ComponentesJsonEditor.tsx
+++ b/src/components/campos/ComponentesJsonEditor.tsx
@@ -221,14 +221,38 @@ export function ComponentesJsonEditor({ value, onChange, library }: ComponentesJ
     if (!selected) return;
 
     const data: Record<string, unknown> = {};
+    let invalidJsonLabel: string | null = null;
 
     for (const field of nextFields) {
       const safeKey = field.key.trim();
       if (!safeKey) continue;
+
+      // Un campo json con texto que no es JSON valido no se guarda como texto: se avisa y no se confirma nada.
+      // (Si es el valor ya guardado sin tocar, se deja como estaba.)
+      if (
+        field.type === "json" &&
+        typeof field.value === "string" &&
+        field.value.trim() !== "" &&
+        field.value !== selected.data[safeKey]
+      ) {
+        try {
+          data[safeKey] = JSON.parse(field.value);
+        } catch {
+          invalidJsonLabel = field.label;
+        }
+        continue;
+      }
+
       data[safeKey] = normalizeFieldValue(field.type, field.value);
     }
 
-    updateBloque(selectedIndex, { data });
+    if (invalidJsonLabel !== null) {
+      setFormError(`JSON inválido en "${invalidJsonLabel}": corrígelo para que se guarden los cambios. Revisa llaves, comas y comillas.`);
+      return;
+    }
+
+    // Con esquema fijo se conservan las claves de data que no estan en el esquema.
+    updateBloque(selectedIndex, { data: hasFixedSchema ? { ...selected.data, ...data } : data });
   };
 
   const addFromLibrary = (item: ComponentLibraryItem) => {
@@ -298,9 +322,10 @@ export function ComponentesJsonEditor({ value, onChange, library }: ComponentesJ
         return;
       }
 
+      // Con esquema se normalizan sus campos, pero se conservan las demas claves escritas en el JSON.
       const safeData =
         hasFixedSchema && selectedSchema
-          ? pickDataBySchema(selectedSchema, parsed as Record<string, unknown>)
+          ? { ...(parsed as Record<string, unknown>), ...pickDataBySchema(selectedSchema, parsed as Record<string, unknown>) }
           : (parsed as Record<string, unknown>);
 
       updateBloque(selectedIndex, { data: safeData });
diff --git a/src/components/campos/ContenidoInforme.tsx b/src/components/campos/ContenidoInforme.tsx
index 7610dfc..c3e3f22 100644
--- a/src/components/campos/ContenidoInforme.tsx
+++ b/src/components/campos/ContenidoInforme.tsx
@@ -29,7 +29,8 @@ export function ContenidoInforme({ value, onChange }: ContenidoInformeProps) {
   const displayHtml = isHtmlMode ? rawHtml.replace(/&nbsp;/g, ' ') : rawHtml;
 
   const handleContentChange = (content: string) => {
-    const updatedArray = [{ ...data[0], content: content }];
+    // Solo se edita el primer bloque; el resto se conserva tal cual.
+    const updatedArray = [{ ...data[0], content: content }, ...(Array.isArray(data) ? data.slice(1) : [])];
     onChange(updatedArray);
   };
 
diff --git a/src/components/shared/Editor.tsx b/src/components/shared/Editor.tsx
index b2cffb5..533334f 100644
--- a/src/components/shared/Editor.tsx
+++ b/src/components/shared/Editor.tsx
@@ -16,11 +16,17 @@ interface EditorProps<T extends object> {
   onCerrar: () => void;
   onGuardado?: () => void;
   extraBeforeActions?: ReactNode;
+  // Claves leidas en el GET que no estan en el formulario pero se reenvian en el PUT
+  // porque la API hace un UPDATE completo y, si faltan, las pone a null (p. ej. contenidos/componentes).
+  preserveFields?: string[];
 }
 
-export function Editor<T extends object>({ endpoint, saveEndpoint, fields, idEdicion, onCerrar, onGuardado, extraBeforeActions }: EditorProps<T>) {
+export function Editor<T extends object>({ endpoint, saveEndpoint, fields, idEdicion, onCerrar, onGuardado, extraBeforeActions, preserveFields }: EditorProps<T>) {
   const [formData, setFormData] = useState<Partial<T>>({});
   const [hasError, setHasError] = useState(false);
+  const [loadError, setLoadError] = useState(false);
+  const [loading, setLoading] = useState(false);
+  const [saving, setSaving] = useState(false);
 
   const extractDateFromValue = (value: unknown): string | null => {
     if (value === null || value === undefined) {
@@ -84,10 +90,14 @@ export function Editor<T extends object>({ endpoint, saveEndpoint, fields, idEdi
     if (idEdicion === null) {
       setFormData({});
       setHasError(false);
+      setLoadError(false);
+      setLoading(false);
       return;
     }
 
     setHasError(false);
+    setLoadError(false);
+    setLoading(true);
 
     fetch(`${endpoint}/${idEdicion}`, { headers: authHeaders() })
       .then((res) => {
@@ -116,9 +126,12 @@ export function Editor<T extends object>({ endpoint, saveEndpoint, fields, idEdi
         }
 
         setFormData(normalizedData as Partial<T>);
+        setLoading(false);
       })
       .catch(() => {
-        setHasError(true);
+        // Sin datos cargados no se puede guardar: un PUT con el formulario vacio vaciaria el registro.
+        setLoadError(true);
+        setLoading(false);
       });
   }, [endpoint, idEdicion]);
 
@@ -150,6 +163,8 @@ export function Editor<T extends object>({ endpoint, saveEndpoint, fields, idEdi
     return undefined;
   };
 
+  // Los espacios duros (&nbsp;) que mete el editor impiden que el texto del prologo haga saltos de linea en la web:
+  // se cambian por espacios normales. No se colapsan el resto de espacios ni saltos para no alterar el HTML.
   const cleanContenidoInforme = (data: any) => {
     if (!Array.isArray(data)) return data;
 
@@ -158,12 +173,14 @@ export function Editor<T extends object>({ endpoint, saveEndpoint, fields, idEdi
       content: item.content
         ?.replace(/&nbsp;/g, ' ')
         .replace(/\u00A0/g, ' ')
-        .replace(/\s+/g, ' ')
     }));
   };
 
   const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
     e.preventDefault();
+    // Evita el doble envio (doble clic crearia dos registros en el alta).
+    if (loading || loadError || saving) return;
+    setSaving(true);
     setHasError(false);
 
     const metodo = idEdicion !== null ? 'PUT' : 'POST';
@@ -185,6 +202,16 @@ export function Editor<T extends object>({ endpoint, saveEndpoint, fields, idEdi
       return acc;
     }, {});
 
+    // Al editar, reenviar las claves indicadas tal como llegaron en el GET para que el UPDATE completo no las vacie.
+    if (idEdicion !== null && preserveFields) {
+      const loaded = formData as Record<string, unknown>;
+      for (const key of preserveFields) {
+        if (!(key in cleanedFormData) && Object.prototype.hasOwnProperty.call(loaded, key)) {
+          cleanedFormData[key] = loaded[key];
+        }
+      }
+    }
+
     const hasFechaField = fields.some((campo) => String(campo.name) === 'fecha');
     const hasHoraField = fields.some((campo) => String(campo.name) === 'hora');
 
@@ -224,6 +251,8 @@ export function Editor<T extends object>({ endpoint, saveEndpoint, fields, idEdi
       onCerrar();
     } catch {
       setHasError(true);
+    } finally {
+      setSaving(false);
     }
   };
 
@@ -231,6 +260,7 @@ export function Editor<T extends object>({ endpoint, saveEndpoint, fields, idEdi
     <form onSubmit={handleSubmit} className="space-y-4 rounded-xl border border-border bg-surface p-6">
       <h3 className="text-lg font-bold text-text-primary">{idEdicion !== null ? 'Editar registro' : 'Crear registro'}</h3>
 
+      {loadError && <div className="text-danger">No se pudo cargar el registro.</div>}
       {hasError && <div className="text-danger">Error al guardar.</div>}
 
       {fields.map((campo) => {
@@ -380,7 +410,7 @@ export function Editor<T extends object>({ endpoint, saveEndpoint, fields, idEdi
       {extraBeforeActions}
 
       <div className="flex gap-2">
-        <button type="submit" className="rounded-lg bg-accent px-4 py-2 text-white hover:opacity-90">Guardar</button>
+        <button type="submit" disabled={loading || loadError || saving} className="rounded-lg bg-accent px-4 py-2 text-white hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60">{saving ? 'Guardando...' : 'Guardar'}</button>
         <button type="button" onClick={onCerrar} className="rounded-lg border border-border px-4 py-2 text-text-secondary hover:bg-surface-hover">Cancelar</button>
       </div>
     </form>
diff --git a/src/pages/modules/AplicacionesPage.tsx b/src/pages/modules/AplicacionesPage.tsx
index e8cac6a..7512f2a 100644
--- a/src/pages/modules/AplicacionesPage.tsx
+++ b/src/pages/modules/AplicacionesPage.tsx
@@ -99,6 +99,7 @@ export default function AplicacionesPage() {
               endpoint={API_ENDPOINTS.APLICACIONES}
               saveEndpoint={API_ENDPOINTS.APLICACIONES_EDITOR}
               fields={APLICACION_FIELDS}
+              preserveFields={["contenidos"]}
               idEdicion={idEdicion}
               onCerrar={cerrarEditor}
               onGuardado={onGuardado}
diff --git a/src/pages/modules/ConsultoriasPage.tsx b/src/pages/modules/ConsultoriasPage.tsx
index 5ef4ffa..978ce1c 100644
--- a/src/pages/modules/ConsultoriasPage.tsx
+++ b/src/pages/modules/ConsultoriasPage.tsx
@@ -99,6 +99,7 @@ export default function ConsultoriasPage() {
               endpoint={API_ENDPOINTS.CONSULTORIA_EDITOR_READ}
               saveEndpoint={API_ENDPOINTS.CONSULTORIA_EDITOR}
               fields={CONSULTORIA_FIELDS}
+              preserveFields={["contenidos"]}
               idEdicion={idEdicion}
               onCerrar={cerrarEditor}
               onGuardado={onGuardado}
diff --git a/src/pages/modules/HistoriasPage.tsx b/src/pages/modules/HistoriasPage.tsx
index ba695f7..fb3eab1 100644
--- a/src/pages/modules/HistoriasPage.tsx
+++ b/src/pages/modules/HistoriasPage.tsx
@@ -131,6 +131,7 @@ export default function HistoriasClientesPage() {
               endpoint={API_ENDPOINTS.HISTORIAS}
               saveEndpoint={API_ENDPOINTS.HISTORIAS_EDITOR}
               fields={HISTORIACLIENTE_FIELDS_OPTIONS}
+              preserveFields={["componentes"]}
               idEdicion={idEdicion}
               onCerrar={cerrarEditor}
               onGuardado={onGuardado}
````

</details>

<details><summary><b>editor.store.normapro.app</b> · <code>fix/editor-mensajes-y-listados</code> · 23 ficheros</summary>

- 73a5588 fix(editor): los avisos de eliminar de soluciones por ámbito y por sector nombran el registro, y el listado sin resultados acaba en punto
- dc43f64 fix(editor): tildes y «FAQ» en los avisos de eliminar con el error de la API
- 24a44e6 fix(editor): se pide confirmación antes de eliminar un bloque de la landing
- 22f5a65 fix(editor): un listado vacío sin búsqueda muestra «No hay registros.»
- df223e8 fix(editor): los listados y selectores de clientes, testimonios, historias y packs muestran todos los registros (maxItems=1000)
- 5cb68dc fix(editor): al guardar o eliminar se muestra el código y el mensaje de la API, y si la sesión caducó se pide volver a entrar

````diff
diff --git a/src/components/campos/ComponentesJsonEditor.tsx b/src/components/campos/ComponentesJsonEditor.tsx
index 4393184..113303e 100644
--- a/src/components/campos/ComponentesJsonEditor.tsx
+++ b/src/components/campos/ComponentesJsonEditor.tsx
@@ -493,7 +493,11 @@ export function ComponentesJsonEditor({ value, onChange, library }: ComponentesJ
             <button
               type="button"
               className="rounded-md border border-border px-3 py-1.5 text-sm text-danger hover:bg-danger/10"
-              onClick={() => removeBloque(selectedIndex)}
+              onClick={() => {
+                if (window.confirm(`Vas a eliminar el bloque "${selected.tipo || "Sin tipo"}". ¿Continuar?`)) {
+                  removeBloque(selectedIndex);
+                }
+              }}
             >
               Eliminar
             </button>
diff --git a/src/components/shared/Editor.tsx b/src/components/shared/Editor.tsx
index 533334f..0234c0e 100644
--- a/src/components/shared/Editor.tsx
+++ b/src/components/shared/Editor.tsx
@@ -7,6 +7,7 @@ import { ContenidoInforme } from '../campos/ContenidoInforme';
 import { IndiceInformeEditor } from '../campos/IndiceInformeEditor';
 import { AutoresInformeEditor } from '../campos/AutoresInformeEditor';
 import { ComponentesJsonEditor } from '../campos/ComponentesJsonEditor';
+import { describeApiError } from './apiError';
 
 interface EditorProps<T extends object> {
   endpoint: string;
@@ -27,6 +28,7 @@ export function Editor<T extends object>({ endpoint, saveEndpoint, fields, idEdi
   const [loadError, setLoadError] = useState(false);
   const [loading, setLoading] = useState(false);
   const [saving, setSaving] = useState(false);
+  const [saveErrorMsg, setSaveErrorMsg] = useState<string | null>(null);
 
   const extractDateFromValue = (value: unknown): string | null => {
     if (value === null || value === undefined) {
@@ -242,14 +244,15 @@ export function Editor<T extends object>({ endpoint, saveEndpoint, fields, idEdi
       });
 
       if (!res.ok) {
-        const errorMsg = await res.text();
-        console.error("ERROR DEL BACKEND:", errorMsg);
-        throw new Error('save_failed');
+        setSaveErrorMsg(await describeApiError(res, 'Error al guardar'));
+        setHasError(true);
+        return;
       }
 
       onGuardado?.();
       onCerrar();
     } catch {
+      setSaveErrorMsg(null);
       setHasError(true);
     } finally {
       setSaving(false);
@@ -261,7 +264,7 @@ export function Editor<T extends object>({ endpoint, saveEndpoint, fields, idEdi
       <h3 className="text-lg font-bold text-text-primary">{idEdicion !== null ? 'Editar registro' : 'Crear registro'}</h3>
 
       {loadError && <div className="text-danger">No se pudo cargar el registro.</div>}
-      {hasError && <div className="text-danger">Error al guardar.</div>}
+      {hasError && <div className="text-danger">{saveErrorMsg ?? 'Error al guardar.'}</div>}
 
       {fields.map((campo) => {
         const valorActual = getFieldValue(campo.name);
diff --git a/src/components/shared/ListaRecurso.tsx b/src/components/shared/ListaRecurso.tsx
index 37cf27b..2a1e548 100644
--- a/src/components/shared/ListaRecurso.tsx
+++ b/src/components/shared/ListaRecurso.tsx
@@ -179,7 +179,7 @@ export function ListaRecurso<T extends object>({
             ) : (
               <tr>
                 <td colSpan={3} className="px-6 py-10 text-center text-sm text-text-muted">
-                  No se encontraron resultados para "{searchTerm}"
+                  {searchTerm.trim() ? `No se encontraron resultados para "${searchTerm}".` : 'No hay registros.'}
                 </td>
               </tr>
             )}
diff --git a/src/components/shared/apiError.ts b/src/components/shared/apiError.ts
new file mode 100644
index 0000000..79cfeae
--- /dev/null
+++ b/src/components/shared/apiError.ts
@@ -0,0 +1,29 @@
+// Construye el mensaje para el usuario a partir de una respuesta de error de la API.
+// La API responde { message } en 400/401/404 y { error } en 500.
+export async function describeApiError(res: Response, prefix: string): Promise<string> {
+  if (res.status === 401) {
+    return `${prefix}: la sesión ha caducado, vuelve a iniciar sesión.`;
+  }
+
+  let detail = '';
+  try {
+    const text = await res.text();
+    console.error('ERROR DEL BACKEND:', res.status, text);
+    try {
+      const body = JSON.parse(text) as Record<string, unknown>;
+      const error = body?.error as Record<string, unknown> | string | undefined;
+      const candidate =
+        body?.message ??
+        (typeof error === 'string' ? error : error?.message ?? error?.sqlMessage);
+      if (typeof candidate === 'string') {
+        detail = candidate.trim();
+      }
+    } catch {
+      // Respuesta sin JSON: solo se muestra el codigo.
+    }
+  } catch {
+    // Sin cuerpo legible.
+  }
+
+  return detail ? `${prefix} (${res.status}): ${detail}` : `${prefix} (${res.status}).`;
+}
diff --git a/src/pages/modules/ActualidadPage.tsx b/src/pages/modules/ActualidadPage.tsx
index d7de492..f71edf1 100644
--- a/src/pages/modules/ActualidadPage.tsx
+++ b/src/pages/modules/ActualidadPage.tsx
@@ -2,6 +2,7 @@ import { useEffect, useState } from "react";
 import Header from "../../components/layout/Header";
 import { ListaRecurso } from "../../components/shared/ListaRecurso";
 import { Editor } from "../../components/shared/Editor";
+import { describeApiError } from "../../components/shared/apiError";
 import API_ENDPOINTS from "../../config/api";
 import { getEditorToken } from "../../auth/session";
 import type { Actualidad } from "../../types/actualidad";
@@ -29,7 +30,7 @@ export default function ActualidadPage() {
 
     const cargarPacks = async () => {
       try {
-        const res = await fetch(`${API_ENDPOINTS.LISTPACKS}?maxItems=50`);
+        const res = await fetch(`${API_ENDPOINTS.LISTPACKS}?maxItems=1000`);
         if (!res.ok) throw new Error("Error en red");
         const packs = await res.json();
 
@@ -90,7 +91,8 @@ export default function ActualidadPage() {
       });
 
       if (!res.ok) {
-        throw new Error("delete_failed");
+        window.alert(await describeApiError(res, "No se pudo eliminar la noticia"));
+        return;
       }
 
       setReloadKey((prev) => prev + 1);
diff --git a/src/pages/modules/AmbitosPage.tsx b/src/pages/modules/AmbitosPage.tsx
index 912d062..a02162b 100644
--- a/src/pages/modules/AmbitosPage.tsx
+++ b/src/pages/modules/AmbitosPage.tsx
@@ -5,6 +5,7 @@ import API_ENDPOINTS from "../../config/api";
 import type { Ambito } from "../../types";
 import type { CampoEsquema } from "../../types/editor";
 import { Editor } from "../../components/shared/Editor";
+import { describeApiError } from "../../components/shared/apiError";
 import { getEditorToken } from "../../auth/session";
 
 const AMBITO_FIELDS: CampoEsquema<Ambito>[] = [
@@ -56,7 +57,8 @@ export default function AmbitosPage() {
       });
 
       if (!res.ok) {
-        throw new Error("delete_failed");
+        window.alert(await describeApiError(res, "No se pudo eliminar el ámbito"));
+        return;
       }
 
       setReloadKey((prev) => prev + 1);
diff --git a/src/pages/modules/AplicacionesPage.tsx b/src/pages/modules/AplicacionesPage.tsx
index 7512f2a..b0d01bf 100644
--- a/src/pages/modules/AplicacionesPage.tsx
+++ b/src/pages/modules/AplicacionesPage.tsx
@@ -6,6 +6,7 @@ import API_ENDPOINTS from "../../config/api";
 import type { Aplicacion } from "../../types";
 import type { CampoEsquema } from "../../types/editor";
 import { Editor } from "../../components/shared/Editor";
+import { describeApiError } from "../../components/shared/apiError";
 import { getEditorToken } from "../../auth/session";
 
 const APLICACION_FIELDS: CampoEsquema<Aplicacion>[] = [
@@ -67,7 +68,8 @@ export default function AplicacionesPage() {
       });
 
       if (!res.ok) {
-        throw new Error("delete_failed");
+        window.alert(await describeApiError(res, "No se pudo eliminar la aplicación"));
+        return;
       }
 
       setReloadKey((prev) => prev + 1);
diff --git a/src/pages/modules/BeneficiosPage.tsx b/src/pages/modules/BeneficiosPage.tsx
index a8849f3..2d436df 100644
--- a/src/pages/modules/BeneficiosPage.tsx
+++ b/src/pages/modules/BeneficiosPage.tsx
@@ -5,6 +5,7 @@ import API_ENDPOINTS from "../../config/api";
 import type { Beneficio } from "../../types";
 import type { CampoEsquema } from "../../types/editor";
 import { Editor } from "../../components/shared/Editor";
+import { describeApiError } from "../../components/shared/apiError";
 import { RemoteRelationMultiSelector } from "../../components/campos/RemoteRelationMultiSelector";
 import { getEditorToken } from "../../auth/session";
 
@@ -64,12 +65,13 @@ export default function BeneficiosPage() {
       });
 
       if (!res.ok) {
-        throw new Error("delete_failed");
+        window.alert(await describeApiError(res, "No se pudo eliminar el beneficio"));
+        return;
       }
 
       setReloadKey((prev) => prev + 1);
     } catch {
-      window.alert("No se pudo eliminar el ámbito.");
+      window.alert("No se pudo eliminar el beneficio.");
     }
   };
 
diff --git a/src/pages/modules/CaracteristicaPage.tsx b/src/pages/modules/CaracteristicaPage.tsx
index 8c58cf1..da5767c 100644
--- a/src/pages/modules/CaracteristicaPage.tsx
+++ b/src/pages/modules/CaracteristicaPage.tsx
@@ -5,6 +5,7 @@ import API_ENDPOINTS from "../../config/api";
 import type { Caracteristica } from "../../types";
 import type { CampoEsquema } from "../../types/editor";
 import { Editor } from "../../components/shared/Editor";
+import { describeApiError } from "../../components/shared/apiError";
 import { getEditorToken } from "../../auth/session";
 import { RemoteRelationMultiSelector } from "../../components/campos/RemoteRelationMultiSelector";
 
@@ -63,7 +64,8 @@ export default function ProblemasPage() {
       });
 
       if (!res.ok) {
-        throw new Error("delete_failed");
+        window.alert(await describeApiError(res, "No se pudo eliminar la característica"));
+        return;
       }
 
       setReloadKey((prev) => prev + 1);
diff --git a/src/pages/modules/CasosDeUsoPage.tsx b/src/pages/modules/CasosDeUsoPage.tsx
index c0dff87..560962a 100644
--- a/src/pages/modules/CasosDeUsoPage.tsx
+++ b/src/pages/modules/CasosDeUsoPage.tsx
@@ -5,6 +5,7 @@ import API_ENDPOINTS from "../../config/api";
 import type { CasosDeUso } from "../../types";
 import type { CampoEsquema } from "../../types/editor";
 import { Editor } from "../../components/shared/Editor";
+import { describeApiError } from "../../components/shared/apiError";
 import { getEditorToken } from "../../auth/session";
 import { RemoteRelationMultiSelector } from "../../components/campos/RemoteRelationMultiSelector";
 
@@ -62,7 +63,8 @@ export default function CasosDeUsoPage() {
       });
 
       if (!res.ok) {
-        throw new Error("delete_failed");
+        window.alert(await describeApiError(res, "No se pudo eliminar el caso de uso"));
+        return;
       }
 
       setReloadKey((prev) => prev + 1);
diff --git a/src/pages/modules/ClientePage.tsx b/src/pages/modules/ClientePage.tsx
index 717b40e..4a94dd8 100644
--- a/src/pages/modules/ClientePage.tsx
+++ b/src/pages/modules/ClientePage.tsx
@@ -2,6 +2,7 @@ import { useState } from "react";
 import Header from "../../components/layout/Header";
 import { ListaRecurso } from "../../components/shared/ListaRecurso";
 import { Editor } from "../../components/shared/Editor";
+import { describeApiError } from "../../components/shared/apiError";
 import API_ENDPOINTS from "../../config/api";
 import { getEditorToken } from "../../auth/session";
 import type { Cliente } from "../../types/cliente";
@@ -59,7 +60,8 @@ export default function ClientesPage() {
       });
 
       if (!res.ok) {
-        throw new Error("delete_failed");
+        window.alert(await describeApiError(res, "No se pudo eliminar el cliente"));
+        return;
       }
 
       setReloadKey((prev) => prev + 1);
@@ -79,7 +81,7 @@ export default function ClientesPage() {
         <div className="rounded-2xl border border-border bg-surface p-8 shadow-sm">
           {modo === "listado" ? (
             <ListaRecurso<Cliente>
-              endpoint={`${API_ENDPOINTS.CLIENTES}?maxItems=50`}
+              endpoint={`${API_ENDPOINTS.CLIENTES}?maxItems=1000`}
               titleField="description"
               onAdd={abrirCrear}
               onEdit={abrirEditar}
diff --git a/src/pages/modules/ConsultoriasPage.tsx b/src/pages/modules/ConsultoriasPage.tsx
index 978ce1c..e1e0976 100644
--- a/src/pages/modules/ConsultoriasPage.tsx
+++ b/src/pages/modules/ConsultoriasPage.tsx
@@ -6,6 +6,7 @@ import API_ENDPOINTS from "../../config/api";
 import type { Consultoria } from "../../types";
 import type { CampoEsquema } from "../../types/editor";
 import { Editor } from "../../components/shared/Editor";
+import { describeApiError } from "../../components/shared/apiError";
 import { getEditorToken } from "../../auth/session";
 
 const CONSULTORIA_FIELDS: CampoEsquema<Consultoria>[] = [
@@ -67,7 +68,8 @@ export default function ConsultoriasPage() {
       });
 
       if (!res.ok) {
-        throw new Error("delete_failed");
+        window.alert(await describeApiError(res, "No se pudo eliminar la consultoría"));
+        return;
       }
 
       setReloadKey((prev) => prev + 1);
diff --git a/src/pages/modules/EventosPage.tsx b/src/pages/modules/EventosPage.tsx
index f723c33..53e3dd1 100644
--- a/src/pages/modules/EventosPage.tsx
+++ b/src/pages/modules/EventosPage.tsx
@@ -5,6 +5,7 @@ import API_ENDPOINTS from "../../config/api";
 import type { Evento } from "../../types";
 import type { CampoEsquema } from "../../types/editor";
 import { Editor } from "../../components/shared/Editor";
+import { describeApiError } from "../../components/shared/apiError";
 import { getEditorToken } from "../../auth/session";
 
 const EVENTO_FIELDS: CampoEsquema<Evento>[] = [
@@ -56,7 +57,8 @@ export default function EventosPage() {
       });
 
       if (!res.ok) {
-        throw new Error("delete_failed");
+        window.alert(await describeApiError(res, "No se pudo eliminar el evento"));
+        return;
       }
 
       setReloadKey((prev) => prev + 1);
diff --git a/src/pages/modules/FaqPage.tsx b/src/pages/modules/FaqPage.tsx
index 96e6159..9175a8d 100644
--- a/src/pages/modules/FaqPage.tsx
+++ b/src/pages/modules/FaqPage.tsx
@@ -5,6 +5,7 @@ import API_ENDPOINTS from "../../config/api";
 import type { Faq } from "../../types";
 import type { CampoEsquema } from "../../types/editor";
 import { Editor } from "../../components/shared/Editor";
+import { describeApiError } from "../../components/shared/apiError";
 import { getEditorToken } from "../../auth/session";
 import { RemoteRelationMultiSelector } from "../../components/campos/RemoteRelationMultiSelector";
 
@@ -63,7 +64,8 @@ export default function FaqPage() {
       });
 
       if (!res.ok) {
-        throw new Error("delete_failed");
+        window.alert(await describeApiError(res, "No se pudo eliminar la FAQ"));
+        return;
       }
 
       setReloadKey((prev) => prev + 1);
diff --git a/src/pages/modules/HistoriasPage.tsx b/src/pages/modules/HistoriasPage.tsx
index fb3eab1..28691e4 100644
--- a/src/pages/modules/HistoriasPage.tsx
+++ b/src/pages/modules/HistoriasPage.tsx
@@ -6,6 +6,7 @@ import API_ENDPOINTS from "../../config/api";
 import type { HistoriaCliente } from "../../types";
 import type { CampoEsquema } from "../../types/editor";
 import { Editor } from "../../components/shared/Editor";
+import { describeApiError } from "../../components/shared/apiError";
 import { getEditorToken } from "../../auth/session";
 
 const HISTORIACLIENTE_FIELDS: CampoEsquema<HistoriaCliente>[] = [
@@ -29,7 +30,7 @@ export default function HistoriasClientesPage() {
 
     const cargarPacks = async () => {
       try {
-        const res = await fetch(`${API_ENDPOINTS.CLIENTES}?maxItems=50`);
+        const res = await fetch(`${API_ENDPOINTS.CLIENTES}?maxItems=1000`);
         if (!res.ok) throw new Error("Error en red");
         const packs = await res.json();
 
@@ -99,7 +100,8 @@ export default function HistoriasClientesPage() {
       });
 
       if (!res.ok) {
-        throw new Error("delete_failed");
+        window.alert(await describeApiError(res, "No se pudo eliminar la historia"));
+        return;
       }
 
       setReloadKey((prev) => prev + 1);
@@ -119,7 +121,7 @@ export default function HistoriasClientesPage() {
         <div className="rounded-2xl border border-border bg-surface p-8 shadow-sm">
           {modo === "listado" ? (
             <ListaRecurso<HistoriaCliente>
-              endpoint={API_ENDPOINTS.HISTORIAS}
+              endpoint={`${API_ENDPOINTS.HISTORIAS}?maxItems=1000`}
               titleField="nombre"
               onAdd={abrirCrear}
               onEdit={abrirEditar}
diff --git a/src/pages/modules/InformesPage.tsx b/src/pages/modules/InformesPage.tsx
index af6ce5f..cca5a9b 100644
--- a/src/pages/modules/InformesPage.tsx
+++ b/src/pages/modules/InformesPage.tsx
@@ -5,6 +5,7 @@ import API_ENDPOINTS from "../../config/api";
 import type { Informe } from "../../types";
 import type { CampoEsquema } from "../../types/editor";
 import { Editor } from "../../components/shared/Editor";
+import { describeApiError } from "../../components/shared/apiError";
 import { getEditorToken } from "../../auth/session";
 
 const INFORME_FIELDS: CampoEsquema<Informe>[] = [
@@ -61,7 +62,8 @@ export default function InformesPage() {
       });
 
       if (!res.ok) {
-        throw new Error("delete_failed");
+        window.alert(await describeApiError(res, "No se pudo eliminar el informe"));
+        return;
       }
 
       setReloadKey((prev) => prev + 1);
diff --git a/src/pages/modules/PacksPage.tsx b/src/pages/modules/PacksPage.tsx
index 1a8d932..e291d86 100644
--- a/src/pages/modules/PacksPage.tsx
+++ b/src/pages/modules/PacksPage.tsx
@@ -5,6 +5,7 @@ import API_ENDPOINTS from "../../config/api";
 import type { Pack } from "../../types";
 import type { CampoEsquema } from "../../types/editor";
 import { Editor } from "../../components/shared/Editor";
+import { describeApiError } from "../../components/shared/apiError";
 import { getEditorToken } from "../../auth/session";
 import { RemoteRelationMultiSelector } from "../../components/campos/RemoteRelationMultiSelector";
 
@@ -130,7 +131,8 @@ export default function PacksPage() {
       });
 
       if (!res.ok) {
-        throw new Error("delete_failed");
+        window.alert(await describeApiError(res, "No se pudo eliminar el pack"));
+        return;
       }
 
       setReloadKey((prev) => prev + 1);
diff --git a/src/pages/modules/ProblemasPage.tsx b/src/pages/modules/ProblemasPage.tsx
index 74a422b..f7e6657 100644
--- a/src/pages/modules/ProblemasPage.tsx
+++ b/src/pages/modules/ProblemasPage.tsx
@@ -5,6 +5,7 @@ import API_ENDPOINTS from "../../config/api";
 import type { Problema } from "../../types";
 import type { CampoEsquema } from "../../types/editor";
 import { Editor } from "../../components/shared/Editor";
+import { describeApiError } from "../../components/shared/apiError";
 import { getEditorToken } from "../../auth/session";
 import { RemoteRelationMultiSelector } from "../../components/campos/RemoteRelationMultiSelector";
 
@@ -62,7 +63,8 @@ export default function ProblemasPage() {
       });
 
       if (!res.ok) {
-        throw new Error("delete_failed");
+        window.alert(await describeApiError(res, "No se pudo eliminar el problema"));
+        return;
       }
 
       setReloadKey((prev) => prev + 1);
diff --git a/src/pages/modules/SectoresPage.tsx b/src/pages/modules/SectoresPage.tsx
index 55784c4..6a9a6cf 100644
--- a/src/pages/modules/SectoresPage.tsx
+++ b/src/pages/modules/SectoresPage.tsx
@@ -5,6 +5,7 @@ import API_ENDPOINTS from "../../config/api";
 import type { Sector } from "../../types";
 import type { CampoEsquema } from "../../types/editor";
 import { Editor } from "../../components/shared/Editor";
+import { describeApiError } from "../../components/shared/apiError";
 import { getEditorToken } from "../../auth/session";
 import { RemoteRelationMultiSelector } from "../../components/campos/RemoteRelationMultiSelector";
 
@@ -61,7 +62,8 @@ export default function SectoresPage() {
       });
 
       if (!res.ok) {
-        throw new Error("delete_failed");
+        window.alert(await describeApiError(res, "No se pudo eliminar el sector"));
+        return;
       }
 
       setReloadKey((prev) => prev + 1);
@@ -117,7 +119,7 @@ export default function SectoresPage() {
                     description="Selecciona los clientes relacionados con este sector."
                     createModeMessage="Guarda el sector primero para poder relacionarlo con clientes."
                     entityId={idSectorActual}
-                    catalogEndpoint={`${API_ENDPOINTS.CLIENTES}?maxItems=100`}
+                    catalogEndpoint={`${API_ENDPOINTS.CLIENTES}?maxItems=1000`}
                     relationEndpointBase={`${API_ENDPOINTS.SECTORES_EDITOR}/clientes`}
                     token={getEditorToken()}
                     optionIdField="id_cliente"
diff --git a/src/pages/modules/SolucionesAmbitosPage.tsx b/src/pages/modules/SolucionesAmbitosPage.tsx
index 730475b..0ccf9ce 100644
--- a/src/pages/modules/SolucionesAmbitosPage.tsx
+++ b/src/pages/modules/SolucionesAmbitosPage.tsx
@@ -5,6 +5,7 @@ import API_ENDPOINTS from "../../config/api";
 import type { Solucion } from "../../types";
 import type { CampoEsquema } from "../../types/editor";
 import { Editor } from "../../components/shared/Editor";
+import { describeApiError } from "../../components/shared/apiError";
 import { getEditorToken } from "../../auth/session";
 import { RemoteRelationMultiSelector } from "../../components/campos/RemoteRelationMultiSelector";
 
@@ -114,7 +115,7 @@ export default function SolucionesPage() {
     if (!item) return;
 
     const compositeId = `${item.id_solucion}-${item.id_ambito}`;
-    const confirmar = window.confirm("Vas a eliminar esta solución. Esta acción no se puede deshacer y afectará a los recursos asociados. ¿Continuar?");
+    const confirmar = window.confirm("Vas a eliminar esta solución-ámbito. Esta acción no se puede deshacer y afectará a los recursos asociados. ¿Continuar?");
     if (!confirmar) return;
 
     const token = getEditorToken();
@@ -124,10 +125,13 @@ export default function SolucionesPage() {
         headers: token ? { Authorization: `Bearer ${token}` } : {},
       });
 
-      if (!res.ok) throw new Error();
+      if (!res.ok) {
+        window.alert(await describeApiError(res, "No se pudo eliminar la solución-ámbito"));
+        return;
+      }
       setReloadKey((prev) => prev + 1);
     } catch {
-      window.alert("No se pudo eliminar.");
+      window.alert("No se pudo eliminar la solución-ámbito.");
     }
   };
 
@@ -209,7 +213,7 @@ export default function SolucionesPage() {
                     description="Selecciona los clientes asociados a esta solución por ámbito."
                     createModeMessage="Guarda la solución-ámbito primero para poder relacionarla con clientes."
                     entityId={idSolucionAmbitoActual}
-                    catalogEndpoint={API_ENDPOINTS.CLIENTES}
+                    catalogEndpoint={`${API_ENDPOINTS.CLIENTES}?maxItems=1000`}
                     relationEndpointBase={`${API_ENDPOINTS.SOLUCIONES_EDITOR}/soluciones-ambitos/relaciones/clientes`}
                     token={getEditorToken()}
                     optionIdField="id_cliente"
diff --git a/src/pages/modules/SolucionesAmbitosSectoresPage.tsx b/src/pages/modules/SolucionesAmbitosSectoresPage.tsx
index 028ae9b..00dfea1 100644
--- a/src/pages/modules/SolucionesAmbitosSectoresPage.tsx
+++ b/src/pages/modules/SolucionesAmbitosSectoresPage.tsx
@@ -5,6 +5,7 @@ import API_ENDPOINTS from "../../config/api";
 import type { Solucion } from "../../types";
 import type { CampoEsquema } from "../../types/editor";
 import { Editor } from "../../components/shared/Editor";
+import { describeApiError } from "../../components/shared/apiError";
 import { getEditorToken } from "../../auth/session";
 import { RemoteRelationMultiSelector } from "../../components/campos/RemoteRelationMultiSelector";
 
@@ -127,7 +128,7 @@ export default function SolucionesPage() {
     if (!item) return;
 
     const compositeId = `${item.id_solucion}-${item.id_ambito}-${item.id_sector}`;
-    const confirmar = window.confirm("Vas a eliminar esta solución. Esta acción no se puede deshacer y afectará a los recursos asociados. ¿Continuar?");
+    const confirmar = window.confirm("Vas a eliminar esta solución-ámbito-sector. Esta acción no se puede deshacer y afectará a los recursos asociados. ¿Continuar?");
     if (!confirmar) return;
 
     const token = getEditorToken();
@@ -137,10 +138,13 @@ export default function SolucionesPage() {
         headers: token ? { Authorization: `Bearer ${token}` } : {},
       });
 
-      if (!res.ok) throw new Error();
+      if (!res.ok) {
+        window.alert(await describeApiError(res, "No se pudo eliminar la solución-ámbito-sector"));
+        return;
+      }
       setReloadKey((prev) => prev + 1);
     } catch {
-      window.alert("No se pudo eliminar.");
+      window.alert("No se pudo eliminar la solución-ámbito-sector.");
     }
   };
 
@@ -222,7 +226,7 @@ export default function SolucionesPage() {
                     description="Selecciona los clientes asociados a esta solución por ámbito y sector."
                     createModeMessage="Guarda la solución-ámbito-sector primero para poder relacionarla con clientes."
                     entityId={idSolucionAmbitoSectorActual}
-                    catalogEndpoint={API_ENDPOINTS.CLIENTES}
+                    catalogEndpoint={`${API_ENDPOINTS.CLIENTES}?maxItems=1000`}
                     relationEndpointBase={`${API_ENDPOINTS.SOLUCIONES_EDITOR}/soluciones-ambitos-sectores/relaciones/clientes`}
                     token={getEditorToken()}
                     optionIdField="id_cliente"
diff --git a/src/pages/modules/SolucionesPage.tsx b/src/pages/modules/SolucionesPage.tsx
index 969ae36..dbd4b0c 100644
--- a/src/pages/modules/SolucionesPage.tsx
+++ b/src/pages/modules/SolucionesPage.tsx
@@ -5,6 +5,7 @@ import API_ENDPOINTS from "../../config/api";
 import type { Solucion } from "../../types";
 import type { CampoEsquema } from "../../types/editor";
 import { Editor } from "../../components/shared/Editor";
+import { describeApiError } from "../../components/shared/apiError";
 import { RemoteRelationMultiSelector } from "../../components/campos/RemoteRelationMultiSelector";
 import { getEditorToken } from "../../auth/session";
 
@@ -84,7 +85,8 @@ export default function SolucionesPage() {
       });
 
       if (!res.ok) {
-        throw new Error("delete_failed");
+        window.alert(await describeApiError(res, "No se pudo eliminar la solución"));
+        return;
       }
 
       setReloadKey((prev) => prev + 1);
diff --git a/src/pages/modules/TestimoniosPage.tsx b/src/pages/modules/TestimoniosPage.tsx
index 944a54f..6430ef6 100644
--- a/src/pages/modules/TestimoniosPage.tsx
+++ b/src/pages/modules/TestimoniosPage.tsx
@@ -2,6 +2,7 @@ import { useEffect, useState } from "react";
 import Header from "../../components/layout/Header";
 import { ListaRecurso } from "../../components/shared/ListaRecurso";
 import { Editor } from "../../components/shared/Editor";
+import { describeApiError } from "../../components/shared/apiError";
 import API_ENDPOINTS from "../../config/api";
 import { getEditorToken } from "../../auth/session";
 import type { CampoEsquema } from "../../types/editor";
@@ -25,7 +26,7 @@ export default function TestimoniosPage() {
 
     const cargarClientes = async () => {
       try {
-        const res = await fetch(`${API_ENDPOINTS.CLIENTES}?maxItems=50`);
+        const res = await fetch(`${API_ENDPOINTS.CLIENTES}?maxItems=1000`);
         if (!res.ok) throw new Error("Error en red");
         const packs = await res.json();
 
@@ -86,7 +87,8 @@ export default function TestimoniosPage() {
       });
 
       if (!res.ok) {
-        throw new Error("delete_failed");
+        window.alert(await describeApiError(res, "No se pudo eliminar el testimonio"));
+        return;
       }
 
       setReloadKey((prev) => prev + 1);
@@ -106,7 +108,7 @@ export default function TestimoniosPage() {
         <div className="rounded-2xl border border-border bg-surface p-8 shadow-sm">
           {modo === "listado" ? (
             <ListaRecurso<Testimonio>
-              endpoint={`${API_ENDPOINTS.TESTIMONIOS}?maxItems=50`}
+              endpoint={`${API_ENDPOINTS.TESTIMONIOS}?maxItems=1000`}
               titleField="persona"
               onAdd={abrirCrear}
               onEdit={abrirEditar}
````

</details>

<details><summary><b>editor.store.normapro.app</b> · <code>fix/editor-formularios</code> · 5 ficheros</summary>

- 66142a9 fix(editor): una fecha sin hora (noticias) se envía como fecha local aunque no se haya tocado, y el textarea bloqueado se ve atenuado como el resto
- ad3535d fix(editor): tildes en los avisos de eliminar y de JSON inválido
- cb51ccb fix(editor): las categorías de noticias se escriben «Medioambiente» y «Digitalización»
- e91bb9d fix(editor): el slug de una noticia solo se indica al crearla (al editar la API no lo cambia)
- 955f29d fix(editor): en soluciones por ámbito y por sector, la solución, el ámbito y el sector solo se eligen al crear
- 0cd5942 fix(editor): las fechas se muestran y se guardan en hora local, sin perder un día al reabrir eventos y noticias

````diff
diff --git a/src/components/shared/Editor.tsx b/src/components/shared/Editor.tsx
index 0234c0e..f0683f4 100644
--- a/src/components/shared/Editor.tsx
+++ b/src/components/shared/Editor.tsx
@@ -30,6 +30,15 @@ export function Editor<T extends object>({ endpoint, saveEndpoint, fields, idEdi
   const [saving, setSaving] = useState(false);
   const [saveErrorMsg, setSaveErrorMsg] = useState<string | null>(null);
 
+  // Fecha en hora local (como la hora, que se lee con getHours): si se cortara la cadena UTC,
+  // una fecha guardada a primera hora se mostraria (y se volveria a guardar) con un dia menos.
+  const toLocalDateString = (date: Date): string => {
+    const yyyy = date.getFullYear();
+    const mm = String(date.getMonth() + 1).padStart(2, '0');
+    const dd = String(date.getDate()).padStart(2, '0');
+    return `${yyyy}-${mm}-${dd}`;
+  };
+
   const extractDateFromValue = (value: unknown): string | null => {
     if (value === null || value === undefined) {
       return null;
@@ -37,6 +46,16 @@ export function Editor<T extends object>({ endpoint, saveEndpoint, fields, idEdi
 
     if (typeof value === 'string') {
       const trimmed = value.trim();
+
+      // Fecha con hora y zona (p. ej. "2026-05-09T22:00:00.000Z"): se pasa a la fecha local.
+      if (/\d{2}:\d{2}/.test(trimmed) && /(Z|[+-]\d{2}:?\d{2})$/i.test(trimmed)) {
+        const parsedWithZone = new Date(trimmed);
+        if (!Number.isNaN(parsedWithZone.getTime())) {
+          return toLocalDateString(parsedWithZone);
+        }
+      }
+
+      // Sin zona ("2026-05-10" o "2026-05-10 10:00:00"): ya es la fecha local, se toma tal cual.
       const isoLike = trimmed.match(/^(\d{4}-\d{2}-\d{2})/);
       if (isoLike) {
         return isoLike[1];
@@ -44,14 +63,14 @@ export function Editor<T extends object>({ endpoint, saveEndpoint, fields, idEdi
 
       const parsed = new Date(trimmed);
       if (!Number.isNaN(parsed.getTime())) {
-        return parsed.toISOString().slice(0, 10);
+        return toLocalDateString(parsed);
       }
 
       return null;
     }
 
     if (value instanceof Date && !Number.isNaN(value.getTime())) {
-      return value.toISOString().slice(0, 10);
+      return toLocalDateString(value);
     }
 
     return null;
@@ -217,6 +236,19 @@ export function Editor<T extends object>({ endpoint, saveEndpoint, fields, idEdi
     const hasFechaField = fields.some((campo) => String(campo.name) === 'fecha');
     const hasHoraField = fields.some((campo) => String(campo.name) === 'hora');
 
+    // Las fechas sin hora se envian como YYYY-MM-DD en hora local, no con la zona en la que llegaron del GET.
+    for (const campo of fields) {
+      const key = String(campo.name);
+      if (campo.type !== 'date' || (key === 'fecha' && hasHoraField)) {
+        continue;
+      }
+
+      const normalizedDate = extractDateFromValue(cleanedFormData[key]);
+      if (normalizedDate) {
+        cleanedFormData[key] = normalizedDate;
+      }
+    }
+
     if (hasFechaField && hasHoraField) {
       const fechaRaw = cleanedFormData.fecha;
       const horaRaw = cleanedFormData.hora;
@@ -279,26 +311,7 @@ export function Editor<T extends object>({ endpoint, saveEndpoint, fields, idEdi
           }
 
           if (campo.type === 'date') {
-            if (typeof valorActual === 'string') {
-              const trimmed = valorActual.trim();
-              const isoLike = trimmed.match(/^(\d{4}-\d{2}-\d{2})/);
-              if (isoLike) {
-                return isoLike[1];
-              }
-
-              const parsed = new Date(trimmed);
-              if (!Number.isNaN(parsed.getTime())) {
-                return parsed.toISOString().slice(0, 10);
-              }
-
-              return '';
-            }
-
-            if (valorActual instanceof Date && !Number.isNaN(valorActual.getTime())) {
-              return valorActual.toISOString().slice(0, 10);
-            }
-
-            return '';
+            return extractDateFromValue(valorActual) ?? '';
           }
 
           if (campo.type === 'time') {
@@ -339,19 +352,24 @@ export function Editor<T extends object>({ endpoint, saveEndpoint, fields, idEdi
           }
         })();
 
+        const bloqueado = Boolean(campo.soloAlCrear) && idEdicion !== null;
+
         return (
           <div key={String(campo.name)} className="flex flex-col gap-1">
             <label className="text-sm font-bold text-text-secondary">{campo.label}</label>
+            {bloqueado && <span className="text-xs text-text-muted">Solo se puede indicar al crear el registro.</span>}
             {campo.type === 'textarea' ? (
               <textarea
-                className="rounded-lg border border-border bg-surface px-3 py-2 text-text-primary"
+                className="rounded-lg border border-border bg-surface px-3 py-2 text-text-primary disabled:opacity-60"
                 value={safeString}
+                disabled={bloqueado}
                 onChange={(e) => handleChange(campo.name, e.target.value)}
               />
             ) : campo.type === 'select' ? (
               <select
-                className="rounded-lg border border-border bg-surface px-3 py-2 text-text-primary"
+                className="rounded-lg border border-border bg-surface px-3 py-2 text-text-primary disabled:opacity-60"
                 value={safeString}
+                disabled={bloqueado}
                 onChange={(e) => handleChange(campo.name, e.target.value)}
               >
                 <option value="">Selecciona una opción</option>
@@ -401,8 +419,9 @@ export function Editor<T extends object>({ endpoint, saveEndpoint, fields, idEdi
             ) : (
               <input
                 type={campo.type}
-                className="rounded-lg border border-border bg-surface px-3 py-2 text-text-primary"
+                className="rounded-lg border border-border bg-surface px-3 py-2 text-text-primary disabled:opacity-60"
                 value={safeString}
+                disabled={bloqueado}
                 onChange={(e) => handleChange(campo.name, e.target.value)}
               />
             )}
diff --git a/src/pages/modules/ActualidadPage.tsx b/src/pages/modules/ActualidadPage.tsx
index f71edf1..5ed199d 100644
--- a/src/pages/modules/ActualidadPage.tsx
+++ b/src/pages/modules/ActualidadPage.tsx
@@ -10,9 +10,9 @@ import type { CampoEsquema } from "../../types/editor";
 
 const ACTUALIDAD_FIELDS: CampoEsquema<Actualidad>[] = [
   { name: "title", label: "Título", type: "text" },
-  { name: "slug", label: "Slug", type: "text" },
+  { name: "slug", label: "Slug", type: "text", soloAlCrear: true }, // La API no cambia el slug al editar
   { name: "fecha", label: "Fecha", type: "date" },
-  { name: "categoria", label: "Categoría", type: "multiselect", options: ["Destacadas", "Tecnología", "Salud", 'Mediambiente', 'Digitalizacion', 'Formación', 'Industria', 'Seguridad alimentaria'] },
+  { name: "categoria", label: "Categoría", type: "multiselect", options: ["Destacadas", "Tecnología", "Salud", 'Medioambiente', 'Digitalización', 'Formación', 'Industria', 'Seguridad alimentaria'] },
   { name: "id_pack", label: "Pack", type: "select" },
   { name: "id_soluciones", label: "Id soluciones", type: "text" },
   { name: "imagen", label: "Imagen", type: "text" },
diff --git a/src/pages/modules/SolucionesAmbitosPage.tsx b/src/pages/modules/SolucionesAmbitosPage.tsx
index 0ccf9ce..794143d 100644
--- a/src/pages/modules/SolucionesAmbitosPage.tsx
+++ b/src/pages/modules/SolucionesAmbitosPage.tsx
@@ -10,8 +10,8 @@ import { getEditorToken } from "../../auth/session";
 import { RemoteRelationMultiSelector } from "../../components/campos/RemoteRelationMultiSelector";
 
 const SOLUCIONAMBITO_FIELDS: CampoEsquema<Solucion>[] = [
-  { name: "id_solucion", label: "Solución", type: "select", options: [] },
-  { name: "id_ambito", label: "Ámbito", type: "select", options: [] },
+  { name: "id_solucion", label: "Solución", type: "select", options: [], soloAlCrear: true },
+  { name: "id_ambito", label: "Ámbito", type: "select", options: [], soloAlCrear: true },
   { name: "description", label: "Nombre", type: "text" },
   { name: "title", label: "Título", type: "text" },
   { name: "subtitle", label: "Subtítulo", type: "text" },
diff --git a/src/pages/modules/SolucionesAmbitosSectoresPage.tsx b/src/pages/modules/SolucionesAmbitosSectoresPage.tsx
index 00dfea1..4c6d4f6 100644
--- a/src/pages/modules/SolucionesAmbitosSectoresPage.tsx
+++ b/src/pages/modules/SolucionesAmbitosSectoresPage.tsx
@@ -10,9 +10,9 @@ import { getEditorToken } from "../../auth/session";
 import { RemoteRelationMultiSelector } from "../../components/campos/RemoteRelationMultiSelector";
 
 const SOLUCIONAMBITOSECTOR_FIELDS: CampoEsquema<Solucion>[] = [
-  { name: "id_solucion", label: "Solución", type: "select", options: [] },
-  { name: "id_ambito", label: "Ámbito", type: "select", options: [] },
-  { name: "id_sector", label: "Sector", type: "select", options: [] },
+  { name: "id_solucion", label: "Solución", type: "select", options: [], soloAlCrear: true },
+  { name: "id_ambito", label: "Ámbito", type: "select", options: [], soloAlCrear: true },
+  { name: "id_sector", label: "Sector", type: "select", options: [], soloAlCrear: true },
   { name: "description", label: "Nombre", type: "text" },
   { name: "title", label: "Título", type: "text" },
   { name: "subtitle", label: "Subtítulo", type: "text" },
diff --git a/src/types/editor.ts b/src/types/editor.ts
index 3143d43..9238503 100644
--- a/src/types/editor.ts
+++ b/src/types/editor.ts
@@ -23,6 +23,7 @@ export interface CampoEsquema<T> {
   type: "text" | "textarea" | "number" | "date" | "time" | "select" | "multiselect" | "paragraphs" | "contenido_informe" | "indice_informe" | "autores_informe" | "componentes_json";
   options?: string[]; // Solo para selects y multiselects
   componentLibrary?: ComponentLibraryItem[];
+  soloAlCrear?: boolean; // Editable solo en el alta; al editar se muestra deshabilitado
 }
 
 export interface RecursoConfig<T> {
````

</details>

