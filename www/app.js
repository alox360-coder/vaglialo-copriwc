// Vagliatore sedili WC — codice condiviso da sito, PWA e app Android (Capacitor).
// db.json: dati pubblici con i NOSTRI codici. db-interno.json (facoltativo): corrispondenze con i fornitori.
{
  window.T ||= (s) => s;
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const key = (s) => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase().replace(/[^A-Z0-9]/g, '');
  const fmt = (n) => (n == null ? '–' : String(+(+n).toFixed(1)).replace('.', ','));
  const rng = (r) => (!r ? '–' : r[0] === r[1] ? fmt(r[0]) : `${fmt(r[0])}–${fmt(r[1])}`);
  const euro = (n) => (n == null ? '' : '€ ' + n.toFixed(2).replace('.', ','));
  const store = { get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} } };

  // ---------- sagome (disegni nostri, schematici; il retro/cerniera è in alto) ----------
  const SHAPE = {
    F1: 'M32 10C46 10 54 24 54 40C54 58 45 70 32 70C19 70 10 58 10 40C10 24 18 10 32 10Z',
    F2: 'M32 12C47 12 57 23 57 39C57 56 46 68 32 68C18 68 7 56 7 39C7 23 17 12 32 12Z',
    F3: 'M17 10H47Q52 10 52 15V46C52 60 43 70 32 70C21 70 12 60 12 46V15Q12 10 17 10Z',
    F4: 'M11 10H53Q58 10 57 15L52 47C50 61 42 70 32 70C22 70 14 61 12 47L7 15Q6 10 11 10Z',
    F5: 'M13 12H51Q57 12 57 18V58Q57 66 49 66H15Q7 66 7 58V18Q7 12 13 12Z',
    F6: 'M15 10H49Q52 10 52 13V34C52 56 44 70 32 70C20 70 12 56 12 34V13Q12 10 15 10Z',
    F7: 'M11 10H53Q56 10 56 13V36C56 57 45 70 32 70C19 70 8 57 8 36V13Q8 10 11 10Z',
    F8: 'M11 10H53Q57 10 57 14V63Q57 70 50 70H14Q7 70 7 63V14Q7 10 11 10Z',
    F10: 'M17 2H47Q50 2 50 5V13H14V5Q14 2 17 2ZM32 18C46 18 54 30 54 44C54 59 44 70 32 70C20 70 10 59 10 44C10 30 18 18 32 18Z',
    FD: 'M12 10H52Q56 10 56 15V48C56 61 49 70 41 70V52Q41 42 32 42Q23 42 23 52V70C15 70 8 61 8 48V15Q8 10 12 10Z',
    FU: 'M32 10C47 10 56 24 56 40C56 58 46 70 32 70C18 70 8 58 8 40C8 24 17 10 32 10Z',
  };
  SHAPE.FX = SHAPE.FU;
  const HOLE = { F10: 'M32 30C39 30 43 38 43 46C43 55 38 60 32 60C26 60 21 55 21 46C21 38 25 30 32 30Z', FD: '' };
  const HOLE0 = 'M32 24C40 24 44 33 44 43C44 53 39 59 32 59C25 59 20 53 20 43C20 33 24 24 32 24Z';
  // stile "Geometrico": linea spessa, foro tenue, barra cerniera lime
  const shape = (f) => `<svg viewBox="0 0 64 76" aria-hidden="true"><path d="${SHAPE[f] || SHAPE.FX}" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" ${f === 'FU' || f === 'FX' ? 'stroke-dasharray="3 4"' : ''}/>${f === 'FD' ? '' : `<path d="${HOLE[f] || HOLE0}" fill="none" stroke="currentColor" stroke-opacity=".3" stroke-width="2"/>`}<rect x="20" y="${f === 'F10' ? 14 : 5}" width="24" height="${f === 'F10' ? 4 : 6}" rx="3" fill="var(--bar, #c6f432)"/></svg>`;
  const FIXSVG = {
    A: 'M22 8v34M16 42h12', B: 'M16 10l14 30M24 44l12-6', C: 'M22 8v24M17 20h10M17 26h10', D: 'M16 10l12 24M15 22l9-3M18 29l9-3',
  };
  const fixsvg = (t) => `<svg viewBox="0 0 100 50" aria-hidden="true"><path d="M40 16h52v7H54v20h-9z" fill="currentColor" opacity=".3"/><path d="${FIXSVG[t] || ''}" stroke="currentColor" stroke-width="4" fill="none" stroke-linecap="round"/></svg>`;

  let DB, INT = null, A = {}, byArt = {}, FN = {};
  const st = { forma: null, fix: null, showInt: store.get('vsw-int', false) };

  // ---------- caricamento ----------
  Promise.all([fetch('db.json').then((r) => r.json()), fetch('db-interno.json').then((r) => (r.ok ? r.json() : null)).catch(() => null)]).then(([db, intr]) => {
    DB = db; INT = intr && intr.articoli;
    db.articoli.forEach((a) => { a.cerniere ||= []; a.fissaggi ||= ['X']; A[a.codice] = a; });
    db.forme.forEach((f) => (FN[f.id] = f));
    FN.FU = { id: 'FU', n: 'U', nome: 'Universale' }; FN.FX = { id: 'FX', n: '?', nome: 'Forma non nota' };
    db.compat.forEach((c) => { c.k = key(c[2]) + ' ' + key(c[1]); (byArt[c[0]] ||= []).push(c); });
    const brands = [...new Set(db.compat.map((c) => c[1]).filter(Boolean))].sort();
    $('#brand').innerHTML += brands.map((b) => `<option>${esc(b)}</option>`).join('');
    $('#vbrand').innerHTML += brands.map((b) => `<option>${esc(b)}</option>`).join('');
    $('#cf').innerHTML += [...db.forme, FN.FU, FN.FX].map((f) => `<option value="${f.id}">${esc(f.n + ' · ' + f.nome)}</option>`).join('');
    $('#stats').textContent = `${db.articoli.length} sedili · ${db.compat.length} abbinamenti con ${brands.length} case ceramiche · ${db.cerniere.length} cerniere`;
    $('#intToggle').disabled = !INT; $('#intToggle').checked = !!(INT && st.showInt);
    $('#codInfo').textContent = INT ? 'I codici SW (sedili) e CR (cerniere) sono i nostri. I riferimenti dei cataloghi fornitori sono visibili solo attivando l\'opzione qui sotto.' : 'Versione pubblica: contiene solo i nostri codici.';
    buildVasi(); drawWizard(); route(); runWizard(); searchModel(); codes();
  }).catch(() => ($('#stats').textContent = 'Impossibile caricare il database.'));

  // ---------- navigazione ----------
  const views = ['vaglia', 'modello', 'foto', 'codici'];
  function route() {
    const v = views.includes(location.hash.slice(1)) ? location.hash.slice(1) : 'vaglia';
    document.querySelectorAll('[data-view]').forEach((s) => s.classList.toggle('on', s.dataset.view === v));
    document.querySelectorAll('nav a').forEach((a) => (a.getAttribute('href') === '#' + v ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current')));
    if (v === 'foto') drawPhoto();
  }
  addEventListener('hashchange', route);

  // ---------- scheda articolo ----------
  const fissTags = (a) => a.fissaggi.map((t) => `<span class="tag ${t === 'X' ? 'warn' : ''}">${t === 'X' ? 'Fissaggio da verificare' : t === 'U' ? 'Cerniera universale' : 'Fissaggio ' + t}</span>`).join('');
  function intLine(a) {
    if (!INT || !INT[a.codice]) return '';
    const i = INT[a.codice];
    return `<p class="int" ${st.showInt ? '' : 'hidden'}>Rif. interno: ${esc(i.fornitore)} ${esc(i.codice_fornitore)}${i.gruppo_fornitore ? ' (' + esc(i.gruppo_fornitore) + ')' : ''} · cerniera ${esc((i.cerniere_fornitore || []).join(', ') || '–')} · pag. ${i.pagina ?? '–'}${i.prezzo != null ? ' · listino ' + euro(i.prezzo) : ''}</p>`;
  }
  function card(a, extra = '', models = '') {
    const f = FN[a.forma] || FN.FX;
    const inferred = a.forma_fonte && a.forma_fonte.startsWith('dedotta') ? `<span class="tag warn">forma ${esc(a.forma_fonte)}</span>` : '';
    return `<article class="card"><header>${shape(a.forma)}<div><div class="code">${esc(a.codice)}</div><h3>${esc(a.nome)}</h3></div></header>
      <div class="meta"><span>Forma <b>${esc(f.n)}</b> ${esc(f.nome)}</span><span>X <b>${rng(a.X)}</b></span><span>Y <b>${rng(a.Y)}</b></span><span>Z <b>${rng(a.Z)}</b> cm</span><span>${esc(a.materiale)}</span>${a.soft ? '<span><b>Soft close</b></span>' : ''}</div>
      <div>${fissTags(a)}${a.cerniere.map((c) => `<span class="tag">${esc(c)}</span>`).join('')}${inferred}</div>
      ${extra}${a.note ? `<p class="hint" style="margin:8px 0 0">Nota: ${esc(a.note)}</p>` : ''}${models}${shopBtn(a)}${intLine(a)}</article>`;
  }
  // collegamento all'articolo nel negozio online (lo SKU dello shop è il nostro codice SW)
  function shopBtn(a) {
    const sh = DB && DB.shop; if (!a.shop || !(a.url || (sh && sh.attivo && sh.url))) return '';
    const u = a.url || sh.url.replace('{codice}', encodeURIComponent(a.codice));
    return `<p style="margin:12px 0 0"><a class="btn shop" href="${esc(u)}" target="${window.VAGLIALO_SHOP_TARGET || '_blank'}" rel="noopener">Acquista nello shop · ${esc(a.codice)}</a></p>`;
  }
  const vasi = (code, n = 8) => {
    const cs = byArt[code] || []; if (!cs.length) return '';
    return `<p class="models">Vasi: ${cs.slice(0, n).map((c) => esc(c[2]) + (c[1] ? ` (${esc(c[1])})` : '')).join(', ')}${cs.length > n ? ` e altri ${cs.length - n}` : ''}</p>`;
  };

  // ---------- profilo dei vasi: misure stimate di ogni modello dai sedili che gli vanno bene ----------
  let VASI = [];
  const med = (xs) => { const v = xs.filter((x) => x != null).sort((p, q) => p - q); return v.length ? (v.length % 2 ? v[(v.length - 1) / 2] : (v[v.length / 2 - 1] + v[v.length / 2]) / 2) : null; };
  const ctr = (r) => (r ? (r[0] + r[1]) / 2 : null);
  function buildVasi() {
    const g = new Map();
    DB.compat.forEach((c) => { const a = A[c[0]]; if (!a || a.forma === 'FU' || !c[2]) return; const k = c.k; if (!g.has(k)) g.set(k, { casa: c[1], modello: c[2], seats: new Set() }); g.get(k).seats.add(a); });
    VASI = [...g.values()].map((v) => {
      const ss = [...v.seats], tight = (k) => ss.filter((a) => a[k] && a[k][1] - a[k][0] <= 3);
      const X = med((tight('X').length ? tight('X') : ss).map((a) => ctr(a.X)));
      const Y = med((tight('Y').length ? tight('Y') : ss).map((a) => ctr(a.Y)));
      const zs = ss.filter((a) => a.Z).map((a) => a.Z); let Z = null;
      if (zs.length) { const lo = Math.max(...zs.map((z) => z[0])), hi = Math.min(...zs.map((z) => z[1])); const m = med(zs.map(ctr)); Z = lo <= hi ? [lo, hi] : [m - .5, m + .5]; }
      const fc = {}; ss.forEach((a) => { if (a.forma && a.forma !== 'FX') fc[a.forma] = (fc[a.forma] || 0) + (a.forma_fonte && a.forma_fonte.startsWith('dedotta') ? .5 : 1); });
      const forma = Object.keys(fc).sort((p, q) => fc[q] - fc[p])[0] || null;
      return { ...v, n: ss.length, X, Y, Z, forma };
    }).filter((v) => v.X || v.Y);
  }
  function vasiProbabili(X, Y, Z, tol, f, vb) {
    const out = [];
    for (const v of VASI) {
      if (vb && v.casa !== vb) continue;
      let sc = 0, ok = true, used = 0;
      for (const [u, m, lim] of [[X, v.X, tol * 1.5], [Y, v.Y, tol * 1.5]]) { if (!u) continue; if (m == null) { sc += 1; continue; } const d = Math.abs(u - m); if (d > lim) { ok = false; break; } sc += d / tol; used++; }
      if (!ok) continue;
      if (Z) { if (v.Z) { const d = Math.abs(off(Z, v.Z)); if (d > tol) continue; sc += d / tol; used++; } else sc += .5; }
      if (!used) continue;
      if (f && v.forma && v.forma !== f) sc += 1.2;
      out.push({ v, sc });
    }
    return out.sort((p, q) => p.sc - q.sc);
  }

  // ---------- vaglio in 3 passi ----------
  function drawWizard() {
    $('#forme').innerHTML = [...DB.forme, FN.FU].map((f) => `<button type="button" class="tile" data-f="${f.id}" aria-pressed="false" title="${esc(f.nome)}">${shape(f.id)}${f.id === 'FU' ? 'Non so' : f.id === 'FD' ? 'Disabili' : 'Forma ' + esc(f.n)}<small>${f.id === 'F10' ? 'Speciali' : f.id === 'FU' ? 'tutte' : f.id === 'FD' ? 'anziani' : ''}</small></button>`).join('');
    $('#fix').innerHTML = ['A', 'B', 'C', 'D'].map((t) => `<button type="button" class="tile" data-x="${t}" aria-pressed="false">${fixsvg(t)}<b>${t}</b> · ${esc(DB.fissaggi[t])}</button>`).join('') +
      `<button type="button" class="tile" data-x="" aria-pressed="false" style="grid-column:span 2">Non lo so</button>`;
  }
  $('#forme').addEventListener('click', (e) => { const b = e.target.closest('[data-f]'); if (!b) return; st.forma = b.dataset.f === st.forma ? null : b.dataset.f; runWizard(); });
  $('#fix').addEventListener('click', (e) => {
    const b = e.target.closest('[data-x]'); if (!b) return;
    const v = b.dataset.x || 'NS'; st.fixSel = st.fixSel === v ? null : v; st.fix = st.fixSel === 'NS' ? null : st.fixSel; runWizard();
  });
  ['#mx', '#my', '#mz', '#tol', '#vbrand'].forEach((s) => $(s).addEventListener('input', runWizard));
  $('#wiz').addEventListener('submit', (e) => e.preventDefault());
  $('#reset').addEventListener('click', () => { st.forma = st.fix = st.fixSel = null; ['#mx', '#my', '#mz', '#vbrand'].forEach((s) => ($(s).value = '')); runWizard(); });

  const off = (v, r) => (v < r[0] ? v - r[0] : v > r[1] ? v - r[1] : 0);
  function runWizard() {
    if (!DB) return;
    document.querySelectorAll('#forme [data-f]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.f === st.forma));
    document.querySelectorAll('#fix [data-x]').forEach((b) => b.setAttribute('aria-pressed', (b.dataset.x || 'NS') === st.fixSel));
    const X = +$('#mx').value, Y = +$('#my').value, Z = +$('#mz').value, tol = +$('#tol').value, vb = $('#vbrand').value;
    const f = st.forma && st.forma !== 'FU' ? st.forma : null;
    // passo 1
    let s1 = DB.articoli.filter((a) => (!f || a.forma === f || a.forma === 'FU' || a.forma === 'FX') && (!vb || (byArt[a.codice] || []).some((c) => c[1] === vb)));
    // passo 2
    const s2 = [];
    for (const a of s1) {
      const d = { X: 0, Y: 0, Z: 0 }; let ok = true, sc = 0;
      for (const [k, v] of [['X', X], ['Y', Y], ['Z', Z]]) {
        if (!v) continue;
        if (!a[k]) { sc += k === 'Z' ? 0.4 : 1; d[k] = null; continue; }
        d[k] = off(v, a[k]);
        const lim = k === 'X' ? tol * 1.5 : tol;
        if (Math.abs(d[k]) > lim) { ok = false; break; }
        sc += Math.abs(d[k]) / tol;
        if (k === 'X') sc += Math.abs(v - (a.X[0] + a.X[1]) / 2) / 4;
      }
      if (!ok) continue;
      if (f && a.forma !== f) sc += a.forma === 'FU' ? 0.6 : 1;
      if (a.forma_fonte && a.forma_fonte.startsWith('dedotta')) sc += 0.2;
      s2.push({ a, d, sc });
    }
    // passo 3
    const s3 = s2.filter(({ a }) => !st.fix || a.fissaggi.includes(st.fix) || a.fissaggi.includes('U') || a.fissaggi.includes('X'))
      .map((r) => (!st.fix || r.a.fissaggi.includes(st.fix) ? r : { ...r, sc: r.sc + (r.a.fissaggi.includes('U') ? 0.25 : 0.8) }))
      .sort((p, q) => p.sc - q.sc);
    $('#c1').textContent = `${s1.length} sedili`;
    $('#c2').textContent = X || Y || Z ? `${s2.length} rimasti` : '';
    $('#c3').textContent = st.fix ? `${s3.length} rimasti` : '';
    const out = $('#res');
    if (!st.forma && !X && !Y && !Z && !vb) {
      out.innerHTML = `<div class="card"><h3>Come funziona</h3><p class="hint" style="margin:8px 0 0">Scegli la sagoma, inserisci le misure del vaso e il tipo di fissaggio. A ogni passo la lista si restringe; i risultati compaiono qui, dal più simile.</p></div>`;
      return;
    }
    if (!s3.length) {
      out.innerHTML = `<div class="card"><h3>Nessun sedile compatibile</h3><p class="hint" style="margin:8px 0 0">Ricontrolla le misure, prova una tolleranza più larga o la sagoma "Non so".</p></div>`;
      return;
    }
    const sign = (v) => (v == null ? 'n.d.' : v === 0 ? 'nel range' : (v > 0 ? '+' : '') + fmt(v) + ' cm');
    const show = s3.slice(0, 30);
    const main = show.filter(({ a }) => !f || a.forma === f), others = show.filter(({ a }) => f && a.forma !== f);
    const render = ({ a, d, sc }) => {
      const lvl = sc < 1 ? ['ok', 'Molto simile'] : sc < 2.2 ? ['', 'Simile'] : ['warn', 'Da verificare'];
      const fit = X || Y || Z ? `<p style="margin:8px 0 0"><span class="tag ${lvl[0]}">${lvl[1]}</span></p><div class="fit">${[['X', X, 'Larghezza'], ['Y', Y, 'Fori→punta'], ['Z', Z, 'Interasse']].map(([k, v, l]) => `<div>${l}<strong>${v ? sign(d[k]) : '–'}</strong><small>${a[k] ? 'sedile ' + rng(a[k]) : 'non indicato'}</small></div>`).join('')}</div>` : '';
      return card(a, fit, vasi(a.codice));
    };
    const vp = X || Y || Z ? vasiProbabili(X, Y, Z, tol, f, vb).slice(0, 8) : [];
    const vpHtml = vp.length ? `<div class="card vasi"><h3>Vasi più probabili</h3><p class="hint" style="margin:4px 0 8px">Con queste misure${f ? ', questa sagoma' : ''}${vb ? ' e casa ' + esc(vb) : ''}. Tocca il tuo vaso per vedere solo i sedili che gli vanno bene.</p><ol>${vp.map(({ v, sc }, i) =>
      `<li><button type="button" class="vaso" data-m="${esc(v.modello)}" data-b="${esc(v.casa)}">${shape(v.forma || 'FX')}<span><b>${esc(v.modello)}</b> ${esc(v.casa)}<small>X ${v.X ? fmt(v.X) : '–'} · Y ${v.Y ? fmt(v.Y) : '–'} · Z ${v.Z ? rng(v.Z) : '–'} cm · ${v.n} sedili</small></span><em class="tag ${sc < 1 ? 'ok' : ''}">${sc < 1 ? 'molto simile' : 'simile'}</em></button></li>`).join('')}</ol></div>` : '';
    out.innerHTML = vpHtml + `<h3 class="sec">Sedili</h3><p class="hint">${s3.length} sedili compatibili${s3.length > 30 ? ', i 30 più simili' : ''}. La conferma finale è il modello del vaso.</p>` +
      main.map(render).join('') + (others.length ? `<h3 class="sec">Universali o con forma non indicata</h3>` + others.map(render).join('') : '');
  }

  $('#res').addEventListener('click', (e) => {
    const b = e.target.closest('.vaso'); if (!b) return;
    $('#q').value = b.dataset.m; $('#brand').value = b.dataset.b; location.hash = 'modello'; searchModel();
  });
  $('#share').addEventListener('click', async () => {
    const f = st.forma ? FN[st.forma] : null;
    const txt = ['Scheda vaso per individuazione sedile', `Sagoma: ${f ? (f.id === 'FU' ? 'non nota' : f.n + ' - ' + f.nome) : '—'}`,
      `X larghezza: ${$('#mx').value || '—'} cm`, `Y fori-punta: ${$('#my').value || '—'} cm`, `Z interasse fori: ${$('#mz').value || '—'} cm`,
      `Fissaggio: ${st.fix ? st.fix + ' - ' + DB.fissaggi[st.fix] : '—'}`].join('\n');
    try { await navigator.clipboard.writeText(window.T(txt)); $('#shareMsg').textContent = 'Scheda copiata.'; } catch { $('#shareMsg').textContent = txt; }
  });

  // ---------- ricerca per modello ----------
  function searchModel() {
    if (!DB) return;
    const q = key($('#q').value), b = $('#brand').value, out = $('#resModel');
    if (!q && !b) { out.innerHTML = `<p class="hint">Scrivi il nome di un vaso: per esempio <b>Selnova</b> mostra tutti i sedili compatibili.</p>`; $('#sugg').innerHTML = ''; return; }
    const hits = DB.compat.filter((c) => (!b || c[1] === b) && (!q || c.k.includes(q)));
    if (!hits.length) { out.innerHTML = `<div class="card"><h3>Nessun abbinamento</h3><p class="hint" style="margin:6px 0 0">Prova il <a href="#vaglia">vaglio in 3 passi</a>.</p></div>`; $('#sugg').innerHTML = ''; return; }
    const pairs = [...new Map(hits.map((c) => [c[2] + '|' + c[1], c])).values()];
    $('#sugg').innerHTML = pairs.length > 1 && pairs.length <= 40 ? pairs.map((c) => `<button class="chip" type="button" data-m="${esc(c[2])}" data-b="${esc(c[1])}">${esc(c[2])}${c[1] ? ' · ' + esc(c[1]) : ''}</button>`).join('') : pairs.length > 40 ? `<p class="hint">${pairs.length} modelli: restringi la ricerca.</p>` : '';
    const g = {}; hits.forEach((c) => (g[c[0]] ||= []).push(c));
    const ids = Object.keys(g).sort((x, y) => g[y].length - g[x].length);
    out.innerHTML = `<p class="hint">${ids.length} sedili compatibili per ${pairs.length} ${pairs.length === 1 ? 'modello' : 'modelli'}.</p>` +
      ids.slice(0, 60).map((id) => card(A[id], '', `<p class="models">Per: ${g[id].slice(0, 10).map((c) => esc(c[2]) + (c[1] ? ` (${esc(c[1])})` : '')).join(', ')}</p>`)).join('');
  }
  $('#q').addEventListener('input', searchModel);
  $('#brand').addEventListener('change', searchModel);
  $('#sugg').addEventListener('click', (e) => { const b = e.target.closest('[data-m]'); if (!b) return; $('#q').value = b.dataset.m; $('#brand').value = b.dataset.b; searchModel(); });

  // ---------- codici ----------
  let artLimit = 100;
  function codes() {
    const q = key($('#cq').value), f = $('#cf').value;
    const rows = DB.articoli.filter((a) => (!f || a.forma === f) && (!q || key(a.codice + ' ' + a.nome + ' ' + (st.showInt && INT?.[a.codice] ? INT[a.codice].codice_fornitore : '')).includes(q)));
    const showI = st.showInt && INT;
    $('#tArt').innerHTML = `<thead><tr><th>Codice</th><th>Nome</th><th>Forma</th><th>X / Y / Z (cm)</th><th>Cerniere</th>${showI ? '<th>Rif. interno</th>' : ''}</tr></thead><tbody>` +
      rows.slice(0, artLimit).map((a) => `<tr><td class="code">${esc(a.codice)}</td><td>${esc(a.nome)}</td><td>${esc((FN[a.forma] || FN.FX).n)}</td><td>${rng(a.X)} / ${rng(a.Y)} / ${rng(a.Z)}</td><td>${esc(a.cerniere.join(', '))}</td>${showI ? `<td>${esc(INT[a.codice]?.fornitore || '')} ${esc(INT[a.codice]?.codice_fornitore || '')}</td>` : ''}</tr>`).join('') + '</tbody>';
    $('#moreArt').hidden = rows.length <= artLimit;
    $('#moreArt').textContent = `Mostra altri (${rows.length - artLimit})`;
    const crn = DB.cerniere.filter((c) => !q || key(c.codice + c.descrizione).includes(q));
    $('#tCrn').innerHTML = `<thead><tr><th>Codice</th><th>Fissaggio</th><th>Descrizione</th><th>Sedili</th></tr></thead><tbody>` +
      crn.map((c) => `<tr><td class="code">${esc(c.codice)}</td><td>${esc(c.fissaggio)}</td><td>${esc(c.descrizione)}</td><td>${DB.articoli.filter((a) => a.cerniere.includes(c.codice)).length}</td></tr>`).join('') + '</tbody>';
  }
  $('#cq').addEventListener('input', () => { artLimit = 100; codes(); });
  $('#cf').addEventListener('change', () => { artLimit = 100; codes(); });
  $('#moreArt').addEventListener('click', () => { artLimit += 200; codes(); });
  $('#intToggle').addEventListener('change', (e) => {
    st.showInt = e.target.checked; store.set('vsw-int', st.showInt);
    document.querySelectorAll('.int').forEach((p) => (p.hidden = !st.showInt)); codes();
  });

  // ---------- misura da foto ----------
  // Nessun oggetto di riferimento: la foto dà le proporzioni, una misura presa col metro dà la scala.
  // I 5 punti compaiono già sulla foto e si trascinano (con lente); l'IA, dove c'è, li mette al posto giusto da sola.
  const PNAME = ['Foro sinistro', 'Foro destro', 'Punta', 'Bordo sinistro', 'Bordo destro'];
  const PCOL = ['#c6f432', '#c6f432', '#ff5a3c', '#2de1c2', '#2de1c2'];
  const TEMPLATE = [[.4, .25], [.6, .25], [.5, .85], [.22, .55], [.78, .55]];
  const REFNAME = { Z: 'interasse fori', X: 'larghezza', Y: 'fori → punta' };
  const cv = $('#cv'), cx = cv.getContext('2d');
  $('#refKind').addEventListener('change', drawPhoto); $('#refVal').addEventListener('input', drawPhoto);
  let img = null, pts = [], last = null, drag = -1, ai = null, photoBlob = null;
  const resetPts = () => { pts = TEMPLATE.map(([x, y]) => [x * cv.width, y * cv.height]); };
  function setImage(src, w, h, P0) {
    const im = new Image();
    im.onload = () => {
      const k = Math.min(1, 1600 / Math.max(im.naturalWidth, im.naturalHeight));
      img = im; cv.width = Math.round((w || im.naturalWidth) * k); cv.height = Math.round((h || im.naturalHeight) * k);
      ai = null; vc = null; vcKey = ''; $('#photoMatch') && ($('#photoMatch').innerHTML = ''); resetPts(); if (P0) pts = P0.map(([x, y]) => [x * cv.width / w, y * cv.height / h]); $('#aiOut').textContent = ''; drawPhoto(); cv.scrollIntoView({ behavior: 'smooth', block: 'center' });
    };
    im.src = src;
  }
  $('#pic').addEventListener('change', (e) => {
    const f = e.target.files[0]; if (!f) return;
    photoBlob = f; setImage(URL.createObjectURL(f));
  });
  const scale = () => cv.width / cv.getBoundingClientRect().width;
  const pos = (e) => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * cv.width / r.width, (e.clientY - r.top) * cv.height / r.height]; };
  cv.addEventListener('pointerdown', (e) => {
    if (!img) return;
    const p = pos(e); let best = -1, bd = 34 * scale();
    pts.forEach((q, i) => { const d = dist(p, q); if (d < bd) { bd = d; best = i; } });
    if (best < 0) return;
    drag = best; vc = null; cv.setPointerCapture(e.pointerId); e.preventDefault(); drawPhoto();
  });
  cv.addEventListener('pointermove', (e) => { if (drag < 0) return; const p = pos(e); pts[drag] = [Math.max(0, Math.min(cv.width, p[0])), Math.max(0, Math.min(cv.height, p[1]))]; drawPhoto(); });
  const endDrag = () => { if (drag >= 0) { drag = -1; drawPhoto(); } };
  cv.addEventListener('pointerup', endDrag); cv.addEventListener('pointercancel', endDrag);
  const EX = window.VAGLIALO_ESEMPIO;
  if (EX) {
    document.querySelectorAll('[data-ex]').forEach((el) => { el.innerHTML = EX[el.dataset.ex] || ''; });
    $('#demo').addEventListener('click', () => {
      $('#refKind').value = 'Z'; $('#refVal').value = '15'; photoBlob = null;
      setImage('data:image/svg+xml;charset=utf-8,' + encodeURIComponent(EX.foto), 900, 1000, EX.punti);
    });
  } else $('#demo').hidden = true;
  $('#undo').addEventListener('click', () => { if (!img) return; ai && ai.pts ? (pts = ai.pts.map((p) => p.slice())) : resetPts(); drawPhoto(); });
  const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  function drawPhoto() {
    cx.clearRect(0, 0, cv.width, cv.height);
    if (!img) {
      cx.fillStyle = getComputedStyle(document.body).color; cx.globalAlpha = .45; cx.font = '28px Urbanist, sans-serif'; cx.textAlign = 'center';
      cx.fillText(window.T('Carica una foto del vaso vista dall\'alto'), cv.width / 2, cv.height / 2); cx.globalAlpha = 1;
      $('#useM').disabled = true; $('#photoOut').textContent = ''; return;
    }
    cx.drawImage(img, 0, 0, cv.width, cv.height);
    const sc = scale(), R = 11 * sc;
    cx.lineWidth = 3 * sc; cx.setLineDash([10 * sc, 7 * sc]);
    const mid = [(pts[0][0] + pts[1][0]) / 2, (pts[0][1] + pts[1][1]) / 2];
    [[pts[0], pts[1], PCOL[0]], [pts[3], pts[4], PCOL[3]], [mid, pts[2], PCOL[2]]].forEach(([p, q, c]) => { cx.strokeStyle = c; cx.beginPath(); cx.moveTo(...p); cx.lineTo(...q); cx.stroke(); });
    cx.setLineDash([]);
    if (vc && drag < 0) {   // contorno trovato, solo la parte davanti ai fori
      cx.strokeStyle = '#c6f432'; cx.lineWidth = 3 * sc; cx.beginPath(); let on = false;
      vc.pts.forEach((p) => { const f = (p[0] - vc.H[0]) * vc.ax[0] + (p[1] - vc.H[1]) * vc.ax[1] >= 0; if (f) { on ? cx.lineTo(...p) : cx.moveTo(...p); on = true; } else on = false; }); cx.stroke();
    }
    cx.font = `800 ${13 * sc}px Urbanist, sans-serif`; cx.textAlign = 'center'; cx.textBaseline = 'middle';
    pts.forEach((p, i) => {
      cx.fillStyle = PCOL[i]; cx.strokeStyle = '#17191c'; cx.lineWidth = 3 * sc;
      cx.beginPath(); cx.arc(p[0], p[1], i === drag ? R * 1.4 : R, 0, 7); cx.fill(); cx.stroke();
      cx.fillStyle = '#17191c'; cx.fillText(String(i + 1), p[0], p[1] + sc);
      cx.beginPath(); cx.moveTo(p[0] - 3 * sc, p[1]); cx.lineTo(p[0] + 3 * sc, p[1]); cx.stroke();
    });
    if (drag >= 0) {   // lente d'ingrandimento nell'angolo opposto al dito
      const p = pts[drag], LR = 70 * sc, Z = 3, lx = p[0] < cv.width / 2 ? cv.width - LR - 10 * sc : LR + 10 * sc, ly = LR + 10 * sc;
      cx.save(); cx.beginPath(); cx.arc(lx, ly, LR, 0, 7); cx.clip();
      cx.drawImage(img, (p[0] - LR / Z) * img.naturalWidth / cv.width, (p[1] - LR / Z) * img.naturalHeight / cv.height, (2 * LR / Z) * img.naturalWidth / cv.width, (2 * LR / Z) * img.naturalHeight / cv.height, lx - LR, ly - LR, 2 * LR, 2 * LR);
      cx.restore(); cx.strokeStyle = PCOL[drag]; cx.lineWidth = 4 * sc; cx.beginPath(); cx.arc(lx, ly, LR, 0, 7); cx.stroke();
      cx.lineWidth = 2 * sc; cx.beginPath(); cx.moveTo(lx - 14 * sc, ly); cx.lineTo(lx + 14 * sc, ly); cx.moveTo(lx, ly - 14 * sc); cx.lineTo(lx, ly + 14 * sc); cx.stroke();
      cx.fillStyle = '#17191c'; cx.fillRect(lx - 60 * sc, ly + LR + 4 * sc, 120 * sc, 22 * sc); cx.fillStyle = PCOL[drag]; cx.fillText(window.T(PNAME[drag]), lx, ly + LR + 15 * sc);
    }
    last = null; $('#useM').disabled = true;
    const px = { Z: dist(pts[0], pts[1]), Y: dist(mid, pts[2]), X: dist(pts[3], pts[4]) };
    const k = $('#refKind').value, v = parseFloat(String($('#refVal').value).replace(',', '.'));
    if (!(v > 3 && v < 80)) {
      vc = null; vcKey = ''; $('#photoMatch') && ($('#photoMatch').innerHTML = '');
      $('#photoOut').innerHTML = `<span style="font-size:16px;font-weight:600">Metti i punti al loro posto, poi scrivi qui sopra la misura presa col metro (${REFNAME[k]}).</span><br><span class="hint">Proporzioni dalla foto: larghezza ${fmt(px.X / px.Z)} × interasse, fori→punta ${fmt(px.Y / px.Z)} × interasse.</span>`;
    } else {
      const cmpx = v / px[k];
      last = { Z: px.Z * cmpx, Y: px.Y * cmpx, X: px.X * cmpx };
      $('#photoOut').textContent = `X ${fmt(last.X)} cm · Y ${fmt(last.Y)} cm · Z ${fmt(last.Z)} cm`; $('#useM').disabled = false;
      if (drag < 0) setTimeout(() => aggiornaForma(cmpx), 0);
    }
  }

  // ---------- contorno del vaso dalla foto e confronto con i disegni delle sagome ----------
  // Dai 5 punti: raggi dal centro dell'asse, bordo più netto lungo ogni raggio, linea liscia (programmazione dinamica).
  // Si usa solo la parte anteriore (dalla linea dei fori alla punta), che è quella che il sedile deve coprire.
  let vc = null, vcKey = '';
  function vaseContour(P) {
    const s = 720 / Math.max(cv.width, cv.height), W = Math.round(cv.width * s), H = Math.round(cv.height * s);
    const oc = document.createElement('canvas'); oc.width = W; oc.height = H; const og = oc.getContext('2d', { willReadFrequently: true });
    og.drawImage(img, 0, 0, W, H); const d = og.getImageData(0, 0, W, H).data;
    let g = new Float32Array(W * H); for (let i = 0; i < W * H; i++) g[i] = .299 * d[4 * i] + .587 * d[4 * i + 1] + .114 * d[4 * i + 2];
    const K = [.06, .13, .2, .22, .2, .13, .06], t = new Float32Array(W * H);   // sfocatura gaussiana separabile
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { let a = 0; for (let k = -3; k <= 3; k++) a += K[k + 3] * g[y * W + Math.min(W - 1, Math.max(0, x + k))]; t[y * W + x] = a; }
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { let a = 0; for (let k = -3; k <= 3; k++) a += K[k + 3] * t[Math.min(H - 1, Math.max(0, y + k)) * W + x]; g[y * W + x] = a; }
    const at = (x, y) => { x = Math.max(0, Math.min(W - 1.001, x)); y = Math.max(0, Math.min(H - 1.001, y)); const i = x | 0, j = y | 0, fx = x - i, fy = y - j, o = j * W + i;
      return g[o] * (1 - fx) * (1 - fy) + g[o + 1] * fx * (1 - fy) + g[o + W] * (1 - fx) * fy + g[o + W + 1] * fx * fy; };
    const q = P.map(([x, y]) => [x * s, y * s]);
    const Hm = [(q[0][0] + q[1][0]) / 2, (q[0][1] + q[1][1]) / 2], T = q[2];
    let ax = [T[0] - Hm[0], T[1] - Hm[1]]; const al = Math.hypot(...ax); ax = [ax[0] / al, ax[1] / al]; const pe = [-ax[1], ax[0]];
    const Sc = [(q[3][0] + q[4][0]) / 2, (q[3][1] + q[4][1]) / 2], dc = (Sc[0] - Hm[0]) * ax[0] + (Sc[1] - Hm[1]) * ax[1];
    const C = [Hm[0] + ax[0] * dc, Hm[1] + ax[1] * dc];
    const b = Math.hypot(q[3][0] - q[4][0], q[3][1] - q[4][1]) / 2, af = Math.hypot(T[0] - C[0], T[1] - C[1]), ab = dc + .12 * af;
    const N = 180, M = 60, R = [], E = [];
    // la ceramica è più chiara o più scura del pavimento? lo decide il confronto dentro/fuori lungo tutti i raggi
    let inS = 0, outS = 0;
    const rays = [];
    for (let i = 0; i < N; i++) {
      const th = -Math.PI + 2 * Math.PI * i / N, dx = ax[0] * Math.cos(th) + pe[0] * Math.sin(th), dy = ax[1] * Math.cos(th) + pe[1] * Math.sin(th);
      const a = Math.cos(th) >= 0 ? af : ab, r0 = 1 / Math.sqrt((Math.cos(th) / a) ** 2 + (Math.sin(th) / b) ** 2);
      rays.push([th, dx, dy, r0]); inS += at(C[0] + dx * r0 * .88, C[1] + dy * r0 * .88); outS += at(C[0] + dx * r0 * 1.15, C[1] + dy * r0 * 1.15);
    }
    const sg = inS >= outS ? 1 : -1;
    // i punti messi a mano (punta e bordi) stanno sul contorno: lì il raggio è noto
    const pin = [T, q[3], q[4]].map((p) => { const u = p[0] - C[0], v = p[1] - C[1]; return [Math.atan2(u * pe[0] + v * pe[1], u * ax[0] + v * ax[1]), Math.hypot(u, v)]; });
    for (const [th, dx, dy, r0] of rays) {
      const rs = [], e = []; let mx = 1e-6;
      for (let j = 0; j < M; j++) {
        const r = r0 * (.72 + .58 * j / (M - 1)), x = C[0] + dx * r, y = C[1] + dy * r;
        const gr = sg * (at(x - dx, y - dy) - at(x + dx, y + dy)); rs.push(r); e.push(Math.max(0, gr)); mx = Math.max(mx, gr);
      }
      for (let j = 0; j < M; j++) {
        e[j] = e[j] / mx + .15 * j / (M - 1);
        for (const [pt, pr] of pin) { let dd = Math.abs(th - pt); dd = Math.min(dd, 2 * Math.PI - dd); if (dd < .06) e[j] += 2 * Math.exp(-(((rs[j] - pr) / (.025 * pr)) ** 2)); }
      }
      R.push(rs); E.push(e);
    }
    const dp = (off) => {
      let cost = E[off % N].slice(); const back = [];
      for (let i = 1; i < N; i++) {
        const ei = E[(i + off) % N], nc = new Array(M), bk = new Int16Array(M);
        for (let j = 0; j < M; j++) { let best = -1e9, bj = 0; for (let k = Math.max(0, j - 6); k <= Math.min(M - 1, j + 6); k++) { const v = cost[k] - .02 * Math.abs(j - k) ** 1.2; if (v > best) { best = v; bj = k; } } nc[j] = ei[j] + best; bk[j] = bj; }
        cost = nc; back.push(bk);
      }
      let j = cost.indexOf(Math.max(...cost)); const path = new Array(N); path[N - 1] = j;
      for (let i = N - 2; i >= 0; i--) { j = back[i][j]; path[i] = j; }
      const out = new Array(N); for (let i = 0; i < N; i++) out[(i + off) % N] = path[i]; return out;
    };
    const p1 = dp(0), p2 = dp(N / 2);
    const pts2 = rays.map(([th, dx, dy], i) => { const jj = Math.abs(i - N / 2) < N / 4 ? p1[i] : p2[i], r = R[i][jj]; return [(C[0] + dx * r) / s, (C[1] + dy * r) / s]; });
    return { pts: pts2, H: [Hm[0] / s, Hm[1] / s], ax, pe };
  }
  function widthsFromTip(c, cmpx) {   // larghezza del vaso (cm) a 1, 2, 3… cm dalla punta, solo davanti alla linea dei fori
    const u = c.pts.map((p) => ((p[0] - c.H[0]) * c.ax[0] + (p[1] - c.H[1]) * c.ax[1]) * cmpx), v = c.pts.map((p) => ((p[0] - c.H[0]) * c.pe[0] + (p[1] - c.H[1]) * c.pe[1]) * cmpx);
    const tip = Math.max(...u), out = {};
    for (let sd = 1; sd < tip; sd++) {
      const uu = tip - sd, xs = [];
      for (let i = 0; i < u.length; i++) { const j = (i + 1) % u.length; if ((u[i] - uu) * (u[j] - uu) <= 0 && u[i] !== u[j]) { const t = (uu - u[i]) / (u[j] - u[i]); xs.push(v[i] + t * (v[j] - v[i])); } }
      if (xs.length >= 2) out[sd] = Math.max(...xs) - Math.min(...xs);
    }
    return { tip, w: out };
  }
  let SGW = null;
  function sagomaWidths() {   // larghezza normalizzata di ogni disegno a 101 livelli (0 = retro, 100 = punta)
    SGW = (DB.sagome || []).map((sg) => {
      const P = sg.c.split(' ').map((t) => t.split(',').map(Number)), w = new Float32Array(101);
      for (let y = 0; y <= 100; y++) {
        const yy = Math.min(99.9, Math.max(.1, y)), xs = [];
        for (let i = 0; i < P.length; i++) { const a = P[i], b = P[(i + 1) % P.length]; if ((a[1] - yy) * (b[1] - yy) <= 0 && a[1] !== b[1]) xs.push(a[0] + (yy - a[1]) / (b[1] - a[1]) * (b[0] - a[0])); }
        w[y] = xs.length >= 2 ? (Math.max(...xs) - Math.min(...xs)) / 100 : 0;
      }
      return w;
    });
  }
  function confrontoForma(vw, Y, Z, vb) {
    const X = Math.max(0, ...Object.values(vw));
    if (!SGW) sagomaWidths();
    const seats = [];
    for (const a of DB.articoli) {
      if (a.sg == null) continue;
      const sg = DB.sagome[a.sg], wn = SGW[a.sg]; let se = 0, n = 0;
      for (const k in vw) {
        const sd = +k; if (sd > Y - 3) continue;
        const y = 100 - sd / sg.L * 100; if (y < 0) continue;
        const i = Math.floor(y), f = y - i, w = (wn[i] * (1 - f) + wn[Math.min(100, i + 1)] * f) * sg.W;
        se += (vw[k] - w) ** 2; n++;
      }
      if (n < 5) continue;
      const e = Math.sqrt(se / n), sc = e + Math.abs(Y - sg.L) / 1.5 + (Z && a.Z ? Math.abs(off(Z, a.Z)) / .5 : 0);
      seats.push({ a, e, sc });
    }
    // stesso disegno = stessa forma del bordo: i vasi che condividono un sedile si raggruppano
    const groups = new Map();
    for (const st_ of seats) {
      const g = groups.get(st_.a.sg);
      if (!g || st_.sc < g.sc) groups.set(st_.a.sg, { sc: st_.sc, e: st_.e, a: st_.a, seats: [] });
    }
    for (const st_ of seats) groups.get(st_.a.sg).seats.push(st_.a);
    const vm = new Map(VASI.map((v) => [key(v.casa) + '|' + key(v.modello), v]));
    const res = [];
    for (const g of [...groups.values()].sort((p, q) => p.sc - q.sc)) {
      const seen = new Set(), vs = [];
      for (const a of g.seats) for (const c of byArt[a.codice] || []) {
        if (!c[2] || (vb && c[1] !== vb)) continue;
        const k = key(c[1]) + '|' + key(c[2]); if (seen.has(k)) continue; seen.add(k);
        const v = vm.get(k); let d = 0;   // a parità di bordo, prima i vasi le cui misure tornano meglio
        if (v) { if (v.X && X) d += Math.abs(v.X - X); if (v.Y) d += Math.abs(v.Y - Y); if (v.Z && Z) d += Math.abs(off(Z, v.Z)) * 2; } else d = 3;
        vs.push({ casa: c[1], modello: c[2], d });
      }
      if (!vs.length) continue;
      vs.sort((p, q) => p.d - q.d); res.push({ ...g, vasi: vs });
    }
    return res;
  }
  function aggiornaForma(cmpx) {
    const out = $('#photoMatch'); if (!out) return;
    const k = pts.map((p) => p.map(Math.round).join(',')).join(';') + '|' + cmpx.toFixed(5) + '|' + $('#vbrand').value;
    if (k === vcKey) return; vcKey = k;
    try { vc = vaseContour(pts); } catch (e) { vc = null; out.innerHTML = ''; return; }
    const { tip, w } = widthsFromTip(vc, cmpx), Z = dist(pts[0], pts[1]) * cmpx, vb = $('#vbrand').value;
    const r = confrontoForma(w, tip, Z, vb).slice(0, 4);
    out.innerHTML = r.length ? `<div class="card vasi"><h3>Vasi con il bordo più simile</h3><p class="hint" style="margin:4px 0 8px">Ho confrontato il contorno verde della foto con i disegni delle sagome del catalogo${vb ? ' (solo ' + esc(vb) + ')' : ''}. Ogni gruppo ha la stessa forma di bordo, cioè lo stesso sedile. Tocca il tuo vaso per vedere i sedili.</p>${r.map((g, gi) => {
      const lv = g.sc < 1.2 ? ['ok', 'molto simile'] : g.sc < 2.5 ? ['', 'simile'] : ['warn', 'da verificare'];
      const more = g.vasi.length - 12, codes = [...new Set(g.seats.map((a) => a.codice))];
      return `<div class="fgrp"><p class="fgh">${shape(g.a.forma || 'FX')}<span><b>${gi + 1}ª forma</b> · scarto del bordo ${fmt(g.e)} cm</span><em class="tag ${lv[0]}">${lv[1]}</em></p><p class="hint" style="margin:0 0 6px">Sedile: ${codes.slice(0, 4).map((c) => `<button type="button" class="chip sedc" data-c="${esc(c)}">${esc(c)}</button>`).join(' ')} · va bene per ${g.vasi.length} ${g.vasi.length > 1 ? 'vasi' : 'vaso'}:</p><div class="vg">${g.vasi.map((v, i) => `<button type="button" class="chip vaso"${i >= 12 ? ' hidden' : ''} data-m="${esc(v.modello)}" data-b="${esc(v.casa)}">${esc(v.modello)} · ${esc(v.casa)}</button>`).join('')}</div>${more > 0 ? `<button type="button" class="btn ghost tutti" style="margin-top:6px;padding:6px 12px">Mostra tutti i ${g.vasi.length} vasi</button>` : ''}<div class="sedbox"></div></div>`;
    }).join('')}</div>` : '';
    drawPhoto();
  }
  $('#photoMatch') && $('#photoMatch').addEventListener('click', (e) => {
    const tt = e.target.closest('.tutti'); if (tt) { tt.closest('.fgrp').querySelectorAll('.vg [hidden]').forEach((x) => (x.hidden = false)); tt.remove(); return; }
    const sc_ = e.target.closest('.sedc'); if (sc_) { const box = sc_.closest('.fgrp').querySelector('.sedbox'); const same = box.dataset.c === sc_.dataset.c; box.dataset.c = same ? '' : sc_.dataset.c; box.innerHTML = same ? '' : card(A[sc_.dataset.c], '', vasi(sc_.dataset.c)); return; }
    const b = e.target.closest('.vaso'); if (!b) return;
    $('#q').value = b.dataset.m; $('#brand').value = b.dataset.b; location.hash = 'modello'; searchModel();
  });

  // ---------- riconoscimento con l'IA (solo dove la pagina può chiedere a Claude) ----------
  const FORMLIST = () => DB.forme.map((f) => `${f.id} = ${f.nome}`).join('; ');
  function shapeSheet() {   // tavola delle 10 sagome, come riferimento visivo per l'IA
    return new Promise((res) => {
      const W = 5, cell = 180, c = document.createElement('canvas'); c.width = W * cell; c.height = 2 * cell + 20;
      const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height);
      const fs = DB.forme; let n = 0;
      fs.forEach((f, i) => {
        const svg = shape(f.id).replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" width="110" height="130" ').replace(/currentColor/g, '#000').replace(/var\(--bar, #c6f432\)/g, '#888');
        const im = new Image();
        im.onload = () => {
          const x = (i % W) * cell, y = Math.floor(i / W) * (cell + 10);
          g.drawImage(im, x + 35, y + 8, 110, 130); g.fillStyle = '#000'; g.font = 'bold 22px sans-serif'; g.textAlign = 'center'; g.fillText(f.id, x + cell / 2, y + 165);
          if (++n === fs.length) c.toBlob(res, 'image/png');
        };
        im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
      });
    });
  }
  async function photoJpeg() {
    const c = document.createElement('canvas'), k = Math.min(1, 1280 / Math.max(cv.width, cv.height));
    c.width = Math.round(cv.width * k); c.height = Math.round(cv.height * k);
    c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
    return new Promise((res) => c.toBlob(res, 'image/jpeg', .88));
  }
  (async () => {
    let sample = null;
    try { sample = window.claude && (await window.claude.use('sample')); } catch (e) { sample = null; }
    if (!sample) return;
    try { const l = await sample.limits(); if (!l || !l.images) return; } catch (e) { return; }
    $('#aiBox').hidden = false;
    $('#aiBtn').addEventListener('click', async () => {
      if (!img) { $('#aiOut').textContent = 'Carica prima la foto del vaso.'; return; }
      const btn = $('#aiBtn'); btn.disabled = true; $('#aiOut').textContent = 'Sto guardando la foto…';
      try {
        const [photo, sheet] = await Promise.all([photoJpeg(), shapeSheet()]);
        const prompt = `Sei un tecnico che identifica vasi WC per scegliere il sedile (copriwater) giusto.
Immagine 1: foto di un vaso WC visto dall'alto, senza sedile. Immagine 2: tavola delle sagome di riferimento con il loro codice.
Sagome: ${FORMLIST()}.
Compiti:
1. Dimmi se nella foto si vede un vaso WC dall'alto, senza sedile.
2. Scegli la sagoma più simile al contorno ESTERNO del vaso (bordo superiore su cui appoggia il sedile), guardando la parte posteriore (dritta o curva) e la punta (tonda, a punta, squadrata). Dai una seconda scelta.
3. Trova nella foto, in coordinate normalizzate da 0 a 1 (x da sinistra, y dall'alto, rispetto all'immagine 1 intera): il centro del foro sinistro e del foro destro della cerniera; la punta anteriore del bordo esterno (il punto più lontano dai fori, sull'asse); il bordo esterno sinistro e destro nel punto più largo, alla stessa altezza.
4. Se si legge un marchio o un nome stampato sulla ceramica, riportalo esattamente; altrimenti null.
Rispondi SOLO con JSON: {"vaso_visibile":true,"forma":"F7","confidenza":0.7,"seconda_forma":"F6","punti":{"foro_sx":[0.35,0.28],"foro_dx":[0.62,0.28],"punta":[0.5,0.9],"bordo_sx":[0.15,0.55],"bordo_dx":[0.8,0.55]},"marchio":null,"note":"breve osservazione in italiano"}`;
        const r = await sample.json(prompt, { images: [photo, sheet], modelTier: 'complex' });
        const P = r && r.punti, keys = ['foro_sx', 'foro_dx', 'punta', 'bordo_sx', 'bordo_dx'];
        if (!r || r.vaso_visibile === false) { $('#aiOut').textContent = 'Nella foto non riconosco un vaso visto dall\'alto. Riprova inquadrando tutto il vaso, senza sedile.'; return; }
        const ok = P && keys.every((k) => Array.isArray(P[k]) && P[k].every((v) => typeof v === 'number' && v >= 0 && v <= 1));
        if (ok) { pts = keys.map((k) => [P[k][0] * cv.width, P[k][1] * cv.height]); }
        const fids = DB.forme.map((f) => f.id);
        const mk = r.marchio ? key(String(r.marchio)) : '', casa = mk ? [...$('#vbrand').options].map((o) => o.value).find((b) => b && (mk.includes(key(b)) || key(b) === mk)) : null;
        ai = { casa, forma: fids.includes(r.forma) ? r.forma : null, seconda: fids.includes(r.seconda_forma) ? r.seconda_forma : null, conf: +r.confidenza || 0, pts: ok ? pts.map((p) => p.slice()) : null };
        const fn = (id) => { const f = DB.forme.find((x) => x.id === id); return f ? `${f.id === 'FD' ? 'Disabili' : 'Forma ' + f.n} (${f.nome})` : '–'; };
        const lines = [`Forma più probabile: ${fn(ai.forma)}${ai.conf ? `, sicurezza ${Math.round(ai.conf * 100)}%` : ''}.`, ai.seconda ? `In alternativa: ${fn(ai.seconda)}.` : '',
          r.marchio ? `Marchio letto sulla ceramica: ${String(r.marchio).slice(0, 60)}.` : '', ok ? 'Ho messo i punti sulla foto: controllali e trascinali se serve.' : 'Non sono riuscito a mettere i punti: trascinali tu.',
          r.note ? String(r.note).slice(0, 200) : ''].filter(Boolean);
        $('#aiOut').textContent = lines.join('\n');
        drawPhoto();
      } catch (e) {
        $('#aiOut').textContent = e && e.code === 'rate_limited' ? 'Troppe richieste ravvicinate: riprova tra qualche minuto.' : e && e.code === 'not_granted' ? 'Il riconoscimento con l\'IA non è stato autorizzato.' : 'Il riconoscimento non è riuscito. Puoi comunque trascinare i punti a mano.';
      } finally { btn.disabled = false; }
    });
  })();
  $('#useM').addEventListener('click', () => {
    if (!last) return;
    $('#mx').value = last.X.toFixed(1); $('#my').value = last.Y.toFixed(1); $('#mz').value = last.Z.toFixed(1);
    if (ai && ai.forma && ai.conf >= .5) st.forma = ai.forma;
    if (ai && ai.casa) $('#vbrand').value = ai.casa;
    $('#tol').value = '1.5'; location.hash = 'vaglia'; runWizard();
  });
}

// Offline per il sito (PWA). Nell'app Android e in ambienti che lo vietano viene ignorato.
try { if ('serviceWorker' in navigator && location.protocol === 'https:' && !window.Capacitor) navigator.serviceWorker.register('sw.js').catch(() => {}); } catch (e) {}

// Integrazione in un sito tramite iframe: comunica l'altezza alla pagina che lo ospita.
if (window.parent !== window) {
  const sendH = () => { try { window.parent.postMessage({ vaglialo: 'altezza', h: Math.ceil(document.documentElement.scrollHeight) }, '*'); } catch (e) {} };
  try { new ResizeObserver(sendH).observe(document.body); } catch (e) {}
  addEventListener('load', sendH); addEventListener('hashchange', () => { sendH(); try { window.parent.postMessage({ vaglialo: 'vista' }, '*'); } catch (e) {} });
}
