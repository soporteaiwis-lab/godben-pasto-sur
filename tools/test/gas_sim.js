(function () {
// Simulador mínimo de Apps Script para probar la lógica del backend sin tocar la hoja real. Uso: node tools/test/gas_sim.js
const fs = require("fs"), vm = require("vm"), crypto = require("crypto"), path = require("path");
const dir = path.join(__dirname, "..", "..", "backend", "apps-script");
const sheets = {}; const cacheStore = {}; const props = {}; const mails = [];
class Range { constructor(sh, r, c, nr, nc) { Object.assign(this, { sh, r, c, nr, nc }); }
  getValues() { const o = []; for (let i = 0; i < this.nr; i++) { const row = []; for (let j = 0; j < this.nc; j++) row.push((this.sh.d[this.r - 1 + i] || [])[this.c - 1 + j] ?? ""); o.push(row); } return o; }
  setValues(v) { v.forEach((row, i) => row.forEach((x, j) => { (this.sh.d[this.r - 1 + i] ||= [])[this.c - 1 + j] = x; })); return this; }
  setValue(x) { return this.setValues([[x]]); } setFontWeight() { return this; } setBackground() { return this; } setFontColor() { return this; } }
class Sheet { constructor(n) { this.n = n; this.d = []; }
  getLastRow() { return this.d.length; } getLastColumn() { return Math.max(0, ...this.d.map((r) => r.length)); }
  getRange(r, c, nr = 1, nc = 1) { return new Range(this, r, c, nr, nc); } getDataRange() { return new Range(this, 1, 1, this.getLastRow(), this.getLastColumn()); }
  setFrozenRows() {} clear() { this.d = []; return this; } appendRow(a) { this.d.push(a.slice()); } }
const ss = { getSheetByName: (n) => sheets[n] || null, insertSheet: (n) => (sheets[n] = new Sheet(n)), getSheets: () => Object.values(sheets), deleteSheet() {} };
const ctx = { console, Date, JSON, Math, String, Number, Object, Array, isFinite, RegExp, Error,
  SpreadsheetApp: { getActive: () => ss },
  CacheService: { getScriptCache: () => ({ get: (k) => cacheStore[k] ?? null, put: (k, v) => { cacheStore[k] = String(v); }, remove: (k) => { delete cacheStore[k]; } }) },
  PropertiesService: { getScriptProperties: () => ({ getProperty: (k) => props[k] ?? null, setProperty: (k, v) => { props[k] = v; } }) },
  LockService: { getScriptLock: () => ({ waitLock() {}, releaseLock() {} }) },
  MailApp: { sendEmail: (m) => mails.push(m), getRemainingDailyQuota: () => 100 },
  Session: { getEffectiveUser: () => ({ getEmail: () => "owner@test" }) },
  ScriptApp: { getProjectTriggers: () => [] },
  ContentService: { createTextOutput: (s) => ({ s, setMimeType() { return this; } }), MimeType: { JSON: 1 } },
  Utilities: { getUuid: () => crypto.randomUUID(), base64Encode: (b) => Buffer.from(b).toString("base64"), Charset: { UTF_8: "utf8" }, DigestAlgorithm: { SHA_256: "sha256" },
    computeDigest: (a, s) => crypto.createHash("sha256").update(s).digest(), formatDate: (d) => d.toISOString().slice(0, 10).replace(/-/g, "") + "-000000", sleep() {} } };
vm.createContext(ctx);
for (const f of fs.readdirSync(dir).filter((x) => x.endsWith(".gs"))) vm.runInContext(fs.readFileSync(path.join(dir, f), "utf8"), ctx, { filename: f });
const call = (a, p = {}, t = null) => JSON.parse(vm.runInContext("(function(a,p,t){return JSON.stringify(route_({a:a,p:p,t:t}))})", ctx)(a, p, t));
const SERVE = process.argv.indexOf("--serve");
if (SERVE > 0) { // Modo servidor: expone el simulador por HTTP (POST JSON {a,t,p}) para probar la interfaz sin tocar Google.
  const port = Number(process.argv[SERVE + 1]) || 8787;
  require("http").createServer((q, r) => { let b = ""; q.on("data", (c) => (b += c)); q.on("end", () => { const h = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "*", "Content-Type": "application/json" };
    if (q.method === "OPTIONS") { r.writeHead(204, h); return r.end(); }
    try { const x = JSON.parse(b); r.writeHead(200, h); r.end(JSON.stringify(call(x.a, x.p || {}, x.t || null))); } catch (e) { r.writeHead(400, h); r.end("{}"); } }); }).listen(port, "127.0.0.1", () => console.log("sim en " + port));
  return;
}
let fails = 0; const eq = (name, got, want) => { const ok = JSON.stringify(got) === JSON.stringify(want); if (!ok) fails++; console.log((ok ? "OK   " : "FALLA") + " " + name + (ok ? "" : ` → ${JSON.stringify(got)} (esperado ${JSON.stringify(want)})`)); };
const code = (r) => (r.ok ? "ok" : r.e.c);

// 1) Setup y root en modo demo
eq("ping versión", call("public.ping").d.version, "0.5.0");
const root = call("auth.login", { user: "godben", pass: "godben" }).d;
eq("root entra en demo", root.demo, true);
eq("demo no puede crear cliente", code(call("admin.cliente.crear", { nombre: "Ana Pérez", email: "a@b.cl" }, root.token)), "DEMO");
eq("demo ve lista (vacía)", call("admin.clientes", {}, root.token).d.clientes.length, 0);

// 2) Root real (clave cambiada)
eq("clave débil rechazada", code(call("auth.cambiarClave", { actual: "godben", nueva: "godben1234" }, root.token)), "WEAK");
eq("clave cambiada", code(call("auth.cambiarClave", { actual: "godben", nueva: "SurFuerte2026x" }, root.token)), "ok");
const R = call("auth.login", { user: "godben", pass: "SurFuerte2026x" }).d.token;
eq("root real no es demo", call("auth.me", {}, R).d.demo, false);

// 3) Crear cliente
const c1 = call("admin.cliente.crear", { nombre: "María Pérez Soto", email: "maria@correo.cl", telefono: "+56 9 1234 5678" }, R);
eq("crear cliente", code(c1), "ok"); eq("usuario generado", c1.d.usuario, "maria.perez.soto"); eq("clave temporal 13 car.", c1.d.clave_temporal.length, 13);
const c2 = call("admin.cliente.crear", { nombre: "Maria Perez Soto", email: "otra@correo.cl" }, R);
eq("usuario duplicado se desambigua", c2.d.usuario, "maria.perez.soto2");
eq("correo inválido", code(call("admin.cliente.crear", { nombre: "Xx Yy", email: "no" }, R)), "VALID");
eq("auditoría sin clave", JSON.stringify(sheets.Auditoria.d).includes(c1.d.clave_temporal), false);
eq("Usuarios sin clave en claro", JSON.stringify(sheets.Usuarios.d).includes(c1.d.clave_temporal), false);

// 4) Cliente: clave temporal obliga a cambiar
const L = call("auth.login", { user: c1.d.usuario, pass: c1.d.clave_temporal }); eq("cliente entra", code(L), "ok"); eq("cliente: fc=true, no demo", [L.d.fc, L.d.demo], [true, false]);
const T = L.d.token;
eq("fc bloquea resumen", code(call("cliente.resumen", {}, T)), "FORCE_PASS");
eq("fc bloquea consulta", code(call("cliente.consulta", { asunto: "hola", mensaje: "texto largo" }, T)), "FORCE_PASS");
eq("cliente no cambia a 'godben'", code(call("auth.cambiarClave", { actual: c1.d.clave_temporal, nueva: "godben12345" }, T)), "WEAK");
eq("cliente cambia clave", code(call("auth.cambiarClave", { actual: c1.d.clave_temporal, nueva: "MiClaveSur2026" }, T)), "ok");
eq("ya sin fc: resumen ok", code(call("cliente.resumen", {}, T)), "ok");
eq("login con clave vieja falla", code(call("auth.login", { user: c1.d.usuario, pass: c1.d.clave_temporal })), "AUTH");

// 5) Aislamiento: cliente no entra a admin ni ve datos ajenos
eq("cliente no accede a admin.clientes", code(call("admin.clientes", {}, T)), "FORBIDDEN");
eq("cliente no accede a admin.tabla", code(call("admin.tabla", { nombre: "Clientes" }, T)), "FORBIDDEN");
eq("root no usa vista cliente", code(call("cliente.resumen", {}, R)), "FORBIDDEN");
const L2 = call("auth.login", { user: c2.d.usuario, pass: c2.d.clave_temporal }).d.token; call("auth.cambiarClave", { actual: c2.d.clave_temporal, nueva: "OtraClaveSur2026" }, L2);
const idC1 = c1.d.id, idC2 = c2.d.id;

// 6) Ventas y etapas
eq("etapa inválida", code(call("admin.venta.guardar", { cliente: idC1, etapa: "inexistente" }, R)), "VALID");
const v = call("admin.venta.guardar", { cliente: idC1, propiedad: "Parcela Malalhue", etapa: "visita", monto_clp: "85000000", nota: "Visita el sábado a las 11:00" }, R); eq("crear venta", code(v), "ok");
call("admin.venta.guardar", { id: v.d.id, cliente: idC1, etapa: "antecedentes", monto_clp: "85000000", nota: "Revisando deslindes" }, R);
const res1 = call("cliente.resumen", {}, T).d;
eq("cliente ve su venta en 'antecedentes'", [res1.ventas.length, res1.ventas[0].etapa, res1.ventas[0].historial.length], [1, "antecedentes", 2]);
eq("cliente 2 NO ve ventas del cliente 1", call("cliente.resumen", {}, L2).d.ventas.length, 0);
eq("6 etapas desde la hoja", res1.etapas.length, 6);

// 7) Consultas privadas
eq("consulta muy corta", code(call("cliente.consulta", { asunto: "a", mensaje: "x" }, T)), "VALID");
const q = call("cliente.consulta", { asunto: "Agua del pozo", mensaje: "¿El pozo tiene derechos de agua inscritos?" }, T); eq("consulta enviada", code(q), "ok");
eq("aviso por correo sin contenido", [mails.length, mails[0].body.includes("derechos de agua")], [1, false]);
eq("cliente 2 NO ve consulta ajena", call("cliente.resumen", {}, L2).d.consultas.length, 0);
let rl = ""; for (let i = 0; i < 11; i++) rl = code(call("cliente.consulta", { asunto: "Otra " + i, mensaje: "mensaje de prueba " + i }, T)); eq("límite diario de consultas", rl, "RATE");
const bandeja = call("admin.consultas", {}, R).d.consultas; eq("root ve consulta con contenido", bandeja.some((x) => x.mensaje.includes("derechos de agua")), true);
eq("responder", code(call("admin.consulta.responder", { id: q.d.id, respuesta: "Sí, están inscritos; te envío el certificado." }, R)), "ok");
eq("cliente ve respuesta", call("cliente.resumen", {}, T).d.consultas.find((x) => x.id === q.d.id).estado, "respondida");

// 8) Estado, reinicio de clave y desactivación
eq("estado inválido", code(call("admin.cliente.estado", { id: idC1, estado: "xx" }, R)), "VALID");
eq("pausar", code(call("admin.cliente.estado", { id: idC1, estado: "en_pausa", notas: "Prefiere WhatsApp" }, R)), "ok");
eq("inactivar bloquea el login", (call("admin.cliente.estado", { id: idC2, estado: "inactivo" }, R), code(call("auth.login", { user: c2.d.usuario, pass: "OtraClaveSur2026" }))), "AUTH");
const rs = call("admin.cliente.resetClave", { id: idC2 }, R); eq("reiniciar clave reactiva", [code(rs), code(call("auth.login", { user: c2.d.usuario, pass: rs.d.clave_temporal }))], ["ok", "ok"]);

// 9) Demo enmascara (root nuevo en demo no existe: simulamos sesión demo)
const demoTok = "demo-token"; cacheStore["s:" + demoTok] = JSON.stringify({ u: "godben", r: "root", d: true });
const dl = call("admin.clientes", {}, demoTok).d; eq("demo enmascara nombre/correo", [dl.clientes[0].nombre.endsWith("***"), dl.clientes[0].email.includes("***")], [true, true]);
eq("demo oculta consultas", call("admin.consultas", {}, demoTok).d.consultas.every((x) => x.mensaje === ""), true);
eq("demo oculta tabla Consultas", call("admin.tabla", { nombre: "Consultas" }, demoTok).d.filas.every((x) => !("mensaje" in x)), true);
eq("demo no responde", code(call("admin.consulta.responder", { id: q.d.id, respuesta: "hola" }, demoTok)), "DEMO");
console.log(fails ? `\n${fails} FALLAS` : "\nTODO OK"); process.exit(fails ? 1 : 0);
})();
