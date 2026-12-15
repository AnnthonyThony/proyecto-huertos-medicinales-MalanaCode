function registerPlantRoutes(app, ctx) {
  with (ctx) {
  app.post('/api/plantas/propuestas', requireAuth, wrap(async (req, res) => {
    const fields = plantFields(req.body);
    const plant = await prisma.plant.create({ data: { ...fields.data, soils: { create: fields.soils.map(soil => ({ soil })) }, status: 'PENDIENTE', verified: false, proposedById: req.user.id } });
    await logAudit({ userId: req.user.id, action: 'PLANT_PROPOSAL_CREATED', entityType: 'PLANT', entityId: plant.id, req });
    res.status(201).json({ plant, message: 'Propuesta enviada al Administrador MSP para validación técnica.' });
  }));

  app.get('/api/admin/plantas/propuestas', requireAuth, requireAdmin, wrap(async (req, res) => {
    const plants = await prisma.plant.findMany({ where: { status: 'PENDIENTE' }, include: { soils: true, proposedBy: { select: { id: true, name: true, email: true } } }, orderBy: { createdAt: 'asc' } });
    res.json({ plants });
  }));

  app.patch('/api/admin/plantas/:id/autorizar', requireAuth, requireAdmin, wrap(async (req, res) => {
    const decision = option(req.body.decision, ['APROBADA', 'RECHAZADA'], 'Decisión');
    const reviewNote = str(req.body.reviewNote, 'Motivo de revisión', 500, true) || null;
    if (decision === 'RECHAZADA' && !reviewNote) fail(400, 'El motivo de rechazo es obligatorio.');
    const plant = await prisma.plant.update({ where: { id: req.params.id }, data: { status: decision, verified: decision === 'APROBADA', reviewedById: req.user.id, reviewNote } });
    await logAudit({ userId: req.user.id, action: 'PLANT_PROPOSAL_REVIEWED', entityType: 'PLANT', entityId: plant.id, details: { decision }, req });
    res.json({ plant });
  }));
    app.post('/__legacy/api/plantas/propuestas', requireAuth, wrap(async (req, res) => {
      const fields = plantFields(req.body);
      const plant = await prisma.plant.create({ data: { ...fields.data, soils: { create: fields.soils.map(soil => ({ soil })) }, status: 'PENDIENTE', verified: false, proposedById: req.user.id } });
      await logAudit({ userId: req.user.id, action: 'PLANT_PROPOSAL_CREATED', entityType: 'PLANT', entityId: plant.id, req });
      res.status(201).json({ plant, message: 'Propuesta enviada al Administrador MSP para validación técnica.' });
    }));


    app.get('/__legacy/api/admin/plantas/propuestas', requireAuth, wrap(async (req, res) => {
      requireAdmin(req);
      const plants = await prisma.plant.findMany({ where: { status: 'PENDIENTE' }, include: { soils: true, proposedBy: { select: { id: true, name: true, email: true } } }, orderBy: { createdAt: 'asc' } });
      res.json({ plants });
    }));


    app.patch('/__legacy/api/admin/plantas/:id/autorizar', requireAuth, wrap(async (req, res) => {
      requireAdmin(req);
      const decision = option(req.body.decision, ['APROBADA', 'RECHAZADA'], 'Decisión');
      const reviewNote = str(req.body.reviewNote, 'Motivo de revisión', 500, true) || null;
      if (decision === 'RECHAZADA' && !reviewNote) fail(400, 'El motivo de rechazo es obligatorio.');
      const plant = await prisma.plant.update({ where: { id: req.params.id }, data: { status: decision, verified: decision === 'APROBADA', reviewedById: req.user.id, reviewNote } });
      await logAudit({ userId: req.user.id, action: 'PLANT_PROPOSAL_REVIEWED', entityType: 'PLANT', entityId: plant.id, details: { decision }, req });
      res.json({ plant });
    }));

    // Catálogo de plantas medicinales MSP
    const plantFields = body => {
      const minAlt = body.minAltitude !== '' && body.minAltitude != null ? number(body.minAltitude, -500, 6000, 'Altitud mínima') : null;
      const maxAlt = body.maxAltitude !== '' && body.maxAltitude != null ? number(body.maxAltitude, -500, 6000, 'Altitud máxima') : null;
      if (minAlt !== null && maxAlt !== null && minAlt > maxAlt) fail(400, 'La altitud mínima no puede superar a la máxima.');
      const soils = Array.isArray(body.soils) ? [...new Set(body.soils.map(s => option(s, SOILS, 'Suelo')))] : [];
      return {
        data: {
          commonName: str(body.commonName, 'Nombre común', 100),
          scientific: str(body.scientific, 'Nombre científico', 130),
          family: str(body.family, 'Familia', 100, true),
          uses: str(body.uses, 'Usos', 800, true),
          cautions: str(body.cautions, 'Precauciones', 800, true),
          botanicalNotes: str(body.botanicalNotes, 'Información agrícola', 1000, true) || null,
          minAltitude: minAlt,
          maxAltitude: maxAlt,
          cycle: option(body.cycle, ['CORTO', 'LARGO'], 'Ciclo'),
          thermal: option(body.thermal, ['CALIENTE', 'FRIA'], 'Cualidad térmica'),
          imageUrl: urlOrEmpty(body.imageUrl),
          imageThumbUrl: urlOrEmpty(body.imageThumbUrl),
          imageAttribution: str(body.imageAttribution, 'Autoría de imagen', 200, true) || null,
          imageLicense: str(body.imageLicense, 'Licencia de imagen', 100, true) || null,
          imageSource: str(body.imageSource, 'Fuente de imagen', 400, true) || null,
          verified: body.verified === true
        },
        soils
      };
    };



    app.get('/api/plantas', optionalAuth, wrap(async (req, res) => {
      const where = { status: 'APROBADA' };
      if (req.user?.role === 'ADMINISTRADOR' && req.query.status) {
        where.status = req.query.status === 'TODAS' ? undefined : option(req.query.status, ['PENDIENTE', 'APROBADA', 'RECHAZADA'], 'Estado');
        if (where.status === undefined) delete where.status;
      }
      if (req.query.thermal) where.thermal = option(req.query.thermal, ['CALIENTE', 'FRIA'], 'Cualidad térmica');
      if (req.query.soil) where.soils = { some: { soil: option(req.query.soil, SOILS, 'Suelo') } };
      if (req.query.cycle) where.cycle = option(req.query.cycle, ['CORTO', 'LARGO'], 'Ciclo');
      if (req.query.verified === 'true') where.verified = true;
      if (req.query.verified === 'false') where.verified = false;
      if (req.query.q) {
        const q = str(req.query.q, 'Búsqueda', 80);
        where.OR = [
          { commonName: { contains: q, mode: 'insensitive' } },
          { scientific: { contains: q, mode: 'insensitive' } },
          { family: { contains: q, mode: 'insensitive' } },
          { uses: { contains: q, mode: 'insensitive' } }
        ];
      }
      const sortMap = {
        name_asc: { commonName: 'asc' },
        name_desc: { commonName: 'desc' },
        thermal: [{ thermal: 'asc' }, { commonName: 'asc' }],
        cycle: [{ cycle: 'asc' }, { commonName: 'asc' }]
      };
      const orderBy = sortMap[req.query.sort] || { commonName: 'asc' };
      const limit = req.query.limit ? integer(req.query.limit, 1, 200, 'Límite') : 100;
      const page = req.query.page ? integer(req.query.page, 1, 1000, 'Página') : 1;
      const skip = (page - 1) * limit;

      const [plants, total] = await Promise.all([
        prisma.plant.findMany({ where, include: { soils: true }, orderBy, skip, take: limit }),
        prisma.plant.count({ where })
      ]);
      res.json({ plants, total, page, pages: Math.max(1, Math.ceil(total / limit)) });
    }));

    function checkImageBufferSignature(bytes, mimetype) {
      if (!Buffer.isBuffer(bytes) || bytes.length < 12) return false;
      const png = bytes.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]));
      const jpg = bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
      const webp = bytes.subarray(0, 4).toString('ascii') === 'RIFF' && bytes.subarray(8, 12).toString('ascii') === 'WEBP';
      if (mimetype === 'image/png') return png;
      if (mimetype === 'image/jpeg') return jpg;
      if (mimetype === 'image/webp') return webp;
      return false;
    }

    async function softRemoveLightBackground(inputBuffer) {
      // Remoción opcional no destructiva solo desde bordes conectados de fondo muy claro, sin alterar píxeles internos
      const { data, info } = await sharp(inputBuffer)
        .rotate()
        .resize({ width: 900, height: 900, fit: 'inside', withoutEnlargement: true })
        .ensureAlpha()
        .raw()
        .toBuffer({ resolveWithObject: true });

      const { width, height, channels } = info;
      const total = width * height;
      const visited = new Uint8Array(total);
      const queue = new Int32Array(total);
      let head = 0;
      let tail = 0;

      const isNearWhiteBg = (idx) => {
        const off = idx * channels;
        const r = data[off];
        const g = data[off + 1];
        const b = data[off + 2];
        const a = data[off + 3];
        if (a < 20) return true;
        const max = Math.max(r, g, b);
        const min = Math.min(r, g, b);
        return min >= 224 && (max - min) <= 26;
      };

      const pushIfBg = (x, y) => {
        const idx = y * width + x;
        if (!visited[idx] && isNearWhiteBg(idx)) {
          visited[idx] = 1;
          queue[tail++] = idx;
        }
      };

      for (let x = 0; x < width; x++) {
        pushIfBg(x, 0);
        pushIfBg(x, height - 1);
      }
      for (let y = 1; y < height - 1; y++) {
        pushIfBg(0, y);
        pushIfBg(width - 1, y);
      }

      while (head < tail) {
        const cur = queue[head++];
        const cx = cur % width;
        const cy = Math.floor(cur / width);
        data[cur * channels + 3] = 0;
        if (cx > 0) pushIfBg(cx - 1, cy);
        if (cx + 1 < width) pushIfBg(cx + 1, cy);
        if (cy > 0) pushIfBg(cx, cy - 1);
        if (cy + 1 < height) pushIfBg(cx, cy + 1);
      }

      return sharp(data, { raw: { width, height, channels } }).webp({ quality: 86 }).toBuffer();
    }

    const uploadPlant = multer({
      storage: multer.memoryStorage(),
      limits: { fileSize: 6 * 1024 * 1024, files: 1 },
      fileFilter: (req, file, cb) => {
        if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.mimetype)) {
          return cb(new ApiError(400, 'Solo se admiten fotografías en formato JPG, PNG o WebP.'));
        }
        cb(null, true);
      }
    });


    app.post('/api/plantas/imagen', requireAuth, uploadPlant.single('image'), wrap(async (req, res) => {
      requireAdmin(req);
      if (!req.file || !req.file.buffer) fail(400, 'Selecciona una fotografía JPG, PNG o WebP (máximo 6 MB).');
      if (!checkImageBufferSignature(req.file.buffer, req.file.mimetype)) {
        fail(400, 'La firma real del archivo no corresponde a una imagen JPG, PNG o WebP válida.');
      }

      let meta;
      try {
        meta = await sharp(req.file.buffer).metadata();
      } catch {
        fail(400, 'El archivo no pudo decodificarse como una imagen válida.');
      }
      if (!meta.width || !meta.height) fail(400, 'Dimensiones de imagen no válidas.');

      const baseId = crypto.randomUUID();
      const mainName = `${baseId}.webp`;
      const thumbName = `${baseId}-thumb.webp`;
      const mainPath = path.join(plantUploadDir, mainName);
      const thumbPath = path.join(plantUploadDir, thumbName);

      let origBuf;
      let finalBuf;
      let thumbBuf;
      let finalMeta;
      let originalUrl = null;
      try {
        origBuf = await sharp(req.file.buffer)
          .rotate()
          .resize({ width: 900, height: 900, fit: 'inside', withoutEnlargement: true })
          .webp({ quality: 86 })
          .toBuffer();

        finalBuf = origBuf;
        if (req.body.removeLightBg === 'true') {
          const origName = `${baseId}-orig.webp`;
          await fs.promises.writeFile(path.join(plantUploadDir, origName), origBuf);
          originalUrl = `/uploads/plants/${origName}`;
          finalBuf = await softRemoveLightBackground(req.file.buffer);
        }

        thumbBuf = await sharp(finalBuf)
          .resize({ width: 280, height: 280, fit: 'inside', withoutEnlargement: true })
          .webp({ quality: 82 })
          .toBuffer();

        finalMeta = await sharp(finalBuf).metadata();
      } catch {
        fail(400, 'La fotografía está dañada o no pudo decodificarse como una imagen válida.');
      }

      await Promise.all([
        fs.promises.writeFile(mainPath, finalBuf),
        fs.promises.writeFile(thumbPath, thumbBuf)
      ]);
      await logAudit({
        userId: req.user.id,
        action: 'PLANT_IMAGE_UPLOADED',
        entityType: 'PLANT_IMAGE',
        details: { mainName, thumbName, width: finalMeta.width, height: finalMeta.height, removeLightBg: req.body.removeLightBg === 'true' },
        req
      });

      res.status(201).json({
        imageUrl: `/uploads/plants/${mainName}`,
        imageThumbUrl: `/uploads/plants/${thumbName}`,
        originalUrl,
        width: finalMeta.width,
        height: finalMeta.height,
        size: finalBuf.length,
        hasAlpha: Boolean(finalMeta.hasAlpha)
      });
    }));


    app.post('/api/plantas', requireAuth, wrap(async (req, res) => {
      requireAdmin(req);
      const { data, soils } = plantFields(req.body);
      const plant = await prisma.plant.create({
        data: { ...data, soils: { create: soils.map(soil => ({ soil })) } },
        include: { soils: true }
      });
      await logAudit({ userId: req.user.id, action: 'PLANT_CREATED', entityType: 'PLANT', entityId: plant.id, details: { commonName: plant.commonName }, req });
      res.status(201).json({ plant });
    }));


    app.put('/api/plantas/:id', requireAuth, wrap(async (req, res) => {
      requireAdmin(req);
      const { data, soils } = plantFields(req.body);
      const plant = await prisma.plant.update({
        where: { id: req.params.id },
        data: { ...data, soils: { deleteMany: {}, create: soils.map(soil => ({ soil })) } },
        include: { soils: true }
      });
      await logAudit({ userId: req.user.id, action: 'PLANT_UPDATED', entityType: 'PLANT', entityId: plant.id, details: { commonName: plant.commonName }, req });
      res.json({ plant });
    }));


    app.delete('/api/plantas/:id', requireAuth, wrap(async (req, res) => {
      requireAdmin(req);
      const cropCount = await prisma.crop.count({ where: { plantId: req.params.id } });
      if (cropCount > 0) fail(409, 'No se puede eliminar esta planta porque tiene cultivos asociados en huertos.');
      await prisma.plant.delete({ where: { id: req.params.id } });
      await logAudit({ userId: req.user.id, action: 'PLANT_DELETED', entityType: 'PLANT', entityId: req.params.id, req });
      res.json({ ok: true });
    }));

    // Huertos
  }
}

module.exports = { registerPlantRoutes };
