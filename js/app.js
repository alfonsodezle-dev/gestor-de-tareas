const g = (x) => document.getElementById(x);

// Atajo para document.createElement
const crearElemento = (tipo) => document.createElement(tipo);

// Selecciones del DOM usando el atajo
const formularioTareas = g('form-tareas');
const entradaTarea = g('input-tarea');
const listaTareas = g('list-tarea');

// Cargar tareas desde localStorage
let tareas = JSON.parse(localStorage.getItem('tareas')) || [];

// Función para mostrar tareas SIN usar innerHTML
function mostrarTareas() {
    // Limpiar lista de manera segura
    while (listaTareas.firstChild) {
        listaTareas.removeChild(listaTareas.firstChild);
    }

    tareas.forEach((tarea, indice) => {
        const elemento = crearElemento('li'); // li
        const texto = document.createTextNode(tarea); // crear nodo de texto
        elemento.appendChild(texto);

        const botonEliminar = crearElemento('button');
        botonEliminar.textContent = 'Eliminar';
        botonEliminar.addEventListener('click', () => {
            eliminarTarea(indice);
        });

        elemento.appendChild(botonEliminar);
        listaTareas.appendChild(elemento);
    });
}

// Función para agregar tarea
function agregarTarea(tarea) {
    tareas.push(tarea);
    guardarTareas();
    mostrarTareas();
}

// Función para eliminar tarea
function eliminarTarea(indice) {
    tareas.splice(indice, 1);
    guardarTareas();
    mostrarTareas();
}

// Guardar tareas en localStorage
function guardarTareas() {
    localStorage.setItem('tareas', JSON.stringify(tareas));
}

// Evento del formulario
formularioTareas.addEventListener('submit', (evento) => {
    evento.preventDefault();
    const tarea = entradaTarea.value.trim();
    if (tarea) {
        agregarTarea(tarea);
        entradaTarea.value = '';
        entradaTarea.focus();
    }
});

// Inicializar la app
mostrarTareas();