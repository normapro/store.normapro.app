# Inventario de correos de la plataforma NormaPro

Solo lectura. No se ha cambiado nada, no se ha enviado nada. No se copia ningún secreto (solo nombres de variables).

Raíz del repo: `C:\Users\jmgh0\Documents\SECRET\NORMAPRO-APP\normapro-lab\apps\`

## Resumen rápido

- **Total: 29 correos distintos** (cada uno es una acción distinta que dispara un envío). De ellos, 28 son reales y 1 es solo de prueba.
- 1 de los 29 está **apagado** en el código (desviaciones de KPI: el envío está comentado).
- 1 de los 29 está **roto** (solicitud documental: llama a una ruta que api-mailing no tiene).
- **No se usan plantillas guardadas en Mandrill por nombre.** No existe ningún `send-template`, `template_name` ni `template_content`. Todo se manda con `messages.send` y el HTML ya montado.
- Hay **3 formas de enviar**:
  1. Mandrill directo desde cada app (api-auth, api-enterpriseconfig, api-kpis, normapro-scripts-jobs). Cada una tiene su propia copia de `emailModel.ts`/`emailService.ts`.
  2. A través de `api-mailing` (`/v1/mail/send`, `/sendNoReply`, `/send/sharedDocument`), que también usa Mandrill.
  3. SMTP con nodemailer: api-auth (SMTP de IONOS, para MFA y OTP) y api-ticketsupport (SMTP de 1and1, para respuestas de soporte).
- Hay **13 ficheros HTML** de plantilla en el repo (3 en api-auth, 1 en api-enterpriseconfig, 1 en api-kpis, 8 en normapro-scripts-jobs). El de "bienvenida" está **duplicado** (enterpriseconfig y scripts-jobs).
- Otras plantillas viven **en la base de datos**, no en el repo: tabla `n5.MAIL_TemplatesTEM` (documentos compartidos, solicitud documental y los avisos de soporte).
- Todos los correos van en **español**. No hay ninguna versión en otro idioma.

## Tabla resumen por grupo

| Grupo | Nº de correos | Cómo están hechos |
|---|---|---|
| Cuenta y acceso | 7 | 4 plantillas HTML en repo (con logo), 2 HTML montados en código (sin logo), 1 duplicado de bienvenida |
| Trámites y avisos de evidencias | 6 | 3 plantillas HTML en repo (con logo), 3 de texto libre sin diseño |
| Firma de documentos | 1 | Texto plano sin diseño |
| Documentos compartidos | 2 | HTML guardado en base de datos |
| KPIs | 5 | 5 plantillas HTML en repo (con logo) |
| Soporte (tickets) | 7 | HTML en base de datos + tablas montadas en código; 1 por SMTP con HTML en código |
| Pruebas | 1 | Texto montado en código |
| **Total** | **29** | |

---

## 1. Cuenta y acceso (7)

| # | Nombre corto | Cuándo se envía y a quién | App y ruta:línea | Asunto | Cómo está hecho | Idioma / logo | Marca |
|---|---|---|---|---|---|---|---|
| 1 | Recuperar contraseña | La persona pide resetear su contraseña (también desde portal externo). A su correo de recuperación. | api-auth `src\models\authModel.ts:1171-1203` (clase `src\models\emailModel.ts`) | `[NormaPro] Resetear contraseña` | Plantilla HTML en repo: `api-auth\src\html\base_reset_password.html`. Mandrill con HTML + variables handlebars. | Español. Con logo (`cid:logo`), tarjeta blanca redondeada, botón azul oscuro. Pie legal largo (cita "LOPD 15/1999", ya antigua). | Asunto bien. Remitente `NORMAPRO` (mal). Texto "Notificaciones NormaPro" (bien). |
| 2 | Contraseña restablecida (usuario normal) | Justo después de cambiar la contraseña con el enlace. A la persona usuaria. | api-auth `authModel.ts:1246-1269` | `[NormaPro] Contraseña restablecida` | Plantilla HTML: `api-auth\src\html\base_reset_password_ok.html` | Español. Con logo. Botón "Acceso a NormaPro". | Remitente `NORMAPRO` (mal). `title="Acceso a Normapro"` en línea 466 (mal, solo en el atributo del enlace). |
| 3 | Contraseña restablecida (portal externo) | Igual que el anterior, pero si la persona viene de un portal externo (`externalSlug`). | api-auth `authModel.ts:1248-1255, 1267` | `[NormaPro] Contraseña restablecida` | Plantilla HTML: `api-auth\src\html\base_external_reset_password_ok.html` | Español. Con logo. | Remitente `NORMAPRO` (mal). |
| 4 | Código de verificación (MFA por correo) | La persona activa la verificación en dos pasos por correo. A su correo. | api-auth `src\services\emailService.ts:57-198` (llamado desde `src\models\mfaModel.ts:74` y `:417-419`) | `[NormaPro] Código de Verificación: <código>` (el código va en el asunto) | HTML montado dentro del código + versión texto. SMTP IONOS con nodemailer (variables `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`). Remitente = valor de `SMTP_USER` (por defecto `security-auth@normapro.es`). | Español. **Sin logo**; diseño distinto al resto (azul `#007bff`, emoji 🔐 y ⚠️). Pie "© 2026 NormaPro". | Bien escrito "NormaPro". Estilo no coincide con el resto. |
| 5 | Código de acceso único (OTP) | La persona pide entrar con código por correo. Caduca en 24 h. | api-auth `emailService.ts:203-345` (llamado desde `src\models\authPolicyModel.ts:307-341`) | `[NormaPro] Tu Código de Acceso Único` | HTML montado en código + texto. Mismo SMTP IONOS. | Español. **Sin logo**; mismo diseño azul con emoji 🔑. Código largo de 32 letras/números en grande. | Bien "NormaPro". |
| 6 | Bienvenida (al dar de alta) | Un administrador crea un usuario nuevo y su fecha de activación es hoy o antes. A la persona nueva. | api-enterpriseconfig `src\models\users\usersModel.ts:245-260` | `Te damos la bienvenida a NormaPro <nombre>` | Plantilla HTML: `api-enterpriseconfig\src\html\notify_new_user.html` (Mandrill, HTML + variables) | Español. Con logo, botón "Entrar en NormaPro". | Remitente `NORMAPRO` (mal). Texto bien. |
| 7 | Bienvenida (tarea diaria) | Todos los días a las 09:00, a usuarios activados hoy/ayer que aún no han recibido aviso. | normapro-scripts-jobs `src\tasks\NotifyNewUsersAutomatedTask.ts:47-64` | `Te damos la bienvenida a NormaPro <nombre>` | Plantilla HTML: `normapro-scripts-jobs\src\html\notify_new_user.html` (copia del #6) | Igual que #6. | Remitente `NORMAPRO` (mal). |

Nota: los #6 y #7 son el mismo diseño duplicado en dos apps. Al rediseñar hay que tocar los dos (o unificarlos).

## 2. Trámites y avisos de evidencias (6)

| # | Nombre corto | Cuándo y a quién | App y ruta:línea | Asunto | Cómo está hecho | Idioma / logo | Marca |
|---|---|---|---|---|---|---|---|
| 8 | Cambio de estado de evidencias | Tarea diaria 09:30. A los supervisores de evidencias cuyo estado cambió. | normapro-scripts-jobs `src\tasks\NotifyEvidenceStatusAutomatedTask.ts:164-183` | `Notificación de estado de evidencias` | Plantilla HTML: `src\html\notify_evidence_status.html` (+ lista de evidencias en HTML montado en código, `{{{evidencesHtml}}}`) | Español. Con logo, botón "Ir a NormaPro". | Remitente `NORMAPRO` (mal). Texto bien. |
| 9 | Evidencias en preaviso | Tarea diaria 09:30. A supervisores y delegados de evidencias en estado Preaviso. | normapro-scripts-jobs `src\tasks\NotifyPreavisoEvidencesAutomatedTask.ts:160-179` | `Notificación de evidencias en preaviso` | Plantilla HTML: `src\html\notify_preaviso_evidences.html` | Español. Con logo. | Remitente `NORMAPRO` (mal). |
| 10 | Nodo caducado (a supervisor) | Tarea diaria a medianoche. Cuando un nodo de un trámite caduca, al supervisor del trámite. | normapro-scripts-jobs `src\tasks\ProcedureExpirationAutomatedTask.ts:356-380` | `Nodo caducado en trámite <título>` | Plantilla HTML: `src\html\notify_procedure_node_expiration.html` | Español. Con logo. | Remitente `NORMAPRO` (mal). |
| 11 | Nodo caducado (a asignados) | Mismo momento. A las personas asignadas al nodo. | `ProcedureExpirationAutomatedTask.ts:417-438` | `Nodo caducado en trámite <título>` | Misma plantilla que #10 | Igual | Igual |
| 12 | Mensaje automático de un trámite | Un trámite llega a un nodo "mensaje" (se manda al momento o programado). A usuarios y correos externos. | api-procedures `src\models\automationsModel.ts:932` -> `src\models\proceduresModel.ts:427-488`; los programados salen por normapro-scripts-jobs `src\tasks\SendScheduledMessagesAutomatedTask.ts:47-57` | Lo escribe quien diseña el trámite (texto libre con variables) | Solo texto/HTML libre que llega por `api-mailing /v1/mail/sendNoReply`. **Sin plantilla.** | Español. **Sin logo ni diseño.** | Remitente `NORMAPRO` (mal). |
| 13 | Mensaje de contratación | El supervisor de un paso de contratación envía una notificación a la persona. | api-enterpriseconfig `src\models\hirings\hiringsModel.ts:395-443` y `:963-1003` | Lo escribe el supervisor | Texto libre vía `api-mailing /v1/mail/sendNoReply`. **Sin plantilla.** | Español. Sin logo ni diseño. | Remitente `NORMAPRO` (mal). |

Nota: en entorno `development` los #12 y #13 no se envían (hay un `return`).

## 3. Firma de documentos (1)

| # | Nombre corto | Cuándo y a quién | App y ruta:línea | Asunto | Cómo está hecho | Idioma / logo | Marca |
|---|---|---|---|---|---|---|---|
| 14 | Documento pendiente de firma | Un trámite crea una petición de firma. Solo a firmantes con **correo externo** (los usuarios internos reciben notificación dentro de la app, no correo). | api-procedures `src\lib\applyProcedureSignDocument.ts:464-474` (llamada desde `:421-444`) | `Documento pendiente de firma` | Una sola línea de texto: "Tienes un documento pendiente de firma. Puedes acceder desde este enlace: <url>". Vía `api-mailing /v1/mail/sendNoReply`. | Español. **Sin logo ni diseño**, solo texto y enlace. | Remitente `NORMAPRO` (mal). |

`api-sign` no envía correos propios (revisado: no tiene código de envío).

## 4. Documentos compartidos (2)

| # | Nombre corto | Cuándo y a quién | App y ruta:línea | Asunto | Cómo está hecho | Idioma / logo | Marca |
|---|---|---|---|---|---|---|---|
| 15 | Documento compartido | Alguien comparte un documento por correo (a mano o desde un trámite, `applyProcedureShareDocument.ts:103-111`). A la persona destinataria. | api-documentsmap `src\models\emailModel.ts:15-55` (llamada desde `sharedDocumentsModel.ts:166`) -> api-mailing `src\facades\mailFacade.ts:96-148` | `Notificación de compartición de documento` | **HTML guardado en base de datos** (tabla `n5.MAIL_TemplatesTEM`, buscado por el asunto; se ve en el procedimiento `documentSharing_getSharedDocumentEmailData`). Variables: empresa, centro, bloque, área, módulo, evidencia, enlace. | Español. El diseño no está en el repo, hay que mirar la base de datos. | Remitente `NormaPro` (bien). |
| 16 | Solicitud documental | Alguien pide un documento a una persona externa. | api-documentsmap `emailModel.ts:57-99` (llamada desde `documentRequestsModel.ts:139`) | `Notificación de solicitud documental` | HTML en base de datos (`MAIL_TemplatesTEM`, por el asunto). | Español. | Remitente `NormaPro` (bien). **PROBLEMA:** llama a `/v1/mail/send/documentRequest` pero `api-mailing` no tiene esa ruta (solo `/send/sharedDocument`, `/send`, `/sendNoReply`), así que probablemente falla. |

## 5. KPIs (5)

Todos con la misma estructura visual (logo, saludo "Hola <nombre>", lista de KPIs, botón "Ver KPIs en NormaPro", frase "Si tienes alguna pregunta, no dudes en contactarnos" y pie legal). En KPIs, el HTML se rellena en el código (no por Mandrill) y se manda como HTML final.

| # | Nombre corto | Cuándo y a quién | App y ruta:línea | Asunto | Plantilla | Marca |
|---|---|---|---|---|---|---|
| 17 | KPIs pendientes | Diario 08:30. A responsables con KPIs sin medir en el periodo. (Va también con aviso push.) | normapro-scripts-jobs `src\tasks\NotifyPendingKpisTask.ts:202-230` | `Notificación de KPIs pendientes - N KPI pendiente(s)` | `src\html\notify_pending_kpis.html` | Remitente `NORMAPRO` (mal) |
| 18 | Recordatorios de KPI | Diario 08:00. A responsables y supervisores, según recordatorios configurados. | `NotifyKpiRemindersTask.ts:260-286` | `Recordatorios de KPI - N aviso(s)` | `src\html\notify_kpi_reminders.html` | Remitente `NORMAPRO` (mal) |
| 19 | Desviaciones de objetivo de KPI | Diario 08:15. Cuando el valor se desvía del objetivo. **APAGADO:** la línea `//await emailService.sendEmail();` está comentada (`NotifyKpiObjectiveDeviationsTask.ts:249`); solo se manda el aviso push. | `NotifyKpiObjectiveDeviationsTask.ts:225-249` | `Desviaciones de KPI - N aviso(s)` | `src\html\notify_kpi_objective_deviations.html` | Remitente `NORMAPRO` (mal) |
| 20 | Modificaciones de KPI pendientes de aprobación | Diario 08:45. A supervisores de KPI con peticiones de cambio abiertas. | `NotifyKpiPendingApprovalsTask.ts:200-228` | `Modificaciones de KPI pendientes de aprobación - N modificación(es)` | `src\html\notify_kpi_pending_approvals.html` | Remitente `NORMAPRO` (mal) |
| 21 | Reclamación de cumplimentación de KPI | Un supervisor reclama a un responsable que rellene un KPI. Al responsable. | api-kpis `src\models\kpisModel.ts:4820-4851` (clase `src\models\emailModel.ts`) | `Reclamación de cumplimentación — <KPI>` o `... — N pendientes` | `api-kpis\src\html\notify_kpi_completion_claim.html` | Remitente `NORMAPRO` (mal) |

Idioma: español. Con logo en todos.

## 6. Soporte / tickets (7)

La plantilla visual de los #22 a #27 **vive en la base de datos** (tabla `MAIL_TemplatesTEM` de api-mailing; api-ticketsupport la pide con `GET /v1/mail/template/<id>` y sustituye marcas como `###IDTICKET###`, `###NOMBRE###`, `###SOLICITANTE###`, `###ASUNTO###`, `###FECHA###`, `###DESCRIPCION###`, `###TITULO###`, `###CONTENIDO###`). El asunto, el remitente y el HTML salen de esa tabla; no están en el repo. El id de plantilla depende del tipo de ticket (`id_mail_new`, `id_mail_asigned`, `id_mail_status`, `id_mail_participants`) y, para los informes, de `ticket_config.id_template_mail` (por defecto 6).

| # | Nombre corto | Cuándo y a quién | App y ruta:línea | Asunto | Cómo está hecho | Marca |
|---|---|---|---|---|---|---|
| 22 | Ticket nuevo | Se crea un ticket de un tipo con aviso de "nuevo". Al solicitante y al responsable (o al supervisor si no hay responsable). | api-ticketsupport `src\facades\emailNotificationFacade.ts:19-151` | Viene de la plantilla en BD | HTML en BD + marcas `###...###` | No se puede comprobar (está en BD). Remitente = el de la plantilla. |
| 23 | Ticket asignado | Se asigna/actualiza un ticket (tipo con `send_asigned`). | `emailNotificationFacade.ts:153-258` | Plantilla en BD | Igual | Igual |
| 24 | Ticket cerrado | El ticket pasa a estado 10 (cerrado) en un tipo con `send_status`. | `emailNotificationFacade.ts:260-378` | Plantilla en BD | Igual | Igual |
| 25 | Participante añadido | Se añade a una persona como participante del ticket (`send_participants`). | `emailNotificationFacade.ts:380-~490` | Plantilla en BD | Igual | Igual |
| 26 | Informe semanal de tickets | Tarea programada semanal. Lista tickets que caducan en N días o ya caducados. **Se manda a una dirección personal fija en el código** (`cronFacade.ts:104`, con un `TODO: Sustituir por email del usuario`), no a la persona. | `src\facades\cronFacade.ts:35-119` | Plantilla en BD | Tabla HTML montada en código dentro de la plantilla; título "Notificaciones NormaPro" (bien); enlaces a `https://normapro.app/tickets/...` | Texto bien. |
| 27 | Informe diario de tickets | Tarea programada diaria. Al supervisor con tickets nuevos o en espera de la última semana. | `cronFacade.ts:121-~290` | Plantilla en BD | Igual que #26 | Igual |
| 28 | Respuesta de soporte (hilo por correo) | Un agente responde un ticket que empezó por correo. Se manda todo el hilo a quien escribió. | `src\facades\messageFacade.ts:71-112` -> `src\facades\mailFacade.ts:156-199` | `[Soporte NormaPro] <título del ticket>` | HTML montado en código (tabla de mensajes con una imagen de usuario cargada de otro dominio, `fabricania.pasionenjaen.com`). SMTP de 1and1 con nodemailer, remitente `info@normapro.es`. | Asunto bien. Atención: el usuario y la contraseña del SMTP están escritos **directamente en el código** (`mailFacade.ts:177-185`) y hay otra cuenta antigua comentada justo encima. No se copian aquí; hay que moverlos a variables de entorno y cambiarlos. |

Nota: la tabla de soporte tiene 7 filas (#22 a #28). Idioma: español. El logo y el diseño dependen de la plantilla en BD.

## 7. Pruebas (1)

| # | Nombre corto | Cuándo y a quién | App y ruta:línea | Asunto | Cómo está hecho | Marca |
|---|---|---|---|---|---|---|
| 29 | Envío de prueba | Al llamar a `GET /v1/mail/test` de api-mailing. A una dirección personal fija escrita en el código. No lo ve ningún cliente. | api-mailing `src\facades\mailFacade.ts:11-42` | `Envío de prueba` | Texto "Esto es un mensaje" | Remitente `NORMAPRO` (mal). |

---

## Problemas de marca (la forma correcta es «NormaPro»)

- **Remitente `NORMAPRO` en mayúsculas** (nombre que ve el cliente en la bandeja de entrada) en: `api-auth\src\models\emailModel.ts:34`, `api-enterpriseconfig\src\models\emailModel.ts:34`, `api-kpis\src\models\emailModel.ts:64`, `normapro-scripts-jobs\src\services\emailService.ts:33`, `api-mailing\src\facades\mailFacade.ts:21` y `:84` (este último afecta a **todos** los correos por `sendNoReply`: #12, #13, #14).
- `api-auth\src\html\base_reset_password_ok.html:466`: `title="Acceso a Normapro"` (minúscula en la p).
- No se ha encontrado «NormaPRO» con esa forma exacta en el código de correos.
- Los textos visibles de las plantillas HTML sí dicen «NormaPro» correctamente.
- No se ha podido revisar la marca de las plantillas guardadas en base de datos (#15, #16, #22 a #27).

## Otros hallazgos útiles para el rediseño

1. **Cuatro diseños distintos conviven**: (a) la plantilla "Mailchimp" con logo (auth, enterpriseconfig, scripts-jobs, kpis); (b) el HTML azul con emojis sin logo (MFA y OTP); (c) los HTML de la base de datos (documentos y soporte); (d) texto sin diseño (mensajes de trámite, contratación, firma).
2. **El logo va incrustado** (`cid:logo`, imagen en el propio correo) leyendo un `logo.png` de la carpeta `public` de cada app. Cada app lleva su copia.
3. **Código duplicado**: la clase de envío está copiada 4 veces (auth, enterpriseconfig, kpis, scripts-jobs). Una librería común o pasar todo por api-mailing facilitaría cambiar el diseño en un único sitio.
4. El pie legal de las plantillas cita la «LOPD 15/1999», que ya está derogada; conviene actualizarlo.
5. Variables de Mandrill: la clave se llama `mandrillApiKey` en la config de las apps y `api_key` en `api-mailing\src\config\mandrill.json`. No se ha leído su valor.
6. Los correos desde `api-mailing` se registran en la tabla `MAIL_LogsLOG` (solo los que pasan por `/send`, `/send/sharedDocument`; `sendNoReply` no guarda registro).

---

## Los 10 más importantes para rediseñar primero (los que más ve el cliente)

1. **Recuperar contraseña** (#1): lo ve todo el mundo, es el más delicado y el que más se abre. `api-auth\src\html\base_reset_password.html`.
2. **Código de verificación MFA** (#4): llega en cada alta de seguridad y hoy tiene otro estilo, sin logo y con el código en el asunto. `api-auth\src\services\emailService.ts:57`.
3. **Código de acceso único OTP** (#5): misma situación que el MFA; se cambian juntos. `emailService.ts:203`.
4. **Bienvenida a NormaPro** (#6 y #7): es la primera impresión; está duplicado en dos apps. `notify_new_user.html`.
5. **Contraseña restablecida** (#2 y #3): confirmación de seguridad; tres ficheros casi iguales. `api-auth\src\html\`.
6. **Documento compartido** (#15): lo reciben personas externas a la empresa (imagen de marca hacia fuera). Se rediseña en la base de datos `MAIL_TemplatesTEM`.
7. **Documento pendiente de firma** (#14): hoy es solo una línea de texto sin logo; lo ven firmantes externos. `applyProcedureSignDocument.ts:464`.
8. **Mensajes automáticos de trámites y de contratación** (#12 y #13): hoy sin ningún diseño. Conviene envolver el texto libre en una plantilla común con logo en `api-mailing` (`sendNoReply`, `mailFacade.ts:79`). Eso mejora tres correos a la vez (#12, #13, #14).
9. **Avisos diarios de evidencias** (#8 y #9) y **nodo caducado** (#10 y #11): llegan cada día a supervisores. `notify_evidence_status.html`, `notify_preaviso_evidences.html`, `notify_procedure_node_expiration.html`.
10. **Avisos de KPI** (#17, #18, #20, #21): cinco correos con la misma estructura; un solo rediseño sirve para todos. Decidir antes si el #19 (desviaciones) se vuelve a encender.

Mención aparte (arreglar antes de rediseñar): la **Solicitud documental** (#16) probablemente no se envía porque falta la ruta en api-mailing, el **informe semanal de soporte** (#26) va a una dirección fija, y el **SMTP de soporte** (#28) tiene credenciales dentro del código.
