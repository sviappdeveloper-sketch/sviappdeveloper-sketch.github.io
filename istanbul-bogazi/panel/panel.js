/* İstanbul Boğazı yönetici paneli. Yalnızca okur. Erişimi bu sayfa değil, sunucudaki firestore.rules (admin) korur.
   Oyuncudan gelen her metin textContent ile yazılır. */
import { initializeApp } from 'https://www.gstatic.com/firebasejs/12.19.0/firebase-app.js';
import { getAuth, onAuthStateChanged, sendSignInLinkToEmail, isSignInWithEmailLink, signInWithEmailLink, signInWithPopup, GoogleAuthProvider, signOut } from 'https://www.gstatic.com/firebasejs/12.19.0/firebase-auth.js';
import { getFirestore, collection, doc, getDoc, getDocs, getCountFromServer, query, where, orderBy, limit, startAfter, Timestamp } from 'https://www.gstatic.com/firebasejs/12.19.0/firebase-firestore.js';

const app = initializeApp({ apiKey: 'AIzaSyAOT_PTRfaYWQU4VEisYExPWwl_w1ZaGWI', authDomain: 'oyun-kutusu-953d6.firebaseapp.com', projectId: 'oyun-kutusu-953d6', appId: '1:773642117783:web:b4779cf9ee0a4eda22bfd2' });
const auth = getAuth(app), db = getFirestore(app), kok = document.getElementById('kok');
auth.languageCode = 'tr';
const SAYFA = location.origin + location.pathname, GUN = 86400000, ANAHTAR = 'ib-panel-eposta';
const LEVELS = [0, 30, 100, 250, 500, 900, 1500, 2500, 4000, 6000], ROL = { owner: 'Komutan', elder: 'Çavuş', member: 'Er' };

const bugun = () => Math.floor((Date.now() + 10800000) / GUN);
const hafta = () => Math.floor((Math.floor(Date.now() / GUN) + 3) / 7);
const S = n => Number(n || 0).toLocaleString('tr-TR');
const ms = t => t && t.toMillis ? t.toMillis() : 0;
const tarih = t => t ? new Date(t).toLocaleDateString('tr-TR', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Europe/Istanbul' }) : 'yok';
const gunAdi = d => new Date(d * GUN).toLocaleDateString('tr-TR', { day: 'numeric', month: 'short', timeZone: 'UTC' });
function once(t) {
  if (!t) return 'yok';
  const f = Math.max(0, Date.now() - t), dk = Math.floor(f / 60000);
  return dk < 2 ? 'az önce' : dk < 60 ? dk + ' dk önce' : dk < 1440 ? Math.floor(dk / 60) + ' saat önce' : dk < 43200 ? Math.floor(dk / 1440) + ' gün önce' : tarih(t);
}
function h(ad, sinif, ...ic) { const e = document.createElement(ad); if (sinif) e.className = sinif; ic.flat().forEach(x => { if (x !== null && x !== undefined) e.append(x instanceof Node ? x : String(x)); }); return e; }
function dugme(yazi, sinif, is) { const b = h('button', sinif, yazi); b.type = 'button'; b.addEventListener('click', () => is(b)); return b; }
const yerel = { al() { try { return localStorage.getItem(ANAHTAR) || ''; } catch (e) { return ''; } }, yaz(v) { try { localStorage.setItem(ANAHTAR, v); } catch (e) {} } };
function hata(e) {
  console.error(e);
  const c = String(e && e.code || '');
  if (/permission/.test(c)) return 'Bu hesabın paneli görme yetkisi yok. Çıkış yapıp yönetici hesabıyla girin.';
  if (/quota|too-many|resource-exhausted/.test(c)) return 'Günlük ücretsiz sınır doldu. Yarın yeniden deneyin.';
  if (/invalid-action-code|expired-action/.test(c)) return 'Bağlantının süresi dolmuş ya da daha önce kullanılmış. Yeni bağlantı isteyin.';
  if (/invalid-email/.test(c)) return 'E-posta adresi bağlantıyla eşleşmiyor.';
  return 'Bağlantı kurulamadı. İnterneti kontrol edip yeniden deneyin.' + (c ? ' (' + c + ')' : '');
}

/* ---------- Giriş ---------- */
function girisEkrani(mesaj) {
  const gelen = isSignInWithEmailLink(auth, location.href), not = h('p', mesaj ? 'uyari' : 'soft', mesaj || (gelen ? 'Girişi tamamlamak için yönetici e-postasını yazın.' : 'E-postanıza bir giriş bağlantısı gelecek. Şifre yok.'));
  not.setAttribute('role', 'status');
  const g = h('input'); g.type = 'email'; g.autocomplete = 'email'; g.required = true; g.id = 'eposta'; g.value = yerel.al();
  const l = h('label', '', 'Yönetici e-postası'); l.htmlFor = 'eposta';
  const b = h('button', 'ana', gelen ? 'Girişi tamamla' : 'Giriş bağlantısı gönder'), f = h('form', '', l, g, b);
  f.addEventListener('submit', async o => {
    o.preventDefault(); b.disabled = true; const adres = g.value.trim().toLowerCase();
    try {
      if (gelen) { await tamamla(adres); return; }
      await sendSignInLinkToEmail(auth, adres, { url: SAYFA, handleCodeInApp: true });
      yerel.yaz(adres); not.className = ''; not.textContent = 'Bağlantı gönderildi. E-postayı açıp bağlantıya dokunun. Gelmediyse istenmeyen klasörüne bakın.';
      setTimeout(() => { b.disabled = false; b.textContent = 'Yeniden gönder'; }, 30000);
    } catch (e) { not.className = 'uyari'; not.textContent = hata(e); b.disabled = false; if (gelen) { history.replaceState(null, '', SAYFA); setTimeout(() => girisEkrani(not.textContent), 0); } }
  });
  const goo = dugme('Google ile gir', 'ana', async () => {
    goo.disabled = true; const s = new GoogleAuthProvider(); s.setCustomParameters({ prompt: 'select_account' });
    try { await signInWithPopup(auth, s); } catch (e) { goo.disabled = false; if (!/popup-closed|cancelled-popup/.test(String(e && e.code))) { not.className = 'uyari'; not.textContent = /popup-blocked/.test(String(e.code)) ? 'Tarayıcı giriş penceresini engelledi. Açılır pencerelere izin verip yeniden dokunun.' : hata(e); } }
  });
  if (!gelen) b.className = '';
  kok.replaceChildren(h('section', 'giris', h('h1', '', 'İstanbul Boğazı paneli'), gelen ? null : goo, gelen ? null : h('h2', 'ya', 'ya da e-postayla'), not, f));
}
async function tamamla(adres) { await signInWithEmailLink(auth, adres, location.href); yerel.yaz(adres); history.replaceState(null, '', SAYFA); }

/* ---------- Veri ---------- */
const say = q => getCountFromServer(q).then(r => r.data().count);
const k = (...y) => collection(db, ...y);
const liste = q => getDocs(q).then(s => s.docs.map(d => ({ ...d.data(), id: d.id, _d: d })));
const tek = (...y) => getDoc(doc(db, ...y)).then(d => d.exists() ? { ...d.data(), id: d.id } : null);
const saklanan = new Map();
function sakla(a, f) { if (!saklanan.has(a)) saklanan.set(a, f().catch(e => { saklanan.delete(a); throw e; })); return saklanan.get(a); }
const profil = id => sakla('p/' + id, () => tek('profiles', id));
const giris = id => sakla('s/' + id, () => tek('stats', id));
const bolukAdi = id => id ? sakla('c/' + id, () => tek('clubs', id)).then(c => c ? c.name : 'Kapanmış bölük') : Promise.resolve('');
const sonGunler = (s, n) => s ? (s.days || []).filter(d => d > bugun() - n && d <= bugun()).length : 0;
const siklik = n => n >= 20 ? 'Hemen her gün' : n >= 8 ? 'Sık' : n >= 3 ? 'Ara sıra' : 'Seyrek';

function sayi(ad, deger, ek) { return h('div', '', h('b', '', deger), h('span', '', ad, ek ? h('br') : null, ek || null)); }
function gunSeridi(s) {
  const t = bugun(), v = new Set(s && s.days || []), e = h('div', 'gunler');
  for (let d = t - 29; d <= t; d++) { const i = h('i', v.has(d) ? 'v' : ''); i.title = gunAdi(d) + (v.has(d) ? ': girdi' : ': girmedi'); e.append(i); }
  e.setAttribute('role', 'img'); e.setAttribute('aria-label', 'Son 30 günde ' + sonGunler(s, 30) + ' gün girdi'); return e;
}

/* ---------- Sekmeler ---------- */
async function genel() {
  const t = bugun(), st = k('stats');
  const [toplam, gun, hft, ay, uye, bol, simdi, meydan, sikayet, gunluk] = await Promise.all([
    say(st), say(query(st, where('day', '==', t))), say(query(st, where('day', '>', t - 7))), say(query(st, where('day', '>', t - 30))),
    say(k('profiles')), say(k('clubs')), say(query(k('profiles'), where('seenAt', '>', Timestamp.fromMillis(Date.now() - 420000)))),
    say(k('square')), say(k('reports')), liste(query(k('daily'), where('day', '>', t - 30), orderBy('day')))]);
  const m = new Map(gunluk.map(d => [d.day, d])), g = []; for (let d = t - 29; d <= t; d++) g.push({ day: d, n: 0, yeni: 0, ...m.get(d) });
  const yeniler = n => g.slice(-n).reduce((a, d) => a + d.yeni, 0), tepe = Math.max(1, ...g.map(d => d.n));
  const secili = h('p', '', ''); secili.setAttribute('role', 'status');
  const goster = (d, b) => { secili.textContent = gunAdi(d.day) + ': ' + S(d.n) + ' oyuncu girdi, ' + S(d.yeni) + ' tanesi yeni'; cizim.querySelectorAll('.sec').forEach(x => x.classList.remove('sec')); b.classList.add('sec'); };
  const cizim = h('div', 'grafik', g.map(d => {
    const eski = Math.max(0, d.n - d.yeni), y = h('i', 'y'), e = h('i', d.yeni ? '' : 'tek'); y.style.height = d.yeni / tepe * 94 + '%'; e.style.height = eski / tepe * 94 + '%';
    const b = dugme('', '', x => goster(d, x)); b.append(...(d.yeni ? [y] : []), e); b.setAttribute('aria-label', gunAdi(d.day) + ' ' + d.n + ' oyuncu, ' + d.yeni + ' yeni'); return b;
  }));
  goster(g[29], cizim.lastChild);
  const nokta = (r, y) => { const i = h('i'); i.style.background = 'var(--' + r + ')'; return h('span', '', i, y); };
  return [h('section', '', h('h2', '', 'Oyuncular'), h('div', 'sayilar', sayi('toplam oyuncu', S(toplam)), sayi('bugün giren', S(gun), S(yeniler(1)) + ' yeni'), sayi('son 7 günde giren', S(hft), S(yeniler(7)) + ' yeni'), sayi('son 30 günde giren', S(ay), S(yeniler(30)) + ' yeni'))),
    h('section', '', h('h2', '', 'Günlük giriş, son 30 gün'), h('p', 'anahtar', nokta('blue', 'Dönen oyuncu'), nokta('blue2', 'Yeni oyuncu')), cizim, h('div', 'eksen', h('span', '', gunAdi(t - 29)), h('span', '', 'en yüksek ' + S(tepe)), h('span', '', 'bugün')), secili),
    h('section', '', h('h2', '', 'Bölük ve sohbet'), h('div', 'sayilar', sayi('takma ad alan', S(uye)), sayi('bölük', S(bol)), sayi('şu an Bölük ekranında', S(simdi)), sayi('Meydan mesajı', S(meydan), 'son 3 gün'), sayi('şikâyet', S(sikayet))))];
}
function bolukKarti(c) {
  const lv = LEVELS.filter(n => (c.xp || 0) >= n).length, puan = c.week === hafta() ? c.score : 0;
  const bilgi = h('div', 'bilgi', h('span', '', c.count + '/30 üye'), h('span', '', 'Seviye ' + lv), h('span', '', 'Toplam ' + S(c.xp) + ' galibiyet'), h('span', '', c.open ? 'Herkese açık' : 'Onayla girilir'), h('span', '', 'Kuruluş ' + tarih(ms(c.createdAt))));
  const ic = h('div'), hareket = h('div', 'bilgi', h('span', '', 'Hareket yükleniyor…')), d = h('details', '', h('summary', '', 'Üyeler'), ic);
  (async () => {
    try {
      const m = k('clubs', c.id, 'msgs'), [uyeler, adet, son] = await Promise.all([liste(k('clubs', c.id, 'members')), say(m), liste(query(m, orderBy('at', 'desc'), limit(1)))]);
      const u = (await Promise.all(uyeler.map(async x => ({ ...x, s: await giris(x.id), p: await profil(x.id) })))).map(x => ({ ...x, g: sonGunler(x.s, 30), gor: Math.max(ms(x.s && x.s.last), ms(x.p && x.p.seenAt)) })).sort((a, b) => b.gor - a.gor);
      const t = Date.now(), ort = u.length ? u.reduce((a, x) => a + sonGunler(x.s, 7), 0) / u.length : 0;
      hareket.replaceChildren(h('span', '', 'Bugün aktif ' + u.filter(x => t - x.gor < GUN).length), h('span', '', '7 günde aktif ' + u.filter(x => t - x.gor < 7 * GUN).length), h('span', '', 'Üye başına haftada ' + ort.toLocaleString('tr-TR', { maximumFractionDigits: 1 }) + ' gün'), h('span', '', S(adet) + ' mesaj'), h('span', '', 'Son mesaj ' + once(son[0] ? ms(son[0].at) : 0)));
      ic.replaceChildren(...u.map(x => h('div', 'satir', h('div', 'ust', h('b', '', x.name), h('strong', '', ROL[x.role] || '')), h('div', 'bilgi', h('span', '', 'Son görülme ' + once(x.gor)), h('span', '', '30 günde ' + x.g + ' gün'), h('span', '', 'Bu hafta ' + S(x.week === hafta() ? x.wins : 0) + ' galibiyet')), gunSeridi(x.s))));
    } catch (e) { hareket.replaceChildren(h('span', 'uyari', hata(e))); }
  })();
  return h('div', 'satir', h('div', 'ust', h('b', '', c.name), h('strong', '', 'Bu hafta ' + S(puan) + ' puan')), bilgi, hareket, d);
}
function sayfali(sorgu, adet, kart, bos) {
  const kutu = h('div'), fazla = dugme('Daha fazla göster', '', () => yukle()); let son = null;
  async function yukle() {
    fazla.disabled = true;
    const l = await liste(query(...sorgu, ...(son ? [startAfter(son)] : []), limit(adet)));
    if (!l.length && !son) kutu.append(h('p', 'soft', bos));
    kutu.append(...await Promise.all(l.map(kart))); son = l.length ? l[l.length - 1]._d : son; fazla.hidden = l.length < adet; fazla.disabled = false;
  }
  return yukle().then(() => [kutu, fazla]);
}
async function bolukler() { return [h('section', '', h('h2', '', 'Bölükler'), h('p', 'soft', 'Bu haftanın puanına göre sıralı.'), await sayfali([k('clubs'), orderBy('rank', 'desc')], 10, bolukKarti, 'Henüz bölük kurulmadı.'))]; }
async function oyuncuKarti(s) {
  const p = await profil(s.id), b = p ? await bolukAdi(p.clubId) : '', g = sonGunler(s, 30), sus = p ? ms(p.mutedUntil) : 0;
  return h('div', 'satir', h('div', 'ust', h('b', '', p ? p.name : 'İsimsiz oyuncu ' + s.id.slice(0, 5)), h('strong', '', siklik(g))),
    h('div', 'bilgi', h('span', '', 'Son görülme ' + once(Math.max(ms(s.last), ms(p && p.seenAt)))), h('span', '', '30 günde ' + g + ' gün'), h('span', '', 'Toplam ' + S(s.n) + ' gün'), h('span', '', 'İlk giriş ' + tarih(ms(s.first))), h('span', '', 'Bölüm ' + S(s.level)),
      p ? h('span', '', b ? 'Bölük: ' + b : 'Bölüğü yok') : h('span', '', 'Takma ad almadı'), p ? h('span', '', S(p.total) + ' galibiyet') : null, p && p.strikes ? h('span', 'uyari', p.strikes + ' ihlal') : null, sus > Date.now() ? h('span', 'uyari', 'Susturuldu') : null), gunSeridi(s));
}
let sira = 'last';
async function oyuncular() {
  const sec = (a, y) => { const b = dugme(y, '', () => { sira = a; ac('oyuncular'); }); b.setAttribute('aria-pressed', String(sira === a)); return b; };
  return [h('section', '', h('h2', '', 'Oyuncular'), h('div', 'arac', sec('last', 'Son girenler'), sec('n', 'En çok gün giren'), sec('first', 'Yeni katılanlar')), h('p', 'soft', 'Yeşil kutular oyuncunun son 30 günde girdiği günlerdir.'), await sayfali([k('stats'), orderBy(sira, 'desc')], 30, oyuncuKarti, 'Henüz giriş kaydı yok. Yeni APK açılınca burada görünür.'))];
}
async function sikayetKarti(r) {
  const [e, b, c] = await Promise.all([profil(r.target), profil(r.by), bolukAdi(r.clubId)]);
  return h('div', 'satir', h('div', 'ust', h('b', '', e ? e.name : 'Silinmiş oyuncu'), h('strong', '', r.kind === 'msg' ? 'Mesaj' : 'Oyuncu')), h('div', 'bilgi', h('span', '', once(ms(r.at))), h('span', '', 'Şikâyet eden: ' + (b ? b.name : 'silinmiş oyuncu')), h('span', '', r.clubId ? 'Bölük: ' + c : 'Meydan'), e && e.strikes ? h('span', 'uyari', e.strikes + ' ihlal') : null), r.text ? h('blockquote', '', r.text) : null);
}
async function sikayetler() { return [h('section', '', h('h2', '', 'Şikâyetler'), await sayfali([k('reports'), orderBy('at', 'desc')], 30, sikayetKarti, 'Şikâyet yok.'))]; }

const SEKME = { genel: ['Genel', genel], bolukler: ['Bölükler', bolukler], oyuncular: ['Oyuncular', oyuncular], sikayetler: ['Şikâyetler', sikayetler] };
let acik = 'genel', sirano = 0;
async function ac(ad) {
  acik = ad; const no = ++sirano;
  const cubuk = h('div', 'sekme', Object.keys(SEKME).map(a => { const b = dugme(SEKME[a][0], '', () => ac(a)); b.setAttribute('role', 'tab'); b.setAttribute('aria-selected', String(a === ad)); return b; })); cubuk.setAttribute('role', 'tablist');
  const govde = h('div', '', h('p', 'soft', 'Yükleniyor…'));
  kok.replaceChildren(h('header', '', h('h1', '', 'İstanbul Boğazı paneli'), dugme('Yenile', '', () => { saklanan.clear(); ac(acik); }), dugme('Çıkış', '', () => signOut(auth))), cubuk, govde);
  try { const x = await SEKME[ad][1](); if (no === sirano) govde.replaceChildren(...x); } catch (e) { if (no === sirano) govde.replaceChildren(h('section', '', h('p', 'uyari', hata(e)))); }
}

/* ---------- Başlat ---------- */
if (isSignInWithEmailLink(auth, location.href) && yerel.al()) { try { await tamamla(yerel.al()); } catch (e) { history.replaceState(null, '', SAYFA); var ilk = hata(e); } }
onAuthStateChanged(auth, u => { if (u) { saklanan.clear(); ac('genel'); } else { girisEkrani(ilk); ilk = ''; } });
