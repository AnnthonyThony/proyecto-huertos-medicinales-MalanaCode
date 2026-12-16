const multer = require('multer');

function imageUpload({ directory, fileSize = 5 * 1024 * 1024, disk = true } = {}) {
  const storage = disk ? multer.diskStorage({ destination: directory, filename: (req, file, cb) => cb(null, `${require('crypto').randomUUID()}${file.mimetype === 'image/png' ? '.png' : '.jpg'}`) }) : multer.memoryStorage();
  return multer({ storage, limits: { fileSize, files: 1 }, fileFilter: (req, file, cb) => cb(null, ['image/png', 'image/jpeg', 'image/webp'].includes(file.mimetype)) });
}

module.exports = { imageUpload };
