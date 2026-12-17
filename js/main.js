
$(document).ready(function() {
    // Plugin bxSlider: crea el carrusel de equipos y paginas oficiales.
    if ($('.slider-doomsday').length > 0) {
        $('.slider-doomsday').bxSlider({
            mode: 'horizontal',
            auto: false,
            controls: true,
            pager: true,
            speed: 500,
            adaptiveHeight: true,
            infiniteLoop: true
        });
    }

    // Plugin jQuery Validate: valida el formulario de registro de fans.
    if ($('#registro-fans').length > 0) {
        $('#registro-fans').validate({
            submitHandler: function(form) {
                // Plugin SweetAlert2: muestra una confirmacion visual al enviar.
                Swal.fire({
                    icon: 'success',
                    title: 'Registro completado',
                    text: 'Formulario validado correctamente. Esta demostración no almacena datos.',
                    confirmButtonText: 'Aceptar'
                });

                form.reset();
            }
        });
    }
});
