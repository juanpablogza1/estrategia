/* Contenido de análisis: cómo deciden, patentes y aplicación a Prolamsa */

window.PLAYBOOK = [
  {
    n: 1, i: 'crown', t: 'Control o nada',
    idea: 'Compran para mandar. Cuando aceptaron control compartido (Usiminas con Nippon Steel) vinieron años de conflicto, ~US$1,200M de deterioros y un juicio de minoritarios.',
    pruebas: ['hylsa', 'maverick', 'hydril', 'csa', 'usiminas', 'usinsc'],
    datos: ['Derechos de voto y veto en el acuerdo de accionistas', 'Riesgo de reclamos de minoritarios (oferta obligatoria)', 'Ruta para llegar a mayoría']
  },
  {
    n: 2, i: 'tag', t: 'Comprar por debajo del costo de reposición, a vendedores con prisa',
    idea: 'Sus mejores compras vinieron de dueños que querían salir: thyssenkrupp (CSA), Alfa (Hylsamex), Algoma (US$9.6M), GLGH (Artrom). Siempre comparan US$ por tonelada contra lo que costaría construir.',
    pruebas: ['csa', 'hylsa', 'algoma', 'artrom', 'benteler', 'somisa'],
    datos: ['US$ por tonelada de capacidad pagado vs costo de construir', 'Motivo del vendedor (estrategia, deuda, sanciones, herencia)', 'EV/EBITDA a mitad de ciclo, no en el pico']
  },
  {
    n: 3, i: 'shield', t: 'Producir dentro del muro arancelario',
    idea: 'Donde el mercado castiga la importación (antidumping en EE.UU., contenido local en Arabia, reglas de origen del T-MEC), compran o construyen adentro: Maverick, Hydril, Bay City, IPSCO, SSPC, Pesquería.',
    pruebas: ['maverick', 'baycity', 'ipsco', 'sspc', 'pesqdri', 'artrom'],
    datos: ['Participación de importaciones', 'Cuotas antidumping y aranceles (Sección 232)', 'Reglas de contenido local y de origen', 'Flete y tiempo de entrega']
  },
  {
    n: 4, i: 'link', t: 'Integrar hacia atrás en el insumo que define el costo',
    idea: 'Mineral (Las Encinas, Peña Colorada), DRI (HYL, Matesi), planchón (CSA, Pesquería), acería (Koppel, Artrom) y electricidad (Techgen, parque eólico). No integran todo: solo lo que más pesa en el costo o en la seguridad de suministro.',
    pruebas: ['hylsa', 'matesi', 'csa', 'techgen', 'pesqdri', 'eolico'],
    datos: ['Peso del insumo en el costo total', 'Volatilidad de su precio', 'Riesgo de quedarse sin él']
  },
  {
    n: 5, i: 'chip', t: 'Tecnología propia = poder de precio',
    idea: 'Compraron patentes (Hydril), licenciaron (NKK) y desarrollaron (Blue, Dopeless). La conexión premium se vende por desempeño, no por tonelada. El goodwill de Hydril (US$920M) seguía sin deterioro en 2019.',
    pruebas: ['hydril', 'nkk', 'dopeless', 'hyl'],
    datos: ['Participación de productos premium en ventas', 'Precio premium vs producto estándar', 'Vida de las patentes']
  },
  {
    n: 6, i: 'out', t: 'Vender rápido lo que no encaja',
    idea: 'Compran paquetes completos y venden de inmediato las piezas que no son núcleo a quien sí las valora: IMSA EE.UU. (US$730M), control de presión de Hydril (a GE), Republic Conduit (US$335M).',
    pruebas: ['imsaus', 'hydrilpc', 'republic'],
    datos: ['Quién es el dueño natural de cada pieza', 'Precio neto de la compra después de vender lo no núcleo']
  },
  {
    n: 7, i: 'down', t: 'Reconocer la pérdida rápido',
    idea: 'Deterioraron Usiminas (2014–15), Maverick (2015, 2020) e IPSCO (100% del goodwill en tres meses). No defienden decisiones pasadas: las miden con flujos descontados por unidad y ajustan.',
    pruebas: ['usiminas', 'maverick', 'ipsco'],
    datos: ['Flujo descontado por unidad generadora de efectivo', 'Costo de capital por país', 'Supuestos de precio y volumen']
  },
  {
    n: 8, i: 'factory', t: 'Si no hay qué comprar, construir lo mejor',
    idea: 'Bay City (US$1,800M), Pesquería y la acería DRI-EAF (US$3,400M), Techgen. Y cuando el regulador bloqueó Benteler, ampliaron Bay City (US$580M).',
    pruebas: ['baycity', 'pesq1', 'pesqdri', 'baycity2', 'benteler'],
    datos: ['Tiempo para llegar al mercado', 'Costo por tonelada construyendo', 'Cuello de botella propio']
  },
  {
    n: 9, i: 'globe', t: 'Diversificar el riesgo país y blindarse legalmente',
    idea: 'Venezuela les expropió Sidor, Tavsa, Matesi y Comsigua. Recuperaron dinero porque negociaron y porque invertían vía sociedades con tratados de inversión (Luxemburgo, Portugal).',
    pruebas: ['sidor', 'tavsa', 'matesi', 'venezuela'],
    datos: ['Concentración de activos por país', 'Tratados bilaterales de inversión', 'Estructura legal de la tenencia']
  },
  {
    n: 10, i: 'truck', t: 'Vender servicio, no solo tubo',
    idea: 'Rig Direct, centros de servicio y recubrimientos: entregar al pozo, administrar inventario y ofrecer el ducto completo. Ganan margen y datos del consumo real del cliente.',
    pruebas: ['rigdirect', 'shawcor', 'dopeless'],
    datos: ['Inventario en el cliente', 'Programa de obra o perforación', 'Margen del distribuidor']
  }
];

window.PANEL_DATOS = [
  { g: 'Mercado petrolero (Tenaris)', i: 'drop', items: ['Conteo de equipos de perforación (Baker Hughes)', 'Pozos perforados y terminados; metros por pozo', 'Inventario de OCTG en meses de consumo', 'Participación de importaciones y cuotas antidumping', 'Precio del WTI y del gas; presupuestos de inversión de las petroleras'] },
  { g: 'Mercado de acero plano (Ternium)', i: 'layers', items: ['Producción automotriz y de electrodomésticos', 'Consumo aparente de acero (CANACERO)', 'Importaciones por país de origen', 'Spread lámina–planchón y lámina–chatarra', 'Reglas de origen del T-MEC'] },
  { g: 'Activo a comprar o construir', i: 'factory', items: ['Capacidad y utilización real', 'Posición en la curva de costos (US$/t)', 'Costo de reposición (US$/t de una planta nueva)', 'Tecnología y años de vida', 'Logística: puerto, ferrocarril, clientes cercanos'] },
  { g: 'Valuación', i: 'scale', items: ['EV/EBITDA a mitad de ciclo', 'US$ pagados por tonelada de capacidad', 'Flujo descontado por unidad (el mismo modelo de la prueba de deterioro)', 'Sinergias: compras, logística, mezcla de productos', 'Precio neto tras vender lo no núcleo'] },
  { g: 'Riesgos', i: 'alert', items: ['Riesgo país y tratados de inversión', 'Antimonopolio (participación combinada)', 'Reclamos de minoritarios', 'Tipo de cambio', 'Fecha de cierre vs ciclo (ajustes de precio)'] },
  { g: 'Energía', i: 'bolt', items: ['Costo eléctrico por tonelada', 'Precio y transporte de gas', 'Emisiones por tonelada exigidas por clientes'] }
];

window.PATENTES = [
  { t: 'Conexiones Wedge (Hydril)', d: 'Rosca de cuña patentada que llegó con Hydril en 2007. Es la base de la línea TenarisHydril Wedge 500 y 600.', id: 'hydril' },
  { t: 'Blue® y Dopeless®', d: 'Conexión premium propia y tecnología sin grasa (2003). Blue se ha instalado con más de 300 operadoras en 80 países.', id: 'dopeless' },
  { t: 'Licencia NKK (1997)', d: 'Acceso a tecnología de tubo premium para aguas profundas antes de tomar el 51% de la planta Keihin.', id: 'nkk' },
  { t: 'HYL / Energiron', d: 'Reducción directa inventada por Hylsa (1957). Hoy la comercializan Tenova (grupo Techint) y Danieli; incluye patentes de DRI con menos CO2.', id: 'hyl' },
  { t: 'Coiled tubing', d: 'Tenaris defiende patentes de tubería continua; su litigio con Global Tubing llegó a la Corte Federal de Apelaciones de EE.UU. en 2026.', id: null, u: 'https://caselaw.findlaw.com/court/us-federal-circuit/118191157.html' },
  { t: 'Portafolio Tenaris Connections', d: 'Patentes de diseño de roscas y uniones sin grasa registradas a nombre de Tenaris Connections.', id: null, u: 'https://patents.justia.com/assignee/tenaris-connections-limited' }
];

window.CERRAR = {
  q: '¿Compraron empresas para cerrarlas y quitar competencia?',
  a: 'No hay evidencia pública de una compra hecha solo para cerrar. Sí hay dos patrones que se le parecen:',
  pts: [
    ['pause', 'Racionalización inmediata: Blytheville (IPSCO) se detuvo 28 días después de cerrar la compra; Conroe (Maverick) paró en 2015 y volvió como planta de acabado.'],
    ['xcirc', 'Consolidación frenada: en Benteler, el Departamento de Justicia de EE.UU. revisó el riesgo para la competencia y el vendedor canceló. Siendo el mayor productor de OCTG en EE.UU., Tenaris tiene ese límite.'],
    ['out', 'Venta, no cierre: lo que no encaja se vende a otro dueño (BlueScope, GE, Nucor) en lugar de cerrarlo.']
  ],
  conc: 'Lectura: compran capacidad para operar la mejor parte, apagar la peor y fijar precio con más disciplina. El efecto sobre la competencia existe, pero el regulador lo vigila.'
};

window.PROLAMSA = {
  perfil: [
    ['flag', 'Fundada el 25 de agosto de 1954 en Monterrey por Juan Montemayor Martínez y Mario J. Montemayor García.'],
    ['factory', 'Planta Escobedo (1997, 110,000 m² techados). Planta Laredo, Texas (2009). Prosankin en Pesquería, parte del grupo.'],
    ['layers', 'Tubo y perfiles de acero al carbón y componentes para construcción, automotriz, agrícola y mueblero.'],
    ['shield', 'Ha participado en revisiones antidumping de EE.UU. sobre tubo rectangular ligero (desde 2008) y pesado desde México.']
  ],
  perfilSrc: [
    ['Prolamsa — Historia', 'https://www.prolamsa.com/historia/'],
    ['Federal Register (2008) — tubo rectangular ligero', 'https://www.govinfo.gov/content/pkg/FR-2008-08-05/pdf/E8-17719.pdf'],
    ['Federal Register (2019) — tubo rectangular pesado', 'https://www.federalregister.gov/documents/2019/11/18/2019-24852/heavy-walled-rectangular-welded-carbon-steel-pipes-and-tubes-from-mexico-preliminary-results-of'],
    ['Federal Register (2021) — tubo rectangular ligero', 'https://www.federalregister.gov/documents/2021/08/03/2021-16494/light-walled-rectangular-pipe-and-tube-from-mexico-amended-final-results-of-antidumping-duty']
  ],
  traductor: [
    ['Control o nada', 'Compras al 100% o con ruta escrita a mayoría. Evitar coinversiones 50/50 sin mecanismo de salida.'],
    ['Comprar bajo costo de reposición', 'Cotizar cada año un molino ERW nuevo (US$/t) y vigilar molinos de tubo en EE.UU. y México con dueños que quieran salir.'],
    ['Producir dentro del muro', 'Si las cuotas antidumping afectan el tubo mexicano, crecer en Texas (comprar o ampliar) para vender "hecho en EE.UU.".'],
    ['Integrar el insumo crítico', 'La lámina es el 70–80% del costo del tubo (aprox.): contratos de largo plazo, segunda fuente y, a escala, corte y slitting propio. Energía: suministro calificado o solar en techo.'],
    ['Tecnología = precio', 'Productos con norma exigente (A500 grado C, A1085, galvanizado, alta resistencia) y patentes o diseños de componentes.'],
    ['Vender lo que no encaja', 'Revisar cada línea y planta una vez al año con la misma vara de rentabilidad.'],
    ['Reconocer pérdidas rápido', 'Revisión posinversión a 1, 3 y 5 años con criterios fijados antes de invertir.'],
    ['Construir cuando no hay qué comprar', 'Desatorar el cuello de botella propio antes de comprar capacidad.'],
    ['Vender servicio', 'Corte a medida, kits, inventario administrado en el cliente y entrega a obra (el "Rig Direct" de la construcción).']
  ],
  tablero: [
    ['Spread tubo–lámina (US$/t)', 'Precios propios y HRC de referencia', 'Mensual'],
    ['Importaciones de EE.UU. de tubo estructural por país', 'U.S. Census (HTS 7306)', 'Mensual'],
    ['Cuotas antidumping vigentes (propias y de competidores)', 'Federal Register / Commerce', 'Por revisión anual'],
    ['Consumo aparente de tubo en México', 'CANACERO', 'Trimestral'],
    ['Construcción no residencial MX y EE.UU.', 'INEGI (ENEC) y U.S. Census', 'Mensual'],
    ['Producción automotriz', 'INEGI (RAIAVL)', 'Mensual'],
    ['Absorción de naves industriales (nearshoring)', 'AMPIP / brokers', 'Trimestral'],
    ['Utilización de capacidad propia y de competidores', 'Interno + estimación', 'Mensual'],
    ['Costo eléctrico y de gas', 'CFE (GDMTH), MEM (PML), Henry Hub', 'Mensual'],
    ['Costo de reposición de un molino ERW', 'Cotizaciones de fabricantes de equipo', 'Anual']
  ],
  proceso: [
    ['Tesis de una página', '¿Por qué esto, por qué ahora, por qué nosotros? ¿Qué tendría que ser cierto?'],
    ['Comparar contra construir', 'US$ por tonelada pagado vs costo de reposición y tiempo para llegar al mercado.'],
    ['Modelo por unidad', 'Flujo descontado por planta con escenarios de ciclo bajo, medio y alto. Precio máximo definido antes de negociar.'],
    ['Riesgos de cierre', 'Antimonopolio, minoritarios, ajuste de precio si el mercado cae antes de cerrar.'],
    ['Plan de 100 días', 'Qué se integra, qué se apaga, qué se vende y quién lo hace.'],
    ['Revisión 1-3-5 años', 'Comparar contra la tesis original; deteriorar o vender sin defender la decisión.']
  ],
  hipotesis: [
    { i: 'shield', t: 'Más producción en Texas', d: 'Comprar un molino de tubo estructural en dificultades en EE.UU. a menos del 50% de su costo de reposición, en la parte baja del ciclo.' },
    { i: 'link', t: 'Asegurar lámina y energía', d: 'Contrato de largo plazo con un productor de plano y segunda fuente; energía con suministro calificado o solar.' },
    { i: 'truck', t: 'Modelo "directo a obra"', d: 'Corte a medida, kits e inventario administrado para constructoras y fabricantes (como Rig Direct).' },
    { i: 'chip', t: 'Gama de mayor valor', d: 'Galvanizado, alta resistencia y tubo de precisión automotriz (Prosankin), donde el precio se fija por especificación.' }
  ],
  aviso: 'Hipótesis para discusión, construidas con información pública. No son recomendaciones de inversión.'
};
