/** Capa de datos sobre hojas de cálculo. Celdas con objetos/arreglos se guardan como JSON. */
function sheet_(name) { return ss_().getSheetByName(name); }
function ensureSheet_(name, cols) {
  var sh = sheet_(name) || ss_().insertSheet(name);
  if (sh.getLastRow() === 0) { sh.getRange(1, 1, 1, cols.length).setValues([cols]).setFontWeight('bold').setBackground('#0B2A3A').setFontColor('#EAF2F0'); sh.setFrozenRows(1); }
  return sh;
}
/** untrusted=true neutraliza fórmulas (=,+,-,@) en datos que vienen del público. */
function cell_(v, untrusted) {
  if (v === null || v === undefined) return '';
  if (typeof v === 'object') return JSON.stringify(v);
  if (untrusted && typeof v === 'string' && /^[=+\-@]/.test(v)) return "'" + v;
  return v;
}
function parse_(v) {
  if (typeof v === 'string' && v.length > 1 && (v.charAt(0) === '[' || v.charAt(0) === '{')) { try { return JSON.parse(v); } catch (e) { /* texto normal */ } }
  return v;
}
function readRows_(name) {
  var sh = sheet_(name); if (!sh || sh.getLastRow() < 2) return [];
  var vals = sh.getDataRange().getValues(), h = vals[0];
  return vals.slice(1).filter(function (r) { return r.some(function (c) { return c !== ''; }); }).map(function (r) { var o = {}; h.forEach(function (k, i) { o[k] = parse_(r[i]); }); return o; });
}
function writeRows_(name, rows, cols) {
  var sh = ensureSheet_(name, cols); sh.clear();
  sh.getRange(1, 1, 1, cols.length).setValues([cols]).setFontWeight('bold').setBackground('#0B2A3A').setFontColor('#EAF2F0'); sh.setFrozenRows(1);
  if (rows.length) sh.getRange(2, 1, rows.length, cols.length).setValues(rows.map(function (o) { return cols.map(function (k) { return cell_(o[k]); }); }));
}
function appendRow_(name, obj, untrusted) {
  var sh = sheet_(name), h = sh.getRange(1, 1, 1, sh.getLastColumn()).getValues()[0];
  sh.appendRow(h.map(function (k) { return cell_(obj[k], untrusted); }));
}
function updateRow_(name, keyCol, keyVal, patch) {
  var sh = sheet_(name), vals = sh.getDataRange().getValues(), h = vals[0], ki = h.indexOf(keyCol);
  for (var r = 1; r < vals.length; r++) if (String(vals[r][ki]).toLowerCase() === String(keyVal).toLowerCase()) {
    Object.keys(patch).forEach(function (k) { var ci = h.indexOf(k); if (ci >= 0) sh.getRange(r + 1, ci + 1).setValue(cell_(patch[k])); });
    return true;
  }
  return false;
}
function audit_(actor, accion, detalle) { try { appendRow_('Auditoria', { ts: now_(), actor: actor || 'anónimo', accion: accion, detalle: str_(detalle, 300) }, true); } catch (e) { /* no romper la operación */ } }
