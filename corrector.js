/* Corrector de escritura en español para las notas de campo. Funciona sin internet.
   - Pone tildes y arregla abreviaturas al terminar cada palabra, y deja deshacer.
   - Si una palabra se parece mucho a una del oficio, la sugiere (no la cambia sola).
   Actúa en las casillas de texto largo y en las que tengan data-cor. No toca nombres de personas. */
(function () {
  const PAR = `lampara lámpara|lamparas lámparas|bombillas bombillas|area área|areas áreas|atras atrás|detras detrás|ademas además|tambien también|segun según|algun algún|ningun ningún|despues después|asi así|aqui aquí|ahi ahí|alli allí|mas más|dia día|dias días|tambein también
|maquina máquina|maquinas máquinas|maquinaria maquinaria|telefono teléfono|electrico eléctrico|electrica eléctrica|electricos eléctricos|electricas eléctricas|metalico metálico|metalica metálica|metalicas metálicas|plastico plástico|plastica plástica|plasticas plásticas|plasticos plásticos
|dificil difícil|facil fácil|util útil|debil débil|debiles débiles|rapido rápido|unico único|unica única|ultimo último|ultima última|proximo próximo|proxima próxima|minimo mínimo|minima mínima|maximo máximo|maxima máxima|basico básico|critico crítico|critica crítica
|oficina oficina|pasillo pasillo|almacen almacén|jardin jardín|balcon balcón|rincon rincón|sotano sótano|boton botón|cajon cajón|carton cartón|algodon algodón|camara cámara|camaras cámaras|panel panel|vehiculo vehículo|vehiculos vehículos|codigo código|codigos códigos|numero número|numeros números
|quimico químico|quimicos químicos|quimica química|mecanico mecánico|tecnico técnico|tecnica técnica|analisis análisis|medicion medición|estan están|podria podría|deberia debería|tenia tenía|habia había|queria quería|seria sería|sera será|estaria estaría|todavia todavía|energia energía|bateria batería|recepcion recepción
|persianas persianas|reflejo reflejo|ergonomico ergonómico|estanteria estantería|estanterias estanterías|carpinteria carpintería|cafeteria cafetería|enfermeria enfermería|porteria portería|tesoreria tesorería|vigilancia vigilancia|bodega bodega|caracteristica característica|caracteristicas características|parabolico parabólico|incandecente incandescente|fluoresente fluorescente|fluorecente fluorescente|fluoresentes fluorescentes|fluorecentes fluorescentes
|camion camión|publico público|produccion producción|producion producción|direcion dirección|proteccion protección|protecion protección|inspecion inspección|inspeccion inspección|recepcion recepción|ilumnacion iluminación|deslumbra deslumbra|insuficiente insuficiente|dañadas dañadas|danada dañada|danadas dañadas|danado dañado|danados dañados|senal señal|pequeno pequeño|pequena pequeña|pequenas pequeñas|bano baño|banos baños|manana mañana|ventanales ventanales|traves través|interes interés|escaner escáner
|q que|xq porque|pq porque|tb también|tmb también|haci así|nesecita necesita|nesesita necesita|nesecitan necesitan|necesitas necesitas|travajo trabajo|travajador trabajador|trabajdor trabajador|escritoreo escritorio|serca cerca|ensima encima|ensendida encendida|ensendidas encendidas|encendia encendida|desendida descendida|obscuro oscuro|obscura oscura|sucía sucia|luses luces|lus luz|baja baja|parades paredes|ventna ventana|colunna columna|coluna columna|colunas columnas`;
  const DIC = {}; PAR.replace(/\n/g, '').split('|').forEach(p => { const i = p.indexOf(' '), a = p.slice(0, i), b = p.slice(i + 1); if (a !== b && a !== 'echo') DIC[a] = b; });
  const VOC = 'luminaria luminarias lámpara lámparas iluminación bombillo bombillos ventana ventanas persiana persianas cortina cortinas escritorio escritorios pantalla pantallas computador computadores columna columnas estantería estanterías deslumbramiento reflejo reflejos sombra sombras refractor difusor empotrada empotradas suspendida suspendidas mantenimiento trabajador trabajadores separador separadores fluorescente fluorescentes incandescente uniformidad natural artificial insuficiente suficiente quemada quemadas dañada dañadas apagada apagadas encendida encendidas ubicada ubicadas parpadea parpadean transparente transparentes translúcida bodega producción empaque almacenamiento recepción mostrador techo paredes puesto puestos limpieza reubicar instalar cambiar reparar'.split(' ');
  const plano = s => s.normalize('NFD').replace(/[\u0300-\u0302\u0304-\u036f]/g, '').normalize('NFC');
  const VOCP = new Set(VOC.map(plano));
  // palabras correctas parecidas a las del oficio: no se sugieren
  const BIEN = new Set('natural persona personas cambiar cambian ubicado ubicados dañado dañados quemado quemados apagado apagados encendido encendidos suspendido empotrado empotrados reparan instalan ventanal cortinas reubica columnas productor transparencia limpiezas naturales artificiales'.split(' '));
  const ignora = new Set();
  const igualCaja = (o, n) => o === o.toUpperCase() && o.length > 1 ? n.toUpperCase() : o[0] === o[0].toUpperCase() && o[0] !== o[0].toLowerCase() ? n[0].toUpperCase() + n.slice(1) : n;
  function palabra(w) {
    const m = w.toLowerCase(); if (ignora.has(m)) return w;
    if (Object.prototype.hasOwnProperty.call(DIC, m)) return igualCaja(w, DIC[m]);
    if (/^[a-zñ]+(cion|sion)$/.test(m)) return igualCaja(w, m.slice(0, -2) + 'ón');
    return w;
  }
  const FRASE = [[/\besta(?=\s+(?:dañad|quemad|apagad|encendid|suci|ubicad|instalad|empotrad|suspendid|muy\b|mal\b|mala\b|malo\b|buen|lejos|cerca|detrás|encima|al lado|fundid|tapad|oscur))/gi, 'está'], [/\bay\b(?=\s+(?:luz|una?|dos|tres|poca|mucha|muchos|muchas|reflejos?|sombras?|ventanas?|columnas?))/gi, 'hay']];
  function frases(t) { FRASE.forEach(([re, n]) => { t = t.replace(re, o => ignora.has(o.toLowerCase()) ? o : igualCaja(o, n)); }); return t; }
  const LET = 'A-Za-zÁÉÍÓÚÜÑáéíóúüñ';
  /* corrige todo un texto (dictado, pegado o al salir de la casilla) */
  function texto(t) {
    if (!t) return t;
    t = String(t).replace(new RegExp(`(^|[^${LET}0-9])([${LET}]+)(?![${LET}0-9])`, 'g'), (_, a, w) => a + palabra(w)).replace(/ {2,}/g, ' ').replace(/ +([,.;:])/g, '$1');
    t = frases(t);
    return t.replace(/^(\s*)([a-záéíóúñ])/, (_, a, c) => a + c.toUpperCase());
  }
  function dist1(a, b) {   // ¿están a una letra (o a dos cambiadas de lugar)?
    if (a === b || Math.abs(a.length - b.length) > 1) return false;
    if (a.length === b.length) { const d = []; for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) d.push(i); return d.length === 1 || (d.length === 2 && d[1] === d[0] + 1 && a[d[0]] === b[d[1]] && a[d[1]] === b[d[0]]); }
    const [c, l] = a.length < b.length ? [a, b] : [b, a]; let i = 0; while (i < c.length && c[i] === l[i]) i++; return c.slice(i) === l.slice(i + 1);
  }
  function sugiere(w) {
    const m = plano(w.toLowerCase()); if (m.length < 6 || VOCP.has(m) || BIEN.has(m) || ignora.has(w.toLowerCase())) return null;
    if (VOCP.has(m.replace(/s$/, '')) || VOCP.has(m + 's') || VOCP.has(m.replace(/es$/, ''))) return null; const c = VOC.filter(v => dist1(m, plano(v))); return c.length === 1 ? igualCaja(w, c[0]) : null;
  }

  /* ---------- en pantalla ---------- */
  const sirve = e => e && e.matches && e.matches('textarea, input[data-cor]');
  let av, reloj, ocupado = false;
  function cierra() { if (av) av.classList.remove('ve'); }
  function avisa(msg, boton, fn) {
    if (!av) { av = document.createElement('div'); av.className = 'cor-aviso'; av.setAttribute('role', 'status'); document.body.appendChild(av); }
    av.innerHTML = '<span></span><button type="button"></button>'; av.firstChild.textContent = msg; av.lastChild.textContent = boton;
    av.lastChild.onpointerdown = e => e.preventDefault();   // no quita el teclado del celular
    av.lastChild.onclick = () => { fn(); cierra(); };
    av.classList.add('ve'); clearTimeout(reloj); reloj = setTimeout(cierra, 5200);
  }
  function pon(e, v, cur) { ocupado = true; e.value = v; if (cur != null && document.activeElement === e) e.setSelectionRange(cur, cur); e.dispatchEvent(new Event('input', { bubbles: true })); ocupado = false; }
  document.addEventListener('focusin', ev => { const e = ev.target; if (!sirve(e)) return; e.lang = 'es-CO'; e.spellcheck = true; e.setAttribute('autocorrect', 'on'); e.setAttribute('autocapitalize', 'sentences'); });
  document.addEventListener('input', ev => {
    const e = ev.target; if (ocupado || !sirve(e) || ev.isComposing || /delete|history/.test(ev.inputType || '')) return;
    const cur = e.selectionStart, antes = e.value.slice(0, cur), m = antes.match(new RegExp(`([${LET}]+)([ .,;:!?\\n])$`)); if (!m) return;
    if ((ev.data || '').trim().includes(' ') || /paste|dictation/i.test(ev.inputType || '')) {   // pegado, dictado o teclado que mete la frase entera
      const fin = /\s$/.test(antes) ? antes.match(/\s$/)[0] : '', c = texto(antes).replace(/\s+$/, '') + fin; if (c !== antes) pon(e, c + e.value.slice(cur), c.length);
      const raro = c.match(new RegExp(`[${LET}]+`, 'g')).find(sugiere); if (raro) { const s = sugiere(raro); avisa(`¿Quisiste decir «${s}»?`, 'Cambiar', () => { const i = e.value.indexOf(raro); if (i >= 0) pon(e, e.value.slice(0, i) + s + e.value.slice(i + raro.length)); }); }
      return;
    }
    const w = m[1], ini = cur - m[0].length; if (ini > 0 && /[0-9]/.test(e.value[ini - 1])) return;
    let izq = e.value.slice(0, ini) + palabra(w) + m[2]; const f = frases(izq), c = f.replace(/^([a-záéíóúñ])/, x => x.toUpperCase());
    if (c !== antes) {
      const resto = e.value.slice(cur); pon(e, c + resto, c.length);
      const nuevo = palabra(w);
      if (nuevo !== w) avisa(`${w} → ${nuevo}`, 'Deshacer', () => { ignora.add(w.toLowerCase()); const i = e.value.indexOf(nuevo, Math.max(0, ini - 1)); if (i >= 0) pon(e, e.value.slice(0, i) + w + e.value.slice(i + nuevo.length), i + w.length + 1); });
      return;
    }
    const s = sugiere(w); if (s) avisa(`¿Quisiste decir «${s}»?`, 'Cambiar', () => { const i = e.value.indexOf(w, Math.max(0, ini - 1)); if (i >= 0) pon(e, e.value.slice(0, i) + s + e.value.slice(i + w.length), i + s.length + 1); });
  }, true);
  document.addEventListener('focusout', ev => { const e = ev.target; if (!sirve(e)) return; const t = texto(e.value); if (t !== e.value) pon(e, t); });
  window.CORRECTOR = { texto, sugiere, palabra };
})();
