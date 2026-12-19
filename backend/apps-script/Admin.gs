/** Acciones de administración (rol root). En MODO DEMO (clave de fábrica) los datos sensibles salen enmascarados y no se permiten claves de API. */
var SENSIBLES = { Usuarios: 1, Leads: 1, Clientes: 1, Consultas: 1, Ventas: 1 };
function listTables_() {
  return ok_(Object.keys(DATASETS).concat(Object.keys(PRIVATE)).map(function (n) { var sh = sheet_(n); return { nombre: n, filas: sh ? Math.max(0, sh.getLastRow() - 1) : 0, privada: !!PRIVATE[n] }; }));
}
function readTable_(s, name) {
  if (!DATASETS[name] && !PRIVATE[name]) return err_('NOT_FOUND', 'Tabla desconocida.');
  var rows = readRows_(name).slice(-500);
  if (name === 'Usuarios') rows = rows.map(function (r) { return { usuario: r.usuario, rol: r.rol, activo: r.activo, clave_por_defecto: r.clave_por_defecto, creado: r.creado }; });
  if (name === 'Leads' && s.d) rows = rows.map(function (r) { return { id: r.id, ts: r.ts, nombre: str_(r.nombre, 1) + '***', email: maskEmail_(r.email), telefono: maskTel_(r.telefono), mensaje: '(oculto en modo demo)', propiedad: r.propiedad, estado: r.estado }; });
  if (s.d && (name === 'Clientes' || name === 'Consultas' || name === 'Ventas')) rows = rows.map(function (r) { return { id: r.id, estado: r.estado || r.etapa || '', ts: r.ts || r.creado || '', detalle: '(oculto en modo demo)' }; });
  audit_(s.u, 'admin.leer', name + (s.d ? ' (demo)' : ''));
  return ok_({ tabla: name, demo: s.d, filas: rows });
}
function setApiKey_(s, p) {
  if (s.d) return err_('DEMO', 'Cambia la clave de fábrica antes de guardar claves de API.');
  var prov = str_(p.proveedor, 20).toLowerCase(), key = String(p.clave || '').trim();
  if (['gemini', 'openai', 'anthropic'].indexOf(prov) < 0) return err_('VALID', 'Proveedor no soportado.');
  if (key.length < 20 || key.length > 300) return err_('VALID', 'La clave no parece válida.');
  props_().setProperty('KEY_' + prov, key); audit_(s.u, 'apikey.guardada', prov); // write-only: jamás se devuelve
  return ok_({ guardada: true, proveedor: prov });
}
function apiKeyStatus_() { var o = {}; ['gemini', 'openai', 'anthropic'].forEach(function (p) { o[p] = !!props_().getProperty('KEY_' + p); }); return ok_(o); }

/** Estado operativo (solo root): activadores reales, cuota de correo y versiones. No expone datos personales ni claves. */
function estado_() {
  var tr = ScriptApp.getProjectTriggers().map(function (t) { return { funcion: t.getHandlerFunction(), tipo: String(t.getEventType()), origen: String(t.getTriggerSource()) }; });
  var last = readRows_('Logs').filter(function (l) { return String(l.mensaje).indexOf('Auditoría diaria') === 0; }).slice(-1)[0] || null;
  return ok_({ version: VERSION, setup: props_().getProperty('SETUP_VER'), triggers: tr, correo_cuota_restante: MailApp.getRemainingDailyQuota(), ultima_auditoria: last ? { ts: last.ts, mensaje: last.mensaje } : null });
}
