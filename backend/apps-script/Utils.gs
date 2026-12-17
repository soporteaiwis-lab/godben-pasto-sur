/** Godben Hub API · utilidades. Un solo endpoint: POST text/plain {a,t,p,v} → {ok,d,e,ts}. */
var VERSION = '0.2.0';
function ss_() { return SpreadsheetApp.getActive(); }
function now_() { return new Date().toISOString(); }
function json_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function ok_(d) { return { ok: true, d: d, e: null, ts: now_() }; }
function err_(c, m) { return { ok: false, e: { c: c, m: m }, ts: now_() }; }
function props_() { return PropertiesService.getScriptProperties(); }
function str_(v, max) { return String(v == null ? '' : v).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').trim().slice(0, max || 500); }
function maskEmail_(e) { e = String(e || ''); var i = e.indexOf('@'); return i < 1 ? '***' : e[0] + '***' + e.slice(i); }
function maskTel_(t) { t = String(t || ''); return t.length < 3 ? '***' : '***' + t.slice(-2); }
