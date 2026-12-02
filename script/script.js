/* ============================================================
   SCRIPT COMÚN
   Comportamiento compartido por todas las páginas.
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {
    // Paso 1 — Mostrar la cantidad guardada en el carrito.
    actualizarContador();

    // Paso 2 — Validar el newsletter de la página.
    var formularios = document.querySelectorAll('.newsletter-form');
    var mensaje = document.getElementById('newsletterMessage');
    var regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    formularios.forEach(function (formulario) {
        formulario.addEventListener('submit', function (evento) {
            evento.preventDefault();

            var campo = formulario.querySelector('input[type="email"]');
            var correo = campo ? campo.value.trim() : '';

            if (correo === '' || !regexCorreo.test(correo)) {
                if (mensaje) {
                    mensaje.textContent = 'Ingresá un correo electrónico válido.';
                    mensaje.classList.add('is-error');
                }
                return;
            }

            if (mensaje) {
                mensaje.textContent = '¡Gracias por suscribirte!';
                mensaje.classList.remove('is-error');
            }
            mostrarToast('¡Gracias por suscribirte!');

            if (campo) {
                campo.value = '';
            }
        });
    });
});
