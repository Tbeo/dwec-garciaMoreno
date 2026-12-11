/*
  Tarea 9 · DWEC · Jorge García Moreno
  Laboratorio de eventos.

  Cómo usar esta plantilla:
  · El HTML ya está hecho. Escribe tu código donde pone TODO y, cuando termines, borra el TODO.
  · Los eventos, con addEventListener. El atributo onclick y la propiedad .onclick solo salen
    en el ejercicio 1, para compararlos.
  · Flechas en los callbacks; declaración, function nombre() { ... }, para las funciones con nombre.
    Dentro de una flecha, this NO es el elemento: usa e.target o e.currentTarget.
  · Los resultados se pintan en la página con createElement, textContent, classList y append.
    Nada de alert().
  · Cada ejercicio deja también su rastro en la consola con console.log().
  · let y const, nunca var. Compara siempre con ===. Comillas rectas.
  · El ejercicio 6 (cookies) solo funciona con Live Server, no abriendo el archivo con doble clic.
*/

console.log("app.js cargado");


// ============================================================
// Ejercicio 1 · Tres formas de enganchar un evento
// ============================================================

const registro1 = document.querySelector("#registro1");

// Ya está hecha: escribe una línea en el registro del ejercicio 1
function anotar1(forma, texto) {
  const li = document.createElement("li");
  li.classList.add("list-group-item", "py-1");
  const negrita = document.createElement("strong");
  negrita.textContent = forma;
  li.append(negrita, `: ${texto}`);
  registro1.append(li);
  console.log(`Ejercicio 1 · ${forma}: ${texto}`);
}

// Forma 1: el atributo onclick del HTML llama a esta función. Ya está hecha: es el modelo
function formaAtributo() {
  anotar1("atributo onclick", "mezcla HTML y JavaScript; solo se ve en código antiguo");
}

//la propiedad onclick solo guarda un manejador, no sirve para ambos
const btnPropiedad = document.querySelector("#btnPropiedad");
btnPropiedad.onclick = () => {
  anotar1("primer manejador", "este es el texto del primero");
};
btnPropiedad.onclick = () => {
  anotar1("segundo manejador", "este es el texto del segundo");
};

const btnListener = document.querySelector("#btnListener");
btnListener.addEventListener("click", () => {
  anotar1("Utilizando addEventListener", "este es el texto del primero");
});

btnListener.addEventListener("click", () => {
  anotar1("Utilizando addEventListener en el segundo", "este es el texto del segundo");
});

const btnUnaVez = document.querySelector("#btnUnaVez");
btnUnaVez.addEventListener(
  "click",                 // 1.º: el evento que escuchamos
  (e) => {                 // 2.º: la función manejadora (lo que se ejecuta al pulsar)
    anotar1("once: true", "solo responde al primer clic");
    e.currentTarget.textContent = "Ya no responde";
  },
  { once: true }           // 3.º: opciones del manejador
);

// Ya está hecha: vacía el registro (también la usa el atajo del ejercicio 2)
function limpiarRegistro1() {
  registro1.textContent = "";
}

// El enlace vacía el registro del ejercicio 1
const limpiar1 = document.querySelector("#limpiar1");
limpiar1.addEventListener("click", () => {
  limpiarRegistro1();
  console.log("Ejercicio 1 · registro limpio");
});

// ============================================================
// Ejercicio 2 · Teclado
// ============================================================

const teclas = document.querySelector("#teclas");
const tecla = document.querySelector("#tecla");
const codigo = document.querySelector("#codigo");

// Ya está hecha: enciende (verde) o apaga la etiqueta de una tecla modificadora
function marcar(etiqueta, pulsada) {
  etiqueta.classList.toggle("text-bg-success", pulsada);
  etiqueta.classList.toggle("text-bg-light", !pulsada);
}

const mayus = document.querySelector("#mayus");
const ctrl = document.querySelector("#ctrl");
const alt = document.querySelector("#alt");

// keydown en la casilla: qué tecla es y qué modificadoras están pulsadas
teclas.addEventListener("keydown", (e) => {
  tecla.textContent = e.key;
  codigo.textContent = e.code;
  marcar(mayus, e.shiftKey);
  marcar(ctrl, e.ctrlKey);
  marcar(alt, e.altKey);
  console.log(`Ejercicio 2 · e.key: ${e.key} · e.code: ${e.code}`);
});

const soloCifras = document.querySelector("#soloCifras");
const aviso2 = document.querySelector("#aviso2");

// Solo deja escribir cifras; las teclas especiales y los atajos con Ctrl siguen funcionando
soloCifras.addEventListener("keydown", (e) => {
  const esCaracter = e.key.length === 1;
  const esCifra = /^[0-9]$/.test(e.key);
  if (esCaracter && !esCifra && !e.ctrlKey) {
    e.preventDefault();
    aviso2.textContent = `«${e.key}» no es una cifra: no se escribe.`;
    console.log(`Ejercicio 2 · bloqueada la tecla ${e.key}`);
  } else {
    aviso2.textContent = "";
  }
});

// Atajo para toda la página: Esc limpia los registros y la casilla de teclas
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    limpiarRegistro1();
    registro3.textContent = "";
    teclas.value = "";
    tecla.textContent = "–";
    codigo.textContent = "–";
    marcar(mayus, false);
    marcar(ctrl, false);
    marcar(alt, false);
    console.log("Ejercicio 2 · Esc: registros limpios");
  }
});


// ============================================================
// Ejercicio 3 · Captura y burbujeo
// ============================================================

const registro3 = document.querySelector("#registro3");
const verCaptura = document.querySelector("#verCaptura");
const pararEnMedio = document.querySelector("#pararEnMedio");
let ultimoEvento = null;

// Ya está hecha: escribe en #registro3 la fase y la caja que está escuchando (e.currentTarget).
// El MISMO objeto event viaja por las tres cajas: si llega otro, es un clic nuevo y la lista empieza de cero.
function anotar3(e, fase) {
  if (e !== ultimoEvento) {
    registro3.textContent = "";
    ultimoEvento = e;
  }
  const li = document.createElement("li");
  li.textContent = `${fase} en ${e.currentTarget.id} (target: ${e.target.id})`;
  registro3.append(li);
  console.log(`Ejercicio 3 · ${li.textContent}`);
}

// Las tres cajas, cada una con un manejador en la captura y otro en el burbujeo
const cajas = document.querySelectorAll("#exterior, #medio, #interior");

cajas.forEach((caja) => {
  // Captura: solo anota si el interruptor «Escuchar también en la captura» está activado
  caja.addEventListener("click", (e) => {
    if (verCaptura.checked) {
      anotar3(e, "captura");
    }
  }, true);

  // Burbujeo: anota siempre y, si toca, para el evento en «medio»
  caja.addEventListener("click", (e) => {
    anotar3(e, "burbujeo");
    if (pararEnMedio.checked && e.currentTarget.id === "medio") {
      e.stopPropagation();
      registro3.lastElementChild.append(" → stopPropagation()");
    }
  });
});

// ============================================================
// Ejercicio 4 · Delegación: un solo manejador para toda la lista
// ============================================================

const ideas = document.querySelector("#ideas");
const idea = document.querySelector("#idea");

// Ya está hecha: cuenta las ideas tachadas y escribe «1 de 3» en #totalIdeas
function actualizarTotal() {
  const hechas = ideas.querySelectorAll(".text-decoration-line-through").length;
  document.querySelector("#totalIdeas").textContent = `${hechas} de ${ideas.children.length}`;
}

function crearIdea(texto) {
  const li = document.createElement("li");
  li.classList.add("list-group-item", "d-flex", "align-items-center", "gap-2");

  const span = document.createElement("span");
  span.classList.add("flex-grow-1");
  span.textContent = texto;

  const boton = document.createElement("button");
  boton.type = "button";
  boton.classList.add("btn-close");
  boton.setAttribute("aria-label", "Borrar");

  li.append(span, boton);
  ideas.append(li);
}

const formIdea = document.querySelector("#formIdea");

// Al enviar: si hay texto, la idea va a la lista; si no, el aviso junto al campo
formIdea.addEventListener("submit", (e) => {
  e.preventDefault();
  const texto = idea.value.trim();
  if (texto === "") {
    idea.classList.add("is-invalid");
    console.log("Ejercicio 4 --> idea vacía: no se añade");
    return;
  }
  idea.classList.remove("is-invalid");
  crearIdea(texto);
  e.target.reset();
  actualizarTotal();
});

// Al escribir en la casilla, desaparece el aviso
idea.addEventListener("input", () => {
  idea.classList.remove("is-invalid");
});

// Delegación: UN manejador en la lista atiende a todas las ideas, también a las que se añadan después
ideas.addEventListener("click", (e) => {
  const li = e.target.closest("li");
  if (li === null) {
    return;
  }
  if (e.target.classList.contains("btn-close")) {
    li.remove();
    console.log("Ejercicio 4 --> idea borrada");
  } else {
    li.classList.toggle("text-decoration-line-through");
    li.classList.toggle("text-body-secondary");
    console.log("Ejercicio 4 --> idea tachada o destachada");
  }
  actualizarTotal();
});

actualizarTotal();


// ============================================================
// Ejercicio 5 · Comprobador con expresiones regulares
// ============================================================

// ^ y $: la expresión tiene que cubrir el texto entero, no solo un trozo
const REGLAS = {
  dni: /^[0-9]{8}[A-Z]$/i,                                    // ocho cifras y una letra
  cp: /^(0[1-9]|[1-4][0-9]|5[0-2])[0-9]{3}$/,                 // provincia de 01 a 52 y tres cifras más
  telefono: /^[6789][0-9]{8}$/,                               // empieza por 6, 7, 8 o 9 y ocho cifras más
  matricula: /^[0-9]{4} ?[BCDFGHJKLMNPRSTVWXYZ]{3}$/i,        // cuatro cifras, espacio opcional, tres consonantes
  correo: /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i          // usuario @ dominio . extensión de 2 o más letras
};

const comprobador = document.querySelector("#comprobador");
const patron = document.querySelector("#patron");

// Delegación: UN manejador de input en el formulario comprueba los cinco campos
comprobador.addEventListener("input", (e) => {
  const campo = e.target;
  const regla = REGLAS[campo.id];
  patron.textContent = String(regla);

  const valor = campo.value.trim();
  if (valor === "") {
    campo.classList.remove("is-valid", "is-invalid");
    return;
  }

  const correcto = regla.test(valor);
  campo.classList.toggle("is-valid", correcto);
  campo.classList.toggle("is-invalid", !correcto);
  console.log(`Ejercicio 5 · ${campo.id}: «${valor}» → ${correcto}`);
});

// Busca teléfonos DENTRO del texto: sin ^ ni $, y con g para encontrarlos todos
const TELEFONOS = /[6789][0-9]{8}/g;
const ocultar = document.querySelector("#ocultar");

ocultar.addEventListener("click", () => {
  const texto = document.querySelector("#texto5").value;

  const encontrados = texto.match(TELEFONOS);
  let total = 0;
  if (encontrados !== null) {
    total = encontrados.length;
  }

  const resultado = texto.replace(TELEFONOS, "*********");
  document.querySelector("#resultado5").textContent = resultado;
  document.querySelector("#aviso5").textContent = `Teléfonos ocultados: ${total}.`;
  console.log(`Ejercicio 5 --> teléfonos ocultados: ${total}`);
});

// ============================================================
// Ejercicio 6 · Preferencias en cookies
// ============================================================

const TREINTA_DIAS = 60 * 60 * 24 * 30;                      // max-age va en segundos
const formPrefs = document.querySelector("#formPrefs");
const nombre6 = document.querySelector("#nombre6");

// Ya está hecha: crea o cambia UNA cookie (las demás siguen ahí). Es el modelo para escribirlas
function guardarCookie(nombre, valor) {
  document.cookie = `${nombre}=${encodeURIComponent(valor)}; max-age=${TREINTA_DIAS}; path=/; SameSite=Lax`;
}

// Devuelve el valor de una cookie (decodificado) o null si no existe
function leerCookie(nombre) {
  const trozos = document.cookie.split("; ");
  const par = trozos.find((trozo) => trozo.startsWith(`${nombre}=`));
  if (par === undefined) {
    return null;
  }
  return decodeURIComponent(par.substring(nombre.length + 1));
}

// Borra una cookie: la misma, vacía y caducada (max-age=0), con el mismo path
function borrarCookie(nombre) {
  document.cookie = `${nombre}=; max-age=0; path=/`;
  console.log(`Ejercicio 6 --> cookie borrada: ${nombre}`);
}

// Ya está hecha: pone toda la página en tema claro u oscuro (el atributo data-bs-theme de Bootstrap)
function aplicarTema(tema) {
  document.documentElement.setAttribute("data-bs-theme", tema === "oscuro" ? "dark" : "light");
}

// Aplica lo que haya en las cookies: tema, casilla del nombre, saludo y document.cookie
function mostrarPreferencias() {
  const nombre = leerCookie("nombre");
  const tema = leerCookie("tema");

  // El tema: el de la cookie o, si no hay, el claro
  let temaActual = "claro";
  if (tema !== null) {
    temaActual = tema;
  }
  aplicarTema(temaActual);
  if (temaActual === "oscuro") {
    document.querySelector("#temaOscuro").checked = true;
  } else {
    document.querySelector("#temaClaro").checked = true;
  }
  

  // El nombre en la casilla y el saludo
  const saludo = document.querySelector("#saludo");
  if (nombre !== null) {
    nombre6.value = nombre;
    saludo.textContent = `Hola, ${nombre}. Tu tema es el ${temaActual}.`;
  } else {
    nombre6.value = "";
    saludo.textContent = "No hay preferencias guardadas.";
  }

  // Lo que hay en document.cookie
  const verCookies = document.querySelector("#verCookies");
  if (document.cookie === "") {
    verCookies.textContent = "(vacío)";
  } else {
    verCookies.textContent = document.cookie;
  }
  console.log(`Ejercicio 6 --> document.cookie: ${document.cookie}`);
}

// Guardar: dos cookies, nombre y tema, que duran 30 días
formPrefs.addEventListener("submit", (e) => {
  e.preventDefault();
  const nombre = nombre6.value.trim();
  if (nombre === "") {
    nombre6.classList.add("is-invalid");
    console.log("Ejercicio 6 --> nombre vacío: no se guarda nada");
    return;
  }
  nombre6.classList.remove("is-invalid");
  const tema = document.querySelector("[name='tema']:checked").value;
  guardarCookie("nombre", nombre);
  guardarCookie("tema", tema);
  console.log(`Ejercicio 6 --> guardado: ${nombre}, tema ${tema}`);
  mostrarPreferencias();
});

// Borrar: las dos cookies fuera, el formulario vacío y la página como recién llegada
const borrarPrefs = document.querySelector("#borrarPrefs");
borrarPrefs.addEventListener("click", () => {
  borrarCookie("nombre");
  borrarCookie("tema");
  nombre6.classList.remove("is-invalid");
  formPrefs.reset();
  mostrarPreferencias();
});
// Al cargar la página: lo que haya guardado de la otra vez
mostrarPreferencias();
