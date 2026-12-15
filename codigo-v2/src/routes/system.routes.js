function registerSystemRoutes(app, ctx) {
  with (ctx) {
    app.get('/api/health', wrap(async (req, res) => {
      await prisma.$queryRaw`SELECT 1`;
      res.json({ ok: true, service: 'Kawsapacha MVP', roles: ['ADMINISTRADOR', 'USUARIO'] });
    }));


    app.get('/api/reloj-lunar/actual', (req, res) => res.json({
      moon: moonPhase(),
      phases: MOON,
      upcoming: moonUpcoming(8)
    }));

    // Evidencias y bitácora fotográfica
    const storage = multer.diskStorage({
      destination: uploadDir,
      filename: (req, file, cb) => cb(null, crypto.randomUUID() + (file.mimetype === 'image/png' ? '.png' : '.jpg'))
    });

    const upload = multer({
      storage,
      limits: { fileSize: 5 * 1024 * 1024, files: 1 },
      fileFilter: (req, file, cb) => {
        if (!['image/png', 'image/jpeg'].includes(file.mimetype)) {
          return cb(new ApiError(400, 'Solo se admiten fotos JPG o PNG.'));
        }
        cb(null, true);
      }
    });

    function checkImageSignature(file) {
      const fd = fs.openSync(file.path, 'r');
      let bytes = Buffer.alloc(12);
      try {
        fs.readSync(fd, bytes, 0, 12, 0);
      } finally {
        fs.closeSync(fd);
      }
      const png = bytes.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]));
      const jpg = bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
      return file.mimetype === 'image/png' ? png : jpg;
    }

  }
}

module.exports = { registerSystemRoutes };
