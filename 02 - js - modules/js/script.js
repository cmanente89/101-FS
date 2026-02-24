//siempre incluir la extensión .js al final de la ruta


import { CrearTarjeta } from "./components.js";
import { impuesto, aplicarImpuesto } from "./utils.js";
import { agregarAlCarrito, limpiarCarrito } from "./storage.js";

console.log("el impuesto actual es ", impuesto);
console.log("el precio de 100 con impuesto es ", aplicarImpuesto(100));

// 1. Recuperamos la referencia al contenedor del HTML
const tarjetaContenedor = document.getElementById("contenedor-productos");
const btnLimpiar = document.getElementById("btn-limpiar");

//2. Evento para limpiar el carrito
btnLimpiar.addEventListener("click", () => {
    limpiarCarrito();
    
    Toastify({
        text: "Carrito vaciado",
        duration: 2000,
        style: { background: "linear-gradient(to right, #ff5f6d, #ffc371)" }
    }).showToast();
});

// 3. la función asincrónica
const obtenerProductos = async () => {
    try {
        const response = await fetch("../data/data.json");
        const data = await response.json();

        // 4. Iteramos y usamos nuestros módulos
        data.forEach((p) => {
            // Aplicamos impuesto usando la función de utils.js
            const productoFinal = { ...p, precio: aplicarImpuesto(p.precio) };
            
            // Creamos el nodo usando el "componente" de components.js
            const nodoProducto = CrearTarjeta(productoFinal);
            
            // Agregamos el evento al botón que está dentro de la tarjeta
            nodoProducto.querySelector("button").addEventListener("click", () => {
                agregarAlCarrito(productoFinal);
                
                // Usamos Toastify
                Toastify({
                    text: `Agregaste ${productoFinal.nombre}`,
                    duration: 2000,
                    gravity: "top",
                    position: "right",
                    style: { background: "linear-gradient(to right, #00b09b, #96c93d)" }
                }).showToast();
            });

            // Finalmente, colgamos la tarjeta en el HTML
            tarjetaContenedor.appendChild(nodoProducto);
        });
    } catch (error) {
        console.error("Error al cargar productos:", error);
    }
};

// 5. Ejecutamos la función
obtenerProductos();
















// /** * CLASES 1, 5 y 6: SINTAXIS, OBJETOS Y ARRAYS
//  * Seteamos la base de datos de productos y el factor de impuesto.
//  */
// const impuesto = 1.1;

// //productos hardcodeados para practicar al inicio
// // const productos = [
// //   { id: 1, nombre: "zapatilla", precio: 2000 * impuesto, categoria: "calzado" },
// //   { id: 2, nombre: "zapato", precio: 3000 * impuesto, categoria: "calzado" },
// //   { id: 3, nombre: "remera", precio: 1000 * impuesto, categoria: "ropa" },
// //   { id: 4, nombre: "camisa", precio: 1500 * impuesto, categoria: "ropa" },
// // ];

// /** * CLASE 11: STORAGE & JSON + CLASE 12: OPERADOR LÓGICO OR
//  * El operador '||' asegura que si 'carrito' es null en Storage, se asigne un [] vacío.
//  */
// const carrito = JSON.parse(localStorage.getItem("carrito")) || [];

// /** * CLASES 7 y 8: FUNCIONES DE ORDEN SUPERIOR + SPREAD OPERATOR
//  * Procesamos los datos usando métodos modernos de arrays.
//  */
// // const filtrarCategoria = productos.filter((p) => p.categoria == "ropa");
// // const buscarNombre = productos.find((p) => p.nombre === "remera");

// // Usamos '...' para copiar las propiedades originales y solo pisar el precio
// // const actualizarPrecios = productos.map((p) => {
// //   return {
// //     ...p,
// //     precio: p.precio * 1.15,
// //   };
// // });

// /** * CLASE 9: MANIPULACIÓN DEL DOM + CLASE 12: DESESTRUCTURACIÓN
//  * Renderizamos las tarjetas de producto en el HTML.
//  */
// const tarjeta = document.getElementById("contenedor-productos");

// const obtenerProductos = async () => {

//   try {
//     const response = await fetch("../data/data.json");
//     const data = await response.json();
    
//     // Acá tirás toda tu lógica del DOM
//       // 1. Aplicamos el impuesto de entrada (Clase 8: Map)
//         const productosConImpuesto = data.map(p => ({
//             ...p,
//             precio: p.precio * impuesto
//         }));
  
//   // 2. MUDANZA: Toda tu lógica de DOM y Eventos ahora vive acá adentro
//         // Porque 'productosConImpuesto' solo existe en este bloque
//         productosConImpuesto.forEach((p) => {
  
//           const div = document.createElement("div");
  
//   // CLASE 12: Extraemos las propiedades de 'p' para código más limpio
//   const { nombre, precio, categoria } = p;
  
//   div.innerHTML = `
//         <div class="card">
//             <h3>${nombre}</h3>
//             <p>Precio: $ ${precio}</p>
//             <button>Agregar</button>
//         </div>
//     `;
  
//   tarjeta.appendChild(div);
  
//   /** * CLASE 10: EVENTOS + CLASE 12: OPERADORES AVANZADOS + CLASE 14: LIBRERÍAS
//    * Lógica que se ejecuta al clickear el botón de cada tarjeta.
//    */
//   div.querySelector("button").addEventListener("click", () => {
//     // Agregamos el objeto al array en memoria
//     carrito.push(p);
  
//     // CLASE 12: OPERADOR TERNARIO (condicion ? verdadero : falso)
//     const mensajeCompraVip = precio >= 2500 
//       ? "Compra VIP, califica para promociones futuras" 
//       : "Compra normal";
//     console.log(mensajeCompraVip);
  
//     // CLASE 12: OPERADOR LÓGICO && (Short-circuit)
//     // Se ejecuta el log solo si la categoría es calzado
//     categoria === "calzado" && console.log("Este producto tiene cambio por talle");
  
//     // CLASE 12: OTRO TERNARIO para personalizar la estética de la librería
//     const colorNotificacion = precio > 2500
//         ? "linear-gradient(to right, #ff5f6d, #ffc371)" // Cálido/VIP
//         : "linear-gradient(to right, #00b09b, #96c93d)"; // Verde/Estándar
  
//     // CLASE 14: LIBRERÍAS (Uso de Toastify para feedback visual profesional)
//     Toastify({
//       text: `Agregaste ${nombre} al carrito`,
//       duration: 3000,
//       gravity: "top",
//       position: "right",
//       style: {
//         background: colorNotificacion,
//       },
//     }).showToast();
  
//     // CLASE 11: Persistimos el carrito en el navegador (JSON.stringify)
//     localStorage.setItem("carrito", JSON.stringify(carrito));
  
    
  
//     console.log("Estado actual del carrito:", carrito);
//   });
             
//         });
    
//   } catch (error) {
//     console.error("Hubo un error cargando los productos:", error);
    
//   }

// }




// obtenerProductos();

// //!!!!!!!!!!!!!!asincronia con fetch
// // fetch("../data/data.json")
// // .then (response => response.json())
// // .then (productosOriginales => {
// //   // 1. Aplicamos el impuesto de entrada (Clase 8: Map)
// //         const productosConImpuesto = productosOriginales.map(p => ({
// //             ...p,
// //             precio: p.precio * impuesto
// //         }));

// //   // 2. MUDANZA: Toda tu lógica de DOM y Eventos ahora vive acá adentro
// //         // Porque 'productosConImpuesto' solo existe en este bloque
// //         productosConImpuesto.forEach((p) => {

// //           const div = document.createElement("div");

// //   // CLASE 12: Extraemos las propiedades de 'p' para código más limpio
// //   const { nombre, precio, categoria } = p;

// //   div.innerHTML = `
// //         <div class="card">
// //             <h3>${nombre}</h3>
// //             <p>Precio: $ ${precio}</p>
// //             <button>Agregar</button>
// //         </div>
// //     `;

// //   tarjeta.appendChild(div);

// //   /** * CLASE 10: EVENTOS + CLASE 12: OPERADORES AVANZADOS + CLASE 14: LIBRERÍAS
// //    * Lógica que se ejecuta al clickear el botón de cada tarjeta.
// //    */
// //   div.querySelector("button").addEventListener("click", () => {
// //     // Agregamos el objeto al array en memoria
// //     carrito.push(p);

// //     // CLASE 12: OPERADOR TERNARIO (condicion ? verdadero : falso)
// //     const mensajeCompraVip = precio >= 2500 
// //       ? "Compra VIP, califica para promociones futuras" 
// //       : "Compra normal";
// //     console.log(mensajeCompraVip);

// //     // CLASE 12: OPERADOR LÓGICO && (Short-circuit)
// //     // Se ejecuta el log solo si la categoría es calzado
// //     categoria === "calzado" && console.log("Este producto tiene cambio por talle");

// //     // CLASE 12: OTRO TERNARIO para personalizar la estética de la librería
// //     const colorNotificacion = precio > 2500
// //         ? "linear-gradient(to right, #ff5f6d, #ffc371)" // Cálido/VIP
// //         : "linear-gradient(to right, #00b09b, #96c93d)"; // Verde/Estándar

// //     // CLASE 14: LIBRERÍAS (Uso de Toastify para feedback visual profesional)
// //     Toastify({
// //       text: `Agregaste ${nombre} al carrito`,
// //       duration: 3000,
// //       gravity: "top",
// //       position: "right",
// //       style: {
// //         background: colorNotificacion,
// //       },
// //     }).showToast();

// //     // CLASE 11: Persistimos el carrito en el navegador (JSON.stringify)
// //     localStorage.setItem("carrito", JSON.stringify(carrito));

// //     console.log("Estado actual del carrito:", carrito);
// //   });
             
// //         });


  
// // })
// // .catch(error => console.error("Error cargando productos:", error));


// // !!!!!!!!!!!!!!!!!!Lógica previa a la implementacion de la asincronia estaba aqui abajo      
//   // productos.forEach((p) => {
//       // 1. Aplicamos el impuesto de entrada (Clase 8: Map)
//   //       const productosConImpuesto = productosOriginales.map(p => ({
//   //           ...p,
//   //           precio: p.precio * impuesto
//   //       }));

//   // // 2. MUDANZA: Toda tu lógica de DOM y Eventos ahora vive acá adentro
//   //       // Porque 'productosConImpuesto' solo existe en este bloque
//   //       productosConImpuesto.forEach((p) => {

//   //         const div = document.createElement("div");

//   // // CLASE 12: Extraemos las propiedades de 'p' para código más limpio
//   // const { nombre, precio, categoria } = p;

//   // div.innerHTML = `
//   //       <div class="card">
//   //           <h3>${nombre}</h3>
//   //           <p>Precio: $ ${precio}</p>
//   //           <button>Agregar</button>
//   //       </div>
//   //   `;

//   // tarjeta.appendChild(div);

//   // /** * CLASE 10: EVENTOS + CLASE 12: OPERADORES AVANZADOS + CLASE 14: LIBRERÍAS
//   //  * Lógica que se ejecuta al clickear el botón de cada tarjeta.
//   //  */
//   // div.querySelector("button").addEventListener("click", () => {
//   //   // Agregamos el objeto al array en memoria
//   //   carrito.push(p);

//   //   // CLASE 12: OPERADOR TERNARIO (condicion ? verdadero : falso)
//   //   const mensajeCompraVip = precio >= 2500 
//   //     ? "Compra VIP, califica para promociones futuras" 
//   //     : "Compra normal";
//   //   console.log(mensajeCompraVip);

//   //   // CLASE 12: OPERADOR LÓGICO && (Short-circuit)
//   //   // Se ejecuta el log solo si la categoría es calzado
//   //   categoria === "calzado" && console.log("Este producto tiene cambio por talle");

//   //   // CLASE 12: OTRO TERNARIO para personalizar la estética de la librería
//   //   const colorNotificacion = precio > 2500
//   //       ? "linear-gradient(to right, #ff5f6d, #ffc371)" // Cálido/VIP
//   //       : "linear-gradient(to right, #00b09b, #96c93d)"; // Verde/Estándar

//   //   // CLASE 14: LIBRERÍAS (Uso de Toastify para feedback visual profesional)
//   //   Toastify({
//   //     text: `Agregaste ${nombre} al carrito`,
//   //     duration: 3000,
//   //     gravity: "top",
//   //     position: "right",
//   //     style: {
//   //       background: colorNotificacion,
//   //     },
//   //   }).showToast();

//   //   // CLASE 11: Persistimos el carrito en el navegador (JSON.stringify)
//   //   localStorage.setItem("carrito", JSON.stringify(carrito));

//   //   console.log("Estado actual del carrito:", carrito);
//   // });
             
//   //       });

// //   });      




