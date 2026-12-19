# Estrategia · Grupo Techint

Web app instalable (PWA) para entender cómo compran, construyen y deciden **Techint, Tenaris y Ternium**, y cómo podría aplicarlo **Prolamsa**.

## Qué tiene

| Sección | Contenido |
|---|---|
| **Inicio** | Tesis en 30 segundos, marcador de resultados, quién es quién en el grupo y las tres compras clave (la mejor, la de patentes y la peor). |
| **Historia** | 45 movimientos desde 1945: compras, plantas propias, ventas, cierres, expropiaciones, tecnología y compras fallidas. Filtros por empresa, tipo y resultado. Vista de **gama de productos** (qué entró, cuándo y qué se vendió). |
| **Mapa** | Mapa propio (sin conexión) con cada planta y movimiento; zoom por región. |
| **Números** | Compras sobre el ciclo del petróleo y del acero, US$ por tonelada al comprar vs construir, dinero perdido vs recuperado, ventas y utilidad 2015–2025. |
| **Método** | Las 10 reglas que se repiten en sus decisiones, con pruebas y los datos que miran; ¿compraron para cerrar?; patentes y tecnología. |
| **Prolamsa** | Punto de partida, traductor Techint → Prolamsa, tablero mínimo de datos, calculadora comprar vs construir, proceso de decisión y movimientos posibles. |

Cada ficha separa lo **confirmado** (empresa, SEC, prensa) de lo **inferido** (interpretación). Las cifras con "aprox." no se verificaron contra un documento primario.

## Estructura

```
index.html            esqueleto de la app
css/app.css           diseño (oscuro industrial, móvil y escritorio)
js/data.js            movimientos, gama de productos y series de las gráficas
js/content.js         método, patentes y sección Prolamsa
js/charts.js          gráficas SVG propias
js/world.js           contornos del mapa (Natural Earth 1:110m)
js/app.js             navegación, filtros, mapa, fichas y calculadora
sw.js                 funciona sin conexión
manifest.webmanifest  instalación como app (vertical)
```

Para agregar o corregir un movimiento, edita `js/data.js` (cada objeto de `EVENTOS` es una ficha).

## Publicarla como app

GitHub → **Settings → Pages → Deploy from a branch → `main` / root**. Queda en `https://juanpablogza1.github.io/estrategia/` y se instala desde el navegador del teléfono ("Agregar a inicio").

## Fuentes de datos

- Precios: FRED (WTI `WTISPLC`, PPI acero `WPU101`).
- Ventas y utilidad: SEC XBRL (20-F de Tenaris y Ternium).
- Operaciones: comunicados de Tenaris y Ternium, 20-F y 6-K ante la SEC, Reuters, Bloomberg, WSJ, AIST y otras (cada ficha enlaza las suyas).
- Mapa: Natural Earth (dominio público).

Datos al 19 de diciembre de 2026. Las hipótesis para Prolamsa son material de discusión, no recomendaciones de inversión.
