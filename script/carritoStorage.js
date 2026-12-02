/* ============================================================
   CARRITO - ALMACENAMIENTO
   Lee, guarda y modifica el carrito en localStorage.
   ============================================================ */

const CLAVE_CARRITO = 'carritoDeCompras';

function obtenerCarrito() {
    try {
        var datos = localStorage.getItem(CLAVE_CARRITO);
        var carrito = datos ? JSON.parse(datos) : [];
        if (!Array.isArray(carrito)) {
            return [];
        }
        return carrito;
    } catch (error) {
        return [];
    }
}

function guardarCarrito(carrito) {
    try {
        localStorage.setItem(CLAVE_CARRITO, JSON.stringify(carrito));
    } catch (error) {
        mostrarToast('No se pudo guardar el carrito', 'error');
    }
    actualizarContador();
}

function agregarAlCarrito(producto) {
    var carrito = obtenerCarrito();

    // Regla de moneda: no se mezclan pesos y dólares en el mismo carrito.
    if (carrito.length > 0 && carrito[0].moneda !== producto.moneda) {
        mostrarToast('Tu carrito tiene productos en otra moneda. Vacialo para continuar.', 'error');
        return;
    }

    var existente = carrito.find(function (item) {
        return item.id === producto.id;
    });

    if (existente) {
        existente.cantidad = existente.cantidad + 1;
    } else {
        carrito.push({
            id: producto.id,
            title: producto.title,
            price: producto.price,
            image: producto.image,
            alt: producto.alt,
            moneda: producto.moneda,
            cantidad: 1
        });
        mostrarToast(producto.title + ' agregado al carrito');
    }

    guardarCarrito(carrito);
}

function eliminarDelCarrito(id) {
    var carrito = obtenerCarrito().filter(function (item) {
        return item.id !== id;
    });
    guardarCarrito(carrito);
}

function cambiarCantidad(id, cantidad) {
    var carrito = obtenerCarrito();
    var producto = carrito.find(function (item) {
        return item.id === id;
    });
    if (producto) {
        producto.cantidad = cantidad;
        guardarCarrito(carrito);
    }
}

function vaciarCarrito() {
    guardarCarrito([]);
}

function contarProductos() {
    var carrito = obtenerCarrito();
    return carrito.reduce(function (total, item) {
        return total + item.cantidad;
    }, 0);
}

function calcularTotal() {
    var carrito = obtenerCarrito();
    return carrito.reduce(function (total, item) {
        return total + item.price * item.cantidad;
    }, 0);
}

function formatearPrecio(valor, moneda) {
    try {
        return new Intl.NumberFormat('es-AR', {
            style: 'currency',
            currency: moneda || 'ARS'
        }).format(valor);
    } catch (error) {
        return '$ ' + valor;
    }
}

function escaparHTML(texto) {
    return String(texto)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function resolverImagen(ruta) {
    if (!ruta) {
        return '';
    }
    if (ruta.indexOf('http') === 0) {
        return ruta;
    }
    return (document.body.dataset.base || '') + ruta;
}

function actualizarContador() {
    var total = contarProductos();
    var contador = document.getElementById('cartCount');
    var enlace = document.querySelector('.main-nav a[href$="carrito.html"]');

    if (contador) {
        contador.textContent = total;
    }

    if (enlace) {
        enlace.setAttribute('aria-label', 'Carrito, ' + total + ' ' + (total === 1 ? 'producto' : 'productos'));
    }
}

// Refleja en esta pestaña los cambios hechos desde otra pestaña.
window.addEventListener('storage', actualizarContador);
