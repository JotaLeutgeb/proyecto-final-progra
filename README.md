# proyecto-progra

## Tracker de Lecturas 📚
Proyecto web front-end para un **"Tracker de Lecturas"**, una aplicación que permite a los usuarios llevar un registro de los libros que han leído, están leyendo o planean leer.

---

## Descripción del Proyecto
La aplicación ofrece una interfaz limpia y moderna para gestionar una **biblioteca personal**.  
Los usuarios pueden:
- Iniciar sesión.
- Explorar diferentes géneros literarios.
- Añadir nuevos libros a su colección a través de un formulario detallado.
- Ver todos sus libros en una tabla organizada.

---

## ✨ Características Principales
- **Inicio de Sesión**: Formulario de login funcional que valida al usuario. Usa `localStorage` o `sessionStorage` para la opción "Recordarme".
- **Dashboard de Géneros**: Página principal con tarjetas de diversos géneros literarios, cargados dinámicamente desde `generos.js`.
- **Modal de Ejemplos**: Cada tarjeta de género tiene un botón que abre un modal mostrando ejemplos de libros de ese género.
- **Formulario de Carga**: Página `formulario.html` con un formulario completo para añadir nuevos libros, incluyendo:
  - Título
  - Autor
  - Estado de lectura
  - Fechas
  - Calificación
  - Comentarios
- **Vista de "Mis Libros"**: Página `tabla.html` que muestra todos los libros del usuario en una tabla responsiva y estilizada.

---

## 📂 Páginas Incluidas
- **Home (`index.html`)**: Página de inicio con las tarjetas de géneros.
- **Login (`login/login.html`)**: Página de inicio de sesión.
- **Cargar Libro (`formulario/formulario.html`)**: Formulario para añadir nuevas lecturas.
- **Mis Libros (`tabla/tabla.html`)**: Vista de tabla con todos los libros registrados por el usuario.

---

## 🚀 Cómo Probarlo
Para probar la funcionalidad de inicio de sesión, puedes usar estas credenciales de ejemplo (definidas en `login/login.js`):

**Usuario 1:**
Email: test@correo.com

Contraseña: 1234

**Usuario 2 (Admin):** Email: admin@correo.com

Contraseña: admin