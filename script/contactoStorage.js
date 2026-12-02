/* ============================================================
   CONTACTO - PERSISTENCIA
   Guarda y restaura los datos del formulario mientras se escribe.
   ============================================================ */

function limpiarDatosContacto() {
    try {
        localStorage.removeItem('contactoNombre');
        localStorage.removeItem('contactoEmail');
        sessionStorage.removeItem('contactoAsunto');
        sessionStorage.removeItem('contactoMensaje');
    } catch (error) {
        // Si el almacenamiento está bloqueado, no hay datos que borrar.
    }
}

document.addEventListener('DOMContentLoaded', function () {
    var campos = {
        name: document.getElementById('name'),
        email: document.getElementById('email'),
        subject: document.getElementById('subject'),
        message: document.getElementById('message')
    };

    function guardarDato(almacen, clave, valor) {
        try {
            almacen.setItem(clave, valor);
        } catch (error) {
            // El formulario sigue funcionando aunque no se pueda guardar.
        }
    }

    // Paso 1 — Restaurar lo escrito en una visita anterior.
    try {
        if (campos.name) {
            campos.name.value = localStorage.getItem('contactoNombre') || '';
        }
        if (campos.email) {
            campos.email.value = localStorage.getItem('contactoEmail') || '';
        }
        if (campos.subject) {
            campos.subject.value = sessionStorage.getItem('contactoAsunto') || '';
        }
        if (campos.message) {
            campos.message.value = sessionStorage.getItem('contactoMensaje') || '';
        }
    } catch (error) {
        // Si el almacenamiento está bloqueado, los campos quedan vacíos.
    }

    // Paso 2 — Guardar en vivo mientras la persona escribe.
    if (campos.name) {
        campos.name.addEventListener('input', function () {
            guardarDato(localStorage, 'contactoNombre', campos.name.value);
        });
    }

    if (campos.email) {
        campos.email.addEventListener('input', function () {
            guardarDato(localStorage, 'contactoEmail', campos.email.value);
        });
    }

    if (campos.subject) {
        campos.subject.addEventListener('input', function () {
            guardarDato(sessionStorage, 'contactoAsunto', campos.subject.value);
        });
    }

    if (campos.message) {
        campos.message.addEventListener('input', function () {
            guardarDato(sessionStorage, 'contactoMensaje', campos.message.value);
        });
    }
});
