/** setup(): crea hojas, siembra contenido público y el usuario root (clave de fábrica → MODO DEMO, ADR-011). Idempotente. */
function setup(reseed) {
  var lock = LockService.getScriptLock(); lock.waitLock(30000);
  try {
    Object.keys(DATASETS).forEach(function (n) { var sh = sheet_(n); if (reseed || !sh || sh.getLastRow() < 2) writeDataset_(n, SEED[n]); });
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
var SETUP_VERSION = 2;
function ensureSetup_() { if (props_().getProperty('SETUP_VER') !== String(SETUP_VERSION)) setup(false); }
