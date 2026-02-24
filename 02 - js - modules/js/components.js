// 1. Importación
import { formatearMoneda } from './utils.js';

// 2. Definición de la función (el componente)
export const CrearTarjeta = (producto) => {
    
    // 3. Desestructuración
    const { id, nombre, precio } = producto;

    // 4. Creación del nodo
    const div = document.createElement("div");
    div.classList.add("card");

    // 5. Inyección de contenido
    div.innerHTML = `
        <h3>${nombre.toUpperCase()}</h3>
        <p>Precio: ${formatearMoneda(precio)}</p>
        <button id="btn-${id}">Agregar al carrito</button>
    `;

    // 6. Retorno
    return div;
};