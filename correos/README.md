# Correos de NormaPro: qué se envía, cuánto y qué arreglar primero

Fecha: 3 de diciembre de 2026.

## Qué hay en esta carpeta

| Fichero | Qué es |
|---|---|
| `mailchimp-actividad-plantillas-claves.md` | Lo que se ve en Mandrill (Mailchimp Transactional): envíos de los últimos 30 días agrupados por asunto, las 4 plantillas y las claves API (sin los valores). Lo sacó una sesión de Claude con Chrome. |
| `capturas-mailchimp/` | Las capturas de Mandrill: la lista de plantillas, una vista previa de cada plantilla y la pantalla de claves con las claves difuminadas. |
| `inventario-correos-plataforma.md` | Los 29 correos que manda la plataforma, según el código de `normapro-lab`: qué servicio manda cada uno y desde dónde. |
| `revision-textos-correos-plataforma.md` | Revisión de los textos de esos 29 correos: faltas, frases que no se entienden y redacción, con «ahora → propuesta» (149 cambios). |
| `auditoria-correos-web.md` | Auditoría de los correos de la web (avisos de contactos). |

Los diseños nuevos están en dos lienzos de Claude:

- Correos de la web (aviso al comercial, acuse y descarga de informe): https://claude.ai/artifact/Tu9gXtLszWeYrJymay3dV3
- Firma de documentos (3 correos y la propuesta de pantalla): https://claude.ai/artifact/TZBifYKe8oUbeLzdpJ1EzY

## Lo más importante en pocas líneas

1. **Casi todo se manda con HTML hecho en el código.** De las 4 plantillas de Mandrill solo se usa una, «notificacion-normativa-v1». Así que rediseñar los correos significa cambiar el código, no Mailchimp.
2. **En 30 días salieron unos 22.900 correos.** Estas son las familias más grandes, de mayor a menor:

| Familia | Envíos (30 días) | Quién lo recibe |
|---|---:|---|
| Avisos de evidencias (pendientes, caducadas, en preaviso, por aprobar, cambios de estado) | ≈ 6.000 | Clientes de NormaPro |
| Permisos del Portal de Profesionales (marca Macrosad) | ≈ 6.500 | Empleados y responsables de Macrosad |
| Permisos del portal NormaPro (vacaciones, asuntos propios, fichajes…) | ≈ 3.500 | Empleados y responsables de los clientes |
| Tickets de soporte de Macrosad | ≈ 2.800 | Macrosad |
| Novedades normativas (plantilla de Mandrill) | 1.506 | Clientes |
| Acceso y contraseña (resetear, restablecida, tu acceso, códigos, altas) | ≈ 1.100 | Todos los usuarios |
| Informes automáticos (Asisa, Torcal…) | ≈ 350 | Clientes concretos |
| Firma de documentos (firma pendiente, firmado, código, recordatorio) | ≈ 300 | Clientes y sus empleados |

## Orden propuesto para rediseñar

Lo ordeno por cuántos clientes lo ven y por lo que daña la imagen si sale mal.

1. **Correos de la web** (contactos y acuse). Ya están hechos, en la rama `fix/d-7-correos-diseno` de api-store. Solo falta publicarlos.
2. **Avisos de evidencias.** Es el correo que más reciben los clientes: unos 6.000 al mes, sumando todas sus variantes.
3. **Acceso y contraseña.** El volumen es menor, pero lo recibe todo el mundo y debe dar confianza. Además, hoy no dice qué hacer si no fuiste tú.
4. **Firma de documentos.** Tiene poco volumen, pero es la primera impresión de muchos clientes. El diseño ya está en el lienzo.
5. **Novedades normativas.** Ya tiene un diseño propio en Mandrill; basta con ajustarlo al manual de marca.
6. **Permisos del portal NormaPro.**
7. **Lo de Macrosad** (Portal de Profesionales y tickets). Lleva la marca de Macrosad, así que hay que decidir con ellos si se toca.

## Problemas que salen de los datos

- **Muchos correos se rechazan.** Mandrill no los manda porque esas direcciones están en su lista de bloqueo, por rebotes anteriores o porque la persona se dio de baja. Esas personas no reciben el aviso. Además, mandar a direcciones malas perjudica la reputación del dominio. Los peores:

| Correo | Rechazados |
|---|---|
| KPIs pendientes | 52 de 88 (59 %) |
| Evidencias en preaviso | 72 de 158 (46 %) |
| Alta en el Portal del Empleado | 45 de 123 (37 %) |
| Evidencias caducadas | 168 de 468 (36 %) |
| Evidencia pendiente de aprobación | 89 de 309 (29 %) |
| Notificación de evidencias | 500 de 5.040 (10 %) |

  Hay que limpiar las direcciones de usuarios que ya no existen.
- **«[normaPRO] Notificación de alta en Portal Web»: rebotan los 35 envíos.** Este correo no le llega a nadie.
- **«Tu código para firmar: {n}» lleva el código en el asunto.** Se ve en el aviso del móvil sin abrir el correo. Está confirmado en producción.
- **Remitente raro: `notificacionesy@normapro.es`, con una «y» de más.** Es el que más envía: 5.040 correos de evidencias. No aparece en el código de `normapro-lab`, así que sale de otro sitio, probablemente de la base de datos o de otro servicio. Hay que buscarlo y corregirlo.
- **La marca está escrita de 5 formas:** [NormaPro], [Normapro], [normaPRO], «NormaPRO Forms» y «NormaPRO Trámites». Debe ser siempre «NormaPro».
- **Erratas a la vista del cliente:**
  - «Se asignado la petición» (falta «ha»).
  - «Plantilla de notificaciones» tiene un remitente con el dominio mal escrito («notifiaciones»). Esta plantilla está vacía y sin usar, así que se puede borrar.

## Seguridad (para Antonio)

- **Hay 6 claves API activas en Mandrill.** Dos no tienen descripción: una es de 2014 y la otra es una clave de pruebas de 2019. Hay que averiguar qué servicio usa cada clave, ponerles nombre y borrar las que no se usen.
- **La clave que usa `api-mailing` está guardada en git** (`apps/api-mailing/src/config/mandrill.json`).
  - Además, la ruta `GET /v1/mail/test` la devolvía en la respuesta, sin pedir sesión. El middleware de sesión de `api-mailing` se crea pero nunca se aplica.
  - Esa ruta está quitada en la rama `fix/api-mailing-sin-ruta-test` de `normapro-lab`.
  - Aun así, **hay que cambiar esa clave por una nueva** y sacarla de git a una variable de entorno.
  - También hay que confirmar si `api-mailing` se puede abrir desde internet. Si se puede, `POST /v1/mail/send` permitiría a cualquiera mandar correos como normapro.es.
- **Las credenciales SMTP están escritas en el código** de `api-ticketsupport` (detalle en `inventario-correos-plataforma.md`). Hay que pasarlas a variables de entorno y cambiarlas.
- **La clave «Avisos leads web»** (creada el 3 dic 2026) es la de los correos de la web. Solo está en el `.env` local, que no se sube a git. Antonio tiene que ponerla en el servidor.
