
// 1. Iniciamos el carrito recuperando lo que haya en LocalStorage o un array vacío
export let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

// 2. Función para agregar productos
export const agregarAlCarrito = (producto) => {
    carrito.push(producto);
    guardarCarrito(); // Función interna para no repetir código
    console.log("Estado actual del carrito:", carrito);
};

// 3. Función privada (no lleva export) para persistir los datos
const guardarCarrito = () => {
    localStorage.setItem("carrito", JSON.stringify(carrito));
};

// Función para limpiar
export const limpiarCarrito = () => {
    carrito.length = 0; // Esta es la mejor forma de vaciar un array manteniendo la referencia
    localStorage.removeItem("carrito");
    console.log("Carrito vaciado");
};