document.addEventListener('DOMContentLoaded', () => {
    // 1. OBTENER ELEMENTOS DEL HTML
    const searchInput = document.getElementById('searchInput');
    const mesas = document.querySelectorAll('.mesa-card');

    // 2. ESCUCHAR CUANDO EL USUARIO ESCRIBE
    searchInput.addEventListener('input', () => {
        const busqueda = searchInput.value.toLowerCase().trim();

        // 3. REVISAR CADA MESA PARA FILTRAR Y RESALTAR
        mesas.forEach(mesa => {
            const todosLosInvitados = mesa.getAttribute('data-guests');
            const nombres = mesa.querySelectorAll('li');
            let encontrado = false;

            // Iteramos sobre los nombres para verificar si alguno coincide
            nombres.forEach(nombre => {
                const textoOriginal = nombre.textContent.trim();
                const textoMinusculas = textoOriginal.toLowerCase();

                // Restaurar el texto original de cada nombre
                nombre.innerHTML = textoOriginal;

                // Si se encuentra la búsqueda en este nombre, se marca como encontrado
                if (textoMinusculas.includes(busqueda) && busqueda !== '') {
                    encontrado = true;

                    // Resaltar la coincidencia
                    const regex = new RegExp(`(${busqueda})`, 'gi');
                    nombre.innerHTML = textoOriginal.replace(regex, '<span class="highlight">$1</span>');
                }
            });

            // 4. MOSTRAR U OCULTAR LA MESA COMPLETA
            if (encontrado || busqueda === '') {
                mesa.style.display = 'block'; // Mostrar la mesa si hay una coincidencia o si la búsqueda está vacía
            } else {
                mesa.style.display = 'none';  // Ocultar la mesa si no se encuentra el nombre
            }
        });
    });
});