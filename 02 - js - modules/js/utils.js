//impuesto o variacion a calcular para modificar el precio porcentualmente

export const impuesto = 1.1;

// Función para calcular el precio final
export const aplicarImpuesto = (precio) => {
    return precio * impuesto;
};

// Función para ponerle el signo $ y puntos de miles
export const formatearMoneda = (valor) => {
    // Usamos el constructor de formato de moneda oficial de JS
    return new Intl.NumberFormat('es-AR', {
        style: 'currency',
        currency: 'ARS',
    }).format(valor);
};
