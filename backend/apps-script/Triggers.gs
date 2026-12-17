/** Activadores. Ejecutar instalarTriggers() una vez desde el editor. */
function instalarTriggers() {
  ScriptApp.getProjectTriggers().forEach(function (t) { ScriptApp.deleteTrigger(t); });
  ScriptApp.newTrigger('auditoriaDiaria_').timeBased().atHour(6).everyDays(1).inTimezone('America/Santiago').create();
  audit_('sistema', 'triggers.instalados', 'auditoriaDiaria_ 06:00 America/Santiago');
  return 'Trigger diario instalado';
}
function auditoriaDiaria_() {
  var leads = readRows_('Leads'), hace24 = Date.now() - 86400000;
  var nuevos = leads.filter(function (l) { return new Date(l.ts).getTime() > hace24; }).length;
  appendRow_('Logs', { ts: now_(), nivel: 'info', mensaje: 'Auditoría diaria · leads totales ' + leads.length + ' · últimas 24 h ' + nuevos + ' · cuota de correo restante ' + MailApp.getRemainingDailyQuota() });
}
