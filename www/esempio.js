// Illustrazioni di esempio per la misura da foto (disegnate in SVG, nessuna foto reale).
// Scala del disegno: 1,5 px = 1 mm. Vaso: X 36 cm, Y 45 cm, interasse 15 cm. Nessun oggetto di riferimento.
window.VAGLIALO_ESEMPIO = (() => {
  const defs = `<defs>
    <linearGradient id="fl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d9d6cf"/><stop offset="1" stop-color="#c4c0b8"/></linearGradient>
    <pattern id="tile" width="150" height="150" patternUnits="userSpaceOnUse"><rect width="150" height="150" fill="url(#fl)"/><path d="M150 0V150H0" fill="none" stroke="#b3afa6" stroke-width="3"/></pattern>
    <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eceae5"/><stop offset="1" stop-color="#dcd9d2"/></linearGradient>
    <radialGradient id="cer" cx="0.45" cy="0.35" r="0.75"><stop offset="0" stop-color="#ffffff"/><stop offset="0.7" stop-color="#f1f2f3"/><stop offset="1" stop-color="#d9dcdf"/></radialGradient>
    <radialGradient id="bowl" cx="0.5" cy="0.62" r="0.6"><stop offset="0" stop-color="#bcd3dc"/><stop offset="0.35" stop-color="#d7e1e5"/><stop offset="0.8" stop-color="#eef1f2"/><stop offset="1" stop-color="#c9ced2"/></radialGradient>
    <radialGradient id="water" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#9fc4d3"/><stop offset="1" stop-color="#b9d4de" stop-opacity="0.2"/></radialGradient>
    <filter id="sh" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="14"/></filter>
    <filter id="sh2" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="5"/></filter>
  </defs>`;
  const OUT = 'M232 78H668Q700 78 708 110Q724 190 724 320C724 610 600 795 450 795C300 795 176 610 176 320Q176 190 192 110Q200 78 232 78Z';
  const scene = (sheet = true) => `
    <rect width="900" height="1000" fill="url(#tile)"/>
    <rect width="900" height="62" fill="url(#wall)"/><rect y="58" width="900" height="6" fill="#b9b5ad"/>
    <path d="${OUT}" transform="translate(10 18)" fill="#000" opacity="0.22" filter="url(#sh)"/>
    <path d="${OUT}" fill="url(#cer)" stroke="#c7cbcf" stroke-width="2"/>
    <ellipse cx="450" cy="505" rx="196" ry="250" fill="url(#bowl)" stroke="#c3c8cc" stroke-width="3"/>
    <ellipse cx="450" cy="560" rx="88" ry="108" fill="url(#water)"/>
    <ellipse cx="450" cy="600" rx="34" ry="40" fill="#8fb3c2" opacity="0.55"/>
    <path d="M270 240Q450 196 630 240" fill="none" stroke="#fff" stroke-width="6" opacity="0.7"/>
    <circle cx="337.5" cy="120" r="13" fill="#5b6066"/><circle cx="337.5" cy="120" r="7" fill="#2c3035"/>
    <circle cx="562.5" cy="120" r="13" fill="#5b6066"/><circle cx="562.5" cy="120" r="7" fill="#2c3035"/>
    ${sheet ? `<rect x="233" y="334" width="445.5" height="315" fill="#000" opacity="0.25" filter="url(#sh2)"/>
    <rect x="227" y="324" width="445.5" height="315" fill="#fbfbf8" stroke="#e2e2dc" stroke-width="1.5"/>
    <path d="M227 324h445.5" stroke="#ffffff" stroke-width="2"/>` : ''}`;

  const P = [[337.5, 120], [562.5, 120], [450, 795], [176, 470], [724, 470]];
  const COL = ['#c6f432', '#c6f432', '#ff5a3c', '#2de1c2', '#2de1c2'];
  const marks = () => `
    <path d="M337.5 120H562.5" stroke="#9bc41a" stroke-width="6"/>
    <path d="M450 120V795" stroke="#ff5a3c" stroke-width="5" stroke-dasharray="14 10"/>
    <path d="M176 470H724" stroke="#2de1c2" stroke-width="5" stroke-dasharray="14 10"/>
    ${P.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="24" fill="${COL[i]}" stroke="#17191c" stroke-width="4"/><text x="${x}" y="${y + 10}" text-anchor="middle" font-family="Urbanist, sans-serif" font-weight="800" font-size="28" fill="#17191c">${i + 1}</text>`).join('')}
    <g font-family="Urbanist, sans-serif" font-weight="800" font-size="30">
      <rect x="352" y="146" width="196" height="44" rx="12" fill="#17191c"/><text x="450" y="178" text-anchor="middle" fill="#c6f432">Z interasse</text>
      <rect x="250" y="690" width="186" height="44" rx="12" fill="#17191c"/><text x="343" y="722" text-anchor="middle" fill="#ff8a70">Y fori→punta</text>
      <rect x="40" y="410" width="130" height="44" rx="12" fill="#17191c"/><text x="105" y="442" text-anchor="middle" fill="#2de1c2">X largh.</text>
    </g>`;

  const svg = (inner) => `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="1000" viewBox="0 0 900 1000">${defs}${inner}</svg>`;
  const foto = svg(scene(false));
  const guida = svg(scene(false) + marks());
  const metro = `<g transform="translate(300 96)"><rect x="0" y="0" width="300" height="48" rx="6" fill="#ffd23f" stroke="#b48a00" stroke-width="3"/>${Array.from({length: 21}, (_, i) => `<path d="M${15 + i * 13.5} 0v${i % 2 ? 12 : 22}" stroke="#17191c" stroke-width="2"/>`).join('')}<rect x="-14" y="-6" width="28" height="60" rx="5" fill="#2c3035"/></g>
    <path d="M337.5 175V150M562.5 175V150M337.5 162H562.5" stroke="#c6f432" stroke-width="5"/>
    <g font-family="Urbanist, sans-serif" font-weight="800"><rect x="345" y="190" width="210" height="58" rx="14" fill="#17191c"/><text x="450" y="230" text-anchor="middle" fill="#c6f432" font-size="34">15 cm</text>
    <rect x="235" y="440" width="430" height="84" rx="16" fill="#17191c" opacity="0.88"/><text x="450" y="476" text-anchor="middle" fill="#c6f432" font-size="32">Centro foro ↔ centro foro</text><text x="450" y="510" text-anchor="middle" fill="#f3f4f1" font-size="24" font-weight="600">è l'interasse: scrivilo nell'app</text></g>`;
  const posa = svg(scene(false) + metro);
  // vista laterale: telefono parallelo (giusto) e inclinato (sbagliato)
  const side = (ok) => `<g>
    <rect width="400" height="360" fill="#202327"/>
    <rect y="300" width="400" height="60" fill="#2b2f34"/>
    <path d="M110 300V250Q110 210 150 205H300Q330 205 330 235V250Q330 300 290 300Z" fill="#e9ebed"/>
    <rect x="100" y="196" width="240" height="14" rx="6" fill="#ffffff"/>
    <rect x="150" y="190" width="100" height="6" fill="#fbfbf8"/>
    <g transform="${ok ? 'translate(220 70)' : 'translate(250 78) rotate(-32)'}"><rect x="-70" y="-12" width="140" height="24" rx="8" fill="#c6f432"/><rect x="-62" y="10" width="124" height="4" fill="#17191c"/><circle cx="40" cy="14" r="5" fill="#17191c"/></g>
    ${ok ? '<path d="M220 96V180" stroke="#c6f432" stroke-width="4" stroke-dasharray="8 6"/><path d="M210 168l10 14 10-14" fill="#c6f432"/>' : '<path d="M240 100L190 180" stroke="#ff5a3c" stroke-width="4" stroke-dasharray="8 6"/>'}
    <circle cx="44" cy="44" r="26" fill="${ok ? '#c6f432' : '#ff5a3c'}"/>
    <path d="${ok ? 'M32 44l9 9 16-18' : 'M34 34l20 20M54 34L34 54'}" fill="none" stroke="#17191c" stroke-width="6" stroke-linecap="round"/>
    <text x="200" y="340" text-anchor="middle" font-family="Urbanist, sans-serif" font-weight="800" font-size="24" fill="${ok ? '#c6f432' : '#ff8a70'}">${ok ? 'Telefono parallelo, dall\'alto' : 'Telefono inclinato: misure sbagliate'}</text>
  </g>`;
    const confronto = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 1000"><rect width="900" height="1000" fill="#202327"/>
    <g transform="translate(172 0) scale(1.39)">${side(true)}</g><rect y="497" width="900" height="6" fill="#34383d"/>
    <g transform="translate(172 503) scale(1.39)">${side(false)}</g></svg>`;
  return { foto, guida, posa, confronto, punti: P };
})();
