# Auditoría de los correos de NormaPro (solo lectura)

Fecha: 3-12-2026. No se ha cambiado código, no se ha enviado ningún correo y no se han leído valores de secretos.

## 0. Qué se ha mirado

| Repo | Rama mirada | ¿Manda correos? |
| :--- | :--- | :--- |
| `api-store.normapro.app` | `origin/main` (f9c51b4) | **No.** No hay Mandrill, nodemailer, SMTP ni nada parecido. |
| `api-store.normapro.app` | `origin/fix/d-7-aviso-leads` (3 commits sobre main) | **Sí: 2 correos** (aviso a comercial y acuse al visitante), por Mandrill. |
| `api-store.normapro.app` | resto de ramas remotas | No (búsqueda en todas las ramas `origin/*`: solo aparece en `fix/d-7-aviso-leads`). |
| `store.normapro.app` | `origin/plan-optimizacion-home` (4a6dfcd) | No manda correos. Tiene **4 formularios** que llaman a `POST /v1/store/leads` y varios `mailto:` (solo enlaces, no formularios). No hay rutas `/api` propias. |
| `editor.store.normapro.app` | `origin/main` | No. Ni envíos, ni `mailto:`, ni «NormaPRO». |
| Otras carpetas en `NORMAPRO-WEB` | — | No hay: solo están los tres repos. |

Tampoco existen hoy: recuperar contraseña, confirmación de newsletter (doble opt-in), bienvenida, envío del informe descargable ni baja de suscripción.

Variables de entorno que usa el envío (solo nombres): `MANDRILL_API_KEY`, `LEADS_AVISO_EMAIL`, `LEADS_REMITENTE_EMAIL`. Si falta una, no se manda nada. No se usa `app/config/config.json`.

---

## 1. Correos encontrados

### Correo 1. Aviso a comercial («Nuevo lead en la store»)

- **Cuándo:** cada vez que alguien manda un formulario de contacto o de descarga de informe (cualquier lead con nombre o apellidos). No se manda en la newsletter ni si salta el honeypot.
  - Disparo: `app/controllers/storeController.ts:159` (`createLead(..., !isNewsletterOnly)`) → `app/facades/storeFacade.ts` (`createLead` llama a `LeadAvisoFacade.enviarAvisos`) → `app/facades/leadAvisoFacade.ts:23-34`.
- **A quién:** a cada dirección de `LEADS_AVISO_EMAIL` (`leadAvisoFacade.ts:99`).
- **Remitente:** nombre «NormaPRO Store» (`leadAvisoFacade.ts:5`), dirección `LEADS_REMITENTE_EMAIL`.
- **Responder a:** el email del visitante (`leadAvisoFacade.ts:102`, cabecera `Reply-To` en `app/lib/mandrillClient.ts:28`).
- **Asunto:** `Nuevo lead en la store: {nombre} {apellidos} ({empresa})` (`leadAvisoFacade.ts:66-68`).
- **Cuerpo:** `leadAvisoFacade.ts:74-94`.
- **Formato:** solo texto plano. Sin logo, sin colores, sin firma, sin enlaces (ni siquiera al lead en el editor), sin pie. Para un correo interno, es aceptable.
- **Problemas:**
  - Marca mal escrita: «NormaPRO Store» (l. 5) y «la store de NormaPRO» (l. 75).
  - Mezcla inglés: «store», «lead». Mejor «tienda web» y «solicitud» / «contacto».
  - El asunto y el cuerpo llevan texto que escribe el visitante sin límite de tamaño (nombre, apellidos, empresa, cargo, país, teléfono, nº de empleados: `storeController.ts:92-93` y `145-149` no recortan). Un atacante puede meter líneas falsas («Urgente: pague esta factura…») en un correo interno que parece de confianza. Riesgo bajo-medio.
  - No dice si el lead viene de «Descargar informe» o de «Contacto», salvo leyendo «Interés: … (informe)».
  - No hay enlace al lead en el editor.
- **Prioridad:** media (por la marca y por limitar tamaños).

### Correo 2. Acuse al visitante («Hemos recibido tu solicitud»)

- **Cuándo:** a la vez que el correo 1 (`leadAvisoFacade.ts:30-33`, en paralelo).
- **A quién:** al email que escribió el visitante en el formulario, con su nombre y apellidos como nombre visible (`leadAvisoFacade.ts:122`).
- **Remitente:** nombre «NormaPRO» (`leadAvisoFacade.ts:6`), dirección `LEADS_REMITENTE_EMAIL`. Sin `Reply-To`.
- **Asunto:** «Hemos recibido tu solicitud» (`leadAvisoFacade.ts:123`).
- **Cuerpo** (`leadAvisoFacade.ts:107-117`):
  ```
  Hola {nombre}:

  Gracias por contactar con NormaPRO. Hemos recibido tu solicitud y una persona de nuestro equipo se pondrá en contacto contigo lo antes posible.

  Tu consulta:
  {consulta}

  Un saludo,
  El equipo de NormaPRO
  ```
- **Formato:** solo texto plano. Sin logo, sin colores de marca, sin enlace a la web, sin teléfono, sin pie legal (RGPD), sin versión HTML. No hay nada que «responda» al móvil porque no hay diseño.
- **Problemas:**
  1. **Se puede usar para mandar spam a terceros (grave).** Cualquiera puede llamar a `POST /v1/store/leads` con el email de otra persona y meter en `nombre` (sin límite de tamaño) y en `consulta` (hasta 500 caracteres) un texto con enlaces. NormaPro manda ese texto, firmado con su marca y desde su dominio verificado, a la víctima. Es el abuso típico de los formularios de contacto. Frenos actuales:
     - Honeypot (`storeController.ts:87-90`): solo para bots tontos.
     - Límite de 5 envíos cada 30 min por IP y por email (`app/middlewares/leadRateLimit.ts`), pero la IP se lee del **primer** valor de `X-Forwarded-For` (`leadRateLimit.ts:15-26`), que lo puede inventar el atacante si el proxy no lo limpia. Además el límite vive en memoria de cada proceso (si pm2 levanta varios, se multiplica) y el límite por email no protege, porque el atacante cambia de víctima en cada envío.
     - No hay captcha.
     Consecuencia: quejas de spam, rebotes y que Mandrill/Gmail bajen la reputación de **normapro.es**, que es el único dominio verificado y el que usan los demás correos de la empresa.
  2. **Marca mal escrita:** «NormaPRO» en el remitente (l. 6), en el texto (l. 110) y en la firma (l. 117).
  3. **Promesa rota en «Descargar informe»:** el modal dice «Rellena este formulario y recibe en tu email este informe de manera gratuita» (`store.normapro.app/src/components/landings/DescargaInformeModal.tsx:229`), pero el correo que llega solo dice «una persona de nuestro equipo se pondrá en contacto contigo». El informe no se manda nunca. Además el modal se cierra sin mensaje de confirmación (`DescargaInformeModal.tsx:165`).
  4. **Sin pie legal RGPD.** Falta: responsable (Instituto de Innovación, Ciencia y Empresa, S.L.), finalidad, cómo ejercer derechos (info@institutodeinnovacion.es) y enlace a la política de privacidad. El titular de los datos no es «NormaPro» sino la sociedad, y el correo no lo dice.
  5. **Sin `Reply-To`.** Si el visitante contesta, la respuesta va a `LEADS_REMITENTE_EMAIL`. Si es una dirección tipo «noreply», se pierde. Conviene `Reply-To` al buzón comercial.
  6. **Asunto sin marca.** «Hemos recibido tu solicitud» no dice de quién. Mejor «Hemos recibido tu solicitud | NormaPro».
  7. **Dominio del remitente no está forzado.** El código acepta cualquier `LEADS_REMITENTE_EMAIL`. Si alguien pone una dirección de normapro.app o institutodeinnovacion.es (no verificados en Mandrill: sin DKIM/SPF), los correos irán a spam o serán rechazados. La spec (`docs/leads/specs/leads_aviso_email_spec.md:29`) solo dice «dominio verificado», sin nombrar normapro.es.
  8. **Texto plano + Mandrill:** si la cuenta de Mandrill tiene activado «auto HTML» o el seguimiento de clics, los enlaces que meta el atacante en `consulta` se volverán clicables y reescritos con el dominio de seguimiento. Revisar la configuración de la cuenta (sin tocar código).
  9. **La respuesta al visitante espera a Mandrill.** `storeFacade.createLead` hace `await` de los envíos; si Mandrill tarda, el formulario tarda hasta 10 s (`mandrillClient.ts:4`). Mejor no esperar.
- **Seguridad de cabeceras:** no hay riesgo de inyección de cabeceras SMTP porque se usa la API JSON de Mandrill, y el email se valida con `/^[^\s@]+@[^\s@]+\.[^\s@]+$/` (no deja saltos de línea). No hay inyección de HTML **hoy** porque el correo es texto plano, pero en cuanto se pase a HTML habrá que escapar todos los datos del visitante.
- **Prioridad:** **alta**.

### Envíos que el visitante espera y no existen

| Caso | Dónde | Qué pasa | Prioridad |
| :--- | :--- | :--- | :--- |
| Descarga de informe | `DescargaInformeModal.tsx:137-159`, promesa en l. 229 | Se guarda el lead y llega el acuse genérico; el informe no llega. | **Alta** |
| Newsletter (pie de NormaPro) | `src/components/Footer.tsx:37-60` | Se guarda como lead con nombre «Newsletter» y apellidos «Suscripcion» (sin tilde, `storeController.ts:143-144`). No hay correo de confirmación ni de bienvenida, ni forma de darse de baja. | Media |
| Newsletter (pie del Instituto) | `src/components/FooterInstituto.tsx:37-60` | Igual que arriba; los suscriptores del Instituto se mezclan con los de NormaPro (solo se distinguen por `origen_ruta`). | Media |
| Contacto del Instituto | `src/app/sites/instituto/contacto/page.tsx:46` | Solo un `mailto:info@institutodeinnovacion.es`. No es un formulario; no hay riesgo. | Baja |
| Enlaces `mailto:` legales | `aviso-legal/page.tsx:46`, `politica-de-cookies-ue/page.tsx:101`, `politica-de-privacidad/page.tsx:25` y `:87` | Solo enlaces a `EMPRESA.email`. Correcto. | — |

Cuando se mande newsletter de verdad (desde Mandrill/Mailchimp u otro), la ley (LSSI art. 21 y RGPD) obliga a: enlace de baja en cada envío, identificar al remitente y, muy recomendable, doble opt-in. Hoy la API no tiene forma de dar de baja (no hay endpoint ni campo).

Otro detalle: la newsletter responde 409 «Ya estás suscrito a la newsletter con este email» (`storeController.ts:136`), lo que deja saber si un email está suscrito. Riesgo bajo.

### ¿Necesita el Instituto de Innovación su propia versión?

Sí, en cuanto mande cualquier correo:
- Hoy el Instituto **no dispara** el acuse (su web solo tiene newsletter), así que no llega nada con marca equivocada.
- Pero si mañana se añade un formulario en `/contacto` del Instituto, el acuse diría «Gracias por contactar con NormaPRO», que es incorrecto.
- Propuesta: que el acuse elija la marca según `origen_ruta` o el host (normapro / instituto): logo `institutoLogo.png`, nombre «Instituto de Innovación, Ciencia y Empresa», firma y web `https://www.institutodeinnovacion.es`. El pie legal es el mismo (misma sociedad).
- Remitente: institutodeinnovacion.es **no está verificado** en Mandrill. Hasta verificarlo (DKIM + SPF), mandar desde una dirección de normapro.es con nombre visible «Instituto de Innovación».

---

## 2. Los 5 problemas más graves (en orden)

1. **El acuse se puede usar para mandar spam a cualquiera con la marca y el dominio de NormaPro** (`leadAvisoFacade.ts:106-126`, `storeController.ts:92-96` y `145-149` sin límites de tamaño, `leadRateLimit.ts:15-26` con IP falsificable, sin captcha). Pone en riesgo la reputación de normapro.es en Mandrill. **Alta.**
   Arreglo: no repetir en el acuse texto libre del visitante (quitar «Tu consulta» y usar solo el nombre recortado a ~60 caracteres y sin URL), limitar tamaños en la API, captcha (p. ej. Cloudflare Turnstile), leer la IP con `app.set('trust proxy', …)` en vez de `X-Forwarded-For` a mano.
2. **«Descargar informe» promete mandar el informe por email y no lo manda** (`DescargaInformeModal.tsx:229`). **Alta.**
3. **Acuse sin pie legal RGPD ni identificación de la sociedad responsable.** **Alta.**
4. **Remitente sin control de dominio:** si `LEADS_REMITENTE_EMAIL` no es de normapro.es, todo irá a spam. Añadir una comprobación (o al menos un aviso en el log al arrancar) y fijarlo en la spec. **Alta antes de desplegar.**
5. **Marca mal escrita en los dos correos** («NormaPRO», 5 veces en `leadAvisoFacade.ts`) y correos en texto plano sin logo ni diseño. **Media.**

Otros (media/baja): sin `Reply-To` en el acuse; asunto sin marca; la API espera a Mandrill antes de responder; newsletter sin confirmación ni baja; «Suscripcion» sin tilde; «store» y «lead» en textos en español; datos del visitante sin límite en el asunto del aviso interno.

---

## 3. Apariciones de «NormaPRO» (marca mal escrita)

### 3.1 Dentro de correos (todas en la rama `origin/fix/d-7-aviso-leads` de la API)

| Ruta:línea | Texto |
| :--- | :--- |
| `app/facades/leadAvisoFacade.ts:5` | `'NormaPRO Store'` (nombre del remitente del aviso) |
| `app/facades/leadAvisoFacade.ts:6` | `'NormaPRO'` (nombre del remitente del acuse) |
| `app/facades/leadAvisoFacade.ts:75` | «Ha entrado un nuevo lead desde la store de NormaPRO.» |
| `app/facades/leadAvisoFacade.ts:110` | «Gracias por contactar con NormaPRO. …» |
| `app/facades/leadAvisoFacade.ts:117` | «El equipo de NormaPRO» |
| `docs/leads/specs/leads_aviso_email_spec.md:47` | Remitente `NormaPRO Store` |
| `docs/leads/specs/leads_aviso_email_spec.md:53` | texto del aviso |
| `docs/leads/specs/leads_aviso_email_spec.md:78` | Remitente `NormaPRO` |
| `docs/leads/specs/leads_aviso_email_spec.md:85` | texto del acuse |
| `docs/leads/specs/leads_aviso_email_spec.md:91` | firma del acuse |
| `tests/integration/leadAvisoEmailRoute.test.ts:120` | `toBe('NormaPRO Store')` (habrá que cambiar el test a la vez) |
| `tests/integration/leadAvisoEmailRoute.test.ts:140` | `toBe('NormaPRO')` |

### 3.2 En el resto de los 3 repos (textos visibles y documentación)

API (`origin/main`, también en la rama de leads):

| Ruta:línea | Visible para | Texto |
| :--- | :--- | :--- |
| `app/app.ts:46` | quien abra la raíz de la API | «API Store is working for NormaPRO 🐧🐧🐧🐧 …» |
| `app/app.ts:62` | Swagger (`/api-docs`) | título «API Store NormaPRO» |
| `docs/anti_vibecoding_rules.md:13` | equipo | «ecosistema **NormaPRO**» |
| `docs/architecture_rules.md:1` | equipo | título |
| `docs/architecture_rules.md:13` | equipo | «NormaPRO Store» |
| `docs/architecture_rules.md:14` | equipo | «NormaPRO Store Editor» |
| `docs/architecture_rules.md:16` | equipo | «ecosistema global de NormaPRO» |
| `docs/architecture_rules.md:220` | equipo | «Sesión Global NormaPRO» |
| `docs/best_practices.md:1` | equipo | título |
| `docs/chatbot/specs/chatbot_integration_spec.md:17` | equipo | «NormaPRO dispone de…» |
| `docs/configuracion.md:1` | equipo | título |
| `tests/integration/chatbotRoute.test.ts:89` | nadie (dato de test) | respuesta simulada |

Store (`origin/plan-optimizacion-home`):

| Ruta:línea | Texto |
| :--- | :--- |
| `plantillas/compliancepenal.json:439` | «NormaPRO te permitirá acceder…» |
| `plantillas/compliancepenal.json:535` | «integración de NormaPRO» |
| `plantillas/compliancepenal.json:635` | «NormaPRO te permitirá acceder…» |
| `plantillas/compliancepenal.json:671` | «utilización efectiva de NormaPRO» |

(Esta plantilla no se importa desde `src/`; parece contenido de partida para la base de datos. Si ya se cargó, el texto mal escrito puede estar en la BD y verse en la web: revisar allí también.)

Editor (`origin/main`): **0**.

Extra, «Normapro» (otra forma incorrecta) en texto visible de la store:
- `src/app/sites/normapro/nosotros/page.tsx:29` — `alt="Equipo Normapro"` (lo leen los lectores de pantalla y Google).
- `src/app/sites/normapro/partners/page.tsx:27` — `alt="Equipo Normapro"`.
(Los demás «Normapro» son nombres de funciones o componentes: `HomeNormapro`, `rewriteToNormapro`; no se ven.)

**Total «NormaPRO»: 28** (24 en la API contando la rama de leads —12 ya en main y 12 nuevas—, 4 en la store, 0 en el editor). Visibles para clientes o visitantes: 5 en los correos (`leadAvisoFacade.ts`), 2 en la API (`app.ts`) y posiblemente 4 en la plantilla si está en la BD.

---

## 4. Propuesta de diseño común para los correos (no implementada)

### 4.1 Marca sacada de la web

La store no define colores en `tailwind.config.ts`; se usan valores directos en las clases. Los más repetidos en `src/`:

| Uso en el correo | Color | De dónde sale |
| :--- | :--- | :--- |
| Azul marino principal (cabecera, títulos, botón) | `#010d3d` | el color más usado (496 veces); también lo usa el Instituto |
| Cian de acento (línea bajo la cabecera, enlaces sobre fondo oscuro) | `#00b2e3` | 57 veces |
| Lila de acento (detalle opcional) | `#cca1dd` | 22 veces |
| Fondo exterior | `#f2f2f5` | 19 veces |
| Fondo de cajas suaves | `#f8f8fa` | 12 veces |
| Texto secundario / pie | `#7f859d` (en pie usar `#5f667f` si se quiere más contraste) | 19 veces |
| Bordes | `#ccd1df` | 11 veces |
| Texto normal | `#171717` (`--foreground` en `globals.css`) o `#010d3d` | |

Ojo con el contraste: texto blanco sobre `#00b2e3` da 2,5:1 (no se lee bien). El botón debe ser **fondo `#010d3d` con texto blanco** (≈19:1). El cian solo como detalle.

Tipografía: la web usa **Mulish** (`src/app/sites/normapro/layout.tsx:5`). En correo: `font-family: Mulish, Arial, Helvetica, sans-serif;` (Gmail y Outlook no cargan Mulish casi nunca; caerá en Arial, que se parece). No usar `@font-face` (Outlook lo ignora y a veces rompe).

Logos (URLs absolutas, nunca adjuntos):
- NormaPro: `https://www.normapro.es/logos/NormaPro_Horizontal_Color@2x.png` (es el del menú, `src/components/menu/Navbar.tsx:158`). Mostrar a 160 px de ancho con `width="160"` en el `<img>`.
- Instituto: `https://www.institutodeinnovacion.es/institutoLogo.png`.
- Conviene subir una versión PNG pensada para correo (fondo blanco, 320 px de ancho real) a una ruta fija tipo `/email/logo-normapro.png`, para que un cambio en la web no rompa los correos.

### 4.2 Estructura

```
[fondo #f2f2f5, ancho completo]
  [tabla central 600 px, fondo blanco, borde 1 px #ccd1df]
    1. Texto oculto de vista previa (preheader), 1 línea
    2. Cabecera: fondo blanco, logo a la izquierda (160 px), 24 px de margen
       + franja de 4 px color #00b2e3 debajo
    3. Cuerpo: 32 px de margen lateral (16 px en móvil)
       - Título H1 22 px, negrita, #010d3d
       - Párrafos 16 px, alto de línea 24 px, #171717
       - Caja opcional (fondo #f8f8fa, borde izq. 4 px #00b2e3) para resumen o datos
    4. Botón (opcional): fondo #010d3d, texto blanco 16 px negrita,
       relleno 14 px × 28 px, esquinas 6 px; versión VML para Outlook
    5. Firma: «Un saludo,» + «El equipo de NormaPro» + web y teléfono
    6. Pie legal (fondo #f8f8fa, 12 px, #5f667f):
       - Razón social, CIF, dirección (de src/libs/empresa.ts)
       - Texto RGPD corto + enlace a política de privacidad
       - Solo en comerciales/newsletter: «Darte de baja» (enlace) — obligatorio
       - «Has recibido este correo porque…» (motivo concreto)
```

### 4.3 Plantilla HTML (esqueleto para el programador)

Reglas para que funcione en Outlook (Windows), Gmail (web y app) y Apple Mail:
- Maquetar con `<table role="presentation">`, nada de `div` con `flex`/`grid`.
- Todos los estilos **en línea** (`style="…"`). Solo poner en `<style>` del `<head>` la media query de móvil (Gmail la respeta en la mayoría de casos) y el reset.
- Ancho fijo 600 px con `width="600"` y `style="max-width:600px;width:100%"`. Para Outlook, envolver en `<!--[if mso]><table width="600"><tr><td><![endif]-->`.
- Imágenes con `width`, `alt`, `style="display:block;border:0"`.
- Colores siempre en 6 cifras (`#010d3d`), `bgcolor` además de `background-color`.
- Botón «a prueba de balas»: `<a>` con relleno dentro de una `<td>` con fondo, más bloque `<!--[if mso]><v:roundrect …>` para Outlook.
- `<html lang="es">`, `<meta charset="utf-8">`, `<meta name="viewport" content="width=device-width,initial-scale=1">`, `<meta name="color-scheme" content="light">`.
- Escapar **todo** dato del visitante con una función `escaparHtml` (`& < > " '`) antes de meterlo; en enlaces, validar que empiecen por `https://` del propio dominio.
- Peso total < 100 KB (Gmail corta a partir de ~102 KB).

Esqueleto:

```html
<!DOCTYPE html>
<html lang="es"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light"><title>{{asunto}}</title>
<style>
  @media (max-width:620px){ .contenedor{width:100%!important} .pad{padding-left:16px!important;padding-right:16px!important} .boton a{display:block!important} }
</style></head>
<body style="margin:0;padding:0;background-color:#f2f2f5;">
<div style="display:none;max-height:0;overflow:hidden;">{{preheader}}</div>
<table role="presentation" width="100%" bgcolor="#f2f2f5" cellpadding="0" cellspacing="0" border="0"><tr><td align="center" style="padding:24px 8px;">
  <!--[if mso]><table role="presentation" width="600"><tr><td><![endif]-->
  <table role="presentation" class="contenedor" width="600" cellpadding="0" cellspacing="0" border="0" style="width:600px;max-width:600px;background-color:#ffffff;border:1px solid #ccd1df;">
    <!-- Cabecera -->
    <tr><td class="pad" style="padding:24px 32px;">
      <a href="{{urlWeb}}"><img src="{{urlLogo}}" width="160" alt="{{nombreMarca}}" style="display:block;border:0;width:160px;height:auto;"></a>
    </td></tr>
    <tr><td height="4" bgcolor="#00b2e3" style="font-size:0;line-height:0;">&nbsp;</td></tr>
    <!-- Cuerpo -->
    <tr><td class="pad" style="padding:32px;font-family:Mulish,Arial,Helvetica,sans-serif;color:#171717;font-size:16px;line-height:24px;">
      <h1 style="margin:0 0 16px;font-size:22px;line-height:28px;color:#010d3d;font-weight:700;">{{titulo}}</h1>
      {{parrafosHtmlEscapados}}
      <!-- Botón opcional -->
      <table role="presentation" cellpadding="0" cellspacing="0" border="0" class="boton" style="margin:24px 0;"><tr>
        <td bgcolor="#010d3d" style="border-radius:6px;">
          <!--[if mso]><v:roundrect xmlns:v="urn:schemas-microsoft-com:vml" href="{{urlBoton}}" style="height:48px;v-text-anchor:middle;width:240px;" arcsize="12%" fillcolor="#010d3d" stroke="f"><center style="color:#ffffff;font-family:Arial;font-size:16px;font-weight:bold;">{{textoBoton}}</center></v:roundrect><![endif]-->
          <!--[if !mso]><!--><a href="{{urlBoton}}" style="display:inline-block;padding:14px 28px;font-family:Mulish,Arial,sans-serif;font-size:16px;font-weight:700;color:#ffffff;text-decoration:none;border-radius:6px;">{{textoBoton}}</a><!--<![endif]-->
        </td></tr></table>
      <p style="margin:24px 0 0;">Un saludo,<br><strong style="color:#010d3d;">El equipo de {{nombreMarca}}</strong><br>
        <a href="{{urlWeb}}" style="color:#010d3d;">{{dominioWeb}}</a> · 953 19 05 10</p>
    </td></tr>
    <!-- Pie legal -->
    <tr><td class="pad" bgcolor="#f8f8fa" style="padding:20px 32px;font-family:Mulish,Arial,Helvetica,sans-serif;font-size:12px;line-height:18px;color:#5f667f;">
      {{motivoEnvio}}<br><br>
      Responsable: Instituto de Innovación, Ciencia y Empresa, S.L. (B23726953). Parque Tecnológico de Andalucía, Avda. Juan López Peñalver, 21, 29590 Málaga.
      Tratamos tus datos para atender tu solicitud. Puedes acceder, rectificar o suprimir tus datos escribiendo a
      <a href="mailto:info@institutodeinnovacion.es" style="color:#5f667f;">info@institutodeinnovacion.es</a>.
      Más información en la <a href="{{urlWeb}}/politica-de-privacidad" style="color:#5f667f;">política de privacidad</a>.
      {{#si esComercial}}<br><a href="{{urlBaja}}" style="color:#5f667f;">Darme de baja</a>{{/si}}
    </td></tr>
  </table>
  <!--[if mso]></td></tr></table><![endif]-->
</td></tr></table>
</body></html>
```

(Los datos legales son los públicos de `src/libs/empresa.ts`; lo ideal es que la API los tenga en un único sitio y no copiados.)

### 4.4 Versión texto (siempre, en el mismo envío)

Mandrill acepta `html` y `text` a la vez: mandar los dos. La versión texto sigue el mismo orden:

```
{{nombreMarca}}
------------------------------
{{titulo}}

{{parrafos en texto}}

{{textoBoton}}: {{urlBoton}}

Un saludo,
El equipo de {{nombreMarca}}
{{dominioWeb}} · 953 19 05 10

--
{{motivoEnvio}}
Responsable: Instituto de Innovación, Ciencia y Empresa, S.L. (B23726953). …
Derechos: info@institutodeinnovacion.es · Privacidad: {{urlWeb}}/politica-de-privacidad
[solo comerciales] Darte de baja: {{urlBaja}}
```

### 4.5 Cómo organizarlo en la API (para quien lo programe)

- Un módulo `app/lib/emailLayout.ts` con una función pura `renderEmail({ marca, titulo, parrafos, boton?, motivoEnvio, esComercial, urlBaja? }) → { html, texto }`. Escapa todo dentro; los llamantes nunca construyen HTML.
- Un objeto `MARCAS = { normapro: {...}, instituto: {...} }` con nombre («NormaPro» / «Instituto de Innovación, Ciencia y Empresa»), URL web, URL del logo y remitente visible. Elegir la marca por el sitio de origen del lead.
- Remitente: siempre una dirección de **normapro.es** hasta que se verifiquen los otros dominios; comprobarlo al leer `LEADS_REMITENTE_EMAIL` (si no acaba en `@normapro.es`, no enviar y avisar en el log).
- `MandrillClient.enviar` debe mandar `html` + `text`, `Reply-To` (acuse → buzón comercial; aviso → visitante), y `tags` (`lead-aviso`, `lead-acuse`, `informe`) para ver estadísticas en Mandrill. Desactivar `track_clicks` en los correos transaccionales.
- Asuntos propuestos:
  - Aviso interno: `Nueva solicitud de contacto: {nombre recortado} ({empresa recortada})` / `Nueva descarga de informe: …`.
  - Acuse: `Hemos recibido tu solicitud | NormaPro`.
  - Informe: `Tu informe «{título}» | NormaPro` (con botón «Descargar el informe» a una URL del propio dominio).
- Tests: comprobar que el HTML escapa `<script>` y comillas, que existe la versión texto, que el pie legal sale siempre y el enlace de baja solo en comerciales, y que la marca es «NormaPro» (añadir un test que falle si aparece «NormaPRO»).
- Probar en Litmus/Email on Acid o, al menos, en Outlook de escritorio, Gmail web/móvil y Apple Mail antes de activarlo.
