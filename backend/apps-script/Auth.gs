/** Autenticación del lado del servidor: hash con sal, bloqueo por intentos, sesión en caché 6 h. */
function newSalt_() { return Utilities.getUuid().replace(/-/g, ''); }
function hash_(pass, sal) {
  var h = sal + '|' + pass;
  for (var i = 0; i < 300; i++) h = Utilities.base64Encode(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, h + sal, Utilities.Charset.UTF_8));
  return h;
}
function truthy_(v) { return v === true || String(v).toUpperCase() === 'TRUE'; }
function login_(p) {
  var user = str_(p.user, 60).toLowerCase(), pass = String(p.pass || ''), cache = CacheService.getScriptCache(), lk = 'lk:' + user, tries = Number(cache.get(lk) || 0);
  if (tries >= 5) return err_('LOCKED', 'Demasiados intentos. Espera 15 minutos.');
  var u = readRows_('Usuarios').filter(function (x) { return String(x.usuario).toLowerCase() === user && x.activo !== false && String(x.activo).toUpperCase() !== 'FALSE'; })[0];
  if (!u || hash_(pass, String(u.sal)) !== String(u.hash)) { cache.put(lk, String(tries + 1), 900); audit_(user, 'login.fallido', ''); return err_('AUTH', 'Usuario o clave incorrectos.'); }
  cache.remove(lk);
  var token = Utilities.getUuid() + Utilities.getUuid().slice(0, 8), porDefecto = truthy_(u.clave_por_defecto), esCliente = u.rol === 'cliente', demo = porDefecto && !esCliente, fc = porDefecto && esCliente;
  cache.put('s:' + token, JSON.stringify({ u: u.usuario, r: u.rol, d: demo, fc: fc }), 21600);
  audit_(u.usuario, 'login.ok', demo ? 'modo demo' : (fc ? 'clave temporal' : ''));
  return ok_({ token: token, usuario: u.usuario, rol: u.rol, demo: demo, fc: fc });
}
function session_(token) { if (!token) return null; var v = CacheService.getScriptCache().get('s:' + token); return v ? JSON.parse(v) : null; }
function logout_(token) { if (token) CacheService.getScriptCache().remove('s:' + token); return ok_(true); }
function changePass_(s, token, p) {
  var actual = String(p.actual || ''), nueva = String(p.nueva || '');
  if (nueva.length < 10 || !/[A-Za-z]/.test(nueva) || !/\d/.test(nueva) || nueva.toLowerCase().indexOf('godben') >= 0) return err_('WEAK', 'La clave nueva debe tener 10+ caracteres, letras y números, y no contener «godben».');
  var u = readRows_('Usuarios').filter(function (x) { return x.usuario === s.u; })[0];
  if (!u || hash_(actual, String(u.sal)) !== String(u.hash)) return err_('AUTH', 'La clave actual no coincide.');
  var sal = newSalt_(); updateRow_('Usuarios', 'usuario', s.u, { hash: hash_(nueva, sal), sal: sal, clave_por_defecto: false });
  CacheService.getScriptCache().put('s:' + token, JSON.stringify({ u: s.u, r: s.r, d: false }), 21600);
  audit_(s.u, 'clave.cambiada', s.fc ? 'Clave temporal reemplazada' : 'Se salió del modo demo'); return ok_({ demo: false, fc: false });
}
