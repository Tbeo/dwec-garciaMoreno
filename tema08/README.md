# Tarea 8 · Formulario de inscripción

**Autor:** Jorge García Moreno · Desarrollo Web en Entorno Cliente (DWEC) · 2.º DAW · Curso 2026-27

En esta carpeta aparece un formulario index.html validado con app.js, también hay otra página, recibido.html, que enseña lo que llega por GET. Para probarlo: abrir la carpeta en VS Code y darle a Go Live usando el formulario con la consola abierta (F12).
## Capturas

### a) La página recién cargada

<img src="capturas/a-pagina.png" alt="El formulario vacío con mi nombre en la navbar" width="600">
<img src="capturas/a2-pagina.png" alt="Segunda foto mostrando el formulario vacío" width="600">

Aqui se muestra el formulario completo, con sus dos fieldset y cada uno de los apartados que me han pedido.

### b) Ejercicio 2: el mensaje del navegador

<img src="capturas/b-ej2-navegador.png" alt="El mensaje del navegador sobre un campo" width="600">

El teléfono con 12345 por ejemplo no cumple el pattern (0-9){9} establecido y el navegador enseña su mensaje junto al title. Al quitar el required del correo con F12, el formulario se envió vacío: la validación del cliente se puede saltar, así que el servidor tiene que validar siempre.

### c) Ejercicio 3: lo que llega por GET

<img src="capturas/c-ej3-recibido.png" alt="recibido.html con los datos en la URL y en una tabla" width="600">

En la URL viajan pares de valores separados por &, con los espacios como + y las tildes y la @ codificadas. "Repite el correo" no llega porque no tiene name. Una contraseña nunca iría por GET, ya que obviamente viaja de la misma manera y se queda en la barra, en el historial y en los registros del servidor, permitiendo que terceros hagan un uso malicioso de ésta.

### d) Ejercicio 4: los errores, junto a cada campo

![Los errores debajo de cada campo](capturas/d-ej4-errores.png)

Aqui puedo mostrar como enviando el formulario sin rellenar los campos obligatorios aparecen marcados cada campo con un mensaje. Los mensajes salen del objeto OBLIGATORIOS en app.js, de la función mensajeDe() y de los atributos title de cada campo en el HTML

### e) Ejercicios 5 y 6: eventos y resumen

<img src="capturas/e-ej5-ej6.png" alt="El contador, el nivel, los correos que no coinciden y el resumen" width="600">


El contador y el nivel cambian con el evento input. El error de los correos sale de setCustomValidity() y el resumen se hace con FormData y no incluye "Repite el correo" porque no tiene name.

## Reflexión


Validando con JavaScript controlo cómo y dónde se ven los errores, salen todos a la vez, cada uno debajo de su campo y con un mensaje mío, en vez de un globo del navegador que solo enseña el primero. También puedo hacer comprobaciones que el HTML no sabe hacer, como que los dos correos coincidan. Pero las dos validaciones ocurren en el navegador del usuario, y cualquiera puede saltárselas con F12 o mandar los datos sin pasar por la página, así que el servidor tiene que volver a comprobarlo todo. Por último, si el manejador del submit es una función flecha, this no es el formulario sino window, porque las flechas no tienen su propio this. Por eso uso e.target.

## Fuentes

- [Las diapositivas del profesor dadas para el tema 8]
- [Bootstrap 5.3 · Validation](https://getbootstrap.com/docs/5.3/forms/validation/)

## Uso de IA

He usado Claude (Anthropic) como apoyo durante la tarea he ido haciendo los ejercicios y me ha ayudado a encontrar fallos que he ido teniendo al entragarle los apartados despues de hacerlos a mi modo. He hecho las capturas y he redactado este README con mis palabras, tras preguntarle que debería de poner más o menos en cada apartado.
