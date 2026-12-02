# ⚡ Electro Online

Sitio de e-commerce de una tienda ficticia de electrónica, desarrollado con HTML, CSS y JavaScript como proyecto final del curso de Front-End.

## Tech Stack

- **HTML5** semántico (`header`, `nav`, `main`, `section`, `article`, `footer`, `table`, `address`)
- **CSS3** puro (Flexbox, Grid, Media Queries, `background-image` y `linear-gradient`)
- **JavaScript** en archivos separados, sin librerías ni frameworks
- **FakeStore API** para el catálogo de electrónica, con respaldo local si falla la conexión
- **localStorage y sessionStorage** para el carrito y los datos del formulario
- **Google Fonts** — familia única: [Sora](https://fonts.google.com/specimen/Sora)
- **Font Awesome 6** por CDN (íconos de carrito, estrellas y redes sociales)
- **Formspree** para el formulario de contacto

## Estructura

```
pre-entrega/
├── index.html
├── styles.css
├── README.md
├── pages/
│   ├── tienda.html
│   ├── contacto.html
│   └── carrito.html
├── estilos/
│   ├── tienda.css
│   ├── contacto.css
│   └── carrito.css
├── script/
│   ├── carritoStorage.js
│   ├── toast.js
│   ├── script.js
│   ├── productos.js
│   ├── modal.js
│   ├── index.js
│   ├── tienda.js
│   ├── carrito.js
│   ├── contactoStorage.js
│   └── contactoValidacion.js
└── img/
    ├── logo1.png
    ├── hero4.jpg
    ├── portada1.jpg
    ├── v1.mp4
    ├── productos/
    ├── banner/
    ├── people/
    └── pay/
```

## JavaScript

- `carritoStorage.js`: carrito en localStorage, contador, totales, formato de precios y helpers de seguridad.
- `toast.js`: aviso flotante reutilizable para confirmaciones y errores.
- `script.js`: comportamiento común de todas las páginas y validación del newsletter.
- `productos.js`: catálogo local, conexión con la API y creación de las cards.
- `modal.js`: detalle del producto con cierre por botón, fondo y tecla Escape.
- `index.js`: muestra los 4 productos destacados del home.
- `tienda.js`: buscador, orden y cantidad de resultados del catálogo.
- `carrito.js`: tabla dinámica, cantidades, cupón, totales y compra simulada.
- `contactoStorage.js`: guarda y restaura los datos del formulario de contacto.
- `contactoValidacion.js`: valida nombre, correo, asunto y mensaje antes de enviar.

## API

El catálogo se obtiene de **FakeStore API** (`https://fakestoreapi.com/products/category/electronics`). Si la petición falla, se muestra un toast de error y se usa el arreglo local de 8 productos, con precios en pesos, para que la tienda siga funcionando sin internet.

## Features

- Cabecera y lista de navegacion compartidas en todas las páginas, con menú que se reorganiza solo con Media Queries.
- Hero con `background-image` + `linear-gradient` y enlace "Comprar".
- Productos dinamicos en Flexbox (4, 3, 2 y 1 por fila segun el ancho de pantalla).
- Buscador por título y orden por relevancia, precio o nombre en la tienda.
- Modal accesible con detalle, categoría, descripción, precio y botón para agregar.
- Carrito persistente con localStorage: agregar, cambiar cantidad, eliminar, vaciar y totales en tiempo real.
- Cupón **ELECTRO10** con 10 % de descuento y compra simulada con resumen final.
- Reseñas en CSS Grid de 3 columnas (2 y 1 en pantallas chicas).
- Banner promocional con imagen de fondo y degradado.
- Video local (`img/v1.mp4`) y mapa de Google Maps con `loading="lazy"`.
- Newsletter con validación de correo en todas las páginas.
- Formulario de contacto con Formspree y validación propia con mensajes por campo.
- Accesibilidad: `alt` en imágenes, `title` en iframes, `aria-hidden` en íconos, `scope` en encabezados de tabla, skip-link, `:focus-visible`, `aria-current`, `aria-live`, modal con foco controlado y un solo `<h1>` por página.
- SEO: `title` y `meta description` por página, `meta author`, `theme-color`, favicon con emoji y etiquetas Open Graph.


## Vistas

| Sección | Descripción |
|---|---|
| Home (`index.html`) | Hero, 4 productos destacados, banner, video, reseñas, newsletter y footer |
| Tienda (`pages/tienda.html`) | Cabecera con imagen, buscador, orden y catálogo dinámico |
| Contacto (`pages/contacto.html`) | Formulario validado con Formspree, equipo, mapa y newsletter |
| Carrito (`pages/carrito.html`) | Tabla dinámica, cupón, totales, compra simulada y newsletter |

## Author

**Nicolas Marsilio** — estudiante del curso de Front-End, comisión **26238**.

Sitio publicado: [https://github.com/NicoMarsilio]