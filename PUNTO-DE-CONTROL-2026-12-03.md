# Punto de control · 3 de diciembre de 2026, 3:00 de la madrugada

Este documento dice dónde lo dejamos y qué hay que hacer mañana.
- El detalle de cada rama más antigua (puntos de la revisión, pruebas, avisos) está en `TRASPASO-PC-2026-12-03.md`, en esta misma rama.
- Los informes de correos están en `correos/`.
- Lo del blog y las redes está en `blog-redes/`.

**Regla de siempre: nada entra en `main` sin PR, y Antonio revisa cada PR.** No se ha tocado `main` y no hay ningún PR abierto.

**Regla nueva (4/12): SIN PR NO SE SUBE NADA, y ahora no se hacen PR.** Se hace commit solo en local y no se hace `git push` hasta que Juanma pida el PR.
- **Por qué:** cada rama subida a `normapro-lab` dispara en Vercel una vista previa con `ng build`, que siempre falla. El repo es un monorepo Nx sin `angular.json` en la raíz, y llega un correo de error.
- **Lo que se hizo:** el 4/12 se borraron de GitHub `fix/3550-plantillas-correo`, `fix/correos-textos-urgentes` y `fix/api-mailing-sin-ruta-test`. **Siguen en local, en el PC de casa** (repo `normapro-lab`, ramas con el mismo nombre). En el PC del trabajo no están.
- **Para que no vuelva a pasar:** en Vercel, desconectar `normapro-lab` o poner `exit 0` en *Settings › Git › Ignored Build Step*. Antes, preguntar a Antonio si alguien usa ese proyecto.
- **Las ramas de la web y de la API de la web** (`api-store`, `store`) siguen subidas, como estaban.

### 00. Cierre del 4/12 (léelo primero)

**Ramas de la plataforma (`normapro-lab`): YA ESTÁN EN GITHUB** (subidas el 4/12 con permiso de Juanma). Vercel las marcará con ✗ porque su proyecto ejecuta `ng build` y el repo no tiene `angular.json`. Es la configuración de Vercel, no el código. Las ramas son:
- `fix/3550-plantillas-correo` (`1772baf6b`): 11 plantillas, migración y documento de las 9 PBI.
- `fix/api-mailing-sin-ruta-test` (`8c3cb1829`): quita `GET /v1/mail/test`, que devolvía la clave de Mandrill. **Es urgente.**
- `fix/correos-textos-urgentes` (`d49fcb521`): cambia el remitente de los correos de normapro-scripts-jobs.

En el PC del trabajo basta con `git fetch origin` dentro de `normapro-lab`. Después, `git switch fix/3550-plantillas-correo`. No hace falta el paquete ni el USB. Los PR se abren hacia `main` (o hacia `test`, si Antonio lo pide), y en Azure DevOps se enlazan a la tarea 3550.

Copia de seguridad del trabajo de la 3550: canvas «Plantillas de correo api-mailing NormaPro» (https://claude.ai/artifact/KHk2ES3zXRcWgyNuZJHUEF), carpeta `project/entregables-3550/`.

**PR abiertos el 4/12 por la otra sesión:**
- store #37: `fix/er-1-iconos-noticia` → `fix/41-5-noticia-detalle`.
- store #38: `fix/46-4-modal-aviso-correo` → `fix/46-3-modal-descarga`. **Choca con `fix/d-23-aviso-enviado`, así que solo puede entrar uno.** Recomiendo cerrar el #38 y quedarse con la d-23.
- store #39: `fix/erratas-codigo-textos` → `main`. Choca con `plan-optimizacion-home` en `Footer.tsx` y `Navbar.tsx`.
- api-store #26: `fix/d-24-limpiar-citas-ia` → `main`.
- api-store #27: `fix/cn-5-modelos-blog` → `main`. **Antes hay que ejecutar `sqls/actualidad_modelos.sql`.**
- editor #4: `fix/cn-5-modelos-blog` → `main`. Va junto con api-store #27.

**El informe llega también desde las historias de éxito (D.23).** Está subido, sin PR:

| Repo | Rama | Qué hace |
|---|---|---|
| api-store | `fix/d-23-informe-historias` (`fbd8477`, sobre `fix/d-23-informe-por-correo`) | Si «Descargar informe» se pide desde `/historias/{slug}`, el correo lleva el enlace que el equipo puso en el bloque. Solo admite https. 108 tests en verde. |
| editor | `fix/d-23-enlace-informe` (`c64cc7a`, sobre `main`) | Añade dos campos opcionales al bloque «Descarga informe»: `informeUrl` e `informeTitulo`. El build pasa. |
| store | `fix/d-23-aviso-historias` (`884329f`, sobre `fix/d-23-aviso-enviado`) | El bloque lee esos campos. Con enlace, la ventana dice «te lo enviamos a tu email». Sin enlace, ya no lo promete: «Déjanos tus datos y nuestro equipo se pondrá en contacto contigo». `tsc`: sin errores nuevos. |

- **Falta lo principal: los PDF.** Los informes completos de Bosch, Calidad Pascual y EMACSA no existen en la web ni en los repos. Cuando estén, se pone su enlace en el editor, en el bloque «Descarga informe» de cada historia.
- **Orden de despliegue:** primero la API, después el editor y por último la web.

**Ramas de la otra sesión, solo en local en el PC de casa** (no se subieron):

| Repo | Rama | Commit | Base |
|---|---|---|---|
| store | `fix/er-1-iconos-noticia` | `825ccf7` | `fix/41-5-noticia-detalle` |
| api-store | `fix/d-24-limpiar-citas-ia` | `8eb112b` | |
| api-store | `fix/cn-5-modelos-blog` | `3af7462` | |
| editor | `fix/cn-5-modelos-blog` | `44685ea` | |

- Subidas antes por esa sesión, y se quedan en GitHub: en store, `fix/46-4-modal-aviso-correo` y `fix/erratas-codigo-textos`.
- El diseño de las entradas del blog está en un artifact de Claude, no en git.

### 0. Nueva forma de trabajar que pide Antonio (desde el 3/12)

Antonio quiere que no vayamos «a salto de mata». Todo el trabajo se apunta en **Azure DevOps**:
- Proyecto «Normapro N5». Juanma ya tiene acceso.
- **Tarea asignada: 3550**, con sus criterios de aceptación: https://dev.azure.com/InstitutodeInnovacionCienciayEmpresa/Normapro%20N5/_workitems/edit/3550
- **Cada commit lleva `#AB3550`** en el mensaje. Así se enlaza solo con la tarea.
  - Los commits ya subidos en las ramas `fix/*` no lo llevan. No reescribir la historia. Poner `#AB3550` en el título y la descripción de cada PR, y en los commits nuevos.
- **Antes de tocar código, leer los criterios de aceptación de la 3550.** Lo que no esté en la tarea se pregunta a Antonio, no se hace por libre.
  - Claude no puede entrar en Azure DevOps porque pide iniciar sesión. Juanma tiene que copiarle el texto de la tarea.

Sus dos procedimientos están en este PC, en `Documents\SECRET\NORMAPRO-DOCS\procedimientos-antonio\`. Antonio dice que aún los está repasando. No se suben a git porque son documentos internos. Lo esencial:
- **Orden de las piezas en Azure:** Épica → Feature → Product Backlog Item (historia de usuario) → Tarea.
- **Estados de una tarea:** To Do → In Progress → Done. Cada uno actualiza los estados de sus tareas en el sprint.
- **Una historia pasa por:** Nuevo → Pendiente de aprobación → En proceso → Test → Finalizado.
- **Una tarea sigue estos pasos:** necesidades → propuesta de solución y esfuerzo → implementación → test → producción.
- **El código** se sube con commits diarios. El PR va a la rama **`test`** para probarlo antes de producción, así que hay que preguntar a Antonio si las PRs de las APIs van a `test` o a `main`.
- **Cada entrega pasa tres validaciones:**
  - de TI (Product Owner);
  - de código (QA);
  - de diseño.
- **Una librería nueva** necesita el visto bueno del equipo, con un análisis de riesgos.
- **Diseño:** los wireframes se hacen en Adobe XD, y el código tiene que calcarlos.

### 0.1 Tarea 3550: dónde vamos (4/12)

- **Qué pide:** revisar la imagen de las notificaciones. Solo `api-mailing` y solo sus plantillas.
  - Las plantillas están en la tabla `MAIL_TemplatesTEM`. Son 11, con id 1-12 (no existe la 3).
- **Diseño hecho:** lienzo «Plantillas de correo api-mailing NormaPro», https://claude.ai/artifact/KHk2ES3zXRcWgyNuZJHUEF. Juanma lo ha visto bien.
  - Lleva texto de vista previa en todas.
  - «Ticket nuevo» dice «Se ha abierto un ticket», porque le llega también a quien lo abre.
  - La plantilla 6 llevaba el logo de Macrosad. Ahora lleva el de NormaPro.
  - Asuntos corregidos: «Se ha asignado un ticket», y «Ticket cerrado» para la 5 y la 12, que solo se envían al cerrar.
- **HTML hecho (4/12):** rama `fix/3550-plantillas-correo` de normapro-lab, **solo en local** (commits `62bd466f3` y `1772baf6b`).
  - **Documento de lo que queda fuera de `api-mailing`, hecho (4/12):** `docs/notificaciones/3550-notificaciones-fuera-de-api-mailing.md`, en la misma rama. Son 9 propuestas de PBI (de la A a la I) con descripción y criterios de aceptación, listas para pasarlas a Azure. Cumple el tercer criterio de la 3550.
  - Las plantillas están en `apps/api-mailing/templates/`, con un `README.md` para Antonio.
  - Migración `n5-migrations/20261204100000-3550-plantillas-correo`. El `down` restaura lo que había en producción.
  - Probadas en el navegador con datos de ejemplo, en ordenador y en móvil.
  - **El asunto de la 7 y la 8 no se cambia:** la base de datos busca esas plantillas por su asunto.
  - Falta preguntar a Antonio si el PR va a `test` o a `main`, y quién ejecuta la migración.
- **Más cosas fuera de la 3550, encontradas al hacerlo:**
  - La plantilla 8 seguramente no se envía nunca: api-documentsmap llama a `/v1/mail/send/documentRequest`, que no existe.
  - La plantilla 6 (cron) se envía a un Gmail fijo, por un `TODO`.
- **Para el documento de cosas fuera de la 3550** (necesitan código, no plantilla):
  1. El asunto de los tickets es un texto fijo, sin variables. Por eso Gmail junta todos los avisos en una sola conversación. Habría que poner el número de ticket en el asunto (api-ticketsupport o api-mailing).
  2. Los correos de tickets no tienen botón para abrir el ticket, porque no se les pasa ninguna URL.
  3. La descripción del ticket se mete en el HTML sin escapar.
  4. Lo que ya teníamos: los textos de `fix/correos-textos-urgentes` (api-auth, kpis, enterpriseconfig, scripts-jobs) y el resto de `correos/inventario-correos-plataforma.md`.
  5. Seguridad, aparte y urgente: ruta `/test` de api-mailing (`fix/api-mailing-sin-ruta-test`), `/send` sin autenticación y la plantilla legible sin sesión. La clave de Mandrill es la misma en el repo viejo `normapro/api-mailing.normapro.app` (abandonado; conviene archivarlo) y en `mandrill.json` de la plataforma: hay que rotarla.

---

## 1. Lo primero mañana (por orden)

### 1.1 Publicar los correos de la web (contactos) — URGENTE, ya decidido

Así los contactos nuevos le llegan al comercial con el diseño nuevo.

1. **PR en `api-store.normapro.app`:** `fix/d-7-correos-diseno` → `main`.
   - Enlace para crearlo: https://github.com/normapro/api-store.normapro.app/compare/main...fix/d-7-correos-diseno?expand=1
   - Esta rama ya incluye `fix/d-7-aviso-leads`, así que basta con un solo PR.
   - El último commit es `9ae5e72`. Tiene 96 tests en verde y `tsc` limpio.
   - En `TRASPASO-PC-2026-12-03.md` pone que D.7 estaba «APARCADA». Eso ya no vale: **el usuario decidió publicarlo el 3/12**.
2. **Antonio despliega la API y pone en el servidor** (en el entorno de pm2 con `--update-env`, o en un `.env` que no se sube; **nunca** en `ecosystem.config.js` ni en `config.json`):
   - `MANDRILL_API_KEY`: la clave «Avisos leads web» de Mandrill. Está en el `.env` local del PC de casa; si no, se crea otra en Mandrill → Settings → API Keys.
   - `LEADS_AVISO_EMAIL=cmanager@normapro.es`
   - `LEADS_REMITENTE_EMAIL=cmanager@normapro.es` (tiene que ser `@normapro.es`, el único dominio verificado).
   - Opcional: `LEADS_EDITOR_CONTACTOS_URL`, la URL https de la pantalla «Contactos web» del editor, para que el aviso enlace a ella.
3. **Prueba:** rellenar el formulario de asesoramiento de la web y comprobar que llegan el aviso a cmanager y el acuse a quien escribe.
   - Hoy ya envían a la API los formularios de asesoramiento, el de descarga de informe y la newsletter (la newsletter no manda correos, a propósito).
   - **El formulario de la página Contacto** todavía no envía. Necesita `fix/d-21-contacto-envia` de la web, que va encima de `plan-optimizacion-home` (ver 1.3).

### 1.2 Seguridad — URGENTE, para Antonio

1. **PR en `normapro-lab`:** `fix/api-mailing-sin-ruta-test` → `main`. Quita `GET /v1/mail/test`, que devolvía la clave de Mandrill de la plataforma en la respuesta y mandaba un correo a una dirección personal.
   - Es un descuido, no algo hecho a propósito.
   - No se pudo compilar porque no hay node_modules, pero el cambio solo borra código.
2. **Cambiar la clave de Mandrill de la plataforma.** Está guardada en git (`apps/api-mailing/src/config/mandrill.json`) y esa ruta la enseñaba. Después, pasarla a una variable de entorno.
3. **Comprobar si `api-mailing` se puede abrir desde internet.** Su middleware de sesión se crea pero nunca se aplica. Si se puede abrir, cualquiera podría usar `POST /v1/mail/send` para mandar correos como normapro.es.
4. **Credenciales SMTP escritas en el código** de `api-ticketsupport`: pasarlas a variables de entorno y cambiarlas (detalle en `correos/inventario-correos-plataforma.md`).
5. **Secretos de la API de la web en git** (`app/config/config.json`, con el mismo secreto JWT en todos los entornos). Sigue pendiente, como dice el traspaso.
6. **Mandrill tiene 6 claves activas.** Hay que borrar las que no se usen; hay dos sin descripción, de 2014 y de 2019.

### 1.3 Resto de PRs, en este orden

**API (`api-store.normapro.app`)**

Todas salen de `main` y ninguna choca con otra salvo lo indicado.

1. `fix/swagger-yaml`
2. `fix/api-errores-y-login`, y después `fix/login-tiempo-constante`, que va encadenada a ella.
3. `fix/editor-updates-parciales`
4. `fix/d-27-orden-y-fecha`. **Choca con `fix/editor-updates-parciales`**; cómo resolverlo está en el traspaso, apartado 2. Antes hay que ejecutar el SQL `sqls/orden_y_fecha_informes.sql`.
5. `fix/leads-listado-editor`: Contactos web, solo lectura.
6. `fix/d-23-informe-por-correo`: va después de `fix/d-7-correos-diseno` (ver apartado 4).
   - En la web, `fix/d-23-aviso-enviado` va después de esta, cuando la API ya esté desplegada.
7. El resto, en cualquier orden:
   - `fix/38-9-noticias-fecha`
   - `fix/st-api-05-cliente-url`
   - `fix/clientes-sin-url`
   - `fix/crear-solucion-id-vacio`
   - `fix/slug-ambito-sin-sector`
   - `fix/editor-jwt-scope`
   - `fix/e5-cors-api-docs`
   - `fix/id-9-prensa`

**Web (`store.normapro.app`)**

1. **`plan-optimizacion-home` primero.** Tiene 21 commits que no están en main y **todas las `fix/*` salen de ella**. Si no se une antes, cada PR arrastrará esos 21 commits.
2. `erratas`, que sale de main.
3. Las `fix/*`, en cualquier orden, con estas excepciones:
   - `fix/descarga-informe-accesible` va después de `fix/46-2-descarga-casilla`.
   - `fix/pie-instituto-accesible` va después de `fix/62-1-pie`.
   - `fix/id-5-redes` (enlaces de LinkedIn, YouTube e Instagram) **choca con `fix/pie-instituto-accesible` en `FooterInstituto.tsx`**: hay que resolverlo a mano, conservando los enlaces nuevos y la accesibilidad.
   - `fix/i2-19-portada-instituto` choca con `fix/id-12-todo-instituto` y `fix/id-3-enlaces-instituto` en `HomeInstituto.tsx` e `InformesGridSection.tsx`.
4. Ramas que no están en la tabla del traspaso (se hicieron en otra sesión): `fix/id-9-prensa-web`, `fix/id-3-enlaces-instituto`, `fix/id-12-todo-instituto`, `fix/doc-47-nueve-packs`, `fix/d-13-textos-cta` y `fix/d-21-contacto-envia`.

**Editor (`editor.store.normapro.app`)**

Las ramas van encadenadas: `erratas` → `fix/editor-no-perder-datos` → `fix/editor-mensajes-y-listados` → `fix/editor-formularios` → `fix/leads-listado-pantalla`. Además están `fix/d-27-orden-editor` y `fix/id-9-prensa-editor`.

**Plataforma (`normapro-lab`)**

1. `fix/api-mailing-sin-ruta-test`: seguridad (ver 1.2).
2. `fix/correos-textos-urgentes`: 5 commits.
   - El asunto del código de verificación ya no lleva el número.
   - El aviso «si no has pedido este código…» está mejorado.
   - El remitente «NORMAPRO» pasa a «NormaPro» en 7 sitios.
   - Son solo textos; no se pudieron pasar tests porque no hay node_modules.

**Despliegue:**
1. SQL de D.27.
2. API.
3. Editor.
4. Web.

---

## 2. Qué se hizo el 3/12 (resumen)

- **Correos de la web:**
  - **Diseño aprobado:** aviso al comercial (nombre en grande, lo que pide, de dónde viene, sus datos y Llamar/Responder abajo), acuse con los pasos y las opiniones de Bosch, Pascual y EMACSA, y acuse de descarga de informe. Los tres se ven bien en móvil.
  - **Programado** en `fix/d-7-correos-diseno`.
  - **Textos cambiados a última hora:** «Lo que opinan nuestros clientes» y «Mientras tanto, descubre nuestras soluciones».
- **Mandrill:**
  - Se creó la clave «Avisos leads web» y se probó en local (2 correos aceptados).
  - El informe de lo que se envía en 30 días (unos 22.900 correos) está en `correos/`. Las conclusiones y el orden para rediseñar están en `correos/README.md`.
- **Correos de la plataforma:**
  - Hay un inventario de los 29 correos y una revisión de sus textos (149 correcciones) en `correos/`.
  - Los más urgentes ya están corregidos en `fix/correos-textos-urgentes`.
- **Diseño de los correos de firma** (los 3 correos y una propuesta de pantalla de firma): está en un lienzo de Claude **de la cuenta anterior**, https://claude.ai/artifact/TZBifYKe8oUbeLzdpJ1EzY. El lienzo de los correos de la web es https://claude.ai/artifact/Tu9gXtLszWeYrJymay3dV3, también de esa cuenta. El usuario cambió de cuenta, así que puede que haya que abrirlos con la otra.
- **Blog y redes:** borradores y notas en `blog-redes/`, hechos en la otra sesión.

---

## 3. Pendiente para seguir (no urgente)

1. **Correos de firma en producción** («Firma pendiente: …», «Documento firmado: …», «Tu código para firmar: 123456»). **No están en ningún repo de este PC**; los manda otro proyecto, seguramente el de N5. Hay que pedir a Antonio el repo, o que lo cambie él siguiendo el diseño del lienzo. Lo más urgente: quitar el código del asunto.
2. **Rediseño de los correos de la plataforma**, por este orden:
   1. avisos de evidencias (unos 6.000 al mes);
   2. acceso y contraseña;
   3. firma;
   4. novedades normativas;
   5. permisos;
   6. lo de Macrosad, que habría que decidir con ellos.

   Para no romper lo que se usa: plantilla nueva al lado de la vieja, un interruptor por correo y pruebas primero en un buzón interno.
3. **Cosas que salieron en Mandrill:**
   - muchas direcciones rechazadas (hay que limpiar usuarios que ya no existen);
   - «Notificación de alta en Portal Web» rebota al 100 %;
   - el remitente `notificacionesy@normapro.es` lleva una «y» de más y no está en el código;
   - la errata «Se asignado la petición» está en la base de datos (`MAIL_TemplatesTEM`, id 2).
4. **Del traspaso siguen abiertas** las decisiones de su apartado 4 (permisoweb, slug, categoría de pack, noticias antiguas…).
5. **Escritura de «NormaPro»:** en la API de la web y en la plantilla de la store quedan «NormaPRO» fuera de los correos. Falta confirmar con el usuario.

---

## 4. Trabajo de la otra sesión (blog, redes e informe por correo)

### Informe por correo (D.23)

**Rama:** `api-store.normapro.app` · `fix/d-23-informe-por-correo` · `3735bb8`. **Sale de `fix/d-7-correos-diseno`, así que el PR va después del de d-7.**

**Qué hace:**
- Cuando alguien descarga un informe, el acuse busca ese informe por el slug de `origen_ruta` (`/informes/{slug}`).
- Si lo encuentra:
  - asunto «NormaPro: aquí tienes tu informe»;
  - título «Hola, {nombre}: aquí lo tienes»;
  - una tarjeta con el botón «Leer el informe», que lleva a la página del informe en la web.
- Si no lo encuentra, sale el acuse de antes, sin prometer nada.

**Estado:**
- `tsc` limpio y 99 de 99 tests en verde.
- Solo toca los ficheros de los correos de leads y no choca con nada más.
- **Hecho el 3/12 por la noche:**
  - **Prueba de envío real:** Mandrill aceptó y envió los dos correos (aviso y acuse con la tarjeta del informe) a cmanager@normapro.es, con un informe público de la web.
    - La base de datos no se podía abrir desde el PC de casa, así que se usó el informe que da la API pública. La búsqueda en la base de datos la cubren los tests.
  - **Ventana de descarga en la web:** rama `store.normapro.app` · `fix/d-23-aviso-enviado` · `d0a4d05`, que sale de `fix/46-3-modal-descarga`.
    - En la ficha del informe dice «Te lo hemos enviado a tu correo» con el email al que va.
    - En las landings dice «Hemos recibido tus datos», sin prometer el envío.
    - `tsc` sin errores nuevos.
  - **Orden:** primero la API (`d-7` y `d-23`) y después esta rama de la web; si no, la ventana diría que se ha enviado algo que aún no se manda.
- **Pendiente de decidir:** en las landings, el texto de la ventana sigue diciendo «recibe en tu email este informe», pero desde ahí no se manda ningún informe. Hay que cambiar ese texto o decidir de qué informe se trata.

### Blog y redes

Está en la carpeta `blog-redes/` de esta rama (`traspaso`). Son solo documentos y no se unen a main:
- los borradores del blog B1–B27 y C1–C6, con sus fichas para el editor;
- el informe de erratas de la web;
- 3 modelos de entrada para el blog;
- notas de YouTube e Instagram.

### Lo que tiene que decidir el usuario

- **Modelo de entrada del blog:** A (foto), B (vídeo) o C (artículo).
- **Iconos repetidos en la ficha de noticia** (`NoticiaDetalle.tsx`): si se arreglan. No está empezado.
- **Las 34 fotos del blog:** si se suben al repo, porque salen personas.
- **Las fotos donde sale su padre**, y los datos marcados [FALTA] en los borradores: revisarlos.
- **PDF de los informes:** si algún día los habrá. Hoy el correo enlaza a la página.
- **Erratas de la web:** 664 textos con citas de ChatGPT que se pueden limpiar de golpe (decidir si con un script o desde el editor, D.24), y 41 arreglos que se hacen desde el editor.
