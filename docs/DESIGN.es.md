# Guía de marca: `opencode-remote-cd`

Versión en inglés: [DESIGN.md](DESIGN.md). Copy: [COPY.md](COPY.md).
Archivos de assets y cómo regenerarlos: [../assets/README.md](../assets/README.md).

## El producto en una línea

Un plugin comunitario chico para la TUI de OpenCode que hace que `/cd` funcione
cuando el cliente y el servidor corren en sistemas operativos distintos. En
Windows, el `/cd` incluido convierte `/root/projects` en `C:\root\projects`, y
el servidor nunca lo encuentra. El plugin resuelve con reglas POSIX, arregla el
autocompletado y agrega un selector de directorios. Solo del lado del cliente,
dos archivos, MIT.

No es un plugin oficial de OpenCode. Nunca sugieras afiliación; nunca uses el
logo, el wordmark ni los colores de OpenCode.

## Concepto: Matasellos

La identidad toma la gramática del correo: estampillas, matasellos, barras de
cancelación, bordes de correo aéreo. Es el mismo sistema del portafolio del
autor, aplicado a un producto que trata, literalmente, de direcciones.

La historia que cuenta:

- Una ruta es una dirección. La TUI la escribe; el servidor la entrega.
- El bug es una carta con la dirección escrita con las reglas equivocadas.
  Vuelve al remitente.
- El plugin lee la misma dirección como POSIX. Llega.

El villano es el bug, nunca la persona. El tono es seco y preciso; como mucho
un guiño por pantalla.

## Marca

Una estampilla perforada con `/cd`. Los glifos son trazos geométricos, así que
la marca no depende de ninguna fuente.

| Archivo | Estampilla | Glifos | Uso |
| --- | --- | --- | --- |
| `logo.svg`, `logo-dark.svg` | off `#EEEAE4` | trazos ultra | por defecto; fondos oscuros, avatares |
| `logo-light.svg` | ultra `#12078F` | trazos off | fondos claros |
| `logo-mono.svg` | `currentColor` | calados | uso a un color |
| `logo-mono-white.svg` | `#FFFFFF` | calados | sobre imágenes o campos de color |

- Esquinas rectas. Los agujeros de la perforación son transparencia real (una
  máscara SVG), así que la estampilla funciona sobre cualquier fondo.
- La barra es el glifo protagonista, más gruesa que `cd`.
- **Tamaños chicos.** A 16 y 32 px el favicon deja fuera `cd`: un cuadrado con
  mordidas de 1 px cada 2 px en todos los bordes (se lee como perforado) y una
  barra gruesa. `cd` vuelve desde 48 px y en el apple-touch icon de 180 px.
  `favicon.svg` sigue `prefers-color-scheme`: estampilla off en pestañas
  oscuras, ultra en pestañas claras.
- **Aire.** Deja al menos un paso de perforación alrededor de la estampilla.
- **Nunca:** esquinas redondeadas, el número de versión, una letra de unidad
  dentro de la marca, la firma del autor sobre la marca, un lockup con OpenCode.

## Paleta

Seis colores, ninguno más en ninguna parte.

| Token | Hex | Rol |
| --- | --- | --- |
| ink | `#0C0B0B` | fondo oscuro |
| panel | `#181616` | la única superficie elevada sobre ink (bloques de código) |
| off | `#EEEAE4` | papel de estampilla; texto principal sobre ink y ultra; fondo de la variante clara |
| pale | `#C5C2EB` | segunda voz sobre ink y ultra: etiquetas, código en línea, firma |
| ultra | `#12078F` | la única banda completa además de ink; color de tinta sobre papel |
| muted | `#A39D96` | texto secundario, solo sobre ink y panel |

Las reglas translúcidas tienen nombre por fondo: `--rule-on-ink` es `rgb(163 157 150 / 30%)`
sobre ink, `--rule-on-ultra` es `rgb(238 234 228 / 28%)` sobre ultra y `--rule-on-paper` es
`rgb(12 11 11 / 22%)` sobre papel. Cada fondo apunta `--rule` a la suya.

### Contraste (WCAG 2.1, calculado)

| Primer plano | Fondo | Razón | Permitido para |
| --- | --- | --- | --- |
| off | ink | 16.40 | todo texto, anillo de foco |
| ink | off | 16.40 | todo texto, foco sobre papel |
| off | panel | 15.04 | texto de código |
| off | ultra | 12.06 | todo texto, foco sobre ultra |
| ultra | off | 12.06 | etiquetas, enlaces, acentos sobre papel |
| pale | ink | 11.50 | etiquetas, código en línea, firma |
| ink | pale | 11.50 | texto sobre pale (hover, selección) |
| pale | panel | 10.55 | etiquetas sobre panel |
| pale | ultra | 8.46 | etiquetas, texto secundario sobre ultra |
| muted | ink | 7.32 | texto secundario |
| muted | panel | 6.71 | texto secundario sobre panel |

**Nunca:** ink sobre ultra (1.36), pale sobre off (1.43), muted sobre off o
ultra. Por eso ultra nunca es texto fino, una línea delgada ni un anillo de
foco sobre fondo oscuro; ahí es un campo, una banda o una estampilla.

### Variantes

- **Oscura (por defecto):** fondo ink, bandas ultra, estampillas off.
- **Clara:** el papel de estampilla pasa a ser el fondo. Fondo off, texto ink,
  ultra para etiquetas, enlaces y estampillas (las estampillas cambian a papel
  ultra con texto off). Pale y muted no se usan sobre papel.

## Tipografía

| Familia | Pesos | Rol |
| --- | --- | --- |
| Unbounded | 200–900 | display: titulares, números grandes, texto del wordmark; tracking cerca de -0.03em |
| Schibsted Grotesk | 400–900 | cuerpo, etiquetas, pies, y toda ruta, comando o texto de terminal |

- **Cero monoespaciada**, incluidos bloques de código, rutas y la TUI simulada
  de los assets. Las rutas van en Schibsted Grotesk; las columnas usan
  posiciones explícitas. (GitHub muestra los bloques de código del README en
  su propia monoespaciada; eso es la plataforma, no la marca.)
- Microetiquetas (`.mic`): Schibsted 600, 13 px, mayúsculas, letter-spacing
  0.16em, números tabulares. Solo etiquetas, nunca frases.
- Cuerpo de 17 px en la web; nada bajo 13 px.
- Todo el texto en horizontal. Sin letras rotadas, apiladas ni inclinadas.
- Las fuentes se sirven desde `assets/fonts/` bajo la SIL Open Font License 1.1
  (las licencias están junto a los archivos).

## Gramática postal

Es la única decoración. Cada elemento entrega información o la enmarca.

- **Estampilla.** Papel off (o ultra) con bordes perforados. En la web los
  agujeros son círculos `radial-gradient` del color del fondo, el único
  gradiente permitido. En los SVG/PNG sueltos los agujeros son transparencia
  enmascarada.
- **Cabecera matasellos.** Cada sección numerada abre con un chip perforado de
  74 px que solo lleva el número, una etiqueta `.mic` y una línea de 1 px. Los
  números son una secuencia real: 01 The bug, 02 Demo, 03 Install,
  04 Features, 05 How it works, 06 Compatibility. El hero no lleva número.
- **Barras de cancelación.** Cinco trazos ondulados. Solo cancelan la carta
  fallida.
- **Chevrones de correo aéreo.** Una línea de chevrones entre bandas: off sobre
  ultra, pale sobre ink, ultra sobre papel.
- **Fila de denominación.** El pie con línea de una estampilla, con un valor
  (una ruta, una etiqueta).
- **Lámina tramada.** Una ilustración de 1 bit: un casillero de madera para
  clasificar correo con una carta entrando en una casilla
  (`assets/art/sorting-rack-{pale,offwhite,ultra}.png`, 960×720). Tinta pale
  para fondos ink, off para ultra, ultra para papel. Se muestra a 480×360 px CSS
  (intrínseco / 2), `image-rendering: pixelated`, nunca más chica,
  `alt=""` y `aria-hidden="true"`. Una vez por superficie.
- **Nunca en la interfaz:** esquinas redondeadas, sombras, otros gradientes,
  vidrio, emoji, librerías de íconos, fotos, badges con números que no existen.
- **Nunca en ilustración:** sobres geométricos planos, más de una tinta o una
  marca que finja ser un objeto.

## Metáfora del hero: la carta mal dirigida

Dos sobres de papel físicos, tramados a 1 bit en vista de tres cuartos con luz
superior izquierda. La carta devuelta está arrugada, con una esquina doblada y
fibras que se desprenden; la entregada está nítida, estampillada y matasellada.
Las microetiquetas y los pies con la dirección bajo cada sobre indican las rutas
y el resultado exactos.

| | Devuelta | Entregada |
| --- | --- | --- |
| Etiqueta | Before — built-in /cd | After — opencode-remote-cd |
| Dirección | `C:\root\projects`, con `C:\` tachado | `/root/projects` |
| Marcas | barras de cancelación sobre la estampilla; un timbre rectangular **Returned to sender** | un matasellos redondo **Delivered** |
| Detalle | el error textual `Location not found: C:\root\projects` | el pie de la TUI `/root/projects:main` |

El color nunca lleva el significado solo: la carta fallida además está
tachada, cancelada y rotulada con palabras.

El titular repite la idea con tipografía: **/cd without the C:\**, con `C:\`
tachado por una línea, nunca solo con color.

## La firma del autor

El loop de la firma es la marca del autor, no la del plugin. Se usa tal cual
(`SIGNATURE_PATH` del portafolio del autor, viewBox `0 10 1000 275`, relleno y
trazo `currentColor`, stroke-width 9.5, uniones redondeadas).

- Solo aparece en el **espacio del emisor**: el banner de npm, el social
  preview y el pie del sitio, junto a "by Bairon M.".
- En el sitio, "Bairon M." enlaza al sitio del autor; el dominio nunca se
  imprime como texto visible.
- Nunca sobre las barras de cancelación (eso firmaría el bug), nunca sobre la
  marca del plugin, nunca como decoración en otro lugar.
- Pale sobre ink o ultra; ink o ultra sobre papel. Nunca ink sobre ultra.

## Movimiento

- Un solo momento: en el sitio, la línea que tacha `C:\` se dibuja una vez al
  cargar (640 ms, solo transform).
- Hover solo de color, 160 ms.
- `prefers-reduced-motion: reduce` quita la animación del tachado, las
  transiciones y el scroll suave, y cambia el GIF del demo por el storyboard
  estático.
- La página está completa sin JavaScript. El script solo agrega las pestañas
  de instalación y los botones de copiar; sin él, se listan todos los métodos.

## Accesibilidad

- WCAG 2.1 AA. Todos los pares usados están en la tabla de contraste.
- Un `h1`, encabezados en orden, skip link, landmarks.
- `:focus-visible` en todo: contorno off de 3 px sobre ink y ultra, ink sobre
  papel.
- Áreas táctiles de al menos 44 px.
- Rutas y errores son texto real, nunca imágenes. Los bloques de código hacen
  scroll horizontal y reciben foco para que se puedan recorrer con teclado.
- Las imágenes llevan `width` y `height` explícitos; las que tienen
  significado llevan texto alternativo (ver [COPY.md](COPY.md)); la lámina
  tramada es decorativa.
- Sin scroll horizontal a 320 px.

## Sí y no

| Sí | No |
| --- | --- |
| Mostrar rutas reales y el error exacto | Inventar salidas, métricas o descargas |
| Tachar `C:\` con una línea y decirlo con palabras | Marcar el error solo con color |
| Usar ultra como campo sobre fondos oscuros | Poner texto o líneas finas ultra sobre ink |
| Usar estampillas y filas con línea para features | Usar tarjetas redondeadas o pills |
| Escribir rutas en Schibsted Grotesk | Volver a una monoespaciada |
| Firmar solo el espacio del emisor | Firmar el bug, la marca o el hero |
| Decir "Community plugin" junto a la marca | Llamarlo "OpenCode Remote CD" u "oficial" |

## Superficies

| Superficie | Tamaño | Notas |
| --- | --- | --- |
| Hero del README | 1600×880 (800 px CSS @2x) y 720×1040 angosto, oscuro y claro | dos sobres físicos a 1 bit, etiquetas y pies con rutas |
| GIF del demo | 960×600 | flujo A del selector; storyboard en `assets/demo/` |
| Banner de npm | 1200×400 | marca, tagline, espacio del emisor |
| Social preview | 1280×640 | marca, tagline, dos láminas de sobres a 1 bit, espacio del emisor |
| Sitio | `site/index.html` | una página, GitHub Pages desde la raíz del repo |

## Referencias

- Plugins de la TUI de OpenCode: <https://opencode.ai/docs/build/plugins/cli/>
- Issues upstream:
  [#47665](https://github.com/anomalyco/opencode/issues/47665),
  [#55171](https://github.com/anomalyco/opencode/issues/55171),
  [#59554](https://github.com/anomalyco/opencode/issues/59554)

## Anexo: textos exactos para los assets

Los textos de la interfaz del plugin van en inglés, tal como los muestra la TUI.

- Formato del pie: `/root`, `/root/projects`, `/root/projects/webapp:main`
  (sufijo de rama cuando hay VCS).
- Título del selector: `Change directory: <path>`.
- Placeholder: `Search directories…`.
- Primera fila: `Use this directory` con la ruta absoluta actual.
- Segunda fila: `..` con la ruta del padre (excepto en `/`).
- Filas de directorios: `<basename>/` con la ruta absoluta como descripción.
- Error (comportamiento antiguo): `Failed to change directory`,
  `Location not found: C:\root\projects`.
- Solo este árbol de ejemplo: `/root/{.cache,.config,projects,scratch}`,
  `/root/projects/{api-gateway,dotfiles,infra,webapp}`,
  `/root/projects/webapp/{docs,src,tests}`. Sin hostnames, rutas personales,
  nombres de modelos ni llaves.
