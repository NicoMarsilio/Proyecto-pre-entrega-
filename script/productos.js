/* ============================================================
   PRODUCTOS
   Catálogo local, conexión con FakeStore API y armado de cards.
   ============================================================ */

const URL_API = 'https://fakestoreapi.com/products/category/electronics';

const productosLocales = [
    {
        id: 'local-1',
        title: 'Auriculares Aura Pro',
        category: 'Auriculares',
        price: 45999,
        image: 'img/productos/p1.jpg',
        alt: 'Auriculares inalámbricos Aura Pro en color negro',
        description: 'Auriculares inalámbricos con cancelación de ruido y hasta 30 horas de batería.',
        moneda: 'ARS'
    },
    {
        id: 'local-2',
        title: 'Smartwatch Pulse 2',
        category: 'Smartwatches',
        price: 89999,
        image: 'img/productos/p2.jpg',
        alt: 'Smartwatch Pulse 2 con correa negra',
        description: 'Reloj inteligente con monitor de actividad, notificaciones y correa deportiva.',
        moneda: 'ARS'
    },
    {
        id: 'local-3',
        title: 'Parlante Bolt 360',
        category: 'Parlantes',
        price: 64500,
        image: 'img/productos/p3.jpg',
        alt: 'Parlante Bluetooth portátil Bolt 360',
        description: 'Parlante Bluetooth portátil con sonido envolvente y resistencia al agua.',
        moneda: 'ARS'
    },
    {
        id: 'local-4',
        title: 'Notebook Vertex 15',
        category: 'Notebooks',
        price: 899999,
        image: 'img/productos/p4.jpg',
        alt: 'Notebook Vertex 15 con teclado retroiluminado',
        description: 'Notebook de 15 pulgadas con procesador rápido y teclado retroiluminado.',
        moneda: 'ARS'
    },
    {
        id: 'local-5',
        title: 'Teléfono Nova X',
        category: 'Teléfonos',
        price: 749999,
        image: 'img/productos/p5.jpg',
        alt: 'Teléfono Nova X con pantalla encendida',
        description: 'Teléfono con pantalla amplia, cámara de alta resolución y gran autonomía.',
        moneda: 'ARS'
    },
    {
        id: 'local-6',
        title: 'Teclado Mecánico K87',
        category: 'Teclados',
        price: 78900,
        image: 'img/productos/p6.jpg',
        alt: 'Teclado mecánico K87 con luces RGB',
        description: 'Teclado mecánico compacto con switches suaves e iluminación RGB.',
        moneda: 'ARS'
    },
    {
        id: 'local-7',
        title: 'Mouse Gamer Raptor',
        category: 'Mouses',
        price: 42300,
        image: 'img/productos/p7.jpg',
        alt: 'Mouse gamer Raptor con iluminación lateral',
        description: 'Mouse gamer con sensor de alta precisión e iluminación lateral.',
        moneda: 'ARS'
    },
    {
        id: 'local-8',
        title: 'Monitor UltraView 27',
        category: 'Monitores',
        price: 329999,
        image: 'img/productos/p8.jpg',
        alt: 'Monitor UltraView de 27 pulgadas sobre el escritorio',
        description: 'Monitor de 27 pulgadas con imagen nítida y bordes delgados.',
        moneda: 'ARS'
    }
];

function obtenerProductos() {
    return fetch(URL_API)
        .then(function (response) {
            if (!response.ok) {
                throw new Error('No se pudo obtener el catálogo');
            }
            return response.json();
        })
        .then(function (datos) {
            return datos.map(function (producto) {
                return {
                    id: 'api-' + producto.id,
                    title: producto.title,
                    category: producto.category,
                    price: producto.price,
                    image: producto.image,
                    alt: producto.title,
                    description: producto.description,
                    moneda: 'USD'
                };
            });
        })
        .catch(function () {
            mostrarToast('No pudimos conectar con la API, mostramos el catálogo local', 'error');
            return productosLocales;
        });
}

function crearCardProducto(producto) {
    return '<article class="product">' +
        '<img src="' + escaparHTML(resolverImagen(producto.image)) + '" alt="' + escaparHTML(producto.alt) + '" width="300" height="300">' +
        '<div class="product-description">' +
            '<span>' + escaparHTML(producto.category) + '</span>' +
            '<h3>' + escaparHTML(producto.title) + '</h3>' +
            '<p class="product-price">' + escaparHTML(formatearPrecio(producto.price, producto.moneda)) + '</p>' +
            '<div class="product-actions">' +
                '<button type="button" class="btn btn-small" data-accion="agregar" data-id="' + escaparHTML(producto.id) + '">Agregar</button>' +
                '<button type="button" class="btn btn-small btn-outline" data-accion="detalle" data-id="' + escaparHTML(producto.id) + '">Ver detalle</button>' +
            '</div>' +
        '</div>' +
    '</article>';
}

function renderizarProductos(lista, contenedor) {
    if (!contenedor) {
        return;
    }

    contenedor._productos = lista;

    if (lista.length === 0) {
        contenedor.innerHTML = '<p class="status-message" role="status">No encontramos productos.</p>';
    } else {
        contenedor.innerHTML = lista.map(crearCardProducto).join('');
    }

    if (contenedor.dataset.delegado === 'true') {
        return;
    }
    contenedor.dataset.delegado = 'true';

    // Delegación: un único listener en el contenedor detecta qué botón se tocó.
    contenedor.addEventListener('click', function (evento) {
        var boton = evento.target.closest('[data-accion]');
        if (!boton) {
            return;
        }

        var accion = boton.getAttribute('data-accion');
        var id = boton.getAttribute('data-id');
        var producto = contenedor._productos.find(function (item) {
            return item.id === id;
        });

        if (!producto) {
            return;
        }

        if (accion === 'agregar') {
            agregarAlCarrito(producto);
        }

        if (accion === 'detalle') {
            abrirModal(producto, boton);
        }
    });
}
