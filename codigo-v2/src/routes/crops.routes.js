function registerCropRoutes(app, { prisma, wrap, fail, str, option, requireAuth, optionalAuth, resolveCommunityAccess, logAudit }) {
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
}

module.exports = { registerCropRoutes };
