// Espera a que el DOM esté completamente cargado antes de ejecutar el script.
document.addEventListener('DOMContentLoaded', () => {

    // 1. Seleccionar elementos del DOM usando distintos métodos.
    // Usando getElementById para un elemento con ID único.
    const tituloPrincipal = document.getElementById('titulo-principal');

    // Usando querySelector para un elemento con ID o clase.
    const parrafoInfo = document.querySelector('#parrafo-info');

    // Usando querySelectorAll para seleccionar todos los elementos que coinciden con la clase.
    const textosDinamicos = document.querySelectorAll('.texto-dinamico');

    // Seleccionamos el botón para agregarle un evento.
    const botonAccion = document.getElementById('btn-accion');

    // 2. Agregar un "escuchador de eventos" (event listener) al botón.
    botonAccion.addEventListener('click', () => {

        // 3. Cambiar el texto o contenido HTML de los elementos.
        // Usamos textContent para cambiar solo el texto.
        tituloPrincipal.textContent = '¡El DOM ha sido manipulado!';

        // Usamos innerHTML para cambiar el texto y agregar etiquetas HTML.
        parrafoInfo.innerHTML = 'Este párrafo ha sido <strong>modificado</strong> dinámicamente.';

        // Iteramos sobre la lista de elementos para cambiar su contenido individualmente.
        textosDinamicos[0].textContent = '¡Este es el nuevo texto 1!';
        textosDinamicos[1].textContent = '¡Este es el nuevo texto 2!';

        // Ejemplo adicional: cambiar el atributo de una imagen.
        const imagen = document.getElementById('imagen-cambio');
        imagen.src = 'Mal, chau colegio! !!.jpeg';
        imagen.alt = 'Imagen modificada dinámicamente.';
    });

});