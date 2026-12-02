// =====================================================
// EJERCICIO 5.5 · PARTE B · LA MISMA API CON AXIOS
// Escribe otra vez obtenerProductos() y obtenerStock(id), ahora con
// axios. Tienen que devolver exactamente lo mismo que en la parte A
// (los datos, no la respuesta entera de axios).
//
// Después, en index.html, cambia api-fetch.js por api-axios.js.
//
// AMPLIACIÓN:
//   a) Crea una instancia con axios.create({ baseURL: 'data', timeout: 2000 })
//      y úsala en las dos funciones: las rutas quedan '/productos.json'
//      y `/stock/${id}.json`.
//   b) Pon timeout: 1 y recarga. ¿Qué error muestra la tienda?
//      (Es lo que hacía conTimeout en el 3.4, pero ya viene hecho.)
// =====================================================

// Tu código aquí:

const api = axios.create({
    baseURL: "data",
    timeout: 2000
});

async function obtenerProductos() {
    const respuesta = await api.get("/productos.json");
    return respuesta.data;
}

async function obtenerStock(id) {
    const respuesta = await api.get(`/stock/${id}.json`);
    return respuesta.data;
}
