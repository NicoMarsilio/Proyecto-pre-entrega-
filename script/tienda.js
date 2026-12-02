/* ============================================================
   TIENDA
   Buscador, orden y cantidad de productos del catálogo.
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {
    var contenedor = document.getElementById('productsContainer');
    var buscador = document.getElementById('buscador');
    var orden = document.getElementById('orden');
    var cantidad = document.getElementById('cantidadProductos');
    var productos = [];

    function aplicarFiltros() {
        // Paso 1 — Copiar el catálogo y filtrar por título.
        var texto = buscador ? buscador.value.trim().toLowerCase() : '';
        var lista = productos.filter(function (producto) {
            return producto.title.toLowerCase().indexOf(texto) !== -1;
        });

        // Paso 2 — Ordenar según la opción elegida.
        var criterio = orden ? orden.value : 'relevancia';

        if (criterio === 'precio-asc') {
            lista.sort(function (a, b) {
                return a.price - b.price;
            });
        } else if (criterio === 'precio-desc') {
            lista.sort(function (a, b) {
                return b.price - a.price;
            });
        } else if (criterio === 'nombre-az') {
            lista.sort(function (a, b) {
                return a.title.localeCompare(b.title, 'es');
            });
        }

        // Paso 3 — Renderizar y actualizar el contador de resultados.
        renderizarProductos(lista, contenedor);

        if (cantidad) {
            if (lista.length === 0) {
                cantidad.textContent = 'No encontramos productos con esa búsqueda';
            } else {
                cantidad.textContent = lista.length + ' productos';
            }
        }
    }

    obtenerProductos().then(function (lista) {
        productos = lista;
        aplicarFiltros();
    });

    if (buscador) {
        buscador.addEventListener('input', aplicarFiltros);
    }

    if (orden) {
        orden.addEventListener('change', aplicarFiltros);
    }
});
