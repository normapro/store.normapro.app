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
| `fix/swagger-yaml` | corrige los 8 errores YAML que ya había en `main` (0 después; 123 rutas) | 32/32 |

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

## 3. Orden de fusión y avisos

- **Store:**
  1. `plan-optimizacion-home`;
  2. las `fix/*`;
  3. `fix/descarga-informe-accesible` después de `fix/46-2-descarga-casilla`, y `fix/pie-instituto-accesible` después de `fix/62-1-pie`.
- **API:**
  - El orden da igual, salvo una cosa: después de fusionar `fix/editor-updates-parciales` y `fix/api-errores-y-login`, hay que pasar `sendControllerError` a los 15 `catch` de `editorStoreController` que quedan en la zona de los updates parciales.
  - `testController.ts` (no está montado) aún tiene 6 `e.status | 500`.
- **Despliegue:**
  1. la web con `fix/clientes-sin-url`;
  2. la API;
  3. el editor.
  - El editor reenvía `contenidos`/`componentes` (`preserveFields`) para no perder datos con la API actual. Con la API nueva sobra y se puede quitar más adelante.
- **Pendientes que se hacen después de fusionar:**
  - Que el login no revele qué emails existen por el tiempo de respuesta: hacer un `bcrypt.compare` con un hash ficticio en `editorAuthFacade`.
  - Que la portada de Instituto no repita la primera noticia ni el primer informe (I2.19).
  - Que la ficha de noticia muestre «Medioambiente» y «Digitalización» bien escritos.

## 4. Decisiones pendientes (usuario o Antonio)

- **Seguridad, brecha abierta:** `app/config/config.json` de la API tiene secretos de producción en git, y el secreto JWT es el mismo en todos los entornos. Hay que cambiar todas las claves y sacar el fichero del repo. Se ha dejado sin tocar a propósito.
- **La API pública devuelve errores de MySQL** (`storeController` responde `{ error: e }`). Si se le aplica `sendControllerError`, cambia lo que recibe la web.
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

## 5. No hecho, a propósito

- DDL de `leads` (F.26): hay que sacarlo de la BD real con `SHOW CREATE TABLE`.
- Lo que necesita contenido, diseño o tus decisiones: D.30 (SEO: T.12, T.13 y 38.8), D.13, D.26, ID.10, D.3 y D.23.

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

<details><summary><b>api-store.normapro.app</b> · <code>fix/38-9-noticias-fecha</code> · 0 ficheros</summary>



````diff

````

</details>

<details><summary><b>api-store.normapro.app</b> · <code>fix/st-api-05-cliente-url</code> · 0 ficheros</summary>



````diff

````

</details>

<details><summary><b>api-store.normapro.app</b> · <code>fix/editor-updates-parciales</code> · 0 ficheros</summary>



````diff

````

</details>

<details><summary><b>api-store.normapro.app</b> · <code>fix/api-errores-y-login</code> · 0 ficheros</summary>



````diff

````

</details>

<details><summary><b>api-store.normapro.app</b> · <code>fix/clientes-sin-url</code> · 22 ficheros</summary>

- ad2f162 fix(clientes): clienteTieneWeb va en src/libs, junto al resto de utilidades
- 13775be fix(clientes): los logos de clientes sin web no llevan enlace (1.1)
- 4a6dfcd fix(portada): «Solicitar asesoramiento →» no parte la flecha y la etiqueta «Formación» conserva la tilde
- 0c3142b fix(portada): títulos y textos del documento de optimización en Soluciones, Consultoría estratégica y Academia NormaPro
- a8e156f fix(portada): «Ver toda la actualidad» y la fecha de los eventos lleva el año
- c2ff04e fix(pie): textos del documento de optimización en la newsletter, los enlaces, INICIE, los sellos y la marca; «Solicitar asesoramiento →» abre el formulario
- 3b2eefa fix(cabecera): «Historias de clientes» y rótulo «Aplicaciones NormaPro» en el desplegable de aplicaciones
- bc8a2fd fix(portada): el titular nuevo va en tres líneas y el bloque principal crece para que no pise las capturas
- 664fa4d fix(cabecera): los sectores del desplegable de Soluciones son botones y se pueden abrir con el teclado
- f68e6e7 fix(formulario): título, texto, botón y mensajes del plan; avisa si falta la empresa o el correo no es válido; el foco entra en la ventana al abrirla
- 0d4bccb fix(portada): titular, subtítulo y botones nuevos del bloque principal; «Descubre nuestras soluciones» baja a los packs
- eff0b1e fix(cabecera): el menú móvil se cierra al navegar, el buscador y los desplegables no se abren a la vez, Escape los cierra y los botones dicen si están abiertos
- 1c4c290 fix(cabecera): «Encuentra soluciones para tu empresa en 60 segundos» en la franja, el menú móvil, la ventana «Descubrir» y la descripción del sitio
- d5f18e0 fix(clientes): el carrusel de logos no pinta un título vacío cuando no tiene texto
- d93d4c8 fix(pie): el resultado de la suscripción a la newsletter se anuncia a los lectores de pantalla
- 3c7c854 fix(informes): la ventana del informe guarda qué informe se pide, avisa con los textos del plan, marca los campos con error y devuelve el foco al cerrar
- 349d616 fix(informes): el título de cada informe es un h3 y la portada lleva el título como texto alternativo
- 8bcdcd6 fix(eventos): la portada enseña los dos próximos eventos y la solicitud lleva la fecha de la convocatoria
- b58095c fix(portada): «Ver todas las soluciones» al final de los packs lleva al catálogo completo
- 55c3b6a fix(portada): la franja de formación explica que los cursos están en FormaPro
- a00bdb0 fix(consultoria): el formulario que se abre desde la portada lleva el programa de consultoría elegido
- e86685f fix(portada): foco visible en las tarjetas de packs y aplicaciones, e imágenes decorativas sin texto alternativo repetido
- b9450f7 fix(portada): las áreas van en el orden Soluciones, Consultoría estratégica, Aplicaciones y Formación

````diff
diff --git a/src/app/sites/normapro/layout.tsx b/src/app/sites/normapro/layout.tsx
index 10ea3a0..cc21656 100644
--- a/src/app/sites/normapro/layout.tsx
+++ b/src/app/sites/normapro/layout.tsx
@@ -30,7 +30,7 @@ export async function generateMetadata(): Promise<Metadata> {
       default: NORMAPRO_SITE_NAME,
       template: `%s | ${NORMAPRO_SITE_NAME}`,
     },
-    description: "Encuentra productos específicos para tu empresa en 60 segundos.",
+    description: "Encuentra soluciones para tu empresa en 60 segundos.",
     applicationName: NORMAPRO_SITE_NAME,
     icons: { icon: "/iconopinguino@2x.png" },
     // Fuera de los dominios de producción (previews, .local, IPs) no se indexa.
diff --git a/src/components/Footer.tsx b/src/components/Footer.tsx
index 4d077fd..e14f9dd 100644
--- a/src/components/Footer.tsx
+++ b/src/components/Footer.tsx
@@ -80,13 +80,14 @@ acepta_politica: aceptaNewsletter,
 						<div className="w-full md:w-2/3">
 							<div className="flex flex-col md:flex-row">
 								<label htmlFor="newsletter-email" className="text-base block mb-1 w-full md:w-[400px] justify-center item-center py-2">
-									Mantente informado
+									<span className="block font-bold">Mantente al día</span>
+									<span className="block text-sm text-white/80">Recibe novedades normativas, recursos prácticos y noticias de NormaPro.</span>
 								</label>
 								<HoneypotField value={website} onChange={setWebsite} />
 								<input
 									id="newsletter-email"
 									type="email"
-									placeholder="Escribe tu email"
+									placeholder="Tu correo electrónico"
 									value={newsletterEmail}
 									onChange={(e) => setNewsletterEmail(e.target.value)}
 									disabled={isSubmittingNewsletter}
@@ -111,7 +112,7 @@ acepta_politica: aceptaNewsletter,
 								<span>Acepto recibir comunicaciones comerciales de NormaPro y la <Link href="/politica-de-privacidad" className="underline">política de privacidad</Link>.</span>
 							</label>
 							{newsletterMessage && (
-								<p className="mt-2 text-sm text-white/90">{newsletterMessage}</p>
+								<p role="status" className="mt-2 text-sm text-white/90">{newsletterMessage}</p>
 							)}
 						</div>
 						<div className="flex items-center gap-8 text-base">
@@ -144,19 +145,22 @@ acepta_politica: aceptaNewsletter,
 						<div className="col-span-12 md:col-span-6 flex flex-col md:grid md:grid-cols-2 md:gap-50 gap-5 text-base font-extrabold text-center md:text-left order-2 md:order-none">
 							<div className="space-y-5">
 								<Link href="/soluciones" className="block">Soluciones</Link>
-								<Link href="/formacion" className="block">Formación</Link>
-								<Link href="/historias" className="block">Historias con clientes</Link>
+								<Link href="/formacion" className="block">Academia NormaPro</Link>
+								<Link href="/historias" className="block">Historias de clientes</Link>
 								<Link href="/actualidad" className="block">Actualidad</Link>
-								<Link href="/informes" className="block">Informes</Link>
+								<Link href="/informes" className="block">Informes y guías</Link>
 							</div>
 							<div className="space-y-5">
 								<Link href="/nosotros" className="block">Quiénes somos</Link>
-								<Link href="/partners" className="block">Programa de Partners</Link>
+								<Link href="/partners" className="block">Programa de partners</Link>
 								<Link href="/trabaja" className="block">Trabaja en NormaPro</Link>
-								<Link href="/politicas" className="block">Políticas</Link>
+								<Link href="/politicas" className="block">Políticas corporativas</Link>
 								<button type="button" onClick={() => setOpenModal(true)} className="block w-full text-center md:text-left cursor-pointer">
 									Contacto
 								</button>
+								<button type="button" onClick={() => setOpenModal(true)} className="block w-full text-center md:text-left cursor-pointer text-[#00b2e3] underline underline-offset-4 whitespace-nowrap">
+									Solicitar asesoramiento →
+								</button>
 							</div>
 						</div>
 
@@ -171,12 +175,15 @@ acepta_politica: aceptaNewsletter,
 									className="rounded-xl"
 								/>
 							</Link>
-							<Image
-								src="/footer/iconoInstituto.svg"
-								alt="Instituto de Innovación Ciencia y Empresa"
-								width={160}
-								height={80}
-							/>
+							<div className="flex flex-col items-end gap-2 max-w-[220px] text-right">
+								<Image
+									src="/footer/iconoInstituto.svg"
+									alt="Instituto de Innovación Ciencia y Empresa"
+									width={160}
+									height={80}
+								/>
+								<p className="text-xs text-white/80">NormaPro es la plataforma tecnológica desarrollada por el Instituto de Innovación, Ciencia y Empresa (INICIE).</p>
+							</div>
 						</div>
 					</div>
 				</div>
@@ -188,6 +195,8 @@ acepta_politica: aceptaNewsletter,
 					{/* Certificaciones + miembros */}
 					<div className="flex flex-wrap justify-between items-center gap-6 md:mx-17">
 						{/* Certificaciones */}
+						<div className="flex flex-col items-center">
+						<span className="font-extralight text-[11px] text-gray-600 mb-2">Sistemas de gestión certificados</span>
 						<div className="place-items-center gap-6 flex md:flex-wrap md:items-center md:gap-15">
 							{[
 								{ img: "Grupo 4494@2x.png", alt: "AENOR Gestión de la calidad ISO 9001" },
@@ -205,6 +214,7 @@ acepta_politica: aceptaNewsletter,
 								/>
 							))}
 						</div>
+						</div>
 
 						{/* Separador vertical */}
 						<div className="hidden md:block w-[2px] h-[95px] bg-gray-300" />
@@ -234,13 +244,13 @@ acepta_politica: aceptaNewsletter,
 					{/* Texto legal */}
 					<div className="mt-6 pt-6 md:pt-0 flex flex-col md:flex-row text-center md:text-left justify-between items-center md:items-start gap-4 text-xs text-gray-500">
 						<p className="flex flex-row flex-wrap justify-center gap-x-6 gap-y-2 md:gap-10 order-1">
-							<Link href="/aviso-legal" className="underline whitespace-nowrap">Aviso Legal</Link>
+							<Link href="/aviso-legal" className="underline whitespace-nowrap">Aviso legal</Link>
 							<Link href="/politica-de-privacidad" className="underline whitespace-nowrap">Política de privacidad</Link>
 							<Link href="/politica-de-cookies-ue" className="underline whitespace-nowrap">Política de cookies</Link>
 							<CookieSettingsLink className="underline whitespace-nowrap" />
 						</p>
 						<p className="order-2 md:order-none">
-							NormaPro® es una marca registrada por Instituto de Innovación, Ciencia y Empresa
+							NormaPro® es una marca registrada del Instituto de Innovación, Ciencia y Empresa.
 						</p>
 					</div>
 				</div>
diff --git a/src/components/Formulario.tsx b/src/components/Formulario.tsx
index b895db0..d907f10 100644
--- a/src/components/Formulario.tsx
+++ b/src/components/Formulario.tsx
@@ -81,12 +81,22 @@ const Formulario: React.FC<FormularioProps> = ({ onClose, zIndexClass, interes }
     };
 
     if (!form.nombre.trim()) {
-      avisa("nombre", "Escribe tu nombre y tus apellidos.");
+      avisa("nombre", "Introduce tu nombre.");
       return;
     }
 
     if (!form.apellidos.trim()) {
-      avisa("apellidos", "Escribe tu nombre y tus apellidos.");
+      avisa("apellidos", "Introduce tus apellidos.");
+      return;
+    }
+
+    if (!form.empresa.trim()) {
+      avisa("empresa", "Introduce el nombre de tu empresa.");
+      return;
+    }
+
+    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
+      avisa("email", "Introduce una dirección de correo electrónico válida.");
       return;
     }
 
@@ -124,15 +134,10 @@ const Formulario: React.FC<FormularioProps> = ({ onClose, zIndexClass, interes }
       });
 
       if (!response.ok) {
-        const errorBody = await response.json().catch(() => null);
-        const apiMessage =
-          typeof errorBody?.error === "string"
-            ? errorBody.error
-            : "No se pudo enviar el formulario";
-        throw new Error(apiMessage);
+        throw new Error("No hemos podido enviar tu solicitud. Se ha producido un problema al enviar el formulario. Por favor, inténtalo de nuevo.");
       }
 
-      setSubmitMessage(`¡Gracias, ${form.nombre.trim()}! Hemos recibido tu consulta. Te contactaremos en breve.`);
+      setSubmitMessage("Gracias por contactar con NormaPro. Hemos recibido tu solicitud. Nuestro equipo se pondrá en contacto contigo para conocer tus necesidades y concertar una reunión personalizada.");
       setIsSent(true);
       setForm({
         nombre: "",
@@ -151,7 +156,7 @@ const Formulario: React.FC<FormularioProps> = ({ onClose, zIndexClass, interes }
       const message =
         error instanceof Error
           ? error.message
-          : "No se pudo enviar. Inténtalo de nuevo en unos minutos.";
+          : "No hemos podido enviar tu solicitud. Se ha producido un problema al enviar el formulario. Por favor, inténtalo de nuevo.";
       setSubmitMessage(message);
     } finally {
       setIsSubmitting(false);
@@ -174,7 +179,7 @@ const Formulario: React.FC<FormularioProps> = ({ onClose, zIndexClass, interes }
         <div className="sticky top-0 z-10 flex items-start justify-between bg-[#f4f5f7] p-5 pb-4 sm:p-8 sm:pb-4">
           <div>
             <h2 id="formulario-titulo" className="mb-2 text-left text-xl font-extrabold text-gray-800 sm:text-2xl">
-              Reserva una sesión estratégica con nosotros
+              Descubre cómo NormaPro puede ayudar a tu empresa
             </h2>
             <p className="mb-1 text-left text-sm font-bold text-gray-800 sm:text-base">
               Llámanos ahora al{" "}
@@ -183,8 +188,7 @@ const Formulario: React.FC<FormularioProps> = ({ onClose, zIndexClass, interes }
               </a>
             </p>
             <p className="max-w-2xl text-left text-sm text-gray-600 sm:text-base">
-              O rellena este formulario y nos pondremos en contacto contigo para
-              hacerte una demostración gratuita y sin compromiso.
+              Cuéntanos cómo podemos ayudarte. Nuestro equipo contactará contigo para conocer tus necesidades y concertar una reunión personalizada, gratuita y sin compromiso.
             </p>
           </div>
           <button
@@ -215,6 +219,7 @@ const Formulario: React.FC<FormularioProps> = ({ onClose, zIndexClass, interes }
               </label>
               <input
                 id="formulario-nombre"
+                autoFocus
                 name="nombre"
                 type="text"
                 maxLength={80}
@@ -320,7 +325,7 @@ const Formulario: React.FC<FormularioProps> = ({ onClose, zIndexClass, interes }
             </div>
             <div className="md:col-span-2">
               <label htmlFor="formulario-email" className="block text-sm font-semibold mb-2">
-                Email *
+                Correo electrónico *
               </label>
               <input
                 id="formulario-email"
@@ -406,7 +411,7 @@ const Formulario: React.FC<FormularioProps> = ({ onClose, zIndexClass, interes }
                 disabled={isSubmitting}
                 className="bg-[#0b1b4d] text-white font-semibold px-10 py-3 rounded-xl hover:bg-[#132a6e] transition"
               >
-                {isSubmitting ? "Enviando..." : "Enviar consulta"}
+                {isSubmitting ? "Enviando..." : "Solicitar asesoramiento"}
               </button>
             )}
           </div>
diff --git a/src/components/MainAplicacionesSection.tsx b/src/components/MainAplicacionesSection.tsx
index bb14e66..fb9299f 100644
--- a/src/components/MainAplicacionesSection.tsx
+++ b/src/components/MainAplicacionesSection.tsx
@@ -46,12 +46,12 @@ const MainAplicacionesSection = () => {
                 : `/${app.uriIcon || "default-icon.png"}`;
 
               return (
-                <Link href={`/aplicaciones/${app.slug}`} key={app.id_app} className="block h-full">
+                <Link href={`/aplicaciones/${app.slug}`} key={app.id_app} className="block h-full rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#010D3D]">
                   <div className="flex h-full items-start gap-3 rounded-lg p-2 text-left transition-colors hover:bg-white/60 sm:items-center sm:gap-4">
                     <div className="shrink-0 rounded-xl bg-[#EAF8FE] p-2">
                       <Image
                         src={iconSrc}
-                        alt={app.description}
+                        alt=""
                         width={36}
                         height={36}
                         className="h-9 w-9 sm:h-10 sm:w-10"
diff --git a/src/components/MainConsultoriaSection.tsx b/src/components/MainConsultoriaSection.tsx
index 30caa2f..e7d577a 100644
--- a/src/components/MainConsultoriaSection.tsx
+++ b/src/components/MainConsultoriaSection.tsx
@@ -19,6 +19,7 @@ const MainConsultoriaSectionContent = ({ isInstituto = false }: { isInstituto?:
   const searchParams = useSearchParams();
 
   const consultoriaParam = searchParams.get("consultoria");
+  const consultoriaElegida = consultorias.find((c) => String(c.id_consultoria) === consultoriaParam);
 
   useEffect(() => {
     setOpenModal(Boolean(consultoriaParam));
@@ -53,7 +54,7 @@ const MainConsultoriaSectionContent = ({ isInstituto = false }: { isInstituto?:
     general: isInstituto ? "bg-[#010D3D] text-[#FFFFFF]" : "bg-[#F2F2F5] text-[#010D3D]",
     cards: isInstituto ? "bg-[#343d64]" : "bg-[#FFFFFF]",
     title: isInstituto ? "Programas de consultoría" : "Consultoría estratégica",
-    description: isInstituto ? "Completos programas de consultoría dirigidos por un equipo de profesionales con más de 20 años de experiencia y especializados en Ingeniería y Compliance." : "Programas de Consultoría Estratégica basados en la Plataforma Digital NormaPro dirigidos por un equipo de profesionales con más de 20 años de experiencia y especializados en Ingeniería y Compliance."
+    description: isInstituto ? "Completos programas de consultoría dirigidos por un equipo de profesionales con más de 20 años de experiencia y especializados en Ingeniería y Compliance." : "Te acompañamos a diseñar, implantar y mejorar tus sistemas de gestión y procesos de negocio, combinando conocimiento experto y tecnología NormaPro."
   }
 
   return (
@@ -72,7 +73,7 @@ const MainConsultoriaSectionContent = ({ isInstituto = false }: { isInstituto?:
           >
             <Image
               src={consultoria.uriIcon ? `/main/${consultoria.uriIcon}` : "/main/default-icon.png"} 
-              alt={consultoria.description}
+              alt=""
               width={280}
               height={199}
               className="mx-auto object-contain mb-4 mt-4 h-[200px]"
@@ -91,14 +92,14 @@ const MainConsultoriaSectionContent = ({ isInstituto = false }: { isInstituto?:
                 onClick={() => handleOpenContact(consultoria.id_consultoria)}
                 className="bg-gradient-to-r from-[#00b2e3] to-[#cca1dd] text-white px-4 py-2 rounded-lg text-center"
               >
-                Contratar ahora
+                Solicitar reunión
               </button>
             </div>
           </div>
         ))}
       </div>
 
-      {openModal && <Formulario onClose={handleCloseContact} />}
+      {openModal && <Formulario onClose={handleCloseContact} interes={consultoriaElegida ? { tipo: "consultoria", texto: consultoriaElegida.description } : undefined} />}
     </section>
     </div>
   );
diff --git a/src/components/MainEventosSection.tsx b/src/components/MainEventosSection.tsx
index 6d10f09..c62673d 100644
--- a/src/components/MainEventosSection.tsx
+++ b/src/components/MainEventosSection.tsx
@@ -33,8 +33,9 @@ const MainEventosSection = ({ isInstituto = false }: { isInstituto?: boolean })
         const date = new Date(dateString);
         const day = date.getDate().toString().padStart(2, '0');
         const month = date.toLocaleString('es-ES', { month: 'short' }).toUpperCase().replace('.', '');
+        const year = date.getFullYear();
         const time = date.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });
-        return { day, month, time };
+        return { day, month, year, time };
     };
 
     if (isLoading) return null;
@@ -60,8 +61,8 @@ const MainEventosSection = ({ isInstituto = false }: { isInstituto?: boolean })
                 </p>
             ) : (
                 <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
-                    {eventos.map((evento) => {
-                        const { day, month, time } = formatEventDate(evento.fecha);
+                    {eventos.slice(0, 2).map((evento) => {
+                        const { day, month, year, time } = formatEventDate(evento.fecha);
 
                         return (
                             <div key={evento.id_evento} className="flex flex-col md:flex-row gap-6 items-start">
@@ -69,7 +70,7 @@ const MainEventosSection = ({ isInstituto = false }: { isInstituto?: boolean })
                                 {/* Tarjeta de Fecha */}
                                 <div className={theme.card + " text-white w-full md:w-64 aspect-square rounded-2xl flex flex-col items-center justify-center shadow-lg shrink-0"}>
                                     <span className="text-7xl font-black leading-none">{day}</span>
-                                    <span className="text-3xl font-bold text-gray-400 mt-1 uppercase">{month}</span>
+                                    <span className="text-3xl font-bold text-gray-400 mt-1 uppercase">{month} {year}</span>
                                     <div className="w-20 h-[2px] bg-gray-500 my-4 opacity-50"></div>
                                     <span className="text-3xl font-bold text-gray-400">{time}</span>
                                 </div>
@@ -97,7 +98,7 @@ const MainEventosSection = ({ isInstituto = false }: { isInstituto?: boolean })
         </section>
 
         {eventoSeleccionado && (
-            <Formulario onClose={() => setEventoSeleccionado(null)} interes={{ tipo: "evento", texto: eventoSeleccionado.title }} />
+            <Formulario onClose={() => setEventoSeleccionado(null)} interes={{ tipo: "evento", texto: `${eventoSeleccionado.title} (${eventoSeleccionado.fecha.slice(0, 10)})` }} />
         )}
     </div>
     );
diff --git a/src/components/MainFormacionSection.tsx b/src/components/MainFormacionSection.tsx
index 683e133..d06bee5 100644
--- a/src/components/MainFormacionSection.tsx
+++ b/src/components/MainFormacionSection.tsx
@@ -30,9 +30,10 @@ const MainFormacionSection = ({ isInstituto = false}: { isInstituto?: boolean })
     <div className={theme.general}>
       <section className="max-w-7xl mx-auto px-6 py-12">
         <div className={theme.card + " rounded-xl w-full md:h-[460px] mt-10 mb-10 relative overflow-hidden"}>
-          <h2 className="text-center text-[32px] font-black text-[#010D3D] mb-4 mt-6">Formación</h2>
+          {!isInstituto && <p className="text-center text-sm font-bold text-[#010D3D] mt-6">Formación</p>}
+          <h2 className={"text-center text-[32px] font-black text-[#010D3D] mb-4 " + (isInstituto ? "mt-6" : "")}>{isInstituto ? "Formación" : "Academia NormaPro"}</h2>
           <p className="text-center text-[#010D3D] max-w-3xl mx-auto mb-6">
-            Navegamos contigo hacia una evolución tecnológica accesible, segura y sin barreras.
+            {isInstituto ? "Navegamos contigo hacia una evolución tecnológica accesible, segura y sin barreras." : "Formación para comprender la normativa y aplicarla en tu empresa."}
           </p>
 
           <div className="flex justify-center mb-10">
@@ -40,7 +41,7 @@ const MainFormacionSection = ({ isInstituto = false}: { isInstituto?: boolean })
               href="/formacion"
               className="mt-4 bg-gradient-to-r from-[#00b2e3] to-[#cca1dd] shadow-md text-white px-4 py-2 rounded-lg font-bold hover:opacity-90 transition"
             >
-              Explora nuestros cursos <FontAwesomeIcon icon={faArrowUpRightFromSquare} />
+              {isInstituto ? <>Explora nuestros cursos <FontAwesomeIcon icon={faArrowUpRightFromSquare} /></> : "Ver todos los cursos"}
             </Link>
           </div>
 
@@ -55,7 +56,10 @@ const MainFormacionSection = ({ isInstituto = false}: { isInstituto?: boolean })
         {/* Los usuarios de NormaPro ya tienen la formación normativa incluida: mismo destino que «Entrar» */}
         {!isInstituto && (
           <div className="flex flex-col md:flex-row items-center justify-between gap-4 rounded-xl bg-[#f9d7e3] px-6 py-5 text-[#010D3D]">
-            <p className="font-bold text-center md:text-left">Formación normativa incluida para usuarios de NormaPro</p>
+            <div className="text-center md:text-left">
+              <p className="font-bold">Formación normativa incluida para usuarios de NormaPro</p>
+              <p className="text-sm">Accede a los cursos disponibles a través de FormaPro.</p>
+            </div>
             <a
               href="https://danubio.normapro.es"
               className="rounded-lg bg-[#010D3D] px-5 py-2 font-bold text-white hover:bg-[#04176f] transition whitespace-nowrap"
diff --git a/src/components/MainHeroCarousel.tsx b/src/components/MainHeroCarousel.tsx
index 5b9fd47..40d9ca5 100644
--- a/src/components/MainHeroCarousel.tsx
+++ b/src/components/MainHeroCarousel.tsx
@@ -21,7 +21,7 @@ const MainHeroCarousel = () => {
 	const [openModal, setOpenModal] = useState(false);
 
 	return (
-		<section className="relative w-full md:h-[780px] flex flex-col items-center text-center text-[#010D3D] overflow-hidden bg-[#FFFFFF] pt-12 pb-8 md:pt-8 md:pb-0">
+		<section className="relative w-full md:h-[800px] lg:h-[880px] flex flex-col items-center text-center text-[#010D3D] overflow-hidden bg-[#FFFFFF] pt-12 pb-8 md:pt-8 md:pb-0">
 
 			{/* Fondo decorativo izquierdo — Desktop */}
 			<div
@@ -46,18 +46,25 @@ const MainHeroCarousel = () => {
 			/>
 
 			{/* Texto y CTA */}
-			<div className="relative z-30 px-4 max-w-4xl">
-				<h1 className="text-3xl md:text-5xl font-black">Digitalización sin límites</h1>
-				<p className="text-base md:text-lg mt-2">
-					Navegamos contigo hacia una evolución tecnológica accesible, segura y sin barreras.
+			<div className="relative z-30 px-4 max-w-6xl">
+				<h1 className="text-3xl md:text-4xl lg:text-5xl font-black leading-tight">Controla el cumplimiento normativo. <br className="hidden md:inline" />Automatiza tus procesos. <br className="hidden md:inline" />Mejora los resultados de tu empresa.</h1>
+				<p className="text-base md:text-lg mt-2 max-w-3xl mx-auto">
+					NormaPro combina tecnología propia y consultoría especializada para ayudarte a reducir riesgos, simplificar la gestión y mejorar la eficiencia de tu organización.
 				</p>
-				<p className="mt-6 font-bold text-sm md:text-base">Descubre cómo podemos ayudar a tu empresa</p>
+				<div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
 				<button
 					onClick={() => setOpenModal(true)}
-					className="mt-4 bg-gradient-to-r from-[#00b2e3] to-[#cca1dd] shadow-md text-white text-base md:text-lg px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition"
+					className="bg-gradient-to-r from-[#00b2e3] to-[#cca1dd] shadow-md text-white text-base md:text-lg px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition"
 				>
-					Solicita un diagnóstico gratuito
+					Solicita asesoramiento personalizado
 				</button>
+				<a
+					href="#soluciones"
+					className="border-2 border-[#010D3D] text-[#010D3D] text-base md:text-lg px-6 py-3 rounded-lg font-semibold hover:bg-[#010D3D] hover:text-white transition"
+				>
+					Descubre nuestras soluciones
+				</a>
+				</div>
 			</div>
 
 			{/* Composición de imágenes — Desktop */}
diff --git a/src/components/MainPacksSection.tsx b/src/components/MainPacksSection.tsx
index 696bb79..30de368 100644
--- a/src/components/MainPacksSection.tsx
+++ b/src/components/MainPacksSection.tsx
@@ -31,10 +31,10 @@ const MainPacksSection = () => {
             : packs.filter((p) => p.categoria === selectedCategoria);
 
     return (
-        <section className="max-w-7xl mx-auto px-6 py-12">
-            <h2 className="text-center text-[32px] font-black text-[#010D3D] mb-4">Packs</h2>
+        <section id="soluciones" className="max-w-7xl mx-auto px-6 py-12 scroll-mt-20">
+            <h2 className="text-center text-[32px] font-black text-[#010D3D] mb-4">Soluciones NormaPro para tu empresa</h2>
             <p className="text-center text-[#010D3D] max-w-3xl mx-auto mb-6">
-                Todo lo que necesitas para tener tu empresa o el área de la que eres responsable bajo control, agilizar procesos internos del negocio y cumplir con la normativa.
+                Descubre nuestras soluciones para controlar el cumplimiento normativo, automatizar procesos y mejorar la eficiencia de tu organización.
             </p>
 
             <div className="flex justify-center mb-10">
@@ -73,7 +73,7 @@ const MainPacksSection = () => {
                     <Link
                         key={pack.id_pack}
                         href={`/soluciones/${pack.slug_ambito}/packs/${pack.slug}`}
-                        className="group bg-[#EAF8FE] p-6 rounded-xl text-[#010D3D] shadow-sm flex items-center justify-between gap-4 transition"
+                        className="group bg-[#EAF8FE] p-6 rounded-xl text-[#010D3D] shadow-sm flex items-center justify-between gap-4 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00aae0]"
                     >
                         {/* Texto izquierda */}
                         <div className="flex flex-col gap-3">
@@ -87,7 +87,7 @@ const MainPacksSection = () => {
                         <div className="shrink-0">
                             <Image
                                 src={pack.uriIcon ? `/main/${pack.uriIcon}` : "/main/default-icon.png"}
-                                alt={pack.description}
+                                alt=""
                                 width={120}
                                 height={100}
                                 className="object-contain"
@@ -96,6 +96,12 @@ const MainPacksSection = () => {
                     </Link>
                 ))}
             </div>
+
+            <div className="flex justify-center mt-8">
+                <Link href="/soluciones/all" className="text-l font-bold text-[#010d3d] underline underline-offset-4">
+                    Ver todas las soluciones
+                </Link>
+            </div>
         </section>
     );
 };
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
diff --git a/src/components/formacionCard.tsx b/src/components/formacionCard.tsx
index 6e49ee9..dba7742 100644
--- a/src/components/formacionCard.tsx
+++ b/src/components/formacionCard.tsx
@@ -15,7 +15,7 @@ const FormacionCard = ({ formacion }: Props) => {
       {/* Imagen de fondo */}
       <Image
         src={formacion.public_url || "/main/default-icon.png"}
-        alt={formacion.description}
+        alt={formacion.title}
         fill
         className="object-cover"
       />
diff --git a/src/components/home/HomeNormapro.tsx b/src/components/home/HomeNormapro.tsx
index 4208987..eaedf6c 100644
--- a/src/components/home/HomeNormapro.tsx
+++ b/src/components/home/HomeNormapro.tsx
@@ -63,11 +63,11 @@ export default function HomeNormapro() {
       </FadeInOnScroll>
 
       <FadeInOnScroll>
-        <MainAplicacionesSection />
+        <MainConsultoriaSection />
       </FadeInOnScroll>
 
       <FadeInOnScroll>
-        <MainConsultoriaSection />
+        <MainAplicacionesSection />
       </FadeInOnScroll>
 
       <FadeInOnScroll>
@@ -93,7 +93,7 @@ export default function HomeNormapro() {
                 href="/actualidad"
                 className="text-l font-bold text-[#010d3d] underline underline-offset-4"
               >
-                Ver todas las noticias
+                Ver toda la actualidad
               </Link>
             </div>
             <div className="mt-8">
diff --git a/src/components/informes/InformesGridSection.tsx b/src/components/informes/InformesGridSection.tsx
index 0b11604..3774024 100644
--- a/src/components/informes/InformesGridSection.tsx
+++ b/src/components/informes/InformesGridSection.tsx
@@ -81,7 +81,7 @@ export default function InformesGridSection({ showOnlyLastThree = false, isInsti
                   {imagePath ? (
                     <Image
                       src={imagePath}
-                      alt={imagePath}
+                      alt={titulo}
                       fill
                       className="object-cover"
                       sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
@@ -99,25 +99,29 @@ export default function InformesGridSection({ showOnlyLastThree = false, isInsti
 
                 {informePath ? (
                   isInstituto ? (
+                    <h3 className="mt-3 min-h-[7.25rem]">
                     <Link
                       href={`https://www.normapro.es/informes/${informePath}?ref=instituto`}
                       target="_blank" rel="noopener noreferrer"
-                      className="mt-3 text-base font-bold text-[#010d3d] leading-tight min-h-[7.25rem] hover:underline underline-offset-4"
+                      className="text-base font-bold text-[#010d3d] leading-tight hover:underline underline-offset-4"
                     >
                       {titulo}
                     </Link>
+                    </h3>
                   ) : (
+                    <h3 className="mt-3 min-h-[7.25rem]">
                     <Link
                       href={`/informes/${informePath}`}
-                      className="mt-3 text-base font-bold text-[#010d3d] leading-tight min-h-[7.25rem] hover:underline underline-offset-4"
+                      className="text-base font-bold text-[#010d3d] leading-tight hover:underline underline-offset-4"
                     >
                       {titulo}
                     </Link>
+                    </h3>
                   )
                 ) : (
-                  <h2 className="mt-3 text-base font-bold text-[#010d3d] leading-tight min-h-[7.25rem]">
+                  <h3 className="mt-3 text-base font-bold text-[#010d3d] leading-tight min-h-[7.25rem]">
                     {titulo}
-                  </h2>
+                  </h3>
                 )}
 
                 {informePath && !showOnlyLastThree ? (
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
diff --git a/src/components/landings/DescargaInformeModal.tsx b/src/components/landings/DescargaInformeModal.tsx
index 8ad4437..ec96725 100644
--- a/src/components/landings/DescargaInformeModal.tsx
+++ b/src/components/landings/DescargaInformeModal.tsx
@@ -66,6 +66,13 @@ const DescargaInformeModal = ({
         setSubmitMessage(null);
     }, [isOpen, initialEmail]);
 
+    // Al cerrar, el foco vuelve al botón que abrió la ventana
+    useEffect(() => {
+        if (!isOpen) return;
+        const anterior = document.activeElement as HTMLElement | null;
+        return () => anterior?.focus();
+    }, [isOpen]);
+
     // La ventana se cierra con Escape
     useEffect(() => {
         if (!isOpen) return;
@@ -79,7 +86,7 @@ const DescargaInformeModal = ({
     const validate = (data: FormValues): FormErrors => {
         const nextErrors: FormErrors = {};
 
-        if (!data.nombre.trim()) nextErrors.nombre = 'Este campo es obligatorio';
+        if (!data.nombre.trim()) nextErrors.nombre = 'Introduce tu nombre.';
         if (!data.apellidos.trim()) nextErrors.apellidos = 'Este campo es obligatorio';
         if (!data.empresa.trim()) nextErrors.empresa = 'Este campo es obligatorio';
         if (!data.cargo.trim()) nextErrors.cargo = 'Este campo es obligatorio';
@@ -87,7 +94,7 @@ const DescargaInformeModal = ({
         if (!data.empleados.trim()) nextErrors.empleados = 'Este campo es obligatorio';
         if (!data.telefono.trim()) nextErrors.telefono = 'Este campo es obligatorio';
         if (!data.email.trim()) nextErrors.email = 'Este campo es obligatorio';
-        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) nextErrors.email = 'Escribe un email válido';
+        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) nextErrors.email = 'Introduce una dirección de correo electrónico válida.';
         if (!data.politica) nextErrors.politica = 'Debes aceptar la política de privacidad';
 
         return nextErrors;
@@ -144,18 +151,15 @@ const DescargaInformeModal = ({
                     acepta_marketing: values.marketing,
                     acepta_contacto: values.demo,
                     acepta_politica: values.politica,
+                    interes: tituloInforme,
+                    interes_tipo: 'informe',
                     origen_ruta,
                     website,
                 }),
             });
 
             if (!response.ok) {
-                const errorBody = await response.json().catch(() => null);
-                const apiMessage =
-                    typeof errorBody?.error === 'string'
-                        ? errorBody.error
-                        : 'No se pudo enviar el formulario';
-                throw new Error(apiMessage);
+                throw new Error('No hemos podido tramitar tu solicitud. Se ha producido un problema al procesar tu solicitud. Por favor, inténtalo de nuevo.');
             }
 
             onClose();
@@ -164,7 +168,7 @@ const DescargaInformeModal = ({
             const message =
                 error instanceof Error
                     ? error.message
-                    : 'No se pudo enviar. Intentalo de nuevo en unos minutos.';
+                    : 'No hemos podido tramitar tu solicitud. Se ha producido un problema al procesar tu solicitud. Por favor, inténtalo de nuevo.';
             setSubmitMessage(message);
         } finally {
             setIsSubmitting(false);
@@ -232,6 +236,7 @@ const DescargaInformeModal = ({
                                     Nombre
                                     <input
                                         name="nombre"
+                                        aria-invalid={!!errors.nombre}
                                         value={values.nombre}
                                         onChange={handleFieldChange}
                                         className="mt-1 h-11 w-full rounded-xl border border-[#ccd1df] bg-white px-3 text-sm sm:text-base"
@@ -244,6 +249,7 @@ const DescargaInformeModal = ({
                                     Apellidos
                                     <input
                                         name="apellidos"
+                                        aria-invalid={!!errors.apellidos}
                                         value={values.apellidos}
                                         onChange={handleFieldChange}
                                         className="mt-1 h-11 w-full rounded-xl border border-[#ccd1df] bg-white px-3 text-sm sm:text-base"
@@ -256,6 +262,7 @@ const DescargaInformeModal = ({
                                     Empresa
                                     <input
                                         name="empresa"
+                                        aria-invalid={!!errors.empresa}
                                         value={values.empresa}
                                         onChange={handleFieldChange}
                                         className="mt-1 h-11 w-full rounded-xl border border-[#ccd1df] bg-white px-3 text-sm sm:text-base"
@@ -268,6 +275,7 @@ const DescargaInformeModal = ({
                                     Cargo en la empresa
                                     <input
                                         name="cargo"
+                                        aria-invalid={!!errors.cargo}
                                         value={values.cargo}
                                         onChange={handleFieldChange}
                                         className="mt-1 h-11 w-full rounded-xl border border-[#ccd1df] bg-white px-3 text-sm sm:text-base"
@@ -280,6 +288,7 @@ const DescargaInformeModal = ({
                                     País
                                     <input
                                         name="pais"
+                                        aria-invalid={!!errors.pais}
                                         value={values.pais}
                                         onChange={handleFieldChange}
                                         className="mt-1 h-11 w-full rounded-xl border border-[#ccd1df] bg-white px-3 text-sm sm:text-base"
@@ -309,6 +318,7 @@ const DescargaInformeModal = ({
                                     Teléfono
                                     <input
                                         name="telefono"
+                                        aria-invalid={!!errors.telefono}
                                         value={values.telefono}
                                         onChange={handleFieldChange}
                                         className="mt-1 h-11 w-full rounded-xl border border-[#ccd1df] bg-white px-3 text-sm sm:text-base"
@@ -321,6 +331,8 @@ const DescargaInformeModal = ({
                                     Email
                                     <input
                                         name="email"
+                                        aria-invalid={!!errors.email}
+                                        type="email"
                                         value={values.email}
                                         onChange={handleFieldChange}
                                         className="mt-1 h-11 w-full rounded-xl border border-[#ccd1df] bg-white px-3 text-sm sm:text-base"
@@ -331,7 +343,7 @@ const DescargaInformeModal = ({
                             </div>
 
                             {submitMessage && (
-                                <p className="text-left text-sm text-[#b42318]">{submitMessage}</p>
+                                <p role="alert" className="text-left text-sm text-[#b42318]">{submitMessage}</p>
                             )}
 
                             <label className="flex items-start gap-2 text-left text-sm sm:text-base text-[#1b2a53]">
diff --git a/src/components/menu/AplicationsDropDown.tsx b/src/components/menu/AplicationsDropDown.tsx
index 80ef7a1..0a7a4a0 100644
--- a/src/components/menu/AplicationsDropDown.tsx
+++ b/src/components/menu/AplicationsDropDown.tsx
@@ -33,7 +33,7 @@ const AplicacionesDropdown = () => {
 
       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
         <h3 className="mb-4 pb-2 border-b border-[#CCCED7] text-[14px] text-[#010D3D] opacity-50 font-mulish leading-[20px]">
-          Tecnología
+          Aplicaciones NormaPro
           </h3>
         
 
diff --git a/src/components/menu/ModalDescubrir.tsx b/src/components/menu/ModalDescubrir.tsx
index cd28cc0..5ffebd4 100644
--- a/src/components/menu/ModalDescubrir.tsx
+++ b/src/components/menu/ModalDescubrir.tsx
@@ -67,7 +67,7 @@ const ModalDescubrir = ({ isOpen, onClose }: ModalDescubrirProps) => {
             {step === 1 && (
                 <div className="relative bg-[#020a31] w-full max-w-md rounded-[24px] p-6 md:p-10 shadow-2xl text-center border border-white/5 animate-in fade-in zoom-in duration-200">
                     <h2 className="text-white text-lg md:text-xl font-bold leading-tight mb-8 px-2">
-                        Encuentra los productos específicos para tu empresa en 60 segundos
+                        Encuentra soluciones para tu empresa en 60 segundos
                     </h2>
                     <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
                         <button
@@ -148,14 +148,14 @@ const ModalDescubrir = ({ isOpen, onClose }: ModalDescubrirProps) => {
                                 onClick={onClose} // Cerramos el modal al navegar
                                 className="inline-block bg-[#010d3d] text-white font-bold py-3.5 px-10 rounded-xl hover:bg-[#011640] transition-colors mt-4 text-center"
                             >
-                                Ver productos
+                                Ver soluciones
                             </Link>
                         ) : (
                             <button
                                 disabled
                                 className="bg-slate-300 text-white font-bold py-3.5 px-10 rounded-xl mt-4 cursor-not-allowed"
                             >
-                                Ver productos
+                                Ver soluciones
                             </button>
                         )}
                     </div>
diff --git a/src/components/menu/Navbar.tsx b/src/components/menu/Navbar.tsx
index 9025e6f..977834d 100644
--- a/src/components/menu/Navbar.tsx
+++ b/src/components/menu/Navbar.tsx
@@ -32,6 +32,7 @@ const Navbar = ({ isChatHidden, onShowChat }: NavbarProps) => {
     setIsSolutionsOpen(false);
     setIsAplicacionesOpen(false);
     setIsConsultoriaOpen(false);
+    setIsSearchOpen(false);
   };
   const [isModalOpen, setIsModalOpen] = useState(false);
   const [isSearchOpen, setIsSearchOpen] = useState(false);
@@ -53,8 +54,15 @@ const Navbar = ({ isChatHidden, onShowChat }: NavbarProps) => {
   // Al cambiar de página se cierran los desplegables y el buscador
   useEffect(() => {
     setAllDropdownsToFalse();
-    setIsSearchOpen(false);
+    setIsMobileMenuOpen(false);
   }, [pathname]);
+
+  // Escape cierra los desplegables y el buscador
+  useEffect(() => {
+    const onKeyDown = (e: KeyboardEvent) => { if (e.key === "Escape") setAllDropdownsToFalse(); };
+    window.addEventListener("keydown", onKeyDown);
+    return () => window.removeEventListener("keydown", onKeyDown);
+  }, []);
   const tabOrder = ["Resultados", "Aplicaciones", "Soluciones"];
 
   const fetchResults = useCallback(async (query: string) => {
@@ -136,7 +144,7 @@ const Navbar = ({ isChatHidden, onShowChat }: NavbarProps) => {
       <div className="hidden md:block bg-gradient-to-r from-[#b2e8f7] via-[#ede3f5] to-[#d0f3f0] relative">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="text-center py-2 text-sm text-gray-700">
-            Encuentra productos específicos para tu empresa en 60 segundos.{" "}
+            Encuentra soluciones para tu empresa en 60 segundos.{" "}
             <button type="button" onClick={() => setIsModalOpen(true)} className="hover:underline"><b>Descubrir →</b></button>
           </div>
         </div>
@@ -175,7 +183,7 @@ const Navbar = ({ isChatHidden, onShowChat }: NavbarProps) => {
                 </button>
               </div>
               <Link href="/formacion" className="text-[14px] text-[#010d3d]">Formación</Link>
-              <Link href="/historias" className="text-[14px] text-[#010d3d]">Historias con clientes</Link>
+              <Link href="/historias" className="text-[14px] text-[#010d3d]">Historias de clientes</Link>
             </div>
 
             <div className="hidden md:flex items-center space-x-4">
@@ -184,7 +192,7 @@ const Navbar = ({ isChatHidden, onShowChat }: NavbarProps) => {
                   <FontAwesomeIcon icon={faMessageSmile} />
                 </button>
               )}
-              <button onClick={() => setIsSearchOpen(!isSearchOpen)} className={`p-2 w-10 h-10 rounded-full flex items-center justify-center transition-colors ${isSearchOpen ? "bg-[#eceef5]" : "hover:bg-gray-100"}`}>
+              <button onClick={() => { const abrir = !isSearchOpen; setAllDropdownsToFalse(); setIsSearchOpen(abrir); }} aria-label="Abrir buscador" aria-expanded={isSearchOpen} className={`p-2 w-10 h-10 rounded-full flex items-center justify-center transition-colors ${isSearchOpen ? "bg-[#eceef5]" : "hover:bg-gray-100"}`}>
                 <FontAwesomeIcon icon={faMagnifyingGlass} />
               </button>
               <NormaProAccessButton />
@@ -194,7 +202,7 @@ const Navbar = ({ isChatHidden, onShowChat }: NavbarProps) => {
               <button onClick={() => { setIsSearchOpen((prev) => !prev); setIsMobileMenuOpen(false); }} className={`p-2 w-10 h-10 rounded-full flex items-center justify-center transition-colors ${isSearchOpen ? "bg-[#eceef5]" : "hover:bg-gray-100"}`} aria-label="Abrir buscador">
                 <FontAwesomeIcon icon={faMagnifyingGlass} className="text-[#010d3d]" />
               </button>
-              <button onClick={() => setIsMobileMenuOpen((prev) => !prev)} className="p-2 w-10 h-10 rounded-full flex items-center justify-center hover:bg-gray-100" aria-label="Abrir menu movil">
+              <button onClick={() => setIsMobileMenuOpen((prev) => !prev)} className="p-2 w-10 h-10 rounded-full flex items-center justify-center hover:bg-gray-100" aria-label="Abrir menú" aria-expanded={isMobileMenuOpen}>
                 <FontAwesomeIcon icon={isMobileMenuOpen ? faXmark : faBars} className="text-[#010d3d]" />
               </button>
             </div>
@@ -214,7 +222,7 @@ const Navbar = ({ isChatHidden, onShowChat }: NavbarProps) => {
               <div className="px-4 py-4 flex flex-col gap-1 text-[#010d3d]">
 
                 {/* Soluciones */}
-                <button onClick={() => { setIsMobileSolutionsOpen((prev) => !prev); setIsMobileAppsOpen(false); setIsMobileConsultoriaOpen(false); }} className="w-full py-4 flex items-center justify-between font-medium border-b border-gray-200">
+                <button onClick={() => { setIsMobileSolutionsOpen((prev) => !prev); setIsMobileAppsOpen(false); setIsMobileConsultoriaOpen(false); }} aria-expanded={isMobileSolutionsOpen} className="w-full py-4 flex items-center justify-between font-medium border-b border-gray-200">
                   Soluciones
                   <FontAwesomeIcon icon={faChevronDown} className={`transition-transform ${isMobileSolutionsOpen ? "rotate-180" : ""}`} />
                 </button>
@@ -227,7 +235,7 @@ const Navbar = ({ isChatHidden, onShowChat }: NavbarProps) => {
                 </AnimatePresence>
 
                 {/* Aplicaciones */}
-                <button onClick={() => { setIsMobileAppsOpen((prev) => !prev); setIsMobileSolutionsOpen(false); setIsMobileConsultoriaOpen(false); }} className="w-full py-4 flex items-center justify-between font-medium border-b border-gray-200">
+                <button onClick={() => { setIsMobileAppsOpen((prev) => !prev); setIsMobileSolutionsOpen(false); setIsMobileConsultoriaOpen(false); }} aria-expanded={isMobileAppsOpen} className="w-full py-4 flex items-center justify-between font-medium border-b border-gray-200">
                   Aplicaciones
                   <FontAwesomeIcon icon={faChevronDown} className={`transition-transform ${isMobileAppsOpen ? "rotate-180" : ""}`} />
                 </button>
@@ -244,7 +252,7 @@ const Navbar = ({ isChatHidden, onShowChat }: NavbarProps) => {
                 </AnimatePresence>
 
                 {/* Consultoría */}
-                <button onClick={() => { setIsMobileConsultoriaOpen((prev) => !prev); setIsMobileSolutionsOpen(false); setIsMobileAppsOpen(false); }} className="w-full py-4 flex items-center justify-between font-medium border-b border-gray-200">
+                <button onClick={() => { setIsMobileConsultoriaOpen((prev) => !prev); setIsMobileSolutionsOpen(false); setIsMobileAppsOpen(false); }} aria-expanded={isMobileConsultoriaOpen} className="w-full py-4 flex items-center justify-between font-medium border-b border-gray-200">
                   Consultoría
                   <FontAwesomeIcon icon={faChevronDown} className={`transition-transform ${isMobileConsultoriaOpen ? "rotate-180" : ""}`} />
                 </button>
@@ -261,9 +269,9 @@ const Navbar = ({ isChatHidden, onShowChat }: NavbarProps) => {
                 </AnimatePresence>
 
                 <Link href="/formacion" onClick={() => setIsMobileMenuOpen(false)} className="py-4 font-medium border-b border-gray-200">Formación</Link>
-                <Link href="/historias" onClick={() => setIsMobileMenuOpen(false)} className="py-4 font-medium border-b border-gray-200">Historias con clientes</Link>
+                <Link href="/historias" onClick={() => setIsMobileMenuOpen(false)} className="py-4 font-medium border-b border-gray-200">Historias de clientes</Link>
                 <div className="mt-4 rounded-lg bg-gradient-to-r from-[#b2e8f7] via-[#ede3f5] to-[#d0f3f0] p-4 text-center text-sm text-gray-700">
-                  Encuentra productos específicos para tu empresa en 60 segundos.
+                  Encuentra soluciones para tu empresa en 60 segundos.
                   <button type="button" onClick={() => { setIsMobileMenuOpen(false); setIsModalOpen(true); }} className="mt-3 w-full rounded-lg px-4 py-2 text-white font-bold bg-gradient-to-r from-[#00B2E3] to-[#CCA1DD]">
                     Descubrir →
                   </button>
diff --git a/src/components/menu/SolutionsDropdown.tsx b/src/components/menu/SolutionsDropdown.tsx
index a8eba2f..b400d0b 100644
--- a/src/components/menu/SolutionsDropdown.tsx
+++ b/src/components/menu/SolutionsDropdown.tsx
@@ -94,15 +94,16 @@ const SolutionsDropdown = ({ mobile = false, onNavigate }: Props) => {
             <ul className="flex flex-col gap-1">
               {sectores.map((sector) => (
                 <li key={sector.id_sector}>
-                  <span
+                  <button
+                    type="button"
                     onClick={() => {
                       setSelectedSector(sector.slug);
                       setModalOpen(true);
                     }}
-                    className="block py-1 text-[14px] font-bold text-[#010D3D] font-mulish hover:underline cursor-pointer"
+                    className="block text-left py-1 text-[14px] font-bold text-[#010D3D] font-mulish hover:underline cursor-pointer"
                   >
                     {sector.description}
-                  </span>
+                  </button>
                 </li>
               ))}
             </ul>
@@ -184,12 +185,13 @@ const SolutionsDropdown = ({ mobile = false, onNavigate }: Props) => {
               <ul className="space-y-[6px] ml-[10px]">
                 {sectores.map((sector) => (
                   <li key={sector.id_sector}>
-                    <span
+                    <button
+                      type="button"
                       onClick={() => { setSelectedSector(sector.slug); setModalOpen(true); }}
-                      className="hover:underline font-mulish text-[14px] text-[#010D3D] font-bold leading-[18px] cursor-pointer"
+                      className="text-left hover:underline font-mulish text-[14px] text-[#010D3D] font-bold leading-[18px] cursor-pointer"
                     >
                       {sector.description}
-                    </span>
+                    </button>
                   </li>
                 ))}
               </ul>
diff --git a/src/components/shared/ClientCarousel.tsx b/src/components/shared/ClientCarousel.tsx
index db3180c..45b05f0 100644
--- a/src/components/shared/ClientCarousel.tsx
+++ b/src/components/shared/ClientCarousel.tsx
@@ -2,6 +2,7 @@
 
 import React, { useEffect, useState } from "react";
 import ImageLogoCliente from "@/components/shared/ImageLogoCliente";
+import { clienteTieneWeb } from "@/libs/clienteUrl";
 import { LogoType } from "@/libs/logovars";
 import API_ENDPOINTS from "@/config/api";
 
@@ -59,11 +60,20 @@ const ClientCarousel: React.FC<ClientCarouselProps> = ({ scope, claim, theme="li
 
   return (
     <section className={`w-full mx-auto py-12 text-center overflow-hidden ${isDark ? "bg-[#010D3D]" : "bg-white"}`}>
-      <h3 className={`${isDark ? "text-gray-300" : "text-gray-500"} mb-6 font-semibold text-lg`}>{claim}</h3>
+      {claim ? <h3 className={`${isDark ? "text-gray-300" : "text-gray-500"} mb-6 font-semibold text-lg`}>{claim}</h3> : <div className="mb-6" />}
 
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

<details><summary><b>api-store.normapro.app</b> · <code>fix/crear-solucion-id-vacio</code> · 0 ficheros</summary>



````diff

````

</details>

<details><summary><b>api-store.normapro.app</b> · <code>fix/slug-ambito-sin-sector</code> · 0 ficheros</summary>



````diff

````

</details>

<details><summary><b>api-store.normapro.app</b> · <code>fix/editor-jwt-scope</code> · 0 ficheros</summary>



````diff

````

</details>

<details><summary><b>api-store.normapro.app</b> · <code>fix/e5-cors-api-docs</code> · 0 ficheros</summary>



````diff

````

</details>

<details><summary><b>api-store.normapro.app</b> · <code>fix/swagger-yaml</code> · 0 ficheros</summary>



````diff

````

</details>

<details><summary><b>editor.store.normapro.app</b> · <code>erratas</code> · 2 ficheros</summary>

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

<details><summary><b>editor.store.normapro.app</b> · <code>fix/editor-no-perder-datos</code> · 0 ficheros</summary>



````diff

````

</details>

<details><summary><b>editor.store.normapro.app</b> · <code>fix/editor-mensajes-y-listados</code> · 0 ficheros</summary>



````diff

````

</details>

<details><summary><b>editor.store.normapro.app</b> · <code>fix/editor-formularios</code> · 0 ficheros</summary>



````diff

````

</details>

