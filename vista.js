/* Muestra en pantalla, página por página, el mismo Word que se descarga. De aquí sale el PDF. */
window.VISTA = (function () {
  const { W, q, h, h1, xml } = DOCX, A = 'http://schemas.openxmlformats.org/drawingml/2006/main', R = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships', M = 'http://schemas.openxmlformats.org/officeDocument/2006/math';
  const v = (e, n = 'val') => e ? e.getAttributeNS(W, n) : null, emu = x => +x / 9525, tw = x => +x / 15, on = e => e && !['0', 'false', 'none'].includes(v(e));
  const E = s => DOCX.esc(s), loc = (e, n) => e ? [...e.getElementsByTagName('*')].filter(x => x.localName === n) : [], hijo = (e, n) => e && [...e.children].find(x => x.localName === n);
  const parte = (z, n) => typeof z[n] === 'string' ? z[n] : z[n] ? ZIP.texto(z[n]) : null;

  function contexto(z) {
    const st = {}, ds = xml(parte(z, 'word/styles.xml')); q(ds, 'style').forEach(s => st[v(s, 'styleId')] = s);
    const def = q(ds, 'docDefaults')[0], cache = {};
    const lee = (pr, o) => { if (!pr) return o; for (const c of pr.children) { const n = c.localName;
      if (n === 'b') o.b = on(c); else if (n === 'i') o.i = on(c); else if (n === 'caps') o.caps = on(c); else if (n === 'u') o.u = v(c) !== 'none'; else if (n === 'sz') o.sz = +v(c) / 2; else if (n === 'color') o.color = v(c) === 'auto' ? '000000' : v(c); else if (n === 'vertAlign') o.va = v(c); else if (n === 'vanish') o.oculto = on(c);
      else if (n === 'rFonts') { const f = v(c, 'ascii') || v(c, 'hAnsi'); if (f) o.f = f; else if (v(c, 'asciiTheme')) o.f = 'Calibri'; }
      else if (n === 'jc') o.jc = v(c); else if (n === 'spacing' && pr.localName === 'pPr') { for (const k of ['before', 'after', 'line', 'lineRule']) if (v(c, k) != null) o[k] = v(c, k); }
      else if (n === 'ind') { for (const k of ['left', 'right', 'hanging', 'firstLine']) if (v(c, k) != null) o[k] = +v(c, k); if (v(c, 'firstLine') != null) o.hanging = 0; }
      else if (n === 'numPr') { o.num = v(h1(c, 'numId')); o.lvl = +(v(h1(c, 'ilvl')) || 0); } else if (n === 'keepNext') o.keep = on(c); else if (n === 'outlineLvl') o.nivel = +v(c); else if (n === 'rPr') o.rp = c;
      else if (n === 'shd') o.fondo = v(c, 'fill'); else if (n === 'contextualSpacing') o.ctx = on(c); } return o; };
    const base = () => lee(def && q(def, 'pPr')[0], lee(def && q(def, 'rPr')[0], { f: 'Calibri', sz: 11 }));
    const estilo = id => { if (cache[id]) return { ...cache[id] }; const s = st[id]; if (!s) return base(); const b = h1(s, 'basedOn') ? estilo(v(h1(s, 'basedOn'))) : base(); lee(h1(s, 'pPr'), b); lee(h1(s, 'rPr'), b); delete b.rp; return { ...(cache[id] = b) }; };
    const nd = parte(z, 'word/numbering.xml'), abs = {}, nums = {}; if (nd) { const d = xml(nd); q(d, 'abstractNum').forEach(a => abs[v(a, 'abstractNumId')] = h(a, 'lvl').map(l => ({ f: v(h1(l, 'numFmt')), t: v(h1(l, 'lvlText')), ini: +(v(h1(l, 'start')) || 1), p: lee(h1(l, 'pPr'), {}) }))); q(d, 'num').forEach(n => nums[v(n, 'numId')] = abs[v(h1(n, 'abstractNumId'))]); }
    const cuenta = {}; const urls = {}, rels = {};
    const rel = p => rels[p] || (rels[p] = (() => { const o = {}, s = parte(z, `word/_rels/${p}.rels`); if (s) for (const r of xml(s).documentElement.children) o[r.getAttribute('Id')] = r.getAttribute('Target'); return o; })());
    const img = (rid, p) => { const t = rel(p)[rid]; if (!t) return ''; if (!urls[t]) { const b = z['word/' + t], e = t.split('.').pop(); let s = ''; for (let i = 0; i < b.length; i += 8192) s += String.fromCharCode.apply(null, b.subarray(i, i + 8192)); urls[t] = `data:image/${e === 'jpg' ? 'jpeg' : e};base64,` + btoa(s); } return urls[t]; };
    function numero(num, lvl) { const L = nums[num]; if (!L || !L[lvl]) return null; const c = cuenta[num] || (cuenta[num] = L.map(l => l.ini - 1)); c[lvl]++; for (let i = lvl + 1; i < c.length; i++) c[i] = L[i].ini - 1; for (let i = 0; i < lvl; i++) if (c[i] < L[i].ini) c[i] = L[i].ini; return L[lvl].f === 'bullet' ? (/[\uf000-\uf0ff]/.test(L[lvl].t) ? (L[lvl].t === '\uf0b7' ? '•' : '▪') : L[lvl].t) : L[lvl].t.replace(/%(\d)/g, (_, k) => c[k - 1]); }
    return { lee, base, estilo, nums, numero, img, rel, z };
  }

  const FAM = f => /cambria math/i.test(f) ? '"Cambria Math",Cambria,Georgia,serif' : /cambria|times/i.test(f) ? 'Cambria,"Times New Roman",serif' : /calibri/i.test(f) ? 'Calibri,Carlito,Arial,sans-serif' : /arial/i.test(f) ? 'Arial,Helvetica,sans-serif' : /verdana/i.test(f) ? 'Verdana,Tahoma,sans-serif' : 'Tahoma,Verdana,Arial,sans-serif'.replace('Verdana,', '');
  const css = o => `font-family:${FAM(o.f)};font-size:${o.va ? o.sz * .65 : o.sz}pt;${o.b ? 'font-weight:700;' : 'font-weight:400;'}${o.i ? 'font-style:italic;' : ''}${o.u ? 'text-decoration:underline;' : ''}${o.caps ? 'text-transform:uppercase;' : ''}${o.color ? `color:#${o.color};` : ''}${o.va === 'superscript' ? 'vertical-align:super;' : o.va === 'subscript' ? 'vertical-align:sub;' : ''}`;

  function figura(C, pic, w, h2, p) {   // una foto, con el recorte que trae Word
    const s = loc(pic, 'srcRect')[0], g = k => s && s.getAttribute(k) ? +s.getAttribute(k) / 1e5 : 0, l = g('l'), t = g('t'), r = g('r'), b = g('b'), fw = w / (1 - l - r), fh = h2 / (1 - t - b);
    const u = C.img(loc(pic, 'blip')[0].getAttributeNS(R, 'embed'), p); return `<span style="display:inline-block;overflow:hidden;position:relative;width:${w}px;height:${h2}px;vertical-align:bottom"><img src="${u}" style="position:absolute;left:${-l * fw}px;top:${-t * fh}px;width:${fw}px;height:${fh}px;max-width:none"></span>`;
  }
  function caja(C, sp, p) {   // cuadro de texto o rectángulo
    const x = loc(sp, 'xfrm')[0], o = hijo(x, 'off'), e = hijo(x, 'ext'), pr = hijo(sp, 'spPr'), f = hijo(pr, 'solidFill'), c = f && loc(f, 'srgbClr')[0], tx = loc(sp, 'txbxContent')[0], n = hijo(pr, 'custGeom') || hijo(pr, 'prstGeom'), ln = hijo(pr, 'ln'), lc = ln && !hijo(ln, 'noFill') && loc(ln, 'srgbClr')[0];
    return { x: emu(o.getAttribute('x')), y: emu(o.getAttribute('y')), w: emu(e.getAttribute('cx')), h: emu(e.getAttribute('cy')), html: `<div style="width:100%;height:100%;box-sizing:border-box;${c ? `background:#${c.getAttribute('val')};` : ''}${lc ? `border:1px solid #${lc.getAttribute('val')};` : ''}${tx ? 'padding:4.8px 9.6px;' : ''}">${tx ? [...tx.children].map(k => k.localName === 'p' ? parrafo(C, k, p, {}) : '').join('') : ''}</div>`, n };
  }
  function ancla(C, a, p) {
    const g = n => hijo(a, n), H = g('positionH'), V = g('positionV'), of = e => hijo(e, 'posOffset') ? emu(hijo(e, 'posOffset').textContent) : null, w = emu(g('extent').getAttribute('cx')), hh = emu(g('extent').getAttribute('cy')), gd = loc(a, 'graphicData')[0], c = gd.firstElementChild; let html = '';
    if (c.localName === 'pic') html = figura(C, c, w, hh, p);
    else { const grupo = c.localName === 'wgp', its = grupo ? [...c.children] : [c]; its.forEach(k => { if (k.localName === 'pic') { const x = loc(k, 'xfrm')[0], o = hijo(x, 'off'), e = hijo(x, 'ext'); html += `<div style="position:absolute;left:${emu(o.getAttribute('x'))}px;top:${emu(o.getAttribute('y'))}px">${figura(C, k, emu(e.getAttribute('cx')), emu(e.getAttribute('cy')), p)}</div>`; } else if (k.localName === 'wsp' && loc(k, 'xfrm')[0]) { const b = caja(C, k, p); html += `<div style="position:absolute;left:${grupo ? b.x : 0}px;top:${grupo ? b.y : 0}px;width:${b.w}px;height:${b.h}px">${b.html}</div>`; } }); }
    return `<span class="ancla" data-h="${H.getAttribute('relativeFrom')}" data-x="${of(H) == null ? '' : of(H)}" data-al="${hijo(H, 'align') ? hijo(H, 'align').textContent : ''}" data-y="${of(V) || 0}" data-w="${w}" style="position:absolute;display:block;width:${w}px;height:${hh}px;z-index:${a.getAttribute('behindDoc') === '1' ? 0 : 1}">${html}</span>`;
  }
  const mate = e => [...e.children].map(c => { const n = c.localName; if (n === 'r') { const t = [...c.children].find(x => x.localName === 't'); return E(t ? t.textContent : ''); } if (n === 'f') return `<span style="display:inline-block;vertical-align:middle;text-align:center;margin:0 3px"><span style="display:block;border-bottom:1.3px solid;padding:0 4px">${mate(hijo(c, 'num'))}</span><span style="display:block;padding:0 4px">${mate(hijo(c, 'den'))}</span></span>`; if (n === 'sSup') return mate(hijo(c, 'e')) + `<sup style="font-size:.65em">${mate(hijo(c, 'sup'))}</sup>`; if (n === 'sSub') return mate(hijo(c, 'e')) + `<sub style="font-size:.65em">${mate(hijo(c, 'sub'))}</sub>`; return /Pr$/.test(n) ? '' : mate(c); }).join('');

  function parrafo(C, p, part, op) {
    const pp = h1(p, 'pPr'), o = C.estilo(pp && h1(pp, 'pStyle') ? v(h1(pp, 'pStyle')) : 'Normal'); let num = '', antes = {};
    const dir = C.lee(pp, {}), id = dir.num != null ? dir.num : o.num, lvl = dir.lvl != null ? dir.lvl : (o.lvl || 0);
    if (id && id !== '0' && C.nums[id]) { num = C.numero(id, lvl); antes = C.nums[id][lvl].p; }
    const e = { ...o, ...antes, ...dir }; delete e.rp;
    const base = { f: o.f, sz: o.sz, b: o.b || op.neg, i: o.i, color: o.color, caps: o.caps }; let salto = false, sal = '', campo = 0, instr = '', enc = p.dataset || {};
    const pedazo = r => {
      const rp = h1(r, 'rPr'), s = rp && h1(rp, 'rStyle') ? C.estilo(v(h1(rp, 'rStyle'))) : null, c = C.lee(rp, { ...base }); if (c.oculto) return ''; if (s && s.u && op.toc == null) c.u = true; let x = '';
      for (const k of r.children) { const n = k.localName;
        if (n === 'fldChar') { const t = v(k, 'fldCharType'); if (t === 'begin') { campo = 1; instr = ''; } else if (t === 'separate') { campo = 2; if (/NUMPAGES/.test(instr)) x += '<i class="tot"></i>'; else if (/\bPAGE\b/.test(instr)) x += '<i class="pag"></i>'; } else { campo = 0; instr = ''; } }
        else if (n === 'instrText') instr += k.textContent;
        else if (n === 't') { if (!(campo === 2 && /PAGE/.test(instr) && !/PAGEREF/.test(instr))) x += E(k.textContent); }
        else if (n === 'tab') x += op.toc ? '<span class="puntos"></span>' : '<span style="display:inline-block;min-width:24px"></span>';
        else if (n === 'br') { if (v(k, 'type') === 'page') salto = true; else x += '<br>'; }
        else if (n === 'drawing') { const a = k.firstElementChild; x += a.localName === 'anchor' ? ancla(C, a, part) : figura(C, loc(a, 'pic')[0], emu(hijo(a, 'extent').getAttribute('cx')), emu(hijo(a, 'extent').getAttribute('cy')), part); }
        else if (n === 'AlternateContent') { const ch = hijo(k, 'Choice'), a = ch && loc(ch, 'anchor')[0]; if (a) x += ancla(C, a, part); } }
      return x && `<span style="${css(c)}">${x}</span>`;
    };
    const anda = e2 => { let s = ''; for (const c of e2.children) { const n = c.localName; if (n === 'r' && c.namespaceURI === W) s += pedazo(c); else if (n === 'oMathPara' || n === 'oMath') s += `<span style="font-family:${FAM('cambria math')};font-size:14pt;font-weight:700;font-style:italic;${n === 'oMathPara' ? 'display:block;text-align:center' : ''}">${mate(n === 'oMath' ? c : hijo(c, 'oMath'))}</span>`; else if (['hyperlink', 'ins', 'smartTag', 'sdt', 'sdtContent'].includes(n)) s += anda(c); } return s; };
    const cu = anda(p), li = e.line ? (e.lineRule === 'exact' || e.lineRule === 'atLeast' ? tw(e.line) + 'px' : (+e.line / 240 * 1.2).toFixed(3)) : 1.2;
    const rpp = C.lee(pp && h1(pp, 'rPr'), { ...base }), izq = tw(e.left || 0), col = tw(e.hanging || 0), pri = tw(e.firstLine || 0);
    const nivel = pp && h1(pp, 'outlineLvl') ? +v(h1(pp, 'outlineLvl')) : o.nivel;
    let corre = true; if (!cu || /class="ancla"/.test(cu)) { const d = document.createElement('div'); d.innerHTML = cu.replace(/<img /g, '<img loading="lazy" '); d.querySelectorAll('.ancla').forEach(x => x.remove()); corre = !!(d.textContent.trim() || d.querySelector('img,br')); }
    const vacio = !cu.replace(/<[^>]+>/g, '').trim() && !/<img|class="ancla"/.test(cu);
    return `<div class="pf${op.toc != null ? ' toc' : ''}"${salto ? ' data-salto="1"' : ''}${e.keep ? ' data-sigue="1"' : ''}${nivel != null && nivel < 9 && !vacio ? ` data-nivel="${nivel}" data-num="${E(num || '')}"` : ''} style="position:relative;margin:${tw(e.before || 0)}px ${tw(e.right || 0)}px ${op.celda ? 0 : tw(e.after || 0)}px ${izq}px;text-align:${{ both: 'justify', center: 'center', right: 'right', end: 'right' }[e.jc] || 'left'};line-height:${li};${pri ? `text-indent:${pri}px;` : ''}${css(rpp)}font-weight:400;${op.toc != null ? 'display:flex;gap:6px;align-items:baseline;' : ''}">${num ? (e.jc === 'center' ? `<span style="${css(rpp)}margin-right:14px">${E(num)}</span>` : `<span style="position:absolute;left:${-col}px;${css(rpp)}">${E(num)}</span>`) : ''}${corre ? '' : '&#8203;'}${cu}</div>`;
  }

  function tabla(C, t, part, ancho) {
    const pr = h1(t, 'tblPr'), est = h1(pr, 'tblStyle') ? v(h1(pr, 'tblStyle')) : '', bd = h1(pr, 'tblBorders'), g = h(h1(t, 'tblGrid'), 'gridCol').map(c => tw(v(c, 'w'))), sum = g.reduce((a, b) => a + b, 0);
    const tieneB = bd ? on(h1(bd, 'top')) : /cuadr/i.test(est), wEl = h1(pr, 'tblW'), wt = v(wEl, 'type') === 'pct' ? ancho * v(wEl, 'w') / 5000 : sum, ind = h1(pr, 'tblInd') ? tw(v(h1(pr, 'tblInd'), 'w')) : 0, jc = v(h1(pr, 'jc')), mar = h1(pr, 'tblCellMar'), pad = mar && h1(mar, 'left') ? tw(v(h1(mar, 'left'), 'w')) : 7.2;
    /* «Tabla normal 2» de Word: encabezado y primera columna en negrilla, y rayas entre filas si la tabla no trae sus propios bordes */
    const n2 = est === 'Tablanormal2', look = h1(pr, 'tblLook'), neg = (f, c) => n2 && ((f === 0 && v(look, 'firstRow') === '1') || (c === 0 && v(look, 'firstColumn') === '1')), raya = n2 && !bd ? 'border-top:1px solid #7f7f7f;border-bottom:1px solid #7f7f7f;' : '';
    const filas = h(t, 'tr'), linea = tieneB ? '1px solid #000' : '0', activo = {}; let html = '';
    filas.forEach((tr, fi) => {
      let col = 0; const cab = h1(tr, 'trPr') && h1(h1(tr, 'trPr'), 'tblHeader') && on(h1(h1(tr, 'trPr'), 'tblHeader')), alto = h1(tr, 'trPr') && h1(h1(tr, 'trPr'), 'trHeight'); let f = '';
      h(tr, 'tc').forEach(tc => {
        const cp = h1(tc, 'tcPr'), span = +(v(cp && h1(cp, 'gridSpan')) || 1), vm = cp && h1(cp, 'vMerge'), sh = cp && h1(cp, 'shd'), fill = sh && v(sh, 'fill'), va = v(cp && h1(cp, 'vAlign')), tb = cp && h1(cp, 'tcBorders'); let rs = 1;
        if (vm && v(vm) !== 'restart') { col += span; return; }
        if (vm) for (let k = fi + 1; k < filas.length; k++) { let c2 = 0; const m = h(filas[k], 'tc').find(x => { const s = +(v(h1(h1(x, 'tcPr'), 'gridSpan')) || 1), si = c2 === col; c2 += s; return si; }); const m2 = m && h1(h1(m, 'tcPr'), 'vMerge'); if (m2 && v(m2) !== 'restart') rs++; else break; }
        let borde = `border:${linea};${raya}`; if (tb) for (const [a, b] of [['top', 'top'], ['bottom', 'bottom'], ['left', 'left'], ['right', 'right']]) { const x = h1(tb, a); if (x && !(tieneB && v(x) === 'none')) borde += `border-${b}:${on(x) ? `${Math.max(1, +v(x, 'sz') / 6)}px solid #${v(x, 'color') === 'auto' ? '000' : v(x, 'color')}` : '0'};`; }
        f += `<td${span > 1 ? ` colspan="${span}"` : ''}${rs > 1 ? ` rowspan="${rs}"` : ''} style="${borde}padding:0 ${pad}px;vertical-align:${va === 'center' ? 'middle' : va === 'bottom' ? 'bottom' : 'top'};${fill && fill !== 'auto' ? `background:#${fill};` : ''}overflow-wrap:break-word">${[...tc.children].map(c => c.localName === 'p' ? parrafo(C, c, part, { celda: 1, neg: neg(fi, col) }) : c.localName === 'tbl' ? tabla(C, c, part, ancho) : '').join('')}</td>`; col += span;
      });
      html += `<tr${cab ? ' data-cab="1"' : ''}${alto ? ` style="height:${tw(v(alto))}px"` : ''}>${f}</tr>`;
    });
    return `<table${h1(pr, 'tblCaption') ? ' data-entera="1" data-sigue="1"' : ''} style="border-collapse:collapse;table-layout:fixed;width:${wt}px;margin-left:${jc === 'center' ? (ancho - wt) / 2 : ind}px"><colgroup>${g.map(c => `<col style="width:${c * wt / sum}px">`).join('')}</colgroup><tbody>${html}</tbody></table>`;
  }

  /* reparte el documento en hojas */
  function hojas(z, doc, donde) {
    const C = contexto(z), body = h1(doc.documentElement, 'body'), sec = []; let act = [];
    for (const e of body.children) { act.push(e); const s = e.localName === 'sectPr' ? e : e.localName === 'p' && h1(e, 'pPr') && h1(h1(e, 'pPr'), 'sectPr'); if (s) { sec.push([act, s]); act = []; } }
    const rels = C.rel('document.xml'), partes = {}; let ultRef = {};
    const encab = (s, tipo, primera) => { const rs = h(s, tipo), titu = h1(s, 'titlePg') && on(h1(s, 'titlePg')), r = (titu && primera && rs.find(x => v(x, 'type') === 'first')) || rs.find(x => v(x, 'type') === 'default'); if (r) ultRef[tipo] = rels[r.getAttributeNS(R, 'id')]; const n = ultRef[tipo]; if (!n) return ''; return partes[n] || (partes[n] = [...xml(parte(z, 'word/' + n)).documentElement.children].map(p => p.localName === 'p' ? parrafo(C, p, n, {}) : p.localName === 'tbl' ? tabla(C, p, n, 600) : '').join('')); };
    donde.innerHTML = ''; donde.style.zoom = 1; const pags = []; let P = null, S = null;
    const nueva = prim => {
      const d = document.createElement('section'); d.className = 'hoja' + (S.W > S.H ? ' ancha' : ''); d.style.cssText = `width:${S.W}px;height:${S.H}px`;
      d.innerHTML = `<div class="enc" style="position:absolute;left:${S.l}px;right:${S.r}px;top:${S.he}px">${encab(S.s, 'headerReference', prim)}</div><div class="cu" style="position:absolute;left:${S.l}px;width:${S.w}px;top:${S.t}px;height:${S.h}px"></div><div class="pi" style="position:absolute;left:${S.l}px;right:${S.r}px;bottom:${S.fo}px">${encab(S.s, 'footerReference', prim)}</div>`;
      donde.append(d); P = d.querySelector('.cu'); pags.push(d); return P;
    };
    const lleno = () => P.lastElementChild && (P.lastElementChild.getBoundingClientRect().bottom - P.getBoundingClientRect().top) > S.h + 1, vacia = () => ![...P.children].some(c => c.textContent.replace(/\u200b/g, '').trim() || c.querySelector('img,table') || c.tagName === 'TABLE');
    const pasa = el => { el.remove(); const cola = []; while (P.lastElementChild && P.children.length > 1) { const u = P.lastElementChild, blanco = !u.textContent.replace(/\u200b/g, '').trim() && !u.querySelector('img'); if (u.dataset.sigue || (u.dataset.nivel && u.textContent.length < 120)) { cola.unshift(u); u.remove(); } else if (blanco && u.previousElementSibling && (u.previousElementSibling.dataset.sigue || (u.previousElementSibling.dataset.nivel && u.previousElementSibling.textContent.length < 120))) { cola.unshift(u); u.remove(); } else break; } nueva(); cola.forEach(c => P.append(c)); P.append(el); };
    function parte2(p) {   // corta un párrafo largo entre dos hojas, por renglones
      const lim = P.getBoundingClientRect().top + S.h, w = document.createTreeWalker(p, NodeFilter.SHOW_TEXT), ns = []; while (w.nextNode()) ns.push(w.currentNode); const r = document.createRange(); let corte = null;
      bus: for (const n of ns) for (let i = 0; i < n.length; i++) { r.setStart(n, i); r.setEnd(n, i + 1); const b = r.getBoundingClientRect(); if (b.height && b.bottom > lim) { corte = [n, i]; break bus; } }
      if (!corte) return null; r.setStart(corte[0], corte[1]); const y = r.getBoundingClientRect().top; if (y - p.getBoundingClientRect().top < 30) return null;
      r.setEnd(p, p.childNodes.length); const q2 = p.cloneNode(false); q2.append(r.extractContents()); q2.style.marginTop = 0; p.style.marginBottom = 0; q2.style.textIndent = 0; if (/justify/.test(p.style.textAlign)) p.style.textAlignLast = 'justify'; delete q2.dataset.nivel; return q2;
    }
    const pon = el => {
      P.append(el); if (!lleno()) return;
      if (el.tagName === 'TABLE') {
        if (el.dataset.entera) { if (P.children.length > 1) pasa(el); return; }
        const cab = [...el.rows].filter(r => r.dataset.cab), fil = [...el.rows].filter(r => !r.dataset.cab), cas = () => { const t = el.cloneNode(false); t.append(el.querySelector('colgroup').cloneNode(true)); const b = document.createElement('tbody'); cab.forEach(c => b.append(c.cloneNode(true))); t.append(b); return t; };
        if ([...el.rows].some(r => [...r.cells].some(c => c.rowSpan > 1 && !r.dataset.cab))) { pasa(el); return; }
        el.remove(); let t = cas(), n = 0; P.append(t); for (const f of fil) { t.tBodies[0].append(f); if (lleno()) { f.remove(); if (!n) { if (P.children.length > 1) pasa(t); } else { nueva(); t = cas(); P.append(t); } t.tBodies[0].append(f); } n++; } return;
      }
      if (el.classList.contains('pf') && !el.querySelector('img') && !el.dataset.nivel) { if (!el.textContent.replace(/\u200b/g, '').trim()) { el.remove(); return; } const r = parte2(el); if (r) { nueva(); pon(r); return; } }
      if (P.children.length > 1) pasa(el);
    };
    let toc = 0; const mole = document.createElement('div');
    for (const [els, s] of sec) {
      const sz = h1(s, 'pgSz'), m = h1(s, 'pgMar'); S = { s, W: tw(v(sz, 'w')), H: tw(v(sz, 'h')), t: tw(Math.abs(v(m, 'top'))), l: tw(v(m, 'left')), r: tw(v(m, 'right')), b: tw(v(m, 'bottom')), he: tw(v(m, 'header')), fo: tw(v(m, 'footer')) }; S.w = S.W - S.l - S.r; S.h = S.H - S.t - S.b;
      nueva(!pags.length);
      const uno = e => {
        const n = e.localName; if (n === 'sdt') { [...h1(e, 'sdtContent').children].forEach(c => uno(c)); return; }
        if (n === 'tbl') mole.innerHTML = tabla(C, e, 'document.xml', S.w); else if (n === 'p') { const ps = h1(e, 'pPr') && h1(h1(e, 'pPr'), 'pStyle'); { mole.innerHTML = parrafo(C, e, 'document.xml', { toc: ps && /^TDC\d/.test(v(ps)) ? toc++ : null }); const tk = mole.querySelector('.toc'); if (tk) { const sp = tk.querySelectorAll(':scope>span'), pt = sp[sp.length - 2]; pt.style.cssText += ';flex:1;border-bottom:1.5px dotted #333'; pt.innerHTML = ''; } } } else return;
        const el = mole.firstElementChild; el.remove(); const sa = el.dataset && el.dataset.salto; if (sa && !el.textContent.replace(/\u200b/g, '').trim()) { if (!vacia()) nueva(); return; } pon(el); if (sa) nueva();
      };
      els.forEach(uno);
    }
    /* hojas que quedaron en blanco */
    pags.slice().forEach(d => { const c = d.querySelector('.cu'); if (!c.textContent.replace(/\u200b/g, '').trim() && !c.querySelector('img,table')) { d.remove(); pags.splice(pags.indexOf(d), 1); } });
    pags.forEach((d, i) => { d.querySelectorAll('.pag').forEach(x => x.textContent = i + 1); d.querySelectorAll('.tot').forEach(x => x.textContent = pags.length); d.querySelectorAll('.ancla').forEach(a => { const enc = a.closest('.enc,.pi,.cu'), base = parseFloat(enc.style.left), W2 = parseFloat(d.style.width), r2 = parseFloat(enc.style.right) || 0, w = +a.dataset.w; let x; if (a.dataset.al) { const pg = a.dataset.h === 'page', a0 = pg ? -base : 0, an = pg ? W2 : W2 - base - r2; x = a.dataset.al === 'left' ? a0 : a.dataset.al === 'right' ? a0 + an - w : a0 + (an - w) / 2; } else x = +a.dataset.x - (a.dataset.h === 'page' ? base : 0); a.style.left = x + 'px'; a.style.top = a.dataset.y + 'px'; }); });
    const tit = []; pags.forEach((d, i) => d.querySelectorAll('.cu [data-nivel]').forEach(p => tit.push({ nivel: +p.dataset.nivel, pag: i + 1 })));
    return { pags, tit };
  }
  /* títulos del documento con su número, para la tabla de contenido */
  function titulos(z, doc) {
    const C = contexto(z), out = []; for (const p of h1(doc.documentElement, 'body').children) { if (p.localName !== 'p') continue; const pp = h1(p, 'pPr'), id = pp && h1(pp, 'pStyle') ? v(h1(pp, 'pStyle')) : 'Normal', o = C.lee(pp, C.estilo(id)); const num = o.num && o.num !== '0' && C.nums[o.num] ? C.numero(o.num, o.lvl || 0) : ''; const t = DOCX.texto(p).trim(); if (o.nivel != null && o.nivel < 9 && t) out.push({ p, nivel: o.nivel, num, t }); } return out;
  }
  const ajusta = (donde, ancho) => { const w = Math.max(...[...donde.querySelectorAll('.hoja')].map(d => parseFloat(d.style.width)), 1); donde.style.zoom = Math.min(1.15, ancho / 816); return w; };
  return { hojas, titulos, ajusta };
})();
