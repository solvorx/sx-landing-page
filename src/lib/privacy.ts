/**
 * Política de Privacidad y Política de Cookies — BASE para revisión legal.
 *
 * Redactadas contra lo que hace el código (sx-management-service,
 * sx-identity-web, sx-account-web, sx-console-web, DentuX y el checkout de
 * VorPay) y siguiendo el contenido mínimo del art. 27 de la Ley N.º 7593/2025.
 * Cada dato de acá tiene que seguir siendo verdad: si cambia un proveedor, una
 * región, una cookie o un plazo de conservación, se cambia acá y se mueve
 * `updatedAt`.
 */

import {
  type LegalDocument,
  identification,
  legalEntity,
  legalPaths,
  list,
  minimumAge,
  p,
  table,
  vorpayLinks,
  whatsappLink,
} from "@/lib/legal";
import { siteConfig } from "@/lib/site";

/**
 * Fecha de la última revisión de cada documento. La de la Privacidad es la
 * versión que se acepta al entrar: tiene que ser igual a
 * `constant.legal.privacyVersion` de sx-management-service.
 */
const updatedAt = "2027-01-02";
const cookiesUpdatedAt = "2026-12-21";

/** URL pública de la cuenta de SolvorX (sx-account-web). */
const accountUrl = "https://account.solvorx.com";

/** Enlaces de Google que cita la sección de Google Calendar. */
const googleLinks = {
  connections: "https://myaccount.google.com/connections",
  privacy: "https://policies.google.com/privacy?hl=es",
  userDataPolicy:
    "https://developers.google.com/terms/api-services-user-data-policy?hl=es-419",
};

const googleLink = (href: string, text: string) =>
  `<a href="${href}" target="_blank" rel="noreferrer noopener">${text}</a>`;

const vorpayPrivacyLink = (text: string) =>
  `<a href="${vorpayLinks.privacy}" target="_blank" rel="noreferrer noopener">${text}</a>`;

/**
 * Proveedores que tratan datos por cuenta de SolvorX (subencargados) y dónde.
 *
 * Las regiones se confirmaron en diciembre de 2026: Cloud Run en
 * `southamerica-east1`, Neon, Upstash y Resend en `sa-east-1`, MongoDB Atlas en
 * GCP `southamerica-east1` y las webs de Vercel en `gru1`. SolvorX, DentuX y
 * VorPay comparten MongoDB y Upstash. Los SMS están apagados (Twilio no se usa):
 * si vuelven, Twilio vuelve a esta lista antes de mandar el primero.
 */
export const subprocessors: {
  name: string;
  purpose: string;
  region: string;
}[] = [
  {
    name: "Vercel Inc.",
    purpose: "Alojamiento de los sitios y de las aplicaciones web",
    region: "Brasil (São Paulo)",
  },
  {
    name: "Google Cloud (Google LLC)",
    purpose: "Servidores de la plataforma y tareas programadas",
    region: "Brasil (São Paulo)",
  },
  {
    name: "Neon Inc. (sobre Amazon Web Services)",
    purpose: "Base de datos principal",
    region: "Brasil (São Paulo)",
  },
  {
    name: "MongoDB Inc. (MongoDB Atlas)",
    purpose: "Registros técnicos de uso",
    region: "Brasil (São Paulo)",
  },
  {
    name: "Upstash Inc.",
    purpose: "Caché y sesiones",
    region: "Brasil (São Paulo)",
  },
  {
    name: "Resend Inc.",
    purpose: "Envío de correos electrónicos",
    region: "Brasil (São Paulo)",
  },
  {
    name: "Meta Platforms Inc. (WhatsApp Business)",
    purpose: "Atención por WhatsApp y envío de códigos y avisos por WhatsApp",
    region: "Estados Unidos",
  },
];

/**
 * Cuánto se guarda cada cosa. Espejo de los plazos de sx-management-service
 * (`PersonalDataService`, `SecurityEventService`, `ActionTokenService`). Los
 * cumplen:
 *
 * - Cuenta: 30 días para recuperarla y después el job
 *   `POST /v1/external/job/process-account-deletions` la anonimiza en DentuX, en
 *   VorPay y en SolvorX.
 * - Sesiones, códigos, auditoría, eventos de seguridad y constancias: el job
 *   `POST /v1/external/job/purge-personal-data`. Los dos, una vez por día en
 *   Cloud Scheduler.
 * - Registros técnicos: el índice TTL de `request_trace`, de 30 días.
 * - Google Calendar: sx-dentux-service borra el permiso al desconectar
 *   (`GoogleCalendarConnectService.disconnect`), el correo de Google al eliminar
 *   la cuenta (`IdentityUserAccountService.erase`) y todo lo demás con la clínica
 *   (`OrganizationPurgeService`, 30 días después de la baja).
 */
export const retention: { data: string; period: string }[] = [
  {
    data: "Datos de la cuenta: nombre, correo, teléfono, usuario y foto, y la copia que guardan DentuX y VorPay",
    period: "Mientras la cuenta esté activa. Si pedís eliminarla, treinta (30) días corridos por si la querés recuperar; después se anonimizan. Si la pedís por WhatsApp o correo, dentro de los 30 días corridos.",
  },
  {
    data: "Contraseña (solo su versión cifrada, nunca el texto)",
    period: "Hasta que la cambies o termine la eliminación de tu cuenta.",
  },
  {
    data: "Sesiones y dispositivos: dirección IP, navegador y dispositivo",
    period: "Hasta 30 días después de que la sesión vence o se cierra.",
  },
  {
    data: "Códigos y enlaces de un solo uso (verificación, recuperación, invitaciones)",
    period: "Vencen entre 10 minutos y 7 días después de emitidos; se borran dentro del día siguiente a su vencimiento.",
  },
  {
    data: "Registros técnicos de uso, con correos y teléfonos enmascarados",
    period: "30 días.",
  },
  {
    data: "Registro de acciones administrativas (quién cambió permisos, accesos o credenciales)",
    period: "2 años.",
  },
  {
    data: "Actividad de seguridad de tu cuenta: inicios de sesión, intentos fallidos, bloqueos y cambios de credenciales, con IP y navegador",
    period: "12 meses.",
  },
  {
    data: "Mensajes enviados y recibidos por la plataforma (correo y WhatsApp)",
    period: "30 días.",
  },
  {
    data: "Google Calendar en DentuX: permiso de acceso a tu cuenta de Google (cifrado)",
    period: "Hasta que desconectes la cuenta.",
  },
  {
    data: "Google Calendar en DentuX: correo e identificador de la cuenta de Google que conectaste",
    period: "Hasta que termine la eliminación de tu cuenta o se borren los datos de la clínica.",
  },
  {
    data: "Google Calendar en DentuX: título, fecha y hora de los eventos del calendario de DentuX",
    period: "Mientras la clínica use DentuX y hasta 30 días después de darla de baja.",
  },
  {
    data: "Constancias de aceptación de estos textos, de autorizaciones a aplicaciones de terceros y de tus preferencias de novedades",
    period: "Mientras la cuenta exista y hasta 5 años después de eliminarla, solo como prueba de lo aceptado.",
  },
  {
    data: "Pagos y comprobantes",
    period: "El plazo que exige la normativa tributaria y contable (hoy, cinco años).",
  },
  {
    data: "Consultas por WhatsApp que no terminan en una contratación",
    period: "Hasta 12 meses desde el último contacto.",
  },
];

/**
 * Cookies que ponen las aplicaciones de SolvorX y DentuX. La landing no pone
 * ninguna, y las de VorPay las cuenta su propia política de privacidad.
 */
export const cookies: {
  name: string;
  where: string;
  purpose: string;
  duration: string;
  kind: "Necesaria" | "Preferencia";
}[] = [
  {
    name: "sx_sso",
    where: "Inicio de sesión de SolvorX",
    purpose: "Mantener tu sesión única, para no pedirte la contraseña en cada aplicación",
    duration: "30 días",
    kind: "Necesaria",
  },
  {
    name: "__Host-sx_account_session",
    where: "Mi cuenta",
    purpose: "Mantener abierta tu sesión en la cuenta",
    duration: "30 días",
    kind: "Necesaria",
  },
  {
    name: "sx_account_bff_txn",
    where: "Mi cuenta",
    purpose: "Proteger el inicio de sesión mientras se completa",
    duration: "10 minutos",
    kind: "Necesaria",
  },
  {
    name: "sx_account_deletion",
    where: "Mi cuenta",
    purpose: "Mostrarte, al pedir la eliminación de tu cuenta, la fecha en que se elimina",
    duration: "10 minutos",
    kind: "Necesaria",
  },
  {
    name: "__Host-sx_console_session",
    where: "Consola interna (solo personal de SolvorX)",
    purpose: "Mantener abierta la sesión en la consola",
    duration: "30 días",
    kind: "Necesaria",
  },
  {
    name: "sx_console_bff_txn",
    where: "Consola interna (solo personal de SolvorX)",
    purpose: "Proteger el inicio de sesión mientras se completa",
    duration: "10 minutos",
    kind: "Necesaria",
  },
  {
    name: "sx_theme",
    where: "Mi cuenta y consola interna",
    purpose: "Recordar si elegiste el tema claro u oscuro",
    duration: "1 año",
    kind: "Preferencia",
  },
  {
    name: "__Host-dentux_org_session",
    where: "DentuX",
    purpose: "Mantener abierta tu sesión en DentuX",
    duration: "30 días",
    kind: "Necesaria",
  },
  {
    name: "dentux_bff_txn",
    where: "DentuX",
    purpose: "Proteger el inicio de sesión mientras se completa",
    duration: "10 minutos",
    kind: "Necesaria",
  },
  {
    name: "dentux_org",
    where: "DentuX",
    purpose: "Recordar en qué clínica estás trabajando",
    duration: "30 días",
    kind: "Necesaria",
  },
  {
    name: "dentux_theme",
    where: "DentuX",
    purpose: "Recordar si elegiste el tema claro u oscuro",
    duration: "1 año",
    kind: "Preferencia",
  },
  {
    name: "dentux_agenda_view",
    where: "DentuX",
    purpose: "Recordar cómo preferís ver la agenda",
    duration: "1 año",
    kind: "Preferencia",
  },
  {
    name: "__Host-dentux_patient_auth",
    where: "Portal del paciente de DentuX",
    purpose: "Mantener abierta tu sesión en el portal",
    duration: "30 días",
    kind: "Necesaria",
  },
  {
    name: "dentux_patient_bff_txn",
    where: "Portal del paciente de DentuX",
    purpose: "Proteger el inicio de sesión mientras se completa",
    duration: "10 minutos",
    kind: "Necesaria",
  },
  {
    name: "dentux_patient_theme",
    where: "Portal del paciente de DentuX",
    purpose: "Recordar si elegiste el tema claro u oscuro",
    duration: "1 año",
    kind: "Preferencia",
  },
  {
    name: "dx_wa_notices_min",
    where: "Portal del paciente de DentuX",
    purpose: "Recordar que minimizaste el aviso de WhatsApp",
    duration: "1 año",
    kind: "Preferencia",
  },
];

/* ======================= Política de Privacidad ======================= */

export const privacyPolicy: LegalDocument = {
  path: legalPaths.privacy,
  title: "Política de Privacidad",
  description: `Cómo ${siteConfig.name} trata los datos personales de quienes usan su sitio, su cuenta y sus aplicaciones, conforme a la ley paraguaya.`,
  summary: `Esta política explica qué datos personales tratamos cuando usás este sitio, tu cuenta de ${siteConfig.name} y las aplicaciones a las que entrás con ella, para qué, con quién los compartimos, cuánto tiempo los guardamos y cómo ejercer tus derechos. Se aplica junto con los <a href="${legalPaths.terms}">Términos y condiciones</a>.`,
  updatedAt,
  sections: [
    {
      id: "responsable",
      title: "1. Quién es el responsable",
      blocks: [
        p(
          `El responsable del tratamiento de tus datos es ${siteConfig.name}:`,
        ),
        list(identification),
        p(
          `Para cualquier tema de privacidad escribinos por ${whatsappLink} o a ${legalEntity.email}.`,
        ),
      ],
    },
    {
      id: "alcance",
      title: "2. A qué se aplica",
      blocks: [
        p("Esta política cubre:"),
        list([
          "El sitio web y las consultas que nos hacés por WhatsApp.",
          `La cuenta de ${siteConfig.name}: el registro, el inicio de sesión y la sección <a href="${accountUrl}">Mi cuenta</a>.`,
          `El inicio de sesión con tu cuenta de ${siteConfig.name} en otras aplicaciones, nuestras o de terceros.`,
          "El checkout donde se pagan nuestros productos.",
          'La conexión opcional de <a href="#google-calendar">Google Calendar en DentuX</a>.',
        ]),
        p(
          `<b>Cuando tratamos datos por cuenta de un cliente</b> —por ejemplo, los pacientes que una clínica carga en DentuX— el responsable es ese cliente, y ${siteConfig.name} actúa como encargado del tratamiento, según el <a href="${legalPaths.dpa}">Acuerdo de encargo de tratamiento de datos</a>. Para ejercer tus derechos sobre esos datos, dirigite al cliente; si nos escribís a nosotros, le trasladamos el pedido.`,
        ),
        p(
          `<b>VorPay</b>, nuestra herramienta de cobranza, tiene además su ${vorpayPrivacyLink("propia política de privacidad")}, que cuenta cómo trata los datos de los comercios y de sus clientes.`,
        ),
      ],
    },
    {
      id: "datos",
      title: "3. Qué datos tratamos",
      blocks: [
        list([
          "<b>Datos de la cuenta:</b> nombre, correo electrónico, nombre de usuario, teléfono (opcional) y foto de perfil, si la cargás.",
          "<b>Credenciales:</b> tu contraseña, que guardamos solo en una versión cifrada que no permite recuperarla.",
          "<b>Datos de uso y seguridad:</b> dirección IP, tipo de navegador y de dispositivo, fecha y hora de cada inicio de sesión, y registros técnicos de las operaciones que hacés.",
          "<b>Datos de pago:</b> nombre, correo, documento de identidad o RUC y teléfono de quien paga, y el detalle de cada pago. No recibimos ni guardamos datos de tarjetas.",
          '<b>Google Calendar, si lo conectás en DentuX:</b> el correo de esa cuenta de Google y los eventos del calendario que crea DentuX. El detalle está en <a href="#google-calendar">la sección 6</a>.',
          "<b>Consultas:</b> lo que nos escribís por WhatsApp o por correo y tus datos de contacto.",
          "<b>Constancias:</b> qué versión de estos textos aceptaste, tu declaración de edad, a qué aplicaciones de terceros autorizaste y qué novedades aceptaste recibir, con la fecha, la hora y la dirección IP de cada una.",
          "<b>Actividad de seguridad:</b> inicios de sesión, intentos fallidos, bloqueos y cambios de contraseña, correo o teléfono, con la dirección IP y el navegador.",
        ]),
        p(
          "No pedimos datos sensibles —como datos de salud, origen étnico, creencias u orientación sexual— para la cuenta. Tampoco tomamos decisiones basadas únicamente en tratamientos automatizados que te produzcan efectos jurídicos o te afecten de forma significativa.",
        ),
      ],
    },
    {
      id: "finalidades",
      title: "4. Para qué los usamos y con qué base legal",
      blocks: [
        table(
          ["Finalidad", "Base legal (Ley N.º 7593/2025, art. 5)"],
          [
            [
              "Crear y mantener tu cuenta, dejarte iniciar sesión y verificar tu correo o tu teléfono",
              "Ejecución del contrato que aceptás al registrarte",
            ],
            [
              "Proteger tu cuenta y la plataforma: bloquear intentos repetidos, detectar accesos indebidos, avisarte de cambios de seguridad e investigar incidentes",
              "Interés legítimo en la seguridad del servicio y de tu cuenta",
            ],
            [
              `Compartir tus datos con una aplicación de ${siteConfig.name} cuando entrás a ella con tu cuenta`,
              "Ejecución del contrato, con los datos que te muestra la pantalla de inicio de sesión",
            ],
            [
              "Compartir tus datos con una aplicación de un tercero cuando entrás a ella con tu cuenta",
              "Tu consentimiento, que te pedimos en la pantalla de inicio de sesión y podés retirar desde Mi cuenta",
            ],
            [
              "Sincronizar tu agenda de DentuX con tu cuenta de Google",
              "Tu consentimiento, que das al conectarla y podés retirar desconectándola",
            ],
            [
              "Guardar constancia de lo que aceptaste y autorizaste",
              "Cumplimiento de obligaciones legales e interés legítimo en poder probarlo",
            ],
            [
              "Cobrar, emitir comprobantes y llevar la contabilidad",
              "Ejecución del contrato y cumplimiento de obligaciones legales tributarias",
            ],
            [
              "Responder tus consultas y preparar propuestas",
              "Medidas precontractuales que nos pedís",
            ],
            [
              "Enviarte novedades o promociones",
              `Tu consentimiento, que das o retirás por canal (correo o WhatsApp) en <a href="${accountUrl}/communications">Mi cuenta → Comunicaciones</a>. Hoy no enviamos comunicaciones de este tipo`,
            ],
          ],
        ),
        p(
          "No vendemos tus datos, no los cedemos con fines publicitarios y no los usamos para fines distintos de los que se indican acá.",
        ),
      ],
    },
    {
      id: "aplicaciones",
      title: `5. Iniciar sesión con ${siteConfig.name}`,
      blocks: [
        p(
          `Tu cuenta de ${siteConfig.name} sirve para entrar a varias aplicaciones. Cuando entrás a una, la pantalla de inicio de sesión te muestra qué aplicación es y qué datos va a recibir —por ejemplo, tu nombre y tu correo—. Solo le compartimos esos datos. DentuX y VorPay guardan una copia de los que reciben, para mostrarte dentro de tu clínica o de tu comercio.`,
        ),
        p(
          `<b>Si la aplicación es de un tercero</b>, antes de compartir nada te mostramos quién es, qué datos va a recibir y los enlaces a su política de privacidad, y te pedimos que lo autorices. Si no lo autorizás, no recibe nada. Ese tercero trata los datos que recibe bajo su propia política y es responsable de ellos.`,
        ),
        p(
          `Podés ver las aplicaciones de terceros que autorizaste y quitarles el acceso cuando quieras desde <a href="${accountUrl}/connected-apps">Mi cuenta → Apps conectadas</a>. Al quitarlo, se cierran tus sesiones en esa aplicación.`,
        ),
      ],
    },
    {
      id: "google-calendar",
      title: "6. Google Calendar en DentuX",
      blocks: [
        p(
          "Si sos profesional y usás DentuX, podés conectar tu cuenta de Google para ver y cargar tus turnos desde el calendario de tu celular. Es opcional: si no la conectás, no recibimos ningún dato de tu cuenta de Google.",
        ),
        p("<b>A qué accedemos.</b>"),
        list([
          "<b>De tu cuenta:</b> el correo y el identificador, para mostrarte cuál conectaste.",
          "<b>De tu calendario:</b> solo el que DentuX crea en tu cuenta. Ahí leemos, creamos, cambiamos y borramos eventos. El permiso que te pedimos no nos deja ver tus otros calendarios.",
        ]),
        p("<b>Para qué lo usamos.</b>"),
        list([
          "Para convertir en turnos los eventos que cargás en ese calendario. Con el título, la fecha y la hora reconocemos al paciente y reservamos el horario.",
          "Para copiar a ese calendario los turnos de DentuX, con el nombre, el teléfono y el correo del paciente y el estado del turno.",
        ]),
        p(
          `No usamos estos datos para publicidad ni para entrenar modelos de inteligencia artificial, y no los vendemos. Nadie de ${siteConfig.name} los lee, salvo que nos lo pidas para ayudarte, que haga falta por seguridad o que lo exija la ley.`,
        ),
        p(
          `<b>Quién más los ve.</b> El equipo de tu clínica que tiene acceso a tu agenda y los proveedores de la sección 7. Lo que copiamos a tu calendario queda en tu cuenta de Google, que lo trata según ${googleLink(googleLinks.privacy, "su propia política de privacidad")}. Si compartís ese calendario, esas personas también ven los datos de los pacientes.`,
        ),
        p(
          "<b>Cuánto tiempo los guardamos.</b> El permiso de acceso se guarda cifrado y se borra al desconectar. El correo de la cuenta de Google, hasta que elimines tu cuenta o se borren los datos de la clínica. El título, la fecha y la hora de los eventos, mientras la clínica use DentuX y hasta 30 días después de darla de baja.",
        ),
        p(
          `<b>Cómo desconectarla.</b> Desde Configuración → Google en DentuX, o desde ${googleLink(googleLinks.connections, "los permisos de tu cuenta de Google")}. El calendario y sus eventos quedan en tu cuenta: podés borrarlos ahí.`,
        ),
        p(
          `El uso que hace DentuX de la información que recibe de las API de Google cumple la ${googleLink(googleLinks.userDataPolicy, "Política de Datos del Usuario de los Servicios de las API de Google")}, incluidos los requisitos de Uso Limitado.`,
        ),
      ],
    },
    {
      id: "destinatarios",
      title: "7. Con quién los compartimos",
      blocks: [
        p(
          "Para prestar el servicio nos apoyamos en proveedores que tratan datos por nuestra cuenta, solo para lo que les encargamos y bajo obligaciones de confidencialidad y seguridad:",
        ),
        table(
          ["Proveedor", "Para qué", "Dónde"],
          subprocessors.map((s) => [s.name, s.purpose, s.region]),
        ),
        p(
          "Además, podemos comunicar datos a autoridades públicas cuando una ley o una orden judicial lo exija.",
        ),
      ],
    },
    {
      id: "transferencias",
      title: "8. Transferencias internacionales",
      blocks: [
        p(
          "Esos proveedores guardan los datos en São Paulo, Brasil, salvo WhatsApp, que Meta procesa en Estados Unidos. Si conectás Google Calendar en DentuX, Google puede procesar los datos de ese calendario en otros países donde tiene servidores. Algunos proveedores son empresas de otros países y pueden acceder a los datos desde allá para mantener el servicio. Esas transferencias se hacen con las garantías que exige el art. 19 de la Ley N.º 7593/2025: los contratos con cada proveedor incluyen cláusulas de protección de datos y medidas de seguridad equivalentes a las de esta política.",
        ),
      ],
    },
    {
      id: "conservacion",
      title: "9. Cuánto tiempo los guardamos",
      blocks: [
        table(
          ["Datos", "Plazo"],
          retention.map((r) => [r.data, r.period]),
        ),
        p(
          "Vencidos esos plazos, los datos se eliminan o se anonimizan, salvo que una ley nos obligue a conservarlos por más tiempo o que hagan falta para defendernos en un reclamo en curso.",
        ),
      ],
    },
    {
      id: "derechos",
      title: "10. Tus derechos y cómo ejercerlos",
      blocks: [
        p("Podés pedirnos en cualquier momento:"),
        list([
          "<b>Acceso:</b> saber qué datos tuyos tratamos y obtener una copia.",
          "<b>Rectificación:</b> corregir datos inexactos o incompletos.",
          `<b>Supresión:</b> que eliminemos tus datos, incluida tu cuenta. Los pasos están en <a href="${legalPaths.accountDeletion}">Eliminar mi cuenta</a>.`,
          "<b>Oposición:</b> que dejemos de tratar tus datos para una finalidad basada en nuestro interés legítimo.",
          "<b>Portabilidad:</b> recibir tus datos en un formato de uso común y legible por máquina.",
          "<b>Retiro del consentimiento:</b> cuando el tratamiento se basa en él, sin que afecte lo hecho antes.",
        ]),
        p(
          `Desde <a href="${accountUrl}">Mi cuenta</a> ya podés ver y corregir los datos de tu perfil, cambiar la contraseña, cerrar tus sesiones abiertas, quitarle el acceso a las aplicaciones de terceros, elegir qué novedades recibir, ver la actividad de seguridad, <b>descargar tus datos</b> y <b>eliminar tu cuenta</b>. Para todo lo demás, escribinos por ${whatsappLink} o a ${legalEntity.email}, desde el correo o el teléfono asociados a tu cuenta. Si no podemos confirmar que el pedido es tuyo, te vamos a pedir que lo verifiques.`,
        ),
        p(
          "Respondemos dentro de los treinta (30) días corridos siguientes a recibir el pedido, sin costo.",
        ),
        p(
          "Si no quedás conforme con la respuesta, podés reclamar ante la Agencia Nacional de Protección de Datos Personales que crea la Ley N.º 7593/2025, y ejercer en cualquier caso la garantía de hábeas data del art. 135 de la Constitución Nacional.",
        ),
      ],
    },
    {
      id: "seguridad",
      title: "11. Seguridad",
      blocks: [
        p("Aplicamos medidas técnicas y organizativas para proteger tus datos, entre ellas:"),
        list([
          "Cifrado de las comunicaciones entre tu navegador y nuestros servidores.",
          "Contraseñas guardadas con un algoritmo de cifrado diseñado para resistir ataques, y bloqueo temporal ante intentos repetidos.",
          "Códigos de verificación de un solo uso, con vencimiento y límite de intentos.",
          "Acceso del personal a los datos limitado por roles, y registro de las acciones administrativas sobre permisos, accesos y credenciales.",
          "Sesiones que podés ver y cerrar en cualquier momento.",
        ]),
        p(
          "Si ocurre un incidente de seguridad que afecte tus datos, lo notificamos a la autoridad de control dentro de las 72 horas de conocerlo y, cuando pueda afectarte, también a vos, con lo que sepamos y las medidas que tomamos (art. 17 de la Ley N.º 7593/2025).",
        ),
      ],
    },
    {
      id: "menores",
      title: "12. Menores de edad",
      blocks: [
        p(
          `Para crear una cuenta hay que tener al menos ${minimumAge} años, y se declara al registrarse. No permitimos cuentas de personas menores de esa edad: si detectamos una, la eliminamos.`,
        ),
        p(
          "Los datos de menores que un cliente carga en sus sistemas —por ejemplo, pacientes de una clínica— son responsabilidad de ese cliente, que debe contar con la autorización de quien ejerza la patria potestad.",
        ),
      ],
    },
    {
      id: "cookies",
      title: "13. Cookies",
      blocks: [
        p(
          `Usamos solo cookies necesarias para que funcionen el inicio de sesión y la cuenta, y algunas de preferencia, como la que recuerda el tema claro u oscuro. No usamos cookies de publicidad ni de analítica. El detalle está en la <a href="${legalPaths.cookies}">Política de Cookies</a>.`,
        ),
      ],
    },
    {
      id: "cambios",
      title: "14. Cambios en esta política",
      blocks: [
        p(
          "La versión vigente es la publicada en esta página, con su fecha de última actualización. Si hacemos un cambio importante —por ejemplo, una finalidad nueva o un proveedor nuevo en otro país— te lo avisamos por correo electrónico o dentro de la cuenta con al menos quince (15) días corridos de anticipación.",
        ),
      ],
    },
  ],
};

/* ======================== Política de Cookies ======================== */

export const cookiePolicy: LegalDocument = {
  path: legalPaths.cookies,
  title: "Política de Cookies",
  description: `Qué cookies usan el sitio y las aplicaciones de ${siteConfig.name} y para qué.`,
  summary: `Una cookie es un archivo pequeño que un sitio guarda en tu navegador. ${siteConfig.name} usa solo las necesarias para que funcionen el inicio de sesión y sus aplicaciones, y algunas de preferencia. Complementa la <a href="${legalPaths.privacy}">Política de Privacidad</a>.`,
  updatedAt: cookiesUpdatedAt,
  sections: [
    {
      id: "cuales",
      title: "1. Qué cookies usamos",
      blocks: [
        table(
          ["Cookie", "Dónde", "Para qué", "Duración", "Tipo"],
          cookies.map((c) => [`<code>${c.name}</code>`, c.where, c.purpose, c.duration, c.kind]),
        ),
        p(
          "Este sitio web —la página de inicio y sus secciones informativas— no guarda ninguna cookie.",
        ),
        p(
          `Las cookies de VorPay están en su ${vorpayPrivacyLink("política de privacidad")}.`,
        ),
        p(
          "DentuX guarda además en tu navegador, sin usar cookies y sin que salga de ahí, algunas ayudas, como la lista de clínicas que abriste hace poco.",
        ),
      ],
    },
    {
      id: "terceros",
      title: "2. Cookies de terceros",
      blocks: [
        p(
          "No usamos cookies de publicidad, de redes sociales ni de analítica, ni dejamos que terceros pongan cookies desde nuestras páginas.",
        ),
      ],
    },
    {
      id: "control",
      title: "3. Cómo controlarlas",
      blocks: [
        p(
          "Podés borrar o bloquear las cookies desde la configuración de tu navegador. Si bloqueás las necesarias, no vas a poder iniciar sesión ni usar tu cuenta. Si borrás las de preferencia, cada aplicación vuelve a mostrarse como viene por defecto.",
        ),
        p(
          "Como solo usamos cookies necesarias y de preferencia, no te mostramos un aviso para aceptarlas. Si algún día sumamos otras, te vamos a pedir tu consentimiento antes de usarlas.",
        ),
      ],
    },
  ],
};
