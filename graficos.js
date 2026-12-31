/* Las dos imágenes de cada punto: la barra del promedio y las cinco lecturas. El cuadro que las encierra es una tabla de Word igual a las de la plantilla. */
window.GRAF = (function () {
  const K = 2.4, F = 'Tahoma, Arial, sans-serif';
  const lienzo = (w, h) => { const c = document.createElement('canvas'); c.width = w * K; c.height = h * K; const x = c.getContext('2d'); x.scale(K, K); x.fillStyle = '#fff'; x.fillRect(0, 0, w, h); x.textBaseline = 'middle'; return [c, x]; };
  const paso = m => { const p = Math.pow(10, Math.floor(Math.log10(m))), f = m / p; return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10) * p; };
  const txt = (x, t, a, b, f, c, al = 'left') => { x.font = f; x.fillStyle = c; x.textAlign = al; x.fillText(t, a, b); };

  const w = 278, N = '#000';
  /* barra hacia arriba: color de la valoración, raya de lo recomendado y franja de ±10 % */
  function barra(p, w0) {
    const W = w0 || w, H = 184, [c, x] = lienzo(W, H), r = p.r, ref = p.ref, b = 20, h = 122, mx = Math.max(r.em, ref * 1.1), st = paso(mx * 1.1 / 4), top = st * Math.ceil(mx * 1.1 / st), L = 40, R = W - 86, y0 = b + h, Y = v => y0 - v / top * h, bw = Math.min(74, (R - L) * .56), cx = (L + R) / 2;
    x.fillStyle = '#d9d9d9'; x.fillRect(L, Y(ref * 1.1), R - L, Y(ref * .9) - Y(ref * 1.1));
    for (let v = 0; v <= top + 1e-9; v += st) { x.strokeStyle = v ? '#d9d9d9' : N; x.lineWidth = 1; x.beginPath(); x.moveTo(L, Y(v)); x.lineTo(R, Y(v)); x.stroke(); txt(x, CALC.n(v, st % 1 ? 1 : 0), L - 6, Y(v), `10.5px ${F}`, N, 'right'); }
    const t = Math.min(Y(r.em), y0 - 2); x.fillStyle = '#' + CALC.NIV[r.vE].x; x.fillRect(cx - bw / 2, t, bw, y0 - t); x.strokeStyle = N; x.lineWidth = 1; x.strokeRect(cx - bw / 2, t, bw, y0 - t);
    x.lineWidth = 2; x.beginPath(); x.moveTo(L, Y(ref)); x.lineTo(R, Y(ref)); x.stroke();
    txt(x, 'Recomendado', R + 6, Y(ref) - 7, `11px ${F}`, N); txt(x, `${ref} lx`, R + 6, Y(ref) + 8, `bold 12px ${F}`, N);
    /* el valor medido nunca tapa la raya */
    const v = `${CALC.verE(r)} lx`, yr = Y(ref); x.font = `bold 13px ${F}`; const tw = x.measureText(v).width + 8; let ty = t - 11;
    if (Math.abs(ty - yr) < 11) ty = y0 - t > 34 && Math.abs(t + 13 - yr) >= 11 ? t + 13 : yr - 12;
    x.fillStyle = '#fff'; x.fillRect(cx - tw / 2, ty - 8.5, tw, 17); txt(x, v, cx, ty + .5, `bold 13px ${F}`, N, 'center');
    txt(x, 'Medido', cx, y0 + 12, `11px ${F}`, N, 'center');
    x.fillStyle = '#d9d9d9'; x.fillRect(L, H - 16, 14, 10); txt(x, 'Rango de ±10 %', L + 20, H - 10.5, `10.5px ${F}`, N);
    return { u: c.toDataURL('image/png'), w: W, h: H };
  }
  /* las cinco lecturas vistas desde arriba, sin colores */
  function lecturas(p) {
    const H = 184, [c, x] = lienzo(w, H), a = 16, b = 16, W = w - 32, h = H - 32; x.strokeStyle = N; x.lineWidth = 1; x.strokeRect(a, b, W, h); const iw = 92, ih = 50; x.setLineDash([4, 3]); x.strokeRect(a + (W - iw) / 2, b + (h - ih) / 2, iw, ih); x.setLineDash([]);
    [[34, 27], [W - 34, 27], [W - 34, h - 27], [34, h - 27], [W / 2, h / 2]].forEach(([q, s], k) => { txt(x, CALC.n(p.lect[k], p.lect[k] % 1 ? 1 : 0), a + q, b + s - 6, `bold 14px ${F}`, N, 'center'); txt(x, k < 4 ? String(k + 1) : 'Tarea visual', a + q, b + s + 10, `11px ${F}`, N, 'center'); });
    return { u: c.toDataURL('image/png'), w, h: H };
  }
  return { barra, lecturas };
})();
