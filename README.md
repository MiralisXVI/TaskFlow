# TaskFlow: Gestor de Tareas

## Descripción
TaskFlow es una aplicación web interactiva para gestionar tareas de manera eficiente, desarrollada con JavaScript moderno. Implementa principios de Programación Orientada a Objetos (POO), manipulación del DOM, eventos, asincronía y consumo de APIs.

## Características
- **Crear, editar y eliminar tareas**: Interfaz intuitiva para gestionar tareas.
- **Estados de tareas**: Cambiar entre 'pendiente' y 'completada'.
- **Almacenamiento local**: Las tareas se guardan en localStorage para persistencia.
- **Asincronía**: Simulaciones con setTimeout y setInterval.
- **Consumo de API**: Integración con JSONPlaceholder para obtener datos de ejemplo.

## Tecnologías Utilizadas
- **JavaScript ES6+**: Clases, arrow functions, template literals, destructuring.
- **HTML5**: Estructura básica.
- **CSS3**: Estilos simples para la interfaz.
- **Fetch API**: Para consumir APIs externas.
- **localStorage**: Para almacenamiento local.

## Estructura del Código
- **Clase Tarea**: Representa una tarea individual con id, descripción, estado y fecha de creación.
- **Clase GestorTareas**: Administra la lista de tareas, incluyendo agregar, eliminar, cambiar estado y persistencia.
- **Manipulación del DOM**: Eventos para formulario y botones.
- **Asincronía**: setTimeout para retardo, setInterval para contador.
- **API**: Función para obtener datos de JSONPlaceholder.

## Cómo Ejecutar
1. Abre `index.html` en un navegador web.
2. Agrega tareas usando el formulario.
3. Cambia el estado o elimina tareas con los botones.

## Demostración
La aplicación es funcional y permite:
- Agregar tareas con retardo simulado (alerta después de 2 segundos).
- Cambiar estado de tareas.
- Eliminar tareas.
- Persistencia en localStorage.
- Consumo de API (ver consola para datos obtenidos).

## Explicación del Código
- **POO**: Las clases encapsulan la lógica de tareas y gestión.
- **ES6+**: Uso de `class`, `const`, arrow functions, etc.
- **Eventos**: `addEventListener` para submit y click.
- **DOM**: Creación dinámica de elementos `<li>`.
- **Asíncrono**: `setTimeout` y `setInterval` para simulaciones.
- **API**: `fetch` con async/await y try/catch.

