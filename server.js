const express = require('express');
const { MongoClient, ObjectId } = require('mongodb');

const app = express();

app.use(express.json());

// Configuramos el puerto y la URI de conexión a la base de datos
const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017'; // Fallback local si no hay variable

// Cliente de MongoDB
const client = new MongoClient(MONGO_URI);

let db;
let collection;

/**
 * TODO: Inicializar la conexión a MongoDB
 * 1. Utiliza client.connect() para conectarte al motor de base de datos.
 * 2. Asigna a la variable 'db' la base de datos llamada 'MundialDB'.
 * 3. Asigna a la variable 'collection' la colección llamada 'equipos'.
 * Opcional: Imprime por consola que te has conectado correctamente.
 */
async function connectDB() {
    try {
        // Tu código aquí
        
    } catch (error) {
        console.error("Error al conectar a MongoDB:", error);
    }
}

connectDB();

/**
 * TODO: Implementar un endpoint GET /equipos
 * 1. Debe buscar y traer todos los documentos de la colección 'equipos'.
 * 2. Debe convertir el cursor obtenido a un arreglo (toArray).
 * 3. Debe retornar el arreglo con status 200.
 * IMPORTANTE: Recuerda que las consultas a MongoDB son asincrónicas.
 */
app.get('/equipos', async (req, res) => {
    // Tu código aquí
});

/**
 * TODO: Implementar un endpoint GET /equipos/buscar
 * 1. Debe obtener el parámetro de consulta 'tecnico' (req.query.tecnico).
 * 2. Debe usar expresiones regulares u operadores de MongoDB para buscar aquellos
 *    equipos cuyo 'tecnico' contenga el nombre buscado (insensible a mayúsculas: $regex / $options: 'i').
 * 3. Debe retornar el arreglo filtrado con status 200.
 * IMPORTANTE: ¡Esta ruta debe ir ANTES que la ruta GET /equipos/:id!
 */
app.get('/equipos/buscar', async (req, res) => {
    // Tu código aquí
});

/**
 * TODO: Implementar un endpoint GET /equipos/:id
 * 1. Debe obtener el id de los parámetros de la URL.
 * 2. Validar que el id sea un ObjectId válido usando ObjectId.isValid().
 *    Si no lo es, responde con status 400 y el mensaje { error: "ID inválido" }.
 * 3. Si es válido, conviértelo a ObjectId y busca ese documento en la colección.
 * 4. Si lo encuentra, retornarlo con status 200.
 * 5. Si no lo encuentra, retornar un status 404 y { error: "Equipo no encontrado" }.
 */
app.get('/equipos/:id', async (req, res) => {
    // Tu código aquí
});

/**
 * TODO: Implementar un endpoint POST /equipos
 * 1. Debe recibir un objeto en el body con los datos del equipo (equipo, continente, grupo, tecnico, campeonatos_mundiales).
 * 2. Insertar el documento en la colección usando insertOne().
 * 3. Si la inserción es exitosa (acknowledged === true), responde con status 201 
 *    y el objeto recién insertado (o un objeto que contenga el id asignado).
 * 4. Manejar posibles errores (try/catch) con status 500.
 */
app.post('/equipos', async (req, res) => {
    // Tu código aquí
});

// Función para cerrar la conexión (útil para tests)
async function closeDB() {
    await client.close();
}

// Iniciar el servidor solo si este archivo se ejecuta directamente
if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`Servidor escuchando en http://localhost:${PORT}`);
    });
}

// Exportamos 'app' y 'closeDB' para poder hacer testing
module.exports = { app, closeDB, client };
