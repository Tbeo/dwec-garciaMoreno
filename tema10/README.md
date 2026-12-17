# Tarea 10 · Cafetería con patrones

**Autor:** Jorge García Moreno · Desarrollo Web en Entorno Cliente (DWEC) · 2.º DAW · Curso 2026-27

En esta carpeta hay un index.html que proporciona la visualización de la práctica como cliente. Hay una carpeta js con la funcionalidad proporcionada y que he tenido que realizar para esta práctica y una carpeta con las capturas de ejemplos. Para ejecutarla: abrirla en vs code con Live Server.

## Capturas

### a) Ejercicio 1: los módulos

<img src="capturas/a-modulos.png" alt="La cafetería con mi nombre y la consola con el error de crearBebida" width="600">

Sale un error del tipo "ReferenceError: crearBebida is not defined". Ese error sale porque ese archivo (bebidas.js) es un módulo y lo que declara se queda en su propio ámbito, es decir, la consola lo busca en el ámbito global y no la encuentra.

### b) Ejercicio 2: mi bebida y mi extra

<img src="capturas/b-especial.png" alt="La carta con mi bebida especial y mi extra, y un pedido con ellas" width="600">

Mi bebida cuesta 1.5€, ya que lo he calculado pensando en las letras de mi nombre "Jorge" y como son 5 pues le sumo 50 céntimos (1 + 0.5). Con el extra que tengo (caramelo y menta) le sumo el máximo que me han dicho que puedo poner: otros 50 céntimos (+ 0.5), sumando en total: 2 €.

### c) Ejercicio 3: el pedido avisa

<img src="capturas/c-firma.png" alt="El pedido después de quitar una bebida, con mi firma y el registro" width="600">

Cuando lo quito, los 4 observadores se enteran y cambian, pintarPedido antes tenía 6,90 € y luego 4,80 €, pasando de 4 a 3 líneas cuando le ha quitado el chocolate con leche, pintarContador cambia de manera que tenía 4 bebidas y le quito una, anotar añade el texto para escribir lo que va ocurriendo y el firmar cambia tambien poniendo "te atiende jorge " pero de 4 a 3 bebidas. Por lo que cambian los 4 observadores al quitar una bebida.
Ninguno lo llama app.js, directamente se enteran porque están suscritos al pedido.

## Uso de IA

He utilizado Claude (opus 5.5) para realizar las prácticas, primero realizaba los ejercicios por mi cuenta siguiendo los apuntes del profesor y los TODO del tema y luego realmente solo le he pedido que me explicase de qué se trata el tema. Después le pasaba los ejercicios para comprobar que habia recogido todo lo que me pedían.
