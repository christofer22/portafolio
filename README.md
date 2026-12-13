# Portafolio de Christofer Rivas

Sitio estático (HTML, CSS y JavaScript, sin dependencias) en español e inglés.

## Estructura
- `index.html`: la página.
- `css/style.css`: diseño y animaciones.
- `js/content.js`: todos los textos en español e inglés, links, foto y capturas.
- `js/main.js`: arma las secciones, el cambio de idioma y las animaciones.
- `assets/cv/`: CV en PDF (español e inglés).
- `assets/img/`: aquí van tu foto y las capturas de los tableros.

## Cambiar tu foto
Reemplaza `assets/img/foto.webp`, o pon otra imagen y cambia la ruta en `window.PHOTO` dentro de `js/content.js`.

## Cambiar la captura de un tablero
Las capturas están en `assets/img/` (n8n, cobre, miami, sp500). Reemplaza el archivo, o cambia la ruta `shot:` del proyecto en `js/content.js`, en los dos idiomas.

## Activar el formulario de contacto (Web3Forms)
El formulario de la sección Contacto envía los mensajes a tu correo a través de Web3Forms, porque un sitio estático no puede mandar correos por sí solo.
1. Entra a web3forms.com, crea tu cuenta con christoferrivas9@gmail.com y verifica el correo.
2. Copia tu "access key".
3. En `js/content.js`, pega la clave en `window.FORM_KEY = "";` (entre las comillas).
4. Publica de nuevo. Prueba el formulario una vez y revisa que el mensaje te llegue.
El plan gratis de Web3Forms permite 250 mensajes al mes. La clave no es secreta, puede ir en el código.

## Publicar gratis en Vercel
1. Crea un repositorio en GitHub (por ejemplo `portafolio`) y sube todos estos archivos.
2. Entra a vercel.com con tu cuenta de GitHub, elige "Add New Project" e importa el repositorio.
3. Framework: "Other". No hace falta comando de build. Presiona Deploy.
4. Vercel te da una dirección terminada en `.vercel.app`. Un dominio propio es opcional.

## Ver el sitio en tu computador
Abre `index.html` en el navegador, o en la carpeta corre `python3 -m http.server` y entra a http://localhost:8000.
