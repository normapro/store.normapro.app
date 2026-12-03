# Mailchimp Transactional (Mandrill) — inventario de correos

Cuenta revisada: la sesión abierta en mandrillapp.com · Fecha de la revisión: 3 de diciembre de 2026

> Nota de privacidad: no se han anotado destinatarios. Muchos asuntos llevan el nombre de un empleado o el número de un código; esos tramos variables se han sustituido por `{nombre}` y `{n}`, y el asunto se agrupa con todas sus variantes («var.» = cuántos asuntos literales distintos hay en el grupo). Las claves API no aparecen en ningún sitio, tampoco en la captura (están difuminadas).

---

## 1. Outbound › Activity — últimos 30 días

- **Rango cubierto:** 3 nov 2026 → 3 dic 2026 (Mandrill solo conserva 30 días de actividad buscable; el 3 de noviembre está incompleto).
- **Total de envíos registrados:** 22.899 (el panel de Deliverability indica 21.504 «Sent»; la diferencia son rechazados/rebotados que el panel no cuenta como enviados).
- **Asuntos distintos:** unos 316 grupos tras agrupar las variantes con nombre (≈ 4.000 asuntos literales distintos).
- **Subcuentas:** ningún envío del periodo usa subcuenta.
- **Plantillas usadas en envíos:** solo `notificacion-normativa-v1` (1.506 envíos). El resto de correos se envían con HTML propio desde la aplicación.
- La pantalla de Activity solo muestra 5.000 filas por búsqueda, así que la actividad se ha leído día a día para no perder envíos.

### Envíos por remitente

| Remitente | Envíos |
|---|---:|
| notificaciones@macrosad.com | 6.910 |
| notificacionesy@normapro.es | 5.040 |
| notificaciones@normapro.es | 4.101 |
| ticketing@macrosad.com | 2.793 |
| not-reply@normapro.es | 2.547 |
| info@normapro.es | 1.506 |
| cmanager@normapro.es | 2 |

### Etiquetas (tags) que aparecen en el periodo

Solicitudes [Portal de Profesionales] · Solicitudes [Normapro] · Solicitudes [Macrosad] · Informes Automáticos · notificaciones automaticas · framatome-sch-access · framatome-sch-autoeval-reopen · framatome-sch-autoevaluation · framatome-sch-report. (En la cuenta existen además estas etiquetas sin envíos en el periodo: AIPI, docsemailattach, Felices Fiestas, Ofertas enviadas, Solicitudes de firma, Sorteo Emacsa.)

Estados: sent = entregado; rejected = rechazado por Mandrill (lista de bloqueo, etc.); bounced / soft-bounced = rebote duro / blando; deferred = aplazado.

### 1.1 Asuntos con 10 o más envíos

| Envíos | Asunto | Remitente | Etiqueta / plantilla | Estado |
|---:|---|---|---|---|
| 5.040 | Notificación de evidencias - NormaPro | notificacionesy@normapro.es | — | sent 4.478 · rejected 500 · bounced 36 · soft 26 |
| 3.351 | [Portal de Profesionales] Solicitud de aprobación de Libre disposición - {nombre} (2.077 var.) | notificaciones@macrosad.com | Solicitudes [Portal de Profesionales] | sent 3.321 · rejected 30 |
| 1.944 | [Normapro] Solicitud de aprobación de Vacaciones - {nombre} (342 var.) | notificaciones@normapro.es | Solicitudes [Normapro] | sent 1.858 · rejected 86 |
| 1.506 | Notificación de novedades normativas | info@normapro.es | plantilla notificacion-normativa-v1 | sent 1.302 · rejected 118 · soft 56 · bounced 28 · deferred 2 |
| 1.260 | Nuevo ticket de Incidencias | ticketing@macrosad.com | — | sent 1.256 · rejected 4 |
| 1.020 | [Portal de Profesionales] Solicitud de aprobación de Vacaciones - {nombre} (611 var.) | notificaciones@macrosad.com | Solicitudes [Portal de Profesionales] | sent 1.002 · rejected 18 |
| 912 | Se han añadido participantes | ticketing@macrosad.com | — | sent 910 · rejected 2 |
| 825 | [NormaPro] Resetear contraseña | not-reply@normapro.es | — | sent 725 · rejected 67 · bounced 17 · soft 16 |
| 612 | Se ha cambiado el estado del ticket | ticketing@macrosad.com | — | sent 612 |
| 515 | [Portal de Profesionales] Solicitud de aprobación de Consulta Médica - {n} Hs - {nombre} (396 var.) | notificaciones@macrosad.com | Solicitudes [Portal de Profesionales] | sent 515 |
| 468 | Notificación de evidencias caducadas | not-reply@normapro.es | — | sent 291 · rejected 168 · bounced 9 |
| 335 | [Normapro] Solicitud de aprobación de Trabajo desde domicilio - {nombre} (34 var.) | notificaciones@normapro.es | Solicitudes [Normapro] | sent 335 |
| 312 | [Portal de Profesionales] Solicitud de aprobación de Descanso por compensación horaria - {nombre} (181 var.) | notificaciones@macrosad.com | Solicitudes [Portal de Profesionales] | sent 302 · rejected 10 |
| 309 | Notificación de evidencia pendiente de aprobación | not-reply@normapro.es | — | sent 219 · rejected 89 · soft 1 |
| 244 | [Portal de Profesionales] Solicitud de aprobación de Licencias No Retribuídas - {nombre} (174 var.) | notificaciones@macrosad.com | Solicitudes [Portal de Profesionales] | sent 244 |
| 242 | [Normapro] Solicitud de aprobación de Asuntos propios - {nombre} (96 var.) | notificaciones@normapro.es | Solicitudes [Normapro] | sent 232 · rejected 10 |
| 158 | Notificación de evidencias en preaviso | not-reply@normapro.es | — | sent 82 · rejected 72 · bounced 4 |
| 151 | [Portal de Profesionales] Solicitud de aprobación de LIBRE DISPOSICIÓN - {nombre} (112 var.) | notificaciones@macrosad.com | Solicitudes [Portal de Profesionales] | sent 133 · rejected 18 |
| 139 | [Normapro] Solicitud de aprobación de Baja médica / cita médica - {nombre} (41 var.) | notificaciones@normapro.es | Solicitudes [Normapro] | sent 124 · rejected 15 |
| 123 | Alta en el Portal del Empleado | notificaciones@normapro.es | notificaciones automaticas | sent 60 · rejected 45 · soft 17 · bounced 1 |
| 118 | [Portal de Profesionales] Solicitud de aprobación de Fallecimiento/Hospitalización/Enfermedades de Familiares hasta {n}º grado consanguineidad o afinidad - {nombre} (83 var.) | notificaciones@macrosad.com | Solicitudes [Portal de Profesionales] | sent 118 |
| 116 | [Normapro] Solicitud de aprobación de Vacaciones generales (hasta {n} días) - {nombre} (46 var.) | notificaciones@normapro.es | Solicitudes [Normapro] | sent 114 · bounced 2 |
| 116 | [Normapro] Modificación de fichaje - {nombre} (22 var.) | notificaciones@normapro.es | Solicitudes [Normapro] | sent 76 · rejected 39 · soft 1 |
| 105 | [Macrosad] Comunicación Selección: No volver a contratar | notificaciones@macrosad.com | Solicitudes [Macrosad] | sent 105 |
| 94 | [Portal de Profesionales] Solicitud de aprobación de Teletrabajo - {nombre} (58 var.) | notificaciones@macrosad.com | Solicitudes [Portal de Profesionales] | sent 94 |
| 88 | Notificación de KPIs pendientes - {nombre} (5 var.) | not-reply@normapro.es | — | rejected 52 · sent 28 · bounced 8 |
| 88 | [Portal de Profesionales] Solicitud de aprobación de Deber Inexcusable de Carácter Público y Personal - {nombre} (69 var.) | notificaciones@macrosad.com | Solicitudes [Portal de Profesionales] | sent 88 |
| 87 | [NormaPro] Informe Asisa - Evidencias y Commitments por Cliente {fecha hora} (29 var.) | notificaciones@normapro.es | Informes Automáticos | sent 87 |
| 87 | [NormaPro] Informe Asisa - Evidencias y Commitments asignados a trabajadores {fecha hora} (29 var.) | notificaciones@normapro.es | Informes Automáticos | sent 87 |
| 87 | [NormaPro] Informe Asisa - Usuarios, estado y pass {fecha hora} (29 var.) | notificaciones@normapro.es | Informes Automáticos | sent 87 |
| 82 | Tu código de verificación | not-reply@normapro.es | — | sent 82 |
| 75 | [Portal de Profesionales] Solicitud de aprobación de Derechos Sindicales - {nombre} (28 var.) | notificaciones@macrosad.com | Solicitudes [Portal de Profesionales] | sent 75 |
| 73 | [Portal de Profesionales] Solicitud de aprobación de Intervención Quirúrgica sin Hospitalización con reposo domiciliario hasta {n}º grado consanguineidad o afinidad - {nombre} (54 var.) | notificaciones@macrosad.com | Solicitudes [Portal de Profesionales] | sent 73 |
| 71 | Tu acceso a NormaPro | not-reply@normapro.es | — | sent 51 · bounced 17 · rejected 3 |
| 60 | [NormaPro] Contraseña restablecida | not-reply@normapro.es | — | sent 60 |
| 58 | [Normapro] Solicitud de aprobación de Asuntos propios (retribuidos) - {nombre} (17 var.) | notificaciones@normapro.es | Solicitudes [Normapro] | sent 58 |
| 55 | [Macrosad] Comunicación acceso a sistemas y equipos informáticos - {nombre} | notificaciones@macrosad.com | Solicitudes [Macrosad] | sent 55 |
| 54 | Tu código de acceso único | not-reply@normapro.es | — | sent 54 |
| 53 | [Portal de Profesionales] Solicitud de aprobación de CAMBIO DE TURNO - {nombre} (28 var.) | notificaciones@macrosad.com | Solicitudes [Portal de Profesionales] | sent 52 · rejected 1 |
| 52 | [Normapro] Solicitud de aprobación de Vacaciones por consenso (hasta {n} días) - {nombre} (26 var.) | notificaciones@normapro.es | Solicitudes [Normapro] | sent 52 |
| 50 | Notificación de estado de evidencias | not-reply@normapro.es | — | sent 42 · rejected 8 |
| 46 | [Normapro] Solicitud de aprobación de Visita médica - {nombre} (15 var.) | notificaciones@normapro.es | Solicitudes [Normapro] | sent 38 · rejected 8 |
| 44 | [NormaPRO Forms] - {nombre} | not-reply@normapro.es | — | sent 44 |
| 37 | [Portal de Profesionales] Solicitud de aprobación de Accidente, enfermedad grave, hospitalización o cirugía sin hospitalización con reposo domiciliario. - {nombre} | notificaciones@macrosad.com | Solicitudes [Portal de Profesionales] | sent 34 · rejected 2 · bounced 1 |
| 35 | [normaPRO] Notificación de alta en Portal Web | not-reply@normapro.es | — | **bounced 35 (todos)** |
| 35 | [Portal de Profesionales] Solicitud de aprobación de Permiso de Fuerza Mayor - {nombre} | notificaciones@macrosad.com | Solicitudes [Portal de Profesionales] | sent 35 |
| 35 | [Portal de Profesionales] Solicitud de aprobación de Permisos para Concurrir Exámenes - {nombre} | notificaciones@macrosad.com | Solicitudes [Portal de Profesionales] | sent 35 |
| 34 | [Portal de Profesionales] Solicitud de aprobación de CONSULTA MÉDICA TRABAJADOR/HIJOS MENORES O MAYORES DEPENDIENTES EN CENTROS PÚBLICOS O CONCERTADOS - {nombre} | notificaciones@macrosad.com | Solicitudes [Portal de Profesionales] | sent 34 |
| 33 | Tu código para firmar: {n} | not-reply@normapro.es | — | sent 33 |
| 33 | [Normapro] Solicitud de aprobación de Accidente o enfermedad grave, hospitalización o intervención quirúrgica hasta {n}º grado - {nombre} | notificaciones@normapro.es | Solicitudes [Normapro] | sent 33 |
| 32 | [Normapro] Solicitud de aprobación de Otros - {nombre} | notificaciones@normapro.es | Solicitudes [Normapro] | sent 32 |
| 31 | [Normapro] Solicitud de aprobación de Ausencias Enfermedad Común / Accidente laboral - {nombre} | notificaciones@normapro.es | Solicitudes [Normapro] | sent 29 · rejected 2 |
| 31 | [Normapro] COMUNICACIÓN DE ALTA - SAN MIGUEL ARCÁNGEL | notificaciones@normapro.es | Solicitudes [Normapro] | sent 31 |
| 30 | [Portal de Profesionales] Solicitud de aprobación de Libre Disposición - {nombre} | notificaciones@macrosad.com | Solicitudes [Portal de Profesionales] | sent 30 |
| 30 | [Portal de Profesionales] Solicitud de aprobación de Fallecimiento/Hospitalización/Enfermedades de Familiares … a más de {n} km - {nombre} | notificaciones@macrosad.com | Solicitudes [Portal de Profesionales] | sent 30 |
| 30 | [Normapro] Solicitud de aprobación de Visita médica (personal, hijos menores {n} años y personas dependientes {n}º consan) - {nombre} | notificaciones@normapro.es | Solicitudes [Normapro] | sent 30 |
| 30 | [Macrosad] Comunicación Área de Tecnología - {nombre} | notificaciones@macrosad.com | Solicitudes [Macrosad] | sent 30 |
| 30 | Informe de Notificaciones de baja | notificaciones@normapro.es | notificaciones automaticas | sent 30 |
| 29 | [NormaPro] Informe Torcal - Listado de personal {fecha hora} | notificaciones@normapro.es | Informes Automáticos | sent 29 |
| 29 | [NormaPro] Informe Informe de personal sin valoracion {fecha hora} | notificaciones@normapro.es | Informes Automáticos | sent 29 |
| 24 | Firma pendiente: Documento | not-reply@normapro.es | — | sent 23 · bounced 1 |
| 21 | Documento firmado: Documento | not-reply@normapro.es | — | sent 21 |
| 20 | [Normapro] Solicitud de aprobación de Asistencia médica, del trabajador, hijos menores de {n} años y mayores dependientes - {nombre} | notificaciones@normapro.es | Solicitudes [Normapro] | sent 20 |
| 19 ×7 | [Macrosad] Comunicación {Legal / Selección / Calidad / Corporativa / Prevención / Dirección}: Tramitación de ALTA - Personal de Estructura, y [Macrosad] Confirmación de Alta: Personal de Estructura (7 asuntos, 19 cada uno) | notificaciones@macrosad.com | Solicitudes [Macrosad] | sent |
| 18 | [Normapro] Solicitud de aprobación de Deber inexcusable de carácter público o personal - {nombre} | notificaciones@normapro.es | Solicitudes [Normapro] | sent 16 · rejected 2 |
| 18 | [Normapro] COMUNICACIÓN ASIGNACIÓN CORREO CORPORATIVO A ALTA DE EMPLEADO | notificaciones@normapro.es | Solicitudes [Normapro] | sent 18 |
| 17 | [Macrosad] Comunicación recogida de teléfono móvil - {nombre} | notificaciones@macrosad.com | Solicitudes [Macrosad] | sent 17 |
| 16 | [Framatome SCH] Acceso al Sistema de Clasificación de Proveedores | notificaciones@normapro.es | framatome-sch-access | sent 15 · soft 1 |
| 15 | [Portal de Profesionales] Solicitud de aprobación de Bolsa {n} horas (Consultas Médicas) - {nombre} | notificaciones@macrosad.com | Solicitudes [Portal de Profesionales] | sent 15 |
| 15 | [Normapro] Solicitud de aprobación de Ausencias - {nombre} | notificaciones@normapro.es | Solicitudes [Normapro] | sent 15 |
| 14 | Autoevaluacion reabierta - {nombre} | notificaciones@normapro.es | framatome-sch-autoeval-reopen | rejected 8 · sent 5 · soft 1 |
| 14 | [Portal de Profesionales] Solicitud de aprobación de Intervención Quirúrgica sin Hospitalización … a más de {n} km - {nombre} | notificaciones@macrosad.com | Solicitudes [Portal de Profesionales] | sent 14 |
| 14 | AUDITORIA NUEVA ZONA | not-reply@normapro.es | — | sent 11 · rejected 2 · bounced 1 |
| 13 | [Normapro] Solicitud de aprobación de Exámenes oficiales - {nombre} | notificaciones@normapro.es | Solicitudes [Normapro] | sent 13 |
| 13 | [Normapro] Solicitud de aprobación de Visita médico y especialista (propio, hijos menores o personas dependientes) - {nombre} | notificaciones@normapro.es | Solicitudes [Normapro] | sent 12 · rejected 1 |
| 13 | [Normapro] Solicitud de aprobación de Ausencia por causa mayor - {nombre} | notificaciones@normapro.es | Solicitudes [Normapro] | sent 12 · rejected 1 |
| 12 | [Normapro] Solicitud de aprobación de Conciliación vida familiar y laboral - {nombre} | notificaciones@normapro.es | Solicitudes [Normapro] | sent 12 |
| 12 | [Portal de Profesionales] Solicitud de aprobación de DERECHOS SINDICALES - {nombre} | notificaciones@macrosad.com | Solicitudes [Portal de Profesionales] | sent 12 |
| 12 | [Normapro] Solicitud de aprobación de Fallecimiento, enfermedad grave, hospitalización o intervención sin hospit de otros parientes hasta {n}º grado - {nombre} | notificaciones@normapro.es | Solicitudes [Normapro] | sent 12 |
| 12 | Firma pendiente: Ev04-PGC-45001-10_Comunicado_Vigilancia_Salud | not-reply@normapro.es | — | sent 12 |
| 12 | Firma pendiente: Ev04-PGC-SIG-02_Comunicacion_Politica_Integrada | not-reply@normapro.es | — | sent 12 |
| 11 | [Portal de Profesionales] Solicitud de aprobación de ENFERMEDAD GRAVE, HOSPITALIZACIÓN, INTERVENCIÓN QUIRÚRGICA PARIENTES HASTA {n}º GRADO … - {nombre} | notificaciones@macrosad.com | Solicitudes [Portal de Profesionales] | sent 11 |
| 11 | [Portal de Profesionales] Solicitud de aprobación de {n} días laborales (Vacaciones) - {nombre} | notificaciones@macrosad.com | Solicitudes [Portal de Profesionales] | sent 11 |
| 11 ×6 | [Macrosad] Comunicación {Prevención / Corporativa / Calidad / Selección / Dirección}: Tramitación de BAJA - Personal de Estructura, y [Macrosad] Comunicación recogida de materiales - Baja Personal de Estructura (6 asuntos, 11 cada uno) | notificaciones@macrosad.com | Solicitudes [Macrosad] | sent |
| 10 | [Normapro] Solicitud de aprobación de Acompañamiento visita médica hasta {n}º grado - {nombre} | notificaciones@normapro.es | Solicitudes [Normapro] | sent 10 |
| 10 | [Portal de Profesionales] Solicitud de aprobación de Traslado del domicilio habitual - {nombre} | notificaciones@macrosad.com | Solicitudes [Portal de Profesionales] | sent 9 · rejected 1 |
| 10 | [Normapro] Solicitud de aprobación de Asistencia médica - {nombre} | notificaciones@normapro.es | Solicitudes [Normapro] | sent 10 |
| 10 | [Normapro] Solicitud de aprobación de Acompañamiento médico hijo por prescripción médica (misma localidad) - {nombre} | notificaciones@normapro.es | Solicitudes [Normapro] | sent 10 |
| 10 | [Portal de Profesionales] Solicitud de aprobación de Fallecimiento/ Hospitalización/ Enfermedades de Familiar hasta {n}º grado Consanguineidad - {nombre} | notificaciones@macrosad.com | Solicitudes [Portal de Profesionales] | sent 10 |
| 10 | [Normapro] Solicitud de aprobación de {n} semanas adicionales Permiso Maternidad/Paternidad (semanas completas) - {nombre} | notificaciones@normapro.es | Solicitudes [Normapro] | sent 9 · rejected 1 |
| 10 | Documento firmado: Ev04-PGC-SIG-02_Comunicacion_Politica_Integrada | not-reply@normapro.es | — | sent 10 |

### 1.2 Asuntos con menos de 10 envíos (agrupados por familia)

Total de esta cola: unas 230 variantes y ≈ 600 envíos. Todos entregados salvo algún rechazo suelto.

**notificaciones@normapro.es — etiqueta Solicitudes [Normapro]**
- «[Normapro] Solicitud de aprobación de {tipo de permiso} - {nombre}»: unos 40 tipos más (Baja médica, Matrimonio, Baja por enfermedad, Libre disposición, Asuntos propios no retribuidos, Permiso de maternidad y paternidad, Lactancia acumulada, Compensación días de descanso, Ausencias justificadas, Ausencias a recuperar, Traslado domicilio, Tutorías hijos menores, Fallecimiento hasta {n}º grado, etc.), de 1 a 9 envíos cada uno.
- Comunicaciones de alta/baja y documentos: COMUNICACIÓN ALTA PORTAL ÁVOLO (7), COMUNICACIÓN ALTA ACEROSDELSOL (5), COMUNICACIÓN DE NUEVA ALTA EN GRUPO TORCAL (4), COMUNICACIÓN NUEVA ALTA - PORTAL DEL EMPLEADO (4), COMUNICACIÓN BAJA DE EMPLEADO (3), COMUNICACIÓN DE APERTURA DE NUEVA DENUNCIA CD-2/26 (3), Comunicación Indicación Equipos Entregados a Empleado (2), Comunicación de datos cargados - Alta de empleado (2), COMUNICACIÓN RECUPERACIÓN EMPLEADO CLEARDENT (2), Comunicación de Alta de empleado (1), ALTA PORTAL RITUALDENT (1), DENUNCIA INADMITIDA (1), COMUNICACIÓN ALTA NUEVO PROVEEDOR {empresa} (2).
- Firmas e inspecciones: FIRMA INSPECCIÓN SEMANAL ESTANTERÍAS (3), FIRMA DECLARACIÓN DE SEGURIDAD Y SALUD … SISTEMA DE CLASIFICACIÓN (3), otras FIRMA DECLARACIÓN … SISTEMA DE CLASIFICACIÓN (3 asuntos, 1 c/u), REVISIÓN MENSUAL DE ESTANTERÍAS / REGISTRO DE INSPECCIÓN DE ALMACÉN — DELEGACIÓN DE MADRID (5), REVISIÓN CONTENIDO BOTIQUÍN DELEGACIÓN ASTURIAS (1), FIRMA SEGUIMIENTO USO SEGURO MATERIAL OFICINA (1).
- Expedientes de incendio ENDESA (CAT-INC63/26-1, CAT-INC64/26-1): Nuevo Expediente, Agendada visita, Agendar nueva visita, Datos de visita disponibles, Inicio de informe técnico (≈ 10 envíos).
- SOLICITUD HOJA DE PEDIDO {nombre} {empresa} (6 asuntos, 1 c/u).

**notificaciones@normapro.es — otras etiquetas**
- [normaPRO] Documento de entrega de claves temporal (9) — notificaciones automaticas
- Plataforma de Gestión de Proveedores para GALASA (5) — notificaciones automaticas
- Proveedor listo para verificar autoevaluacion - {nombre} (8) — framatome-sch-autoevaluation
- Informe PR solicitud busqueda de proveedores #16 (2) — framatome-sch-report

**notificaciones@macrosad.com — Solicitudes [Portal de Profesionales] / [Macrosad]**
- «[Portal de Profesionales] Solicitud de aprobación de {tipo} - {nombre}»: unos 25 tipos más (EXÁMENES OFICIALES, Matrimonio, Permiso de Lactancia, Permiso de Maternidad/Paternidad, Excedencia Voluntaria, Exámenes Prenatales, Reducción de Jornada, Flexibilidad Horaria, etc.), de 1 a 8 envíos.
- [Macrosad] Comunicación {7 departamentos}: Cambio de Centro de Trabajo (6 c/u), Comunicación Selección: Modificación / Baja / Alta con Discapacidad (8, 5, 3).

**not-reply@normapro.es (sin etiqueta)**
- Firma electrónica de documentos: «Firma pendiente: {documento}», «Documento firmado: {documento}», «Recordatorio: firma pendiente de {documento}», «Firma rechazada: {documento}» — unos 80 documentos distintos (procedimientos Mp.*, evidencias Ev0x-PGC-*, Acuerdo de confidencialidad, Acuerdo_trabajo_distancia, EPIs, actas…), de 1 a 6 envíos cada uno.
- Fichajes y vacaciones: «Cambio de fichajes aprobado/rechazado: {fecha}» (8), «Vacaciones por aprobar: {nombre}» (7), «Permiso rechazado: Vacaciones» (1).
- Trámites: [NormaPRO Trámites] Notificación de asignación de Medida Correctiva / Preventiva… (5), Incidencia detectada en visita de SST (4), Finalización de investigación de accidente (1).
- Auditoría y compras: COMUNICACIÓN PAGO URGENTE A PROVEEDOR (5), COMUNICACIÓN INSPECCIONES FINALIZADAS EN AUDITORÍA DE ZONA (5), COMUNICACIÓN INSPECCIONES FINALIZADAS AUDITORÍA (4), COMUNICACIÓN EJECUCIÓN DE INCIDENCIAS AUDITORÍA (2), COMUNICACIÓN DE APERTURA DE NUEVA DENUNCIA (3), SOLICITUD DE ORDEN DE COMPRA INICIE (1), ACEPTACIÓN DE SOLICITUD DE ORDEN DE COMPRA (1), ACEPTACIÓN DE SOLICITUD A RR.HH (1), SOLICITUD DE ANTICIPO DE NÓMINA (1), Notificación de documento rechazado por supervisión (1), [normaPRO] Enlace de invitación (1).

**ticketing@macrosad.com**: Se asignado la petición (9).

**cmanager@normapro.es**: Hemos recibido tu solicitud (1) y Nuevo lead en la store: Prueba Aviso web (PRUEBA - ignorar) (1) — ambos del 3 dic, hacia las 2:12 (parecen pruebas).

---

## 2. Outbound › Templates

En la cuenta hay 4 plantillas. Ninguna tiene etiquetas y solo una tiene valores por defecto rellenados.

| Nombre | Slug | Asunto por defecto | Remitente por defecto | Publicada | Último guardado del borrador | Captura |
|---|---|---|---|---|---|---|
| Canal de denuncias | `canal-de-denuncias` | — (vacío; el HTML usa `*|SUBJECT|*`) | — | 25 may 2023, 11:10 | 25 may 2023, 11:10 | capturas-mailchimp/01-canal-de-denuncias.jpg |
| notas_informativas_v1 | `notas-informativas-v1` | — (vacío; se pasa como `{{asunto_email}}`) | — (se pasa como `{{nombre_remitente_email}}`) | 30 abr 2026, 9:54 | 22 abr 2026, 16:50 | capturas-mailchimp/02-notas-informativas-v1.jpg |
| notificacion-normativa-v1 | `notificacion-normativa-v1` | — (vacío; `{{asunto_email}}`) | — (`{{nombre_remitente_email}}`) | 30 abr 2026, 9:55 | 20 abr 2026, 17:37 | capturas-mailchimp/03-notificacion-normativa-v1.jpg |
| Plantilla de notificaciones | `plantilla-de-notificaciones` | [normaPRO] Informe de notificaciones | Notificaciones normaPRO &lt;informe@notifiaciones.normapro.es&gt; | Sin publicar | 17 nov 2014, 17:20 (borrador vacío) | capturas-mailchimp/04-plantilla-de-notificaciones.jpg |

Cómo es cada una:
- **Canal de denuncias**: correo de presentación con la cabecera NormaPro, una ilustración y el título «Te presentamos el Canal interno de denuncias NormaPro» (Ley 2/2023).
- **notas_informativas_v1**: cabecera NormaPro, ilustración, «Nota informativa», saludo `{{nombre_usuario}}` y un bloque repetible con `{{this.nota_titulo}}`, `{{this.prioridad}}` y `{{this.nota_descripcion}}` (Handlebars).
- **notificacion-normativa-v1**: el mismo diseño, titulado «Novedades normativas», con bloques de normativa (`{{this.normativa_titulo}}`, ámbito, tipo…). Es la única plantilla con envíos en los últimos 30 días (1.506, desde info@normapro.es).
- **Plantilla de notificaciones**: vacía y nunca publicada. Su remitente por defecto tiene un error de escritura en el dominio («notifiaciones»).

La captura de la lista de plantillas está en capturas-mailchimp/00-listado-plantillas.jpg.

---

## 3. Settings › API Keys

| Descripción | Creada | Caduca | Tipo |
|---|---|---|---|
| Avisos leads web | 3 dic 2026, 2:08 | 3 dic 2027 (365 días) | normal |
| Notificaciones Normativas | 15 abr 2026, 11:19 | — | normal |
| Noficaciones Normativas TEST | 30 abr 2025, 10:18 | — | clave de pruebas (test key) |
| Notificaciones normaPro | 30 abr 2025, 9:28 | — | normal |
| (sin descripción) | 22 nov 2019, 10:23 | — | clave de pruebas (test key) |
| (sin descripción) | 17 nov 2014, 16:53 | — | normal |

**Último uso:** Mandrill no lo muestra en esta pantalla. El filtro de Activity por clave API devolvió 0 resultados para todas las claves, así que no sirve para deducirlo, y API Logs solo lista llamadas fallidas, sin indicar con qué clave se hicieron. «Avisos leads web» se creó hoy a las 2:08, minutos antes de los dos correos de prueba de cmanager@normapro.es (2:12).

Captura (con las claves difuminadas): capturas-mailchimp/05-api-keys-sin-claves.png

---

*Horas según la zona horaria que muestra la interfaz de Mandrill.*
