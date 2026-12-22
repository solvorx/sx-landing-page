# Procedimiento de atención de derechos (interno)

Documento interno: **no se publica**. Cubre los pedidos de acceso, rectificación, supresión, oposición, portabilidad y
retiro del consentimiento (Ley 7593/2025, arts. 26 a 33). El plazo es de **30 días corridos** desde que llega el
pedido, como dice la Política de Privacidad (`/privacidad#derechos`).

- **Responsable:** la persona titular del prestador (`legalEntity` en `src/lib/legal.ts`).
- **Canales de entrada:** WhatsApp y el correo de `legalEntity`. Un pedido que llegue por otro lado se registra igual.
- **Última revisión:** 2026-12-21.

## Lo que la persona ya puede hacer sola (Mi cuenta)

| Derecho | Dónde |
|---|---|
| Acceso y portabilidad | Perfil → Descargar mis datos (JSON) |
| Rectificación | Perfil (nombre, usuario, correo, teléfono) |
| Supresión | Seguridad → Eliminar mi cuenta. Tiene 30 días para recuperarla iniciando sesión |
| Retiro del consentimiento | Comunicaciones (novedades) y Apps conectadas (apps de terceros) |
| Seguridad | Sesiones, Actividad de seguridad, cambio de contraseña |

Si el pedido es sobre algo de esta lista, se responde indicando el camino. Si la persona no puede entrar, se hace por
ella siguiendo los pasos de abajo.

## Pasos

1. **Registrar** el pedido en la tabla de abajo, el mismo día. El plazo corre desde ahí.
2. **Verificar la identidad.** Tiene que escribir desde el correo o el teléfono de la cuenta. Si no, se le manda un
   código a los datos de la cuenta. No se entrega ni se borra nada sin verificar.
3. **Ver en qué rol estamos.**
   - Si los datos son de un cliente (por ejemplo, la ficha de un paciente en una clínica de DentuX), el responsable es
     el cliente: se le traslada el pedido dentro de los 5 días hábiles y se le avisa a la persona.
   - Si son de su cuenta SolvorX, seguimos.
4. **Resolver.**
   - **Acceso o portabilidad:** se genera la exportación con el mismo servicio de Mi cuenta
     (`PersonalDataService.exportForUser`) y se envía al correo verificado.
   - **Rectificación:** se corrige en la consola o en la base, y se deja constancia.
   - **Supresión:** lo mejor es que recupere el acceso (Recuperar contraseña) y la pida ella desde Mi cuenta. Si no puede,
     se deja el pedido hecho como se explica en «Eliminar una cuenta a mano».
   - **Oposición o retiro del consentimiento:** se cambian sus preferencias o se revoca la app.
5. **Responder** por el mismo canal, dentro de los 30 días: qué se hizo, o por qué no (por ejemplo, datos que la ley
   obliga a conservar), y que puede reclamar ante la Agencia Nacional de Protección de Datos Personales.
6. **Cerrar** el registro con la fecha de respuesta.

## Eliminar una cuenta a mano

Solo si la persona no puede entrar y ya se verificó su identidad. No se borra nada a mano: se deja el pedido en la base de
SolvorX y el job diario (`sx-management-process-account-deletions`) hace lo mismo que cuando lo pide ella. Anonimiza su copia
en DentuX y en VorPay, y después la cuenta en SolvorX.

1. **Antes:** si es la única dueña de una clínica o de un comercio, hay que transferirlo o darlo de baja, igual que en Mi
   cuenta. Si es parte del equipo de SolvorX, primero se la quita de la plataforma. Si no, el job no la elimina.
2. **Elegir la fecha:** hasta 20 días después del pedido. El plazo publicado es de 30, y así queda margen si el job tiene que
   reintentar.
3. **Correr esto** en la base de SolvorX, con `psql` y reemplazando el código y la fecha:

   ```sql
   \set codigo 'usr_…'
   \set fecha '2027-01-10'
   BEGIN;
   UPDATE "user"."user" SET status = 'pending_deletion' WHERE code = :'codigo' AND status = 'enabled';
   INSERT INTO "user".account_deletion (code, user_id, scheduled_for)
     SELECT gen_random_uuid(), id, (:'fecha' || ' 23:59:59.999-03')::timestamptz AT TIME ZONE 'UTC'
     FROM "user"."user" WHERE code = :'codigo' AND status = 'pending_deletion';
   UPDATE auth.session SET revoked_at = now() AT TIME ZONE 'UTC'
     WHERE revoked_at IS NULL AND user_id = (SELECT id FROM "user"."user" WHERE code = :'codigo');
   UPDATE auth.refresh_token SET revoked_at = now() AT TIME ZONE 'UTC'
     WHERE revoked_at IS NULL AND user_id = (SELECT id FROM "user"."user" WHERE code = :'codigo');
   UPDATE auth.sso_session SET revoked_at = now() AT TIME ZONE 'UTC'
     WHERE revoked_at IS NULL AND user_id = (SELECT id FROM "user"."user" WHERE code = :'codigo');
   COMMIT;
   ```

   El primer `UPDATE` y el `INSERT` tienen que decir 1. Si el pedido ya existía, da error y no cambia nada.
4. **Avisarle la fecha** por el mismo canal: por este camino no le llega el correo automático. Hasta ese día la puede
   recuperar iniciando sesión.
5. **Al día siguiente de la fecha, confirmar** que `"user".account_deletion` dice `completed`. Si sigue en `pending`,
   `last_error` dice qué la frena. Al tercer intento fallido llega un correo a `ERROR_ALERT_EMAIL`.

## Registro de pedidos

| Fecha de entrada | Canal | Persona (código de cuenta) | Derecho | Rol (responsable o encargado) | Verificada | Respuesta (fecha y resumen) |
|---|---|---|---|---|---|---|
