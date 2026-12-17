/** Router único. POST text/plain con JSON {a: acción, t: token, p: parámetros, v: versión}. */
function doGet() { return json_(ok_({ servicio: 'Godben Hub API', version: VERSION })); }
function doPost(e) {
  var res;
  try { res = route_(JSON.parse(e.postData.contents)); }
  catch (ex) { res = err_('BAD', 'Solicitud inválida.'); try { appendRow_('Logs', { ts: now_(), nivel: 'error', mensaje: String(ex).slice(0, 300) }, true); } catch (e2) { /* nada */ } }
  return json_(res);
}
function route_(req) {
  ensureSetup_();
  var a = String(req.a || ''), p = req.p || {}, t = req.t || null;
  if (a === 'public.ping') return ok_({ version: VERSION, ts: now_() });
  if (a === 'public.content') return publicContent_();
  if (a === 'public.tema') return publicTema_();
  if (a === 'public.lead') return publicLead_(p);
  if (a === 'auth.login') return login_(p);
  if (a === 'auth.logout') return logout_(t);
  var s = session_(t);
  if (!s) return err_('AUTH', 'Sesión no válida o vencida.');
  if (a === 'auth.me') return ok_({ usuario: s.u, rol: s.r, demo: s.d });
  if (a === 'auth.cambiarClave') return changePass_(s, t, p);
  if (a === 'ia.imagen') return iaImagen_(s, p);
  if (s.r !== 'root') return err_('FORBIDDEN', 'No tienes permiso para esta acción.');
  if (a === 'admin.tablas') return listTables_();
  if (a === 'admin.tabla') return readTable_(s, str_(p.nombre, 60));
  if (a === 'admin.setApiKey') return setApiKey_(s, p);
  if (a === 'admin.apiKeys') return apiKeyStatus_();
  if (a === 'admin.estado') return estado_();
  return err_('NOT_FOUND', 'Acción desconocida.');
}
