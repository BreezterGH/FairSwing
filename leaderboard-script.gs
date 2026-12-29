// Fairswing leaderboard. Paste into Extensions > Apps Script of a blank Google Sheet,
// then Deploy > New deployment > Web app (Execute as: Me, Who has access: Anyone).
/** @OnlyCurrentDoc */
var HEAD = ['when', 'id', 'name', 'course', 'strokes', 'par', 'holes', 'drive'];

function sheet_() {
  var book = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = book.getSheetByName('Scores') || book.insertSheet('Scores');
  if (sheet.getLastRow() === 0) sheet.appendRow(HEAD);
  return sheet;
}

function reply_(data) {
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON);
}

// Plain text only, so a name can never run as a spreadsheet formula.
function clean_(value, max) {
  return String(value || '').replace(/[\u0000-\u001f]/g, '').replace(/^[\s=+\-@']+/, '').trim().slice(0, max);
}

function whole_(value, low, high) {
  var n = Number(value);
  return n === Math.floor(n) && n >= low && n <= high ? n : '';
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    var d = JSON.parse(e.postData.contents);
    var id = clean_(d.id, 24), name = clean_(d.name, 12), course = clean_(d.course, 80);
    var holes = whole_(d.holes, 1, 36);
    var strokes = holes ? whole_(d.strokes, holes, holes * 10) : '';
    var par = holes ? whole_(d.par, holes * 3, holes * 6) : '';
    var drive = whole_(d.drive, 1, 450);
    if (strokes === '' || par === '') strokes = par = holes = '';
    if (!id || !name || !course || (strokes === '' && drive === '')) return reply_({ rejected: true });
    lock.waitLock(10000);
    var sheet = sheet_();
    var seen = sheet.getDataRange().getValues().some(function (row) { return row[1] === id; });
    if (!seen) sheet.appendRow([new Date(), id, name, course, strokes, par, holes, drive]);
    return reply_({ ok: true });
  } catch (err) {
    return reply_({ error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  var rows = sheet_().getDataRange().getValues().slice(1).map(function (r) {
    return { name: String(r[2]), course: String(r[3]), strokes: Number(r[4]), par: Number(r[5]), drive: Number(r[7]) };
  });
  var rounds = {};
  rows.filter(function (r) { return r.strokes; }).forEach(function (r) {
    (rounds[r.course] = rounds[r.course] || []).push(r);
  });
  Object.keys(rounds).forEach(function (k) {
    rounds[k] = rounds[k].sort(function (a, b) { return (a.strokes - a.par) - (b.strokes - b.par); }).slice(0, 10);
  });
  var drives = rows.filter(function (r) { return r.drive; }).sort(function (a, b) { return b.drive - a.drive; }).slice(0, 10);
  return reply_({ rounds: rounds, drives: drives });
}
