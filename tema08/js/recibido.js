/*
  Tarea 8 · DWEC · [Tu nombre y apellidos]
  recibido.html: lee lo que ha llegado por GET y lo pinta en la tabla.
  En una web real esto lo haría el servidor; aquí lo hacemos en el navegador para verlo.
*/

console.log("recibido.js cargado");

// location.search es la parte de la URL desde el ?, por ejemplo "?nombre=Luc%C3%ADa&taller=html"
console.log("Ha llegado:", location.search);

// URLSearchParams la separa en pares nombre → valor y decodifica las tildes y los espacios.
// El modelo: un dato suelto, por su name
const parametros = new URLSearchParams(location.search);
console.log("nombre =", parametros.get("nombre"));

// Los tres elementos de la página que vamos a rellenar
const consulta = document.querySelector("#consulta");
const datos = document.querySelector("#datos");
const aviso = document.querySelector("#aviso");

// 1. La consulta tal cual llega, o «(nada)» si la URL no trae ?
if (location.search === "") {
  consulta.textContent = "(nada)";
} else {
  consulta.textContent = location.search;
}
console.log("Consulta escrita en #consulta");

// 2. Una fila por cada par nombre → valor
let cuantos = 0;

for (const [campo, valor] of parametros) {
  const fila = document.createElement("tr");

  const celdaCampo = document.createElement("th");
  celdaCampo.textContent = campo;

  const celdaValor = document.createElement("td");
  if (valor === "") {
    celdaValor.textContent = "(vacío)";
  } else {
    celdaValor.textContent = valor;
  }

  fila.appendChild(celdaCampo);
  fila.appendChild(celdaValor);
  datos.appendChild(fila);

  cuantos++;
  console.log("Fila añadida:", campo, "=", valor);
}

// 3. Si no ha llegado ningún dato, enseñamos el aviso
if (cuantos === 0) {
  aviso.classList.remove("d-none");
  console.log("No ha llegado ningún dato: aviso visible");
} else {
  console.log("Datos recibidos:", cuantos);
}