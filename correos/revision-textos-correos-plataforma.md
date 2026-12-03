# Revisión de textos de los correos de NormaPro

Solo lectura. No se ha cambiado ningún fichero del repo, no se ha enviado nada y no se copia ningún secreto (ni claves, ni contraseñas, ni la dirección personal que aparece en el código).

- Raíz de rutas: `C:\Users\jmgh0\Documents\SECRET\NORMAPRO-APP\normapro-lab\` (abrevio `apps\` y `databases\`).
- Numeración igual que en `inventario-correos-plataforma.md`.
- Tipos: **ortografía** (tildes, mayúsculas, puntuación, concordancia, erratas, marca, anglicismos), **sentido** (falta información, orden raro, botón poco claro, asunto que no dice nada, datos sensibles), **redacción** (se puede decir más claro y natural).
- Tono propuesto: **tuteo** en toda la plataforma (es lo que ya usan la mayoría de los correos). Hoy se mezclan tú y usted (ver «Problemas repetidos»).

### Buena noticia: las plantillas de la base de datos SÍ se pueden revisar

Las plantillas de `MAIL_TemplatesTEM` aparecen en una migración con una copia de los datos:
`databases\n5Database\src\n5-migrations\migrations\sqls\20260630120000-copy-isar-navigation-tables-to-n5-data.sql:18` (todo el `INSERT` está en la línea 18; cito la fila por su `id_template` y la línea interna del HTML como «L…»).

| id | Asunto | Empresa | Remitente | Uso |
|---|---|---|---|---|
| 1 | Nuevo ticket de Incidencias | 52 | (nombre de la empresa cliente) | #22 |
| 2 | Se asignado la petición | 52 | ídem | #23 |
| 4 | Se han añadido participantes | 52 | ídem | #25 |
| 5 | Se ha cambiado el estado del ticket | 52 | ídem | #24 |
| 6 | Notificaciones NormaPro | 1 | NormaPro | #26, #27 (plantilla por defecto) |
| 7 | Notificación de compartición de documento | 1 | NormaPro | #15 |
| 8 | Notificación de solicitud documental | 1 | NormaPro | #16 |
| 9 | Nuevo ticket de incidencias | 167 | NormaProTicketing | #22 |
| 10 | Se ha asignado la petición | 167 | NormaProTicketing | #23 |
| 11 | Se han añadido participantes | 167 | NormaProTicketing | #25 |
| 12 | Se ha cambiado el estado del ticket | 167 | NormaProTicketing | #24 |

Aviso: es una copia de cuando se hizo la migración. Lo que hay hoy en producción puede ser distinto; conviene confirmarlo antes de cambiar nada.

**Cuidado importante:** las plantillas #15 y #16 se buscan **por el texto del asunto** (`WHERE subject = 'Notificación de compartición de documento'`, en `databases\...\n5skell-migrations\migrations\sqls\20260720094445-remove-isar-document-email-templates-up.sql:30` y `:60`), y el código manda ese mismo asunto (`apps\api-documentsmap\src\models\emailModel.ts:22` y `:65`). Si se cambia el asunto en la tabla sin cambiar el procedimiento y el código, el correo deja de encontrar su plantilla.

---

## Pie legal común (aparece en los 13 HTML del repo)

Está en: `api-auth\src\html\base_reset_password.html:505-519`, `base_reset_password_ok.html:506-520`, `base_external_reset_password_ok.html:506-520`, `notify_new_user.html:538-555` (los dos), `notify_evidence_status.html:537-554`, `notify_preaviso_evidences.html:537-554`, `notify_procedure_node_expiration.html:535-552`, las 4 de KPI de scripts-jobs `:256-273` y `api-kpis\src\html\notify_kpi_completion_claim.html:257-274`. Se cuenta una vez, pero hay que cambiarlo en los 13 ficheros.

| Dónde | Ahora | Propuesta | Tipo |
|---|---|---|---|
| línea 1 del pie | «Cláusula de Confidencialidad:» | «Cláusula de confidencialidad:» | ortografía |
| línea 3 | «información CONFIDENCIAL» | «información confidencial» (sin mayúsculas) | ortografía |
| línea 4 | «(LOPD 15/1999 de 13 de Diciembre)» | Ley derogada y «diciembre» va en minúscula. Citar el Reglamento (UE) 2016/679 (RGPD) y la Ley Orgánica 3/2018 (LOPDGDD). Que lo valide quien lleve lo legal. | ortografía |
| línea 13 | «al teléfono al 953 190 510» | «al teléfono 953 190 510» («al» repetido) | ortografía |
| todo el pie | «se ruega lo notifique al remitente … Gracias por su colaboración.» (trato de usted, cuando el cuerpo tutea) | «Si te ha llegado por error, avísanos en info@normapro.es o en el 953 190 510 y bórralo, por favor. Gracias.» (texto legal final: que lo revise asesoría) | redacción |

## Elementos comunes de las plantillas HTML del repo

| Dónde | Ahora | Propuesta | Tipo |
|---|---|---|---|
| `<img src="cid:logo">` en las 13 plantillas (`api-auth\src\html\*.html:417`, `notify_new_user.html:441`, `notify_evidence_status.html:441`, `notify_preaviso_evidences.html:441`, `notify_procedure_node_expiration.html:441`, KPI `:150`) | El logo no tiene texto alternativo. Si el cliente de correo bloquea imágenes, no aparece nada. | Añadir `alt="NormaPro"` | sentido |
| `<title>` en las 13 plantillas (`:9` o `:7`) | `*|MC:SUBJECT|*` (etiqueta de Mailchimp; Mandrill con handlebars no la sustituye, así que el título queda tal cual en la vista web) | `{{subject}}` o un texto fijo, p. ej. «NormaPro» | sentido |
| Remitente: `api-auth\src\models\emailModel.ts:34`, `api-enterpriseconfig\src\models\emailModel.ts:34`, `api-kpis\src\models\emailModel.ts:64`, `normapro-scripts-jobs\src\services\emailService.ts:33`, `api-mailing\src\facades\mailFacade.ts:21` y `:84` | `from_name: 'NORMAPRO'` | `NormaPro` | ortografía |
| Dirección de envío en los mismos ficheros (`:33`, `:32`, `:20`, `:83`) y en `api-documentsmap\src\models\emailModel.ts:24` y `:67` | `not-reply@normapro.es` | Lo habitual es `no-reply@normapro.es` o `noreply@normapro.es`. Solo si se puede verificar la nueva dirección en Mandrill y DNS. | redacción |

---

## 1. Cuenta y acceso

### #1 Recuperar contraseña — `apps\api-auth\src\html\base_reset_password.html` + `src\models\authModel.ts:1201`

| Dónde | Ahora | Propuesta | Tipo |
|---|---|---|---|
| `authModel.ts:1201` (asunto) | «[NormaPro] Resetear contraseña» | «[NormaPro] Restablece tu contraseña» («resetear» es un anglicismo) | ortografía |
| `base_reset_password.html:465` (title del botón) | «Resetear contraseña» | «Restablecer contraseña» | ortografía |
| `:447` (titular) | «Restablecer contraseña» | «Hola, {{userName}}» (el nombre ya se manda en `authModel.ts:1183` y no se usa) y debajo el texto | redacción |
| `:450-451` | «Saludos desde el Centro de Notificaciones NormaPro.» | Quitar. No existe un «centro de notificaciones» para el cliente y retrasa el mensaje. | redacción |
| `:453` | «Has solicitado resetear tu contraseña.» | «Hemos recibido una solicitud para cambiar la contraseña de tu cuenta de NormaPro. Pulsa el botón para crear una nueva.» | redacción |
| después del botón (`:469`) | No dice cuánto dura el enlace. | «El enlace caduca en X horas.» (valor de `passwordResetRequestTokenExpiresIn`) | sentido |
| después del botón | No dice qué hacer si no fue la persona. | «Si no has pedido este cambio, ignora este correo: tu contraseña seguirá siendo la misma.» | sentido |
| después del botón | Si el botón no funciona, no hay alternativa. | «Si el botón no funciona, copia este enlace en tu navegador: {{enlace}}» | sentido |

### #2 Contraseña restablecida — `apps\api-auth\src\html\base_reset_password_ok.html` + `authModel.ts:1267`

| Dónde | Ahora | Propuesta | Tipo |
|---|---|---|---|
| `:447` (titular) | «Contraseña restablecida» | «Tu contraseña se ha cambiado» | redacción |
| `:450-451` | «Saludos desde el Centro de Notificaciones NormaPro.» | Quitar | redacción |
| `:453-454` | «Su contraseña ha sido restablecida correctamente.» (usted y pasiva; el #1 tutea) | «Ya puedes entrar en NormaPro con tu nueva contraseña.» | redacción |
| después del texto | No avisa de qué hacer si no fue la persona (es un aviso de seguridad). | «Si no has sido tú, escríbenos cuanto antes a info@normapro.es.» | sentido |
| `:466` (title) | «Acceso a Normapro» | «Entrar en NormaPro» | ortografía |
| `:468` (botón) | «Acceso a NormaPro» | «Entrar en NormaPro» (verbo de acción, igual que en la bienvenida) | redacción |

### #3 Contraseña restablecida (portal externo) — `apps\api-auth\src\html\base_external_reset_password_ok.html`

| Dónde | Ahora | Propuesta | Tipo |
|---|---|---|---|
| `:450-451` | «Saludos desde el Centro de Notificaciones NormaPro.» | Quitar | redacción |
| `:453-454` | «Su contraseña ha sido restablecida correctamente.» | «Tu contraseña se ha cambiado. Ya puedes entrar en el portal con la nueva.» | redacción |
| después del texto | Falta el aviso de seguridad. | «Si no has sido tú, escríbenos cuanto antes a info@normapro.es.» | sentido |
| `:466` y `:468` (title y botón) | «Acceso a portal externo» | «Ir al portal» (la persona no sabe qué es un «portal externo»; si se puede, poner el nombre del portal) | redacción |

### #4 Código de verificación (MFA) — `apps\api-auth\src\services\emailService.ts:57-198`

| Dónde | Ahora | Propuesta | Tipo |
|---|---|---|---|
| `:187` (asunto) | «[NormaPro] Código de Verificación: 123456» | «[NormaPro] Tu código de verificación». **El código no debe ir en el asunto**: se ve en avisos del móvil y en la pantalla de bloqueo sin abrir el correo. | sentido |
| `:139` (titular) | «🔐 Código de Verificación» | «Código de verificación» (minúscula y sin emoji, como el resto de correos) | ortografía |
| `:70` (title) y `:171` (versión texto) | «Código MFA - NormaPro» / «Código de Verificación MFA - NormaPro» | «Código de verificación - NormaPro» («MFA» es jerga) | redacción |
| `:143` | «Tu código de verificación para autenticación de dos factores en NormaPro es:» | «Este es tu código para entrar en NormaPro:» | redacción |
| `:150` | «Este código expira en 10 minutos.» | «El código caduca en 10 minutos.» (coincide con `mfaModel.ts:64`, bien) | redacción |
| `:154` y `:177` | «⚠️ Si no solicitaste este código, ignora este correo. Tu cuenta está segura.» | «Si no has pedido este código, ignora este correo. Si te llegan códigos que no has pedido, cambia tu contraseña.» («Tu cuenta está segura» es una promesa que no se puede garantizar: alguien tiene la contraseña; en España se usa «no has pedido» mejor que «no solicitaste») | sentido |
| `:158-159` | «Para: correo / Fecha: …» | Quitar «Para:» (ya lo ve en su bandeja). La fecha usa la hora del servidor (`toLocaleString('es-ES')` sin zona horaria): si el servidor está en UTC, sale una hora menos. Poner `timeZone: 'Europe/Madrid'` o quitarla. | sentido |
| `:163` | «© 2026 NormaPro. Todos los derechos reservados.» | El año está fijo en el código: en enero de 2027 ya estará mal. Calcularlo con `new Date().getFullYear()` o quitar el año. | sentido |
| todo el correo | Sin logo, azul `#007bff` y emojis. | Usar la misma plantilla con logo que el resto (diseño, no texto). | sentido |

### #5 Código de acceso único (OTP) — `apps\api-auth\src\services\emailService.ts:203-345`

| Dónde | Ahora | Propuesta | Tipo |
|---|---|---|---|
| `:334` (asunto) | «[NormaPro] Tu Código de Acceso Único» | «[NormaPro] Tu código de acceso» (minúsculas) | ortografía |
| `:286`, `:216`, `:318` | «🔑 Código de Acceso Único» | «Código de acceso de un solo uso» (minúsculas, sin emoji) | ortografía |
| `:290` | «Tu código de acceso único para NormaPro es:» | «Usa este código para entrar en NormaPro. Solo sirve una vez:» | redacción |
| `:297` y `:322` | «Este código expira en 24 horas.» | «El código caduca en 24 horas.» | redacción |
| `:301` y `:324` | «⚠️ Si no solicitaste este código, ignora este correo. Tu cuenta está segura.» | Igual que en #4. | sentido |
| `:293` | Código de 32 letras y números para copiar a mano. | Añadir un botón «Entrar en NormaPro» con el código dentro del enlace, o al menos «Copia y pega el código, no hace falta escribirlo». | sentido |
| `:305-306`, `:310` | «Para:», fecha del servidor y «© 2026» fijo | Igual que en #4. | sentido |

### #6 y #7 Bienvenida — `apps\api-enterpriseconfig\src\html\notify_new_user.html` y `apps\normapro-scripts-jobs\src\html\notify_new_user.html` (idénticos; cambiar los dos)

| Dónde | Ahora | Propuesta | Tipo |
|---|---|---|---|
| `api-enterpriseconfig\src\models\users\usersModel.ts:258` y `normapro-scripts-jobs\src\tasks\NotifyNewUsersAutomatedTask.ts:48` (asunto) | «Te damos la bienvenida a NormaPro Juan» (falta la coma del vocativo) | «Juan, te damos la bienvenida a NormaPro» (y si no hay nombre: «Te damos la bienvenida a NormaPro») | ortografía |
| `notify_new_user.html:471` | «Hola {{userName}}» | «Hola, {{userName}}:» (coma del vocativo) | ortografía |
| `:474-475` | «Ya eres parte de NormaPro y puedes empezar a descubrir todas sus ventajas» (sin punto final; frase de anuncio) | «Ya tienes tu cuenta en NormaPro. Entra con este correo ({{email}}) para empezar.» | redacción |
| después de `:475` | No dice con qué usuario entrar ni cómo conseguir la contraseña. | Añadir: «Si es la primera vez, pulsa “¿Has olvidado tu contraseña?” en la pantalla de acceso para crear la tuya.» (o el paso real que siga la empresa) | sentido |
| `:486` (title) / `:488` (botón) | title «Ir a NormaPro», botón «Entrar en NormaPro» | Igualar los dos: «Entrar en NormaPro» | redacción |
| `:493-496` | «Visita el centro de ayuda si quieres más información o ponte en contacto con nosotros.» (no hay enlace al centro de ayuda ni dirección de contacto) | «¿Tienes dudas? Escríbenos a info@normapro.es.» (y enlace al centro de ayuda si existe) | sentido |

---

## 2. Trámites y avisos de evidencias

### #8 Cambio de estado de evidencias — `apps\normapro-scripts-jobs\src\html\notify_evidence_status.html` + `src\tasks\NotifyEvidenceStatusAutomatedTask.ts`

| Dónde | Ahora | Propuesta | Tipo |
|---|---|---|---|
| `NotifyEvidenceStatusAutomatedTask.ts:164` (asunto) | «Notificación de estado de evidencias» | «Hay cambios de estado en tus evidencias» | sentido |
| `notify_evidence_status.html:472` | «Cambio de estado en varias evidencias» (sale igual aunque solo haya una) | «Cambios de estado en tus evidencias» | sentido |
| `:476-479` | «Hola {{supervisorFullName}}, durante los últimos días hubo cambios de estado en evidencias dentro de la plataforma NormaPro.» | «Hola, {{supervisorFullName}}: estas evidencias han cambiado de estado desde el último aviso. Revísalas por si tienes que hacer algo.» («hubo» → «ha habido» en España; «los últimos días» es impreciso) | redacción |
| `:492` y `:496` | El botón «Ir a NormaPro» va **antes** de la lista. | Poner la lista primero y el botón al final, con texto «Ver evidencias en NormaPro». | sentido |
| `NotifyEvidenceStatusAutomatedTask.ts:68` (tarjeta) | Sale el nombre del supervisor sin etiqueta. | «Supervisor/a: {{nombre}}» | sentido |
| `:72` (tarjeta) | «Delegado: No definido» | «Persona delegada: sin asignar» (lenguaje neutro y minúscula tras los dos puntos) | redacción |

### #9 Evidencias en preaviso — `notify_preaviso_evidences.html` + `NotifyPreavisoEvidencesAutomatedTask.ts`

| Dónde | Ahora | Propuesta | Tipo |
|---|---|---|---|
| `NotifyPreavisoEvidencesAutomatedTask.ts:160` (asunto) | «Notificación de evidencias en preaviso» | «Tienes evidencias en preaviso» | redacción |
| `notify_preaviso_evidences.html:476-479` | «Hola {{supervisorFullName}}, las siguientes evidencias se encuentran actualmente en estado de Preaviso en la plataforma NormaPro.» | «Hola, {{supervisorFullName}}: estas evidencias están en preaviso, es decir, [explicar qué significa: p. ej., van a caducar pronto]. Revísalas antes de [plazo].» No dice qué significa ni qué hay que hacer. | sentido |
| `:476-479` | «estado de Preaviso» | «estado de preaviso» o «en preaviso» (nombre común, minúscula) | ortografía |
| `:492` / `:496` | Botón antes de la lista | Lista primero, botón «Ver evidencias en NormaPro» al final | sentido |
| `NotifyPreavisoEvidencesAutomatedTask.ts:66` y `:70` | Igual que #8 (nombre sin etiqueta, «Delegado: No definido») | Igual que #8 | redacción |

### #10 y #11 Nodo caducado — `notify_procedure_node_expiration.html` + `ProcedureExpirationAutomatedTask.ts`

| Dónde | Ahora | Propuesta | Tipo |
|---|---|---|---|
| `ProcedureExpirationAutomatedTask.ts:357` y `:418` (asunto) | «Nodo caducado en trámite {{título}}» | «Ha caducado un paso del trámite «{{título}}»» («nodo» es jerga interna; si en la app se llama «paso» o «tarea», usar esa palabra) | redacción |
| `notify_procedure_node_expiration.html:472-473` | «Nodo caducado en trámite {{executionTitle}}» | «Ha caducado un paso del trámite «{{executionTitle}}»» | redacción |
| `ProcedureExpirationAutomatedTask.ts:367` | «El nodo X ha caducado, has recibido este email porque eres el supervisor del trámite.» (coma que une dos frases; «email») | «El paso «X» ha caducado sin completarse. Te avisamos porque supervisas este trámite.» | ortografía |
| `ProcedureExpirationAutomatedTask.ts:428` | «El nodo X ha caducado, has recibido este email porque estás asignado a este nodo.» | «El paso «X» ha caducado sin completarse. Te avisamos porque tenías asignado este paso.» | ortografía |
| tras el mensaje | No dice qué hacer ahora. | Añadir: «Entra en el trámite para ver qué ha pasado y decidir cómo seguir.» | sentido |
| `:487-490` (botón) | «Ir a NormaPro» lleva a la portada. | «Ver el trámite», con enlace directo al trámite | sentido |
| `:494` | `{{{evidencesHtml}}}` no se rellena nunca en este correo. | Quitarlo de la plantilla (o rellenarlo). | sentido |

### #12 Mensaje automático de un trámite — `apps\api-procedures\src\models\proceduresModel.ts:456-460` (texto libre)

| Dónde | Ahora | Propuesta | Tipo |
|---|---|---|---|
| `proceduresModel.ts:458` | `subject: payload.subject \|\| ''`: puede salir **sin asunto**. | Si viene vacío, poner uno por defecto: «Mensaje sobre el trámite «{{título}}»», o hacerlo obligatorio como en #13. | sentido |
| `api-mailing\src\facades\mailFacade.ts:82-93` | El texto llega sin logo, sin saludo de la empresa y sin pie. La persona (a veces externa) no sabe quién le escribe ni a quién responder (sale de una dirección que no admite respuestas). | Envolver el texto en la plantilla común con logo y un pie: «Este mensaje te lo envía {{empresa}} a través de NormaPro. No respondas a este correo; si tienes dudas, contacta con {{empresa}}.» | sentido |

### #13 Mensaje de contratación — `apps\api-enterpriseconfig\src\models\hirings\hiringsModel.ts:992-996` (texto libre)

| Dónde | Ahora | Propuesta | Tipo |
|---|---|---|---|
| `hiringsModel.ts:992-996` (vía `sendNoReply`) | Igual que #12: sin diseño, sin decir quién escribe ni cómo responder. | La misma plantilla común que #12. | sentido |

### #14 Documento pendiente de firma — `apps\api-procedures\src\lib\applyProcedureSignDocument.ts:469-473`

| Dónde | Ahora | Propuesta | Tipo |
|---|---|---|---|
| `:470` (asunto) | «Documento pendiente de firma» | «{{empresa}} te ha enviado un documento para firmar» (la persona es externa: hay que decir quién lo pide) | sentido |
| `:471` (cuerpo) | «Tienes un documento pendiente de firma. Puedes acceder desde este enlace: https://…» | «Hola: {{empresa}} te ha enviado el documento «{{nombre del documento}}» para que lo firmes. Pulsa el botón para leerlo y firmarlo.» + botón «Revisar y firmar» + plazo si lo hay + «Si no esperabas este documento, contacta con {{empresa}}.» | sentido |
| `:471` | Enlace largo pegado en el texto, sin logo ni diseño. | Botón dentro de la plantilla común; el enlace en texto solo como alternativa. | sentido |

---

## 3. Documentos compartidos (plantillas en la base de datos)

### #15 Documento compartido — `data.sql:18`, fila `id_template = 7`

| Dónde | Ahora | Propuesta | Tipo |
|---|---|---|---|
| fila 7, asunto (también `api-documentsmap\src\models\emailModel.ts:22`) | «Notificación de compartición de documento» | «{{companyName}} ha compartido un documento contigo». **Ojo:** el asunto se usa para buscar la plantilla; cambiarlo a la vez en la tabla, en el procedimiento `documentSharing_getSharedDocumentEmailData` y en el código. | sentido |
| fila 7, `<title>` L17 | «Nuevo mensaje» | «Documento compartido» | sentido |
| fila 7, L173-174 | «Notificación / Compartición de documento» | «Documento compartido» | redacción |
| fila 7, L196 | «Le ha sido compartido un documento. Presione el botón para abrirlo.» (pasiva calcada del inglés, trato de usted, «presione» suena latinoamericano) | «{{companyName}} ha compartido contigo este documento. Pulsa el botón para verlo.» | redacción |
| fila 7, L203 (botón) | «Acceder a documento» (falta el artículo) | «Ver documento» | ortografía |
| fila 7, tras el botón | El enlace (`sasUrl`) caduca, pero no se dice. | «El enlace estará disponible hasta el {{fecha}}.» | sentido |
| fila 7, L207-208 | «"Cumplir puede parecer caro, pero más caro es no cumplir... y quedarse atrás es carísimo."» (eslogan comercial en un correo de servicio; comillas inglesas y tres puntos sueltos) | Quitarlo. Si se quiere mantener: «Cumplir puede parecer caro, pero no cumplir lo es mucho más.» con comillas «» | redacción |
| fila 7, L212-224 (pie) | Derechos «de acceso, rectificación, cancelación y oposición» (los antiguos derechos ARCO). | Con el RGPD: «acceso, rectificación, supresión, oposición, limitación del tratamiento y portabilidad». Que lo valide quien lleve lo legal. | ortografía |
| fila 7, L220-224 | «si usted no desea recibir más información sobre nuestros servicios, puede darse de baja…» | No pega en un aviso de documento compartido (no es publicidad). Quitar esa frase. | sentido |
| fila 7, L214-215 | El pie habla de «Instituto de Innovación, Ciencia y Empresa, S.L.» y de su correo, pero el correo va firmado por NormaPro. | Confirmar qué entidad debe aparecer y unificarla con el pie de las otras plantillas. | sentido |

### #16 Solicitud documental — fila `id_template = 8` (hoy probablemente no llega a enviarse: falta la ruta en api-mailing)

| Dónde | Ahora | Propuesta | Tipo |
|---|---|---|---|
| fila 8, asunto (también `api-documentsmap\src\models\emailModel.ts:65`) | «Notificación de solicitud documental» | «{{username}} te pide un documento». Mismo cuidado que en #15: el asunto es la clave de búsqueda. | sentido |
| fila 8, L192-193 | «{{username}} le ha solicitado documentación. Presione el botón para enviarsela.» | Falta tilde: «enviársela». Propuesta: «{{username}}, de {{companyName}}, te pide un documento. Pulsa el botón para enviarlo.» | ortografía |
| fila 8, tras el texto | No dice qué documento se pide ni el plazo. | «Documento: {{evidenceTitle}}. Envíalo antes del {{fecha}}.» | sentido |
| fila 8, L197 (botón) | «Enviar documentación» | «Enviar documento» (vale como está; cambiar solo si se unifica) | redacción |
| fila 8, L169-170, L201-218 | Mismo encabezado, eslogan y pie que #15 | Mismos cambios que #15 | redacción |

---

## 4. KPIs

Textos comunes a los 5 (cada uno en su fichero, mismas líneas aprox.):

| Dónde | Ahora | Propuesta | Tipo |
|---|---|---|---|
| `notify_pending_kpis.html:180`, `notify_kpi_reminders.html:180`, `notify_kpi_objective_deviations.html:180`, `notify_kpi_pending_approvals.html:180`, `api-kpis\...\notify_kpi_completion_claim.html:180` | «Hola {{userFullName}}» | «Hola, {{userFullName}}:» | ortografía |
| Tareas `NotifyPendingKpisTask.ts:208`, `NotifyKpiRemindersTask.ts:267`, `NotifyKpiObjectiveDeviationsTask.ts:230`, `NotifyKpiPendingApprovalsTask.ts:207`, `api-kpis\src\models\kpisModel.ts:4842` | Si no hay nombre sale «Hola Usuario». | Si no hay nombre, solo «Hola:». | redacción |
| `:222-223` / `:223-224` en los 5 | «Si tienes alguna pregunta, no dudes en contactarnos.» (no dice dónde) | «¿Tienes dudas? Escríbenos a info@normapro.es.» | sentido |
| Los 5, palabra «KPIs» | «KPIs» | La RAE recomienda que las siglas no lleven «s»: «los KPI». Opcional, pero conviene decidirlo y aplicarlo igual en todos. | ortografía |

### #17 KPIs pendientes — `notify_pending_kpis.html` + `NotifyPendingKpisTask.ts`

| Dónde | Ahora | Propuesta | Tipo |
|---|---|---|---|
| `NotifyPendingKpisTask.ts:203` (asunto) | «Notificación de KPIs pendientes - 1 KPI pendiente» (repite «pendiente») | «Tienes 1 KPI pendiente de medir» / «Tienes 3 KPI pendientes de medir» | redacción |
| `notify_pending_kpis.html:183-184` | «Tienes {{kpisCount}} KPI(s) pendiente(s) que requieren tu atención.» (los «(s)» y, con 1, «KPI … que requieren» no concuerda) | Montar el texto en el código según el número: «Tienes 1 KPI pendiente.» / «Tienes 3 KPI pendientes.» | ortografía |
| `:194-196` | «Por favor, captura las mediciones correspondientes para los siguientes KPIs:» («capturar» es un calco; en España se dice «introducir» o «registrar») | «Introduce el dato de este periodo en estos KPI:» | redacción |
| `NotifyPendingKpisTask.ts:49` (tarjeta) | «Necesitas capturar una medición para este KPI.» | «Falta el dato del periodo {{periodo}}.» (y fecha límite si existe) | redacción |

### #18 Recordatorios de KPI — `notify_kpi_reminders.html` + `NotifyKpiRemindersTask.ts`

| Dónde | Ahora | Propuesta | Tipo |
|---|---|---|---|
| `NotifyKpiRemindersTask.ts:261` (asunto) | «Recordatorios de KPI - 2 avisos» | «Recordatorios de KPI: 2 avisos» (dos puntos en vez de guion) | ortografía |
| `notify_kpi_reminders.html:183-184` | «Tienes {{kpisCount}} recordatorio(s) de KPI que requieren tu atención.» | Según el número: «Tienes 1 recordatorio de KPI.» / «Tienes 2 recordatorios de KPI.» | ortografía |
| `:194-195` | «Estos son los avisos programados para hoy:» | Vale. | — |
| `NotifyKpiRemindersTask.ts:54` | «Aviso previo a la toma de datos» | «Se acerca la fecha para introducir el dato» | redacción |
| `:55` | «Fecha de toma de datos» | «Hoy toca introducir el dato» | redacción |
| `:56` | «Datos no introducidos» | «Falta introducir el dato» | redacción |

### #19 Desviaciones de KPI (apagado) — `notify_kpi_objective_deviations.html` + `NotifyKpiObjectiveDeviationsTask.ts`

| Dónde | Ahora | Propuesta | Tipo |
|---|---|---|---|
| `NotifyKpiObjectiveDeviationsTask.ts:226` (asunto) | «Desviaciones de KPI - 2 avisos» | «2 KPI se desvían de su objetivo» | redacción |
| `notify_kpi_objective_deviations.html:183-184` | «Tienes {{kpisCount}} KPI(s) con desviación respecto al objetivo.» | Según el número: «Tienes 1 KPI fuera de objetivo.» / «Tienes 3 KPI fuera de objetivo.» | ortografía |
| `NotifyKpiObjectiveDeviationsTask.ts:56` y `:62` | «Desviación: +5.0%» (`toFixed` pone punto decimal) | «Desviación: +5,0 %» (coma decimal y espacio antes de %, norma en español). Lo mismo para «Valor» y «Objetivo» si llevan decimales. | ortografía |
| `notify_kpi_objective_deviations.html` (tras la lista) | No dice qué hacer. | «Revisa estos KPI y, si hace falta, añade un comentario o una acción correctora.» (ajustar a lo que permita la app) | sentido |

### #20 Modificaciones de KPI pendientes de aprobación — `notify_kpi_pending_approvals.html` + `NotifyKpiPendingApprovalsTask.ts`

| Dónde | Ahora | Propuesta | Tipo |
|---|---|---|---|
| `NotifyKpiPendingApprovalsTask.ts:201` (asunto) | «Modificaciones de KPI pendientes de aprobación - 2 modificaciones» (repite la palabra) | «Tienes 2 cambios de KPI por aprobar» | redacción |
| `notify_kpi_pending_approvals.html:183-184` | «Tienes {{itemsCount}} modificación(es) de KPI pendiente(s) de aprobación.» | Según el número: «Tienes 1 cambio de KPI por aprobar.» / «Tienes 2 cambios…» | ortografía |
| `:194-195` | «Por favor, revisa y aprueba o rechaza las siguientes solicitudes de cambio:» | «Revisa estos cambios y apruébalos o recházalos:» | redacción |
| `NotifyKpiPendingApprovalsTask.ts:80` | «Período:» (en #21 y otros sitios se usa igual, pero en el código conviven «periodo» y «período») | Elegir una forma y usarla siempre («periodo» es la más usada hoy) | ortografía |
| `NotifyKpiPendingApprovalsTask.ts:74-85` (tarjeta) | No dice quién pide el cambio. | Añadir «Lo pide: {{nombre}}» | sentido |

### #21 Reclamación de cumplimentación — `api-kpis\src\html\notify_kpi_completion_claim.html` + `src\models\kpisModel.ts:4835-4847`

| Dónde | Ahora | Propuesta | Tipo |
|---|---|---|---|
| `kpisModel.ts:4837-4838` (asunto) | «Reclamación de cumplimentación — Ventas» / «Reclamación de cumplimentación — 3 pendientes» («reclamación» suena a queja; «cumplimentación» es pesado; la raya larga no hace falta) | «Tu supervisor te pide completar el KPI «Ventas»» / «Tu supervisor te pide completar 3 datos de KPI» | redacción |
| `notify_kpi_completion_claim.html:183-184` | «Tienes {{itemsCount}} reclamación(es) de cumplimentación de KPI.» | Quitar esta frase (repite el asunto y lleva «(es)»). | ortografía |
| `:194-196` | «Tu supervisor te solicita que cumplimentes los siguientes datos pendientes:» | «{{nombre del supervisor}} te pide que completes estos datos:» (decir quién lo pide; el nombre está disponible en `kpisModel.ts`) | sentido |
| `kpisModel.ts:4828` | «Período: {{period}}» (sale la clave interna del periodo, p. ej. «2026-11») | Mostrar el periodo legible: «noviembre de 2026», «3.er trimestre de 2026» | sentido |

---

## 5. Soporte (tickets)

Textos comunes a las plantillas de tickets 1, 2, 4, 5, 9, 10, 11 y 12:

| Dónde | Ahora | Propuesta | Tipo |
|---|---|---|---|
| `<title>` L9 en todas | «Nuevo mensaje» | El asunto del correo | sentido |
| imagen con `alt=""` (filas 1, 2, 4, 5, 6) | Texto alternativo vacío | Si es el logo: `alt="NormaPro"` | sentido |
| filas 1-5 y 9-12 | Se mezclan «petición», «ticket» e «incidencia» para lo mismo. | Elegir una palabra (p. ej. «solicitud» o «ticket») y usarla en asunto y cuerpo. | redacción |
| «Asunto» y «Descripción de la incidencia» van sin dos puntos; «Solicitante:», «Fecha:» con dos puntos | Formato desigual | Todas las etiquetas igual (con o sin dos puntos) | ortografía |
| «Descripción de la incidencia» | El ticket puede no ser una incidencia (puede ser una consulta). | «Descripción» | redacción |
| «Fecha:» | No se sabe de qué es la fecha (es la hora del envío). | «Fecha de apertura:» o «Fecha del cambio:» | sentido |
| filas 1, 2, 5, 9, 10, 12 | No hay botón para ir al ticket (solo el aviso de participante lo añade en `emailNotificationFacade.ts:454`). | Añadir el botón «Ver ticket» en todos. | sentido |
| remitente filas 9-12 | «NormaProTicketing» | «Soporte NormaPro» | ortografía |
| filas 1, 2, 4, 5 (empresa 52) | Remitente y dirección de una empresa cliente, no de NormaPro. | Confirmar que es lo que quiere ese cliente. | sentido |

### #22 Ticket nuevo — filas 1 y 9 + `apps\api-ticketsupport\src\facades\emailNotificationFacade.ts:19-151`

| Dónde | Ahora | Propuesta | Tipo |
|---|---|---|---|
| fila 1, asunto | «Nuevo ticket de Incidencias» (mayúscula) | «Nuevo ticket #{{id}}: {{asunto}}» | ortografía |
| fila 9, asunto | «Nuevo ticket de incidencias» (no dice cuál) | «Nuevo ticket #{{id}}: {{asunto}}» (hoy el asunto sale fijo de la tabla; habría que sustituir marcas también en el asunto) | sentido |
| filas 1/9, L135/L132 | «Se ha abierto una nueva petición #N» (el mismo texto le llega al solicitante y al responsable) | Al solicitante: «Hemos recibido tu solicitud #N. Te avisaremos cuando haya novedades.» Al responsable: «Tienes una nueva solicitud #N.» | sentido |

### #23 Ticket asignado — filas 2 y 10

| Dónde | Ahora | Propuesta | Tipo |
|---|---|---|---|
| fila 2, asunto | «Se asignado la petición» (falta «ha») | «Se te ha asignado el ticket #{{id}}» | ortografía |
| fila 10, asunto | «Se ha asignado la petición» (no dice cuál ni a quién) | «Ticket #{{id}} asignado a {{responsable}}» | sentido |
| filas 2/10, L135/L132 | «Se ha asignado la petición #N» | «La solicitud #N ya tiene responsable: {{responsable}}.» | redacción |

### #24 Ticket cerrado — filas 5 y 12

| Dónde | Ahora | Propuesta | Tipo |
|---|---|---|---|
| filas 5/12, asunto | «Se ha cambiado el estado del ticket» (el cuerpo dice «Se ha cerrado el ticket»: no coinciden) | «Ticket #{{id}} cerrado» | sentido |
| filas 5/12, L135/L132 | «Se ha cerrado el ticket #N» | «Hemos cerrado la solicitud #N. Si el problema sigue, responde desde la aplicación para reabrirla.» (ajustar a cómo se reabre en la app) | sentido |

### #25 Participante añadido — filas 4 y 11 + `emailNotificationFacade.ts:454-468`

| Dónde | Ahora | Propuesta | Tipo |
|---|---|---|---|
| filas 4/11, asunto | «Se han añadido participantes» | «Te han añadido al ticket #{{id}}» | sentido |
| filas 4/11, L135/L132 | «Se han añadido participantes a la petición #N» (le llega a la persona añadida; no se lo dice directamente) | «Te han añadido como participante en la solicitud #N.» | redacción |
| `emailNotificationFacade.ts:454` (botón) | «VER TICKET» (todo en mayúsculas) | «Ver ticket» | ortografía |
| `emailNotificationFacade.ts:456` | «Sin descripción» | Vale. | — |

### #26 Informe semanal de tickets — fila 6 + `apps\api-ticketsupport\src\facades\cronFacade.ts:35-119`

| Dónde | Ahora | Propuesta | Tipo |
|---|---|---|---|
| fila 6, asunto | «Notificaciones NormaPro» (no dice nada) | «Tus tickets que caducan pronto» | sentido |
| `cronFacade.ts:97` (titular) | «Notificaciones NormaPro» | «Tickets que caducan pronto o ya han caducado» | sentido |
| `cronFacade.ts:73` | «Estos son los tickets que tienes pendientes de resolver y que caducarán en los próximos N días o ya han caducado:» | «Hola: estos tickets están sin resolver y caducan en los próximos N días o ya han caducado:» (más corto; vale también como está) | redacción |
| `cronFacade.ts:77-79` (cabeceras) | «Ticket / Asunto / Fecha límite» | «Nº / Asunto / Fecha límite» | redacción |
| `cronFacade.ts:104` | Se envía a una dirección personal fija (TODO pendiente), no a la persona. | Usar el correo de la persona (es un fallo, no de texto). | sentido |

### #27 Informe diario de tickets — fila 6 + `cronFacade.ts:121-290`

| Dónde | Ahora | Propuesta | Tipo |
|---|---|---|---|
| fila 6, asunto y `cronFacade.ts:270` | «Notificaciones NormaPro» | «Resumen diario de tus tickets» | sentido |
| `cronFacade.ts:154` | «Tickets de los que eres supervisor y están en estado Nuevo:» (sin saludo ni introducción) | «Hola: este es el resumen de los tickets que supervisas.» y luego «Nuevos:» | redacción |
| `cronFacade.ts:195` | «Tickets de los que eres supervisor y están en estado En espera:» | «En espera:» | redacción |
| `cronFacade.ts:236` | «Tickets de los que eres supervisor y están en estado En curso:» | «En curso:» | redacción |
| `cronFacade.ts:154-263` | Solo cuenta los tickets creados en los últimos 7 días, pero no lo dice. | «(tickets abiertos en los últimos 7 días)» | sentido |

### #28 Respuesta de soporte por correo — `apps\api-ticketsupport\src\facades\messageFacade.ts:81-110`

| Dónde | Ahora | Propuesta | Tipo |
|---|---|---|---|
| `messageFacade.ts:82` | «** Por favor, responda sobre esta línea **» (usted; asteriscos) | «Escribe tu respuesta encima de esta línea» | redacción |
| `messageFacade.ts:82-86` | «Soporte ##123## - Título» | Si las `##` hacen falta para leer las respuestas, dejarlas pero añadir un texto claro: «Ticket nº 123: Título». Comprobar antes que el lector de respuestas no dependa del formato exacto. | redacción |
| `messageFacade.ts:97` | Imagen de usuario cargada de un dominio ajeno a NormaPro y sin `alt`. | Imagen alojada en NormaPro y `alt=""` (decorativa) o quitarla. | sentido |
| `messageFacade.ts:103` | `${message.created}` sale tal cual (formato de base de datos o de JavaScript). | Formatear: «3 de diciembre de 2026, 10:15». | sentido |
| `messageFacade.ts:101` | Si el mensaje no tiene usuario, sale «: texto» sin nombre. | Poner «Equipo de soporte» por defecto. | sentido |

---

## 6. Pruebas

### #29 Envío de prueba — `apps\api-mailing\src\facades\mailFacade.ts:16-28`

Solo lo ve el equipo. Único cambio: remitente `NORMAPRO` → `NormaPro` (`:21`, ya contado arriba). Además, la ruta de prueba devuelve la clave de Mandrill en la respuesta (`:41`): no es de texto, pero conviene quitarlo.

---

## Problemas que se repiten en muchos correos

1. **«NORMAPRO» como remitente** en 6 sitios del código (afecta a 24 de los 29 correos) y «NormaProTicketing» en los de soporte. Además, `title="Acceso a Normapro"` en #2.
2. **Se mezclan tú y usted.** Tutean: #1, #4, #5, #6-#11, #17-#21, #26, #27. Tratan de usted: #2, #3 («Su contraseña…»), #15 y #16 («Le ha sido compartido…», «Presione…»), #28 («responda»), y el pie legal de las 13 plantillas («Gracias por su colaboración»). Incluso #1 y #2, que son seguidos, cambian de trato.
3. **Pie legal anticuado**: cita la LOPD 15/1999 (derogada), «Diciembre» en mayúscula, «al teléfono al», derechos ARCO antiguos en #15/#16 y una frase de baja de publicidad que no pega en un correo de servicio.
4. **Plurales con paréntesis** «KPI(s)», «pendiente(s)», «modificación(es)», «reclamación(es)», y concordancias que fallan cuando el número es 1. Mejor montar la frase en el código según el número.
5. **Asuntos que no dicen nada** o que empiezan por «Notificación de…»: #8, #9, #15, #16, #17, #26/#27 («Notificaciones NormaPro»), #22-#25 (sin número de ticket).
6. **Falta decir qué hacer, el plazo y a quién preguntar**: «no dudes en contactarnos» sin dirección (KPI), «visita el centro de ayuda» sin enlace (bienvenida), avisos sin plazo (#9, #14, #15, #16), botones «Ir a NormaPro» que llevan a la portada en vez de al elemento concreto (#8-#11).
7. **Avisos de seguridad incompletos**: #1, #2, #3 no dicen qué hacer si no fue la persona; #4 y #5 prometen «Tu cuenta está segura»; #4 pone el código en el asunto.
8. **Jerga interna**: «nodo», «MFA», «capturar mediciones», «cumplimentación», «portal externo», «Centro de Notificaciones».
9. **Accesibilidad**: el logo no tiene `alt` en ninguna plantilla del repo; `<title>` con `*|MC:SUBJECT|*` o «Nuevo mensaje».
10. **Anglicismos y calcos**: «resetear», «email», «capturar», «Le ha sido compartido».
11. **Formato de números y fechas**: punto decimal en lugar de coma (#19), fechas del servidor sin zona horaria (#4, #5), fechas crudas (#28), claves de periodo internas (#21), «© 2026» fijo (#4, #5).
12. **Saludos sin coma**: «Hola {{nombre}}» en 7 plantillas, y asunto de bienvenida «…a NormaPro Juan».

## Los 5 cambios más urgentes

1. **Sacar el código del asunto del MFA (#4)** — `apps\api-auth\src\services\emailService.ts:187`
   «[NormaPro] Código de Verificación: 123456» → «[NormaPro] Tu código de verificación»
2. **Aviso de seguridad en los correos de contraseña y códigos (#1, #2, #3, #4, #5)** — `base_reset_password.html:453`, `base_reset_password_ok.html:453`, `base_external_reset_password_ok.html:453`, `emailService.ts:154` y `:301`
   «Si no solicitaste este código, ignora este correo. Tu cuenta está segura.» / (nada en #2 y #3) → «Si no has pedido este código, ignora este correo. Si te siguen llegando, cambia tu contraseña.» y en #2/#3: «Si no has sido tú, escríbenos cuanto antes a info@normapro.es.»
3. **Remitente con la marca bien escrita** — los 6 `from_name` de `emailModel.ts`/`emailService.ts`/`mailFacade.ts`
   «NORMAPRO» → «NormaPro»
4. **Documento para firmar a personas externas (#14)** — `apps\api-procedures\src\lib\applyProcedureSignDocument.ts:470-471`
   «Documento pendiente de firma» / «Tienes un documento pendiente de firma. Puedes acceder desde este enlace: …» → «{{empresa}} te ha enviado un documento para firmar» / «Hola: {{empresa}} te ha enviado el documento «{{nombre}}» para que lo firmes. Pulsa el botón para leerlo y firmarlo.» (con logo, botón y plazo)
5. **Documento compartido a personas externas (#15)** — `data.sql:18`, fila 7, L196 y L203
   «Le ha sido compartido un documento. Presione el botón para abrirlo.» / «Acceder a documento» → «{{companyName}} ha compartido contigo este documento. Pulsa el botón para verlo.» / «Ver documento» (y decir hasta cuándo funciona el enlace; si se cambia el asunto, cambiarlo también en el procedimiento y en el código)

Menciones aparte (rápidas y visibles): errata «Se asignado la petición» (fila 2, #23), «enviarsela» → «enviársela» (fila 8, #16), y el pie legal con la LOPD de 1999 en las 13 plantillas.
