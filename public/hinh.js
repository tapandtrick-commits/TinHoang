// Hình minh họa dùng chung: mặt bằng nhà và tủ điện theo từng gói (0 điện cũ, 1 cơ bản, 2 tiêu chuẩn, 3 toàn diện).
const HINH = (() => {
  const M = { den: '#ffcb2e', o: '#5aa9ff', lanh: '#35d3bd', nong: '#ff6b5e', bep: '#c08bff', cu: '#8fa9ae', dat: '#5fd07a' };
  const NEN = '#0a3640', K = '#fff';
  const D = {
    cu: ['M70 58V290', 'M70 96H135V150M135 96H310V140M310 96H366V204', 'M70 268H212V290M212 268H410V304M410 268H478V190M478 268H520V304', 'M310 96V58M366 96H420V60M420 88H528V60'],
    den: ['M70 58V96H135V150', 'M135 150V126H310V140M310 126H374V136H478V190'],
    o1: ['M70 58V290M70 268H212V290'], o2: ['M212 268H366V204'], o3: ['M212 268H410V304'], may: ['M410 280H444V96H420V60'],
    o2r: ['M70 58H84V254H366V204'], o3r: ['M70 58H92V282H410V304'],
    lanh: ['M70 58V52H270V58H290'], nong: ['M70 58V38H528V60'], bep: ['M70 58H100V316H498'],
    dat: ['M58 70V354', 'M528 74V128H434V326H58', 'M420 74V128H434'], datBep: ['M434 326H520V317'], datO: ['M212 326V302', 'M378 326V200', 'M410 326V316', 'M58 300H64'],
  };
  const veo = (ds, c, w = 4) => ds.map(d => `<path class="ve" pathLength="1" d="${d}" stroke="${c}" stroke-width="${w}"/>`).join('');
  const den = (x, y, c) => `<circle cx="${x}" cy="${y}" r="16" fill="${NEN}"/><g fill="none" stroke="${c}" stroke-width="3"><circle cx="${x}" cy="${y}" r="13"/><path d="M${x - 9} ${y - 9}l18 18M${x + 9} ${y - 9}l-18 18"/></g>`;
  const oc = (x, y, c) => `<rect x="${x - 13}" y="${y - 13}" width="26" height="26" rx="6" fill="${NEN}" stroke="${c}" stroke-width="3"/><g fill="${c}"><circle cx="${x - 5}" cy="${y}" r="3"/><circle cx="${x + 5}" cy="${y}" r="3"/></g>`;
  const g = (x, y, c, s) => `<g transform="translate(${x} ${y})" fill="${NEN}" stroke="${c}" stroke-width="3" stroke-linecap="round">${s}</g>`;
  const may = {
    lanh: '<rect x="-25" y="-12" width="50" height="21" rx="5"/><path d="M-15 3H15"/>',
    giat: '<rect x="-15" y="-17" width="30" height="34" rx="4"/><circle cy="4" r="8"/><path d="M-8 -11H-2"/>',
    nong: '<rect x="-12" y="-18" width="24" height="36" rx="11"/><path d="M0 -8c7 8 5 14 0 14s-7-6 0-14z"/>',
    bep: '<rect x="-22" y="-14" width="44" height="28" rx="4"/><circle cx="-9" r="6"/><circle cx="9" r="6"/>',
  };
  function nha(i) {
    const moi = i > 1, c = k => moi ? M[k] : M.cu;
    let h = `<g fill="none" stroke="${K}" stroke-width="7"><path d="M40 236V24H560V236M560 286V334H40V294"/><path stroke-width="5" d="M230 24V232H250M292 232H390V212M390 24V162M390 150H410M448 150H560"/></g><g fill="none" stroke-linecap="round" stroke-linejoin="round">`;
    h += moi
      ? veo(D.den, M.den) + veo([...D.o1, ...(i > 2 ? [...D.o2r, ...D.o3r] : [...D.o2, ...D.o3]), ...D.may], M.o) + veo(D.lanh, M.lanh) + veo(D.nong, M.nong) + veo(D.bep, M.bep) + veo([...D.dat, ...D.datBep, ...(i > 2 ? D.datO : [])], M.dat, 2.5)
      : veo(D.cu, M.cu) + (i ? veo(D.dat, M.dat, 2.5) : '');
    h += '</g>' + den(135, 150, c('den')) + den(310, 140, c('den')) + den(478, 190, c('den'));
    [[70, 290], [212, 290], [366, 204], [410, 304]].forEach(p => h += oc(...p, c('o')));
    h += g(310, 58, c('lanh'), may.lanh) + g(420, 60, c('o'), may.giat) + g(528, 60, c('nong'), may.nong) + g(520, 304, c('bep'), may.bep);
    if (!i) [[135, 96], [310, 96], [142, 268], [310, 268]].forEach(([x, y]) => h += `<path transform="translate(${x} ${y})" d="M0 -13L14 11H-14Z" fill="#ff6b5e" stroke="${NEN}" stroke-width="3"/><path d="M${x} ${y - 4}v6M${x} ${y + 6}v.5" stroke="${NEN}" stroke-width="3" stroke-linecap="round"/>`);
    else h += `<path d="M44 354H72M49 361H67M54 368H62" stroke="${M.dat}" stroke-width="3.5" stroke-linecap="round"/>`;
    return h + `<rect x="50" y="42" width="40" height="30" fill="${NEN}" stroke="${K}" stroke-width="3.5"/><path d="M50 72L90 42V72Z" fill="${K}"/>`;
  }
  // Tủ điện: [số module, màu cần gạt, có chống giật]. null là chỗ trống.
  const K_TU = {
    1: [[[2, '#d3281e'], [2, '#0a3640', 1], [1, '#5d777c'], [1, '#5d777c']]],
    2: [[[2, '#d3281e'], [2, '#5d777c'], [1, '#e0a400'], [1, '#0b8577']], [[2, '#1f6fe0', 1], [2, '#d9342b', 1], [1, '#8a4fd8'], [1, null]]],
    3: [[[2, '#d3281e'], [2, '#5d777c'], [1, '#e0a400'], [1, '#0b8577']], [[2, '#1f6fe0', 1], [2, '#1f6fe0', 1], [2, '#1f6fe0', 1]], [[2, '#d9342b', 1], [1, '#8a4fd8'], [3, null]]],
  };
  function tu(i) {
    const R = K_TU[i], w = 30, H = 76, B = 40 + R.length * H, y0 = 268 - B;
    let h = `<rect x="35" y="${y0}" width="230" height="${B}" rx="10" fill="#fff" stroke="#0a3640" stroke-width="5"/>`;
    R.forEach((r, j) => {
      const y = y0 + 27 + j * H; let x = 60;
      h += `<rect x="48" y="${y + 25}" width="204" height="9" fill="#a9bfc3"/>`;
      r.forEach(([m, c, rcd]) => {
        const W = m * w, cx = x + W / 2;
        h += c === null ? `<rect x="${x + 2}" y="${y}" width="${W - 4}" height="60" rx="4" fill="#fff" stroke="#0a3640" stroke-width="2" stroke-dasharray="5 5"/>`
          : `<rect x="${x + 1.5}" y="${y}" width="${W - 3}" height="60" rx="4" fill="#eef5f4" stroke="#0a3640" stroke-width="2.5"/><rect x="${cx - 6}" y="${y + 17}" width="12" height="26" rx="3" fill="${c}"/>${rcd ? `<circle cx="${x + W - 11}" cy="${y + 48}" r="5" fill="#ffcb2e" stroke="#0a3640" stroke-width="1.5"/>` : ''}`;
        x += W;
      });
    });
    return `<svg viewBox="0 -4 300 280" aria-hidden="true">${h}</svg>`;
  }
  return { nha, tu };
})();
