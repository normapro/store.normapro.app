# Traspaso de trabajo · 03/12/2026

> **Para el Claude del otro PC.** Este fichero es temporal. Léelo, compáralo con el trabajo local y, cuando el usuario lo confirme, **bórralo junto con la rama `traspaso`** (pasos al final). No lo fusiones en ninguna otra rama.

Durante el 03/12/2026, desde otro equipo, se hicieron arreglos solo de código en **ramas aparte**, a partir de la revisión de diseño de NormaPro (artifact «Revisión diseño NormaPro»).
- No se ha abierto ningún PR ni se ha tocado `main` en ningún repo.
- Todas las ramas están subidas a `origin`.

## 1. Qué tienes que hacer

1. En los tres repos (`store.normapro.app`, `api-store.normapro.app`, `editor.store.normapro.app`):
   ```
   git fetch --all --prune
   git log --branches --not --remotes --oneline   # trabajo local sin subir
   git status
   ```
2. Por cada rama de la tabla del apartado 2, compara sus ficheros con el trabajo local sin subir:
   ```
   git diff --name-only <base>...origin/<rama>
   ```
   - Si un fichero aparece en los dos lados, mira si arreglan lo mismo.
   - Para ver si chocan: `git merge-tree --write-tree --name-only <rama-local> origin/<rama>`. Si sale con código 1, hay conflicto.
3. Dale al usuario un informe corto:
   - qué ramas de aquí ya están hechas allí, de otra forma;
   - cuáles chocan, y en qué ficheros;
   - cuáles se pueden fusionar sin más.
4. Las decisiones del apartado 4 las toma el usuario. No las resuelvas tú.
5. No abras PR sin que te lo pida el usuario. Respeta el orden de fusión del apartado 3.
6. El anexo final («Estado actual de las webs de NormaPro e Instituto») está pensado para añadirlo al artifact original de la revisión. Hazlo solo cuando el usuario lo pida.
7. Cuando el usuario dé el visto bueno, borra este fichero y la rama:
   ```
   git push origin --delete traspaso
   git branch -D traspaso   # si la tenías en local
   ```

## 2. Ramas

**Store** (`store.normapro.app`):
- Las ramas salen de `origin/plan-optimizacion-home` (4a6dfcd), salvo `erratas`, que sale de `origin/main`.
- `plan-optimizacion-home` tiene 21 commits que aún no están en `main`, así que las ramas `fix/*` se fusionan **después** de ella.
- Typecheck: `npx tsc --noEmit -p .`.

| Rama | Sale de | Commits | Cierra (ids de la revisión) | Revisar en pantalla |
|---|---|---|---|---|
| `erratas` | main | b71ac03 | erratas | «Informe sin título», «Descripción demo» |
| `fix/41-5-noticia-detalle` | plan | 855573f, 9840b3a, 6b833f6 | 41.3, 41.5, 41.7, 41.9 | lateral de una noticia; imagen con URL absoluta |
| `fix/42-1-informes-listado` | plan | 778030f | 42.1, INF.3 | `/informes` |
| `fix/43-1-ficha-informe` | plan | 59387d5, 631e9e8 | 43.1, 44.1, T.47, T.48, INF.7, INF.8 | ficha de informe en móvil y escritorio |
| `fix/46-2-descarga-casilla` | plan | c5b1509, 5601199 | 46.1, 25.3 | ventana de descarga con el chat abierto |
| `fix/descarga-informe-accesible` | **fix/46-2-descarga-casilla** | 5620f55 | accesibilidad | errores de la ventana con lector de pantalla |
| `fix/28-1-buscador-barra` | plan | bd67e46 | 28.1, 28.2, 29.6, 29.7, 55.2, 55.3 | término en negrita en el buscador |
| `fix/25-3-ventanas-sobre-chat` | plan | 64ba558 | 25.3 | chat abierto y luego «Descubrir» o un sector |
| `fix/menu-robustez` | plan | 649000f, 23bde2d, efd4932 | fallos encontrados | lupa del móvil |
| `fix/14-6-cabecera-sector` | plan | 28160db | 14.6, 14.7, 16.2, T.28, T.31 | `/soluciones/<ámbito>/sector/<sector>` |
| `fix/18-7-otras-soluciones` | plan | 07ace0f, d6ab6c9, ef688aa | 18.7, 19.3, 20.2, 20.3, T.19 | «Otras soluciones» con sector |
| `fix/62-1-pie` | plan | f04589f | 62.1–62.4, T.5 | los dos pies a 768 px y en móvil |
| `fix/pie-instituto-accesible` | **fix/62-1-pie** | 27d7f5c | accesibilidad | sellos del pie de Instituto en móvil |
| `fix/actualidad-temas-editor` | plan | 7687aef | categorías con errata | `/actualidad?tema=medioambiente` |

**API** (`api-store.normapro.app`): todas salen de `origin/main` (f9c51b4). Comprobación: `npx tsc --noEmit` y `npm test`.

| Rama | Commits | Cierra | Tests |
|---|---|---|---|
| `fix/38-9-noticias-fecha` | 18e57ae | 38.9 | `actualidadRoute.test.ts` |
| `fix/st-api-05-cliente-url` | adfed25 | 1.1 (causa), ST-API-05 | 4 nuevos |
| `fix/editor-updates-parciales` | 546ae0a | auditoría del editor, fallos 1 y 2 | 11 nuevos (43/43) |
| `fix/api-errores-y-login` | ff0104a, 17775a4, d4045e1, b6d7304 | seguridad y errores | 37/37 |

**Editor** (`editor.store.normapro.app`): ramas **encadenadas**. Comprobación: `npm run build` sobre la última rama, que pasa.

| Rama | Sale de | Último commit |
|---|---|---|
| `erratas` | main | 9b0849c |
| `fix/editor-no-perder-datos` | erratas | 7eef0ec |
| `fix/editor-mensajes-y-listados` | fix/editor-no-perder-datos | 24a44e6 |
| `fix/editor-formularios` | fix/editor-mensajes-y-listados | ad3535d |

## 3. Orden de fusión y avisos

- **Store:**
  1. `plan-optimizacion-home`;
  2. las `fix/*`;
  3. `fix/descarga-informe-accesible` después de `fix/46-2-descarga-casilla`, y `fix/pie-instituto-accesible` después de `fix/62-1-pie`.
  - `fix/28-1-buscador-barra` y `fix/menu-robustez` tocan `Navbar.tsx` en zonas separadas; deberían fusionarse sin conflicto.
- **API:**
  - Las ramas no chocan entre sí, ni con `buscador-y-leads` (PR #25).
  - Después de fusionar `fix/editor-updates-parciales` y `fix/api-errores-y-login`, hay que aplicar `sendControllerError` en los 15 `catch` que se dejaron sin tocar en la zona de los updates parciales. Es el mismo cambio que hace el commit b6d7304 en los otros 102.
- **Editor:** en el orden de la cadena. Con `fix/editor-formularios` basta, porque las contiene todas.
- **Despliegue:** API antes que editor.
  - El editor reenvía `contenidos`/`componentes` (`preserveFields`) para no perder datos con la API actual.
  - Con la API nueva ese reenvío sobra; se puede quitar más adelante.

## 4. Decisiones pendientes del usuario

- **Título de la sección del informe:** se mantiene «Prólogo» (publicado en 45.1). Si se quiere «Resumen ejecutivo», hay que revertir 631e9e8.
- **`permisoweb`:** qué significa y si la web pública debe usarlo para ocultar clientes.
- **Lista pública de clientes:** sigue devolviendo `http://localhost:3000` para los clientes sin URL. El arreglo exige cambiar a la vez la API y la web.
- **Categoría de pack:** qué columna manda, `categoria` (la que escribe el editor) o `id_categoria` (la que lee la web).
- **Categorías de noticias antiguas:** lanzar o no un `UPDATE storeActualidad` que corrija «Mediambiente» y «Digitalizacion».
- **Solución-ámbito repetida:** si debe devolver 409 en vez de sobrescribir la existente.
- **Relaciones al borrar** ámbitos, sectores, packs o clientes.
- **47.2, T51 y T37:** ver el anexo, grupo E.
- **«Otras noticias relacionadas»:** hoy enseña todas las noticias, sin filtrar ni limitar.
- **Seguridad, urgente:** cambiar las claves de `config.json` (ver anexo, A.3 › Seguridad).

## 5. No hecho, a propósito

- DDL de la tabla `leads` (F.26): hay que sacarlo de la BD real con `SHOW CREATE TABLE`.
- Anclas del índice en la ficha de informe: no hay secciones en la página a las que apuntar.
- Todo lo que necesita contenido, diseño o decisión.

## 6. Diffs completos

Cada diff va contra la base de su rama (la de la tabla del apartado 2).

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

<details><summary><b>store.normapro.app</b> · <code>fix/41-5-noticia-detalle</code> · 2 ficheros</summary>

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
diff --git a/src/components/actualidad/NoticiaDetalle.tsx b/src/components/actualidad/NoticiaDetalle.tsx
index 554c693..8bd4647 100644
--- a/src/components/actualidad/NoticiaDetalle.tsx
+++ b/src/components/actualidad/NoticiaDetalle.tsx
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
+								src={/^(https?:)?\/\//.test(noticia.imagen ?? '') || noticia.imagen?.startsWith('/') ? noticia.imagen : `/${noticia.imagen}`}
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

- 631e9e8 fix(informes): la ficha mantiene el título «Prólogo» ya publicado (45.1) y el aviso «Imagen del informe pendiente» se lee sobre el fondo claro
- 59387d5 fix(informes): la ficha titula «Resumen ejecutivo» sin repetirlo, separa el texto en párrafos, limita la portada en móvil y pone tilde a «Informe sin título» (43.1, T.47, T.48, INF.3, INF.7, INF.8)

````diff
diff --git a/src/app/sites/normapro/informes/[informe]/page.tsx b/src/app/sites/normapro/informes/[informe]/page.tsx
index f2dd70d..4aad684 100644
--- a/src/app/sites/normapro/informes/[informe]/page.tsx
+++ b/src/app/sites/normapro/informes/[informe]/page.tsx
@@ -74,6 +74,19 @@ function normalizePrologoField(field: unknown): { items: PrologoInformeItem[]; h
 	return { items: [], html: null };
 }
 
+// Parte un texto plano en párrafos por sus saltos de línea.
+function splitParagraphs(text: string): string[] {
+	return text
+		.split(/\r?\n/)
+		.map((line) => line.trim())
+		.filter((line) => line.length > 0);
+}
+
+const HTML_TAG_PATTERN = /<\/?[a-z][\s\S]*>/i;
+
+// Títulos de bloque que repiten el encabezado de la sección.
+const RESUMEN_TITLES = ["resumen ejecutivo", "prologo", "prólogo"];
+
 function normalizeIndiceChild(child: IndiceInformeChild): string {
 	if (typeof child === "string") {
 		return child.trim();
@@ -231,7 +244,7 @@ export default async function InformeDetallePage({ params }: InformeDetallePageP
 		);
 	}
 
-	const titulo = data.titulo?.trim() || "Informe sin titulo";
+	const titulo = data.titulo?.trim() || "Informe sin título";
 	const prologoItems = data.prologoSafe;
 	const prologoHtml = data.prologoHtmlSafe;
 	const indiceItems = data.indiceSafe;
@@ -282,10 +295,10 @@ export default async function InformeDetallePage({ params }: InformeDetallePageP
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
@@ -307,29 +320,42 @@ export default async function InformeDetallePage({ params }: InformeDetallePageP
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
+										{splitParagraphs(prologoHtml).map((parrafo, parrafoIndex) => (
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
+															{splitParagraphs(content).map((parrafo, parrafoIndex) => (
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

- 5620f55 fix(informes): en la ventana de descarga cada error queda unido a su campo y el número de empleados se marca como erróneo como los demás

````diff
diff --git a/src/components/landings/DescargaInformeModal.tsx b/src/components/landings/DescargaInformeModal.tsx
index bba94e3..d83a60c 100644
--- a/src/components/landings/DescargaInformeModal.tsx
+++ b/src/components/landings/DescargaInformeModal.tsx
@@ -237,12 +237,13 @@ const DescargaInformeModal = ({
                                     <input
                                         name="nombre"
                                         aria-invalid={!!errors.nombre}
+                                        aria-describedby={errors.nombre ? 'descarga-informe-error-nombre' : undefined}
                                         value={values.nombre}
                                         onChange={handleFieldChange}
                                         className="mt-1 h-11 w-full rounded-xl border border-[#ccd1df] bg-white px-3 text-sm sm:text-base"
                                         placeholder="Introduce tu nombre"
                                     />
-                                    {errors.nombre && <span className="mt-1 block text-sm text-[#b42318]">{errors.nombre}</span>}
+                                    {errors.nombre && <span id="descarga-informe-error-nombre" className="mt-1 block text-sm text-[#b42318]">{errors.nombre}</span>}
                                 </label>
 
                                 <label className="text-left text-sm sm:text-base font-semibold text-[#1b2a53]">
@@ -250,12 +251,13 @@ const DescargaInformeModal = ({
                                     <input
                                         name="apellidos"
                                         aria-invalid={!!errors.apellidos}
+                                        aria-describedby={errors.apellidos ? 'descarga-informe-error-apellidos' : undefined}
                                         value={values.apellidos}
                                         onChange={handleFieldChange}
                                         className="mt-1 h-11 w-full rounded-xl border border-[#ccd1df] bg-white px-3 text-sm sm:text-base"
                                         placeholder="Introduce tus apellidos"
                                     />
-                                    {errors.apellidos && <span className="mt-1 block text-sm text-[#b42318]">{errors.apellidos}</span>}
+                                    {errors.apellidos && <span id="descarga-informe-error-apellidos" className="mt-1 block text-sm text-[#b42318]">{errors.apellidos}</span>}
                                 </label>
 
                                 <label className="text-left text-sm sm:text-base font-semibold text-[#1b2a53]">
@@ -263,12 +265,13 @@ const DescargaInformeModal = ({
                                     <input
                                         name="empresa"
                                         aria-invalid={!!errors.empresa}
+                                        aria-describedby={errors.empresa ? 'descarga-informe-error-empresa' : undefined}
                                         value={values.empresa}
                                         onChange={handleFieldChange}
                                         className="mt-1 h-11 w-full rounded-xl border border-[#ccd1df] bg-white px-3 text-sm sm:text-base"
                                         placeholder="Nombre de tu empresa"
                                     />
-                                    {errors.empresa && <span className="mt-1 block text-sm text-[#b42318]">{errors.empresa}</span>}
+                                    {errors.empresa && <span id="descarga-informe-error-empresa" className="mt-1 block text-sm text-[#b42318]">{errors.empresa}</span>}
                                 </label>
 
                                 <label className="text-left text-sm sm:text-base font-semibold text-[#1b2a53]">
@@ -276,12 +279,13 @@ const DescargaInformeModal = ({
                                     <input
                                         name="cargo"
                                         aria-invalid={!!errors.cargo}
+                                        aria-describedby={errors.cargo ? 'descarga-informe-error-cargo' : undefined}
                                         value={values.cargo}
                                         onChange={handleFieldChange}
                                         className="mt-1 h-11 w-full rounded-xl border border-[#ccd1df] bg-white px-3 text-sm sm:text-base"
                                         placeholder="Introduce tu cargo"
                                     />
-                                    {errors.cargo && <span className="mt-1 block text-sm text-[#b42318]">{errors.cargo}</span>}
+                                    {errors.cargo && <span id="descarga-informe-error-cargo" className="mt-1 block text-sm text-[#b42318]">{errors.cargo}</span>}
                                 </label>
 
                                 <label className="text-left text-sm sm:text-base font-semibold text-[#1b2a53]">
@@ -289,18 +293,21 @@ const DescargaInformeModal = ({
                                     <input
                                         name="pais"
                                         aria-invalid={!!errors.pais}
+                                        aria-describedby={errors.pais ? 'descarga-informe-error-pais' : undefined}
                                         value={values.pais}
                                         onChange={handleFieldChange}
                                         className="mt-1 h-11 w-full rounded-xl border border-[#ccd1df] bg-white px-3 text-sm sm:text-base"
                                         placeholder="Introduce tu país"
                                     />
-                                    {errors.pais && <span className="mt-1 block text-sm text-[#b42318]">{errors.pais}</span>}
+                                    {errors.pais && <span id="descarga-informe-error-pais" className="mt-1 block text-sm text-[#b42318]">{errors.pais}</span>}
                                 </label>
 
                                 <label className="text-left text-sm sm:text-base font-semibold text-[#1b2a53]">
                                     Número de empleados *
                                     <select
                                         name="empleados"
+                                        aria-invalid={!!errors.empleados}
+                                        aria-describedby={errors.empleados ? 'descarga-informe-error-empleados' : undefined}
                                         value={values.empleados}
                                         onChange={handleFieldChange}
                                         className="mt-1 h-11 w-full rounded-xl border border-[#ccd1df] bg-white px-3 text-sm sm:text-base text-[#5e6786]"
@@ -311,7 +318,7 @@ const DescargaInformeModal = ({
                                         <option value="51-200">51 - 200</option>
                                         <option value="200+">Más de 200</option>
                                     </select>
-                                    {errors.empleados && <span className="mt-1 block text-sm text-[#b42318]">{errors.empleados}</span>}
+                                    {errors.empleados && <span id="descarga-informe-error-empleados" className="mt-1 block text-sm text-[#b42318]">{errors.empleados}</span>}
                                 </label>
 
                                 <label className="text-left text-sm sm:text-base font-semibold text-[#1b2a53]">
@@ -319,12 +326,13 @@ const DescargaInformeModal = ({
                                     <input
                                         name="telefono"
                                         aria-invalid={!!errors.telefono}
+                                        aria-describedby={errors.telefono ? 'descarga-informe-error-telefono' : undefined}
                                         value={values.telefono}
                                         onChange={handleFieldChange}
                                         className="mt-1 h-11 w-full rounded-xl border border-[#ccd1df] bg-white px-3 text-sm sm:text-base"
                                         placeholder="Introduce tu teléfono"
                                     />
-                                    {errors.telefono && <span className="mt-1 block text-sm text-[#b42318]">{errors.telefono}</span>}
+                                    {errors.telefono && <span id="descarga-informe-error-telefono" className="mt-1 block text-sm text-[#b42318]">{errors.telefono}</span>}
                                 </label>
 
                                 <label className="text-left text-sm sm:text-base font-semibold text-[#1b2a53]">
@@ -332,13 +340,14 @@ const DescargaInformeModal = ({
                                     <input
                                         name="email"
                                         aria-invalid={!!errors.email}
+                                        aria-describedby={errors.email ? 'descarga-informe-error-email' : undefined}
                                         type="email"
                                         value={values.email}
                                         onChange={handleFieldChange}
                                         className="mt-1 h-11 w-full rounded-xl border border-[#ccd1df] bg-white px-3 text-sm sm:text-base"
                                         placeholder="Introduce tu email"
                                     />
-                                    {errors.email && <span className="mt-1 block text-sm text-[#b42318]">{errors.email}</span>}
+                                    {errors.email && <span id="descarga-informe-error-email" className="mt-1 block text-sm text-[#b42318]">{errors.email}</span>}
                                 </label>
                             </div>
 
@@ -350,13 +359,15 @@ const DescargaInformeModal = ({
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

<details><summary><b>store.normapro.app</b> · <code>fix/25-3-ventanas-sobre-chat</code> · 3 ficheros</summary>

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
index b400d0b..7a41696 100644
--- a/src/components/menu/SolutionsDropdown.tsx
+++ b/src/components/menu/SolutionsDropdown.tsx
@@ -29,10 +29,16 @@ const SolutionsDropdown = ({ mobile = false, onNavigate }: Props) => {
   useEffect(() => {
     const fetchData = async () => {
       try {
+        // Si la respuesta falla o no es una lista, se usa una lista vacía
+        const leerLista = async (res: Response) => {
+          if (!res.ok) return [];
+          const data = await res.json();
+          return Array.isArray(data) ? data : [];
+        };
         const [ambitosRes, sectoresRes, solucionesRes] = await Promise.all([
-          fetch(API_ENDPOINTS.AMBITOS).then((res) => res.json()),
-          fetch(API_ENDPOINTS.SECTORES).then((res) => res.json()),
-          fetch(API_ENDPOINTS.HIGLIGHTEDPACKS).then((res) => res.json()),
+          fetch(API_ENDPOINTS.AMBITOS).then(leerLista),
+          fetch(API_ENDPOINTS.SECTORES).then(leerLista),
+          fetch(API_ENDPOINTS.HIGLIGHTEDPACKS).then(leerLista),
         ]);
 
         setAmbitos(ambitosRes);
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
index 935df45..e621393 100644
--- a/src/components/solutionsRefered.tsx
+++ b/src/components/solutionsRefered.tsx
@@ -83,7 +83,7 @@ const SolutionsRefered = ({ sectorSlug, ambitoSlug, excluirSoluciones = [], excl
 		const iconParts = sol.uriIcon.split(" ") as [IconPrefix, IconName];
 		const icon: IconProp | [IconPrefix, IconName] = iconParts.length === 2 ? (iconParts as [IconPrefix, IconName]) : (["fas", "fa-question"] as unknown as [IconPrefix, IconName]);
 		return (
-			<Link key={sol.id_solucion} href={`/soluciones/${sol.slug_ambito}/${sol.slug}`} rel="noopener noreferrer">
+			<Link key={sol.id_solucion} href={`/soluciones/${sol.slug_ambito}${sectorSlug && sectorSlug !== "non-specified" ? `/sector/${sectorSlug}` : ""}/${sol.slug}`} rel="noopener noreferrer">
 				<div className="py-2 px-3 bg-white shadow rounded-lg flex items-center mb-2">
 					<FontAwesomeIcon icon={icon} className="w-6 h-6 text-[#010D3D] mr-4" />
 					<div>
@@ -108,7 +108,7 @@ const SolutionsRefered = ({ sectorSlug, ambitoSlug, excluirSoluciones = [], excl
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
index 8c91007..22bbb69 100644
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
                         Aviso Legal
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
index 22bbb69..f6e0791 100644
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

<details><summary><b>api-store.normapro.app</b> · <code>fix/38-9-noticias-fecha</code> · 2 ficheros</summary>

- 18e57ae fix(actualidad): las noticias se listan de la más reciente a la más antigua por fecha (38.9)

````diff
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
diff --git a/tests/integration/actualidadRoute.test.ts b/tests/integration/actualidadRoute.test.ts
new file mode 100644
index 0000000..5b51c58
--- /dev/null
+++ b/tests/integration/actualidadRoute.test.ts
@@ -0,0 +1,34 @@
+import request from 'supertest';
+import { app } from '../../app/app';
+import { db } from '../../app/lib/db';
+
+const noticia = {
+    id_noticia: 7,
+    imagen: 'noticia.jpg',
+    fecha: '2026-11-20T00:00:00.000Z',
+    title: 'Noticia de prueba',
+    slug: 'noticia-de-prueba',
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
+        querySpy = jest.spyOn(db, 'query').mockResolvedValue([[noticia], []]);
+    });
+
+    test('ordena las noticias por fecha descendente y, a igual fecha, por id', async () => {
+        const response = await request(app).get('/v1/store/actualidad');
+
+        expect(response.status).toBe(200);
+        expect(response.body).toHaveLength(1);
+        expect(response.body[0].id_noticia).toBe(7);
+        expect(querySpy).toHaveBeenCalledTimes(1);
+        expect(querySpy.mock.calls[0][0]).toMatch(/ORDER BY fecha DESC, id_noticia DESC/);
+    });
+});
````

</details>

<details><summary><b>api-store.normapro.app</b> · <code>fix/st-api-05-cliente-url</code> · 4 ficheros</summary>

- adfed25 fix(clientes): editar un cliente en el editor ya no guarda una URL local ni anula el permiso web (1.1, ST-API-05)

````diff
diff --git a/app/models/editorStoreModel.ts b/app/models/editorStoreModel.ts
index fdea840..3865080 100644
--- a/app/models/editorStoreModel.ts
+++ b/app/models/editorStoreModel.ts
@@ -1991,26 +1991,35 @@ export class EditorStoreModel {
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
+        const [result]: any[] = await db.query(sql, [...values, idCliente]);
 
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
index 1ade446..e5ba7ce 100644
--- a/app/types/cliente.ts
+++ b/app/types/cliente.ts
@@ -23,4 +23,5 @@ interface Cliente {
   url: string;
   logo: string;
   logoType: LogoType;
+  permisoweb?: number | null;
 }
\ No newline at end of file
diff --git a/tests/integration/clienteRoute.test.ts b/tests/integration/clienteRoute.test.ts
new file mode 100644
index 0000000..9f7d2fd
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
+        token = jwt.sign({ sub: 1, email: 'editor@example.com', nombre: 'Editor' }, JWT_SECRET);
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

<details><summary><b>api-store.normapro.app</b> · <code>fix/editor-updates-parciales</code> · 3 ficheros</summary>

- 546ae0a fix(editor): guardar una ficha ya no borra su landing ni el prefijo/texto web de ámbitos y sectores

````diff
diff --git a/app/models/editorStoreModel.ts b/app/models/editorStoreModel.ts
index fdea840..ec2e0e1 100644
--- a/app/models/editorStoreModel.ts
+++ b/app/models/editorStoreModel.ts
@@ -284,6 +284,39 @@ export class EditorStoreModel {
         return JSON.stringify(value);
     }
 
+    /**
+     * Construye el SET de un UPDATE solo con las columnas que vienen en el cuerpo.
+     * Una columna ausente (o undefined) no se toca, para que guardar un formulario
+     * no borre lo que ese formulario no envía (p. ej. la landing de una ficha).
+     * @param payload - Cuerpo recibido.
+     * @param data - Valores ya normalizados, indexados por columna.
+     * @param columns - Columnas actualizables (mismo nombre en el cuerpo y en la tabla).
+     */
+    private buildPartialSet(payload: unknown, data: Record<string, unknown>, columns: string[]): { setClause: string; params: unknown[] } {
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
+     * `table` e `idColumn` son siempre literales del modelo, nunca datos de la petición.
+     */
+    private async rowExists(table: string, idColumn: string, id: number): Promise<boolean> {
+        const [rows]: any[] = await db.query(
+            `SELECT ${idColumn} FROM ${table} WHERE ${idColumn} = ? LIMIT 1`,
+            [id]
+        );
+
+        return Array.isArray(rows) && rows.length > 0;
+    }
+
     private normalizePayload(payload: ActualidadPayload) {
         const normalizedTitle = this.emptyToNull(payload.title) ?? '';
         const normalizedSlug = this.emptyToNull(payload.slug) ?? this.toSlug(normalizedTitle, 'actualidad');
@@ -1040,23 +1073,22 @@ export class EditorStoreModel {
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
+            const [result]: any[] = await db.query(sql, [...params, idAplicacion]);
 
-        if (Number(result.affectedRows) > 0) {
-            return true;
+            if (Number(result.affectedRows) > 0) {
+                return true;
+            }
         }
 
         const [rows]: any[] = await db.query(
@@ -1124,20 +1156,21 @@ export class EditorStoreModel {
         }
 
         const data = this.normalizeConsultoriaPayload(payload);
+        const { setClause, params } = this.buildPartialSet(payload, data, [
+            'description', 'slug', 'uriIcon', 'shortDescription', 'contenidos',
+        ]);
+
+        if (!setClause) {
+            return this.rowExists('storeConsultoria', 'id_consultoria', idConsultoria);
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
+        const [result]: any[] = await db.query(sql, [...params, idConsultoria]);
 
         return Number(result.affectedRows) > 0;
     }
@@ -1201,21 +1234,21 @@ export class EditorStoreModel {
         }
 
         const data = this.normalizeHistoriaPayload(payload);
+        const { setClause, params } = this.buildPartialSet(payload, data, [
+            'id_cliente', 'nombre', 'slug', 'descripcion', 'imagen', 'componentes',
+        ]);
+
+        if (!setClause) {
+            return this.rowExists('storeHistoriasClientes', 'id', idHistoria);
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
+        const [result]: any[] = await db.query(sql, [...params, idHistoria]);
 
         return Number(result.affectedRows) > 0;
     }
@@ -1393,19 +1426,21 @@ export class EditorStoreModel {
 
     public async updateAmbito(idAmbito: number, payload: StoreAmbitoPayload): Promise<boolean> {
         const data = this.normalizeAmbitoPayload(payload);
+        const { setClause, params } = this.buildPartialSet(payload, data, [
+            'description', 'textoweb', 'prefijo', 'slug',
+        ]);
+
+        if (!setClause) {
+            return this.rowExists('storeAmbitos', 'id_ambito', idAmbito);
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
+        const [result]: any[] = await db.query(sql, [...params, idAmbito]);
 
         return Number(result.affectedRows) > 0;
     }
@@ -1438,22 +1473,21 @@ export class EditorStoreModel {
 
     public async updateSector(idSector: number, payload: StoreSectorPayload): Promise<boolean> {
         const data = this.normalizeSectorPayload(payload);
+        const { setClause, params } = this.buildPartialSet(payload, data, [
+            'description', 'textoweb', 'prefijo', 'slug', 'descriptionweb', 'titleweb', 'backgroundImage',
+        ]);
+
+        if (!setClause) {
+            return this.rowExists('storeSectores', 'id_sector', idSector);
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
+        const [result]: any[] = await db.query(sql, [...params, idSector]);
 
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
diff --git a/tests/unit/editorStoreModelUpdates.test.ts b/tests/unit/editorStoreModelUpdates.test.ts
new file mode 100644
index 0000000..c1c6aa6
--- /dev/null
+++ b/tests/unit/editorStoreModelUpdates.test.ts
@@ -0,0 +1,125 @@
+import { db } from '../../app/lib/db';
+import { EditorStoreModel } from '../../app/models/editorStoreModel';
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
+        expect(querySpy.mock.calls[0][0]).not.toContain('UPDATE');
+        expect(querySpy.mock.calls[0][1]).toEqual([4]);
+    });
+});
+
+describe('Lecturas por id que usa el editor para rellenar el formulario', () => {
+    let querySpy: jest.SpyInstance;
+    const storeModel = new StoreModel();
+
+    beforeEach(() => {
+        jest.restoreAllMocks();
+        querySpy = jest.spyOn(db, 'query').mockResolvedValue([[], []]);
+    });
+
+    test('getAmbitoById devuelve prefijo', async () => {
+        await storeModel.getAmbitoById(4);
+        expect(querySpy.mock.calls[0][0]).toContain('prefijo');
+    });
+
+    test('getSectorById devuelve textoweb', async () => {
+        await storeModel.getSectorById(9);
+        expect(querySpy.mock.calls[0][0]).toContain('textoweb');
+    });
+});
````

</details>

<details><summary><b>api-store.normapro.app</b> · <code>fix/api-errores-y-login</code> · 8 ficheros</summary>

- b6d7304 fix(editor): los errores de las rutas del editor ya no devuelven el detalle de mysql
- d4045e1 fix(editor-auth): el login del editor limita los intentos a 10 cada 15 minutos por IP
- 17775a4 fix(editor-auth): si falla la base de datos el login responde 500 en lugar de quedarse colgado
- ff0104a fix(api): los errores de la web pública responden con su código HTTP correcto

````diff
diff --git a/app/controllers/editorAuthController.ts b/app/controllers/editorAuthController.ts
index 191f226..577c545 100644
--- a/app/controllers/editorAuthController.ts
+++ b/app/controllers/editorAuthController.ts
@@ -33,6 +33,8 @@ export class EditorAuthController {
      *         description: Email o password faltante.
      *       401:
      *         description: Credenciales inválidas.
+     *       429:
+     *         description: Demasiados intentos desde la misma IP (10 cada 15 minutos).
      *       500:
      *         description: Error interno o JWT secret no configurado.
      */
@@ -45,51 +47,57 @@ export class EditorAuthController {
             return;
         }
 
-        const editorAuthModel = new EditorAuthModel();
-        const user = await editorAuthModel.getUserByEmail(email);
+        try {
+            const editorAuthModel = new EditorAuthModel();
+            const user = await editorAuthModel.getUserByEmail(email);
 
-        if (!user) {
-            res.status(401).json({ message: 'credenciales invalidas' });
-            return;
-        }
+            if (!user) {
+                res.status(401).json({ message: 'credenciales invalidas' });
+                return;
+            }
 
-        const isPasswordValid = await bcrypt.compare(password, user.password_hash);
-        if (!isPasswordValid) {
-            res.status(401).json({ message: 'credenciales invalidas' });
-            return;
-        }
+            const isPasswordValid = await bcrypt.compare(password, user.password_hash);
+            if (!isPasswordValid) {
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
+                user: {
+                    id: user.id,
+                    nombre: user.nombre,
+                    email: user.email,
+                },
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
diff --git a/app/lib/httpError.ts b/app/lib/httpError.ts
new file mode 100644
index 0000000..ab669a8
--- /dev/null
+++ b/app/lib/httpError.ts
@@ -0,0 +1,19 @@
+import { Response } from 'express';
+
+/**
+ * Responde a un error capturado en un controlador sin exponer el detalle interno.
+ * Si es un error propio con status 4xx se devuelve ese status y su mensaje; cualquier otro
+ * (p. ej. un error de mysql, que incluye la SQL) se registra con console.error y se responde
+ * 500 con un mensaje genérico.
+ */
+export function sendControllerError(res: Response, e: any): void {
+    const status = Number(e?.status);
+    if (Number.isInteger(status) && status >= 400 && status < 500) {
+        const message = typeof e?.message === 'string' && e.message.trim() !== '' ? e.message : 'petición no válida';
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
diff --git a/tests/integration/editorAuthRoute.test.ts b/tests/integration/editorAuthRoute.test.ts
new file mode 100644
index 0000000..8a6da7c
--- /dev/null
+++ b/tests/integration/editorAuthRoute.test.ts
@@ -0,0 +1,66 @@
+import request from 'supertest';
+import { app } from '../../app/app';
+import { EditorAuthModel } from '../../app/models/editorAuthModel';
+
+// Cada test usa una IP distinta para no acumular intentos en el límite del login.
+let ipCounter = 0;
+const nextIp = () => `10.98.0.${++ipCounter}`;
+
+describe('Editor Auth Route Integration Tests (POST /v1/editor-auth/login)', () => {
+    beforeEach(() => {
+        jest.restoreAllMocks();
+        jest.spyOn(console, 'error').mockImplementation(() => undefined);
+    });
+
+    test('si falla la base de datos responde 500 con un mensaje genérico', async () => {
+        jest.spyOn(EditorAuthModel.prototype, 'getUserByEmail').mockRejectedValue(new Error('ER_ACCESS_DENIED: detalle interno'));
+
+        const response = await request(app)
+            .post('/v1/editor-auth/login')
+            .set('X-Forwarded-For', nextIp())
+            .send({ email: 'editor@example.com', password: 'secreto' });
+
+        expect(response.status).toBe(500);
+        expect(response.body).toEqual({ message: 'error interno' });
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
+        expect(bloqueada.headers['retry-after']).toBeDefined();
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
index 0000000..79f26c4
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
+        token = jwt.sign({ sub: 1, email: 'editor@example.com', nombre: 'Editor' }, JWT_SECRET);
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

<details><summary><b>editor.store.normapro.app</b> · <code>erratas</code> · 31 ficheros</summary>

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
index ee0040c..6c979b5 100644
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
@@ -406,7 +406,7 @@ export function ComponentesJsonEditor({ value, onChange, library }: ComponentesJ
                       className="mt-2 w-full rounded-md bg-accent px-3 py-1.5 text-sm text-white hover:opacity-90"
                       onClick={() => addFromLibrary(item)}
                     >
-                      Anadir
+                      Añadir
                     </button>
                   </div>
                 ))}
@@ -498,7 +498,7 @@ export function ComponentesJsonEditor({ value, onChange, library }: ComponentesJ
           {!advancedMode ? (
             <div className="space-y-3">
               {fields.length === 0 ? (
-                <p className="text-sm text-text-muted">Este componente no tiene campos todavia.</p>
+                <p className="text-sm text-text-muted">Este componente no tiene campos todavía.</p>
               ) : (
                 fields.map((field, fieldIndex) => {
                   const listEditorKey = `${selected?.tipo}.${field.key}`;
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
index f95af4a..12779c3 100644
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
index 20b9c88..8c612d4 100644
--- a/src/config/componentLibraries.ts
+++ b/src/config/componentLibraries.ts
@@ -33,7 +33,7 @@ const TEXT_SECTION_SCHEMA: ComponentPropDefinition[] = [
 const VIDEO_SCHEMA: ComponentPropDefinition[] = [
   { key: "title", label: "Title", type: "text", required: true, defaultValue: "" },
   { key: "items", label: "Items", type: "stringList", required: true, defaultValue: [] },
-  { key: "url_video", label: "Video URL", type: "text", defaultValue: "" },
+  { key: "url_video", label: "URL del vídeo", type: "text", defaultValue: "" },
   { key: "buttonText", label: "Button text", type: "text", defaultValue: "" },
   { key: "imgBackground", label: "Background image", type: "text", defaultValue: "" },
 ];
@@ -407,13 +407,13 @@ const LANDING_COMPONENT_LIBRARY_BASE: ComponentLibraryItem[] = [
   { type: "HeroSection2", label: "Hero 2", image: "/previews/heroSection2.png" },
   { type: "ClientCarouselWrapper", label: "Carrusel de clientes", image: "/previews/clientCarouselWrapper.png" },
   { type: "TextSection", label: "Bloque de texto" , image: "/previews/textSection.png"},
-  { type: "VideoSection", label: "Video" , image: "/previews/videoSection.png" },
+  { type: "VideoSection", label: "Vídeo" , image: "/previews/videoSection.png" },
   { type: "ClientPerceptionSection", label: "Percepcion cliente", image: "/previews/clientPerceptionSection.png" },
   { type: "CarouselPerceptionsSection", label: "Carrusel percepciones", image: "/previews/carouselPerceptionsSection.png" },
   { type: "SimpleClientPerceptionSection", label: "Percepcion simple" , image: "/previews/simpleClientPerceptionSection.png" },
-  { type: "CaracteristicasIncorporadas", label: "Caracteristicas incorporadas", image: "/previews/caracteristicasIncorporadas.png" },
+  { type: "CaracteristicasIncorporadas", label: "Características incorporadas", image: "/previews/caracteristicasIncorporadas.png" },
   { type: "ObstaculosYSolucionesSection", label: "Obstaculos y soluciones",  image: "/previews/obstaculosYSolucionesSection.png" },
-  { type: "MovilPortalSection", label: "Seccion movil" , image: "/previews/movilPortalSection.png" },
+  { type: "MovilPortalSection", label: "Sección móvil" , image: "/previews/movilPortalSection.png" },
   { type: "CertificacionesSection", label: "Certificaciones" , image: "/previews/certificacionesSection.png" },
   { type: "ResumenSection", label: "Resumen"  , image: "/previews/resumenSection.png" },
   { type: "PresentacionSection", label: "Presentacion"  , image: "/previews/presentacionSection.png" },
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
index 274d527..eac7d4f 100644
--- a/src/pages/modules/AplicacionContenidoPage.tsx
+++ b/src/pages/modules/AplicacionContenidoPage.tsx
@@ -9,7 +9,7 @@ export default function AplicacionContenidoPage() {
     <LandingContenidoEditor
       id={id ?? null}
       title="Editor de contenido"
-      subtitle="Edicion visual de bloques de la aplicacion"
+      subtitle="Edición visual de bloques de la aplicación"
       itemLabel="Aplicacion"
       backTo="/aplicaciones"
       backLabel="Volver a aplicaciones"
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
index 606b27b..231af3e 100644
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
+        title="Característica"
+        subtitle={modo === "listado" ? "Gestión de característica" : "Editor de característica"}
       />
 
       <main className="p-8">
diff --git a/src/pages/modules/CasosDeUsoPage.tsx b/src/pages/modules/CasosDeUsoPage.tsx
index 0550244..30fee79 100644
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
@@ -75,7 +75,7 @@ export default function CasosDeUsoPage() {
     <>
       <Header 
         title="Casos de usos" 
-        subtitle={modo === "listado" ? "Gestion de casos de uso" : "Editor de caso de uso"}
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
index 025af26..25c80d8 100644
--- a/src/pages/modules/ConsultoriaContenidoPage.tsx
+++ b/src/pages/modules/ConsultoriaContenidoPage.tsx
@@ -9,10 +9,10 @@ export default function ConsultoriaContenidoPage() {
     <LandingContenidoEditor
       id={id ?? null}
       title="Editor de contenido"
-      subtitle="Edicion visual de bloques de la consultoria"
+      subtitle="Edición visual de bloques de la consultoría"
       itemLabel="Consultoria"
       backTo="/consultorias"
-      backLabel="Volver a consultorias"
+      backLabel="Volver a consultorías"
       endpoint={API_ENDPOINTS.CONSULTORIA_EDITOR_READ}
       saveEndpoint={API_ENDPOINTS.CONSULTORIA_EDITOR}
       contentField="contenidos"
diff --git a/src/pages/modules/ConsultoriasPage.tsx b/src/pages/modules/ConsultoriasPage.tsx
index b921bc7..a282238 100644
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
+        title="Consultoría" 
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
index 66f7faa..5543ba2 100644
--- a/src/pages/modules/FaqPage.tsx
+++ b/src/pages/modules/FaqPage.tsx
@@ -45,7 +45,7 @@ export default function FaqPage() {
   };
 
   const onDelete = async (id: number | string) => {
-    const confirmar = window.confirm("Vas a eliminar este faq. Esta accion no se puede deshacer. ¿Continuar?");
+    const confirmar = window.confirm("Vas a eliminar este faq. Esta acción no se puede deshacer. ¿Continuar?");
     if (!confirmar) {
       return;
     }
@@ -76,7 +76,7 @@ export default function FaqPage() {
     <>
       <Header 
         title="Faq" 
-        subtitle={modo === "listado" ? "Gestion de faq" : "Editor de faq"}
+        subtitle={modo === "listado" ? "Gestión de faq" : "Editor de faq"}
       />
       
       <main className="p-8">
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
index 26ea079..c04a570 100644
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
@@ -112,7 +112,7 @@ export default function HistoriasClientesPage() {
     <>
       <Header 
         title="Historia con Clientes" 
-        subtitle={modo === "listado" ? "Gestion de historias con clientes" : "Editor de historia con cliente"}
+        subtitle={modo === "listado" ? "Gestión de historias con clientes" : "Editor de historia con cliente"}
       />
       
       <main className="p-8">
diff --git a/src/pages/modules/InformesPage.tsx b/src/pages/modules/InformesPage.tsx
index d25a758..930e328 100644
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
@@ -74,7 +74,7 @@ export default function InformesPage() {
     <>
       <Header 
         title="Informe" 
-        subtitle={modo === "listado" ? "Gestion de informes" : "Editor de informe"}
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
index 5c11be6..67aad89 100644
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
index 502311e..bf9871a 100644
--- a/src/pages/modules/SolucionesAmbitosPage.tsx
+++ b/src/pages/modules/SolucionesAmbitosPage.tsx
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
index 97f132f..06c0172 100644
--- a/src/pages/modules/SolucionesAmbitosSectoresPage.tsx
+++ b/src/pages/modules/SolucionesAmbitosSectoresPage.tsx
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

- 7eef0ec fix(editor): los bloques de landing con esquema conservan sus claves extra y un JSON inválido se avisa en vez de guardarse como texto
- c0fb539 fix(editor): editar el prólogo de un informe ya no borra los bloques a partir del segundo
- a1d5549 fix(editor): el prólogo de los informes conserva sus espacios y saltos de línea al guardar (solo se sustituyen los &nbsp;)
- 2d5c043 fix(editor): Guardar se desactiva mientras se envía y evita el doble envío (registros duplicados en el alta)
- 2e31e00 fix(editor): si falla la carga del registro se avisa y no se deja guardar un formulario vacío
- 6b0e536 fix(editor): guardar la ficha de aplicaciones, consultorías e historias ya no borra su landing (contenidos/componentes)

````diff
diff --git a/src/components/campos/ComponentesJsonEditor.tsx b/src/components/campos/ComponentesJsonEditor.tsx
index 6c979b5..986e50b 100644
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
+      setFormError(`JSON invalido en "${invalidJsonLabel}": corrigelo para que se guarden los cambios. Revisa llaves, comas y comillas.`);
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
index b2cffb5..725eb2c 100644
--- a/src/components/shared/Editor.tsx
+++ b/src/components/shared/Editor.tsx
@@ -1,4 +1,4 @@
-import { useEffect, useState, type ReactNode } from 'react';
+import { useEffect, useRef, useState, type ReactNode } from 'react';
 import type { CampoEsquema } from '../../types/editor';
 import { authHeaders, getEditorToken } from '../../auth/session';
 import { ParagraphsEditor } from '../campos/ParagraphsEditor';
@@ -16,11 +16,18 @@ interface EditorProps<T extends object> {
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
+  const savingRef = useRef(false);
 
   const extractDateFromValue = (value: unknown): string | null => {
     if (value === null || value === undefined) {
@@ -84,10 +91,14 @@ export function Editor<T extends object>({ endpoint, saveEndpoint, fields, idEdi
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
@@ -116,9 +127,12 @@ export function Editor<T extends object>({ endpoint, saveEndpoint, fields, idEdi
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
 
@@ -150,6 +164,8 @@ export function Editor<T extends object>({ endpoint, saveEndpoint, fields, idEdi
     return undefined;
   };
 
+  // Los espacios duros (&nbsp;) que mete el editor impiden que el texto del prologo haga saltos de linea en la web:
+  // se cambian por espacios normales. No se colapsan el resto de espacios ni saltos para no alterar el HTML.
   const cleanContenidoInforme = (data: any) => {
     if (!Array.isArray(data)) return data;
 
@@ -158,12 +174,15 @@ export function Editor<T extends object>({ endpoint, saveEndpoint, fields, idEdi
       content: item.content
         ?.replace(/&nbsp;/g, ' ')
         .replace(/\u00A0/g, ' ')
-        .replace(/\s+/g, ' ')
     }));
   };
 
   const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
     e.preventDefault();
+    // Evita el doble envio (doble clic crearia dos registros en el alta).
+    if (loading || loadError || savingRef.current) return;
+    savingRef.current = true;
+    setSaving(true);
     setHasError(false);
 
     const metodo = idEdicion !== null ? 'PUT' : 'POST';
@@ -185,6 +204,16 @@ export function Editor<T extends object>({ endpoint, saveEndpoint, fields, idEdi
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
 
@@ -224,6 +253,9 @@ export function Editor<T extends object>({ endpoint, saveEndpoint, fields, idEdi
       onCerrar();
     } catch {
       setHasError(true);
+    } finally {
+      savingRef.current = false;
+      setSaving(false);
     }
   };
 
@@ -231,6 +263,7 @@ export function Editor<T extends object>({ endpoint, saveEndpoint, fields, idEdi
     <form onSubmit={handleSubmit} className="space-y-4 rounded-xl border border-border bg-surface p-6">
       <h3 className="text-lg font-bold text-text-primary">{idEdicion !== null ? 'Editar registro' : 'Crear registro'}</h3>
 
+      {loadError && <div className="text-danger">No se pudo cargar el registro.</div>}
       {hasError && <div className="text-danger">Error al guardar.</div>}
 
       {fields.map((campo) => {
@@ -380,7 +413,7 @@ export function Editor<T extends object>({ endpoint, saveEndpoint, fields, idEdi
       {extraBeforeActions}
 
       <div className="flex gap-2">
-        <button type="submit" className="rounded-lg bg-accent px-4 py-2 text-white hover:opacity-90">Guardar</button>
+        <button type="submit" disabled={loading || loadError || saving} className="rounded-lg bg-accent px-4 py-2 text-white hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50">{saving ? 'Guardando…' : 'Guardar'}</button>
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
index a282238..efc9ba7 100644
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
index c04a570..f3c5bee 100644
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

- 24a44e6 fix(editor): se pide confirmación antes de eliminar un bloque de la landing
- 22f5a65 fix(editor): un listado vacío sin búsqueda muestra «No hay registros.»
- df223e8 fix(editor): los listados y selectores de clientes, testimonios, historias y packs muestran todos los registros (maxItems=1000)
- 5cb68dc fix(editor): al guardar o eliminar se muestra el código y el mensaje de la API, y si la sesión caducó se pide volver a entrar

````diff
diff --git a/src/components/campos/ComponentesJsonEditor.tsx b/src/components/campos/ComponentesJsonEditor.tsx
index 986e50b..91c367f 100644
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
index 725eb2c..10bfa01 100644
--- a/src/components/shared/Editor.tsx
+++ b/src/components/shared/Editor.tsx
@@ -7,6 +7,7 @@ import { ContenidoInforme } from '../campos/ContenidoInforme';
 import { IndiceInformeEditor } from '../campos/IndiceInformeEditor';
 import { AutoresInformeEditor } from '../campos/AutoresInformeEditor';
 import { ComponentesJsonEditor } from '../campos/ComponentesJsonEditor';
+import { describeApiError } from './apiError';
 
 interface EditorProps<T extends object> {
   endpoint: string;
@@ -28,6 +29,7 @@ export function Editor<T extends object>({ endpoint, saveEndpoint, fields, idEdi
   const [loading, setLoading] = useState(false);
   const [saving, setSaving] = useState(false);
   const savingRef = useRef(false);
+  const [saveErrorMsg, setSaveErrorMsg] = useState<string | null>(null);
 
   const extractDateFromValue = (value: unknown): string | null => {
     if (value === null || value === undefined) {
@@ -244,14 +246,15 @@ export function Editor<T extends object>({ endpoint, saveEndpoint, fields, idEdi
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
       savingRef.current = false;
@@ -264,7 +267,7 @@ export function Editor<T extends object>({ endpoint, saveEndpoint, fields, idEdi
       <h3 className="text-lg font-bold text-text-primary">{idEdicion !== null ? 'Editar registro' : 'Crear registro'}</h3>
 
       {loadError && <div className="text-danger">No se pudo cargar el registro.</div>}
-      {hasError && <div className="text-danger">Error al guardar.</div>}
+      {hasError && <div className="text-danger">{saveErrorMsg ?? 'Error al guardar.'}</div>}
 
       {fields.map((campo) => {
         const valorActual = getFieldValue(campo.name);
diff --git a/src/components/shared/ListaRecurso.tsx b/src/components/shared/ListaRecurso.tsx
index 37cf27b..94a4f89 100644
--- a/src/components/shared/ListaRecurso.tsx
+++ b/src/components/shared/ListaRecurso.tsx
@@ -179,7 +179,7 @@ export function ListaRecurso<T extends object>({
             ) : (
               <tr>
                 <td colSpan={3} className="px-6 py-10 text-center text-sm text-text-muted">
-                  No se encontraron resultados para "{searchTerm}"
+                  {searchTerm.trim() ? `No se encontraron resultados para "${searchTerm}"` : 'No hay registros.'}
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
index 912d062..b37dddb 100644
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
+        window.alert(await describeApiError(res, "No se pudo eliminar el ambito"));
+        return;
       }
 
       setReloadKey((prev) => prev + 1);
diff --git a/src/pages/modules/AplicacionesPage.tsx b/src/pages/modules/AplicacionesPage.tsx
index 7512f2a..3628d3f 100644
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
+        window.alert(await describeApiError(res, "No se pudo eliminar la aplicacion"));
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
index 231af3e..da0afd3 100644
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
+        window.alert(await describeApiError(res, "No se pudo eliminar el caracteristica"));
+        return;
       }
 
       setReloadKey((prev) => prev + 1);
diff --git a/src/pages/modules/CasosDeUsoPage.tsx b/src/pages/modules/CasosDeUsoPage.tsx
index 30fee79..970bb85 100644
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
index efc9ba7..38d67be 100644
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
+        window.alert(await describeApiError(res, "No se pudo eliminar la consultoria"));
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
index 5543ba2..47b9435 100644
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
+        window.alert(await describeApiError(res, "No se pudo eliminar la faq"));
+        return;
       }
 
       setReloadKey((prev) => prev + 1);
diff --git a/src/pages/modules/HistoriasPage.tsx b/src/pages/modules/HistoriasPage.tsx
index f3c5bee..47cf9db 100644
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
index 930e328..7a6f511 100644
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
index 67aad89..a5475b8 100644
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
index bf9871a..2551e28 100644
--- a/src/pages/modules/SolucionesAmbitosPage.tsx
+++ b/src/pages/modules/SolucionesAmbitosPage.tsx
@@ -5,6 +5,7 @@ import API_ENDPOINTS from "../../config/api";
 import type { Solucion } from "../../types";
 import type { CampoEsquema } from "../../types/editor";
 import { Editor } from "../../components/shared/Editor";
+import { describeApiError } from "../../components/shared/apiError";
 import { getEditorToken } from "../../auth/session";
 import { RemoteRelationMultiSelector } from "../../components/campos/RemoteRelationMultiSelector";
 
@@ -124,7 +125,10 @@ export default function SolucionesPage() {
         headers: token ? { Authorization: `Bearer ${token}` } : {},
       });
 
-      if (!res.ok) throw new Error();
+      if (!res.ok) {
+        window.alert(await describeApiError(res, "No se pudo eliminar"));
+        return;
+      }
       setReloadKey((prev) => prev + 1);
     } catch {
       window.alert("No se pudo eliminar.");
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
index 06c0172..b601769 100644
--- a/src/pages/modules/SolucionesAmbitosSectoresPage.tsx
+++ b/src/pages/modules/SolucionesAmbitosSectoresPage.tsx
@@ -5,6 +5,7 @@ import API_ENDPOINTS from "../../config/api";
 import type { Solucion } from "../../types";
 import type { CampoEsquema } from "../../types/editor";
 import { Editor } from "../../components/shared/Editor";
+import { describeApiError } from "../../components/shared/apiError";
 import { getEditorToken } from "../../auth/session";
 import { RemoteRelationMultiSelector } from "../../components/campos/RemoteRelationMultiSelector";
 
@@ -137,7 +138,10 @@ export default function SolucionesPage() {
         headers: token ? { Authorization: `Bearer ${token}` } : {},
       });
 
-      if (!res.ok) throw new Error();
+      if (!res.ok) {
+        window.alert(await describeApiError(res, "No se pudo eliminar"));
+        return;
+      }
       setReloadKey((prev) => prev + 1);
     } catch {
       window.alert("No se pudo eliminar.");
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

<details><summary><b>editor.store.normapro.app</b> · <code>fix/editor-formularios</code> · 11 ficheros</summary>

- ad3535d fix(editor): tildes en los avisos de eliminar y de JSON inválido
- cb51ccb fix(editor): las categorías de noticias se escriben «Medioambiente» y «Digitalización»
- e91bb9d fix(editor): el slug de una noticia solo se indica al crearla (al editar la API no lo cambia)
- 955f29d fix(editor): en soluciones por ámbito y por sector, la solución, el ámbito y el sector solo se eligen al crear
- 0cd5942 fix(editor): las fechas se muestran y se guardan en hora local, sin perder un día al reabrir eventos y noticias

````diff
diff --git a/src/components/campos/ComponentesJsonEditor.tsx b/src/components/campos/ComponentesJsonEditor.tsx
index 91c367f..dec2f32 100644
--- a/src/components/campos/ComponentesJsonEditor.tsx
+++ b/src/components/campos/ComponentesJsonEditor.tsx
@@ -247,7 +247,7 @@ export function ComponentesJsonEditor({ value, onChange, library }: ComponentesJ
     }
 
     if (invalidJsonLabel !== null) {
-      setFormError(`JSON invalido en "${invalidJsonLabel}": corrigelo para que se guarden los cambios. Revisa llaves, comas y comillas.`);
+      setFormError(`JSON inválido en "${invalidJsonLabel}": corrígelo para que se guarden los cambios. Revisa llaves, comas y comillas.`);
       return;
     }
 
diff --git a/src/components/shared/Editor.tsx b/src/components/shared/Editor.tsx
index 10bfa01..d283645 100644
--- a/src/components/shared/Editor.tsx
+++ b/src/components/shared/Editor.tsx
@@ -31,6 +31,15 @@ export function Editor<T extends object>({ endpoint, saveEndpoint, fields, idEdi
   const savingRef = useRef(false);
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
@@ -38,6 +47,16 @@ export function Editor<T extends object>({ endpoint, saveEndpoint, fields, idEdi
 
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
@@ -45,14 +64,14 @@ export function Editor<T extends object>({ endpoint, saveEndpoint, fields, idEdi
 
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
@@ -282,26 +301,7 @@ export function Editor<T extends object>({ endpoint, saveEndpoint, fields, idEdi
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
@@ -342,19 +342,24 @@ export function Editor<T extends object>({ endpoint, saveEndpoint, fields, idEdi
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
                 className="rounded-lg border border-border bg-surface px-3 py-2 text-text-primary"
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
@@ -404,8 +409,9 @@ export function Editor<T extends object>({ endpoint, saveEndpoint, fields, idEdi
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
diff --git a/src/pages/modules/AmbitosPage.tsx b/src/pages/modules/AmbitosPage.tsx
index b37dddb..a02162b 100644
--- a/src/pages/modules/AmbitosPage.tsx
+++ b/src/pages/modules/AmbitosPage.tsx
@@ -57,7 +57,7 @@ export default function AmbitosPage() {
       });
 
       if (!res.ok) {
-        window.alert(await describeApiError(res, "No se pudo eliminar el ambito"));
+        window.alert(await describeApiError(res, "No se pudo eliminar el ámbito"));
         return;
       }
 
diff --git a/src/pages/modules/AplicacionesPage.tsx b/src/pages/modules/AplicacionesPage.tsx
index 3628d3f..b0d01bf 100644
--- a/src/pages/modules/AplicacionesPage.tsx
+++ b/src/pages/modules/AplicacionesPage.tsx
@@ -68,7 +68,7 @@ export default function AplicacionesPage() {
       });
 
       if (!res.ok) {
-        window.alert(await describeApiError(res, "No se pudo eliminar la aplicacion"));
+        window.alert(await describeApiError(res, "No se pudo eliminar la aplicación"));
         return;
       }
 
diff --git a/src/pages/modules/CaracteristicaPage.tsx b/src/pages/modules/CaracteristicaPage.tsx
index da0afd3..abef0c8 100644
--- a/src/pages/modules/CaracteristicaPage.tsx
+++ b/src/pages/modules/CaracteristicaPage.tsx
@@ -64,7 +64,7 @@ export default function ProblemasPage() {
       });
 
       if (!res.ok) {
-        window.alert(await describeApiError(res, "No se pudo eliminar el caracteristica"));
+        window.alert(await describeApiError(res, "No se pudo eliminar la característica"));
         return;
       }
 
diff --git a/src/pages/modules/ConsultoriasPage.tsx b/src/pages/modules/ConsultoriasPage.tsx
index 38d67be..05f4ce9 100644
--- a/src/pages/modules/ConsultoriasPage.tsx
+++ b/src/pages/modules/ConsultoriasPage.tsx
@@ -68,7 +68,7 @@ export default function ConsultoriasPage() {
       });
 
       if (!res.ok) {
-        window.alert(await describeApiError(res, "No se pudo eliminar la consultoria"));
+        window.alert(await describeApiError(res, "No se pudo eliminar la consultoría"));
         return;
       }
 
diff --git a/src/pages/modules/FaqPage.tsx b/src/pages/modules/FaqPage.tsx
index 47b9435..1b57522 100644
--- a/src/pages/modules/FaqPage.tsx
+++ b/src/pages/modules/FaqPage.tsx
@@ -64,13 +64,13 @@ export default function FaqPage() {
       });
 
       if (!res.ok) {
-        window.alert(await describeApiError(res, "No se pudo eliminar la faq"));
+        window.alert(await describeApiError(res, "No se pudo eliminar la FAQ"));
         return;
       }
 
       setReloadKey((prev) => prev + 1);
     } catch {
-      window.alert("No se pudo eliminar la faq.");
+      window.alert("No se pudo eliminar la FAQ.");
     }
   };
 
diff --git a/src/pages/modules/SolucionesAmbitosPage.tsx b/src/pages/modules/SolucionesAmbitosPage.tsx
index 2551e28..4bbb3ae 100644
--- a/src/pages/modules/SolucionesAmbitosPage.tsx
+++ b/src/pages/modules/SolucionesAmbitosPage.tsx
@@ -10,8 +10,8 @@ import { getEditorToken } from "../../auth/session";
 import { RemoteRelationMultiSelector } from "../../components/campos/RemoteRelationMultiSelector";
 
 const SOLUCIONAMBITO_FIELDS: CampoEsquema<Solucion>[] = [
-  { name: "id_solucion", label: "Solución", type: "select", options: [] },
-  { name: "id_ambito", label: "Ambito", type: "select", options: [] },
+  { name: "id_solucion", label: "Solución", type: "select", options: [], soloAlCrear: true },
+  { name: "id_ambito", label: "Ambito", type: "select", options: [], soloAlCrear: true },
   { name: "description", label: "Nombre", type: "text" },
   { name: "title", label: "Título", type: "text" },
   { name: "subtitle", label: "Subtítulo", type: "text" },
diff --git a/src/pages/modules/SolucionesAmbitosSectoresPage.tsx b/src/pages/modules/SolucionesAmbitosSectoresPage.tsx
index b601769..44b7278 100644
--- a/src/pages/modules/SolucionesAmbitosSectoresPage.tsx
+++ b/src/pages/modules/SolucionesAmbitosSectoresPage.tsx
@@ -10,9 +10,9 @@ import { getEditorToken } from "../../auth/session";
 import { RemoteRelationMultiSelector } from "../../components/campos/RemoteRelationMultiSelector";
 
 const SOLUCIONAMBITOSECTOR_FIELDS: CampoEsquema<Solucion>[] = [
-  { name: "id_solucion", label: "Solución", type: "select", options: [] },
-  { name: "id_ambito", label: "Ambito", type: "select", options: [] },
-  { name: "id_sector", label: "Sector", type: "select", options: [] },
+  { name: "id_solucion", label: "Solución", type: "select", options: [], soloAlCrear: true },
+  { name: "id_ambito", label: "Ambito", type: "select", options: [], soloAlCrear: true },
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

---

# Anexo · Estado actual de las webs de NormaPro e Instituto (03/12/2026)

Para añadirlo al artifact «Revisión diseño NormaPro» cuando el usuario lo pida. Resume qué tareas de la revisión ya estaban hechas, cuáles se han hecho hoy y qué queda; luego la auditoría del editor y la seguridad.

**Leyenda:** YA ESTABA HECHA = resuelto en `main` o `plan-optimizacion-home` antes de hoy. HECHA = arreglado hoy en la rama indicada (sin fusionar).

## A.1 Web (store.normapro.app: NormaPro e Instituto)

### Grupo A · Actualidad, ficha de noticia y migas (store)

| Tarea | Estado | Rama / commit | Cierra |
|---|---|---|---|
| T40 Pestañas y filtro de Actualidad | YA ESTABA HECHA (commits fa64bd0, 49491cc; en main) | — | 38.7, 39.2, 39.3, 40.1, 40.2 |
| T43 Ficha de noticia | HECHA (lo que faltaba) | `fix/41-5-noticia-detalle` · 855573f | 41.3, 41.5, 41.7, 41.9 |
| T21 Migas en móvil e «Inicio» | YA ESTABA HECHA (commit 94ac7cb; en main) | — | 60.1, 41.8, 43.3, M.2 |

**T43, qué faltaba y se ha hecho** (`src/components/actualidad/NoticiaDetalle.tsx`):
- En «Productos relacionados» ya no salen soluciones sin slug, que salían como cajas sin enlace.
- La etiqueta «Destacado» se filtra sin distinguir mayúsculas, igual que la rejilla.
- Ya estaba de antes (41a10a8): las etiquetas enlazan a `/actualidad?tema=…`, la noticia actual no sale entre las relacionadas y el ancho es completo en móvil.
- Comprobado: typecheck sin errores.
- Revisar en pantalla: el lateral de una noticia que tenga alguna solución sin slug.

**T40, nota:** `?tema=` se lee en el navegador a propósito, no con `useSearchParams`. El commit 49491cc lo cambió porque la reescritura del middleware no pasa la query a la página.

**Encontrado por el camino:**
- `src/app/sites/normapro/actualidad/[noticia]/page.tsx:73`: «No se encontro la noticia.» sin tilde.
- `NoticiaDetalle.tsx:176`: si `noticia.imagen` es una URL absoluta, se le antepone «/» y la imagen sale rota (`ActualidadGridSection` usa `buildImageSrc`).
- «Otras noticias relacionadas» enseña todas las demás noticias, sin filtrar por tema ni limitar cuántas: pide una decisión de contenido.


### Grupo B · Informes (store)

| Tarea | Estado | Rama / commits | Cierra |
|---|---|---|---|
| T44 Listado de informes | HECHA (lo que faltaba) | `fix/42-1-informes-listado` · 778030f | 42.1, INF.3 (42.2 ya estaba) |
| T45 Ficha de informe | HECHA | `fix/43-1-ficha-informe` · 59387d5 + 631e9e8 | 43.1, 44.1, T.47, T.48, INF.7, INF.8 |
| T46 Ventana de descarga | HECHA (lo que faltaba) | `fix/46-2-descarga-casilla` · c5b1509 + 5601199 | 46.1, 25.3 (46.2 y 46.4 ya estaban) |

**T44:**
- `/informes` usa `HeaderSection` como Quiénes somos (título y línea).
- «SIN CATEGORÍA» con tilde.
- Revisar en pantalla: el espacio entre la cabecera y la rejilla.

**T45** (`informes/[informe]/page.tsx`):
- El texto plano del prólogo se parte en párrafos. Funciona tanto si viene como una sola cadena como si viene por bloques.
- Si un bloque se titula «Resumen ejecutivo» o «Prólogo», no se repite como subtítulo.
- Portada limitada a 240 px de alto en móvil. Se quita el `w-[2000px]`, que contradecía a `w-full`.
- «Informe sin título» con tilde.
- El aviso «Imagen del informe pendiente» era blanco sobre fondo claro; ahora se lee.
- **Decisión:** el informe pedía titular la sección «Resumen ejecutivo», pero 45.1 ya publicó «Prólogo». **Se mantiene «Prólogo»** (commit 631e9e8). Si se quiere «Resumen ejecutivo», hay que revertir ese commit.
- Sin hacer, a propósito: las anclas del índice. El índice describe el PDF, así que no hay secciones en la página a las que apuntar.
- Revisar en pantalla: una ficha con el prólogo en texto plano, otra con bloques, y la portada en móvil y en escritorio.

**T46** (`DescargaInformeModal.tsx`):
- Asterisco en los 8 campos obligatorios y en la casilla de privacidad.
- La capa pasa de `z-50` a `z-[120]`, por encima del chat (que es `z-[110]`).
- Ya estaba de antes: casilla de comunicaciones comerciales, `acepta_marketing` con el valor de la casilla, «consultor» y «política».

**Encontrado por el camino, sin tocar:**
- `InformesGridSection.tsx`: en Instituto, «Más información» enlazaría a `/informes/...` relativo. Hoy no se ve, porque Instituto solo enseña los tres últimos sin ese enlace.
- `DescargaInformeModal.tsx`: los mensajes de error no están unidos al campo con `aria-describedby`, y el `<select>` de empleados no lleva `aria-invalid`.


### Grupo C · Menú, buscador y ventanas del menú (store)

| Tarea | Estado | Rama / commit | Cierra |
|---|---|---|---|
| T6 Buscador abre en la primera pestaña con resultados | YA ESTABA HECHA | — | 29.1 |
| T33 Barra y panel del buscador | HECHA (lo que faltaba: término en negrita) | `fix/28-1-buscador-barra` · bd67e46 | 28.1, 28.2, 29.6, 29.7 (aviso), 55.2, 55.3 |
| T34 Menú móvil completo, «Descubrir» como botón | YA ESTABA HECHA | — | 54.1, 54.2, 54.5, 3.2, T.5 |
| T35 Estilo del menú móvil y barra de anuncio | YA ESTABA HECHA | — | 53.1, 54.4 |
| T30 Desplegable de Aplicaciones | YA ESTABA HECHA (ancho, 22.4, pendiente de diseño) | — | 22.1, 22.5 |
| T17 «Ver todos» pregunta el ámbito | YA ESTABA HECHA (d5a35d3) | — | 11.1, 12.3 |
| T16 Aspa y aviso en la ventana de ámbito | YA ESTABA HECHA (a726be0) | — | 12.1, 12.2 |
| T32 Etiquetas y error de «Descubrir» | YA ESTABA HECHA | — | 26.4, 26.5 |
| T4 Cerrar menú móvil al pulsar destacada | YA ESTABA HECHA | — | 56.5 |
| T31 Ventanas por encima del chat | HECHA | `fix/25-3-ventanas-sobre-chat` · 64ba558 | 25.3 |
| T57 Descripción corta de destacados (parte store) | YA ESTABA HECHA (falta la API: T56) | — | 10.2, 56.3 |

**T33** (`Navbar.tsx`):
- Nueva función `resaltarTermino`: pone en `<strong>` el término buscado dentro del nombre de cada resultado, sin `dangerouslySetInnerHTML`.
- No trata las tildes: buscar «tecnologia» no resalta «Tecnología».
- Revisar en pantalla: el nombre ya es `font-bold`, así que la negrita puede notarse poco.

**T31:**
- El chat (`ChatWindow.tsx:191`) es `z-[110]` y va después en el DOM. Por eso las ventanas que tenían ese mismo valor quedaban debajo.
- Se suben a `z-[120]`, el valor que ya usa `ChatManager`: ModalDescubrir, el Formulario que abre el buscador y AmbitoSelectModal (estaba en `z-50`).
- Revisar en pantalla: abrir el chat y después «Descubrir» o un sector.

**Rama extra `fix/menu-robustez`** (649000f, 23bde2d, efd4932): tres fallos encontrados al revisar.
- `ModalDescubrir`: el aviso de error se reinicia al volver a cargar.
- `SolutionsDropdown`: comprueba `res.ok` y que la respuesta sea una lista; si no, deja la columna vacía en vez de romper el menú.
- `Navbar`: la lupa del móvil cierra los desplegables, igual que la de escritorio.

**Riesgo de choque:** las dos ramas tocan `Navbar.tsx`, en zonas separadas unas 40 líneas.


### Grupo D · Fichas, listados de ámbito/sector y landings (store)

| Tarea | Estado | Rama / commit | Cierra |
|---|---|---|---|
| T15 Listado de ámbito | YA ESTABA HECHA (b589616) | — | 13.5, 13.7, 13.8, 17.4, 17.5 |
| T12 Cabecera de sector | HECHA (lo que faltaba) | `fix/14-6-cabecera-sector` · 28160db | 14.6, 14.7, 16.2, T.28, T.31 |
| T19 Iconos de «Soluciones que incluye» | YA ESTABA HECHA (7f74acf) | — | 18.6 |
| T20 Miga del pack y primera FAQ abierta | YA ESTABA HECHA (68b8eda) | — | 18.4, 18.8 |
| T5 Bloque Packs en móvil | YA ESTABA HECHA | — | 61.1, 61.2, M.1 |
| T22 Carrusel de clientes en móvil | YA ESTABA HECHA (fa9bc10) | — | 23.8, 24.8 |
| T23 TextSection en móvil | YA ESTABA HECHA (c634f03) | — | 23.9, 24.9, 24.10 |
| T24 FAQ de landings | YA ESTABA HECHA (a534277) | — | 21.9, M.3 |
| T25 «demostración» | YA ESTABA HECHA | — | 21.7 |
| T26 Vídeo a dos columnas | YA ESTABA HECHA (d3b1312) | — | 24.5 |
| T18 «Otras soluciones» | HECHA (lo que faltaba) | `fix/18-7-otras-soluciones` · 07ace0f (+ ver abajo) | 18.7, 19.3, 20.2, 20.3, T.19 |
| T27 Cursos en móvil | YA ESTABA HECHA (2237b71) | — | I2.13 |
| T28 Franja blanca de la home | YA ESTABA HECHA (rehecho en PO.13) | — | 3.1 |
| T29 Tildes del vídeo de la home | YA ESTABA HECHA | — | 3.3, T.8 |

**T12:**
- El subtítulo «Productos para …» solo sale cuando el sector trae `titleweb`. Antes, mientras cargaba, salía «Productos para» suelto.
- Revisar en pantalla: `/soluciones/<ámbito>/sector/<sector>`.

**T18:**
- Con sector, cada solución de «Otras soluciones» enlaza a `/soluciones/<ámbito>/sector/<sector>/<slug>`.
- Se pide además, en commits aparte: pasar el sector desde la ficha de solución de sector, y que la tarjeta de pack crezca con el texto (`min-h-[200px]`).

**Encontrado por el camino:**
- API `storeModel.ts:631`: con `ambito=all` y sin sector no devuelve `slug_ambito`, así que el enlace del listado cae a `/soluciones/all/<slug>`.
- `solutionsRefered.tsx:57-59`: los packs se piden sin `maxItems`, así que la API aplica su límite por defecto de 6. Puede que sea a propósito.


### Grupo E · Páginas corporativas, pie, formularios, historias, legales e Instituto (store)

| Tarea | Estado | Rama / commit | Cierra |
|---|---|---|---|
| T48 Quiénes somos | YA ESTABA HECHA (10bf388, 32fad1f, cd55aec) | — | 47.1, 47.2, 47.5, T.53 |
| T49 Partners | YA ESTABA HECHA (556826b, b3a73d5) | — | 48.3, 48.4, T.55 |
| T50 Trabaja con nosotros | YA ESTABA HECHA (67fd0ac, c1242ae) | — | 49.2, 49.5, 49.7, 49.8, T.54 |
| T51 AccordionSection | YA ESTABA HECHA (cb1cd28) | — | 49.6, 50.2, 51.2 |
| T36 Pie | HECHA (lo que faltaba) | `fix/62-1-pie` · f04589f | 62.1–62.4, T.5 |
| T37 Casilla en la newsletter | YA ESTABA HECHA (7e4be6d, 445291e) | — | 3.14 |
| T9 Mensaje de éxito del formulario | YA ESTABA HECHA | — | F.1, F.23 |
| T54 Textos y atributos del formulario | YA ESTABA HECHA | — | F.7, F.9, F.10, F.11, F.19, F.21, 27.3 |
| T55 Formulario accesible | YA ESTABA HECHA | — | F.22 |
| T47 Textos de Historias | YA ESTABA HECHA | — | T.9, HIS.2 |
| T52 Erratas legales | YA ESTABA HECHA | — | T.60, T.61 |
| T53 Erratas de Instituto | YA ESTABA HECHA (b024c51) | — | T.64 |

**T36:**
- Pie de NormaPro: los enlaces legales ya no se parten desde md.
- Pie de Instituto:
  - cada sello lleva su nombre en el alt (antes «Certificación 0..3»);
  - «Somos miembros de» centrado;
  - enlaces legales subrayados y en una línea desde md;
  - bloque legal apilado y centrado en móvil.
- Revisar en pantalla: los dos pies a 768 px y en móvil.

**Para decidir:**
- **47.2:** el título «Lo que dicen de nosotros» lo eligió un commit anterior. Comprobarlo con el XD.
- **T51:** la viñeta de Trabaja ya es «·» (publicado). Si el XD pide viñeta normal, hay que cambiarla.
- **T37:** una sola casilla envía a la vez la aceptación de comunicaciones comerciales y la de privacidad. Separarlas en dos necesita decisión.
- **Pie de Instituto:** los sellos no van en el mismo orden que en el pie de NormaPro.

**lote-programador-3:** sus 2 commits ya están en main con otros identificadores (c762f0f y 4ba4a55). No falta nada; I0.10 está aplicado.

**Encontrado por el camino:**
- `instituto/que-hacemos/page.tsx:142`: ASCOM y AEC salen junto a las ISO, sin los rótulos «Certificación» y «Miembros de» que sí lleva /nosotros. Pide decisión de diseño.
- `CandidaturaFormSection.tsx:146`: la opción dice «Node Js» y la oferta «NodeJs». La candidatura no se envía a ningún sitio (el envío es simulado; D.21).
- La accesibilidad del pie de Instituto se arregla en `fix/pie-instituto-accesible` (ver restos).


### Grupo G · Restos del store (encontrados al revisar)

| Arreglo | Rama / commit | Sale de |
|---|---|---|
| Las noticias guardadas como «Mediambiente» (errata del editor) salen en el tema Medioambiente; los botones de tema de Instituto también encuentran «Digitalizacion»; «Destacadas» ya no sale como tema en las tarjetas; los temas con errata se muestran bien escritos | `fix/actualidad-temas-editor` · 7687aef | plan-optimizacion-home |
| La ficha de noticia tampoco enseña «Destacadas» como tema | `fix/41-5-noticia-detalle` · 6b833f6 | (ver grupo A) |
| Pie de Instituto: el aviso de la newsletter se anuncia (`role="status"`); LinkedIn y YouTube llevan nombre y `rel="noopener noreferrer"`; los sellos ya no se estrechan en móvil | `fix/pie-instituto-accesible` · 27d7f5c | **`fix/62-1-pie`** (fusionar después) |
| Ventana de descarga: cada error unido a su campo (`aria-describedby`) y `aria-invalid` también en el selector de empleados | `fix/descarga-informe-accesible` · 5620f55 | **`fix/46-2-descarga-casilla`** (fusionar después) |

**Revisar en pantalla:**
- `/actualidad?tema=medioambiente`.
- Los botones de tema de la portada de Instituto.
- Los sellos del pie de Instituto en móvil.

**Nota:** el mensaje de error de la ventana de descarga está dentro del `<label>`, así que un lector de pantalla puede leerlo dos veces. Evitarlo obligaría a cambiar el marcado; no se ha hecho.


## A.2 API (api-store.normapro.app)

### Grupo F · API (api-store.normapro.app, base origin/main)

| Tarea | Estado | Rama / commit | Cierra |
|---|---|---|---|
| T42 Noticias ordenadas por fecha | HECHA | `fix/38-9-noticias-fecha` · 18e57ae | 38.9 |
| T56 Descripción corta de los destacados | YA ESTABA HECHA (1e0aa13, en main) | — | 10.2, 56.3 |
| T14 Editar un cliente pone URL de localhost y borra permisoweb | HECHA | `fix/st-api-05-cliente-url` · adfed25 | 1.1 (causa), ST-API-05 |
| T2 DDL de la tabla `leads` | NO HECHA: no se puede deducir con certeza | — | F.26 |
| T7, T8, T10 Buscador y leads | En el PR #25 (`buscador-y-leads`), pendiente de fusionar | — | 29.2, 29.4, 55.4, F.8, F.20, F.24, F.25 |

**T42:**
- `/actualidad` sale ordenada por `fecha DESC, id_noticia DESC`. Las noticias sin fecha quedan al final.
- Test nuevo: `tests/integration/actualidadRoute.test.ts`.

**T14:**
- `GET /v1/store/clientes/:id`, que solo usa el editor, ya no devuelve `http://localhost:3000` y ahora devuelve `permisoweb`.
- `updateCliente` solo escribe `url` y `permisoweb` si vienen en el cuerpo de la petición.
- 4 tests nuevos (`clienteRoute.test.ts`).
- Revisar en el editor: abrir un cliente sin URL, guardarlo y comprobar que conserva `permisoweb`.

**T2:**
- En `sqls/` solo hay 11 tablas. Faltan `leads` y unas 30 tablas más que usa el código.
- Hay que sacar el DDL de la BD real con `SHOW CREATE TABLE`.

**Encontrado por el camino:**
- Ya arreglado o en marcha en `fix/api-errores-y-login` (ver más abajo):
  - `e.status | 500` (un OR de bits) en 22 sitios de `storeController.ts`;
  - el login del editor no tiene try/catch ni límite de intentos;
  - los errores de MySQL se devuelven al cliente.
- Pendiente de decidir: la lista pública de clientes (`getClientes`, `storeModel.ts:341,345`) sigue devolviendo `http://localhost:3000` para los clientes sin URL. Corregirlo exige cambiar a la vez la web, porque `<Link href>` necesita un texto. Además, la web no filtra por `permisoweb`.
- `editorJwt.ts:31` mete el usuario en `req.body` y no comprueba el `scope`.
- `createSolucion` acepta `0` como id cuando llega vacío.
- Seguridad: `config.json` con secretos está en git (ver anexo).

#### Rama `fix/api-errores-y-login` (ff0104a, 17775a4, d4045e1, b6d7304) · tsc sin errores · 37/37 tests

| Commit | Qué hace |
|---|---|
| ff0104a | `storeController.ts`: `e.status \| 500` pasa a `e.status \|\| 500` en 22 sitios. Antes, un 404 podía responder 508. |
| 17775a4 | El login del editor tiene try/catch: si falla la BD responde 500 con un mensaje genérico, en vez de dejar la petición colgada. |
| d4045e1 | Límite de intentos en `/v1/editor-auth/login`: 10 cada 15 minutos por IP, luego 429 con `Retry-After`. Mismo patrón en memoria que `/leads`, sin dependencias nuevas. |
| b6d7304 | Los controladores del editor ya no devuelven el error de MySQL (con la SQL) al cliente. Helper nuevo `app/lib/httpError.ts`, aplicado en 102 de los 117 catch. |

**Pendiente:**
- Los 15 catch que se dejaron sin tocar están en la zona de `fix/editor-updates-parciales`; se aplican después de fusionar esa rama.
- `storeController.ts` sigue devolviendo `{ error: e }` en 38 sitios. No se tocó para no chocar con el PR #25.
- Los dos límites de intentos leen la IP de `X-Forwarded-For`, que se puede falsear. Lo fiable es `app.set('trust proxy', …)`, que depende de cómo esté desplegado.

#### Rama `fix/editor-updates-parciales` (546ae0a) · tsc sin errores · 43/43 tests

**Qué arregla.** Hasta ahora, guardar desde el editor perdía datos:
- **Guardar la ficha de una aplicación, consultoría o historia dejaba su página en blanco**: se borraban `contenidos` o `componentes`.
- Guardar un ámbito vaciaba su `prefijo`.
- Guardar un sector vaciaba su `textoweb`.

**Cómo:**
- Helper `buildPartialSet`: el UPDATE solo escribe las columnas que vienen en la petición. Se usa en `updateAplicacion`, `updateConsultoria`, `updateHistoria`, `updateAmbito` y `updateSector`.
- `getAmbitoById` y `getSectorById` devuelven ahora `prefijo` y `textoweb`, así que el editor los enseña rellenos.
- 11 tests nuevos sin BD.

**Cambio de comportamiento:** si una petición no trae `slug`, ya no se regenera a partir de la descripción. El editor siempre lo envía, así que en la práctica no cambia nada.

**Revisar en el editor:**
- Abrir un ámbito y un sector y comprobar que salen el prefijo y el textoweb.
- Guardar la ficha de una aplicación y comprobar que su landing sigue entera.

**Fusión:** `git merge-tree` no da conflictos con `fix/st-api-05-cliente-url`, `fix/38-9-noticias-fecha` ni `buscador-y-leads`. Después de fusionarla, hay que aplicar `sendControllerError` en los 15 catch de esta zona; el script está en `fix/api-errores-y-login`.

**Más encontrado por el camino:**
- Hoy no pierden datos, porque el editor envía todos sus campos, pero tienen el mismo patrón de UPDATE completo: `updateActualidad`, `updateEvento`, `updateInforme`, `updatePack`, `updateTestimonio` y `updateSolucion` (en parte).
- El login del editor responde más rápido cuando el email no existe, así que por el tiempo de respuesta se puede saber qué emails están dados de alta.
- El CORS de producción admite orígenes de localhost y de la red local (192.168.2.10).
- `sqls/store.sql` tiene una DDL de `storeSectores` antigua.


## A.3 Editor de contenidos

### auditoría del 03/12/2026

Hecha leyendo el código de `origin/main` del editor y de la API. **[C]** = confirmado en el código. **[P]** = posible: depende de los datos o del servidor. Las líneas son aproximadas y las rutas cuelgan de `src/` (editor) o `app/` (API).

#### Cómo está hecho
- Todas las pantallas usan dos piezas comunes:
  - `components/shared/ListaRecurso.tsx`: el listado.
  - `components/shared/Editor.tsx`: el formulario. Lee con `GET {endpoint}/{id}` y guarda con `POST`/`PUT`.
- Las relaciones se editan con `RemoteRelationMultiSelector.tsx`, que hace un GET, POST o DELETE por cada relación.
- Escritura en la API: `/v1/editor/store/*` (`routes/v1/editorStore.ts`), toda protegida con JWT.
- Lectura: casi toda por las rutas públicas `/v1/store/*`. `packs-editor`, `eventos-editor` y `soluciones-editor` sí van con JWT.

| Pantalla | Tabla | Relaciones que edita |
|---|---|---|
| Actualidad | storeActualidad | — (el pack se elige en un select de 50) |
| Eventos | storeEventos | — |
| Informes | storeInformes | — |
| Aplicaciones y su contenido | storeAplicaciones (`contenidos`) | — |
| Consultorías y su contenido | storeConsultoria (`contenidos`) | — |
| Historias y su contenido | storeHistoriasClientes (`componentes`) | — |
| Packs | storePacks | beneficios, características, casos de uso, FAQ, sectores, soluciones |
| Soluciones | storeSoluciones | problemas |
| Soluciones-ámbitos / -sectores | storeSolucionesAmbitos(-Sectores) | beneficios, características, casos de uso, clientes, FAQ, problemas |
| Ámbitos / Sectores / Clientes / Testimonios | storeAmbitos / storeSectores / storeClientes / storeClientesTestimonios | sectores–packs, sectores–clientes, clientes–sectores |
| Beneficios, Problemas, Casos de uso, Características, FAQ | sus tablas | — |

#### Qué se puede editar y qué no
- **Sí se pueden editar**, aunque se creía que no:
  - `descriptionForHighLight` y `shortDescription` de packs;
  - las FAQ de pack;
  - `textoweb` de ámbitos;
  - `titleweb` y `descriptionweb` de sectores;
  - `id_soluciones` de noticias (texto libre);
  - `permisoweb` de clientes.
- **Salen vacíos en el formulario y se pisan al guardar [C].** La lectura no los devuelve y el guardado escribe vacío:
  - `prefijo` del ámbito;
  - `textoweb` del sector;
  - `permisoweb` del cliente (además, ninguna consulta pública lo usa: hoy no oculta a nadie);
  - `url` del cliente: si estaba vacía, al guardar queda `http://localhost:3000`.
- **No hay forma de editarlos:**
  - packs destacados (`storeHighlightPacks`);
  - categoría pública del pack: la web usa `id_categoria` y `storeCategoriasPacks`, pero el editor escribe otra columna, `storePacks.categoria`, que la web no lee [C];
  - orden (no existe ninguna columna de orden; hay listados por id, por fecha o al azar);
  - fecha de los informes;
  - slug de una noticia ya creada (la API lo ignora al actualizar) [C];
  - prensa, cookies y categorías de pack;
  - imágenes: no hay subida de ficheros, solo rutas escritas a mano.

#### Fallos encontrados
**Críticos (pérdida de datos):**
1. **[C] Guardar la ficha de una Aplicación, Consultoría o Historia borra todos sus bloques de contenido.** El editor envía solo los campos de la ficha, y la API hace un UPDATE completo con `contenidos`/`componentes` = null. → Arreglado en `fix/editor-updates-parciales` (API) y `fix/editor-no-perder-datos` (editor).
2. **[C]** Se pisan `prefijo` del ámbito, `textoweb` del sector, `permisoweb` y `url` del cliente (ver arriba). → Ámbito y sector en `fix/editor-updates-parciales`; cliente en `fix/st-api-05-cliente-url`.
3. **[C] Contenido de informe:** el editor solo conserva la primera sección y junta todos los espacios en uno, lo que rompe los saltos de línea.
4. **[C] Bloques JSON:** al editar un bloque con esquema se pierden las claves que no están en el esquema; un campo JSON inválido se guarda como texto sin avisar.
5. **[C]** Si la ficha no carga, el formulario sale vacío, dice «Error al guardar.» y deja guardar. Al pulsar Guardar, vacía el registro.
6. **[C]** Crear una solución-ámbito que ya existe sobrescribe la existente (`ON DUPLICATE KEY UPDATE`).
7. **[P]** Cambiar el ámbito o el sector al editar una solución-ámbito mueve la clave del registro, y sus relaciones quedan huérfanas.

**Altos:**
8. **[C]** El listado de Historias solo enseña 9 (el valor por defecto de la API).
9. **[C]** Los listados y selectores de clientes salen al azar y cortados:
   - 50 en clientes, testimonios, historias y el select de packs de noticias;
   - solo 5 en la relación de clientes de soluciones-ámbitos, así que los ya relacionados aparecen como «Elemento 12».
10. **[C]** Los errores de la API no se enseñan: todo sale como «Error al guardar.».
11. **[C]** Cuando la sesión caduca (6 h), el editor redirige al login y se pierde lo que se estaba escribiendo.
12. **[C]** Doble clic en Crear o Guardar crea el registro dos veces.
13. **[P]** Las fechas se desplazan por la zona horaria: un evento a las 00:30 de Madrid puede retroceder un día cada vez que se guarda.

**Medios y bajos:**
- La categoría de pack que se edita no es la que usa la web.
- La API devuelve 200 aunque no haya actualizado nada.
- Noticias con la categoría guardada en texto plano: el selector las enseña vacías [P].
- Con el listado vacío sale «No se encontraron resultados para ""».
- Borrar un bloque no pide confirmación.
- La API acepta como mucho 100 KB por petición [P].
- Al borrar ámbitos, sectores, packs o clientes no se borran sus relaciones [P].
- Bien: el borrado de registros sí pide confirmación.

#### Seguridad (sin valores; solo dónde está cada problema)
- **`app/config/config.json` de la API está en git con secretos de producción:** contraseña de la BD, secreto del JWT del editor, clave de Azure y clave del chatbot. **Hay que sacarlo del repo y cambiar todas esas claves.**
- El secreto del JWT del editor es el mismo en desarrollo, pruebas y producción. Si producción no lo sobrescribe con `EDITOR_JWT_SECRET`, cualquiera con acceso al repo puede fabricar sesiones del editor.
- El login del editor (`/v1/editor-auth/login`) no limita los intentos.
- El middleware valida el JWT pero no comprueba su `scope`.
- `/api-docs` está publicado sin protección.
- Algunos errores devuelven el objeto de error de MySQL al cliente [P].
- El token del editor se guarda en `localStorage`. No hay `dangerouslySetInnerHTML` en el editor.
- Bien: todas las escrituras del editor están protegidas con JWT y CORS solo admite el dominio del editor.

#### Categorías de noticias con errata
- El editor guarda `'Mediambiente'` y `'Digitalizacion'`.
- La web filtra Medioambiente por `['Medioambiente','Medio ambiente']`, **así que las noticias con «Mediambiente» hoy no aparecen en ese tema** (tampoco en la portada de Instituto). → Se añade el alias en la web (`fix/actualidad-temas-editor`).
- «Digitalizacion» ya funciona porque la web acepta las dos grafías.
- El editor guarda `"Destacadas"`, pero la web excluye `"destacado"`, así que «Destacadas» sale como un tema más.
- Arreglo definitivo, que necesita tocar datos: corregir las opciones del editor y lanzar un `UPDATE storeActualidad` para los registros antiguos.

#### Cosas que necesitan decisión o tocar datos (no hechas)
- Qué significa `permisoweb` y si la web debe usarlo.
- Qué columna manda en la categoría de pack, `categoria` o `id_categoria`.
- Si el slug de una noticia se puede cambiar, y en ese caso las redirecciones.
- Funciones nuevas: orden, fecha de informes, packs destacados, prensa, subida de imágenes.
- Seguridad: cambiar las claves, limitar los intentos de login, comprobar el scope, cerrar `/api-docs`.
- Si al crear una solución-ámbito repetida debe devolver un 409 en vez de sobrescribir.
- Qué hacer con las relaciones al borrar.


### Grupo H · Editor de contenidos (editor.store.normapro.app, base origin/main)

Las cuatro ramas van **encadenadas**: cada una sale de la anterior. Así no chocan entre sí y se fusionan en este orden:

`erratas` → `fix/editor-no-perder-datos` → `fix/editor-mensajes-y-listados` → `fix/editor-formularios`

`npm run build` pasa sobre la última rama, que las contiene todas.

| Rama | Último commit | Qué arregla (puntos de la auditoría A.3) |
|---|---|---|
| `erratas` | 9b0849c | Erratas de textos del editor (tildes de etiquetas). |
| `fix/editor-no-perder-datos` | 7eef0ec | 1, 3, 4, 5 y 12 |
| `fix/editor-mensajes-y-listados` | 24a44e6 | 8, 9, 10, 11 y «borrar bloque sin confirmar», «listado vacío» |
| `fix/editor-formularios` | ad3535d | 6, 7, 13, slug de noticia y categorías con errata |

#### `fix/editor-no-perder-datos`
1. **Las fichas de Aplicación, Consultoría e Historia ya no borran su contenido.**
   - Prop nueva `preserveFields` en `Editor.tsx`. Al guardar, reenvía `contenidos` o `componentes` tal como se leyeron.
   - Funciona incluso antes de desplegar el arreglo de la API (`fix/editor-updates-parciales`).
2. **Si la ficha no carga**, sale «No se pudo cargar el registro.» y Guardar queda desactivado. Antes salía el formulario vacío y se podía guardar encima.
3. **Doble clic en Guardar o Crear:** estado `saving` y `savingRef`. El botón se desactiva mientras se envía.
4. **Prólogo de informe** (`ContenidoInforme.tsx`):
   - conserva los bloques a partir del segundo;
   - solo sustituye `&nbsp;`; ya no junta todos los espacios, así que se mantienen los saltos de línea.
5. **Bloques JSON** (`ComponentesJsonEditor.tsx`):
   - se conservan las claves que no están en el esquema;
   - un JSON inválido se avisa y no se guarda como texto.

#### `fix/editor-mensajes-y-listados`
- `src/lib/apiError.ts`, función `describeApiError`: al guardar o eliminar se muestra el código y el mensaje de la API. Si la sesión caducó (401), se avisa para volver a entrar.
- Aplicado al eliminar en las 19 pantallas.
- `maxItems=1000` en listados y selectores de clientes, testimonios, historias y packs. Antes salían 50, 9 o 5 al azar.
- Listado vacío sin búsqueda: «No hay registros.».
- Confirmación antes de eliminar un bloque de la landing.

#### `fix/editor-formularios`
- Fechas en hora local: un evento a las 00:30 ya no retrocede un día cada vez que se guarda.
- Opción nueva `soloAlCrear` en los campos del formulario:
  - en soluciones por ámbito y por sector, la solución, el ámbito y el sector solo se eligen al crear, así que ya no se mueve la clave ni quedan relaciones huérfanas;
  - el slug de una noticia solo se indica al crearla, porque la API lo ignora al editar.
- Categorías de noticia: las opciones pasan a «Medioambiente» y «Digitalización».
  - Las noticias antiguas siguen guardadas con «Mediambiente» y «Digitalizacion». La web ya las acepta gracias a `fix/actualidad-temas-editor`.
  - **Arreglo definitivo de datos (no hecho):** un `UPDATE storeActualidad` que corrija las categorías antiguas.
- Último commit (ad3535d): tildes en los avisos de eliminar y en «JSON inválido».

#### Revisar en pantalla
- Guardar la ficha de una aplicación y comprobar que su landing sigue entera.
- Guardar un prólogo de informe con varios párrafos y reabrirlo.
- Pulsar Guardar dos veces seguidas al crear.
- Abrir una solución-ámbito ya creada: los tres selectores deben salir bloqueados.
- Guardar un evento a las 00:30 y reabrirlo.

#### Efecto secundario a vigilar
Con `preserveFields`, el editor reenvía siempre `contenidos`/`componentes`. Cuando la API con `fix/editor-updates-parciales` esté desplegada, ese reenvío ya no hace falta y se puede quitar: así un guardado no pisa cambios hechos en otra pestaña.

