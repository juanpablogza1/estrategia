/* Gráficas SVG propias: sin librerías, funcionan sin conexión.
   Reglas: un solo eje Y por gráfica, color = empresa, texto en tintas neutras, tooltip en hover/tap. */
(function () {
  var NS = 'http://www.w3.org/2000/svg';
  var nf = new Intl.NumberFormat('es-MX');
  var nf1 = new Intl.NumberFormat('es-MX', { maximumFractionDigits: 1, minimumFractionDigits: 1 });
  var C = function (emp) { return getComputedStyle(document.documentElement).getPropertyValue(emp === 'tenaris' ? '--s1' : emp === 'ternium' ? '--s2' : emp === 'calc' ? '--s7' : '--s3').trim(); };

  function el(tag, a, parent) {
    var e = document.createElementNS(NS, tag);
    for (var k in a) if (a[k] !== undefined && a[k] !== null) e.setAttribute(k, a[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  function txt(parent, x, y, s, cls, anchor) {
    var t = el('text', { x: x, y: y, class: cls || 'lbl', 'text-anchor': anchor || 'start' }, parent);
    t.textContent = s;
    return t;
  }
  function svgFor(box, h) {
    box.innerHTML = '';
    var w = Math.max(280, Math.floor(box.clientWidth || 320));
    var s = el('svg', { viewBox: '0 0 ' + w + ' ' + h, width: w, height: h, role: 'img' }, box);
    return { s: s, w: w, h: h };
  }
  function tipFor(box) {
    var t = document.createElement('div');
    t.className = 'tip';
    box.appendChild(t);
    return t;
  }
  function tipShow(tip, box, x, y, title, rows) {
    tip.innerHTML = '';
    var h = document.createElement('div'); h.className = 'tt'; h.textContent = title; tip.appendChild(h);
    rows.forEach(function (r) {
      var d = document.createElement('div'); d.className = 'tr';
      var k = document.createElement('span'); k.className = r.box ? 'sw' : 'lk'; k.style.background = r.c || '#9c9c9c'; if (r.box) { k.style.width = '9px'; k.style.height = '9px'; }
      var b = document.createElement('b'); b.textContent = r.v;
      var n = document.createElement('span'); n.textContent = r.n;
      d.appendChild(k); d.appendChild(b); d.appendChild(n); tip.appendChild(d);
    });
    tip.style.display = 'block';
    var bw = box.clientWidth, tw = tip.offsetWidth, th = tip.offsetHeight;
    var left = x + 14; if (left + tw > bw) left = Math.max(0, x - tw - 14);
    var top = Math.max(0, y - th - 8);
    tip.style.left = left + 'px'; tip.style.top = top + 'px';
  }
  function tipHide(tip) { tip.style.display = 'none'; }
  /* barra con extremo de datos redondeado (4px) y base recta */
  function hbar(parent, x0, x1, y, h, color) {
    var r = Math.min(4, Math.abs(x1 - x0) / 2, h / 2);
    var dir = x1 >= x0 ? 1 : -1;
    var xa = x0, xb = x1;
    var d;
    if (dir > 0) d = 'M' + xa + ',' + y + 'H' + (xb - r) + 'Q' + xb + ',' + y + ' ' + xb + ',' + (y + r) + 'V' + (y + h - r) + 'Q' + xb + ',' + (y + h) + ' ' + (xb - r) + ',' + (y + h) + 'H' + xa + 'Z';
    else d = 'M' + xa + ',' + y + 'H' + (xb + r) + 'Q' + xb + ',' + y + ' ' + xb + ',' + (y + r) + 'V' + (y + h - r) + 'Q' + xb + ',' + (y + h) + ' ' + (xb + r) + ',' + (y + h) + 'H' + xa + 'Z';
    return el('path', { d: d, fill: color }, parent);
  }
  function vbar(parent, x, w, y0, y1, color) { /* y0 = base, y1 = extremo */
    var r = Math.min(4, Math.abs(y1 - y0) / 2, w / 2);
    var d;
    if (y1 <= y0) d = 'M' + x + ',' + y0 + 'V' + (y1 + r) + 'Q' + x + ',' + y1 + ' ' + (x + r) + ',' + y1 + 'H' + (x + w - r) + 'Q' + (x + w) + ',' + y1 + ' ' + (x + w) + ',' + (y1 + r) + 'V' + y0 + 'Z';
    else d = 'M' + x + ',' + y0 + 'V' + (y1 - r) + 'Q' + x + ',' + y1 + ' ' + (x + r) + ',' + y1 + 'H' + (x + w - r) + 'Q' + (x + w) + ',' + y1 + ' ' + (x + w) + ',' + (y1 - r) + 'V' + y0 + 'Z';
    return el('path', { d: d, fill: color }, parent);
  }
  function niceMax(v) { var p = Math.pow(10, Math.floor(Math.log10(v))); var m = v / p; var n = m <= 1 ? 1 : m <= 2 ? 2 : m <= 2.5 ? 2.5 : m <= 5 ? 5 : 10; return n * p; }

  /* ---------- 1) Ciclo: WTI y precio del acero en paneles separados, con compras marcadas ---------- */
  function ciclo(box) {
    var S = window.SERIES, M = window.MARCAS_CICLO;
    var ph = 150, gap = 26, top = 22, bot = 24;
    var H = top + ph * 2 + gap + bot;
    var o = svgFor(box, H), s = o.s, w = o.w;
    var ml = 40, mr = 44;
    var x0 = S.anios[0], x1 = S.anios[S.anios.length - 1];
    var X = function (y) { return ml + (y - x0) / (x1 - x0) * (w - ml - mr); };
    var panels = [
      { key: 'wti', t: 'Petróleo WTI (US$/barril, promedio anual)', max: 100, ticks: [0, 25, 50, 75, 100], y0: top, unit: 'US$' },
      { key: 'ppiAcero', t: 'Índice de precios del acero en EE.UU. (PPI)', max: 400, ticks: [0, 100, 200, 300, 400], y0: top + ph + gap, unit: '' }
    ];
    var lineColor = '#cfcfcf';
    panels.forEach(function (p) {
      var Y = function (v) { return p.y0 + ph - v / p.max * ph; };
      p.Y = Y;
      var g = el('g', { class: 'grid' }, s);
      p.ticks.forEach(function (t) { el('line', { x1: ml, x2: w - mr, y1: Y(t), y2: Y(t) }, g); });
      var ax = el('g', { class: 'ax' }, s);
      p.ticks.forEach(function (t) { txt(ax, ml - 6, Y(t) + 4, nf.format(t), 'lbl2', 'end'); });
      txt(s, ml, p.y0 - 8, p.t, 'lbl2');
      el('line', { x1: ml, x2: w - mr, y1: Y(0), y2: Y(0), class: 'baseline' }, s);
      var d = S.anios.map(function (y, i) { return (i ? 'L' : 'M') + X(y).toFixed(1) + ',' + Y(S[p.key][i]).toFixed(1); }).join('');
      el('path', { d: d, fill: 'none', stroke: lineColor, 'stroke-width': 2, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, s);
      var li = S.anios.length - 1, lv = S[p.key][li];
      el('circle', { cx: X(x1), cy: Y(lv), r: 4, fill: lineColor, stroke: '#191919', 'stroke-width': 2 }, s);
      txt(s, X(x1) + 7, Y(lv) + 4, (p.unit ? 'US$' : '') + nf.format(Math.round(lv)), 'lbl');
    });
    /* marcas de compras */
    var mg = el('g', {}, s);
    M.forEach(function (m, i) {
      var x = X(m.y);
      el('line', { x1: x, x2: x, y1: top, y2: top + ph, stroke: '#474747', 'stroke-width': 1 }, mg);
      el('line', { x1: x, x2: x, y1: top + ph + gap, y2: top + ph * 2 + gap, stroke: '#474747', 'stroke-width': 1 }, mg);
      el('circle', { cx: x, cy: panels[0].Y(S.wti[S.anios.indexOf(m.y)]), r: 5, fill: C(m.emp), stroke: '#191919', 'stroke-width': 2 }, mg);
      el('circle', { cx: x, cy: panels[1].Y(S.ppiAcero[S.anios.indexOf(m.y)]), r: 5, fill: C(m.emp), stroke: '#191919', 'stroke-width': 2 }, mg);
    });
    /* eje X */
    var ax = el('g', { class: 'ax' }, s);
    [1990, 2000, 2010, 2020].forEach(function (y) { txt(ax, X(y), H - 6, String(y), 'lbl2', 'middle'); });
    /* crosshair */
    var tip = tipFor(box);
    var cross = el('line', { y1: top - 2, y2: top + ph * 2 + gap, stroke: '#9c9c9c', 'stroke-width': 1, opacity: 0 }, s);
    var hit = el('rect', { x: ml, y: 0, width: w - ml - mr, height: H, fill: 'transparent', tabindex: 0 }, s);
    function at(px) {
      var yr = Math.round(x0 + (px - ml) / (w - ml - mr) * (x1 - x0));
      yr = Math.max(x0, Math.min(x1, yr));
      var i = S.anios.indexOf(yr), cx = X(yr);
      cross.setAttribute('x1', cx); cross.setAttribute('x2', cx); cross.setAttribute('opacity', 1);
      var rows = [{ n: 'WTI', v: 'US$' + nf1.format(S.wti[i]), c: lineColor }, { n: 'PPI acero', v: nf1.format(S.ppiAcero[i]), c: lineColor }];
      M.filter(function (m) { return m.y === yr; }).forEach(function (m) { rows.push({ n: window.EMPRESAS[m.emp].n, v: m.t, c: C(m.emp), box: true }); });
      tipShow(tip, box, cx, 60, String(yr), rows);
    }
    hit.addEventListener('pointermove', function (e) { var r = s.getBoundingClientRect(); at((e.clientX - r.left) * (w / r.width)); });
    hit.addEventListener('pointerdown', function (e) { var r = s.getBoundingClientRect(); at((e.clientX - r.left) * (w / r.width)); });
    hit.addEventListener('pointerleave', function () { tipHide(tip); cross.setAttribute('opacity', 0); });
    hit.addEventListener('focus', function () { at(X(2017)); });
    hit.addEventListener('blur', function () { tipHide(tip); cross.setAttribute('opacity', 0); });
  }

  /* ---------- 2) Barras horizontales genéricas con color por empresa ---------- */
  function hbars(box, rows, opt) {
    opt = opt || {};
    var rowH = 46, barH = 16, top = 8;
    var H = top + rows.length * rowH + 6;
    var o = svgFor(box, H), s = o.s, w = o.w;
    var ml = 4, mr = 78;
    var max = opt.max || niceMax(Math.max.apply(null, rows.map(function (r) { return Math.abs(r.v); })));
    var X = function (v) { return ml + v / max * (w - ml - mr); };
    var tip = tipFor(box);
    var g = el('g', { class: 'grid' }, s);
    [0.25, 0.5, 0.75, 1].forEach(function (f) { el('line', { x1: X(max * f), x2: X(max * f), y1: top, y2: H - 6 }, g); });
    rows.forEach(function (r, i) {
      var y = top + i * rowH;
      txt(s, ml, y + 13, r.t, 'lbl');
      var by = y + 20;
      var p = hbar(s, X(0), X(r.v), by, barH, r.c);
      txt(s, X(r.v) + 6, by + 12, r.lab, 'lbl');
      var hit = el('rect', { x: 0, y: y, width: w, height: rowH, fill: 'transparent', tabindex: 0 }, s);
      var show = function (e) {
        p.setAttribute('opacity', .85);
        var rr = s.getBoundingClientRect();
        tipShow(tip, box, e && e.clientX ? (e.clientX - rr.left) : X(r.v), by, r.t, [{ n: r.nota || '', v: r.lab, c: r.c, box: true }]);
      };
      hit.addEventListener('pointermove', show); hit.addEventListener('pointerdown', show);
      hit.addEventListener('focus', function () { show(); });
      var hide = function () { p.setAttribute('opacity', 1); tipHide(tip); };
      hit.addEventListener('pointerleave', hide); hit.addEventListener('blur', hide);
      if (opt.onClick && r.id) hit.addEventListener('click', function () { opt.onClick(r.id); });
    });
    el('line', { x1: X(0), x2: X(0), y1: top, y2: H - 6, class: 'baseline' }, s);
  }

  /* ---------- 3) Barras divergentes: perdido (izq.) vs recuperado (der.) ---------- */
  function diverging(box, rows, onClick) {
    var rowH = 46, barH = 16, top = 26;
    var H = top + rows.length * rowH + 6;
    var o = svgFor(box, H), s = o.s, w = o.w;
    var mid = Math.round(w * 0.42);
    var maxNeg = Math.max.apply(null, rows.map(function (r) { return r.v < 0 ? -r.v : 0; }));
    var maxPos = Math.max.apply(null, rows.map(function (r) { return r.v > 0 ? r.v : 0; }));
    var m = Math.max(maxNeg, maxPos);
    var leftW = mid - 70, rightW = w - mid - 70;
    var scale = Math.min(leftW, rightW) / m;
    var X = function (v) { return mid + v * scale; };
    txt(s, mid - 8, 14, 'Perdido', 'lbl2', 'end');
    txt(s, mid + 8, 14, 'Recuperado', 'lbl2', 'start');
    var tip = tipFor(box);
    rows.forEach(function (r, i) {
      var y = top + i * rowH;
      txt(s, 4, y + 12, r.t, 'lbl2', 'start');
      var by = y + 19;
      var p = hbar(s, X(0), X(r.v), by, barH, r.c);
      var lab = (r.v < 0 ? '−' : '+') + 'US$' + nf.format(Math.abs(r.v)) + 'M';
      txt(s, r.v < 0 ? X(r.v) - 6 : X(r.v) + 6, by + 12, lab, 'lbl', r.v < 0 ? 'end' : 'start');
      var hit = el('rect', { x: 0, y: y, width: w, height: rowH, fill: 'transparent', tabindex: 0, style: 'cursor:pointer' }, s);
      var show = function () { p.setAttribute('opacity', .85); tipShow(tip, box, X(r.v), by, r.t, [{ n: window.EMPRESAS[r.emp].n, v: lab, c: r.c, box: true }]); };
      var hide = function () { p.setAttribute('opacity', 1); tipHide(tip); };
      hit.addEventListener('pointermove', show); hit.addEventListener('focus', show);
      hit.addEventListener('pointerleave', hide); hit.addEventListener('blur', hide);
      hit.addEventListener('click', function () { onClick && onClick(r.id); });
    });
    el('line', { x1: mid, x2: mid, y1: top - 4, y2: H - 6, class: 'baseline' }, s);
  }

  /* ---------- 4) Ventas (línea) y utilidad neta (columnas) por empresa ---------- */
  function finanzas(box, emp) {
    var F = window.SERIES.fin, d = F[emp], yrs = F.anios;
    var H = 230, top = 14, bot = 24;
    var o = svgFor(box, H), s = o.s, w = o.w;
    var ml = 34, mr = 54;
    var vmax = 20, vmin = -2.5;
    var band = (w - ml - mr) / yrs.length;
    var X = function (i) { return ml + band * i + band / 2; };
    var Y = function (v) { return top + (vmax - v) / (vmax - vmin) * (H - top - bot); };
    var col = C(emp);
    var g = el('g', { class: 'grid' }, s);
    [0, 5, 10, 15, 20].forEach(function (t) { el('line', { x1: ml, x2: w - mr, y1: Y(t), y2: Y(t) }, g); });
    var ax = el('g', { class: 'ax' }, s);
    [0, 5, 10, 15, 20].forEach(function (t) { txt(ax, ml - 6, Y(t) + 4, String(t), 'lbl2', 'end'); });
    yrs.forEach(function (y, i) { if (i % 2 === 0) txt(ax, X(i), H - 6, "'" + String(y).slice(2), 'lbl2', 'middle'); });
    var bw = Math.min(14, band * 0.55);
    var bars = [];
    d.utilidad.forEach(function (v, i) { bars.push(vbar(s, X(i) - bw / 2, bw, Y(0), Y(v / 1000), col)); bars[i].setAttribute('opacity', .55); });
    el('line', { x1: ml, x2: w - mr, y1: Y(0), y2: Y(0), class: 'baseline' }, s);
    var path = d.ventas.map(function (v, i) { return (i ? 'L' : 'M') + X(i).toFixed(1) + ',' + Y(v / 1000).toFixed(1); }).join('');
    el('path', { d: path, fill: 'none', stroke: col, 'stroke-width': 2, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, s);
    var li = yrs.length - 1;
    el('circle', { cx: X(li), cy: Y(d.ventas[li] / 1000), r: 4, fill: col, stroke: '#191919', 'stroke-width': 2 }, s);
    txt(s, X(li) + 8, Y(d.ventas[li] / 1000) + 4, nf1.format(d.ventas[li] / 1000), 'lbl');
    txt(s, X(li) + 8, Y(d.utilidad[li] / 1000) + 4, nf1.format(d.utilidad[li] / 1000), 'lbl2');
    var tip = tipFor(box);
    var cross = el('line', { y1: top, y2: H - bot, stroke: '#9c9c9c', 'stroke-width': 1, opacity: 0 }, s);
    var hit = el('rect', { x: ml, y: 0, width: w - ml - mr, height: H, fill: 'transparent', tabindex: 0 }, s);
    function at(px) {
      var i = Math.max(0, Math.min(yrs.length - 1, Math.floor((px - ml) / band)));
      cross.setAttribute('x1', X(i)); cross.setAttribute('x2', X(i)); cross.setAttribute('opacity', 1);
      tipShow(tip, box, X(i), 40, String(yrs[i]), [
        { n: 'ventas', v: 'US$' + nf.format(d.ventas[i]) + 'M', c: col },
        { n: 'utilidad neta', v: 'US$' + nf.format(d.utilidad[i]) + 'M', c: col, box: true }
      ]);
    }
    hit.addEventListener('pointermove', function (e) { var r = s.getBoundingClientRect(); at((e.clientX - r.left) * (w / r.width)); });
    hit.addEventListener('pointerdown', function (e) { var r = s.getBoundingClientRect(); at((e.clientX - r.left) * (w / r.width)); });
    hit.addEventListener('pointerleave', function () { tipHide(tip); cross.setAttribute('opacity', 0); });
    hit.addEventListener('focus', function () { at(X(yrs.length - 1)); });
    hit.addEventListener('blur', function () { tipHide(tip); cross.setAttribute('opacity', 0); });
  }

  /* ---------- 5) Barras simples para la calculadora (pueden ser negativas) ---------- */
  function calcBars(box, rows) {
    var rowH = 44, barH = 16, top = 6;
    var H = top + rows.length * rowH + 4;
    var o = svgFor(box, H), s = o.s, w = o.w;
    var m = Math.max.apply(null, rows.map(function (r) { return Math.abs(r.v); })) || 1;
    var anyNeg = rows.some(function (r) { return r.v < 0; });
    var mid = anyNeg ? Math.round(w * 0.5) : 4;
    var span = anyNeg ? (w / 2 - 80) : (w - 90);
    var X = function (v) { return mid + v / m * span; };
    rows.forEach(function (r, i) {
      var y = top + i * rowH;
      txt(s, anyNeg ? 4 : mid, y + 12, r.t, 'lbl');
      var by = y + 18;
      hbar(s, X(0), X(r.v), by, barH, C('calc'));
      txt(s, r.v < 0 ? X(r.v) - 6 : X(r.v) + 6, by + 12, r.lab, 'lbl', r.v < 0 ? 'end' : 'start');
      el('line', { x1: mid, x2: mid, y1: by - 3, y2: by + barH + 3, class: 'baseline' }, s);
    });
  }

  window.Charts = { ciclo: ciclo, hbars: hbars, diverging: diverging, finanzas: finanzas, calcBars: calcBars, color: C, nf: nf };
})();
