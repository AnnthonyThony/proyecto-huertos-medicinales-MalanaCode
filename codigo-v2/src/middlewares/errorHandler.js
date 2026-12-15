const multer = require('multer');

function errorHandler(error, req, res, next) {
  if (res.headersSent) return next(error);
  if (error instanceof multer.MulterError && error.code === 'LIMIT_FILE_SIZE') {
    return res.status(413).json({ error: 'La fotografía supera el tamaño máximo permitido de 5 MB. Reduce su tamaño o selecciona otra imagen (JPG, PNG o WEBP).' });
  }
  if (error instanceof multer.MulterError) return res.status(400).json({ error: 'No se pudo procesar el archivo enviado.' });
  if (error?.code === 'P2002') return res.status(409).json({ error: 'Ya existe un registro duplicado o la casilla seleccionada ya está ocupada.' });
  if (error?.code === 'P2025') return res.status(404).json({ error: 'El recurso solicitado no existe o fue retirado.' });
  if (error?.status) return res.status(error.status).json({ error: error.message });
  console.error('[ERROR]', error);
  return res.status(500).json({ error: 'Ocurrió un error interno al procesar tu solicitud. Intenta nuevamente en unos momentos.' });
}

module.exports = { errorHandler };
