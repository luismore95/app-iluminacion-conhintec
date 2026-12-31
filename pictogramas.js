/* Pictogramas de iluminación redibujados en vector (sin fondo) a partir del documento «Descripción Iconos Iluminación».
   Mismo número y mismo significado que el original. Los marcados con x: 1 están en el Excel de Conhintec, pero no en ese documento. */
(function () {
  const N = '#13324f', G = '#93a3b5', L = '#ffd34d', LS = '#d99a00', R = '#d5402f', P = '#fff', S = '#dfe7ef';
  const svg = (d, w = 96, h = 72) => `<svg viewBox="0 0 ${w} ${h}" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const tubo = (x, y, r = 5) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${L}" stroke="${LS}" stroke-width="1.8"/>`;
  const haz = (x1, x2, y, e = 13) => `<path d="M${x1} ${y}H${x2}L${x2 + e} 69H${x1 - e}Z" fill="${L}" opacity=".24"/>`;

  /* ---------- 1. cómo está instalada (vista de lado) ---------- */
  function inst(modo, cuerpo) {
    const y = modo === 'emp' ? 9 : modo === 'sus' ? 27 : 11;
    let d = '';
    if (modo === 'emp') d += `<path d="M4 4H92V20H74V6H22V20H4Z" fill="${G}" stroke="${G}" stroke-width="1.5"/>`;
    else d += `<rect x="4" y="4" width="88" height="6" rx="2" fill="${G}"/>`;
    if (modo === 'sus') d += `<path d="M36 10V27M60 10V27" stroke="${N}" stroke-width="2.2"/>`;
    if (cuerpo === 'p90' || cuerpo === 'refr' || cuerpo === 'rej') {
      d += haz(28, 68, y + 19) + `<path d="M26 ${y + 19}V${y}H70V${y + 19}" fill="${P}" stroke="${N}" stroke-width="3"/>` + tubo(39, y + 9) + tubo(57, y + 9);
      if (cuerpo === 'refr') d += `<rect x="24" y="${y + 19}" width="48" height="6" rx="3" fill="${S}" stroke="${N}" stroke-width="2.4"/>`;
      if (cuerpo === 'rej') d += `<path d="M26 ${y + 19}H70M26 ${y + 28}H70" stroke="${N}" stroke-width="2.4"/>` + [30, 36, 42, 48, 54, 60, 66].map(x => `<path d="M${x} ${y + 19}V${y + 28}" stroke="${N}" stroke-width="2.2"/>`).join('');
    }
    if (cuerpo === 'des') d += haz(30, 66, y + 17, 18) + `<rect x="25" y="${y}" width="46" height="7" rx="2" fill="${P}" stroke="${N}" stroke-width="2.8"/><path d="M43 ${y + 8}L48 ${y + 16}L53 ${y + 8}" stroke="${N}" stroke-width="2.4"/>` + tubo(36, y + 14, 5.5) + tubo(60, y + 14, 5.5);
    if (cuerpo === 'ancha') d += haz(18, 78, y + 20, 10) + `<path d="M16 ${y + 20}L29 ${y}H67L80 ${y + 20}" fill="${P}" stroke="${N}" stroke-width="3"/><path d="M42 ${y + 2}L48 ${y + 11}L54 ${y + 2}" stroke="${N}" stroke-width="2.2"/>` + tubo(37, y + 11) + tubo(59, y + 11);
    if (cuerpo === 'bom') d = `<rect x="4" y="4" width="88" height="6" rx="2" fill="${G}"/><circle cx="48" cy="40" r="25" fill="${L}" opacity=".22"/><path d="M48 10V17" stroke="${N}" stroke-width="2.4"/><rect x="42.5" y="16" width="11" height="8" rx="2" fill="${N}"/><path d="M43 24C43 31 34 34 34 43A14 14 0 0 0 62 43C62 34 53 31 53 24Z" fill="${L}" stroke="${LS}" stroke-width="2.4"/>`;
    if (cuerpo === 'cam') d = `<rect x="4" y="4" width="88" height="6" rx="2" fill="${G}"/>` + haz(24, 72, 44, 10) + `<path d="M48 10V18" stroke="${N}" stroke-width="2.4"/><rect x="42" y="17" width="12" height="7" rx="2" fill="${N}"/><path d="M22 44C22 31 33 23 48 23S74 31 74 44Z" fill="${P}" stroke="${N}" stroke-width="3"/><path d="M41 44A7 7 0 0 0 55 44Z" fill="${L}" stroke="${LS}" stroke-width="2"/>`;
    return svg(d);
  }

  /* ---------- 2. dónde está frente al puesto (vista desde arriba: la persona mira hacia arriba) ---------- */
  const puesto = `<rect x="27" y="22" width="42" height="21" rx="4" fill="${P}" stroke="${N}" stroke-width="2.4"/><rect x="37" y="25.5" width="22" height="5" rx="1.6" fill="${N}"/><rect x="39" y="35" width="18" height="4" rx="1.6" fill="${S}" stroke="${N}" stroke-width="1.3"/>`
    + `<path d="M37 56L41 41M59 56L55 41" stroke="#5c89ad" stroke-width="5"/><rect x="33" y="50" width="30" height="9.5" rx="4.7" fill="#5c89ad"/><circle cx="48" cy="53.5" r="6.2" fill="#e9b48c"/><path d="M41.8 54A6.2 6.2 0 0 0 54.2 54Q48 50 41.8 54Z" fill="#3b2a20"/>`;
  const lum = (x, y, w, h, giro = 0) => `<g${giro ? ` transform="rotate(${giro} ${x + w / 2} ${y + h / 2})"` : ''}><rect x="${x - 4}" y="${y - 4}" width="${w + 8}" height="${h + 8}" rx="8" fill="${L}" opacity=".32"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3.2" fill="${L}" stroke="${LS}" stroke-width="2"/></g>`;
  const ub = (...l) => svg(puesto + l.join(''));

  /* ---------- 3. qué lámpara es ---------- */
  const tb = (grueso, largo, col, borde, txt) => { const x = (96 - largo) / 2, y = 27 - grueso / 2;
    return svg(`<rect x="${x - 3}" y="${y - 6}" width="${largo + 6}" height="${grueso + 12}" rx="${grueso / 2 + 6}" fill="${L}" opacity=".2"/><path d="M${x - 6} ${27 - 2.5}h5M${x - 6} ${27 + 2.5}h5M${x + largo + 1} ${27 - 2.5}h5M${x + largo + 1} ${27 + 2.5}h5" stroke="${N}" stroke-width="1.6"/><rect x="${x}" y="${y}" width="${largo}" height="${grueso}" rx="2.5" fill="${col}" stroke="${borde}" stroke-width="2.2"/><rect x="${x}" y="${y}" width="7" height="${grueso}" rx="2" fill="${N}"/><rect x="${x + largo - 7}" y="${y}" width="7" height="${grueso}" rx="2" fill="${N}"/>${rot(txt)}`); };
  const rot = t => `<text x="48" y="62" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="14" font-weight="800" fill="${N}">${t}</text>`;
  const cas = `<path d="M41.5 4h13v11h-13z" fill="${N}"/><path d="M42 8h12M42 11.5h12" stroke="#fff" stroke-width="1.2"/>`;
  const glob = (forma, col, borde, dentro, txt) => svg(`<circle cx="48" cy="31" r="22" fill="${col}" opacity=".2"/>${cas}<path d="${forma}" fill="${col}" fill-opacity=".55" stroke="${borde}" stroke-width="2.4"/>${dentro}${rot(txt)}`);
  const ovo = 'M43 15C36 20 34 28 36 36C38 44 43 48 48 48S58 44 60 36C62 28 60 20 53 15Z', cil = 'M43 15H53V19C56 21 56 23 56 26V42C56 46 53 48 48 48S40 46 40 42V26C40 23 40 21 43 19Z', pera = 'M43 15C43 21 34 24 34 34A14 14 0 0 0 62 34C62 24 53 21 53 15Z';

  /* ---------- 4. luz natural ---------- */
  const sol = (x, y, r = 5) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${L}" stroke="${LS}" stroke-width="1.8"/>` + [0, 60, 120, 180, 240, 300].map(a => { const t = a * Math.PI / 180; return `<path d="M${(x + Math.cos(t) * (r + 3)).toFixed(1)} ${(y + Math.sin(t) * (r + 3)).toFixed(1)}L${(x + Math.cos(t) * (r + 6)).toFixed(1)} ${(y + Math.sin(t) * (r + 6)).toFixed(1)}" stroke="${LS}" stroke-width="1.8"/>`; }).join('');
  const vent = (vidrio, dentro) => `<rect x="20" y="9" width="56" height="50" rx="3" fill="${vidrio}" stroke="${N}" stroke-width="3.2"/>${dentro}<path d="M48 9V59" stroke="${N}" stroke-width="2.8"/><path d="M15 63H81" stroke="${N}" stroke-width="3.4"/>`;
  const casa = techo => `${techo}<path d="M18 36V66H78V36" fill="${P}" stroke="${N}" stroke-width="2.8"/>`;

  /* ---------- 5. estado (la luminaria con sus dos tubos) ---------- */
  const caja = `<rect x="12" y="18" width="72" height="36" rx="6" fill="${P}" stroke="${N}" stroke-width="3"/>`;
  const foco = (x, m) => m === 'ok' ? `<circle cx="${x}" cy="36" r="14" fill="${L}" opacity=".3"/>${tubo(x, 36, 10)}`
    : m === 'med' ? `<circle cx="${x}" cy="36" r="10" fill="${L}"/><path d="M${x - 10} 36A10 10 0 0 0 ${x + 10} 36Z" fill="${N}"/><circle cx="${x}" cy="36" r="10" stroke="${N}" stroke-width="2.2"/>`
      : `<circle cx="${x}" cy="36" r="10" fill="${S}" stroke="${G}" stroke-width="2.2"/><path d="M${x - 9} 27L${x + 9} 45M${x + 9} 27L${x - 9} 45" stroke="${R}" stroke-width="4"/>`;
  const est = (a, b) => svg(caja + foco(33, a) + foco(63, b));

  window.PICTOS = [
    { k: 'estado', t: '¿Cómo está la luminaria?', c: 'Estado', s: 'La que alumbra este puesto.', o: [
      [1, 'Lámpara en buen estado', est('ok', 'ok'), 'luminarias en buen estado'], [2, 'Lámpara mala', est('no', 'no'), 'luminaria en mal estado'], [3, 'Lámpara con 1 tubo malo', est('ok', 'no'), 'lámpara con un tubo malo'],
      [4, 'Lámpara con 1 tubo deficiente', est('med', 'ok'), 'lámpara con un tubo deficiente'], [5, 'Lámpara con 2 tubos deficientes', est('med', 'med'), 'lámpara con los dos tubos deficientes'],
      [6, 'Sin luminaria cerca del puesto', svg(`<rect x="12" y="18" width="72" height="36" rx="6" stroke="${G}" stroke-width="2.6" stroke-dasharray="6 6"/><path d="M36 25L60 47M60 25L36 47" stroke="${R}" stroke-width="4.4"/>`), 'sin luminaria cerca del puesto', 1]] },
    { k: 'ubic', t: '¿Dónde está frente al puesto?', c: 'Ubicación', s: 'Vista desde arriba. La persona mira hacia arriba de la pantalla.', o: [
      [1, 'Sobre el puesto', ub(lum(20, 30, 56, 7)), 'luminaria sobre el puesto de trabajo'], [2, 'Delante del puesto', ub(lum(20, 7, 56, 7)), 'luminaria delante del puesto de trabajo'], [3, 'Detrás del puesto', ub(lum(20, 61, 56, 7)), 'luminaria detrás del puesto de trabajo'],
      [4, 'Sobre el puesto, invertida', ub(lum(44.5, 9, 7, 46)), 'luminaria sobre el puesto de trabajo en posición invertida'], [5, 'A un lado, invertida', ub(lum(78, 11, 7, 48)), 'luminaria a un lado en forma invertida'], [6, 'Sobre el puesto, en diagonal', ub(lum(21, 32, 54, 7, 48)), 'luminaria sobre el puesto de trabajo en forma lateral'],
      [7, 'No hay sobre el puesto', ub(), 'no hay luminaria sobre el puesto de trabajo'], [8, 'Entre dos, a los lados', ub(lum(11, 11, 7, 48), lum(78, 11, 7, 48)), 'puesto de trabajo entre 2 luminarias en forma invertida'], [9, 'Entre dos, delante y detrás', ub(lum(20, 7, 56, 7), lum(20, 61, 56, 7)), 'puesto de trabajo entre dos luminarias, delante y detrás'],
      [10, 'Delante, invertida', ub(lum(44.5, 2, 7, 28)), 'luminaria delante del puesto en posición invertida'], [11, 'Detrás, invertida', ub(lum(44.5, 46, 7, 24)), 'luminaria detrás del puesto en posición invertida'], [12, 'Desplazada a un lado', ub(lum(52, 33, 40, 7)), 'luminaria sobre el puesto desplazada hacia un lado'],
      [13, 'Iluminación general', svg([10, 39, 68].map(x => [8, 32, 56].map(y => lum(x, y, 18, 6)).join('')).join('')), 'iluminación general']] },
    { k: 'montaje', t: '¿Cómo está instalada?', c: 'Instalación', s: 'La luminaria vista de lado.', o: [
      [1, 'Empotrada en el techo', inst('emp', 'p90'), 'sistema de luminarias empotradas en el techo'], [2, 'Con pantalla a 90°', inst('ras', 'p90'), 'sistema de luminarias con pantalla a 90°'], [3, 'Suspendida, pantalla a 90°', inst('sus', 'p90'), 'sistema de luminarias suspendidas con pantalla a 90°'],
      [4, 'Tubos desnudos', inst('ras', 'des'), 'sistema de luminarias con tubos desnudos'], [5, 'Suspendida, tubos desnudos', inst('sus', 'des'), 'sistema de luminarias suspendidas, tubos desnudos'], [6, 'Pantalla de más de 90°', inst('ras', 'ancha'), 'sistema de luminarias con pantalla mayor a 90°'],
      [7, 'Suspendida, más de 90°', inst('sus', 'ancha'), 'sistema de luminarias suspendidas con pantalla mayor a 90°'], [8, 'Empotrada, refractor opaco', inst('emp', 'refr'), 'sistema de luminarias empotradas en el techo con refractor opaco'], [9, 'Con refractor opaco', inst('ras', 'refr'), 'sistema de luminarias con refractor opaco'],
      [10, 'Suspendida, refractor opaco', inst('sus', 'refr'), 'sistema de luminarias suspendidas con refractor opaco'], [11, 'Empotrada, con rejillas', inst('emp', 'rej'), 'sistema de luminarias empotradas en el techo con rejillas metálicas'], [12, 'Bombillo desnudo', inst('', 'bom'), 'dispositivos de iluminación desnudos'],
      [13, 'Campana (alta presión)', inst('', 'cam'), 'reflector parabólico para lámparas de alta presión']] },
    { k: 'tipo', t: '¿Qué lámpara es?', c: 'Lámpara', s: 'Si no sabes cuál es, pregúntale a mantenimiento.', o: [
      [13, 'LED', svg(`<rect x="19" y="8" width="58" height="38" rx="6" fill="${L}" opacity=".25"/><rect x="23" y="12" width="50" height="30" rx="4" fill="${P}" stroke="${N}" stroke-width="2.8"/>` + [31, 39.5, 48, 56.5, 65].map(x => [19, 27, 35].map(y => `<circle cx="${x}" cy="${y}" r="2.6" fill="${L}" stroke="${LS}" stroke-width="1.2"/>`).join('')).join('') + rot('LED')), 'luminaria LED', 1],
      [1, 'Tubo T8 blanco', tb(13, 74, '#fff', N, 'T8'), 'tubo T8 color blanco'], [2, 'Tubo T8 amarillo', tb(13, 74, L, LS, 'T8'), 'tubo T8 color amarillo'], [3, 'Tubo T12, 40 vatios', tb(20, 60, '#fff', N, 'T12 · 40 W'), 'tubo T12 de 40 vatios'],
      [4, 'Tubo T12, 75 vatios', tb(20, 78, '#fff', N, 'T12 · 75 W'), 'tubo T12 de 75 vatios'], [5, 'Tubo T5, 64 vatios', tb(8, 74, '#fff', N, 'T5 · 64 W'), 'tubo T5 de 64 vatios'],
      [6, 'Metal halide', glob(cil, '#dff0ff', '#4f8fc0', `<path d="M48 16V24M44 25h8v14h-8zM48 39V44" stroke="${N}" stroke-width="2" fill="#fff"/>`, 'Halide'), 'lámpara de metal halide'], [7, 'Mercurio', glob(ovo, '#cfe9e2', '#3f8f7d', `<rect x="44.5" y="25" width="7" height="15" rx="3" fill="#fff" stroke="${N}" stroke-width="1.8"/><path d="M48 16V25" stroke="${N}" stroke-width="1.8"/>`, 'Mercurio'), 'lámpara de mercurio'],
      [8, 'Sodio', glob(cil, '#ffb347', '#d07a10', `<rect x="45.5" y="22" width="5" height="21" rx="2.5" fill="#fff3d6" stroke="#a85b00" stroke-width="1.8"/>`, 'Sodio'), 'lámpara de sodio'], [9, 'Mixta', glob(ovo, L, LS, `<rect x="45" y="29" width="6" height="12" rx="3" fill="#fff" stroke="${N}" stroke-width="1.6"/><path d="M42 22l3 4 3-4 3 4 3-4" stroke="${N}" stroke-width="1.8"/>`, 'Mixta'), 'lámpara mixta'],
      [10, 'Incandescente', glob(pera, L, LS, `<path d="M45 16V28l-3 5 4-3 2 4 2-4 4 3-3-5V16" stroke="${N}" stroke-width="1.7"/>`, 'Bombillo'), 'lámpara incandescente'], [11, 'Compacta (ahorradora)', svg(`<circle cx="48" cy="31" r="22" fill="${L}" opacity=".2"/>${cas}<rect x="37" y="14" width="22" height="7" rx="2.5" fill="${S}" stroke="${N}" stroke-width="2"/><path d="M40 22V43a3 3 0 0 0 6 0V22M50 22V43a3 3 0 0 0 6 0V22" stroke="${LS}" stroke-width="6.4"/><path d="M40 22V43a3 3 0 0 0 6 0V22M50 22V43a3 3 0 0 0 6 0V22" stroke="#fff3c4" stroke-width="3"/>${rot('Compacta')}`), 'lámpara compacta'],
      [12, 'Ojo de buey', svg(`<rect x="4" y="5" width="88" height="7" rx="2" fill="${G}"/>${haz(36, 60, 21, 14).replace('69', '49').replace('69', '49')}<path d="M34 5H62V18H34Z" fill="${P}" stroke="${N}" stroke-width="2.6"/><path d="M29 18H67" stroke="${N}" stroke-width="4"/><circle cx="48" cy="14" r="5" fill="${L}" stroke="${LS}" stroke-width="1.8"/>${rot('Ojo de buey')}`), 'lámpara tipo ojo de buey']] },
    { k: 'natural', t: '¿Entra luz natural?', c: 'Luz natural', s: 'La que llega a este puesto.', o: [
      [1, 'Por ventanas', svg(vent('#d9ecfb', sol(34, 27))), 'influencia de luz natural por ventanas'], [2, 'Ventanas con persiana', svg(vent('#eef4f9', [16, 23, 30, 37, 44, 51].map(y => `<path d="M23 ${y}H73" stroke="${G}" stroke-width="3"/>`).join(''))), 'influencia de luz natural por ventanas con persianas'],
      [3, 'No entra luz natural', svg(vent('#e6ebf0', '') + `<path d="M17 62L79 8" stroke="${R}" stroke-width="4.6"/>`), 'no hay influencia de luz natural'],
      [4, 'Ventanales altos en el techo', svg(sol(17, 13, 4.6) + casa(`<path d="M12 36L48 12V25L84 36" fill="${S}" stroke="${N}" stroke-width="2.8"/><path d="M48 13V25" stroke="#4f9ed6" stroke-width="5"/>`) + `<path d="M46 26L30 64H56L49 27Z" fill="${L}" opacity=".35"/>`), 'ventanales laterales en el techo'],
      [5, 'Tejas transparentes', svg(sol(48, 8, 4) + casa(`<path d="M10 38L48 20L86 38" stroke="${N}" stroke-width="3.6"/><path d="M27 30L38 24.8M58 24.8L69 30" stroke="#4f9ed6" stroke-width="6"/>`) + `<path d="M29 32L24 64H42L38 28ZM58 28L54 64H72L67 32Z" fill="${L}" opacity=".35"/>`), 'tejas transparentes en el techo']] },
  ];
  window.picto = (k, n) => { const f = PICTOS.find(x => x.k === k), o = f && f.o.find(x => x[0] === n); return o && { k, n, t: o[1], svg: o[2], frase: o[3], f }; };
})();
