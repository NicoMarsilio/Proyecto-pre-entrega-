/* ============================================================
   INDEX
   Carga los productos y muestra solo los 4 destacados.
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {
    obtenerProductos().then(function (lista) {
        var contenedor = document.getElementById('productsContainer');
        renderizarProductos(lista.slice(0, 4), contenedor);
    });
});
