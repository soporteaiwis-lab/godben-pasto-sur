/** IA de imágenes (Gemini) con la clave SOLO en el servidor. Requiere sesión; cuota diaria por usuario; sin registrar fotos ni textos. */
var IA_REGLAS = [
  'Eres un editor fotográfico de bienes raíces del sur de Chile (Región de Los Ríos: lenga, coihue, arrayán, praderas, lluvia, volcanes).',
  'La FOTO BASE es un terreno o propiedad REAL. Edítala: NO generes un lugar distinto. Conserva exactamente la perspectiva, el cielo, la luz, la topografía, los árboles existentes y el fondo.',
  'Agrega o modifica SOLO lo que pide la persona, con escala creíble y respetando las medidas indicadas.',
  'Si hay una imagen GUÍA con formas rectangulares y etiquetas, esas formas marcan la POSICIÓN y el TAMAÑO de los elementos nuevos: constrúyelos ahí de forma fotorrealista y NO dibujes las formas ni los textos de la guía.',
  'Estilo: natural, cálido y sobrio; luz real; materiales de la zona (madera, techos de zinc o teja, piedra). Sin efectos de fantasía ni elementos futuristas.',
  'No incluyas texto, marcas de agua ni logotipos. Si hay personas en la foto base, no alteres sus rostros. Devuelve SOLAMENTE la imagen resultante.'
].join('\n');

function cleanB64_(v) {
  if (!v || typeof v !== 'string') return '';
  var m = v.match(/^data:image\/(jpeg|png|webp);base64,(.+)$/); var b = m ? m[2] : v;
  return /^[A-Za-z0-9+\/=]+$/.test(b) ? b : '';
}
function iaImagen_(s, p) {
  if (s.d) return err_('DEMO', 'Cambia la clave de fábrica antes de usar la IA.');
  var key = props_().getProperty('KEY_gemini');
  if (!key) return err_('IA_NO_CONFIG', 'La IA aún no está activada: falta la clave de API (panel root).');
  var ia = (readDataset_('Config').ia || {}), model = String(ia.modelo_imagen || 'gemini-2.5-flash-image');
  if (!/^[a-z0-9.\-]{3,60}$/.test(model)) return err_('IA_CONFIG', 'Modelo de IA inválido en la hoja Config.');
  var base = cleanB64_(p.base); if (!base) return err_('VALID', 'Falta la foto base.');
  var guia = cleanB64_(p.guia), refs = (Array.isArray(p.refs) ? p.refs : []).slice(0, 2).map(cleanB64_).filter(Boolean);
  var total = base.length + guia.length + refs.reduce(function (a, r) { return a + r.length; }, 0);
  if (total > 6000000) return err_('SIZE', 'Las imágenes son muy pesadas. Prueba con una foto más pequeña.');
  var prompt = str_(p.prompt, 700); if (prompt.length < 6) return err_('VALID', 'Cuéntale a la IA qué quieres ver.');
  var max = Number(ia.max_diarias_por_usuario) || 10, dia = Utilities.formatDate(new Date(), 'America/Santiago', 'yyyyMMdd');
  var qk = 'IAQ_' + String(s.u).slice(0, 30) + '_' + dia, usadas = Number(props_().getProperty(qk) || 0);
  if (usadas >= max) return err_('RATE', 'Llegaste al límite diario de ' + max + ' imágenes. Vuelve mañana.');
  var c = p.ctx || {}, ctx = [];
  if (c.propiedad) ctx.push('Propiedad: ' + str_(c.propiedad, 120));
  if (Number(c.terreno_m2) > 0) ctx.push('Superficie del terreno: ' + Math.round(Number(c.terreno_m2)) + ' m²');
  if (Number(c.altitud_m)) ctx.push('Altitud: ' + Math.round(Number(c.altitud_m)) + ' m s. n. m.');
  if (Array.isArray(c.medidas)) c.medidas.slice(0, 12).forEach(function (m) { ctx.push('- ' + str_(m.tipo, 40) + ': ' + Number(m.w) + ' × ' + Number(m.h) + ' m'); });
  var parts = [{ text: IA_REGLAS + '\n\nPEDIDO: ' + prompt + (ctx.length ? '\n\nCONTEXTO REAL:\n' + ctx.join('\n') : '') }, { text: 'FOTO BASE:' }, { inline_data: { mime_type: 'image/jpeg', data: base } }];
  if (guia) { parts.push({ text: 'IMAGEN GUÍA (posición y tamaño de lo nuevo):' }); parts.push({ inline_data: { mime_type: 'image/jpeg', data: guia } }); }
  refs.forEach(function (r, i) { parts.push({ text: 'REFERENCIA DE ESTILO ' + (i + 1) + ' (solo inspiración, no copiar el lugar):' }); parts.push({ inline_data: { mime_type: 'image/jpeg', data: r } }); });
  var res;
  try {
    res = UrlFetchApp.fetch('https://generativelanguage.googleapis.com/v1beta/models/' + model + ':generateContent', {
      method: 'post', contentType: 'application/json', muteHttpExceptions: true, headers: { 'x-goog-api-key': key },
      payload: JSON.stringify({ contents: [{ role: 'user', parts: parts }], generationConfig: { responseModalities: ['TEXT', 'IMAGE'] } })
    });
  } catch (ex) {
    audit_(s.u, 'ia.error', 'fetch: ' + String(ex).slice(0, 120));
    return err_('IA_PERMISO', 'No se pudo conectar con la IA. Falta autorizar el permiso de conexión externa del script (ver panel root).');
  }
  var code = res.getResponseCode(), body = {};
  try { body = JSON.parse(res.getContentText()); } catch (e2) { /* respuesta no JSON */ }
  if (code !== 200) { audit_(s.u, 'ia.error', 'HTTP ' + code + ' ' + String((body.error || {}).status || '')); return err_('IA_FALLO', code === 429 ? 'La IA está ocupada o sin cupo. Intenta en unos minutos.' : 'La IA no pudo generar la imagen (código ' + code + ').'); }
  var out = null, texto = '';
  ((((body.candidates || [])[0] || {}).content || {}).parts || []).forEach(function (pt) {
    var d = pt.inlineData || pt.inline_data; if (d && d.data && !out) out = 'data:' + (d.mimeType || d.mime_type || 'image/png') + ';base64,' + d.data;
    if (pt.text) texto += pt.text;
  });
  if (!out) return err_('IA_SIN_IMAGEN', texto ? 'La IA respondió sin imagen: ' + texto.slice(0, 160) : 'La IA no devolvió una imagen (puede haber rechazado el pedido). Cambia el texto e intenta de nuevo.');
  props_().setProperty(qk, String(usadas + 1));
  audit_(s.u, 'ia.imagen', 'modelo ' + model + ' · ' + (usadas + 1) + '/' + max + ' hoy');
  return ok_({ imagen: out, restantes: max - usadas - 1 });
}
