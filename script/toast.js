/* ============================================================
   TOAST
   Mensaje breve que aparece abajo de la pantalla y se oculta solo.
   ============================================================ */

function mostrarToast(mensaje, tipo) {
    var toast = document.getElementById('toast');

    // El elemento se crea una sola vez y después se reutiliza.
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'toast';
        toast.className = 'toast';
        toast.setAttribute('role', 'status');
        toast.setAttribute('aria-live', 'polite');
        document.body.appendChild(toast);
    }

    toast.textContent = mensaje;
    toast.classList.remove('toast-error');

    if (tipo === 'error') {
        toast.classList.add('toast-error');
    }

    toast.classList.add('visible');

    if (toast.timeoutId) {
        clearTimeout(toast.timeoutId);
    }

    toast.timeoutId = setTimeout(function () {
        toast.classList.remove('visible');
    }, 3500);
}
