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
  if (s.fc && ['auth.me', 'auth.cambiarClave', 'auth.logout'].indexOf(a) < 0) return err_('FORCE_PASS', 'Debes cambiar tu clave temporal antes de continuar.');
  if (a === 'auth.me') return ok_({ usuario: s.u, rol: s.r, demo: s.d, fc: !!s.fc });
  if (a === 'auth.cambiarClave') return changePass_(s, t, p);
  if (a === 'ia.imagen') return iaImagen_(s, p);
  if (a === 'cliente.resumen') return clienteResumen_(s);
  if (a === 'cliente.consulta') return clienteConsulta_(s, p);
  if (s.r !== 'root') return err_('FORBIDDEN', 'No tienes permiso para esta acción.');
  if (a === 'admin.tablas') return listTables_();
  if (a === 'admin.tabla') return readTable_(s, str_(p.nombre, 60));
  if (a === 'admin.setApiKey') return setApiKey_(s, p);
  if (a === 'admin.apiKeys') return apiKeyStatus_();
  if (a === 'admin.estado') return estado_();
  if (a === 'admin.clientes') return adminClientes_(s);
  if (a === 'admin.cliente.crear') return adminClienteCrear_(s, p);
  if (a === 'admin.cliente.resetClave') return adminClienteResetClave_(s, p);
  if (a === 'admin.cliente.estado') return adminClienteEstado_(s, p);
  if (a === 'admin.consultas') return adminConsultas_(s);
  if (a === 'admin.consulta.responder') return adminConsultaResponder_(s, p);
  if (a === 'admin.ventas') return adminVentas_(s, p);
  if (a === 'admin.venta.guardar') return adminVentaGuardar_(s, p);
  return err_('NOT_FOUND', 'Acción desconocida.');
}
