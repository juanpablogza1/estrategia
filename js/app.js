/* Estrategia · Grupo Techint — lógica de la app */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var EMP = window.EMPRESAS, TIP = window.TIPOS, RES = window.RESULTADOS;
  var ORDER = { corp: 0, planta: 1, compra: 2, tecno: 3, energia: 4, servicio: 5, venta: 6, cierre: 7, expro: 8, fallida: 9 };
  var E = window.EVENTOS.slice().sort(function (a, b) { return a.y - b.y || ORDER[a.tipo] - ORDER[b.tipo]; });
  var byId = {}; E.forEach(function (e) { byId[e.id] = e; });
  var nf = new Intl.NumberFormat('es-MX');
  var state = { view: 'inicio', emp: 'todas', tipo: 'todos', res: 'todos', modo: 'crono', mapEmp: 'todas', region: 'americas', current: null };
  var empColor = function (k) { return EMP[k] ? EMP[k].c : 'var(--neutral)'; };

  var NAV = [['inicio', 'home', 'Inicio'], ['historia', 'hist', 'Historia'], ['mapa', 'map', 'Mapa'], ['numeros', 'chart', 'Números'], ['metodo', 'compass', 'Método'], ['prolamsa', 'target', 'Prolamsa']];

  function resBadge(k) { var r = RES[k]; return '<span class="res">' + '<span style="color:' + r.c + ';display:inline-flex">' + ico(r.i) + '</span>' + esc(r.n) + '</span>'; }
  function tipoTag(k) { var t = TIP[k]; return '<span class="tag">' + ico(t.i, 's16') + esc(t.n) + '</span>'; }
  function empTag(k) { return '<span class="tag"><span class="sw" style="background:' + empColor(k) + '"></span>' + esc(EMP[k].n) + '</span>'; }

  /* ------------------------------ navegación ------------------------------ */
  function buildNav() {
    var b = '', s = '<div class="brand"><div class="logo">E</div><div><h1>Estrategia</h1><small>Grupo Techint</small></div></div>';
    NAV.forEach(function (n) {
      b += '<button data-go="' + n[0] + '">' + ico(n[1]) + '<span>' + n[2] + '</span></button>';
      s += '<button data-go="' + n[0] + '">' + ico(n[1]) + '<span>' + n[2] + '</span></button>';
    });
    s += '<div class="spacer"></div><button data-src="1">' + ico('info') + '<span>Fuentes y notas</span></button>';
    $('#nav').innerHTML = b; $('#side').innerHTML = s;
    document.querySelectorAll('[data-go]').forEach(function (x) { x.addEventListener('click', function () { go(x.getAttribute('data-go')); }); });
    document.querySelectorAll('[data-src]').forEach(function (x) { x.addEventListener('click', openSources); });
  }
  function go(v, noHash) {
    state.view = v;
    document.querySelectorAll('.view').forEach(function (x) { x.classList.toggle('on', x.id === 'v-' + v); });
    document.querySelectorAll('[data-go]').forEach(function (x) { x.classList.toggle('on', x.getAttribute('data-go') === v); });
    if (!noHash) { try { history.replaceState(null, '', '#' + v); } catch (e) {} }
    window.scrollTo(0, 0);
    if (v === 'numeros') drawCharts();
    if (v === 'mapa') drawMap();
    if (v === 'prolamsa') calc();
  }

  /* ------------------------------ INICIO ------------------------------ */
  function renderInicio() {
    var compras = E.filter(function (e) { return e.tipo === 'compra'; });
    var usd = compras.reduce(function (a, e) { return a + (e.usd || 0); }, 0);
    var plantas = E.filter(function (e) { return e.tipo === 'planta'; }).length;
    var evals = E.filter(function (e) { return e.res !== 'base'; });
    var cnt = {}; evals.forEach(function (e) { cnt[e.res] = (cnt[e.res] || 0) + 1; });
    var segOrder = ['gano', 'mixto', 'perdio', 'curso', 'fallida'];
    var seg = '', leg = '';
    segOrder.forEach(function (k) {
      if (!cnt[k]) return;
      var r = RES[k];
      seg += '<div style="flex:' + cnt[k] + ';background:' + r.c + (k === 'fallida' ? ';color:#fff' : '') + '" title="' + esc(r.n) + ': ' + cnt[k] + '">' + cnt[k] + '</div>';
      leg += '<span><span style="color:' + r.c + ';display:inline-flex">' + ico(r.i, 's16') + '</span>' + esc(r.n) + '</span>';
    });
    var h = '';
    h += '<div class="hero"><div class="kicker">Grupo Techint · Tenaris · Ternium</div>' +
      '<h2>Cómo compran, construyen y deciden</h2>' +
      '<p>' + E.length + ' movimientos estratégicos desde 1945: qué compraron, cuánto pagaron, qué datos usaron, qué resultó y qué puede copiar Prolamsa.</p></div>';
    h += '<div class="stats">' +
      '<div class="stat"><div class="lab">' + ico('cart', 's16') + 'Compras analizadas</div><div class="val">' + compras.length + '</div></div>' +
      '<div class="stat"><div class="lab">' + ico('dollar', 's16') + 'Valor con precio conocido</div><div class="val">US$' + nf.format(Math.round(usd / 100) / 10) + '<small>mil M</small></div></div>' +
      '<div class="stat"><div class="lab">' + ico('factory', 's16') + 'Plantas propias</div><div class="val">' + plantas + '</div></div>' +
      '<div class="stat"><div class="lab">' + ico('chart', 's16') + 'Ventas 2025 (TS + TX)</div><div class="val">US$' + nf.format(Math.round((11981 + 15609) / 100) / 10) + '<small>mil M</small></div></div>' +
      '</div>';
    h += '<h3 class="sub">' + ico('scale') + 'Marcador de resultados</h3><div class="card"><div class="muted small">' + evals.length + ' movimientos evaluados (sin contar los fundacionales)</div><div class="seg" role="img" aria-label="Resultados">' + seg + '</div><div class="legend">' + leg + '</div></div>';
    h += '<h3 class="sub">' + ico('bulb') + 'La tesis en 30 segundos</h3><div class="card"><ul class="bul">' +
      li('tag', '<b>Compran barato a quien necesita vender.</b> CSA salió en ~US$360 por tonelada de capacidad; su nueva acería en México cuesta ~US$1,300.') +
      li('shield', '<b>Producen dentro del muro arancelario.</b> En EE.UU. compraron Maverick, Hydril e IPSCO y construyeron Bay City.') +
      li('link', '<b>Integran solo el insumo que define el costo:</b> planchón, DRI, mineral y electricidad.') +
      li('chip', '<b>Compran tecnología, no toneladas.</b> Hydril (conexiones premium) seguía sin deterioro contable en 2019.') +
      li('down', '<b>Se equivocan y lo reconocen rápido.</b> Usiminas (control compartido) y comprar en el pico del petróleo salieron caros.') +
      '</ul></div>';
    h += '<h3 class="sub">' + ico('users') + 'Quién es quién</h3><div class="org">' +
      '<div class="root"><b>San Faustino</b><div class="muted small">Familia Rocca · controla el grupo</div></div><div class="vline"></div>' +
      '<div class="kids">' +
      kid('tenaris', 'Tenaris', 'Tubos y servicios para energía') +
      kid('ternium', 'Ternium', 'Acero plano y largo') +
      kid('techint', 'Tecpetrol', 'Petróleo, gas y litio') +
      kid('techint', 'Techint E&C', 'Ingeniería y construcción') +
      kid('techint', 'Tenova', 'Tecnología (HYL/Energiron)') +
      '</div>' +
      '<div class="note">' + ico('link', 's16') + '<span>Tenaris tiene ~11.5% de Ternium. Techgen (planta eléctrica): Ternium 48%, Tecpetrol 30%, Tenaris 22%. Usiminas: Ternium y Confab (Tenaris) en el bloque de control.</span></div></div>';
    h += '<h3 class="sub">' + ico('arrowr') + 'Empieza por estos tres</h3><div class="grid">' +
      start('csa', 'La mejor compra', 'Planchón a una fracción de su costo') +
      start('hydril', 'La compra por patentes', 'Pagaron por tecnología y vendieron lo demás') +
      start('usiminas', 'La peor compra', 'Control compartido, deterioros y juicio') +
      '</div>';
    h += '<div class="foot">Datos públicos al 19 dic 2026. "Inferido" = interpretación propia; "aprox." = cifra no verificada contra documento primario. <a href="#" data-src="1">Fuentes y notas</a></div>';
    $('#v-inicio').innerHTML = h;
    $('#v-inicio').querySelectorAll('[data-ev]').forEach(function (x) { x.addEventListener('click', function () { openEvent(x.getAttribute('data-ev')); }); });
    $('#v-inicio').querySelectorAll('[data-src]').forEach(function (x) { x.addEventListener('click', function (e) { e.preventDefault(); openSources(); }); });
    function li(i, t) { return '<li><span class="ic">' + ico(i) + '</span><span>' + t + '</span></li>'; }
    function kid(emp, n, d) { return '<div class="kid"><span class="bar" style="background:' + empColor(emp) + '"></span><b>' + n + '</b><span>' + d + '</span></div>'; }
    function start(id, k, d) {
      var e = byId[id];
      return '<div class="card" style="cursor:pointer" data-ev="' + id + '"><div class="row1 muted small" style="display:flex;gap:8px;align-items:center">' + empTag(e.emp) + resBadge(e.res) + '</div>' +
        '<div style="font-family:var(--head);font-size:13px;letter-spacing:1px;text-transform:uppercase;color:var(--text2);margin-top:8px">' + k + '</div>' +
        '<div style="font-size:17px;font-weight:600">' + esc(e.t) + '</div><div class="muted small">' + d + '</div></div>';
    }
  }

  /* ------------------------------ HISTORIA ------------------------------ */
  function filtered() {
    return E.filter(function (e) {
      return (state.emp === 'todas' || e.emp === state.emp) && (state.tipo === 'todos' || e.tipo === state.tipo) && (state.res === 'todos' || e.res === state.res);
    });
  }
  function renderHistoria() {
    var h = '<div class="kicker">Línea de tiempo</div><h2 class="sec">Historia de movimientos</h2>' +
      '<p class="lead">Toca cualquier tarjeta para ver los números, los datos que (probablemente) usaron, el resultado y la lección para Prolamsa.</p>';
    h += '<div class="toggle" role="tablist"><button data-modo="crono" class="' + (state.modo === 'crono' ? 'on' : '') + '">Cronología</button><button data-modo="gama" class="' + (state.modo === 'gama' ? 'on' : '') + '">Gama de productos</button></div>';
    h += '<div class="filters" id="f-emp">' + chip('todas', 'Todas', null) + chip('tenaris', 'Tenaris', empColor('tenaris')) + chip('ternium', 'Ternium', empColor('ternium')) + chip('techint', 'Techint / otras', empColor('techint')) + '</div>';
    if (state.modo === 'crono') {
      h += '<div class="selrow"><select id="f-tipo" aria-label="Tipo"><option value="todos">Todos los tipos</option>' +
        Object.keys(TIP).map(function (k) { return '<option value="' + k + '"' + (state.tipo === k ? ' selected' : '') + '>' + TIP[k].n + '</option>'; }).join('') + '</select>' +
        '<select id="f-res" aria-label="Resultado"><option value="todos">Todos los resultados</option>' +
        Object.keys(RES).map(function (k) { return '<option value="' + k + '"' + (state.res === k ? ' selected' : '') + '>' + RES[k].n + '</option>'; }).join('') + '</select></div>';
      h += '<div id="tl"></div>';
    } else {
      h += '<div id="gama"></div>';
    }
    $('#v-historia').innerHTML = h;
    $('#v-historia').querySelectorAll('[data-modo]').forEach(function (b) { b.addEventListener('click', function () { state.modo = b.getAttribute('data-modo'); renderHistoria(); }); });
    $('#f-emp').querySelectorAll('.chip').forEach(function (c) { c.addEventListener('click', function () { state.emp = c.getAttribute('data-v'); renderHistoria(); }); });
    if (state.modo === 'crono') {
      $('#f-tipo').addEventListener('change', function (e) { state.tipo = e.target.value; drawTimeline(); });
      $('#f-res').addEventListener('change', function (e) { state.res = e.target.value; drawTimeline(); });
      drawTimeline();
    } else drawGama();
    function chip(v, n, c) { return '<button class="chip' + (state.emp === v ? ' on' : '') + '" data-v="' + v + '">' + (c ? '<span class="dot" style="background:' + c + '"></span>' : '') + n + '</button>'; }
  }
  function drawTimeline() {
    var list = filtered();
    if (!list.length) { $('#tl').innerHTML = '<div class="empty">Sin movimientos con esos filtros.</div>'; return; }
    var h = '<div class="tl">', dec = null;
    list.forEach(function (e) {
      var d = Math.floor(e.y / 10) * 10;
      var dl = d < 1960 ? '1940–50' : d + 's';
      if (dl !== dec) { dec = dl; h += '<div class="dec"><span>' + dl + '</span></div>'; }
      var pk = (e.kpis || []).filter(function (k) { return /^(Precio|Valor total|Inversión|Costo final|Precio final|Precio pactado|Precio de la planta|Compensación)/.test(k[0]); })[0];
      var price = pk ? pk[1] : '';
      h += '<div class="ev"><div class="node" style="background:' + empColor(e.emp) + '">' + ico(TIP[e.tipo].i) + '</div>' +
        '<div class="card" data-ev="' + e.id + '" tabindex="0" role="button"><div class="row1"><span class="yr">' + (e.y > 2026 ? '2027' : e.y) + '</span><span>' + esc(EMP[e.emp].n) + ' · ' + esc(TIP[e.tipo].n) + '</span></div>' +
        '<h4>' + esc(e.t) + '</h4><p>' + esc(e.sub) + '</p>' +
        '<div class="row2">' + resBadge(e.res) + (price ? '<span class="tag">' + ico('dollar', 's16') + esc(trim(price, 46)) + '</span>' : '') + '</div></div></div>';
    });
    h += '</div>';
    $('#tl').innerHTML = h;
    $('#tl').querySelectorAll('[data-ev]').forEach(function (x) {
      x.addEventListener('click', function () { openEvent(x.getAttribute('data-ev'), list.map(function (e) { return e.id; })); });
      x.addEventListener('keydown', function (k) { if (k.key === 'Enter') openEvent(x.getAttribute('data-ev'), list.map(function (e) { return e.id; })); });
    });
  }
  function trim(s, n) { s = String(s); return s.length > n ? s.slice(0, n - 1) + '…' : s; }
  function drawGama() {
    var y0 = 1950, y1 = 2028;
    var rows = window.GAMA.filter(function (g) { return state.emp === 'todas' || g[1] === state.emp; });
    var h = '<p class="muted small" style="margin-top:0">Cuándo entró cada familia de productos y de dónde vino. Una marca vertical al final indica que se vendió.</p><div class="gama">';
    rows.forEach(function (g) {
      var a = g[2][0], b = g[2][1] || y1;
      var left = (a - y0) / (y1 - y0) * 100, width = Math.max(1.5, (b - a) / (y1 - y0) * 100);
      h += '<div class="gr"><div class="gl"><span>' + esc(g[0]) + '</span><span>' + esc(g[3]) + ' · ' + a + (g[2][1] ? '–' + g[2][1] : '') + '</span></div>' +
        '<div class="gtrack"><div class="gbar' + (g[2][1] ? ' sold' : '') + '" style="left:' + left + '%;width:' + width + '%;background:' + empColor(g[1]) + '"></div></div></div>';
    });
    h += '<div class="gaxis"><span>1950</span><span>1970</span><span>1990</span><span>2010</span><span>2028</span></div></div>';
    h += '<div class="legend" style="margin-top:12px"><span><span class="sw" style="background:' + empColor('tenaris') + '"></span>Tenaris</span><span><span class="sw" style="background:' + empColor('ternium') + '"></span>Ternium</span></div>';
    $('#gama').innerHTML = h;
  }

  /* ------------------------------ DETALLE ------------------------------ */
  var seq = null;
  function openEvent(id, list) {
    var e = byId[id]; if (!e) return;
    seq = list || E.map(function (x) { return x.id; });
    state.current = id;
    var i = seq.indexOf(id);
    var h = '';
    h += '<div class="colorbar" style="background:' + empColor(e.emp) + '"></div><div class="grab"></div>';
    h += '<div class="sh"><div class="meta"><div class="row1" style="display:flex;gap:6px;flex-wrap:wrap;align-items:center">' + empTag(e.emp) + tipoTag(e.tipo) + resBadge(e.res) + '</div>' +
      '<h3>' + esc(e.t) + '</h3><p>' + esc(e.f) + ' · ' + esc(e.sub) + '</p></div>' +
      '<button class="iconbtn" id="sh-close" aria-label="Cerrar">' + ico('close') + '</button></div>';
    h += '<div class="sb">';
    if (e.kpis && e.kpis.length) h += '<div class="sect" style="margin-top:0"><h5>' + ico('dollar', 's16') + 'Los números</h5><div class="kpis">' + e.kpis.map(function (k) { return '<div class="kpi"><span>' + esc(k[0]) + '</span><b>' + esc(k[1]) + '</b></div>'; }).join('') + '</div></div>';
    if (e.porque) h += '<div class="sect"><h5>' + ico('target', 's16') + 'Por qué lo hicieron</h5><ul class="why">' + e.porque.map(function (p) {
      return '<li><span class="wt ' + p[0] + '">' + (p[0] === 'c' ? ico('verified', 's16') + 'Confirmado' : ico('bulb', 's16') + 'Inferido') + '</span><span>' + esc(p[1]) + '</span></li>';
    }).join('') + '</ul></div>';
    if (e.datos) h += '<div class="sect"><h5>' + ico('database', 's16') + 'Datos que (probablemente) miraron</h5><ul class="ticks">' + e.datos.map(function (d) { return '<li>' + ico('chart', 's16') + '<span>' + esc(d) + '</span></li>'; }).join('') + '</ul></div>';
    if (e.antes) h += '<div class="sect"><h5>' + ico('layers', 's16') + 'Gama antes y después</h5><div class="ab"><div><span>Antes</span>' + esc(e.antes) + '</div><div class="arr">' + ico('arrowr') + '</div><div><span>Después</span>' + esc(e.despues) + '</div></div></div>';
    if (e.res2) h += '<div class="sect"><h5>' + ico('scale', 's16') + 'Resultado</h5><p style="margin:0;color:#d4d4d4">' + esc(e.res2) + '</p></div>';
    if (e.leccion) h += '<div class="sect"><div class="lesson">' + ico('target') + '<div><b>Lección para Prolamsa.</b> ' + esc(e.leccion) + '</div></div></div>';
    if (e.src && e.src.length) h += '<div class="sect"><h5>' + ico('book', 's16') + 'Fuentes</h5><ul class="srcs">' + e.src.map(function (s) { return '<li><a href="' + esc(s[1]) + '" target="_blank" rel="noopener">' + ico('ext', 's16') + esc(s[0]) + '</a></li>'; }).join('') + '</ul></div>';
    else h += '<div class="sect"><div class="notice">' + ico('alert', 's16') + '<span>Ficha sin fuente primaria en esta versión: tómala como contexto general.</span></div></div>';
    h += '<div class="shnav"><button id="sh-prev"' + (i <= 0 ? ' disabled style="opacity:.4"' : '') + '>' + ico('left', 's16') + 'Anterior</button><button id="sh-next"' + (i >= seq.length - 1 ? ' disabled style="opacity:.4"' : '') + '>Siguiente' + ico('right', 's16') + '</button></div>';
    h += '</div>';
    var sh = $('#sheet');
    sh.innerHTML = h;
    sh.classList.add('on'); $('#scrim').classList.add('on');
    sh.setAttribute('aria-hidden', 'false');
    $('#sh-close').addEventListener('click', closeSheet);
    if (i > 0) $('#sh-prev').addEventListener('click', function () { openEvent(seq[i - 1], seq); });
    if (i < seq.length - 1) $('#sh-next').addEventListener('click', function () { openEvent(seq[i + 1], seq); });
    var sb = sh.querySelector('.sb'); if (sb) sb.scrollTop = 0;
    swipe(sh);
  }
  function closeSheet() { $('#sheet').classList.remove('on'); $('#scrim').classList.remove('on'); $('#sheet').setAttribute('aria-hidden', 'true'); state.current = null; }
  function swipe(sh) {
    var g = sh.querySelector('.grab'), head = sh.querySelector('.sh'), y0 = null;
    [g, head].forEach(function (t) {
      if (!t) return;
      t.addEventListener('touchstart', function (e) { y0 = e.touches[0].clientY; }, { passive: true });
      t.addEventListener('touchend', function (e) { if (y0 !== null && e.changedTouches[0].clientY - y0 > 70) closeSheet(); y0 = null; }, { passive: true });
    });
  }

  /* ------------------------------ FUENTES ------------------------------ */
  function openSources() {
    var h = '<div class="colorbar" style="background:linear-gradient(90deg,var(--ember-1),var(--ember-2))"></div><div class="grab"></div>' +
      '<div class="sh"><div class="meta"><h3>Fuentes y notas</h3><p>Cómo leer esta app</p></div><button class="iconbtn" id="sh-close" aria-label="Cerrar">' + ico('close') + '</button></div><div class="sb">';
    h += '<div class="sect" style="margin-top:0"><h5>' + ico('alert', 's16') + 'Notas de método</h5><ul class="ticks">' +
      '<li>' + ico('verified', 's16') + '<span><b>Confirmado</b>: lo dijo la empresa, un documento ante la SEC o la prensa.</span></li>' +
      '<li>' + ico('bulb', 's16') + '<span><b>Inferido</b>: interpretación propia de por qué lo hicieron y qué datos miraron. Techint no publica sus modelos internos.</span></li>' +
      '<li>' + ico('alert', 's16') + '<span><b>aprox.</b>: cifra no verificada contra un documento primario en esta versión.</span></li>' +
      '<li>' + ico('dollar', 's16') + '<span>Montos en dólares nominales del año de la operación. Conversiones de euros con el tipo de cambio de la fuente o supuesto indicado.</span></li>' +
      '</ul></div>';
    h += '<div class="sect"><h5>' + ico('database', 's16') + 'Datos de las gráficas</h5><ul class="srcs">' +
      src('FRED — WTI (WTISPLC)', 'https://fred.stlouisfed.org/series/WTISPLC') +
      src('FRED — PPI acero (WPU101)', 'https://fred.stlouisfed.org/series/WPU101') +
      src('SEC XBRL — Tenaris ventas', 'https://data.sec.gov/api/xbrl/companyconcept/CIK0001190723/ifrs-full/Revenue.json') +
      src('SEC XBRL — Tenaris utilidad', 'https://data.sec.gov/api/xbrl/companyconcept/CIK0001190723/ifrs-full/ProfitLoss.json') +
      src('SEC XBRL — Ternium ventas', 'https://data.sec.gov/api/xbrl/companyconcept/CIK0001342874/ifrs-full/Revenue.json') +
      src('SEC XBRL — Ternium utilidad', 'https://data.sec.gov/api/xbrl/companyconcept/CIK0001342874/ifrs-full/ProfitLoss.json') +
      src('WSJ (dic 2026) — la apuesta de ~US$10,000M de Tenaris en EE.UU.', 'https://www.wsj.com/business/energy-oil/a-10-billion-bet-on-the-shale-booms-plumbing-is-paying-off-big-time-4e31f531') +
      '</ul></div>';
    h += '<div class="sect"><h5>' + ico('list', 's16') + 'Por movimiento</h5>';
    E.forEach(function (e) {
      if (!e.src || !e.src.length) return;
      h += '<div style="margin:12px 0 6px;font-weight:600;font-size:13.5px;display:flex;gap:6px;align-items:center"><span class="sw" style="background:' + empColor(e.emp) + '"></span>' + esc(e.y > 2026 ? 2027 : e.y) + ' · ' + esc(e.t) + '</div><ul class="srcs">' + e.src.map(function (s) { return src(s[0], s[1]); }).join('') + '</ul>';
    });
    h += '</div><div class="sect"><h5>' + ico('target', 's16') + 'Prolamsa</h5><ul class="srcs">' + window.PROLAMSA.perfilSrc.map(function (s) { return src(s[0], s[1]); }).join('') + '</ul></div>';
    h += '</div>';
    var sh = $('#sheet'); sh.innerHTML = h; sh.classList.add('on'); $('#scrim').classList.add('on'); sh.setAttribute('aria-hidden', 'false');
    $('#sh-close').addEventListener('click', closeSheet);
    swipe(sh);
    function src(n, u) { return '<li><a href="' + esc(u) + '" target="_blank" rel="noopener">' + ico('ext', 's16') + esc(n) + '</a></li>'; }
  }

  /* ------------------------------ MAPA ------------------------------ */
  var REG = {
    americas: { n: 'Américas', lon: [-128, -32], lat: [58, -42] },
    norte: { n: 'EE.UU. y México', lon: [-125, -76], lat: [52, 15] },
    europa: { n: 'Europa y Medio Oriente', lon: [-12, 62], lat: [62, 18] },
    mundo: { n: 'Mundo', lon: [-170, 180], lat: [75, -60] }
  };
  function renderMapa() {
    var h = '<div class="kicker">Huella industrial</div><h2 class="sec">Mapa de movimientos</h2><p class="lead">Cada punto es una compra, planta, venta o cierre. Toca un punto para ver qué pasó ahí.</p>';
    h += '<div class="mapbtns" id="m-reg">' + Object.keys(REG).map(function (k) { return '<button class="chip' + (state.region === k ? ' on' : '') + '" data-r="' + k + '">' + REG[k].n + '</button>'; }).join('') + '</div>';
    h += '<div class="filters" id="m-emp">' + mchip('todas', 'Todas', null) + mchip('tenaris', 'Tenaris', empColor('tenaris')) + mchip('ternium', 'Ternium', empColor('ternium')) + mchip('techint', 'Techint / otras', empColor('techint')) + '</div>';
    h += '<div class="mapwrap" id="mapbox"></div><div class="legend" style="margin-top:10px"><span><span class="sw" style="background:' + empColor('tenaris') + ';border-radius:50%"></span>Tenaris</span><span><span class="sw" style="background:' + empColor('ternium') + ';border-radius:50%"></span>Ternium</span><span><span class="sw" style="background:' + empColor('techint') + ';border-radius:50%"></span>Techint / otras</span><span>' + ico('list', 's16') + 'El número indica varios movimientos en el mismo lugar</span></div>';
    h += '<h3 class="sub">' + ico('globe') + 'Movimientos por país</h3><div class="card" id="m-paises"></div>';
    $('#v-mapa').innerHTML = h;
    $('#m-reg').querySelectorAll('[data-r]').forEach(function (b) { b.addEventListener('click', function () { state.region = b.getAttribute('data-r'); $('#m-reg').querySelectorAll('.chip').forEach(function (c) { c.classList.toggle('on', c === b); }); drawMap(); }); });
    $('#m-emp').querySelectorAll('.chip').forEach(function (c) { c.addEventListener('click', function () { state.mapEmp = c.getAttribute('data-v'); $('#m-emp').querySelectorAll('.chip').forEach(function (x) { x.classList.toggle('on', x === c); }); drawMap(); }); });
    paises();
    function mchip(v, n, c) { return '<button class="chip' + (state.mapEmp === v ? ' on' : '') + '" data-v="' + v + '">' + (c ? '<span class="dot" style="background:' + c + '"></span>' : '') + n + '</button>'; }
  }
  function paises() {
    var map = { 'Argentina': [-56, -22], 'México': [-118, -86], 'EE.UU. y Canadá': [-125, -60], 'Brasil': [-74, -34], 'Venezuela': [-74, -59], 'Colombia': [-80, -66] };
    var cnt = {};
    E.forEach(function (e) {
      if (!e.geo) return;
      var g = e.geo[0], lat = g[0], lon = g[1], c = 'Otros';
      if (lon > -75 && lon < -53 && lat < -20) c = 'Argentina';
      if (lon > -75 && lon < -34 && lat < 0 && lat > -34 && !(lon < -53 && lat < -30)) c = 'Brasil';
      if (lat > 14 && lat < 33 && lon > -118 && lon < -86) c = 'México';
      if (lat >= 25 && lon < -60 && lon > -130 && !(lat < 33 && lon > -118 && lon < -97 && lat < 26)) c = (lat > 33 || lon > -97) ? 'EE.UU. y Canadá' : c;
      if (lat > 28 && lat < 31 && lon > -97 && lon < -94) c = 'EE.UU. y Canadá';
      if (lat > 0 && lat < 12 && lon > -74 && lon < -59) c = 'Venezuela';
      if (lat > 8 && lat < 12 && lon < -74 && lon > -80) c = 'Colombia';
      if (lon > -12 && lon < 30 && lat > 35) c = 'Europa';
      if (lon > 30 && lon < 60 && lat > 12 && lat < 35) c = 'Medio Oriente';
      if (lon > 100) c = 'Japón';
      cnt[c] = (cnt[c] || 0) + 1;
    });
    var rows = Object.keys(cnt).sort(function (a, b) { return cnt[b] - cnt[a]; });
    var max = cnt[rows[0]];
    var h = '<table class="t"><thead><tr><th>Región</th><th class="n">Movimientos</th></tr></thead><tbody>' +
      rows.map(function (r) { return '<tr><td>' + esc(r) + '<div class="gtrack" style="height:8px;background:none"><div class="gbar" style="top:0;left:0;width:' + (cnt[r] / max * 100) + '%;background:#8a8a8a"></div></div></td><td class="n">' + cnt[r] + '</td></tr>'; }).join('') + '</tbody></table>';
    $('#m-paises').innerHTML = h;
  }
  function drawMap() {
    var box = $('#mapbox'); if (!box || !window.WORLD) return;
    var W = window.WORLD, R = REG[state.region];
    var P = function (lat, lon) { return [(lon - W.lon0) / W.span[0] * W.w, (W.lat1 - lat) / W.span[1] * W.h]; };
    var a = P(R.lat[0], R.lon[0]), b = P(R.lat[1], R.lon[1]);
    var vx = a[0], vy = a[1], vw = b[0] - a[0], vh = b[1] - a[1];
    var cw = box.clientWidth || 340;
    var u = vw / cw; /* unidades por pixel */
    var s = '<svg class="map" viewBox="' + vx.toFixed(1) + ' ' + vy.toFixed(1) + ' ' + vw.toFixed(1) + ' ' + vh.toFixed(1) + '" role="img" aria-label="Mapa de movimientos">';
    s += '<rect x="' + vx + '" y="' + vy + '" width="' + vw + '" height="' + vh + '" fill="#161a1e"/>';
    for (var lo = -150; lo <= 180; lo += 30) { var x = P(0, lo)[0]; s += '<line class="grat" x1="' + x + '" x2="' + x + '" y1="0" y2="' + W.h + '" stroke-width="' + (0.6 * u) + '"/>'; }
    for (var la = -45; la <= 75; la += 15) { var y = P(la, 0)[1]; s += '<line class="grat" x1="0" x2="' + W.w + '" y1="' + y + '" y2="' + y + '" stroke-width="' + (0.6 * u) + '"/>'; }
    s += '<g class="land" style="stroke-width:' + (0.7 * u) + '">' + W.p.map(function (c) { return '<path d="' + c[1] + '"/>'; }).join('') + '</g>';
    /* agrupar puntos cercanos */
    var groups = [];
    E.forEach(function (e) {
      if (!e.geo || (state.mapEmp !== 'todas' && e.emp !== state.mapEmp)) return;
      e.geo.forEach(function (g) {
        var p = P(g[0], g[1]);
        var hit = groups.find(function (gr) { return Math.hypot((gr.x - p[0]) / u, (gr.y - p[1]) / u) < 16; });
        if (hit) { if (hit.ids.indexOf(e.id) < 0) hit.ids.push(e.id); if (hit.labels.indexOf(g[2]) < 0) hit.labels.push(g[2]); }
        else groups.push({ x: p[0], y: p[1], ids: [e.id], labels: [g[2]] });
      });
    });
    groups.forEach(function (g, i) {
      var emps = g.ids.map(function (id) { return byId[id].emp; });
      var col = empColor(emps[0]);
      var r = (g.ids.length > 1 ? 9 : 6) * u;
      s += '<g class="mk" data-g="' + i + '" tabindex="0"><circle cx="' + g.x + '" cy="' + g.y + '" r="' + (16 * u) + '" fill="transparent"/>' +
        '<circle cx="' + g.x + '" cy="' + g.y + '" r="' + r + '" fill="' + col + '" stroke="#191919" stroke-width="' + (2 * u) + '"/>' +
        (g.ids.length > 1 ? '<text x="' + g.x + '" y="' + (g.y + 3.6 * u) + '" text-anchor="middle" font-size="' + (10 * u) + '" font-weight="700" fill="#ffffff" style="pointer-events:none;font-family:system-ui">' + g.ids.length + '</text>' : '') + '</g>';
    });
    s += '</svg>';
    box.innerHTML = s;
    box.querySelectorAll('.mk').forEach(function (m) {
      var open = function (ev) {
        ev && ev.stopPropagation && ev.stopPropagation();
        var g = groups[+m.getAttribute('data-g')];
        var old = box.querySelector('.pop'); if (old) old.remove();
        var pop = document.createElement('div'); pop.className = 'pop';
        var h5 = document.createElement('h5'); h5.textContent = g.labels.join(' · '); pop.appendChild(h5);
        g.ids.slice().sort(function (x, y) { return byId[x].y - byId[y].y; }).forEach(function (id) {
          var e = byId[id];
          var bt = document.createElement('button');
          bt.innerHTML = '<span class="sw" style="background:' + empColor(e.emp) + '"></span><b>' + (e.y > 2026 ? 2027 : e.y) + '</b>';
          var t = document.createElement('span'); t.textContent = e.t; bt.appendChild(t);
          bt.addEventListener('click', function () { openEvent(id, g.ids); });
          pop.appendChild(bt);
        });
        box.appendChild(pop);
        var px = (g.x - vx) / vw * box.clientWidth, py = (g.y - vy) / vh * box.clientHeight;
        var pw = pop.offsetWidth, ph = pop.offsetHeight;
        pop.style.left = Math.max(6, Math.min(box.clientWidth - pw - 6, px - pw / 2)) + 'px';
        pop.style.top = (py - ph - 14 > 6 ? py - ph - 14 : Math.min(box.clientHeight - ph - 6, py + 14)) + 'px';
      };
      m.addEventListener('click', open);
      m.addEventListener('keydown', function (k) { if (k.key === 'Enter') open(); });
    });
    box.onclick = function (e) { if (!e.target.closest('.mk') && !e.target.closest('.pop')) { var p = box.querySelector('.pop'); if (p) p.remove(); } };
  }

  /* ------------------------------ NÚMEROS ------------------------------ */
  function renderNumeros() {
    var h = '<div class="kicker">Los números detrás</div><h2 class="sec">¿Compraron bien?</h2><p class="lead">Cuatro vistas: cuándo compraron respecto al ciclo, cuánto pagaron por tonelada, cuánto perdieron o recuperaron y cómo les ha ido.</p>';
    h += '<h3 class="sub">' + ico('clock') + 'Las compras sobre el ciclo</h3><div class="card"><div class="chart" id="ch-ciclo"></div>' +
      '<div class="legend" style="margin-top:8px">' + window.MARCAS_CICLO.map(function (m) { return '<span><span class="sw" style="background:' + empColor(m.emp) + ';border-radius:50%"></span>' + m.y + ' ' + esc(m.t) + '</span>'; }).join('') + '</div>' +
      '<div class="legend" style="margin-top:6px"><span><span class="sw" style="background:' + empColor('tenaris') + ';border-radius:50%"></span>Compra de Tenaris</span><span><span class="sw" style="background:' + empColor('ternium') + ';border-radius:50%"></span>Compra de Ternium</span></div>' +
      '<div class="takeaway">' + ico('bulb') + '<span>No siempre compran en el valle. Maverick, Hydril e IMSA se hicieron con el petróleo cerca de máximos y Maverick dejó deterioros. Las mejores compras (CSA en 2017, Somisa en 1992) llegaron con precios bajos y vendedores con prisa.</span></div>' +
      tabla(['Año', 'WTI US$/bbl', 'PPI acero'], window.SERIES.anios.map(function (y, i) { return [y, window.SERIES.wti[i].toFixed(1), window.SERIES.ppiAcero[i].toFixed(1)]; })) + '</div>';
    h += '<h3 class="sub">' + ico('scale') + 'Comprar vs construir: US$ por tonelada</h3><div class="card"><div class="chart" id="ch-ton"></div>' +
      '<div class="takeaway">' + ico('bulb') + '<span>Una tonelada de planchón comprada en CSA costó ~US$360; la de la nueva acería DRI-EAF de Pesquería cuesta ~US$1,300. Construyen solo cuando no hay qué comprar o cuando la regla del cliente (origen, emisiones) lo exige.</span></div>' +
      tabla(['Activo', 'US$/t', 'Cálculo'], window.POR_TONELADA.map(function (r) { return [r.t, nf.format(r.v), r.nota]; })) + '</div>';
    h += '<h3 class="sub">' + ico('dollar') + 'Dinero perdido vs recuperado</h3><div class="card"><div class="chart" id="ch-bal"></div>' +
      '<div class="takeaway">' + ico('bulb') + '<span>Las pérdidas grandes vienen de control compartido (Usiminas) y de comprar en el pico (Maverick, IPSCO). Lo recuperado viene de vender rápido lo no núcleo y de negociar o litigar las expropiaciones.</span></div>' +
      tabla(['Concepto', 'US$M'], window.BALANCE.map(function (r) { return [r.t, nf.format(r.v)]; })) + '</div>';
    h += '<h3 class="sub">' + ico('chart') + 'Ventas y utilidad neta 2015–2025</h3><div class="twocol">' +
      '<div class="card"><div style="font-weight:600;margin-bottom:4px">Tenaris <span class="muted small">US$ miles de millones</span></div><div class="chart" id="ch-ts"></div>' + finLegend('tenaris') + '</div>' +
      '<div class="card"><div style="font-weight:600;margin-bottom:4px">Ternium <span class="muted small">US$ miles de millones</span></div><div class="chart" id="ch-tx"></div>' + finLegend('ternium') + '</div></div>' +
      '<div class="takeaway">' + ico('bulb') + '<span>Tenaris perdió dinero en 2015 y 2020 (deterioros en EE.UU.) y ganó récord en 2023 con la plataforma local que armó comprando y construyendo. Ternium tuvo su mejor año en 2021; en 2024 pesó la provisión del juicio de Usiminas.</span></div>' +
      '<div class="card" style="margin-top:10px">' + tabla(['Año', 'TS ventas', 'TS utilidad', 'TX ventas', 'TX utilidad'], window.SERIES.fin.anios.map(function (y, i) { var f = window.SERIES.fin; return [y, nf.format(f.tenaris.ventas[i]), nf.format(f.tenaris.utilidad[i]), nf.format(f.ternium.ventas[i]), nf.format(f.ternium.utilidad[i])]; })) + '</div>';
    $('#v-numeros').innerHTML = h;
    function finLegend(emp) { return '<div class="legend" style="margin-top:6px"><span><span class="lk" style="background:' + empColor(emp) + '"></span>Ventas</span><span><span class="sw" style="background:' + empColor(emp) + ';opacity:.55"></span>Utilidad neta</span></div>'; }
  }
  function tabla(head, rows) {
    return '<details class="tablev"><summary>Ver tabla</summary><table class="t"><thead><tr>' + head.map(function (x, i) { return '<th' + (i ? ' class="n"' : '') + '>' + esc(x) + '</th>'; }).join('') + '</tr></thead><tbody>' +
      rows.map(function (r) { return '<tr>' + r.map(function (c, i) { return '<td' + (i ? ' class="n"' : '') + '>' + esc(c) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></details>';
  }
  function drawCharts() {
    if (!$('#ch-ciclo')) return;
    Charts.ciclo($('#ch-ciclo'));
    var ton = window.POR_TONELADA.map(function (r) {
      var emp = /CSA|Pesquería/.test(r.t) ? 'ternium' : 'tenaris';
      return { t: r.t, v: r.v, lab: 'US$' + nf.format(r.v) + '/t', c: Charts.color(emp), nota: r.nota };
    });
    Charts.hbars($('#ch-ton'), ton, { max: 3500 });
    var bal = window.BALANCE.map(function (r) { var e = byId[r.id]; return { t: r.t, v: r.v, emp: e.emp, c: Charts.color(e.emp), id: r.id }; });
    Charts.diverging($('#ch-bal'), bal, function (id) { openEvent(id); });
    Charts.finanzas($('#ch-ts'), 'tenaris');
    Charts.finanzas($('#ch-tx'), 'ternium');
  }

  /* ------------------------------ MÉTODO ------------------------------ */
  function renderMetodo() {
    var h = '<div class="kicker">Cómo deciden</div><h2 class="sec">El método Techint</h2><p class="lead">Diez reglas que se repiten en sus movimientos. Cada una trae las pruebas (toca para ver la ficha) y los datos que miran.</p>';
    h += '<div class="pb">' + window.PLAYBOOK.map(function (p, i) {
      return '<div class="card"><details' + (i === 0 ? ' open' : '') + '><summary><span class="num">' + p.n + '</span><span class="pic">' + ico(p.i) + '</span><h4>' + esc(p.t) + '</h4><span class="chev">' + ico('right') + '</span></summary>' +
        '<div class="body"><p>' + esc(p.idea) + '</p><div class="lab">Pruebas</div><div class="linkchips">' + p.pruebas.map(function (id) { var e = byId[id]; return '<button data-ev="' + id + '"><span class="sw" style="background:' + empColor(e.emp) + '"></span>' + esc(e.t.split(' (')[0].split(':')[0]) + '</button>'; }).join('') + '</div>' +
        '<div class="lab">Datos que miran</div><ul class="ticks">' + p.datos.map(function (d) { return '<li>' + ico('chart', 's16') + '<span>' + esc(d) + '</span></li>'; }).join('') + '</ul></div></details></div>';
    }).join('') + '</div>';
    h += '<h3 class="sub">' + ico('database') + 'El tablero que (probablemente) usan</h3><div class="panel">' + window.PANEL_DATOS.map(function (g) {
      return '<div class="card"><h4>' + ico(g.i) + esc(g.g) + '</h4><ul class="ticks">' + g.items.map(function (x) { return '<li>' + ico('check', 's16') + '<span>' + esc(x) + '</span></li>'; }).join('') + '</ul></div>';
    }).join('') + '</div>';
    var C = window.CERRAR;
    h += '<h3 class="sub">' + ico('search') + esc(C.q) + '</h3><div class="card"><p style="margin:0 0 10px">' + esc(C.a) + '</p><ul class="bul">' + C.pts.map(function (p) { return '<li><span class="ic">' + ico(p[0]) + '</span><span>' + esc(p[1]) + '</span></li>'; }).join('') + '</ul><div class="takeaway">' + ico('bulb') + '<span>' + esc(C.conc) + '</span></div>' +
      '<div class="linkchips" style="margin-top:10px">' + ['blytheville', 'conroe', 'benteler'].map(function (id) { return '<button data-ev="' + id + '">' + esc(byId[id].t.split(' (')[0]) + '</button>'; }).join('') + '</div></div>';
    h += '<h3 class="sub">' + ico('chip') + 'Patentes y tecnología</h3><div class="grid">' + window.PATENTES.map(function (p) {
      return '<div class="card"' + (p.id ? ' data-ev="' + p.id + '" style="cursor:pointer"' : '') + '><div style="display:flex;gap:10px;align-items:flex-start"><span class="pic" style="width:34px;height:34px;border-radius:9px;display:grid;place-items:center;background:var(--surface-2);flex:none">' + ico('chip') + '</span><div><b>' + esc(p.t) + '</b><div class="muted small" style="margin-top:2px">' + esc(p.d) + '</div>' +
        (p.u ? '<a class="small" href="' + esc(p.u) + '" target="_blank" rel="noopener" style="display:inline-flex;gap:4px;align-items:center;margin-top:6px">' + ico('ext', 's16') + 'Ver fuente</a>' : '') + '</div></div></div>';
    }).join('') + '</div>';
    $('#v-metodo').innerHTML = h;
    $('#v-metodo').querySelectorAll('[data-ev]').forEach(function (x) { x.addEventListener('click', function (ev) { if (ev.target.closest('a')) return; openEvent(x.getAttribute('data-ev')); }); });
  }

  /* ------------------------------ PROLAMSA ------------------------------ */
  function renderProlamsa() {
    var P = window.PROLAMSA;
    var h = '<div class="kicker">Aplicación</div><h2 class="sec">Cómo lo haría Prolamsa</h2><p class="lead">El método de Techint traducido a la escala de un fabricante regiomontano de tubo con costura y perfiles, con plantas en México y Texas.</p>';
    h += '<h3 class="sub">' + ico('factory') + 'Punto de partida</h3><div class="card"><ul class="bul">' + P.perfil.map(function (p) { return '<li><span class="ic">' + ico(p[0]) + '</span><span>' + esc(p[1]) + '</span></li>'; }).join('') + '</ul></div>';
    h += '<h3 class="sub">' + ico('link') + 'Traductor Techint → Prolamsa</h3><div class="trad">' + P.traductor.map(function (t) { return '<div class="row"><b>' + esc(t[0]) + '</b><span>' + esc(t[1]) + '</span></div>'; }).join('') + '</div>';
    h += '<h3 class="sub">' + ico('database') + 'Tablero mínimo de decisión</h3><div class="card"><table class="t"><thead><tr><th>Indicador</th><th>Fuente</th><th>Cada</th></tr></thead><tbody>' +
      P.tablero.map(function (r) { return '<tr><td>' + esc(r[0]) + '</td><td class="muted">' + esc(r[1]) + '</td><td class="muted">' + esc(r[2]) + '</td></tr>'; }).join('') + '</tbody></table></div>';
    h += '<h3 class="sub">' + ico('calc') + 'Calculadora: ¿comprar o construir?</h3><div class="card"><div class="calc"><div class="ins">' +
      inp('cap', 'Capacidad (t/año)', 100000, 5000) + inp('precio', 'Precio de compra (US$M)', 38, 1) +
      inp('capex', 'Inversión extra al comprar (US$M)', 6, 1) + inp('repo', 'Costo de construir (US$/t)', 900, 25) +
      inp('anos', 'Años para construir', 2, 1) + inp('margen', 'EBITDA por tonelada (US$/t)', 140, 5) +
      inp('util', 'Utilización (%)', 80, 5) + inp('wacc', 'Costo de capital (%)', 11, 0.5) +
      '</div><div><div class="out" id="c-out"></div><div class="chart" id="c-chart" style="margin-top:10px"></div><div class="verdict" id="c-ver"></div>' +
      '<div class="notice">' + ico('alert', 's16') + '<span>Modelo simple a 10 años, sin impuestos, capital de trabajo ni valor terminal. Los valores iniciales son ejemplos: pon tus propios números.</span></div></div></div></div>';
    h += '<h3 class="sub">' + ico('list') + 'Proceso de decisión en 6 pasos</h3><div class="steps">' + P.proceso.map(function (s) { return '<div class="st"><div><b>' + esc(s[0]) + '</b><span class="muted small">' + esc(s[1]) + '</span></div></div>'; }).join('') + '</div>';
    h += '<h3 class="sub">' + ico('bulb') + 'Movimientos posibles (hipótesis)</h3><div class="grid g2">' + P.hipotesis.map(function (x) { return '<div class="card"><span class="pic" style="width:34px;height:34px;border-radius:9px;display:grid;place-items:center;background:var(--surface-2);margin-bottom:8px">' + ico(x.i) + '</span><b>' + esc(x.t) + '</b><div class="muted small" style="margin-top:4px">' + esc(x.d) + '</div></div>'; }).join('') + '</div>' +
      '<div class="notice">' + ico('alert', 's16') + '<span>' + esc(P.aviso) + '</span></div>';
    $('#v-prolamsa').innerHTML = h;
    $('#v-prolamsa').querySelectorAll('input').forEach(function (i) { i.addEventListener('input', calc); });
    function inp(id, l, v, st) { return '<label>' + l + '<input type="number" inputmode="decimal" id="c-' + id + '" value="' + v + '" step="' + st + '"></label>'; }
  }
  function calc() {
    if (!$('#c-cap')) return;
    var g = function (id) { var v = parseFloat($('#c-' + id).value); return isFinite(v) ? v : 0; };
    var cap = g('cap'), precio = g('precio'), capex = g('capex'), repo = g('repo'), anos = Math.max(0, Math.round(g('anos'))), margen = g('margen'), util = g('util') / 100, r = g('wacc') / 100, H = 10;
    var ebitda = cap * util * margen / 1e6;
    var pagadoT = cap ? (precio + capex) * 1e6 / cap : 0;
    var pct = repo ? pagadoT / repo : 0;
    var invB = repo * cap / 1e6;
    var pv = function (from, to) { var s = 0; for (var t = from; t <= to; t++) s += ebitda / Math.pow(1 + r, t); return s; };
    var pvBuy = pv(1, H);
    var npvBuy = -(precio + capex) + pvBuy;
    var invPV = 0; var n = Math.max(1, anos); for (var t = 0; t < n; t++) invPV += invB / n / Math.pow(1 + r, t);
    var npvBuild = -invPV + pv(anos + 1, H);
    var alt = Math.max(npvBuild, 0);
    var pmax = pvBuy - capex - alt;
    var pbBuy = ebitda > 0 ? (precio + capex) / ebitda : Infinity;
    var pbBuild = ebitda > 0 ? anos + invB / ebitda : Infinity;
    var f0 = function (x) { return nf.format(Math.round(x)); };
    var f1 = function (x) { return isFinite(x) ? new Intl.NumberFormat('es-MX', { maximumFractionDigits: 1 }).format(x) : '—'; };
    var m1 = function (x) { return (x < 0 ? '−' : '') + 'US$' + f1(Math.abs(x)) + 'M'; };
    $('#c-out').innerHTML =
      o('US$ pagados por tonelada', 'US$' + f0(pagadoT)) + o('% del costo de construir', f0(pct * 100) + '%') +
      o('EBITDA por año', 'US$' + f1(ebitda) + 'M') + o('Precio máximo razonable', 'US$' + f1(Math.max(0, pmax)) + 'M') +
      o('Recuperación si compras', f1(pbBuy) + ' años') + o('Recuperación si construyes', f1(pbBuild) + ' años');
    Charts.calcBars($('#c-chart'), [
      { t: 'Valor presente neto si compras', v: npvBuy, lab: m1(npvBuy) },
      { t: 'Valor presente neto si construyes', v: npvBuild, lab: m1(npvBuild) }
    ]);
    var ver, ic, col;
    if (npvBuy > alt && npvBuy > 0) { ver = 'Comprar crea más valor' + (pct < 0.5 ? ' y estás en zona Techint: menos del 50% del costo de construir.' : '. Ojo: pagas más del 50% del costo de construir.'); ic = 'check'; col = 'var(--good)'; }
    else if (npvBuild > 0) { ver = 'Construir crea más valor con estos supuestos. Para que comprar convenga, el precio debe bajar a US$' + f1(Math.max(0, pmax)) + 'M o menos.'; ic = 'factory'; col = 'var(--warn)'; }
    else { ver = 'Ninguna opción crea valor con estos supuestos: revisa margen y utilización.'; ic = 'alert'; col = 'var(--crit)'; }
    $('#c-ver').innerHTML = '<span style="color:' + col + ';display:inline-flex">' + ico(ic, 's24') + '</span><span>' + esc(ver) + '</span>';
    function o(l, v) { return '<div class="o"><span>' + l + '</span><b>' + v + '</b></div>'; }
  }

  /* ------------------------------ arranque ------------------------------ */
  function init() {
    buildNav();
    renderInicio(); renderHistoria(); renderMapa(); renderNumeros(); renderMetodo(); renderProlamsa();
    $('#scrim').addEventListener('click', closeSheet);
    $('#btn-src').addEventListener('click', openSources);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeSheet(); });
    var h = (location.hash || '').replace(/^#\/?/, '');
    var ok = NAV.some(function (n) { return n[0] === h; });
    go(ok ? h : 'inicio', !ok);
    window.addEventListener('hashchange', function () {
      var v = (location.hash || '').replace(/^#\/?/, '');
      if (v !== state.view && NAV.some(function (n) { return n[0] === v; })) { closeSheet(); go(v, true); }
    });
    var t; window.addEventListener('resize', function () { clearTimeout(t); t = setTimeout(function () { if (state.view === 'numeros') drawCharts(); if (state.view === 'mapa') drawMap(); if (state.view === 'prolamsa') calc(); }, 150); });
    var deferred = null;
    window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); deferred = e; $('#btn-inst').style.display = 'grid'; });
    $('#btn-inst').addEventListener('click', function () { if (deferred) { deferred.prompt(); deferred = null; $('#btn-inst').style.display = 'none'; } });
    try { if ('serviceWorker' in navigator && location.protocol.indexOf('http') === 0) navigator.serviceWorker.register('sw.js').catch(function () {}); } catch (e) {}
  }
  window.App = { open: openEvent, go: go };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
