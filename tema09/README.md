# Tarea 9 · Laboratorio de eventos

**Autor:** Jorge García Moreno · Desarrollo Web en Entorno Cliente (DWEC) · 2.º DAW · Curso 2026-27

En esta carpeta se encuentra un index.html que nos permite visualizar los ejercicios, una carpeta js con la funcionalidad y otra carpeta con las capturas de cada uno de los ejercicios. Para poder ejecutar la práctica, la abro en visual studio y le doy a Go Live.

## Capturas

### a) La página recién cargada

<img src="capturas/a-pagina.png" alt="La página recién cargada con mi nombre en la navbar" width="600">
<img src="capturas/a2-pagina.png" alt="La página recién cargada con mi nombre en la navbar, segunda parte" width="600">

En esta página se muestra mi nombre, seis cards con los ejercicios a realizar.

### b) Ejercicios 1 y 2: formas de enganchar un evento y teclado

<img src="capturas/b-ej1-ej2.png" alt="El registro de los cuatro botones y las teclas pulsadas" width="600">

.onclick solo es capaz de guardar una propiedad, mientras que con addEventListener se añade un manejador a una lista, al crear varios, se añaden varios, es decir, va sumando.
e.key dice que carácter es el que sale, por ejemplo a o A mientras que e.code indica qué tecla es la que se ha pulsado, en este ejemplo, la tecla a.
e.preventDefault() cancela lo que el navegador iba a hacer por su cuenta, en este caso prevé que se trata de un carácter o una cifra y no se escribe en ese caso.

### c) Ejercicios 3 y 4: captura, burbujeo y delegación

<img src="capturas/c-ej3-ej4.png" alt="El orden de los manejadores al pulsar en interior y la lista de ideas" width="600">

La diferencia entre target y currentTarget es que el target hace referencia al contener de dentro (el i) mientras que el currentTarget va cambiando en cada línea que es la caja que escucha en ese momento.
las ideas nuevas responden sin tener ningún manejador porque la acción de clickar en ellas sube hasta el ul que es el que escucha, si hubiera puesto un addEventListener por cada li, las ideas despues añadidas no responderían.

### d) Ejercicio 5: expresiones regulares

<img src="capturas/d-ej5-regex.png" alt="Los cinco campos comprobados y el texto con los teléfonos ocultos" width="600">

Sobre ^ y $, sin ellos el test() busca dentro del texto y por ejemplo un número de telefono con algunas letras al principio y al final de un número de teléfono válido entraría como bueno cuando no debiera.
Sobre la g, significa global, sin ella la búsqueda se pararía en la primera.

### e) Ejercicio 6: preferencias en cookies

<img src="capturas/e-ej6-cookies.png" alt="La página en tema oscuro con el saludo leído de las cookies" width="600">

En este ejercicio guardo mi nombre con el tema oscuro y se almacenan gracias a mostrarPreferencias(), que lee las cookies al cargar la página.
En document.cookie se ve nombre=Jorge%20Garc%C3%ADa%20Moreno y tema=oscuro, el nombre va codificado con encodeURIComponent().
Los atributos no aparecen (sí en F12 - Aplicación - Cookies). max-age=2592000 hace que duren 30 días (va en segundos), path=/ que se envíen en todo el sitio y SameSite=Lax que desde otra web solo viajen al seguir un enlace, lo que frena los ataques CSRF. Para borrarlas se escribe la misma cookie vacía con max-age=0 y el mismo path.

## Reflexión

El burbujeo hace que un clic suba desde el elemento pulsado por todos sus padres, y la delegación lo aprovecha, en vez de poner un manejador en cada li, pongo uno solo en la ul y con e.target.closest("li") sé cuál se ha pulsado. Así escribo menos código y funciona también con los elementos que se añaden después, como las ideas nuevas.
Comprobar un formato con una expresión regular en el navegador ayuda al usuario, porque le avisa al momento, pero no basta ya que el JavaScript se puede desactivar o saltar con F12, así que el servidor tiene que comprobar siempre lo que le llega. En una cookie guardaría preferencias como el tema o el idioma, que además no necesitan consentimiento. Nunca guardaría una contraseña y un token de sesión solo si lo pone el servidor.
## Fuentes

- [Título de la página](https://enlace-a-la-fuente)

## Uso de IA

He utilizado Claude (opus 5.5) para realizar las prácticas, primero realizaba los ejercicios por mi cuenta siguiendo los apuntes del profesor y luego cuando me atrancaba consultaba por la solución y pedía que me la explicase para comprender lo que hacía. Después le pasaba el ejercicio para comprobar que habia recogido todo lo que me pedían.
También le he pedido que me de las expresione regulares y que luego me la explique un poco para comprender cada parte de la misma para solucionar lo que pedía en el TODO.
