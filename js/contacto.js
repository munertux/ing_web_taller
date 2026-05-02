(function () {
    var form = document.getElementById('contact-form');
    var status = document.getElementById('form-status');
    if (!form) return;

    form.addEventListener('submit', function (event) {
        event.preventDefault();
        if (!form.checkValidity()) {
            status.textContent = 'Por favor revisa los campos marcados antes de enviar.';
            status.style.color = '#b1342f';
            form.reportValidity();
            return;
        }
        var nombre = form.elements.nombre.value.trim();
        status.style.color = '';
        status.textContent = '¡Gracias, ' + nombre + '! Recibimos tu mensaje y te contactaremos pronto.';
        form.reset();
    });
})();
