/** setup(): crea hojas, siembra contenido público y el usuario root (clave de fábrica → MODO DEMO, ADR-011). Idempotente. */
function setup(reseed) {
  var lock = LockService.getScriptLock(); lock.waitLock(30000);
  try {
    var prev = Number(props_().getProperty('SETUP_VER') || 0);
    Object.keys(DATASETS).forEach(function (n) {
      var sh = sheet_(n);
      if (reseed || !sh || sh.getLastRow() < 2 || (prev < 3 && MIGRA_V3.indexOf(n) >= 0)) writeDataset_(n, SEED[n]);
      else mergeDataset_(n);
    });
    Object.keys(PRIVATE).forEach(function (n) { ensureSheet_(n, PRIVATE[n]); });
    if (!readRows_('Usuarios').length) {
      var sal = newSalt_();
      appendRow_('Usuarios', { usuario: 'godben', hash: hash_('godben', sal), sal: sal, rol: 'root', activo: true, clave_por_defecto: true, creado: now_() });
      audit_('sistema', 'setup', 'Usuario root creado con clave de fábrica (modo demo)');
    }
    var def = ss_().getSheetByName('Hoja 1') || ss_().getSheetByName('Sheet1'); if (def && ss_().getSheets().length > 1) ss_().deleteSheet(def);
    props_().setProperty('SETUP_VER', String(SETUP_VERSION));
    return 'OK ' + now_();
  } finally { lock.releaseLock(); }
}
/** Subir SETUP_VERSION al añadir datasets: el próximo request siembra solo las hojas vacías (no pisa datos editados). */
var SETUP_VERSION = 3;
/** v3: las fotos de estas hojas pasaron de ilustraciones a fotos reales → se resiembran una vez (nadie las había editado). */
var MIGRA_V3 = ['Servicios', 'Propiedades', 'Noticias'];
function ensureSetup_() { if (props_().getProperty('SETUP_VER') !== String(SETUP_VERSION)) setup(false); }

/** Añade lo que falta (claves nuevas, filas por id, columnas nuevas) SIN pisar lo que el cliente ya editó. */
function mergeDataset_(name) {
  var seed = SEED[name]; if (seed === undefined) return 0;
  if (DATASETS[name] === 'dict') {
    var have = readDataset_(name), n = 0;
    Object.keys(seed).forEach(function (k) { if (!(k in have)) { appendRow_(name, { clave: k, valor: seed[k] }); n++; } });
    return n;
  }
  if (!seed.length || !('id' in seed[0])) return 0;
  var sh = sheet_(name), h = sh.getRange(1, 1, 1, sh.getLastColumn()).getValues()[0];
  var cols = unionCols_(seed), nuevas = cols.filter(function (c) { return h.indexOf(c) < 0; });
  if (nuevas.length) {
    sh.getRange(1, h.length + 1, 1, nuevas.length).setValues([nuevas]).setFontWeight('bold').setBackground('#0B2A3A').setFontColor('#EAF2F0');
    var h2 = h.concat(nuevas), idc = h2.indexOf('id'), last = sh.getLastRow(), porId = {};
    seed.forEach(function (o) { porId[String(o.id)] = o; });
    if (last > 1) {
      var ids = sh.getRange(2, idc + 1, last - 1, 1).getValues();
      nuevas.forEach(function (c) {
        var ci = h2.indexOf(c) + 1;
        ids.forEach(function (r, i) { var so = porId[String(r[0])]; if (so && so[c] !== undefined && so[c] !== null) sh.getRange(i + 2, ci).setValue(cell_(so[c])); });
      });
    }
  }
  var existentes = {}; readRows_(name).forEach(function (r) { existentes[String(r.id)] = true; });
  var n2 = 0; seed.forEach(function (o) { if (!existentes[String(o.id)]) { appendRow_(name, o); n2++; } });
  return n2;
}
