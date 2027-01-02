# Registro de tratamientos — SolvorX (interno)

Documento interno: **no se publica**. Es la base de la Política de Privacidad
(`src/lib/privacy.ts`), del Acuerdo de encargo (`src/lib/dpa.ts`) y de los
formularios de las tiendas (Data safety de Google Play, App Privacy de Apple).
Si cambia un tratamiento, se cambia acá primero y después en los textos.

- **Responsable:** los datos de `legalEntity` en `src/lib/legal.ts`.
- **Alcance:** cuenta SolvorX, login (sx-identity-web), Mi cuenta
  (sx-account-web), consola interna (sx-console-web), backend
  (sx-management-service), el checkout con el que se pagan los productos de
  SolvorX (VorPay) y la landing. DentuX y VorPay se registran aparte.
- **Última revisión:** 2027-01-02.
- **«Coincide»** quiere decir que prod cumple el plazo publicado. Entre
  paréntesis, qué lo hace cumplir.

## Tratamientos como responsable

| # | Tratamiento | Finalidad | Base legal (Ley 7593, art. 5) | Datos | Titulares | Sistemas | Proveedores | Plazo publicado | Estado real hoy |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Cuenta SolvorX | Registro, perfil y acceso al ecosistema | Ejecución del contrato | Nombre, correo, usuario, teléfono, foto | Usuarios | identity, account, management (`user.user`) | Vercel, Google Cloud, Neon | Mientras esté activa. Al pedir la eliminación, 30 días para recuperarla; después se anonimiza acá, en DentuX y en VorPay | Coincide (`user.account_deletion` y el job `process-account-deletions`) |
| 2 | Credenciales | Autenticación | Ejecución del contrato | Hash Argon2id de la contraseña | Usuarios | management (`user_credential`) | Google Cloud, Neon | Hasta el cambio o la eliminación | Coincide |
| 3 | Sesiones y SSO | Mantener sesiones, mostrar y revocar dispositivos | Ejecución del contrato; interés legítimo (seguridad) | IP, user-agent, dispositivo, fechas | Usuarios | management (`session`, `refresh_token`, `sso_session`), Redis de account y console | Google Cloud, Neon, Upstash | 30 días desde el vencimiento o cierre | Coincide (job `purge-personal-data`). La IP es la real de la persona, no la de Vercel ni la de Google |
| 4 | Verificación y recuperación | Verificar correo y teléfono, resetear contraseña, invitaciones | Ejecución del contrato | Correo, teléfono, IP, user-agent | Usuarios e invitados | management (`action_token`) | Resend, Meta (WhatsApp) | Se borran dentro del día siguiente a su vencimiento (de 10 minutos a 7 días) | Coincide (job `purge-personal-data`). Los códigos al teléfono salen por WhatsApp: los SMS están apagados |
| 5 | Login con SolvorX | Compartir identidad con apps propias y de terceros | Apps propias: ejecución del contrato. Apps de terceros: consentimiento explícito en el login | Según scopes: id, nombre, correo, teléfono | Usuarios | management (OAuth, `userinfo`) | — (el tercero es responsable de lo que recibe) | — | `/userinfo` acotado a los scopes y consentimiento explícito para apps de terceros |
| 6 | Registros técnicos | Diagnóstico, seguridad, prevención de fraude | Interés legítimo | Endpoint, IP, user-agent, cuerpos con correos y teléfonos enmascarados | Usuarios, consumers | management (Mongo `request_trace`) | MongoDB Atlas | 30 días | Coincide (índice TTL de 30 días) |
| 7 | Auditoría administrativa | Responder "quién cambió qué" ante un incidente | Interés legítimo | IP, user-agent, actor, acción | Staff | management (`audit_log`) | Google Cloud, Neon | 2 años | Coincide (job `purge-personal-data`) |
| 8 | Consola interna | Gestión de la plataforma por el staff | Interés legítimo | Datos de usuarios, miembros, sesiones | Usuarios, staff | console, management (`bff-console`) | Vercel, Google Cloud, Neon, Upstash | — | Falta una política de acceso del staff |
| 9 | Checkout y pagos | Cobrar, emitir comprobantes, contabilidad | Ejecución del contrato; obligación legal | Nombre, correo, CI o RUC, teléfono, pagos | Quien paga | VorPay (`sx-vorpay-service` y su checkout) | Google Cloud, Neon, MongoDB Atlas, Upstash, Vercel, Resend | Plazo tributario (5 años, a confirmar) | Los pagos no se borran con la cuenta |
| 10 | Consultas comerciales | Responder y preparar propuestas | Medidas precontractuales | Nombre, teléfono, lo que se escriba | Interesados | WhatsApp (landing) | Meta | 12 meses desde el último contacto | Sin procedimiento de borrado |
| 11 | Constancias legales | Probar la aceptación de los textos, la declaración de edad y las autorizaciones a apps de terceros | Obligación legal; interés legítimo | Versiones aceptadas, edad declarada, apps y scopes autorizados, fecha, IP, user-agent | Usuarios | management (`user.legal_acceptance`, `auth.oauth_consent`) | Google Cloud, Neon | Mientras exista la cuenta + 5 años | Coincide (job `purge-personal-data`, desde la fecha de eliminación) |
| 12 | Eventos de seguridad | Detectar e investigar accesos indebidos; mostrarle a la persona su actividad | Interés legítimo (seguridad) | Tipo de evento, IP, user-agent, fecha | Usuarios | management (`audit.security_event`) | Google Cloud, Neon | 12 meses | Coincide (job `purge-personal-data`) |
| 13 | Preferencias de comunicaciones | Enviar novedades solo a quien las pidió, por el canal que eligió | Consentimiento | Canal, sí/no, origen, fecha, IP | Usuarios | management (`user.communication_consent`); identity (registro); account (Comunicaciones) | Google Cloud, Neon | Mientras exista la cuenta + 5 años, como las constancias | Coincide (job `purge-personal-data`); hoy no se envían novedades |

## Tratamientos como encargado

| # | Tratamiento | Responsable | Datos | Titulares | Sistemas | Plazo | Contrato |
|---|---|---|---|---|---|---|---|
| E1 | Mensajería por cuenta de proyectos | Cada proyecto o cliente (por ejemplo, las clínicas de DentuX) | Destinatarios, contenido, respuestas entrantes | Terceros (pacientes, clientes del cliente) | management (`message.log`, `message.event`) | 30 días | Acuerdo de encargo (`/encargo-de-datos`) |
| E2 | Datos de pacientes en DentuX | La clínica | Identificación, contacto, turnos, datos de salud | Pacientes | sx-dentux-service | Según la clínica. Dada de baja, 30 días para reactivarla o pedir una copia; después se borra | Acuerdo de encargo |
| E3 | Proyectos con servicio administrado | El cliente | Los que defina cada propuesta | Usuarios del cliente | Según el proyecto | Según la propuesta | Acuerdo de encargo |
| E4 | Google Calendar en DentuX (DX-27), opcional por profesional | La clínica | Del profesional: correo e id de Google, permiso cifrado. Del calendario de DentuX: título, fecha y hora. Hacia Google: nombre, teléfono y correo del paciente, y estado del turno | Profesionales y pacientes | sx-dentux-service (schema `integration`) | El permiso, hasta desconectar; el resto, con la cuenta o 30 días después de la baja de la clínica | Acuerdo de encargo, cláusula 2 |

La cobranza de los comercios en VorPay tiene su propio encargo, en sus términos: 90 días después de la baja.

## Transferencias internacionales

SolvorX, DentuX y VorPay comparten las cuentas de MongoDB Atlas, Upstash y Resend.

| Proveedor | País o región | Garantía |
|---|---|---|
| Vercel | Brasil (`gru1`, fijado en el proyecto de Vercel) | Cláusulas del proveedor (DPA de Vercel) |
| Google Cloud | Brasil (`southamerica-east1`) | DPA de Google Cloud |
| Neon (AWS) | Brasil (`sa-east-1`) | DPA de Neon |
| MongoDB Atlas | Brasil (GCP `southamerica-east1`) | DPA de MongoDB |
| Upstash | Brasil (`sa-east-1`) | DPA de Upstash |
| Resend | Brasil (`sa-east-1`) | DPA de Resend |
| Meta (WhatsApp) | Estados Unidos | Términos de WhatsApp Business |
| Google Calendar (cuenta del profesional) | Donde Google tenga servidores | No es subencargado: es la cuenta del profesional, por indicación de la clínica |

Twilio salió de la lista: los SMS están apagados. Si vuelven, vuelve acá y a la
Política de Privacidad antes de mandar el primero.

Hay que descargar y archivar el DPA de cada proveedor: es la garantía que la
Política de Privacidad invoca para el art. 19.
