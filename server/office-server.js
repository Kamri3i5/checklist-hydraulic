#!/usr/bin/env node
// Office receiver for the elevator checklist apps (checklist-electric / checklist-hydraulic).
// Runs on one office PC. The tablet uploads the PDF act right after saving; this server keeps it in a folder,
// sends it to the printer, and shows an "Inbox" page (http://localhost:8787) with Open / Print buttons.
// No dependencies: needs only Node.js 18+. Settings: server/config.json (copy config.example.json).
'use strict';
const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { execFile } = require('child_process');

// ---------- settings ----------
const CFG_PATH = process.env.OFFICE_CONFIG || path.join(__dirname, 'config.json');
let cfg = {};
try { cfg = JSON.parse(fs.readFileSync(CFG_PATH, 'utf8')); } catch (e) {
  console.error('Не найден или испорчен ' + CFG_PATH + '. Скопируйте config.example.json в config.json и заполните.');
  process.exit(1);
}
const PORT = Number(cfg.port) || 8787;
const KEY = String(cfg.key || '');
const INBOX = path.resolve(__dirname, cfg.inboxDir || 'inbox');
const AUTO_PRINT = cfg.autoPrint !== false;
const PRINTER = String(cfg.printer || '');           // empty = default printer
const ORIGINS = (cfg.allowedOrigins || ['https://kamri3i5.github.io']).map(String);
const MAX_BYTES = 20 * 1024 * 1024;
if (KEY.length < 8) { console.error('В config.json нужен "key" — пароль не короче 8 символов.'); process.exit(1); }
fs.mkdirSync(INBOX, { recursive: true });

// ---------- helpers ----------
function log() { console.log(new Date().toLocaleString(), '-', Array.prototype.join.call(arguments, ' ')); }
function safeEq(a, b) {
  const x = crypto.createHash('sha256').update(String(a)).digest(), y = crypto.createHash('sha256').update(String(b)).digest();
  return crypto.timingSafeEqual(x, y);
}
// Simple brake against password guessing: after 20 wrong keys in 10 minutes, refuse for 10 minutes.
let badKeys = [], lockedUntil = 0;
function keyOk(k) {
  const now = Date.now();
  if (now < lockedUntil) return null;
  if (k && safeEq(k, KEY)) return true;
  badKeys = badKeys.filter(t => now - t < 600000); badKeys.push(now);
  if (badKeys.length >= 20) { lockedUntil = now + 600000; badKeys = []; log('Слишком много неверных паролей, приём закрыт на 10 минут'); }
  return false;
}
function cors(req, res) {
  const o = req.headers.origin;
  if (o && ORIGINS.indexOf(o) !== -1) {
    res.setHeader('Access-Control-Allow-Origin', o);
    res.setHeader('Vary', 'Origin');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'X-Office-Key');
    res.setHeader('Access-Control-Max-Age', '86400');
  }
}
function json(res, code, obj) { res.writeHead(code, { 'Content-Type': 'application/json; charset=utf-8' }); res.end(JSON.stringify(obj)); }
function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = []; let size = 0;
    req.on('data', c => { size += c.length; if (size > MAX_BYTES) { reject(Object.assign(new Error('too large'), { code: 413 })); req.destroy(); } else chunks.push(c); });
    req.on('end', () => resolve(Buffer.concat(chunks)));
    req.on('error', reject);
  });
}
// Minimal multipart/form-data parser: returns { fieldName: { value: Buffer, filename } }.
function parseMultipart(buf, contentType) {
  const m = /boundary=(?:"([^"]+)"|([^;]+))/i.exec(contentType || '');
  if (!m) return null;
  const boundary = Buffer.from('--' + (m[1] || m[2]).trim());
  const out = {};
  let pos = buf.indexOf(boundary);
  while (pos !== -1) {
    let start = pos + boundary.length;
    if (buf.slice(start, start + 2).toString() === '--') break;
    start += 2; // CRLF
    const headEnd = buf.indexOf('\r\n\r\n', start);
    if (headEnd === -1) break;
    const head = buf.slice(start, headEnd).toString('utf8');
    const next = buf.indexOf(boundary, headEnd + 4);
    if (next === -1) break;
    const value = buf.slice(headEnd + 4, next - 2); // strip CRLF before boundary
    const nm = /name="([^"]*)"/i.exec(head), fn = /filename="([^"]*)"/i.exec(head);
    if (nm) out[nm[1]] = { value: value, filename: fn ? fn[1] : null };
    pos = next;
  }
  return out;
}
function field(parts, k, max) { return parts[k] ? parts[k].value.toString('utf8').slice(0, max || 1000) : ''; }
function cleanName(s) { return String(s || '').replace(/[\\/:*?"<>|\r\n\t]+/g, '_').replace(/\s+/g, ' ').trim().slice(0, 110); }
function stamp(d) { const p = n => String(n).padStart(2, '0'); return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()) + '_' + p(d.getHours()) + '-' + p(d.getMinutes()) + '-' + p(d.getSeconds()); }
function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }

// ---------- storage: <name>.pdf + <name>.json (caption, app, uid, printed) ----------
function metaPath(pdf) { return path.join(INBOX, pdf.replace(/\.pdf$/i, '.json')); }
function readMeta(pdf) { try { return JSON.parse(fs.readFileSync(metaPath(pdf), 'utf8')); } catch (e) { return {}; } }
function writeMeta(pdf, meta) { fs.writeFileSync(metaPath(pdf), JSON.stringify(meta, null, 2)); }
function listPdfs() {
  return fs.readdirSync(INBOX).filter(f => /\.pdf$/i.test(f)).sort().reverse();
}
function findByUid(uid) {
  if (!uid) return null;
  for (const f of listPdfs()) if (readMeta(f).uid === uid) return f;
  return null;
}
function validPdfName(name) { return /^[^\\/]+\.pdf$/i.test(name) && listPdfs().indexOf(name) !== -1; }

// ---------- printing ----------
function sumatraPath() {
  const c = [cfg.sumatraPath, process.env.LOCALAPPDATA && path.join(process.env.LOCALAPPDATA, 'SumatraPDF', 'SumatraPDF.exe'),
    'C:\\Program Files\\SumatraPDF\\SumatraPDF.exe', 'C:\\Program Files (x86)\\SumatraPDF\\SumatraPDF.exe',
    path.join(__dirname, 'SumatraPDF.exe')].filter(Boolean);
  for (const p of c) { try { if (fs.existsSync(p)) return p; } catch (e) { /* */ } }
  return null;
}
function printCommand(file) {
  if (process.platform === 'win32') {
    const s = sumatraPath();
    if (!s) return null;
    return [s, PRINTER ? ['-print-to', PRINTER, '-silent', file] : ['-print-to-default', '-silent', file]];
  }
  return ['lp', (PRINTER ? ['-d', PRINTER] : []).concat([file])];
}
let printChain = Promise.resolve();
function printPdf(name) {
  printChain = printChain.then(() => new Promise(resolve => {
    const file = path.join(INBOX, name), cmd = printCommand(file), meta = readMeta(name);
    if (!cmd) {
      meta.printError = 'Не найден SumatraPDF — печать не выполнена'; writeMeta(name, meta);
      log('НЕ НАПЕЧАТАНО (нет SumatraPDF):', name); return resolve();
    }
    execFile(cmd[0], cmd[1], { timeout: 120000, windowsHide: true }, err => {
      if (err) { meta.printError = String(err.message).slice(0, 300); log('Ошибка печати:', name, err.message); }
      else { meta.printedAt = new Date().toISOString(); delete meta.printError; log('Напечатано:', name); }
      writeMeta(name, meta); resolve();
    });
  }));
  return printChain;
}

// ---------- inbox page ----------
function inboxHtml() {
  const rows = listPdfs().slice(0, 300).map(f => {
    const m = readMeta(f), enc = encodeURIComponent(f);
    const st = m.printedAt ? '<span class="ok">напечатано ' + esc(new Date(m.printedAt).toLocaleString()) + '</span>'
      : m.printError ? '<span class="err">' + esc(m.printError) + '</span>' : '<span class="wait">не напечатано</span>';
    return '<tr><td class="t">' + esc(m.receivedAt ? new Date(m.receivedAt).toLocaleString() : '') + '</td>' +
      '<td><b>' + esc(m.title || f) + '</b><div class="cap">' + esc(m.caption || '').replace(/\n/g, '<br>') + '</div></td>' +
      '<td>' + st + '</td><td class="a"><a href="/files/' + enc + '" target="_blank">Открыть</a>' +
      '<form method="post" action="/print/' + enc + '"><button>Печать</button></form></td></tr>';
  }).join('');
  return '<!doctype html><html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
    '<meta http-equiv="refresh" content="30"><title>Входящие чек-листы</title><style>' +
    'body{font:15px system-ui,sans-serif;margin:20px;color:#111}h1{font-size:20px}table{border-collapse:collapse;width:100%}' +
    'td,th{border-bottom:1px solid #ddd;padding:8px;vertical-align:top;text-align:left}.t{white-space:nowrap;color:#555}.cap{color:#555;font-size:13px;margin-top:4px}' +
    '.a{white-space:nowrap}.a form{display:inline;margin-left:8px}button{padding:4px 12px;cursor:pointer}.ok{color:#15803d}.err{color:#b91c1c}.wait{color:#b45309}' +
    '</style></head><body><h1>Входящие чек-листы</h1><p>Папка: ' + esc(INBOX) + ' · автопечать: ' + (AUTO_PRINT ? 'вкл' : 'выкл') +
    (PRINTER ? ' · принтер: ' + esc(PRINTER) : ' · принтер по умолчанию') + '</p>' +
    '<table><thead><tr><th>Получено</th><th>Чек-лист</th><th>Печать</th><th></th></tr></thead><tbody>' +
    (rows || '<tr><td colspan="4">Пока пусто</td></tr>') + '</tbody></table></body></html>';
}
// Inbox and files: HTTP Basic auth, any user name, password = key.
function basicOk(req) {
  const h = req.headers.authorization || '';
  if (!/^Basic /i.test(h)) return false;
  const dec = Buffer.from(h.slice(6), 'base64').toString('utf8');
  return keyOk(dec.slice(dec.indexOf(':') + 1)) === true;
}
function askLogin(res) { res.writeHead(401, { 'WWW-Authenticate': 'Basic realm="Checklist inbox", charset="UTF-8"', 'Content-Type': 'text/plain; charset=utf-8' }); res.end('Нужен пароль'); }

// ---------- server ----------
const server = http.createServer(async (req, res) => {
  try {
    cors(req, res);
    const url = new URL(req.url, 'http://x');
    const p = decodeURIComponent(url.pathname);
    if (req.method === 'OPTIONS') { res.writeHead(204); return res.end(); }

    if (req.method === 'GET' && p === '/ping') {
      const ok = keyOk(req.headers['x-office-key']);
      return json(res, ok === null ? 429 : ok ? 200 : 401, { ok: !!ok, error: ok === null ? 'locked' : ok ? undefined : 'auth' });
    }

    if (req.method === 'POST' && p === '/upload') {
      const ok = keyOk(req.headers['x-office-key']);
      if (ok === null) return json(res, 429, { ok: false, error: 'locked' });
      if (!ok) return json(res, 401, { ok: false, error: 'auth' });
      const body = await readBody(req);
      const parts = parseMultipart(body, req.headers['content-type']);
      if (!parts || !parts.file) return json(res, 400, { ok: false, error: 'no file' });
      const pdf = parts.file.value;
      if (pdf.slice(0, 5).toString('latin1') !== '%PDF-') return json(res, 400, { ok: false, error: 'not a pdf' });
      const uid = field(parts, 'uid', 80);
      const dup = findByUid(uid);
      if (dup) { log('Повтор, уже есть:', dup); return json(res, 200, { ok: true, id: dup, duplicate: true }); }
      const app = field(parts, 'app', 20).replace(/[^a-z]/gi, '');
      const title = cleanName(field(parts, 'filename', 200).replace(/\.pdf$/i, '')) || 'checklist';
      const now = new Date();
      const name = stamp(now) + (app ? '_' + app : '') + '_' + title + '.pdf';
      fs.writeFileSync(path.join(INBOX, name), pdf);
      writeMeta(name, { uid: uid, app: app, title: title, caption: field(parts, 'caption', 1000), receivedAt: now.toISOString() });
      log('Получено:', name, '(' + Math.round(pdf.length / 1024) + ' КБ)');
      if (AUTO_PRINT) printPdf(name);
      return json(res, 200, { ok: true, id: name });
    }

    // Everything below is the office side: inbox page and files.
    if (!basicOk(req)) return askLogin(res);
    if (req.method === 'GET' && p === '/') {
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' }); return res.end(inboxHtml());
    }
    if (req.method === 'GET' && p.indexOf('/files/') === 0) {
      const name = p.slice(7);
      if (!validPdfName(name)) { res.writeHead(404); return res.end(); }
      res.writeHead(200, { 'Content-Type': 'application/pdf', 'Content-Disposition': 'inline; filename*=UTF-8\'\'' + encodeURIComponent(name) });
      return fs.createReadStream(path.join(INBOX, name)).pipe(res);
    }
    if (req.method === 'POST' && p.indexOf('/print/') === 0) {
      const name = p.slice(7);
      if (!validPdfName(name)) { res.writeHead(404); return res.end(); }
      await printPdf(name);
      res.writeHead(303, { Location: '/' }); return res.end();
    }
    res.writeHead(404); res.end();
  } catch (e) {
    const code = e && e.code === 413 ? 413 : 500;
    log('Ошибка:', e && e.message);
    if (!res.headersSent) json(res, code, { ok: false, error: code === 413 ? 'too large' : 'server' });
  }
});
server.listen(PORT, cfg.host || '127.0.0.1', () => {
  log('Сервер чек-листов запущен: http://localhost:' + PORT + '  (папка ' + INBOX + ')');
  if (AUTO_PRINT && process.platform === 'win32' && !sumatraPath()) log('ВНИМАНИЕ: SumatraPDF не найден — файлы будут приниматься, но не печататься.');
});
