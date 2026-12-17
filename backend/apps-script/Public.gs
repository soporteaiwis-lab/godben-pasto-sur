/** Acciones públicas: contenido y leads. */
function publicContent_() {
  var d = {}; Object.keys(DATASETS).forEach(function (n) { d[FILES[n]] = readDataset_(n); });
  return ok_({ version: VERSION, generado: now_(), datasets: d });
}
/** Solo la paleta (liviano). Caché 60 s: editar un color en la hoja se ve en ~1 minuto sin redeploy. */
function publicTema_() {
  var cache = CacheService.getScriptCache(), hit = cache.get('tema:v1');
  if (hit) return ok_({ tema: JSON.parse(hit), cache: true });
  var rows = readDataset_('Tema'); cache.put('tema:v1', JSON.stringify(rows), 60);
  return ok_({ tema: rows, cache: false });
}
function publicLead_(p) {
  if (str_(p.hp, 50)) return ok_({ recibido: true }); // honeypot: respuesta neutra
  var nombre = str_(p.nombre, 120), email = str_(p.email, 160).toLowerCase(), tel = str_(p.telefono, 40), msg = str_(p.mensaje, 2000), prop = str_(p.propiedad, 120);
  if (nombre.length < 3) return err_('VALID', 'Escribe tu nombre y apellido.');
  if (!/^\S+@\S+\.\S+$/.test(email)) return err_('VALID', 'Escribe un correo válido.');
  if (tel.replace(/\D/g, '').length < 8) return err_('VALID', 'Escribe un teléfono de al menos 8 dígitos.');
  if (p.consentimiento !== true) return err_('CONSENT', 'Necesitamos tu autorización para responderte.');
  var cache = CacheService.getScriptCache(), rk = 'lead:' + email, gk = 'leadsmin';
  if (cache.get(rk)) return err_('RATE', 'Ya recibimos tu mensaje. Un asesor te responderá pronto.');
  var g = Number(cache.get(gk) || 0); if (g >= 30) return err_('RATE', 'Estamos recibiendo muchas consultas. Intenta en unos minutos o escríbenos por WhatsApp.');
  cache.put(rk, '1', 60); cache.put(gk, String(g + 1), 60);
  var lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    var id = 'L-' + Utilities.formatDate(new Date(), 'America/Santiago', 'yyyyMMdd-HHmmss') + '-' + Math.floor(Math.random() * 900 + 100);
    appendRow_('Leads', { id: id, ts: now_(), nombre: nombre, email: email, telefono: tel, mensaje: msg, propiedad: prop, origen: 'web', estado: 'nuevo', consentimiento: true }, true);
    audit_('público', 'lead.nuevo', id + (prop ? ' · ' + prop : ''));
    try {
      var to = (readDataset_('Config').contacto || {}).email_notificaciones || Session.getEffectiveUser().getEmail();
      MailApp.sendEmail({ to: to, subject: 'Nueva consulta web · ' + nombre, body: 'Consulta ' + id + '\nNombre: ' + nombre + '\nCorreo: ' + email + '\nTeléfono: ' + tel + '\nPropiedad: ' + (prop || '-') + '\n\n' + msg });
    } catch (e) { audit_('sistema', 'mail.fallo', String(e)); }
    return ok_({ recibido: true, id: id });
  } finally { lock.releaseLock(); }
}
