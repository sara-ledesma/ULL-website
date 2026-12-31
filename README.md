# ULL Website — Prototipo de rediseño

Proyecto front-end manual creado como propuesta de rediseño para la web corporativa de la Universidad de La Laguna (ULL).

El repositorio contiene 3 páginas HTML, 4 hojas de estilo CSS, 3 archivos de JavaScript, 3 familias tipográficas locales y recursos gráficos en WebP/SVG. No se han incluido frameworks, formularios, gestores de paquetes, ni backend.

> Este proyecto es un prototipo visual e interactivo. Muchos enlaces usan `href="#"` porque representan destinos pendientes de integración con el sitio real.

---

## Índice

- [Cómo visualizar el proyecto](#cómo-visualizar/revisar-el-proyecto)
- [Páginas disponibles](#páginas-disponibles)
- [Tecnologías utilizadas](#tecnologías-utilizadas)
- [Estructura del proyecto](#estructura-del-proyecto)
- [Arquitectura CSS](#arquitectura-css)
- [Arquitectura JavaScript](#arquitectura-javascript)
- [Contenido de las páginas](#contenido-de-las-páginas)
- [Megamenú](#megamenú)
- [Responsive](#responsive)
- [Recursos y assets](#recursos-y-assets)
- [Estado actual y límites](#estado-actual-y-límites)

---

## Cómo visualizar/revisar el proyecto

El proyecto puede visualizarse en línea desde su publicación en GitHub Pages: https://sara-ledesma.github.io/ULL-website/

Y de forma secundaria, como 'back-up', también en línea a través del dominio personal: https://www.saraledesma.net

Siempre se puede explorar y revisar todos los archivos que conforman el proyecto a través del repositorio de GitHub: https://github.com/sara-ledesma/ULL-website

---

## Páginas disponibles

| Archivo | Página | Contenido principal |
|---|---|---|
| `index.html` | Inicio | Header, hero, menú rápido, oferta educativa, carrusel de proyectos, promoción interna, misión, agenda, noticias y footer |
| `estudios.html` | Másteres universitarios | Header, hero, menú rápido, desplegable de información, listados de másteres por ramas, promoción interna y footer |
| `detalle.html` | Desarrollo Regional | Header, hero, menú rápido, presentación, datos académicos, acordeón informativo, profesorado, proyectos, CTA y footer |

Las tres páginas comparten:

- cabecera institucional;
- navegación principal (secciones);
- Megamenú;
- logo y re-branding;
- footer;

### Navegación entre prototipos

- El logo vuelve a `index.html`.
- `.Button-xl` etiquetado como 'Másteres' en `.Offer-nav` y `.Link-m` etiquetado como 'Másteres' en `.Header-main-menu` enlazan directamente con `estudios.html`.
- Los `.Navigation-link` etiquetados 'Másteres' y 'Desarrollo Regional' en `estudios.html` y `detalle.html` enlazan directamente con sus respectivas páginas.
- `estudios.html` y `detalle.html` contienen enlaces directos a la sección de Estudios en la cabecera y el Megamenú a través de `.Nav--studies`.
- `#Top-button`, enlazado en `.Back-top`, permite volver al inicio de la página.
- El resto de destinos principales sigue usando `href="#"` como marcador de navegación pendiente.

---

## Tecnologías utilizadas

- HTML5 semántico.
- CSS3 con variables, Grid, Flexbox, media queries y nesting CSS.
- JavaScript vanilla, sin librerías externas.
- WebP para imágenes rasterizadas.
- SVG para iconos.
- WOFF2 para tipografías locales.
- Metadatos SEO básicos, Open Graph y Twitter/X.
- Diseño responsive de escritorio, tablet y móvil.

No hay:

- Node.js;
- npm;
- bundler;
- framework JavaScript;
- compilador CSS;
- API;
- base de datos;
- backend;
- sistema de autenticación.

---

## Estructura del proyecto

```text
ULL-website/
├── index.html
├── estudios.html
├── detalle.html
├── README.md
├── css/
│   ├── biblioteca.css
│   ├── index.css
│   ├── estudios.css
│   └── detalle.css
├── js/
│   ├── biblioteca.js
│   ├── index.js
│   ├── estudios.js
│   └── detalle.js
├── fonts/
│   ├── inter-tight/
│   ├── montserrat/
│   └── special-gothic-expanded-one/
└── assets/
    ├── art/
    ├── estudios/
    ├── icons/
    ├── marca/
    └── media/
```

### Archivos raíz

- `index.html`: página de inicio.
- `estudios.html`: plantilla de listado de estudios.
- `detalle.html`: plantilla de ficha detalle de estudio.
- `README.md`: documentación del proyecto.

---

## Arquitectura CSS

Cada página carga primero `biblioteca.css` y después una hoja específica:

```html
<link rel="stylesheet" href="css/biblioteca.css">
<link rel="stylesheet" href="css/index.css">
```

El mismo patrón se aplica a:

- `estudios.html` → `biblioteca.css` + `estudios.css`
- `detalle.html` → `biblioteca.css` + `detalle.css`

### `css/biblioteca.css`

Es la biblioteca visual común del proyecto. Contiene:

- reset/normalización;
- variables de color;
- variables tipográficas;
- `@font-face`;
- componentes comunes;
- cabecera;
- megamenú;
- footer;
+ estilos responsive comunes.

### `css/index.css`

Estilos específicos de la página de inicio:

- Hero;
- Quickmenu;
- Portfolio;
- Promo;
- Mission;
- Agenda;
- Blog;
+ Estilos responsive correspondientes.

### `css/estudios.css`

Estilos específicos de la página de estudios:

- Hero;
- Quickmenu;
- Action-btns;
- Branch;
- Promo;
+ Estilos responsive correspondientes.

### `css/detalle.css`

Estilos específicos de la ficha de máster:

- Hero;
- Quickmenu;
- Body;
- Proff;
- Works;
- Inspo
+ Estilos responsive correspondientes.

### Enfoque de estilos

Las clases siguen una nomenclatura SUIT-like:

```text
Header-main-wrapper
Megamenu-column-title
Card-b--study
Button-m--secondary
Accordion-section.isOpen
```

La estructura CSS usa nesting CSS, por lo que los estilos específicos se cargan después de la biblioteca común, lo que permite sobrescribir reglas globales cuando sea necesario.

---

## Arquitectura JavaScript

Cada página carga primero `biblioteca.js` y después su script específico:

```html
<script src="js/biblioteca.js" defer></script>
<script src="js/index.js" defer></script>
```

Todos los scripts usan `'use strict'` y IIFEs (`(()=>{})()`) para evitar contaminar el ámbito global.

### `js/biblioteca.js`

Controla el Megamenú y la ruta de navegación:

- click en enlaces principales con la asignación de `isActive` al enlace seleccionado;
- apertura de `.Header-megamenu` con la asignación de `isOpen`;
- mostrar la sección `.Megamenu-section` correspondiente con la asignación de `isVisible`;
- cierre mediante `.Header--close`;
- apertura en menos de 1200px mediante `.Header--hambur`;
- vuelta a `.Header-main-menu` mediante `.Header--back`;
- apertura de la sección Estudios desde `.Nav--studies`.

### `js/index.js`

Controla el carrusel de `.Proyects`:

- calcula el ancho total del wrapper;
- configura las columnas según el número de tarjetas;
- avanza a la siguiente tarjeta;
- retrocede;
- adecúa el contador;
- gestiona una barra de estado animada;
- aplica un temporizador automático de 7 segundos;
- pausa el temporizador al pasar el cursor por encima;
- reanuda el temporizador al salir.

### `js/estudios.js`

Controla el desplegable de información:

- alterna `isActive` en el icono;
- alterna `isOpen` en `.Drop-info`;
- permite abrir/cerrar el bloque desde `.Btns--drop`.

### `js/detalle.js`

Controla el acordeón:

- recoge los botones `.Button-m`;
- recoge las secciones `.Accordion-section`;
- recoge los iconos `.Icon-m`;
- elimina estados activos;
- activa el botón seleccionado;
- abre la sección correspondiente;
- rota el icono asociado.

---

## Contenido de cada página

### `index.html` — Inicio

La página incluye:

- Cabecera y Megamenú;
- Hero;
- Menú rápido;
- Portafolio:
    - Oferta educativa;
    - Carroussel de proyectos;
- Promoción interna;
- Misión;
- Agenda;
- Blog;
- Footer.

### `estudios.html` — Másteres universitarios

La página incluye:

- Cabecera y Megamenú;
- Hero;
- Menú rápido;
- Botones de acción;
- Listado de estudios por ramas:
  - Galería de Artes y Humanidades;
  - Galería de Ciencias exactas y naturales;
  - Galería de Ciencias de la salud;
  - Galería de Ciencias sociales y jurídicas;
  - Galería de Ingeniería y Arquitectura.
- CTA;
- Footer.

### `detalle.html` — Desarrollo Regional

La página incluye:

- Cabecera y Megamenú;
- Hero;
- Menú rápido;
- Cuerpo de página:
    - Presentación;
    - Datos académicos;
    - Acordeón:
        - Objetivos;
        - ¿A quién va dirigido?;
        - Salidas profesionales;
- Profesorado;
- Trabajos finales;
- CTA;
- Footer.

---

## Megamenú

El Megamenú está presente en las tres páginas y contiene cinco secciones/áreas:

1. Universidad;
2. Estudios;
3. Investigación;
4. Internacional;
5. Vida universitaria.

Cada área tiene:

- 4 columnas de enlaces;
- promoción interna temática a la sección;
- imagen estilizada (re-branding);

### Estados CSS

- `.Header-megamenu.isOpen`: muestra el Megamenú.
- `.Megamenu-section.isVisible`: muestra la sección seleccionada.
- `.Header-menu-link.isActive`: marca la sección activa.
- `.Header--close.isActive`: muestra el botón de cierre.
- `.Header--hambur.isActive`: muestra el botón de menú móvil.
- `.Header-main-menu.isOpen`: muestra el menú principal en móvil.
- `.Header--back.isActive`: muestra el botón de volver atrás en el menú móvil.

### Inclusión de scroll vertical en pantallas pequeñas (uso de IA)

En pantallas de 1200 px o menos, anteriormente `.Header-megamenu` quedaba cortado. Para solucionarlo tras quedarnos atascados, se recurrió la IA de Visual Studio Code, Visual Studio Copilot, específicamente al modelo Copilot Fusion. 

La solución inciial ofrecida incluía mejoras de código que no se referían específicamente al problema consultado en un principio, por lo que estas no se incluyeron. Es decir, se analizó primeramente el código generado antes de permitir que el modelo ejecutara su comando para poder sobre-escribir el código original y aplicar la solución solicitada.

En resumen, el problema se entendió como un fallo al no delimitar una la para poder realizar el scroll vertical, una solución bastante común en dispositivos móviles para menús de navegaicón muy extensos. Entonces, `.Header-megamenu` calcula la altura disponible:

```css
height: 100vh;
max-height: calc(100vh - 8rem);
margin-top: 8rem;
overflow: hidden;
```

Su sección interna ocupa esa altura disponible:

```css
.Megamenu-section {
    min-height: 0;
    height: 100%;
    overflow: hidden;
}
```

Y el scroll se aplica al contenido interno:

```css
.Megamenu-main {
    overflow-x: hidden;
    overflow-y: auto;
    overscroll-behavior: contain;
}
```

Así, la contenedora madre limita la ventana del menú y `.Megamenu-main` recibe el desplazamiento vertical. Cuando el contenido supera la altura disponible, el usuario puede hacer scroll dentro del Megamenú sin que recorte vertical.

`overscroll-behavior: contain` evita que el gesto de scroll que realiza el usuario pase a hacer scroll en todo la página al llegar al final del Megamenú.

El botón `.Header--back` queda fuera de `.Megamenu-main`, por lo que permanece disponible mientras se desplaza el contenido (priorizando para una accesibilidad más rápida).

---

## Responsive

Los breakpoints principales son:

- `1440px`;
- `1200px`;
- `768px`;
- `480px`.

### Comportamiento por ancho

- Más de 1440 px: navegación/estructura amplia (comprobado hasta un ancho interpretado a través del 70% de ZOOM en el navegador).
- 1440 px o menos: navegación/estructura estándar (basada en el diseño original de la PEC #3).
- 1200 px o menos: Megamenú limitado a la altura disponible y scroll interno.
- 768 px o menos: menú móvil, columnas más estrechas y componentes apilados.
- 480 px o menos (mínimo 400px): contenido a una columna, imágenes y promociones ajustadas.

El diseño se basa en unidades relativas (`rem`) y variables tipográficas, aunque también conserva medidas en `px` para breakpoints y ajustes específicos demasiado pequeños (ej.: 3px).

---

## Recursos y assets

### Imágenes WebP

El proyecto contiene 55 archivos WebP:

| Carpeta | Uso |
|---|---|
| `assets/art/` | Ilustraciones de Hero, biblioteca, escuela y Megamenú |
| `assets/estudios/` | Ilustraciones de las ramas y másteres |
| `assets/marca/` | Favicon y logo blanco ULL |
| `assets/media/` | Fotografías de noticias, proyectos, eventos, profesorado y contenido editorial |

### Imágenes estilizadas de Hero y Megamenú

`assets/art/` contiene 8 imágenes:

- `biblioteca-universitaria.webp`
- `escuela-tecnología.webp`
- `hero-detalle.webp`
- `megamenu-inter.webp`
- `megamenu-life.webp`
- `megamenu-research.webp`
- `megamenu-study.webp`
- `megamenu-uni.webp`

### Imágenes inspiracionales / Uso solo para estudios

`assets/estudios/` contiene 20 ilustraciones para másteres y ramas de conocimiento:

- Astrofísica;
- Biodiversidad;
- Matemáticas;
- Nanociencia molecular;
- Química;
- Cultura;
- Filosofía;
- Género;
- Religión;
- Ciberseguridad;
- Videojuegos;
- Biomedicina;
- Cuidados;
- Tropicales;
- Abogacía;
- Análisis aplicado;
- Bioética;
- Desarrollo Regional;
- Recursos Humanos;
- Turismo.

### Imágenes editoriales y fotografías

`assets/media/` incluye 25 imágenes editoriales y fotografías, con variantes responsive (source sets) para algunos casos:

- `dia-agricultura000.webp`
- `dia-agricultura400.webp`
- `dia-agricultura480.webp`
- `dia-corazon768.webp`
- `dia-corazon1200.webp`
- `dia-corazon1440.webp`
- `carlos-fernandez.webp`
- `flora-diaz.webp`
- `francisco-doniz.webp`
- `hierro-conferencia.webp`
- `jornada-sexualidad.webp`
- `living-lab.webp`
- `olga-gonzalez.webp`
- `omg-tfg.webp`
- `petite-lorena.webp`
- `proyecto-conservacion.webp`
- `proyecto-informatica.webp`
- `proyecto-logopedia.webp`
- `proyecto-nutricion.webp`
- `proyecto-regional.webp`
- `raquel-martin.webp`
- `rocio-peña.webp`
- `sahara-libro.webp`
- `tfm-desarrollo-regional400.webp`
- `tfm-desarrollo-regional480.webp`

### Iconos SVG

`assets/icons/` contiene 17 iconos:

- flechas;
- menú;
- búsqueda;
- cruz;
- información;
- redes sociales;
- cielo azul.

Los iconos se referencian desde HTML mediante `<svg><use href="#..."></use></svg>` o como archivos independientes, dependiendo de la necesidad de cada componente, su uso y peso.

### Marca

`assets/marca/` contiene:

- `favicon.webp`;
- `logo-blanco.webp`.

Aunque los colores y tipografías utilizadas en este proyecto forman parte del re-branding, la marca ULL original se respeta mediante su logo.

### Tipografías utilizadas

`fonts/` contiene 19 archivos WOFF2:

- Inter Tight: pesos 300, 400, 500, 600 y variantes italic;
- Montserrat: pesos 300, 400, 500, 600, 700 y variantes italic;
- Special Gothic Expanded One: peso regular.

Las tipografías se cargan mediante `@font-face` desde `biblioteca.css`.

## Estado actual y límites

### Estado funcional

- Las tres páginas cargan correctamente su CSS/JS comunes y específicos.
- El Megamenú abre/cierra secciones.
- El menú móvil cambia estados.
- El carrusel avanza, retrocede y rota automáticamente.
- El desplegable abre/cierra información.
- El acordeón cambia de sección.
- El Megamenú permite scroll vertical interno en pantallas pequeñas.
- Las imágenes están organizadas por función.
- Las tipografías están disponibles localmente.

### Limitaciones conocidas

- No existe una integración con CMS.
- No existe un backend.
- No existe una función de búsqueda real.
- No existe una selección de idioma funcional.
- No se ha implementado un acceso real a servicios externos.
- Los datos son contenido 'mock-up'.

### Recomendaciones futuras

- Sustituir `href="#"` por rutas reales.
- Añadir accesibilidad más medidas de accesibilidad y navegación alternativa.
- Si el proyecto es validado para producirse, debe complementarse con la creación de otro en algún programa de diseño UX/UI.
- Dado que la institución utiliza un CMS, el prototipo debería integrarse en dicho sistema para que los contenidos sean dinámicos y gestionables.
