/*
  Tarea 8 · DWEC · Jorge García Moreno
  Formulario de inscripción.

  Cómo usar esta plantilla:
  · Escribe tu código donde pone TODO y, cuando termines, borra el TODO.
  · Los ejercicios 1 a 3 son HTML: el formulario se valida y se envía solo, sin JavaScript.
  · Desde el ejercicio 4, la validación la haces tú: añade novalidate al <form>.
  · Los errores se escriben debajo de cada campo con mostrarError(); nada de alert().
  · Como en el tema 7: flechas en los callbacks. Dentro de ellos, this NO es el formulario:
    usa e.target o la constante form.
  · let y const, nunca var. Compara siempre con ===. Comillas rectas.
*/

console.log("app.js cargado");

const form = document.querySelector("#inscripcion");
const comentarios = document.querySelector("#comentarios");
const contador = document.querySelector("#contador");
const nivel = document.querySelector("#nivel");
const valorNivel = document.querySelector("#valorNivel");
const email = document.querySelector("#email");
const email2 = document.querySelector("#email2");
const todosLosCampos = form.querySelectorAll("input, select, textarea");


// ============================================================
// Mostrar y quitar los errores junto al campo
// Cada campo está en un <div class="mb-3"> con su <div class="invalid-feedback">
// ============================================================

// Ya está hecha: es el modelo
function mostrarError(campo, mensaje) {
  campo.classList.add("is-invalid");                         // borde rojo de Bootstrap
  const aviso = campo.closest(".mb-3").querySelector(".invalid-feedback");
  aviso.textContent = mensaje;
  aviso.classList.add("d-block");                            // visible también en los radio
}

function quitarError(campo) {
  // En los radio el error es de todo el grupo: quitamos el borde rojo a los tres
  if (campo.type === "radio") {
    const grupo = form.querySelectorAll(`[name="${campo.name}"]`);
    grupo.forEach((radio) => {
      radio.classList.remove("is-invalid");
    });
  } else {
    campo.classList.remove("is-invalid");
  }

  // Vaciamos el aviso y lo volvemos a ocultar
  const aviso = campo.closest(".mb-3").querySelector(".invalid-feedback");
  aviso.textContent = "";
  aviso.classList.remove("d-block");
}


// ============================================================
// Ejercicio 4 · El mensaje de cada error
// ============================================================

// El texto de cada campo obligatorio cuando está vacío. La clave es el name (o el id, si no tiene name)
const OBLIGATORIOS = {
  nombre: "Escribe tu nombre y apellidos.",
  email: "Escribe tu correo electrónico.",
  email2: "Repite tu correo electrónico.",
  nacimiento: "Indica tu fecha de nacimiento.",
  modalidad: "Elige una modalidad.",
  taller: "Elige un taller para la tarde.",
  condiciones: "Tienes que aceptar las condiciones."
};

function mensajeDe(campo) {
  // Vacío y obligatorio: el texto del objeto obligatorios
  if (campo.validity.valueMissing) {
    return OBLIGATORIOS[campo.name || campo.id];
  }
  // No tiene forma de correo
  if (campo.validity.typeMismatch) {
    return "Escribe un correo válido, por ejemplo nombre@dominio.es.";
  }
  // es ms corto que minlength
  if (campo.validity.tooShort) {
    return `Escribe al menos ${campo.minLength} caracteres.`;
  }
  // No cumple el pattern, o se sale del min / max: el title del campo
  if (campo.validity.patternMismatch || campo.validity.rangeUnderflow || campo.validity.rangeOverflow) {
    return campo.title;
  }
  if (campo.validity.customError) {
    return campo.validationMessage;
  }
  // Por si aparece un caso que no he previsto
  return "Revisa este campo.";
}


// ============================================================
// Ejercicio 4 · La validación al enviar
// Hasta que llegues a este ejercicio, deja la función vacía: el formulario se enviará solo
// ============================================================

form.addEventListener("submit", (e) => {
  e.preventDefault();
  console.log("Submit: comprobando el formulario");

  comprobarCorreos();

  const campos = e.target.querySelectorAll("input, select, textarea");
  let primero = null;

  campos.forEach((campo) => {
    if (campo.checkValidity()) {
      quitarError(campo);
    } else {
      const mensaje = mensajeDe(campo);
      mostrarError(campo, mensaje);
      console.log("Error en", campo.name || campo.id, "→", mensaje);

      if (primero === null) {
        primero = campo;
      }
    }
  });

  if (primero !== null) {
    primero.focus();
    console.log("Hay errores: el foco va a", primero.name || primero.id);
    return;
  }

  console.log("Todo correcto: se envía el formulario");
  e.target.submit();
});


// ============================================================
// Ejercicio 5 · Eventos de los campos
// ============================================================

// Contador de la textarea que actualiza con cada tecla
comentarios.addEventListener("input", () => {
  contador.textContent = comentarios.value.length;
  console.log("Comentarios:", comentarios.value.length, "caracteres");
});

// Nivel de JavaScript: se actualiza al mover el deslizador
nivel.addEventListener("input", () => {
  valorNivel.textContent = nivel.value;
  console.log("Nivel:", nivel.value);
});

// Error propio en «Repite el correo» si no coincide con el primero
function comprobarCorreos() {
  if (email2.value !== "" && email2.value !== email.value) {
    email2.setCustomValidity("Los dos correos no coinciden.");
    console.log("Correos: no coinciden");
  } else {
    email2.setCustomValidity("");
  }
}

email.addEventListener("input", () => {
  comprobarCorreos();
  if (email2.checkValidity()) {
    quitarError(email2);
  }
});

email2.addEventListener("input", () => {
  comprobarCorreos();
});

todosLosCampos.forEach((campo) => {
  campo.addEventListener("input", () => {
    if (campo.checkValidity()) {
      quitarError(campo);
    }
  });
});

form.addEventListener("reset", () => {
  todosLosCampos.forEach((campo) => {
    quitarError(campo);
  });
  email2.setCustomValidity("");
  contador.textContent = 0;
  valorNivel.textContent = 5;
  console.log("Formulario borrado");
});



// ============================================================
// Ejercicio 6 · Resumen con FormData
// ============================================================

const verResumen = document.querySelector("#verResumen");
const avisoResumen = document.querySelector("#avisoResumen");
const resumen = document.querySelector("#resumen");

verResumen.addEventListener("click", () => {
  const datos = new FormData(form);
  resumen.textContent = "";
  let cuantos = 0;

  for (const [campo, valor] of datos) {
    const elemento = document.createElement("li");
    elemento.classList.add("list-group-item");

    if (valor === "") {
      elemento.textContent = `${campo}: (vacío)`;
    } else {
      elemento.textContent = `${campo}: ${valor}`;
    }

    resumen.appendChild(elemento);
    cuantos++;
  }

  avisoResumen.textContent = `Se enviarían ${cuantos} datos. «Repite el correo» no aparece porque no tiene name: solo sirve para comprobar.`;
  console.log("Resumen:", cuantos, "datos");
});