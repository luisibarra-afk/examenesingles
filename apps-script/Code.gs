/**
 * Receptor de calificaciones · Inglés I · Segundo Parcial · CBTis 179
 * 1° semestre · Ciberseguridad
 * Pegar en Extensiones > Apps Script de la hoja de cálculo destino.
 * Implementar como Aplicación web: Ejecutar como "Yo", Acceso "Cualquier usuario".
 */

const HOJA = "INGLES_I_P2";
const CLAVE = "BDACABDCBACDACBDCADB"; // 20 reactivos: 5 A, 5 B, 5 C, 5 D

const ENCABEZADOS = ["Fecha y hora", "Nombre", "Aciertos", "Calificación", "Minutos", "Salidas de pestaña"]
  .concat(CLAVE.split("").map((c, i) => "P" + (i + 1) + " (clave " + c + ")"))
  .concat(["Observación"]);

const COL_P = 7;                    // columna G = P1
const VERDE = "#d9ead3", ROJO = "#f4cccc";

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const d = JSON.parse(e.postData.contents);
    const hoja = obtenerHoja_();

    const nombre = [d.paterno, d.materno, d.nombres].map(limpiar_).join(" ");
    const resp = String(d.respuestas || "").toUpperCase();

    // Recalificación en servidor
    let aciertos = 0;
    const marcas = [], fondos = [];
    for (let i = 0; i < CLAVE.length; i++) {
      const r = resp[i] || "-";
      if (r === CLAVE[i]) { aciertos++; marcas.push("✓ " + r); fondos.push(VERDE); }
      else { marcas.push("✗ " + r); fondos.push(ROJO); }
    }
    const calificacion = Math.round(aciertos / CLAVE.length * 100) / 10;

    const obs = [];
    if (Number(d.aciertosCliente) !== aciertos) obs.push("NO COINCIDE CON NAVEGADOR (" + d.aciertosCliente + ")");
    if (esDuplicado_(hoja, nombre)) obs.push("ENVÍO DUPLICADO");
    if (Number(d.minutos) < 3) obs.push("MENOS DE 3 MIN");

    const fila = [new Date(), nombre, aciertos, calificacion, Number(d.minutos) || 0, Number(d.salidas) || 0]
      .concat(marcas).concat([obs.join(" | ")]);
    hoja.appendRow(fila);

    const n = hoja.getLastRow();
    hoja.getRange(n, COL_P, 1, CLAVE.length).setBackgrounds([fondos]).setHorizontalAlignment("center");
    hoja.getRange(n, 3, 1, 4).setHorizontalAlignment("center");
    hoja.getRange(n, 4).setFontWeight("bold").setFontColor(calificacion < 6 ? "#a61c1c" : "#1f5c4d");
    if ((Number(d.salidas) || 0) > 0) hoja.getRange(n, 6).setBackground("#fce8b2");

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
  if (h) {
    const actual = h.getRange(1, 1, 1, ENCABEZADOS.length).getValues()[0].join("|");
    if (actual === ENCABEZADOS.join("|")) return h;
    h.setName(HOJA + "_anterior_" + Utilities.formatDate(new Date(), "America/Mexico_City", "yyyyMMdd_HHmm"));
  }
  h = ss.insertSheet(HOJA, 0);
  h.appendRow(ENCABEZADOS);
  h.getRange(1, 1, 1, ENCABEZADOS.length)
    .setFontWeight("bold").setBackground("#a61c1c").setFontColor("#ffffff")
    .setHorizontalAlignment("center").setWrap(true);
  h.setFrozenRows(1);
  h.setFrozenColumns(2);
  h.setColumnWidth(1, 140);
  h.setColumnWidth(2, 280);
  h.setColumnWidths(3, 4, 95);
  h.setColumnWidths(COL_P, CLAVE.length, 95);
  h.setColumnWidth(COL_P + CLAVE.length, 260);
  h.getRange("A:A").setNumberFormat("dd/MM/yyyy HH:mm");
  return h;
}

function esDuplicado_(hoja, nombre) {
  const n = hoja.getLastRow();
  if (n < 2) return false;
  return hoja.getRange(2, 2, n - 1, 1).getValues().some(f => f[0] === nombre);
}

function limpiar_(s) {
  return String(s || "").trim().replace(/\s+/g, " ").toUpperCase();
}

function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
