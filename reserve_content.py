"""Copy for the booking pages (en/es/fa). Rules live in worker/config.js."""
SLOTS = [f"{h:02d}:{m}" for h in range(8, 15) for m in ("00", "30") if not (h == 14 and m == "30")] + [f"{h:02d}:{m}" for h in range(17, 22) for m in ("00", "30") if not (h == 21 and m == "30")]
RPATH = {"en": "/reserve/", "es": "/es/reservar/", "fa": "/fa/reserve/"}
RS = {
"en": dict(
 book="Book a table", title="Book a table | Bah Bah Persian Garden",
 desc="Book a table at Bah Bah Persian Garden in San Blas, Cusco. Parties of 1 to 4 are confirmed instantly by email. Larger groups need the owner's confirmation.",
 h1="Book a table", lead="Parties of 1 to 4 are confirmed instantly. Parties of 5 to 12 are confirmed by the owner, usually within 2 hours. Larger groups: message us on WhatsApp.",
 date="Date", party="Guests", time="Time", name="Your name", email="Email", email_help="We send your confirmation here.", phone="Phone or WhatsApp (optional)",
 lang_l="Language of the confirmation email", notes="Allergies or special requests (optional)", send="Request booking", sending="Sending",
 pick_date="Choose a date to see times.", loading="Loading times", instant="confirmed instantly", approval="owner confirms", none="No times left on this day.",
 back="Back to the website", wa="Or message us on WhatsApp", hours="Open every day, 8 am to 3 pm and 5 to 10 pm. Last booking one hour before closing.",
 noscript="Times are checked when you send the form.", fail="Could not send the booking. Message us on WhatsApp.", sent="Request sent"),
"es": dict(
 book="Reservar mesa", title="Reservar mesa | Bah Bah Persian Garden",
 desc="Reserva una mesa en Bah Bah Persian Garden, San Blas, Cusco. Grupos de 1 a 4 personas se confirman al instante por correo. Grupos mayores requieren confirmación del dueño.",
 h1="Reservar mesa", lead="Los grupos de 1 a 4 personas se confirman al instante. Los de 5 a 12 los confirma el dueño, normalmente en 2 horas. Grupos mayores: escríbenos por WhatsApp.",
 date="Fecha", party="Personas", time="Hora", name="Tu nombre", email="Correo", email_help="Aquí enviamos la confirmación.", phone="Teléfono o WhatsApp (opcional)",
 lang_l="Idioma del correo de confirmación", notes="Alergias o pedidos especiales (opcional)", send="Solicitar reserva", sending="Enviando",
 pick_date="Elige una fecha para ver las horas.", loading="Cargando horas", instant="confirmación inmediata", approval="confirma el dueño", none="No quedan horas este día.",
 back="Volver al sitio", wa="O escríbenos por WhatsApp", hours="Abierto todos los días, de 8 am a 3 pm y de 5 a 10 pm. Última reserva una hora antes del cierre.",
 noscript="Las horas se verifican al enviar el formulario.", fail="No se pudo enviar la reserva. Escríbenos por WhatsApp.", sent="Solicitud enviada"),
"fa": dict(
 book="رزرو میز", title="رزرو میز | به‌به پرشین گاردن",
 desc="در به‌به پرشین گاردن، سان بلاس کوسکو، میز رزرو کنید. گروه‌های ۱ تا ۴ نفره فوراً از طریق ایمیل تأیید می‌شوند. گروه‌های بزرگ‌تر با تأیید صاحب رستوران.",
 h1="رزرو میز", lead="گروه‌های ۱ تا ۴ نفره فوراً تأیید می‌شوند. گروه‌های ۵ تا ۱۲ نفره را صاحب رستوران معمولاً تا ۲ ساعت تأیید می‌کند. برای گروه‌های بزرگ‌تر در واتساپ پیام بدهید.",
 date="تاریخ", party="تعداد نفرات", time="ساعت", name="نام شما", email="ایمیل", email_help="تأییدیه به این ایمیل ارسال می‌شود.", phone="تلفن یا واتساپ (اختیاری)",
 lang_l="زبان ایمیل تأییدیه", notes="حساسیت یا درخواست ویژه (اختیاری)", send="درخواست رزرو", sending="در حال ارسال",
 pick_date="برای دیدن ساعت‌ها یک تاریخ انتخاب کنید.", loading="در حال بارگذاری ساعت‌ها", instant="تأیید فوری", approval="با تأیید صاحب رستوران", none="در این روز ساعتی باقی نمانده است.",
 back="بازگشت به وب‌سایت", wa="یا در واتساپ پیام بدهید", hours="همه روزه باز است، ۸ صبح تا ۳ بعدازظهر و ۵ عصر تا ۱۰ شب. آخرین رزرو یک ساعت قبل از بسته شدن.",
 noscript="ساعت‌ها هنگام ارسال فرم بررسی می‌شود.", fail="ارسال رزرو ممکن نشد. در واتساپ پیام بدهید.", sent="درخواست ارسال شد"),
}
FAQ_RESERVE = {
 "en": ("How do I reserve a table?", "Use the Book a table page on this site: parties of 1 to 4 are confirmed instantly by email, and parties of 5 to 12 are confirmed by the owner, usually within 2 hours. For larger groups, send a WhatsApp message to +51 914 674 782."),
 "es": ("¿Cómo reservo una mesa?", "Usa la página Reservar mesa de este sitio: los grupos de 1 a 4 personas se confirman al instante por correo, y los de 5 a 12 los confirma el dueño, normalmente en 2 horas. Para grupos mayores, escríbenos por WhatsApp al +51 914 674 782."),
}
