/* Acta de entrega del servicio: el formato de SURA que mandó Conhintec, aparte del informe. */
window.ACTA = (function () {
  const X = DOCX, { h, h1, q } = X;
  async function genera(o, s, d, donde) {
    const z = await ZIP.abre(ZIP.de64(PLANTILLAS.acta)); Object.keys(z).filter(k => k.startsWith('[trash]')).forEach(k => delete z[k]);
    const doc = X.acepta(X.xml(ZIP.texto(z['word/document.xml']))), b = [...h1(doc.documentElement, 'body').children], a = s.acta || {};
    const pon = (i, rot, val) => { const p = q(b[i], 'p').find(x => X.texto(x).trim().startsWith(rot)); if (!p) throw new Error('El acta cambió: falta «' + rot + '»'); const rs = h(p, 'r').filter(r => h1(r, 't')), u = rs[rs.length - 1], n = u.cloneNode(true), rp = h1(n, 'rPr'); if (rp) h(rp, 'b').concat(h(rp, 'bCs')).forEach(e => e.remove()); const t = h1(n, 't'); t.textContent = ' ' + (val || ''); t.setAttributeNS('http://www.w3.org/XML/1998/namespace', 'xml:space', 'preserve'); u.after(n); };
    X.cambia(q(b[1], 'p')[0], 'DD MM AAAA', INFORME.corta(s.fecha).replace(/\//g, ' '));
    pon(3, 'Empresa:', `${o.empresa} · ${o.sede}`); pon(3, 'Orden de Servicio:', `${o.oshso} (O.C. ${o.oc})`); pon(3, 'Tarea:', 'Niveles de iluminación y uniformidad'); pon(3, 'Contacto:', `${s.contacto}, ${s.contactoCargo}`); pon(3, 'E-mail:', o.correo); pon(3, 'Teléfono:', o.tel);
    pon(5, 'Objetivo de la prestación', a.objetivo); pon(5, 'Tema o contenido', a.tema); pon(5, 'Lugar:', `${o.dir}, ${o.municipio}, ${o.depto}`); pon(5, 'Hora planeada de inicio:', INFORME.hora(s.ini)); pon(5, 'Hora planeada de fin:', INFORME.hora(s.fin)); pon(5, 'Acta elaborada por:', `${d.mide.n}, ${d.mide.cargo}`);
    const cuerpo = (i, t) => { const ps = q(b[i], 'p'), m = ps[0], l = String(t || '').split('\n').filter(x => x.trim()); l.forEach((x, k) => { const p = k ? m.cloneNode(true) : m; if (k) (ps.u || m).after(p); X.escribe(p, x); ps.u = p; }); ps.slice(1).forEach(x => x.remove()); };
    cuerpo(8, a.hallazgos); cuerpo(11, a.compromisos);
    const fs = h(b[15], 'tr'), firma = (r, n, c, im) => { const cs = X.celdas(r); X.celda(cs[0], n); X.celda(cs[1], c); if (im) { const p = X.nuevo(doc, `<w:p><w:pPr><w:jc w:val="center"/></w:pPr>${X.dibujo(X.meteImagen(z, im), 140, 56, 'Firma')}</w:p>`)[0]; h(cs[0], 'p')[0].before(p); } };
    firma(fs[1], s.acomp, s.acompCargo, a.firma); firma(fs[2], d.mide.n, d.mide.cargo, null); fs[3].remove();
    const v = VISTA.hojas(z, doc, donde); z['word/document.xml'] = X.serial(doc); return { z, hojas: v.pags.length };
  }
  return { genera };
})();
