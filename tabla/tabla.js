document.addEventListener("DOMContentLoaded", () => {
    // Llama a la función para cargar libros cuando la página esté lista
    cargarLibros();
});

// Función asíncrona para obtener los datos de Supabase
async function cargarLibros() {
    const tbody = document.getElementById("libros-tbody");
    const totalLibrosEl = document.getElementById("total-libros");
    
    // Muestra estado de carga
    tbody.innerHTML = '<tr><td colspan="6">Cargando libros...</td></tr>';

    // 1. Obtener datos de Supabase
    const { data: libros, error } = await supabase
        .from('libros')
        .select('*') // Obtiene todas las columnas
        .order('titulo', { ascending: true }); // Ordena por título

    if (error) {
        console.error("Error al cargar libros:", error);
        tbody.innerHTML = `<tr><td colspan="6">Error al cargar: ${error.message}</td></tr>`;
        return;
    }

    if (libros.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6">Aún no has añadido ningún libro.</td></tr>';
        totalLibrosEl.textContent = "0";
        return;
    }

    // 2. Si hay datos, limpiar la tabla y renderizar
    tbody.innerHTML = ""; // Limpia el "Cargando..."
    
    libros.forEach((libro, index) => {
        const tr = document.createElement("tr");

        // Mapeo de valores (ajusta 'calificacion' según tu BD)
        const calificacionEstrellas = libro.calificacion 
            ? '★'.repeat(libro.calificacion) + '☆'.repeat(5 - libro.calificacion) 
            : '—';

        tr.innerHTML = `
            <td>${index + 1}</td>
            <td>${libro.titulo}</td>
            <td>${libro.autor}</td>
            <td>${libro.genero}</td>
            <td>${libro.estado}</td>
            <td>${calificacionEstrellas}</td>
        `;
        
        tbody.append(tr);
    });

    // 3. Actualizar el total en el footer
    totalLibrosEl.textContent = libros.length;
}