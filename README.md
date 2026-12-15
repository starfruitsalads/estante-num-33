# estante 33°

Landing page conceptual de una tienda de vinilos centrada en una única edición de coleccionista: **Cognition — Hoverboard Hooligans**.

Desarrollada con HTML5, CSS3 y Vanilla JavaScript modular (búsqueda, navegación y menú lateral), sin librerías externas ni procesos de compilación. Utiliza la fuente del sistema para el cuerpo de texto y **Montserrat** (Google Fonts) para los encabezados y el precio. Para visualizar el proyecto basta con abrir `index.html` directamente en el navegador (por ejemplo, desde WebStorm → *Open in Browser*), sin necesidad de instalar dependencias.

## Estructura de archivos

- `index.html` — estructura semántica y contenido de la página.
- `styles/main-page.css` — estilos globales, temas de color, animaciones CSS y diseño adaptable (*responsive*).
- `function js/search.js` — buscador del catálogo por título o artista; muestra la coincidencia encontrada o un mensaje cuando no hay resultados.
- `function js/navigation.js` — resalta la sección activa en el menú (`aria-current="location"`) y despliega automáticamente el bloque de detalles al navegar hacia `#detalles`.
- `function js/sidebar.js` — controla la apertura y el cierre del menú lateral mediante el atributo `data-sidebar` en `<body>` y actualiza los estados ARIA.
- `images/logo.svg` — logotipo vectorial `33°` basado en Space Grotesk Bold; se utiliza en la cabecera y el pie del menú lateral, en el footer y como favicon.
- `images/cognition-cover.jpg` — portada original de *Cognition*.
- `images/cognition-vinyl.webp` — maqueta conceptual del vinilo de 180g con funda ilustrada basada en la portada original.
- `images/vinyl-detail.webp` — fotografía de fondo de la sección principal (*hero*), estilizada en blanco y negro mediante CSS.
- `images/vinyl-hero.webp` — maqueta conservada de una versión anterior (actualmente en desuso).
- `images/Disco Vinyl GIF by Puerto Candelaria.gif` — animación GIF de un vinilo girando en la sección audiovisual.
- `images/MingcuteSocialXLine.svg` y `images/StashSocialWhatsappSolid.svg` — iconos de redes sociales (X y WhatsApp) en el pie de página.

## Funcionalidades y diseño

### Menú lateral desplegable y acordeón
El menú lateral fijo cuenta con un botón junto al logotipo que permite ocultarlo y desplegarlo con una transición fluida, ampliando el área principal de contenido al cerrarse. Su fondo utiliza un degradado oscuro en tonos esmeralda en sintonía con la tarjeta del disco. Incluye además un bloque informativo (**Sobre estante 33°**) implementado como un acordeón nativo con `<details>` y `<summary>` (*Leer más / Leer menos*), sin necesidad de JavaScript.

### Portada (*Hero*) y buscador
La imagen de fondo del primer bloque permanece fija durante el desplazamiento mediante `background-attachment: fixed`. En pantallas de hasta `1024px`, dispositivos táctiles y sistemas con la preferencia `prefers-reduced-motion` activada, pasa a comportamiento estándar. El botón **Descubrir edición** desplaza la vista hasta el lanzamiento y el buscador situado antes de la ficha permite filtrar el catálogo.

### Ficha de la edición (`Cognition`)
Los colores neutros generales se definen en `:root`, mientras que la paleta cian y esmeralda del disco está encapsulada en `.song-theme`. La tarjeta presenta el precio conceptual (`99.97 €`), el formato del prensado (180g), el enlace **Escuchar referencia digital** hacia Apple Music y el desplegable nativo **El Valor de la Edición**, accesible con ratón y teclado.

### Sección audiovisual y marquesina (*Marquee*)
La sección **Experiencia Audiovisual** (`#multimedia`) incorpora:
- Un titular animado en bucle continuo (**marquee**) construido únicamente con `@keyframes` en CSS, con degradado lateral mediante `mask-image`, pausa al pasar el cursor y soporte para `prefers-reduced-motion`.
- Un vídeo incrustado de YouTube relacionado con el tema y el artista.
- Un GIF temático de un disco de vinilo girando a 33 RPM.

### Pie de página
El *footer* incluye un formulario de suscripción a la newsletter, enlaces a redes sociales (X y WhatsApp), derechos de autor, créditos del estudio y el logotipo de la marca con acceso directo al inicio de la página.

### Diseño adaptable y accesibilidad
- A partir de `1050px` la tarjeta del vinilo pasa a una sola columna; a partir de `900px` la cuadrícula multimedia se apila verticalmente.
- En pantallas móviles (`<= 760px`), el menú lateral se transforma en una cabecera superior colapsable.
- Incluye enlace de salto al contenido (`.skip-link`), atributos `aria-label`, `aria-expanded`, `aria-controls` y `aria-current="location"`.

### Logotipo vectorial
El logotipo `33°` está convertido a trazados vectoriales para no depender de la carga de la fuente en el navegador. [Space Grotesk — repositorio oficial](https://github.com/floriankarsten/space-grotesk). La licencia SIL OFL 1.1 se conserva en `images/logo-font-license.txt`.

## Datos de referencia y créditos

La portada original, el título, el artista, el género y la fecha de lanzamiento han sido verificados a través del [catálogo público de Apple](https://itunes.apple.com/search?term=Hoverboard%20Hooligans%20Cognition&entity=song&limit=20).

- [Cognition en Apple Music](https://music.apple.com/us/album/cognition/6796747336?i=6796747337)
- [Portada original en alta resolución](https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/92/d4/09/92d40909-8d2c-e1fc-3d4d-79c79c013a2c/1963624862807_cover.jpg/1600x1600bb.jpg)

Duración registrada en el catálogo: `168 750 ms`. Fecha de lanzamiento: `28.08.2026`, género *Electronic* (*Single*). Tanto la edición física en vinilo como el precio y las unidades limitadas mostradas en la página forman parte de un concepto de diseño y no representan una oferta comercial real.

La fotografía de fondo del vinilo y la maqueta del disco *Cognition* fueron generadas con ImageGen. La portada original se muestra sin modificaciones.
