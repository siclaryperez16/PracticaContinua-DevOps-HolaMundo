const express = require('express');

const app = express();
const PORT = 3000;

// Esta ruta muestra el mensaje Hola Mundo.
app.get('/', (req, res) => {
    res.send('<h1>¡Hola Mundo de parte de Siclary Perez!</h1><p>Mi primera aplicación web con Docker.</p>');
});

// Aquí iniciamos el servidor.
app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en el puerto ${PORT}`);
});