/* Estrategia · Grupo Techint — base de datos de movimientos estratégicos
   Convenciones:
   - emp: tenaris | ternium | techint
   - tipo: compra | planta | venta | cierre | expro | tecno | fallida | energia | corp | servicio
   - res: gano | mixto | perdio | curso | fallida | base
   - porque: [c|i, texto]  c = confirmado por la empresa o la prensa · i = inferido (interpretación)
   - Cifras con "aprox." no se verificaron contra un documento primario en esta versión.
*/
window.EMPRESAS = {
  tenaris: { n: 'Tenaris', d: 'Tubos sin y con costura, conexiones premium y servicios para energía', c: 'var(--s1)' },
  ternium: { n: 'Ternium', d: 'Acero plano y largo; minería, planchón y energía en México, Argentina y Brasil', c: 'var(--s2)' },
  techint: { n: 'Techint / otras', d: 'Holding San Faustino, Tecpetrol, Tenova (HYL), Techint E&C', c: 'var(--s3)' }
};

window.TIPOS = {
  compra:   { n: 'Adquisición', i: 'cart' },
  planta:   { n: 'Planta propia', i: 'factory' },
  venta:    { n: 'Venta', i: 'out' },
  cierre:   { n: 'Cierre o pausa', i: 'pause' },
  expro:    { n: 'Expropiación', i: 'flag' },
  tecno:    { n: 'Tecnología', i: 'chip' },
  fallida:  { n: 'Compra fallida', i: 'xcirc' },
  energia:  { n: 'Energía', i: 'bolt' },
  corp:     { n: 'Corporativo', i: 'layers' },
  servicio: { n: 'Servicio', i: 'truck' }
};

window.RESULTADOS = {
  gano:    { n: 'Ganó', i: 'check', c: 'var(--good)' },
  mixto:   { n: 'Mixto', i: 'half', c: 'var(--warn)' },
  perdio:  { n: 'Perdió', i: 'down', c: 'var(--crit)' },
  curso:   { n: 'En curso', i: 'clock', c: 'var(--neutral)' },
  fallida: { n: 'No se cerró', i: 'xcirc', c: '#6a6a6a' },
  base:    { n: 'Base del grupo', i: 'anchor', c: 'var(--good)' }
};

window.EVENTOS = [
  /* ------------------------------ ORÍGENES ------------------------------ */
  {
    id: 'techint', y: 1945, f: '1945 (Milán) · 1946 (Buenos Aires)', emp: 'techint', tipo: 'corp', res: 'base',
    t: 'Agostino Rocca funda Techint',
    sub: 'Ingeniería y construcción: el origen de todo el grupo',
    geo: [[45.46, 9.19, 'Milán'], [-34.60, -58.38, 'Buenos Aires']],
    kpis: [['Fundador', 'Agostino Rocca (ex director de Dalmine)'], ['Giro inicial', 'Ingeniería y construcción industrial'], ['Control hoy', 'Familia Rocca vía San Faustino']],
    porque: [
      ['c', 'Rocca había dirigido Dalmine en Italia; Techint construyó las plantas de Siderca y Tamsa.'],
      ['i', 'Ventaja de origen: saber construir plantas. Por eso el grupo puede comparar siempre "comprar contra construir" con números propios de costo de reposición.']
    ],
    datos: ['Costo de construir una planta (lo conocen de primera mano por Techint E&C)', 'Demanda local protegida por sustitución de importaciones (Argentina y México, años 50)'],
    leccion: 'Saber cuánto cuesta construir algo es la referencia para saber si una compra es barata. Prolamsa puede cotizar cada año el costo de un molino ERW nuevo y usarlo como ancla de valuación.',
    src: [['FundingUniverse — Historia de Tenaris', 'https://www.fundinguniverse.com/company-histories/tenaris-sa-history/']]
  },
  {
    id: 'siderca', y: 1954, f: '1948 (fundación) · 1954 (arranque)', emp: 'tenaris', tipo: 'planta', res: 'base',
    t: 'Siderca, Campana (Argentina)',
    sub: 'Primera planta de tubo sin costura del grupo',
    geo: [[-34.16, -58.96, 'Siderca · Campana']],
    kpis: [['Producto', 'Tubo sin costura'], ['Arranque', '1954'], ['Bolsa', 'Buenos Aires desde 1958']],
    porque: [
      ['c', 'Techint construyó y administró la planta de Siderca; arrancó en 1954.'],
      ['i', 'Sustituir importaciones de tubo petrolero para YPF y la industria argentina.']
    ],
    datos: ['Importaciones de tubo de Argentina', 'Demanda petrolera local'],
    antes: 'Sin producción propia de tubo', despues: 'Tubo sin costura en Argentina; luego acería propia y exportación (~80% de la producción en los 90)',
    leccion: 'Una planta ancla en el mercado propio da la escala para exportar después.',
    src: [['FundingUniverse — Historia de Tenaris', 'https://www.fundinguniverse.com/company-histories/tenaris-sa-history/']]
  },
  {
    id: 'tamsa', y: 1954, f: '1952 (fundación) · 1954 (arranque)', emp: 'tenaris', tipo: 'planta', res: 'base',
    t: 'Tamsa, Veracruz (México)',
    sub: 'Tubos de Acero de México: plataforma de exportación al Golfo',
    geo: [[19.15, -96.20, 'Tamsa · Veracruz']],
    kpis: [['Producto', 'Tubo sin costura; acería eléctrica'], ['Bolsa', 'BMV 1953; NYSE (ADR) 1967'], ['Control', 'Siderca toma el control en 1993']],
    porque: [
      ['c', 'Techint construyó la planta de Tamsa y tuvo participación desde el inicio.'],
      ['i', 'Ubicación en puerto del Golfo: cerca de Pemex y con salida a EE.UU.']
    ],
    datos: ['Costo logístico puerto a cliente', 'Demanda de Pemex'],
    leccion: 'Elegir la ubicación por logística de exportación, no solo por mercado local.',
    src: [['FundingUniverse — Historia de Tenaris', 'https://www.fundinguniverse.com/company-histories/tenaris-sa-history/']]
  },
  {
    id: 'propulsora', y: 1962, f: '1962 (aprox.)', emp: 'ternium', tipo: 'planta', res: 'base',
    t: 'Propulsora Siderúrgica, Ensenada (Argentina)',
    sub: 'Laminación en frío; semilla del negocio de acero plano',
    geo: [[-34.86, -57.91, 'Ensenada']],
    kpis: [['Producto', 'Lámina rolada en frío'], ['Destino', 'Se integra a Siderar en 1993']],
    porque: [['i', 'Entrar a acero plano por la etapa de mayor valor (laminación en frío) antes de tener acería propia.']],
    datos: ['Importaciones de lámina', 'Demanda automotriz y de línea blanca'],
    leccion: 'Se puede entrar por la parte de mayor margen de la cadena y luego integrar hacia atrás cuando aparece la oportunidad (Somisa, 30 años después).',
    src: []
  },
  {
    id: 'siat', y: 1986, f: '1986', emp: 'tenaris', tipo: 'compra', res: 'gano',
    t: 'Siat (Argentina)',
    sub: 'Compra de un fabricante de tubo con costura',
    geo: [[-34.67, -58.41, 'Siat · Valentín Alsina']],
    kpis: [['Producto agregado', 'Tubo con costura (gasoductos)'], ['Comprador', 'Siderca']],
    porque: [['c', 'Siderca compra Siat en 1986.'], ['i', 'Completar la gama con tubo soldado para gasoductos, que el sin costura no cubre a buen costo.']],
    datos: ['Proyectos de gasoductos en Argentina', 'Costo por tonelada sin costura vs con costura en diámetros grandes'],
    antes: 'Solo tubo sin costura', despues: 'Sin costura + con costura para conducción',
    leccion: 'Completar la gama para ser proveedor único de un proyecto vale más que cada producto por separado.',
    src: [['FundingUniverse — Historia de Tenaris', 'https://www.fundinguniverse.com/company-histories/tenaris-sa-history/'], ['Grupo Techint — Tenaris', 'https://www.techintgroup.com/en/tenaris']]
  },
  {
    id: 'somisa', y: 1992, f: 'Nov 1992', emp: 'ternium', tipo: 'compra', res: 'gano',
    t: 'Privatización de Somisa → Siderar',
    sub: 'La acería integrada estatal de Argentina',
    geo: [[-33.33, -60.22, 'San Nicolás']],
    kpis: [['Participación', '80% (consorcio liderado por Techint)'], ['Precio', 'No verificado en esta versión'], ['Resultado', 'Siderar (1993) → Ternium Argentina']],
    porque: [
      ['c', 'Un consorcio liderado por Techint adquirió Somisa en noviembre de 1992, en la ola de privatizaciones.'],
      ['i', 'Comprar capacidad integrada a precio de privatización (muy por debajo de su costo de construcción) para alimentar a Propulsora con acero propio.']
    ],
    datos: ['Costo de reposición de una acería integrada', 'Valor del activo vs precio base de la licitación', 'Sinergia con laminación en frío propia'],
    antes: 'Laminación en frío con lámina comprada', despues: 'Acería integrada + laminación (Siderar)',
    leccion: 'Las privatizaciones y los vendedores obligados son la fuente de activos más baratos. Hay que tener la capacidad de evaluar y financiar en semanas.',
    src: [['Giacalone (2003), Iberoamericana', 'https://iberoamericana.se/articles/380/files/submission/proof/380-1-717-1-10-20171026.pdf']]
  },
  {
    id: 'tamsa93', y: 1993, f: '1993', emp: 'tenaris', tipo: 'compra', res: 'gano',
    t: 'Control de Tamsa',
    sub: 'Siderca compra la participación de control',
    geo: [[19.15, -96.20, 'Tamsa · Veracruz']],
    kpis: [['Comprador', 'Siderca'], ['Valor implícito 1996', '>US$600M (al formar DST)'], ['Presidente', 'Paolo Rocca']],
    porque: [['c', 'Siderca adquiere el control de Tamsa en 1993; Paolo Rocca la preside.'], ['i', 'Apertura de México y TLCAN (1994): Tamsa se vuelve base exportadora a EE.UU.']],
    datos: ['Arancel y acceso a EE.UU. bajo TLCAN', 'Costo de producción comparado entre plantas'],
    leccion: 'Antes de comprar a terceros, consolidar el control de lo que ya se conoce.',
    src: [['FundingUniverse — Historia de Tenaris', 'https://www.fundinguniverse.com/company-histories/tenaris-sa-history/']]
  },
  {
    id: 'dalmine', y: 1996, f: '1996', emp: 'tenaris', tipo: 'compra', res: 'gano',
    t: 'Dalmine (Italia) y alianza DST',
    sub: 'Control tras la privatización; nace la alianza Dalmine–Siderca–Tamsa',
    geo: [[45.65, 9.60, 'Dalmine']],
    kpis: [['Valor de DST', '~US$2,000M (Dalmine 400, Siderca 1,000, Tamsa >600)'], ['Precio de compra', 'No verificado'], ['Producto agregado', 'Tubo mecánico, automotriz y de aleación']],
    porque: [
      ['c', 'Siderca obtiene el control de Dalmine tras su privatización en 1996 y forma DST con marca común.'],
      ['i', 'Volver a la planta donde empezó Rocca y tener base en Europa con tecnología y clientes industriales.'],
      ['i', 'Especializar plantas: cada una produce lo que hace mejor, con poca superposición.']
    ],
    datos: ['Mezcla de productos por planta', 'Exportación: Siderca y Tamsa ~80%, Dalmine ~50%', 'Costo de producción comparado'],
    antes: 'Argentina y México', despues: 'Tres plantas especializadas; 12% del mercado mundial de sin costura (1996)',
    leccion: 'Comprar para especializar plantas (cada una en lo suyo) da más que sumar capacidad.',
    src: [['FundingUniverse — Historia de Tenaris', 'https://www.fundinguniverse.com/company-histories/tenaris-sa-history/'], ['Tenaris — Nuestra historia', 'https://www.tenaris.com/en/about-us']]
  },
  {
    id: 'nkk', y: 1997, f: '1997 (licencia) · 2000 (NKKTubes 51%)', emp: 'tenaris', tipo: 'tecno', res: 'gano',
    t: 'Alianza con NKK (Japón) → NKKTubes',
    sub: 'Licencia de tecnología premium y control de la planta Keihin',
    geo: [[35.51, 139.73, 'Keihin · Kawasaki']],
    kpis: [['1997', 'Acuerdo de suministro y licencia'], ['2000', 'NKKTubes, 51% Siderca'], ['Activo', 'Planta Keihin de NKK']],
    porque: [
      ['c', 'El acuerdo de 1997 dio a Siderca acceso a tecnología de tubo premium para aguas profundas.'],
      ['i', 'Comprar tecnología vía alianza es más barato y rápido que desarrollarla.']
    ],
    datos: ['Brecha tecnológica en grados premium', 'Demanda de aguas profundas'],
    leccion: 'Una licencia o alianza tecnológica puede preceder a la compra: primero se aprende, luego se toma control.',
    src: [['FundingUniverse — Historia de Tenaris', 'https://www.fundinguniverse.com/company-histories/tenaris-sa-history/']]
  },
  {
    id: 'sidor', y: 1997, f: 'Dic 1997', emp: 'ternium', tipo: 'compra', res: 'mixto',
    t: 'Sidor (Venezuela)',
    sub: 'Consorcio Amazonia compra 70% de la Siderúrgica del Orinoco',
    geo: [[8.30, -62.72, 'Ciudad Guayana']],
    kpis: [['Precio', '~US$1,200M por 70%'], ['Socios', 'Siderar, Hylsamex, Tamsa, Sivensa, Usiminas'], ['Expropiación', '2008'], ['Compensación', 'US$1,970M (2009)']],
    porque: [
      ['c', 'Privatización: el consorcio Amazonia tomó el control en 1997.'],
      ['i', 'Acceso a mineral de hierro y gas baratos y a una acería con salida al Atlántico.']
    ],
    datos: ['Costo de gas y mineral en Guayana', 'Precio de privatización vs costo de reposición', 'Riesgo político'],
    res2: 'Venezuela nacionalizó Sidor en 2008. Ternium acordó US$1,970M por su 59.7%: US$400M en efectivo y el resto en pagos trimestrales y al vencimiento.',
    leccion: 'Comprar barato no protege del riesgo país. Techint recuperó dinero porque negoció y tenía estructura legal para reclamar.',
    src: [['Bloomberg (2009)', 'https://www.bloomberg.com/news/articles/2009-05-07/venezuela-ternium-agree-on-1-97-billion-for-sidor'], ['LatinFinance (2009)', 'https://latinfinance.com/daily-brief/2009/05/08/venezuela-completes-sidor-nationalization/']]
  },
  {
    id: 'tavsa', y: 1998, f: '1996–1998', emp: 'tenaris', tipo: 'compra', res: 'perdio',
    t: 'Tavsa (Venezuela)',
    sub: 'Planta de tubo sin costura de Sidor',
    geo: [[8.32, -62.70, 'Tavsa · Ciudad Guayana']],
    kpis: [['Origen', 'Tamsa + CVG forman Tavsa (1996)'], ['Expropiación', '2009'], ['Laudo CIADI', 'US$137.0M + US$24.6M de intereses (Tavsa y Comsigua)']],
    porque: [['c', 'Tamsa y la CVG formaron Tavsa para controlar la planta de tubo sin costura de Sidor.'], ['i', 'Presencia local en el mercado petrolero venezolano.']],
    datos: ['Demanda de PDVSA', 'Riesgo político'],
    leccion: 'Invertir a través de sociedades en países con tratado de inversión (Tenaris usó Luxemburgo y Portugal) permite reclamar ante el CIADI si hay expropiación.',
    src: [['Tenaris — Laudo CIADI Tavsa y Comsigua', 'https://ir.tenaris.com/news-releases/news-release-details/icsid-issues-award-favor-tenaris-nationalization-tavsa-and']]
  },
  {
    id: 'confab', y: 1999, f: '1999', emp: 'tenaris', tipo: 'compra', res: 'gano',
    t: 'Confab (Brasil)',
    sub: 'Tubo soldado de gran diámetro y equipo industrial',
    geo: [[-22.92, -45.46, 'Pindamonhangaba']],
    kpis: [['Participación', 'Control en 1999; 99% de votos en 2004'], ['Producto', 'Tubo con costura de gran diámetro'], ['Uso posterior', 'Vehículo de Tenaris en Usiminas']],
    porque: [['c', 'Siderca amplía su relación previa con Confab y toma el control en 1999.'], ['i', 'Entrar a Brasil (Petrobras, gasoductos) con producción local.']],
    datos: ['Proyectos de gasoductos en Brasil', 'Aranceles a la importación de tubo en Brasil'],
    antes: 'Sin presencia productiva en Brasil', despues: 'Tubo de gran diámetro para gasoductos en Brasil',
    leccion: 'Una relación comercial previa (cliente, socio) reduce el riesgo de una compra: ya conocen el activo.',
    src: [['FundingUniverse — Historia de Tenaris', 'https://www.fundinguniverse.com/company-histories/tenaris-sa-history/'], ['SEC — Subsidiarias de Tenaris (2004)', 'https://www.sec.gov/Archives/edgar/data/1190723/000119312505133180/dex81.htm']]
  },
  {
    id: 'algoma', y: 2000, f: '2000 (operación) · 2004 (compra de activos)', emp: 'tenaris', tipo: 'compra', res: 'gano',
    t: 'AlgomaTubes (Canadá)',
    sub: 'Primero la operan, luego compran los activos por US$9.6M',
    geo: [[46.52, -84.33, 'Sault Ste. Marie']],
    kpis: [['2000', 'Siderca opera la planta'], ['2004', 'Compra de activos por US$9.6M'], ['Producto', 'Tubo sin costura para Canadá']],
    porque: [['c', 'Acuerdo con Algoma Steel: Siderca administra la planta y DST vende; en 2004 Tenaris compra los activos por US$9.6M.'], ['i', 'Operar antes de comprar elimina la incertidumbre del activo y fija un precio muy bajo.']],
    datos: ['Rendimiento real de la planta bajo su operación', 'Demanda canadiense de OCTG'],
    leccion: 'Un contrato de operación o maquila es una "opción de compra" barata: se aprende el activo antes de pagar por él.',
    src: [['FundingUniverse — Historia de Tenaris', 'https://www.fundinguniverse.com/company-histories/tenaris-sa-history/']]
  },
  {
    id: 'tenarisbrand', y: 2002, f: 'Abr 2001 (marca) · Dic 2002 (Tenaris S.A.)', emp: 'tenaris', tipo: 'corp', res: 'gano',
    t: 'Nace Tenaris y consolida Siderca, Tamsa y Dalmine',
    sub: 'Holding en Luxemburgo, una sola acción listada en NYSE, Milán, Buenos Aires y México',
    geo: [[49.61, 6.13, 'Luxemburgo']],
    kpis: [['Antes', 'Tenaris tenía 71.3% Siderca, 50.8% Tamsa, 47.2% Dalmine'], ['Fin de 2003', '99.9% Siderca, 99.9% Tamsa, 88.4% Dalmine'], ['Ventas 2003', 'US$3,200M']],
    porque: [
      ['c', 'Canje de acciones de Siderca, Tamsa y Dalmine por acciones de Tenaris (2002–2003).'],
      ['i', 'Una acción líquida y global sirve de moneda para comprar empresas y baja el costo de capital frente al riesgo de un solo país.']
    ],
    datos: ['Descuento de valuación por riesgo país', 'Liquidez bursátil', 'Minoritarios en cada filial'],
    leccion: 'Ordenar la estructura (una sola entidad, 100% de las filiales) antes de crecer simplifica decisiones y financiamiento.',
    src: [['FundingUniverse — Historia de Tenaris', 'https://www.fundinguniverse.com/company-histories/tenaris-sa-history/']]
  },
  {
    id: 'dopeless', y: 2003, f: '2003', emp: 'tenaris', tipo: 'tecno', res: 'gano',
    t: 'TenarisBlue Dopeless',
    sub: 'Conexión premium sin grasa (dope): tecnología propia patentada',
    geo: [[-34.16, -58.96, 'Centro de I+D Campana']],
    kpis: [['Primer uso offshore', 'ConocoPhillips, Ekofisk (Noruega)'], ['Blue®', '>300 operadoras en 80 países'], ['Metros', '25 millones de pies corridos con Dopeless']],
    porque: [['c', 'Lanzada en 2003 para aplicaciones con exigencia ambiental y de seguridad.'], ['i', 'Un producto patentado se vende por desempeño, no por tonelada: precio premium y clientes cautivos.']],
    datos: ['Fallas y tiempo de corrida de tubería en pozo', 'Costo ambiental de la grasa', 'Precio premium vs conexión API'],
    leccion: 'La innovación que le ahorra tiempo al cliente se cobra. Prolamsa puede patentar o registrar soluciones de ensamble, kits y uniones.',
    src: [['Tenaris — Blue®', 'https://www.tenaris.com/en/products-and-services/octg/blue'], ['FundingUniverse — Historia de Tenaris', 'https://www.fundinguniverse.com/company-histories/tenaris-sa-history/']]
  },
  {
    id: 'silcotub', y: 2004, f: '2004', emp: 'tenaris', tipo: 'compra', res: 'gano',
    t: 'Silcotub (Rumania)',
    sub: 'Tubo sin costura de diámetro pequeño y estirado en frío',
    geo: [[47.19, 23.06, 'Zalău']],
    kpis: [['Producto', 'OCTG pequeño, industrial, estirado en frío'], ['Precio', 'No verificado']],
    porque: [['c', 'Tenaris adquiere el control de Silcotub en 2004.'], ['i', 'Base de bajo costo dentro de la Unión Europea (adhesión de Rumania en 2007).']],
    datos: ['Costo laboral y energético', 'Acceso arancelario a la UE'],
    leccion: 'Comprar dentro de un bloque comercial antes de que el país entre al bloque.',
    src: [['Tenaris — Nuestra historia', 'https://www.tenaris.com/en/about-us']]
  },
  {
    id: 'matesi', y: 2004, f: '2004', emp: 'tenaris', tipo: 'compra', res: 'perdio',
    t: 'Matesi (Venezuela, hierro briqueteado)',
    sub: 'Integración hacia atrás: materia prima ferrosa propia',
    geo: [[8.28, -62.78, 'Puerto Ordaz']],
    kpis: [['Precio de la planta', 'US$120M (JV con Sidor)'], ['Participación Tenaris', '50.2%'], ['Laudo CIADI 2016', 'US$87.3M'], ['Sentencia EE.UU. 2020', 'US$256.4M con intereses']],
    porque: [['c', 'La planta de Posven abastecería a Tenaris de hierro de reducción directa barato y de calidad.'], ['i', 'Asegurar insumo metálico para las acerías eléctricas cuando subía el precio de la chatarra.']],
    datos: ['Precio de la chatarra', 'Costo del gas venezolano', 'Calidad del insumo metálico'],
    res2: 'Nacionalizada en 2009. Tenaris ganó el arbitraje; la cobranza a Venezuela es incierta.',
    leccion: 'Asegurar el insumo crítico es correcto; el error fue el país, no la lógica.',
    src: [['FundingUniverse — Historia de Tenaris', 'https://www.fundinguniverse.com/company-histories/tenaris-sa-history/'], ['SEC — Nota 34 Tenaris (2022)', 'https://www.sec.gov/Archives/edgar/data/1190723/000155485523000209/R45.htm'], ['Base de laudos — Tenaris y Talta v. Venezuela', 'https://arbitration.org/award/495']]
  },
  {
    id: 'hylsa', y: 2005, f: 'May 2005', emp: 'ternium', tipo: 'compra', res: 'gano',
    t: 'Hylsamex (México)',
    sub: 'Compra a Grupo Alfa de la siderúrgica regiomontana',
    geo: [[25.74, -100.30, 'Hylsa · San Nicolás de los Garza'], [25.68, -100.25, 'Monterrey']],
    kpis: [['Precio', 'US$2,553M por 100% de las acciones'], ['Por acción', 'US$3.71'], ['Participación final', '99.3% (Techint + Siderar)'], ['Vendedor', 'Alfa, que salía del acero desde 2000']],
    porque: [
      ['c', 'Alfa vendió porque desde 2000 quería reducir su exposición al acero (vendedor con motivación).'],
      ['c', 'Rocca: fortalecer un grupo líder regional en una industria en consolidación.'],
      ['i', 'México: mercado grande, en TLCAN y deficitario en acero plano de calidad.'],
      ['i', 'Venía con tecnología HYL de reducción directa, minas (Las Encinas, 50% Peña Colorada) y galvanizado.']
    ],
    datos: ['Consumo aparente de acero en México', 'Importaciones de lámina', 'Costo de gas para reducción directa', 'Reservas de mineral'],
    antes: 'Argentina (Siderar) y Venezuela (Sidor)', despues: 'México: planos, largos, galvanizado, mineral de hierro, DRI y tecnología HYL',
    res2: 'México se volvió el centro de Ternium; base de Pesquería, Tenigal y la nueva acería DRI-EAF.',
    leccion: 'El mejor momento para comprar es cuando el dueño quiere salir del negocio por estrategia, no por crisis del activo.',
    src: [['MRT/EFE (2005)', 'https://www.mrt.com/news/article/Grupo-argentino-Techint-comprarU-mexicana-Hylsamex-7623500.php'], ['Ternium 20-F 2021', 'https://www.sec.gov/Archives/edgar/data/1342874/000134287422000023/tx-20211231.htm']]
  },
  {
    id: 'ternium', y: 2006, f: '2005–2006 (IPO en NYSE)', emp: 'ternium', tipo: 'corp', res: 'gano',
    t: 'Nace Ternium',
    sub: 'Siderar + Sidor + Hylsamex bajo un solo holding listado',
    geo: [[49.61, 6.13, 'Luxemburgo']],
    kpis: [['Constitución', 'Dic 2003 (Luxemburgo)'], ['Activos', 'Argentina, Venezuela, México']],
    porque: [['i', 'Repetir la fórmula de Tenaris: un holding con acción global para financiar la consolidación regional del acero plano.']],
    datos: ['Costo de capital', 'Consolidación global del acero (Mittal–Arcelor 2006)'],
    leccion: 'Copiar dentro del grupo lo que ya funcionó (la estructura de Tenaris) acelera.',
    src: [['Ternium — Estados financieros', 'https://api.mziq.com/mzfilemanager/v2/d/26222bb0-872f-427a-b21d-8309ac422ffa/63467afd-5731-43c3-bb5b-6709832684c8?origin=1']]
  },
  {
    id: 'maverick', y: 2006, f: 'Jun 2006 (anuncio) · Oct 2006 (cierre)', emp: 'tenaris', tipo: 'compra', res: 'mixto',
    t: 'Maverick Tube (EE.UU.)',
    sub: 'La gran entrada a producir dentro de EE.UU.',
    geo: [[35.93, -89.92, 'Hickman (AR)'], [30.31, -95.46, 'Conroe (TX)'], [51.05, -114.07, 'Prudential · Calgary'], [10.39, -75.51, 'TuboCaribe · Cartagena']],
    usd: 3185,
    kpis: [['Precio', 'US$65 por acción'], ['Valor total', 'US$3,185M con deuda neta'], ['Deterioros', '−US$400M (2015) · −US$225M (2020)'], ['Venta parcial', 'Republic Conduit a Nucor: +US$335M (2016)'], ['Goodwill restante 2019', 'US$229M']],
    porque: [
      ['c', 'Presencia fuerte en EE.UU., más Prudential (Canadá) y TuboCaribe (Colombia).'],
      ['i', 'EE.UU. es el mayor mercado de OCTG y castiga la importación con antidumping: había que producir adentro.'],
      ['i', 'Sumar tubo con costura (ERW), más barato para pozos de shale, a la oferta sin costura.']
    ],
    datos: ['Conteo de equipos de perforación en EE.UU. (récord en 2006)', 'Participación de importaciones y cuotas antidumping', 'Mezcla ERW vs sin costura en pozos de shale', 'EV/EBITDA con petróleo arriba de US$60'],
    antes: 'Sin costura importado a EE.UU.', despues: 'ERW, line pipe, coiled tubing, conduit eléctrico y producción local en EE.UU., Canadá y Colombia',
    res2: 'Compra en el pico del ciclo (WTI promedio US$66 en 2006): dos deterioros grandes después. Pero dio la plataforma local que hoy sostiene el negocio en EE.UU.',
    leccion: 'Una compra estratégica puede ser correcta y aun así haberse pagado caro. Separar "¿debo tenerlo?" de "¿cuánto pago y cuándo?".',
    src: [['Tenaris — Anuncio Maverick (2006)', 'https://ir.tenaris.com/static-files/5607c1f3-ffe2-4c12-b838-dce7127c3d42'], ['Tenaris — Resultados 2015', 'https://ir.tenaris.com/static-files/5ce61d75-100c-40c8-94fe-27ebd1654f03'], ['Tenaris 20-F 2019', 'https://www.sec.gov/Archives/edgar/data/1190723/000117184320003101/f20f_033120p.htm']]
  },
  {
    id: 'hydril', y: 2007, f: 'Feb 2007 (anuncio) · May 2007 (cierre)', emp: 'tenaris', tipo: 'compra', res: 'gano',
    t: 'Hydril (EE.UU.)',
    sub: 'Compra de patentes: conexiones premium Wedge',
    geo: [[29.76, -95.37, 'Houston']],
    usd: 2100,
    kpis: [['Precio', 'US$97 por acción (~US$2,100M)'], ['Prima', '~17% sobre el precio previo'], ['Goodwill a 2019', 'US$920M, sin deterioro'], ['Venta de control de presión', 'A GE en 2008']],
    porque: [
      ['c', 'Hydril aportaba conexiones premium; su división de control de presión no era núcleo.'],
      ['i', 'Las patentes de rosca Wedge eran la forma más rápida de liderar conexiones premium en EE.UU.'],
      ['i', 'Las conexiones premium tienen margen muy superior al tubo: compraron poder de precio, no toneladas.']
    ],
    datos: ['Participación premium vs API en pozos complejos', 'Vida remanente de patentes', 'Margen por pie de conexión', 'Comprador natural para la parte no núcleo (GE)'],
    antes: 'Conexiones premium propias (Blue)', despues: 'TenarisHydril: Blue + Wedge (500, 600) + Dopeless',
    res2: 'A 2019 el goodwill de US$920M seguía sin deterioro: señal contable de que la compra rinde. Vendieron control de presión a GE en menos de un año.',
    leccion: 'Comprar la parte valiosa (tecnología) y vender de inmediato lo que no encaja a quien sí le es núcleo.',
    src: [['WSJ (2007)', 'https://www.wsj.com/articles/SB117131255865006267'], ['Upstream (2008) — GE compra control de presión', 'https://www.upstreamonline.com/weekly/ge-set-tobuy-hydril/1-1-950720'], ['Tenaris 20-F 2019', 'https://www.sec.gov/Archives/edgar/data/1190723/000117184320003101/f20f_033120p.htm']]
  },
  {
    id: 'imsa', y: 2007, f: 'Abr 2007 (acuerdo) · Jul 2007 (cierre)', emp: 'ternium', tipo: 'compra', res: 'gano',
    t: 'Grupo IMSA (México)',
    sub: 'Galvanizado, prepintado y paneles',
    geo: [[25.71, -100.20, 'IMSA · Monterrey']],
    usd: 3200,
    kpis: [['Precio', '~US$1,700M por las acciones'], ['Deuda absorbida', '~US$1,500M'], ['Venta EE.UU.', 'A BlueScope por US$730M'], ['Impuesto único', 'US$296.2M (usable como crédito)']],
    porque: [
      ['c', 'Ternium toma el control de IMSA y absorbe su deuda.'],
      ['i', 'Liderazgo en acero recubierto en México: más valor agregado sobre la lámina de Hylsa.'],
      ['i', 'Los negocios de EE.UU. (Steelscape, sistemas de edificios) no encajaban: se vendieron de inmediato.']
    ],
    datos: ['Margen de galvanizado/prepintado sobre lámina', 'Consumo de construcción y electrodomésticos', 'Valor de los activos no núcleo para un comprador estratégico'],
    antes: 'Lámina rolada y galvanizado Galvak', despues: 'Galvanizado, prepintado y paneles; sin negocios de edificios en EE.UU.',
    res2: 'Recuperó US$730M en meses vendiendo lo no núcleo; el costo neto del negocio mexicano bajó a ~US$2,500M con deuda.',
    leccion: 'Cuando el paquete trae piezas que no sirven, negociar el todo y vender las piezas a quien sí las valora.',
    src: [['Reuters (2007)', 'https://www.reuters.com/article/legal/government/ternium-to-take-control-of-mexicos-imsa-idUSN30190230/'], ['AIST — venta a BlueScope', 'https://www.aist.org/ternium-to-sell-steelscape,-other-u-s-assets-to-bluescope-steel'], ['Ternium 3T 2007', 'https://s2.q4cdn.com/156255844/files/doc_financials/quarterly/Ternium-3Q07-PR.pdf']]
  },
  {
    id: 'imsaus', y: 2008, f: 'Dic 2007 (acuerdo) · 2008 (cierre)', emp: 'ternium', tipo: 'venta', res: 'gano',
    t: 'Venta de IMSA EE.UU. a BlueScope',
    sub: 'Steelscape y otros activos fuera de México',
    geo: [[46.01, -122.84, 'Steelscape · Kalama (WA)']],
    usd: 730,
    kpis: [['Precio', 'US$730M sin caja ni deuda'], ['Plazo', 'Meses después de comprar IMSA']],
    porque: [['c', 'BlueScope compra IMSA Steel Corp a Ternium por ~US$730M.'], ['i', 'Concentrar capital en México, donde Ternium tiene acero propio.']],
    datos: ['Integración con acero propio', 'Precio que pagaría un comprador estratégico'],
    leccion: 'Vender rápido mientras el activo vale más para otro.',
    src: [['AIST', 'https://www.aist.org/ternium-to-sell-steelscape,-other-u-s-assets-to-bluescope-steel'], ['American Machinist', 'https://www.americanmachinist.com/archive/uncategorized/article/21894447/bluescope-steel-completes-730-million-acquisition-of-imsa-steel-corp']]
  },
  {
    id: 'hydrilpc', y: 2008, f: 'Ene–Feb 2008', emp: 'tenaris', tipo: 'venta', res: 'gano',
    t: 'Venta de Hydril Pressure Control a GE',
    sub: 'Lo no núcleo de Hydril sale en menos de un año',
    geo: [[29.80, -95.40, 'Houston']],
    kpis: [['Comprador', 'GE Oil & Gas'], ['Precio', 'No revelado por Tenaris; prensa: ~US$1,100M (aprox.)']],
    porque: [['c', 'GE adquiere el negocio de control de presión de Hydril.'], ['i', 'El precio de la parte vendida reduce el costo efectivo de las patentes de conexiones.']],
    datos: ['Valor estratégico para GE', 'Ajuste al núcleo de Tenaris (tubos)'],
    leccion: 'Calcular el costo neto de una compra restando lo que se vende después.',
    src: [['Upstream (2008)', 'https://www.upstreamonline.com/weekly/ge-set-tobuy-hydril/1-1-950720'], ['Forbes (2008)', 'https://www.forbes.com/2008/01/28/tenaris-general-electric-markets-equity-cx-vr-0128markets14.html']]
  },
  {
    id: 'venezuela', y: 2009, f: '2008 (Sidor) · 2009 (Tavsa, Matesi, Comsigua)', emp: 'techint', tipo: 'expro', res: 'perdio',
    t: 'Venezuela nacionaliza los activos del grupo',
    sub: 'Sidor, Tavsa, Matesi y Comsigua',
    geo: [[8.29, -62.74, 'Ciudad Guayana']],
    kpis: [['Sidor', 'US$1,970M acordados (2009)'], ['Tavsa + Comsigua', 'Laudo US$137.0M + US$24.6M'], ['Matesi', 'Sentencia de EE.UU. US$256.4M con intereses (2020)']],
    porque: [['c', 'Expropiaciones del gobierno venezolano.'], ['i', 'Riesgo país materializado: diversificar entre países es la cobertura.']],
    datos: ['Tratados bilaterales de inversión', 'Concentración de activos por país'],
    leccion: 'Estructurar la propiedad por países con tratados de protección de inversiones y nunca concentrar el grupo en un solo país.',
    src: [['Bloomberg (2009)', 'https://www.bloomberg.com/news/articles/2009-05-07/venezuela-ternium-agree-on-1-97-billion-for-sidor'], ['Tenaris — Laudo CIADI', 'https://ir.tenaris.com/news-releases/news-release-details/icsid-issues-award-favor-tenaris-nationalization-tavsa-and'], ['SEC — Nota 34 Tenaris', 'https://www.sec.gov/Archives/edgar/data/1190723/000155485523000209/R45.htm']]
  },
  {
    id: 'usiminas', y: 2012, f: 'Ene 2012', emp: 'ternium', tipo: 'compra', res: 'perdio',
    t: 'Usiminas (Brasil) — control compartido',
    sub: 'Ternium, Siderar y Confab (Tenaris) entran al grupo de control',
    geo: [[-19.47, -42.54, 'Ipatinga'], [-23.88, -46.42, 'Cubatão']],
    usd: 2800,
    kpis: [['Compra', '139.7M acciones ordinarias = 27.7% del voto'], ['Precio', 'R$36 por acción (~US$2,800M, aprox.)'], ['Deterioros 2014–15', '−US$275.3M, −US$739.8M, −US$191.9M'], ['2023', 'Compra a Nippon a R$10 por acción'], ['Litigio CSN', 'Hasta R$3,100M en riesgo (jun 2026)']],
    porque: [
      ['c', 'El grupo T/T se unió al bloque de control junto con Nippon Steel.'],
      ['i', 'Entrar a Brasil, el mayor mercado de acero de Latinoamérica, sin construir.']
    ],
    datos: ['Consumo de acero en Brasil', 'Precio por acción vs valor de los activos', 'Reglas del acuerdo de accionistas'],
    res2: 'Pésimo resultado financiero: el precio por acción cayó de R$36 a R$10, se reconocieron ~US$1,200M de deterioros y en 2024 un tribunal superior de Brasil ordenó indemnizar a CSN (aún apelable) por no haber extendido la oferta a los minoritarios. El control compartido con Nippon Steel llevó a años de conflicto. En feb 2026 Ternium compró el resto de Nippon (US$315.2M) y pasó de 51.5% a 83.1% del bloque de control.',
    leccion: 'Sin control pleno no hay estrategia. Y una prima de control puede generar demandas de minoritarios: revisar el riesgo legal antes de pagarla.',
    src: [['Ternium 20-F 2016', 'https://www.sec.gov/Archives/edgar/data/1342874/000161577417001967/s105945_20f.htm'], ['Ternium 20-F 2019 (deterioros)', 'https://www.sec.gov/Archives/edgar/data/1342874/000134287420000029/a2019ternium20-f.htm'], ['Nasdaq — Fallo CSN', 'https://www.nasdaq.com/press-release/brazilian-court-orders-ternium-pay-indemnification-connection-its-acquisition'], ['Ternium 6-K jun 2026', 'https://www.sec.gov/Archives/edgar/data/1342874/000134287426000046/a2026junternium6-k.htm']]
  },
  {
    id: 'pesq1', y: 2013, f: '2013 (aprox.)', emp: 'ternium', tipo: 'planta', res: 'gano',
    t: 'Centro industrial Pesquería (N.L.) y Tenigal',
    sub: 'Laminación en frío y galvanizado automotriz con Nippon Steel',
    geo: [[25.78, -100.05, 'Pesquería']],
    kpis: [['Tenigal', 'Ternium 51% · Nippon Steel 49%'], ['Inversión', '~US$1,100M (aprox.)'], ['Cliente', 'Armadoras en México']],
    porque: [['i', 'Sustituir lámina automotriz importada (expuesta y de alta resistencia) con la llegada de armadoras a México.'], ['i', 'Socio japonés aporta tecnología y acceso a armadoras japonesas.']],
    datos: ['Producción automotriz en México', 'Importación de lámina automotriz', 'Homologación de clientes'],
    antes: 'Galvanizado general', despues: 'Galvanizado y laminado en frío para autos',
    leccion: 'Cuando un cliente grande llega (armadoras), construir cerca con un socio que ya lo atiende en su país.',
    src: []
  },
  {
    id: 'baycity', y: 2017, f: '2013 (anuncio) · Dic 2017 (arranque)', emp: 'tenaris', tipo: 'planta', res: 'gano',
    t: 'Bay City, Texas (planta nueva)',
    sub: 'Laminador de tubo sin costura, tratamiento térmico y roscado premium',
    geo: [[28.98, -95.97, 'Bay City (TX)']],
    usd: 1800,
    kpis: [['Plan anunciado', 'US$1,500M'], ['Costo final', 'US$1,800M'], ['Capacidad', '~600 mil t/año (aprox.)'], ['2026', 'Ampliación de US$580M']],
    porque: [['c', 'Plan de inversión para producir sin costura dentro de EE.UU.'], ['i', 'No había un activo de sin costura en venta a precio razonable: construir era la única ruta.']],
    datos: ['Demanda de shale', 'Aranceles a la importación', 'Costo de construir vs comprar'],
    antes: 'Sin costura importado de México, Argentina e Italia', despues: 'Sin costura hecho en EE.UU.',
    leccion: 'Si no hay qué comprar a buen precio, construir lo mejor del mundo y competir por costo.',
    src: [['AIST — plan US$1,500M', 'https://www.aist.org/tenaris-announces-$1-5-billion-investment-plan-for-u-s-operations'], ['Baytown EDF — US$1,800M', 'https://baytownedf.org/news/article/pipe-manufacturing-co-tenaris-restarts-houston-area-plant-after-covid-closure']]
  },
  {
    id: 'conroe', y: 2015, f: '2015 (pausa) · 2018 (reinicio)', emp: 'tenaris', tipo: 'cierre', res: 'mixto',
    t: 'Conroe (ex Maverick): pausa y reconversión',
    sub: 'Se detiene en la crisis y vuelve como acabado de tubo de Bay City',
    geo: [[30.31, -95.46, 'Conroe (TX)']],
    kpis: [['Pausa', '2015, por importaciones y caída del petróleo'], ['Reinicio', '2018, US$7M'], ['Nuevo rol', 'Tratamiento térmico y acabado de tubo de Bay City']],
    porque: [['c', 'Importaciones desleales récord y colapso del mercado en 2015.'], ['i', 'Reasignar plantas viejas a un rol complementario de la planta nueva.']],
    datos: ['Utilización de capacidad', 'Costo de reactivar vs construir'],
    leccion: 'Cerrar temporalmente y reconvertir es más barato que mantener una planta perdiendo dinero.',
    src: [['Tenaris (2018)', 'https://www.tenaris.com/en/news/2018/conroe-mill'], ['ASM International', 'https://www.asminternational.org/tenaris-invests-7-million-to-re-activate-its-steel-line-pipe-and-octg-mill-in-texas/']]
  },
  {
    id: 'techgen', y: 2016, f: '2016', emp: 'techint', tipo: 'energia', res: 'gano',
    t: 'Techgen: planta eléctrica propia en Pesquería',
    sub: 'Ciclo combinado para Ternium y Tenaris',
    geo: [[25.79, -100.07, 'Techgen · Pesquería']],
    usd: 1100,
    kpis: [['Socios', 'Ternium 48% · Tecpetrol 30% · Tenaris 22%'], ['Inversión', 'US$1,100M'], ['Uso', 'Ternium 78% y Tenaris 22% de la capacidad'], ['Gas', '150,000 MMBtu/día con Kinder Morgan, 2016–2036'], ['Tamaño', '~900 MW (aprox.)']],
    porque: [['c', 'Proyecto conjunto que abastece a Ternium y Tenaris.'], ['i', 'Electricidad = uno de los mayores costos de laminación y acería eléctrica: generarla con gas propio fija el costo.']],
    datos: ['Tarifa eléctrica industrial', 'Precio del gas (Henry Hub/Waha)', 'Capacidad de transporte de gas'],
    leccion: 'La energía es una decisión estratégica, no un gasto. Un consumidor grande puede asociarse para generar.',
    src: [['Tenaris 20-F 2019', 'https://www.sec.gov/Archives/edgar/data/1190723/000117184320003101/f20f_033120p.htm'], ['Tenaris — documento SEC', 'https://ir.tenaris.com/static-files/6da49819-1db6-447d-868b-94e116ba6e42']]
  },
  {
    id: 'rigdirect', y: 2016, f: 'Década de 2010 (aprox.)', emp: 'tenaris', tipo: 'servicio', res: 'gano',
    t: 'Rig Direct®: del almacén al pozo',
    sub: 'Tenaris entrega directo al equipo de perforación y administra el inventario',
    geo: [[29.76, -95.37, 'Houston']],
    kpis: [['Modelo', 'Entrega justo a tiempo al pozo'], ['Captura', 'Margen e información del distribuidor']],
    porque: [['i', 'Saltarse intermediarios captura margen y, sobre todo, datos del consumo real del cliente.']],
    datos: ['Inventario en el cliente', 'Programa de perforación por pozo', 'Tiempos de entrega'],
    leccion: 'Servicio + datos del cliente = lealtad y mejor planeación de producción.',
    src: []
  },
  {
    id: 'csa', y: 2017, f: 'Feb 2017 (acuerdo) · Sep 2017 (cierre)', emp: 'ternium', tipo: 'compra', res: 'gano',
    t: 'CSA de thyssenkrupp (Brasil)',
    sub: '5 millones de t de planchón por una fracción de lo que costó',
    geo: [[-22.92, -43.75, 'Santa Cruz · Río de Janeiro']],
    usd: 1790,
    kpis: [['Precio', '€1,260M acciones · €1,500M con deuda (~US$1,790M)'], ['Capacidad', 'Hasta 5 Mt/año de planchón'], ['US$ por t', '~US$360/t de capacidad'], ['Vendedor', 'thyssenkrupp: su aventura en América sumó ~€8,000M y le dejó un castigo de €900M']],
    porque: [
      ['c', 'El planchón de CSA genera oportunidades de integración con México y Argentina (CEO de Ternium).'],
      ['i', 'Asegurar planchón propio para los laminadores de México, en lugar de comprarlo a terceros.'],
      ['i', 'Vendedor forzado: thyssenkrupp quería salir del acero en América.']
    ],
    datos: ['Déficit de planchón de Ternium México', 'Costo de reposición de una acería integrada', 'Precio esperado por analistas (US$3,000M) vs pagado'],
    antes: 'Planchón comprado a terceros', despues: 'Planchón propio desde Brasil para México',
    res2: 'Pagaron por tonelada de capacidad ~4 veces menos que lo que cuesta su nueva acería DRI-EAF en Pesquería.',
    leccion: 'La mejor compra es un activo moderno de un dueño que necesita salir. Calcular el precio por tonelada contra construir.',
    src: [['Reuters (2017)', 'https://www.reuters.com/article/world/europe/thyssenkrupp-ends-costly-americas-venture-with-csa-sale-to-ternium-idUSKBN1610Y1/'], ['MarketWatch (2017)', 'https://www.marketwatch.com/story/thyssenkrupp-sells-brazilian-steel-unit-to-ternium-2017-09-07-84855932'], ['Chambers — financiamiento', 'https://chambers.com/articles/ternium-closes-the-acquisition-of-csa-and-its-related-us15-billion-financing']]
  },
  {
    id: 'sspc', y: 2019, f: '2019 (acuerdo) · 2020 (cierre) · 2023 (GPC)', emp: 'tenaris', tipo: 'compra', res: 'curso',
    t: 'Saudi Steel Pipe (Arabia Saudita)',
    sub: 'Contenido local en el mercado petrolero más grande de Medio Oriente',
    geo: [[26.43, 50.10, 'Dammam']],
    usd: 141,
    kpis: [['Participación', '47.79%'], ['Precio', '~US$141M'], ['2023', 'Consolida Global Pipe Company']],
    porque: [['c', 'Ampliar presencia industrial en Arabia Saudita.'], ['i', 'Los programas de contenido local premian a quien produce dentro del país.']],
    datos: ['Reglas de contenido local de Aramco', 'Demanda de tubo soldado'],
    leccion: 'Cuando el cliente premia lo local, una participación de control en un productor local abre la puerta.',
    src: [['Tenaris — Cierre SSPC', 'https://ir.tenaris.com/node/15806'], ['Tenaris — Nuestra historia', 'https://www.tenaris.com/en/about-us']]
  },
  {
    id: 'ipsco', y: 2020, f: 'Mar 2019 (acuerdo) · 2 Ene 2020 (cierre)', emp: 'tenaris', tipo: 'compra', res: 'mixto',
    t: 'IPSCO Tubulars (EE.UU.), de TMK',
    sub: 'Acería eléctrica y sin costura en Pensilvania, más plantas de soldado',
    geo: [[40.83, -80.32, 'Koppel (PA)'], [40.59, -80.23, 'Ambridge (PA)'], [35.93, -89.90, 'Blytheville (AR)']],
    usd: 1067,
    kpis: [['Precio anunciado', 'US$1,209M'], ['Precio final', '~US$1,067M'], ['Goodwill', 'US$357M, deteriorado 100% en mar 2020'], ['Blytheville', 'Pausada 4 semanas después del cierre']],
    porque: [['c', 'Reforzar la presencia y la producción local en EE.UU. y ampliar la gama.'], ['i', 'Con aranceles de la Sección 232, el acero fundido en EE.UU. (Koppel) vale más.']],
    datos: ['Aranceles 232 y antidumping', 'Rig count 2019', 'Precio pagado por tonelada vs Bay City'],
    antes: 'Bay City + plantas de Maverick', despues: 'Acería propia en EE.UU. (Koppel), más sin costura y soldado',
    res2: 'Cerró justo antes del desplome de 2020: deterioro total del goodwill en tres meses. Aun así, los activos forman parte de la apuesta en EE.UU. que la prensa en 2026 describe como muy rentable.',
    leccion: 'La fecha de cierre importa: pactar mecanismos de ajuste de precio (o salida) si el mercado cae antes de cerrar.',
    src: [['Tenaris 6-K (2019)', 'https://ir.tenaris.com/static-files/d2bbb63e-c7e1-4486-b40a-5a71acf1f338'], ['Tenaris 20-F 2019', 'https://www.sec.gov/Archives/edgar/data/1190723/000117184320003101/f20f_033120p.htm'], ['Tenaris Reporte Anual 2020', 'https://ir.tenaris.com/static-files/65757837-8451-4107-a86c-8f653d9e7870'], ['Argus — Blytheville', 'https://www.argusmedia.com/en/news-and-insights/latest-market-news/2067343-tenaris-idles-pipe-mill-in-arkansas']]
  },
  {
    id: 'blytheville', y: 2020, f: '30 Ene 2020', emp: 'tenaris', tipo: 'cierre', res: 'mixto',
    t: 'Pausa de Blytheville (ex IPSCO)',
    sub: 'Racionalización inmediata después de comprar',
    geo: [[35.93, -89.90, 'Blytheville (AR)']],
    kpis: [['Días después del cierre', '28']],
    porque: [['c', 'Tenaris detuvo el molino de soldado de Blytheville el 30 de enero de 2020.'], ['i', 'Concentrar producción en las mejores plantas tras sumar capacidad.']],
    datos: ['Utilización por planta', 'Costo variable por planta'],
    leccion: 'Comprar capacidad no obliga a operarla toda: quedarse con la mejor y apagar la peor.',
    src: [['Argus (2020)', 'https://www.argusmedia.com/en/news-and-insights/latest-market-news/2067343-tenaris-idles-pipe-mill-in-arkansas']]
  },
  {
    id: 'republic', y: 2016, f: 'Dic 2016', emp: 'tenaris', tipo: 'venta', res: 'gano',
    t: 'Venta de Republic Conduit a Nucor',
    sub: 'Conduit eléctrico que llegó con Maverick',
    geo: [[38.25, -85.76, 'Louisville (KY)']],
    usd: 335,
    kpis: [['Precio', 'US$335M sin caja ni deuda'], ['Tiempo en cartera', '10 años (llegó con Maverick en 2006)']],
    porque: [['c', 'Paolo Rocca: un activo valioso, pero fuera del núcleo de Tenaris.'], ['i', 'En plena crisis petrolera de 2016, convertir en efectivo lo que no es energía y enfocar capital en el núcleo.']],
    datos: ['Múltiplo que paga un comprador estratégico (Nucor crecía en tubo)', 'Ajuste al núcleo energético', 'Necesidad de caja en el valle del ciclo'],
    leccion: 'Revisar la cartera cada año: lo que no es núcleo se vende cuando otro paga bien, incluso en una crisis.',
    src: [['Tenaris — venta a Nucor', 'https://ir.tenaris.com/news-releases/news-release-details/tenaris-sell-its-north-american-electric-conduit-business-nucor'], ['PR Newswire — Nucor (2016)', 'https://www.prnewswire.com/news-releases/nucor-to-purchase-republic-conduit-300379400.html']]
  },
  {
    id: 'benteler', y: 2023, f: 'Nov 2022 (acuerdo) · 2023 (cancelada)', emp: 'tenaris', tipo: 'fallida', res: 'fallida',
    t: 'Benteler Shreveport (EE.UU.) — no se cerró',
    sub: 'Molino sin costura moderno; el DOJ revisó el riesgo para la competencia',
    geo: [[32.52, -93.75, 'Shreveport (LA)']],
    usd: 460,
    kpis: [['Precio pactado', 'US$460M (incl. US$52M capital de trabajo)'], ['Costo de construirlo', '~US$900M (anuncio 2013)'], ['% del costo de reposición', '~51%'], ['Desenlace', 'Benteler canceló tras preocupaciones antimonopolio del DOJ']],
    porque: [['c', 'Compra 100% del activo sin caja ni deuda.'], ['i', 'Comprar a la mitad del costo de reposición un molino de 2015 que compite directo con Bay City.']],
    datos: ['Costo de reposición', 'Participación de mercado combinada (riesgo antimonopolio)'],
    res2: 'La autoridad de competencia frenó la consolidación. La alternativa fue crecer en casa: ampliación de Bay City (US$580M, 2026).',
    leccion: '¿Compran para quitar competencia? Aquí el regulador vio ese riesgo. Si eres líder, el antimonopolio limita las compras: ten un plan orgánico listo.',
    src: [['Law360 (2023)', 'https://www.law360.com/articles/1573487/460m-tenaris-factory-buy-spiked-after-doj-antitrust-fears'], ['Mining.com/Reuters', 'https://www.mining.com/web/tenaris-says-benteler-n-america-halts-sale-of-steel-pipe-business/'], ['AIST — Benteler US$900M', 'https://www.aist.org/germany%E2%80%99s-benteler-steel-tube-selects-louisiana-for-$900m-u-s-expansion']]
  },
  {
    id: 'shawcor', y: 2023, f: '2023', emp: 'tenaris', tipo: 'compra', res: 'curso',
    t: 'Shawcor: recubrimiento de tubería (de Mattr)',
    sub: 'Más servicio sobre el tubo: recubrimientos para ductos',
    geo: [[43.65, -79.38, 'Toronto']],
    usd: 183,
    kpis: [['Precio', 'US$182.6M con capital de trabajo estimado']],
    porque: [['c', 'Tenaris compra la unidad de recubrimiento de tubería de Mattr.'], ['i', 'Ofrecer el ducto completo (tubo + recubrimiento) y capturar ese margen.']],
    datos: ['Proyectos offshore y de ductos', 'Margen del recubrimiento sobre el tubo'],
    antes: 'Tubo para ductos', despues: 'Tubo + recubrimiento anticorrosión y térmico',
    leccion: 'Agregar el siguiente proceso que el cliente compra por separado.',
    src: [['Rextag (2023)', 'https://rextag.com/blogs/blog/tenaris-acquires-mattr-s-pipe-coating-division-for-166-million'], ['Tenaris — Nuestra historia', 'https://www.tenaris.com/en/about-us']]
  },
  {
    id: 'eolico', y: 2023, f: '2023 (aprox.)', emp: 'tenaris', tipo: 'energia', res: 'curso',
    t: 'Parque eólico propio en Argentina',
    sub: 'Energía renovable para Siderca, desarrollado con Tecpetrol',
    geo: [[-38.03, -60.10, 'Provincia de Buenos Aires']],
    usd: 200,
    kpis: [['Inversión', '>US$200M'], ['Desarrollador', 'Tecpetrol']],
    porque: [['c', 'Tenaris invierte más de US$200M en su primer parque eólico.'], ['i', 'Bajar costo y huella de carbono de la acería eléctrica.']],
    datos: ['Costo de la energía', 'Emisiones por tonelada (requisito de clientes)'],
    leccion: 'La energía propia se vuelve argumento comercial (acero de bajas emisiones).',
    src: [['Techint — Energy Transition (2023)', 'https://energytransition.techint.com/en/april-2023/tenaris-investing-in-a-clean-and-renewable-source/48']]
  },
  {
    id: 'pesqdri', y: 2027, f: '2023 (anuncio) · inicio 2027 (previsto)', emp: 'ternium', tipo: 'planta', res: 'curso',
    t: 'Acería DRI-EAF en Pesquería',
    sub: 'Planchón propio de bajas emisiones en México',
    geo: [[25.77, -100.04, 'Pesquería']],
    usd: 3400,
    kpis: [['Inversión', 'US$3,400M (subió US$200M por el peso)'], ['Capacidad', '2.6 Mt/año'], ['US$ por t', '~US$1,300/t'], ['Arranque', 'Inicios de 2027 (previsto)']],
    porque: [['c', 'Producir 2.6 Mt de acero de bajas emisiones en México.'], ['i', 'Reglas de origen del T-MEC ("fundido y vaciado") y menor dependencia del planchón importado.']],
    datos: ['Reglas de origen automotriz', 'Precio del gas para DRI', 'Costo del planchón importado', 'Huella de carbono exigida por armadoras'],
    antes: 'Planchón de Brasil y de terceros', despues: 'Planchón propio en México (DRI-EAF)',
    leccion: 'Cuando la regla del cliente cambia (origen, emisiones), integrar aunque cueste más que comprar.',
    src: [['BNamericas', 'https://www.bnamericas.com/en/news/pricey-peso-pushes-cost-of-terniums-new-mexican-steel-plant-to-us34bn'], ['Asian Metal', 'https://www.asianmetal.com/news/2401327/Ternium-targets-early-2027-launch-for-new-DRI-EAF-steel-plant-in-Pesqueria/1'], ['Ternium — Reporte de sustentabilidad 2024', 'https://www.sec.gov/Archives/edgar/data/1342874/000134287425000044/sr2024.htm']]
  },
  {
    id: 'usinsc', y: 2026, f: 'Nov 2025 (acuerdo) · 10 Feb 2026 (cierre)', emp: 'ternium', tipo: 'compra', res: 'curso',
    t: 'Ternium compra el resto de Nippon en Usiminas',
    sub: 'Por fin, control mayoritario del bloque',
    geo: [[-19.47, -42.54, 'Ipatinga']],
    usd: 315,
    kpis: [['Precio', 'US$315.2M por 153.1M acciones (US$2.06 c/u)'], ['Bloque de control', 'De 51.5% a 83.1%']],
    porque: [['c', 'Compra de la participación remanente de Nippon Steel y Mitsubishi.'], ['i', 'Corregir el error de origen: el control compartido.']],
    datos: ['Precio por acción vs 2012 (R$36)', 'Gobierno corporativo'],
    leccion: 'Si ya estás dentro, conseguir el control barato puede rescatar una mala inversión.',
    src: [['Valor International (2025)', 'https://valorinternational.globo.com/business/news/2025/11/06/ternium-buys-nippon-and-mitsubishis-last-stakes-in-usiminas.ghtml'], ['The Globe and Mail (2026)', 'https://www.theglobeandmail.com/investing/markets/stocks/TX/pressreleases/168474/ternium-completes-315-million-purchase-of-nippon-groups-remaining-stake-in-usiminas-control-block/']]
  },
  {
    id: 'artrom', y: 2026, f: 'May 2026 (acuerdo) · 8 Dic 2026 (cierre)', emp: 'tenaris', tipo: 'compra', res: 'curso',
    t: 'Artrom Steel Tubes (Rumania)',
    sub: 'Tubo sin costura con acería propia dentro de la UE',
    geo: [[44.43, 24.36, 'Slatina']],
    usd: 99,
    kpis: [['Precio', '€86M sin caja ni deuda'], ['Acería', '450 mil t/año'], ['€ por t', '~€190/t de acería'], ['Vendedor', 'GLGH (Great Lakes Global Holdings)']],
    porque: [['c', 'Ampliar la huella europea con tubo sin costura y acería propia.'], ['i', 'Activo a precio de remate de un dueño no estratégico.']],
    datos: ['Precio por tonelada vs construir', 'Aranceles y CBAM en la UE'],
    leccion: 'Los activos que cambian de manos varias veces suelen venderse baratos: estar atentos a dueños financieros.',
    src: [['EFE (2026)', 'https://efecomunica.efe.com/en/tenaris-completes-acquisition-of-artrom-steel-tubes-in-romania/'], ['SteelRadar', 'https://www.steelradar.com/en/european-commission-approves-tenaris-acquisition-of-artrom-steel-tubes/']]
  },
  {
    id: 'baycity2', y: 2026, f: '30 Nov 2026 (anuncio) · 2029 (operación)', emp: 'tenaris', tipo: 'planta', res: 'curso',
    t: 'Ampliación de Bay City',
    sub: 'Nueva línea de tratamiento térmico y acabado de 300 mil t/año',
    geo: [[28.98, -95.97, 'Bay City (TX)']],
    usd: 580,
    kpis: [['Inversión', 'US$580M'], ['Capacidad', '300 mil t/año de tratamiento y acabado'], ['Obra', 'Inicio 2027, operación 2029']],
    porque: [['c', 'Aprovechar toda la capacidad del laminador existente y simplificar la logística en EE.UU.'], ['i', 'Ruta orgánica después de que la compra de Benteler no se cerró.']],
    datos: ['Cuello de botella del laminador', 'Costos logísticos entre plantas', 'Demanda local de OCTG'],
    leccion: 'Antes de comprar capacidad, desatorar el cuello de botella propio: suele ser la inversión más rentable.',
    src: [['Tenaris (nov 2026)', 'https://finviz.com/news/428127/tenaris-announces-investment-to-expand-its-bay-city-facility']]
  },
  {
    id: 'hyl', y: 1957, f: '1957 (Hylsa) · hoy Energiron (Tenova + Danieli)', emp: 'techint', tipo: 'tecno', res: 'gano',
    t: 'Tecnología HYL de reducción directa',
    sub: 'Inventada por Hylsa en Monterrey; llegó al grupo con Hylsamex',
    geo: [[25.73, -100.31, 'Monterrey']],
    kpis: [['Origen', 'Hylsa, 1957'], ['Hoy', 'Energiron: Tenova HYL + Danieli'], ['Patente ejemplo', 'EP2459755: DRI con menores emisiones de CO2']],
    porque: [['i', 'Al comprar Hylsamex (2005), el grupo se quedó con una tecnología licenciable en todo el mundo, clave para el acero bajo en carbono.']],
    datos: ['Regalías y licencias', 'Demanda de DRI con gas o hidrógeno'],
    leccion: 'Una compra industrial puede traer un activo intangible que vale más fuera de la empresa que dentro.',
    src: [['ONUDI — proceso HYL', 'https://downloads.unido.org/ot/46/85/4685736/00001-10000_02588.pdf'], ['Patente EP2459755', 'https://www.hugverk.is/en/leit/patent/EP2459755']]
  },
  {
    id: 'alpha', y: 2023, f: 'May–Oct 2023', emp: 'techint', tipo: 'compra', res: 'curso',
    t: 'Tecpetrol: oferta hostil por Alpha Lithium',
    sub: 'Litio en Argentina: diversificación de la energía del grupo',
    geo: [[-25.35, -67.00, 'Salar del Hombre Muerto']],
    kpis: [['Oferta inicial', 'C$1.24 por acción en efectivo'], ['Vía', 'Oferta directa a accionistas']],
    porque: [['c', 'Tecpetrol ofrece directamente a los accionistas de Alpha Lithium.'], ['i', 'Posicionarse en minerales de la transición energética con su experiencia en Argentina.']],
    datos: ['Recursos de litio', 'Precio del litio', 'Costo de desarrollo'],
    leccion: 'Si la administración se opone, ir directo al accionista (cuando hay convicción del valor).',
    src: [['Tecpetrol (2023)', 'https://www.tecpetrol.com/en/news/2023/press-release-alpha-lithium-2']]
  }
];

/* ---------------- Gama de productos: [nombre, empresa, [inicio, fin|null], origen] ---------------- */
window.GAMA = [
  ['Tubo sin costura (OCTG y línea)', 'tenaris', [1954, null], 'Siderca y Tamsa'],
  ['Tubo con costura para ductos', 'tenaris', [1986, null], 'Siat, luego Confab'],
  ['Tubo mecánico y automotriz', 'tenaris', [1996, null], 'Dalmine, Silcotub'],
  ['Conexiones premium propias (Blue, Dopeless)', 'tenaris', [2003, null], 'I+D propia'],
  ['Tubo ERW para pozos (EE.UU.)', 'tenaris', [2006, null], 'Maverick'],
  ['Coiled tubing', 'tenaris', [2006, null], 'Maverick'],
  ['Conduit eléctrico', 'tenaris', [2006, 2016], 'Maverick → vendido a Nucor'],
  ['Conexiones Wedge (Hydril)', 'tenaris', [2007, null], 'Hydril'],
  ['Control de presión', 'tenaris', [2007, 2008], 'Hydril → vendido a GE'],
  ['Acería eléctrica en EE.UU.', 'tenaris', [2020, null], 'IPSCO (Koppel)'],
  ['Recubrimiento de tubería', 'tenaris', [2023, null], 'Shawcor'],
  ['Lámina rolada en frío', 'ternium', [1962, null], 'Propulsora'],
  ['Acero integrado (alto horno)', 'ternium', [1992, null], 'Somisa → Siderar'],
  ['Mineral de hierro y DRI (México)', 'ternium', [2005, null], 'Hylsamex'],
  ['Galvanizado y prepintado', 'ternium', [2005, null], 'Hylsamex + IMSA'],
  ['Paneles y edificios en EE.UU.', 'ternium', [2007, 2008], 'IMSA → vendido a BlueScope'],
  ['Galvanizado automotriz', 'ternium', [2013, null], 'Tenigal'],
  ['Electricidad propia', 'ternium', [2016, null], 'Techgen'],
  ['Planchón propio en Brasil', 'ternium', [2017, null], 'CSA'],
  ['Planchón DRI-EAF en México', 'ternium', [2027, null], 'Pesquería (previsto)']
];

/* ---------------- Series para gráficas ---------------- */
window.SERIES = {
  anios: [1986,1987,1988,1989,1990,1991,1992,1993,1994,1995,1996,1997,1998,1999,2000,2001,2002,2003,2004,2005,2006,2007,2008,2009,2010,2011,2012,2013,2014,2015,2016,2017,2018,2019,2020,2021,2022,2023,2024,2025],
  wti: [15.04,19.16,15.96,19.59,24.49,21.48,20.56,18.46,17.19,18.43,22.15,20.60,14.39,19.25,30.30,25.92,26.10,31.14,41.44,56.47,66.10,72.36,99.57,61.69,79.43,95.08,94.20,97.94,93.26,48.69,43.14,50.88,64.94,56.98,39.23,67.99,94.79,77.64,76.55,65.46],
  ppiAcero: [101.2,104.6,115.7,119.1,117.2,114.1,111.5,116.0,122.0,128.8,125.8,126.5,122.5,114.0,116.6,109.7,114.1,121.5,162.4,171.1,186.5,201.1,246.4,184.0,223.5,253.2,240.7,226.4,232.1,195.6,187.0,212.0,237.8,222.2,208.3,356.7,380.5,333.1,309.1,314.4],
  fin: {
    anios: [2015,2016,2017,2018,2019,2020,2021,2022,2023,2024,2025],
    tenaris: { ventas: [6903,4294,5289,7659,7294,5147,6521,11763,14869,12524,11981], utilidad: [-74,59,536,874,731,-642,1053,2549,3958,2077,1973] },
    ternium: { ventas: [7877,7224,9700,11455,10193,8735,16091,16414,17610,17649,15609], utilidad: [60,707,1023,1662,630,868,4367,2093,986,174,303] }
  }
};

/* Marcadores de compras grandes sobre el ciclo */
window.MARCAS_CICLO = [
  { y: 1992, t: 'Somisa', emp: 'ternium' },
  { y: 1997, t: 'Sidor', emp: 'ternium' },
  { y: 2005, t: 'Hylsamex', emp: 'ternium' },
  { y: 2006, t: 'Maverick', emp: 'tenaris' },
  { y: 2007, t: 'Hydril + IMSA', emp: 'tenaris' },
  { y: 2012, t: 'Usiminas', emp: 'ternium' },
  { y: 2017, t: 'CSA', emp: 'ternium' },
  { y: 2020, t: 'IPSCO', emp: 'tenaris' }
];

/* US$ por tonelada de capacidad: comprar vs construir */
window.POR_TONELADA = [
  { t: 'CSA (compra, planchón)', v: 360, modo: 'compra', nota: '€1,500M con deuda (~US$1,790M) / 5 Mt' },
  { t: 'Artrom (compra, acería)', v: 220, modo: 'compra', nota: '€86M / 0.45 Mt, tipo de cambio supuesto 1.15' },
  { t: 'Pesquería DRI-EAF (construir, planchón)', v: 1310, modo: 'construir', nota: 'US$3,400M / 2.6 Mt' },
  { t: 'Bay City (construir, sin costura)', v: 3000, modo: 'construir', nota: 'US$1,800M / ~0.6 Mt (capacidad aprox.)' }
];

/* Dinero perdido vs recuperado (US$M) */
window.BALANCE = [
  { t: 'Usiminas: deterioros 2014–15', v: -1207, id: 'usiminas' },
  { t: 'Maverick: deterioros 2015 y 2020', v: -625, id: 'maverick' },
  { t: 'IPSCO: goodwill deteriorado 2020', v: -357, id: 'ipsco' },
  { t: 'Sidor: compensación de Venezuela', v: 1970, id: 'sidor' },
  { t: 'IMSA EE.UU.: venta a BlueScope', v: 730, id: 'imsaus' },
  { t: 'Republic Conduit: venta a Nucor (2016)', v: 335, id: 'republic' },
  { t: 'Matesi: sentencia en EE.UU. (cobro incierto)', v: 256, id: 'matesi' },
  { t: 'Tavsa y Comsigua: laudo (cobro incierto)', v: 162, id: 'tavsa' }
];
