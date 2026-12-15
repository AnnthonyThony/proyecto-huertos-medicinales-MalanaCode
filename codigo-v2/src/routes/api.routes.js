// Compatibilidad de entrada: el ensamblador principal vive en server.js.
// Las rutas V2 tematicas se registran antes de las rutas legacy conservadas.
module.exports = require('./legacy.routes');
