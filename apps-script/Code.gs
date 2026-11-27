/**
 * Receptor de calificaciones · Inglés I · Segundo Parcial · CBTis 179
 * Pegar en Extensiones > Apps Script de la hoja de cálculo destino.
 * Implementar como Aplicación web: Ejecutar como "Yo", Acceso "Cualquier usuario".
 */

const HOJA = "INGLES_I_P2";
const CLAVE = "BDACABDCBACDACBDCADB"; // 20 reactivos: 5 A, 5 B, 5 C, 5 D
const ENCABEZADOS = [
  "Fecha y hora", "Apellido paterno", "Apellido materno", "Nombre(s)",
  "Semestre", "Carrera", "Aciertos", "Calificación", "Respuestas",
  "Minutos", "Observación", "Dispositivo"
];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const d = JSON.parse(e.postData.contents);
    const hoja = obtenerHoja_();

    // Recalificación en servidor (no depende del navegador del alumno)
    const resp = String(d.respuestas || "").toUpperCase().slice(0, CLAVE.length);
    let aciertos = 0;
    for (let i = 0; i < CLAVE.length; i++) if (resp[i] === CLAVE[i]) aciertos++;
    const calificacion = Math.round(aciertos / CLAVE.length * 100) / 10;

    const obs = [];
    if (Number(d.aciertosCliente) !== aciertos) obs.push("NO COINCIDE CON NAVEGADOR (" + d.aciertosCliente + ")");
    if (esDuplicado_(hoja, d)) obs.push("ENVÍO DUPLICADO");
    if (Number(d.minutos) < 3) obs.push("TIEMPO MENOR A 3 MIN");

    hoja.appendRow([
      new Date(), limpiar_(d.paterno), limpiar_(d.materno), limpiar_(d.nombres),
      d.semestre || "1", d.carrera || "CIBERSEGURIDAD", aciertos, calificacion,
      resp, Number(d.minutos) || "", obs.join(" | "), String(d.agente || "").slice(0, 120)
    ]);

    return json_({ ok: true, aciertos: aciertos, calificacion: calificacion });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return json_({ ok: true, servicio: "Inglés I P2 CBTis 179 activo" });
}

function obtenerHoja_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let h = ss.getSheetByName(HOJA);
  if (!h) {
    h = ss.insertSheet(HOJA);
    h.appendRow(ENCABEZADOS);
    h.getRange(1, 1, 1, ENCABEZADOS.length).setFontWeight("bold").setBackground("#1f5c4d").setFontColor("#ffffff");
    h.setFrozenRows(1);
  }
  return h;
}

function esDuplicado_(hoja, d) {
  const n = hoja.getLastRow();
  if (n < 2) return false;
  const filas = hoja.getRange(2, 2, n - 1, 3).getValues();
  const p = limpiar_(d.paterno), m = limpiar_(d.materno), no = limpiar_(d.nombres);
  return filas.some(f => f[0] === p && f[1] === m && f[2] === no);
}

function limpiar_(s) {
  return String(s || "").trim().replace(/\s+/g, " ").toUpperCase();
}

function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
