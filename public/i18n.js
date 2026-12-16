// ===== Idioma del sitio público: español (original) o inglés =====
// El HTML y el JavaScript se escriben en español. Este archivo traduce al inglés los textos que se ven
// (y los atributos placeholder, title, aria-label y alt) usando un diccionario y algunos patrones para
// textos con datos. Lo que no está en el diccionario (nombres, códigos, ciudades) se queda igual.
// La elección se guarda en el navegador; ?lang=en o ?lang=es en la dirección también la cambian.
(function () {
  const KEY = 'vl_lang';
  const fromUrl = new URLSearchParams(location.search).get('lang');
  let saved = null;
  try { saved = localStorage.getItem(KEY); } catch (_) {}
  let lang = fromUrl === 'en' || fromUrl === 'es' ? fromUrl : saved === 'en' ? 'en' : 'es';
  if (fromUrl) try { localStorage.setItem(KEY, lang); } catch (_) {}

  const D = {
    // Encabezado, pie y elementos comunes
    'Inicio': 'Home', 'Mi reserva': 'My booking', 'Menú': 'Menu', 'Idioma': 'Language',
    'VuelaLatino, inicio': 'VuelaLatino, home',
    'Contacto:': 'Contact:', 'Aviso de privacidad': 'Privacy notice', 'Términos de uso': 'Terms of use',
    'Escríbenos por WhatsApp': 'Message us on WhatsApp', 'Comprar por WhatsApp': 'Buy on WhatsApp',
    'Consultar mi reserva': 'Check my booking', 'Volver al inicio': 'Back to home',
    'Ocurrió un error. Intenta de nuevo.': 'Something went wrong. Please try again.',
    'VuelaLatino · Boletos de avión': 'VuelaLatino · Plane tickets',
    'Mi reserva · VuelaLatino': 'My booking · VuelaLatino',
    'Aviso de privacidad · VuelaLatino': 'Privacy notice · VuelaLatino',
    'Términos de uso · VuelaLatino': 'Terms of use · VuelaLatino',
    'No encontramos esta página · VuelaLatino': 'Page not found · VuelaLatino',
    'Algo salió mal · VuelaLatino': 'Something went wrong · VuelaLatino',
    'Compra tus boletos de avión por WhatsApp: busca, reserva y paga en minutos.': 'Buy your plane tickets on WhatsApp: search, book and pay in minutes.',
    'Consulta tu reserva de vuelo con tu código y apellido: itinerario, asientos, pagos y boletos.': 'Look up your flight booking with your code and last name: itinerary, seats, payments and tickets.',

    // Inicio
    'Boletos de avión por WhatsApp': 'Plane tickets on WhatsApp',
    'Compra tu vuelo': 'Buy your flight', 'por WhatsApp.': 'on WhatsApp.',
    'Escríbenos, dinos a dónde quieres ir y nuestro asistente te muestra vuelos y precios, aparta tus asientos y te manda el enlace de pago. Tus boletos te llegan al mismo chat.':
      'Message us, tell us where you want to go and our assistant shows you flights and prices, holds your seats and sends you the payment link. Your tickets arrive in the same chat.',
    'WhatsApp muy pronto': 'WhatsApp coming soon',
    'Por qué comprar con nosotros': 'Why buy with us',
    'Pago seguro con Stripe': 'Secure payment with Stripe', 'Boletos al instante': 'Instant tickets', 'Disponible 24/7': 'Available 24/7',
    'en línea': 'online', 'Hola 👋': 'Hi 👋', '¡Hola! ¿A dónde quieres viajar?': 'Hi! Where would you like to go?',
    'De México a Cancún el 15/01, 2 personas': 'Mexico City to Cancún on 01/15, 2 people',
    'Encontré 3 vuelos para ti:': 'I found 3 flights for you:', 'Directo · 2 h 15 min': 'Nonstop · 2 h 15 min',
    '✅ Reserva': '✅ Booking', 'creada.': 'created.', '💳 Paga aquí:': '💳 Pay here:', 'pago seguro': 'secure payment',
    '¡Pago recibido!': 'Payment received!', 'Tus boletos están emitidos.': 'Your tickets have been issued.',
    'Cómo funciona': 'How it works', 'Así de fácil': 'It’s that easy',
    'Todo pasa en una sola conversación, sin descargar apps ni crear cuentas.': 'Everything happens in one conversation, with no apps to download and no accounts to create.',
    'Escribe "Hola"': 'Say "Hello"', 'Abre el chat y elige': 'Open the chat and choose', 'Buscar vuelos': 'Search flights',
    'Elige tu vuelo': 'Choose your flight',
    'Dinos origen, destino, fecha y pasajeros. Te mostramos horarios, tarifas y precio total.': 'Tell us your origin, destination, date and passengers. We show you times, fares and the total price.',
    'Manda tus datos': 'Send your details',
    'Nombre como aparece en tu documento, fecha de nacimiento y correo.': 'Name as it appears on your ID, date of birth and email.',
    'Paga y recibe tus boletos': 'Pay and get your tickets',
    'Pagas con tarjeta en la página segura de Stripe y tus boletos llegan al chat al instante.': 'You pay by card on Stripe’s secure page and your tickets arrive in the chat instantly.',
    'Aerolíneas': 'Airlines', 'Cargando aerolíneas…': 'Loading airlines…',
    'Pronto agregaremos aerolíneas.': 'Airlines coming soon.', 'No se pudieron cargar las aerolíneas.': 'Airlines could not be loaded.',
    'Precio total claro': 'Clear total price',
    'El asistente te muestra impuestos y cargos antes de reservar.': 'The assistant shows you taxes and fees before you book.',
    'Pago seguro con tarjeta': 'Secure card payment',
    'En la página segura de Stripe; nunca te pedimos tu tarjeta por chat.': 'On Stripe’s secure page; we never ask for your card in the chat.',
    'Consulta tu reserva': 'Check your booking', 'Por WhatsApp o aquí con tu código y apellido.': 'On WhatsApp or here with your code and last name.',
    'Dudas': 'Questions', 'Preguntas frecuentes': 'Frequently asked questions',
    '¿Es seguro pagar?': 'Is it safe to pay?',
    'Sí. Pagas en la página segura de Stripe, la misma que usan miles de empresas. Nunca te pedimos los datos de tu tarjeta por chat.':
      'Yes. You pay on Stripe’s secure page, the same one thousands of companies use. We never ask for your card details in the chat.',
    '¿Cuándo recibo mis boletos?': 'When do I get my tickets?',
    'En cuanto se confirma el pago, el asistente te manda al mismo chat tu confirmación con los números de boleto. También puedes consultarla en':
      'As soon as the payment is confirmed, the assistant sends your confirmation with the ticket numbers to the same chat. You can also check it in',
    '¿Cuánto tiempo tengo para pagar?': 'How long do I have to pay?',
    'Tus asientos quedan apartados mientras pagas. El enlace de pago vence en 1 hora; si no se paga, la reserva vence y los asientos se liberan.':
      'Your seats are held while you pay. The payment link expires in 1 hour; if it isn’t paid, the booking expires and the seats are released.',
    '¿Qué documentos necesito?': 'What documents do I need?',
    'Para vuelos nacionales, una identificación oficial. Para vuelos internacionales, cada pasajero necesita pasaporte vigente. Escribe los nombres tal como aparecen en el documento.':
      'For domestic flights, an official photo ID. For international flights, every passenger needs a valid passport. Write names exactly as they appear on the document.',
    '¿Puedo cambiar o cancelar mi vuelo?': 'Can I change or cancel my flight?',
    'Depende de la tarifa. Escríbenos a': 'It depends on the fare. Email us at',
    'con tu código de reserva y te ayudamos.': 'with your booking code and we’ll help you.',
    '¿Listo para volar?': 'Ready to fly?', 'Escríbenos “Hola” y en minutos tienes tu boleto.': 'Send us “Hello” and you’ll have your ticket in minutes.',
    'Escribir ahora': 'Message now', 'o escríbenos al': 'or message us at', 'Escanea con tu celular': 'Scan with your phone',
    'Código QR para abrir el chat de WhatsApp de VuelaLatino': 'QR code to open the VuelaLatino WhatsApp chat',
    'Precios en dólares (USD) por persona. Tarifas sujetas a disponibilidad hasta emitir el boleto.': 'Prices in US dollars (USD) per person. Fares subject to availability until the ticket is issued.',

    // Mi reserva
    'Escribe el código de 6 caracteres y el apellido de cualquier pasajero.': 'Enter the 6-character code and the last name of any passenger.',
    'Código de reserva': 'Booking code', 'Ej. K9MG5S': 'e.g. K9MG5S', 'Apellido': 'Last name', 'Buscar reserva': 'Find booking',
    '¿Cambios o cancelaciones? Escríbenos a': 'Changes or cancellations? Email us at', 'con tu código de reserva.': 'with your booking code.',
    'Confirmando tu pago…': 'Confirming your payment…',
    'Tu pago aún se está procesando. Vuelve a consultar en unos minutos.': 'Your payment is still processing. Check again in a few minutes.',
    'Tus boletos están emitidos. Te recomendamos imprimir o guardar esta página.': 'Your tickets have been issued. We recommend printing or saving this page.',
    'No se completó el pago. Tu reserva sigue apartada hasta que venza: escribe tu apellido para intentar de nuevo.': 'The payment was not completed. Your booking stays on hold until it expires: enter your last name to try again.',
    'Tus asientos': 'Your seats',
    'Con boletos emitidos puedes cambiar a asientos sin costo adicional o de igual precio.': 'With issued tickets you can change to seats at no extra cost or of the same price.',
    'Elige o cambia tus asientos. Si tienen costo, se suma al total de tu reserva.': 'Choose or change your seats. If they have a cost, it is added to your booking total.',
    'Cambiar asientos': 'Change seats', 'Elegir asientos': 'Choose seats',
    '¿Algún dato está mal?': 'Is any information wrong?',
    'Corrige nombres, fecha de nacimiento, documento o datos de contacto.': 'Correct names, date of birth, ID or contact details.',
    'Corregir datos': 'Correct details', 'Historial': 'History',
    'Imprimir boletos': 'Print tickets', 'Imprimir reserva': 'Print booking', 'Comprar otro vuelo': 'Buy another flight',
    'Compartir por WhatsApp': 'Share on WhatsApp', 'Asientos guardados.': 'Seats saved.',
    'Listo: tus datos se corrigieron.': 'Done: your details were corrected.', 'No hubo cambios que guardar.': 'There were no changes to save.',

    // Reserva (boleto)
    'Paga con tarjeta y recibe tus boletos al instante': 'Pay by card and get your tickets instantly',
    'El pago se hace en la página segura de Stripe; no guardamos los datos de tu tarjeta.': 'Payment is made on Stripe’s secure page; we don’t store your card details.',
    'Abriendo pago seguro…': 'Opening secure payment…',
    'El pago en línea no está disponible en este momento. Intenta más tarde, antes de que venza tu reserva.': 'Online payment is not available right now. Try again later, before your booking expires.',
    '; si no se paga a tiempo, la reserva se cancela y los asientos se liberan.': '; if it isn’t paid on time, the booking is cancelled and the seats are released.',
    'Recibimos tu pago, pero la reserva necesita revisión (por ejemplo, venció antes de completarse el pago). La agencia te contactará para emitir tu boleto o reembolsarte.':
      'We received your payment, but the booking needs review (for example, it expired before the payment was completed). The agency will contact you to issue your ticket or refund you.',
    'Pagado con': 'Paid with', '; tus boletos están emitidos.': '; your tickets have been issued.',
    'Ida': 'Outbound', 'Regreso': 'Return', 'Sencillo': 'One way', 'Directo': 'Nonstop', 'Sin escalas': 'Nonstop',
    'Fecha': 'Date', 'Vuelo': 'Flight', 'Tarifa': 'Fare', 'Equipaje': 'Baggage', 'Solo personal': 'Personal item only',
    'Pasajeros · Asiento': 'Passengers · Seat', 'Documenta 2 h antes (nacional) o 3 h (internacional).': 'Check in 2 h before (domestic) or 3 h (international).',
    'Boleto pendiente de emisión.': 'Ticket pending issue.', 'Pasajeros': 'Passengers', 'Nombre': 'Name', 'Nacimiento': 'Birth date',
    'Documento': 'ID', 'Asientos': 'Seats', 'Boleto': 'Ticket', 'Al documentar': 'At check-in', 'Pendiente': 'Pending',
    'Detalle del precio': 'Price details', 'Impuestos y cargos': 'Taxes and fees', 'Selección de asientos': 'Seat selection',
    'Pagos': 'Payments', 'Forma de pago': 'Payment method', 'Monto': 'Amount', 'Pagado': 'Paid', 'En línea': 'Online',
    'Pendiente de pago': 'Awaiting payment', 'Boleto emitido': 'Ticket issued', 'Cancelada': 'Cancelled',
    'Vencida (no se pagó a tiempo)': 'Expired (not paid on time)', 'Pagada: requiere revisión': 'Paid: needs review',
    'Corrección de datos': 'Details correction', 'Básica': 'Basic', 'Clásica': 'Classic', 'Flexible': 'Flexible',
    'Tarjeta en línea (Stripe)': 'Online card (Stripe)', 'Tarjeta (Stripe)': 'Card (Stripe)',

    // Asientos
    'Cargando mapa…': 'Loading seat map…', 'Cerrar': 'Close', '◄ SALIDA': '◄ EXIT', 'SALIDA ►': 'EXIT ►',
    'Ocupado': 'Taken', 'Sin costo': 'Free', 'Elegir': 'Choose', 'Preferente': 'Preferred', 'Estándar': 'Standard',
    'Salida de emergencia (más espacio)': 'Emergency exit (extra legroom)', 'Salida emergencia': 'Emergency exit',

    // Corrección de datos
    'Solicitudes de corrección': 'Correction requests', 'En revisión': 'Under review', 'Aprobada': 'Approved', 'Rechazada': 'Rejected',
    'Respuesta de la agencia:': 'Agency response:',
    'Tus boletos ya están emitidos: los cambios de pasajeros se envían como': 'Your tickets are already issued: passenger changes are sent as a',
    'solicitud': 'request',
    'a la agencia, que la revisa. En el nombre solo se pueden corregir hasta 3 letras (errores de escritura). Los datos de contacto se actualizan de inmediato.':
      'to the agency, which reviews it. Only up to 3 letters of a name can be corrected (typos). Contact details are updated immediately.',
    'Tu reserva aún no está pagada: los cambios se guardan de inmediato.': 'Your booking isn’t paid yet: changes are saved immediately.',
    'Vuelo internacional: el documento debe ser pasaporte.': 'International flight: the ID must be a passport.',
    'Nombre(s)': 'First name(s)', 'Apellido(s)': 'Last name(s)', 'Fecha de nacimiento': 'Date of birth', 'Sexo': 'Sex',
    'Prefiero no decir': 'Prefer not to say', 'Femenino': 'Female', 'Masculino': 'Male', 'No binario': 'Non-binary',
    'Nacionalidad': 'Nationality', 'Número de documento': 'ID number', 'Tipo de documento': 'ID type',
    'Pasaporte': 'Passport', 'Cédula de identidad': 'National ID card', 'Otro documento oficial': 'Other official ID',
    'Contacto': 'Contact', 'Correo': 'Email', 'Teléfono': 'Phone', 'Motivo de la corrección *': 'Reason for the correction *',
    'Ej. el apellido lleva acento, la fecha de nacimiento estaba mal': 'e.g. the last name has an accent, the date of birth was wrong',
    'Cancelar': 'Cancel', 'Enviar solicitud': 'Send request', 'Guardar cambios': 'Save changes',

    // Tarifas
    '1 artículo personal (bolso o mochila bajo el asiento)': '1 personal item (bag or backpack under the seat)',
    'Asiento asignado al documentar (o elígelo con costo)': 'Seat assigned at check-in (or choose one for a fee)',
    'Maleta de mano': 'Carry-on bag', 'Maleta documentada': 'Checked bag', 'Cambios': 'Changes',
    'Artículo personal + maleta de mano 10 kg': 'Personal item + 10 kg carry-on', '1 maleta documentada de 23 kg': '1 checked bag of 23 kg',
    'Asiento estándar sin costo': 'Free standard seat', 'Cambios con cargo': 'Changes for a fee', 'Reembolso': 'Refund',
    '2 maletas documentadas de 23 kg': '2 checked bags of 23 kg', 'Cualquier asiento sin costo': 'Any seat free of charge',
    'Cambios sin cargo': 'Free changes', 'Reembolso con cargo': 'Refund for a fee', 'Abordaje prioritario': 'Priority boarding',
    '. El pago se hace en la página segura de Stripe; no guardamos los datos de tu tarjeta.': '. Payment is made on Stripe’s secure page; we don’t store your card details.',
    'Hola': 'Hello', 'Hola VuelaLatino, quiero información sobre un vuelo.': 'Hi VuelaLatino, I’d like information about a flight.',
    'Desde, por persona': 'From, per person', 'por persona': 'per person',

    // Mensajes del servidor
    'No encontramos una reserva con ese código y apellido.': 'We couldn’t find a booking with that code and last name.',
    'Demasiados intentos. Espera 15 minutos.': 'Too many attempts. Wait 15 minutes.',
    'No se pudo conectar con el procesador de pagos. Intenta de nuevo en unos minutos.': 'Could not connect to the payment processor. Try again in a few minutes.',
    'Reserva no encontrada.': 'Booking not found.', 'No encontramos la reserva.': 'We couldn’t find the booking.',
    'Vuelo inválido.': 'Invalid flight.', 'Ese vuelo ya salió.': 'That flight has already departed.', 'Vuelo no disponible.': 'Flight not available.',
    'Con los boletos ya emitidos solo se puede cambiar a asientos sin costo adicional (o de igual precio).': 'With tickets already issued, you can only change to seats at no extra cost (or of the same price).',
    'Escribe el nombre de contacto.': 'Enter the contact name.', 'Correo de contacto inválido.': 'Invalid contact email.',
    'Teléfono de contacto inválido.': 'Invalid contact phone.', 'Explica brevemente el motivo de la corrección.': 'Briefly explain the reason for the correction.',
    'Esta reserva no tiene monto por pagar.': 'This booking has no amount due.', 'Sesión de pago inválida.': 'Invalid payment session.',
    'No encontramos ese pago.': 'We couldn’t find that payment.',

    // Páginas de error
    'No encontramos esta página': 'We couldn’t find this page',
    'El enlace puede estar mal escrito o la página ya no existe.': 'The link may be mistyped or the page no longer exists.',
    'Algo salió mal': 'Something went wrong',
    'Tuvimos un problema al cargar esta página. Intenta de nuevo en unos minutos; si continúa, escríbenos a': 'We had a problem loading this page. Try again in a few minutes; if it continues, email us at',

    // Aviso de privacidad
    'Última actualización: 25 de noviembre de 2026': 'Last updated: November 25, 2026',
    'En VuelaLatino (“la agencia”) cuidamos los datos personales que nos compartes para reservar y emitir boletos de avión. Este aviso explica qué datos pedimos, para qué los usamos y cómo puedes ejercer tus derechos.':
      'At VuelaLatino (“the agency”) we take care of the personal data you share with us to book and issue plane tickets. This notice explains what data we ask for, what we use it for and how you can exercise your rights.',
    '1. Datos que recopilamos': '1. Data we collect',
    'De cada pasajero:': 'For each passenger:',
    'nombre(s), apellido(s), fecha de nacimiento, sexo (opcional), nacionalidad, tipo y número de documento de viaje.': 'first name(s), last name(s), date of birth, sex (optional), nationality, travel document type and number.',
    'De contacto:': 'Contact:', 'nombre, correo electrónico y teléfono.': 'name, email and phone.',
    'Si nos escribes por WhatsApp:': 'If you message us on WhatsApp:', 'tu número y los mensajes de la conversación con nuestro asistente.': 'your number and the messages of the conversation with our assistant.',
    'De la reserva:': 'About the booking:', 'vuelos, asientos, pagos realizados y solicitudes de corrección.': 'flights, seats, payments made and correction requests.',
    'Pagos con tarjeta:': 'Card payments:', 'se hacen en la página segura de nuestro procesador de pagos (Stripe).': 'are made on the secure page of our payment processor (Stripe).',
    'No recibimos ni guardamos los datos de tu tarjeta': 'We do not receive or store your card details', '; solo una referencia del pago.': '; only a payment reference.',
    '2. Para qué los usamos': '2. What we use it for',
    'Reservar, emitir y administrar tus boletos de avión, asientos y cambios.': 'Booking, issuing and managing your plane tickets, seats and changes.',
    'Registrar tus pagos y avisarte sobre tu reserva.': 'Recording your payments and keeping you informed about your booking.',
    'Atender tus solicitudes de corrección de datos.': 'Handling your data correction requests.',
    'Cumplir con requisitos de las aerolíneas y autoridades migratorias para viajar.': 'Meeting airline and immigration authority requirements for travel.',
    'No usamos tus datos para publicidad de terceros ni los vendemos.': 'We do not use your data for third-party advertising and we do not sell it.',
    '3. Con quién los compartimos': '3. Who we share it with',
    'Con las': 'With the', 'aerolíneas': 'airlines', 'que operan tus vuelos, para emitir los boletos.': 'that operate your flights, to issue the tickets.',
    'Con el': 'With the', 'procesador de pagos': 'payment processor', '(Stripe), cuando pagas en línea.': '(Stripe), when you pay online.',
    'Con': 'With', 'y': 'and', ', que transmiten los mensajes si reservas o consultas por WhatsApp.': ', which carry the messages if you book or ask questions on WhatsApp.',
    'Con autoridades, solo cuando la ley lo exija.': 'With authorities, only when required by law.',
    '4. Cuánto tiempo los guardamos': '4. How long we keep it',
    'Mientras la reserva esté vigente y el tiempo que exijan las obligaciones fiscales y legales aplicables. Después se eliminan o se anonimizan.':
      'While the booking is active and for as long as applicable tax and legal obligations require. After that it is deleted or anonymized.',
    '5. Cómo los protegemos': '5. How we protect it',
    'El sitio usa conexión cifrada (HTTPS). En la consulta en línea los números de documento se muestran ocultos, y solo el personal autorizado de la agencia, con usuario y contraseña, puede ver los datos completos.':
      'The site uses an encrypted connection (HTTPS). In the online lookup, ID numbers are partly hidden, and only authorized agency staff, with a username and password, can see the full data.',
    '6. Cookies': '6. Cookies', 'El sitio': 'The site', 'no usa cookies de publicidad ni de seguimiento': 'does not use advertising or tracking cookies',
    '. Solo el panel interno de la agencia usa una cookie técnica de sesión, necesaria para que el personal inicie sesión. Las fuentes tipográficas se cargan desde Google Fonts.':
      '. Only the agency’s internal panel uses a technical session cookie, needed for staff to sign in. Fonts are loaded from Google Fonts.',
    '7. Tus derechos': '7. Your rights', 'Puedes pedir': 'You can request',
    'acceso, rectificación, cancelación u oposición': 'access, rectification, cancellation or objection',
    'al uso de tus datos (derechos ARCO), o revocar tu consentimiento. Puedes corregir muchos datos tú mismo en': 'to the use of your data (ARCO rights), or withdraw your consent. You can correct many details yourself in',
    '; para lo demás, escríbenos a': '; for anything else, email us at',
    '8. Contacto': '8. Contact', 'Para cualquier duda sobre tus datos personales escríbenos a': 'For any questions about your personal data, email us at',
    '9. Cambios a este aviso': '9. Changes to this notice',
    'Si cambiamos este aviso publicaremos la nueva versión en esta página con su fecha de actualización.': 'If we change this notice, we will publish the new version on this page with its update date.',

    // Términos de uso
    'Última actualización: 1 de diciembre de 2026': 'Last updated: December 1, 2026',
    'Al reservar o comprar boletos con VuelaLatino aceptas estas condiciones. Las reservas se hacen por WhatsApp con nuestro asistente de ventas; al confirmar tu reserva en el chat aceptas estos términos y el aviso de privacidad.':
      'By booking or buying tickets with VuelaLatino you accept these terms. Bookings are made on WhatsApp with our sales assistant; by confirming your booking in the chat you accept these terms and the privacy notice.',
    '1. Reservas y plazo de pago': '1. Bookings and payment deadline',
    'Una reserva aparta asientos durante el plazo indicado al reservar. Si no se paga a tiempo, vence y los asientos se liberan. Los precios pueden cambiar hasta que se emite el boleto.':
      'A booking holds seats for the period shown when booking. If it isn’t paid on time, it expires and the seats are released. Prices may change until the ticket is issued.',
    '2. Pagos': '2. Payments',
    'Los pagos se hacen solo en línea con tarjeta, en la página segura de nuestro procesador de pagos.': 'Payments are made only online by card, on the secure page of our payment processor.',
    'El total de la reserva se cobra al momento de reservar. Los boletos se emiten en cuanto se confirma el pago.': 'The booking total is charged at the time of booking. Tickets are issued as soon as the payment is confirmed.',
    'Si una reserva pagada se cancela, el reembolso depende de la tarifa y de la política vigente.': 'If a paid booking is cancelled, the refund depends on the fare and the policy in force.',
    '3. Datos de los pasajeros': '3. Passenger details',
    'Eres responsable de que los nombres y documentos coincidan exactamente con los documentos de viaje, y de contar con pasaporte, visas y demás requisitos del destino. Después de emitir el boleto, las correcciones de nombre están limitadas a errores de escritura menores.':
      'You are responsible for making sure names and IDs match your travel documents exactly, and for having a passport, visas and any other requirements of the destination. After the ticket is issued, name corrections are limited to minor typos.',
    '4. Tarifas, cambios y equipaje': '4. Fares, changes and baggage',
    'Cada tarifa (Básica, Clásica, Flexible) incluye lo que se indica al elegirla. Los cambios, cancelaciones y reembolsos dependen de la tarifa y de las reglas de la aerolínea. Los asientos con costo se cobran por pasajero y vuelo.':
      'Each fare (Basic, Classic, Flexible) includes what is shown when you choose it. Changes, cancellations and refunds depend on the fare and the airline’s rules. Paid seats are charged per passenger and flight.',
    '5. Responsabilidad': '5. Liability',
    'VuelaLatino actúa como agencia intermediaria. La operación de los vuelos (horarios, retrasos, cancelaciones) es responsabilidad de cada aerolínea.':
      'VuelaLatino acts as an intermediary agency. Flight operations (schedules, delays, cancellations) are the responsibility of each airline.',
    '6. Contacto': '6. Contact',
    'Para cambios, cancelaciones, reembolsos o cualquier duda sobre tu reserva, escríbenos a': 'For changes, cancellations, refunds or any questions about your booking, email us at',
    '7. Privacidad': '7. Privacy', 'El uso de tus datos se describe en el': 'The use of your data is described in the',
  };

  const FARE = { 'Básica': 'Basic', 'Clásica': 'Classic', 'Flexible': 'Flexible' };
  const tw = (s) => D[s] || s;
  const plural = (n, one, many) => (Number(n) === 1 ? one : many);
  // Textos con datos (fechas, montos, códigos).
  const PATTERNS = [
    [/^Creada (.+) · (\d+) pasajeros?$/, (d, n) => `Created ${d} · ${n} ${plural(n, 'passenger', 'passengers')}`],
    [/^Paga con tarjeta antes de (.+)$/, (d) => `Pay by card before ${d}`],
    [/^el (.+); tus boletos están emitidos\.$/, (d) => `on ${d}; your tickets have been issued.`],
    [/^Pagar (\$[\d,.]+)$/, (m) => `Pay ${m}`],
    [/^¡Quedan (\d+) asientos!$/, (n) => `Only ${n} seats left!`],
    [/^Total (\d+) pax: (.+)$/, (n, m) => `Total ${n} pax: ${m}`],
    [/^Elegir (.+)$/, (f) => `Choose ${tw(f)}`],
    [/^Sin cambios \(termina en (.+)\)$/, (x) => `No changes (ends in ${x})`],
    [/^Guardar asientos (.+)$/, (r) => `Save seats ${r}`],
    [/^Quitar asiento de (.*)$/, (n) => `Remove seat for ${n}`],
    [/^Asiento (\w+)( ocupado)?$/, (s, o) => `Seat ${s}${o ? ' (taken)' : ''}`],
    [/^(\w+) · (.+) · (.+)$/, (s, t, p) => (D[t] ? `${s} · ${D[t]} · ${tw(p)}` : null)],
    [/^Pasajero (\d+)(?: · Boleto (.+))?$/, (n, t) => `Passenger ${n}${t ? ' · Ticket ' + t : ''}`],
    [/^(.+) → (.+) · (Básica|Clásica|Flexible) × (\d+)$/, (a, b, f, n) => `${a} → ${b} · ${FARE[f]} × ${n}`],
    [/^(.+) · (Básica|Clásica|Flexible)$/, (a, f) => `${a} · ${FARE[f]}`],
    [/^Contacto: (.+)$/, (x) => `Contact: ${x}`],
    [/^Motivo: (.+)$/, (x) => `Reason: ${x}`],
    [/^(· )?(.+):$/, (sep, l) => (D[l] ? `${sep || ''}${D[l]}:` : null)],
    [/^(.+) ·$/, (x) => (D[x] ? `${D[x]} ·` : null)],
    [/^Hola VuelaLatino, tengo una duda sobre mi reserva (\w+)\.$/, (c) => `Hi VuelaLatino, I have a question about my booking ${c}.`],
    [/^Asientos guardados\. Nuevo total: (.+)$/, (m) => `Seats saved. New total: ${m}`],
    [/^Enviamos (\d+) solicitud(?:es)? de corrección a la agencia\. Verás la respuesta en esta página\.( Tus datos de contacto ya se actualizaron\.)?$/,
      (n, c) => `We sent ${n} correction ${plural(n, 'request', 'requests')} to the agency. You’ll see the response on this page.${c ? ' Your contact details have already been updated.' : ''}`],
    [/^La reserva está "(.+)"(.*)$/, (s, rest) => `The booking is "${tw(s)}"${rest.includes('corregir') ? ' and can no longer be corrected.' : '.'}`],
    [/^Esta reserva está "(.+)" y no se puede pagar\.$/, (s) => `This booking is "${tw(s)}" and can’t be paid.`],
  ];

  const norm = (s) => s.replace(/\s+/g, ' ').trim();
  function tr(s) {
    const k = norm(s);
    if (!k) return null;
    if (D[k] !== undefined) return D[k];
    for (const [re, fn] of PATTERNS) {
      const m = k.match(re);
      if (m) { const r = fn(...m.slice(1)); if (r != null) return r; }
    }
    return null;
  }
  const keepSpaces = (orig, t) => orig.match(/^\s*/)[0] + t + orig.match(/\s*$/)[0];

  // Cada nodo guarda su texto original (__es) y su traducción (__en) para poder cambiar de idioma sin recargar.
  function doText(n) {
    if (n.__es === undefined || (n.data !== n.__es && n.data !== n.__en)) { n.__es = n.data; n.__en = undefined; }
    if (lang === 'en') {
      if (n.__en === undefined) { const t = tr(n.__es); n.__en = t == null ? null : keepSpaces(n.__es, t); }
      const want = n.__en == null ? n.__es : n.__en;
      if (n.data !== want) n.data = want;
    } else if (n.data !== n.__es) n.data = n.__es;
  }
  const ATTRS = ['placeholder', 'title', 'aria-label', 'alt'];
  function doAttr(el, a) {
    const v = el.getAttribute(a);
    if (v == null) return;
    const o = (el.__i18n = el.__i18n || {});
    if (!o[a] || (v !== o[a].es && v !== o[a].en)) o[a] = { es: v, en: undefined };
    if (lang === 'en' && o[a].en === undefined) o[a].en = tr(v);
    const want = lang === 'en' && o[a].en != null ? o[a].en : o[a].es;
    if (v !== want) el.setAttribute(a, want);
  }
  const SKIP = /^(SCRIPT|STYLE|NOSCRIPT|TEXTAREA|svg)$/i;
  function walk(root) {
    if (root.nodeType === 3) { if (!root.parentElement || !SKIP.test(root.parentElement.tagName)) doText(root); return; }
    if (root.nodeType !== 1 || SKIP.test(root.tagName) || root.closest('[data-no-i18n]')) return;
    const it = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {
      acceptNode: (n) => (n.nodeType === 1 && (SKIP.test(n.tagName) || n.hasAttribute('data-no-i18n')) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT),
    });
    for (let n = root; n; n = it.nextNode()) {
      if (n.nodeType === 3) doText(n);
      else ATTRS.forEach((a) => n.hasAttribute(a) && doAttr(n, a));
    }
  }
  function metaDesc() {
    const m = document.querySelector('meta[name="description"]');
    if (!m) return;
    m.__es = m.__es || m.content;
    m.content = lang === 'en' ? tr(m.__es) || m.__es : m.__es;
  }
  function apply() {
    document.documentElement.lang = lang;
    walk(document.head.querySelector('title') || document.head);
    metaDesc();
    walk(document.body);
    document.querySelectorAll('.lang-sw button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
  }

  new MutationObserver((list) => {
    for (const m of list) {
      if (m.type === 'childList') m.addedNodes.forEach(walk);
      else if (m.type === 'characterData') { const p = m.target.parentElement; if (p && !SKIP.test(p.tagName) && !p.closest('[data-no-i18n]')) doText(m.target); }
      else if (m.type === 'attributes' && !m.target.closest('[data-no-i18n]')) doAttr(m.target, m.attributeName);
    }
  }).observe(document.documentElement, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });

  window.I18N = {
    get lang() { return lang; },
    t: (s) => (lang === 'en' ? tr(s) ?? s : s),
    set(l) {
      if (l !== 'en' && l !== 'es') return;
      lang = l;
      try { localStorage.setItem(KEY, l); } catch (_) {}
      apply();
      document.dispatchEvent(new CustomEvent('langchange', { detail: l }));
    },
  };
  document.addEventListener('click', (e) => { const b = e.target.closest('.lang-sw button[data-lang]'); if (b) window.I18N.set(b.dataset.lang); });
  if (document.body) apply(); else document.addEventListener('DOMContentLoaded', apply);
})();
