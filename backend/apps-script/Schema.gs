/** Esquema: datasets públicos (espejo de content/seed) y tablas privadas. kind 'dict' = hoja clave/valor. */
var DATASETS = {
  Config: 'dict', Contenido: 'dict', Paginas: 'dict', Redirecciones: 'dict',
  Empresas: 'list', Menu: 'list', Propiedades: 'list', Servicios: 'list', Zonas: 'list', FAQ: 'list', Testimonios: 'list', Noticias: 'list', Proyectos: 'list', Checklist_Compra: 'list', Tars_Intenciones: 'list', Hero: 'list', Tema: 'list', Redes_Destacados: 'list'
};
/** Nombre de hoja → nombre de archivo en content/seed (sin .json). */
var FILES = { Config: 'config', Contenido: 'contenido', Paginas: 'paginas', Redirecciones: 'redirects', Empresas: 'empresas', Menu: 'menu', Propiedades: 'propiedades', Servicios: 'servicios',
  Zonas: 'zonas', FAQ: 'faq', Testimonios: 'testimonios', Noticias: 'noticias', Proyectos: 'proyectos', Checklist_Compra: 'checklist', Tars_Intenciones: 'tars', Hero: 'hero', Tema: 'tema', Redes_Destacados: 'redes_destacadas' };
var PRIVATE = {
  Usuarios: ['usuario', 'hash', 'sal', 'rol', 'activo', 'clave_por_defecto', 'creado'],
  Leads: ['id', 'ts', 'nombre', 'email', 'telefono', 'mensaje', 'propiedad', 'origen', 'estado', 'consentimiento'],
  Auditoria: ['ts', 'actor', 'accion', 'detalle'],
  Logs: ['ts', 'nivel', 'mensaje'],
  Clientes: ['id', 'usuario', 'nombre', 'email', 'telefono', 'estado', 'notas', 'lead', 'creado'],
  Consultas: ['id', 'cliente', 'ts', 'asunto', 'mensaje', 'propiedad', 'estado', 'respuesta', 'ts_resp'],
  Ventas: ['id', 'cliente', 'propiedad', 'etapa', 'monto_clp', 'notas', 'historial', 'ts', 'actualizado']
};
function unionCols_(rows) { var c = []; rows.forEach(function (r) { Object.keys(r).forEach(function (k) { if (c.indexOf(k) < 0) c.push(k); }); }); return c; }
function readDataset_(name) {
  var rows = readRows_(name);
  if (DATASETS[name] === 'dict') { var o = {}; rows.forEach(function (r) { o[r.clave] = r.valor; }); return o; }
  return rows;
}
function writeDataset_(name, data) {
  if (DATASETS[name] === 'dict') writeRows_(name, Object.keys(data).map(function (k) { return { clave: k, valor: data[k] }; }), ['clave', 'valor']);
  else writeRows_(name, data, data.length ? unionCols_(data) : ['id']);
}
