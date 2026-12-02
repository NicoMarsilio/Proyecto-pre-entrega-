/* ============================================================
   CARRITO
   Tabla dinámica, cantidades, cupón, totales y compra simulada.
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {
    var CLAVE_CUPON = 'cuponElectro';
    var cuerpoTabla = document.getElementById('cartBody');
    var resumenCompra = document.getElementById('purchaseSummary');
    var botonVaciar = document.getElementById('clearCartBtn');
    var botonFinalizar = document.getElementById('checkoutBtn');
    var formularioCupon = document.getElementById('couponForm');
    var campoCupon = document.getElementById('coupon');
    var mensajeCupon = document.getElementById('couponMessage');

    function obtenerCupon() {
        try {
            return sessionStorage.getItem(CLAVE_CUPON) === 'ELECTRO10';
        } catch (error) {
            return false;
        }
    }

    function guardarCupon() {
        try {
            sessionStorage.setItem(CLAVE_CUPON, 'ELECTRO10');
        } catch (error) {
            // Si el navegador bloquea sessionStorage, el cupón igual se aplica en esta vista.
        }
    }

    function borrarCupon() {
        try {
            sessionStorage.removeItem(CLAVE_CUPON);
        } catch (error) {
            // Sin sessionStorage no hay nada que borrar.
        }
    }

    function mostrarMensajeCupon(texto, esError) {
        if (!mensajeCupon) {
            return;
        }
        mensajeCupon.textContent = texto;
        mensajeCupon.classList.toggle('is-error', esError);
        mensajeCupon.classList.toggle('is-success', !esError);
    }

    function actualizarTotales(carrito) {
        var moneda = carrito.length > 0 ? carrito[0].moneda : 'ARS';
        var subtotal = carrito.reduce(function (suma, item) {
            return suma + item.price * item.cantidad;
        }, 0);
        var hayCupon = obtenerCupon() && carrito.length > 0;
        var descuento = hayCupon ? subtotal * 0.10 : 0;
        var total = subtotal - descuento;

        var celdaSubtotal = document.getElementById('cartSubtotal');
        var celdaTotalFinal = document.getElementById('cartTotalFinal');
        var celdaTotalTabla = document.getElementById('cartTotal');
        var filaDescuento = document.getElementById('cartDiscount');
        var valorDescuento = document.getElementById('cartDiscountValue');

        if (celdaSubtotal) {
            celdaSubtotal.textContent = formatearPrecio(subtotal, moneda);
        }

        if (filaDescuento) {
            filaDescuento.hidden = !hayCupon;
        }

        if (valorDescuento) {
            valorDescuento.textContent = '-' + formatearPrecio(descuento, moneda);
        }

        if (celdaTotalFinal) {
            celdaTotalFinal.textContent = formatearPrecio(total, moneda);
        }

        if (celdaTotalTabla) {
            celdaTotalTabla.textContent = formatearPrecio(total, moneda);
        }
    }

    function renderizarCarrito() {
        if (!cuerpoTabla) {
            return;
        }

        var carrito = obtenerCarrito();

        // Paso 1 — Carrito vacío: fila informativa y botones deshabilitados.
        if (carrito.length === 0) {
            cuerpoTabla.innerHTML = '<tr><td colspan="6" class="cart-empty">Tu carrito está vacío. <a href="tienda.html">Ir a la tienda</a></td></tr>';
            if (botonVaciar) {
                botonVaciar.disabled = true;
            }
            if (botonFinalizar) {
                botonFinalizar.disabled = true;
            }
            actualizarTotales(carrito);
            return;
        }

        // Paso 2 — Una fila por producto con cantidad y subtotal.
        cuerpoTabla.innerHTML = carrito.map(function (producto) {
            var id = escaparHTML(producto.id);
            var titulo = escaparHTML(producto.title);
            var precio = escaparHTML(formatearPrecio(producto.price, producto.moneda));
            var subtotal = escaparHTML(formatearPrecio(producto.price * producto.cantidad, producto.moneda));

            return '<tr data-id="' + id + '">' +
                '<td><img src="' + escaparHTML(resolverImagen(producto.image)) + '" alt="' + escaparHTML(producto.alt) + '" width="70" height="70"></td>' +
                '<td>' + titulo + '</td>' +
                '<td>' + precio + '</td>' +
                '<td>' +
                    '<label class="label-hidden" for="cantidad-' + id + '">Cantidad de ' + titulo + '</label>' +
                    '<input type="number" class="qty-input" id="cantidad-' + id + '" min="1" max="99" value="' + producto.cantidad + '" data-id="' + id + '" data-anterior="' + producto.cantidad + '">' +
                '</td>' +
                '<td class="subtotal">' + subtotal + '</td>' +
                '<td><button type="button" class="btn-remove" data-id="' + id + '" aria-label="Eliminar ' + titulo + ' del carrito"><i class="fas fa-trash" aria-hidden="true"></i></button></td>' +
                '</tr>';
        }).join('');

        if (botonVaciar) {
            botonVaciar.disabled = false;
        }
        if (botonFinalizar) {
            botonFinalizar.disabled = false;
        }

        actualizarTotales(carrito);
    }

    // Delegación: un solo listener en el tbody escucha los cambios de cantidad.
    cuerpoTabla.addEventListener('change', function (evento) {
        var input = evento.target.closest('.qty-input');
        if (!input) {
            return;
        }

        var id = input.getAttribute('data-id');
        var valor = parseInt(input.value, 10);
        var anterior = parseInt(input.getAttribute('data-anterior'), 10);

        if (isNaN(valor) || valor < 1 || valor > 99) {
            input.value = anterior;
            mostrarToast('La cantidad debe ser un número entre 1 y 99', 'error');
            return;
        }

        cambiarCantidad(id, valor);
        input.setAttribute('data-anterior', valor);

        var carrito = obtenerCarrito();
        var producto = carrito.find(function (item) {
            return item.id === id;
        });
        var fila = input.closest('tr');

        // Actualizamos solo la fila y los totales para no perder el foco.
        if (producto && fila) {
            var celdaSubtotal = fila.querySelector('.subtotal');
            if (celdaSubtotal) {
                celdaSubtotal.textContent = formatearPrecio(producto.price * producto.cantidad, producto.moneda);
            }
        }

        actualizarTotales(carrito);
    });

    // Delegación: un solo listener en el tbody escucha los botones de eliminar.
    cuerpoTabla.addEventListener('click', function (evento) {
        var boton = evento.target.closest('.btn-remove');
        if (!boton) {
            return;
        }

        var id = boton.getAttribute('data-id');
        eliminarDelCarrito(id);
        mostrarToast('Producto eliminado del carrito');
        renderizarCarrito();

        var tituloSeccion = document.querySelector('.cart-section h2');
        if (tituloSeccion) {
            tituloSeccion.focus();
        }
    });

    if (formularioCupon) {
        formularioCupon.addEventListener('submit', function (evento) {
            evento.preventDefault();

            var carrito = obtenerCarrito();
            var codigo = campoCupon ? campoCupon.value.replace(/\s/g, '').toUpperCase() : '';

            if (carrito.length === 0) {
                mostrarMensajeCupon('Agregá productos al carrito antes de aplicar un cupón.', true);
                return;
            }

            if (codigo === 'ELECTRO10') {
                guardarCupon();
                mostrarMensajeCupon('Cupón aplicado: 10% de descuento.', false);
                actualizarTotales(carrito);
            } else {
                mostrarMensajeCupon('El cupón ingresado no es válido.', true);
            }
        });
    }

    if (botonVaciar) {
        botonVaciar.addEventListener('click', function () {
            vaciarCarrito();
            borrarCupon();
            mostrarMensajeCupon('', false);
            renderizarCarrito();
            mostrarToast('Carrito vaciado');
        });
    }

    if (botonFinalizar) {
        botonFinalizar.addEventListener('click', function () {
            var carrito = obtenerCarrito();
            if (carrito.length === 0) {
                return;
            }

            // Paso 1 — Calcular cantidad y total antes de vaciar.
            var cantidad = contarProductos();
            var total = calcularTotal();
            var moneda = carrito[0].moneda;

            if (obtenerCupon()) {
                total = total * 0.90;
            }

            var textoResumen = document.getElementById('purchaseSummaryText');
            if (textoResumen) {
                textoResumen.textContent = 'Compraste ' + cantidad + ' ' + (cantidad === 1 ? 'producto' : 'productos') + ' por un total de ' + formatearPrecio(total, moneda) + '.';
            }

            // Paso 2 — Vaciar, borrar el cupón y mostrar el resumen.
            vaciarCarrito();
            borrarCupon();
            mostrarMensajeCupon('', false);

            if (resumenCompra) {
                resumenCompra.hidden = false;
                resumenCompra.focus();
            }

            renderizarCarrito();
            mostrarToast('¡Gracias por tu compra!');
        });
    }

    renderizarCarrito();
});
