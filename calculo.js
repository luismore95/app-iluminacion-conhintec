/* Toda la regla de cálculo vive aquí.
   Niveles e interpretación: tablas 2, 4 y 5 de la plantilla SURA 2026.
   Uniformidad: la lectura más baja dividida por el promedio (RETILAP 2026, Libro 1 p. 23 y Libro 4 num. 4.3.9.2; Conhintec remitió a la norma el 30-dic y José lo decidió así). */
window.CALC = (function () {
  const lim = x => Math.round(x * 1e10) / 1e10;
  const NIV = { Bajo: { c: 'v1', x: '92D050' }, Medio: { c: 'v2', x: 'FFFF00' }, Alto: { c: 'v3', x: 'FFC000' }, 'Muy alto': { c: 'v4', x: 'EE0000' } };
  const nivelE = (em, r) => { const d = lim(Math.abs(em - r) / r); return d <= .1 ? 'Bajo' : d < .2 ? 'Medio' : d <= .5 ? 'Alto' : 'Muy alto'; };
  const nivelU = (u, r) => { const p = lim(u / r); return p >= 1 ? 'Bajo' : p >= .8 ? 'Medio' : p > .5 ? 'Alto' : 'Muy alto'; };
  const INT = { ok1: 'Adecuada', no1: 'Deficiencia de iluminancia', ok0: 'Deficiencia de uniformidad', no0: 'Deficiencia de iluminancia y uniformidad', ex1: 'Iluminancia superior al rango de referencia', ex0: 'Iluminancia superior al rango de referencia y deficiencia de uniformidad' };
  /* l = [circundante 1, 2, 3, 4, tarea visual] */
  function evalua(l, ref, uref) {
    if (!l || l.length < 5 || l.some(v => v == null || !isFinite(v))) return null;
    const em = l.reduce((a, b) => a + b, 0) / 5, mn = Math.min(...l), uo = em > 0 ? mn / em : null, circ = (l[0] + l[1] + l[2] + l[3]) / 4;
    const vE = nivelE(em, ref), lado = vE === 'Bajo' ? 'ok' : em < ref ? 'no' : 'ex', vU = uref == null || uo == null ? null : nivelU(uo, uref);
    return { em, mn, uo, circ, tarea: l[4], ref, uref, vE, vU, lado, inter: vU ? INT[lado + (vU === 'Bajo' ? 1 : 0)] : null, porque: uref == null ? 'sin referencia de uniformidad en la tabla' : uo == null ? 'uniformidad no calculable' : '', bien: lado === 'ok' && (vU === 'Bajo' || uref == null), min: l.indexOf(mn) };
  }
  const n = (x, d) => x == null ? '—' : x.toFixed(d).replace('.', ',');
  /* si el redondeo hiciera ver otra categoría, muestra un decimal más */
  const verE = r => n(r.em, nivelE(Math.round(r.em), r.ref) === r.vE ? 0 : 1);
  const verU = r => { if (r.uo == null) return '—'; let d = 2; while (d < 4 && r.vU && nivelU(+r.uo.toFixed(d), r.uref) !== r.vU) d++; return n(r.uo, d); };
  return { NIV, evalua, verE, verU, n };
})();
