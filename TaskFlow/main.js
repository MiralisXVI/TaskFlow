// Clase Tarea
class Tarea {
    constructor(id, descripcion) {
        this.id = id;
        this.descripcion = descripcion;
        this.estado = 'pendiente';
        this.fechaCreacion = new Date().toLocaleString();
    }
    cambiarEstado() {
        this.estado = this.estado === 'pendiente' ? 'completada' : 'pendiente';
    }
}

// Clase GestorTareas
class GestorTareas {
    constructor() {
        this.tareas = [];
    }
    agregarTarea(descripcion) {
        const id = Date.now();
        const nuevaTarea = new Tarea(id, descripcion);
        this.tareas.push(nuevaTarea);
        this.guardarEnLocalStorage();
    }
    eliminarTarea(id) {
        this.tareas = this.tareas.filter(tarea => tarea.id !== id);
        this.guardarEnLocalStorage();
    }
    cambiarEstadoTarea(id) {
        const tarea = this.tareas.find(tarea => tarea.id === id);
        if (tarea) tarea.cambiarEstado();
        this.guardarEnLocalStorage();
    }
    guardarEnLocalStorage() {
        localStorage.setItem('tareas', JSON.stringify(this.tareas));
    }
    cargarDesdeLocalStorage() {
        const datos = JSON.parse(localStorage.getItem('tareas')) || [];
        this.tareas = datos.map(t => new Tarea(t.id, t.descripcion));
        // Restore estado and fechaCreacion if needed, but for simplicity, assume new instances
        this.tareas.forEach((tarea, index) => {
            if (datos[index].estado) tarea.estado = datos[index].estado;
            if (datos[index].fechaCreacion) tarea.fechaCreacion = datos[index].fechaCreacion;
        });
    }
}

// Instancia del gestor y referencias del DOM
const gestor = new GestorTareas();
gestor.cargarDesdeLocalStorage();
const formulario = document.getElementById('formulario');
const listaTareas = document.getElementById('lista-tareas');

// Eventos
formulario.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = document.getElementById('tarea');
    if (input.value.trim()) {
        gestor.agregarTarea(input.value);
        mostrarTareas();
        input.value = '';
    }
});

function mostrarTareas() {
    listaTareas.innerHTML = '';
    gestor.tareas.forEach(tarea => {
        const li = document.createElement('li');
        if (tarea.estado === 'completada') {
            li.classList.add('completada');
        }
        const span = document.createElement('span');
        span.textContent = `${tarea.descripcion} - ${tarea.estado}`;
        const btnCambiar = document.createElement('button');
        btnCambiar.textContent = 'Cambiar Estado';
        btnCambiar.addEventListener('click', () => cambiarEstado(tarea.id));
        const btnEliminar = document.createElement('button');
        btnEliminar.textContent = 'Eliminar';
        btnEliminar.addEventListener('click', () => eliminarTarea(tarea.id));
        li.appendChild(span);
        li.appendChild(btnCambiar);
        li.appendChild(btnEliminar);
        listaTareas.appendChild(li);
    });
}

function cambiarEstado(id) {
    gestor.cambiarEstadoTarea(id);
    mostrarTareas();
}

function eliminarTarea(id) {
    gestor.eliminarTarea(id);
    mostrarTareas();
}

// Asincronía
setTimeout(() => alert('Simulando retardo al agregar una tarea'), 2000);
setInterval(() => {
    console.log('Contador de tareas activado');
}, 5000);

// Consumo de API
async function obtenerTareasAPI() {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/todos?_limit=5');
        const data = await response.json();
        console.log('Datos obtenidos:', data);
    } catch (error) {
        console.error('Error al obtener datos:', error);
    }
}

obtenerTareasAPI();
mostrarTareas();