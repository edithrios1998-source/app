# VuelaLatino

Aplicación para vender boletos de avión **por WhatsApp**: el cliente escribe al número de la agencia y el bot de ventas busca vuelos, compara tarifas, toma los datos de los pasajeros, crea la reserva, manda el enlace de pago y envía los boletos al chat cuando se paga. El sitio web es la página de presentación (botón "Comprar por WhatsApp"), la consulta de reservas, la página de regreso del pago y el panel de la agencia; **desde el sitio el público ya no puede reservar** (la API responde 403).

Todos los pagos son **en línea con tarjeta (Stripe)**, por el total al momento de reservar; no hay abonos ni cobro en mostrador. **Sin las claves de Stripe configuradas no se pueden crear reservas** (el sitio muestra los vuelos y avisa que las ventas abrirán pronto). La app no se conecta a los sistemas de reservas de las aerolíneas: los vuelos, horarios y precios los administra la agencia en su panel.

## Pantallas

| Ruta | Para quién | Qué hace |
|---|---|---|
| `/` | Clientes | Presentación: botón "Comprar por WhatsApp" (número de *Precios y plazos*) con demostración animada del chat, pasos de compra, logotipos de las aerolíneas y preguntas frecuentes |
| `/reserva` | Clientes | Consulta la reserva con código + apellido, ve el itinerario y los boletos |
| `/privacidad`, `/terminos` | Clientes | Aviso de privacidad y términos de uso |
| `/personal` | Agencia (no aparece en el menú; se entra directo a la dirección) | Reservas (consultar, ver pagos, corregir datos, asientos, cancelar), **Pagos** (pagos en línea por fecha y forma de pago, CSV), **Calendario** (salidas, vencimientos y cobros por día), **Probar bot** (simulador del chat de WhatsApp), vuelos y horarios, aerolíneas, aeropuertos, precios y plazos, usuarios |

**Idioma (español / inglés):** el sitio público tiene un selector **ES | EN** en el encabezado. Los textos se escriben en español y `public/i18n.js` los traduce al inglés con un diccionario (y patrones para textos con fechas o montos); al agregar un texto nuevo al sitio público, agrega su traducción ahí. La elección se guarda en el navegador y también se puede abrir directo con `?lang=en`. En inglés, el botón de WhatsApp abre el chat con "Hello" (el bot lo entiende), pero el bot responde en español. El panel `/personal` queda solo en español.

## Reglas principales

- **Precio por pasajero:** precio base del vuelo × tarifa (Básica ×1, Clásica ×1.30, Flexible ×1.75), +10 % si faltan menos de 21 días y +25 % si faltan menos de 7.
- **Impuestos y cargos:** porcentaje de impuestos + cargo por servicio por pasajero (configurables).
- **Plazo de pago:** la reserva aparta asientos durante el plazo configurado (1 h por defecto) mientras el cliente paga; si no se paga, vence y libera los asientos.
- **Selección de asientos:** mapa por vuelo (6 por fila); filas 1–3 Preferente, dos filas de salida de emergencia y el resto Estándar. Básica paga cualquier asiento, Clásica tiene el estándar gratis y Flexible todos gratis (precios configurables). Se elige al reservar o después en Mi reserva; con boleto emitido solo se cambia a asientos sin costo adicional o de igual precio.
- **Corrección de datos:** antes de pagar, el cliente corrige pasajeros y contacto desde Mi reserva. Con boleto emitido, el contacto se actualiza al momento y los cambios de pasajeros llegan como solicitud a la pestaña Correcciones de la agencia. En el nombre solo se permiten hasta 3 letras de diferencia después de emitir. La agencia también corrige directamente; todo queda en el historial.
- **Pago:** al confirmar en WhatsApp, el bot manda el enlace de Stripe por el total; los boletos se emiten al confirmarse el pago. Si cierra la página de pago, puede volver a pagar desde Mi reserva antes de que venza el plazo.
- **Vuelos internacionales:** exigen pasaporte para cada pasajero.
- **Hora de llegada:** se calcula con la duración y la diferencia UTC de cada aeropuerto (ajustable en el panel por horario de verano).
- **Estados:** Pendiente de pago → Boleto emitido; o Cancelada / Vencida. Si un pago en línea llega para una reserva vencida sin asientos, cancelada o con monto distinto, queda en *Pagada: requiere revisión* para reembolsar desde Stripe.

Las aerolíneas "Aerolínea Ejemplo" y "Vuelos Demo" y sus horarios son datos de prueba.

## Variables de entorno

| Variable | Uso |
|---|---|
| `DATABASE_URL` | PostgreSQL. Si falta, usa una base en memoria (solo pruebas). |
| `ADMIN_USER` / `ADMIN_PASSWORD` | Crea el primer administrador cuando la base está vacía. |
| `SESSION_SECRET` | Firma de la cookie de sesión. **Obligatoria en producción** (mínimo 32 caracteres); sin ella el servidor no arranca. |
| `PGSSL` | `1` para conectar a Postgres con SSL (URL externa). |
| `STRIPE_SECRET_KEY` | Clave secreta de Stripe (`sk_test_…` para pruebas, `sk_live_…` para cobrar). Sin ella no se pueden crear reservas. |
| `STRIPE_WEBHOOK_SECRET` | Secreto del webhook (`whsec_…`) para confirmar pagos aunque el cliente cierre la ventana. |
| `TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN`, `TWILIO_WHATSAPP_FROM` | Bot de ventas por WhatsApp con Twilio (ver abajo). |
| `WHATSAPP_TOKEN`, `WHATSAPP_PHONE_NUMBER_ID`, `WHATSAPP_APP_SECRET`, `WHATSAPP_VERIFY_TOKEN` | Alternativa: bot con la Cloud API de Meta. |
| `PUBLIC_URL` | URL pública de la app (ej. `https://vuelalatino.onrender.com`) para el regreso desde Stripe. |

## Instalar y correr en local

Requisitos: Node.js 20 o superior.

```bash
npm install
cp .env.example .env   # y llena ADMIN_PASSWORD y SESSION_SECRET
npm start              # http://localhost:3000
```

Sin `DATABASE_URL` usa una base de datos en memoria (se borra al reiniciar). Las variables están descritas en `.env.example`; el archivo `.env` nunca se sube a git.

## Bot de ventas por WhatsApp

El cliente escribe a tu número de WhatsApp y el asistente lo guía: origen → destino → fecha → pasajeros → vuelo → tarifa → datos de cada pasajero → correo → resumen con el total. Al confirmar crea la reserva y manda el **enlace de pago de Stripe por el total** (vence en 1 h). Cuando el pago se confirma, el cliente recibe automáticamente por WhatsApp su confirmación con los números de boleto. También consulta reservas (código + apellido) y permite pagar una pendiente. Comandos: *menú* (empezar de nuevo), *cancelar*, *ayuda*. Las reservas aparecen en el panel con origen "WhatsApp".

Funciona con **Twilio** (recomendado) o con la Cloud API de Meta. Si están las variables de Twilio, se usa Twilio. Con Twilio las opciones llegan como lista numerada y el cliente responde con el número (o escribiendo la opción).

### Sin pago en línea: solicitudes

Si Stripe aún no está configurado, el bot funciona igual hasta el resumen, pero en lugar de cobrar ofrece **Enviar solicitud**: guarda los datos del vuelo, la tarifa, los pasajeros y el número de WhatsApp en la pestaña **Solicitudes** del panel y le dice al cliente que un asesor le escribirá. Desde ahí la agencia abre el chat con el cliente y marca la solicitud como atendida o descartada. En cuanto se ponen las claves de Stripe, el bot vuelve a cobrar al confirmar.

### Probar el bot sin WhatsApp

En el panel, pestaña **Probar bot**, el personal conversa con el asistente en una ventana igual a WhatsApp (botones y listas incluidos). Usa los mismos vuelos, precios y reglas que el bot real, pero **no crea reservas, no cobra y no manda mensajes**: al confirmar muestra lo que recibiría el cliente. Funciona aunque Twilio o Meta aún no estén configurados; cada usuario tiene su propia conversación de prueba (botón ↺ para empezar de nuevo).

### Activarlo con Twilio

1. Crea una cuenta en twilio.com. Para probar puedes usar el **WhatsApp Sandbox** (Messaging → Try it out → Send a WhatsApp message): cada persona que pruebe debe mandar primero la palabra *join …* que indica Twilio.
2. Para vender de verdad registra tu número como **WhatsApp Sender** (Messaging → Senders → WhatsApp senders). Twilio te guía para conectar tu cuenta de Meta Business y verificar el número (no puede estar usándose en la app normal de WhatsApp).
3. En Render (servicio → Environment) agrega:
   - `TWILIO_ACCOUNT_SID`: el *Account SID* (empieza con AC), en la página principal de la consola.
   - `TWILIO_AUTH_TOKEN`: el *Auth Token*, en la misma página. También valida que los mensajes vengan de Twilio.
   - `TWILIO_WHATSAPP_FROM`: tu número de WhatsApp en Twilio con código de país (en el sandbox, `+14155238886`).
   - `PUBLIC_URL`: `https://vuelalatino.onrender.com` (debe ser exacta: Twilio firma cada mensaje con esa dirección).
4. En Twilio, en el número o en el sandbox, en **"When a message comes in"** pon `https://vuelalatino.onrender.com/api/twilio/whatsapp`, método **POST**.
5. Pon el mismo número en *Agencia → Precios y plazos → WhatsApp* para que el botón del sitio abra la conversación.

Twilio cobra por mensaje y Meta cobra por conversación según el país. El aviso de "pago recibido" se manda dentro de la conversación abierta (el enlace de pago vence en 1 h), así que no requiere plantillas aprobadas.

### Alternativa: Cloud API de Meta

Sin variables de Twilio, el bot usa la **Cloud API de Meta**:

1. Crea una cuenta en business.facebook.com y una app en developers.facebook.com con el producto **WhatsApp**.
2. Agrega y verifica el número de la empresa (no puede estar usándose en la app normal de WhatsApp).
3. Crea un **usuario del sistema** con un token permanente con permisos `whatsapp_business_messaging`.
4. En Render (servicio → Environment) agrega:
   - `WHATSAPP_TOKEN`: el token permanente.
   - `WHATSAPP_PHONE_NUMBER_ID`: el *Phone number ID* (no es el número de teléfono).
   - `WHATSAPP_APP_SECRET`: el *App Secret* de la app (Configuración → Básica); valida que los mensajes vengan de Meta.
   - `WHATSAPP_VERIFY_TOKEN`: una palabra secreta que tú inventes.
5. En la app de Meta → WhatsApp → Configuración → Webhook: URL `https://vuelalatino.onrender.com/api/whatsapp/webhook`, el mismo *Verify token*, y suscríbete al campo **messages**.
6. Pon el mismo número en *Agencia → Precios y plazos → WhatsApp* para que el botón del sitio abra la conversación con el bot.

Meta cobra por conversación según el país (las que inicia el cliente tienen tarifa de servicio). Sin estas variables el bot está apagado y el webhook responde 404. Requiere también las claves de Stripe para cobrar.

## Pago en línea (Stripe)

1. Crea una cuenta en stripe.com y copia la clave secreta de **modo de prueba** (Developers → API keys).
2. En Stripe → Developers → Webhooks agrega el endpoint `https://TU-APP/api/stripe/webhook` con los eventos `checkout.session.completed` y `checkout.session.async_payment_succeeded`, y copia su secreto.
3. Pon `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET` y `PUBLIC_URL` en las variables de entorno del servicio.
4. Prueba con la tarjeta 4242 4242 4242 4242 (cualquier fecha futura y CVC). Cuando todo funcione, cambia a las claves `live`.

Los reembolsos se hacen desde el panel de Stripe.

## Seguridad

- **Secretos:** claves y contraseñas solo en variables de entorno (`.env` en local, panel de Render en producción). `.env` y `.env.*` están en `.gitignore`.
- **Validación en el servidor:** toda entrada se valida en la API (tipos, formatos, longitudes máximas, fechas, montos). Cuerpo JSON máximo de 100 KB; las listas tienen tope de registros (`LIMIT`). La app no recibe archivos.
- **XSS:** todo texto del usuario se escapa antes de mostrarse (`esc()`); no hay scripts ni manejadores en línea (el código está en `public/js/`) y se envía una **Content Security Policy** con `script-src 'self'`.
- **SQL:** solo consultas parametrizadas (`$1, $2…`).
- **Permisos:** las rutas `/api/staff/*` exigen sesión del personal y `/api/admin/*` rol de administrador. El cliente solo ve su reserva con código + apellido, con documentos ocultos.
- **Límites de solicitudes por IP:** 300/min en la API; 10 intentos de login por 15 min; 60 consultas de reserva/pago por 15 min; 20 reservas por hora.
- **Encabezados:** HSTS y redirección a HTTPS en producción, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`.
- **CORS:** no se habilita; la API solo responde a este mismo sitio y rechaza solicitudes que cambian datos desde otro origen.
- **Dependencias:** revisar con `npm audit` (0 vulnerabilidades al 25/11/2026).

## Errores, registros y respaldos

- Páginas propias de **404** y **500**; la API responde mensajes en español sin detalles técnicos. Los errores internos se registran en la consola del servidor (logs de Render) con una referencia que también ve el usuario.
- **Respaldo:** en el panel, *Precios y plazos → Descargar respaldo* (solo administradores) baja un JSON con todas las tablas, sin contraseñas. Hazlo con regularidad: la base gratuita de Render **no tiene respaldos automáticos** (los planes de pago sí).
- **Legal:** `/privacidad` (aviso de privacidad) y `/terminos` (términos de uso) son un modelo general; revísalos con un abogado y completa los datos de la empresa. El sitio solo usa una cookie técnica de sesión para el personal, por lo que no requiere aviso de cookies.

## Deploy

Render: Web Service (Node, `npm install` / `npm start`) conectado a este repositorio, más una base PostgreSQL de Render.
