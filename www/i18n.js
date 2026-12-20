// VagliALO copriWC: inglese per chi non ha il telefono in italiano.
// L'app è scritta in italiano; qui le frasi vengono tradotte al volo mentre compaiono sullo schermo.
// Lingua: scelta salvata (pulsante in fondo alla pagina), altrimenti quella del telefono.
(() => {
  const saved = (() => { try { return localStorage.getItem('vsw-lang'); } catch { return null; } })();
  const qs = new URLSearchParams(location.search).get('lang');
  const sys = (navigator.languages && navigator.languages[0]) || navigator.language || 'it';
  const LANG = (qs || saved || (/^it\b/i.test(sys) ? 'it' : 'en')) === 'it' ? 'it' : 'en';
  window.VAGLIALO_LANG = LANG;

  const EXACT = {
    // intestazione e navigazione
    'Caricamento del database…': 'Loading the database…',
    'Vaglio in 3 passi': '3-step finder',
    'vaglio in 3 passi': '3-step finder',
    'Per modello': 'By model',
    'Misura da foto': 'Measure from photo',
    'Codici': 'Codes',
    // vaglio
    'Sagoma del vaso': 'Toilet shape',
    "Guarda il vaso dall'alto, senza sedile, e scegli la forma più vicina.": 'Look at the toilet from above, with the seat removed, and pick the closest shape.',
    'Misure': 'Measurements',
    'Schema delle misure': 'Measurement diagram',
    'Z interasse fori': 'Z hole spacing',
    'X larghezza': 'X width',
    'Y fori→punta': 'Y holes→front',
    'Z interasse': 'Z spacing',
    'Tolleranza': 'Tolerance',
    'Stretta (±0,5 cm)': 'Tight (±0.5 cm)',
    'Normale (±1 cm)': 'Normal (±1 cm)',
    'Larga (±1,5 cm)': 'Wide (±1.5 cm)',
    'Casa ceramica, se la conosci': 'Brand, if you know it',
    'Non la so': "I don't know",
    'Spesso è stampata sul vaso, dietro o sotto il bordo. Riduce molto i risultati: tanti vasi hanno misure quasi uguali.': 'It is often printed on the toilet, behind or under the rim. It narrows the results a lot: many toilets have almost the same measurements.',
    'Fissaggio cerniera': 'Hinge fixing',
    'Ricomincia': 'Start over',
    'Copia scheda': 'Copy summary',
    'Scheda copiata.': 'Summary copied.',
    'Non so': "Don't know",
    'Non lo so': "I don't know",
    'Disabili': 'Accessible',
    'Speciali': 'Special',
    'tutte': 'all',
    'anziani': 'elderly',
    'Come funziona': 'How it works',
    'Scegli la sagoma, inserisci le misure del vaso e il tipo di fissaggio. A ogni passo la lista si restringe; i risultati compaiono qui, dal più simile.': 'Pick the shape, enter the toilet measurements and the fixing type. The list narrows at every step; results appear here, closest first.',
    'Nessun sedile compatibile': 'No compatible seat',
    'Ricontrolla le misure, prova una tolleranza più larga o la sagoma "Non so".': 'Check the measurements again, try a wider tolerance or the "Don\'t know" shape.',
    'Molto simile': 'Very close', 'molto simile': 'very close',
    'Simile': 'Close', 'simile': 'close',
    'Da verificare': 'To be checked', 'da verificare': 'to be checked',
    'Larghezza': 'Width', 'Fori→punta': 'Holes→front', 'Interasse': 'Hole spacing',
    'non indicato': 'not stated',
    'Vasi più probabili': 'Most likely toilets',
    'Sedili': 'Seats',
    'Universali o con forma non indicata': 'Universal or shape not stated',
    // forme
    'Ovale allungata': 'Elongated oval', 'Tonda': 'Round', 'Squadrata stretta': 'Narrow square',
    'Trapezio arrotondato': 'Rounded trapezoid', 'Quadrata': 'Square', 'Ovale con retro dritto': 'Oval with straight back',
    'A D (retro squadrato, punta tonda)': 'D-shaped (square back, round front)', 'Rettangolare': 'Rectangular',
    'Speciali (monoblocco, infanzia, design)': 'Special (close-coupled, children, design)',
    'Anziani / diversamente abili': 'Elderly / disabled', 'Universale': 'Universal', 'Forma non nota': 'Unknown shape',
    'Forma': 'Shape',
    // fissaggi e cerniere
    'Passante, avvitabile dal basso': 'Through-bolt, screwed from below',
    'Passante obliqua, avvitabile dal basso': 'Angled through-bolt, screwed from below',
    "A espansione, avvitabile dall'alto": 'Expanding, screwed from above',
    "Obliqua, avvitabile dall'alto": 'Angled, screwed from above',
    'Universale (kit adattabile)': 'Universal (adaptable kit)',
    'Tipo di fissaggio non indicato a catalogo': 'Fixing type not stated in the catalogue',
    'soft close': 'soft close', 'inox': 'stainless steel', 'nylon': 'nylon', 'sgancio rapido': 'quick release',
    'Fissaggio da verificare': 'Fixing to be checked', 'Cerniera universale': 'Universal hinge',
    // materiali
    'Resina poliestere colata (RPC)': 'Cast polyester resin (RPC)', 'Legno Colato': 'Moulded wood',
    'Termoindurente': 'Thermoset', 'Termoindurente TD': 'Thermoset TD', 'Termoindurente TP': 'Thermoset TP', 'Termoindurente TE': 'Thermoset TE',
    'Disabili H10': 'Accessible H10', 'Disabili RPC': 'Accessible RPC', 'Legno Verniciato': 'Painted wood', 'Plastico': 'Plastic',
    'Vaso bidet': 'Toilet-bidet', 'Legno': 'Wood',
    // per modello
    'Cerca per modello': 'Search by model',
    'Il nome del vaso è spesso stampato sulla ceramica, dietro o sotto il sedile.': 'The toilet name is often printed on the ceramic, behind or under the seat.',
    'Modello o casa ceramica': 'Model or brand',
    'es. Tesi, Selnova, Pozzi Ginori': 'e.g. Tesi, Selnova, Pozzi Ginori',
    'Filtra per casa ceramica': 'Filter by brand',
    'Tutte': 'All',
    'Scrivi il nome di un vaso: per esempio': 'Type a toilet name: for example',
    'mostra tutti i sedili compatibili.': 'shows all compatible seats.',
    'Nessun abbinamento': 'No match',
    'Prova il': 'Try the',
    // foto
    'Come fare la foto': 'How to take the photo',
    'Togli il sedile e misura col metro la distanza tra i centri dei due fori della cerniera.': 'Remove the seat and measure with a tape the distance between the centres of the two hinge holes.',
    "Scatta dall'alto, con il telefono parallelo al pavimento e il vaso intero nell'inquadratura.": 'Shoot from above, with the phone parallel to the floor and the whole toilet in the frame.',
    'Trascina i 5 punti: i due fori della cerniera, la punta, i due bordi più larghi. Poi scrivi la misura presa.': 'Drag the 5 points: the two hinge holes, the front tip, the two widest edges. Then type the measurement you took.',
    'Illustrazioni ricostruite a scopo di esempio. Nella foto non serve nessun oggetto: niente fogli, carte o documenti.': 'Example illustrations. No object is needed in the photo: no sheets of paper, cards or documents.',
    "Fotografa il vaso dall'alto, con il sedile tolto. Non serve nessun oggetto nella foto: basta": 'Photograph the toilet from above, with the seat removed. No object is needed in the photo: all it takes is',
    'una misura presa col metro': 'one measurement taken with a tape',
    ", di solito l'interasse dei fori della cerniera. Le altre misure le ricava l'app dalle proporzioni.": ', usually the hinge hole spacing. The app works out the other measurements from the proportions.',
    'Misura presa col metro': 'Measurement taken with a tape',
    'Quale misura': 'Which measurement',
    'Interasse fori (consigliato)': 'Hole spacing (recommended)',
    'Larghezza massima': 'Maximum width',
    'Dai fori alla punta': 'From holes to front',
    'cm, es. 15,5': 'cm, e.g. 15.5',
    'Foto del vaso': 'Toilet photo',
    'Prova con la foto di esempio': 'Try with the sample photo',
    "Riconosci con l'IA": 'Recognise with AI',
    "L'IA guarda la foto, propone la forma, mette i 5 punti e legge l'eventuale marchio. Tu controlli e scrivi la misura col metro.": 'The AI looks at the photo, suggests the shape, places the 5 points and reads any brand mark. You check and type the tape measurement.',
    'Trascina i 5 punti': 'Drag the 5 points',
    'al loro posto:': 'into place:',
    '1-2 centri dei fori': '1-2 hole centres',
    '3 punta': '3 front tip',
    '4-5 bordi nel punto più largo': '4-5 edges at the widest point',
    '. Mentre trascini compare una lente.': '. A magnifier appears while you drag.',
    'Rimetti i punti': 'Reset the points',
    'Usa queste misure': 'Use these measurements',
    'La misura su foto è una stima: tieni il telefono parallelo al pavimento, sopra il centro del vaso. Il contorno verde è il bordo trovato nella foto: se segue male il vaso, sposta i punti 3, 4 e 5 esattamente sul bordo esterno.': 'The photo measurement is an estimate: hold the phone parallel to the floor, above the centre of the toilet. The green outline is the rim found in the photo: if it follows the toilet badly, move points 3, 4 and 5 exactly onto the outer rim.',
    "Carica una foto del vaso vista dall'alto": 'Load a photo of the toilet seen from above',
    'Foro sinistro': 'Left hole', 'Foro destro': 'Right hole', 'Punta': 'Front tip', 'Bordo sinistro': 'Left edge', 'Bordo destro': 'Right edge',
    'Vasi con il bordo più simile': 'Toilets with the closest rim',
    'Sedile:': 'Seat:',
    'Centro foro ↔ centro foro': 'Hole centre ↔ hole centre',
    "è l'interasse: scrivilo nell'app": 'is the hole spacing: type it in the app',
    "Telefono parallelo, dall'alto": 'Phone parallel, from above',
    'Telefono inclinato: misure sbagliate': 'Tilted phone: wrong measurements',
    'X largh.': 'X width',
    'Carica prima la foto del vaso.': 'Load the toilet photo first.',
    'Sto guardando la foto…': 'Looking at the photo…',
    // codici
    'Codici articolo e cerniere': 'Item and hinge codes',
    'Versione pubblica: contiene solo i nostri codici.': 'Public version: it contains only our codes.',
    'Mostra riferimenti fornitore (solo uso interno)': 'Show supplier references (internal use only)',
    'Cerca codice o nome': 'Search code or name',
    'es. SW-F7, TESI, CR-C': 'e.g. SW-F7, TESI, CR-C',
    'Articoli': 'Items', 'Cerniere': 'Hinges', 'Codice': 'Code', 'Nome': 'Name', 'Fissaggio': 'Fixing', 'Descrizione': 'Description',
    'Impossibile caricare il database.': 'Unable to load the database.',
    // piè di pagina
    'Informativa privacy': 'Privacy policy',
    "VagliALO copriWC · un'app di": 'VagliALO copriWC · an app by',
    'box 5': 'box 5',
  };

  const RULES = [
    [/^(\d+) rimasti$/, '$1 left'],
    [/^(\d+) sedili compatibili(, i 30 più simili)?\. La conferma finale è il modello del vaso\.$/, (m, n, top) => `${n} compatible seat${n === '1' ? '' : 's'}${top ? ', the 30 closest' : ''}. The final check is the toilet model.`],
    [/^(\d+) sedili compatibili per (\d+) modell[oi]\.$/, (m, a, b) => `${a} compatible seat${a === '1' ? '' : 's'} for ${b} model${b === '1' ? '' : 's'}.`],
    [/^(\d+) modelli: restringi la ricerca\.$/, '$1 models: narrow your search.'],
    [/^(\d+) sedili · (\d+) abbinamenti con (\d+) case ceramiche · (\d+) cerniere$/, '$1 seats · $2 matches with $3 brands · $4 hinges'],
    [/^(\d+) sedili$/, (m, n) => `${n} seat${n === '1' ? '' : 's'}`],
    [/^(\d+)ª forma$/, 'Shape #$1'],
    [/^Forma (\w+)$/, 'Shape $1'],
    [/^Fissaggio ([A-D])$/, 'Fixing $1'],
    [/^Mostra altri \((\d+)\)$/, 'Show more ($1)'],
    [/^Mostra tutti i (\d+) vasi$/, 'Show all $1 toilets'],
    [/^· scarto del bordo (.+) cm$/, '· rim deviation $1 cm'],
    [/^· va bene per (\d+) vas[oi]:$/, (m, n) => `· fits ${n} toilet${n === '1' ? '' : 's'}:`],
    [/^sedile (.+)$/, 'seat $1'],
    [/^forma dedotta \((\d+)% dei vasi compatibili\)$/, 'shape inferred ($1% of compatible toilets)'],
    [/^forma (.+)$/, (m, r) => 'shape ' + tr(r)],
    [/^(X .+ · Y .+ · Z .+ cm) · (\d+) sedili$/, (m, a, n) => `${a} · ${n} seat${n === '1' ? '' : 's'}`],
    [/^Vasi: (.*?)(?: e altri (\d+))?$/, (m, l, n) => 'Toilets: ' + l + (n ? ` and ${n} more` : '')],
    [/^Per: (.*)$/, 'For: $1'],
    [/^Nota: (.*)$/, (m, r) => 'Note: ' + (EXACT[r] || r)],
    [/^Acquista nello shop · (.+)$/, 'Buy in the shop · $1'],
    [/^Con queste misure(, questa sagoma)?(?: e casa (.+))?\. Tocca il tuo vaso per vedere solo i sedili che gli vanno bene\.$/,
      (m, s, b) => `With these measurements${s ? ', this shape' : ''}${b ? ' and brand ' + b : ''}. Tap your toilet to see only the seats that fit it.`],
    [/^Ho confrontato il contorno verde della foto con i disegni delle sagome del catalogo(?: \(solo (.+)\))?\. Ogni gruppo ha la stessa forma di bordo, cioè lo stesso sedile\. Tocca il tuo vaso per vedere i sedili\.$/,
      (m, b) => `I compared the green outline in the photo with the catalogue shape drawings${b ? ' (' + b + ' only)' : ''}. Each group has the same rim shape, that is the same seat. Tap your toilet to see the seats.`],
    [/^Metti i punti al loro posto, poi scrivi qui sopra la misura presa col metro \((.+)\)\.$/, (m, r) => `Put the points in place, then type above the measurement taken with a tape (${tr(r)}).`],
    [/^Proporzioni dalla foto: larghezza (.+) × interasse, fori→punta (.+) × interasse\.$/, 'Proportions from the photo: width $1 × hole spacing, holes→front $2 × hole spacing.'],
    [/^(Sedile|Seat)((?: [^ ]+)*?) per (.+?)(?: e altri (\d+) vasi)?$/, (m, w, ext, list, n) =>
      (ext.trim() ? ext.trim().replace(/termoindurente/gi, 'thermoset').replace(/\binox\b/gi, 'stainless steel').replace(/^./, (c) => c.toUpperCase()) + ' seat' : 'Seat') + ' for ' + list.replace(/\) e /g, ') and ') + (n ? ` and ${n} more toilet${n === '1' ? '' : 's'}` : '')],
    [/^Scheda vaso per individuazione sedile$/, 'Toilet summary for seat identification'],
    [/^Sagoma: (.*)$/, (m, r) => 'Shape: ' + r.split(' - ').map(tr).join(' - ')],
    [/^X larghezza: (.*)$/, 'X width: $1'], [/^Y fori-punta: (.*)$/, 'Y holes-front: $1'], [/^Z interasse fori: (.*)$/, 'Z hole spacing: $1'],
    [/^Fissaggio: (.*)$/, (m, r) => 'Fixing: ' + r.split(' - ').map(tr).join(' - ')],
    [/^Casa ceramica: (.*)$/, 'Brand: $1'],
  ];
  const REF = { 'interasse fori': 'hole spacing', 'larghezza': 'width', 'fori → punta': 'holes → front', 'non nota': 'unknown' };
  Object.assign(EXACT, REF);

  function tr(s) {
    if (s == null) return s;
    const str = String(s);
    if (str.includes('\n')) return str.split('\n').map(tr).join('\n');
    const m = str.match(/^(\s*)([\s\S]*?)(\s*)$/);
    const core = m[2];
    if (!core) return str;
    let out = EXACT[core];
    if (out == null) {
      for (const [re, rep] of RULES) { if (re.test(core)) { out = core.replace(re, rep); break; } }
    }
    if (out == null && core.includes(' · ')) {
      const parts = core.split(' · ');
      const t = parts.map((p) => EXACT[p] ?? (/^[\d?A-Z]{1,3}$/.test(p) || p === '' ? p : null));
      if (t.every((x) => x != null)) out = t.join(' · ');
    }
    if (out == null && core.startsWith('· ') && EXACT[core.slice(2)]) out = '· ' + EXACT[core.slice(2)];
    return out == null ? str : m[1] + out + m[3];
  }
  window.T = LANG === 'en' ? tr : (s) => s;
  if (LANG !== 'en') return;

  document.documentElement.lang = 'en';
  const ATTRS = ['placeholder', 'title', 'aria-label'];
  const done = new WeakMap();
  function doText(n) {
    const p = n.parentElement;
    if (!p || p.closest('script,style,textarea,.notr')) return;
    const v = n.nodeValue;
    if (done.get(n) === v) return;
    const t = tr(v);
    done.set(n, t);
    if (t !== v) n.nodeValue = t;
  }
  function doEl(el) {
    for (const a of ATTRS) { const v = el.getAttribute && el.getAttribute(a); if (v) { const t = tr(v); if (t !== v) el.setAttribute(a, t); } }
  }
  function walk(root) {
    if (root.nodeType === 3) return doText(root);
    if (root.nodeType !== 1) return;
    doEl(root);
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
    let n; while ((n = w.nextNode())) n.nodeType === 3 ? doText(n) : doEl(n);
  }
  const start = () => {
    walk(document.body);
    new MutationObserver((ms) => {
      for (const m of ms) {
        if (m.type === 'characterData') doText(m.target);
        else if (m.type === 'attributes') doEl(m.target);
        else m.addedNodes.forEach(walk);
      }
    }).observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS });
  };
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', start) : start();
})();

// pulsante per cambiare lingua (in fondo alla pagina)
document.addEventListener('DOMContentLoaded', () => {
  const b = document.getElementById('langBtn');
  if (!b) return;
  b.textContent = window.VAGLIALO_LANG === 'en' ? 'Italiano' : 'English';
  b.classList.add('notr');
  b.addEventListener('click', () => {
    try { localStorage.setItem('vsw-lang', window.VAGLIALO_LANG === 'en' ? 'it' : 'en'); } catch {}
    location.reload();
  });
});
