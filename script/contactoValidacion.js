/* ============================================================
   CONTACTO - VALIDACIÓN
   Valida los campos antes de enviar el formulario a Formspree.
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {
    var formulario = document.querySelector('.contact-form');
    if (!formulario) {
        return;
    }

    var campos = {
        name: document.getElementById('name'),
        email: document.getElementById('email'),
        subject: document.getElementById('subject'),
        message: document.getElementById('message')
    };
    var regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    function mostrarError(campo, texto) {
        var contenedor = campo.closest('.form-field');
        var error = document.getElementById('error-' + campo.id);

        if (contenedor) {
            contenedor.classList.add('has-error');
        }
        campo.setAttribute('aria-invalid', 'true');
        if (error) {
            error.textContent = texto;
        }
    }

    function limpiarError(campo) {
        var contenedor = campo.closest('.form-field');
        var error = document.getElementById('error-' + campo.id);

        if (contenedor) {
            contenedor.classList.remove('has-error');
        }
        campo.removeAttribute('aria-invalid');
        if (error) {
            error.textContent = '';
        }
    }

    function validarCampo(campo) {
        var valor = campo.value.trim();

        if (campo.id === 'name' && valor.length < 2) {
            mostrarError(campo, 'Ingresá tu nombre (mínimo 2 caracteres).');
            return false;
        }

        if (campo.id === 'email' && !regexCorreo.test(valor)) {
            mostrarError(campo, 'Ingresá un correo electrónico válido.');
            return false;
        }

        if (campo.id === 'subject' && valor === '') {
            mostrarError(campo, 'Ingresá un asunto.');
            return false;
        }

        if (campo.id === 'message' && valor.length < 10) {
            mostrarError(campo, 'Contanos un poco más (mínimo 10 caracteres).');
            return false;
        }

        limpiarError(campo);
        return true;
    }

    var listaCampos = [campos.name, campos.email, campos.subject, campos.message];

    listaCampos.forEach(function (campo) {
        if (!campo) {
            return;
        }

        // Validación al salir del campo.
        campo.addEventListener('blur', function () {
            validarCampo(campo);
        });

        // Si el campo tenía error y se corrige, el mensaje desaparece.
        campo.addEventListener('input', function () {
            if (campo.getAttribute('aria-invalid') === 'true') {
                validarCampo(campo);
            }
        });
    });

    formulario.addEventListener('submit', function (evento) {
        evento.preventDefault();

        var primerInvalido = null;

        listaCampos.forEach(function (campo) {
            if (!campo) {
                return;
            }
            if (!validarCampo(campo) && !primerInvalido) {
                primerInvalido = campo;
            }
        });

        if (primerInvalido) {
            primerInvalido.focus();
            return;
        }

        // Solo se borran los datos guardados cuando todo es válido.
        limpiarDatosContacto();
        formulario.submit();
    });
});
