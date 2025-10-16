// Espera a que el DOM esté cargado
document.addEventListener("DOMContentLoaded", () => {
    
    // Referencias a elementos del DOM
    const formBusqueda = document.getElementById("form-busqueda");
    const inputBusqueda = document.getElementById("input-busqueda");
    const resultadosContainer = document.getElementById("resultados-container");
    const mensajeBusqueda = document.getElementById("mensaje-busqueda");

    // Manejador del evento de búsqueda
    formBusqueda.addEventListener("submit", async (e) => {
        e.preventDefault(); // Evita que la página se recargue
        
        const terminoBusqueda = inputBusqueda.value.trim();

        if (terminoBusqueda === "") {
            mensajeBusqueda.textContent = "Por favor, escribe un término de búsqueda.";
            resultadosContainer.innerHTML = ""; // Limpia resultados anteriores
            resultadosContainer.append(mensajeBusqueda);
            return;
        }

        // Muestra un mensaje de carga
        mensajeBusqueda.textContent = "Buscando...";
        resultadosContainer.innerHTML = ""; // Limpia resultados anteriores
        resultadosContainer.append(mensajeBusqueda);

        // Llama a la función que busca en Supabase
        await buscarLibros(terminoBusqueda);
    });

    /**
     * Función para buscar libros en Supabase
     * Utiliza textSearch para buscar en múltiples columnas.
     * DEBES HABILITAR textSearch en tu tabla de Supabase.
     */
    async function buscarLibros(termino) {
        // 'fts' es el nombre que Supabase suele dar a la columna de búsqueda de texto completo (Full-Text Search)
        // Puedes ajustarlo a las columnas que quieras: .or(`titulo.ilike.%${termino}%,autor.ilike.%${termino}%`)
        
        const { data, error } = await supabase
            .from('libros')
            .select()
            .textSearch('fts', termino, {
                type: 'plain' // 'plain' es bueno para búsquedas simples
            }); 

        if (error) {
            console.error("Error en la búsqueda:", error);
            mensajeBusqueda.textContent = `Error al buscar: ${error.message}`;
            resultadosContainer.innerHTML = "";
            resultadosContainer.append(mensajeBusqueda);
            return;
        }

        if (data.length === 0) {
            mensajeBusqueda.textContent = "No se encontraron resultados para tu búsqueda.";
            resultadosContainer.innerHTML = "";
            resultadosContainer.append(mensajeBusqueda);
            return;
        }

        // Si hay resultados, limpia el contenedor y los renderiza
        resultadosContainer.innerHTML = "";
        data.forEach(libro => {
            const item = document.createElement("article");
            item.className = "resultado-item";
            
            // Mapeo de valores (ajusta 'estado' y 'calificacion' según tu BD)
            const calificacionEstrellas = '★'.repeat(libro.calificacion) + '☆'.repeat(5 - libro.calificacion);

            item.innerHTML = `
                <h3>${libro.titulo}</h3>
                <p><strong>Autor:</strong> ${libro.autor}</p>
                <p><strong>Comentarios:</strong> ${libro.comentarios || 'N/A'}</p>
                <p>
                    <span>${libro.genero}</span>
                    <span>${libro.estado}</span>
                    <span>${libro.calificacion ? calificacionEstrellas : 'Sin calificar'}</span>
                </p>
            `;
            resultadosContainer.append(item);
        });
    }
});