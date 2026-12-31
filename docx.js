/* Herramientas para llenar un Word de Conhintec sin tocar su formato. */
window.DOCX = (function () {
  const W = 'http://schemas.openxmlformats.org/wordprocessingml/2006/main';
  const q = (e, n) => [...e.getElementsByTagNameNS(W, n)], h = (e, n) => [...e.children].filter(x => x.localName === n && x.namespaceURI === W), h1 = (e, n) => h(e, n)[0];
  const xml = s => { const d = new DOMParser().parseFromString(s, 'application/xml'); if (d.querySelector('parsererror')) throw new Error('XML dañado'); return d; };
  const esc = s => String(s == null ? '' : s).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const NS = 'xmlns:w="' + W + '" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture"';
  const nuevo = (doc, s) => [...xml(`<x ${NS}>${s}</x>`).documentElement.children].map(n => doc.importNode(n, true));
  const texto = p => q(p, 't').filter(t => !fuera(t)).map(t => t.textContent).join('');
  /* resuelve el control de cambios que traiga la plantilla: acepta lo agregado y quita lo borrado; un espacio borrado se conserva para no pegar palabras */
  const acepta = doc => {
    const W = 'http://schemas.openxmlformats.org/wordprocessingml/2006/main', saca = n => { while (n.firstChild) n.before(n.firstChild); n.remove(); };
    [...doc.getElementsByTagNameNS(W, 'ins')].forEach(saca);
    [...doc.getElementsByTagNameNS(W, 'del')].forEach(n => {
      if (!n.textContent || n.textContent.trim()) return n.remove();
      [...n.getElementsByTagNameNS(W, 'delText')].forEach(d => { const t = doc.createElementNS(W, 'w:t'); t.setAttributeNS('http://www.w3.org/XML/1998/namespace', 'xml:space', 'preserve'); t.textContent = d.textContent; d.replaceWith(t); }); saca(n);
    });
    return doc;
  };
  const fuera = t => { for (let e = t; e; e = e.parentElement) if (e.localName === 'del' || e.localName === 'Fallback') return true; return false; };
  /* cambia un texto aunque Word lo tenga partido en pedazos; si no está, avisa: así nunca se llena el espacio equivocado */
  function cambia(p, busca, pon) {
    const ts = q(p, 't').filter(t => !fuera(t)), todo = ts.map(t => t.textContent).join(''), i = todo.indexOf(busca);
    if (i < 0) throw new Error('La plantilla cambió: no encuentro «' + busca + '» en «' + todo.slice(0, 80) + '»');
    let a = 0, puesto = false; const f = i + busca.length;
    for (const t of ts) {
      const s = t.textContent, b = a + s.length;
      if (b > i && a < f) { const izq = s.slice(0, Math.max(0, i - a)), der = s.slice(Math.min(s.length, f - a)); t.textContent = izq + (puesto ? '' : pon) + der; puesto = true; t.setAttributeNS('http://www.w3.org/XML/1998/namespace', 'xml:space', 'preserve'); }
      a = b;
    }
    return p;
  }
  /* deja en el párrafo un solo texto, con la letra del primer pedazo */
  function escribe(p, s) {
    const d = p.ownerDocument, r0 = q(p, 'r').find(r => h1(r, 't')) || null, pp = h1(p, 'pPr'); let rp = r0 && h1(r0, 'rPr');
    if (!rp && pp && h1(pp, 'rPr')) { rp = d.createElementNS(W, 'w:rPr'); [...h1(pp, 'rPr').children].forEach(c => rp.append(c.cloneNode(true))); }
    rp = rp && rp.cloneNode(true); [...p.childNodes].forEach(n => { if (n !== pp) n.remove(); });
    String(s == null ? '' : s).split('\n').forEach((l, k) => { const r = d.createElementNS(W, 'w:r'); if (rp) r.append(rp.cloneNode(true)); if (k) r.append(d.createElementNS(W, 'w:br')); const t = d.createElementNS(W, 'w:t'); t.textContent = l; t.setAttributeNS('http://www.w3.org/XML/1998/namespace', 'xml:space', 'preserve'); r.append(t); p.append(r); });
    return p;
  }
  const celda = (tc, s) => { const ps = h(tc, 'p'); escribe(ps[0], s); ps.slice(1).forEach(x => x.remove()); return tc; };
  const celdas = tr => h(tr, 'tc');
  function fondo(tc, hex) { let pr = h1(tc, 'tcPr'); h(pr, 'shd').forEach(x => x.remove()); const s = nuevo(tc.ownerDocument, `<w:shd w:val="clear" w:color="auto" w:fill="${hex}"/>`)[0], des = [...pr.children].find(x => ['noWrap', 'tcMar', 'textDirection', 'tcFitText', 'vAlign', 'hideMark'].includes(x.localName)); pr.insertBefore(s, des || null); }
  /* el amarillo es solo la marca de «por llenar»: se quita de todo el documento, menos el de las celdas de los niveles */
  function sinAmarillo(d) { q(d, 'highlight').forEach(x => x.remove()); q(d, 'shd').forEach(x => { if (x.getAttributeNS(W, 'fill') === 'FFFF00' && x.parentElement.localName !== 'tcPr') x.remove(); }); }
  const PX = 9525; let nId = 9000;
  const dibujo = (rid, w, h2, alt) => { nId++; return `<w:r><w:rPr><w:noProof/></w:rPr><w:drawing><wp:inline distT="0" distB="0" distL="0" distR="0"><wp:extent cx="${Math.round(w * PX)}" cy="${Math.round(h2 * PX)}"/><wp:docPr id="${nId}" name="Imagen ${nId}" descr="${esc(alt)}"/><a:graphic><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:pic><pic:nvPicPr><pic:cNvPr id="${nId}" name="Imagen ${nId}"/><pic:cNvPicPr/></pic:nvPicPr><pic:blipFill><a:blip r:embed="${rid}"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill><pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="${Math.round(w * PX)}" cy="${Math.round(h2 * PX)}"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr></pic:pic></a:graphicData></a:graphic></wp:inline></w:drawing></w:r>`; };
  /* guarda una foto o gráfico dentro del Word y devuelve su código */
  function meteImagen(z, dataUrl) {
    const m = /^data:image\/(png|jpe?g);base64,(.*)$/.exec(dataUrl); if (!m) throw new Error('Imagen no válida');
    const ext = m[1] === 'png' ? 'png' : 'jpeg', n = 'app' + (++nId), R = 'word/_rels/document.xml.rels'; z['word/media/' + n + '.' + ext] = ZIP.de64(m[2]);
    z[R] = ZIP.texto(typeof z[R] === 'string' ? new TextEncoder().encode(z[R]) : z[R]).replace('</Relationships>', `<Relationship Id="rId${n}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="media/${n}.${ext}"/></Relationships>`);
    return 'rId' + n;
  }
  const serial = d => { const s = new XMLSerializer().serializeToString(d); return s.startsWith('<?xml') ? s : '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n' + s; };
  return { W, acepta, q, h, h1, xml, esc, nuevo, texto, fuera, cambia, escribe, celda, celdas, fondo, sinAmarillo, dibujo, meteImagen, serial };
})();
