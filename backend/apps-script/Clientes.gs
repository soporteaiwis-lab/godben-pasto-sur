/** Módulo Clientes (v0.5.0). Rol 'cliente': ve SOLO lo suyo. Rol 'root': administra. En MODO DEMO (clave de fábrica) root no puede crear ni modificar clientes y ve datos enmascarados (ADR-011). */
var CL_ABC = 'abcdefghijkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // sin caracteres ambiguos (0/O, 1/l/I)
function cfgClientes_() { var c = readDataset_('Config').clientes || {}; return { etapas: c.etapas || [], estados: c.estados || ['activo', 'en_pausa', 'inactivo'], max_consultas_dia: Number(c.max_consultas_dia) || 10 }; }
function tempPass_() { var p = ''; for (var i = 0; i < 12; i++) p += CL_ABC.charAt(Math.floor(Math.random() * CL_ABC.length)); return p + '7'; }
function slug_(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '.').replace(/^\.+|\.+$/g, '').slice(0, 30); }
function nextId_(prefix, name) { var n = readRows_(name).length + 1, id; var ex = {}; readRows_(name).forEach(function (r) { ex[r.id] = 1; }); do { id = prefix + '-' + ('000' + n).slice(-4); n++; } while (ex[id]); return id; }
function clienteDe_(s) { return readRows_('Clientes').filter(function (c) { return String(c.usuario).toLowerCase() === String(s.u).toLowerCase(); })[0] || null; }

/* ───────── Cliente (solo lo propio) ───────── */
function clienteResumen_(s) {
  if (s.r !== 'cliente') return err_('FORBIDDEN', 'Esta vista es solo para clientes.');
  var c = clienteDe_(s); if (!c) return err_('NOT_FOUND', 'Tu cuenta aún no tiene ficha de cliente. Escribe a tu asesor.');
  var cfg = cfgClientes_();
  var ventas = readRows_('Ventas').filter(function (v) { return v.cliente === c.id; });
  var consultas = readRows_('Consultas').filter(function (q) { return q.cliente === c.id; }).sort(function (a, b) { return a.ts < b.ts ? 1 : -1; }).slice(0, 50);
  return ok_({ cliente: { id: c.id, nombre: c.nombre, email: c.email, telefono: c.telefono, estado: c.estado }, etapas: cfg.etapas, ventas: ventas, consultas: consultas, max_consultas_dia: cfg.max_consultas_dia });
}
function clienteConsulta_(s, p) {
  if (s.r !== 'cliente') return err_('FORBIDDEN', 'Solo clientes pueden enviar consultas desde aquí.');
  var c = clienteDe_(s); if (!c) return err_('NOT_FOUND', 'Tu cuenta aún no tiene ficha de cliente.');
  var asunto = str_(p.asunto, 120), mensaje = str_(p.mensaje, 2000), prop = str_(p.propiedad, 120);
  if (asunto.length < 3) return err_('VALID', 'Escribe un asunto (3 caracteres o más).');
  if (mensaje.length < 5) return err_('VALID', 'Escribe tu consulta.');
  var cfg = cfgClientes_(), cache = CacheService.getScriptCache(), key = 'CQ_' + s.u + '_' + Utilities.formatDate(new Date(), 'America/Santiago', 'yyyyMMdd'), n = Number(cache.get(key) || 0);
  if (n >= cfg.max_consultas_dia) return err_('RATE', 'Llegaste al máximo de consultas de hoy. Mañana puedes enviar más, o escribe por WhatsApp.');
  var lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    var id = nextId_('Q', 'Consultas');
    appendRow_('Consultas', { id: id, cliente: c.id, ts: now_(), asunto: asunto, mensaje: mensaje, propiedad: prop, estado: 'abierta', respuesta: '', ts_resp: '' }, true);
    cache.put(key, String(n + 1), 86400);
    audit_(s.u, 'consulta.nueva', id);
    try { MailApp.sendEmail({ to: (readDataset_('Config').contacto || {}).email_notificaciones || Session.getEffectiveUser().getEmail(), subject: 'Nueva consulta privada en el portal · ' + c.id, body: 'El cliente ' + c.id + ' envió la consulta ' + id + '.\nEl contenido está en el portal (hoja Consultas); no se incluye en este correo por privacidad.' }); } catch (e) { audit_('sistema', 'mail.fallo', String(e)); }
    return ok_({ id: id });
  } finally { lock.releaseLock(); }
}

/* ───────── Root: administración de clientes ───────── */
var CL_ESTADOS_OK = function (cfg, e) { return cfg.estados.indexOf(e) >= 0; };
function adminClientes_(s) {
  var cfg = cfgClientes_(), cl = readRows_('Clientes'), vs = readRows_('Ventas'), qs = readRows_('Consultas');
  var out = cl.map(function (c) {
    var o = { id: c.id, usuario: c.usuario, nombre: c.nombre, email: c.email, telefono: c.telefono, estado: c.estado, notas: c.notas, creado: c.creado,
      ventas: vs.filter(function (v) { return v.cliente === c.id; }).length, consultas_abiertas: qs.filter(function (q) { return q.cliente === c.id && q.estado === 'abierta'; }).length };
    if (s.d) { o.usuario = str_(c.usuario, 1) + '***'; o.nombre = str_(c.nombre, 1) + '***'; o.email = maskEmail_(c.email); o.telefono = maskTel_(c.telefono); o.notas = '(oculto en modo demo)'; }
    return o;
  });
  audit_(s.u, 'admin.clientes', s.d ? 'demo' : '');
  return ok_({ demo: s.d, etapas: cfg.etapas, estados: cfg.estados, clientes: out });
}
function adminClienteCrear_(s, p) {
  if (s.d) return err_('DEMO', 'Cambia la clave de fábrica antes de crear clientes.');
  var nombre = str_(p.nombre, 120).replace(/^[=+\-@\s]+/, ''), email = str_(p.email, 160).toLowerCase(), tel = str_(p.telefono, 40).replace(/[^0-9+()\-\s]/g, ''), leadId = str_(p.lead, 60);
  if (nombre.length < 3) return err_('VALID', 'Escribe nombre y apellido.');
  if (!/^\S+@\S+\.\S+$/.test(email)) return err_('VALID', 'Correo no válido.');
  var usuario = slug_(p.usuario || nombre); if (usuario.length < 3) return err_('VALID', 'Usuario no válido (3+ letras o números).');
  var lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    var base = usuario, i = 2, users = readRows_('Usuarios').map(function (u) { return String(u.usuario).toLowerCase(); });
    while (users.indexOf(usuario) >= 0) { usuario = base + i; i++; }
    var pass = tempPass_(), sal = newSalt_(), id = nextId_('C', 'Clientes');
    appendRow_('Usuarios', { usuario: usuario, hash: hash_(pass, sal), sal: sal, rol: 'cliente', activo: true, clave_por_defecto: true, creado: now_() });
    appendRow_('Clientes', { id: id, usuario: usuario, nombre: nombre, email: email, telefono: tel, estado: 'activo', notas: '', lead: leadId, creado: now_() });
    if (leadId) updateRow_('Leads', 'id', leadId, { estado: 'convertido' });
    audit_(s.u, 'cliente.creado', id + ' · usuario ' + usuario); // la clave temporal NUNCA se audita ni se guarda en claro
    return ok_({ id: id, usuario: usuario, clave_temporal: pass });
  } finally { lock.releaseLock(); }
}
function adminClienteResetClave_(s, p) {
  if (s.d) return err_('DEMO', 'Cambia la clave de fábrica antes de administrar clientes.');
  var c = readRows_('Clientes').filter(function (x) { return x.id === str_(p.id, 30); })[0]; if (!c) return err_('NOT_FOUND', 'Cliente no encontrado.');
  var pass = tempPass_(), sal = newSalt_();
  updateRow_('Usuarios', 'usuario', c.usuario, { hash: hash_(pass, sal), sal: sal, clave_por_defecto: true, activo: true });
  CacheService.getScriptCache().remove('lk:' + String(c.usuario).toLowerCase());
  audit_(s.u, 'cliente.clave_reiniciada', c.id);
  return ok_({ id: c.id, usuario: c.usuario, clave_temporal: pass });
}
function adminClienteEstado_(s, p) {
  if (s.d) return err_('DEMO', 'Cambia la clave de fábrica antes de administrar clientes.');
  var cfg = cfgClientes_(), id = str_(p.id, 30), estado = str_(p.estado, 20), notas = str_(p.notas, 1000);
  var c = readRows_('Clientes').filter(function (x) { return x.id === id; })[0]; if (!c) return err_('NOT_FOUND', 'Cliente no encontrado.');
  if (!CL_ESTADOS_OK(cfg, estado)) return err_('VALID', 'Estado no válido.');
  updateRow_('Clientes', 'id', id, { estado: estado, notas: notas });
  updateRow_('Usuarios', 'usuario', c.usuario, { activo: estado !== 'inactivo' });
  audit_(s.u, 'cliente.estado', id + ' → ' + estado);
  return ok_({ id: id, estado: estado });
}
function adminConsultas_(s) {
  var cl = {}; readRows_('Clientes').forEach(function (c) { cl[c.id] = c; });
  var rows = readRows_('Consultas').sort(function (a, b) { return a.ts < b.ts ? 1 : -1; }).slice(0, 100).map(function (q) {
    var c = cl[q.cliente] || {};
    return s.d ? { id: q.id, cliente: q.cliente, ts: q.ts, asunto: '(oculto en modo demo)', mensaje: '', propiedad: q.propiedad, estado: q.estado, respuesta: '', ts_resp: q.ts_resp, nombre: str_(c.nombre, 1) + '***' }
      : { id: q.id, cliente: q.cliente, ts: q.ts, asunto: q.asunto, mensaje: q.mensaje, propiedad: q.propiedad, estado: q.estado, respuesta: q.respuesta, ts_resp: q.ts_resp, nombre: c.nombre };
  });
  audit_(s.u, 'admin.consultas', s.d ? 'demo' : '');
  return ok_({ demo: s.d, consultas: rows });
}
function adminConsultaResponder_(s, p) {
  if (s.d) return err_('DEMO', 'Cambia la clave de fábrica antes de responder consultas.');
  var id = str_(p.id, 30), resp = str_(p.respuesta, 2000); if (resp.length < 2) return err_('VALID', 'Escribe la respuesta.');
  if (!updateRow_('Consultas', 'id', id, { respuesta: resp, estado: 'respondida', ts_resp: now_() })) return err_('NOT_FOUND', 'Consulta no encontrada.');
  audit_(s.u, 'consulta.respondida', id); return ok_({ id: id });
}
function adminVentas_(s, p) {
  var cid = str_(p.cliente, 30);
  var rows = readRows_('Ventas').filter(function (v) { return !cid || v.cliente === cid; });
  if (s.d) rows = rows.map(function (v) { return { id: v.id, cliente: v.cliente, propiedad: v.propiedad, etapa: v.etapa, monto_clp: '', notas: '(oculto en modo demo)', historial: [] }; });
  return ok_({ demo: s.d, ventas: rows });
}
function adminVentaGuardar_(s, p) {
  if (s.d) return err_('DEMO', 'Cambia la clave de fábrica antes de registrar ventas.');
  var cfg = cfgClientes_(), cid = str_(p.cliente, 30), etapa = str_(p.etapa, 40), prop = str_(p.propiedad, 120), nota = str_(p.nota, 500), vid = str_(p.id, 30);
  if (!readRows_('Clientes').some(function (c) { return c.id === cid; })) return err_('NOT_FOUND', 'Cliente no encontrado.');
  if (!cfg.etapas.some(function (e) { return e.id === etapa; })) return err_('VALID', 'Etapa no válida.');
  var monto = p.monto_clp === '' || p.monto_clp == null ? '' : Number(p.monto_clp);
  if (monto !== '' && (!isFinite(monto) || monto < 0 || monto > 1e11)) return err_('VALID', 'Monto no válido.');
  var lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    var ex = vid ? readRows_('Ventas').filter(function (v) { return v.id === vid; })[0] : null;
    var hist = (ex && Array.isArray(ex.historial)) ? ex.historial : []; hist.push({ ts: now_(), etapa: etapa, nota: nota });
    if (ex) { updateRow_('Ventas', 'id', vid, { propiedad: prop || ex.propiedad, etapa: etapa, monto_clp: monto, notas: nota || ex.notas, historial: hist.slice(-40), actualizado: now_() }); audit_(s.u, 'venta.actualizada', vid + ' → ' + etapa); return ok_({ id: vid }); }
    var id = nextId_('V', 'Ventas');
    appendRow_('Ventas', { id: id, cliente: cid, propiedad: prop, etapa: etapa, monto_clp: monto, notas: nota, historial: hist, ts: now_(), actualizado: now_() }, true);
    audit_(s.u, 'venta.creada', id + ' · ' + cid); return ok_({ id: id });
  } finally { lock.releaseLock(); }
}
