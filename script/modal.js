/* ============================================================
   MODAL DE PRODUCTO
   Muestra el detalle de una card y administra el foco.
   ============================================================ */

function abrirModal(producto, botonOrigen) {
    var overlay = document.getElementById('modalOverlay');
    if (!overlay) {
        return;
    }

    // Guardamos el producto y el botón que abrió el modal.
    overlay._producto = producto;
    overlay._origen = botonOrigen;

    document.getElementById('modalImagen').src = resolverImagen(producto.image);
    document.getElementById('modalImagen').alt = producto.alt;
    document.getElementById('modalCategoria').textContent = producto.category;
    document.getElementById('modalTitulo').textContent = producto.title;
    document.getElementById('modalDescripcion').textContent = producto.description;
    document.getElementById('modalPrecio').textContent = formatearPrecio(producto.price, producto.moneda);

    overlay.hidden = false;
    document.getElementById('modalCerrar').focus();
}

function cerrarModal() {
    var overlay = document.getElementById('modalOverlay');
    if (!overlay) {
        return;
    }

    overlay.hidden = true;

    if (overlay._origen) {
        overlay._origen.focus();
    }
}

document.addEventListener('DOMContentLoaded', function () {
    var overlay = document.getElementById('modalOverlay');
    if (!overlay) {
        return;
    }

    var botonCerrar = document.getElementById('modalCerrar');
    var botonAgregar = document.getElementById('modalAgregar');

    botonCerrar.addEventListener('click', function () {
        cerrarModal();
    });

    // Clic en el fondo oscuro (fuera del contenido) cierra el modal.
    overlay.addEventListener('click', function (evento) {
        if (evento.target === overlay) {
            cerrarModal();
        }
    });

    botonAgregar.addEventListener('click', function () {
        if (overlay._producto) {
            agregarAlCarrito(overlay._producto);
        }
    });

    document.addEventListener('keydown', function (evento) {
        if (overlay.hidden) {
            return;
        }

        if (evento.key === 'Escape') {
            cerrarModal();
            return;
        }

        // Trampa de foco simple: Tab y Shift+Tab recorren solo los botones del modal.
        if (evento.key === 'Tab') {
            var botones = overlay.querySelectorAll('button');
            var primero = botones[0];
            var ultimo = botones[botones.length - 1];

            if (evento.shiftKey && document.activeElement === primero) {
                evento.preventDefault();
                ultimo.focus();
            } else if (!evento.shiftKey && document.activeElement === ultimo) {
                evento.preventDefault();
                primero.focus();
            }
        }
    });
});
