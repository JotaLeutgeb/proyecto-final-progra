// formulario/formulario.js

document.addEventListener("DOMContentLoaded", () => {
    
    const form = document.querySelector(".form");

    form.addEventListener("submit", async (e) => {
        e.preventDefault(); // Evita el envío tradicional

        // Deshabilita el botón para evitar doble envío
        const submitButton = form.querySelector('button[type="submit"]');
        submitButton.disabled = true;
        submitButton.textContent = "Guardando...";

        // 1. Recolectar datos del formulario
        const formData = new FormData(form);
        const libro = {
            titulo: formData.get('titulo'),
            autor: formData.get('autor'),
            genero: formData.get('genero'),
            estado: formData.get('estado'),
            // Las fechas pueden necesitar formato si tu BD es estricta
            inicio: formData.get('inicio') || null, 
            fin: formData.get('fin') || null,
            calificacion: formData.get('calificacion') || null,
            comentarios: formData.get('comentarios')
        };
        
        // 2. Enviar datos a Supabase
        const { data, error } = await supabase
            .from('libros')
            .insert([libro]) // insert espera un array de objetos
            .select(); // .select() para que devuelva el registro insertado

        if (error) {
            // Manejo de error
            console.error("Error al guardar:", error);
            alert(`Error al guardar el libro: ${error.message}`);
            submitButton.disabled = false;
            submitButton.textContent = "Guardar libro";
        } else {
            // Éxito
            console.log("Libro guardado:", data);
            alert("¡Libro guardado con éxito!");
            
            // Opcional: Limpiar formulario
            form.reset(); 
            
            // Opcional: Redirigir a la tabla
            window.location.href = "../tabla/tabla.html"; 
        }
    });
});