function registerCropRoutes(app, ctx) {
  with (ctx) {
  app.post('/api/huertos/:id/cultivos/:cropId/rotar', requireAuth, wrap(async (req, res) => {
    const current = await prisma.crop.findUnique({ where: { id: req.params.cropId }, include: { garden: true } });
    if (!current || current.gardenId !== req.params.id || !current.active) fail(404, 'Cultivo activo no encontrado.');
    await resolveCommunityAccess(current.garden.communityId, req.user, 'MANAGE_CROPS');
    const result = await prisma.$transaction(async tx => {
      const archivedCrop = await tx.crop.update({ where: { id: current.id }, data: { active: false, finishedAt: new Date(), rotationNote: str(req.body.rotationNote, 'Nota de rotación', 500, true) || null } });
      let newCrop = null;
      const replacement = req.body.replacement;
      if (replacement?.plantId) {
        const plant = await tx.plant.findUnique({ where: { id: str(replacement.plantId, 'Planta', 60) } });
        if (!plant || plant.status !== 'APROBADA') fail(400, 'La planta de reemplazo debe estar aprobada.');
        newCrop = await tx.crop.create({ data: { gardenId: current.gardenId, plantId: plant.id, cell: current.cell, technique: option(replacement.technique, ['SURCOS', 'TERRAZAS', 'CAMELLONES', 'RECIPIENTES'], 'Técnica'), propagation: option(replacement.propagation, ['SEMILLAS', 'ESTACAS', 'ESQUEJES', 'PLANTULAS'], 'Propagación'), notes: str(replacement.notes, 'Notas', 300, true) || null } });
      }
      return { archivedCrop, newCrop };
    });
    await logAudit({ userId: req.user.id, communityId: current.garden.communityId, action: 'CROP_ROTATED', entityType: 'CROP', entityId: current.id, req });
    res.json({ ...result, message: 'Ciclo finalizado y archivado correctamente.' });
  }));

  app.get('/api/huertos/:id/cultivos/historial', optionalAuth, wrap(async (req, res) => {
    const garden = await prisma.garden.findUnique({ where: { id: req.params.id } });
    if (!garden) fail(404, 'Huerto no encontrado.');
    const crops = await prisma.crop.findMany({ where: { gardenId: garden.id, active: false }, include: { plant: true, _count: { select: { activities: { where: { status: 'APROBADA' } } } } }, orderBy: { finishedAt: 'desc' } });
    res.json({ crops });
  }));
    app.post('/api/huertos/:id/cultivos', requireAuth, wrap(async (req, res) => {
      const garden = await prisma.garden.findUnique({ where: { id: req.params.id } });
      if (!garden) fail(404, 'Huerto no encontrado.');
      const access = await resolveCommunityAccess(garden.communityId, req.user, 'MANAGE_CROPS');

      const cell = option(
        str(req.body.cell, 'Casilla', 10),
        Array.from({ length: garden.rows * garden.cols }, (_, i) => `${String.fromCharCode(65 + Math.floor(i / garden.cols))}${i % garden.cols + 1}`),
        'Casilla'
      );
      const legacyCell = cell.replace(/^([A-Z])([0-9]+)$/, '$1-$2');
      if (await prisma.crop.findFirst({ where: { gardenId: garden.id, active: true, cell: { in: [cell, legacyCell] } } })) {
        fail(409, 'Esta casilla ya tiene un cultivo registrado.');
      }

      const plant = await prisma.plant.findUnique({ where: { id: str(req.body.plantId, 'Planta', 60) } });
      if (!plant) fail(404, 'Planta no encontrada.');

      const crop = await prisma.crop.create({
        data: {
          gardenId: garden.id,
          plantId: plant.id,
          cell,
          technique: option(req.body.technique, ['SURCOS', 'TERRAZAS', 'CAMELLONES', 'RECIPIENTES'], 'Técnica'),
          propagation: option(req.body.propagation, ['SEMILLAS', 'ESTACAS', 'ESQUEJES', 'PLANTULAS'], 'Propagación'),
          notes: str(req.body.notes, 'Notas', 300, true) || null
        }
      });

      await logAudit({
        userId: req.user.id,
        communityId: garden.communityId,
        action: 'CROP_CREATED',
        entityType: 'CROP',
        entityId: crop.id,
        details: { cell, plantName: plant.commonName },
        req
      });

      await incrementChallengeProgress(prisma, req.user.id, 'CROPS_PLANTED', 1);

      res.status(201).json({ crop });
    }));


    app.post('/__legacy/api/huertos/:id/cultivos/:cropId/rotar', requireAuth, wrap(async (req, res) => {
      const current = await prisma.crop.findUnique({ where: { id: req.params.cropId }, include: { garden: true } });
      if (!current || current.gardenId !== req.params.id || !current.active) fail(404, 'Cultivo activo no encontrado.');
      await resolveCommunityAccess(current.garden.communityId, req.user, 'MANAGE_CROPS');
      const rotationNote = str(req.body.rotationNote, 'Nota de rotación', 500, true) || null;
      const replacement = req.body.replacement;
      const result = await prisma.$transaction(async tx => {
        const archivedCrop = await tx.crop.update({ where: { id: current.id }, data: { active: false, finishedAt: new Date(), rotationNote } });
        let newCrop = null;
        if (replacement?.plantId) {
          const plant = await tx.plant.findUnique({ where: { id: str(replacement.plantId, 'Planta', 60) } });
          if (!plant || plant.status !== 'APROBADA') fail(400, 'La planta de reemplazo debe estar aprobada.');
          newCrop = await tx.crop.create({ data: { gardenId: current.gardenId, plantId: plant.id, cell: current.cell, technique: option(replacement.technique, ['SURCOS', 'TERRAZAS', 'CAMELLONES', 'RECIPIENTES'], 'Técnica'), propagation: option(replacement.propagation, ['SEMILLAS', 'ESTACAS', 'ESQUEJES', 'PLANTULAS'], 'Propagación'), notes: str(replacement.notes, 'Notas', 300, true) || null } });
        }
        return { archivedCrop, newCrop };
      });
      await logAudit({ userId: req.user.id, communityId: current.garden.communityId, action: 'CROP_ROTATED', entityType: 'CROP', entityId: current.id, req });
      res.json({ ...result, message: 'Ciclo finalizado y archivado correctamente.' });
    }));


    app.get('/__legacy/api/huertos/:id/cultivos/historial', optionalAuth, wrap(async (req, res) => {
      const garden = await prisma.garden.findUnique({ where: { id: req.params.id } });
      if (!garden) fail(404, 'Huerto no encontrado.');
      if (garden.status !== 'ACTIVO' && !req.user) fail(403, 'Inicia sesión para consultar este historial.');
      const crops = await prisma.crop.findMany({ where: { gardenId: garden.id, active: false }, include: { plant: true, _count: { select: { activities: { where: { status: 'APROBADA' } } } } }, orderBy: { finishedAt: 'desc' } });
      res.json({ crops });
    }));



    app.patch('/api/huertos/:id/cultivos/:cropId', requireAuth, wrap(async (req, res) => {
      const crop = await prisma.crop.findUnique({ where: { id: req.params.cropId }, include: { garden: true } });
      if (!crop || crop.gardenId !== req.params.id) fail(404, 'Cultivo no encontrado.');
      await resolveCommunityAccess(crop.garden.communityId, req.user, 'MANAGE_CROPS');

      const data = {};
      if (req.body.technique) data.technique = option(req.body.technique, ['SURCOS', 'TERRAZAS', 'CAMELLONES', 'RECIPIENTES'], 'Técnica');
      if (req.body.propagation) data.propagation = option(req.body.propagation, ['SEMILLAS', 'ESTACAS', 'ESQUEJES', 'PLANTULAS'], 'Propagación');
      if (req.body.notes !== undefined) data.notes = str(req.body.notes, 'Notas', 300, true) || null;

      const updated = await prisma.crop.update({ where: { id: crop.id }, data });
      await logAudit({ userId: req.user.id, communityId: crop.garden.communityId, action: 'CROP_UPDATED', entityType: 'CROP', entityId: crop.id, details: data, req });
      res.json({ crop: updated });
    }));


    app.delete('/api/huertos/:id/cultivos/:cropId', requireAuth, wrap(async (req, res) => {
      const crop = await prisma.crop.findUnique({
        where: { id: req.params.cropId },
        include: { garden: true, activities: { where: { status: 'APROBADA' }, select: { id: true } } }
      });
      if (!crop || crop.gardenId !== req.params.id) fail(404, 'Cultivo no encontrado.');
      await resolveCommunityAccess(crop.garden.communityId, req.user, 'MANAGE_CROPS');
      if (crop.activities.length > 0) {
        fail(409, 'No puedes retirar un cultivo que ya cuenta con evidencias aprobadas y puntos acreditados.');
      }
      await prisma.crop.delete({ where: { id: crop.id } });
      await logAudit({ userId: req.user.id, communityId: crop.garden.communityId, action: 'CROP_DELETED', entityType: 'CROP', entityId: crop.id, details: { cell: crop.cell }, req });
      res.json({ ok: true });
    }));

    // Reloj lunar
  }
}

module.exports = { registerCropRoutes };
