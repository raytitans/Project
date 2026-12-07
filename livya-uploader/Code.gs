/**
 * Kirim Foto Livya
 * Penerima foto dari HP Debby ke Google Drive Ray.
 * Foto dipilah otomatis oleh Gemini ke subfolder. Kalau tidak yakin atau AI gagal,
 * foto tetap di folder utama (nanti dipilah manual).
 *
 * Properti Skrip (Project Settings > Script properties):
 *   PIN            wajib   kata sandi singkat; dipakai di link Debby (?k=PIN)
 *   GEMINI_KEY     wajib   kunci API Gemini (boleh sama dengan yang dipakai bot berita)
 *   GEMINI_MODEL   wajib   nama model, salin dari AI.gs bot berita
 *   ROOT_FOLDER_ID opsional ID folder Drive tujuan. Kosong = dibuat otomatis di My Drive
 */

const ROOT_NAME = 'Livya Kitchen - Foto dari Debby';
const MIN_CONF = 0.7;
const MAX_BYTES = 25 * 1024 * 1024;

const CATS = {
  tumpeng_nasi_kuning: '1 Tumpeng Nasi Kuning',
  tumpeng_sego_meduro: '2 Tumpeng Sego Meduro',
  tart_nasi_kuning:    '3 Tart Nasi Kuning',
  tart_sego_meduro:    '4 Tart Sego Meduro',
  kotak_nasi_kuning:   '5 Nasi Kotak Nasi Kuning',
  kotak_sego_meduro:   '6 Nasi Kotak Sego Meduro'
};

const PROMPT = [
  'Kamu memilah foto makanan untuk katering Livya Kitchen (Surabaya). Pilih SATU label untuk foto ini.',
  'Label yang boleh: ' + Object.keys(CATS).join(', ') + ', unknown.',
  'Panduan:',
  '- nasi_kuning = nasi berwarna kuning cerah. sego_meduro (nasi Madura) = nasi putih/gurih dengan lauk khas seperti cumi hitam, udang goreng, serundeng, mie, tuna bumbu.',
  '- tumpeng = nasi berbentuk kerucut di atas nampan/tampah besar, lauk ditata melingkar.',
  '- tart = nasi dibentuk seperti kue tart bulat bertingkat dengan hiasan.',
  '- kotak = nasi dalam dus atau box makanan (kotakan, thinwall bersekat).',
  '- unknown jika bukan salah satunya (menu cetak, orang, toko, banner, makanan lain, foto buram) atau kamu ragu antara menu/jenisnya.',
  'Jawab hanya JSON: {"label":"...","confidence":0.0-1.0}'
].join('\n');

function doGet(e) {
  const t = HtmlService.createTemplateFromFile('Index');
  t.pin = (e && e.parameter && e.parameter.k) || '';
  return t.evaluate()
    .setTitle('Kirim Foto Livya')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

function uploadPhoto(pin, name, mime, b64, thumbB64) {
  const props = PropertiesService.getScriptProperties();
  if (!pin || pin !== props.getProperty('PIN')) {
    throw new Error('PIN salah. Minta link baru ke Ray.');
  }
  const bytes = Utilities.base64Decode(b64);
  if (bytes.length > MAX_BYTES) throw new Error('File terlalu besar.');
  const root = rootFolder_(props);
  const stamp = Utilities.formatDate(new Date(), 'Asia/Jakarta', 'yyyyMMdd-HHmmss');
  const base = String(name || 'foto').replace(/[^\w.\-]+/g, '_').replace(/\.[A-Za-z0-9]+$/, '').slice(0, 60);
  const ext = /png/i.test(mime) ? '.png' : '.jpg';
  const blob = Utilities.newBlob(bytes, mime || 'image/jpeg', stamp + '_' + base + ext);
  const file = root.createFile(blob);

  const res = classify_(thumbB64, props);
  let folderName = '(folder utama)';
  if (res.label && CATS[res.label] && res.confidence >= MIN_CONF) {
    const target = subFolder_(root, CATS[res.label]);
    file.moveTo(target);
    folderName = CATS[res.label];
  }
  file.setDescription('AI: ' + (res.label || '-') + ' (' + (res.confidence || 0) + ')' + (res.error ? ' | ' + res.error : ''));
  return { ok: true, folder: folderName, label: res.label, confidence: res.confidence, aiError: res.error || '' };
}

function classify_(thumbB64, props, mime) {
  const key = props.getProperty('GEMINI_KEY');
  const model = props.getProperty('GEMINI_MODEL');
  if (!thumbB64) return { error: 'tanpa thumbnail' };
  if (!key || !model) return { error: 'GEMINI_KEY/GEMINI_MODEL belum diisi' };
  try {
    const resp = UrlFetchApp.fetch(
      'https://generativelanguage.googleapis.com/v1beta/models/' + encodeURIComponent(model) + ':generateContent',
      {
        method: 'post',
        contentType: 'application/json',
        headers: { 'x-goog-api-key': key },
        muteHttpExceptions: true,
        payload: JSON.stringify({
          contents: [{ parts: [{ text: PROMPT }, { inline_data: { mime_type: mime || 'image/jpeg', data: thumbB64 } }] }],
          generationConfig: { temperature: 0, responseMimeType: 'application/json' }
        })
      });
    if (resp.getResponseCode() !== 200) return { error: 'Gemini HTTP ' + resp.getResponseCode() };
    return parseLabel_(resp.getContentText());
  } catch (err) {
    return { error: 'Gemini gagal: ' + String(err).slice(0, 120) };
  }
}

function parseLabel_(responseText) {
  try {
    const j = JSON.parse(responseText);
    const txt = j.candidates[0].content.parts[0].text;
    const o = JSON.parse(String(txt).replace(/^```json|```$/g, '').trim());
    const label = String(o.label || '').trim();
    const conf = Number(o.confidence);
    return { label: label, confidence: isFinite(conf) ? conf : 0 };
  } catch (err) {
    return { error: 'balasan AI tidak terbaca' };
  }
}

function rootFolder_(props) {
  const id = props.getProperty('ROOT_FOLDER_ID');
  if (id) return DriveApp.getFolderById(id);
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const cached = props.getProperty('ROOT_AUTO_ID');
    if (cached) { try { return DriveApp.getFolderById(cached); } catch (e) {} }
    const it = DriveApp.getFoldersByName(ROOT_NAME);
    const f = it.hasNext() ? it.next() : DriveApp.createFolder(ROOT_NAME);
    props.setProperty('ROOT_AUTO_ID', f.getId());
    return f;
  } finally { lock.releaseLock(); }
}

function subFolder_(root, name) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const it = root.getFoldersByName(name);
    return it.hasNext() ? it.next() : root.createFolder(name);
  } finally { lock.releaseLock(); }
}

/** Jalankan sekali dari editor (pilih fungsi ini, klik Run) untuk cek pengaturan. */
function testSetup() {
  const props = PropertiesService.getScriptProperties();
  const out = [];
  out.push('PIN: ' + (props.getProperty('PIN') ? 'ada' : 'BELUM DIISI'));
  out.push('GEMINI_KEY: ' + (props.getProperty('GEMINI_KEY') ? 'ada' : 'BELUM DIISI'));
  out.push('GEMINI_MODEL: ' + (props.getProperty('GEMINI_MODEL') || 'BELUM DIISI'));
  const root = rootFolder_(props);
  out.push('Folder tujuan: ' + root.getName() + ' ' + root.getUrl());
  Object.keys(CATS).forEach(function (k) { subFolder_(root, CATS[k]); });
  out.push('Subfolder: 6 folder siap');
  // gambar uji 1x1 piksel: hanya mengecek kunci dan model bisa dipakai
  const tiny = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==';
  const r = classify_(tiny, props, 'image/png');
  out.push('Tes Gemini: ' + (r.error ? 'GAGAL (' + r.error + ')' : 'OK, balasan label=' + r.label));
  Logger.log(out.join('\n'));
}
