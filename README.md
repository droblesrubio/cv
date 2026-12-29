# Work Chronicles of my life — CV de David Robles Rubio

Currículum interactivo con estética de juego de rol de 16 bits. Es una web estática, sin
compilación ni dependencias, publicada con GitHub Pages.

## Ver en local

Abre `index.html` en el navegador o, mejor, sirve la carpeta con un servidor estático:

```sh
python3 -m http.server 8000
```

y entra en <http://localhost:8000>.

## Estructura

```
index.html              Contenido de la página (textos de cada fase y ficha rápida)
assets/
  css/styles.css        Estilos
  js/portada.js         Elige la imagen de portada según la ventana y coloca el título
  js/juego.js           Mapa superior, navegación con teclado, objetos y botón de contacto
  fonts/letra.woff2     Fuente pixelada
  img/portada/          Portada en tres proporciones: ancha, media y alta
  img/fases/            Escenario de cada fase (e1 a e7)
  img/mapa/             Mapa del mundo, sprite de David y bandera de fase completada
  img/objetos/          Iconos de cofre (cerrado y abierto), ordenador y pergamino
```

## Cómo editar

- **Textos:** están en `index.html`, una `<section class="fase" id="sN">` por fase.
- **Nombres y años del mapa:** en las constantes `N` y `A` al principio de `assets/js/juego.js`.
  Las posiciones `X` e `Y` están ajustadas al dibujo de `mundo.png`.
- **Email de contacto:** va codificado en `assets/js/juego.js` (manejador de `#contactar`) para que
  no aparezca en texto plano.

## Publicación

GitHub Pages sirve la rama `main` desde la raíz. El archivo `.nojekyll` evita que GitHub procese
la web con Jekyll.
