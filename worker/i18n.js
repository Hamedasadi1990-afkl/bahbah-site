// Text for guests in English, Spanish and Farsi. Owner emails are in English.
import { C } from "./config.js";

export const LANGS = ["en", "es", "fa"];
export const pickLang = (l) => (LANGS.includes(l) ? l : "en");

const WA = C.PHONE;

export const ERR = {
  en: {
    bad_input: "Please check the form and try again.",
    bad_name: "Please enter your name.",
    bad_email: "Please enter a valid email address. We send your confirmation there.",
    bad_phone: "The phone number looks wrong. Leave it empty or use digits only.",
    bad_party: "Choose between 1 and 12 guests.",
    party_too_large: `For groups over ${C.MAX_PARTY}, please message us on WhatsApp at ${WA}.`,
    bad_date: "Choose a valid date.",
    past: `Bookings need at least ${C.LEAD_MINUTES / 60} hours notice. Please choose a later time or message us on WhatsApp at ${WA}.`,
    too_far: `Bookings open up to ${C.MAX_DAYS_AHEAD} days ahead.`,
    closed: `We cannot take online bookings on that date. Please message us on WhatsApp at ${WA}.`,
    bad_time: "Choose one of the available times.",
    duplicate: "You already have a booking for that day and time.",
    too_many_active: "You already have the maximum number of open bookings. Cancel one first or message us on WhatsApp.",
    rate_limited: "Too many attempts. Please try again later or message us on WhatsApp.",
    unavailable: `Online booking is not available right now. Please message us on WhatsApp at ${WA}.`,
    not_found: "Booking not found.",
    bad_token: "This link is not valid.",
    expired: "This request has expired. The guest was asked to contact the restaurant on WhatsApp.",
    finished: "This booking can no longer be changed.",
  },
  es: {
    bad_input: "Revisa el formulario e inténtalo de nuevo.",
    bad_name: "Escribe tu nombre.",
    bad_email: "Escribe un correo válido. Ahí enviamos la confirmación.",
    bad_phone: "El teléfono parece incorrecto. Déjalo vacío o usa solo números.",
    bad_party: "Elige entre 1 y 12 personas.",
    party_too_large: `Para grupos de más de ${C.MAX_PARTY} personas, escríbenos por WhatsApp al ${WA}.`,
    bad_date: "Elige una fecha válida.",
    past: `Las reservas necesitan al menos ${C.LEAD_MINUTES / 60} horas de anticipación. Elige otra hora o escríbenos por WhatsApp al ${WA}.`,
    too_far: `Se puede reservar hasta ${C.MAX_DAYS_AHEAD} días antes.`,
    closed: `No podemos tomar reservas en línea para esa fecha. Escríbenos por WhatsApp al ${WA}.`,
    bad_time: "Elige una de las horas disponibles.",
    duplicate: "Ya tienes una reserva para ese día y hora.",
    too_many_active: "Ya tienes el máximo de reservas abiertas. Cancela una o escríbenos por WhatsApp.",
    rate_limited: "Demasiados intentos. Inténtalo más tarde o escríbenos por WhatsApp.",
    unavailable: `La reserva en línea no está disponible ahora. Escríbenos por WhatsApp al ${WA}.`,
    not_found: "Reserva no encontrada.",
    bad_token: "Este enlace no es válido.",
    expired: "Esta solicitud venció. Se pidió al cliente que contacte al restaurante por WhatsApp.",
    finished: "Esta reserva ya no se puede cambiar.",
  },
  fa: {
    bad_input: "لطفاً فرم را بررسی کنید و دوباره تلاش کنید.",
    bad_name: "لطفاً نام خود را وارد کنید.",
    bad_email: "لطفاً یک ایمیل معتبر وارد کنید. تأییدیه به همان ایمیل ارسال می‌شود.",
    bad_phone: "شماره تلفن درست نیست. آن را خالی بگذارید یا فقط عدد وارد کنید.",
    bad_party: "تعداد نفرات باید بین ۱ تا ۱۲ باشد.",
    party_too_large: `برای گروه‌های بیش از ${C.MAX_PARTY} نفر، در واتساپ پیام بدهید: ${WA}`,
    bad_date: "یک تاریخ معتبر انتخاب کنید.",
    past: `رزرو حداقل ${C.LEAD_MINUTES / 60} ساعت قبل لازم است. ساعت دیگری انتخاب کنید یا در واتساپ پیام بدهید: ${WA}`,
    too_far: `رزرو تا ${C.MAX_DAYS_AHEAD} روز جلوتر ممکن است.`,
    closed: `برای آن تاریخ رزرو آنلاین نداریم. در واتساپ پیام بدهید: ${WA}`,
    bad_time: "یکی از ساعت‌های موجود را انتخاب کنید.",
    duplicate: "برای همان روز و ساعت قبلاً رزرو دارید.",
    too_many_active: "تعداد رزروهای باز شما به حداکثر رسیده است. یکی را لغو کنید یا در واتساپ پیام بدهید.",
    rate_limited: "تلاش‌های زیاد. بعداً دوباره امتحان کنید یا در واتساپ پیام بدهید.",
    unavailable: `رزرو آنلاین فعلاً در دسترس نیست. در واتساپ پیام بدهید: ${WA}`,
    not_found: "رزرو پیدا نشد.",
    bad_token: "این پیوند معتبر نیست.",
    expired: "این درخواست منقضی شده است. به مهمان گفته شد در واتساپ با رستوران تماس بگیرد.",
    finished: "این رزرو دیگر قابل تغییر نیست.",
  },
};

export const OK = {
  en: {
    auto_confirmed: "Your table is confirmed. We sent the details to your email. Check your spam folder if you do not see it.",
    pending: "Request received. The restaurant will confirm by email, usually within 2 hours. Check your spam folder if you do not see our message.",
  },
  es: {
    auto_confirmed: "Tu mesa está confirmada. Enviamos los detalles a tu correo. Revisa la carpeta de spam si no lo ves.",
    pending: "Solicitud recibida. El restaurante confirmará por correo, normalmente en 2 horas. Revisa la carpeta de spam si no ves nuestro mensaje.",
  },
  fa: {
    auto_confirmed: "میز شما تأیید شد. جزئیات به ایمیل شما ارسال شد. اگر ایمیل را ندیدید، پوشه اسپم را بررسی کنید.",
    pending: "درخواست شما دریافت شد. رستوران معمولاً تا ۲ ساعت دیگر از طریق ایمیل تأیید می‌کند. اگر پیامی ندیدید، پوشه اسپم را بررسی کنید.",
  },
};

// Strings for the pages the Worker draws (guest booking page, cancel page, form result without JavaScript).
export const PG = {
  en: {
    booking: "Your booking", status: { auto_confirmed: "Confirmed", confirmed: "Confirmed", pending: "Waiting for the restaurant", declined: "Not confirmed", expired: "Not confirmed in time", cancelled: "Cancelled" },
    date: "Date", time: "Time", guests: "Guests", ref: "Reference", cancel: "Cancel this booking", cancelHelp: "Cancelling frees the table for other guests.",
    cancelled: "Your booking is cancelled. We hope to see you another time.", home: "Back to the website", wa: "Message us on WhatsApp", result: "Booking request", error: "Something went wrong",
  },
  es: {
    booking: "Tu reserva", status: { auto_confirmed: "Confirmada", confirmed: "Confirmada", pending: "Esperando al restaurante", declined: "No confirmada", expired: "No se confirmó a tiempo", cancelled: "Cancelada" },
    date: "Fecha", time: "Hora", guests: "Personas", ref: "Referencia", cancel: "Cancelar esta reserva", cancelHelp: "Al cancelar liberas la mesa para otros clientes.",
    cancelled: "Tu reserva está cancelada. Esperamos verte en otra ocasión.", home: "Volver al sitio", wa: "Escríbenos por WhatsApp", result: "Solicitud de reserva", error: "Algo salió mal",
  },
  fa: {
    booking: "رزرو شما", status: { auto_confirmed: "تأیید شده", confirmed: "تأیید شده", pending: "در انتظار رستوران", declined: "تأیید نشد", expired: "به‌موقع تأیید نشد", cancelled: "لغو شده" },
    date: "تاریخ", time: "ساعت", guests: "تعداد نفرات", ref: "شماره پیگیری", cancel: "لغو این رزرو", cancelHelp: "با لغو رزرو، میز برای مهمانان دیگر آزاد می‌شود.",
    cancelled: "رزرو شما لغو شد. امیدواریم به زودی شما را ببینیم.", home: "بازگشت به وب‌سایت", wa: "پیام در واتساپ", result: "درخواست رزرو", error: "مشکلی پیش آمد",
  },
};

// Guest emails. Each kind has a subject, an intro line and optional extra lines.
export const GM = {
  en: {
    hello: (n) => `Hello ${n},`,
    labels: { date: "Date", time: "Time", guests: "Guests", ref: "Reference", address: "Address", hours: "Hours", notes: "Your notes" },
    address: "Calle Carmen Alto 197, San Blas, Cusco. Blue door, number 197.",
    hours: "Every day, 8 am to 3 pm and 5 to 10 pm.",
    manage: "View or cancel your booking",
    late: `Running late or need to change something? Message us on WhatsApp: ${WA}.`,
    sign: "Bah Bah Persian Garden",
    kinds: {
      confirmed: { subject: (b, d, t) => `Your table at Bah Bah is confirmed: ${d}, ${t}`, intro: "Your table is confirmed. We look forward to seeing you." },
      received: { subject: (b, d, t) => `Booking request received: ${d}, ${t}`, intro: "We received your request. The restaurant will confirm by email, usually within 2 hours. Your table is not confirmed until then." },
      declined: { subject: (b, d, t) => `We could not confirm your booking for ${d}, ${t}`, intro: `Sorry, we could not confirm this booking. Please try another day or time, or message us on WhatsApp: ${WA}.` },
      expired: { subject: (b, d, t) => `Your booking request for ${d}, ${t} was not confirmed`, intro: `We could not confirm your request in time. Please message us on WhatsApp so we can help: ${WA}.` },
      cancelled_owner: { subject: (b, d, t) => `Your booking for ${d}, ${t} was cancelled`, intro: `Sorry, the restaurant had to cancel this booking. Please message us on WhatsApp to arrange another time: ${WA}.` },
      cancelled_guest: { subject: (b, d, t) => `Your booking for ${d}, ${t} is cancelled`, intro: "Your booking is cancelled. We hope to see you another time." },
    },
  },
  es: {
    hello: (n) => `Hola ${n},`,
    labels: { date: "Fecha", time: "Hora", guests: "Personas", ref: "Referencia", address: "Dirección", hours: "Horario", notes: "Tus notas" },
    address: "Calle Carmen Alto 197, San Blas, Cusco. Puerta azul, número 197.",
    hours: "Todos los días, de 8 am a 3 pm y de 5 a 10 pm.",
    manage: "Ver o cancelar tu reserva",
    late: `¿Llegas tarde o necesitas cambiar algo? Escríbenos por WhatsApp: ${WA}.`,
    sign: "Bah Bah Persian Garden",
    kinds: {
      confirmed: { subject: (b, d, t) => `Tu mesa en Bah Bah está confirmada: ${d}, ${t}`, intro: "Tu mesa está confirmada. Te esperamos." },
      received: { subject: (b, d, t) => `Solicitud de reserva recibida: ${d}, ${t}`, intro: "Recibimos tu solicitud. El restaurante confirmará por correo, normalmente en 2 horas. Tu mesa no está confirmada hasta entonces." },
      declined: { subject: (b, d, t) => `No pudimos confirmar tu reserva del ${d}, ${t}`, intro: `Lo sentimos, no pudimos confirmar esta reserva. Prueba otro día u hora, o escríbenos por WhatsApp: ${WA}.` },
      expired: { subject: (b, d, t) => `Tu solicitud de reserva del ${d}, ${t} no fue confirmada`, intro: `No pudimos confirmar tu solicitud a tiempo. Escríbenos por WhatsApp y te ayudamos: ${WA}.` },
      cancelled_owner: { subject: (b, d, t) => `Tu reserva del ${d}, ${t} fue cancelada`, intro: `Lo sentimos, el restaurante tuvo que cancelar esta reserva. Escríbenos por WhatsApp para acordar otro horario: ${WA}.` },
      cancelled_guest: { subject: (b, d, t) => `Tu reserva del ${d}, ${t} está cancelada`, intro: "Tu reserva está cancelada. Esperamos verte en otra ocasión." },
    },
  },
  fa: {
    hello: (n) => `سلام ${n}،`,
    labels: { date: "تاریخ", time: "ساعت", guests: "تعداد نفرات", ref: "شماره پیگیری", address: "نشانی", hours: "ساعت کار", notes: "توضیحات شما" },
    address: "Calle Carmen Alto 197، سان بلاس، کوسکو. در آبی، شماره ۱۹۷.",
    hours: "همه روزه، ۸ صبح تا ۳ بعدازظهر و ۵ عصر تا ۱۰ شب.",
    manage: "مشاهده یا لغو رزرو",
    late: `دیر می‌رسید یا می‌خواهید چیزی را تغییر دهید؟ در واتساپ پیام بدهید: ${WA}`,
    sign: "به‌به پرشین گاردن",
    kinds: {
      confirmed: { subject: (b, d, t) => `میز شما در به‌به تأیید شد: ${d}، ${t}`, intro: "میز شما تأیید شد. منتظر دیدار شما هستیم." },
      received: { subject: (b, d, t) => `درخواست رزرو دریافت شد: ${d}، ${t}`, intro: "درخواست شما دریافت شد. رستوران معمولاً تا ۲ ساعت دیگر از طریق ایمیل تأیید می‌کند. تا آن زمان میز شما تأیید نشده است." },
      declined: { subject: (b, d, t) => `رزرو شما برای ${d}، ${t} تأیید نشد`, intro: `متأسفیم، نتوانستیم این رزرو را تأیید کنیم. لطفاً روز یا ساعت دیگری را امتحان کنید یا در واتساپ پیام بدهید: ${WA}` },
      expired: { subject: (b, d, t) => `درخواست رزرو شما برای ${d}، ${t} تأیید نشد`, intro: `به‌موقع نتوانستیم درخواست شما را تأیید کنیم. لطفاً در واتساپ پیام بدهید تا کمک کنیم: ${WA}` },
      cancelled_owner: { subject: (b, d, t) => `رزرو شما برای ${d}، ${t} لغو شد`, intro: `متأسفیم، رستوران مجبور شد این رزرو را لغو کند. برای هماهنگی زمان دیگر در واتساپ پیام بدهید: ${WA}` },
      cancelled_guest: { subject: (b, d, t) => `رزرو شما برای ${d}، ${t} لغو شد`, intro: "رزرو شما لغو شد. امیدواریم به زودی شما را ببینیم." },
    },
  },
};
